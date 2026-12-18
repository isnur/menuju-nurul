/* ============================================================
   TEMA 2 — "Biru Jawa" (aktif dengan ?theme=2)
   Hanya menata ulang tampilan: foto kapsul di cover, nama bertumpuk
   di hero, slideshow + monogram di kartu ayat, section "Save The
   Date", tanggal besar di kartu acara, label rekening, foto penutup,
   dan panel kiri di desktop.
   Semua data & fitur (hash ?g=, buku tamu, mode mempelai, bahasa,
   musik) tetap ditangani js/main.js. File ini harus dimuat SEBELUM
   main.js supaya listener "wedding:render" sudah terpasang.
   ============================================================ */
(function () {
  "use strict";
  if (!document.documentElement.classList.contains("theme-2")) return;

  const $ = (id) => document.getElementById(id);
  const esc = (s) =>
    String(s).replace(/[&<>"']/g, (c) => ({
      "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;",
    }[c]));
  const ORN = "assets/theme-2/";

  const TXT = {
    id: {
      nameNote: "*Mohon maaf jika ada kesalahan penulisan nama / gelar.",
      saveDate: "Save The Date",
      venue: "Lokasi Acara",
      thanks: "Terima Kasih",
      signed: "Kami Yang Berbahagia",
      account: "No. Rekening",
    },
    en: {
      nameNote: "*We apologize for any misspelling of name / title.",
      saveDate: "Save The Date",
      venue: "Venue",
      thanks: "Thank You",
      signed: "With Love",
      account: "Account No.",
    },
  };

  const pad = (n) => String(n).padStart(2, "0");
  const wd = CONFIG.weddingDate;
  const numDate = `${pad(wd.day)} . ${pad(wd.month)} . ${wd.year}`;
  const groom = CONFIG.groom.nickname;
  const bride = CONFIG.bride.nickname;
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const root = document.documentElement;

  // Bunga template. side "L" = dibalik (untuk sisi kiri), "R" = apa adanya.
  const fl = (name, side) =>
    `<div class="t2-fl t2-fl--${side} t2-fl--${name} t2-anim" aria-hidden="true">` +
    `<img src="${ORN}bunga.png" alt="" loading="lazy" /></div>`;
  const addFl = (el, list) =>
    el.insertAdjacentHTML("beforeend", list.map(([n, s]) => fl(n, s)).join(""));

  /* ---------- Cover: foto kapsul + catatan nama ---------- */
  document
    .querySelector(".cover__content")
    .insertAdjacentHTML("afterbegin", '<div class="t2-cover-photo" aria-hidden="true"></div>');
  // Cover = dua daun pintu (latar + bingkai + bunga ikut tiap daun).
  // Saat .is-open dipasang main.js, CSS memutar kedua daun terbuka.
  const cover = $("cover");
  cover.insertAdjacentHTML(
    "afterbegin",
    ["l", "r"]
      .map((s) => `<div class="t2-door t2-door--${s}" aria-hidden="true"><div class="t2-door__face"></div></div>`)
      .join("")
  );
  addFl(cover.querySelector(".t2-door--l"), [["cover-l", "L"]]);
  addFl(cover.querySelector(".t2-door--r"), [["cover-r", "R"]]);
  cover.insertAdjacentHTML("beforeend", '<div class="t2-birds" aria-hidden="true"></div>');
  $("guestName").insertAdjacentHTML(
    "afterend",
    '<p class="t2-name-note" data-t2="nameNote"></p>'
  );

  /* ---------- Desktop: panel kiri (foto + nama) ---------- */
  document.body.insertAdjacentHTML(
    "afterbegin",
    `<aside class="t2-side" aria-hidden="true">
      <div class="t2-side__text">
        <p class="t2-side__eyebrow">The Wedding Of</p>
        <p class="t2-side__names">${esc(bride)} &amp; ${esc(groom)}</p>
        <p class="t2-side__date">${numDate}</p>
      </div>
    </aside>`
  );

  /* ---------- Hero: nama bertumpuk + tanggal angka + ikon gulir ---------- */
  $("heroNames").insertAdjacentHTML(
    "afterend",
    `<div class="t2-hero-names">
      <span>${esc(bride)}</span>
      <span class="t2-amp">&amp;</span>
      <span>${esc(groom)}</span>
    </div>
    <p class="t2-hero-date">${numDate}</p>`
  );
  $("heroHashtag").insertAdjacentHTML("afterend", '<span class="t2-scroll" aria-hidden="true"></span>');
  const hero = document.querySelector(".hero");
  addFl(hero, [["cover-l", "L"], ["cover-r", "R"]]);
  hero.insertAdjacentHTML("beforeend", '<div class="t2-birds" aria-hidden="true"></div>');

  /* ---------- Kartu ayat: slideshow Ken Burns (cover + galeri) + monogram ---------- */
  const ayat = document.querySelector("#ayat .container");
  const slideSrcs = (CONFIG.gallery || []).filter(Boolean);
  ayat.insertAdjacentHTML(
    "afterbegin",
    `<div class="t2-quote-photo" aria-hidden="true">
      <div class="t2-slide t2-slide--cover is-active"></div>
      ${slideSrcs.map(() => '<div class="t2-slide"></div>').join("")}
    </div>
    <div class="t2-monogram" aria-hidden="true">
      <span class="t2-monogram__a">${esc(bride.charAt(0))}</span>
      <span class="t2-monogram__amp"></span>
      <span class="t2-monogram__b">${esc(groom.charAt(0))}</span>
    </div>`
  );
  addFl($("ayat"), [["ayat-tr", "R"], ["ayat-l", "L"], ["ayat-bl", "L"], ["ayat-br", "R"]]);
  const slides = ayat.querySelectorAll(".t2-slide");
  // Gambar slide dimuat satu langkah sebelum tampil, bukan sekaligus.
  const primeSlide = (i) => {
    const s = slides[i];
    if (i === 0 || s.dataset.ready) return;
    s.style.backgroundImage = `url("${encodeURI(slideSrcs[i - 1])}")`;
    s.dataset.ready = "1";
  };
  if (slides.length > 1 && !reduceMotion) {
    let cur = 0;
    primeSlide(1);
    setInterval(() => {
      if (document.hidden) return;
      const next = (cur + 1) % slides.length;
      slides[cur].classList.remove("is-active");
      void slides[next].offsetWidth; // restart animasi Ken Burns
      slides[next].classList.add("is-active");
      cur = next;
      primeSlide((cur + 1) % slides.length);
    }, 6000);
  }

  /* ---------- Mempelai: gunungan di atas judul + bunga di foto ---------- */
  document
    .querySelector("#mempelai .section-head")
    .insertAdjacentHTML(
      "afterbegin",
      `<img src="${ORN}gunungan.png" class="t2-gunungan t2-anim" alt="" aria-hidden="true" />`
    );
  document.querySelectorAll("#mempelai .couple__card").forEach((card, i) => {
    addFl(card, [["couple", i % 2 ? "L" : "R"]]);
  });
  addFl($("ucapan"), [["wish-l", "L"], ["wish-r", "R"]]);

  /* ---------- Section "Save The Date": countdown dipindah dari hero ---------- */
  const save = document.createElement("section");
  save.className = "section t2-savedate";
  save.id = "savedate";
  save.innerHTML = `
    <div class="t2-savedate__photo" aria-hidden="true"></div>
    <div class="container">
      <div class="section-head reveal">
        <h2 class="section-head__title script" data-t2="saveDate"></h2>
        <p class="t2-savedate__date" id="t2SaveDate"></p>
      </div>
    </div>`;
  const saveC = save.querySelector(".container");
  const cd = $("countdown");
  cd.classList.add("reveal");
  saveC.appendChild(cd);
  saveC.appendChild($("calendarBtn"));

  /* ---------- Urutan section mengikuti tema: Save The Date, Acara, Love Story ---------- */
  const acara = $("acara");
  acara.parentNode.insertBefore(save, acara);
  acara.parentNode.insertBefore($("story"), acara.nextSibling);

  /* ---------- Penutup: foto, "Terima Kasih", "Kami Yang Berbahagia" ---------- */
  const closing = document.querySelector(".closing");
  closing.insertAdjacentHTML("afterbegin", '<div class="t2-closing-photo" aria-hidden="true"></div>');
  addFl(closing, [["close-l", "L"], ["close-r", "R"]]);
  closing
    .querySelector(".ornament")
    .insertAdjacentHTML("afterend", '<h2 class="t2-closing-title script" data-t2="thanks"></h2>');
  $("closingNames").insertAdjacentHTML(
    "beforebegin",
    '<p class="t2-signed" data-t2="signed"></p>'
  );

  /* ---------- Animasi masuk ornamen saat discroll ---------- */
  const anims = document.querySelectorAll(".t2-anim");
  if (reduceMotion || !("IntersectionObserver" in window)) {
    anims.forEach((el) => el.classList.add("t2-in"));
  } else {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((en) => {
          if (!en.isIntersecting) return;
          en.target.classList.add("t2-in");
          io.unobserve(en.target);
        });
      },
      { threshold: 0.05 }
    );
    anims.forEach((el) => io.observe(el));
  }

  /* ---------- Aset template opsional: dipakai hanya bila file-nya ada ---------- */
  const probeImg = (file, cls) => {
    const img = new Image();
    img.onload = () => root.classList.add(cls);
    img.src = ORN + file;
  };
  probeImg("cover.jpg", "t2-has-cover");
  probeImg("design.jpg", "t2-has-design");
  probeImg("bg-card.jpg", "t2-has-card");

  const exists = (file) =>
    fetch(ORN + file, { method: "HEAD" }).then((r) => r.ok, () => false);

  // Video "motion" di hero (poster = gambar fallback)
  exists("motion.mp4").then((ok) => {
    if (!ok) return;
    const v = document.createElement("video");
    v.className = "t2-hero-video";
    v.muted = true;
    v.loop = true;
    v.autoplay = !reduceMotion;
    v.playsInline = true;
    v.setAttribute("playsinline", "");
    v.setAttribute("aria-hidden", "true");
    v.poster = ORN + "fallback.jpg";
    v.src = ORN + "motion.mp4";
    v.addEventListener("error", () => v.remove());
    $("heroBg").appendChild(v);
    hero.classList.add("t2-video");
  });

  // Burung beterbangan (animasi Lottie) di cover & hero
  exists("birds.json").then((ok) => {
    if (!ok || reduceMotion) return;
    const s = document.createElement("script");
    s.src = "https://cdnjs.cloudflare.com/ajax/libs/lottie-web/5.12.2/lottie_light.min.js";
    s.onload = () =>
      fetch(ORN + "birds.json")
        .then((r) => r.json())
        .then((data) =>
          document.querySelectorAll(".t2-birds").forEach((el) =>
            window.lottie.loadAnimation({
              container: el,
              renderer: "svg",
              loop: true,
              autoplay: true,
              animationData: JSON.parse(JSON.stringify(data)),
            })
          )
        )
        .catch(() => {});
    document.head.appendChild(s);
  });

  /* ---------- Tanggal kartu acara: "Sabtu / 9 / Januari 2027" ---------- */
  function parseDate(s) {
    // "Sabtu, 9 Januari 2027"
    let m = String(s).match(/^\s*([^,]+),\s*(\d{1,2})\s+([^\s\d,]+)\s+(\d{4})/);
    if (m) return { day: m[1], num: m[2], month: m[3], year: m[4] };
    // "Saturday, January 9th, 2027"
    m = String(s).match(/^\s*([^,]+),\s*([^\s\d,]+)\s+(\d{1,2})\w*,?\s+(\d{4})/);
    if (m) return { day: m[1], num: m[3], month: m[2], year: m[4] };
    return null;
  }

  /* ---------- Dipanggil main.js setiap render (termasuk ganti bahasa) ---------- */
  document.addEventListener("wedding:render", (e) => {
    const lang = (e.detail && e.detail.lang) === "en" ? "en" : "id";
    const tx = TXT[lang];
    const pick = (obj, key) => (lang === "en" && obj[key + "En"] ? obj[key + "En"] : obj[key]);

    document.querySelectorAll("[data-t2]").forEach((n) => {
      n.textContent = tx[n.dataset.t2] || "";
    });
    $("t2SaveDate").textContent = pick(CONFIG, "weddingDateText");

    document.querySelectorAll("#eventsGrid .event-card").forEach((card, i) => {
      const ev = CONFIG.events[i];
      if (!ev) return;
      const p = parseDate(pick(ev, "date"));
      if (p) {
        card.classList.add("t2-has-date");
        card.querySelector(".event-card__date").insertAdjacentHTML(
          "afterend",
          `<div class="t2-evdate">
            <div class="t2-evdate__day">${esc(p.day)}</div>
            <div class="t2-evdate__num">${esc(p.num)}</div>
            <div class="t2-evdate__my">${esc(p.month)} ${esc(p.year)}</div>
          </div>`
        );
      }
      card.querySelector(".event-card__venue").insertAdjacentHTML(
        "beforebegin",
        `<div class="t2-label">${esc(tx.venue)}</div>`
      );
    });

    // Logo bank (bila tersedia) menggantikan teks nama bank
    const BANK_LOGO = { bca: "bank-bca.png", bni: "bank-bni.png" };
    document.querySelectorAll("#giftGrid .gift-card__bank").forEach((b) => {
      const name = b.textContent.trim();
      const logo = BANK_LOGO[name.toLowerCase()];
      if (logo) b.innerHTML = `<img src="${ORN}${logo}" class="t2-bank-logo" alt="${esc(name)}" />`;
    });

    document.querySelectorAll("#giftGrid .gift-card__number").forEach((n) => {
      n.insertAdjacentHTML("beforebegin", `<div class="t2-gift-label">${esc(tx.account)}</div>`);
    });
  });
})();
