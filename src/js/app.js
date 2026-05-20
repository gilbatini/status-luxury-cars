document.addEventListener('DOMContentLoaded', () => {
  const filtersEl = document.querySelector('[data-filters]');
  const fleetEl   = document.querySelector('[data-fleet]');
  if (!filtersEl || !fleetEl) return;

  fetch('./src/data/cars.json')
    .then(r => r.json())
    .then(init);

  function init(data) {
    let active = 'All';

    function renderFilters() {
      filtersEl.innerHTML = data.filterCategories
        .map(cat =>
          `<button class="filter-chip${cat === active ? ' active' : ''}" data-cat="${cat}">${cat}</button>`
        )
        .join('');
    }

    function renderFleet() {
      const cars = active === 'All'
        ? data.fleet
        : data.fleet.filter(c => c.category === active);

      fleetEl.innerHTML = cars.map(car => `
        <article class="car-card" data-category="${car.category}">
          ${car.tag ? `<div class="tag${car.tagStyle === 'hot' ? ' hot' : ''}">${car.tag}</div>` : ''}
          <div class="visual">
            <img src="${car.image}" alt="${car.alt}" loading="lazy" />
          </div>
          <h3>${car.name}</h3>
          <div class="sub">${car.sub}</div>
          <div class="specs">
            ${car.specs.map(s => `<span class="spec">${s}</span>`).join('')}
          </div>
          <div class="bottom">
            <div class="price">UGX ${car.priceUgxPerDay.toLocaleString()}<span> /day</span></div>
            <button class="reserve" aria-label="Reserve ${car.name}">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="m22 2-7 20-4-9-9-4z"/></svg>
            </button>
          </div>
        </article>
      `).join('');
    }

    filtersEl.addEventListener('click', e => {
      const chip = e.target.closest('.filter-chip');
      if (!chip) return;
      active = chip.dataset.cat;
      renderFilters();
      renderFleet();
    });

    fleetEl.addEventListener('click', e => {
      if (e.target.closest('.reserve')) {
        document.querySelector('#booking')?.scrollIntoView({ behavior: 'smooth' });
      }
    });

    document.querySelector('.btn-primary')?.addEventListener('click', () => {
      document.querySelector('#fleet')?.scrollIntoView({ behavior: 'smooth' });
    });

    renderFilters();
    renderFleet();
  }
});
