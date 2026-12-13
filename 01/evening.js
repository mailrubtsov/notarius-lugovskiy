(() => {
  const guides = [...document.querySelectorAll('.guide')];
  function closeMenus(inside) {
    for (const menu of guides) if (!menu.contains(inside)) menu.open = false;
  }
  document.addEventListener('click', event => closeMenus(event.target.closest('a') ? null : event.target));
  document.addEventListener('focusin', event => closeMenus(event.target));
  document.addEventListener('keydown', event => {
    if (event.key !== 'Escape') return;
    const guide = guides.find(el => el.open && el.offsetWidth);
    if (guide && !guide.closest('#drawer')) guide.querySelector('summary').focus();
    closeMenus(null);
  });
  const hour = document.querySelector('#hour');
  const minute = document.querySelector('#minute');
  const now = document.querySelector('#now');
  const clock = new Intl.DateTimeFormat('ru-RU', {timeZone:'Europe/Moscow',hour:'2-digit',minute:'2-digit',hourCycle:'h23'});
  let timer;
  function setTime() {
    clearTimeout(timer);
    const date = new Date();
    const [h,m] = clock.format(date).split(':').map(Number);
    hour.setAttribute('transform','rotate(' + ((h%12)*30 + m/2) + ')');
    minute.setAttribute('transform','rotate(' + m*6 + ')');
    now.textContent = clock.format(date);
    if (!document.hidden) timer = setTimeout(setTime, 60100-date.getSeconds()*1000-date.getMilliseconds());
  }
  setTime();
  document.addEventListener('visibilitychange',setTime);
  const city = document.querySelector('.diorama');
  const replay = city.querySelector('.replay');
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const scenes = document.querySelectorAll('.scene');
  let observer;
  function configure() {
    observer?.disconnect();
    replay.hidden = reduced.matches;
    scenes.forEach(el => el.classList.remove('lit'));
    if (reduced.matches || !('IntersectionObserver' in window)) return;
    observer = new IntersectionObserver(entries => {
      entries.forEach(({target,isIntersecting}) => {
        if (isIntersecting) {
          target.classList.add('lit');
          observer.unobserve(target);
        }
      });
    },{threshold:0.14});
    scenes.forEach(el => observer.observe(el));
  }
  configure();
  reduced.addEventListener('change',configure);
  replay.onclick = () => {
    city.classList.remove('lit');
    void city.offsetWidth;
    city.classList.add('lit');
  };
})();
