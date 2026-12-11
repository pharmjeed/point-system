/**
 * Arabic UI copy for the staff app (05 §7.8: no hard-coded text in components).
 * Source of every string: docs/02_Wireframes_Spec.md — §8 (shared dictionary, complete), the screen tables
 * (D-xx / S-xx) and §1.6/§1.9; component-internal strings come from 03 §3 and the design system READMEs.
 * Error texts per code are in ./errors.ts (generated from 08).
 *
 * Brand names are never written here (canon §1, scripts/check-brand.mjs): strings that name a brand use the
 * `{brand}` placeholder (staff brand) and are filled with `fmt()` + `useBrand()`.
 * Keys are stable identifiers; change the text, not the key.
 */

// ---------------------------------------------------------------- 02 §8.1 statuses

export const ticketStatus = {
  received: 'مستلمة',
  parking: 'جارٍ الصف',
  parked: 'متوقفة',
  requested: 'مطلوبة',
  assigned: 'مُسندة',
  assigned_waiting: 'محجوزة تالية',
  retrieving: 'جارٍ الإحضار',
  ready: 'جاهزة',
  delivered: 'مُسلّمة',
  reparking: 'جارٍ إعادة الصف',
  voided: 'ملغاة',
} as const;

export const driverState = {
  available: 'متاح',
  intake_parking: 'يسجل/يصف',
  retrieving: 'يحضر/يسلّم',
  busy_with_next: 'مشغول + مهمة تالية',
  on_break: 'استراحة',
  off_duty: 'خارج الوردية',
} as const;

export const connectionState = {
  online: 'متصل',
  uncertain: 'الاتصال غير مؤكد',
  offline: 'غير متصل',
} as const;

export const taskStatus = {
  queued: 'في الطابور',
  offered: 'معروض',
  broadcast: 'بث',
  assigned_waiting: 'محجوز تالٍ',
  accepted: 'مقبول',
  in_progress: 'جارٍ التنفيذ',
  completed: 'مكتمل',
  canceled: 'ملغى',
} as const;

export const taskType = {
  park: 'صف',
  retrieve: 'إحضار',
  repark: 'إعادة صف',
} as const;

export const waLinkStatus = {
  none: 'غير مربوطة',
  pending_send: 'جارٍ الإرسال',
  pending_confirmation: 'بانتظار تأكيد السائق',
  linked: 'مربوطة',
  failed: 'تعذر الإرسال',
  opted_out: 'أوقف العميل الرسائل',
} as const;

export const inspectionStatus = {
  pending: 'لم يكتمل بعد',
  complete: 'مكتمل',
  incomplete: 'غير مكتمل',
  exception_approved: 'استثناء معتمد',
} as const;

export const paymentStatus = {
  not_required: 'غير مطلوب',
  due: 'مستحق',
  collected: 'محصّل',
  waived: 'معفى',
} as const;

export const paymentMethod = {
  cash: 'نقدًا',
  pos: 'شبكة (نقاط بيع)',
} as const;

export const waMessageStatus = {
  queued: 'في الطابور',
  sent: 'أُرسلت',
  delivered: 'وصلت',
  read: 'قُرئت',
  failed: 'فشلت',
  skipped: 'تُجووزت',
  received: 'واردة',
} as const;

export const eventStatus = {
  draft: 'مسودة',
  open: 'مفتوح',
  closing: 'قيد الإغلاق',
  closed: 'مغلق',
  canceled: 'ملغى',
} as const;

export const shiftStatus = {
  scheduled: 'مجدولة',
  open: 'مفتوحة',
  closed: 'مغلقة',
} as const;

export const transferStatus = {
  pending: 'مجدول',
  blocked: 'متعثر',
  completed: 'تم',
  canceled: 'ملغى',
} as const;

export const userStatus = {
  active: 'نشط',
  disabled: 'معطّل',
} as const;

export const incidentStatus = {
  open: 'مفتوحة',
  in_review: 'قيد المراجعة',
  resolved: 'محلولة',
  closed: 'مغلقة',
} as const;

export const incidentSeverity = {
  low: 'منخفضة',
  medium: 'متوسطة',
  high: 'عالية',
} as const;

export const alertSeverity = {
  info: 'معلومة',
  warning: 'تحذير',
  critical: 'حرج',
} as const;

export const alertStatus = {
  open: 'مفتوح',
  acknowledged: 'مستلم',
  resolved: 'محلول',
} as const;

// ---------------------------------------------------------------- 02 §8.2 alert, incident and custody types

export const alertType = {
  no_drivers_on_duty: 'لا يوجد سائقون في الوردية',
  request_unaccepted: 'طلب لم يُقبل في الوقت المحدد',
  next_task_waiting_long: 'مهمة تالية تنتظر طويلًا',
  idle_driver_while_next_waiting: 'سائق متاح والطلب الأقدم محجوز تالٍ',
  ready_not_collected: 'مركبة جاهزة لم تُستلم',
  wa_send_failed: 'فشل إرسال رسالة واتساب',
  wa_channel_down: 'قناة واتساب متوقفة',
  driver_connection_lost_with_custody: 'انقطع اتصال سائق بعهدته عناصر',
  handover_code_locked: 'رمز تسليم مقفل',
  inspection_incomplete: 'فحص غير مكتمل',
  draft_abandoned: 'مسودة استلام متروكة',
  transfer_blocked: 'نقل سائق متعثر',
  outbox_lag: 'تأخر معالجة الأحداث',
  push_failed_repeatedly: 'فشل متكرر لإشعارات جهاز',
  task_stuck: 'مهمة متوقفة',
  wa_webhook_silent: 'لا تصل أحداث واتساب',
} as const;

export const incidentType = {
  key_missing: 'مفتاح مفقود',
  vehicle_damage: 'ضرر في المركبة',
  customer_absent: 'غياب العميل',
  manual_verification: 'تحقق يدوي',
  lost_ticket: 'فقد التذكرة',
  payment_discrepancy: 'فرق تحصيل',
  inspection_incomplete: 'فحص غير مكتمل',
  wrong_vehicle: 'مركبة خاطئة',
  custody_mismatch: 'عدم تطابق العهدة',
  other: 'أخرى',
} as const;

