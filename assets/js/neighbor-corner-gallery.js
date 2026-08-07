document.addEventListener("DOMContentLoaded", function () {
  var openers = document.querySelectorAll(".nc-card[data-nc-open]");

  openers.forEach(function (opener) {
    var dialog = document.getElementById(opener.dataset.ncOpen);
    if (!dialog) return;

    opener.addEventListener("click", function (event) {
      if (event.button !== 0) return;
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      dialog.showModal();
    });

    dialog.addEventListener("click", function (event) {
      if (event.target === dialog) {
        dialog.close();
      }
    });
  });
});
