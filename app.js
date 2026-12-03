const portalData = {
  applicantName: "mouad taoulilit",
  // Update universityEmail below with your exact university email address
  universityEmail: "mouad.taoulilit@university.edu.dz",
  applicationDate: "11-16-2026",
  applicationProgram: "Canada Immigration",
  status: "In Progress — Processing",
  estimatedTime: "3 Months",
  returnDestination: "Algeria",
  balance: "$634 USD",
  feesSummary: "ICAP (US$350) & Secure File Transfer ($284 USD)",
  transactions: [
    {
      title: "WES Transaction - 16-11-2026 - 17:54:36",
      detail: "Completed Payment: $350 USD"
    },
    {
      title: "DHL Transaction - 17-11-2026 - 14:42",
      detail: "Completed Payment: $284 USD"
    }
  ]
};

function renderTransactions(containerId) {
  const listEl = document.getElementById(containerId);
  if (!listEl) return;
  listEl.innerHTML = "";

  portalData.transactions.forEach((tx) => {
    const li = document.createElement("li");
    li.className = "tx-item";

    const badge = document.createElement("div");
    badge.className = "tx-badge";
    badge.textContent = "$";

    const check = document.createElement("span");
    check.className = "tx-check";
    check.textContent = "✓";
    badge.appendChild(check);

    const info = document.createElement("div");
    const title = document.createElement("div");
    title.className = "tx-title";
    title.textContent = tx.title;

    const meta = document.createElement("div");
    meta.className = "tx-meta";
    meta.textContent = tx.detail;

    info.appendChild(title);
    info.appendChild(meta);

    li.appendChild(badge);
    li.appendChild(info);
    listEl.appendChild(li);
  });
}

function renderProfile() {
  const dl = document.getElementById("profileDetailsList");
  if (!dl) return;

  const rows = [
    { label: "Applicant", value: portalData.applicantName, extraClass: "" },
    { label: "Email", value: portalData.universityEmail, extraClass: "" },
    {
      label: "Application",
      value: `${portalData.applicationDate} · ${portalData.applicationProgram}`,
      extraClass: ""
    },
    { label: "Status", value: portalData.status, extraClass: "status-accent" },
    { label: "Estimated Time", value: portalData.estimatedTime, extraClass: "" },
    { label: "Return Destination", value: portalData.returnDestination, extraClass: "" },
    {
      label: "Transactions",
      value: "WES $350 USD (16-11-2026) +
DHL $284 USD (17-11-2026)",
      extraClass: ""
    },
    { label: "Balance", value: portalData.balance, extraClass: "" }
  ];

  dl.innerHTML = "";
  rows.forEach((row) => {
    const div = document.createElement("div");
    div.className = "profile-row";

    const dt = document.createElement("dt");
    dt.className = "profile-key";
    dt.textContent = row.label;

    const dd = document.createElement("dd");
    dd.className = `profile-val ${row.extraClass}`.trim();
    dd.style.whiteSpace = "pre-line";
    dd.textContent = row.value;

    div.appendChild(dt);
    div.appendChild(dd);
    dl.appendChild(div);
  });
}

function switchView(viewName) {
  const views = document.querySelectorAll(".view-section");
  views.forEach((section) => {
    section.classList.toggle("active", section.id === `view-${viewName}`);
  });

  const tabs = document.querySelectorAll(".nav-tab");
  tabs.forEach((tab) => {
    tab.classList.toggle("active", tab.dataset.view === viewName);
  });

  window.scrollTo({ top: 0, behavior: "smooth" });
}

function openModal(title, paragraphs) {
  const backdrop = document.getElementById("infoModalBackdrop");
  const titleEl = document.getElementById("modalTitle");
  const bodyEl = document.getElementById("modalBody");
  if (!backdrop || !titleEl || !bodyEl) return;

  titleEl.textContent = title;
  bodyEl.innerHTML = "";
  paragraphs.forEach((text) => {
    const p = document.createElement("p");
    p.textContent = text;
    bodyEl.appendChild(p);
  });

  backdrop.hidden = false;
}

function closeModal() {
  const backdrop = document.getElementById("infoModalBackdrop");
  if (backdrop) backdrop.hidden = true;
}

document.addEventListener("DOMContentLoaded", () => {
  document.getElementById("headerAppDate").textContent = `Application ${portalData.applicationDate}`;
  document.getElementById("headerAppTitle").textContent = portalData.applicationProgram;
  document.getElementById("statusBadgeText").textContent = portalData.status;
  document.getElementById("metricStatus").textContent = portalData.status;
  document.getElementById("metricEstimatedTime").textContent = portalData.estimatedTime;
  document.getElementById("metricDestination").textContent = portalData.returnDestination;
  document.getElementById("cardDestination").textContent = portalData.returnDestination;
  document.getElementById("cardBalance").textContent = portalData.balance;
  document.getElementById("feesSummaryText").textContent = portalData.feesSummary;
  document.getElementById("profileAppDate").textContent = `Application ${portalData.applicationDate}`;
  document.getElementById("fullTotalBalance").textContent = portalData.balance;

  renderTransactions("overviewTxList");
  renderTransactions("fullTxList");
  renderProfile();

  const menuBtn = document.getElementById("menuToggleBtn");
  const drawerNav = document.getElementById("drawerNav");
  menuBtn.addEventListener("click", () => {
    drawerNav.classList.toggle("open");
  });

  document.querySelectorAll(".nav-tab").forEach((tab) => {
    tab.addEventListener("click", () => {
      switchView(tab.dataset.view);
      drawerNav.classList.remove("open");
    });
  });

  document.getElementById("brandHomeLink").addEventListener("click", (e) => {
    e.preventDefault();
    switchView("overview");
  });

  document.getElementById("openTransactionsBtn").addEventListener("click", () => {
    switchView("transactions");
  });

  document.getElementById("backToOverviewBtn").addEventListener("click", () => {
    switchView("overview");
  });

  document.getElementById("txBackToOverviewBtn").addEventListener("click", () => {
    switchView("overview");
  });

  document.getElementById("accountSignInBtn").addEventListener("click", () => {
    openModal("Applicant Account", [
      `Applicant: ${portalData.applicantName}`,
      `Email: ${portalData.universityEmail}`,
      `Status: ${portalData.status}`
    ]);
  });

  document.getElementById("supportFabBtn").addEventListener("click", () => {
    openModal("Dispatch & Status Summary", [
      `Application ${portalData.applicationDate} (${portalData.applicationProgram}) is marked ${portalData.status}.`,
      `Estimated turnaround is ${portalData.estimatedTime} with return destination set to ${portalData.returnDestination}.`
    ]);
  });

  document.getElementById("modalCloseBtn").addEventListener("click", closeModal);
  document.getElementById("infoModalBackdrop").addEventListener("click", (e) => {
    if (e.target.id === "infoModalBackdrop") closeModal();
  });
});
