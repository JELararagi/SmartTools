(()=>{const bar=document.querySelector('[data-filters]');if(!bar)return;const cards=[...document.querySelectorAll('.item[data-group]:not([data-group="9"])')];function filter(group){for(const c of cards)c.hidden=group!=='all'&&c.dataset.group!==group;for(const b of bar.querySelectorAll('button'))b.setAttribute('aria-pressed',String(b.dataset.pick===group))}bar.hidden=false;bar.addEventListener('click',e=>{const b=e.target.closest('button[data-pick]');if(b)filter(b.dataset.pick)});function reveal(){const el=document.getElementById(location.hash.slice(1));if(el&&el.hidden){filter('all');el.scrollIntoView()}}window.addEventListener('hashchange',reveal);reveal()})();
// Hash links also work with scripting disabled, when the stages read as one continuous page.
(() => {
  const nav = document.querySelector('[data-production-nav]');
  if (!nav) return;
  const links = [...nav.querySelectorAll('a[href^="#"]')];
  const panels = [...document.querySelectorAll('.product-stage')];
  const catalog = document.getElementById('all-products');
  function targetPanel() {
    const element = document.getElementById(location.hash.slice(1));
    return element && element.closest('.product-stage');
  }
  function show(panel) {
    catalog.dataset.view = panel ? 'stage' : 'catalog';
    for (const item of panels) item.hidden = Boolean(panel) && item !== panel;
    for (const link of links) {
      if (panel && link.hash === '#' + panel.id) link.setAttribute('aria-current','step');
      else link.removeAttribute('aria-current');
    }
  }
  function navigate() {
    const panel = targetPanel();
    show(panel);
    if (panel) {
      const heading = panel.querySelector('h3');
      heading.tabIndex = -1;
      heading.focus({preventScroll:true});
      panel.scrollIntoView({block:'start'});
    }
  }
  navigate();
  window.addEventListener('hashchange',navigate);
  window.addEventListener('pageshow',() => {show(targetPanel());});
})();

// 使用例の分野の絞り込み
(()=>{const bar=document.querySelector('[data-use-filter]');if(!bar)return;const cards=[...document.querySelectorAll('#projects [data-fields]')];const groups=[...document.querySelectorAll('#projects .use-group')];function pick(k){for(const c of cards)c.hidden=k!=='all'&&!c.dataset.fields.split(' ').includes(k);for(const g of groups)g.hidden=![...g.querySelectorAll('[data-fields]')].some(c=>!c.hidden);for(const b of bar.querySelectorAll('button'))b.setAttribute('aria-pressed',String(b.dataset.pick===k))}bar.hidden=false;bar.addEventListener('click',e=>{const b=e.target.closest('button[data-pick]');if(b)pick(b.dataset.pick)});function reveal(){const id=location.hash.slice(1);const el=id&&document.getElementById(id);if(el&&el.closest('#projects')&&(el.hidden||el.closest('[hidden]'))){pick('all');el.scrollIntoView()}}window.addEventListener('hashchange',reveal);reveal()})();

// A bookmark can point straight to an individual workflow on the overview.
(() => {
  const reveal = () => {
    const target = document.getElementById(location.hash.slice(1));
    const stage = target && target.closest('details.retail-stage');
    if (stage) stage.open = true;
  };
  window.addEventListener('hashchange', reveal);
  reveal();
})();

