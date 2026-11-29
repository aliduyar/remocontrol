// Ziyaretçinin diline göre İngilizce/Türkçe gösterir; seçimi tarayıcıda hatırlar.
(function () {
  var saved = null;
  try { saved = localStorage.getItem("lang"); } catch (e) {}
  var preferred = (navigator.languages && navigator.languages[0]) || navigator.language || "en";
  var lang = saved || (preferred.toLowerCase().indexOf("tr") === 0 ? "tr" : "en");
  document.documentElement.setAttribute("data-lang", lang);
  document.documentElement.setAttribute("lang", lang);
})();

function toggleLanguage() {
  var next = document.documentElement.getAttribute("data-lang") === "tr" ? "en" : "tr";
  document.documentElement.setAttribute("data-lang", next);
  document.documentElement.setAttribute("lang", next);
  try { localStorage.setItem("lang", next); } catch (e) {}
}
