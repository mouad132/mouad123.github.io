const WES_PORTAL_STATE = {
  applicantName: "mouad taoulilit",
  accountEmail: "Younesimmigration@portmail.com",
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

function setElementText(id, value) {
  const node = document.getElementById(id);
  if (node) node.textContent = value;
}

function populateTransactionsList(targetId) {
  const container = document.getElementById(targetId);
  if (!container) return;
  container.innerHTML = "";

  WES_PORTAL_STATE.transactions.forEach((item) => {
    const li = document.createElement("li");
    li.className = "tx-entry";

    const ring = document.createElement("div");
    ring.className = "tx-ring";
    ring.textContent = "$";

    const tick = document.createElement("span");
    tick.className = "tx-tick";
    tick.textContent = "✓";
    ring.appendChild(tick);

    const textWrap = document.createElement("div");
    const heading = document.createElement("div");
    heading.className = "tx-heading";
    heading.textContent = item.title;

    const sub = document.createElement("div");
    sub.className = "tx-sub";
    sub.textContent = item.detail;

    textWrap.appendChild(heading);
    textWrap.appendChild(sub);

    li.appendChild(ring);
    li.appendChild(textWrap);
    container.appendChild(li);
  });
}

function populateApplicantProfile() {
  const listEl = document.getElementById("profileFieldsContainer");
  if (!listEl) return;

  const entries = [
    { label: "Applicant", value: WES_PORTAL_STATE.applicantName, cls: "" },
    { label: "Email", value: WES_PORTAL_STATE.accountEmail, cls: "" },
    {
      label: "Application",
      value: `${WES_PORTAL_STATE.applicationDate} · ${WES_PORTAL_STATE.applicationProgram}`,
      cls: ""
    },
    { label: "Status", value: WES_PORTAL_STATE.status, cls: "is-status" },
    { label: "Estimated Time", value: WES_PORTAL_STATE.estimatedTime, cls: "" },
    { label: "Return Destination", value: WES_PORTAL_STATE.returnDestination, cls: "" },
    {
      label: "Transactions",
      value: "WES $350 USD (16-11-2026) +\nDHL $284 USD (17-11-2026)",
      cls: ""
    },
    { label: "Balance", value: WES_PORTAL_STATE.balance, cls: "" }
  ];

  listEl.innerHTML = "";
  entries.forEach((entry) => {
    const row = document.createElement("div");
    row.className = "profile-field-row";

    const dt = document.createElement("dt");
    dt.className = "profile-field-key";
    dt.textContent = entry.label;

    const dd = document.createElement("dd");
    dd.className = `profile-field-val ${entry.cls}`.trim();
    dd.style.whiteSpace = "pre-line";
    dd.textContent = entry.value;

    row.appendChild(dt);
    row.appendChild(dd);
    listEl.appendChild(row);
  });
}

function activateSection(sectionKey) {
  document.querySelectorAll(".wes-section").forEach((sec) => {
    sec.classList.toggle("is-active", sec.id === `section-${sectionKey}`);
  });

  document.querySelectorAll(".wes-nav-link").forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.target === sectionKey);
  });

  window.scrollTo({ top: 0, behavior: "smooth" });
}

function showPortalModal(heading, lines) {
  const overlay = document.getElementById("portalModal");
  const titleEl = document.getElementById("portalModalTitle");
  const bodyEl = document.getElementById("portalModalBody");
  if (!overlay || !titleEl || !bodyEl) return;

  titleEl.textContent = heading;
  bodyEl.innerHTML = "";
  lines.forEach((line) => {
    const p = document.createElement("p");
    p.textContent = line;
    bodyEl.appendChild(p);
  });
  overlay.hidden = false;
}

function hidePortalModal() {
  const overlay = document.getElementById("portalModal");
  if (overlay) overlay.hidden = true;
}

function startWesPortal() {
  setElementText("overviewDateLabel", `Application ${WES_PORTAL_STATE.applicationDate}`);
  setElementText("overviewProgramTitle", WES_PORTAL_STATE.applicationProgram);
  setElementText("overviewStatusBadge", WES_PORTAL_STATE.status);
  setElementText("overviewCurrentStatus", WES_PORTAL_STATE.status);
  setElementText("overviewEstimatedTime", WES_PORTAL_STATE.estimatedTime);
  setElementText("overviewReturnDestination", WES_PORTAL_STATE.returnDestination);
  setElementText("balanceCardDestination", WES_PORTAL_STATE.returnDestination);
  setElementText("balanceCardAmount", WES_PORTAL_STATE.balance);
  setElementText("overviewFeesSummary", WES_PORTAL_STATE.feesSummary);
  setElementText("profileDateLabel", `Application ${WES_PORTAL_STATE.applicationDate}`);
  setElementText("fullLedgerBalance", WES_PORTAL_STATE.balance);

  populateTransactionsList("overviewTransactionsList");
  populateTransactionsList("fullTransactionsList");
  populateApplicantProfile();

  const menuBtn = document.getElementById("menuToggleBtn");
  const drawer = document.getElementById("navDrawer");
  if (menuBtn && drawer) {
    menuBtn.addEventListener("click", () => {
      const open = drawer.classList.toggle("is-open");
      menuBtn.setAttribute("aria-expanded", String(open));
    });
  }

  document.querySelectorAll(".wes-nav-link").forEach((btn) => {
    btn.addEventListener("click", () => {
      activateSection(btn.dataset.target);
      if (drawer) drawer.classList.remove("is-open");
    });
  });

  const logoBtn = document.getElementById("logoHomeBtn");
  if (logoBtn) {
    logoBtn.addEventListener("click", (e) => {
      e.preventDefault();
      activateSection("overview");
    });
  }

  const jumpTxBtn = document.getElementById("jumpToTransactionsBtn");
  if (jumpTxBtn) {
    jumpTxBtn.addEventListener("click", () => {
      activateSection("transactions");
    });
  }

  const profileBackBtn = document.getElementById("profileBackBtn");
  if (profileBackBtn) {
    profileBackBtn.addEventListener("click", () => {
      activateSection("overview");
    });
  }

  const txBackBtn = document.getElementById("txBackBtn");
  if (txBackBtn) {
    txBackBtn.addEventListener("click", () => {
      activateSection("overview");
    });
  }

  const signInBtn = document.getElementById("signInBtn");
  if (signInBtn) {
    signInBtn.addEventListener("click", () => {
      showPortalModal("Applicant Account", [
        `Applicant: ${WES_PORTAL_STATE.applicantName}`,
        `Email: ${WES_PORTAL_STATE.accountEmail}`,
        `Status: ${WES_PORTAL_STATE.status}`
      ]);
    });
  }

  const fabBtn = document.getElementById("chatFabBtn");
  if (fabBtn) {
    fabBtn.addEventListener("click", () => {
      showPortalModal("Application & Return Dispatch", [
        `Application ${WES_PORTAL_STATE.applicationDate} (${WES_PORTAL_STATE.applicationProgram}) is ${WES_PORTAL_STATE.status}.`,
        `Estimated Time: ${WES_PORTAL_STATE.estimatedTime} | Return Destination: ${WES_PORTAL_STATE.returnDestination}`
      ]);
    });
  }

  const closeBtn = document.getElementById("closeModalBtn");
  if (closeBtn) closeBtn.addEventListener("click", hidePortalModal);

  const overlay = document.getElementById("portalModal");
  if (overlay) {
    overlay.addEventListener("click", (e) => {
      if (e.target.id === "portalModal") hidePortalModal();
    });
  }
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", startWesPortal);
} else {
  startWesPortal();
}
