/* Bizzarity Journal — article renderer */
(function () {
  "use strict";

  const posts = window.BIZZARITY_POSTS || [];
  const postsBySlug = {};
  posts.forEach((p) => (postsBySlug[p.slug] = p));

  const UI = window.BizzarityUI || {};
  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

  if (!posts.length) return;

  const params = new URLSearchParams(window.location.search);
  const requested = params.get("post");
  const post = postsBySlug[requested] || posts[0];
  const author = UI.authorOf ? UI.authorOf(post) : { name: "Bizzarity Studio", role: "The studio", initials: "BZ" };

  if (post.slug !== requested) {
    try {
      window.history.replaceState(null, "", "article.html?post=" + post.slug);
    } catch (err) {
      /* file:// in some browsers can disallow history updates — safe to ignore */
    }
  }

  const BIOS = {
    arjun: "Arjun founded Bizzarity in 2021 after a decade building products in-house. He leads engineering and strategy, and still believes the best performance tool is a clear brief.",
    sofia: "Sofia is Bizzarity's design director. She has spent twelve years turning complicated offers into brands and interfaces people actually understand — and enjoys a grid far too much.",
    daniel: "Daniel leads strategy and SEO at Bizzarity. Formerly a content lead at two B2B SaaS companies, he is allergic to growth hacks and long on useful, durable answers.",
    priya: "Priya runs content and studio operations at Bizzarity. She keeps the words honest, the calendars sane and the client group chats calm."
  };

  const TAGS = {
    "how-much-should-a-website-cost": ["Pricing", "Strategy", "Working with a studio"],
    "speed-is-a-brand-feature": ["Performance", "Core Web Vitals", "Front-end"],
    "homepage-has-eight-seconds": ["Homepage", "Messaging", "UX"],
    "seo-for-humans": ["SEO", "Content", "Technical SEO"],
    "choosing-a-cms-without-chaos": ["CMS", "Content modelling", "Platforms"],
    "design-systems-for-small-teams": ["Design systems", "Tokens", "Process"],
    "five-things-we-learned-shipping-40-websites": ["Studio life", "Lessons", "Behind the scenes"]
  };

  /* ---------- Head + meta ---------- */
  document.title = post.title + " — Bizzarity Journal";
  const metaDesc = $('meta[name="description"]');
  if (metaDesc) metaDesc.setAttribute("content", post.dek);
  const ogTitle = $('meta[property="og:title"]');
  if (ogTitle) ogTitle.setAttribute("content", post.title);
  const ogDesc = $('meta[property="og:description"]');
  if (ogDesc) ogDesc.setAttribute("content", post.dek);
  const ogImage = $('meta[property="og:image"]');
  if (ogImage) ogImage.setAttribute("content", post.cover);

  /* ---------- Hero ---------- */
  const metaEl = $("[data-article-meta]");
  if (metaEl) {
    metaEl.innerHTML = UI.postMeta
      ? UI.postMeta(post, true)
      : '<div class="post-meta post-meta--light"><span class="cat-tag" data-cat="' + post.categorySlug + '">' + post.category + "</span></div>";
  }
  const catEl = $("[data-article-category]");
  if (catEl) catEl.textContent = post.category;
  const titleEl = $("[data-article-title]");
  if (titleEl) titleEl.textContent = post.title;
  const dekEl = $("[data-article-dek]");
  if (dekEl) dekEl.textContent = post.dek;

  const authorCard = $("[data-article-author]");
  if (authorCard) {
    authorCard.innerHTML =
      '<span class="author-avatar" aria-hidden="true">' + author.initials + "</span>" +
      "<div><strong>" + author.name + "</strong><span>" + author.role + "</span>" +
      "<time datetime=\"" + post.dateISO + "\">" + post.date + " · " + post.readTime + "</time></div>";
  }

  const coverEl = $("[data-article-cover]");
  if (coverEl) {
    coverEl.src = post.cover;
    coverEl.alt = post.coverAlt;
  }

  /* ---------- Body ---------- */
  const bodyEl = $("[data-article-body]");
  if (bodyEl) bodyEl.innerHTML = post.body;

  /* ---------- Table of contents ---------- */
  const tocList = $("[data-toc]");
  const toc = $(".toc");
  let tocLinks = [];
  if (bodyEl && tocList) {
    const headings = $$("h2", bodyEl);
    if (headings.length < 2) {
      if (toc) toc.style.display = "none";
    } else {
      headings.forEach((heading, index) => {
        heading.id = "section-" + (index + 1);
      });
      tocList.innerHTML = headings
        .map((heading) => '<li><a href="#' + heading.id + '">' + heading.textContent + "</a></li>")
        .join("");
      tocLinks = $$("a", tocList);
    }
  }

  /* ---------- End matter: tags, author, next ---------- */
  const endEl = $("[data-article-end]");
  const currentIndex = posts.findIndex((p) => p.slug === post.slug);
  const nextPost = posts[(currentIndex + 1) % posts.length];
  if (endEl) {
    const tags = TAGS[post.slug] || [post.category];
    endEl.innerHTML =
      '<div class="article-tags"><span>Filed under</span>' +
      tags.map((t) => "<span>" + t + "</span>").join("") +
      "</div>" +
      '<div class="author-box"><span class="author-avatar" aria-hidden="true">' + author.initials + "</span>" +
      "<div><strong>Written by " + author.name + "</strong><span>" + author.role + "</span>" +
      "<p>" + (BIOS[post.author] || "") + "</p></div></div>" +
      (nextPost && nextPost.slug !== post.slug
        ? '<a class="article-next" href="article.html?post=' + nextPost.slug + '">' +
          "<span><small>Read next</small><strong>" + nextPost.title + "</strong></span>" +
          '<svg class="icon" aria-hidden="true"><use href="#i-arrow"/></svg></a>'
        : "");
  }

  /* ---------- Related posts ---------- */
  const relatedWrap = $("[data-related-posts]");
  if (relatedWrap) {
    const same = posts.filter((p) => p.slug !== post.slug && p.categorySlug === post.categorySlug);
    const rest = posts.filter((p) => p.slug !== post.slug && p.categorySlug !== post.categorySlug);
    const related = same.concat(rest).slice(0, 3);
    const arrow = '<svg class="icon" aria-hidden="true"><use href="#i-arrow"/></svg>';
    relatedWrap.innerHTML = related
      .map((p, i) => {
        const url = "article.html?post=" + p.slug;
        const meta = UI.postMeta
          ? UI.postMeta(p)
          : '<div class="post-meta"><span class="cat-tag" data-cat="' + p.categorySlug + '">' + p.category + "</span></div>";
        return (
          '<article class="post-card reveal" style="--delay:' + i * 0.08 + 's">' +
          '<a class="post-card-media" href="' + url + '" aria-label="Read: ' + p.title + '">' +
          '<img src="' + p.cover + '" alt="' + p.coverAlt + '" loading="lazy" width="1600" height="1000"></a>' +
          '<div class="post-card-body">' + meta +
          '<h3><a href="' + url + '">' + p.title + "</a></h3>" +
          "<p>" + p.dek + "</p>" +
          '<a class="post-link" href="' + url + '">Read the article ' + arrow + "</a></div></article>"
        );
      })
      .join("");
    if (UI.observeReveals) UI.observeReveals(relatedWrap);
  }

  /* ---------- Reading progress + active TOC ---------- */
  const progressBar = $("[data-reading-progress]");
  const headings = bodyEl ? $$("h2[id]", bodyEl) : [];
  let ticking = false;

  function updateScrollState() {
    ticking = false;
    const vh = window.innerHeight;
    if (bodyEl && progressBar) {
      const rect = bodyEl.getBoundingClientRect();
      const total = Math.max(rect.height - vh * 0.2, 1);
      const scrolled = vh * 0.45 - rect.top;
      const progress = Math.min(Math.max(scrolled / total, 0), 1);
      progressBar.style.transform = "scaleX(" + progress.toFixed(4) + ")";
    }
    if (headings.length && tocLinks.length) {
      let currentId = headings[0].id;
      headings.forEach((heading) => {
        if (heading.getBoundingClientRect().top <= 150) currentId = heading.id;
      });
      if (window.scrollY + vh >= document.documentElement.scrollHeight - 4) {
        currentId = headings[headings.length - 1].id;
      }
      tocLinks.forEach((link) => {
        link.classList.toggle("is-active", link.getAttribute("href") === "#" + currentId);
      });
    }
  }

  function onScroll() {
    if (!ticking) {
      ticking = true;
      window.requestAnimationFrame(updateScrollState);
    }
  }
  updateScrollState();
  window.addEventListener("scroll", onScroll, { passive: true });
  window.addEventListener("resize", onScroll);

  /* ---------- Share ---------- */
  const toast = $("[data-toast]");
  let toastTimer = null;
  function showToast(message) {
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add("is-visible");
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(() => toast.classList.remove("is-visible"), 2400);
  }

  function fallbackCopy(text) {
    const area = document.createElement("textarea");
    area.value = text;
    area.setAttribute("readonly", "");
    area.style.position = "fixed";
    area.style.opacity = "0";
    document.body.appendChild(area);
    area.select();
    try {
      document.execCommand("copy");
    } catch (err) {
      /* noop */
    }
    area.remove();
  }

  const pageUrl = window.location.href.split("#")[0];
  const copyBtn = $('[data-share="copy"]');
  if (copyBtn) {
    copyBtn.addEventListener("click", () => {
      if (navigator.clipboard && window.isSecureContext) {
        navigator.clipboard.writeText(pageUrl).then(
          () => showToast("Link copied to clipboard"),
          () => {
            fallbackCopy(pageUrl);
            showToast("Link copied to clipboard");
          }
        );
      } else {
        fallbackCopy(pageUrl);
        showToast("Link copied to clipboard");
      }
    });
  }
  const linkedIn = $('[data-share="linkedin"]');
  if (linkedIn) {
    linkedIn.href =
      "https://www.linkedin.com/sharing/share-offsite/?url=" + encodeURIComponent(pageUrl);
  }
  const xShare = $('[data-share="x"]');
  if (xShare) {
    xShare.href =
      "https://twitter.com/intent/tweet?text=" +
      encodeURIComponent(post.title + " — Bizzarity Journal") +
      "&url=" +
      encodeURIComponent(pageUrl);
  }
})();
