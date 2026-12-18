import {getText} from './utils.js';

export async function loadComponents(root=document) {
  let pending = [
    ...(root.matches?.('[data-component]') ? [root] : []),
    ...root.querySelectorAll('[data-component]:not([data-component-loaded])')
  ];
  while (pending.length) {
    await Promise.all(pending.map(async el => {
      if (el.dataset.componentLoaded) return;
      el.dataset.componentLoaded = 'true';
      try {
        el.innerHTML = await getText(`/components/${el.dataset.component}.html`);
      } catch (err) {
        console.error(err);
        el.insertAdjacentHTML('beforeend','<p class="container" role="alert">This section did not load. <a href="/">Go to homepage</a> or refresh.</p>');
      }
    }));
    pending = [...root.querySelectorAll('[data-component]:not([data-component-loaded])')];
  }
}
