/* Rootcamp per-course device storage: textbook, practice quizzes, PBQs, other files, progress backup. Stays on this device. */
(function () {
  var C = document.currentScript.getAttribute("data-course"), P = C + "_", DB = C + "_files";
  var root = document.getElementById("rc-store"); if (!root) return;
  var st = document.createElement("style");
  st.textContent = ".rc701mat{text-align:left;font-size:15px;line-height:1.45}.rc701mat h2{font-size:1.05rem;margin:22px 0 4px}.rc701mat p{margin:6px 0;color:#c9c5d3}.rc701mat button{margin:4px 8px 4px 0;padding:9px 16px;border-radius:12px;border:1px solid rgba(255,255,255,.14);background:rgba(255,255,255,.08);color:inherit;font:600 14px inherit;cursor:pointer}.rc701mat ul{list-style:none;padding:0;margin:6px 0}.rc701mat input[type=file]{max-width:100%;margin:4px 0;color:#c9c5d3}.rc701mat details{border:1px solid rgba(255,255,255,.12);border-radius:14px;margin:8px 0;padding:4px 14px;background:rgba(255,255,255,.03)}.rc701mat summary{padding:10px 0;cursor:pointer;font-weight:600}.rc701mat li{display:flex;justify-content:space-between;gap:10px;align-items:center;border-top:1px solid rgba(255,255,255,.08);padding:6px 0}.rc701mat li button{margin:0;padding:6px 12px}.rc701mat .msg{color:#c9b6ff}";
  document.head.appendChild(st);
  function el(t, a, kids) { var e = document.createElement(t); for (var k in (a || {})) { if (k === "text") e.textContent = a[k]; else if (k.slice(0, 2) === "on") e.addEventListener(k.slice(2), a[k]); else e.setAttribute(k, a[k]); } (kids || []).forEach(function (c) { e.appendChild(c); }); return e; }
  function idb(mode, fn) { return new Promise(function (res, rej) { var r = indexedDB.open(DB, 1); r.onupgradeneeded = function () { r.result.createObjectStore("f"); }; r.onerror = function () { rej(r.error); }; r.onsuccess = function () { var tx = r.result.transaction("f", mode), q = fn(tx.objectStore("f")); tx.oncomplete = function () { res(q && q.result); }; tx.onerror = function () { rej(tx.error); }; }; }); }
  function save(blob, name) { var a = document.createElement("a"); a.href = URL.createObjectURL(blob); a.download = name; document.body.appendChild(a); a.click(); setTimeout(function () { URL.revokeObjectURL(a.href); a.remove(); }, 1000); }
  var msg = el("p", { class: "msg" }), lists = el("div", {});
  function say(s) { msg.textContent = s; }
  var GROUPS = [["quiz/", "Practice quizzes"], ["pbq/", "PBQs"], ["file/", "Other files"]];
  function refresh() {
    idb("readonly", function (s) { return s.getAllKeys(); }).then(function (keys) {
      lists.textContent = ""; keys = keys || [];
      GROUPS.forEach(function (g) {
        var mine = keys.filter(function (k) { return String(k).indexOf(g[0]) === 0; }).sort(function (a, b) { return String(a).localeCompare(String(b), undefined, { numeric: true }); });
        if (!mine.length) return;
        var ul = el("ul", {}); mine.forEach(function (k) { var nm = String(k).slice(g[0].length);
          ul.appendChild(el("li", {}, [el("span", { text: nm }), el("span", {}, [el("button", { text: "Download", onclick: function () { idb("readonly", function (s) { return s.get(k); }).then(function (f) { if (f) save(f, nm); }); } }), el("button", { text: "Delete", onclick: function () { idb("readwrite", function (s) { return s.delete(k); }).then(refresh); } })])])); });
        lists.appendChild(el("details", {}, [el("summary", { text: g[1] + " (" + mine.length + ")" }), ul]));
      });
    }, function () { say("This browser can't store files."); });
  }
  function uploader(prefix, label, hint) {
    var inp = el("input", { type: "file", accept: "application/pdf,.pdf", multiple: "multiple", onchange: function () { var fs = [].slice.call(inp.files); if (!fs.length) return; say("Saving " + fs.length + "."); Promise.all(fs.map(function (f) { return idb("readwrite", function (s) { return s.put(f, prefix + f.name); }); })).then(function () { inp.value = ""; say("Saved " + fs.length + " on this device."); refresh(); }, function () { say("Couldn't save (storage full?)."); }); } });
    return el("div", {}, [el("h2", { text: label }), el("p", { text: hint }), inp]);
  }
  var bu = el("input", { type: "file", accept: "application/pdf,.pdf", onchange: function () { var f = bu.files[0]; if (!f) return; idb("readwrite", function (s) { return s.put(f, "Textbook.pdf"); }).then(function () { say("Textbook saved on this device only."); }, function () { say("Couldn't save (storage full?)."); }); bu.value = ""; } });
  var rs = el("input", { type: "file", accept: ".json", onchange: function () { var f = rs.files[0]; if (!f) return; var r = new FileReader(); r.onload = function () { try { var o = JSON.parse(r.result); if (o.course !== C) { say("That backup is for a different course."); return; } Object.keys(o.data || {}).forEach(function (k) { if (k.indexOf(P) === 0) localStorage.setItem(k, o.data[k]); }); say("Progress restored."); } catch (e) { say("That file isn't a Rootcamp backup."); } rs.value = ""; }; r.readAsText(f); } });
  root.appendChild(el("div", {}, [
    el("h2", { text: "Textbook PDF" }), el("p", { text: "Upload your own copy. It stays on this device, and each lesson can open it at the right page." }), bu,
    uploader("quiz/", "Practice quizzes", "Pick all your practice quiz PDFs at once."),
    uploader("pbq/", "PBQs", "Pick all your PBQ PDFs at once."),
    uploader("file/", "Other files", "Slides, notes or anything else."),
    msg, lists,
    el("h2", { text: "Backup" }), el("p", { text: "Your progress and files stay on this device, only for this course." }),
    el("button", { text: "Download progress backup", onclick: function () { var d = {}; for (var i = 0; i < localStorage.length; i++) { var k = localStorage.key(i); if (k.indexOf(P) === 0) d[k] = localStorage.getItem(k); } save(new Blob([JSON.stringify({ app: "rootcamp-course", course: C, saved: new Date().toISOString(), data: d })], { type: "application/json" }), C + "-progress.json"); } }),
    el("p", { text: "Restore a backup:" }), rs]));
  refresh();
})();