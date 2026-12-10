// Agrega "(Vengo de Instagram / TikTok / Facebook / Google / ChatGPT)" al mensaje de WhatsApp de ventas,
// para saber de dónde llega cada cliente. Si no se sabe, el enlace queda igual.
(function () {
  var NUM = "5073909390", CLAVE = "eurollantas-origen";
  function detectar() {
    var p = (new URLSearchParams(location.search).get("o") || "").toLowerCase();
    var porParam = { ig: "Instagram", instagram: "Instagram", tt: "TikTok", tiktok: "TikTok", fb: "Facebook", facebook: "Facebook", g: "Google", google: "Google", chatgpt: "ChatGPT", gpt: "ChatGPT" }[p];
    if (porParam) return porParam;
    var us = (new URLSearchParams(location.search).get("utm_source") || "").toLowerCase();
    if (/chatgpt|openai/.test(us)) return "ChatGPT";
    var ua = navigator.userAgent || "", ref = document.referrer || "";
    if (/(^|\.)(chatgpt|openai)\.com/i.test(ref.replace(/^https?:\/\//i, ""))) return "ChatGPT";
    if (/Instagram/i.test(ua) || /instagram\.com/i.test(ref)) return "Instagram";
    if (/musical_ly|TikTok|Bytedance/i.test(ua) || /tiktok\.com/i.test(ref)) return "TikTok";
    if (/FBAN|FBAV|FB_IAB/i.test(ua) || /facebook\.com|fb\.com/i.test(ref)) return "Facebook";
    if (/^https?:\/\/([a-z0-9-]+\.)*google\.[a-z.]+\//i.test(ref)) return "Google";
    return "";
  }
  var origen = "";
  try { origen = sessionStorage.getItem(CLAVE) || ""; } catch (e) {}
  if (!origen) { origen = detectar(); try { if (origen) sessionStorage.setItem(CLAVE, origen); } catch (e) {} }
  if (!origen) return;
  var cola = " (Vengo de " + origen + ")";
  document.addEventListener("click", function (ev) {
    var a = ev.target && ev.target.closest ? ev.target.closest("a[href]") : null;
    if (!a) return;
    try {
      var u = new URL(a.href);
      var esVentas = (u.hostname === "wa.me" && u.pathname.replace(/\D/g, "") === NUM) ||
        (/whatsapp\.com$/.test(u.hostname) && (u.searchParams.get("phone") || "").replace(/\D/g, "") === NUM);
      if (!esVentas) return;
      var t = u.searchParams.get("text") || "Hola Eurollantas";
      if (t.indexOf("Vengo de") !== -1) return;
      u.searchParams.set("text", t.replace(/\s+$/, "") + cola);
      a.href = u.toString();
    } catch (e) {}
  }, true);
})();
