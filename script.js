// Episodes unlock at their release time (data-release); before that they show "Coming <date>".
(function () {
  var now = Date.now();
  var fmt = new Intl.DateTimeFormat(undefined, { month: "short", day: "numeric" });
  document.querySelectorAll(".ep[data-release]").forEach(function (ep) {
    var t = Date.parse(ep.getAttribute("data-release"));
    if (isNaN(t) || t <= now) return;
    ep.classList.add("soon");
    var a = ep.querySelector(".watch");
    if (a) {
      a.textContent = "Coming " + fmt.format(new Date(t));
      a.removeAttribute("href");
      a.setAttribute("aria-disabled", "true");
    }
  });
  // newest released episodes first
  var grid = document.querySelector(".episodes");
  if (grid) {
    Array.prototype.slice.call(grid.children)
      .sort(function (a, b) {
        var sa = a.classList.contains("soon"), sb = b.classList.contains("soon");
        var ta = Date.parse(a.dataset.release), tb = Date.parse(b.dataset.release);
        if (sa !== sb) return sa ? 1 : -1;
        return sa ? ta - tb : tb - ta;
      })
      .forEach(function (el) { grid.appendChild(el); });
  }
})();
