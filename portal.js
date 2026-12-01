(() => {
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const store = { get(k, d) { try { const v = localStorage.getItem(k); return v === null ? d : v; } catch (e) { return d; } }, set(k, v) { try { localStorage.setItem(k, v); } catch (e) {} } };

  const titles = {
    overview: ['Bon dia, Maria', 'Here’s everything on your account today.'],
    bills: ['Bills & payments', 'Every bill, receipt and payment in one place.'],
    kla: ['Kla Mobile', 'Your number, data and top-ups.'],
    internet: ['Internet', 'Your fiber connection at home.'],
    mitv: ['MiTV', 'Your TV packs and channels.'],
    support: ['Support', 'Real people, ready to help.']
  };
  function show(view) {
    if (!titles[view]) view = 'overview';
    $$('[data-panel]').forEach((p) => { p.hidden = p.dataset.panel !== view; });
    $$('[data-view]').forEach((a) => a.classList.toggle('on', a.dataset.view === view));
    $('#view-title').textContent = titles[view][0];
    $('#view-sub').textContent = titles[view][1];
    window.scrollTo(0, 0);
  }
  window.addEventListener('hashchange', () => show(location.hash.slice(1)));

  // bills
  const months = [['Jun', 141], ['Jul', 141], ['Aug', 151], ['Sep', 141], ['Oct', 151], ['Nov', 141]];
  $('.bars').innerHTML = months.map(([m, v], i) => `<div class="bar${i === 5 ? ' cur' : ''}"><b>$${v}</b><i style="height:${Math.round(v / 151 * 150)}px"></i><span>${m}</span></div>`).join('');
  const inv = [['Nov 1, 2026', 'Monthly bill · Fiber + Kla', '$141.00'], ['Oct 18, 2026', 'Kla top-up', '$10.00'], ['Oct 1, 2026', 'Monthly bill · Fiber + Kla', '$141.00'], ['Sep 1, 2026', 'Monthly bill · Fiber + Kla', '$141.00'], ['Aug 1, 2026', 'Monthly bill · Fiber + Kla + MiTV extra', '$151.00']];
  $('.inv').innerHTML = inv.map(([d, t, a]) => `<div class="li"><span>${d}</span><span class="desc">${t}</span><span class="paid">Paid</span><b>${a}</b></div>`).join('');

  // autopay
  let autopay = store.get('telbo-autopay', '1') === '1';
  function syncAutopay() {
    $$('[data-autopay]').forEach((c) => { c.checked = autopay; });
    $('#ap-toggle').checked = autopay;
    $('#ap-dot').classList.toggle('on', autopay);
    $('#ap-label').textContent = autopay ? 'On' : 'Off';
    $('#next-note').textContent = autopay ? 'Due Dec 1 · paid by autopay' : 'Due Dec 1 · pay manually';
    $('.ap-box b').textContent = autopay ? 'Autopay is on' : 'Autopay is off';
    store.set('telbo-autopay', autopay ? '1' : '0');
  }
  const drawer = $('#autopay');
  let toastT;
  function toast(msg) { const t = $('#toast'); t.textContent = msg; t.hidden = false; clearTimeout(toastT); toastT = setTimeout(() => { t.hidden = true; }, 2600); }

  document.addEventListener('change', (e) => {
    if (e.target.matches('[data-autopay]')) { autopay = e.target.checked; syncAutopay(); toast(autopay ? 'Autopay is on.' : 'Autopay is off.'); }
  });
  document.addEventListener('click', (e) => {
    const t = e.target;
    if (t.closest('[data-open-autopay]')) { drawer.hidden = false; return; }
    if (t.closest('[data-close-autopay]') || t === drawer) { drawer.hidden = true; return; }
    const w = t.closest('[data-when]'); if (w) { $$('[data-when]').forEach((b) => b.setAttribute('aria-checked', String(b === w))); return; }
    if (t.closest('[data-save-autopay]')) { autopay = $('#ap-toggle').checked; syncAutopay(); drawer.hidden = true; toast('Autopay saved.'); return; }
    if (t.closest('[data-pay]')) { toast('Payment of $141.00 received. Thank you, Maria!'); return; }
    if (t.closest('[data-topup]')) { toast('Kla topped up with 5 GB (demo).'); return; }
    if (t.closest('[data-speed]')) {
      const bar = $('#speedbar'), note = $('#speed-note'); let v = 0;
      if (note) note.textContent = 'Testing…';
      const iv = setInterval(() => { v += 12 + Math.random() * 20; if (bar) bar.style.width = Math.min(v / 250 * 100, 100) + '%'; if (v >= 238) { clearInterval(iv); const r = 238 + Math.round(Math.random() * 10); if (note) note.textContent = 'Fiber Super · just now ' + r + ' Mbps'; toast('Speed test: ' + r + ' Mbps down.'); } }, 120);
      return;
    }
    const ts = t.closest('[data-toast]'); if (ts) { e.preventDefault(); toast(ts.dataset.toast); return; }
    const lo = t.closest('[data-logout]'); if (lo) { e.preventDefault(); $('#loader').hidden = false; setTimeout(() => { location.href = 'index.html'; }, 900); }
  });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') drawer.hidden = true; });

  syncAutopay();
  show(location.hash.slice(1) || 'overview');
})();
