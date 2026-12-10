/* Contador de visitas (GoatCounter). Sin cookies ni datos personales.
   Para encenderlo: poner el código de la cuenta en CODE. Vacío = apagado. */
(function () {
  var CODE = "eurollantaspanama";
  if (!CODE) return;
  var s = document.createElement("script");
  s.async = true;
  s.src = "https://gc.zgo.at/count.js";
  s.setAttribute("data-goatcounter", "https://" + CODE + ".goatcounter.com/count");
  document.head.appendChild(s);
  var cola = [];
  function ev(n) {
    if (window.goatcounter && window.goatcounter.count) window.goatcounter.count({ path: n, title: n, event: true });
    else if (cola.length < 20) cola.push(n);
  }
  s.onload = function () { var c = cola; cola = []; c.forEach(ev); };
  window.euCount = ev;
  document.addEventListener("click", function (e) {
    var a = e.target && e.target.closest ? e.target.closest("a[href]") : null;
    if (!a) return;
    var h = a.getAttribute("href") || "", n = "";
    if (a.classList.contains("rev")) n = "clic-resenas";
    else if (h.indexOf("wa.me/50760374431") >= 0) n = "clic-whatsapp-mayor";
    else if (h.indexOf("wa.me/50766195507") >= 0) n = "clic-whatsapp-gerencia";
    else if (h.indexOf("wa.me/") >= 0) n = "clic-whatsapp-ventas";
    else if (h.indexOf("tel:") === 0) n = "clic-llamar";
    else if (h.indexOf("maps.google") >= 0 || h.indexOf("waze.com") >= 0) n = "clic-mapa";
    else if (h.indexOf("instagram.com") >= 0) n = "clic-instagram";
    else if (h.indexOf("facebook.com") >= 0) n = "clic-facebook";
    else if (h.indexOf("tiktok.com") >= 0) n = "clic-tiktok";
    if (n) ev(n);
  }, true);
})();
