/**
* Template Name: Mentor
* Updated & Fixed
*/

(function () {
  "use strict";

  /*--------------------------------------------------------------
  # Header Scrolled
  --------------------------------------------------------------*/
  function toggleScrolled() {
    const body = document.body;
    const header = document.querySelector("#header");

    if (!header) return;

    if (
      !header.classList.contains("scroll-up-sticky") &&
      !header.classList.contains("sticky-top") &&
      !header.classList.contains("fixed-top")
    ) {
      return;
    }

    if (window.scrollY > 100) {
      body.classList.add("scrolled");
    } else {
      body.classList.remove("scrolled");
    }
  }

  window.addEventListener("load", toggleScrolled);
  document.addEventListener("scroll", toggleScrolled);

  /*--------------------------------------------------------------
  # Mobile Navigation
  --------------------------------------------------------------*/

  const mobileNavToggleBtn = document.querySelector(".mobile-nav-toggle");

  function mobileNavToggle() {
    document.body.classList.toggle("mobile-nav-active");

    if (mobileNavToggleBtn) {
      mobileNavToggleBtn.classList.toggle("bi-list");
      mobileNavToggleBtn.classList.toggle("bi-x");
    }
  }

  if (mobileNavToggleBtn) {
    mobileNavToggleBtn.addEventListener("click", mobileNavToggle);
  }

  /*--------------------------------------------------------------
  # Close Mobile Menu
  --------------------------------------------------------------*/

  document.querySelectorAll("#navmenu a").forEach((link) => {
    link.addEventListener("click", () => {
      if (
        document.body.classList.contains("mobile-nav-active") &&
        mobileNavToggleBtn
      ) {
        mobileNavToggle();
      }
    });
  });

  /*--------------------------------------------------------------
  # Mobile Dropdown
  --------------------------------------------------------------*/

  document.querySelectorAll(".navmenu .toggle-dropdown").forEach((dropdown) => {
    dropdown.addEventListener("click", function (e) {
      if (document.body.classList.contains("mobile-nav-active")) {
        e.preventDefault();

        this.parentNode.classList.toggle("active");

        if (this.parentNode.nextElementSibling) {
          this.parentNode.nextElementSibling.classList.toggle("dropdown-active");
        }

        e.stopImmediatePropagation();
      }
    });
  });

  /*--------------------------------------------------------------
  # Preloader
  --------------------------------------------------------------*/

  const preloader = document.querySelector("#preloader");

  if (preloader) {
    window.addEventListener("load", () => {
      preloader.remove();
    });
  }

  /*--------------------------------------------------------------
  # Scroll Top
  --------------------------------------------------------------*/

  const scrollTop = document.querySelector(".scroll-top");

  function toggleScrollTop() {
    if (!scrollTop) return;

    if (window.scrollY > 100) {
      scrollTop.classList.add("active");
    } else {
      scrollTop.classList.remove("active");
    }
  }

  if (scrollTop) {
    scrollTop.addEventListener("click", function (e) {
      e.preventDefault();

      window.scrollTo({
        top: 0,
        behavior: "smooth",
      });
    });

    window.addEventListener("load", toggleScrollTop);
    document.addEventListener("scroll", toggleScrollTop);
  }

  /*--------------------------------------------------------------
  # AOS
  --------------------------------------------------------------*/

  function aosInit() {
    if (typeof AOS !== "undefined") {
      AOS.init({
        duration: 600,
        easing: "ease-in-out",
        once: true,
        mirror: false,
      });
    }
  }

  window.addEventListener("load", aosInit);

  /*--------------------------------------------------------------
  # GLightbox
  --------------------------------------------------------------*/

  if (typeof GLightbox !== "undefined") {
    GLightbox({
      selector: ".glightbox",
    });
  }

  /*--------------------------------------------------------------
  # Pure Counter
  --------------------------------------------------------------*/

  if (typeof PureCounter !== "undefined") {
    new PureCounter();
  }

  /*--------------------------------------------------------------
  # Swiper
  --------------------------------------------------------------*/

  function initSwiper() {
    if (typeof Swiper === "undefined") return;

    document.querySelectorAll(".swiper").forEach(function (swiper) {
      const config = swiper.querySelector(".swiper-config");

      if (!config) return;

      new Swiper(swiper, JSON.parse(config.innerHTML.trim()));
    });
  }

  window.addEventListener("load", initSwiper);

})();