// ParcelGo website interactions — demo front-end only.
const pages = [...document.querySelectorAll("[data-page]")];
const navLinks = [...document.querySelectorAll("[data-route]")];
const mainNav = document.getElementById("mainNav");
const menuToggle = document.getElementById("menuToggle");
const toast = document.getElementById("toast");

function showToast(message) {
  toast.textContent = message;
  toast.classList.add("show");
  window.clearTimeout(showToast.timer);
  showToast.timer = window.setTimeout(() => toast.classList.remove("show"), 2800);
}

function navigate() {
  const route = (location.hash || "#home").slice(1);
  const page = pages.find(item => item.dataset.page === route) || document.querySelector('[data-page="home"]');
  pages.forEach(item => item.classList.toggle("active", item === page));
  navLinks.forEach(link => link.classList.toggle("active", link.dataset.route === route));
  mainNav.classList.remove("open");
  menuToggle.setAttribute("aria-expanded", "false");
  menuToggle.setAttribute("aria-label", "Open navigation menu");
  window.scrollTo({ top: 0, behavior: "smooth" });
}
window.addEventListener("hashchange", navigate);
window.addEventListener("DOMContentLoaded", navigate);

menuToggle.addEventListener("click", () => {
  const open = mainNav.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(open));
  menuToggle.setAttribute("aria-label", open ? "Close navigation menu" : "Open navigation menu");
});

document.getElementById("bookingForm").addEventListener("submit", event => {
  event.preventDefault();
  const form = event.currentTarget;
  if (!form.reportValidity()) return;
  document.getElementById("bookingMessage").textContent =
    "Details saved in this demo. Connect a booking API to create a real shipment.";
  showToast("Booking details validated successfully.");
});

document.getElementById("trackingForm").addEventListener("submit", event => {
  event.preventDefault();
  const value = document.getElementById("trackingNumber").value.trim();
  if (!value) return;
  document.getElementById("trackingMessage").textContent =
    `Demo result for ${value}: parcel is in transit. Connect your courier API for live tracking.`;
  showToast("Demo tracking information loaded.");
});

document.getElementById("accountForm").addEventListener("submit", event => {
  event.preventDefault();
  if (!event.currentTarget.reportValidity()) return;
  document.getElementById("accountMessage").textContent =
    "Your changes are shown in this session only. Connect an account backend to save them permanently.";
  showToast("Profile form validated.");
});

document.querySelectorAll("[data-account-tab]").forEach(link => {
  link.addEventListener("click", event => {
    event.preventDefault();
    document.querySelectorAll("[data-account-tab]").forEach(item => item.classList.remove("selected"));
    link.classList.add("selected");
    const title = document.getElementById("accountPanelTitle");
    title.textContent = link.dataset.accountTab;
    if (link.dataset.accountTab !== "Personal information") {
      showToast(`${link.dataset.accountTab} section selected — connect account services to enable it.`);
    }
  });
});


// Close the dropdown when the user clicks outside it or presses Escape.
document.addEventListener("click", event => {
  if (!mainNav.contains(event.target) && !menuToggle.contains(event.target)) {
    mainNav.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Open navigation menu");
  }
});
document.addEventListener("keydown", event => {
  if (event.key === "Escape") {
    mainNav.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Open navigation menu");
    menuToggle.focus();
  }
});
