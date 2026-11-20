/*js/share.js -------------------------------------------------
  Native delen in de lightbox (Web Share API).
  Ondersteund apparaat: deelmenu van telefoon/Windows/macOS,
  het foto-bestand zelf als het kan, anders de link.
  Geen ondersteuning: link opent de foto (nieuwe tab) of
  de link wordt gekopieerd met melding 'Link gekopieerd'.
--------------------------------------------------------------*/
(function () {
  "use strict";

  function absoluut(href) {
    return new URL(href, document.baseURI).toString();
  }

  function melding(link) {
    var oud = link.textContent;
    link.textContent = "Link gekopieerd";
    link.classList.add("is-copied");
    setTimeout(function () {
      link.textContent = oud;
      link.classList.remove("is-copied");
    }, 2000);
  }

  document.querySelectorAll(".lightbox__action--share").forEach(function (link) {
    link.addEventListener("click", function (event) {
      var url = absoluut(link.getAttribute("href"));

      if (navigator.share) {
        event.preventDefault();
        var kaart = link.closest(".lightbox__card");
        var afb = kaart ? kaart.querySelector("img") : null;
        var titel = afb && afb.alt ? afb.alt : document.title;

        fetch(url)
          .then(function (r) { return r.blob(); })
          .then(function (blob) {
            var naam = url.split("/").pop();
            var bestand = new File([blob], naam, { type: blob.type || "image/jpeg" });
            if (navigator.canShare && navigator.canShare({ files: [bestand] })) {
              return navigator.share({ files: [bestand], title: titel });
            }
            return navigator.share({ title: titel, url: url });
          })
          .catch(function () { /* geannuleerd of mislukt: niets doen */ });
        return;
      }

      if (navigator.clipboard && navigator.clipboard.writeText) {
        event.preventDefault();
        navigator.clipboard
          .writeText(url)
          .then(function () { melding(link); })
          .catch(function () { /* val terug op standaardgedrag van de link */ });
      }
    });
  });
})();
