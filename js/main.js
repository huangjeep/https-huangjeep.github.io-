// 卡片滚动淡入动画
(function () {
  const cards = document.querySelectorAll('.post-card');
  if (!('IntersectionObserver' in window)) {
    cards.forEach(function (c) { c.classList.add('in'); });
    return;
  }
  const io = new IntersectionObserver(function (entries) {
    entries.forEach(function (e, i) {
      if (e.isIntersecting) {
        setTimeout(function () { e.target.classList.add('in'); }, i * 90);
        io.unobserve(e.target);
      }
    });
  }, { threshold: 0.12 });
  cards.forEach(function (c) { io.observe(c); });
})();
