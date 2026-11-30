(() => {
  'use strict';

  const params = () => new URLSearchParams(location.search);
  const normalize = value => String(value ?? '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
  const shop = document.querySelector('#result .jet-listing-grid');
  const search = document.body.hasAttribute('data-local-search');
  const filters = [...document.querySelectorAll('.jet-filter select[name], .jet-filter input[type=checkbox][name]')];
  const pagination = document.querySelector('.jet-smart-filters-pagination');
  let dataset;
  let template;
  let selectedSuggestion = -1;
  let activeInput;
  let suggestions;

  function data() {
    if (!dataset) {
      dataset = fetch('/local/catalog.json').then(response => {
        if (!response.ok) throw Error('Catálogo indisponível');
        return response.json();
      }).then(({card, products}) => {
        template = document.createElement('template');
        template.innerHTML = card;
        return products;
      }).catch(error => {
        dataset = undefined;
        throw error;
      });
    }
    return dataset;
  }

  function productCard(p) {
    const el = template.content.firstElementChild.cloneNode(true);
    el.dataset.postId = p.id;
    el.className = 'jet-listing-grid__item jet-listing-dynamic-post-' + p.id + ' jet-equal-columns';
    el.querySelector('a').href = p.url;
    const img = el.querySelector('img');
    img.src = p.image;
    img.alt = p.name;
    if (p.srcset) img.srcset = p.srcset;
    el.querySelector('.jet-listing-dynamic-field__content').textContent = p.name;
    el.querySelector('form').action = p.url;
    const qty = el.querySelector('input.qty');
    Object.assign(qty, {id:'catalog-qty-' + p.id, min:p.min, max:p.max, step:p.step, value:p.value});
    const label = el.querySelector('label');
    label.htmlFor = qty.id;
    label.textContent = p.name + ' quantidade';
    const button = el.querySelector('button');
    button.dataset.product_id = p.id;
    button.dataset.product_sku = p.sku;
    button.setAttribute('aria-label', 'Adicione ao carrinho: “' + p.name + '”');
    button.querySelector('span').textContent = p.button;
    return el;
  }

  function matches(p, query) {
    const text = normalize([p.name, p.sku, p.pa_amperagem, p.pa_polaridade].join(' '));
    return normalize(query).trim().split(/\s+/).every(term => text.includes(term));
  }

  function choiceLabels(control, values) {
    if (control.tagName === 'SELECT') return [...control.options].filter(o => values.includes(o.value)).map(o => o.text);
    return filters.filter(f => f.name === control.name && values.includes(f.value)).map(f => f.dataset.label);
  }

  function pageButton(number, label, suffix, current) {
    const item = document.createElement('div');
    item.className = 'jet-filters-pagination__item ' + suffix;
    item.dataset.page = number;
    const button = document.createElement('button');
    button.className = 'jet-filters-pagination__link';
    button.textContent = label;
    button.type = 'button';
    if (number === current) button.setAttribute('aria-current', 'page');
    item.append(button);
    return item;
  }

  function showPager(container, current, pages) {
    container.replaceChildren();
    if (pages < 2) return;
    const nav = document.createElement('nav');
    nav.className = 'jet-filters-pagination local-catalog-pager';
    nav.setAttribute('aria-label', 'Páginas de produtos');
    if (current > 1) nav.append(pageButton(current - 1, 'Ant', 'prev-next prev', current));
    for (let i = 1; i <= pages; i++) {
      nav.append(pageButton(i, i, i === current ? 'jet-filters-pagination__current' : '', current));
    }
    if (current < pages) nav.append(pageButton(current + 1, 'Prox', 'prev-next next', current));
    container.append(nav);
  }

  function updateUrl(query) {
    const url = new URL(location.href);
    url.search = query;
    history.pushState(null, '', url);
    render();
  }

  async function render() {
    if (!shop && !search) return;
    let products;
    try {
      products = await data();
    } catch {
      (shop || document.querySelector('main .jet-listing-grid')).textContent = 'Não foi possível carregar os produtos. Recarregue a página para tentar novamente.';
      return;
    }
    const query = params();
    const term = query.get('s') || '';
    let result = products.filter(p => matches(p, term));
    const groups = new Set(filters.map(f => f.name));
    for (const name of groups) {
      const values = (query.get(name) || '').split(',').filter(Boolean);
      for (const f of filters.filter(f => f.name === name)) {
        if (f.tagName === 'SELECT') f.value = values[0] || '';
        else f.checked = values.includes(f.value);
      }
      if (!values.length) continue;
      const labels = choiceLabels(filters.find(f => f.name === name), values).map(normalize);
      result = result.filter(p => name === 'product_cat'
        ? p.categories?.some(id => values.includes(String(id)))
        : labels.includes(normalize(p[name])));
    }
    const size = search ? 9 : 6;
    const pages = Math.ceil(result.length / size);
    const current = Math.max(1, Math.min(pages, Number.parseInt(query.get('pagenum'), 10) || 1));
    let grid;
    let pager = pagination;
    if (search) {
      document.title = 'You Searched For ' + term + ' - BRBAT Distribuidora';
      document.querySelectorAll('main h1').forEach(h => { h.textContent = term; });
      grid = document.querySelector('main .jet-listing-grid__items');
      pager = document.querySelector('.local-search-pagination');
      if (!pager) {
        pager = document.createElement('div');
        pager.className = 'jet-smart-filters-pagination local-search-pagination';
        grid.after(pager);
      }
    } else {
      grid = shop.querySelector(':scope > .jet-listing-grid__items');
      if (!grid) {
        grid = document.createElement('div');
        grid.className = 'jet-listing-grid__items grid-col-desk-3 grid-col-tablet-2 grid-col-mobile-1 jet-listing-grid--527 jet-equal-columns__wrapper woocommerce';
        shop.replaceChildren(grid);
      }
    }
    grid.dataset.page = current;
    grid.dataset.pages = pages;
    grid.replaceChildren(...result.slice((current - 1) * size, current * size).map(productCard));
    if (!result.length) {
      const empty = document.createElement('div');
      empty.className = 'jet-listing-not-found jet-listing-grid__not-found';
      empty.textContent = search ? 'Nenhum resultado' : 'Nenhum Produto encontrado';
      grid.append(empty);
    }
    showPager(pager, current, pages);
  }

  function searchUrl(term) {
    return '/?' + new URLSearchParams({s:term.trim(), post_type:'product', dgwt_wcas:'1'});
  }

  function hideSuggestions() {
    suggestions?.remove();
    suggestions = undefined;
    selectedSuggestion = -1;
    activeInput?.setAttribute('aria-expanded', 'false');
  }

  async function suggest(input) {
    hideSuggestions();
    activeInput = input;
    const term = input.value.trim();
    if (term.length < 2) return;
    const products = await data();
    if (input.value.trim() !== term || activeInput !== input || document.activeElement !== input) return;
    hideSuggestions();
    const result = products.filter(p => matches(p, term));
    suggestions = document.createElement('div');
    suggestions.className = 'dgwt-wcas-suggestions-wrapp woocommerce dgwt-wcas-has-img dgwt-wcas-has-headings local-suggestions';
    const header = document.createElement('div');
    header.className = 'dgwt-wcas-suggestion dgwt-wcas-suggestion-headline';
    header.textContent = result.length ? 'Produtos' : 'Nenhum resultado';
    suggestions.append(header);
    for (const product of result.slice(0, 7)) {
      const a = document.createElement('a');
      a.href = product.url;
      a.className = 'dgwt-wcas-suggestion dgwt-wcas-suggestion-product';
      const imageBox = document.createElement('span');
      imageBox.className = 'dgwt-wcas-si';
      const img = document.createElement('img');
      img.src = product.image;
      img.alt = '';
      imageBox.append(img);
      const content = document.createElement('span');
      content.className = 'dgwt-wcas-content-wrapp';
      const name = document.createElement('span');
      name.className = 'dgwt-wcas-st';
      name.textContent = product.name;
      content.append(name);
      a.append(imageBox, content);
      suggestions.append(a);
    }
    if (result.length) {
      const more = document.createElement('a');
      more.className = 'dgwt-wcas-suggestion dgwt-wcas-suggestion-more';
      more.textContent = 'Ver todos os produtos...';
      more.href = searchUrl(term);
      suggestions.append(more);
    }
    document.body.append(suggestions);
    const box = input.getBoundingClientRect();
    const width = Math.min(Math.max(box.width, 260), window.innerWidth - 12);
    Object.assign(suggestions.style, {left:Math.max(6,Math.min(box.left,window.innerWidth-width-6))+'px',top:Math.max(0,box.bottom)+'px',width:width+'px'});
    input.setAttribute('aria-expanded','true');
  }

  // The archive pages already contain the correct cards and default pagination.
  async function sortArchive() {
    const form = document.querySelector('.woocommerce-ordering');
    const list = document.querySelector('main ul.products');
    if (!form || !list) return;
    const order = params().get('orderby') || 'menu_order';
    form.elements.orderby.value = order;
    if (order === 'menu_order') return;
    const links = [...document.querySelectorAll('nav.ct-pagination a[href]')];
    const pageBase = location.pathname.replace(/page\/\d+\/$/, '');
    const pageNumber = Number(location.pathname.match(/\/page\/(\d+)\//)?.[1]) || 1;
    const count = Math.max(pageNumber, ...links.map(a => Number(a.pathname.match(/\/page\/(\d+)\//)?.[1]) || 1));
    const cards = (await Promise.all(Array.from({length:count}, async (_, i) => {
      if (i + 1 === pageNumber) return [...list.children];
      const response = await fetch(pageBase + (i ? 'page/' + (i+1) + '/' : ''));
      if (!response.ok) return [];
      return [...new DOMParser().parseFromString(await response.text(), 'text/html').querySelectorAll('main ul.products > li')];
    }))).flat();
    const products = await data();
    const info = new Map(products.map((p,i) => [p.id,{...p, recent:i}]));
    const id = node => Number(node.className.match(/\bpost-(\d+)\b/)?.[1]);
    const product = node => info.get(id(node)) || {};
    cards.sort((a,b) => {
      const x = product(a), y = product(b);
      if (order === 'price') return (x.price-y.price) || (id(a)-id(b));
      if (order === 'price-desc') return (y.price-x.price) || (id(b)-id(a));
      if (order === 'date') return (x.recent-y.recent) || (id(b)-id(a));
      if (order === 'rating') return (y.rating-x.rating) || (id(b)-id(a));
      return id(b)-id(a);
    });
    list.replaceChildren(...cards.slice((pageNumber-1)*9, pageNumber*9));
    list.querySelectorAll('img[data-src]').forEach(img => {
      img.src = img.dataset.src;
      if (img.dataset.srcset) img.srcset = img.dataset.srcset;
    });
    links.forEach(a => { const u = new URL(a.href); u.searchParams.set('orderby', order); a.href=u.href; });
  }

  document.addEventListener('change', e => {
    const f = e.target;
    if (f.matches('select.orderby')) {
      e.stopImmediatePropagation();
      const base = location.pathname.replace(/page\/\d+\/$/, '');
      location.assign(base + '?orderby=' + encodeURIComponent(f.value));
    }
    if (!filters.includes(f)) return;
    e.stopImmediatePropagation();
    const query = params();
    let values = (query.get(f.name) || '').split(',').filter(Boolean);
    if (f.tagName === 'SELECT') values = f.value ? [f.value] : [];
    else if (f.checked) values = [...new Set([...values, f.value])];
    else values = values.filter(v => v !== f.value);
    if (values.length) query.set(f.name, values.join(','));
    else query.delete(f.name);
    query.delete('pagenum');
    updateUrl(query);
  }, true);
  document.addEventListener('click', e => {
    const page = e.target.closest('.local-catalog-pager [data-page]');
    if (page) {
      e.preventDefault();
      e.stopImmediatePropagation();
      const query = params();
      query.set('pagenum',page.dataset.page);
      updateUrl(query);
      (shop || document.querySelector('main .jet-listing-grid')).scrollIntoView({block:'start'});
    }
    if (!e.target.closest('.local-suggestions,.dgwt-wcas-search-wrapp')) hideSuggestions();
  }, true);
  document.addEventListener('input', e => {
    if (e.target.matches('.dgwt-wcas-search-input')) {
      e.stopImmediatePropagation();
      suggest(e.target).catch(hideSuggestions);
    }
  }, true);
  document.addEventListener('keydown', e => {
    if (!e.target.matches('.dgwt-wcas-search-input')) return;
    if (e.key === 'Escape') {hideSuggestions();return;}
    if (e.key === 'Enter') {
      e.preventDefault();
      e.stopImmediatePropagation();
      const choice = suggestions?.querySelectorAll('a')[selectedSuggestion];
      location.assign(choice ? choice.href : searchUrl(e.target.value));
    } else if (suggestions && ['ArrowDown','ArrowUp'].includes(e.key)) {
      const choices = [...suggestions.querySelectorAll('a')];
      if (!choices.length) return;
      e.preventDefault();
      e.stopImmediatePropagation();
      selectedSuggestion = (selectedSuggestion + (e.key === 'ArrowUp' ? -1 : 1) + choices.length) % choices.length;
      choices.forEach((a,i)=>a.classList.toggle('dgwt-wcas-suggestion-selected',i===selectedSuggestion));
    }
  }, true);
  document.addEventListener('submit', e => {
    const input = e.target.querySelector('input[type=search][name=s]');
    if (!input) return;
    e.preventDefault();
    e.stopImmediatePropagation();
    location.assign(searchUrl(input.value));
  }, true);

  if (shop) {
    shop.className = 'jet-listing-grid jet-listing';
    shop.removeAttribute('data-lazy-load');
  }
  render();
  sortArchive();
  window.addEventListener('popstate', render);
  window.addEventListener('resize',hideSuggestions);
  window.addEventListener('scroll',hideSuggestions,{passive:true});
})();
