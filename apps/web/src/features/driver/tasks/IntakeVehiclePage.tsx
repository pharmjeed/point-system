import { useQueryClient } from '@tanstack/react-query';
import { MessageCircle, ScanLine, Smartphone, Ticket } from 'lucide-react';
import { useEffect, useState } from 'react';
import { Navigate, useNavigate, useParams } from 'react-router';
import { ApiError, displayMessage, isNetworkError } from '@/api/errors';
import { intakeByPass, patchIntake, type IntakePatch } from '@/api/field';
import { queryKeys } from '@/api/queryClient';
import type { IntakePassResult, TicketDetail } from '@/api/types';
import { paths } from '@/app/paths';
import {
  Banner,
  Button,
  Card,
  Checkbox,
  ColorChips,
  EntitlementChip,
  MaskedPhone,
  PhoneInput,
  PlateInput,
  Radio,
  SegmentedControl,
  Select,
  Stepper,
  TextField,
} from '@/components';
import { dueOf, entitlementBadgeOf } from '@/features/common/entitlement';
import { LoadError } from '@/features/common/QueryView';
import { useCommand } from '@/hooks/useCommand';
import { useBrand } from '@/hooks/useMe';
import { useCommandGate } from '@/realtime/hooks';
import { d01, d05, d13, entitlementBadge, ui, vehicleColor, vehicleMake } from '@/i18n/ar';
import { fmt } from '@/i18n/fmt';
import { fmtNode, withTicket } from '@/i18n/fmtNode';
import { normalizeSaudiMobile } from '@/lib/phone';
import { useFieldStore } from '@/stores/field';
import { useUiStore } from '@/stores/ui';
import {
  colorComplete,
  driverPaths,
  hasPlate,
  makeComplete,
  MAKE_KEYS,
  PLATE_RAW_MAX,
  plateBody,
  plateComplete,
  plateForm,
  vehicleBody,
  vehicleForm,
  type PlateForm,
  type VehicleForm,
} from '../fieldModel';
import { errorsOf, shownFields, type IntakeField, type StepError } from '../intakeErrors';
import { step1Session, useIntakeDraft, useIntakeStore } from '../intakeStore';
import {
  channelBody,
  channelForm,
  channelIssues,
  keepsRecordedPhone,
  type ChannelForm,
  type IntakeChannel,
} from '../linkModel';
import { useLinkStore, type LinkMethod } from '../linkStore';
import { useRefreshHome } from '../useDriverHome';
import { TaskScreen, TaskSkeleton, useStoreTicket } from './common';
import { useIntakeTicket } from './intakeDraft';
import { DiscardDraft } from './DiscardDraft';
import { PassScanSheet } from './PassScan';

const SAUDI_STEPS = [{ label: d05.steps.vehicle }, { label: d05.steps.keyPhotos }];

const CHANNELS: { value: Exclude<IntakeChannel, 'app'>; label: string; icon: typeof Ticket }[] = [
  { value: 'whatsapp', label: d05.channels.whatsapp, icon: MessageCircle },
  { value: 'paper', label: d05.channels.paper, icon: Ticket },
];
const METHODS = [
  ['direct', d05.methods.direct],
  ['qr', d05.methods.qr],
] as const;

/**
 * D-05 — استلام مركبة (1): plate, make, model, colour and the customer's ticket (02 D-05 «قناة العميل»):
 * WhatsApp by the customer's number with the verbal consent (the server sends W-01 at «إتمام التسجيل»), WhatsApp
 * by a QR the customer scans (issued in D-06 right before the submit, shown in D-07), or the paper stub — or, since
 * V2 (O-01, V2-013), «مسح بطاقة العميل»: the customer's entry pass makes the draft an app ticket linked to the account
 * (`POST /v1/tickets/intake-pass`), the vehicle filled from it, no WhatsApp. «التالي» saves with
 * `PATCH /v1/tickets/{id}/intake`; without a reply the step is kept and resent from D-06.
 */
