/* ===========================================================
   Speculum × Samsung — Landing Page
   =========================================================== */
document.addEventListener('DOMContentLoaded', function () {

  /* --- Ano no footer --- */
  var y = document.getElementById('year');
  if (y) y.textContent = new Date().getFullYear();

  /* --- Menu mobile --- */
  var toggle = document.getElementById('navToggle');
  var nav = document.getElementById('nav');
  if (toggle && nav) {
    toggle.addEventListener('click', function () {
      nav.classList.toggle('open');
      toggle.classList.toggle('open');
    });
    nav.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', function () {
        nav.classList.remove('open');
        toggle.classList.remove('open');
      });
    });
  }

  /* --- Tabs da gama --- */
  var tabs = document.querySelectorAll('#gamaTabs .tab');
  var panels = document.querySelectorAll('.model-panel');
  tabs.forEach(function (tab) {
    tab.addEventListener('click', function () {
      var target = tab.getAttribute('data-target');
      tabs.forEach(function (t) { t.classList.remove('is-active'); });
      panels.forEach(function (p) { p.classList.remove('is-active'); });
      tab.classList.add('is-active');
      var panel = document.getElementById(target);
      if (panel) panel.classList.add('is-active');
    });
  });

  /* --- Reveal on scroll --- */
  var reveals = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
      });
    }, { threshold: 0.12 });
    reveals.forEach(function (el) { io.observe(el); });
  } else {
    reveals.forEach(function (el) { el.classList.add('in'); });
  }

  /* --- Modal de detalhe (fichas de equipamento / tecnologia) --- */
  var modal = document.getElementById('detailModal');
  var modalBody = document.getElementById('modalBody');
  var modalDialog = modal ? modal.querySelector('.modal-dialog') : null;
  var lastFocus = null;

  function openModal(key) {
    var src = document.getElementById('src-' + key);
    if (!src || !modal) return;
    lastFocus = document.activeElement;
    modalBody.innerHTML = src.innerHTML;
    var title = modalBody.querySelector('.md-title');
    if (title && modalDialog) modalDialog.setAttribute('aria-label', title.textContent);
    modal.classList.add('open');
    modal.setAttribute('aria-hidden', 'false');
    document.body.classList.add('modal-open');
    modalBody.scrollTop = 0;
    var closeBtn = modal.querySelector('.modal-close');
    if (closeBtn) closeBtn.focus();
  }
  function closeModal() {
    if (!modal) return;
    modal.classList.remove('open');
    modal.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('modal-open');
    if (lastFocus && lastFocus.focus) lastFocus.focus();
  }

  document.querySelectorAll('[data-modal]').forEach(function (btn) {
    btn.addEventListener('click', function () { openModal(btn.getAttribute('data-modal')); });
  });
  if (modal) {
    modal.querySelectorAll('[data-close]').forEach(function (el) {
      el.addEventListener('click', closeModal);
    });
  }
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && modal && modal.classList.contains('open')) closeModal();
  });
  // Deep-link: abrir ficha via #ficha-<chave> (ex: ...#ficha-r20)
  if (location.hash.indexOf('#ficha-') === 0) {
    openModal(location.hash.replace('#ficha-', ''));
  }

  /* --- Header sombra ao fazer scroll --- */
  var header = document.querySelector('.site-header');
  window.addEventListener('scroll', function () {
    if (header) header.style.boxShadow = window.scrollY > 10 ? '0 6px 24px rgba(11,46,79,.08)' : 'none';
  });
});
