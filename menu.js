// 모바일 햄버거 메뉴 (모든 페이지 공통)
(function () {
    const header = document.querySelector('header');
    const nav = header && header.querySelector('nav');
    if (!header || !nav) return;

    nav.id = nav.id || 'site-nav';

    const btn = document.createElement('button');
    btn.className = 'menu-toggle';
    btn.type = 'button';
    btn.setAttribute('aria-label', '메뉴 열기');
    btn.setAttribute('aria-controls', nav.id);
    btn.setAttribute('aria-expanded', 'false');
    btn.innerHTML = '<span></span><span></span><span></span>';
    header.appendChild(btn);

    function setOpen(open) {
        header.classList.toggle('nav-open', open);
        btn.setAttribute('aria-expanded', String(open));
        btn.setAttribute('aria-label', open ? '메뉴 닫기' : '메뉴 열기');
    }

    btn.addEventListener('click', () => setOpen(!header.classList.contains('nav-open')));

    // 메뉴 항목을 누르면 닫기
    nav.querySelectorAll('a').forEach(a => a.addEventListener('click', () => setOpen(false)));

    // 메뉴 바깥을 누르거나 ESC를 누르면 닫기
    document.addEventListener('click', (e) => {
        if (!header.contains(e.target)) setOpen(false);
    });
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') setOpen(false);
    });

    // 화면이 넓어지면 자동으로 닫기
    window.addEventListener('resize', () => {
        if (window.innerWidth > 900) setOpen(false);
    });
})();
