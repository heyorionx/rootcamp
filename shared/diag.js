/* TEMPORARY layout diagnostic. Only loads with ?diag=1 in the address. Delete this file and the one-line loader at the end of index.html when done. */
(function () {
  var box = document.createElement("div");
  box.id = "rcdiag";
  box.style.cssText = "position:fixed;left:0;right:0;bottom:0;z-index:2147483647;max-height:48vh;overflow:auto;background:#000;color:#0f0;font:11px/1.35 monospace;padding:6px 8px;white-space:pre-wrap;word-break:break-all;box-sizing:border-box;opacity:.94";
  var probe = document.createElement("div");
  probe.style.cssText = "position:fixed;left:0;top:0;width:0;height:0;visibility:hidden;padding:env(safe-area-inset-top) env(safe-area-inset-right) env(safe-area-inset-bottom) env(safe-area-inset-left)";
  function insets() { var s = getComputedStyle(probe); return s.paddingTop + " / " + s.paddingRight + " / " + s.paddingBottom + " / " + s.paddingLeft; }
  function name(e) { var c = (typeof e.className === "string" ? e.className : "").trim().split(/\s+/).slice(0, 3).join("."); return e.tagName.toLowerCase() + (e.id ? "#" + e.id : "") + (c ? "." + c : ""); }
  function run() {
    var de = document.documentElement, vv = window.visualViewport, cw = de.clientWidth, out = [];
    out.push("innerWidth " + window.innerWidth + "  clientWidth " + cw + "  scrollWidth " + de.scrollWidth + "  body.scrollWidth " + document.body.scrollWidth);
    out.push("visualViewport " + (vv ? Math.round(vv.width * 100) / 100 + " x " + Math.round(vv.height) + " scale " + vv.scale + " offsetLeft " + vv.offsetLeft : "n/a") + "  scrollX " + window.scrollX);
    out.push("screen " + screen.width + " x " + screen.height + "  dpr " + window.devicePixelRatio + "  orient " + (screen.orientation ? screen.orientation.type : "?"));
    out.push("safe-area t/r/b/l " + insets());
    out.push("min-width 900:" + matchMedia("(min-width:900px)").matches + "  1080:" + matchMedia("(min-width:1080px)").matches + "  hover:" + matchMedia("(hover:hover)").matches);
    var mv = document.querySelector('meta[name="viewport"]'); out.push("meta viewport: " + (mv ? mv.content : "none"));
    var bad = [], all = document.body.querySelectorAll("*");
    for (var i = 0; i < all.length; i++) {
      var e = all[i]; if (box.contains(e) || e === box) continue;
      var r = e.getBoundingClientRect(); if (!r.width || !r.height) continue;
      if (r.right > cw + 1 || r.left < -1) bad.push({ e: e, r: r });
    }
    out.push("elements beyond the viewport: " + bad.length);
    bad.sort(function (a, b) { return b.r.right - a.r.right; });
    bad.slice(0, 12).forEach(function (x) {
      var s = getComputedStyle(x.e);
      out.push("  " + name(x.e) + "  left " + Math.round(x.r.left) + " right " + Math.round(x.r.right) + " w " + Math.round(x.r.width) + "  pos " + s.position + " disp " + s.display + " minw " + s.minWidth + " w " + s.width);
    });
    var app = document.getElementById("app"); if (app) { var ar = app.getBoundingClientRect(); out.push("#app left " + Math.round(ar.left) + " right " + Math.round(ar.right) + "  scrollW " + app.scrollWidth); var wr = app.querySelector(".wrap"); if (wr) { var wrr = wr.getBoundingClientRect(); out.push(".wrap left " + Math.round(wrr.left) + " right " + Math.round(wrr.right) + " pad " + getComputedStyle(wr).padding); } }
    box.textContent = "ROOTCAMP DIAG (tap to hide / show)\n" + out.join("\n");
  }
  function start() { document.body.appendChild(probe); document.body.appendChild(box); box.addEventListener("click", function () { box.style.maxHeight = box.style.maxHeight === "1.6em" ? "48vh" : "1.6em"; }); run(); setInterval(run, 1000); ["resize", "orientationchange", "scroll"].forEach(function (ev) { window.addEventListener(ev, run, { passive: true }); }); if (window.visualViewport) { window.visualViewport.addEventListener("resize", run); window.visualViewport.addEventListener("scroll", run); } }
  if (document.body) start(); else document.addEventListener("DOMContentLoaded", start);
})();
