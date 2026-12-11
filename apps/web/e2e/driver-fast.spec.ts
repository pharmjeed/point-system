import { expect, test } from '@playwright/test';
import { actorPage } from './support/actors';
import { fakeOnly } from './support/backend';
import { expectMobileLayout } from './support/checks';
import {
  arrangeRetrieval,
  arrangeSubmitted,
  EVENT_R1,
  PHOTO,
  pressCommand,
  REQUIRED_ANGLES,
  startDuty,
} from './support/driver';
import { createFake } from './support/fake';

/**
 * V2-DRV — the driver screens «بسيطة وسريعة» (DEC-636 … DEC-642), at 360 / 390 / 430: the one primary action
 * stays in the viewport (ActionBar) on the long screens without scrolling, the first field of a step has the
 * focus with the numeric keypad, a chosen spot or slot folds into one line with «تغيير», and the session
 * remembers the zone and the customer's ticket of the last intake (memory only).
 */
fakeOnly();

test('ActionBar: «التالي», «إتمام التسجيل», «تم الصف» and the D-10 step stay in thumb reach without scrolling', async ({
  browser,
}) => {
  const fake = createFake();
  startDuty(fake, 'DRV1');
  startDuty(fake, 'DRV2');
  startDuty(fake, 'DRV3');
  const ticketId = fake.exec('DRV1', 'POST /v1/tickets', {}, { event_id: EVENT_R1 }).ticket.id as string;
  const parked = arrangeSubmitted(fake, 'DRV2', { serial: '004701', keyTag: '81' });
  const retrieval = arrangeRetrieval(fake, 'DRV3', 'accepted', {
    serial: '004702',
    keyTag: '82',
    spot: 'A-11',
  });
  const drv1 = await actorPage(browser, fake, 'DRV1');
  await drv1.page.goto(`/d/intake/${ticketId}/vehicle`);
  await expect(drv1.page.locator('#intake-next')).toBeInViewport({ ratio: 1 });
  await expectMobileLayout(drv1.page);
  await drv1.page.goto(`/d/intake/${ticketId}/key-photos`);
  await expect(drv1.page.locator('#intake-submit')).toBeInViewport({ ratio: 1 });

  const drv2 = await actorPage(browser, fake, 'DRV2');
  await drv2.page.goto(`/d/tasks/${parked.parkTaskId}/park`);
  await expect(drv2.page.locator('#park-submit')).toBeInViewport({ ratio: 1 });
  await expectMobileLayout(drv2.page);

  // D-10: the step's fact large, its button at the bottom
  const drv3 = await actorPage(browser, fake, 'DRV3');
  await drv3.page.goto(`/d/tasks/${retrieval.taskId}`);
  await expect(drv3.page.locator('.pt-fact--now')).toHaveText(/^خانة المفتاح: لوحة 1 · \d+$/);
  await expect(drv3.page.getByRole('button', { name: 'استلمت المفتاح' })).toBeInViewport({ ratio: 1 });
});

test('fewer taps: the third letter focuses the plate digits; D-06 opens on the key tag; D-11 on the code', async ({
  browser,
}) => {
  test.skip(test.info().project.name !== 'mobile-390', 'functional flow: checked at 390 px only');
  const fake = createFake();
  startDuty(fake, 'DRV1');
  const ticketId = fake.exec('DRV1', 'POST /v1/tickets', {}, { event_id: EVENT_R1 }).ticket.id as string;
  const { page } = await actorPage(browser, fake, 'DRV1');
  await page.goto(`/d/intake/${ticketId}/vehicle`);
  for (const letter of ['ب B', 'ح J']) await page.getByRole('button', { name: letter, exact: true }).click();
  await expect(page.locator('#plate-digits')).not.toBeFocused();
  await page.getByRole('button', { name: 'د D', exact: true }).click();
  await expect(page.locator('#plate-digits')).toBeFocused();
  await expect(page.locator('#plate-digits')).toHaveAttribute('inputmode', 'numeric');
  // the pad folds away with three letters; «حذف آخر حرف» brings it back
  await expect(page.getByRole('button', { name: 'س S', exact: true })).toHaveCount(0);
  await page.getByRole('button', { name: 'حذف آخر حرف' }).click();
  await expect(page.getByRole('button', { name: 'س S', exact: true })).toBeVisible();
  await page.getByRole('button', { name: 'د D', exact: true }).click();
  await page.keyboard.type('1234');
  await expect(page.locator('#plate-digits')).toHaveValue('1234');

  await page.getByLabel('الشركة المصنعة').selectOption('toyota');
  await page.getByRole('radio', { name: 'أبيض' }).click();
  await page.getByRole('radio', { name: 'تذكرة ورقية' }).click();
  await page.getByLabel('رقم التذكرة الورقية').fill('004702');
  await pressCommand(fake, 'PATCH /v1/tickets/:ticketId/intake', page.locator('#intake-next'));
  await expect(page).toHaveURL(/\/key-photos$/);
  await expect(page.getByLabel('رقم علاقة المفتاح')).toBeFocused();
  await expect(page.getByText('اكتب رقم التذكرة #1 على علاقة المفتاح أو ملصقها.')).toBeVisible();

  startDuty(fake, 'DRV2');
  const r = arrangeRetrieval(fake, 'DRV2', 'ready', { whatsapp: '+966551234567', serial: '004703' });
  const drv2 = await actorPage(browser, fake, 'DRV2');
  await drv2.page.goto(`/d/tickets/${r.ticketId}/handover`);
  await expect(drv2.page.locator('#handover-code-0')).toBeFocused();
  // the attempts are said once (the line with the expiry)
  await expect(drv2.page.getByText(/^المحاولات المتبقية: 5/)).toHaveCount(1);
});

