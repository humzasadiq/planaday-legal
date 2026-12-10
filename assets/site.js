// The background follows the visitor's time of day (the app's phases: morning 6–11, day 11–17,
// evening 17–22, night), and the clock's hand shows their time.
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
    var d = new Date();
    document.documentElement.setAttribute('data-phase', forced || phase(d.getHours()));
    var hand = document.getElementById('hand');
    if (hand) {
      var deg = ((d.getHours() % 12) + d.getMinutes() / 60) * 30;
      hand.style.transform = 'rotate(' + deg + 'deg)';
    }
  }
  tick();
  setInterval(tick, 30000);
})();
