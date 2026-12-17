const measurementId = 'G-CGWWNKNPWD';
let send;

export function initGameAnalytics() {
  if (!import.meta.env.PROD || send) return;

  window.dataLayer ??= [];
  send = function () { window.dataLayer.push(arguments); };
  send('js', new Date());
  send('config', measurementId);

  const tag = document.createElement('script');
  tag.async = true;
  tag.src = 'https://www.googletagmanager.com/gtag/js?id=' + measurementId;
  document.head.append(tag);
}

export function trackGameEvent(name, parameters) {
  send?.('event', name, { ...parameters, send_to: measurementId });
}
