// The background follows the visitor's time of day (the app's phases: morning 6–11, day 11–17,
// evening 17–22, night).
(function () {
  function phase(h) {
    if (h >= 6 && h < 11) return 'morning';
    if (h >= 11 && h < 17) return 'day';
    if (h >= 17 && h < 22) return 'evening';
    return 'night';
  }
  // ?phase=morning|day|evening|night previews another time of day.
  var forced = (/[?&]phase=(morning|day|evening|night)\b/.exec(location.search) || [])[1];
  function tick() {
    document.documentElement.setAttribute('data-phase', forced || phase(new Date().getHours()));
  }
  tick();
  setInterval(tick, 30000);
})();

// No "Save image as…" menu on the site's images, and they can't be dragged out.
document.addEventListener('contextmenu', function (e) {
  if (e.target && e.target.closest && e.target.closest('img, .brand, .store, .by')) e.preventDefault();
});
document.addEventListener('dragstart', function (e) {
  if (e.target && e.target.tagName === 'IMG') e.preventDefault();
});
