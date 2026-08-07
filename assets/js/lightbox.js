document.addEventListener("DOMContentLoaded", function () {
  var MIN_SCALE = 1;
  var MAX_SCALE = 4;
  var STEP = 0.5;

  function setupZoom(dialog) {
    var viewport = dialog.querySelector(".lightbox-dialog__viewport");
    var img = viewport && viewport.querySelector("img");
    if (!viewport || !img) return;

    var zoomInBtn = dialog.querySelector(".lightbox-dialog__zoom-in");
    var zoomOutBtn = dialog.querySelector(".lightbox-dialog__zoom-out");

    var scale = 1;
    var x = 0;
    var y = 0;
    var dragging = false;
    var startX = 0;
    var startY = 0;
    var startPanX = 0;
    var startPanY = 0;
    var pinchStartDist = 0;
    var pinchStartScale = 1;

    img.addEventListener("dragstart", function (event) {
      event.preventDefault();
    });

    function apply() {
      img.style.transform = "translate(" + x + "px, " + y + "px) scale(" + scale + ")";
      viewport.classList.toggle("is-zoomed", scale > 1);
      viewport.style.cursor = scale > 1 ? "grab" : "zoom-in";
    }

    function clampPan() {
      if (scale <= 1) {
        x = 0;
        y = 0;
        return;
      }
      var maxX = (viewport.clientWidth * (scale - 1)) / 2;
      var maxY = (viewport.clientHeight * (scale - 1)) / 2;
      x = Math.max(-maxX, Math.min(maxX, x));
      y = Math.max(-maxY, Math.min(maxY, y));
    }

    function setScale(newScale) {
      scale = Math.max(MIN_SCALE, Math.min(MAX_SCALE, newScale));
      clampPan();
      apply();
    }

    function reset() {
      scale = 1;
      x = 0;
      y = 0;
      apply();
    }

    if (zoomInBtn) {
      zoomInBtn.addEventListener("click", function () {
        setScale(scale + STEP);
      });
    }

    if (zoomOutBtn) {
      zoomOutBtn.addEventListener("click", function () {
        setScale(scale - STEP);
      });
    }

    viewport.addEventListener("wheel", function (event) {
      event.preventDefault();
      var delta = event.deltaY > 0 ? -STEP : STEP;
      setScale(scale + delta);
    }, { passive: false });

    viewport.addEventListener("dblclick", function () {
      setScale(scale > 1 ? 1 : 2);
    });

    viewport.addEventListener("pointerdown", function (event) {
      if (scale <= 1) return;
      event.preventDefault();
      dragging = true;
      viewport.classList.add("is-dragging");
      startX = event.clientX;
      startY = event.clientY;
      startPanX = x;
      startPanY = y;
      viewport.setPointerCapture(event.pointerId);
    });

    viewport.addEventListener("pointermove", function (event) {
      if (!dragging) return;
      x = startPanX + (event.clientX - startX);
      y = startPanY + (event.clientY - startY);
      clampPan();
      apply();
    });

    function endDrag(event) {
      if (!dragging) return;
      dragging = false;
      viewport.classList.remove("is-dragging");
      if (event.pointerId !== undefined && viewport.hasPointerCapture(event.pointerId)) {
        viewport.releasePointerCapture(event.pointerId);
      }
    }

    viewport.addEventListener("pointerup", endDrag);
    viewport.addEventListener("pointercancel", endDrag);

    viewport.addEventListener("touchmove", function (event) {
      if (event.touches.length !== 2) return;
      event.preventDefault();
      var dx = event.touches[0].clientX - event.touches[1].clientX;
      var dy = event.touches[0].clientY - event.touches[1].clientY;
      var dist = Math.sqrt(dx * dx + dy * dy);

      if (pinchStartDist === 0) {
        pinchStartDist = dist;
        pinchStartScale = scale;
        return;
      }

      setScale(pinchStartScale * (dist / pinchStartDist));
    }, { passive: false });

    viewport.addEventListener("touchend", function (event) {
      if (event.touches.length < 2) {
        pinchStartDist = 0;
      }
    });

    dialog.addEventListener("close", reset);
  }

  document.querySelectorAll(".lightbox-dialog").forEach(setupZoom);

  var triggers = document.querySelectorAll("[data-lightbox-open]");

  triggers.forEach(function (trigger) {
    var dialog = document.getElementById(trigger.dataset.lightboxOpen);
    if (!dialog) return;

    trigger.addEventListener("click", function () {
      dialog.showModal();
    });

    dialog.addEventListener("click", function (event) {
      if (event.target === dialog) {
        dialog.close();
      }
    });
  });
});
