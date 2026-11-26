// Home page search -> redirects to destinations page with query
const searchForm = document.getElementById('searchForm');
if (searchForm) {
  searchForm.addEventListener('submit', e => {
    e.preventDefault();
    const q = document.getElementById('searchInput').value.trim();
    const t = document.getElementById('searchType').value;
    window.location.href = 'destinations.html?q=' + encodeURIComponent(q) + '&type=' + encodeURIComponent(t);
  });
}

// Destinations page: filter buttons, URL search, details modal
const grid = document.getElementById('destGrid');
if (grid) {
  const items = [...grid.querySelectorAll('.dest-item')];
  const noResults = document.getElementById('noResults');
  const params = new URLSearchParams(window.location.search);
  let activeType = params.get('type') || 'all';
  const query = (params.get('q') || '').toLowerCase();

  function apply() {
    let shown = 0;
    items.forEach(el => {
      const okType = activeType === 'all' || el.dataset.type === activeType;
      const okName = !query || el.dataset.name.toLowerCase().includes(query);
      el.classList.toggle('d-none', !(okType && okName));
      if (okType && okName) shown++;
    });
    noResults.classList.toggle('d-none', shown !== 0);
    document.querySelectorAll('.filter-btn').forEach(b =>
      b.classList.toggle('active', b.dataset.filter === activeType || (activeType === '' && b.dataset.filter === 'all')));
  }
  if (activeType === '') activeType = 'all';
  document.querySelectorAll('.filter-btn').forEach(b =>
    b.addEventListener('click', () => { activeType = b.dataset.filter; apply(); }));
  apply();

  const modal = document.getElementById('destModal');
  modal.addEventListener('show.bs.modal', ev => {
    const btn = ev.relatedTarget;
    document.getElementById('modalTitle').textContent = btn.dataset.title;
    document.getElementById('modalInfo').textContent = btn.dataset.info;
  });
}

// Trips page: booking modal
const bookModal = document.getElementById('bookModal');
if (bookModal) {
  bookModal.addEventListener('show.bs.modal', ev => {
    document.getElementById('tripName').textContent = ev.relatedTarget.dataset.trip;
    document.getElementById('bookOk').classList.add('d-none');
  });
}

// Generic form validation (booking + contact)
function handleForm(formId, okId) {
  const form = document.getElementById(formId);
  if (!form) return;
  form.addEventListener('submit', e => {
    e.preventDefault();
    if (!form.checkValidity()) {
      form.classList.add('was-validated');
      return;
    }
    document.getElementById(okId).classList.remove('d-none');
    form.reset();
    form.classList.remove('was-validated');
  });
}
handleForm('bookForm', 'bookOk');
handleForm('contactForm', 'contactOk');
