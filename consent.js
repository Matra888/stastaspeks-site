(function () {
  var KEY = 'sp_consent';
  var PIXEL_ID = '1812596896673338';

  function read() { try { return localStorage.getItem(KEY); } catch (e) { return null; } }
  function write(v) { try { localStorage.setItem(KEY, v); } catch (e) {} }

  function loadPixel() {
    if (window.fbq) return;
    !function (f, b, e, v, n, t, s) {
      if (f.fbq) return; n = f.fbq = function () { n.callMethod ? n.callMethod.apply(n, arguments) : n.queue.push(arguments); };
      if (!f._fbq) f._fbq = n; n.push = n; n.loaded = !0; n.version = '2.0'; n.queue = [];
      t = b.createElement(e); t.async = !0; t.src = v; s = b.getElementsByTagName(e)[0]; s.parentNode.insertBefore(t, s);
    }(window, document, 'script', 'https://connect.facebook.net/en_US/fbevents.js');
    window.fbq('init', PIXEL_ID);
    window.fbq('track', 'PageView');
  }

  function banner() {
    var box = document.createElement('div');
    box.id = 'spConsent';
    box.setAttribute('role', 'dialog');
    box.setAttribute('aria-label', 'Sīkdatņu izvēle');
    box.innerHTML =
      '<div class="spc-text"><b>Sīkdatnes.</b> Izmantojam sīkdatnes, lai uzlabotu lapu un mērītu reklāmu. ' +
      '<a href="/privatums/">Privātuma politika</a></div>' +
      '<div class="spc-btns"><button type="button" class="spc-no">Noraidīt</button>' +
      '<button type="button" class="spc-yes">Pieņemt</button></div>';
    var css = document.createElement('style');
    css.textContent =
      '#spConsent{position:fixed;left:12px;right:12px;bottom:12px;z-index:9999;max-width:720px;margin:0 auto;' +
      'background:#FFFFFF;color:#111111;border:2px solid #111111;border-radius:14px;padding:16px 18px;' +
      'box-shadow:0 10px 30px rgba(0,0,0,.2);font:15px/1.5 system-ui,-apple-system,"Segoe UI",Roboto,sans-serif;' +
      'display:flex;flex-direction:column;gap:12px}' +
      '#spConsent a{color:#111111;text-decoration:underline}' +
      '#spConsent .spc-btns{display:flex;gap:10px;justify-content:flex-end;flex-wrap:wrap}' +
      '#spConsent button{font:inherit;font-weight:700;border-radius:10px;padding:10px 18px;cursor:pointer;border:2px solid #111111}' +
      '#spConsent .spc-yes{background:#0F4D3A;color:#FFFFFF;border-color:#0F4D3A}' +
      '#spConsent .spc-no{background:#FFFFFF;color:#111111}' +
      '#spConsent button:focus-visible{outline:3px solid #111111;outline-offset:3px}' +
      '@media (min-width:600px){#spConsent{flex-direction:row;align-items:center;justify-content:space-between}}';
    document.head.appendChild(css);
    document.body.appendChild(box);
    box.querySelector('.spc-yes').addEventListener('click', function () { write('yes'); box.remove(); loadPixel(); });
    box.querySelector('.spc-no').addEventListener('click', function () { write('no'); box.remove(); });
  }

  var choice = read();
  if (choice === 'yes') { loadPixel(); return; }
  if (choice === 'no') return;
  banner();
})();