test('D-08 folds the chosen spot and slot; «تغيير» reopens; the zone and the paper channel are remembered', async ({
  browser,
}) => {
  test.skip(test.info().project.name !== 'mobile-390', 'functional flow: checked at 390 px only');
  test.setTimeout(90_000);
  const fake = createFake();
  startDuty(fake, 'DRV1');
  const first = arrangeSubmitted(fake, 'DRV1', { serial: '004711', keyTag: '91' });
  const { page } = await actorPage(browser, fake, 'DRV1');
  await page.goto(`/d/tasks/${first.parkTaskId}/park`);
  await page.getByRole('group', { name: 'المنطقة' }).getByRole('button', { name: /^B/ }).click();
  await page.getByRole('radio', { name: 'B-02', exact: true }).click();
  await expect(page.locator('#spot-chosen')).toContainText('الموقف: B-02');
  await expect(page.getByRole('radio', { name: 'B-03', exact: true })).toHaveCount(0);
  await page.locator('#spot-chosen').getByRole('button', { name: 'تغيير' }).click();
  await page.getByRole('radio', { name: 'B-03', exact: true }).click();
  await page.getByRole('radio', { name: '12', exact: true }).click();
  await expect(page.locator('#slot-chosen')).toContainText('الخانة: لوحة 1 · 12');
  await expect(page.getByText('اكتب الموقف على علاقة المفتاح قبل تعليقها في الخانة.')).toBeVisible();
  await page.getByLabel('أودعت المفتاح في الخانة المختارة').check();
  await pressCommand(fake, 'POST /v1/tasks/:taskId/complete-parking', page.locator('#park-submit'));
  await expect(page).toHaveURL(/\/d$/);
  expect(fake.world.spots.find((s) => s.label === 'B-03')?.ticket_id).toBe(first.ticketId);

  // a paper intake from D-04 (in the app: the session's memory stays)
  await page.locator('#intake-start').click();
  await page.getByRole('dialog').getByRole('button').filter({ hasText: 'ريماس 1' }).click();
  await expect(page).toHaveURL(/\/vehicle$/);
  await expect(page.getByRole('radio', { name: 'واتساب' })).toBeChecked();
  for (const letter of ['ب B', 'ح J', 'د D'])
    await page.getByRole('button', { name: letter, exact: true }).click();
  await page.keyboard.type('4321');
  await page.getByLabel('الشركة المصنعة').selectOption('toyota');
  await page.getByRole('radio', { name: 'أبيض' }).click();
  await page.getByRole('radio', { name: 'تذكرة ورقية' }).click();
  await page.getByLabel('رقم التذكرة الورقية').fill('004713');
  await pressCommand(fake, 'PATCH /v1/tickets/:ticketId/intake', page.locator('#intake-next'));
  await page.getByLabel('رقم علاقة المفتاح').fill('93');
  for (const angle of REQUIRED_ANGLES) await page.getByLabel(`تصوير ${angle}`).setInputFiles(PHOTO);
  await expect(page.getByRole('heading', { name: 'صور الحالة (4 من 4)' })).toBeVisible({ timeout: 20_000 });
  await pressCommand(fake, 'POST /v1/tickets/:ticketId/submit-intake', page.locator('#intake-submit'));
  await page.getByRole('button', { name: 'متابعة إلى الصف' }).click();

  // its park starts on zone B (the zone of the last park at this venue)
  await expect(page.getByRole('radio', { name: 'B-04', exact: true })).toBeVisible();
  await expect(page.getByRole('radio', { name: 'A-04', exact: true })).toHaveCount(0);
  await page.getByRole('radio', { name: 'B-04', exact: true }).click();
  await page.getByRole('radio', { name: '13', exact: true }).click();
  await page.getByLabel('أودعت المفتاح في الخانة المختارة').check();
  await pressCommand(fake, 'POST /v1/tasks/:taskId/complete-parking', page.locator('#park-submit'));
  await expect(page).toHaveURL(/\/d$/);

  // the next new draft starts on «تذكرة ورقية»
  await page.locator('#intake-start').click();
  await page.getByRole('dialog').getByRole('button').filter({ hasText: 'ريماس 1' }).click();
  await expect(page).toHaveURL(/\/vehicle$/);
  await expect(page.getByRole('radio', { name: 'تذكرة ورقية' })).toBeChecked();
  await expect(page.getByLabel('رقم التذكرة الورقية')).toBeVisible();
});
