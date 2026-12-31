(() => {
  const markup = `
  <div id="quick-plumbing-loader" role="status" aria-live="polite" aria-label="Loading Quick Plumbing">
    <div class="plumbing-scene">
      <svg class="faucet-svg" viewBox="0 0 100 85" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <rect x="6" y="34" width="10" height="30" rx="2.5" fill="#64748b"/>
        <path d="M16 42H58C70 42 76 48 76 60V65H61V60C61 57 59 56 56 56H16V42Z" fill="#cbd5e1"/>
        <rect x="58" y="64" width="20" height="5" rx="1.5" fill="#94a3b8"/>
        <rect x="40" y="22" width="8" height="20" fill="#94a3b8"/>
        <rect x="37" y="34" width="14" height="5" rx="1.5" fill="#f97316"/>
        <g class="tap-handle">
          <rect x="25" y="14" width="38" height="6" rx="3" fill="#f97316"/>
          <circle cx="44" cy="17" r="4.5" fill="#ea580c"/>
        </g>
      </svg>
      <div class="falling-drop"></div>
      <div class="water-basin">
        <div class="basin-fill"></div>
        <div class="water-ripple"></div>
      </div>
    </div>
    <div class="plumbing-title">QUICK <span>PLUMBING</span></div>
    <div class="pressure-status">
      <span>Loading</span>
      <span class="percent-text" id="load-percent">0%</span>
    </div>
  </div>`;

  document.body.insertAdjacentHTML('afterbegin', markup);

  const loader = document.getElementById('quick-plumbing-loader');
  const percentEl = document.getElementById('load-percent');
  const previousOverflow = document.documentElement.style.overflow;
  document.documentElement.style.overflow = 'hidden';

  let progress = 0;
  const interval = setInterval(() => {
    progress += Math.floor(Math.random() * 14) + 6;
    if (progress >= 100) {
      progress = 100;
      percentEl.textContent = '100%';
      clearInterval(interval);
      setTimeout(() => {
        loader.classList.add('hide-loader');
        document.documentElement.style.overflow = previousOverflow;
        setTimeout(() => loader.remove(), 550);
      }, 400);
    } else {
      percentEl.textContent = progress + '%';
    }
  }, 110);
})();
