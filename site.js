// Hiệu ứng dùng chung: hiện dần khi cuộn tới. Phần tử đang trong màn hình lúc tải trang giữ nguyên (không ẩn).
(() => {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches || !('IntersectionObserver' in window)) return;
  const SEL = '.lib-item, .bt-shots figure, .bt-col, .bt-plan li, .clip, .contrast-row, .goal, .pr, .walk, .state, .lv, .fix, .uat-big, .end, .fcard, .frame, .mhead-copy, .flow, .section-title, .section-lede, .legend, .sw, .type-row, .scale-row, .tile, .shadow-card, .panel, .comp, .gallery a, .asset, .field, .meta-item, .check, .block-head, .store-head';
  const io = new IntersectionObserver((entries) => {
    let k = 0;
    entries.forEach((en) => {
      if (!en.isIntersecting) return;
      const el = en.target;
      el.style.setProperty('--d', `${Math.min(k, 6) * 70}ms`);
      k += 1;
      el.classList.add('in');
      io.unobserve(el);
      el.addEventListener('transitionend', () => { el.classList.remove('rv', 'in'); el.style.removeProperty('--d'); }, { once: true });
    });
  }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
  const arm = () => {
    document.querySelectorAll(SEL).forEach((el) => {
      if (el.dataset.rv) return;
      el.dataset.rv = '1';
      if (el.getBoundingClientRect().top < innerHeight * 0.92) return;
      el.classList.add('rv');
      io.observe(el);
    });
  };
  window.armReveal = arm;
  requestAnimationFrame(arm);
})();

// Video thao tác: chỉ tải và phát khi đang nằm trong màn hình (tiết kiệm dữ liệu trên điện thoại).
(() => {
  const vids = document.querySelectorAll('video[data-src]');
  if (!vids.length) return;
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const load = (v) => { if (!v.src) { v.src = v.dataset.src; v.load(); } };
  if (!('IntersectionObserver' in window)) { vids.forEach(load); return; }
  const io = new IntersectionObserver((entries) => entries.forEach((en) => {
    const v = en.target;
    if (en.isIntersecting) { load(v); if (!reduce) v.play().catch(() => {}); } else v.pause();
  }), { rootMargin: '200px 0px', threshold: 0.25 });
  vids.forEach((v) => io.observe(v));
})();
