/* Lucial Clinic - laser plan. Pick areas (real treatment photos), pick a skin tone on real skin-tone swatches, and see a typical course
   as dated sessions with the right gap for each area. The doctor confirms the plan at the first visit. Then book session one. */
window.FEATURE = (() => {
 const A = [
  { id: 'face', img: 'media/v/face.jpg', min: 15, gap: 4, n: 8, ar: 'الوش', en: 'Face' },
  { id: 'under', img: 'media/v/under.jpg', min: 10, gap: 5, n: 6, ar: 'تحت الإبط', en: 'Underarms' },
  { id: 'arms', img: 'media/v/laser2.jpg', min: 25, gap: 6, n: 6, ar: 'الدراعين', en: 'Arms' },
  { id: 'legs', img: 'media/v/laser.jpg', min: 40, gap: 6, n: 6, ar: 'الرجلين', en: 'Full legs' },
  { id: 'bikini', img: 'media/v/laser3.jpg', min: 20, gap: 5, n: 6, ar: 'البكيني', en: 'Bikini' },
  { id: 'back', img: 'media/v/ipl.jpg', min: 30, gap: 6, n: 6, ar: 'الضهر', en: 'Back' }
 ];
 const S = [{ id: 'I', c: '#f3dccb' }, { id: 'II', c: '#e8c3a5' }, { id: 'III', c: '#d2a47f' }, { id: 'IV', c: '#b07e58' }, { id: 'V', c: '#80553a' }];
 const st = { a: new Set(['under', 'legs']), skin: 'III' };
 const L = {
  ar: { kick: 'خطة الليزر', title: 'اختاري المناطق، <em>وشوفي خطتك.</em>', sub: 'اختاري المناطق ولون بشرتك، وشوفي كورس جلسات تقريبي بالتواريخ والمدة. الدكتورة بتأكد الخطة في أول زيارة.', area: 'المناطق', skin: 'لون بشرتك', plan: 'الخطة المبدئية', s: 'جلسة', min: 'د', per: 'كل جلسة حوالي', start: 'أول جلسة', end: 'آخر جلسة تقريبًا', name: 'الاسم', phone: 'واتساب', book: 'احجزي أول جلسة', need: 'اختاري منطقة واكتبي اسمك ورقمك', ok: 'اتحجزت! رقم الحجز', wa: 'تأكيد على واتساب', empty: 'اختاري منطقة واحدة على الأقل', tip: { I: 'البشرة الفاتحة بتستجيب بسرعة غالبًا.', II: 'البشرة الفاتحة بتستجيب بسرعة غالبًا.', III: 'إعدادات متوازنة تناسب البشرة القمحي.', IV: 'إعدادات أهدى لحماية البشرة الأغمق.', V: 'إعدادات مخصوصة وأمان أكتر للبشرة السمرا.' } },
  en: { kick: 'Laser plan', title: 'Pick your areas, <em>see your plan.</em>', sub: 'Choose the areas and your skin tone, and see a typical course of sessions with dates and time. Your doctor confirms the plan at the first visit.', area: 'Areas', skin: 'Your skin tone', plan: 'Starting plan', s: 'Session', min: 'min', per: 'Each session about', start: 'First session', end: 'Last session, about', name: 'Name', phone: 'WhatsApp', book: 'Book session one', need: 'Pick an area and add your name and number', ok: 'Booked! Ref.', wa: 'Confirm on WhatsApp', empty: 'Pick at least one area', tip: { I: 'Fair skin usually responds quickly.', II: 'Fair skin usually responds quickly.', III: 'Balanced settings for olive skin.', IV: 'Gentler settings to protect deeper skin.', V: 'Dedicated settings and extra care for brown skin.' } }
 };
 const fmt = (d, lang) => d.toLocaleDateString(lang === 'ar' ? 'ar-EG' : 'en-GB', { day: 'numeric', month: 'short' });
 function draw(ctx) {
  const l = L[ctx.lang], sel = A.filter(a => st.a.has(a.id));
  ctx.$$('[data-a]').forEach(b => b.classList.toggle('on', st.a.has(b.dataset.a)));
  ctx.$$('[data-sk]').forEach(b => b.classList.toggle('on', b.dataset.sk === st.skin));
  if (!sel.length) { ctx.$('#lpPlan').innerHTML = `<p class="mut">${l.empty}</p>`; return; }
  const n = Math.max(...sel.map(a => a.n)) + (st.skin >= 'IV' ? 2 : 0), gap = Math.max(...sel.map(a => a.gap)), mins = sel.reduce((s, a) => s + a.min, 0);
  const d0 = new Date(); d0.setDate(d0.getDate() + 2);
  const dates = Array.from({ length: n }, (_, i) => { const d = new Date(d0); d.setDate(d.getDate() + i * gap * 7); return d; });
  ctx.$('#lpPlan').innerHTML = `<div class="lp-sum"><span>${l.per}<b>${mins} ${l.min}</b></span><span>${l.start}<b>${fmt(dates[0], ctx.lang)}</b></span><span>${l.end}<b>${fmt(dates[n - 1], ctx.lang)}</b></span></div>
   <ol class="lp-tl">${dates.map((d, i) => `<li style="--i:${i}"><i></i><b>${i + 1}</b><span>${fmt(d, ctx.lang)}</span></li>`).join('')}</ol><p class="lp-tip">${l.tip[st.skin]}</p>`;
 }
 return {
  render(ctx) {
   const l = L[ctx.lang];
   return `<div class="feat lp-w"><div class="head"><p class="kick">${l.kick}</p><h2>${l.title}</h2><p class="lead">${l.sub}</p></div>
   <div class="lp"><div class="lp-main"><p class="lp-l">${l.area}</p><div class="lp-a">${A.map(a => `<button type="button" data-a="${a.id}"><img src="${a.img}" alt="" loading="lazy"><span>${ctx.nm(a)}</span><em>✓</em></button>`).join('')}</div>
    <p class="lp-l">${l.skin}</p><div class="lp-s">${S.map(s => `<button type="button" data-sk="${s.id}" style="--c:${s.c}" aria-label="${s.id}"><i></i></button>`).join('')}</div></div>
   <div class="lp-side"><p class="lp-l">${l.plan}</p><div id="lpPlan"></div>
    <div class="lp-2"><label><span>${l.name}</span><input id="lpN" autocomplete="name"></label><label><span>${l.phone}</span><input id="lpP" dir="ltr" inputmode="tel"></label></div>
    <button type="button" class="btn pri wide" id="lpB">${l.book}</button><p class="err" id="lpE" hidden>${l.need}</p><div class="lp-ok" id="lpO" hidden></div></div></div></div>`;
  },
  after(ctx) {
   const $ = ctx.$; draw(ctx);
   ctx.$$('[data-a]').forEach(b => b.onclick = () => { const i = b.dataset.a; st.a.has(i) ? st.a.delete(i) : st.a.add(i); draw(ctx); });
   ctx.$$('[data-sk]').forEach(b => b.onclick = () => { st.skin = b.dataset.sk; draw(ctx); });
   $('#lpB').onclick = () => {
    const l = L[ctx.lang], n = $('#lpN').value.trim(), ph = $('#lpP').value.replace(/\D/g, '');
    if (!st.a.size || n.length < 2 || ph.length < 8) { $('#lpE').hidden = false; return; }
    $('#lpE').hidden = true;
    const areas = A.filter(a => st.a.has(a.id)).map(a => a.en).join(', ');
    const it = ctx.DB.add({ name: n, phone: ph, services: ['laser'], date: ctx.DB.off(2), time: '16:00', areas, skin: st.skin, sess: 1, status: 'new', source: 'website', notes: 'From the laser plan' });
    $('#lpO').hidden = false; $('#lpO').innerHTML = `<b>✓ ${l.ok} ${it.id}</b><a class="btn ghost sm" target="_blank" rel="noopener" href="${ctx.wa(`Lucial laser ${it.id}: ${areas}, skin tone ${st.skin}. First session please. ${n}`)}">${l.wa}</a>`;
   };
  }
 };
})();
