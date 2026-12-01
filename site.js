(() => {
  const state = { cat: 'internet', lang: 'EN', tier: '250' };
  const $ = (s) => document.querySelector(s);
  const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;');

  const camp = {
    EN: { h1: 'Internet di kas', h2: 'Fiber Unlimited', sub: '100 Mbps for $45 a month. First month free, plus a free WiFi 6 extender.', cta1: 'View this deal', cta2: 'See all plans', terms: 'For new service or upgrade. Kondishonnan aplikabel.' },
    PAP: { h1: 'Internet di kas', h2: 'Fiber Unlimited', sub: '100 Mbps pa $45 so! Prome luna gratis i WiFi 6 extender gratis.', cta1: 'Mira e oferta', cta2: 'Mira tur plan', terms: 'Servisio nobo òf upgrade. Kondishonnan aplikabel.' },
    NL: { h1: 'Internet di kas', h2: 'Fiber Unlimited', sub: '100 Mbps voor $45 per maand. Eerste maand gratis, plus een gratis WiFi 6-extender.', cta1: 'Bekijk deze deal', cta2: 'Bekijk alle abonnementen', terms: 'Bij nieuwe aansluiting of upgrade. Voorwaarden van toepassing.' }
  };

  const data = {
    mobile: {
      intro: 'Kla Mobile: pay as you go, a small fixed base, or everything included. With a smartphone or tablet (“Smart”) or SIM only.',
      footnote: 'Cyber Month: Mobile Data SIM Only with 200 GB for $50 a month, and 40 GB prepaid for $20 / 30 days (dial *123#). Conditions apply.',
      items: [
        { name: 'Kla Prepaid', tagline: 'No contract, no bill. Buy a data bundle when you need it.', price: '$20', per: '/ 30 days', note: 'Or 4 GB for $3 / 7 days', features: ['40 GB data', 'Speed up to 100 Mbps', 'Top up online, in store or via 139'] },
        { name: 'Kla Hybrid', tagline: 'A fixed monthly base with call credit, top up when you want more.', price: '$31', per: '/ month', note: 'Basic, SIM only · $35 with a smartphone', pick: true, features: ['15 GB data', '$10 call credit', '120 free minutes to Kla'] },
        { name: 'Kla Postpaid', tagline: 'Everything included, one simple monthly bill.', price: '$46', per: '/ month', note: '120 Plan, SIM only · $50 with a smartphone', features: ['21 GB data', '120 minutes + 3000 to Kla', '1000 free SMS on-net'] }
      ]
    },
    internet: {
      intro: 'Fiber internet for streaming, school and working from home. Every connection includes a WiFi modem.',
      footnote: 'Prices with a 1-year contract. Cyber Month offer: from $45, conditions apply.',
      items: [
        { name: 'Fiber Advanced', tagline: 'For browsing, video calls and HD streaming.', price: '$88.95', per: '/ month', note: '$98.95 without contract', features: ['100 Mbps down / 20 up', 'WiFi modem included', 'Installation incl. 25 m cable'] },
        { name: 'Fiber Super', tagline: 'For families streaming on several screens.', price: '$94.95', per: '/ month', note: '$104.95 without contract', pick: true, features: ['250 Mbps down / 20 up', 'WiFi modem included', 'Installation incl. 25 m cable'] },
        { name: 'Fiber Extreme', tagline: 'For gamers, creators and home offices.', price: '$98.95', per: '/ month', note: '$108.95 without contract', features: ['500 Mbps down / 20 up', 'WiFi modem included', 'Installation incl. 25 m cable'] }
      ]
    },
    tv: {
      intro: 'MiTV has over 130 digital channels: local, regional, Dutch and Latin American. Add the packs you love.',
      footnote: 'Add-on prices with a 1-year contract, on top of MiTV Basic.',
      items: [
        { name: 'Family pack', tagline: 'Family channels for the whole household.', price: '$6.95', per: '/ month', note: '$12.95 without contract', features: ['Add to MiTV Basic', 'HD channels', 'Included in Double & Triple Play'] },
        { name: 'Sport pack', tagline: 'Live sports from around the world.', price: '$9.95', per: '/ month', note: '$15.95 without contract', pick: true, features: ['Add to MiTV Basic', 'HD channels', 'Combine with HBO or Movie pack'] },
        { name: 'Fullpack', tagline: 'The complete MiTV experience in one pack.', price: '$49.95', per: '/ month', note: '$74.95 without contract', features: ['All MiTV packs', 'HD channels', 'Movies, HBO, sport and more'] }
      ]
    },
    bundles: {
      intro: 'Put it all together: one bill, one contact, a better price.',
      footnote: 'Prices with a 1-year contract on fiber. A $200 deposit applies without contract.',
      items: [
        { name: 'Double Play', tagline: 'Fiber internet + MiTV.', price: '$114.95', per: '/ month', note: 'Fiber 100 Mbps · $147.95 without contract', features: ['100 / 20 Mbps fiber', 'MiTV Basic + Family pack', 'HD channels'] },
        { name: 'Triple Play', tagline: 'Fiber internet + MiTV + home phone.', price: '$130.95', per: '/ month', note: 'Fiber 100 Mbps · $158.95 without contract', pick: true, features: ['100 / 20 Mbps fiber', 'MiTV Basic + Family pack', 'Unlimited local landline calls'] },
        { name: 'Triple Play Extreme', tagline: 'The fastest fiber with TV and phone.', price: '$140.95', per: '/ month', note: 'Fiber 500 Mbps · $168.95 without contract', features: ['500 / 20 Mbps fiber', 'MiTV Basic + Family pack', 'Unlimited local landline calls'] }
      ]
    }
  };

  const IMG = { kralendijk: 'img/kralendijk.jpg', klein: 'img/klein.jpg', turtle: 'img/turtle.jpg', flamingos: 'img/flamingos.jpg', woman: 'img/woman.jpg', family: 'img/family.jpg' };
  const photos = { 'Kla Prepaid': IMG.turtle, 'Kla Hybrid': IMG.woman, 'Kla Postpaid': IMG.klein, 'Fiber Advanced': IMG.turtle, 'Fiber Super': IMG.family, 'Fiber Extreme': IMG.kralendijk, 'Family pack': IMG.family, 'Sport pack': IMG.kralendijk, 'Fullpack': IMG.flamingos, 'Double Play': IMG.klein, 'Triple Play': IMG.family, 'Triple Play Extreme': IMG.flamingos };
  const badges = { 'Kla Prepaid': 'Dial *123#', 'Kla Hybrid': 'Phone incl. with Smart', 'Fiber Super': 'Cyber Month deal', 'Sport pack': 'Watch on the go', 'Triple Play': 'One simple bill' };

  const cats = [['mobile', 'Kla Mobile'], ['internet', 'Internet'], ['tv', 'MiTV'], ['bundles', 'Bundles']];
  const WIFI = 'M2 8.5a15 15 0 0 1 20 0 M5 12a10 10 0 0 1 14 0 M8.5 15.5a5 5 0 0 1 7 0 M12 19h.01';

  function renderLangs() {
    $('#langs').innerHTML = ['PAP', 'NL', 'EN'].map((c) => {
      const on = state.lang === c;
      return `<button data-lang="${c}" aria-pressed="${on}" style="font: inherit; font-size: 12px; font-weight: 700; min-width: 44px; min-height: 30px; border-radius: 8px; border: 1px solid rgba(255,255,255,0.3); cursor: pointer; background: ${on ? '#F8E39A' : 'transparent'}; color: ${on ? '#16171A' : '#FFFFFF'}">${c}</button>`;
    }).join('');
    const t = camp[state.lang];
    document.querySelectorAll('[data-c]').forEach((el) => { el.textContent = t[el.dataset.c]; });
    document.documentElement.lang = state.lang === 'PAP' ? 'pap' : state.lang.toLowerCase();
  }

  function renderTiers() {
    $('#tiers').innerHTML = [['100', '$45'], ['250', '$50'], ['500', '$55']].map(([speed, price]) => {
      const on = speed === state.tier;
      return `<button data-tier="${speed}" aria-pressed="${on}" class="glass" style="font: inherit; cursor: pointer; display: flex; flex-direction: column; align-items: center; gap: 10px; padding: ${on ? '30px 12px 26px' : '22px 12px 20px'}; border-radius: 26px; border: 1px solid ${on ? '#E2B54A' : 'rgba(255,255,255,0.18)'}; background: ${on ? 'rgba(226,181,74,0.20)' : 'rgba(14,15,17,0.40)'}; color: #FFFFFF; box-shadow: ${on ? '0 30px 60px rgba(0,0,0,0.45), 0 0 0 1px rgba(248,227,154,0.4) inset' : '0 20px 40px rgba(0,0,0,0.3)'}">
<svg aria-hidden="true" width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#F8E39A" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="${WIFI}"></path></svg>
<span style="font-family: Manrope, sans-serif; font-size: 56px; font-weight: 300; line-height: 0.95; letter-spacing: -2px">${speed}</span>
<span style="font-size: 12px; font-weight: 700; letter-spacing: 2px; color: #E2DED6">MBPS</span>
<span aria-hidden="true" style="width: 40px; height: 2px; background: linear-gradient(90deg, transparent, #E2B54A, transparent)"></span>
<span style="display: flex; flex-direction: column; align-items: center; line-height: 1.1"><span class="gold-text" style="font-family: Manrope, sans-serif; font-size: 30px; font-weight: 800">${price}</span><span style="font-size: 12px; color: #E2DED6">per month</span></span>
</button>`;
    }).join('');
  }

  function renderPlans() {
    $('#cats').innerHTML = cats.map(([id, label]) => {
      const on = id === state.cat;
      return `<button role="tab" data-cat="${id}" aria-selected="${on}" style="font: inherit; font-family: Manrope, sans-serif; font-weight: 700; font-size: 15px; padding: 12px 20px; min-height: 44px; border: none; border-radius: 11px; cursor: pointer; background: ${on ? '#16171A' : 'transparent'}; color: ${on ? '#FFFFFF' : '#16171A'}">${label}</button>`;
    }).join('');
    const set = data[state.cat];
    $('#intro').textContent = set.intro;
    $('#footnote').textContent = set.footnote;
    $('#plans-grid').innerHTML = set.items.map((p) => {
      const k = !!p.pick;
      const sub = k ? '#D9D6CF' : '#5A5E68';
      const tick = k ? '#E2B54A' : '#7F5A1C';
      const badge = badges[p.name];
      return `<article style="display: flex; flex-direction: column; gap: 16px; padding: 30px; border-radius: 24px; background: ${k ? '#16171A' : '#FFFFFF'}; color: ${k ? '#FFFFFF' : '#16171A'}; border: 1px solid ${k ? '#16171A' : '#EFE7D6'}; box-shadow: ${k ? '0 30px 60px rgba(14,15,17,0.25)' : '0 1px 2px rgba(14,15,17,0.04)'}">
<div style="position: relative; height: 260px; margin: -12px -12px 4px; border-radius: 18px; overflow: hidden; background: #F1E8D6">
<img loading="lazy" src="${photos[p.name]}" alt="" aria-hidden="true" style="position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; display: block">
<div aria-hidden="true" style="position: absolute; inset: 0; background: linear-gradient(180deg, rgba(14,15,17,0.05) 0%, rgba(14,15,17,0.15) 60%, rgba(14,15,17,0.45) 100%)"></div>
${badge ? `<span style="position: absolute; left: 14px; bottom: 14px; background: #0E0F11; color: #FFFFFF; border-radius: 14px; padding: 10px 14px; font-family: Manrope, sans-serif; font-size: 15px; font-weight: 800; line-height: 1.1; box-shadow: 0 10px 24px rgba(0,0,0,0.3); max-width: 140px">${esc(badge)}</span>` : ''}
</div>
<div style="display: flex; justify-content: space-between; align-items: center; gap: 12px; min-height: 30px">
<h3 style="margin: 0; font-family: Manrope, sans-serif; font-size: 22px; font-weight: 800">${esc(p.name)}</h3>
${k ? '<span class="btn-gold" style="font-size: 12px; font-weight: 800; padding: 6px 12px; border-radius: 999px">Our pick</span>' : ''}
</div>
<p style="margin: 0; font-size: 15px; line-height: 1.5; color: ${sub}">${esc(p.tagline)}</p>
<div style="display: flex; flex-direction: column; gap: 2px">
<div style="display: flex; align-items: baseline; gap: 6px"><span style="font-family: Manrope, sans-serif; font-size: 46px; font-weight: 800; letter-spacing: -1.5px">${p.price}</span><span style="font-size: 15px; color: ${sub}">${p.per}</span></div>
<span style="font-size: 13px; color: ${sub}">${esc(p.note)}</span>
</div>
<div style="height: 1px; background: ${k ? '#2E3036' : '#EFE7D6'}"></div>
<ul style="margin: 0; padding: 0; list-style: none; display: flex; flex-direction: column; gap: 10px; flex-grow: 1">
${p.features.map((f) => `<li style="display: flex; gap: 10px; align-items: flex-start; font-size: 15px; line-height: 1.4"><svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="${tick}" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" style="flex: none; margin-top: 1px"><path d="M5 12l5 5 9-10"></path></svg><span>${esc(f)}</span></li>`).join('')}
</ul>
<a href="#help" class="${k ? 'btn-gold' : 'btn-dark'}" style="text-align: center; padding: 14px 18px; border-radius: 12px; font-weight: 800; font-size: 16px; text-decoration: none">Choose ${esc(p.name)}</a>
</article>`;
    }).join('');
  }

  document.addEventListener('click', (e) => {
    const l = e.target.closest('[data-lang]');
    if (l) { state.lang = l.dataset.lang; renderLangs(); return; }
    const t = e.target.closest('[data-tier]');
    if (t) { state.tier = t.dataset.tier; renderTiers(); return; }
    const c = e.target.closest('[data-cat]');
    if (c && c.dataset.cat) { state.cat = c.dataset.cat; renderPlans(); }
  });
  document.querySelectorAll('form[role="search"]').forEach((f) => f.addEventListener('submit', (e) => { e.preventDefault(); location.hash = '#help'; }));

  renderLangs(); renderTiers(); renderPlans();
})();
