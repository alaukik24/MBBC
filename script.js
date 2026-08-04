// =========================================================
// साझा जावास्क्रिप्ट — नेवीगेशन, स्क्रॉल रिवील और फ़ॉर्म
// =========================================================

document.addEventListener("DOMContentLoaded", function () {
  /* ---------- मोबाइल नेवीगेशन टॉगल ---------- */
  var toggle = document.querySelector(".nav-toggle");
  var links = document.querySelector(".nav-links");

  if (toggle && links) {
    toggle.addEventListener("click", function () {
      var isOpen = links.classList.toggle("open");
      toggle.classList.toggle("open", isOpen);
      toggle.setAttribute("aria-expanded", isOpen ? "true" : "false");
    });

    links.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () {
        links.classList.remove("open");
        toggle.classList.remove("open");
        toggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  /* ---------- स्क्रॉल पर एनिमेशन ---------- */
  var revealEls = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window && revealEls.length) {
    var observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("in-view");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15 }
    );
    revealEls.forEach(function (el) {
      observer.observe(el);
    });
  } else {
    revealEls.forEach(function (el) {
      el.classList.add("in-view");
    });
  }

  /* ---------- संपर्क फ़ॉर्म वैलिडेशन (सिर्फ़ फ्रंट-एंड) ---------- */
  var form = document.getElementById("contact-form");
  if (form) {
    var successBox = document.getElementById("success-box");

    var validators = {
      name: function (v) {
        return v.trim().length >= 2 ? "" : "कृपया अपना पूरा नाम लिखें।";
      },
      place: function (v) {
        return v.trim().length >= 2 ? "" : "कृपया अपना स्थान/शहर लिखें।";
      },
      age: function (v) {
        var n = Number(v);
        return v.trim() !== "" && n > 0 && n < 120
          ? ""
          : "कृपया सही आयु दर्ज करें।";
      },
      mobile: function (v) {
        return /^[6-9]\d{9}$/.test(v.trim())
          ? ""
          : "कृपया 10 अंकों का सही मोबाइल नंबर दर्ज करें।";
      },
      message: function (v) {
        return v.trim().length >= 5 ? "" : "कृपया अपना संदेश लिखें।";
      },
    };

    function showError(fieldName, message) {
      var el = form.querySelector('[data-error-for="' + fieldName + '"]');
      if (el) el.textContent = message;
    }

    Object.keys(validators).forEach(function (fieldName) {
      var field = form.elements[fieldName];
      if (!field) return;
      field.addEventListener("input", function () {
        showError(fieldName, validators[fieldName](field.value));
      });
    });

    form.addEventListener("submit", function (e) {
      e.preventDefault();
      successBox.classList.remove("show");

      var hasError = false;
      Object.keys(validators).forEach(function (fieldName) {
        var field = form.elements[fieldName];
        if (!field) return;
        var msg = validators[fieldName](field.value);
        showError(fieldName, msg);
        if (msg) hasError = true;
      });

      if (hasError) {
        var firstInvalid = form.querySelector(".error-msg:not(:empty)");
        if (firstInvalid) {
          firstInvalid.closest(".field").querySelector("input, textarea").focus();
        }
        return;
      }

      // कोई बैकएंड नहीं — केवल सफलता संदेश दिखाएँ
      successBox.classList.add("show");
      successBox.scrollIntoView({ behavior: "smooth", block: "center" });
      form.reset();

      setTimeout(function () {
        successBox.classList.remove("show");
      }, 6000);
    });
  }
});
