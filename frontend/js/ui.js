// Toast notifications
export function showToast(message, type = 'success') {
  const existing = document.querySelector('.toast');
  if (existing) existing.remove();

  const toast = document.createElement('div');
  toast.className = `toast toast-${type}`;
  toast.textContent = message;
  document.body.appendChild(toast);
  setTimeout(() => toast.classList.add('show'), 10);
  setTimeout(() => { toast.classList.remove('show'); setTimeout(() => toast.remove(), 300); }, 3000);
}

// Spinner
export function showSpinner(container) {
  container.innerHTML = '<div class="spinner"></div>';
}

// Empty state
export function showEmpty(container, message = 'No items found.') {
  container.innerHTML = `<div class="empty-state"><p>${message}</p></div>`;
}

// Error state
export function showError(container, message = 'Something went wrong.') {
  container.innerHTML = `<div class="error-state"><p>⚠️ ${escapeHTML(message)}</p></div>`;
}

// Pagination
export function renderPagination(container, pagination, onPageChange) {
  if (!pagination || pagination.pages <= 1) { container.innerHTML = ''; return; }
  const { page, pages } = pagination;
  let html = '<div class="pagination">';
  if (page > 1) html += `<button data-page="${page - 1}">← Prev</button>`;
  for (let i = 1; i <= pages; i++) {
    html += `<button data-page="${i}" class="${i === page ? 'active' : ''}">${i}</button>`;
  }
  if (page < pages) html += `<button data-page="${page + 1}">Next →</button>`;
  html += '</div>';
  container.innerHTML = html;
  container.querySelectorAll('button').forEach(btn => {
    btn.addEventListener('click', () => onPageChange(Number(btn.dataset.page)));
  });
}

export function escapeHTML(str) {
  if (!str) return '';
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;');
}

export function formatDate(dateStr) {
  if (!dateStr) return '';
  return new Date(dateStr).toLocaleDateString('en-IN', { year: 'numeric', month: 'short', day: 'numeric' });
}

export function formatPrice(price) {
  return '₹' + Number(price).toLocaleString('en-IN');
}
