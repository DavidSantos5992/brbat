// The captured consent dialog runs entirely in this browser.
async function mountConsentDialog() {
  const response = await fetch('/local/cookie/notice.html');
  if (!response.ok) return;
  document.body.insertAdjacentHTML('beforeend', await response.text());
  const notice = document.querySelector('.cky-consent-container');
  const modal = document.querySelector('.cky-modal');
  const overlay = document.querySelector('.cky-overlay');
  const revisit = document.querySelector('.cky-btn-revisit-wrapper');
  const analytics = document.querySelector('#ckySwitchanalytics');
  const description = modal.querySelector('.cky-preference-content-wrapper');
  const shortDescription = description.innerHTML;
  const key = 'brbat.consent.v1';
  let saved = localStorage.getItem(key);
  let opener;

  function syncSwitch() {
    if (analytics) analytics.style.backgroundColor = analytics.checked ? '#1863dc' : '#d0d5d2';
  }
  function display(open) {
    notice.classList.toggle('cky-hide', open || saved !== null);
    revisit.classList.toggle('cky-revisit-hide', open || saved === null);
    overlay.classList.toggle('cky-hide', !open);
    modal.classList.toggle('cky-modal-open', open);
    modal.inert = !open;
    if (open) {
      if (analytics) analytics.checked = saved === 'analytics';
      syncSwitch();
      modal.querySelector('.cky-btn-close').focus();
    }
  }
  function close() {
    display(false);
    const target = saved === null ? notice.querySelector('.cky-btn-customize') : revisit.querySelector('button');
    (opener?.getClientRects().length ? opener : target).focus({preventScroll:true});
  }
  function choose(accepted) {
    saved = accepted ? 'analytics' : 'necessary';
    localStorage.setItem(key, saved);
    close();
  }
  display(false);
  analytics?.addEventListener('change', syncSwitch);
  document.addEventListener('click', async event => {
    const button = event.target.closest('button');
    if (event.target === overlay) return close();
    if (!button) return;
    if (button.matches('.cky-btn-customize,.cky-btn-revisit')) {
      opener = button;
      display(true);
    } else if (button.matches('.cky-btn-close')) close();
    else if (button.matches('.cky-btn-accept')) choose(true);
    else if (button.matches('.cky-btn-reject')) choose(false);
    else if (button.matches('.cky-btn-preferences')) choose(analytics?.checked);
    else if (button.matches('.cky-accordion-btn')) {
      const active = button.closest('.cky-accordion').classList.toggle('cky-accordion-active');
      button.setAttribute('aria-expanded', String(active));
    } else if (button.matches('.cky-show-desc-btn')) {
      if (description.dataset.expanded === 'yes') {
        description.innerHTML = shortDescription;
        description.dataset.expanded = 'no';
      } else {
        const expanded = await fetch('/local/cookie/description.html');
        if (expanded.ok) {
          description.innerHTML = await expanded.text();
          description.dataset.expanded = 'yes';
        }
      }
      description.querySelector('button').focus({preventScroll:true});
    }
  });
  document.addEventListener('keydown', event => {
    if (!modal.classList.contains('cky-modal-open')) return;
    if (event.key === 'Escape') return close();
    if (event.key !== 'Tab') return;
    const controls = [...modal.querySelectorAll('button,a,input')].filter(el => el.getClientRects().length);
    const end = event.shiftKey ? controls[0] : controls.at(-1);
    if (document.activeElement === end) {
      event.preventDefault();
      (event.shiftKey ? controls.at(-1) : controls[0]).focus();
    }
  });
}
mountConsentDialog();

// The public home loads its featured product cards when the listing enters view.
const featured = document.querySelector('.elementor-element-9894e82 .jet-listing-grid--lazy-load');
if (featured) {
  featured.removeAttribute('data-lazy-load');
  featured.classList.remove('jet-listing-grid--lazy-load');
  const observer = new IntersectionObserver(async entries => {
    if (!entries.some(entry => entry.isIntersecting)) return;
    observer.disconnect();
    const fragment = await fetch('/local/featured.html');
    if (fragment.ok) featured.parentElement.innerHTML = await fragment.text();
  }, {rootMargin:'92px'});
  observer.observe(featured);
}
