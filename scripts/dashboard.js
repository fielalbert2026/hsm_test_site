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
  var whoRole = document.getElementById("who-role");
  var u = session.user;
  var displayName = u.charAt(0).toUpperCase() + u.slice(1);
  var canViewEmployeeRecords = session.role === "hr" || session.role === "admin";
  whoName.textContent = displayName;
  whoRole.textContent = canViewEmployeeRecords ? "Demo HR access" : "Prototype access";
  document.getElementById("employee-records-link").hidden = !canViewEmployeeRecords;
  document.getElementById("employee-records-module").hidden = !canViewEmployeeRecords;

  var greet = document.getElementById("greet");
  var hour = new Date().getHours();
  var timeWord = hour < 12 ? "Good morning" : hour < 18 ? "Good afternoon" : "Good evening";
  greet.textContent = timeWord + ", " + displayName + ".";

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
  var current = 0;
  var timer = null;
  var INTERVAL = 6000;

  PHOTOS.forEach(function (p, i) {
    var fig = document.createElement("figure");
    fig.className = "slide" + (i === 0 ? " active" : "");
    fig.setAttribute("aria-roledescription", "slide");
    fig.setAttribute("aria-label", (i + 1) + " of " + PHOTOS.length);
    fig.setAttribute("aria-hidden", String(i !== 0));
    var img = document.createElement("img");
    img.src = p.src;
    img.alt = p.alt;
    img.loading = i === 0 ? "eager" : "lazy";
    fig.appendChild(img);
    slidesWrap.appendChild(fig);
  });
  var slides = slidesWrap.querySelectorAll(".slide");
  var countTotal = document.getElementById("hero-count-total");
  countTotal.textContent = String(slides.length);

  function show(i) {
    current = (i + slides.length) % slides.length;
    slides.forEach(function (s, k) {
      s.classList.toggle("active", k === current);
      s.setAttribute("aria-hidden", String(k !== current));
    });
    var currentCount = document.getElementById("hero-count-current");
    currentCount.textContent = current + 1;
  }

  function restart() {
    clearInterval(timer);
    if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      timer = setInterval(function () { show(current + 1); }, INTERVAL);
    }
  }

  document.getElementById("hero-prev").addEventListener("click", function () { show(current - 1); restart(); });
  document.getElementById("hero-next").addEventListener("click", function () { show(current + 1); restart(); });

  var hero = document.querySelector(".photo-carousel");
  hero.addEventListener("mouseenter", function () { clearInterval(timer); });
  hero.addEventListener("mouseleave", restart);
  hero.addEventListener("focusin", function () { clearInterval(timer); });
  hero.addEventListener("focusout", function (event) {
    if (!hero.contains(event.relatedTarget)) restart();
  });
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

  document.getElementById("quick-drop").addEventListener("click", function () {
    dialog.showModal();
    dropText.focus();
  });
  document.getElementById("drop-cancel").addEventListener("click", function () {
    dialog.close();
  });
  document.getElementById("drop-form").addEventListener("submit", function (event) {
    event.preventDefault();
    var message = dropText.value.trim();
    if (!message) {
      dropText.focus();
      return;
    }

    try {
      var stored = localStorage.getItem("hsm-brightside");
      var box = stored ? JSON.parse(stored) : [];
      if (!Array.isArray(box)) {
        showToast("Could not save. Existing browser data is not in the expected format.");
        return;
      }
      box.push({ text: message, at: new Date().toISOString(), user: session.user });
      localStorage.setItem("hsm-brightside", JSON.stringify(box));
    } catch (error) {
      showToast("Could not save. Check browser storage settings and try again.");
      return;
    }

    dialog.close();
    dropText.value = "";
    showToast("Saved in this browser only. Nothing was sent to HSM.");
  });
})();
