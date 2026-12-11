import { create } from 'zustand';
import type { TaskCard } from '@/api/types';

/**
 * Driver-side conveniences kept in memory for the current app session only (no persist middleware): the
 * last event chosen for an intake (02 D-04 «الافتراضي آخر حفل اختاره السائق»), the D-03 audio check, the
 * promoted next task to announce and the live notices of 14 §5.1 shown over every driver screen. Nothing
 * here is written to browser storage.
 */
export type AudioCheck = 'untested' | 'ok' | 'notHeard' | 'blocked';

export interface Promotion {
  card: TaskCard;
  /** «بدأت مهمتك التالية: #{n}» (D-04, D-08) or «مهمتك التالية بدأت الآن: #{n}» (D-11). */
  title: string;
  /** Client time to show it at (02 D-11: «بعد ثانيتين» of «تم تسليم #125»); now when absent. */
  showAt?: number;
}

/**
 * A banner of 14 §5.1 raised by a server event (02 D-10, 14 §3.1–§3.2): the retrieval canceled («أُلغي طلب
 * الإحضار — تذكرة n», no sound), the task withdrawn or reassigned away («سحب المشرف المهمة…», `reminder`),
 * the repark the supervisor's cancel created (DEC-30: «أعد سيارة تذكرة n…» → D-08, `next_due`), the early
 * request during parking (02 D-08's sentence, `reminder`), W-01 failed after the driver left D-07 (02 D-07
 * «بعد المغادرة»: «تعذر إرسال تذكرة #n للعميل.» with «فتح» → D-13), the customer who stopped the messages
 * (14 §5.1 «العميل أوقف الرسائل»). Shown until dismissed or until its cause is gone.
 */
export type NoticeKind = 'canceled' | 'withdrawn' | 'repark' | 'early' | 'waFailed' | 'optedOut';

export interface DriverNotice {
  /** `${kind}:${taskId}`: one notice per cause. */
  key: string;
  kind: NoticeKind;
  /** The task of the notice; the ticket's id for the WhatsApp ones (`waFailed`, `optedOut`). */
  taskId: string;
  ticketId: string;
  ticketNumber: number;
}

const MAX_NOTICES = 3;

/** The last choices of this session (DEC-640): memory only, gone with the session like `lastEventId`. */
export interface LastChoices {
  /** Per venue: the zone of the last spot and the board of the last key slot (D-08). */
  zone: Record<string, string>;
  board: Record<string, string>;
  /** The customer's ticket of the last intake (D-05): a venue that works on paper keeps paper. */
  channel: 'whatsapp' | 'paper' | null;
}

interface FieldState {
  lastEventId: string | null;
  setLastEventId: (id: string) => void;
  last: LastChoices;
  remember: (patch: {
    venueId?: string;
    zone?: string;
    board?: string;
    channel?: LastChoices['channel'];
  }) => void;
  audio: AudioCheck;
  audioTestedAt: string | null;
  setAudio: (audio: AudioCheck) => void;
  /** Task ids whose promotion dialog was shown (02 D-04). */
  announced: string[];
  markAnnounced: (taskId: string) => void;
  /** The promotion to announce (the frame's dialog, on every driver screen). */
  promotion: Promotion | null;
  setPromotion: (promotion: Promotion | null) => void;
  /**
   * Until this client time D-08 / D-11 complete the current task themselves and announce the promotion their
   * reply returns (02 D-08, D-11 «بعد ثانيتين»); the frame does not announce it on its own meanwhile.
   */
  completingUntil: number;
  setCompleting: (until: number) => void;
  notices: DriverNotice[];
  addNotice: (notice: Omit<DriverNotice, 'key'>) => void;
  dismissNotice: (key: string) => void;
  /** Drops the notices whose cause is gone (`keep` false). */
  pruneNotices: (keep: (notice: DriverNotice) => boolean) => void;
  reset: () => void;
}

const NO_CHOICES: LastChoices = { zone: {}, board: {}, channel: null };

export const useFieldStore = create<FieldState>()((set) => ({
  lastEventId: null,
  setLastEventId: (lastEventId) => set({ lastEventId }),
  last: NO_CHOICES,
  remember: ({ venueId, zone, board, channel }) =>
    set((s) => ({
      last: {
        zone: venueId && zone ? { ...s.last.zone, [venueId]: zone } : s.last.zone,
        board: venueId && board ? { ...s.last.board, [venueId]: board } : s.last.board,
        channel: channel === undefined ? s.last.channel : channel,
      },
    })),
  audio: 'untested',
  audioTestedAt: null,
  setAudio: (audio) => set({ audio, audioTestedAt: new Date().toISOString() }),
  announced: [],
  markAnnounced: (taskId) => set((s) => ({ announced: [...s.announced.slice(-20), taskId] })),
  promotion: null,
  setPromotion: (promotion) =>
    set((s) =>
      promotion
        ? { promotion, announced: [...s.announced.slice(-20), promotion.card.task.id] }
        : { promotion: null },
    ),
  completingUntil: 0,
  setCompleting: (completingUntil) => set({ completingUntil }),
  notices: [],
  addNotice: (notice) =>
    set((s) => {
      const key = `${notice.kind}:${notice.taskId}`;
      const rest = s.notices.filter((n) => n.key !== key);
      return { notices: [...rest, { ...notice, key }].slice(-MAX_NOTICES) };
    }),
  dismissNotice: (key) => set((s) => ({ notices: s.notices.filter((n) => n.key !== key) })),
  pruneNotices: (keep) =>
    set((s) => {
      const notices = s.notices.filter(keep);
      return notices.length === s.notices.length ? s : { notices };
    }),
  reset: () =>
    set({
      lastEventId: null,
      last: NO_CHOICES,
      audio: 'untested',
      audioTestedAt: null,
      announced: [],
      promotion: null,
      completingUntil: 0,
      notices: [],
    }),
}));
