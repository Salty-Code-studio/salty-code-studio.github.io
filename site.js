(() => {
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const store = { get(k, d) { try { return localStorage.getItem(k) || d; } catch (e) { return d; } }, set(k, v) { try { localStorage.setItem(k, v); } catch (e) {} } };

  const copy = {
    EN: { status: 'All services running', outage: 'Outage? 9220', nav1: 'Plans', nav2: 'Discover', nav3: 'Support', pay: 'Pay bill', h1: 'Internet di kas Fiber Unlimited', sub: '100 Mbps for $45 a month. First month free, plus a free WiFi 6 extender.', cta1: 'View this deal', cta2: 'See all plans', terms: 'For new service or upgrade. Kondishonnan aplikabel.' },
    PAP: { status: 'Tur servisio ta funshonando', outage: 'Problema? 9220', nav1: 'Plan', nav2: 'Deskubrí', nav3: 'Yudansa', pay: 'Paga faktura', h1: 'Internet di kas Fiber Unlimited', sub: '100 Mbps pa $45 so! Prome luna gratis i WiFi 6 extender gratis.', cta1: 'Mira e oferta', cta2: 'Mira tur plan', terms: 'Servisio nobo òf upgrade. Kondishonnan aplikabel.' },
    NL: { status: 'Alle diensten werken', outage: 'Storing? 9220', nav1: 'Abonnementen', nav2: 'Ontdek', nav3: 'Service', pay: 'Rekening betalen', h1: 'Internet di kas Fiber Unlimited', sub: '100 Mbps voor $45 per maand. Eerste maand gratis, plus een gratis WiFi 6-extender.', cta1: 'Bekijk deze deal', cta2: 'Alle abonnementen', terms: 'Bij nieuwe aansluiting of upgrade. Voorwaarden van toepassing.' }
  };
  function setLang(l) {
    $$('[data-lang]').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.lang === l)));
    $$('[data-t]').forEach((el) => { const v = copy[l][el.dataset.t]; if (v) el.textContent = v; });
    document.documentElement.lang = l === 'PAP' ? 'pap' : l.toLowerCase();
    store.set('telbo-lang', l);
  }

  let tier = '250';
  function renderTiers() {
    const box = $('.tiers'); if (!box) return;
    box.innerHTML = [['100', '$45'], ['250', '$50'], ['500', '$55']].map(([s, p]) =>
      `<button class="tier" data-tier="${s}" aria-pressed="${s === tier}">${s === '250' ? '<span class="tag">Most chosen</span>' : ''}<b>${s}<small>Mbps</small></b><em>${p}<small>/mo</small></em></button>`).join('');
  }

  function setKla(i) { $$('[data-kla]').forEach((b) => b.setAttribute('aria-checked', String(b.dataset.kla === String(i)))); }

  const modal = $('#login');
  function openLogin() { modal.hidden = false; setTimeout(() => $('#u').focus(), 30); }
  function closeLogin() { modal.hidden = true; }

  document.addEventListener('click', (e) => {
    const t = e.target;
    const l = t.closest('[data-lang]'); if (l) return setLang(l.dataset.lang);
    const tr = t.closest('[data-tier]'); if (tr) { tier = tr.dataset.tier; return renderTiers(); }
    const k = t.closest('[data-kla]'); if (k) return setKla(k.dataset.kla);
    if (t.closest('[data-open-login]')) { e.preventDefault(); return openLogin(); }
    if (t.closest('[data-close]') || t === modal) return closeLogin();
    if (t.closest('[data-show]')) { const pw = $('#pw'); const show = pw.type === 'password'; pw.type = show ? 'text' : 'password'; t.textContent = show ? 'Hide' : 'Show'; }
  });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && modal && !modal.hidden) closeLogin(); });
  const form = $('#login-form');
  if (form) form.addEventListener('submit', (e) => {
    e.preventDefault();
    closeLogin();
    $('#loader').hidden = false;
    setTimeout(() => { location.href = 'portal.html'; }, 1100);
  });
  const search = $('form.search');
  if (search) search.addEventListener('submit', (e) => { e.preventDefault(); location.hash = '#help'; });

  setLang(store.get('telbo-lang', 'EN'));
  renderTiers();
  setKla(1);
})();
