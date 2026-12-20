/* Lucial Clinic, Mohandessin - demo content. English opens first.
   Photos: Lucial's Google Maps profile (enhanced). Videos: free Pexels stock clips (display only). Reviews: Google. No prices shown. */
const C = {
 key: 'lu', lang: 'en',
 name: { ar: 'لوشيال كلينك', en: 'Lucial Clinic' }, sub: { ar: 'ليزر وعناية بالبشرة · المهندسين', en: 'Laser & skin care · Mohandessin' },
 title: { ar: 'لوشيال كلينك | ليزر إزالة الشعر والعناية بالبشرة في المهندسين', en: 'Lucial Clinic | Laser hair removal & skin care in Mohandessin' },
 phone: '01099909876', phoneShow: '010 9990 9876', wa: '201099909876',
 soc: [['Google Maps', 'https://www.google.com/maps/search/?api=1&query=Lucial+Clinic+Mohandessin']],
 rating: '4.9', ratingTxt: { ar: '564 تقييمًا على جوجل', en: '564 Google reviews' },
 stats: [{ v: '4.9', ar: 'تقييم جوجل', en: 'Google rating' }, { v: '564', ar: 'تقييم', en: 'reviews' }, { v: '6', ar: 'علاجات', en: 'treatments' }, { v: '1 min', ar: 'لحجز جلسة', en: 'to book' }],
 marquee: { ar: ['ليزر إزالة الشعر', 'هيدرافيشال', 'IPL', 'تنظيف بشرة', 'تجديد بشرة', 'المهندسين'], en: ['Laser hair removal', 'HydraFacial', 'IPL', 'Deep cleansing', 'Skin renewal', 'Mohandessin'] },
 hero: { mode: 'cine', wide: 'laser-w', v: ['laser2', 'facial', 'face'] },
 cats: [{ id: 'laser', ar: 'ليزر', en: 'Laser' }, { id: 'skin', ar: 'البشرة', en: 'Skin' }],
 services: [
  { id: 'laser', cat: 'laser', v: 'laser', ar: 'ليزر إزالة الشعر', en: 'Laser hair removal', dAr: 'جلسات ليزر لكل مناطق الجسم، مع حماية البشرة قبل وبعد.', dEn: 'Laser sessions for every body area, with skin protection before and after.', meta: [{ ar: 'كل المناطق', en: 'All areas' }], incAr: ['كشف قبل الجلسة', 'حماية البشرة', 'متابعة'], incEn: ['Pre-session check', 'Skin protection', 'Follow-up'] },
  { id: 'ipl', cat: 'laser', v: 'ipl', ar: 'IPL', en: 'IPL', dAr: 'لتصبغات البشرة وتوحيد اللون.', dEn: 'For pigmentation and an even skin tone.', meta: [{ ar: 'توحيد اللون', en: 'Even tone' }], incAr: ['تقييم', 'جلسة', 'تعليمات'], incEn: ['Assessment', 'Session', 'Aftercare'] },
  { id: 'hydra', cat: 'skin', v: 'facial', ar: 'هيدرافيشال', en: 'HydraFacial', dAr: 'تنظيف عميق وترطيب، وبشرة منورة من أول جلسة.', dEn: 'Deep cleansing and hydration for a glow from the first session.', meta: [{ ar: '45 دقيقة', en: '45 min' }], incAr: ['تنظيف', 'تقشير', 'ترطيب'], incEn: ['Cleanse', 'Exfoliate', 'Hydrate'] },
  { id: 'rf', cat: 'skin', v: 'rf', ar: 'شد وتجديد البشرة', en: 'Skin tightening & renewal', dAr: 'جلسات لتحسين ملمس البشرة وشدها.', dEn: 'Sessions to refine texture and firm the skin.', meta: [{ ar: 'بجلسات', en: 'Course' }], incAr: ['تقييم', 'خطة جلسات', 'متابعة'], incEn: ['Assessment', 'Session plan', 'Follow-up'] }
 ],
 works: [
  { v: 'laser3', ar: 'الليزر', en: 'Laser', sAr: 'دقة', sEn: 'Precision' },
  { v: 'facial', ar: 'الهيدرافيشال', en: 'HydraFacial', sAr: 'نضارة', sEn: 'Glow' },
  { v: 'under', ar: 'منطقة صغيرة', en: 'Small areas', sAr: 'جلسة سريعة', sEn: 'Quick session' },
  { v: 'clinic', ar: 'العيادة', en: 'The clinic', sAr: 'هدوء', sEn: 'Calm' },
  { v: 'rf', ar: 'التجديد', en: 'Renewal', sAr: 'ملمس أنعم', sEn: 'Smoother skin' },
  { v: 'face', ar: 'النتيجة', en: 'The result', sAr: 'طبيعية', sEn: 'Natural' }
 ],
 wall: [{ img: 'media/g2.jpg', ar: 'الاستراحة', en: 'The lounge' }, { img: 'media/g7.jpg', ar: 'الاستقبال', en: 'Reception' }, { img: 'media/g0.jpg', ar: 'غرفة الليزر', en: 'Laser room' }, { img: 'media/g9.jpg' }, { img: 'media/g1.jpg' }, { img: 'media/g5.jpg' }, { img: 'media/g8.jpg' }, { img: 'media/g4.jpg' }, { img: 'media/g3.jpg' }],
 why: [
  { ar: 'دكاترة بيشرحوا', en: 'Doctors who explain', dAr: 'زوارنا بيقولوا: الدكاترة بيخلوكي مرتاحة وفاهمة كل حاجة.', dEn: 'Patients say the doctors make you comfortable and explain everything clearly.' },
  { ar: 'حماية البشرة', en: 'Skin protection', dAr: 'فكرة الـ Skin Protector في كل جلسة.', dEn: 'The Skin Protector step in every session.' },
  { ar: 'من غير انتظار', en: 'Little waiting', dAr: 'بتدخلي للدكتورة بسرعة، من غير ما تستني كتير.', dEn: 'You see the doctor quickly, without waiting around.' },
  { ar: 'مكان أنيق ومريح', en: 'Elegant and calm', dAr: 'استقبال ودود وجو هادي.', dEn: 'A friendly reception and a calm space.' }
 ],
 reviews: [
  { n: 'Rowan Badr', native: true, en: 'It was a really great experience with Dr. Donia during my laser hair removal session. She is very precise and trustworthy. The Skin Protector idea is brilliant, and the place is elegant, pleasant, and comfortable.', ar: 'تجربة رائعة جدًا مع د. دنيا في جلسة الليزر. دقيقة جدًا ومحل ثقة. فكرة الـ Skin Protector عبقرية، والمكان أنيق ومريح.' },
  { n: 'shayma bahri', native: true, en: 'Had a great HydraFacial experience at Lucial Clinic! The reception team was super welcoming and professional, and Dr. Esraa was amazing: so gentle, attentive, and thorough.', ar: 'تجربة هيدرافيشال رائعة في لوشيال! الاستقبال مرحب ومحترف جدًا، ود. إسراء كانت رائعة: رقيقة ومهتمة ودقيقة.' },
  { n: 'yomna atef', native: true, en: 'The clinic is absolutely amazing! Dr. Nermeen is so kind and welcoming. Kholoud and Nour at the reception are equally wonderful.', ar: 'العيادة رائعة جدًا! د. نرمين لطيفة ومرحبة جدًا، وخلود ونور في الاستقبال رائعين برضه.' },
  { n: 'Dr Shahenaz T Maksoud', native: true, en: 'Fantastic results and very professional clinic. You go in to see the doctor quickly and do not wait around.', ar: 'نتايج رائعة وعيادة محترفة جدًا. بتدخل للدكتور بسرعة ومن غير انتظار.' }
 ],
 visit: { addr: { ar: '41 شارع البطل أحمد عبد العزيز، المهندسين، الجيزة', en: '41 El-Batal Ahmed Abd El-Aziz St, Mohandessin, Giza' }, hours: { ar: 'بالحجز المسبق · كلمنا على واتساب', en: 'By appointment · message us on WhatsApp' }, map: 'https://www.google.com/maps/search/?api=1&query=30.0545058,31.2050832', q: '30.0545058,31.2050832' },
 form: {
  svcLabel: { ar: 'اختاري العلاج', en: 'Choose a treatment' },
  fields: [
   { k: 'date', type: 'date', def: 2, ar: 'اليوم', en: 'Day' },
   { k: 'time', type: 'times', opts: ['12:00', '14:00', '16:00', '18:00', '20:00'], ar: 'الساعة', en: 'Time' }
  ]
 },
 T: {
  ar: {
   slogan: 'ليزر وعناية بالبشرة في المهندسين', navFeat: 'خطة الليزر', navBook: 'احجزي',
   heroKick: 'ليزر وبشرة · المهندسين', heroTitle: 'بشرة ناعمة، <em>بخطة واضحة.</em>', heroSub: 'ليزر إزالة الشعر وهيدرافيشال وIPL، بتقييم 4.9 من 564 زائرة. اختاري المناطق وشوفي خطة جلساتك بالتواريخ، واحجزي.',
   heroCta: 'خطة الليزر', heroCta2: 'العلاجات',
   svKick: 'العلاجات', svTitle: 'ليزر، <em>وعناية بالبشرة.</em>', svSub: 'الفيديوهات لقطات توضيحية للعرض.',
   wkKick: 'في لوشيال', wkTitle: 'هدوء، <em>ودقة.</em>',
   glKick: 'العيادة', glTitle: 'صور حقيقية <em>من لوشيال.</em>',
   whyKick: 'ليه لوشيال', whyTitle: '4.9 من <em>564 تقييم.</em>',
   rvKick: 'الآراء', rvTitle: 'من <em>زوارنا.</em>',
   bkKick: 'احجزي', bkTitle: 'جلستك، <em>في دقيقة.</em>', bkSub: 'ابعتي الطلب ونأكدلك على واتساب.',
   st1: 'اختاري العلاج والميعاد', st2: 'نأكدلك على واتساب', st3: 'تعالي للجلسة',
   fNotesPh: 'المناطق أو أي سؤال',
   viKick: 'العنوان', viTitle: 'المهندسين، <em>الجيزة.</em>',
   demoNote: 'نموذج تجريبي من Nova Digital Foundry. الصور من صفحة لوشيال على خرائط جوجل (محسّنة)، والفيديوهات وصور العلاجات لقطات مجانية من Pexels للعرض فقط، والتقييمات من جوجل. عدد الجلسات في الخطة تقريبي والدكتورة بتحدده.'
  },
  en: {
   slogan: 'Laser & skin care in Mohandessin', navFeat: 'Laser plan', navBook: 'Book',
   heroKick: 'Laser & skin · Mohandessin', heroTitle: 'Smooth skin, <em>with a clear plan.</em>', heroSub: 'Laser hair removal, HydraFacial and IPL, rated 4.9 by 564 visitors. Pick your areas, see your session plan with dates, and book.',
   heroCta: 'Laser plan', heroCta2: 'Treatments',
   svKick: 'Treatments', svTitle: 'Laser, <em>and skin care.</em>', svSub: 'Videos are illustrative clips for display.',
   wkKick: 'At Lucial', wkTitle: 'Calm, <em>and precise.</em>',
   glKick: 'The clinic', glTitle: 'Real photos <em>from Lucial.</em>',
   whyKick: 'Why Lucial', whyTitle: '4.9 from <em>564 reviews.</em>',
   rvKick: 'Reviews', rvTitle: 'From <em>our visitors.</em>',
   bkKick: 'Book', bkTitle: 'Your session, <em>in a minute.</em>', bkSub: 'Send your request and we confirm on WhatsApp.',
   st1: 'Pick a treatment and time', st2: 'We confirm on WhatsApp', st3: 'Come for your session',
   fNotesPh: 'Areas or any question',
   viKick: 'Address', viTitle: 'Mohandessin, <em>Giza.</em>',
   demoNote: 'A demo by Nova Digital Foundry. Photos are from Lucial\'s Google Maps page (enhanced); videos and treatment images are free Pexels stock clips for display only; reviews are from Google. Session counts in the plan are approximate; the doctor confirms them.'
  }
 },
 crm: {
  prefix: 'LU', start: 6300, money: true,
  item: { ar: 'حجز', en: 'booking' },
  flow: [{ id: 'new', ar: 'طلب جديد', en: 'Request' }, { id: 'conf', ar: 'مؤكد', en: 'Confirmed' }, { id: 'course', ar: 'في الكورس', en: 'In course' }, { id: 'done', ar: 'خلص الكورس', en: 'Course done' }],
  doneId: 'done', lostId: 'lost', lost: { ar: 'مكملتش', en: 'Dropped' },
  kpi: ['new', 'conf', 'course'],
  kpiExtra: (I, h) => [[h.lang === 'ar' ? 'جلسات النهارده' : 'Sessions today', I.filter(j => j.date === DB.off(0) && j.status !== 'lost').length]],
  sources: ['website', 'instagram', 'facebook', 'tiktok', 'whatsapp', 'google', 'referral'],
  fields: [
   { k: 'areas', ar: 'المناطق', en: 'Areas', card: true },
   { k: 'skin', type: 'select', ar: 'لون البشرة', en: 'Skin tone', opts: [{ v: 'I', ar: 'فاتح جدًا', en: 'Very fair' }, { v: 'II', ar: 'فاتح', en: 'Fair' }, { v: 'III', ar: 'قمحي فاتح', en: 'Light olive' }, { v: 'IV', ar: 'قمحي', en: 'Olive' }, { v: 'V', ar: 'أسمر', en: 'Brown' }] },
   { k: 'sess', type: 'number', ar: 'رقم الجلسة', en: 'Session no.', card: true },
   { k: 'doc', type: 'select', ar: 'الدكتورة', en: 'Doctor', opts: [{ v: 'd1', ar: 'دكتورة 1', en: 'Doctor 1' }, { v: 'd2', ar: 'دكتورة 2', en: 'Doctor 2' }, { v: 'd3', ar: 'دكتورة 3', en: 'Doctor 3' }] },
   { k: 'notes2', grp: 'cust', ar: 'حساسية أو ملاحظات', en: 'Allergies / notes' }
  ],
  blank: { skin: 'III', sess: 1, doc: 'd1', source: 'instagram' },
  custCol: 'notes2',
  line: (j, h) => h.svN(j) + (j.sess ? (h.lang === 'ar' ? ' · جلسة ' : ' · session ') + j.sess : ''),
  msgs: (j, h) => h.lang === 'ar' ? [
   { ar: 'تأكيد', en: 'Confirm', text: `أهلًا ${j.name}، جلستك في لوشيال ${h.fmtD(j.date)} الساعة ${j.time || ''}. ياريت تيجي من غير كريمات على المنطقة. مستنيينك.` },
   { ar: 'الجلسة الجاية', en: 'Next', text: `أهلًا ${j.name}، ميعاد جلستك الجاية قرّب. نحجزلك نفس الساعة؟` }
  ] : [
   { ar: 'تأكيد', en: 'Confirm', text: `Hello ${j.name}, your Lucial session is ${h.fmtD(j.date)} at ${j.time || ''}. Please come without creams on the area. See you.` },
   { ar: 'التالية', en: 'Next', text: `Hello ${j.name}, your next session is coming up. Shall we book the same time?` }
  ],
  follow: { days: 35, ar: 'ميعاد الجلسة الجاية', en: 'Next session due', msg: (j, h) => h.lang === 'en' ? `Hello ${j.name}, it is time for your next laser session at Lucial. Which day suits you?` : `أهلًا ${j.name}، جه ميعاد جلسة الليزر الجاية في لوشيال. أي يوم يناسبك؟` },
  print: { ar: 'كارت الجلسات', en: 'Session card' },
  T: {
   ar: { newItem: '+ حجز جديد', v_board: 'الحجوزات', s_board: 'من الطلب لنهاية الكورس', v_agenda: 'جدول اليوم', s_agenda: 'الجلسات بالساعة', v_cust: 'العميلات', bySvc: 'الأكثر طلبًا', d_info: 'الحجز' },
   en: { newItem: '+ New booking', v_board: 'Bookings', s_board: 'From request to course done', v_agenda: 'Day plan', s_agenda: 'Sessions by time', v_cust: 'Clients', bySvc: 'Most booked', d_info: 'Booking' }
  },
  seed: [
   { name: 'Nada Wael', phone: '01011223344', services: ['laser'], d: 0, time: '14:00', status: 'course', areas: 'Full legs, underarms', skin: 'III', sess: 3, doc: 'd1', source: 'instagram', total: 6000, paid: 6000 },
   { name: 'Salma Hossam', phone: '01122334455', services: ['hydra'], d: 0, time: '16:00', status: 'conf', skin: 'II', doc: 'd2', source: 'tiktok', total: 1800, paid: 0 },
   { name: 'Mariam Gamal', phone: '01233445566', services: ['laser'], d: 1, time: '18:00', status: 'new', areas: 'Face', skin: 'IV', source: 'website' },
   { name: 'Habiba Ehab', phone: '01544556677', services: ['ipl'], d: 2, time: '12:00', status: 'conf', skin: 'III', doc: 'd3', source: 'google' },
   { name: 'Rana Mounir', phone: '01066778899', services: ['laser'], d: -36, status: 'course', areas: 'Full body', skin: 'III', sess: 5, doc: 'd1', source: 'referral', total: 15000, paid: 10000 },
   { name: 'Lina Fares', phone: '01277889900', services: ['rf'], d: -3, status: 'done', skin: 'II', doc: 'd2', source: 'facebook', total: 4500, paid: 4500 },
   { name: 'Aya Sherif', phone: '01188990011', services: ['laser'], d: -60, status: 'lost', areas: 'Arms', source: 'instagram' }
  ]
 }
};
