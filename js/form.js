// GAP registration mockup. Nothing is sent anywhere.
// All per-level wording lives in TIERS so it can be edited in one place.

const TIERS = {
  community: {
    name: "Community",
    hint: "You join right away. No approval step.",
    submit: "Join the Community",
    doneTitle: "Welcome to the GAP Community",
    doneText:
      "You are in. You will receive GAP news, event invitations and learning material at the email you gave us.",
    salesforce:
      "Salesforce result: Contact created, GAP tier = Community. No manual review.",
  },
  educator: {
    name: "Educator",
    hint: "The GAP coordinator reviews your request and replies by email. Until then you are a Community member.",
    submit: "Apply as Educator",
    doneTitle: "Thank you. Your Educator request is in.",
    doneText:
      "The GAP coordinator will read your course description and reply by email. In the meantime you are a Community member and will receive GAP news.",
    salesforce:
      "Salesforce result: Contact created, GAP tier = Community, Educator request pending coordinator review. The registration is never marked as disqualified.",
  },
  partner: {
    name: "Partner",
    hint: "It starts with a call with the GAP coordinator. Places are limited each academic year. Until then you are a Community member.",
    submit: "Start a Partner conversation",
    doneTitle: "Thank you. Let's talk.",
    doneText:
      "The GAP coordinator will contact you to set up a first call about your project. In the meantime you are a Community member and will receive GAP news.",
    salesforce:
      "Salesforce result: Contact created, GAP tier = Community, Partner conversation opened and assigned to the coordinator. The registration is never marked as disqualified.",
  },
};

const form = document.getElementById("gap-form");
const done = document.getElementById("done");
const submitBtn = document.getElementById("submit-btn");
const tierHint = document.getElementById("tier-hint");

// Country list
const countrySelect = document.getElementById("country");
for (const name of COUNTRIES) {
  const option = document.createElement("option");
  option.textContent = name;
  countrySelect.appendChild(option);
}

function currentTier() {
  return form.elements.tier.value;
}

function applyTier(tier) {
  const config = TIERS[tier];
  form.elements.tier.value = tier;
  tierHint.textContent = config.hint;
  submitBtn.textContent = config.submit;

  // Show only the extra fields for the chosen level.
  for (const block of document.querySelectorAll(".tier-fields")) {
    const active = block.dataset.show === tier;
    block.hidden = !active;
    for (const input of block.querySelectorAll("[data-required]")) {
      input.required = active;
    }
  }

  // Highlight the matching card.
  for (const card of document.querySelectorAll(".tier")) {
    card.classList.toggle("is-selected", card.dataset.tier === tier);
  }
}

// Card buttons pick the level, then the link jumps to the form.
for (const link of document.querySelectorAll("[data-pick]")) {
  link.addEventListener("click", () => applyTier(link.dataset.pick));
}

for (const radio of form.querySelectorAll('input[name="tier"]')) {
  radio.addEventListener("change", () => applyTier(radio.value));
}

function clearErrors() {
  for (const el of form.querySelectorAll(".error")) el.remove();
  for (const el of form.querySelectorAll(".is-invalid")) el.classList.remove("is-invalid");
}

function validate() {
  clearErrors();
  let first = null;
  for (const input of form.querySelectorAll("input, select, textarea")) {
    if (input.closest("[hidden]") || input.checkValidity()) continue;
    input.classList.add("is-invalid");
    const message = document.createElement("p");
    message.className = "error";
    message.textContent =
      input.type === "email" && input.value
        ? "Please enter a valid email address."
        : "Please complete this required field.";
    input.insertAdjacentElement("afterend", message);
    first = first || input;
  }
  if (first) first.focus();
  return !first;
}

form.addEventListener("submit", (event) => {
  event.preventDefault();
  if (!validate()) return;
  const config = TIERS[currentTier()];
  document.getElementById("done-title").textContent = config.doneTitle;
  document.getElementById("done-text").textContent = config.doneText;
  document.getElementById("done-sf").textContent = config.salesforce;
  form.hidden = true;
  done.hidden = false;
  done.focus();
});

document.getElementById("again-btn").addEventListener("click", () => {
  done.hidden = true;
  form.hidden = false;
});

// A share link can preselect a level: index.html?tier=educator
const requested = new URLSearchParams(location.search).get("tier");
applyTier(TIERS[requested] ? requested : "community");
