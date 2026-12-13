const select = s => document.querySelector(s);
const toggle = select('.menuBtn'), drawer = select('#drawer');
function menu(open) {
  toggle.setAttribute('aria-expanded', String(open));
  drawer.hidden = !open;
}
toggle.onclick = () => menu(drawer.hidden);
drawer.onclick = e => { if (e.target.closest('a')) menu(false); };
document.addEventListener('keydown', e => {
  if (e.key === 'Escape' && !drawer.hidden) { menu(false); toggle.focus(); }
});
document.addEventListener('click', e => { if (!e.target.closest('header')) menu(false); });
matchMedia('(min-width: 1001px)').addEventListener('change',()=>menu(false));
const search=select('input'), filters=[...document.querySelectorAll('.filters button')];
const cards=[...document.querySelectorAll('.service')];
let kind=0;
function normalize(s) { return s.toLowerCase().replaceAll('ё','е').trim(); }
function update() {
  const q=normalize(search.value);
  filters.forEach((b,i)=>b.setAttribute('aria-pressed',String(i===kind && !q)));
  for (const card of cards) {
    const group=normalize(card.querySelector('summary').textContent).includes(q);
    let found=false;
    for (const a of card.querySelectorAll('a')) {
      a.hidden=!group && !normalize(a.textContent).includes(q);
      if (!a.hidden) found=true;
    }
    card.hidden=q ? !found : Number(card.dataset.kind)!==kind;
    card.open=!!q && found;
  }
  select('#empty').hidden=cards.some(c=>!c.hidden);
}
filters.forEach((b,i)=>b.onclick=()=>{kind=i;search.value='';update();});
search.addEventListener('input',update);
update();
