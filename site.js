// Turns the page from "in review" to "available", from the addresses in stores.js.
(function () {
  const root = document.documentElement;
  const local = /^(localhost|127\.0\.0\.1)$/.test(location.hostname);
  // To look at every state on this computer: ?stores=ios, ?stores=android, ?stores=live
  const preview = local && new URLSearchParams(location.search).get('stores');
  const stores = preview
    ? {
        appStore: /ios|live/.test(preview) ? 'https://apps.apple.com/app/id0000000000' : '',
        googlePlay: /android|live/.test(preview)
          ? 'https://play.google.com/store/apps/details?id=ai.flutterclaw.flutterclaw'
          : '',
      }
    : window.STORES || {};

  const address = (value, host, page) => {
    try {
      const url = new URL(String(value).trim());
      if (url.protocol === 'https:' && url.hostname === host && page.test(url.pathname + url.search)) return url.href;
    } catch {
      // Not an address at all.
    }
    if (value) console.warn('stores.js: this address is not used:', value);
    return '';
  };
  const ios = address(stores.appStore, 'apps.apple.com', /\/id\d+/);
  const android = address(stores.googlePlay, 'play.google.com', /^\/store\/apps\/details\?(.*&)?id=ai\.flutterclaw\.flutterclaw(&|$)/);

  root.dataset.release = ios && android ? 'live' : ios ? 'ios' : android ? 'android' : 'review';
  for (const [store, href] of [['ios', ios], ['android', android]]) {
    if (!href) continue;
    for (const button of document.querySelectorAll(`[data-store="${store}"]`)) {
      button.href = href;
      button.querySelector('small').textContent = button.dataset.live;
    }
  }
})();