export const custodyReason = {
  intake: 'استلام من العميل',
  parked: 'صف',
  key_deposited: 'إيداع المفتاح',
  key_pickup: 'استلام المفتاح',
  retrieval_start: 'بدء الإحضار',
  handover: 'تسليم للعميل',
  repark: 'إعادة صف',
  official_transfer: 'نقل عهدة رسمي',
  withdrawal_release: 'تحرير عند السحب',
  manual_reconcile: 'مطابقة يدوية',
  correction: 'تصحيح',
} as const;

/** Custody holder; `{name}` / `{label}` are filled from the data. */
export const custodyHolder = {
  customer: 'العميل',
  driver: 'السائق {name}',
  spot: 'الموقف {label}',
  key_slot: 'الخانة {label}',
  supervisor: 'المشرف {name}',
  unknown: 'غير معروف',
} as const;

export const mediaKind = {
  photo_front: 'الأمام',
  photo_rear: 'الخلف',
  photo_right: 'الجانب الأيمن',
  photo_left: 'الجانب الأيسر',
  photo_extra: 'إضافية',
  photo_damage: 'ضرر',
} as const;

// ---------------------------------------------------------------- 02 §8.3 repeated buttons

export const buttons = {
  continue: 'متابعة',
  cancel: 'إلغاء',
  save: 'حفظ',
  confirm: 'تأكيد',
  retry: 'إعادة المحاولة',
  back: 'العودة',
  open: 'فتح',
  close: 'إغلاق',
  refresh: 'تحديث',
  syncNow: 'مزامنة الآن',
  gotIt: 'فهمت',
} as const;

// ---------------------------------------------------------------- 02 §8.4 intake pick lists

/** Stored as English keys, translated in the UI (02 §9.3 item 16). `other` opens a free-text field. */
export const vehicleColor = {
  white: 'أبيض',
  black: 'أسود',
  silver: 'فضي',
  gray: 'رمادي',
  red: 'أحمر',
  blue: 'أزرق',
  navy: 'كحلي',
  green: 'أخضر',
  beige: 'بيج',
  brown: 'بني',
  gold: 'ذهبي',
  yellow: 'أصفر',
  orange: 'برتقالي',
  other: 'أخرى',
} as const;

export const vehicleMake = {
  toyota: 'تويوتا',
  hyundai: 'هيونداي',
  nissan: 'نيسان',
  kia: 'كيا',
  lexus: 'لكزس',
  ford: 'فورد',
  chevrolet: 'شيفروليه',
  gmc: 'جي إم سي',
  mercedes: 'مرسيدس',
  bmw: 'بي إم دبليو',
  honda: 'هوندا',
  mazda: 'مازدا',
  mitsubishi: 'ميتسوبيشي',
  land_rover: 'لاند روفر',
  audi: 'أودي',
  geely: 'جيلي',
  changan: 'شانجان',
  mg: 'إم جي',
  other: 'أخرى',
} as const;

export const onBehalfReason = {
  paper_ticket: 'العميل حضر بتذكرة ورقية',
  no_whatsapp: 'العميل لا يستخدم واتساب',
  wa_down: 'واتساب متوقف',
  verbal: 'طلب شفهي من العميل',
  other: 'أخرى',
} as const;

// ---------------------------------------------------------------- shared UI states (02 §1.6, §1.9)

export const ui = {
  loading: 'جارٍ…',
  loadingPage: 'جارٍ التحميل',
  syncing: 'جارٍ المزامنة…',
  lastSync: 'آخر مزامنة {time}',
  lastSyncLabel: 'آخر مزامنة',
  requestId: 'رمز المتابعة: {id}',
  forbiddenPage: 'لا تملك صلاحية عرض هذه الصفحة.',
  notFound: 'لم نجد هذا العنصر. ربما أُغلق أو تغيّر.',
  sessionExpired: 'انتهت الجلسة. سجّل الدخول للمتابعة.',
  sessionRevoked: 'أُنهيت جلستك.',
  permissionDenied: 'لا تملك صلاحية هذا الإجراء.',
  scopeDenied: 'هذا العنصر خارج نطاق موقعك.',
  validation: 'راجع الحقول المظللة.',
  versionConflict: 'تغيّرت بيانات هذا السجل. حدّثنا الشاشة؛ راجعها ثم أعد المحاولة.',
  invalidState: 'لا يمكن تنفيذ هذا الإجراء في الحالة الحالية.',
  idempotencyInProgress: 'جارٍ تنفيذ طلبك السابق…',
  idempotencyConflict: 'حدث تعارض في الطلب. أعد المحاولة.',
  rateLimited: 'طلبات كثيرة. انتظر قليلًا ثم حاول.',
  internal: 'حدث خطأ غير متوقع. رمز المتابعة: {id}',
  unavailable: 'الخدمة غير متاحة مؤقتًا. حاول بعد قليل.',
  dutyRequired: 'ابدأ ورديتك أولًا.',
  assignmentRequired: 'لا يوجد تعيين نشط لك على هذا الموقع. تواصل مع مشرفك.',
  reasonRequired: 'اكتب سبب هذا الإجراء.',
  noResponse: 'تعذر الوصول للخادم. سنعيد إرسال الطلب نفسه دون تكرار.',
  offline: 'لا يوجد اتصال بالإنترنت.',
  /** Success toast of setup commands (02 §1.6 names the toast, not its text; docs/progress/notes/pnt-023.md). */
  saved: 'تم الحفظ.',
  /** Placeholder screens until their ticket lands (not part of 02; see docs/progress/notes/pnt-021.md). */
  placeholderTitle: 'قيد الإنشاء',
  placeholderBody: 'تُبنى هذه الشاشة في مرحلة لاحقة من الخطة.',
  notFoundPage: 'الصفحة غير موجودة.',
} as const;

// ---------------------------------------------------------------- navigation (02 §1.3, §1.4; 03 §3.2)

export const nav = {
  home: 'الرئيسية',
  vehicles: 'المركبات',
  account: 'حسابي',
  ops: 'التشغيل',
  drivers: 'السائقون',
  venues: 'المواقع والحفلات',
  reports: 'التقارير',
  admin: 'الإدارة',
  alerts: 'التنبيهات',
  menu: 'القائمة',
  mainNav: 'التنقل الرئيسي',
  sideNav: 'أقسام لوحة المشرف',
  logout: 'تسجيل الخروج',
  switchToDriver: 'التبديل إلى واجهة السائق',
  backToOps: 'العودة إلى لوحة التشغيل',
  back: 'رجوع',
} as const;

// ---------------------------------------------------------------- screens

