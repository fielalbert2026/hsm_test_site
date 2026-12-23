/* Login behavior — placeholder auth until a backend exists.
   shortcut: credentials are hardcoded client-side (readable in source),
   replace with real auth the moment user data is real. */
(function () {
  "use strict";

  var DEMO_USER = "test";
  var DEMO_PASS = "admin";
  var MAX_ATTEMPTS = 5;
  var LOCKOUT_MS = 30000;

  var form = document.getElementById("login-form");
  var userInput = document.getElementById("username");
  var passInput = document.getElementById("password");
  var toggle = document.getElementById("toggle-pass");
  var errorEl = document.getElementById("form-error");
  var sheet = document.querySelector(".sheet");
  var submitBtn = form.querySelector(".sign-in");

  var attempts = 0;
  var lockedUntil = 0;
  var lockTimer = null;

  function showError(msg) {
    errorEl.textContent = msg;
    errorEl.hidden = false;
    sheet.classList.remove("shake");
    // restart the shake animation
    void sheet.offsetWidth;
    sheet.classList.add("shake");
  }

  function clearError() {
    errorEl.textContent = "";
    errorEl.hidden = true;
  }

  function updateLockMessage() {
    var remaining = Math.ceil((lockedUntil - Date.now()) / 1000);
    if (remaining > 0) {
      showError("Too many attempts. Try again in " + remaining + "s.");
      lockTimer = setTimeout(updateLockMessage, 1000);
    } else {
      lockedUntil = 0;
      attempts = 0;
      submitBtn.disabled = false;
      clearError();
    }
  }

  form.addEventListener("submit", function (e) {
    e.preventDefault();
    if (submitBtn.disabled) return;

    if (!userInput.value.trim() || !passInput.value) {
      showError("Enter both a username and a password.");
      (userInput.value.trim() ? passInput : userInput).focus();
      return;
    }

    if (Date.now() < lockedUntil) return;

    if (userInput.value.trim() === DEMO_USER && passInput.value === DEMO_PASS) {
      sessionStorage.setItem("hsm-session", JSON.stringify({
        user: userInput.value.trim(),
        at: Date.now()
      }));
      clearError();
      window.location.href = "dashboard.html";
      return;
    }

    attempts++;
    if (attempts >= MAX_ATTEMPTS) {
      lockedUntil = Date.now() + LOCKOUT_MS;
      submitBtn.disabled = true;
      updateLockMessage();
    } else {
      showError("Username or password is incorrect. " + (MAX_ATTEMPTS - attempts) + " attempts left.");
    }
  });

  toggle.addEventListener("click", function () {
    var show = passInput.type === "password";
    passInput.type = show ? "text" : "password";
    toggle.textContent = show ? "Hide" : "Show";
    toggle.setAttribute("aria-pressed", String(show));
    toggle.setAttribute("aria-label", show ? "Hide password" : "Show password");
    passInput.focus();
  });

  userInput.addEventListener("input", clearError);
  passInput.addEventListener("input", clearError);
})();
