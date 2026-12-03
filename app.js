(function () {
  const hamburgerBtn = document.getElementById("hamburgerBtn");
  const navDrawer = document.getElementById("navDrawer");
  const drawerBackdrop = document.getElementById("drawerBackdrop");
  const navItems = document.querySelectorAll(".nav-item[data-view]");
  const targetButtons = document.querySelectorAll("[data-view-target]");
  const views = document.querySelectorAll(".page-view");

  const headerSignInBtn = document.getElementById("headerSignInBtn");
  const drawerSignOutBtn = document.getElementById("drawerSignOutBtn");
  const signInForm = document.getElementById("signInForm");
  const signInEmailInput = document.getElementById("signInEmailInput");
  const applicantEmail = document.getElementById("applicantEmail");
  const profileEmailDisplay = document.getElementById("profileEmailDisplay");

  const docForm = document.getElementById("docForm");
  const docTypeSelect = document.getElementById("docTypeSelect");
  const docFileInput = document.getElementById("docFileInput");
  const docStatusMsg = document.getElementById("docStatusMsg");
  const docRecordList = document.getElementById("docRecordList");
  const supportBubbleBtn = document.getElementById("supportBubbleBtn");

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
    window.scrollTo({ top: 0, behavior: "smooth" });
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
      const view = btn.getAttribute("data-view");
      if (view) showView(view);
    });
  });

  targetButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const target = btn.getAttribute("data-view-target");
      if (target) showView(target);
    });
  });

  if (headerSignInBtn) {
    headerSignInBtn.addEventListener("click", () => showView("signin"));
  }

  if (drawerSignOutBtn) {
    drawerSignOutBtn.addEventListener("click", () => showView("signin"));
  }

  if (signInForm) {
    signInForm.addEventListener("submit", (event) => {
      event.preventDefault();
      const val = signInEmailInput && signInEmailInput.value.trim();
      if (val) {
        if (applicantEmail) applicantEmail.textContent = val;
        if (profileEmailDisplay) profileEmailDisplay.textContent = val;
      }
      showView("dashboard");
    });
  }

  if (docForm && docRecordList) {
    docForm.addEventListener("submit", (event) => {
      event.preventDefault();
      const fileName =
        docFileInput && docFileInput.files && docFileInput.files[0]
          ? docFileInput.files[0].name
          : "Application_11-16-2026_Document.pdf";
      const docType = docTypeSelect ? docTypeSelect.value : "Academic Transcript & Degree Record";

      const li = document.createElement("li");
      const wrap = document.createElement("div");

      const strong = document.createElement("strong");
      strong.textContent = fileName;

      const small = document.createElement("small");
      small.textContent = docType + " · Est. 3 Months to Algeria";

      wrap.appendChild(strong);
      wrap.appendChild(small);

      const tag = document.createElement("span");
      tag.className = "pill-tag green-tag";
      tag.textContent = "Logged";

      li.appendChild(wrap);
      li.appendChild(tag);
      docRecordList.prepend(li);

      if (docStatusMsg) {
        docStatusMsg.textContent = "Attached: " + fileName + " (In Progress — Processing · 3 Months to Algeria).";
        docStatusMsg.classList.add("visible");
      }

      if (docFileInput) docFileInput.value = "";
    });
  }

  if (supportBubbleBtn) {
    supportBubbleBtn.addEventListener("click", () => {
      showView("documents");
    });
  }

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") closeDrawer();
  });
})();
