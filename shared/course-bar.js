/* Course switcher bar for course pages. Remembers the chosen course on this device. */
(function(){var C=document.currentScript.getAttribute("data-course"),d=document.createElement("div");
d.style.cssText="position:sticky;top:0;z-index:5;display:flex;gap:8px;justify-content:center;padding:8px;background:#0b1320;border-bottom:1px solid #2a3a55";
try{localStorage.setItem("rc_course",C)}catch(e){}
[["nwit246","NWIT 246","../../"],["sec701","Security 701","./learn.html"]].forEach(function(c){var a=document.createElement("a");a.textContent=c[1];a.href=c[2];
a.style.cssText="padding:8px 16px;border-radius:12px;font:700 14px system-ui,sans-serif;text-decoration:none;"+(c[0]===C?"background:#ffe27a;color:#3b2a1a":"background:#1b2a44;color:#f3efe2");
a.addEventListener("click",function(){try{localStorage.setItem("rc_course",c[0])}catch(e){}});d.appendChild(a)});
document.body.insertBefore(d,document.body.firstChild)})();