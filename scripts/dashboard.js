/* Dashboard behavior: auth guard, hero carousel, Bright Side quick drop. */
(function () {
  "use strict";

  /* ---------- Auth guard (placeholder, same caveat as login.js) ---------- */
  var session = null;
  try {
    session = JSON.parse(sessionStorage.getItem("hsm-session") || "null");
  } catch (e) { /* no session */ }
  if (!session || !session.user) {
    window.location.href = "index.html";
    return;
  }

  var whoName = document.getElementById("who-name");
  var u = session.user;
  whoName.textContent = "Signed in as " + u.charAt(0).toUpperCase() + u.slice(1);

  var greet = document.getElementById("greet");
  var hour = new Date().getHours();
  var timeWord = hour < 12 ? "Good morning" : hour < 18 ? "Good afternoon" : "Good evening";
  greet.textContent = timeWord + ", " + u.charAt(0).toUpperCase() + u.slice(1) + ".";

  document.getElementById("signout").addEventListener("click", function () {
    sessionStorage.removeItem("hsm-session");
  });

  /* ---------- Hero carousel ---------- */
  var PHOTOS = [
    { src: "images/engagements/hsm_opening.jpg",   alt: "HSM opening ceremony" },
    { src: "images/engagements/hsm_opening-1.jpg", alt: "HSM opening, guests and staff" },
    { src: "images/engagements/engagement.jpg",    alt: "Team engagement activity" },
    { src: "images/engagements/engagement-1.jpg",  alt: "Company engagement activity" },
    { src: "images/engagements/engagement-2.jpg",  alt: "Company engagement activity" },
    { src: "images/engagements/engagement-3.jpg",  alt: "Company engagement activity" },
    { src: "images/engagements/engagement-4.jpg",  alt: "Company engagement activity" },
    { src: "images/engagements/engagement-5.jpg",  alt: "Company engagement activity" },
    { src: "images/engagements/engagement-6.jpg",  alt: "Company engagement activity" },
    { src: "images/engagements/engagement-7.jpg",  alt: "Company engagement activity" },
    { src: "images/engagements/engagement-8.jpg",  alt: "Company engagement activity" }
  ];

  var slidesWrap = document.querySelector(".hero-slides");
  var countEl = document.getElementById("hero-count");
  var current = 0;
  var timer = null;
  var INTERVAL = 6000;

  PHOTOS.forEach(function (p, i) {
    var fig = document.createElement("figure");
    fig.className = "slide" + (i === 0 ? " active" : "");
    var img = document.createElement("img");
    img.src = p.src;
    img.alt = p.alt;
    img.loading = i === 0 ? "eager" : "lazy";
    fig.appendChild(img);
    slidesWrap.appendChild(fig);
  });
  var slides = slidesWrap.querySelectorAll(".slide");

  function show(i) {
    current = (i + slides.length) % slides.length;
    slides.forEach(function (s, k) {
      s.classList.toggle("active", k === current);
    });
    countEl.textContent = (current + 1) + " / " + slides.length;
  }

  function restart() {
    clearInterval(timer);
    timer = setInterval(function () { show(current + 1); }, INTERVAL);
  }

  document.getElementById("hero-prev").addEventListener("click", function () { show(current - 1); restart(); });
  document.getElementById("hero-next").addEventListener("click", function () { show(current + 1); restart(); });

  var hero = document.querySelector(".hero");
  hero.addEventListener("mouseenter", function () { clearInterval(timer); });
  hero.addEventListener("mouseleave", restart);
  document.addEventListener("visibilitychange", function () {
    if (document.hidden) clearInterval(timer);
    else restart();
  });
  restart();

  /* ---------- Bright Side quick drop ---------- */
  var dialog = document.getElementById("drop-dialog");
  var dropText = document.getElementById("drop-text");
  var toast = document.getElementById("toast");
  var toastTimer = null;

  function showToast(msg) {
    toast.textContent = msg;
    toast.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { toast.hidden = true; }, 3200);
  }

  document.getElementById("quick-drop").addEventListener("click", function (e) {
    e.preventDefault();
    e.stopPropagation();
    dropText.value = "";
    dialog.showModal();
    dropText.focus();
  });
  document.getElementById("drop-cancel").addEventListener("click", function () {
    dialog.close();
  });
  document.getElementById("drop-form").addEventListener("submit", function () {
    var box = [];
    try { box = JSON.parse(localStorage.getItem("hsm-brightside") || "[]"); } catch (e) { box = []; }
    box.push({ text: dropText.value, at: new Date().toISOString(), user: session.user });
    localStorage.setItem("hsm-brightside", JSON.stringify(box));
    showToast("Dropped. Thank you — it lands in Bright Side.");
  });
})();
