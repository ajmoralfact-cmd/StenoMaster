/* ==========================================================================
   Steno Master — Shared Helper for Dedicated SEO Landing Pages
   Loads genuine live passages from /api/passages without exposing official_text
   ========================================================================== */
(function () {
  function initTheme() {
    var saved = localStorage.getItem('stenomaster_theme') || 'light';
    document.documentElement.setAttribute('data-theme', saved);
    updateThemeIcon(saved);
  }

  function updateThemeIcon(theme) {
    var btn = document.getElementById('seoThemeToggle');
    if (btn) {
      btn.textContent = theme === 'dark' ? '☀️' : '🌙';
      btn.setAttribute('aria-label', theme === 'dark' ? 'लाइट मोड' : 'डार्क मोड');
    }
  }

  window.toggleSeoTheme = function () {
    var cur = document.documentElement.getAttribute('data-theme') || 'light';
    var next = cur === 'dark' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', next);
    localStorage.setItem('stenomaster_theme', next);
    updateThemeIcon(next);
  };

  function escapeHtml(str) {
    return String(str || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function formatDuration(sec, isEn) {
    var s = parseInt(sec || 300, 10);
    var m = Math.floor(s / 60);
    var rem = s % 60;
    if (isEn) {
      return rem > 0 ? m + 'm ' + rem + 's' : m + ' min';
    }
    return rem > 0 ? m + ' मि. ' + rem + ' से.' : m + ' मिनट';
  }

  function getPracticeHref(passageId, isFree) {
    if (isFree) {
      return '/practice?id=' + passageId;
    }
    var token = null;
    try { token = localStorage.getItem('stenomaster_token'); } catch (e) {}
    return token ? ('/practice?id=' + passageId) : ('/#/practice?id=' + passageId);
  }

  window.initSeoCalculator = function (defaultWpm, uiLang) {
    var wpmInput = document.getElementById('calcWpm');
    var minsInput = document.getElementById('calcMinutes');
    var catInput = document.getElementById('calcCategory');
    var outEl = document.getElementById('calcOutput');
    if (!wpmInput || !minsInput || !catInput || !outEl) return;

    if (defaultWpm) wpmInput.value = String(defaultWpm);
    var isEn = uiLang === 'en' || document.documentElement.getAttribute('lang') === 'en';

    function compute() {
      var wpm = parseInt(wpmInput.value || '80', 10);
      var mins = parseInt(minsInput.value || '10', 10);
      var pct = parseFloat(catInput.value || '7');
      var totalWords = wpm * mins;
      var maxMistakes = Math.floor((totalWords * pct) / 100);
      if (isEn) {
        outEl.innerHTML =
          '📊 <strong>Total Dictated Words:</strong> ' + totalWords + ' words (' + wpm + ' WPM × ' + mins + ' min) &nbsp;|&nbsp; ' +
          '🎯 <strong>Max Allowed Errors (' + pct + '%):</strong> ' + maxMistakes + ' Full Mistakes';
      } else {
        outEl.innerHTML =
          '📊 <strong>कुल शब्द:</strong> ' + totalWords + ' शब्द (' + wpm + ' WPM × ' + mins + ' मिनट) &nbsp;|&nbsp; ' +
          '🎯 <strong>अधिकतम अनुमत त्रुटि (' + pct + '%):</strong> ' + maxMistakes + ' पूर्ण गलतियाँ (Full Mistakes)';
      }
    }

    wpmInput.addEventListener('change', compute);
    minsInput.addEventListener('change', compute);
    catInput.addEventListener('change', compute);
    compute();
  };

  window.loadRealDictationsForSeoPage = async function (config) {
    var container = document.getElementById(config.containerId || 'liveDictationsContainer');
    var countBadge = document.getElementById('liveTotalCountBadge');
    if (!container) return;

    var lang = config.language || 'hindi';
    var isEn = config.uiLang === 'en' || lang === 'english';

    try {
      var apiUrl = (lang === 'all') ? '/api/passages' : ('/api/passages?language=' + encodeURIComponent(lang));
      var res = await fetch(apiUrl);
      var data = await res.json();
      var all = (data && data.passages) || [];

      var catSet = Array.isArray(config.categoryIds) ? config.categoryIds.map(Number) : null;
      var filtered = all.filter(function (p) {
        if (String(p.status || 'published') !== 'published') return false;
        if (config.targetWpm && Number(p.target_wpm) !== Number(config.targetWpm)) return false;
        if (catSet && catSet.indexOf(Number(p.category_id)) === -1) return false;
        if (config.categoryId && Number(p.category_id) !== Number(config.categoryId)) return false;
        if (config.categoryIdMin && Number(p.category_id) < Number(config.categoryIdMin)) return false;
        if (config.categoryIdMax && Number(p.category_id) > Number(config.categoryIdMax)) return false;
        return true;
      });

      var prefList = Array.isArray(config.preferredIds) ? config.preferredIds.map(Number) : [];
      // Sort preferred IDs first, then free demos, then by id ascending
      filtered.sort(function (a, b) {
        var pa = prefList.indexOf(Number(a.id));
        var pb = prefList.indexOf(Number(b.id));
        if (pa !== -1 || pb !== -1) {
          if (pa === -1) return 1;
          if (pb === -1) return -1;
          return pa - pb;
        }
        var af = Number(a.is_premium || 0);
        var bf = Number(b.is_premium || 0);
        if (af !== bf) return af - bf;
        return Number(a.id) - Number(b.id);
      });

      if (countBadge) {
        countBadge.textContent = isEn
          ? (filtered.length + ' Live Dictations Available')
          : (filtered.length + ' वास्तविक डिक्टेशन उपलब्ध');
      }

      var limit = config.limit || 9;
      var toShow = filtered.slice(0, limit);

      if (!toShow.length) {
        container.innerHTML = isEn
          ? '<div style="grid-column:1/-1; padding:18px; border:1px dashed var(--seo-border); border-radius:12px; text-align:center; color:var(--seo-muted);">Loading dictations. Visit the <a href="/#/classes">Practice Catalogue</a> to browse all volumes.</div>'
          : '<div style="grid-column:1/-1; padding:18px; border:1px dashed var(--seo-border); border-radius:12px; text-align:center; color:var(--seo-muted);">इस श्रेणी की डिक्टेशन लोड हो रही हैं। कृपया मुख्य <a href="/#/classes">अभ्यास पृष्ठ</a> देखें।</div>';
        return;
      }

      container.innerHTML = toShow.map(function (p) {
        var isFree = Number(p.is_premium || 0) === 0;
        var wpm = p.target_wpm || 80;
        var durLabel = formatDuration(p.duration_seconds || 300, isEn);
        var catId = p.category_id || (isEn ? 132 : 126);
        var practiceUrl = getPracticeHref(p.id, isFree);

        return (
          '<article class="live-dict-card ' + (isFree ? 'is-free-demo' : '') + '">' +
            '<div>' +
              '<div class="ld-top-row">' +
                '<div class="ld-title">' + escapeHtml(p.title) + '</div>' +
                '<span class="' + (isFree ? 'ld-badge-free' : 'ld-badge-pro') + '">' +
                  (isFree ? (isEn ? '🎁 Free Demo' : '🎁 फ्री डेमो') : (isEn ? '👑 Pro Test' : '👑 प्रो टेस्ट')) +
                '</span>' +
              '</div>' +
              '<div class="ld-meta" style="margin-top:8px;">' +
                '<span>⚡ ' + wpm + ' WPM</span>' +
                '<span>•</span>' +
                '<span>⏱️ ' + durLabel + '</span>' +
                '<span>•</span>' +
                '<span>' + (isEn ? '🎧 Audio Included' : '🎧 ऑडियो सहित') + '</span>' +
              '</div>' +
            '</div>' +
            '<div class="ld-actions">' +
              '<a href="' + practiceUrl + '" class="seo-btn-primary" style="background:' + (isFree ? 'linear-gradient(135deg,#059669,#10b981)' : 'linear-gradient(135deg,#2563eb,#1d4ed8)') + ';">' + (isEn ? '▶ Start Test' : '▶ टेस्ट शुरू करें') + '</a>' +
              '<a href="/#/category-detail?id=' + catId + '" class="seo-btn-secondary">' + (isEn ? 'All Classes' : 'सभी कक्षाएं') + '</a>' +
            '</div>' +
          '</article>'
        );
      }).join('');
    } catch (err) {
      container.innerHTML = isEn
        ? '<div style="grid-column:1/-1; padding:16px; border:1px solid var(--seo-border); border-radius:12px;">Explore all English dictations in the <a href="/#/classes">Practice Catalogue →</a></div>'
        : '<div style="grid-column:1/-1; padding:16px; border:1px solid var(--seo-border); border-radius:12px;">डिक्टेशन सूची देखने के लिए <a href="/#/classes">सभी अभ्यास कक्षाएं खोलें →</a></div>';
    }
  };

  initTheme();
})();
