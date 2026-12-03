(()=>{const bar=document.querySelector('[data-filters]');if(!bar)return;const cards=[...document.querySelectorAll('.item[data-group]:not([data-group="9"])')];function filter(group){for(const c of cards)c.hidden=group!=='all'&&c.dataset.group!==group;for(const b of bar.querySelectorAll('button'))b.setAttribute('aria-pressed',String(b.dataset.pick===group))}bar.hidden=false;bar.addEventListener('click',e=>{const b=e.target.closest('button[data-pick]');if(b)filter(b.dataset.pick)});function reveal(){const el=document.getElementById(location.hash.slice(1));if(el&&el.hidden){filter('all');el.scrollIntoView()}}window.addEventListener('hashchange',reveal);reveal()})();
// Hash links also work with scripting disabled, when the stages read as one continuous page.
(() => {
  const nav = document.querySelector('.stage-nav');
  if (!nav) return;
  const links = [...nav.querySelectorAll('a[href^="#"]')];
  const panels = [...document.querySelectorAll('.product-stage')];
  const first = panels[0];
  function targetPanel() {
    const element = document.getElementById(location.hash.slice(1));
    return element && element.closest('.product-stage');
  }
  function show(panel) {
    for (const item of panels) item.hidden = item !== panel;
    for (const link of links) {
      if (link.hash === '#' + panel.id) link.setAttribute('aria-current','step');
      else link.removeAttribute('aria-current');
    }
  }
  function navigate() {
    const active = targetPanel();
    if (!active) {
      if (['', '#collection', '#workflows', '#series'].includes(location.hash)) show(first);
      return;
    }
    const fromNextLink = document.activeElement?.classList.contains('route-next');
    show(active);
    if (fromNextLink) {
      const heading = active.querySelector('h3');
      heading.tabIndex = -1;
      heading.focus({preventScroll:true});
    }
    nav.scrollIntoView({block:'start'});
  }
  show(targetPanel() || first);
  if (targetPanel()) navigate();
  window.addEventListener('hashchange',navigate);
  window.addEventListener('pageshow',() => {const panel = targetPanel(); if (panel) show(panel);});
})();
