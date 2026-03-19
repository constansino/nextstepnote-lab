const form = document.getElementById("noteForm");
const sampleBtn = document.getElementById("sampleBtn");
const copyWalletBtn = document.getElementById("copyWallet");
const walletAddress = document.getElementById("walletAddress").textContent.trim();

const outputs = {
  nextActions: document.getElementById("nextActions"),
  owners: document.getElementById("owners"),
  warning: document.getElementById("warning"),
  message: document.getElementById("message"),
};

const sampleData = {
  project: "Retention email sprint",
  status: "Draft emails are written but final approvals still feel fragmented",
  actions: [
    "Approve email 1 subject line",
    "Confirm promo code and expiration date",
    "Upload final product images",
    "Lock send schedule for Thursday morning",
  ].join("\n"),
  blocker: "Feedback is arriving in too many places and no final owner is obvious",
  outcome: "Get to send-ready signoff by tomorrow afternoon",
};

function listItems(raw) {
  return raw
    .split("\n")
    .map((item) => item.trim())
    .filter(Boolean);
}

function buildNote(values) {
  const items = listItems(values.actions);
  const topItems = items.slice(0, 3);
  const overflow = items.slice(3);

  outputs.nextActions.textContent =
    topItems.length > 0
      ? topItems.map((item, index) => `${index + 1}. ${item}`).join("\n")
      : "1. Add action items to generate a next-step plan.";

  outputs.owners.textContent = [
    `Primary owner: choose one decision-maker to consolidate feedback for ${values.project || "this workstream"}.`,
    `Team support: keep execution focused on ${topItems[0] || "the highest-priority open item"}.`,
    overflow.length > 0
      ? `Later owner queue: ${overflow.join(", ")}.`
      : "Later owner queue: no overflow actions right now.",
  ].join("\n");

  outputs.warning.textContent = [
    `Current status: ${values.status || "No status entered yet."}`,
    `Main blocker: ${values.blocker || "No blocker entered yet."}`,
    `Risk if unresolved: ${values.outcome || "momentum will keep slipping"} becomes harder because ownership stays blurry.`,
  ].join("\n");

  outputs.message.textContent = [
    `For ${values.project || "this project"}, here is the cleanest next-step plan.`,
    ``,
    `Current situation: ${values.status || "status still needs to be defined"}.`,
    `Top actions: ${topItems.join(", ") || "no actions entered yet"}.`,
    `Main blocker: ${values.blocker || "no blocker entered yet"}.`,
    ``,
    `To reach ${values.outcome || "the desired outcome"}, I recommend one owner consolidates approval so execution can move without scattered feedback.`,
  ].join("\n");
}

function readForm() {
  const data = new FormData(form);
  return {
    project: String(data.get("project") || "").trim(),
    status: String(data.get("status") || "").trim(),
    actions: String(data.get("actions") || "").trim(),
    blocker: String(data.get("blocker") || "").trim(),
    outcome: String(data.get("outcome") || "").trim(),
  };
}

async function copyText(text, button) {
  try {
    await navigator.clipboard.writeText(text);
    const original = button.textContent;
    button.textContent = "Copied";
    window.setTimeout(() => {
      button.textContent = original;
    }, 1200);
  } catch {
    button.textContent = "Copy failed";
  }
}

form.addEventListener("submit", (event) => {
  event.preventDefault();
  buildNote(readForm());
});

sampleBtn.addEventListener("click", () => {
  Object.entries(sampleData).forEach(([key, value]) => {
    const field = document.getElementById(key);
    if (field) {
      field.value = value;
    }
  });
  buildNote(sampleData);
});

copyWalletBtn.addEventListener("click", () => {
  copyText(walletAddress, copyWalletBtn);
});

document.querySelectorAll("[data-copy]").forEach((button) => {
  button.addEventListener("click", () => {
    const key = button.getAttribute("data-copy");
    const block = outputs[key];
    if (block) {
      copyText(block.textContent, button);
    }
  });
});

buildNote(sampleData);
