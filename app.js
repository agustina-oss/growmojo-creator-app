// Si cambia la implementación del script, actualizar solo este ID.
const DEPLOYMENT_ID = 'AKfycbyMHwDGHOeWiFLl6jzlTDmovQXlqT2anjXf8_r2Eb60FuK04s2YJ-kh90g_VykpxAxD';
const BASE = 'https://script.google.com/macros/s/' + DEPLOYMENT_ID + '/exec';
const es = (navigator.language || 'es').toLowerCase().startsWith('es');
const frame = document.getElementById('portal');
const msg = document.getElementById('msg');
const txt = document.getElementById('txt');
const retry = document.getElementById('retry');
retry.textContent = es ? 'Reintentar' : 'Try again';

function open(url) {
  if (!navigator.onLine) {
    txt.textContent = es ? 'Sin conexión a internet' : 'No internet connection';
    retry.hidden = false;
    msg.hidden = false;
    return;
  }
  txt.textContent = es ? 'Cargando…' : 'Loading…';
  retry.hidden = true;
  msg.hidden = false;
  frame.src = url;
}
const home = () => open(BASE + '?v=home&lang=' + (es ? 'es' : 'en'));
frame.addEventListener('load', () => { if (frame.src) msg.hidden = true; });
retry.addEventListener('click', home);

// El portal avisa qué sección abrir; solo se aceptan enlaces de este mismo script.
window.addEventListener('message', (e) => {
  if (!/^https:\/\/([a-z0-9-]+\.)*(googleusercontent|google)\.com$/.test(e.origin)) return;
  if (!e.data || e.data.type !== 'growmojo:navigate') return;
  let u;
  try { u = new URL(e.data.url); } catch { return; }
  if (u.origin !== 'https://script.google.com' || !u.pathname.endsWith('/s/' + DEPLOYMENT_ID + '/exec')) return;
  open(BASE + u.search);
});

if ('serviceWorker' in navigator) navigator.serviceWorker.register('sw.js');
home();