/** D-01 — الدخول */
export const d01 = {
  title: 'تسجيل الدخول',
  phoneLabel: 'رقم الجوال',
  phonePlaceholder: '5X XXX XXXX',
  secretLabel: 'الرقم السري',
  submit: 'دخول',
  staffLink: 'دخول المشرفين والإدارة',
  forgot: 'نسيت الرقم السري؟ تواصل مع مشرفك.',
  offline: 'لا يوجد اتصال بالإنترنت.',
  phoneInvalid: 'أدخل رقم جوال سعودي صحيح يبدأ بـ 5.',
  reveal: 'إظهار',
  hide: 'إخفاء',
  lockedUntil: 'يمكنك المحاولة بعد {time}',
} as const;

/** D-02 — تغيير الرقم السري */
export const d02 = {
  title: 'تغيير الرقم السري',
  intro: 'اختر رقمًا سريًا من 6 أرقام لا يعرفه غيرك.',
  current: 'الرقم السري الحالي',
  next: 'الرقم السري الجديد',
  confirm: 'تأكيد الرقم الجديد',
  hint: 'لا تستخدم أرقامًا متكررة أو متسلسلة مثل 111111 أو 123456.',
  submit: 'حفظ والمتابعة',
  mismatch: 'الرقمان غير متطابقين.',
  currentWrong: 'الرقم السري الحالي غير صحيح.',
  weak: 'اختر رقمًا سريًا أقوى.',
} as const;

/** D-03 — بدء الوردية واختبار الصوت */
export const d03 = {
  title: 'بدء الوردية',
  assignment: 'تعيينك: {venue}',
  shiftOpenSince: 'الوردية: مفتوحة منذ {time}',
  shiftOpen: 'الوردية: مفتوحة',
  openEvents: 'الحفلات المفتوحة: {events}',
  start: 'بدء الوردية',
  logout: 'تسجيل الخروج',
  notificationsBanner: 'إشعارات الجهاز مساعدة فقط. أبقِ {brand} مفتوحًا أثناء الوردية لتسمع الطلبات.',
  noAssignment: 'لا يوجد تعيين نشط لك على أي موقع. تواصل مع مشرفك لتعيينك.',
  shiftNotOpen: 'لا توجد وردية مفتوحة في {venue} الآن. اطلب من المشرف فتح الوردية.',
  checks: {
    audio: 'الصوت',
    notifications: 'إشعارات الجهاز',
    wakeLock: 'إبقاء الشاشة مضاءة',
  },
  audio: {
    untested: 'لم يُختبر',
    ok: 'يعمل',
    notHeard: 'لم يُسمع',
    blocked: 'محجوب',
  },
  notifications: {
    off: 'غير مفعّلة',
    on: 'مفعّلة',
    denied: 'مرفوضة',
    unsupported: 'غير مدعومة على هذا المتصفح',
    needsInstall: 'تتطلب الإضافة للشاشة الرئيسية',
  },
  wakeLock: {
    supported: 'مدعوم',
    unsupported: 'غير مدعوم',
  },
  testAudio: 'تفعيل واختبار الصوت',
  enableNotifications: 'تفعيل الإشعارات',
  how: 'كيف؟',
  heardQuestion: 'هل سمعت النغمة؟',
  heardYes: 'نعم، سمعتها',
  heardNo: 'لا',
  notHeardHint: 'ارفع صوت الجهاز وأوقف الوضع الصامت ثم أعد الاختبار.',
  deniedHint: 'يمكنك تفعيلها لاحقًا من إعدادات المتصفح. الوظائف الأساسية تعمل دونها.',
  untestedConfirm: 'لم تختبر الصوت بعد، وقد لا تسمع طلبات الإحضار. هل تريد البدء الآن؟',
  testNow: 'اختبار الصوت الآن',
  startWithoutTest: 'البدء دون اختبار',
} as const;

/** D-04 — الرئيسية */
export const d04 = {
  intake: 'استلام مركبة',
  currentTask: 'المهمة الحالية',
  nextTask: 'المهمة التالية',
  offerSection: 'طلب الإحضار',
  emptyTitle: 'لا توجد طلبات إحضار الآن',
  emptyBody: 'ستسمع تنبيهًا عند وصول طلب.',
  onBreak: 'أنت في استراحة ولن تصلك الطلبات.',
  endBreak: 'إنهاء الاستراحة',
  /** Why «استلام مركبة» is disabled, by driver_state. */
  disabled: {
    intake_parking: 'أكمل تسجيل أو صف المركبة الحالية أولًا',
    retrieving: 'لديك مهمة إحضار جارية',
    busy_with_next: 'لديك مهمة إحضار جارية',
    on_break: 'أنت في استراحة',
  },
  noOpenEvent: 'لا يوجد حفل مفتوح في الموقع الآن. تواصل مع المشرف.',
  /**
   * 01 FR-DUTY-02 «تحذير دائم ظاهر في D-04» after a start without a heard sound test: 02 D-03's sentence (the
   * not-heard case says D-03's hint, «ارفع صوت الجهاز…»), with «تفعيل واختبار الصوت».
   */
  audioUntested: 'لم تختبر الصوت بعد، وقد لا تسمع طلبات الإحضار.',
  chooseEvent: 'لأي حفل هذه المركبة؟',
  /** TaskCard rows of the D-04 table: heading before «#n», the stage line, the button. */
  task: {
    intake: { heading: 'تسجيل مركبة', line: 'أكمل بيانات الاستلام', action: 'متابعة التسجيل' },
    park: { heading: 'صف', line: 'اركن المركبة ثم سجّل الموقف وخانة المفتاح', action: 'إتمام الصف' },
    repark: {
      heading: 'إعادة صف',
      line: 'أعد المركبة إلى موقف وسجّل الموقف وخانة المفتاح',
      action: 'إتمام إعادة الصف',
    },
    key: { heading: 'إحضار', line: 'استلم المفتاح من الخانة {slot}', action: 'متابعة' },
    start: { heading: 'إحضار', line: 'ابدأ الإحضار من الموقف {spot}', action: 'متابعة' },
    retrieving: { heading: 'جارٍ الإحضار', line: 'عند الوصول اضغط «جاهزة»', action: 'متابعة' },
    /** The line is «منذ {مدة}» = `components.time.sinceMinutes` (02 §1.2 «منذ 3 د»). */
    ready: { heading: 'بانتظار العميل', action: 'التسليم' },
  },
  /** The reserved next task: badge, then «منذ {مدة}» since the request and this line. */
  reserved: 'محجوزة لك',
  nextLine: 'تبدأ بعد إنهاء مهمتك الحالية. لا تبدأ الحركة قبل ذلك.',
  promoted: 'بدأت مهمتك التالية: #{n}',
  goToTask: 'الانتقال',
} as const;