(()=>{function reveal(){let target=document.getElementById(decodeURIComponent(location.hash.slice(1)));if(!target)return;let parent=target;while(parent){if(parent.tagName==='DETAILS')parent.open=true;parent=parent.parentElement}if(target.id.startsWith('buy-')){let detail=target.querySelector('details');if(detail)detail.open=true}}function start(){reveal();window.addEventListener('hashchange',reveal);const select=document.getElementById('pick-tool');if(!select)return;const box=select.closest('.archive-picker'),groups=[...document.querySelectorAll('.study-group')],cards=[...document.querySelectorAll('[data-roles]')],rows=[...document.querySelectorAll('[data-study]')];if(!box)return;box.hidden=false;function filter(){const pid=select.value;for(const el of cards)el.hidden=!!pid&&!el.dataset.roles.split(' ').includes(pid);for(const el of rows){el.hidden=!!pid&&el.dataset.study!==pid;if(pid)el.open=!el.hidden}for(const group of groups){group.hidden=!!pid&&!group.querySelector('[data-study]:not([hidden])');if(pid)group.open=!group.hidden}const n=cards.filter(el=>!el.hidden).length;document.getElementById('matches').textContent=document.documentElement.lang==='en'?n+' projects':n+'件の作品'}const param=new URLSearchParams(location.search).get('tool');
if(param && [...select.options].some(option=>option.value===param))select.value=param;
function workLinks(){
  const id=select.value;
  const grid=document.getElementById('finished-works');
  if(grid && cards.length){
    const ordered=id?[...cards].sort((a,b)=>Number(!!JSON.parse(b.dataset.lookOptions||'{}')[id]?.primary)-Number(!!JSON.parse(a.dataset.lookOptions||'{}')[id]?.primary)):cards;
    for(const card of ordered) if(card.parentElement===grid)grid.append(card);
  }
  for(const card of cards){
    const kit=card.querySelector('.kit-line');
    if(!kit)continue;
    const imageLink=card.querySelector(':scope > a');
    const image=imageLink.querySelector('img');
    if (!card.dataset.baseHref) {
      card.dataset.baseHref=imageLink.getAttribute('href');
      image.dataset.originalSrc=image.getAttribute('src');
      image.dataset.originalAlt=image.alt;
    }
    const look=JSON.parse(card.dataset.lookOptions||'{}')[id];
    const originalHref=card.dataset.baseHref;
    const base=originalHref.split("#")[0];
    const visibleMatch=id && !card.hidden;
    const src=visibleMatch?(look?.image||card.dataset.workImage):image.dataset.originalSrc;
    if (src && image.getAttribute('src')!==src) image.setAttribute('src',src);
    image.alt=visibleMatch?(look?.alt||card.querySelector('h3').textContent):image.dataset.originalAlt;
    imageLink.setAttribute('href',visibleMatch?base+'#part-'+id:originalHref);
    card.style.order=visibleMatch && look?.primary?'-1':'';
    const old=kit.querySelector('.work-use-link');
    if(old)old.remove();
    const caption=card.querySelector('h3 + p');
    if(caption && card.dataset.useCopy){
      if(caption.dataset.original===undefined)caption.dataset.original=caption.textContent;
      const examples=JSON.parse(card.dataset.useCopy);
      caption.textContent=look?.alt||examples[id]||caption.dataset.original;
    }
    if(!id||card.hidden)continue;
    const link=document.createElement('a');
    link.className='work-use-link';
    link.href=base+'#part-'+id;
    const name=select.selectedOptions[0].textContent.trim();
    link.textContent=document.documentElement.lang==='en'?'See '+name+' in this project →':name+' を使った工程を見る →';
    kit.append(link);
  }
}
select.addEventListener('change',()=>{
  filter();workLinks();
  const url=new URL(location.href);
  if(select.value)url.searchParams.set('tool',select.value);else url.searchParams.delete('tool');
  history.replaceState(null,'',url);
});
filter();workLinks()}if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',start);else start()})();
document.addEventListener('input', (event) => {
  const slider = event.target.closest('.ev-loupe input[type="range"]');
  if (slider) slider.closest('.ev-loupe').querySelector('.ev-compare').style.setProperty('--edge', slider.value + '%');
});

document.addEventListener('click', async event => {
  const button = event.target.closest('[data-course-copy]');
  if (!button) return;
  const code = button.parentElement.querySelector('pre code');
  const english = document.documentElement.lang.startsWith('en');
  try {
    await navigator.clipboard.writeText(code.textContent);
    button.textContent = english ? 'Copied' : 'コピーしました';
  } catch {
    const range = document.createRange();
    range.selectNodeContents(code);
    const selection = window.getSelection();
    selection.removeAllRanges();
    selection.addRange(range);
    button.textContent = english ? 'Selection ready · Ctrl+C / ⌘C' : '全文を選択しました · Ctrl+C / ⌘C';
  }
});

/* Existing bookmarks for operation guides now resolve to the reference library. */
(() => {
  if (!document.getElementById('finished-works')) return;
  function openControlGuide() {
    if (/^#(?:study-[A-Za-z0-9]+|workflow-examples|tool-examples)$/.test(location.hash)) {
      location.replace('uses.html' + location.hash);
    }
  }
  window.addEventListener('hashchange', openControlGuide);
  openControlGuide();
})();
