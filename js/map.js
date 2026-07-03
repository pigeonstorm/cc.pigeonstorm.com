/* KiteCC map overlay.
   The base image (images/cc-map-base.png, 1200x750) is a clean Corpus Christi map.
   We position crisp DOM pins + labels over it for ONLY the currently filtered spots,
   so labels stay readable (real HTML text, not baked into the pixelated raster) and
   the map reflects the active filter. Coordinates are percentages of the base image,
   derived from the same Leaflet projection used to capture the map.
   Exposes window.KCMap = { build, setSpots, setActive }. */
(function (global) {
  "use strict";

  var U = global.KCUtil;
  var BASE_W = 1200, BASE_H = 750;

  // Pixel coords (at 1200x750) of each spot on the base map -> stored as percentages.
  var XY = {
    "wildcat-park": [455, 172],
    "north-beach": [372, 255],
    "mcgee-beach": [360, 311],
    "oleander-cole-park": [369, 364],
    "am-beach": [451, 440],
    "oso-bay": [475, 471],
    "nas-corpus-christi": [509, 469],
    "grassy-point-carpets": [355, 242],
    "brozil": [390, 226],
    "packery-channel": [585, 565],
    "south-packery": [604, 579],
    "jp-luby": [602, 562],
    "fish-pass": [674, 514],
    "tanks": [495, 547],
    "port-aransas": [840, 237],
    "sunset-lake": [465, 201]
  };

  var state = { overlay: null, onPick: null, markers: {} };

  function build(overlayId, onPick) {
    state.overlay = document.getElementById(overlayId);
    state.onPick = onPick;
  }

  // Render pins for the given (filtered) spots only.
  function setSpots(spots) {
    if (!state.overlay) return;
    state.overlay.innerHTML = "";
    state.markers = {};
    (spots || []).forEach(function (spot) {
      var xy = XY[spot.id];
      if (!xy) return;
      var left = (xy[0] / BASE_W) * 100;
      var top = (xy[1] / BASE_H) * 100;

      var pin = U.el("button", "mapo__pin");
      pin.style.left = left + "%";
      pin.style.top = top + "%";
      pin.setAttribute("data-id", spot.id);
      pin.setAttribute("aria-label", spot.name);

      var dot = U.el("span", "mapo__dot");
      var label = U.el("span", "mapo__label", spot.name);
      // Flip the label to the left when the pin is near the right edge.
      if (left > 70) pin.classList.add("mapo__pin--left");
      pin.appendChild(dot);
      pin.appendChild(label);

      pin.addEventListener("click", function () { if (state.onPick) state.onPick(spot.id); });
      state.overlay.appendChild(pin);
      state.markers[spot.id] = pin;
    });
  }

  // Highlight the active spot's pin.
  function setActive(spotId) {
    Object.keys(state.markers).forEach(function (id) {
      state.markers[id].classList.toggle("is-active", id === spotId);
    });
  }

  global.KCMap = { build: build, setSpots: setSpots, setActive: setActive };
})(window);