/** D-05 — استلام مركبة (1): المركبة والعميل */
export const d05 = {
  title: 'استلام مركبة · #{n}',
  steps: { vehicle: 'المركبة والعميل', keyPhotos: 'المفتاح والصور' },
  event: 'الحفل: {event}',
  plateIncomplete: 'أكمل أحرف اللوحة الثلاثة وأرقامها.',
  make: 'الشركة المصنعة',
  model: 'الطراز (اختياري)',
  color: 'اللون',
  paperSerial: 'رقم التذكرة الورقية',
  paperSerialPlaceholder: '004521',
  paperHint: 'انسخ الرقم المطبوع على الكعب كما هو.',
  /** «تذكرة العميل» (SegmentedControl) and «طريقة الربط» (Radio) — 02 D-05 «قناة العميل». */
  channel: 'تذكرة العميل',
  channels: { whatsapp: 'واتساب', paper: 'تذكرة ورقية', app: 'تطبيق العميل' },
  /**
   * O-01 (V2-013, DEC-500): «مسح بطاقة العميل» — the entry pass the customer shows in the app (C-11). Not in 02 as
   * V1 copy: added with the D-05 V2 note (02 D-05). No brand name in the staff sentences (canon §1 rule 2).
   */
  pass: {
    scan: 'مسح بطاقة العميل',
    scanHint: 'إن كانت لدى العميل بطاقة دخول في التطبيق، امسحها لتعبئة السيارة وربط الزيارة بحسابه.',
    sheetTitle: 'مسح بطاقة العميل',
    aim: 'وجّه الكاميرا إلى رمز بطاقة الدخول في جوال العميل.',
    starting: 'جارٍ تشغيل الكاميرا…',
    checking: 'جارٍ التحقق من البطاقة…',
    notPass: 'هذا الرمز ليس بطاقة دخول. اطلب من العميل فتح «بطاقة الدخول» في التطبيق.',
    cameraDenied: 'لا إذن باستخدام الكاميرا. اسمح بها من إعدادات المتصفح ثم حاول مجددًا.',
    cameraUnavailable: 'تعذّر تشغيل الكاميرا على هذا الجهاز.',
    retry: 'امسح مجددًا',
    linkedTitle: 'بطاقة العميل',
    customer: 'العميل: {name}',
    customerUnnamed: 'عميل التطبيق',
    vehicleFilled: 'عُبّئت السيارة من حساب العميل. راجعها قبل المتابعة.',
    vehicleManual: 'السيارة المختارة ليست في حساب العميل. أكمل بياناتها يدويًا.',
    noWhatsapp: 'يتابع العميل زيارته في التطبيق، ولا تُرسل له رسالة واتساب.',
    useOther: 'استخدم واتساب أو تذكرة ورقية بدلًا من ذلك',
  },
  linkMethod: 'طريقة الربط',
  methods: { direct: 'رقم جوال العميل', qr: 'رمز QR يمسحه العميل' },
  phone: 'جوال العميل',
  /**
   * The question read to the customer names the business (12 §7.1, F-17): the customer brand comes from the
   * settings (`{customer}`, canon §1 rule 4). The checkbox itself is `d13.consent` (DEC-PROPOSED-11 of
   * notes/s5-web.md: no brand in the staff sentence) — docs/progress/notes/driver-gaps.md.
   */
  consentHint: 'اسأل العميل: «هل توافق أن تصلك تذكرة السيارة وتحديثاتها من {customer} على واتساب؟»',
  /** The local check of the consent box before «التالي» (02 D-05 `CONSENT_REQUIRED` row). */
  consentRequired: 'لا نرسل واتساب دون موافقة العميل.',
  next: 'التالي',
  notSaved: 'لم تُحفظ الخطوة الأولى على الخادم بعد؛ سنعيد المحاولة تلقائيًا.',
  /** The request banner over the intake (02 D-05 «عند بث أثناء التسجيل»), with «عرض» opening D-09. */
  openRequest: 'طلب إحضار مفتوح — يمكنك حجزه كمهمة تالية',
  cancelTitle: 'إلغاء الاستلام؟',
  cancelConfirm: 'إلغاء الاستلام',
  cancelKeep: 'متابعة التسجيل',
  canceled: 'أُلغي الاستلام',
  // not in 02 (docs/progress/notes/pnt-035.md): labels of the «أخرى» free-text fields
  makeOther: 'اسم الشركة',
  colorOther: 'وصف اللون',
} as const;

/** D-06 — استلام مركبة (2): المفتاح والصور */
export const d06 = {
  keyTag: 'رقم علاقة المفتاح',
  /** DEC-409: the ticket number on the tag identifies the key while offline */
  keyTagHint: 'اكتب رقم التذكرة #{n} على علاقة المفتاح أو ملصقها.',
  photos: 'صور الحالة ({n} من {total})',
  damagePhoto: 'صورة ضرر',
  notes: 'ملاحظات الأضرار (اختياري)',
  incomplete: 'الفحص غير مكتمل: {n} من {total} صور.',
  submit: 'إتمام التسجيل',
  submitWaiting: 'إتمام التسجيل (بانتظار رفع {n} صورة)',
  continueWithout: 'المتابعة دون انتظار',
  inspectionTitle: 'الفحص غير مكتمل ({n} من {total} صور). المتابعة ستُبلغ المشرف لاعتماد استثناء.',
  completePhotos: 'إكمال الصور',
  continueAndNotify: 'متابعة وإبلاغ المشرف',
  needsConnection: 'يلزم الاتصال لإتمام التسجيل',
} as const;

/**
 * O-02 (V2-014, DEC-502): the entitlement badge of the ticket on D-05, D-10, D-11 and S-03 — «مشمول» when nothing is
 * collected at the handover, «يدفع X» when the fee is due (docs/v2/02 §3, 04 §2).
 */
