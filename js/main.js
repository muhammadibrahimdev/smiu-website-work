/* Shared JS - Owner: Saad. Highlights the active navbar link on every page. */
document.addEventListener('DOMContentLoaded', function () {
  var current = location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.navbar-smiu .nav-link').forEach(function (link) {
    if (link.getAttribute('href') === current) {
      link.classList.add('active');
      link.setAttribute('aria-current', 'page');
    }
  });
  var year = document.getElementById('currentYear');
  if (year) year.textContent = new Date().getFullYear();
});
