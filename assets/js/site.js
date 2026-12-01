/* Shared behavior for every CoFold Summit year page.
   Loaded at the end of <body>, after the Bootstrap bundle. */

/* ── Countdown ──────────────────────────────────────────
   Any element with data-countdown="YYYY-MM-DD" shows the number of days left
   until that date (in the visitor's local time). On the day itself it shows 0,
   and the matching label (data-countdown-label) switches to "Happening Today". */
(function () {
  document.querySelectorAll('[data-countdown]').forEach(function (el) {
    var parts = el.dataset.countdown.split('-').map(Number);
    var target = new Date(parts[0], parts[1] - 1, parts[2]);
    var now = new Date();
    var today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    var days = Math.round((target - today) / 86400000);

    var label = el.dataset.countdownLabel ? document.getElementById(el.dataset.countdownLabel) : null;
    if (days > 0) {
      el.textContent = days;
      if (label) label.textContent = days === 1 ? 'Day to Go' : 'Days to Go';
    } else if (days === 0) {
      el.textContent = '0';
      if (label) label.textContent = 'Happening Today';
    } else {
      el.textContent = '0';
      if (label) label.textContent = 'Days to Go';
    }
  });
})();

/* ── Person modal ─────────────────────────────────────── */
(function () {
  var modalEl = document.getElementById('personModal');
  if (!modalEl) return;

  // Placeholder ("TBD") cards are skipped: they have no person to show.
  document.querySelectorAll('.speaker-card:not(.speaker-tbd), .chair-card:not(.speaker-tbd)').forEach(function (card) {
    card.addEventListener('click', function (e) {
      if (e.target.closest('a')) return;

      var img    = card.querySelector('img');
      var nameEl = card.querySelector('h5, h6');
      var liEl   = card.querySelector('a[href*="linkedin"]');

      var affLines = [];
      card.querySelectorAll('p.text-muted, small.text-muted').forEach(function (el) {
        var t = el.textContent.trim();
        if (t) affLines.push(t);
      });

      document.getElementById('personModalImg').src = img ? img.src : '';
      document.getElementById('personModalImg').alt = img ? img.alt : '';
      document.getElementById('personModalName').textContent = nameEl ? nameEl.textContent.trim() : '';
      document.getElementById('personModalAffiliation').innerHTML = affLines.join('<br>');

      var liBtn = document.getElementById('personModalLinkedin');
      if (liEl) {
        liBtn.href = liEl.href;
        liBtn.style.display = '';
      } else {
        liBtn.style.display = 'none';
      }

      bootstrap.Modal.getOrCreateInstance(modalEl).show();
    });
  });
})();

/* ── Photo lightbox ───────────────────────────────────── */
(function () {
  var lb = document.getElementById('cfLightbox');
  if (!lb) return;
  var lbImg   = document.getElementById('cfLightboxImg');
  var lbClose = document.getElementById('cfLightboxClose');

  // Tracks which image the lightbox is currently showing, so a slow full-size
  // download can't overwrite a different photo the user opened in the meantime.
  var generation = 0;

  function openLightbox(thumbSrc, fullSrc, alt) {
    var mine = ++generation;

    // Show the already-downloaded thumbnail right away so the lightbox is never
    // blank, then swap in the full-size file once it has finished loading.
    lbImg.src = thumbSrc;
    lbImg.alt = alt || '';
    lb.classList.add('open');

    if (!fullSrc || fullSrc === thumbSrc) return;

    var hi = new Image();
    hi.onload = function () {
      if (mine === generation && lb.classList.contains('open')) lbImg.src = fullSrc;
    };
    // On failure the thumbnail simply stays up rather than leaving an empty modal.
    hi.src = fullSrc;
  }

  function closeLightbox() {
    generation++;
    lb.classList.remove('open');
    lbImg.src = '';
  }

  document.querySelectorAll('.cf-lightbox-trigger').forEach(function (img) {
    img.addEventListener('click', function () {
      openLightbox(this.src, this.dataset.full, this.alt);
    });
    // Warm the full-size file on hover so it is usually cached by click time.
    img.addEventListener('mouseenter', function () {
      if (this.dataset.full) new Image().src = this.dataset.full;
    }, { once: true });
  });

  lbClose.addEventListener('click', function (e) {
    e.stopPropagation();
    closeLightbox();
  });

  lb.addEventListener('click', closeLightbox);
  lbImg.addEventListener('click', function (e) { e.stopPropagation(); });

  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') closeLightbox();
  });
})();
