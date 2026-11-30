(() => {
  'use strict';
  const cartKey = 'brbat.orcamento.v1';
  const receiptKey = 'brbat.ultimo-orcamento.v1';
  const cartPath = '/carrinho-brbat-distribuidora/';
  const checkoutPath = '/finalizar/';
  const original = new Map();
  let opener;

  function loadCart() {
    try {
      const items = JSON.parse(localStorage.getItem(cartKey) || '[]');
      return items.filter(item => item && typeof item.name === 'string' && /^\d+$/.test(item.id)
        && Number.isSafeInteger(item.qty) && item.qty > 0);
    } catch {
      return [];
    }
  }

  function save(items) {
    localStorage.setItem(cartKey, JSON.stringify(items));
    render(items);
  }

  function localPath(value) {
    if (!value) return '';
    const url = new URL(value, location.href);
    return ['http:', 'https:'].includes(url.protocol) ? url.pathname : '';
  }

  function node(tag, cls, text) {
    const el = document.createElement(tag);
    if (cls) el.className = cls;
    if (text) el.textContent = text;
    return el;
  }

  function link(text, href, cls) {
    const el = node('a', cls, text);
    el.href = href;
    return el;
  }

  function productRow(item) {
    const row = node('div', 'xoo-wsc-product local-cart-row');
    row.dataset.cartId = item.id;
    if (item.image) {
      const photo = link('', localPath(item.path), 'xoo-wsc-img-col');
      const img = node('img');
      img.src = localPath(item.image);
      img.alt = item.name;
      photo.append(img);
      row.append(photo);
    }
    const info = node('div', 'xoo-wsc-sum-col');
    info.append(link(item.name, localPath(item.path), 'xoo-wsc-pname'));
    const controls = node('div', 'local-cart-controls');
    const quantity = node('input', 'xoo-wsc-qty');
    Object.assign(quantity, {type: 'number', value: String(item.qty), min: '0', max: String(item.max), step: String(item.step)});
    quantity.setAttribute('aria-label', 'Quantidade de ' + item.name);
    const remove = node('button', 'local-cart-remove', 'Remover');
    remove.type = 'button';
    remove.setAttribute('aria-label', 'Remover ' + item.name);
    controls.append(quantity, remove);
    info.append(controls);
    row.append(info);
    return row;
  }

  function initial(el) {
    if (!original.has(el)) original.set(el, [...el.childNodes].map(n => n.cloneNode(true)));
    return original.get(el);
  }

  function restore(el) {
    if (el.dataset.localFilled) {
      el.replaceChildren(...initial(el).map(n => n.cloneNode(true)));
      delete el.dataset.localFilled;
    }
  }

  function fill(el, ...children) {
    initial(el);
    el.dataset.localFilled = '1';
    el.replaceChildren(...children);
  }

  function checkout(items) {
    const form = node('form', 'local-quote-form');
    form.dataset.localCheckout = '1';
    form.append(node('h2', '', 'Solicitar orçamento'));
    for (const [label, type] of [['Nome completo', 'text'], ['E-mail', 'email'], ['Telefone', 'tel']]) {
      const wrapper = node('label', '', label);
      const field = node('input', 'input-text');
      field.type = type;
      field.required = true;
      wrapper.append(field);
      form.append(wrapper);
    }
    const summary = node('div', 'local-quote-summary');
    summary.append(node('h3', '', 'Seu pedido'));
    items.forEach(item => summary.append(node('p', '', item.name + ' × ' + item.qty)));
    const send = node('button', 'button alt', 'Solicitar orçamento');
    send.type = 'submit';
    form.append(summary, node('p', 'local-quote-note', 'Demonstração local. Use dados fictícios.'), send);
    return form;
  }

  function render(items = loadCart()) {
    const count = items.reduce((sum, item) => sum + item.qty, 0);
    for (const badge of document.querySelectorAll('.xoo-wsc-items-count,.xoo-wscb-count,.xoo-wsc-sc-count')) badge.textContent = count;

    for (const body of document.querySelectorAll('.xoo-wsc-body,.elementor-widget-woocommerce-cart .woocommerce')) {
      if (!items.length) { restore(body); continue; }
      const list = node('div', 'xoo-wsc-products local-cart-items');
      list.append(...items.map(productRow));
      fill(body, list);
      if (!body.matches('.xoo-wsc-body')) body.append(link('Finalizar orçamento', checkoutPath, 'button checkout-button'));
    }
    for (const buttons of document.querySelectorAll('.xoo-wsc-ft-buttons-cont')) {
      if (!items.length) { restore(buttons); continue; }
      const cls = 'xoo-wsc-ft-btn xoo-wsc-btn ';
      fill(buttons,
        link('Ver carrinho', cartPath, cls + 'xoo-wsc-ft-btn-cart'),
        link('Finalizar orçamento', checkoutPath, cls + 'xoo-wsc-ft-btn-checkout'),
        ...initial(buttons).map(n => n.cloneNode(true)));
    }
    const target = document.querySelector('.elementor-widget-woocommerce-checkout-page .woocommerce');
    if (target) {
      const values = Array.from(target.querySelectorAll('.local-quote-form input'), el => el.value);
      if (items.length) {
        fill(target, checkout(items));
        target.querySelectorAll('input').forEach((el, i) => { el.value = values[i] || ''; });
      } else restore(target);
    }
  }

  function toggleDrawer(open) {
    const modal = document.querySelector('.xoo-wsc-modal');
    if (!modal) return;
    for (const el of [modal, document.body, document.documentElement]) el.classList.toggle('xoo-wsc-cart-active', open);
    if (open) {
      opener = document.activeElement;
      modal.querySelector('.xoo-wsch-close')?.focus({preventScroll: true});
    } else opener?.focus({preventScroll: true});
  }

  function inform(target, message) {
    let status = target.querySelector('[data-local-status]');
    if (!status) {
      status = node('div', 'elementor-message');
      status.dataset.localStatus = '1';
      status.setAttribute('role', 'status');
      target.append(status);
    }
    status.textContent = message;
  }

  function add(button) {
    const form = button.closest('form.cart');
    const field = form?.querySelector('input.qty');
    const id = button.dataset.product_id || button.value;
    if (!/^\d+$/.test(id)) return;
    const step = Math.max(1, Number(field?.step) || 1);
    const max = Number(field?.max) || 100000;
    const qty = Number(field ? field.value : button.dataset.quantity || step);
    const items = loadCart();
    const existing = items.find(i => i.id === id);
    if (!Number.isSafeInteger(qty) || qty <= 0 || (field && !field.checkValidity()) || qty + (existing?.qty || 0) > max) {
      const message = qty + (existing?.qty || 0) > max ? 'Apenas ' + max + ' em estoque.' : 'Selecione uma quantidade em múltiplos de ' + step + '.';
      if (field) {
        field.setCustomValidity(message);
        field.reportValidity();
      } else inform(button.parentElement, message);
      return;
    }
    const card = button.closest('.jet-listing-grid__item,li.product,article.product');
    const image = card?.querySelector('img') || document.querySelector('main img.wp-post-image');
    const productLink = card?.querySelector('a[href*="/produto/"]:not(.add_to_cart_button)');
    const name = (form?.querySelector('.quantity label')?.textContent || '').trim().replace(/\s+quantidade$/i, '')
      || card?.querySelector('.woocommerce-loop-product__title,.elementor-heading-title,.woo-loop-product__title')?.textContent.trim()
      || document.querySelector('main h1')?.textContent.trim() || button.dataset.product_sku || id;
    if (existing) existing.qty += qty;
    else items.push({id, name, step, max, qty, path: localPath(productLink?.href || location.href), image: localPath(image?.dataset.src || image?.src)});
    save(items);
    toggleDrawer(true);
  }

  function cancel(event) {
    event.preventDefault();
    event.stopImmediatePropagation();
  }

  window.addEventListener('click', event => {
    const el = event.target.closest?.('button,a,span,input,.xoo-wsc-basket,.xoo-wsc-cart-trigger,.xoo-wsc-opac');
    if (!el) return;
    const button = el.closest('.add_to_cart_button,.single_add_to_cart_button');
    if (button) {
      cancel(event);
      add(button);
      return;
    }
    const direction = el.closest('.cart .ct-increase,.cart .ct-decrease');
    if (direction) {
      cancel(event);
      const input = direction.parentNode.querySelector('input.qty');
      if (input) {
        if (direction.matches('.ct-increase')) input.stepUp();
        else input.stepDown();
        input.dispatchEvent(new Event('input', {bubbles: true}));
        input.dispatchEvent(new Event('change', {bubbles: true}));
      }
      return;
    }
    if (el.closest('.xoo-wsch-close,.xoo-wsc-cart-close,.xoo-wsc-opac')) {
      cancel(event);
      toggleDrawer(false);
    } else if (el.closest('.xoo-wsc-cart-trigger,.xoo-wsc-basket')) {
      cancel(event);
      toggleDrawer(!document.body.classList.contains('xoo-wsc-cart-active'));
    } else if (el.closest('.local-cart-remove')) {
      cancel(event);
      save(loadCart().filter(i => i.id !== el.closest('[data-cart-id]').dataset.cartId));
    }
  }, true);

  window.addEventListener('input', event => {
    if (event.target.matches('.qty,.local-cart-row input')) event.target.setCustomValidity('');
  }, true);

  window.addEventListener('change', event => {
    const input = event.target;
    if (!input.matches('.local-cart-row input')) return;
    event.stopImmediatePropagation();
    const items = loadCart();
    const item = items.find(i => i.id === input.closest('[data-cart-id]').dataset.cartId);
    if (!item) return;
    if (input.value === '' || !input.reportValidity()) {
      input.value = item.qty;
      return;
    }
    item.qty = Number(input.value);
    save(items.filter(i => i.qty > 0));
  }, true);

  window.addEventListener('submit', event => {
    const form = event.target;
    if (form.matches('form.cart')) {
      cancel(event);
      const button = form.querySelector('.add_to_cart_button,.single_add_to_cart_button');
      if (button) add(button);
    } else if (form.querySelector('[name="reset_cart"]')) {
      cancel(event);
      save([]);
    } else if (form.matches('[data-local-checkout]')) {
      cancel(event);
      if (!form.reportValidity()) return;
      const items = loadCart();
      if (!items.length) { render(items); return; }
      const id = 'LOCAL-' + Date.now().toString(36).toUpperCase();
      sessionStorage.setItem(receiptKey, JSON.stringify({id, items}));
      save([]);
      location.assign('/pedido-realizado-com-sucesso/?orcamento=' + id);
    } else if (form.matches('#loginform, .woocommerce-ResetPassword')) {
      cancel(event);
      inform(form, 'Demonstração local com conta fictícia. Nenhum dado de acesso foi enviado.');
    } else if (form.matches('.elementor-form')) {
      cancel(event);
      if (!form.reportValidity()) return;
      form.reset();
      inform(form, 'Formulário concluído na demonstração local.');
    }
  }, true);

  window.addEventListener('keydown', event => {
    if (event.key === 'Escape' && document.body.classList.contains('xoo-wsc-cart-active')) toggleDrawer(false);
    if (['Enter', ' '].includes(event.key) && event.target.matches('.xoo-wsch-close,.xoo-wsc-cart-trigger,.xoo-wsc-basket')) {
      cancel(event);
      event.target.click();
    }
  });
  window.addEventListener('storage', event => { if (event.key === cartKey || event.key === null) render(); });
  window.addEventListener('pageshow', event => { if (event.persisted) render(); });

  function init() {
    for (const field of document.querySelectorAll('#loginform input[name="log"],#loginform input[name="pwd"],.woocommerce-ResetPassword input[name="user_login"]')) {
      field.readOnly = true;
      field.removeAttribute('name');
      field.autocomplete = 'off';
      field.title = 'Conta fictícia para demonstração local';
      field.addEventListener('focus', () => {field.value = field.type === 'password' ? 'demo-local' : 'demo@example.test';});
    }
    for (const form of document.querySelectorAll('.elementor-form')) {
      for (const tel of form.querySelectorAll('input[type="tel"][pattern]')) tel.pattern = '[0-9+\\(\\) #*.=\\-]+';
    }
    for (const control of document.querySelectorAll('.xoo-wsch-close,.xoo-wsc-cart-trigger,.xoo-wsc-basket')) {
      control.tabIndex = 0;
      control.setAttribute('role', 'button');
      control.setAttribute('aria-label', control.matches('.xoo-wsch-close') ? 'Fechar carrinho' : 'Abrir carrinho');
    }
    if (location.pathname === '/pedido-realizado-com-sucesso/') {
      const id = new URLSearchParams(location.search).get('orcamento');
      const receipt = JSON.parse(sessionStorage.getItem(receiptKey) || 'null');
      const area = document.querySelector('main .elementor-shortcode');
      if (area && id && receipt?.id === id) {
        const list = node('ul');
        receipt.items.forEach(i => list.append(node('li', '', i.name + ' × ' + i.qty)));
        area.replaceChildren(node('p', '', 'Orçamento demonstrativo ' + id), list);
      }
    }
    render();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
