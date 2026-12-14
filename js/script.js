/* ==========================================================================
   Main JavaScript & jQuery Interactivity — Resume & Bio-data Website
   ========================================================================== */

(function () {
  "use strict";

  /**
   * Display a temporary toast notification message.
   * @param {string} message - Text to show inside the toast.
   */
  function showToast(message) {
    var toastEl = document.getElementById("toast");
    if (!toastEl) return;

    toastEl.textContent = message;
    toastEl.classList.add("show");

    window.clearTimeout(showToast._timer);
    showToast._timer = window.setTimeout(function () {
      toastEl.classList.remove("show");
    }, 2600);
  }

  /**
   * Copy text to clipboard with fallback for local file:// environments.
   * @param {string} text - Text to copy.
   */
  function copyToClipboard(text) {
    if (navigator.clipboard && window.isSecureContext) {
      navigator.clipboard.writeText(text).then(
        function () {
          showToast("Copied to clipboard: " + text);
        },
        function () {
          fallbackCopy(text);
        }
      );
    } else {
      fallbackCopy(text);
    }
  }

  function fallbackCopy(text) {
    var tempInput = document.createElement("textarea");
    tempInput.value = text;
    tempInput.setAttribute("readonly", "");
    tempInput.style.position = "absolute";
    tempInput.style.left = "-9999px";
    document.body.appendChild(tempInput);
    tempInput.select();

    try {
      document.execCommand("copy");
      showToast("Copied to clipboard: " + text);
    } catch (err) {
      showToast("Please copy manually: " + text);
    }

    document.body.removeChild(tempInput);
  }

  /* ------------------------------------------------------------------------
     Vanilla JavaScript Interactions (Footer Year, Print, Clipboard)
     ------------------------------------------------------------------------ */
  document.addEventListener("DOMContentLoaded", function () {
    // Update copyright year automatically
    var yearElements = document.querySelectorAll(".current-year");
    var currentYear = new Date().getFullYear();
    yearElements.forEach(function (el) {
      el.textContent = String(currentYear);
    });

    // Print Resume button
    var printResumeBtn = document.getElementById("print-resume-btn");
    if (printResumeBtn) {
      printResumeBtn.addEventListener("click", function () {
        window.print();
      });
    }

    // Print Bio-data button
    var printBiodataBtn = document.getElementById("print-biodata-btn");
    if (printBiodataBtn) {
      printBiodataBtn.addEventListener("click", function () {
        window.print();
      });
    }

    // Copy Email interaction
    var copyButtons = document.querySelectorAll(".copy-email-btn");
    copyButtons.forEach(function (btn) {
      btn.addEventListener("click", function () {
        var emailText = btn.getAttribute("data-email") || "[your.email@example.com]";
        copyToClipboard(emailText);
      });
    });
  });

  /* ------------------------------------------------------------------------
     jQuery Features
     1. Responsive Mobile Menu Toggle
     2. Home Page Introduction Tabs
     3. Resume Skill Category Filter & Animated Progress Bars
     4. Resume Project Expand/Collapse Accordion
     5. Smooth Back-to-Top Scroll
     ------------------------------------------------------------------------ */
  if (typeof window.jQuery !== "undefined") {
    jQuery(document).ready(function ($) {
      // 1. Mobile Navigation Toggle
      var $navToggle = $("#nav-toggle");
      var $primaryNav = $("#primary-nav");

      $navToggle.on("click", function () {
        var isExpanded = $(this).attr("aria-expanded") === "true";
        $(this).attr("aria-expanded", String(!isExpanded));
        $primaryNav.toggleClass("open");
      });

      // Close mobile nav when clicking a link on small screens
      $primaryNav.find(".nav-link").on("click", function () {
        if ($primaryNav.hasClass("open")) {
          $primaryNav.removeClass("open");
          $navToggle.attr("aria-expanded", "false");
        }
      });

      // 2. Home Page Introduction Tabs
      $(".tab-btn").on("click", function () {
        var targetId = $(this).data("tab");

        $(".tab-btn").removeClass("active").attr("aria-selected", "false");
        $(this).addClass("active").attr("aria-selected", "true");

        $(".tab-panel").removeClass("active").hide();
        $("#" + targetId).addClass("active").fadeIn(220);
      });

      // 3a. Animate Skill Progress Bars on Resume Page
      $(".skill-fill").each(function () {
        var targetWidth = $(this).data("width");
        $(this).animate({ width: targetWidth }, 750);
      });

      // 3b. Filter Technical Skills by Category
      $(".filter-btn").on("click", function () {
        var category = $(this).data("filter");

        $(".filter-btn").removeClass("active");
        $(this).addClass("active");

        if (category === "all") {
          $(".skill-item").stop(true, true).fadeIn(200);
        } else {
          $(".skill-item").each(function () {
            if ($(this).data("category") === category) {
              $(this).stop(true, true).fadeIn(200);
            } else {
              $(this).stop(true, true).hide();
            }
          });
        }
      });

      // 4a. Individual Project Details Accordion
      $(".project-toggle-btn").on("click", function () {
        var $btn = $(this);
        var $details = $btn.closest(".project-item").find(".project-details");
        var isExpanded = $btn.attr("aria-expanded") === "true";

        $details.stop(true, true).slideToggle(240);
        $btn.attr("aria-expanded", String(!isExpanded));
        $btn.text(isExpanded ? "Show Details" : "Hide Details");
      });

      // 4b. Expand All / Collapse All Projects Button
      var allExpanded = false;
      $("#toggle-all-projects").on("click", function () {
        allExpanded = !allExpanded;
        var $details = $(".project-details");
        var $itemButtons = $(".project-toggle-btn");

        if (allExpanded) {
          $details.stop(true, true).slideDown(240);
          $itemButtons.attr("aria-expanded", "true").text("Hide Details");
          $(this).text("Collapse All");
        } else {
          $details.stop(true, true).slideUp(240);
          $itemButtons.attr("aria-expanded", "false").text("Show Details");
          $(this).text("Expand All");
        }
      });

      // 5. Smooth Back-to-Top Button
      var $backToTop = $("#back-to-top");

      $(window).on("scroll", function () {
        if ($(this).scrollTop() > 220) {
          $backToTop.addClass("visible");
        } else {
          $backToTop.removeClass("visible");
        }
      });

      $backToTop.on("click", function () {
        $("html, body").animate({ scrollTop: 0 }, 450);
      });
    });
  }
})();
