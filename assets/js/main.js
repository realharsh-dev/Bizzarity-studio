/* Bizzarity — site-wide interactions */
(function () {
  "use strict";

  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

  /* ---------- Sticky header ---------- */
  const header = $("[data-header]");
  if (header) {
    const onScroll = () => header.classList.toggle("is-scrolled", window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
  }

  /* ---------- Mobile menu ---------- */
  const menuToggle = $("[data-menu-toggle]");
  const mobileMenu = $("[data-mobile-menu]");
  const inertRegions = $$("main, .site-footer, .skip-link, .site-header .brand, .site-header .header-cta");

  function setMenu(open) {
    if (!menuToggle || !mobileMenu) return;
    menuToggle.setAttribute("aria-expanded", String(open));
    menuToggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    mobileMenu.classList.toggle("is-open", open);
    mobileMenu.setAttribute("aria-hidden", String(!open));
    if ("inert" in mobileMenu) mobileMenu.inert = !open;
    inertRegions.forEach((el) => {
      if ("inert" in el) el.inert = open;
    });
    document.body.classList.toggle("menu-open", open);
    if (open) {
      const first = $("a", mobileMenu);
      if (first) first.focus({ preventScroll: true });
    }
  }

  if (menuToggle && mobileMenu) {
    if ("inert" in mobileMenu) mobileMenu.inert = true;
    menuToggle.addEventListener("click", () => {
      setMenu(menuToggle.getAttribute("aria-expanded") !== "true");
    });
    $$("a", mobileMenu).forEach((link) =>
      link.addEventListener("click", () => setMenu(false))
    );
    document.addEventListener("keydown", (event) => {
      if (!mobileMenu.classList.contains("is-open")) return;
      if (event.key === "Escape") {
        setMenu(false);
        menuToggle.focus();
        return;
      }
      if (event.key === "Tab") {
        const focusables = [menuToggle, ...$$("a[href], button:not([disabled])", mobileMenu)];
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    });
    window.addEventListener("resize", () => {
      if (window.innerWidth > 980 && mobileMenu.classList.contains("is-open")) setMenu(false);
    });
  }

  /* ---------- Reveal on scroll ---------- */
  const revealObserver =
    "IntersectionObserver" in window
      ? new IntersectionObserver(
          (entries) => {
            entries.forEach((entry) => {
              if (entry.isIntersecting) {
                entry.target.classList.add("in-view");
                revealObserver.unobserve(entry.target);
              }
            });
          },
          { threshold: 0.12, rootMargin: "0px 0px -8% 0px" }
        )
      : null;

  function observeReveals(root = document) {
    $$(".reveal", root).forEach((el) => {
      if (el.classList.contains("in-view")) return;
      if (revealObserver) revealObserver.observe(el);
      else el.classList.add("in-view");
    });
  }
  observeReveals();

  /* ---------- Animated stats ---------- */
  function animateCount(el) {
    const target = parseFloat(el.dataset.count || "0");
    const decimals = parseInt(el.dataset.decimals || "0", 10);
    const suffix = el.dataset.suffix || "";
    if (reducedMotion) {
      el.textContent = target.toFixed(decimals) + suffix;
      return;
    }
    const duration = 1500;
    const start = performance.now();
    function frame(now) {
      const p = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - p, 4);
      el.textContent = (target * eased).toFixed(decimals) + suffix;
      if (p < 1) requestAnimationFrame(frame);
      else el.textContent = target.toFixed(decimals) + suffix;
    }
    requestAnimationFrame(frame);
  }

  const statEls = $$("[data-count]");
  if (statEls.length && "IntersectionObserver" in window) {
    const statObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            animateCount(entry.target);
            statObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.6 }
    );
    statEls.forEach((el) => statObserver.observe(el));
  }

  /* ---------- Hero background video + motion toggle ---------- */
  const heroVideo = $("[data-hero-video]");
  const videoToggle = $("[data-video-toggle]");
  if (heroVideo) {
    const label = $("[data-video-label]", videoToggle || document);
    const iconUse = $("[data-video-icon]", videoToggle || document);

    const setToggleState = (paused) => {
      if (!videoToggle) return;
      videoToggle.dataset.motion = paused ? "paused" : "playing";
      if (label) label.textContent = paused ? "Play motion" : "Pause motion";
      if (iconUse) iconUse.setAttribute("href", paused ? "#i-play" : "#i-pause");
    };

    const tryPlay = () => {
      const promise = heroVideo.play();
      if (promise && typeof promise.catch === "function") {
        promise.catch(() => setToggleState(true));
      }
    };

    if (reducedMotion) {
      heroVideo.pause();
      setToggleState(true);
    } else {
      if (heroVideo.readyState < 2) heroVideo.classList.add("is-loading");
      heroVideo.addEventListener("playing", () => heroVideo.classList.remove("is-loading"));
      heroVideo.addEventListener("loadeddata", () => heroVideo.classList.remove("is-loading"));
      tryPlay();
    }

    if (videoToggle) {
      videoToggle.addEventListener("click", () => {
        if (heroVideo.paused) {
          tryPlay();
          setToggleState(false);
        } else {
          heroVideo.pause();
          setToggleState(true);
        }
      });
      const source = $("source", heroVideo);
      const handleError = () => videoToggle.classList.add("is-hidden");
      if (source) source.addEventListener("error", handleError);
      heroVideo.addEventListener("error", handleError);
    }

    // Pause when the tab is hidden to save battery
    document.addEventListener("visibilitychange", () => {
      if (document.hidden) {
        heroVideo.pause();
      } else if (!reducedMotion && videoToggle && videoToggle.dataset.motion !== "paused") {
        tryPlay();
      }
    });
  }

  /* ---------- Shared render helpers ---------- */
  function postMeta(post, light) {
    return (
      '<div class="post-meta' + (light ? " post-meta--light" : "") + '">' +
      '<span class="cat-tag" data-cat="' + post.categorySlug + '">' + post.category + "</span>" +
      '<span class="dot"></span><span>' + post.date + "</span>" +
      '<span class="dot"></span><span>' + post.readTime + "</span>" +
      "</div>"
    );
  }

  function authorOf(post) {
    const authors = window.BIZZARITY_AUTHORS || {};
    return authors[post.author] || { name: "Bizzarity Studio", role: "The studio", initials: "BZ" };
  }

  /* ---------- Homepage journal preview ---------- */
  const homeJournal = $("[data-home-journal]");
  if (homeJournal && Array.isArray(window.BIZZARITY_POSTS)) {
    const posts = window.BIZZARITY_POSTS;
    const feature = posts[0];
    const side = posts.slice(1, 4);
    const featureAuthor = authorOf(feature);

    homeJournal.innerHTML =
      '<article class="home-feature reveal">' +
      '<a class="home-feature-media" href="article.html?post=' + feature.slug + '" aria-label="Read: ' + feature.title + '">' +
      '<img src="' + feature.cover + '" alt="' + feature.coverAlt + '" loading="lazy" width="1600" height="1000">' +
      "</a>" +
      '<div class="home-feature-copy">' +
      postMeta(feature) +
      '<h3><a href="article.html?post=' + feature.slug + '">' + feature.title + "</a></h3>" +
      "<p>" + feature.dek + "</p>" +
      '<div class="home-feature-foot">' +
      '<div class="author-mini"><span class="author-avatar" aria-hidden="true">' + featureAuthor.initials + "</span><div><strong>" + featureAuthor.name + "</strong><span>" + featureAuthor.role + "</span></div></div>" +
      '<a class="post-link" href="article.html?post=' + feature.slug + '">Read the article <svg class="icon"><use href="#i-arrow"/></svg></a>' +
      "</div></div></article>" +
      '<div class="home-side reveal" style="--delay:.1s">' +
      side
        .map(
          (post) =>
            '<a class="home-mini" href="article.html?post=' + post.slug + '">' +
            '<span class="home-mini-media"><img src="' + post.cover + '" alt="' + post.coverAlt + '" loading="lazy" width="1600" height="1000"></span>' +
            '<span class="home-mini-copy"><span class="post-meta"><span class="cat-tag" data-cat="' + post.categorySlug + '">' + post.category + "</span><span>" + post.readTime + "</span></span>" +
            "<h4>" + post.title + "</h4></span></a>"
        )
        .join("") +
      "</div>";
    observeReveals(homeJournal);
  }

  /* ---------- Newsletter forms ---------- */
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
  $$("[data-newsletter-form]").forEach((form) => {
    const status = $("[data-newsletter-status]", form);
    const input = $('input[type="email"]', form);
    form.addEventListener("submit", (event) => {
      event.preventDefault();
      const value = (input.value || "").trim();
      if (!emailPattern.test(value)) {
        if (status) {
          status.textContent = "Please enter a valid email address.";
          status.classList.add("is-error");
        }
        input.focus();
        return;
      }
      if (status) {
        status.textContent = "You're on the list. Look out for the next Studio Letter.";
        status.classList.remove("is-error");
      }
      form.reset();
    });
    if (input) {
      input.addEventListener("input", () => {
        if (status) {
          status.textContent = "";
          status.classList.remove("is-error");
        }
      });
    }
  });

  /* ---------- Contact form (composes an email via mailto) ---------- */
  const contactForm = $("[data-contact-form]");
  if (contactForm) {
    const status = $("[data-form-status]", contactForm);

    const rules = {
      name: (v) => (v.trim().length >= 2 ? "" : "Please tell us your name."),
      email: (v) => (emailPattern.test(v.trim()) ? "" : "Please enter a valid email address."),
      message: (v) => (v.trim().length >= 12 ? "" : "A sentence or two about the project helps us reply properly.")
    };

    function validateField(field) {
      const rule = rules[field.name];
      if (!rule) return true;
      const message = rule(field.value);
      const wrap = field.closest(".field");
      const error = $(".field-error", wrap);
      if (wrap) wrap.classList.toggle("has-error", Boolean(message));
      if (error) error.textContent = message;
      field.setAttribute("aria-invalid", String(Boolean(message)));
      return !message;
    }

    $$("input, textarea", contactForm).forEach((field) => {
      field.addEventListener("input", () => {
        if (field.closest(".field") && field.closest(".field").classList.contains("has-error")) {
          validateField(field);
        }
      });
    });

    contactForm.addEventListener("submit", (event) => {
      event.preventDefault();
      const fields = ["name", "email", "message"].map((n) => contactForm.elements[n]);
      let firstInvalid = null;
      fields.forEach((field) => {
        const ok = validateField(field);
        if (!ok && !firstInvalid) firstInvalid = field;
      });
      if (firstInvalid) {
        if (status) {
          status.textContent = "";
          status.classList.remove("is-visible", "is-error");
        }
        firstInvalid.focus();
        return;
      }

      const data = new FormData(contactForm);
      const get = (key) => String(data.get(key) || "").trim();
      const name = get("name");
      const company = get("company");
      const subject = "Project enquiry — " + (company || name);
      const lines = [
        "Hi Bizzarity team,",
        "",
        get("message"),
        "",
        "—",
        "Name: " + name,
        "Email: " + get("email"),
        company ? "Company: " + company : "",
        get("service") ? "Looking for: " + get("service") : "",
        get("budget") ? "Budget: " + get("budget") : ""
      ].filter((line) => line !== "");
      const mailto =
        "mailto:hello@bizzarity.studio?subject=" +
        encodeURIComponent(subject) +
        "&body=" +
        encodeURIComponent(lines.join("\n"));

      if (status) {
        status.innerHTML =
          "Your email app should now be opening with your brief. If nothing happens, write to " +
          '<a href="mailto:hello@bizzarity.studio" style="border-bottom:1px solid currentColor">hello@bizzarity.studio</a>.';
        status.classList.add("is-visible");
        status.classList.remove("is-error");
      }
      window.location.href = mailto;
    });
  }

  /* ---------- Footer year ---------- */
  $$("[data-year]").forEach((el) => {
    el.textContent = String(new Date().getFullYear());
  });

  /* ---------- Shared API for journal pages ---------- */
  window.BizzarityUI = {
    observeReveals,
    postMeta,
    authorOf,
    emailPattern
  };
})();
