// FIELD GUIDE — split-flap headings + decorative UTC clock. No network calls.
(function () {
  "use strict";

  // Wrap [data-flap] text into split-flap tiles, flipped in on first view.
  function buildFlaps(el) {
    var text = el.textContent;
    el.textContent = "";
    el.setAttribute("aria-label", text);
    var wrap = document.createElement("span");
    wrap.className = "flaps";
    wrap.setAttribute("aria-hidden", "true");
    var i = 0;
    for (var k = 0; k < text.length; k++) {
      var ch = text[k];
      var f = document.createElement("span");
      if (ch === " ") {
        f.className = "flap space";
        f.innerHTML = "&nbsp;";
      } else {
        f.className = "flap flip";
        f.style.setProperty("--d", (i * 28) + "ms");
        f.textContent = ch;
        i++;
      }
      wrap.appendChild(f);
    }
    el.appendChild(wrap);
  }

  var flapEls = Array.prototype.slice.call(document.querySelectorAll("[data-flap]"));
  flapEls.forEach(buildFlaps);

  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) {
          e.target.classList.add("seen");
          io.unobserve(e.target);
        }
      });
    }, { threshold: 0.2 });
    flapEls.forEach(function (el) { io.observe(el); });
  }

  // Decorative UTC clock — wall time only, never chain data.
  var digits = document.getElementById("clock-digits");
  if (digits) {
    var tick = function () {
      var d = new Date();
      var p = function (n) { return String(n).padStart(2, "0"); };
      digits.textContent =
        p(d.getUTCHours()) + ":" + p(d.getUTCMinutes()) + ":" + p(d.getUTCSeconds());
    };
    tick();
    setInterval(tick, 1000);
  }
})();
