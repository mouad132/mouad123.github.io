(function () {
  const hamburgerBtn = document.getElementById("hamburgerBtn");
  const navDrawer = document.getElementById("navDrawer");
  const drawerBackdrop = document.getElementById("drawerBackdrop");
  const navItems = document.querySelectorAll(".nav-item[data-view]");
  const jumpButtons = document.querySelectorAll("[data-jump]");
  const views = document.querySelectorAll(".page-view");
  const logoutBtn = document.getElementById("logoutBtn");
  const signinForm = document.getElementById("signinForm");
  const signinEmail = document.getElementById("signinEmail");
  const applicantEmail = document.getElementById("applicantEmail");
  const profileEmailVal = document.getElementById("profileEmailVal");

  const docUploadForm = document.getElementById("docUploadForm");
  const docCategory = document.getElementById("docCategory");
  const docFileInput = document.getElementById("docFileInput");
  const docNoteInput = document.getElementById("docNoteInput");
  const docSubmitBtn = document.getElementById("docSubmitBtn");
  const docFeedback = document.getElementById("docFeedback");
  const docLogList = document.getElementById("docLogList");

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
      const targetView = btn.getAttribute("data-view");
      if (targetView) showView(targetView);
    });
  });

  jumpButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const targetView = btn.getAttribute("data-jump");
      if (targetView) showView(targetView);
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

  if (docUploadForm && docLogList) {
    docUploadForm.addEventListener("submit", (event) => {
      event.preventDefault();
      const chosenFile =
        docFileInput && docFileInput.files && docFileInput.files[0]
          ? docFileInput.files[0].name
          : "Attached_Document_Ref_8492014.pdf";
      const category = docCategory ? docCategory.value : "Supporting Document";
      const note =
        docNoteInput && docNoteInput.value.trim()
          ? docNoteInput.value.trim()
          : "Return dispatch to Algeria — Est. 3 months";

      const li = document.createElement("li");
      const infoDiv = document.createElement("div");

      const titleEl = document.createElement("strong");
      titleEl.textContent = chosenFile;

      const subEl = document.createElement("small");
      subEl.textContent = category + " · " + note;

      infoDiv.appendChild(titleEl);
      infoDiv.appendChild(subEl);

      const badge = document.createElement("span");
      badge.className = "tag tag-green";
      badge.textContent = "Logged";

      li.appendChild(infoDiv);
      li.appendChild(badge);
      docLogList.prepend(li);

      if (docFeedback) {
        docFeedback.textContent = "File logged: " + chosenFile + " (In Progress · Est. 3 months to Algeria).";
        docFeedback.classList.add("visible");
      }

      if (docFileInput) {
        docFileInput.value = "";
      }
    });
  }

  if (docSubmitBtn && !docUploadForm) {
    docSubmitBtn.addEventListener("click", () => {
      showView("documents");
    });
  }

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      closeDrawer();
    }
  });
})();
