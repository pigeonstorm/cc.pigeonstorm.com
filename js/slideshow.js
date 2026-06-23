/* KiteCC carousel.
   Owns slide DOM, auto-rotation, pause/resume, manual nav, thumbnails.
   Driven by setSpots(filteredSpots): rebuilds slides and resets to index 0.
   Rotation pauses on hover and on manual nav, resuming after RESUME_DELAY of inactivity.
   onChange(index, spot) fires whenever the active slide changes so the details
   panel can re-render. */
(function (global) {
  "use strict";

  var U = global.KCUtil;
  var RESUME_DELAY = 10000; // ms of inactivity before auto-resume after manual interaction

  function Carousel(opts) {
    this.slidesEl = opts.slidesEl;
    this.thumbsEl = opts.thumbsEl;
    this.prevBtn = opts.prevBtn;
    this.nextBtn = opts.nextBtn;
    this.playPauseBtn = opts.playPauseBtn;
    this.positionEl = opts.positionEl;
    this.noMatchEl = opts.noMatchEl;
    this.onChange = opts.onChange || function () {};
    this.intervalMs = opts.intervalMs || 5000;

    this.spots = [];
    this.index = 0;
    this.timer = null;
    this.resumeTimer = null;
    this.playing = true;

    this._bind();
  }

  Carousel.prototype._bind = function () {
    var self = this;
    this.prevBtn.addEventListener("click", function () { self._manual(function () { self.prev(); }); });
    this.nextBtn.addEventListener("click", function () { self._manual(function () { self.next(); }); });
    this.playPauseBtn.addEventListener("click", function () { self.togglePlay(); });

    var main = this.slidesEl.parentNode;
    main.addEventListener("mouseenter", function () { self._pauseTimerOnly(); });
    main.addEventListener("mouseleave", function () { if (self.playing) self._startTimer(); });
  };

  Carousel.prototype.setInterval = function (ms) {
    this.intervalMs = ms;
    if (this.playing) this._startTimer();
  };

  // Replace the displayed spots; rebuild slides + thumbnails, reset to first.
  Carousel.prototype.setSpots = function (spots) {
    this.spots = spots || [];
    this.index = 0;
    this._render();
    if (!this.spots.length) {
      this._showNoMatch(true);
      this._stopTimer();
      this._updatePosition();
      this.onChange(-1, null);
      return;
    }
    this._showNoMatch(false);
    this._activate(0);
    if (this.playing) this._startTimer();
  };

  Carousel.prototype._showNoMatch = function (show) {
    this.noMatchEl.style.display = show ? "flex" : "none";
    this.slidesEl.style.display = show ? "none" : "block";
    var disabled = show || this.spots.length <= 1;
    this.prevBtn.disabled = disabled;
    this.nextBtn.disabled = disabled;
    this.prevBtn.style.display = show ? "none" : "";
    this.nextBtn.style.display = show ? "none" : "";
    this.thumbsEl.style.display = show ? "none" : "flex";
  };

  Carousel.prototype._render = function () {
    var self = this;
    this.slidesEl.innerHTML = "";
    this.thumbsEl.innerHTML = "";
    this.spots.forEach(function (spot, i) {
      var slide = U.el("div", "carousel__slide");
      slide.setAttribute("data-index", String(i));
      var img = U.el("div", "carousel__slide-image");
      var photo = spot.images && spot.images[0];
      if (photo) {
        img.style.background =
          "linear-gradient(135deg, oklch(0.62 0.22 285 / 0.22), oklch(0.81 0.14 200 / 0.18)), " +
          "url(\"" + photo + "\") center / cover no-repeat";
      }
      var content = U.el("div", "carousel__slide-content");
      content.appendChild(U.el("div", "carousel__slide-name", spot.name));
      content.appendChild(U.el("div", "carousel__slide-location", spot.location));
      slide.appendChild(img);
      slide.appendChild(content);
      self.slidesEl.appendChild(slide);

      var thumb = U.el("div", "carousel__thumbnail");
      thumb.appendChild(U.el("span", "carousel__thumbnail-label", spot.name));
      thumb.setAttribute("data-index", String(i));
      if (photo) thumb.style.background = "url(\"" + photo + "\") center / cover no-repeat";
      thumb.addEventListener("click", function () {
        self._manual(function () { self.goTo(i); });
      });
      self.thumbsEl.appendChild(thumb);
    });
  };

  Carousel.prototype._activate = function (i) {
    var slides = U.$all(".carousel__slide", this.slidesEl);
    var thumbs = U.$all(".carousel__thumbnail", this.thumbsEl);
    slides.forEach(function (s, idx) {
      if (idx === i) s.classList.add("active"); else s.classList.remove("active");
    });
    thumbs.forEach(function (t, idx) {
      if (idx === i) t.classList.add("active"); else t.classList.remove("active");
    });
    this.index = i;
    this._updatePosition();
    this.onChange(i, this.spots[i]);
    if (thumbs[i] && thumbs[i].scrollIntoView) {
      thumbs[i].scrollIntoView({ block: "nearest", inline: "center", behavior: "smooth" });
    }
  };

  Carousel.prototype._updatePosition = function () {
    var total = this.spots.length;
    this.positionEl.textContent = total ? (this.index + 1) + " / " + total : "0 / 0";
  };

  Carousel.prototype.next = function () {
    if (!this.spots.length) return;
    this._activate((this.index + 1) % this.spots.length);
  };

  Carousel.prototype.prev = function () {
    if (!this.spots.length) return;
    this._activate((this.index - 1 + this.spots.length) % this.spots.length);
  };

  Carousel.prototype.goTo = function (i) {
    if (i < 0 || i >= this.spots.length) return;
    this._activate(i);
  };

  Carousel.prototype._startTimer = function () {
    var self = this;
    this._stopTimer();
    if (this.spots.length <= 1) return; // nothing to rotate
    this.timer = global.setInterval(function () { self.next(); }, this.intervalMs);
  };

  Carousel.prototype._stopTimer = function () {
    if (this.timer) { global.clearInterval(this.timer); this.timer = null; }
  };

  // Pause the rotation timer without changing the user's play/pause intent (used for hover).
  Carousel.prototype._pauseTimerOnly = function () {
    this._stopTimer();
  };

  // A manual interaction: run the action, stop auto-rotation, then schedule a resume.
  Carousel.prototype._manual = function (action) {
    action();
    this._stopTimer();
    if (this.resumeTimer) global.clearTimeout(this.resumeTimer);
    var self = this;
    if (this.playing) {
      this.resumeTimer = global.setTimeout(function () { self._startTimer(); }, RESUME_DELAY);
    }
  };

  Carousel.prototype.togglePlay = function () {
    this.playing = !this.playing;
    this.playPauseBtn.textContent = this.playing ? "\u23F8" : "\u25B6";
    this.playPauseBtn.setAttribute("aria-label", this.playing ? "Pause carousel" : "Play carousel");
    if (this.playing) this._startTimer(); else this._stopTimer();
  };

  Carousel.prototype.pause = function () {
    if (this.playing) this.togglePlay();
  };

  Carousel.prototype.play = function () {
    if (!this.playing) this.togglePlay();
  };

  global.KCCarousel = Carousel;
})(window);
