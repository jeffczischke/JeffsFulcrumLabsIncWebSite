/* ============================================================
   Fulcrum AI Labs — site behavior (nav, booking links, analytics)
   ============================================================ */

/* [PLACEHOLDER #3 — Jeff]: set the live Calendly/Cal.com URL here.
   Until it is set, every booking button falls back to a working
   mailto so no CTA is ever dead (requirements §1.2). */
const BOOKING_URL = "";

const BOOKING_FALLBACK =
  "mailto:jeff.czischke@fulcrumlabsinc.com?subject=" +
  encodeURIComponent("Scoping call request — Fulcrum AI Labs");

/* Analytics shim (§6): events buffer to dataLayer until a tool
   (Plausible/Fathom/GA4 — placeholder #12, RJ) is wired in. */
function track(event, props) {
  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push(Object.assign({ event: event, ts: Date.now() }, props || {}));
  if (window.plausible) window.plausible(event, { props: props || {} });
}
window.fulcrumTrack = track;

/* Booking links: every <a data-booking> gets the live URL or the fallback. */
document.querySelectorAll("a[data-booking]").forEach(function (a) {
  if (BOOKING_URL) {
    a.href = BOOKING_URL;
    a.target = "_blank";
    a.rel = "noopener";
  } else {
    a.href = BOOKING_FALLBACK;
  }
  a.addEventListener("click", function () {
    track("cta_book_call", { placement: a.dataset.booking || "unknown" });
  });
});

/* Tracked non-booking CTAs */
document.querySelectorAll("[data-track]").forEach(function (el) {
  el.addEventListener("click", function () {
    track(el.dataset.track, {});
  });
});

/* Mobile navigation */
(function () {
  var toggle = document.getElementById("navToggle");
  var links = document.getElementById("navLinks");
  if (!toggle || !links) return;
  toggle.addEventListener("click", function () {
    var open = links.classList.toggle("open");
    toggle.setAttribute("aria-expanded", open ? "true" : "false");
  });
  links.querySelectorAll("a").forEach(function (a) {
    a.addEventListener("click", function () {
      links.classList.remove("open");
      toggle.setAttribute("aria-expanded", "false");
    });
  });
})();
