/*js/theme.js ----------------------------------------------
  Donker/licht-schakelaar. Standaard volgt de site het
  systeem (prefers-color-scheme); de knop kiest expliciet
  via data-theme en bewaart de keuze (localStorage).
  Zonder JavaScript blijft de automatische modus werken;
  het script in de head voorkomt een kleurflits bij
  opstarten met een bewaarde keuze.
-----------------------------------------------------------*/
(function () {
  "use strict";

  var root = document.documentElement;
  var knop = document.querySelector(".theme-toggle");
  var meta = document.querySelector('meta[name="theme-color"]');

  function donker() {
    var keuze = root.getAttribute("data-theme");
    if (keuze === "dark") return true;
    if (keuze === "light") return false;
    return window.matchMedia("(prefers-color-scheme: dark)").matches;
  }

  function ververs() {
    if (!knop) return;
    knop.textContent = donker() ? "Licht" : "Donker";
    knop.setAttribute("aria-pressed", donker() ? "true" : "false");
  }

  if (!knop) return;
  ververs();

  knop.addEventListener("click", function () {
    var nieuw = donker() ? "light" : "dark";
    root.setAttribute("data-theme", nieuw);
    try { localStorage.setItem("thema", nieuw); } catch (e) { /* privémodus: alleen nu onthouden */ }
    if (meta) meta.setAttribute("content", nieuw === "dark" ? "##17140f" : "#f7f2e9");
    ververs();
  });
})();
