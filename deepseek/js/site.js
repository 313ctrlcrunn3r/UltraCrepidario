/* ============================================================
   La Zona — site.js
   Accessible drawer. Archive filter. No decorative motion.
   ============================================================ */

(function () {
  "use strict";

  var doc = document;
  var root = doc.documentElement;

  /* ----------------------------------------------------------
     Drawer
     ---------------------------------------------------------- */

  var openers = doc.querySelectorAll("[data-dialog-open]");

  function getFocusable(dialog) {
    return Array.prototype.slice.call(
      dialog.querySelectorAll(
        'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'
      )
    ).filter(function (el) {
      return el.offsetParent !== null || el === doc.activeElement;
    });
  }

  function openDialog(dialog, opener) {
    if (!dialog) return;

    dialog.__opener = opener || null;

    if (typeof dialog.showModal === "function") {
      if (!dialog.open) dialog.showModal();
    } else {
      dialog.setAttribute("open", "");
    }

    root.classList.add("menu-open");

    if (opener) opener.setAttribute("aria-expanded", "true");

    window.setTimeout(function () {
      var target = dialog.querySelector("[data-autofocus]") || getFocusable(dialog)[0];
      if (target) target.focus();
    }, 40);
  }

  function closeDialog(dialog) {
    if (!dialog) return;

    if (typeof dialog.close === "function" && dialog.open) {
      dialog.close();
    } else {
      dialog.removeAttribute("open");
      dialog.dispatchEvent(new Event("close"));
    }
  }

  Array.prototype.forEach.call(openers, function (opener) {
    opener.addEventListener("click", function () {
      var id = opener.getAttribute("data-dialog-open");
      var dialog = id ? doc.getElementById(id) : null;
      openDialog(dialog, opener);
    });
  });

  Array.prototype.forEach.call(doc.querySelectorAll("dialog.drawer"), function (dialog) {
    Array.prototype.forEach.call(dialog.querySelectorAll("[data-dialog-close]"), function (btn) {
      btn.addEventListener("click", function () {
        closeDialog(dialog);
      });
    });

    dialog.addEventListener("click", function (e) {
      if (e.target === dialog) closeDialog(dialog);
    });

    dialog.addEventListener("close", function () {
      root.classList.remove("menu-open");
      if (dialog.__opener) {
        dialog.__opener.setAttribute("aria-expanded", "false");
        dialog.__opener.focus();
        dialog.__opener = null;
      }
    });

    dialog.addEventListener("keydown", function (e) {
      if (e.key !== "Tab") return;

      var focusable = getFocusable(dialog);
      if (!focusable.length) return;

      var first = focusable[0];
      var last = focusable[focusable.length - 1];

      if (e.shiftKey && doc.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && doc.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    });
  });

  /* ----------------------------------------------------------
     Archive filter (only runs on archivio.html)
     ---------------------------------------------------------- */

  var filterButtons = doc.querySelectorAll("[data-filtro]");
  var archiveItems = doc.querySelectorAll("[data-sezione]");

  if (filterButtons.length && archiveItems.length) {
    Array.prototype.forEach.call(filterButtons, function (button) {
      button.addEventListener("click", function () {
        var filtro = button.getAttribute("data-filtro");

        Array.prototype.forEach.call(filterButtons, function (btn) {
          btn.setAttribute("aria-pressed", btn === button ? "true" : "false");
        });

        Array.prototype.forEach.call(archiveItems, function (item) {
          var sezione = item.getAttribute("data-sezione");
          item.hidden = filtro !== "tutti" && sezione !== filtro;
        });
      });
    });
  }
})();