/* KiteCC filtering engine.
   Filter semantics: OR within a dimension, AND across dimensions.
   An empty dimension imposes no constraint (matches everything).
   Dimensions: spotType (spot.spotType[]), difficulty (spot.difficulty),
   windDir (spot.windDirections[]), discipline (spot.disciplines[]),
   plus a free-text search over name+location. */
(function (global) {
  "use strict";

  var U = global.KCUtil;

  function emptyState() {
    return { spotType: [], difficulty: [], windDir: [], discipline: [], search: "" };
  }

  // First-visit defaults: all spot types, beginner, kitesurf twintip.
  function defaultState() {
    return {
      spotType: ["flat-water", "bay", "beach"],
      difficulty: ["beginner"],
      windDir: [],
      discipline: ["twintip-shallow"],
      search: ""
    };
  }

  function isEmpty(state) {
    return !state.spotType.length &&
           !state.difficulty.length &&
           !state.windDir.length &&
           !state.discipline.length &&
           !state.search;
  }

  // Does a single spot satisfy one dimension's selected values?
  function matchesDimension(selected, spotValues) {
    if (!selected.length) return true; // no constraint
    for (var i = 0; i < selected.length; i++) {
      if (spotValues.indexOf(selected[i]) !== -1) return true; // OR within dimension
    }
    return false;
  }

  function matchesSearch(term, spot) {
    if (!term) return true;
    var hay = (spot.name + " " + spot.location).toLowerCase();
    return hay.indexOf(term.toLowerCase()) !== -1;
  }

  function matches(spot, state) {
    return matchesDimension(state.spotType, spot.spotType) &&
           matchesDimension(state.difficulty, [spot.difficulty]) &&
           matchesDimension(state.windDir, spot.windDirections) &&
           matchesDimension(state.discipline, spot.disciplines) &&
           matchesSearch(state.search, spot);
  }

  // Returns the subset of `spots` passing the filter state (AND across dimensions).
  function applyFilters(spots, state) {
    return spots.filter(function (spot) { return matches(spot, state); });
  }

  // Toggle a value in a dimension array; returns a new array.
  function toggle(arr, value) {
    var idx = arr.indexOf(value);
    if (idx === -1) return arr.concat([value]);
    return arr.slice(0, idx).concat(arr.slice(idx + 1));
  }

  global.KCFilters = {
    emptyState: emptyState,
    defaultState: defaultState,
    isEmpty: isEmpty,
    matches: matches,
    applyFilters: applyFilters,
    toggle: toggle
  };
})(window);
