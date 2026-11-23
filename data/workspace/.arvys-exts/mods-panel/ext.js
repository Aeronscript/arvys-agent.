/* Arvys Exts — mods-panel : bouton 🧩 + panneau d'état du cœur (via /__status) */
if (document.getElementById("ax-mods-root")) {
  // déjà monté
} else {
  (function () {
    var BTN = "ax-mods-btn";
    var PANEL = "ax-mods-panel";

    var css = [
      "#" + BTN + "{position:fixed;z-index:999900;right:calc(env(safe-area-inset-right,0px) + 12px);bottom:calc(env(safe-area-inset-bottom,0px) + 120px);",
      "width:42px;height:42px;border-radius:50%;cursor:pointer;display:flex;align-items:center;justify-content:center;font-size:19px;",
      "background:var(--v2-background-bg-layer-01,#111219);border:1px solid var(--v2-border-border-base,#232635);color:var(--v2-text-text-base,#f4f4f5);",
      "box-shadow:0 4px 16px rgba(0,0,0,.4);opacity:.92}",
      "#" + BTN + ":hover{opacity:1;border-color:var(--v2-accent-accent-base,#5b8cff)}",
      "#" + PANEL + "{position:fixed;z-index:999900;right:calc(env(safe-area-inset-right,0px) + 12px);bottom:calc(env(safe-area-inset-bottom,0px) + 170px);",
      "width:246px;display:none;padding:12px;border-radius:14px;background:var(--v2-background-bg-layer-01,#111219);",
      "border:1px solid var(--v2-border-border-base,#232635);color:var(--v2-text-text-base,#f4f4f5);",
      "font:500 12px/1.5 -apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,sans-serif;box-shadow:0 8px 30px rgba(0,0,0,.5)}",
      "#" + PANEL + " h4{margin:0 0 8px;font-size:12px;font-weight:700;letter-spacing:.4px;text-transform:uppercase;color:var(--v2-text-text-secondary,#9aa0b4)}",
      "#" + PANEL + " .ax-r{display:flex;justify-content:space-between;gap:8px;padding:3px 0}",
      "#" + PANEL + " .ax-k{color:var(--v2-text-text-secondary,#9aa0b4)}",
      "#" + PANEL + " .ax-v{font-variant-numeric:tabular-nums;text-align:right}",
      "#" + PANEL + " .ax-ok{color:#4ade80}",
      "#" + PANEL + " .ax-bad{color:#f87171}",
      "#" + PANEL + " .ax-acts{display:flex;gap:6px;margin-top:10px}",
      "#" + PANEL + " .ax-acts button{flex:1;padding:7px 6px;border-radius:9px;cursor:pointer;font:600 11px/1 inherit;",
      "background:var(--v2-background-bg-layer-02,#1a1c26);border:1px solid var(--v2-border-border-base,#232635);color:var(--v2-text-text-base,#f4f4f5)}",
      "#" + PANEL + " .ax-acts button:hover{border-color:var(--v2-accent-accent-base,#5b8cff)}",
    ].join("");

    function mk(tag, cls, txt) {
      var n = document.createElement(tag);
      if (cls) n.className = cls;
      if (txt != null) n.textContent = txt;
      return n;
    }

    function row(box, k, v, cls) {
      var r = mk("div", "ax-r");
      r.appendChild(mk("span", "ax-k", k));
      r.appendChild(mk("span", "ax-v " + (cls || ""), v));
      box.appendChild(r);
    }

    function uptime(s) {
      if (s < 60) return s + " s";
      if (s < 3600) return Math.floor(s / 60) + " min";
      return Math.floor(s / 3600) + " h " + Math.floor((s % 3600) / 60) + " min";
    }

    var busy = false;
    function refresh(panel) {
      if (busy) return;
      busy = true;
      var box = panel.querySelector(".ax-body");
      box.textContent = "Chargement…";
      fetch("/__status", { cache: "no-store" })
        .then(function (r) { return r.json(); })
        .then(function (s) {
          box.textContent = "";
          row(box, "Service", s.service || "—", "ax-ok");
          row(box, "Uptime", uptime(s.uptime_s || 0));
          row(box, "Node", s.node || "—");
          row(box, "Build", s.build_id ? String(s.build_id).slice(0, 8) : "—");
          row(box, "Workspace", s.workspace && s.workspace.entries >= 0 ? s.workspace.entries + " él." : "—");
          row(box, "Workspace OK", s.workspace && s.workspace.writable ? "oui" : "NON", s.workspace && s.workspace.writable ? "ax-ok" : "ax-bad");
          row(box, "Binaire agent", s.binary ? "prêt" : "absent", s.binary ? "ax-ok" : "ax-bad");
          row(box, "APK", s.apk && s.apk.exists ? Math.round((s.apk.size || 0) / 1048576) + " Mo" : "absent", s.apk && s.apk.exists ? "ax-ok" : "ax-bad");
          row(box, "Persistance", s.persist && s.persist.enabled !== false ? "active" : "inactive");
          if (s.spawn && s.spawn.errors != null) row(box, "Respawns", String(s.spawn.errors), s.spawn.errors > 0 ? "ax-bad" : "ax-ok");
        })
        .catch(function (e) {
          box.textContent = "";
          row(box, "Erreur", (e && e.message) || "statut injoignable", "ax-bad");
        })
        .then(function () { busy = false; });
    }

    function init() {
      var st = document.createElement("style");
      st.textContent = css;
      document.head.appendChild(st);

      var panel = mk("div");
      panel.id = PANEL;
      panel.appendChild(mk("h4", null, "Mods — état du cœur"));
      var body = mk("div", "ax-body");
      panel.appendChild(body);

      var acts = mk("div", "ax-acts");
      var b1 = mk("button", null, "⟳ Actualiser");
      b1.type = "button";
      b1.addEventListener("click", function () { refresh(panel); });
      var b2 = mk("button", null, "⬇ APK");
      b2.type = "button";
      b2.addEventListener("click", function () { window.location.href = "/download"; });
      var b3 = mk("button", null, "⧉ Lien");
      b3.type = "button";
      b3.addEventListener("click", function () {
        var url = window.location.origin + "/download";
        function ok() {
          b3.textContent = "✓ Copié";
          setTimeout(function () { b3.textContent = "⧉ Lien"; }, 1600);
        }
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(url).then(ok, function () {});
        } else {
          var ta = document.createElement("textarea");
          ta.value = url;
          document.body.appendChild(ta);
          ta.select();
          try { document.execCommand("copy"); ok(); } catch (e) {}
          document.body.removeChild(ta);
        }
      });
      acts.appendChild(b1);
      acts.appendChild(b2);
      acts.appendChild(b3);
      panel.appendChild(acts);

      var btn = mk("button", null, "🧩");
      btn.id = BTN;
      btn.type = "button";
      btn.title = "Mods — état du cœur, APK, build";
      btn.setAttribute("aria-label", "Panneau Mods");
      btn.addEventListener("click", function () {
        var open = panel.style.display === "block";
        panel.style.display = open ? "none" : "block";
        if (!open) refresh(panel);
      });

      document.body.appendChild(panel);
      document.body.appendChild(btn);

      document.addEventListener("keydown", function (e) {
        if (e.key === "Escape" && panel.style.display === "block") panel.style.display = "none";
      });
    }

    if (document.body) init();
    else document.addEventListener("DOMContentLoaded", init);
  })();
}
