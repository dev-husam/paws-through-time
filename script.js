// Episodes unlock at their release time (data-release); before that they show "Coming <date>".
(function () {
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var grid = $(".episodes"), eps = Array.prototype.slice.call(grid.children);
  var fmt = new Intl.DateTimeFormat("en", { month: "short", day: "numeric" });
  var released = function (ep) { return !ep.classList.contains("soon"); };
  var time = function (ep) { return Date.parse(ep.dataset.release); };
  var text = function (s, r) { return $(s, r).textContent; };

  function unlock() {
    eps.forEach(function (ep) {
      var a = $("h3 a", ep), soon = time(ep) > Date.now();
      ep.classList.toggle("soon", soon);
      if (soon) {
        a.removeAttribute("href");
        $(".soon-label", ep).textContent = "Coming " + fmt.format(time(ep));
      } else {
        a.href = "https://www.youtube.com/shorts/" + ep.dataset.yt;
        $(".soon-label", ep).textContent = "";
      }
    });
  }
  unlock();

  // player
  var dlg = $(".player"), current = null;
  function play(ep) {
    current = ep;
    var f = document.createElement("iframe");
    f.src = "https://www.youtube-nocookie.com/embed/" + ep.dataset.yt + "?autoplay=1&playsinline=1&rel=0";
    f.title = text("h3", ep);
    f.allow = "autoplay; encrypted-media; picture-in-picture; fullscreen";
    f.referrerPolicy = "strict-origin-when-cross-origin";
    $(".frame", dlg).replaceChildren(f);
    $(".era", dlg).textContent = text(".era", ep) + " · " + text(".year", ep);
    $("h2", dlg).textContent = text("h3", ep);
    $(".blurb", dlg).textContent = text(".blurb", ep);
    $(".yt", dlg).href = $("h3 a", ep).href;
    if (!dlg.open) dlg.showModal();
  }
  function random() {
    var pool = eps.filter(function (ep) { return released(ep) && ep !== current; });
    play(pool[Math.floor(Math.random() * pool.length)]);
  }
  // plain clicks play here; ctrl/cmd-click still opens YouTube
  function onPlay(el, fn) {
    el.addEventListener("click", function (e) {
      if (!dlg.showModal || e.metaKey || e.ctrlKey || e.shiftKey) return;
      e.preventDefault();
      fn();
    });
  }
  eps.forEach(function (ep) { onPlay($("h3 a", ep), function () { if (released(ep)) play(ep); }); });
  onPlay($(".random"), random);
  $(".another").addEventListener("click", random);
  $(".close", dlg).addEventListener("click", function () { dlg.close(); });
  dlg.addEventListener("click", function (e) { if (e.target === dlg) dlg.close(); });
  dlg.addEventListener("close", function () { $(".frame", dlg).replaceChildren(); });

  // latest episode, and when the next one opens
  var latest = eps.filter(released).sort(function (a, b) { return time(b) - time(a); })[0];
  var next = eps.filter(function (ep) { return !released(ep); }).sort(function (a, b) { return time(a) - time(b); })[0];
  var box = $(".latest");
  $("img", box).src = $("img", latest).getAttribute("src");
  $(".era", box).textContent = text(".era", latest) + " · " + text(".year", latest);
  $("h3", box).textContent = text("h3", latest);
  $(".blurb", box).textContent = text(".blurb", latest);
  box.querySelectorAll("a").forEach(function (a) { a.href = $("h3 a", latest).href; onPlay(a, function () { play(latest); }); });
  if (next) {
    $(".next", box).textContent = "Next door opens " + fmt.format(time(next)) + ": " + text("h3", next);
    $(".next", box).hidden = false;
  }

  // filter and order
  var topic = "", select = $(".sort select");
  function arrange() {
    var old = select.value === "old";
    eps.sort(function (a, b) {
      if (old) return a.dataset.year - b.dataset.year;
      if (released(a) !== released(b)) return released(a) ? -1 : 1;
      return released(a) ? time(b) - time(a) : time(a) - time(b);
    }).forEach(function (ep) {
      ep.hidden = !!topic && ep.dataset.topics.split(" ").indexOf(topic) < 0;
      grid.appendChild(ep);
    });
    var shown = eps.filter(function (ep) { return !ep.hidden; }), soon = shown.filter(function (ep) { return !released(ep); }).length;
    var n = shown.length - soon;
    $(".count").textContent = n + (n === 1 ? " episode" : " episodes") + " to watch" + (soon ? ", " + soon + " coming soon" : "");
  }
  document.querySelectorAll(".chips button").forEach(function (b) {
    b.addEventListener("click", function () {
      topic = b.dataset.topic;
      document.querySelectorAll(".chips button").forEach(function (x) { x.setAttribute("aria-pressed", x === b); });
      arrange();
    });
  });
  select.addEventListener("change", arrange);
  $(".tools").hidden = false;
  arrange();
})();
