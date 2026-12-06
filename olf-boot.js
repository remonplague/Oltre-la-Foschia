/* Oltre la Foschia - avvio (oltrelafoschia.forumfree.it). Codice di Skylark. Tutti i diritti riservati.
   Si carica per primo dal riquadro "in cima": prepara i dati salvati, il tema e l'ingresso riservato. */
(function () {
  /* I dati salvati nel browser prendono il prefisso "olf:", cosi' non si mescolano con quelli
     di altri forum sulle pagine condivise di msg.forumfree.it */
  try {
    var P = /^(wg|al)[-_]/, S = Storage.prototype;
    ['getItem', 'setItem', 'removeItem'].forEach(function (m) {
      var o = S[m];
      S[m] = function (k) {
        var a = [].slice.call(arguments);
        if (typeof k === 'string' && P.test(k)) a[0] = 'olf:' + k;
        return o.apply(this, a);
      };
    });
  } catch (e) {}
  var H = document.documentElement;
  /* segnale per la base di emergenza in "Colori e stili": la grafica completa e' arrivata */
  H.classList.add('olf-skin');
  /* tema: Artemide (notte, predefinito) o Apollo (giorno) */
  try { if (localStorage.getItem('wg-theme') === 'light') H.classList.add('wg-light'); } catch (e) {}
  /* ingresso riservato: chi non ha un account vede solo questa schermata */
  var b = document.body;
  if (!b || !/(^|\s)guest(\s|$)/.test(b.className)) return;
  if (/[?&]act=(Login|Reg|Lost_?Pass|Activate|Privacy)/i.test(location.search)) return;
  H.classList.add('al-locked');
  var css = document.createElement('style');
  css.textContent =
    '#al-gate{display:none}' +
    'html.al-locked body>*:not(#al-gate){display:none!important}' +
    'html.al-locked body{overflow:hidden!important;padding:0!important}' +
    'html.al-locked body::before,html.al-locked body::after{content:none!important}' +
    'html.al-locked #al-gate{display:flex;position:fixed;inset:0;z-index:9;align-items:center;justify-content:center;padding:24px;overflow:hidden;background:#120d09;font-family:Inter,"Segoe UI",Arial,sans-serif;color:#d8cab0}' +
    '#al-gate .og-pic{position:absolute;inset:-4%;background:url("https://images.unsplash.com/photo-1563178396-23a1e75aa64d?w=1800&q=60&auto=format&fit=crop") center 30%/cover no-repeat;filter:brightness(.5) sepia(.35) saturate(.85);animation:og-kb 40s ease-in-out infinite alternate}' +
    '@keyframes og-kb{to{transform:scale(1.1)}}' +
    '#al-gate .og-mist{position:absolute;inset:0;background:radial-gradient(ellipse 70% 60% at 50% 50%,transparent,rgba(18,13,9,.88)),radial-gradient(ellipse 120% 40% at 50% 100%,rgba(214,226,224,.28),transparent 70%)}' +
    '#al-gate .og-mist i{position:absolute;left:-40%;width:180%;height:45%;border-radius:50%;background:radial-gradient(closest-side,rgba(214,226,224,.16),transparent);filter:blur(10px);animation:og-drift 60s linear infinite}' +
    '#al-gate .og-mist i:nth-child(1){top:62%}#al-gate .og-mist i:nth-child(2){top:30%;opacity:.6;animation-duration:90s;animation-direction:reverse}' +
    '@keyframes og-drift{0%,100%{transform:translateX(-8%)}50%{transform:translateX(8%)}}' +
    '#al-gate .al-box{position:relative;width:100%;max-width:470px;text-align:center;padding:62px 38px 34px;background:rgba(18,13,9,.9);border:1px solid rgba(214,166,74,.45);border-radius:0;box-shadow:inset 0 3px 0 #d6a64a,0 30px 80px rgba(0,0,0,.6),0 0 60px rgba(255,181,71,.12);-webkit-backdrop-filter:blur(6px);backdrop-filter:blur(6px)}' +
    '#al-gate .al-box::before{content:"";position:absolute;left:8%;right:8%;top:-26px;height:26px;background:#d6a64a;-webkit-mask:url("data:image/svg+xml,%3Csvg xmlns=\'http://www.w3.org/2000/svg\' viewBox=\'0 0 200 26\' preserveAspectRatio=\'none\' fill=\'none\' stroke=\'%23000\' stroke-width=\'1.4\'%3E%3Cpath d=\'M2 25 100 2 198 25zM24 24 100 7 176 24\'/%3E%3C/svg%3E") center/100% 100% no-repeat;mask:url("data:image/svg+xml,%3Csvg xmlns=\'http://www.w3.org/2000/svg\' viewBox=\'0 0 200 26\' preserveAspectRatio=\'none\' fill=\'none\' stroke=\'%23000\' stroke-width=\'1.4\'%3E%3Cpath d=\'M2 25 100 2 198 25zM24 24 100 7 176 24\'/%3E%3C/svg%3E") center/100% 100% no-repeat;opacity:.8}' +
    '#al-gate .al-mark{display:flex;justify-content:center;margin:-34px 0 14px;color:#f1d58e;filter:drop-shadow(0 0 10px rgba(255,181,71,.5))}' +
    '#al-gate h1{margin:0 0 10px;font:400 46px/1 Limelight,Georgia,serif;color:#fbf4e4;text-shadow:0 0 24px rgba(255,214,170,.25),0 0 60px rgba(255,181,71,.25)}' +
    '#al-gate .al-sub{margin:0 0 22px;font:800 11px/1.5 "Big Shoulders Display",sans-serif;letter-spacing:.34em;text-transform:uppercase;color:#f1d58e}' +
    '#al-gate p{margin:0 0 26px;font:italic 500 19px/1.55 "Cormorant Garamond",Georgia,serif;color:#ece0c6}' +
    '#al-gate .al-actions{display:flex;gap:10px;justify-content:center}' +
    '#al-gate a.al-btn{flex:1;display:inline-block;padding:13px 16px 12px;font:900 13px/1 "Big Shoulders Display",sans-serif;letter-spacing:.2em;text-transform:uppercase;text-decoration:none;border:1px solid rgba(255,255,255,.3);border-radius:0;color:#fbf4e4;background:transparent;transition:all .2s}' +
    '#al-gate a.al-btn.is-main{background:#d6a64a;border-color:#d6a64a;color:#120d09;box-shadow:0 10px 26px rgba(214,166,74,.35)}' +
    '#al-gate a.al-btn:hover{transform:translateY(-2px);border-color:#d6a64a}' +
    '#al-gate small{display:block;margin-top:22px;font:800 10px/1.5 "Big Shoulders Display",sans-serif;letter-spacing:.22em;text-transform:uppercase;color:#857558}';
  document.head.appendChild(css);
  var g = document.createElement('div');
  g.id = 'al-gate';
  g.innerHTML = '<div class="og-pic"></div><div class="og-mist"><i></i><i></i></div><div class="al-box"><div class="al-mark"><svg viewBox="0 0 40 40" width="54" height="54" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M7 33h8.5v-4.2A11.5 11.5 0 1 1 24.5 28.8V33H33"/><path fill="currentColor" stroke="none" d="M20 12.5c2.2 2.6 3.8 4.3 3.8 6.8a3.8 3.8 0 0 1-7.6 0c0-1.4.7-2.6 1.8-3.3 0 1.3.6 2.1 1.7 2.1 0-2-.6-3.4.3-5.6z"/></svg></div><h1>Oltre la Foschia</h1>' +
    '<div class="al-sub">Linea &Omega; &middot; Campo Mezzosangue &middot; Long Island</div>' +
    '<p>Questa banchina non compare su nessuna mappa dei mortali. Accedi con il tuo account ForumFree, oppure registrati, per salire sul treno.</p>' +
    '<div class="al-actions"><a class="al-btn is-main" href="/?act=Login">Accedi</a>' +
    '<a class="al-btn" href="https://accounts.forumfree.it/?act=Reg&amp;cid=1089910">Registrati</a></div>' +
    '<small>gdr play by forum &middot; ispirato a Percy Jackson</small></div>';
  b.appendChild(g);
})();
