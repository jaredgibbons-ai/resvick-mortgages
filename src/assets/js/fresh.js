/* Keeps dated content honest between deploys (Dec 8, 2026). The build already drops stale items, but a page can sit
   unbuilt for weeks, so the browser re-checks: hides the "Rates right now" box once its expiry passes, drops past
   Bank of Canada dates, and keeps the footer year current. Content is in the HTML; this script only removes or updates. */
(function () {
  var now = Date.now();
  var els = document.querySelectorAll("[data-expires]");
  for (var i = 0; i < els.length; i++) {
    var t = Date.parse(els[i].getAttribute("data-expires"));
    if (t && now > t) els[i].hidden = true;
  }
  var yr = document.querySelector("[data-year]");
  if (yr) yr.textContent = String(new Date().getFullYear());
})();
