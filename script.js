/* ============================================================
   Geek 招新网站 — 交互脚本
   导航 / 邮箱复制 / 问答折叠 / 二维码弹窗 / 滚动效果
   ============================================================ */
(function () {
  'use strict';

  /* ---------- 工具：Toast 提示 ---------- */
  var toastEl = document.getElementById('toast');
  var toastTimer = null;
  function showToast(message) {
    if (!toastEl) return;
    toastEl.textContent = message;
    toastEl.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () {
      toastEl.classList.remove('show');
    }, 2200);
  }

  /* ---------- 邮箱复制到剪贴板 ---------- */
  function copyText(text) {
    if (navigator.clipboard && window.isSecureContext) {
      return navigator.clipboard.writeText(text);
    }
    // 兼容非 HTTPS / 本地环境
    return new Promise(function (resolve, reject) {
      var ta = document.createElement('textarea');
      ta.value = text;
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      try {
        var ok = document.execCommand('copy');
        document.body.removeChild(ta);
        ok ? resolve() : reject(new Error('copy failed'));
      } catch (e) {
        document.body.removeChild(ta);
        reject(e);
      }
    });
  }

  var emailBtn = document.getElementById('btn-email');
  if (emailBtn) {
    emailBtn.addEventListener('click', function () {
      var email = emailBtn.getAttribute('data-email') || 'newthread_geek@outlook.com';
      copyText(email).then(function () {
        showToast('邮箱已复制：' + email);
      }).catch(function () {
        showToast('复制失败，请手动复制：' + email);
      });
    });
  }

  /* ---------- 二维码弹窗 ---------- */
  var qrModal = document.getElementById('qrModal');
  var qqBtn = document.getElementById('btn-qq');

  function openModal() {
    if (!qrModal) return;
    qrModal.hidden = false;
    document.body.style.overflow = 'hidden';
  }
  function closeModal() {
    if (!qrModal) return;
    qrModal.hidden = true;
    document.body.style.overflow = '';
  }

  if (qqBtn) qqBtn.addEventListener('click', openModal);

  if (qrModal) {
    qrModal.querySelectorAll('[data-close-modal]').forEach(function (el) {
      el.addEventListener('click', closeModal);
    });
  }
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') {
      closeModal();
      closeDropdown();
    }
  });

  /* ---------- 导航下拉（移动端点击也能打开） ---------- */
  var navIntro = document.getElementById('nav-intro');
  var introLink = navIntro ? navIntro.querySelector('.nav-link') : null;
  function closeDropdown() {
    if (navIntro) navIntro.classList.remove('open');
  }
  if (introLink && navIntro) {
    introLink.addEventListener('click', function (e) {
      // 小屏下点击切换下拉面板；大屏 hover 由 CSS 处理
      if (window.matchMedia('(max-width: 900px)').matches) {
        e.preventDefault();
        navIntro.classList.toggle('open');
      } else {
        closeDropdown();
      }
    });
  }
  document.addEventListener('click', function (e) {
    if (navIntro && !navIntro.contains(e.target)) closeDropdown();
  });

  /* ---------- Q&A 点击展开 / 收起 ---------- */
  var qaButtons = document.querySelectorAll('.qa-question');
  qaButtons.forEach(function (btn) {
    btn.addEventListener('click', function () {
      var item = btn.closest('.qa-item');
      var wasActive = item.classList.contains('active');
      // 手风琴：先全部收起
      document.querySelectorAll('.qa-item').forEach(function (it) {
        it.classList.remove('active');
        var b = it.querySelector('.qa-question');
        if (b) b.setAttribute('aria-expanded', 'false');
      });
      if (!wasActive) {
        item.classList.add('active');
        btn.setAttribute('aria-expanded', 'true');
      }
    });
  });

  /* ---------- 返回顶部 ---------- */
  var backTop = document.getElementById('backToTop');
  function onScroll() {
    if (backTop) {
      if (window.scrollY > 500) backTop.classList.add('show');
      else backTop.classList.remove('show');
    }
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  if (backTop) {
    backTop.addEventListener('click', function () {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  /* ---------- 滚动出现动画 ---------- */
  var revealEls = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.08, rootMargin: '0px 0px -40px 0px' });
    revealEls.forEach(function (el) { observer.observe(el); });
  } else {
    revealEls.forEach(function (el) { el.classList.add('visible'); });
  }
})();
