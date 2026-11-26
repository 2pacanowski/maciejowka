// ——— COOKIE CONSENT (Google Consent Mode v2) ———
// The consent *defaults* (everything denied) are set by the inline script in
// each page's <head>, before Google Tag Manager loads. This file only renders
// the banner, stores the visitor's choice and sends the consent update.
(function () {
  const STORAGE_KEY = 'mc_consent';
  const VERSION = 1;
  const lang = document.documentElement.lang === 'pl' ? 'pl' : 'en';

  const T = {
    en: {
      title: 'Cookies',
      text: 'We use cookies to understand how visitors use this site and to measure our advertising. Analytics and marketing cookies are only set if you agree.',
      privacy: 'Privacy & cookie policy',
      privacyHref: './privacy.html',
      accept: 'Accept all',
      reject: 'Reject all',
      customise: 'Customise',
      save: 'Save choices',
      necessary: 'Necessary',
      necessaryDesc: 'Required for the site to work. Always on.',
      analytics: 'Analytics',
      analyticsDesc: 'Google Analytics — anonymous statistics on how the site is used.',
      ads: 'Marketing',
      adsDesc: 'Google Ads — measuring which ads lead to bookings.',
      label: 'Cookie consent'
    },
    pl: {
      title: 'Pliki cookies',
      text: 'Używamy plików cookies, aby zrozumieć, jak odwiedzający korzystają ze strony, oraz mierzyć skuteczność reklam. Cookies analityczne i marketingowe zapisujemy tylko za Twoją zgodą.',
      privacy: 'Polityka prywatności i cookies',
      privacyHref: './privacy-pl.html',
      accept: 'Akceptuję wszystkie',
      reject: 'Odrzucam wszystkie',
      customise: 'Ustawienia',
      save: 'Zapisz wybór',
      necessary: 'Niezbędne',
      necessaryDesc: 'Wymagane do działania strony. Zawsze włączone.',
      analytics: 'Analityczne',
      analyticsDesc: 'Google Analytics — anonimowe statystyki korzystania ze strony.',
      ads: 'Marketingowe',
      adsDesc: 'Google Ads — pomiar, które reklamy prowadzą do rezerwacji.',
      label: 'Zgoda na cookies'
    }
  }[lang];

  window.dataLayer = window.dataLayer || [];
  function gtag() { window.dataLayer.push(arguments); }

  function readChoice() {
    try {
      const c = JSON.parse(localStorage.getItem(STORAGE_KEY));
      return c && c.v === VERSION ? c : null;
    } catch (_) { return null; }
  }

  function saveChoice(analytics, ads) {
    const choice = { v: VERSION, analytics: !!analytics, ads: !!ads, ts: new Date().toISOString() };
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(choice)); } catch (_) {}
    gtag('consent', 'update', {
      analytics_storage: choice.analytics ? 'granted' : 'denied',
      ad_storage: choice.ads ? 'granted' : 'denied',
      ad_user_data: choice.ads ? 'granted' : 'denied',
      ad_personalization: choice.ads ? 'granted' : 'denied'
    });
    window.dataLayer.push({ event: 'consent_update', consent_analytics: choice.analytics, consent_ads: choice.ads });
    hide();
  }

  let banner = null;

  function build() {
    banner = document.createElement('div');
    banner.className = 'cookie-banner';
    banner.setAttribute('role', 'dialog');
    banner.setAttribute('aria-label', T.label);
    banner.setAttribute('aria-live', 'polite');
    banner.innerHTML = `
      <p class="cookie-title">${T.title}</p>
      <p class="cookie-text">${T.text} <a href="${T.privacyHref}">${T.privacy}</a>.</p>
      <div class="cookie-prefs" hidden>
        <label class="cookie-pref">
          <input type="checkbox" checked disabled>
          <span><strong>${T.necessary}</strong>${T.necessaryDesc}</span>
        </label>
        <label class="cookie-pref">
          <input type="checkbox" data-consent="analytics">
          <span><strong>${T.analytics}</strong>${T.analyticsDesc}</span>
        </label>
        <label class="cookie-pref">
          <input type="checkbox" data-consent="ads">
          <span><strong>${T.ads}</strong>${T.adsDesc}</span>
        </label>
      </div>
      <div class="cookie-actions">
        <button type="button" class="cookie-btn cookie-btn-primary" data-action="accept">${T.accept}</button>
        <button type="button" class="cookie-btn" data-action="reject">${T.reject}</button>
        <button type="button" class="cookie-btn cookie-btn-link" data-action="customise">${T.customise}</button>
        <button type="button" class="cookie-btn cookie-btn-primary" data-action="save" hidden>${T.save}</button>
      </div>`;

    const prefs = banner.querySelector('.cookie-prefs');
    const boxA = banner.querySelector('[data-consent="analytics"]');
    const boxB = banner.querySelector('[data-consent="ads"]');
    const btn = name => banner.querySelector(`[data-action="${name}"]`);

    btn('accept').addEventListener('click', () => saveChoice(true, true));
    btn('reject').addEventListener('click', () => saveChoice(false, false));
    btn('customise').addEventListener('click', () => showPrefs(true));
    btn('save').addEventListener('click', () => saveChoice(boxA.checked, boxB.checked));

    banner.showPrefs = function (on) {
      prefs.hidden = !on;
      btn('customise').hidden = on;
      btn('save').hidden = !on;
      const c = readChoice();
      boxA.checked = !!(c && c.analytics);
      boxB.checked = !!(c && c.ads);
    };
    document.body.appendChild(banner);
  }

  function showPrefs(on) { banner.showPrefs(on); }

  function show(withPrefs) {
    if (!banner) build();
    showPrefs(!!withPrefs);
    banner.classList.add('visible');
  }

  function hide() {
    if (banner) banner.classList.remove('visible');
  }

  // footer "Cookie settings" links reopen the banner with the toggles shown
  document.addEventListener('click', e => {
    const link = e.target.closest('.js-cookie-settings');
    if (!link) return;
    e.preventDefault();
    show(true);
  });

  if (!readChoice()) show(false);
})();
