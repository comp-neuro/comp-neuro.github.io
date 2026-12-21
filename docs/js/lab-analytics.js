(() => {
  'use strict';
  const id = 'G-7Y3W463B6G';
  const key = 'lab-analytics-v1';
  if (location.origin !== 'https://adeelrazi.org' || document.getElementById(key)) return;
  let started = false;
  const read = () => {
    try { return localStorage.getItem(key); } catch { return null; }
  };
  function start() {
    if (started) return;
    started = true;
    window["ga-disable-" + id] = false;
    window.dataLayer = window.dataLayer || [];
    window.gtag = function () { window.dataLayer.push(arguments); };
    window.gtag('consent', 'default', {
      analytics_storage: 'granted', ad_storage: 'denied',
      ad_user_data: 'denied', ad_personalization: 'denied'
    });
    window.gtag('js', new Date());
    window.gtag('config', id, {
      allow_google_signals: false, allow_ad_personalization_signals: false,
      page_location: location.origin + location.pathname,
      page_referrer: document.referrer ? new URL(document.referrer).origin : ''
    });
    const script = document.createElement('script');
    script.async = true;
    script.src = 'https://www.googletagmanager.com/gtag/js?id=' + id;
    document.head.append(script);
  }
  function stop() {
    window['ga-disable-' + id] = true;
    for (const name of ['_ga', '_ga_' + id.slice(2)]) {
      for (const scope of ['', '; Domain=adeelrazi.org']) {
        document.cookie = name + '=; Max-Age=0; Path=/; Secure' + scope;
      }
    }
    if (started) location.reload();
  }
  const style = document.createElement('style');
  style.textContent = `
    #lab-analytics-v1 {position:fixed;z-index:10000;bottom:16px;left:50%;transform:translateX(-50%);
      width:min(94%,760px);background:var(--panel,#3b1421);color:var(--ink,#fff5e4);
      border:1px solid var(--line,#60333c);border-radius:14px;padding:16px 20px;
      box-shadow:0 5px 26px #0004;font:14px/1.55 Poppins,sans-serif;max-height:70vh;overflow:auto}
    #lab-analytics-v1:not([hidden]) {display:flex;flex-wrap:wrap;align-items:center;gap:12px}
    #lab-analytics-v1[hidden] {display:none}
    #lab-analytics-v1 span {flex:1 1 375px}
    #lab-analytics-v1 button {font:inherit;font-weight:500;background:transparent;
      color:var(--accent,#ffb084);border:1px solid currentColor;border-radius:24px;
      min-height:44px;padding:7px 18px;cursor:pointer}
    #lab-analytics-v1 button:hover {text-decoration:underline}
    #lab-analytics-settings {display:block;font:inherit;font-size:15px;line-height:1.7;
      margin:6px 0;padding:0;border:0;background:none;color:inherit;cursor:pointer}
    #lab-analytics-settings:hover {text-decoration:underline}
  `;
  document.head.append(style);
  const panel = document.createElement('section');
  panel.id = key;
  panel.setAttribute('aria-label', 'Analytics preferences');
  panel.innerHTML = '<span>May we use Google Analytics cookies to see which pages people visit and which links they follow? You can change your choice in the footer.</span><button type="button">Decline</button><button type="button">Allow</button>';
  const settings = document.createElement('button');
  settings.type = 'button';
  settings.id = 'lab-analytics-settings';
  settings.textContent = 'Analytics preferences';
  settings.setAttribute('aria-controls', key);
  const footer = document.querySelector('footer');
  (footer.querySelector('a[href="#top"]')?.parentElement || footer).append(settings);
  document.body.append(panel);
  const [decline, allow] = panel.querySelectorAll('button');
  let editing = false;
  settings.onclick = () => {
    editing = true;
    panel.hidden = false;
    (read() === 'yes' ? allow : decline).focus();
  };
  function choose(value) {
    try { localStorage.setItem(key, value); } catch { /* This page only. */ }
    panel.hidden = true;
    if (editing) settings.focus();
    editing = false;
    if (value === 'yes') {
      window['ga-disable-' + id] = false;
      start();
    } else stop();
  }
  decline.onclick = () => choose('no');
  allow.onclick = () => choose('yes');
  function sync() {
    const choice = read();
    panel.hidden = choice === 'yes' || choice === 'no';
    if (choice === 'yes') start();
    else if (started) stop();
  }
  window.addEventListener('storage', e => { if (!e.key || e.key === key) sync(); });
  window.addEventListener('pageshow', e => { if (e.persisted) sync(); });
  sync();
})();
