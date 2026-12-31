(() => {
  const brand = window.HGH_BRAND;
  const categories = window.HGH_CATEGORIES;
  const packages = window.HGH_PACKAGES;
  const page = document.body.dataset.page || "home";

  const params = new URLSearchParams(window.location.search);
  const initialCat = params.get("category");
  const validCat = categories.some((c) => c.id === initialCat) ? initialCat : "all";

  const state = {
    category: validCat,
    sort: "featured",
    activePkg: null,
    activeTab: "overview",
    pax: 4
  };

  const els = {
    header: document.getElementById("siteHeader"),
    mobileMenuBtn: document.getElementById("mobileMenuBtn"),
    mobileNav: document.getElementById("mobileNav"),
    heroParticles: document.getElementById("heroParticles"),
    filterTabs: document.getElementById("filterTabs"),
    sortSelect: document.getElementById("sortSelect"),
    resultCount: document.getElementById("resultCount"),
    packagesGrid: document.getElementById("packagesGrid"),
    inqDest: document.getElementById("inqDest"),
    inquiryForm: document.getElementById("inquiryForm"),
    emailInquiryBtn: document.getElementById("emailInquiryBtn"),
    revTrip: document.getElementById("revTrip"),
    reviewForm: document.getElementById("reviewForm"),
    starPicker: document.getElementById("starPicker"),
    starPickerText: document.getElementById("starPickerText"),
    revRating: document.getElementById("revRating"),
    revPhoto: document.getElementById("revPhoto"),
    revPhotoHint: document.getElementById("revPhotoHint"),
    revPhotoPreview: document.getElementById("revPhotoPreview"),
    revPhotoImg: document.getElementById("revPhotoImg"),
    revPhotoRemove: document.getElementById("revPhotoRemove"),
    revWaBtn: document.getElementById("revWaBtn"),
    reviewToast: document.getElementById("reviewToast"),
    savedReviewsList: document.getElementById("savedReviewsList"),
    ratingSummaryPill: document.getElementById("ratingSummaryPill"),
    summaryStars: document.getElementById("summaryStars"),
    summaryAvg: document.getElementById("summaryAvg"),
    summaryCount: document.getElementById("summaryCount"),
    modal: document.getElementById("packageModal"),
    modalCloseBtn: document.getElementById("modalCloseBtn"),
    modalImg: document.getElementById("modalImg"),
    modalRegion: document.getElementById("modalRegion"),
    modalTitle: document.getElementById("modalTitle"),
    modalChips: document.getElementById("modalChips"),
    modalTabs: document.getElementById("modalTabs"),
    modalBody: document.getElementById("modalBody"),
    paxMinus: document.getElementById("paxMinus"),
    paxPlus: document.getElementById("paxPlus"),
    paxValue: document.getElementById("paxValue"),
    modalTotalPrice: document.getElementById("modalTotalPrice"),
    modalTotalNote: document.getElementById("modalTotalNote"),
    modalWaBtn: document.getElementById("modalWaBtn")
  };

  const waIcon = `
    <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M20.52 3.48A11.86 11.86 0 0012.06 0C5.48 0 .14 5.34.14 11.92c0 2.1.55 4.15 1.6 5.96L0 24l6.3-1.65a11.86 11.86 0 005.76 1.47h.01c6.58 0 11.92-5.34 11.92-11.92 0-3.18-1.24-6.18-3.47-8.42zM12.07 21.8h-.01a9.86 9.86 0 01-5.02-1.38l-.36-.21-3.74.98 1-3.65-.24-.37a9.88 9.88 0 01-1.52-5.25c0-5.46 4.44-9.9 9.9-9.9 2.64 0 5.13 1.03 7 2.9a9.82 9.82 0 012.9 7c0 5.46-4.44 9.88-9.9 9.88zm5.43-7.4c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.16-.17.2-.35.22-.64.07-.3-.15-1.26-.46-2.4-1.48-.89-.79-1.49-1.76-1.66-2.06-.17-.3-.02-.46.13-.6.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.07-.15-.67-1.61-.92-2.2-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.8.37-.27.3-1.04 1.02-1.04 2.48s1.07 2.88 1.22 3.08c.15.2 2.1 3.2 5.08 4.49.71.3 1.26.49 1.69.62.71.23 1.36.2 1.87.12.57-.09 1.76-.72 2.01-1.41.25-.7.25-1.29.17-1.41-.07-.13-.27-.2-.57-.35z"/>
    </svg>`;

  const escapeHtml = (str) =>
    String(str ?? "").replace(/[&<>"']/g, (m) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[m]));

  const formatINR = (num) => "₹" + Number(num).toLocaleString("en-IN");
  const makeWaLink = (text) => `https://wa.me/${brand.phones[0].raw}?text=${encodeURIComponent(text)}`;

  /* ---------- HOME BACKGROUND ANIMATION ---------- */
  function initHomeAnimation() {
    const slides = document.querySelectorAll(".hero-slide");
    if (slides.length > 1) {
      let current = 0;
      setInterval(() => {
        slides[current].classList.remove("active");
        current = (current + 1) % slides.length;
        slides[current].classList.add("active");
      }, 6500);
    }

    if (els.heroParticles) {
      const frag = document.createDocumentFragment();
      for (let i = 0; i < 24; i++) {
        const dot = document.createElement("span");
        dot.className = "particle";
        const size = 2 + Math.random() * 5;
        dot.style.width = `${size}px`;
        dot.style.height = `${size}px`;
        dot.style.left = `${Math.random() * 100}%`;
        dot.style.top = `${Math.random() * 100}%`;
        dot.style.animationDuration = `${8 + Math.random() * 12}s`;
        dot.style.animationDelay = `${-Math.random() * 14}s`;
        frag.appendChild(dot);
      }
      els.heroParticles.appendChild(frag);
    }
  }

  /* ---------- SELECT POPULATORS ---------- */
  function populateSelect(selectEl, firstLabel) {
    if (!selectEl) return;
    selectEl.innerHTML =
      `<option value="${escapeHtml(firstLabel)}">${escapeHtml(firstLabel)}</option>` +
      packages.map((p) => `<option value="${escapeHtml(p.title)}">${escapeHtml(p.title)} (${escapeHtml(p.priceLabel)})</option>`).join("");
  }

  function getInquiryText() {
    const name = document.getElementById("inqName").value.trim() || "Traveler";
    const phone = document.getElementById("inqPhone").value.trim() || "Not provided";
    const dest = els.inqDest.value;
    const pax = document.getElementById("inqPax").value || "4";
    const groupType = document.getElementById("inqGroupType")?.value || "Group";
    const date = document.getElementById("inqDate").value.trim() || "Flexible";
    const pickup = document.getElementById("inqPickup")?.value.trim() || "To be discussed";
    const budget = document.getElementById("inqBudget")?.value.trim() || "Flexible";
    const notes = document.getElementById("inqNotes").value.trim() || "None";
    return `Hi Heaven Gates Holidays!\nCustom Trip Plan Request:\n• Name: ${name}\n• Phone: ${phone}\n• Destination: ${dest}\n• Trip Type: ${groupType}\n• Travelers: ${pax}\n• Preferred Dates: ${date}\n• Pickup City: ${pickup}\n• Budget/Person: ${budget}\n• Requests: ${notes}`;
  }

  /* ---------- DESTINATIONS PAGE ---------- */
  function renderTabs() {
    if (!els.filterTabs) return;
    els.filterTabs.innerHTML = categories
      .map(
        (c) => `
      <button type="button" class="filter-tab ${state.category === c.id ? "active" : ""}" data-cat="${c.id}" role="tab" aria-selected="${state.category === c.id}">
        ${escapeHtml(c.label)}
      </button>`
      )
      .join("");

    els.filterTabs.querySelectorAll(".filter-tab").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.category = btn.dataset.cat;
        renderTabs();
        renderPackages();
      });
    });
  }

  function getFilteredPackages() {
    let list = packages.filter((p) => state.category === "all" || p.category === state.category);
    if (state.sort === "price-asc") {
      list = [...list].sort((a, b) => (a.price ?? 999999) - (b.price ?? 999999));
    } else if (state.sort === "price-desc") {
      list = [...list].sort((a, b) => (b.price ?? -1) - (a.price ?? -1));
    } else {
      list = [...list].sort((a, b) => Number(b.featured) - Number(a.featured));
    }
    return list;
  }

  function renderPackages() {
    if (!els.packagesGrid) return;
    const list = getFilteredPackages();
    if (els.resultCount) {
      els.resultCount.textContent = `${list.length} ${list.length === 1 ? "destination" : "destinations"}`;
    }

    els.packagesGrid.innerHTML = list
      .map((p) => {
        const waMsg = `Hi Heaven Gates Holidays! I'm interested in the *${p.title}* (${p.duration}, ${p.price ? p.priceLabel + "/person" : "Price on Request"}). Please share availability and booking details.`;
        return `
        <article class="package-card" data-pkg="${p.id}">
          <div class="card-media">
            <img src="${p.image}" alt="${escapeHtml(p.title)}" loading="lazy" />
            <span class="card-badge">${escapeHtml(p.badge)}</span>
            <span class="card-duration">${escapeHtml(p.duration)}</span>
          </div>
          <div class="card-body">
            <div class="card-region">${escapeHtml(p.region)}</div>
            <h3 class="card-title">${escapeHtml(p.title)}</h3>
            <p class="card-tagline">${escapeHtml(p.tagline)}</p>
            <div class="card-meta">
              <span>${escapeHtml(p.minPax)}</span>
              ${p.itinerary.length ? `<span>· ${p.itinerary.length}-Day Plan</span>` : ""}
            </div>
            <div class="card-footer">
              <div class="price-block">
                ${p.pricePrefix ? `<span class="price-prefix">${escapeHtml(p.pricePrefix)}</span>` : ""}
                <span class="price-value">${escapeHtml(p.priceLabel)}</span>
                <span class="price-note">${p.price ? "per person" : "custom quote"}</span>
              </div>
              <div class="card-actions">
                <a class="btn-icon-wa" href="${makeWaLink(waMsg)}" target="_blank" rel="noopener" aria-label="Inquire on WhatsApp about ${escapeHtml(p.title)}" data-stop-card="1">
                  ${waIcon}
                </a>
                <button type="button" class="btn btn-navy btn-card">View Details</button>
              </div>
            </div>
          </div>
        </article>`;
      })
      .join("");

    els.packagesGrid.querySelectorAll(".package-card").forEach((card) => {
      card.addEventListener("click", (e) => {
        if (e.target.closest("[data-stop-card]")) return;
        openModal(card.dataset.pkg);
      });
    });
  }

  /* ---------- MODAL ---------- */
  function openModal(pkgId) {
    if (!els.modal) return;
    const pkg = packages.find((p) => p.id === pkgId);
    if (!pkg) return;

    state.activePkg = pkg;
    state.activeTab = "overview";
    state.pax = 4;

    els.modalImg.src = pkg.image;
    els.modalImg.alt = pkg.title;
    els.modalRegion.textContent = pkg.region;
    els.modalTitle.textContent = pkg.title;
    els.modalChips.innerHTML = [pkg.duration, pkg.minPax, pkg.pickup]
      .filter(Boolean)
      .map((c) => `<span class="modal-chip">${escapeHtml(c)}</span>`)
      .join("");

    renderModalTabs();
    renderModalBody();
    updateModalTotal();

    els.modal.classList.add("open");
    document.body.style.overflow = "hidden";
  }

  function closeModal() {
    if (!els.modal) return;
    els.modal.classList.remove("open");
    document.body.style.overflow = "";
    state.activePkg = null;
  }

  function renderModalTabs() {
    const pkg = state.activePkg;
    const tabs = [{ id: "overview", label: "Overview & Highlights" }];
    if (pkg.itinerary.length) tabs.push({ id: "itinerary", label: `Itinerary (${pkg.itinerary.length} Days)` });
    tabs.push({ id: "includes", label: "Inclusions & Notes" });
    if (pkg.flyers.length) tabs.push({ id: "flyers", label: `Official Flyers (${pkg.flyers.length})` });

    els.modalTabs.innerHTML = tabs
      .map(
        (t) =>
          `<button type="button" class="modal-tab ${state.activeTab === t.id ? "active" : ""}" data-tab="${t.id}">${escapeHtml(t.label)}</button>`
      )
      .join("");

    els.modalTabs.querySelectorAll(".modal-tab").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.activeTab = btn.dataset.tab;
        renderModalTabs();
        renderModalBody();
      });
    });
  }

  function renderModalBody() {
    const pkg = state.activePkg;
    if (!pkg) return;

    const seasonalHtml = pkg.seasonalNote
      ? `<div class="seasonal-banner">Seasonal Offer: ${escapeHtml(pkg.seasonalNote)}</div>`
      : "";

    if (state.activeTab === "overview") {
      els.modalBody.innerHTML = `
        ${seasonalHtml}
        <p style="font-size:0.98rem;color:#334155;margin-top:0;">${escapeHtml(pkg.tagline)}</p>
        <h4 style="margin:20px 0 12px;color:#0a203e;">Package Highlights</h4>
        <ul class="check-list include">${pkg.highlights.map((h) => `<li>${escapeHtml(h)}</li>`).join("")}</ul>
      `;
    } else if (state.activeTab === "itinerary") {
      els.modalBody.innerHTML = `
        ${seasonalHtml}
        <div class="itinerary-timeline">
          ${pkg.itinerary
            .map(
              (d) => `
            <div class="day-card">
              <div class="day-card-head">
                <span class="day-pill">${escapeHtml(d.day)}</span>
                <h4>${escapeHtml(d.title)}</h4>
              </div>
              <ul>${d.details.map((x) => `<li>${escapeHtml(x)}</li>`).join("")}</ul>
            </div>`
            )
            .join("")}
        </div>
      `;
    } else if (state.activeTab === "includes") {
      els.modalBody.innerHTML = `
        ${seasonalHtml}
        <div class="two-col">
          <div>
            <h4>Included</h4>
            <ul class="check-list include">${pkg.includes.map((i) => `<li>${escapeHtml(i)}</li>`).join("")}</ul>
          </div>
          <div>
            <h4>Excluded / Extra Charges</h4>
            <ul class="check-list exclude">${pkg.excludes.map((e) => `<li>${escapeHtml(e)}</li>`).join("")}</ul>
          </div>
        </div>
        <p style="margin:20px 0 0;font-size:0.8rem;color:#64748b;">
          Note: Sightseeing and adventure activities are subject to weather, local regulations, and availability.
        </p>
      `;
    } else if (state.activeTab === "flyers") {
      els.modalBody.innerHTML = `
        <p style="margin:0 0 14px;font-size:0.86rem;color:#526071;">Click any official flyer to open full resolution in a new tab.</p>
        <div class="flyer-grid">
          ${pkg.flyers
            .map(
              (f, idx) => `
            <a class="flyer-thumb" href="${f}" target="_blank" rel="noopener">
              <img src="${f}" alt="${escapeHtml(pkg.title)} official flyer ${idx + 1}" loading="lazy" />
            </a>`
            )
            .join("")}
        </div>
      `;
    }
  }

  function updateModalTotal() {
    const pkg = state.activePkg;
    if (!pkg) return;
    els.paxValue.textContent = String(state.pax);
    if (pkg.price) {
      els.modalTotalPrice.textContent = formatINR(pkg.price * state.pax);
      els.modalTotalNote.textContent = `Est. for ${state.pax} ${state.pax === 1 ? "traveler" : "travelers"} (${pkg.priceLabel}/person)`;
    } else {
      els.modalTotalPrice.textContent = "Price on Request";
      els.modalTotalNote.textContent = `Custom quote for ${state.pax} ${state.pax === 1 ? "traveler" : "travelers"}`;
    }

    const msg = `Hi Heaven Gates Holidays! I'd like to book:\n• Package: ${pkg.title}\n• Duration: ${pkg.duration}\n• Travelers: ${state.pax}\n• Est. Budget: ${pkg.price ? formatINR(pkg.price * state.pax) : "Custom quote"}\nPlease share available dates and next steps.`;
    els.modalWaBtn.href = makeWaLink(msg);
  }

  /* ---------- COMMON EVENTS ---------- */
  if (els.mobileMenuBtn && els.mobileNav) {
    els.mobileMenuBtn.addEventListener("click", () => els.mobileNav.classList.toggle("open"));
    els.mobileNav.querySelectorAll("a").forEach((a) => {
      a.addEventListener("click", () => els.mobileNav.classList.remove("open"));
    });
  }

  if (els.sortSelect) {
    els.sortSelect.addEventListener("change", () => {
      state.sort = els.sortSelect.value;
      renderPackages();
    });
  }

  if (els.modal) {
    els.modalCloseBtn.addEventListener("click", closeModal);
    els.modal.addEventListener("click", (e) => {
      if (e.target === els.modal) closeModal();
    });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && els.modal.classList.contains("open")) closeModal();
    });
    els.paxMinus.addEventListener("click", () => {
      state.pax = Math.max(1, state.pax - 1);
      updateModalTotal();
    });
    els.paxPlus.addEventListener("click", () => {
      state.pax = Math.min(100, state.pax + 1);
      updateModalTotal();
    });
  }

  if (els.inquiryForm) {
    els.inquiryForm.addEventListener("submit", (e) => {
      e.preventDefault();
      window.open(makeWaLink(getInquiryText()), "_blank", "noopener");
    });
  }

  if (els.emailInquiryBtn) {
    els.emailInquiryBtn.addEventListener("click", () => {
      const subject = encodeURIComponent(`Trip Inquiry — ${els.inqDest.value}`);
      const body = encodeURIComponent(getInquiryText());
      window.location.href = `mailto:${brand.email}?subject=${subject}&body=${body}`;
    });
  }

  /* ---------- REVIEWS PAGE (1-5 STAR PICKER + PHOTO UPLOAD + LOCAL SAVE) ---------- */
  const REVIEWS_KEY = "hgh_traveler_reviews_v1";
  const RATING_LABELS = {
    0: "Tap a star to rate",
    1: "1 / 5 — Poor",
    2: "2 / 5 — Fair",
    3: "3 / 5 — Good",
    4: "4 / 5 — Great",
    5: "5 / 5 — Amazing!"
  };
  let pendingReviewPhoto = "";

  function loadReviews() {
    try {
      const raw = localStorage.getItem(REVIEWS_KEY);
      const parsed = raw ? JSON.parse(raw) : [];
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  }

  function saveReviews(list) {
    try {
      localStorage.setItem(REVIEWS_KEY, JSON.stringify(list));
      return true;
    } catch {
      return false;
    }
  }

  function renderStarsHtml(rating) {
    let out = "";
    for (let i = 1; i <= 5; i++) {
      out += i <= rating ? "★" : `<span class="star-dim">★</span>`;
    }
    return out;
  }

  function setStarRating(value) {
    const num = Math.min(5, Math.max(0, Number(value) || 0));
    if (els.revRating) els.revRating.value = String(num);
    if (els.starPickerText) els.starPickerText.textContent = RATING_LABELS[num];
    if (!els.starPicker) return;
    els.starPicker.querySelectorAll(".star-btn").forEach((btn) => {
      const v = Number(btn.dataset.value);
      btn.classList.toggle("active", num > 0 && v <= num);
      btn.classList.remove("hover");
      btn.setAttribute("aria-checked", num > 0 && v === num ? "true" : "false");
    });
  }

  function initStarPicker() {
    if (!els.starPicker) return;
    const btns = [...els.starPicker.querySelectorAll(".star-btn")];
    btns.forEach((btn) => {
      const val = Number(btn.dataset.value);
      btn.addEventListener("mouseenter", () => {
        btns.forEach((b) => {
          const bv = Number(b.dataset.value);
          b.classList.toggle("hover", bv <= val);
        });
        if (els.starPickerText) els.starPickerText.textContent = RATING_LABELS[val];
      });
      btn.addEventListener("click", () => setStarRating(val));
      btn.addEventListener("keydown", (e) => {
        const cur = Number(els.revRating.value) || 0;
        if (e.key === "ArrowRight" || e.key === "ArrowUp") {
          e.preventDefault();
          const next = Math.min(5, cur + 1);
          setStarRating(next);
          btns[next - 1]?.focus();
        } else if (e.key === "ArrowLeft" || e.key === "ArrowDown") {
          e.preventDefault();
          const prev = Math.max(1, cur - 1);
          setStarRating(prev);
          btns[prev - 1]?.focus();
        }
      });
    });

    els.starPicker.addEventListener("mouseleave", () => {
      setStarRating(els.revRating ? els.revRating.value : 0);
    });
    // Default: all stars turned OFF until the visitor selects one
    setStarRating(0);
  }

  function compressImageFile(file) {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onerror = () => reject(new Error("Could not read image"));
      reader.onload = () => {
        const img = new Image();
        img.onerror = () => reject(new Error("Invalid image"));
        img.onload = () => {
          const maxW = 900;
          const scale = img.width > maxW ? maxW / img.width : 1;
          const canvas = document.createElement("canvas");
          canvas.width = Math.round(img.width * scale);
          canvas.height = Math.round(img.height * scale);
          const ctx = canvas.getContext("2d");
          ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
          resolve(canvas.toDataURL("image/jpeg", 0.75));
        };
        img.src = reader.result;
      };
      reader.readAsDataURL(file);
    });
  }

  function clearReviewPhoto() {
    pendingReviewPhoto = "";
    if (els.revPhoto) els.revPhoto.value = "";
    if (els.revPhotoPreview) els.revPhotoPreview.hidden = true;
    if (els.revPhotoImg) els.revPhotoImg.src = "";
    if (els.revPhotoHint) els.revPhotoHint.textContent = "JPG, PNG or WebP — share your best trip moment";
  }

  function initPhotoUpload() {
    if (!els.revPhoto) return;
    els.revPhoto.addEventListener("change", async () => {
      const file = els.revPhoto.files?.[0];
      if (!file) {
        clearReviewPhoto();
        return;
      }
      if (!file.type.startsWith("image/")) {
        showReviewToast("Please choose a valid image file (JPG, PNG, or WebP).", true);
        clearReviewPhoto();
        return;
      }
      try {
        pendingReviewPhoto = await compressImageFile(file);
        if (els.revPhotoImg) els.revPhotoImg.src = pendingReviewPhoto;
        if (els.revPhotoPreview) els.revPhotoPreview.hidden = false;
        if (els.revPhotoHint) els.revPhotoHint.textContent = file.name;
      } catch {
        showReviewToast("Could not load that image. Please try another photo.", true);
        clearReviewPhoto();
      }
    });

    if (els.revPhotoRemove) {
      els.revPhotoRemove.addEventListener("click", clearReviewPhoto);
    }
  }

  function renderSavedReviews() {
    if (!els.savedReviewsList) return;
    const list = loadReviews();

    if (els.ratingSummaryPill) {
      if (list.length > 0) {
        const avg = list.reduce((s, r) => s + Number(r.rating || 5), 0) / list.length;
        els.ratingSummaryPill.hidden = false;
        els.summaryAvg.textContent = avg.toFixed(1);
        els.summaryStars.innerHTML = renderStarsHtml(Math.round(avg));
        els.summaryCount.textContent = `(${list.length} ${list.length === 1 ? "review" : "reviews"})`;
      } else {
        els.ratingSummaryPill.hidden = true;
      }
    }

    if (!list.length) {
      els.savedReviewsList.innerHTML = `
        <div class="reviews-empty">
          <h4>Be the First to Leave a Review</h4>
          <p style="margin:0;font-size:0.9rem;">Light up 1 to 5 stars, add a trip photo if you like, and click <strong>Submit &amp; Save Review</strong> to display it right here.</p>
        </div>`;
      return;
    }

    els.savedReviewsList.innerHTML = list
      .map(
        (r) => `
      <article class="review-card">
        <div class="review-card-top">
          <div>
            <span class="review-card-stars" aria-label="${r.rating} out of 5 stars">${renderStarsHtml(r.rating)}</span>
            <span class="review-rating-badge">${r.rating} / 5</span>
          </div>
          <button type="button" class="review-delete-btn" data-del-review="${escapeHtml(r.id)}" aria-label="Remove review">Delete</button>
        </div>
        <p class="review-card-body">${escapeHtml(r.text)}</p>
        ${
          r.photo
            ? `<a class="review-card-photo" href="${r.photo}" target="_blank" rel="noopener"><img src="${r.photo}" alt="Trip photo shared by ${escapeHtml(r.name)}" loading="lazy" /></a>`
            : ""
        }
        <div class="review-card-meta">
          <div class="review-card-author">
            <strong>${escapeHtml(r.name)}</strong>
            <span>${escapeHtml(r.travelDate || "Verified Traveler")}${r.createdAt ? " · Posted " + escapeHtml(r.createdAt) : ""}</span>
          </div>
          <span class="review-trip-chip">${escapeHtml(r.trip)}</span>
        </div>
      </article>`
      )
      .join("");

    els.savedReviewsList.querySelectorAll("[data-del-review]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const next = loadReviews().filter((item) => item.id !== btn.dataset.delReview);
        saveReviews(next);
        renderSavedReviews();
      });
    });
  }

  function showReviewToast(message, isError = false) {
    if (!els.reviewToast) return;
    els.reviewToast.textContent = message;
    els.reviewToast.classList.toggle("error", isError);
    els.reviewToast.hidden = false;
    clearTimeout(showReviewToast._t);
    showReviewToast._t = setTimeout(() => {
      els.reviewToast.hidden = true;
    }, 4500);
  }

  function buildReviewWhatsAppText() {
    const name = document.getElementById("revName").value.trim() || "Traveler";
    const trip = els.revTrip ? els.revTrip.value : "Holiday Trip";
    const rating = Number(els.revRating?.value || 0);
    const date = document.getElementById("revDate").value.trim() || "Recent";
    const text = document.getElementById("revText").value.trim() || "Had a wonderful trip!";
    return `Hi Heaven Gates Holidays! Here is my trip review:\n• Name/Group: ${name}\n• Trip: ${trip}\n• Travel Month: ${date}\n• Rating: ${rating > 0 ? rating + " / 5 Stars" : "Not rated"}\n• Review: ${text}`;
  }

  if (els.reviewForm) {
    els.reviewForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const rating = Number(els.revRating?.value || 0);
      if (rating < 1 || rating > 5) {
        showReviewToast("Please tap 1 to 5 stars to rate your trip before submitting.", true);
        return;
      }
      const name = document.getElementById("revName").value.trim();
      const text = document.getElementById("revText").value.trim();
      if (!name || !text) return;

      const trip = els.revTrip ? els.revTrip.value : "Holiday Trip";
      const travelDate = document.getElementById("revDate").value.trim();
      const nowLabel = new Date().toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" });

      const newReview = {
        id: "rev_" + Date.now() + "_" + Math.random().toString(36).slice(2, 6),
        name,
        trip,
        rating,
        travelDate,
        text,
        photo: pendingReviewPhoto || "",
        createdAt: nowLabel
      };

      const updated = [newReview, ...loadReviews()];
      if (!saveReviews(updated)) {
        showReviewToast("Storage is full — please try removing an old photo or posting without a photo.", true);
        return;
      }
      renderSavedReviews();
      els.reviewForm.reset();
      clearReviewPhoto();
      setStarRating(0);
      showReviewToast(`Thank you, ${name}! Your ${rating}-star review has been saved on this page.`);
    });
  }

  if (els.revWaBtn) {
    els.revWaBtn.addEventListener("click", () => {
      window.open(makeWaLink(buildReviewWhatsAppText()), "_blank", "noopener");
    });
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 }
  );
  document.querySelectorAll(".reveal").forEach((el) => observer.observe(el));

  /* ---------- INIT ---------- */
  if (page === "home") {
    initHomeAnimation();
  } else if (page === "destinations") {
    renderTabs();
    renderPackages();
    const pkgParam = params.get("pkg");
    if (pkgParam && packages.some((p) => p.id === pkgParam)) {
      openModal(pkgParam);
    }
  } else if (page === "custom-plan" || page === "contact") {
    populateSelect(els.inqDest, "Custom / Help Me Choose");
  } else if (page === "reviews") {
    populateSelect(els.revTrip, "Other / Custom Trip");
    initStarPicker();
    initPhotoUpload();
    renderSavedReviews();
  }
})();
