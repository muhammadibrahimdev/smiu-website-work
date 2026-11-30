/* Owner: Ibrahim
   events.js - used by events.html AND event-details.html.
   Data comes from window.SMIU_EVENTS (js/events-data.js). */

document.addEventListener('DOMContentLoaded', function () {
  var events = window.SMIU_EVENTS || [];

  // ---------- Helpers ----------
  // "2026-12-10" -> "10 Dec 2026"
  function formatDate(iso) {
    var d = new Date(iso + 'T00:00:00');
    return d.toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' });
  }
  // Category name -> css class, e.g. "Technology" -> "badge-cat-technology"
  function badgeClass(category) {
    return 'badge-cat badge-cat-' + category.toLowerCase();
  }

  // =====================================================
  // PART 1: EVENTS PAGE (search + filter + cards + table)
  // =====================================================
  var grid = document.getElementById('eventsGrid');
  if (grid) {
    var searchInput = document.getElementById('searchInput');
    var categoryFilter = document.getElementById('categoryFilter');
    var noResults = document.getElementById('noResults');
    var resultCount = document.getElementById('resultCount');
    var scheduleBody = document.getElementById('scheduleBody');

    // Build one card
    function createCard(ev) {
      return '' +
        '<div class="col">' +
          '<article class="card card-smiu event-card h-100">' +
            '<img src="' + ev.image + '" class="card-img-top" alt="' + ev.title + ' event photo" loading="lazy">' +
            '<div class="card-body d-flex flex-column">' +
              '<span class="badge ' + badgeClass(ev.category) + ' align-self-start mb-2">' + ev.category + '</span>' +
              '<h2 class="h5 card-title">' + ev.title + '</h2>' +
              '<p class="event-date text-muted small mb-2"><i class="bi bi-calendar-event me-1"></i>' + formatDate(ev.date) + '</p>' +
              '<p class="card-text flex-grow-1">' + ev.desc + '</p>' +
              '<a href="event-details.html?id=' + ev.id + '" class="btn btn-smiu mt-2">View Details</a>' +
            '</div>' +
          '</article>' +
        '</div>';
    }

    // Build one table row
    function createRow(ev) {
      return '<tr>' +
        '<td><a href="event-details.html?id=' + ev.id + '" class="fw-semibold text-decoration-none">' + ev.title + '</a></td>' +
        '<td>' + formatDate(ev.date) + '</td>' +
        '<td>' + ev.time + '</td>' +
        '<td>' + ev.venue + '</td>' +
        '<td><span class="badge ' + badgeClass(ev.category) + '">' + ev.category + '</span></td>' +
      '</tr>';
    }

    // Filter by title AND category, then redraw cards
    function applyFilters() {
      var text = searchInput.value.trim().toLowerCase();
      var category = categoryFilter.value;

      var filtered = events.filter(function (ev) {
        var matchTitle = ev.title.toLowerCase().indexOf(text) !== -1;
        var matchCategory = (category === 'All') || (ev.category === category);
        return matchTitle && matchCategory;
      });

      grid.innerHTML = filtered.map(createCard).join('');
      noResults.classList.toggle('d-none', filtered.length !== 0); // show message if empty
      resultCount.textContent = 'Showing ' + filtered.length + ' of ' + events.length + ' events';
    }

    searchInput.addEventListener('input', applyFilters);
    categoryFilter.addEventListener('change', applyFilters);
    document.getElementById('filterForm').addEventListener('submit', function (e) { e.preventDefault(); });

    scheduleBody.innerHTML = events.map(createRow).join('');
    applyFilters(); // first draw
  }

  // =====================================================
  // PART 2: EVENT DETAILS PAGE
  // =====================================================
  var banner = document.getElementById('eventBanner');
  if (banner) {
    // Read ?id=N from the URL, default to event 1 if missing/invalid
    var id = parseInt(new URLSearchParams(location.search).get('id'), 10);
    var ev = events.find(function (e) { return e.id === id; }) || events[0];

    document.title = ev.title + ' | SMIU Events Portal';
    var img = document.getElementById('bannerImage');
    img.src = ev.image.replace('w=800', 'w=1600');
    img.alt = ev.title + ' event banner';

    var cat = document.getElementById('bannerCategory');
    cat.textContent = ev.category;
    cat.className = 'badge mb-2 ' + badgeClass(ev.category);

    document.getElementById('eventTitle').textContent = ev.title;
    document.getElementById('eventDescription').textContent = ev.desc + ' Join fellow SMIU students for a memorable experience organized by ' + ev.organizer + '.';
    document.getElementById('eventDate').textContent = formatDate(ev.date);
    document.getElementById('eventTime').textContent = ev.time;
    document.getElementById('scheduleTime').textContent = ev.time;
    document.getElementById('eventVenue').textContent = ev.venue;
    document.getElementById('eventOrganizer').textContent = ev.organizer;
    document.getElementById('eventFee').textContent = ev.fee;
    document.getElementById('modalEventName').textContent = ev.title;

    // ---------- Registration modal form ----------
    var form = document.getElementById('eventRegisterForm');
    var okBox = document.getElementById('registerSuccess');
    var errBox = document.getElementById('registerError');
    var modalEl = document.getElementById('registerModal');

    form.addEventListener('submit', function (e) {
      e.preventDefault(); // never really submit
      if (!form.checkValidity()) {
        form.classList.add('was-validated'); // shows red messages
        errBox.classList.remove('d-none');
        okBox.classList.add('d-none');
        return;
      }
      errBox.classList.add('d-none');
      okBox.classList.remove('d-none');
      form.reset();
      form.classList.remove('was-validated');
    });

    // Clean the modal each time it is closed
    modalEl.addEventListener('hidden.bs.modal', function () {
      form.reset();
      form.classList.remove('was-validated');
      okBox.classList.add('d-none');
      errBox.classList.add('d-none');
    });
  }
});
