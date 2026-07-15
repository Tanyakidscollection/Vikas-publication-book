// Vikas Publication — The Handwriting Project
// Small enhancement: log a click event when someone taps Join,
// and re-trigger the entrance animations if the page is shown from cache (bfcache).

document.addEventListener('DOMContentLoaded', function () {
  var joinBtn = document.getElementById('joinBtn');

  if (joinBtn) {
    joinBtn.addEventListener('click', function () {
      console.log('Join button clicked — redirecting to WhatsApp.');
    });
  }
});

// Re-run entrance animations if the page is restored from the
// back/forward cache (common on mobile browsers).
window.addEventListener('pageshow', function (event) {
  if (event.persisted) {
    var logo = document.getElementById('logo');
    var banner = document.querySelector('.wa-banner span');

    [logo, banner].forEach(function (el) {
      if (!el) return;
      el.style.animation = 'none';
      // Force reflow so the animation can restart
      void el.offsetWidth;
      el.style.animation = null;
    });
  }
});
