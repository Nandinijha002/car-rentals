// auth.js — tab switching between login/signup, basic validation, fake session in localStorage

(function () {
  const tabs = document.querySelectorAll(".auth-tab");
  const panels = {
    login: document.getElementById("loginPanel"),
    signup: document.getElementById("signupPanel"),
  };
  const successBanner = document.getElementById("authSuccess");

  tabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      tabs.forEach((t) => t.classList.remove("active"));
      tab.classList.add("active");
      Object.values(panels).forEach((p) => p.classList.remove("active"));
      panels[tab.dataset.tab].classList.add("active");
      successBanner.classList.remove("show");
    });
  });

  function setError(id, show) {
    const errEl = document.getElementById("err-" + id);
    const inputEl = document.getElementById(id);
    if (errEl) errEl.classList.toggle("show", show);
    if (inputEl) inputEl.classList.toggle("invalid", show);
  }

  function isValidEmail(val) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val);
  }

  function finishAuth(name) {
    localStorage.setItem("chalo_user", JSON.stringify({ name }));
    successBanner.classList.add("show");
    setTimeout(() => {
      window.location.href = "index.html";
    }, 1100);
  }

  document.getElementById("loginPanel").addEventListener("submit", (e) => {
    e.preventDefault();
    const email = document.getElementById("loginEmail").value.trim();
    const password = document.getElementById("loginPassword").value;
    let valid = true;

    if (!isValidEmail(email)) {
      setError("loginEmail", true);
      valid = false;
    } else setError("loginEmail", false);

    if (password.length < 6) {
      setError("loginPassword", true);
      valid = false;
    } else setError("loginPassword", false);

    if (!valid) return;
    const namePart = email.split("@")[0];
    finishAuth(namePart.charAt(0).toUpperCase() + namePart.slice(1));
  });

  document.getElementById("signupPanel").addEventListener("submit", (e) => {
    e.preventDefault();
    const name = document.getElementById("signupName").value.trim();
    const email = document.getElementById("signupEmail").value.trim();
    const phone = document.getElementById("signupPhone").value.trim();
    const password = document.getElementById("signupPassword").value;
    let valid = true;

    if (name.length < 3) {
      setError("signupName", true);
      valid = false;
    } else setError("signupName", false);

    if (!isValidEmail(email)) {
      setError("signupEmail", true);
      valid = false;
    } else setError("signupEmail", false);

    if (!/^[6-9]\d{9}$/.test(phone)) {
      setError("signupPhone", true);
      valid = false;
    } else setError("signupPhone", false);

    if (password.length < 6) {
      setError("signupPassword", true);
      valid = false;
    } else setError("signupPassword", false);

    if (!valid) return;
    finishAuth(name);
  });
})();
