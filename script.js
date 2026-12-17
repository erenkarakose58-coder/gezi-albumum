// filtre butonları
const butonlar = document.querySelectorAll(".filtre");
const kartlar = document.querySelectorAll(".kart");

butonlar.forEach(function (buton) {
  buton.addEventListener("click", function () {
    const secilen = buton.dataset.filtre;

    // mor renk sadece tıklanan butonda kalsın
    butonlar.forEach(function (b) {
      b.classList.remove("aktif");
    });
    buton.classList.add("aktif");

    kartlar.forEach(function (kart) {
      if (secilen === "hepsi" || kart.dataset.kategori === secilen) {
        kart.classList.remove("gizli");
      } else {
        kart.classList.add("gizli");
      }
    });
  });
});

// menü
const menuLinkleri = document.querySelectorAll(".menu-link");

menuLinkleri.forEach(function (link) {
  link.addEventListener("click", function () {
    menuLinkleri.forEach(function (l) {
      l.classList.remove("aktif");
    });
    link.classList.add("aktif");
  });
});
