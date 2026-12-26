/* Bizzarity Journal — archive filtering + search */
(function () {
  "use strict";

  const posts = window.BIZZARITY_POSTS || [];
  const UI = window.BizzarityUI || {};
  const featuredWrap = document.querySelector("[data-featured-post]");
  const grid = document.querySelector("[data-post-grid]");
  const filterGroup = document.querySelector("[data-filter-group]");
  const searchInput = document.querySelector("[data-search]");
  const countEl = document.querySelector("[data-result-count]");
  const emptyEl = document.querySelector("[data-empty-state]");
  const clearBtn = document.querySelector("[data-clear-filters]");

  if (!grid || !filterGroup) return;

  const arrow = '<svg class="icon" aria-hidden="true"><use href="#i-arrow"/></svg>';
  const categories = [{ label: "All", slug: "all" }];
  posts.forEach((post) => {
    if (!categories.some((c) => c.slug === post.categorySlug)) {
      categories.push({ label: post.category, slug: post.categorySlug });
    }
  });

  const state = { category: "all", query: "" };

  /* ---------- Build filter pills ---------- */
  filterGroup.innerHTML = categories
    .map(
      (cat) =>
        '<button class="filter-pill" type="button" data-filter="' +
        cat.slug +
        '" aria-pressed="' +
        (cat.slug === "all" ? "true" : "false") +
        '">' +
        cat.label +
        "</button>"
    )
    .join("");

  filterGroup.addEventListener("click", (event) => {
    const btn = event.target.closest("[data-filter]");
    if (!btn) return;
    state.category = btn.dataset.filter;
    Array.from(filterGroup.children).forEach((el) => {
      el.classList.toggle("is-active", el === btn);
      el.setAttribute("aria-pressed", String(el === btn));
    });
    render();
  });

  /* ---------- Search ---------- */
  let searchTimer = null;
  if (searchInput) {
    searchInput.addEventListener("input", () => {
      window.clearTimeout(searchTimer);
      searchTimer = window.setTimeout(() => {
        state.query = searchInput.value.trim();
        render();
      }, 110);
    });
  }

  if (clearBtn) {
    clearBtn.addEventListener("click", () => {
      state.category = "all";
      state.query = "";
      if (searchInput) searchInput.value = "";
      Array.from(filterGroup.children).forEach((el) => {
        const isAll = el.dataset.filter === "all";
        el.classList.toggle("is-active", isAll);
        el.setAttribute("aria-pressed", String(isAll));
      });
      render();
      if (searchInput) searchInput.focus();
    });
  }

  /* ---------- Markup helpers ---------- */
  function authorFor(post) {
    if (UI.authorOf) return UI.authorOf(post);
    return { name: "Bizzarity Studio", role: "The studio", initials: "BZ", color: "#C9F24D" };
  }

  function metaFor(post) {
    if (UI.postMeta) return UI.postMeta(post);
    return (
      '<div class="post-meta"><span class="cat-tag" data-cat="' + post.categorySlug + '">' + post.category + "</span>" +
      '<span class="dot"></span><span>' + post.date + "</span>" +
      '<span class="dot"></span><span>' + post.readTime + "</span></div>"
    );
  }

  function featuredMarkup(post) {
    const author = authorFor(post);
    const url = "article.html?post=" + post.slug;
    return (
      '<article class="featured-post reveal">' +
      '<a class="featured-media" href="' + url + '" aria-label="Read: ' + post.title + '">' +
      '<span class="pill-editor featured-pill">Editor&#39;s pick</span>' +
      '<img src="' + post.cover + '" alt="' + post.coverAlt + '" width="1600" height="1000">' +
      "</a>" +
      '<div class="featured-body">' +
      '<div class="post-meta">' +
      '<span class="cat-tag" data-cat="' + post.categorySlug + '">' + post.category + "</span>" +
      '<span class="dot"></span><span>' + post.date + "</span>" +
      '<span class="dot"></span><span>' + post.readTime + "</span></div>" +
      '<h2><a href="' + url + '">' + post.title + "</a></h2>" +
      "<p>" + post.dek + "</p>" +
      '<div class="featured-foot">' +
      '<div class="author-mini"><span class="author-avatar" aria-hidden="true">' + author.initials + "</span>" +
      "<div><strong>" + author.name + "</strong><span>" + author.role + "</span></div></div>" +
      '<a class="post-link" href="' + url + '">Read the article ' + arrow + "</a>" +
      "</div></div></article>"
    );
  }

  function cardMarkup(post, index) {
    const url = "article.html?post=" + post.slug;
    const delay = (index % 3) * 0.07;
    return (
      '<article class="post-card reveal" style="--delay:' + delay + 's">' +
      '<a class="post-card-media" href="' + url + '" aria-label="Read: ' + post.title + '">' +
      '<img src="' + post.cover + '" alt="' + post.coverAlt + '" loading="lazy" width="1600" height="1000">' +
      "</a>" +
      '<div class="post-card-body">' +
      metaFor(post) +
      '<h3><a href="' + url + '">' + post.title + "</a></h3>" +
      "<p>" + post.dek + "</p>" +
      '<a class="post-link" href="' + url + '">Read the article ' + arrow + "</a>" +
      "</div></article>"
    );
  }

  /* ---------- Render ---------- */
  function render() {
    const q = state.query.toLowerCase();
    const isDefaultView = state.category === "all" && !q;

    const matches = posts.filter((post) => {
      const inCategory = state.category === "all" || post.categorySlug === state.category;
      const haystack = (post.title + " " + post.dek + " " + post.category + " " + post.author).toLowerCase();
      return inCategory && (!q || haystack.includes(q));
    });

    let gridPosts;
    if (isDefaultView && posts.length) {
      const featured = posts[0];
      if (featuredWrap) {
        featuredWrap.innerHTML = featuredMarkup(featured);
        featuredWrap.hidden = false;
        if (UI.observeReveals) UI.observeReveals(featuredWrap);
      }
      gridPosts = matches.filter((post) => post.slug !== featured.slug);
    } else {
      if (featuredWrap) {
        featuredWrap.innerHTML = "";
        featuredWrap.hidden = true;
      }
      gridPosts = matches;
    }

    grid.innerHTML = gridPosts.map(cardMarkup).join("");
    if (UI.observeReveals) UI.observeReveals(grid);

    if (countEl) {
      if (q) {
        countEl.textContent =
          matches.length + (matches.length === 1 ? " result" : " results") + " for “" + state.query + "”";
      } else if (state.category !== "all") {
        const label = (categories.find((c) => c.slug === state.category) || {}).label || state.category;
        countEl.textContent = matches.length + (matches.length === 1 ? " article" : " articles") + " in " + label;
      } else {
        countEl.textContent = "Showing all " + matches.length + " articles";
      }
    }

    if (emptyEl) emptyEl.hidden = matches.length !== 0;
    grid.hidden = matches.length === 0;
  }

  // Make sure "All" starts active
  const allBtn = filterGroup.querySelector('[data-filter="all"]');
  if (allBtn) allBtn.classList.add("is-active");

  render();
})();