export function IntakeVehiclePage() {
  const { ticketId = '' } = useParams();
  const { ticket, hydrated } = useIntakeTicket(ticketId);
  if (ticket.data) {
    if (ticket.data.status === 'parking') return <Navigate to={driverPaths.intakeLink(ticketId)} replace />;
    if (ticket.data.status !== 'received') return <Navigate to={paths.driverHome} replace />;
    // the draft saved before a reload comes back first (PNT-071)
    return hydrated ? <VehicleStep ticket={ticket.data} /> : <TaskSkeleton />;
  }
  if (ticket.error)
    return <LoadError error={ticket.error} onRetry={() => void ticket.refetch()} backTo={paths.driverHome} />;
  return <TaskSkeleton />;
}

function VehicleStep({ ticket }: { ticket: TicketDetail }) {
  const navigate = useNavigate();
  const qc = useQueryClient();
  const brand = useBrand();
  // 02 §1.6/§1.7: stale data → «التالي» waits for the resync (PNT-065); without a confirmed connection it
  // moves on locally and D-06 sends the same step later (02 D-05 «بلا اتصال … «التالي» ينقل محليًا»)
  const gate = useCommandGate();
  const online = !gate.unconfirmed;
  const refresh = useRefreshHome();
  const storeTicket = useStoreTicket();
  const pushToast = useUiStore((s) => s.pushToast);
  const draft = useIntakeDraft(ticket.id);
  const update = useIntakeStore((s) => s.update);
  const [plate, setPlate] = useState<PlateForm>(() => draft.plate ?? plateForm(ticket.plate));
  const [vehicle, setVehicle] = useState<VehicleForm>(
    () => draft.vehicle ?? vehicleForm(ticket.vehicle_detail),
  );
  // DEC-640: a new draft starts on the customer's ticket of this driver's last intake (paper stays paper)
  const lastChannel = useFieldStore((s) => s.last.channel);
  const remember = useFieldStore((s) => s.remember);
  const [link, setLink] = useState<ChannelForm>(() => {
    const form = channelForm(ticket, draft);
    const fresh = draft.channel === undefined && !draft.paperSerial && !ticket.paper_serial;
    const untouched = !hasPlate(ticket.plate) && !ticket.customer?.phone_masked && ticket.channel !== 'app';
    return fresh && untouched && lastChannel ? { ...form, channel: lastChannel } : form;
  });
  const [checked, setChecked] = useState(false);
  // a number on the server without this device's copy (a draft resumed elsewhere): kept until another is typed;
  // an input shown once stays (clearing the typed number to retype it does not swap it for the recorded row)
  const recorded = ticket.customer?.phone_masked ?? null;
  const [phoneOpen, setPhoneOpen] = useState(() => !recorded || !!link.phone);
  const keepRecorded = keepsRecordedPhone(link, recorded);
  // O-01 (V2-013): the entry pass scan and what the server showed of the customer (V2-D12; memory only)
  const [scanOpen, setScanOpen] = useState(false);
  const [passCustomer, setPassCustomer] = useState<IntakePassResult['customer'] | null>(null);
  const scan = useCommand((token: string, key: string) =>
    intakeByPass(ticket.id, { pass_token: token, expected_version: ticket.version }, key),
  );
  const onPassToken = async (token: string) => {
    const r = await scan.run(token);
    storeTicket(r.ticket);
    // the account's vehicle replaces what was typed; without one (not in the account) the driver's input stays
    if (r.customer.vehicle_prefilled) {
      setPlate(plateForm(r.ticket.plate));
      setVehicle(vehicleForm(r.ticket.vehicle_detail));
    }
    setLink((l) => ({ ...l, channel: 'app', method: 'direct', phone: '', consent: false, paperSerial: '' }));
    setPassCustomer(r.customer);
    if (save.error) save.reset();
    setScanOpen(false);
  };
  const scanError =
    scan.error instanceof ApiError ? scan.error.message_ar : scan.error ? displayMessage(scan.error) : null;
  const badge = entitlementBadgeOf(ticket.entitlement, dueOf(ticket), brand.staffNameAr);
  const appTicket = link.channel === 'app';
  const save = useCommand(
    (body: IntakePatch, key: string) => patchIntake(ticket.id, body, key),
    undefined,
    step1Session(ticket.id),
  );

  // keep what the driver typed for this ticket: memory now, IndexedDB 300 ms later (02 D-05, PNT-071); the
  // customer's number stays with this draft only and goes with it (05 §14)
  useEffect(() => {
    update(ticket.id, {
      plate,
      vehicle,
      channel: link.channel,
      method: link.method,
      phone: link.phone,
      consent: link.consent,
      paperSerial: link.paperSerial,
    });
  }, [ticket.id, plate, vehicle, link, update]);

  const e164 = normalizeSaudiMobile(link.phone);
  const issues = channelIssues(link, e164, recorded);
  const serverError: StepError =
    save.error instanceof ApiError
      ? { code: save.error.code, message: save.error.message_ar, fields: save.error.fields }
      : save.error
        ? { code: 'NETWORK', message: displayMessage(save.error) }
        : draft.step1Error;
  const phoneShown = !keepRecorded || phoneOpen;
  const errors = errorsOf(serverError, shownFields(link, { phone: phoneShown, consent: !keepRecorded }));
  const local: Partial<Record<IntakeField, string>> = checked
    ? {
        plate: plateComplete(plate) ? undefined : d05.plateIncomplete,
        make: makeComplete(vehicle) ? undefined : ui.validation,
        color: colorComplete(vehicle) ? undefined : ui.validation,
        paper_serial: issues.includes('paper_serial') ? ui.validation : undefined,
        phone: issues.includes('phone') ? d01.phoneInvalid : undefined,
        consent: issues.includes('consent') ? d05.consentRequired : undefined,
      }
    : {};
  const err = (f: IntakeField) => local[f] ?? errors.fields[f];

  const onNext = async () => {
    if (gate.stale && online) return; // the button is disabled; Enter in a field must not send either
    setChecked(true);
    if (!plateComplete(plate) || !makeComplete(vehicle) || !colorComplete(vehicle) || issues.length) return;
    update(ticket.id, { step1Error: null });
    const body: IntakePatch = {
      expected_version: ticket.version,
      plate: plateBody(plate),
      vehicle: vehicleBody(vehicle),
      ...channelBody(link, e164, recorded),
    };
    if (link.channel === 'paper' || link.channel === 'whatsapp') remember({ channel: link.channel });
    if (!online) {
      // 02 D-05: offline «التالي» moves on locally; D-06 resends the same step with the same key
      update(ticket.id, { pendingSave: body });
      navigate(driverPaths.intakeKeyPhotos(ticket.id));
      return;
    }
    try {
      const saved = await save.run(body);
      storeTicket(saved);
      // a paper save revokes the live link codes (`channel_paper`): the QR in memory is no longer usable
      if (body.channel === 'paper') useLinkStore.getState().setQr(ticket.id, null);
      update(ticket.id, { pendingSave: null, step1Error: null });
      navigate(driverPaths.intakeKeyPhotos(ticket.id));
    } catch (error) {
      if (isNetworkError(error)) {
        update(ticket.id, { pendingSave: body });
        navigate(driverPaths.intakeKeyPhotos(ticket.id));
        return;
      }
      if (error instanceof ApiError) {
        if (error.is('VERSION_CONFLICT', 'INVALID_STATE_TRANSITION'))
          void qc.invalidateQueries({ queryKey: queryKeys.ticket(ticket.id) });
        if (error.is('NOT_TASK_ASSIGNEE', 'PERMISSION_DENIED', 'TICKET_NOT_FOUND')) {
          pushToast({ message: error.message_ar, tone: 'error' });
          void refresh();
          navigate(paths.driverHome, { replace: true });
        }
      }
    }
  };

  const edit =
    <T,>(setter: (v: T) => void) =>
    (v: T) => {
      setter(v);
      if (save.error) save.reset();
      if (draft.step1Error) update(ticket.id, { step1Error: null });
    };
  const setLinkPart = edit((patch: Partial<ChannelForm>) => setLink((l) => ({ ...l, ...patch })));
  // 02 D-05: switching to «رمز QR يمسحه العميل» empties the number and the consent of the draft
  const chooseMethod = (method: LinkMethod) =>
    setLinkPart(method === 'qr' ? { method, phone: '', consent: false } : { method });

  return (
    <TaskScreen
      title={withTicket(d05.title, ticket.display_number)}
      backTo={paths.driverHome}
      actions={<DiscardDraft ticket={ticket} disabled={save.pending || !gate.ready} />}
      footer={
        <>
          {errors.form ? (
            <Banner
              kind="error"
              rounded
              message={errors.form}
              detail={
                save.error instanceof ApiError && save.error.requestId
                  ? fmt(ui.requestId, { id: save.error.requestId })
                  : undefined
              }
            />
          ) : null}
          <Button
            type="submit"
            form="intake-vehicle-form"
            size="lg"
            id="intake-next"
            loading={save.pending}
            disabled={gate.stale && online}
          >
            {d05.next}
          </Button>
        </>
      }
    >
      <Stepper variant="compact" current={0} steps={SAUDI_STEPS} />
      {/* the event (chosen on D-04, display only) and the entitlement on one line */}
      <div className="pt-taskmeta">
        {ticket.event_name_ar ? (
          <p className="pt-task-hint">{fmt(d05.event, { event: ticket.event_name_ar })}</p>
        ) : null}
        {badge ? (
          <div className="flex items-center gap-2" data-entitlement-badge>
            <span className="text-text-muted">{entitlementBadge.label}</span>
            <EntitlementChip badge={badge} />
          </div>
        ) : null}
      </div>
      {appTicket ? (
        <Card>
          <div className="flex flex-col gap-2" data-pass-linked>
            <span className="pt-field__label flex items-center gap-2">
              <Smartphone size={18} aria-hidden="true" />
              {d05.pass.linkedTitle}
            </span>
            <span>
              {passCustomer?.first_name
                ? fmt(d05.pass.customer, { name: passCustomer.first_name })
                : d05.pass.customerUnnamed}
              {(passCustomer?.phone_masked ?? recorded) ? (
                <>
                  {' · '}
                  <MaskedPhone phone={passCustomer?.phone_masked ?? recorded ?? ''} />
                </>
              ) : null}
            </span>
            {passCustomer ? (
              <p className="m-0 text-text-muted">
                {passCustomer.vehicle_prefilled ? d05.pass.vehicleFilled : d05.pass.vehicleManual}
              </p>
            ) : null}
            {passCustomer?.subscription === 'vehicle_not_covered' ? (
              <p className="m-0 font-bold" data-testid="d05-subscription-not-covered">
                {entitlementBadge.subscriptionNotCovered}
              </p>
            ) : null}
            <p className="m-0 text-text-muted">{d05.pass.noWhatsapp}</p>
            <Button
              variant="secondary"
              onClick={() => {
                setPassCustomer(null);
                setLinkPart({ channel: 'whatsapp', method: 'direct' });
              }}
            >
              {d05.pass.useOther}
            </Button>
          </div>
        </Card>
      ) : !recorded ? (
        <div className="flex flex-col gap-1">
          <Button
            variant="secondary"
            id="pass-scan"
            iconStart={ScanLine}
            disabled={!online || gate.stale}
            onClick={() => {
              scan.reset();
              setScanOpen(true);
            }}
          >
            {d05.pass.scan}
          </Button>
          <p className="pt-task-hint">{d05.pass.scanHint}</p>
        </div>
      ) : null}
      <PassScanSheet open={scanOpen} onOpenChange={setScanOpen} onToken={onPassToken} error={scanError} />
      <form
        id="intake-vehicle-form"
        className="flex flex-col gap-4"
        noValidate
        onSubmit={(e) => {
          e.preventDefault();
          void onNext();
        }}
      >
        <PlateInput
          id="plate"
          digits={plate.digits}
          letters={plate.letters}
          other={plate.other}
          raw={plate.raw}
          error={err('plate')}
          onDigitsChange={edit((digits: string) => setPlate((p) => ({ ...p, digits })))}
          onLettersChange={edit((letters: PlateForm['letters']) => setPlate((p) => ({ ...p, letters })))}
          onOtherChange={edit((other: boolean) => setPlate((p) => ({ ...p, other })))}
          onRawChange={edit((raw: string) => setPlate((p) => ({ ...p, raw: raw.slice(0, PLATE_RAW_MAX) })))}
        />
        <Select
          id="make"
          label={d05.make}
          placeholder="—"
          value={vehicle.make}
          options={MAKE_KEYS.map((k) => [k, vehicleMake[k]] as const)}
          error={vehicle.make === 'other' ? undefined : err('make')}
          onChange={(e) => edit((make: string) => setVehicle((v) => ({ ...v, make })))(e.target.value)}
        />
        {vehicle.make === 'other' ? (
          <TextField
            id="make-other"
            label={d05.makeOther}
            value={vehicle.makeOther}
            maxLength={40}
            error={err('make')}
            onChange={(e) =>
              edit((makeOther: string) => setVehicle((v) => ({ ...v, makeOther })))(e.target.value)
            }
          />
        ) : null}
        <div className="flex flex-col gap-2">
          <span className="pt-field__label" id="color-label">
            {d05.color}
          </span>
          <ColorChips
            label={d05.color}
            value={(vehicle.color || undefined) as keyof typeof vehicleColor | undefined}
            error={vehicle.color === 'other' ? undefined : err('color')}
            onChange={(color) => edit((c: string) => setVehicle((v) => ({ ...v, color: c })))(color)}
          />
        </div>
        {vehicle.color === 'other' ? (
          <TextField
            id="color-other"
            label={d05.colorOther}
            value={vehicle.colorOther}
            maxLength={30}
            error={err('color')}
            onChange={(e) =>
              edit((colorOther: string) => setVehicle((v) => ({ ...v, colorOther })))(e.target.value)
            }
          />
        ) : null}

        <TextField
          id="model"
          label={d05.model}
          value={vehicle.model}
          maxLength={40}
          onChange={(e) => edit((model: string) => setVehicle((v) => ({ ...v, model })))(e.target.value)}
        />
        {appTicket ? null : (
          <div className="flex flex-col gap-2" data-field="channel">
            <span className="pt-field__label" id="channel-label">
              {d05.channel}
            </span>
            <SegmentedControl<Exclude<IntakeChannel, 'app'>>
              label={d05.channel}
              options={CHANNELS}
              value={link.channel === 'paper' ? 'paper' : 'whatsapp'}
              onChange={(channel) => setLinkPart({ channel })}
            />
          </div>
        )}
        {appTicket ? null : link.channel === 'whatsapp' ? (
          <>
            <Radio
              name="link-method"
              legend={d05.linkMethod}
              options={METHODS}
              value={link.method}
              onChange={(v) => chooseMethod(v as LinkMethod)}
            />
            {link.method === 'direct' ? (
              <>
                {phoneShown ? (
                  // the customer's number, never the device owner's: no autofill (05 §14.2)
                  <PhoneInput
                    id="customer-phone"
                    label={d05.phone}
                    placeholder={d01.phonePlaceholder}
                    // left empty, the number on record stays
                    hint={
                      keepRecorded && recorded
                        ? fmtNode(d13.phone, { phone: <MaskedPhone phone={recorded} /> })
                        : undefined
                    }
                    value={link.phone}
                    maxLength={16}
                    autoComplete="off"
                    error={err('phone')}
                    onChange={(e) => setLinkPart({ phone: e.target.value })}
                  />
                ) : (
                  <div className="flex flex-wrap items-center justify-between gap-2" data-phone-recorded>
                    <span>{fmtNode(d13.phone, { phone: <MaskedPhone phone={recorded ?? ''} /> })}</span>
                    <Button variant="secondary" onClick={() => setPhoneOpen(true)}>
                      {d13.changePhone}
                    </Button>
                  </div>
                )}
                {keepRecorded ? null : (
                  <Checkbox
                    id="consent"
                    label={d13.consent}
                    hint={fmt(d05.consentHint, { customer: brand.customerNameAr })}
                    checked={link.consent}
                    error={err('consent')}
                    onChange={(e) => setLinkPart({ consent: e.target.checked })}
                  />
                )}
              </>
            ) : null}
          </>
        ) : (
          <TextField
            id="paper-serial"
            label={d05.paperSerial}
            hint={d05.paperHint}
            placeholder={d05.paperSerialPlaceholder}
            value={link.paperSerial}
            maxLength={20}
            autoComplete="off"
            dir="ltr"
            error={err('paper_serial')}
            onChange={(e) => setLinkPart({ paperSerial: e.target.value })}
          />
        )}
      </form>
    </TaskScreen>
  );
}