export const entitlementBadge = {
  label: 'الأهلية',
  included: 'مشمول',
  /** V2-033 (O-02, DEC-535): the brand filled with `fmt` + `useBrand()` (canon §1: never a literal) */
  subscription: 'مشترك {brand}',
  /** V2-033 (01 §4): the scanned customer subscribes here, for another vehicle */
  subscriptionNotCovered: 'مشترك — هذه السيارة غير مشمولة',
  appPaid: 'مدفوع في التطبيق',
  pays: 'يدفع {amount}',
  /** the intake driver does not see the fee (09 §5.1): the due state only */
  paysAtHandover: 'يدفع عند التسليم',
} as const;

/** D-07 — ربط واتساب (أ الإرسال المباشر، ب لوحة العميل، ج التذكرة الورقية) */
export const d07 = {
  /** V2-013 (DEC-503): an app ticket (the entry pass) has no WhatsApp link to make */
  appTitle: 'تذكرة التطبيق · #{n}',
  appText: 'العميل يتابع زيارته في التطبيق، ولا تُرسل لهذه التذكرة رسائل واتساب.',
  paperTitle: 'تذكرة ورقية · #{n}',
  paperText: 'سلّم العميل الكعب رقم {serial}، وعلّق الجزء الآخر على المفتاح.',
  stubGiven: 'سلّمت الكعب للعميل',
  toParking: 'متابعة إلى الصف',
  // الوضع أ — إرسال مباشر لرقم العميل
  title: 'ربط واتساب · #{n}',
  status: { pending_send: 'جارٍ الإرسال…', linked: 'أُرسلت', failed: 'تعذر الإرسال' },
  /**
   * 02's «أُرسلت تذكرة «…» إلى الرقم المنتهي بـ 123.» without the customer brand: canon §1 rule 2 keeps it
   * on the QR panel only (not in 02 as worded; docs/progress/notes/driver-gaps.md).
   */
  sentTo: 'أُرسلت تذكرة واتساب إلى الرقم المنتهي بـ {digits}.',
  sentHint: 'يستطيع العميل طلب سيارته من زر «طلب السيارة» في الرسالة.',
  notReceived: 'العميل لم تصله الرسالة؟',
  notReceivedHint: 'تأكد مع العميل من الرقم، أو اطلب منه مسح رمز QR.',
  failed: 'تعذر إرسال التذكرة. قد لا يكون الرقم على واتساب.',
  resend: 'إعادة الإرسال',
  viaQr: 'الربط عبر QR',
  paper: 'تذكرة ورقية',
  /** The channel is down while W-01 waits (02 D-07 `WA_CHANNEL_UNAVAILABLE` row; 12 §7.3). */
  channelDown: 'واتساب متوقف مؤقتًا. سلّم العميل تذكرة ورقية.',
  // الوضع ب — لوحة QR (علامة العميل) ومنطقة السائق
  qrMeta: '{venue} · تذكرة {n} · صالح لمدة {ttl}',
  waiting: 'بانتظار رسالتك…',
  expired: 'انتهت صلاحية الرمز.',
  /**
   * The code is shown from the reply that issued it only (09 §5.1): after a reload, a rejected sender or the
   * paper fallback there is none to show until «رمز جديد» (not in 02; docs/progress/notes/driver-gaps.md).
   */
  noCode: 'اضغط «رمز جديد» ليظهر رمز QR للعميل.',
  newCode: 'رمز جديد',
  changeMethod: 'تغيير الطريقة',
  fullscreen: 'ملء الشاشة',
  confirmTitle: 'وصلت رسالة الربط من رقم ينتهي بـ {digits}.',
  /** The sender's number is not on the ticket's projection (F-21 username, or a parked ticket): not in 02. */
  confirmTitleUnknown: 'وصلت رسالة الربط.',
  confirmQuestion: 'هل هو جوال العميل الذي أمامك؟',
  confirmYes: 'نعم، اربط التذكرة',
  confirmNo: 'لا، ليس هو',
  linked: 'تم الربط — وصلت التذكرة للعميل.',
  /** «بعد المغادرة»: W-01 failed after the driver left D-07 (a frame notice with «فتح» → D-13). */
  sendFailedAfter: 'تعذر إرسال تذكرة #{n} للعميل.',
} as const;

/** D-08 — إتمام الصف (وإعادة الصف) */
export const d08 = {
  title: 'إتمام الصف',
  reparkTitle: 'إعادة الصف',
  early: 'العميل طلب السيارة أثناء الصف. سيُنشأ طلب الإحضار فور إتمام الصف.',
  zone: 'المنطقة',
  spot: 'الموقف',
  noSpot: 'بدون موقف محدد',
  spotNote: 'وصف المكان',
  spotNotePlaceholder: 'بجانب البوابة 3',
  board: 'لوحة المفاتيح',
  slot: 'الخانة',
  deposited: 'أودعت المفتاح في الخانة المختارة',
  /** DEC-409: the spot written on the tag before it goes on the board (and struck through on a repark) */
  spotOnTag: 'اكتب الموقف على علاقة المفتاح قبل تعليقها في الخانة.',
  spotOnTagRepark: 'اشطب الموقف السابق على العلاقة واكتب الجديد.',
  submit: 'تم الصف',
  parked: 'تم صف #{n}',
  chooseBoth: 'اختر الموقف وخانة المفتاح.',
  needsConnection: 'يلزم الاتصال لتسجيل الصف',
  /** DEC-638 / DEC-640: a chosen spot or slot folds into one line; one key board needs no list */
  chosenSpot: 'الموقف: {spot}',
  chosenSlot: 'الخانة: {board} · {slot}',
  slotOfBoard: 'الخانة · {board}',
  change: 'تغيير',
} as const;

/** D-09 — بطاقة العرض والبث */
export const d09 = {
  accepted: 'قبلت الطلب #{n}',
  reserved: 'حُجز الطلب #{n} كمهمة تالية. لا تبدأ قبل إنهاء مهمتك الحالية.',
  /** `task.claimed` while the card was on screen (toast, no sound). */
  claimedByOther: 'قبل الطلب سائق آخر',
  /** The single offer reached zero (for a second, then the card leaves). */
  expired: 'انتهى العرض',
  /** The banner over the other driver screens opens D-09 in a Sheet (02 D-05, D-09). */
  show: 'عرض',
  /** «الحالات: بلا اتصال: الزر معطل والنص …» (02 D-09; 03 §6: 02's text over 03 §4.4's «يتطلب اتصالًا»). */
  offline: 'لا يمكن القبول دون اتصال',
} as const;

