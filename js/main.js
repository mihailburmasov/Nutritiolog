(function () {
  "use strict";

  var TELEGRAM_USERNAME = "MilenaLagutkina";

  /* Mobile nav */
  var navToggle = document.querySelector(".nav-toggle");
  var navMain = document.querySelector(".nav-main");
  if (navToggle && navMain) {
    navToggle.addEventListener("click", function () {
      var isOpen = navMain.classList.toggle("is-open");
      navToggle.setAttribute("aria-expanded", isOpen ? "true" : "false");
      document.body.style.overflow = isOpen ? "hidden" : "";
    });
    navMain.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () {
        navMain.classList.remove("is-open");
        navToggle.setAttribute("aria-expanded", "false");
        document.body.style.overflow = "";
      });
    });
  }

  /* Reveal on scroll */
  var revealEls = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window && revealEls.length) {
    var io = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
    );
    revealEls.forEach(function (el) { io.observe(el); });
  } else {
    revealEls.forEach(function (el) { el.classList.add("is-visible"); });
  }

  /* Footer year */
  var yearEl = document.querySelector("[data-year]");
  if (yearEl) { yearEl.textContent = new Date().getFullYear(); }

  // Формы остаются на странице, пока не подключён приём заявок.
  var bookingOverlay = document.querySelector("[data-modal='booking']");
  var bookingForm = bookingOverlay ? bookingOverlay.querySelector("form") : null;
  var bookingService = bookingForm ? bookingForm.querySelector("[name='service']") : null;
  var guideOverlay = document.querySelector("[data-modal='guide']");
  var guideForm = guideOverlay ? guideOverlay.querySelector("form") : null;
  var lastFocused = null;

  function openOverlay(overlay) {
    if (!overlay) return;
    lastFocused = document.activeElement;
    overlay.classList.add("is-open");
    document.body.style.overflow = "hidden";
    var firstInput = overlay.querySelector("input:not([type='hidden']), select, textarea");
    if (firstInput) firstInput.focus();
  }

  function closeOverlay(overlay) {
    if (!overlay) return;
    overlay.classList.remove("is-open");
    document.body.style.overflow = "";
    if (lastFocused) lastFocused.focus();
  }

  document.querySelectorAll("[data-open-booking]").forEach(function (button) {
    button.addEventListener("click", function () {
      var service = button.getAttribute("data-open-booking");
      if (bookingService) bookingService.value = service === "Консультация" ? "Видео-консультация" : service;
      openOverlay(bookingOverlay);
    });
  });

  document.querySelectorAll("[data-buy-guide]").forEach(function (button) {
    button.addEventListener("click", function () {
      if (!guideForm) return;
      var title = button.getAttribute("data-buy-guide") || "";
      guideForm.reset();
      guideForm.querySelector("[name='delivery']").dispatchEvent(new Event("change"));
      guideForm.querySelector("[name='guide']").value = title;
      guideOverlay.querySelector("[data-guide-title]").textContent = title;
      openOverlay(guideOverlay);
    });
  });

  if (guideForm) {
    var delivery = guideForm.querySelector("[name='delivery']");
    var contact = guideForm.querySelector("[name='delivery_contact']");
    var contactLabel = guideForm.querySelector("[data-guide-contact-label]");
    var choices = {
      email: ["Адрес электронной почты", "email", "name@example.ru", "email"],
      telegram: ["Контакт в Telegram", "text", "@username или номер телефона", "off"],
      max: ["Контакт в MAX", "text", "Номер телефона или контакт в MAX", "off"]
    };
    delivery.addEventListener("change", function () {
      var choice = choices[delivery.value];
      contactLabel.textContent = choice[0];
      contact.type = choice[1];
      contact.placeholder = choice[2];
      contact.autocomplete = choice[3];
      contact.value = "";
    });
  }

  [bookingOverlay, guideOverlay].forEach(function (overlay) {
    if (!overlay) return;
    overlay.addEventListener("click", function (event) {
      if (event.target === overlay) closeOverlay(overlay);
    });
    overlay.querySelectorAll("[data-modal-close], [data-guide-close]").forEach(function (button) {
      button.addEventListener("click", function () { closeOverlay(overlay); });
    });
  });
  document.addEventListener("keydown", function (event) {
    if (event.key === "Escape") {
      [bookingOverlay, guideOverlay].forEach(function (overlay) {
        if (overlay && overlay.classList.contains("is-open")) closeOverlay(overlay);
      });
    }
  });

  document.querySelectorAll("form.js-booking-form, form.js-guide-form").forEach(function (form) {
    form.addEventListener("submit", function (event) { event.preventDefault(); });
  });
})();
