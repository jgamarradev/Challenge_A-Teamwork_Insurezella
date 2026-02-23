(function () {
  "use strict";

  const burger = document.querySelector(".main-header__burger");
  const mobileMenu = document.getElementById("mobile-menu");
  const navMain = document.getElementById("nav-main");
  const dropdownTrigger = document.querySelector('.nav-list__item--dropdown > a');
  const dropdownSub = document.querySelector(".nav-list__sub");

  if (burger && mobileMenu) {
    function openMenu() {
      burger.setAttribute("aria-expanded", "true");
      burger.setAttribute("aria-label", "Cerrar menú");
      mobileMenu.classList.add("is-open");
      mobileMenu.setAttribute("aria-hidden", "false");
      document.body.style.overflow = "hidden";
    }

    function closeMenu() {
      burger.setAttribute("aria-expanded", "false");
      burger.setAttribute("aria-label", "Abrir menú");
      mobileMenu.classList.remove("is-open");
      mobileMenu.setAttribute("aria-hidden", "true");
      document.body.style.overflow = "";
    }

    function toggleMenu() {
      const isOpen = mobileMenu.classList.contains("is-open");
      if (isOpen) closeMenu();
      else openMenu();
    }

    burger.addEventListener("click", toggleMenu);

    mobileMenu.addEventListener("click", function (e) {
      if (e.target === mobileMenu) closeMenu();
    });

    mobileMenu.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", closeMenu);
    });

    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && mobileMenu.classList.contains("is-open")) {
        closeMenu();
      }
    });
  }

  if (dropdownTrigger && dropdownSub) {
    const parent = dropdownTrigger.closest(".nav-list__item--dropdown");

    function openDropdown() {
      dropdownSub.hidden = false;
      dropdownTrigger.setAttribute("aria-expanded", "true");
      parent.setAttribute("data-open", "true");
    }

    function closeDropdown() {
      dropdownSub.hidden = true;
      dropdownTrigger.setAttribute("aria-expanded", "false");
      parent.removeAttribute("data-open");
    }

    parent.addEventListener("mouseenter", openDropdown);
    parent.addEventListener("mouseleave", closeDropdown);

    dropdownTrigger.addEventListener("click", function (e) {
      if (window.innerWidth <= 768) return;
      e.preventDefault();
      if (dropdownSub.hidden) openDropdown();
      else closeDropdown();
    });

    document.addEventListener("click", function (e) {
      if (!parent.contains(e.target)) closeDropdown();
    });
  }

  const iconGridTrack = document.querySelector(".icon-grid__track");
  const iconGridSlides = document.querySelector(".icon-grid__slides");
  const iconGridDots = document.querySelectorAll(".icon-grid__dot");
  const iconGridBreakpoint = 768;

  function getIconGridIsMobile() {
    return window.innerWidth <= iconGridBreakpoint;
  }

  function setIconGridSlide(index) {
    if (!iconGridSlides || !iconGridDots.length) return;
    var i = Math.max(0, Math.min(2, index));
    iconGridSlides.style.transform = "translateX(-" + i * (100 / 3) + "%)";
    iconGridDots.forEach(function (dot, d) {
      var active = d === i;
      dot.setAttribute("aria-selected", active ? "true" : "false");
      dot.classList.toggle("icon-grid__dot--active", active);
    });
  }

  function initIconGridSlider() {
    if (!iconGridTrack || !iconGridSlides) return;
    if (!getIconGridIsMobile()) {
      iconGridSlides.style.transform = "";
      return;
    }
    setIconGridSlide(0);
  }

  if (iconGridDots.length) {
    iconGridDots.forEach(function (dot) {
      dot.addEventListener("click", function () {
        if (!getIconGridIsMobile()) return;
        var slide = parseInt(dot.getAttribute("data-slide"), 10);
        if (!isNaN(slide)) setIconGridSlide(slide);
      });
    });
  }

  window.addEventListener("resize", initIconGridSlider);
  window.addEventListener("load", initIconGridSlider);

  const postsGridSlides = document.querySelector(".posts-grid__slides");
  const postsGridDots = document.querySelectorAll(".posts-grid__dot");
  const postsGridBreakpoint = 768;

  function getPostsGridIsMobile() {
    return window.innerWidth <= postsGridBreakpoint;
  }

  function setPostsGridSlide(index) {
    if (!postsGridSlides || !postsGridDots.length) return;
    var i = Math.max(0, Math.min(1, index));
    postsGridSlides.style.transform = "translateX(-" + i * 50 + "%)";
    postsGridDots.forEach(function (dot, d) {
      var active = d === i;
      dot.setAttribute("aria-selected", active ? "true" : "false");
      dot.classList.toggle("posts-grid__dot--active", active);
    });
  }

  function initPostsGridSlider() {
    if (!postsGridSlides) return;
    if (!getPostsGridIsMobile()) {
      postsGridSlides.style.transform = "";
      return;
    }
    setPostsGridSlide(0);
  }

  if (postsGridDots.length) {
    postsGridDots.forEach(function (dot) {
      dot.addEventListener("click", function () {
        if (!getPostsGridIsMobile()) return;
        var slide = parseInt(dot.getAttribute("data-slide"), 10);
        if (!isNaN(slide)) setPostsGridSlide(slide);
      });
    });
  }

  window.addEventListener("resize", initPostsGridSlider);
  window.addEventListener("load", initPostsGridSlider);

  const ctaInfoSections = document.querySelectorAll(".cta-info");
  const parallaxFactorLarge = 0.12;
  const parallaxFactorSmall = -0.08;
  let ticking = false;

  function updateCtaInfoDots() {
    const vh = window.innerHeight;
    const viewportCenter = vh * 0.5;

    ctaInfoSections.forEach(function (section) {
      const media = section.querySelector(".cta-info__media");
      const dotLarge = section.querySelector(".cta-info__dot--large");
      const dotSmall = section.querySelector(".cta-info__dot--small");
      if (!media || !dotLarge || !dotSmall) return;

      const rect = section.getBoundingClientRect();
      const sectionCenterY = rect.top + rect.height * 0.5;
      const sectionBottom = rect.bottom;
      const sectionTop = rect.top;

      let visibility = 0;
      if (sectionBottom > 0 && sectionTop < vh) {
        const visibleHeight = Math.min(sectionBottom, vh) - Math.max(sectionTop, 0);
        visibility = Math.min(1, visibleHeight / Math.min(rect.height, vh * 0.8));
      }
      const visibilityEased = visibility * visibility * (3 - 2 * visibility);

      const scale = 0.5 + 0.5 * visibilityEased;
      const opacity = Math.min(1, visibilityEased * 1.2);

      const parallaxY = (viewportCenter - sectionCenterY) * 0.5;
      const largeParallax = parallaxY * parallaxFactorLarge;
      const smallParallax = parallaxY * parallaxFactorSmall;

      const rotate = (sectionCenterY - viewportCenter) * 0.03;

      dotLarge.style.setProperty("--dot-scale", String(scale));
      dotLarge.style.setProperty("--dot-opacity", String(opacity));
      dotLarge.style.setProperty("--dot-parallax-y", largeParallax + "px");
      dotLarge.style.setProperty("--dot-rotate", rotate + "deg");

      dotSmall.style.setProperty("--dot-scale", String(scale));
      dotSmall.style.setProperty("--dot-opacity", String(opacity));
      dotSmall.style.setProperty("--dot-parallax-y", smallParallax + "px");
      dotSmall.style.setProperty("--dot-rotate", -rotate * 0.8 + "deg");
    });
    ticking = false;
  }

  function requestTick() {
    if (!ticking) {
      ticking = true;
      requestAnimationFrame(updateCtaInfoDots);
    }
  }

  if (ctaInfoSections.length) {
    window.addEventListener("scroll", requestTick, { passive: true });
    window.addEventListener("resize", requestTick);
    updateCtaInfoDots();
  }

  const revealEls = document.querySelectorAll(".scroll-reveal");
  if (revealEls.length && "IntersectionObserver" in window) {
    const observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
          }
        });
      },
      {
        rootMargin: "0px 0px -12% 0px",
        threshold: 0.05,
      }
    );
    revealEls.forEach(function (el) {
      observer.observe(el);
    });
  }
})();