/** D-10 — المهمة الحالية (الإحضار) */
export const d10 = {
  title: 'إحضار · #{n}',
  waiting: 'ينتظر العميل منذ {time}',
  keySlot: 'خانة المفتاح: {board} · {slot}',
  spot: 'الموقف: {spot} (المنطقة {zone})',
  damageNotes: 'ملاحظات الأضرار: {notes}',
  photos: 'الصور',
  pickedUp: 'استلمت المفتاح',
  startRetrieval: 'بدء الإحضار',
  ready: 'وصلت — جاهزة',
  handover: 'التسليم',
  stopAtHandover: 'توقف عند نقطة التسليم',
  startHint: 'عند البدء يصل العميل إشعار «جارٍ إحضار سيارتك».',
  readyHint: 'عند الضغط يصل العميل رمز التسليم. لا تطلب الرمز قبل هذه الخطوة.',
  needsConnection: 'يلزم الاتصال لتأكيد كل خطوة',
  report: 'إبلاغ عن مشكلة',
  /** W-05 failed (02 D-10 «فشل رسالة العميل»; a driver sees the W-01 and W-05 states only, 09 §5.1). */
  messageFailed: 'تعذر إرسال الرسالة للعميل. أُبلغ المشرف.',
} as const;

/** D-11 — التسليم والتحصيل */
export const d11 = {
  title: 'التسليم · #{n}',
  askCode: 'اطلب من العميل رمز التسليم',
  /**
   * 02 D-11's «[Hint] الرمز من 6 أرقام ووصل العميل في رسالة «…».» without the customer brand (canon §1 rule 2
   * keeps it on D-07, S-03 and S-13 only): not in 02 as worded — docs/progress/notes/driver-gaps.md.
   */
  codeHint: 'الرمز من 6 أرقام ووصل العميل في رسالة واتساب.',
  codeMeta: 'المحاولات المتبقية: {n} · صالح حتى {time}',
  askStub: 'اطلب من العميل كعب التذكرة الورقية',
  stub: 'رقم الكعب',
  payment: 'التحصيل',
  amountDue: 'المبلغ المستحق: {amount}',
  method: 'طريقة التحصيل',
  posReference: 'رقم إيصال الشبكة (اختياري)',
  posHint: 'رقم الإيصال فقط — لا تُدخل رقم البطاقة.',
  received: 'استلمت المبلغ',
  submit: 'تأكيد التسليم',
  delivered: 'تم تسليم #{n}',
  customerNotified: 'وصل العميل تأكيد التسليم.',
  promoted: 'مهمتك التالية بدأت الآن: #{n}',
  newCode: 'إرسال رمز جديد',
  resent: 'أُرسل رمز جديد للعميل. الرمز السابق لم يعد صالحًا.',
  offline: 'لا يمكن التسليم دون اتصال. انتظر عودة الاتصال أو اطلب المشرف.',
  /** «العميل لم يصله الرمز؟ │ إعادة الإرسال (متبقٍ 3)» and its Sheet (02 D-11). */
  notReceived: 'العميل لم يصله الرمز؟',
  resendLeft: 'إعادة الإرسال (متبقٍ {n})',
  resendCode: 'إعادة إرسال الرمز',
  askSupervisor: 'طلب المشرف (تحقق يدوي)',
} as const;

/** D-12 — المركبات */
export const d12 = {
  title: 'المركبات',
  search: 'ابحث برقم اللوحة أو رقم التذكرة',
  /** 02 D-12 «ربط الفلاتر بالحالات». */
  filters: {
    all: 'الكل',
    parked: 'متوقفة',
    requested: 'مطلوبة',
    retrieving: 'جارٍ الإحضار',
    ready: 'جاهزة',
    intake: 'قيد التسجيل والصف',
  },
  /** «مطلوبة» · منذ 1:40 — since the open request (`requested_at`). */
  since: 'منذ {time}',
  emptyAll: 'لا توجد مركبات مسجلة في الحفلات المفتوحة.',
  emptySearch: 'لا توجد مركبات مطابقة.',
} as const;

/** D-13 — تفاصيل المركبة */
export const d13 = {
  createdBy: 'سجّلها: {name} · {time}',
  channel: 'قناة العميل: {channel} «{status}»',
  /** A paper ticket has no WhatsApp link to state. */
  channelOnly: 'قناة العميل: {channel}',
  channelName: { whatsapp: 'واتساب', paper: 'تذكرة ورقية' },
  phone: 'الجوال: {phone}',
  spot: 'الموقف {label}',
  keySlot: 'خانة المفتاح {label}',
  photos: 'الصور',
  /** The S-03 row (02 S-03 «التحصيل: «مستحق»»): `payment_status` is in the minimal projection. */
  payment: 'التحصيل: «{status}»',
  onBehalf: 'طلب الإحضار نيابة عن العميل',
  onBehalfDone: 'سُجّل طلب الإحضار #{n}.',
  cancel: 'إلغاء طلب الإحضار',
  cancelTitle: 'إلغاء طلب الإحضار #{n}؟ سيُبلغ العميل بالإلغاء.',
  // INVALID_STATE_TRANSITION on the cancel shows the server's text (DEC-80; notes/s5-web.md DEC-PROPOSED-16)
  changePhone: 'تغيير رقم الجوال',
  newPhone: 'الرقم الجديد',
  verified: 'تحققت من صاحب المركبة أمامي',
  /**
   * 02 D-05's consent sentence without the customer brand: canon §1 rule 2 keeps that name off the staff
   * screens except D-07, S-03 and S-13 (docs/progress/notes/s5-web.md DEC-PROPOSED-11).
   */
  consent: 'وافق العميل على استلام رسائل واتساب لهذه التذكرة',
  phoneNote: 'ستُرسل تذكرة جديدة للرقم الجديد، وتتوقف أزرار الرسائل السابقة.',
  report: 'إبلاغ عن واقعة',
  /** The D-10 «إبلاغ عن مشكلة» types (02 D-10), the same Sheet. */
  reportTypes: {
    key_missing: 'المفتاح غير موجود في الخانة',
    vehicle_damage: 'ضرر لم يُسجّل',
    wrong_vehicle: 'المركبة ليست في الموقف / مركبة خاطئة',
    other: 'أخرى',
  },
  reportDescription: 'الوصف',
  reported: 'أُبلغ المشرف.',
  /** Shown when the WhatsApp link is `none` or `failed`; opens D-07 (02 D-13). */
  relink: 'إعادة الربط بواتساب',
} as const;

