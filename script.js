(() => {
  'use strict';
  const one = (s, root = document) => root.querySelector(s);
  const all = (s, root = document) => [...root.querySelectorAll(s)];
  document.documentElement.classList.add('js');
  const menu = one('.menu-btn'),
    nav = one('#nav');
  menu.hidden = false;
  function showMenu(open) {
    menu.setAttribute('aria-expanded', String(open));
    nav.classList.toggle('show', open);
  }
  menu.addEventListener('click', () => showMenu(!nav.classList.contains('show')));
  document.addEventListener('click', (evt) => {
    if (!menu.contains(evt.target)) showMenu(false);
  });
  document.addEventListener('keydown', (evt) => {
    if (evt.key === 'Escape' && nav.classList.contains('show')) {
      showMenu(false);
      menu.focus();
    }
  });
  document.addEventListener('focusin', (evt) => {
    if (!evt.target.closest('header')) showMenu(false);
  });
  matchMedia('(min-width:841px)').addEventListener('change', () => showMenu(false));
  const links = all('a', nav);
  const observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries)
        if (entry.isIntersecting) {
          for (const a of links) a.classList.toggle('active', a.hash === '#' + entry.target.id);
        }
    },
    { rootMargin: '-15% 0px -65% 0px' },
  );
  all('main>section, .intro').forEach((section) => observer.observe(section));
  function pressed(root, key) {
    all('button', root).forEach((btn) => btn.setAttribute('aria-pressed', String(btn.dataset.key === key)));
  }
  function choose(root, fn) {
    root.addEventListener('click', (event) => {
      const button = event.target.closest('button');
      if (!button) return;
      pressed(root, button.dataset.key);
      fn(button.dataset.key);
    });
  }
  const filters = one('#more .filters'),
    more = one('#more'),
    search = one('.search input');
  let category = 'All';
  filters.hidden = false;
  function filter() {
    const query = search.value.toLowerCase().trim();
    const list = all('.compact');
    for (const card of list) {
      card.hidden =
        (category !== 'All' && card.dataset.category !== category) ||
        !card.textContent.toLowerCase().includes(query);
    }
    one('.empty').hidden = list.some((el) => !el.hidden);
  }
  choose(filters, (key) => {
    category = key;
    filter();
  });
  search.addEventListener('input', filter);
  const panel = one('#cred-actions');
  panel.hidden = false;
  function credentials(group) {
    let count = 0;
    for (const row of all('.credential')) {
      row.hidden = group !== 'All' && group !== row.dataset.group;
      if (!row.hidden) count++;
    }
    one('.readout').textContent = count + ' entries';
  }
  choose(panel, credentials);
  credentials('LinkedIn');
  const modal = one('dialog'),
    copy = one('.modal-copy');
  function openProject(project) {
    if (!modal.showModal) {
      one('.case', project).open = true;
      return;
    }
    const title = one('h3', project).cloneNode(true);
    title.id = 'case-title';
    copy.replaceChildren(
      one('.type', project).cloneNode(true),
      title,
      one('.case-content', project).cloneNode(true),
    );
    if (!modal.open) modal.showModal();
    modal.scrollTop = 0;
  }
  one('.close-btn').addEventListener('click', () => modal.close());
  modal.addEventListener('click', (ev) => {
    if (ev.target === modal || ev.target.closest('a[href^="#"]')) {
      const mention = ev.target.closest('.mention');
      if (mention && !one('[name=topic]').value) one('[name=topic]').value = one('#case-title').textContent;
      modal.close();
    }
  });
  all('.case summary').forEach((el) =>
    el.addEventListener('click', (ev) => {
      if (!modal.showModal) return;
      ev.preventDefault();
      openProject(el.closest('.project'));
    }),
  );
  function showTarget() {
    const item = document.getElementById(location.hash.slice(1));
    if (modal.open) modal.close();
    if (item?.matches('.project')) {
      if (more.contains(item)) {
        more.open = true;
        category = 'All';
        search.value = '';
        pressed(filters, category);
        filter();
      }
      item.scrollIntoView({ block: 'center', behavior: 'instant' });
      openProject(item);
    }
    if (item === more || item?.closest('#servicios')) {
      item.closest('details').open = true;
      item.scrollIntoView({ block: 'start' });
    }
  }
  window.addEventListener('hashchange', showTarget);
  if (location.hash) showTarget();
  all('a[href^="#"]').forEach((a) =>
    a.addEventListener('click', () => {
      if (a.hash === location.hash) showTarget();
    }),
  );
  // These values come from the co-authored study, with CIFAR-10 as the positive class.
  const table = all('#values tbody tr').map((row) => ({
    set: row.dataset.set,
    method: row.cells[0].textContent,
    AUROC: +row.cells[1].textContent,
    FPR95: +row.cells[2].textContent,
  }));
  let set = 'MNIST',
    metric = 'AUROC';
  const chart = one('#chart');
  one('.chart-controls').hidden = false;
  function render() {
    const isArea = metric === 'AUROC';
    const rows = table.filter((row) => row.set === set).sort((a, b) => (a[metric] - b[metric]) * (isArea ? -1 : 1));
    const format = (v) => (isArea ? v.toFixed(4) : (100 * v).toFixed(2) + '%');
    one('#definition').textContent = isArea
      ? 'AUROC measures how well the scores separate familiar and unfamiliar images. Higher is better (0 to 1).'
      : 'FPR95 is the share of unfamiliar images accepted when about 95% of CIFAR-10 images are accepted. Lower is better (0 to 100%).';
    chart.replaceChildren();
    for (const { method, [metric]: value } of rows) {
      const line = document.createElement('div'),
        label = document.createElement('span'),
        meter = document.createElement('span'),
        fill = document.createElement('span'),
        score = document.createElement('b');
      line.className = 'bar';
      label.textContent = method;
      meter.className = 'bar-meter';
      fill.className = 'fill';
      fill.style.transform = 'scaleX(' + value + ')';
      score.textContent = format(value);
      meter.append(fill);
      line.append(label, meter, score);
      chart.append(line);
    }
    const best = rows[0];
    const context = {
      MNIST: 'At the chosen threshold, Energy accepts 20.73% of unfamiliar images, compared with 22.11% for ODIN.',
      SVHN: 'At the chosen threshold, even the best method accepts nearly half of the unfamiliar images.',
      'CIFAR-100':
        'These categories overlap visually with CIFAR-10. Every method accepts over 58% of unfamiliar images at this threshold.',
    };
    one('#finding').textContent =
      set + ' · ' + best.method + ' ranks first with ' + format(best[metric]) + ' ' + metric + '. ' + context[set];
  }
  choose(one('#sets'), (key) => {
    set = key;
    render();
  });
  choose(one('#metric'), (key) => {
    metric = key;
    render();
  });
  render();
  const form = one('form'),
    status = one('#form-status'),
    submit = one('form button');
  form.addEventListener('submit', async (ev) => {
    ev.preventDefault();
    if (submit.disabled) return;
    if (location.protocol === 'file:' || ['localhost', '127.0.0.1'].includes(location.hostname)) {
      status.textContent = 'This local preview cannot send messages. Please use the email link.';
      return;
    }
    status.textContent = 'Sending…';
    submit.disabled = true;
    try {
      const response = await fetch('/', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: new URLSearchParams(new FormData(form)).toString(),
        signal: AbortSignal.timeout(15000),
      });
      if (!response.ok) throw Error();
      form.reset();
      status.textContent = 'Thank you. Your message has been submitted.';
    } catch {
      status.textContent = 'I couldn’t confirm delivery. Please email leonel.silima0@gmail.com.';
    } finally {
      submit.disabled = false;
    }
  });
})();
