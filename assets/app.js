/* THE DOING KIND. — page router + contact helpers (no build step, no library) */
document.documentElement.classList.add('js');
{
  const PAGES = ['home', 'about', 'services', 'projects', 'contact'];
  const pages = document.querySelectorAll('.page');
  const navLinks = document.querySelectorAll('[data-nav]');
  const menu = document.getElementById('menu');
  const burger = document.getElementById('burger');
  const mobile = window.matchMedia('(max-width: 820px)');

  const setMenu = open => {
    menu.classList.toggle('open', open);
    burger.setAttribute('aria-expanded', String(open));
    document.body.style.overflow = open ? 'hidden' : '';
    menu.inert = mobile.matches && !open;
  };

  const show = () => {
    const name = location.hash.slice(1);
    const id = PAGES.includes(name) ? name : 'home';
    pages.forEach(p => p.classList.toggle('on', p.dataset.page === id));
    navLinks.forEach(a => {
      const on = a.dataset.nav === id;
      a.classList.toggle('on', on);
      on ? a.setAttribute('aria-current', 'page') : a.removeAttribute('aria-current');
    });
    const page = document.querySelector('.page.on');
    document.title = page.dataset.title;
    window.scrollTo(0, 0);
    setMenu(false);
  };

  window.addEventListener('hashchange', show);
  burger.addEventListener('click', () => setMenu(!menu.classList.contains('open')));
  mobile.addEventListener('change', () => setMenu(false));
  document.addEventListener('keydown', e => { if (e.key === 'Escape') setMenu(false); });
  // same-page link click (hash unchanged) still scrolls to top
  document.addEventListener('click', e => {
    const a = e.target.closest('a[href^="#"]');
    if (a && a.getAttribute('href') === location.hash) { window.scrollTo(0, 0); setMenu(false); }
  });
  show();

  /* ---- gentle reveal on scroll ---- */
  const rv = document.querySelectorAll('.rv');
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver(es => es.forEach(e => {
      if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
    }), { rootMargin: '0px 0px -8% 0px' });
    rv.forEach(el => io.observe(el));
  } else rv.forEach(el => el.classList.add('in'));
  // safety net: anything already on screen after a page switch is shown
  const sweep = () => setTimeout(() => document.querySelectorAll('.page.on .rv:not(.in)').forEach(el => {
    if (el.getBoundingClientRect().top < innerHeight) el.classList.add('in');
  }), 900);
  window.addEventListener('hashchange', sweep); sweep();

  /* ---- copy helpers ---- */
  const toast = document.getElementById('toast');
  const say = msg => { toast.textContent = msg; clearTimeout(say.t); say.t = setTimeout(() => toast.textContent = '', 3000); };
  const copy = async (text, ok) => {
    try { await navigator.clipboard.writeText(text); say(ok); return true; }
    catch {
      const t = document.createElement('textarea');
      t.value = text; t.style.position = 'fixed'; t.style.opacity = '0';
      document.body.appendChild(t); t.select();
      let done = false; try { done = document.execCommand('copy'); } catch {}
      t.remove();
      say(done ? ok : '복사가 막혀 있어요. 주소를 길게 눌러 직접 복사해 주세요.');
      return done;
    }
  };
  const MAIL = 'contact@thedoingkind.kr';
  document.getElementById('copyMail').addEventListener('click', () => copy(MAIL, '이메일 주소를 복사했어요.'));

  /* ---- inquiry form → prefilled mail ---- */
  const form = document.getElementById('inqForm');
  const out = document.getElementById('fOut');
  const outText = document.getElementById('fText');
  form.addEventListener('submit', e => {
    e.preventDefault();
    const brand = form.brand.value.trim();
    const contact = form.contact.value.trim();
    form.brand.classList.toggle('bad', !brand);
    form.contact.classList.toggle('bad', !contact);
    if (!brand || !contact) { (brand ? form.contact : form.brand).focus(); return; }
    const type = form.type.value;
    const body = [
      `브랜드명: ${brand}`,
      `담당자 연락처: ${contact}`,
      `프로젝트 유형: ${type}`,
      `예상 일정: ${form.when.value}`,
      '',
      '(문의 내용을 자유롭게 적어 주세요)'
    ].join('\n');
    const subject = `[프로젝트 문의] ${brand} · ${type}`;
    outText.textContent = `받는 사람: ${MAIL}\n제목: ${subject}\n\n${body}`;
    out.hidden = false;
    try { location.href = `mailto:${MAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`; } catch {}
  });
  document.getElementById('copyForm').addEventListener('click', () =>
    copy(outText.textContent, '문의 내용을 복사했어요. 메일로 붙여 넣어 보내 주세요.'));
}

/* header: compact after scroll */
(function(){var g=document.querySelector('.gnb');if(!g)return;var f=function(){g.classList.toggle('scrolled',window.scrollY>24)};window.addEventListener('scroll',f,{passive:true});f();})();