/** D-14 — حسابي */
export const d14 = {
  title: 'حسابي',
  venueLine: 'الموقع: {venue} · بدأت الوردية {time}',
  venueOnly: 'الموقع: {venue}',
  cash: 'نقد بعهدتك: {amount}',
  breakToggle: 'استراحة',
  lastTest: 'آخر اختبار {time}',
  setup: 'إعداد',
  wakeLock: 'إبقاء الشاشة مضاءة أثناء الوردية',
  /** DUTY_END_BLOCKED_CUSTODY (02 D-14): «لا يمكن إنهاء الوردية وبعهدتك: مفتاح #125 · مهمة تالية #131. …» */
  endBlocked: 'لا يمكن إنهاء الوردية وبعهدتك: {items}. أنهِها أو سلّمها للمشرف.',
  /** `details.items[].type` in that sentence. */
  custodyItem: {
    vehicle: 'مركبة',
    key: 'مفتاح',
    task: 'مهمة',
    next_task: 'مهمة تالية',
    draft: 'مسودة استلام',
  },
  alerts: 'التنبيهات',
  appearance: 'المظهر',
  themeSystem: 'تلقائي',
  themeLight: 'فاتح',
  themeDark: 'داكن',
  changeSecret: 'تغيير الرقم السري',
  endShift: 'إنهاء الوردية',
  logout: 'تسجيل الخروج',
  version: 'الإصدار {version} · الجهاز {device}',
  logoutDuringDuty: 'أنهِ ورديتك قبل تسجيل الخروج حتى لا تُحسب متاحًا.',
  endAndLogout: 'إنهاء الوردية والخروج',
  endShiftConfirm: 'إنهاء الوردية؟ لن تصلك طلبات بعد الآن.',
  addToHomeLink: 'كيف أضيف {brand} إلى الشاشة الرئيسية؟',
  /** «دليل الإضافة للشاشة الرئيسية» (Sheet shared with D-03). */
  guide: {
    iphone: [
      'افتح {brand} في Safari.',
      'اضغط زر المشاركة.',
      'اختر «إضافة إلى الشاشة الرئيسية».',
      'افتح {brand} من الأيقونة الجديدة.',
      'من «حسابي» اضغط «تفعيل الإشعارات».',
    ],
    iphoneNote: 'إشعارات الويب على iPhone تتطلب إضافة الموقع للشاشة الرئيسية وإصدارًا حديثًا من iOS.',
    android: 'من قائمة المتصفح اختر «تثبيت التطبيق» أو «إضافة إلى الشاشة الرئيسية».',
    all: 'الإشعارات مساعدة فقط؛ لا تضمن صوتًا والجهاز مقفل أو صامت. أبقِ {brand} مفتوحًا أثناء الوردية.',
  },
} as const;

/** D-15 — حالات النظام */
export const d15 = {
  offline: 'لا يوجد اتصال. البيانات المعروضة من {time} وقد تكون قديمة.',
  offlineDetail: 'القبول والتسليم متوقفان حتى عودة الاتصال.',
  sessionTitle: 'انتهت جلستك',
  sessionReason: {
    transfer: 'تم نقلك إلى {venue}. سجّل الدخول لمتابعة العمل في موقعك الجديد.',
    disabled: 'تم تعطيل حسابك. تواصل مع الإدارة.',
    admin: 'أُنهيت جلستك من الإدارة. سجّل الدخول من جديد.',
    expired: 'انتهت مدة الجلسة. سجّل الدخول من جديد.',
  },
  login: 'تسجيل الدخول',
  audio: 'الصوت متوقف — اضغط هنا لتفعيله.',
  notificationsDenied: 'الإشعارات مرفوضة؛ أبقِ {brand} مفتوحًا لتسمع الطلبات.',
  update: 'يتوفر تحديث ل{brand}.',
  updateNow: 'تحديث الآن',
  whatsappDown:
    'رسائل واتساب للعملاء متوقفة مؤقتًا. استقبل الطلبات من العملاء مباشرة واستخدم التذكرة الورقية.',
  serviceUnavailable: 'النظام غير متاح مؤقتًا. اتبع الإجراء الورقي حتى عودة الخدمة.',
} as const;

/**
 * The operator banner over every staff and driver screen (V2-005, DEC-486): the organization is suspended or
 * terminated by the platform (`/v1/me` → `organization.operator_status`). The server refuses the new work itself.
 */
export const operatorBanner = {
  suspended:
    'حساب المشغّل معلّق من المنصة: لا يُفتح حفل ولا وردية ولا مناوبة ولا استلام جديد، وتكتمل التذاكر الجارية.',
  terminated: 'أُنهي حساب المشغّل في المنصة: لا يُفتح شيء جديد، وتبقى السجلات للاطلاع.',
} as const;

/** Setup-item status (venues, pools, zones, spots, boards, slots). */
export const setupStatus = {
  active: 'نشط',
  inactive: 'معطّل',
} as const;

/**
 * In-app notices of the live driver app (14 §5.1, word for word; `{n}` is the ticket number — 14 §11 rule 2
 * writes «تذكرة 125» in these lines). Checked against docs/14 by test/copy.test.ts.
 */
export const live = {
  reminder: 'تذكير: الطلب ما زال بانتظار قبولك',
  withdrawn: 'سحب المشرف المهمة — تذكرة {n}. لا تُحضر السيارة.',
  canceled: 'أُلغي طلب الإحضار — تذكرة {n}',
  /** Supervisor cancel after the movement started (DEC-30): the holder's repark task, with «فتح» → D-08. */
  repark: 'أعد سيارة تذكرة {n} إلى الموقف وسجّل الموقف والمفتاح',
  /**
   * The request banner over D-12/D-13/D-14 and the task screens when the driver may accept it (the titles of
   * 14 §5.1; 02 has no banner text for an available driver: docs/progress/notes/s5-web.md).
   */
  offerSingle: 'طلب إحضار — تذكرة {n}',
  offerBroadcast: 'طلب مفتوح للجميع — تذكرة {n}',
  inPageOnly: 'وضع التنبيه: داخل الصفحة فقط — أبقِ الصفحة مفتوحة أثناء الوردية',
  pushNotReaching: 'الإشعارات لا تصل لجهازك — أعد تفعيلها',
  /** D-11 banners of 14 §5.1 (02 D-11 has no text for them): W-05 not sent, the code expired or locked. */
  codeSendFailed: 'تعذر إرسال رمز التسليم للعميل. أعد الإرسال أو اطلب استثناء المشرف.',
  codeExpired: 'انتهت صلاحية رمز التسليم — أعد الإرسال للعميل',
  codeLocked: 'تجاوز العميل عدد المحاولات — تواصل مع المشرف',
  /** 14 §3.4 handover.code_issued: a code this screen did not ask for (a supervisor's reissue, DEC-207). */
  codeIssued: 'أُرسل الرمز للعميل',
  /** 12 §7.6 / 14 §5.1: the customer stopped the messages («إيقاف») — a notice to the drivers concerned. */
  optedOut: 'العميل أوقف رسائل واتساب — سلّمه شفهيًا أو بالتذكرة الورقية',
} as const;

