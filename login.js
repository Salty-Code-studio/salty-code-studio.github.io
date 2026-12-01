(() => {
  const $ = (s) => document.querySelector(s);
  const modal = $('#login');
  const open = () => { modal.hidden = false; setTimeout(() => $('#u').focus(), 30); };
  const close = () => { modal.hidden = true; };
  document.addEventListener('click', (e) => {
    const t = e.target;
    if (t.closest('[data-open-login]')) { e.preventDefault(); e.stopPropagation(); return open(); }
    if (t.closest('[data-close]') || t === modal) return close();
    if (t.closest('[data-show]')) { const pw = $('#pw'); const s = pw.type === 'password'; pw.type = s ? 'text' : 'password'; t.textContent = s ? 'Hide' : 'Show'; }
  }, true);
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && !modal.hidden) close(); });
  $('#login-form').addEventListener('submit', (e) => {
    e.preventDefault(); close(); $('#loader').hidden = false;
    setTimeout(() => { location.href = 'portal.html'; }, 1100);
  });
})();
