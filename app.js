(function () {
  const hamburgerBtn = document.getElementById("hamburgerBtn");
  const navDrawer = document.getElementById("navDrawer");
  const drawerBackdrop = document.getElementById("drawerBackdrop");
  const navItems = document.querySelectorAll(".nav-item[data-view]");
  const views = document.querySelectorAll(".page-view");
  const logoutBtn = document.getElementById("logoutBtn");
  const signinForm = document.getElementById("signinForm");
  const signinEmail = document.getElementById("signinEmail");
  const applicantEmail = document.getElementById("applicantEmail");
  const profileEmailVal = document.getElementById("profileEmailVal");

  function openDrawer() {
    if (!navDrawer || !drawerBackdrop) return;
    navDrawer.classList.add("open");
    drawerBackdrop.classList.add("open");
  }

  function closeDrawer() {
    if (!navDrawer || !drawerBackdrop) return;
    navDrawer.classList.remove("open");
    drawerBackdrop.classList.remove("open");
  }

  function toggleDrawer() {
    if (!navDrawer) return;
    if (navDrawer.classList.contains("open")) {
      closeDrawer();
    } else {
      openDrawer();
    }
  }

  function showView(viewName) {
    views.forEach((view) => {
      view.classList.toggle("active", view.id === "view-" + viewName);
    });

    navItems.forEach((btn) => {
      btn.classList.toggle("active", btn.getAttribute("data-view") === viewName);
    });

    closeDrawer();
  }

  if (hamburgerBtn) {
    hamburgerBtn.addEventListener("click", (event) => {
      event.stopPropagation();
      toggleDrawer();
    });
  }

  if (drawerBackdrop) {
    drawerBackdrop.addEventListener("click", closeDrawer);
  }

  navItems.forEach((btn) => {
    btn.addEventListener("click", () => {
      const targetView = btn.getAttribute("data-view");
      if (targetView) {
        showView(targetView);
      }
    });
  });

  if (logoutBtn) {
    logoutBtn.addEventListener("click", () => {
      showView("signin");
    });
  }

  if (signinForm) {
    signinForm.addEventListener("submit", (event) => {
      event.preventDefault();
      const enteredEmail = signinEmail && signinEmail.value.trim();
      if (enteredEmail) {
        if (applicantEmail) applicantEmail.textContent = enteredEmail;
        if (profileEmailVal) profileEmailVal.textContent = enteredEmail;
      }
      showView("dashboard");
    });
  }

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      closeDrawer();
    }
  });
})();