/**
 * The driver's connection sheet (02 §1.3) lists the screen wake lock (02 §1.10: a failed request is shown
 * there only). 02 names the check «إبقاء الشاشة مضاءة» with «مدعوم / غير مدعوم» (D-03); the live states are
 * not in 02 (docs/progress/notes/s5-web.md).
 */
export const connectionSheet = {
  wakeActive: 'مفعّل',
  wakeOff: 'متوقف',
  wakeFailed: 'تعذّر التفعيل',
} as const;

// ---------------------------------------------------------------- component-internal strings (03 §3)

export const components = {
  loadingLabel: 'جارٍ…',
  close: 'إغلاق',
  phonePrefix: '+966',
  code: {
    label: 'رمز التسليم',
    digit: 'الرقم {n}',
    attemptsLeft: 'المحاولات المتبقية: {n}',
    locked: 'تواصل مع المشرف',
  },
  offer: {
    single: 'طلب إحضار — لك',
    broadcast: 'طلب إحضار — لكل السائقين',
    accept: 'قبول الطلب',
    reserve: 'حجز كمهمة تالية',
    reserveNote: 'احجزه فقط وأنت متوقف. لا تستخدم الجوال أثناء القيادة.',
    viewOnly: 'لديك مهمة تالية محجوزة؛ لا يمكنك حجز أخرى.',
    waitingSince: 'ينتظر منذ {time}',
    waitingSinceLabel: 'ينتظر منذ',
    requiresConnection: 'يتطلب اتصالًا',
    announce: 'طلب إحضار جديد، تذكرة {n}',
    layer: 'طلبات الإحضار',
  },
  ring: {
    remaining: 'متبقٍ {n} ثانية',
  },
  task: {
    current: 'المهمة الحالية',
    next: 'المهمة التالية',
    nextBadge: 'تالية',
  },
  stepper: {
    key: 'المفتاح',
    retrieve: 'الإحضار',
    ready: 'جاهزة',
    handover: 'التسليم',
  },
  plate: {
    label: 'رقم اللوحة',
    /** 02 D-05 «[ ] لوحة غير سعودية» (03 §6: 02's text over 03 §3.7's «لوحة أخرى»). */
    other: 'لوحة غير سعودية',
    otherHint: 'اكتب اللوحة كما هي',
    saudi: 'لوحة سعودية',
    letters: 'أحرف اللوحة',
    selected: 'الأحرف المختارة',
    deleteLast: 'حذف آخر حرف',
    delete: 'حذف',
    aria: 'لوحة: {letters}، {digits}',
  },
  photo: {
    uploading: 'جارٍ الرفع',
    retry: 'إعادة المحاولة',
    capture: 'تصوير {angle}',
    recapture: 'إعادة تصوير {angle}',
    photoOf: 'صورة {angle}',
    extra: 'صورة إضافية',
  },
  qr: {
    title: 'اربط تذكرة سيارتك على واتساب',
    step1: 'امسح الرمز بكاميرا جوالك',
    step2: 'اضغط «إرسال» في واتساب',
    expiresIn: 'ينتهي الرمز خلال {ttl}',
    expiresInLabel: 'ينتهي الرمز خلال',
    expired: 'انتهت صلاحية الرمز',
    driverHint: 'ارفع سطوع الشاشة',
    alt: 'رمز QR لربط التذكرة على واتساب',
  },
  spot: {
    search: 'ابحث برقم الخانة',
    searchLabel: 'بحث عن خانة',
    choose: 'اختر الموقف',
    occupied: 'مشغول',
    note: 'ملاحظة نصية بدل الخانة',
  },
  search: {
    placeholder: 'ابحث برقم اللوحة أو رقم التذكرة',
    label: 'بحث',
    clear: 'مسح البحث',
  },
  filters: 'تصفية',
  colors: 'لون المركبة',
  queue: {
    unassigned: 'غير مُسند',
    waiting: 'ينتظر',
    changed: 'تغيّر',
  },
  driverRow: {
    current: 'الحالية',
    next: 'التالية',
    custody: 'العهدة: {n}',
  },
  alert: {
    ack: 'إقرار',
    resolve: 'حل',
    acked: 'أُقِرّ',
  },
  timeline: {
    failed: 'لم تُسلَّم الرسالة',
  },
  table: {
    prev: 'السابق',
    next: 'التالي',
  },
  dialog: {
    reason: 'السبب (إلزامي)',
  },
  banner: {
    enableAudio: 'تفعيل الصوت',
  },
  money: {
    currency: 'ر.س',
  },
  time: {
    sinceMinutes: 'منذ {n} د',
  },
} as const;

/** Everything in one object for discovery; prefer the named exports above in code. */
export const ar = {
  ticketStatus,
  driverState,
  connectionState,
  taskStatus,
  taskType,
  waLinkStatus,
  inspectionStatus,
  paymentStatus,
  paymentMethod,
  waMessageStatus,
  eventStatus,
  shiftStatus,
  transferStatus,
  userStatus,
  incidentStatus,
  incidentSeverity,
  alertSeverity,
  alertStatus,
  alertType,
  incidentType,
  custodyReason,
  custodyHolder,
  mediaKind,
  buttons,
  vehicleColor,
  vehicleMake,
  onBehalfReason,
  ui,
  nav,
  d01,
  d02,
  d03,
  d04,
  d05,
  d06,
  d07,
  d08,
  d09,
  d10,
  d11,
  d12,
  d13,
  d14,
  d15,
  live,
  connectionSheet,
  setupStatus,
  components,
} as const;
