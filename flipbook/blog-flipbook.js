(function ($) {
  if (typeof jQuery === "undefined") return;

  var MAX_WIDTH = 900;
  var HEIGHT_RATIO = 0.6;
  var DOUBLE_MIN_WIDTH = 720;

  function targetWidth($section) {
    var available = $section.width() || viewportWidth();
    return Math.max(280, Math.min(MAX_WIDTH, available));
  }

  function viewportWidth() {
    return document.documentElement.clientWidth;
  }

  function prefersReducedMotion() {
    return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  }

  function applySize($flipbook, $section) {
    var width = targetWidth($section);
    var height = Math.round(width * HEIGHT_RATIO);
    var display = width < DOUBLE_MIN_WIDTH ? "single" : "double";
    if ($flipbook.turn("is")) {
      $flipbook.turn("size", width, height);
      if ($flipbook.turn("display") !== display) {
        $flipbook.turn("display", display);
      }
    } else {
      $flipbook.turn({
        width: width,
        height: height,
        autoCenter: true,
        display: display,
        duration: prefersReducedMotion() ? 0 : 1000,
        elevation: 50,
        gradients: true,
        acceleration: true,
      });
    }
  }

  $(function () {
    var $flipbook = $("#blog-flipbook");
    var $section = $flipbook.closest(".flipbook-section");
    if (!$flipbook.length || !$flipbook.children().length) return;
    try {
      applySize($flipbook, $section);
    } catch (err) {
      return;
    }
    $(window).on("resize", function () {
      applySize($flipbook, $section);
    });
  });
})(window.jQuery);
