/* ==========================================================================
   위드크린 (withclean.kr) — 인터랙션 스크립트
   ========================================================================== */
(function () {
  'use strict';

  /* ------------------------------------------------------------------
     카카오톡 1:1 상담 링크: https://open.kakao.com/o/siQ9Xf3i
     - index.html 안의 카카오톡 상담 버튼 3곳(히어로 / 상담 신청 / 모바일 하단 바)에
       target="_blank" rel="noopener noreferrer" 로 직접 연결되어 있습니다.
     - 링크를 바꿀 때는 index.html에서 위 주소를 모두 교체하면 됩니다.
  ------------------------------------------------------------------ */

  var TEL = '01045675315'; // 문자 링크에 쓰는 번호 (숫자만)

  /* ---------- 모바일 메뉴 ---------- */
  var header = document.querySelector('.site-header');
  var navToggle = document.querySelector('.nav-toggle');
  var siteNav = document.getElementById('site-nav');

  if (header && navToggle && siteNav) {
    var setNavOpen = function (open) {
      siteNav.classList.toggle('is-open', open);
      navToggle.setAttribute('aria-expanded', open ? 'true' : 'false');
      navToggle.setAttribute('aria-label', open ? '메뉴 닫기' : '메뉴 열기');
    };
    navToggle.addEventListener('click', function () {
      setNavOpen(!siteNav.classList.contains('is-open'));
    });
    siteNav.querySelectorAll('a').forEach(function (a) {
      a.addEventListener('click', function () { setNavOpen(false); });
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && siteNav.classList.contains('is-open')) {
        setNavOpen(false);
        navToggle.focus();
      }
    });
    document.addEventListener('click', function (e) {
      if (siteNav.classList.contains('is-open') && !header.contains(e.target)) {
        setNavOpen(false);
      }
    });
    var mq = window.matchMedia('(min-width: 961px)');
    if (mq.addEventListener) {
      mq.addEventListener('change', function (e) { if (e.matches) setNavOpen(false); });
    }
  }

  /* ---------- 헤더 그림자 + 현재 섹션 표시 ---------- */
  var navLinks = Array.prototype.slice.call(document.querySelectorAll('.nav-link'));
  var navSections = navLinks
    .map(function (a) { return document.querySelector(a.getAttribute('href')); })
    .filter(Boolean);

  var onScroll = function () {
    if (header) header.classList.toggle('is-scrolled', window.scrollY > 8);

    var currentId = '';
    var mark = window.scrollY + 130;
    navSections.forEach(function (sec) {
      if (sec.offsetTop <= mark) currentId = sec.id;
    });
    navLinks.forEach(function (a) {
      var on = currentId !== '' && a.getAttribute('href') === '#' + currentId;
      a.classList.toggle('is-active', on);
      if (on) a.setAttribute('aria-current', 'true');
      else a.removeAttribute('aria-current');
    });
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* ---------- 업종별 탭 ---------- */
  var tabs = Array.prototype.slice.call(document.querySelectorAll('[role="tab"]'));
  if (tabs.length) {
    var panels = tabs.map(function (t) {
      return document.getElementById(t.getAttribute('aria-controls'));
    });

    var activateTab = function (tab, focus) {
      tabs.forEach(function (t, i) {
        var on = t === tab;
        t.classList.toggle('is-active', on);
        t.setAttribute('aria-selected', on ? 'true' : 'false');
        t.tabIndex = on ? 0 : -1;
        if (panels[i]) panels[i].hidden = !on;
      });
      if (focus) tab.focus();
    };

    tabs.forEach(function (tab, i) {
      tab.addEventListener('click', function () { activateTab(tab, false); });
      tab.addEventListener('keydown', function (e) {
        var next = null;
        if (e.key === 'ArrowRight') next = (i + 1) % tabs.length;
        else if (e.key === 'ArrowLeft') next = (i - 1 + tabs.length) % tabs.length;
        else if (e.key === 'Home') next = 0;
        else if (e.key === 'End') next = tabs.length - 1;
        if (next !== null) {
          e.preventDefault();
          activateTab(tabs[next], true);
        }
      });
    });

    var initial = tabs.filter(function (t) { return t.getAttribute('aria-selected') === 'true'; })[0] || tabs[0];
    activateTab(initial, false);
  }

  /* ---------- FAQ: 하나만 열리도록 ---------- */
  var faqItems = Array.prototype.slice.call(document.querySelectorAll('.faq__item'));
  faqItems.forEach(function (item) {
    item.addEventListener('toggle', function () {
      if (item.open) {
        faqItems.forEach(function (other) {
          if (other !== item && other.open) other.open = false;
        });
      }
    });
  });

  /* ---------- 문자 상담 신청 폼 ---------- */
  var form = document.getElementById('sms-form');
  if (form) {
    var fSpace = document.getElementById('f-space');
    var fType = document.getElementById('f-type');
    var fArea = document.getElementById('f-area');
    var fMsg = document.getElementById('f-msg');
    var preview = document.getElementById('sms-preview');
    var statusEl = document.getElementById('sms-status');
    var copyBtn = document.getElementById('sms-copy');

    var buildMessage = function () {
      var lines = ['[위드크린 무료 상담 신청]'];
      var space = fSpace.value.trim();
      var type = fType.value.trim();
      var area = fArea.value.trim();
      var msg = fMsg.value.trim();
      if (space) lines.push('· 업체/공간: ' + space);
      if (type) lines.push('· 업종: ' + type);
      if (area) lines.push('· 지역: ' + area);
      lines.push('· 문의: ' + (msg || '무료 현장 방문 견적 상담 문의드립니다.'));
      return lines.join('\n');
    };

    var updatePreview = function () {
      preview.textContent = buildMessage();
      statusEl.textContent = '';
    };
    [fSpace, fType, fArea, fMsg].forEach(function (el) {
      el.addEventListener('input', updatePreview);
      el.addEventListener('change', updatePreview);
    });
    updatePreview();

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var msg = buildMessage();
      var isIOS = /iPad|iPhone|iPod/.test(navigator.userAgent) ||
        (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
      var link = 'sms:' + TEL + (isIOS ? '&' : '?') + 'body=' + encodeURIComponent(msg);
      statusEl.textContent = '문자 앱이 열리지 않으면 [내용 복사] 후 ' + '010-4567-5315' + '로 보내주세요.';
      window.location.href = link;
    });

    var copyText = function (text) {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        return navigator.clipboard.writeText(text);
      }
      return new Promise(function (resolve, reject) {
        var ta = document.createElement('textarea');
        ta.value = text;
        ta.setAttribute('readonly', '');
        ta.style.position = 'fixed';
        ta.style.top = '-1000px';
        document.body.appendChild(ta);
        ta.select();
        try {
          document.execCommand('copy') ? resolve() : reject(new Error('copy failed'));
        } catch (err) {
          reject(err);
        } finally {
          document.body.removeChild(ta);
        }
      });
    };

    if (copyBtn) {
      copyBtn.addEventListener('click', function () {
        var original = copyBtn.innerHTML;
        copyText(buildMessage())
          .then(function () {
            statusEl.textContent = '상담 내용이 복사되었습니다. 문자 앱에서 010-4567-5315로 보내주세요.';
            copyBtn.textContent = '복사됨!';
            setTimeout(function () { copyBtn.innerHTML = original; }, 2000);
          })
          .catch(function () {
            statusEl.textContent = '복사가 되지 않았어요. 미리보기 내용을 길게 눌러 복사해 주세요.';
          });
      });
    }
  }
})();
