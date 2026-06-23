/* KiteCC app wiring.
   Connects filter controls, spot list, details panel, map, settings, and the wind rose.
   Filter and settings state persist in localStorage (toggleable via the settings panel). */
(function (global) {
  "use strict";

  var U = global.KCUtil;
  var F = global.KCFilters;

  var SPOTS = global.SPOTS || [];

  function init() {
    var settings = U.loadJSON(U.SETTINGS_KEY, { intervalMs: 5000, persist: true });
    var state = settings.persist
      ? U.loadJSON(U.STORAGE_KEY, F.defaultState())
      : F.defaultState();

    var countEl = U.$("#filters-count");
    var detailsEl = U.$("#details-content");

    var listEl = U.$("#spot-list");
    var noMatchEl = U.$("#no-match-message");
    var selectedId = null;

    // Find a spot by display name (used by clickable "Nearby Spots").
    function spotByName(name) {
      return SPOTS.filter(function (s) { return s.name === name; })[0];
    }

    function goToNearby(name) {
      var spot = spotByName(name);
      if (spot) {
        selectSpot(spot);
        var region = U.$("#details-region");
        if (region) region.scrollIntoView({ behavior: "smooth" });
      }
    }

    function selectSpot(spot) {
      selectedId = spot ? spot.id : null;
      renderDetails(detailsEl, spot, goToNearby);
      U.$all(".spotlist__item", listEl).forEach(function (b) {
        b.classList.toggle("is-active", b.getAttribute("data-id") === selectedId);
      });
      if (global.KCMap) global.KCMap.setActive(selectedId);
    }

    function renderList(filtered) {
      listEl.innerHTML = "";
      filtered.forEach(function (spot) {
        var item = U.el("button", "spotlist__item");
        item.setAttribute("data-id", spot.id);
        item.appendChild(U.el("span", "spotlist__name", spot.name));
        item.appendChild(U.el("span", "spotlist__loc", spot.location));
        item.addEventListener("click", function () { selectSpot(spot); });
        listEl.appendChild(item);
      });
    }

    function refresh() {
      var filtered = F.applyFilters(SPOTS, state);
      countEl.textContent = "Showing " + filtered.length + " of " + SPOTS.length + " spots";
      syncRose(state);
      if (settings.persist) U.saveJSON(U.STORAGE_KEY, state);
      if (global.KCMap) global.KCMap.setSpots(filtered);

      var hasMatch = filtered.length > 0;
      noMatchEl.style.display = hasMatch ? "none" : "flex";
      listEl.style.display = hasMatch ? "" : "none";
      detailsEl.style.display = hasMatch ? "" : "none";
      if (!hasMatch) { renderDetails(detailsEl, null); return; }

      renderList(filtered);
      // Keep the current selection if it survives the filter; else pick the first.
      var keep = filtered.filter(function (s) { return s.id === selectedId; })[0];
      selectSpot(keep || filtered[0]);
    }

    buildRose(state, function (dir) {
      state.windDir = F.toggle(state.windDir, dir);
      refresh();
    });
    syncFilterInputs(state);
    bindFilterInputs(state, refresh);
    bindResetButtons(state, refresh);
    bindSettings(settings);
    bindHeroCta();
    if (global.KCMap) global.KCMap.build("map-overlay", function (id) {
      var spot = SPOTS.filter(function (s) { return s.id === id; })[0];
      if (spot) {
        selectSpot(spot);
        var region = U.$("#details-region");
        if (region) region.scrollIntoView({ behavior: "smooth" });
      }
    });

    refresh();
  }

  // Reflect persisted state into the checkboxes on load.
  function syncFilterInputs(state) {
    U.$all(".filters__input").forEach(function (input) {
      var dim = input.getAttribute("data-filter");
      input.checked = state[dim] && state[dim].indexOf(input.value) !== -1;
    });
  }

  function bindFilterInputs(state, refresh) {
    U.$all(".filters__input").forEach(function (input) {
      input.addEventListener("change", function () {
        var dim = input.getAttribute("data-filter");
        state[dim] = F.toggle(state[dim], input.value);
        refresh();
      });
    });
  }

  function bindResetButtons(state, refresh) {
    function reset() {
      var fresh = F.emptyState();
      Object.keys(fresh).forEach(function (k) { state[k] = fresh[k]; });
      U.$all(".filters__input").forEach(function (i) { i.checked = false; });
      refresh();
    }
    // Restore the first-visit defaults (e.g. Beginner + Kitesurf Twintip).
    function restoreDefaults() {
      var def = F.defaultState();
      Object.keys(def).forEach(function (k) { state[k] = def[k]; });
      syncFilterInputs(state);
      refresh();
    }
    var clearBtn = U.$("#clear-filters-btn");
    var resetBtn = U.$("#reset-filters-btn");
    var resetFromCarousel = U.$("#reset-from-carousel");
    var applyBtn = U.$("#apply-filters-btn");
    if (clearBtn) clearBtn.addEventListener("click", reset);
    if (resetBtn) resetBtn.addEventListener("click", restoreDefaults);
    if (resetFromCarousel) resetFromCarousel.addEventListener("click", reset);
    if (applyBtn) applyBtn.addEventListener("click", function () {
      refresh();
      var region = U.$("#details-region");
      if (region) region.scrollIntoView({ behavior: "smooth" });
    });
  }

  function bindSettings(settings) {
    var toggle = U.$("#settings-toggle");
    var panel = U.$("#settings-panel");
    var close = U.$("#settings-close");
    var persist = U.$("#persist-filters");

    persist.checked = !!settings.persist;

    toggle.addEventListener("click", function () {
      panel.style.display = panel.style.display === "none" ? "block" : "none";
    });
    if (close) close.addEventListener("click", function () { panel.style.display = "none"; });

    persist.addEventListener("change", function () {
      settings.persist = persist.checked;
      U.saveJSON(U.SETTINGS_KEY, settings);
      if (!settings.persist) U.clearKey(U.STORAGE_KEY);
    });
  }

  function bindHeroCta() {
    var cta = U.$("#hero-cta");
    if (cta) cta.addEventListener("click", function () {
      var carouselRegion = U.$("#carousel-region");
      if (carouselRegion) carouselRegion.scrollIntoView({ behavior: "smooth" });
    });
  }

  // Eight compass points, clockwise from North. Index drives the sector angle.
  var ROSE_DIRS = ["N", "NE", "E", "SE", "S", "SW", "W", "NW"];
  var SVG_NS = "http://www.w3.org/2000/svg";

  // Point on a circle for a compass bearing (deg, 0 = up/North, clockwise).
  function polar(cx, cy, r, deg) {
    var rad = (deg - 90) * Math.PI / 180;
    return { x: cx + r * Math.cos(rad), y: cy + r * Math.sin(rad) };
  }

  // Annular-sector path centered on a compass bearing, spanning +/- half a step.
  function sectorPath(cx, cy, rInner, rOuter, centerDeg, spanDeg) {
    var a0 = centerDeg - spanDeg / 2;
    var a1 = centerDeg + spanDeg / 2;
    var oa = polar(cx, cy, rOuter, a0);
    var ob = polar(cx, cy, rOuter, a1);
    var ib = polar(cx, cy, rInner, a1);
    var ia = polar(cx, cy, rInner, a0);
    return [
      "M", oa.x, oa.y,
      "A", rOuter, rOuter, 0, 0, 1, ob.x, ob.y,
      "L", ib.x, ib.y,
      "A", rInner, rInner, 0, 0, 0, ia.x, ia.y,
      "Z"
    ].join(" ");
  }

  function makeSvg(tag, attrs) {
    var node = document.createElementNS(SVG_NS, tag);
    Object.keys(attrs).forEach(function (k) { node.setAttribute(k, attrs[k]); });
    return node;
  }

  // Build the 8-sector wind rose once. onToggle(dir) fires on sector click.
  function buildRose(state, onToggle) {
    var svg = U.$("#windrose-svg");
    if (!svg) return;
    var cx = 100, cy = 100, rInner = 34, rOuter = 92, span = 45;
    // Gradient def for active sectors (magenta -> iris -> cyan).
    var defs = makeSvg("defs", {});
    var grad = makeSvg("linearGradient", { id: "kc-rose-gradient", x1: "0", y1: "0", x2: "1", y2: "1" });
    [["0%", "oklch(0.7 0.24 340)"], ["55%", "oklch(0.62 0.22 285)"], ["100%", "oklch(0.81 0.14 200)"]]
      .forEach(function (s) { grad.appendChild(makeSvg("stop", { offset: s[0], "stop-color": s[1] })); });
    defs.appendChild(grad);
    svg.appendChild(defs);
    ROSE_DIRS.forEach(function (dir, i) {
      var deg = i * 45; // N=0, NE=45, ...
      var sector = makeSvg("path", {
        d: sectorPath(cx, cy, rInner, rOuter, deg, span - 4), // -4 = gap between sectors
        class: "windrose__sector",
        "data-dir": dir,
        role: "button",
        tabindex: "0",
        "aria-label": "Wind from " + dir
      });
      sector.addEventListener("click", function () { onToggle(dir); });
      sector.addEventListener("keydown", function (e) {
        if (e.key === "Enter" || e.key === " ") { e.preventDefault(); onToggle(dir); }
      });
      svg.appendChild(sector);

      var lp = polar(cx, cy, (rInner + rOuter) / 2, deg);
      var label = makeSvg("text", {
        x: lp.x, y: lp.y, class: "windrose__label", "data-dir": dir,
        "text-anchor": "middle", "dominant-baseline": "central"
      });
      label.textContent = dir;
      label.addEventListener("click", function () { onToggle(dir); });
      svg.appendChild(label);
    });
    // Center hub label.
    var hub = makeSvg("text", {
      x: cx, y: cy, class: "windrose__hub", "text-anchor": "middle", "dominant-baseline": "central"
    });
    hub.textContent = "WIND";
    svg.appendChild(hub);
  }

  // Reflect the active wind directions onto the rose sectors.
  function syncRose(state) {
    var active = state.windDir || [];
    U.$all(".windrose__sector").forEach(function (sector) {
      var on = active.indexOf(sector.getAttribute("data-dir")) !== -1;
      sector.classList.toggle("is-active", on);
    });
    U.$all(".windrose__label").forEach(function (label) {
      var on = active.indexOf(label.getAttribute("data-dir")) !== -1;
      label.classList.toggle("is-active", on);
    });
  }

  // Friendly labels for discipline codes (match the filter group copy).
  var DISCIPLINE_LABELS = {
    "twintip-shallow": "Kitesurf Twintip",
    "wing-foil": "Wing Foil",
    "kite-foil": "Kite Foil"
  };
  function disciplineLabel(code) {
    return DISCIPLINE_LABELS[code] || U.humanize(code);
  }

  // Render the details panel for the active spot (or a placeholder when none).
  function renderDetails(container, spot, onNearby) {
    container.innerHTML = "";
    if (!spot) {
      container.appendChild(U.el("p", "details__description",
        "No spot selected. Adjust your filters to explore Corpus Christi's riding spots."));
      return;
    }

    var left = U.el("div");
    left.appendChild(U.el("h2", "details__title", spot.name));
    left.appendChild(U.el("p", "details__location", spot.location));
    left.appendChild(U.el("p", "details__description", spot.description));

    // Type, difficulty, and discipline tags.
    var tagGroup = U.el("div", "details__group");
    tagGroup.appendChild(U.el("div", "details__group-title", "Type & Level"));
    var tags = U.el("div", "details__tags");
    spot.spotType.forEach(function (t) { tags.appendChild(U.el("span", "details__tag", U.humanize(t))); });
    tags.appendChild(U.el("span", "details__tag", U.humanize(spot.difficulty)));
    tagGroup.appendChild(tags);
    left.appendChild(tagGroup);

    // Disciplines.
    if (spot.disciplines && spot.disciplines.length) {
      var discGroup = U.el("div", "details__group");
      discGroup.appendChild(U.el("div", "details__group-title", "Disciplines"));
      var discTags = U.el("div", "details__tags");
      spot.disciplines.forEach(function (d) {
        discTags.appendChild(U.el("span", "details__tag", disciplineLabel(d)));
      });
      discGroup.appendChild(discTags);
      left.appendChild(discGroup);
    }

    // Tips list.
    var tipsGroup = U.el("div", "details__group");
    tipsGroup.appendChild(U.el("div", "details__group-title", "Local Tips"));
    var list = U.el("ul", "details__list");
    spot.tips.forEach(function (tip) { list.appendChild(U.el("li", "details__list-item", tip)); });
    tipsGroup.appendChild(list);
    left.appendChild(tipsGroup);

    var right = U.el("div");
    var condGroup = U.el("div", "details__group");
    condGroup.appendChild(U.el("div", "details__group-title", "Conditions"));
    var conds = [
      ["Wind", spot.conditions.wind],
      ["Works On", (spot.windDirections || []).join(" / ")],
      ["Season", spot.conditions.season],
      ["Water", U.humanize(spot.conditions.waterType)],
      ["Depth", U.humanize(spot.conditions.depth)]
    ];
    conds.forEach(function (pair) {
      var row = U.el("div", "details__condition");
      row.appendChild(U.el("span", "details__condition-label", pair[0]));
      row.appendChild(U.el("span", "details__condition-value", pair[1]));
      condGroup.appendChild(row);
    });
    right.appendChild(condGroup);

    if (spot.nearby && spot.nearby.length) {
      var nearGroup = U.el("div", "details__group");
      nearGroup.appendChild(U.el("div", "details__group-title", "Nearby Spots"));
      var nearList = U.el("ul", "details__list");
      spot.nearby.forEach(function (n) {
        var li = U.el("li", "details__list-item");
        var btn = U.el("button", "details__nearby-link", n);
        if (onNearby) btn.addEventListener("click", function () { onNearby(n); });
        li.appendChild(btn);
        nearList.appendChild(li);
      });
      nearGroup.appendChild(nearList);
      right.appendChild(nearGroup);
    }

    container.appendChild(left);
    container.appendChild(right);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})(window);
