/* StenoMaster Unified Typing Speed Test Studio Engine */
(function () {
  var cfg = window.STENO_TYPING_CONFIG || { defaultLang: 'english' };
  var initialLang = cfg.defaultLang === 'hindi' ? 'hindi' : 'english';

  var KD_PAIRS = [
    ['"kksZa', 'र्षों'], ['FkksZa', 'र्थों'], ['/kksZa', 'र्धों'], ["'kksZa", 'र्शों'],
    ['"kkZ', 'र्षा'], ['FkkZ', 'र्था'], ['/kkZ', 'र्धा'], ['?kkZ', 'र्घा'], ["'kkZ", 'र्शा'],
    ['[kkZ', 'र्खा'], ['HkkZ', 'र्भा'], ['.kkZ', 'र्णा'], ['TkkZ', 'र्झा'],
    ['"ksZ', 'र्षे'], ['FksZ', 'र्थे'], ['/ksZ', 'र्धे'], ['?ksZ', 'र्घे'], ["'ksZ", 'र्शे'],
    ['"khZ', 'र्षी'], ['FkhZ', 'र्थी'], ['/khZ', 'र्धी'], ['?khZ', 'र्घी'], ["'khZ", 'र्शी'],
    ['"kZ', 'र्ष'], ['FkZ', 'र्थ'], ['/kZ', 'र्ध'], ['?kZ', 'र्घ'], ["'kZ", 'र्श'],
    ['[kZ', 'र्ख'], ['HkZ', 'र्भ'], ['.kZ', 'र्ण'], ['TkZ', 'र्झ'],
    ['f=k', 'त्रि'], ['f=', 'त्रि'], ['र्f', 'िर्'], ['vks', 'ओ'], ['vkS', 'औ'], ['vk', 'आ'], ['bZ', 'ई'],
    ['?k', 'घ'], ['Tk', 'झ'], ['Fk', 'थ'], ['/k', 'ध'], ['Hk', 'भ'], ["'k", 'श'],
    ['"k', 'ष'], ['.k', 'ण'], ['[k', 'ख'], ['a', 'ं'], ['¡', 'ँ'], ['%', 'ः'],
    ['1', '१'], ['2', '२'], ['3', '३'], ['4', '४'], ['5', '५'], ['6', '६'], ['7', '७'], ['8', '८'], ['9', '९'], ['0', '०'],
    ['A', '।'], ['d', 'क'], ['D', 'क्'], ['[', 'ख्'], ['x', 'ग'], ['X', 'ग्'],
    ['?', 'घ्'], ['p', 'च'], ['P', 'च्'], ['N', 'छ'], ['t', 'ज'], ['T', 'ज्'],
    ['V', 'ट'], ['B', 'ठ'], ['M', 'ड'], ['<', 'ढ'], ['.', 'ण्'],
    ['r', 'त'], ['R', 'त्'], ['F', 'थ्'], ['n', 'द'], ['/', 'ध्'],
    ['u', 'न'], ['U', 'न्'], ['i', 'प'], ['I', 'प्'], ['Q', 'फ'],
    ['c', 'ब'], ['C', 'ब्'], ['H', 'भ्'], ['e', 'म'], ['E', 'म्'],
    [';', 'य'], ['Y', 'य्'], ['j', 'र'], ['y', 'ल'], ['L', 'ल्'],
    ['o', 'व'], ['O', 'व्'], ["'", 'श्'], ['"', 'ष्'], ['l', 'स'],
    ['S', 'स्'], ['g', 'ह'], ['~', '्'], ['K', 'ज्ञ'], ['=', 'त्र'],
    ['«', 'त्र'], ['k', 'ा'], ['h', 'ी'], ['q', 'ु'], ['w', 'ू'],
    ['`', 'ृ'], ['s', 'े'], ['kS', 'ौ'], ['ks', 'ो'],
    ['v', 'अ'], ['b', 'इ'], ['m', 'उ'], ['Å', 'ऊ'], ['J', 'श्र'],
    ['&', '-'], ['-', '-'], ['^', '‘'], ['*', '’'], ['\\', '?'], ['@', '/'],
    [']', ','], ['#', 'रु'], [':', 'रू'], ['_', 'ऋ']
  ];

  function krutiToUnicode(text) {
    if (!text) return '';
    var res = text;
    for (var i = 0; i < KD_PAIRS.length; i++) {
      res = res.split(KD_PAIRS[i][0]).join(KD_PAIRS[i][1]);
    }
    res = res.replace(/f([\u0915-\u0939]([\u094D][\u0915-\u0939])*)/g, '$1\u093F');
    res = res.replace(/f/g, '\u093F');
    res = res.replace(/\u093e\u0947/g, 'ो').replace(/\u093e\u0948/g, 'ौ');
    res = res.replace(/((?:[\u0915-\u0939]\u094D)*[\u0915-\u0939](?:[\u093E-\u094C])?(?:[\u0901\u0902])?)Z([\u0901\u0902])?/g, 'र्$1$2');
    res = res.replace(/([\u0915-\u0939](?:[\u093E-\u094C])?)Z/g, 'र्$1');
    res = res.replace(/Z/g, 'र्');
    return res.replace(/\u25CC/g, '');
  }

  // Built-in Inscript & Remington GAIL Hindi QWERTY -> Unicode keymaps
  var INSCRIPT_MAP = {
    '`': 'ो', '~': 'ौ', '1': '१', '!': 'ऍ', '2': '२', '@': 'र्', '3': '३', '#': '्र', '4': '४', '$': 'र्',
    '5': '५', '%': 'ज्ञ', '6': '६', '^': 'त्र', '7': '७', '&': 'क्ष', '8': '८', '*': 'श्र', '9': '९', '0': '०',
    '-': '-', '_': 'ः', '=': 'ृ', '+': 'ऋ',
    'q': 'ौ', 'Q': 'औ', 'w': 'ै', 'W': 'ऐ', 'e': 'ा', 'E': 'आ', 'r': 'ी', 'R': 'ई', 't': 'ू', 'T': 'ऊ',
    'y': 'ब', 'Y': 'भ', 'u': 'ह', 'U': 'ङ', 'i': 'ग', 'I': 'घ', 'o': 'द', 'O': 'ध', 'p': 'ज', 'P': 'झ',
    '[': 'ड', '{': 'ढ', ']': '़', '}': 'ञ', '\\': 'ॉ', '|': 'ऑ',
    'a': 'ो', 'A': 'ओ', 's': 'े', 'S': 'ए', 'd': '्', 'D': 'अ', 'f': 'ि', 'F': 'इ', 'g': 'ु', 'G': 'उ',
    'h': 'प', 'H': 'फ', 'j': 'र', 'J': 'ऱ', 'k': 'क', 'K': 'ख', 'l': 'त', 'L': 'थ', ';': 'च', ':': 'छ',
    "'": 'ट', '"': 'ठ',
    'z': 'े', 'Z': 'ँ', 'x': 'ं', 'X': 'ण', 'c': 'म', 'C': 'श', 'v': 'न', 'V': 'ष', 'b': 'व', 'B': 'स',
    'n': 'ल', 'N': 'ळ', 'm': 'स', 'M': 'श', ',': ',', '<': 'ष', '.': '.', '>': '।', '/': 'य', '?': '?'
  };

  var REMINGTON_MAP = {
    '`': '़', '~': '‘', '1': '१', '!': '!', '2': '२', '@': '/', '3': '३', '#': 'रु', '4': '४', '$': '+',
    '5': '५', '%': ':', '6': '६', '^': '‘', '7': '७', '&': '-', '8': '८', '*': '’', '9': '९', '0': '०',
    '-': '.', '_': 'ऋ', '=': 'ृ', '+': 'त्र',
    'q': 'ु', 'Q': 'फ', 'w': 'ू', 'W': 'ॅ', 'e': 'म', 'E': 'म्', 'r': 'त', 'R': 'त्', 't': 'ज', 'T': 'ज्',
    'y': 'ल', 'Y': 'ल्', 'u': 'न', 'U': 'न्', 'i': 'प', 'I': 'प्', 'o': 'व', 'O': 'व्', 'p': 'च', 'P': 'च्',
    '[': 'ख', '{': 'क्ष', ']': ',', '}': 'द्व', '\\': '?', '|': 'द्य',
    'a': 'ं', 'A': '।', 's': 'े', 'S': 'ै', 'd': 'क', 'D': 'क्', 'f': '\u093F', 'F': 'थ्', 'g': 'ह', 'G': 'ळ',
    'h': 'ी', 'H': 'भ्', 'j': 'र', 'J': 'श्र', 'k': 'ा', 'K': 'ज्ञ', 'l': 'स', 'L': 'स्', ';': 'य', ':': 'रू',
    "'": 'श', '"': 'ष्',
    'z': '्र', 'Z': 'र्', 'x': 'ग', 'X': 'ग्', 'c': 'ब', 'C': 'ब्', 'v': 'अ', 'V': 'ट', 'b': 'इ', 'B': 'ठ',
    'n': 'द', 'N': 'छ', 'm': 'उ', 'M': 'ड', ',': 'ए', '<': 'ढ', '.': 'ण्', '>': 'झ', '/': 'ध्', '?': 'ध'
  };

  var BUILTIN_PASSAGES = {
    hindi: [
      { key: 'ramdhari_demo', label: '1. रामधारी गुप्ता शैली (~180 शब्द)', text: 'सभापति महोदय, मैं रक्षा मंत्रालय की माँगों का समर्थन करने के लिए खड़ा हुआ हूँ। वर्तमान परिस्थितियों में देश की सीमाओं की सुरक्षा और आधुनिक सैन्य संसाधनों का विकास अत्यंत आवश्यक हो गया है। हमारे सशस्त्र बलों ने सदैव कठिन से कठिन समय में अदम्य साहस और अनुशासन का परिचय दिया है। सरकार को चाहिए कि सैनिकों के कल्याण, नवीनतम तकनीकी प्रशिक्षण और स्वदेशी रक्षा उत्पादन को सर्वोच्च प्राथमिकता दी जाए ताकि भारत आत्मनिर्भर बन सके। इसके साथ ही सीमावर्ती क्षेत्रों में सड़क, संचार और चिकित्सा सुविधाओं का विस्तार करना भी उतना ही जरूरी है।' },
      { key: 'editorial_demo', label: '2. संसदीय एवं संपादकीय गद्यांश (~175 शब्द)', text: 'माननीय अध्यक्ष महोदय, किसी भी राष्ट्र की वास्तविक प्रगति उसकी शिक्षा प्रणाली, स्वास्थ्य सेवाओं और पारदर्शी प्रशासनिक व्यवस्था पर निर्भर करती है। ग्रामीण और शहरी क्षेत्रों के बीच की आर्थिक खाई को पाटने के लिए रोजगारपरक कौशल विकास तथा कृषि आधुनिकीकरण पर विशेष ध्यान देना होगा। जब प्रत्येक नागरिक को समय पर न्याय और बुनियादी सुविधाएं प्राप्त होती हैं, तभी लोकतांत्रिक संस्थाओं में जनसाधारण का विश्वास सुदृढ़ होता है। इसलिए हमें मिलकर ईमानदारी, अनुशासन और सकारात्मक दृष्टिकोण के साथ राष्ट्र निर्माण के इस अभियान को आगे बढ़ाना चाहिए।' },
      { key: 'digital', label: '3. डिजिटल भारत व शिक्षा (~190 शब्द)', text: 'आधुनिक सूचना क्रांति ने शिक्षा, प्रशासन और व्यापार के पारंपरिक तरीकों को पूरी तरह बदल दिया है। आज एक विद्यार्थी दूरदराज के ग्रामीण क्षेत्र में बैठकर भी ऑनलाइन माध्यमों से उच्च स्तरीय अध्ययन सामग्री और लाइव मूल्यांकन सुविधा का लाभ उठा सकता है। डिजिटल इंडिया अभियान के अंतर्गत सरकारी सेवाओं को पारदर्शी बनाने और नागरिक सुविधाओं को मोबाइल तक पहुँचाने के लिए निरंतर प्रयास किए जा रहे हैं। सफलता का कोई शॉर्टकट नहीं होता बल्कि प्रतिदिन किया गया अनुशासित परिश्रम ही किसी भी लक्ष्य को संभव बनाता है।' }
    ],
    english: [
      { key: 'en_ssc', label: '1. SSC Stenographer & Admin Passage (~160 words)', text: 'Effective public administration depends on accurate documentation, timely communication, and disciplined execution of policy decisions across every department. In modern government offices, skilled stenographers and typists play a crucial role in preparing official notes, parliamentary replies, and legal records without factual or grammatical errors. Developing reliable typing speed in English requires consistent daily practice focused on rhythm, posture, and zero-look finger placement on the home row rather than rushing through difficult words. When candidates rely excessively on the backspace key, their overall flow breaks down and accuracy drops under examination pressure.' },
      { key: 'en_legal', label: '2. Parliamentary & Judicial Affairs (~155 words)', text: 'Mr. Speaker, Sir, I rise to support the motion regarding the strengthening of public infrastructure and digital governance across both rural and urban districts. Over the past decade, rapid expansion in transport connectivity, renewable energy capacity, and electronic service delivery has transformed how citizens interact with public institutions. At the same time, Honourable Members have rightly emphasized that equitable access to quality education, affordable healthcare, and transparent judicial processes must remain at the heart of national development.' },
      { key: 'en_chsl', label: '3. SSC CHSL / CGL Economy & Tech (~155 words)', text: 'Digital transformation has reshaped global commerce, banking, and higher education by enabling seamless access to knowledge and real-time collaboration across continents. While automation improves efficiency across manufacturing and service sectors, long-term economic resilience still depends on human creativity, ethical leadership, and continuous skill upgradation across every institution.' }
    ]
  };

  var SITE_PASSAGES = { hindi: [], english: [] };
  var currentLang = initialLang;
  var currentRule = initialLang === 'hindi' ? 'upsssc' : 'ssc_steno';
  var typingMode = initialLang === 'hindi' ? 'mangal' : 'english';
  var durationSec = 300;
  var remainingSec = 300;
  var elapsedSec = 0;
  var timerId = null;
  var isRunning = false;
  var isFinished = false;
  var backspaceMode = 'word'; // 'on' | 'word' | 'off'
  var highlightOn = true;
  var soundOn = false;
  var focusMode = false;
  var fontSizePx = 18;
  var totalKeystrokes = 0;
  var backspaceCount = 0;
  var currentWords = [];
  var lastMisspelledWords = [];
  var weakDrillActive = false;
  var activeSitePassage = null;
  var audioCtx = null;

  var passageSel = document.getElementById('tsPassageSelect');
  var modeSel = document.getElementById('tsModeSelect');
  var customBox = document.getElementById('tsCustomBox');
  var customInput = document.getElementById('tsCustomInput');
  var passageBox = document.getElementById('tsPassageBox');
  var typingInput = document.getElementById('tsTypingInput');
  var resultPanel = document.getElementById('tsResultPanel');
  var diffBox = document.getElementById('tsDiffBox');
  var noticeEl = document.getElementById('tsStatusNotice');
  var sourceBanner = document.getElementById('tsSourceBanner');
  var sourceInfoText = document.getElementById('tsSourceInfoText');
  var sourceAudioLink = document.getElementById('tsSourceAudioLink');
  var resPracticeCta = document.getElementById('resPracticeCta');

  function formatTime(sec) {
    var m = Math.floor(sec / 60);
    var s = sec % 60;
    return (m < 10 ? '0' : '') + m + ':' + (s < 10 ? '0' : '') + s;
  }

  function tokenize(str) {
    return String(str || '').trim().split(/\s+/).filter(Boolean);
  }

  function escapeHtml(s) {
    return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  }

  function playKeyTick() {
    if (!soundOn) return;
    try {
      var Ctx = window.AudioContext || window.webkitAudioContext;
      if (!Ctx) return;
      if (!audioCtx) audioCtx = new Ctx();
      if (audioCtx.state === 'suspended') audioCtx.resume();
      var osc = audioCtx.createOscillator();
      var gain = audioCtx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(620, audioCtx.currentTime);
      gain.gain.setValueAtTime(0.035, audioCtx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + 0.025);
      osc.connect(gain);
      gain.connect(audioCtx.destination);
      osc.start();
      osc.stop(audioCtx.currentTime + 0.026);
    } catch (e) {}
  }

  // Bounded DP / LCS Word Alignment so 1 skipped or extra word never breaks subsequent words
  function alignWords(refArr, typedArr) {
    var n = refArr.length;
    var m = typedArr.length;
    if (m === 0) return { matches: [], ops: [], correct: 0, wrong: 0 };

    // Fast lookahead greedy DP inside a clean sliding window (window +/- 6 words)
    var ops = [];
    var r = 0;
    var t = 0;
    var correct = 0;
    var wrong = 0;

    while (r < n && t < m) {
      if (refArr[r] === typedArr[t]) {
        ops.push({ type: 'ok', refIdx: r, typedIdx: t, ref: refArr[r], typed: typedArr[t] });
        correct++;
        r++;
        t++;
        continue;
      }

      // Check lookahead: did user skip 1..4 reference words?
      var foundRefSkip = -1;
      for (var dr = 1; dr <= 4 && (r + dr) < n; dr++) {
        if (refArr[r + dr] === typedArr[t]) {
          foundRefSkip = dr;
          break;
        }
      }
      // Check lookahead: did user type 1..3 extra words?
      var foundTypedSkip = -1;
      for (var dt = 1; dt <= 3 && (t + dt) < m; dt++) {
        if (refArr[r] === typedArr[t + dt]) {
          foundTypedSkip = dt;
          break;
        }
      }

      if (foundRefSkip !== -1 && (foundTypedSkip === -1 || foundRefSkip <= foundTypedSkip)) {
        // Omission: skipped words before matching current typed word
        for (var k = 0; k < foundRefSkip; k++) {
          ops.push({ type: 'skip', refIdx: r + k, typedIdx: -1, ref: refArr[r + k], typed: '' });
          wrong++;
        }
        r += foundRefSkip;
      } else if (foundTypedSkip !== -1) {
        // Extra typed words before matching current ref word
        for (var k2 = 0; k2 < foundTypedSkip; k2++) {
          ops.push({ type: 'err', refIdx: r, typedIdx: t + k2, ref: '(extra)', typed: typedArr[t + k2] });
          wrong++;
        }
        t += foundTypedSkip;
      } else {
        // Substitution mismatch
        ops.push({ type: 'err', refIdx: r, typedIdx: t, ref: refArr[r], typed: typedArr[t] });
        wrong++;
        r++;
        t++;
      }
    }
    while (t < m) {
      ops.push({ type: 'err', refIdx: Math.min(r, n - 1), typedIdx: t, ref: '', typed: typedArr[t] });
      wrong++;
      t++;
    }
    return { ops: ops, correct: correct, wrong: wrong, lastRefIdx: r };
  }

  function getConvertedText(raw) {
    if (currentLang === 'hindi' && typingMode === 'krutidev') {
      return krutiToUnicode(raw || '');
    }
    return raw || '';
  }

  function updateSpeedometer(wpm) {
    var valEl = document.getElementById('liveWpmValue');
    var needleEl = document.getElementById('liveSpeedNeedle');
    var arcEl = document.getElementById('liveSpeedArc');
    var langEl = document.getElementById('liveWpmLangTag');
    var tierEl = document.getElementById('liveWpmTier');
    var wrapEl = document.getElementById('liveSpeedometerWidget');

    if (valEl) valEl.textContent = String(wpm);
    if (langEl) {
      langEl.textContent = currentLang === 'english' ? 'ENGLISH' : 'HINDI';
      langEl.classList.toggle('is-english', currentLang === 'english');
    }

    var ratio = Math.max(0, Math.min(1, wpm / 120));
    var angle = -120 + (ratio * 240);
    if (needleEl) needleEl.style.transform = 'rotate(' + angle.toFixed(1) + 'deg)';
    if (arcEl) {
      arcEl.style.strokeDasharray = '134.04';
      arcEl.style.strokeDashoffset = (134.04 * (1 - ratio)).toFixed(2);
    }

    var tier = 'Ready';
    var zone = 'zone-idle';
    if (wpm >= 80) { tier = 'Pro Fast'; zone = 'zone-pro'; }
    else if (wpm >= 45) { tier = 'Exam Fast'; zone = 'zone-fast'; }
    else if (wpm >= 25) { tier = 'Steady'; zone = 'zone-steady'; }
    else if (wpm > 0) { tier = 'Warmup'; zone = 'zone-warmup'; }

    if (tierEl) tierEl.textContent = tier;
    if (wrapEl) {
      wrapEl.classList.remove('zone-idle', 'zone-warmup', 'zone-steady', 'zone-fast', 'zone-pro');
      wrapEl.classList.add(zone);
    }
  }

  function updateTelemetry() {
    var raw = typingInput.value || '';
    var converted = getConvertedText(raw);
    var endsWithSpace = /\s$/.test(converted);
    var allTyped = tokenize(converted);
    var completedTyped = endsWithSpace ? allTyped : allTyped.slice(0, Math.max(0, allTyped.length - 1));

    var align = alignWords(currentWords, completedTyped);
    var activeRefIdx = Math.min(currentWords.length - 1, align.lastRefIdx || 0);

    var statusByRef = {};
    for (var i = 0; i < align.ops.length; i++) {
      var op = align.ops[i];
      if (op.refIdx >= 0 && op.refIdx < currentWords.length && !statusByRef[op.refIdx]) {
        statusByRef[op.refIdx] = op.type === 'ok' ? 'ok' : 'err';
      }
    }

    for (var j = 0; j < currentWords.length; j++) {
      var el = document.getElementById('tsw_' + j);
      if (!el) continue;
      el.className = 'ts-word';
      if (statusByRef[j] === 'ok') el.classList.add('ok');
      else if (statusByRef[j] === 'err') el.classList.add('err');
      else if (j === activeRefIdx) {
        el.classList.add('active');
        var topOff = el.offsetTop - passageBox.offsetTop;
        if (topOff < passageBox.scrollTop || topOff > passageBox.scrollTop + passageBox.clientHeight - 44) {
          passageBox.scrollTop = Math.max(0, topOff - 36);
        }
      }
    }

    var mins = Math.max(elapsedSec, 1) / 60;
    var netWpm = elapsedSec > 0 ? Math.max(0, Math.round((align.correct - align.wrong) / mins)) : 0;
    var evalTotal = align.correct + align.wrong;
    var acc = evalTotal > 0 ? Math.round((align.correct / evalTotal) * 100) : 100;

    updateSpeedometer(netWpm);
    var wEl = document.getElementById('tsLiveWordsVal');
    var aEl = document.getElementById('tsLiveAccVal');
    var tEl = document.getElementById('tsLiveTimeVal');
    var tPill = document.getElementById('tsTimerPill');
    if (wEl) wEl.textContent = allTyped.length + ' / ' + currentWords.length;
    if (aEl) aEl.textContent = acc + '%';
    if (tEl) tEl.textContent = formatTime(remainingSec);
    if (tPill) tPill.classList.toggle('timer-danger', isRunning && remainingSec <= 30);
  }

  function startTimerIfNeeded() {
    if (isRunning || isFinished) return;
    isRunning = true;
    noticeEl.textContent = currentLang === 'english'
      ? '⏱️ Live test active — keep typing smoothly.'
      : '⏱️ टेस्ट चालू है — सटीकता के साथ निरंतर टाइप करें।';
    timerId = setInterval(function () {
      elapsedSec++;
      remainingSec = Math.max(0, durationSec - elapsedSec);
      updateTelemetry();
      if (remainingSec <= 0) {
        window.tsSubmitTest(true);
      }
    }, 1000);
  }

  function renderPassageWords() {
    passageBox.innerHTML = '';
    var frag = document.createDocumentFragment();
    for (var i = 0; i < currentWords.length; i++) {
      var sp = document.createElement('span');
      sp.className = 'ts-word' + (i === 0 ? ' active' : '');
      sp.id = 'tsw_' + i;
      sp.textContent = currentWords[i];
      frag.appendChild(sp);
      frag.appendChild(document.createTextNode(' '));
    }
    passageBox.appendChild(frag);
  }

  function populateDropdown(selectedKey) {
    var listSite = SITE_PASSAGES[currentLang] || [];
    var listBuilt = BUILTIN_PASSAGES[currentLang] || [];
    passageSel.innerHTML = '';

    if (listSite.length > 0) {
      var grpS = document.createElement('optgroup');
      grpS.label = currentLang === 'english' ? '📘 Website Passages (Kailash Chandra)' : '📚 वेबसाइट के वास्तविक अभ्यास';
      for (var i = 0; i < listSite.length; i++) {
        var sp = listSite[i];
        var optS = document.createElement('option');
        optS.value = 'site_' + sp.id;
        var st = sp.title.length > 38 ? sp.title.slice(0, 38) + '...' : sp.title;
        optS.textContent = sp.category_name + ' — ' + st + ' (' + sp.word_count + ')';
        grpS.appendChild(optS);
      }
      passageSel.appendChild(grpS);
    }

    var grpB = document.createElement('optgroup');
    grpB.label = currentLang === 'english' ? '📝 Standard Exam Passages' : '📝 मानक परीक्षा गद्यांश';
    for (var j = 0; j < listBuilt.length; j++) {
      var bp = listBuilt[j];
      var optB = document.createElement('option');
      optB.value = bp.key;
      optB.textContent = bp.label;
      grpB.appendChild(optB);
    }
    var optC = document.createElement('option');
    optC.value = 'custom';
    optC.textContent = currentLang === 'english' ? '✏️ Custom Text (Paste Paragraph)' : '✏️ कस्टम टेक्स्ट (अपना गद्यांश पेस्ट करें)';
    grpB.appendChild(optC);
    passageSel.appendChild(grpB);

    if (selectedKey && passageSel.querySelector('option[value="' + selectedKey + '"]')) {
      passageSel.value = selectedKey;
    }
  }

  function populateModeSelect() {
    modeSel.innerHTML = '';
    var opts = currentLang === 'english'
      ? [{ v: 'english', t: 'English QWERTY' }]
      : [
          { v: 'mangal', t: 'Mangal (OS / Google Input)' },
          { v: 'remington', t: 'Mangal Remington GAIL (In-Browser)' },
          { v: 'inscript', t: 'Mangal Inscript (In-Browser)' },
          { v: 'krutidev', t: 'Kruti Dev 010' }
        ];
    for (var i = 0; i < opts.length; i++) {
      var o = document.createElement('option');
      o.value = opts[i].v;
      o.textContent = opts[i].t;
      modeSel.appendChild(o);
    }
    var match = false;
    for (var k = 0; k < opts.length; k++) if (opts[k].v === typingMode) match = true;
    if (!match) typingMode = opts[0].v;
    modeSel.value = typingMode;
    applyFontStyling();
  }

  function applyFontStyling() {
    passageBox.classList.remove('font-hindi', 'font-english');
    passageBox.classList.add(currentLang === 'english' ? 'font-english' : 'font-hindi');
    passageBox.setAttribute('lang', currentLang === 'english' ? 'en' : 'hi');

    typingInput.classList.remove('font-english', 'font-mangal', 'font-krutidev');
    if (currentLang === 'english') {
      typingInput.classList.add('font-english');
      typingInput.placeholder = 'Start typing here... Timer starts automatically on your first keystroke.';
    } else if (typingMode === 'krutidev') {
      typingInput.classList.add('font-krutidev');
      typingInput.placeholder = 'Kruti Dev 010 में यहाँ टाइप करना शुरू करें...';
    } else {
      typingInput.classList.add('font-mangal');
      var hint = typingMode === 'remington'
        ? 'इन-बिल्ट Remington GAIL चालू है — सीधे English कीबोर्ड से हिंदी टाइप करें...'
        : (typingMode === 'inscript' ? 'इन-बिल्ट Inscript चालू है — सीधे टाइप करें...' : 'यहाँ टाइपिंग शुरू करें (पहला अक्षर दबाते ही टाइमर चालू होगा)...');
      typingInput.placeholder = hint;
    }

    var pSize = focusMode ? fontSizePx + 2 : fontSizePx;
    passageBox.style.fontSize = pSize + 'px';
    typingInput.style.fontSize = (typingMode === 'krutidev' ? fontSizePx + 4 : fontSizePx) + 'px';
  }

  function loadSelectedPassage() {
    weakDrillActive = false;
    var key = passageSel.value;
    customBox.classList.toggle('open', key === 'custom');
    activeSitePassage = null;
    var raw = '';

    if (key === 'custom') {
      raw = customInput.value.trim() || (BUILTIN_PASSAGES[currentLang][0].text);
    } else if (key.indexOf('site_') === 0) {
      var pid = parseInt(key.slice(5), 10);
      var list = SITE_PASSAGES[currentLang] || [];
      for (var i = 0; i < list.length; i++) {
        if (list[i].id === pid) {
          activeSitePassage = list[i];
          raw = list[i].text;
          break;
        }
      }
    }
    if (!raw) {
      var b = BUILTIN_PASSAGES[currentLang] || [];
      for (var j = 0; j < b.length; j++) if (b[j].key === key) { raw = b[j].text; break; }
      if (!raw && b.length) raw = b[0].text;
    }

    if (sourceBanner) {
      if (activeSitePassage) {
        sourceBanner.classList.add('open');
        sourceInfoText.textContent = '📘 ' + activeSitePassage.category_name + ' • ' + activeSitePassage.title;
        sourceAudioLink.href = '/practice?id=' + activeSitePassage.id;
      } else {
        sourceBanner.classList.remove('open');
      }
    }
    if (resPracticeCta) {
      resPracticeCta.href = activeSitePassage ? ('/practice?id=' + activeSitePassage.id) : (currentLang === 'english' ? '/practice?id=331' : '/practice?id=1');
    }

    currentWords = tokenize(raw);
    window.tsResetTest();
  }

  window.tsSetLanguage = function (lang) {
    currentLang = lang === 'hindi' ? 'hindi' : 'english';
    var btnEn = document.getElementById('tsLangBtnEn');
    var btnHi = document.getElementById('tsLangBtnHi');
    if (btnEn) btnEn.classList.toggle('active', currentLang === 'english');
    if (btnHi) btnHi.classList.toggle('active', currentLang === 'hindi');
    if (currentLang === 'hindi' && currentRule === 'ssc_steno') currentRule = 'upsssc';
    populateModeSelect();
    var siteList = SITE_PASSAGES[currentLang] || [];
    populateDropdown(siteList.length ? ('site_' + siteList[0].id) : null);
    loadSelectedPassage();
  };

  window.tsSetExamRule = function (rule, btnEl) {
    currentRule = rule;
    document.querySelectorAll('.ts-rule-pill').forEach(function (b) { b.classList.remove('active'); });
    if (btnEl) btnEl.classList.add('active');
    if (rule === 'ssc_steno') window.tsSetDuration(900);
    else if (rule === 'upsssc') window.tsSetDuration(300);
    else if (rule === 'high_court') window.tsSetDuration(600);
  };

  window.tsSetDuration = function (sec, btnEl) {
    durationSec = parseInt(sec, 10) || 300;
    document.querySelectorAll('.timer-slider-pill').forEach(function (b) {
      b.classList.toggle('active', Number(b.getAttribute('data-sec')) === durationSec);
    });
    if (btnEl) btnEl.classList.add('active');
    window.tsResetTest();
  };

  window.tsSetFontSize = function (px, btnEl) {
    if (px === 'dec') fontSizePx = Math.max(14, fontSizePx - 2);
    else if (px === 'inc') fontSizePx = Math.min(26, fontSizePx + 2);
    else fontSizePx = parseInt(px, 10) || 18;
    document.querySelectorAll('.font-size-btn').forEach(function (b) {
      b.classList.toggle('active', Number(b.getAttribute('data-px')) === fontSizePx);
    });
    if (btnEl && btnEl.hasAttribute('data-px')) btnEl.classList.add('active');
    applyFontStyling();
  };

  window.tsCycleBackspace = function () {
    var order = ['word', 'on', 'off'];
    var idx = order.indexOf(backspaceMode);
    backspaceMode = order[(idx + 1) % order.length];
    var btn = document.getElementById('tsBackspaceBtn');
    if (!btn) return;
    btn.classList.remove('is-warn', 'is-danger', 'is-good');
    if (backspaceMode === 'word') {
      btn.textContent = '🔐 Backspace: Word Lock';
      btn.classList.add('is-warn');
    } else if (backspaceMode === 'off') {
      btn.textContent = '🔒 Backspace: OFF';
      btn.classList.add('is-danger');
    } else {
      btn.textContent = '⌫ Backspace: ON';
      btn.classList.add('is-good');
    }
  };

  window.tsToggleHighlight = function () {
    highlightOn = !highlightOn;
    var btn = document.getElementById('tsHighlightBtn');
    passageBox.classList.toggle('exam-no-highlight', !highlightOn);
    if (btn) {
      btn.textContent = highlightOn ? '👁️ Highlight: ON' : '🕶️ Exam Mode: OFF';
      btn.classList.toggle('is-good', highlightOn);
    }
  };

  window.tsToggleSound = function () {
    soundOn = !soundOn;
    var btn = document.getElementById('tsSoundBtn');
    if (btn) {
      btn.textContent = soundOn ? '🔊 Sound: ON' : '🔇 Sound: OFF';
      btn.classList.toggle('is-active', soundOn);
    }
  };

  window.tsToggleFocus = function () {
    focusMode = !focusMode;
    var btn = document.getElementById('tsFocusBtn');
    passageBox.classList.toggle('focus-3line', focusMode);
    if (btn) btn.classList.toggle('is-active', focusMode);
    applyFontStyling();
  };

  window.tsToggleKeyboard = function () {
    var drawer = document.getElementById('practiceKeyboardDrawer');
    var btn = document.getElementById('tsKeyboardBtn');
    if (!drawer) return;
    var open = drawer.style.display === 'none' || !drawer.style.display;
    drawer.style.display = open ? 'block' : 'none';
    if (btn) {
      btn.textContent = open ? '⌨️ Keyboard: ON' : '⌨️ Keyboard: OFF';
      btn.classList.toggle('is-active', open);
    }
    if (open && window.stenoKeyboardMap) {
      var layout = typingMode === 'inscript' ? 'inscript' : (typingMode === 'remington' ? 'remington' : 'krutidev');
      window.stenoKeyboardMap.setLayout(layout);
    }
  };

  window.tsOpenAltCodes = function () {
    var modal = document.getElementById('tsAltCodesModal');
    var grid = document.getElementById('tsAltGrid');
    if (!modal || !grid) return;
    var list = (window.stenoKeyboardMap && window.stenoKeyboardMap.altCodes) || [];
    grid.innerHTML = list.map(function (it) {
      return '<div class="ts-alt-item"><div class="ts-alt-char">' + escapeHtml(it.char) + '</div><div><strong>' + escapeHtml(it.code) + '</strong><div style="font-size:0.72rem;color:#64748b;">' + escapeHtml(it.desc) + '</div></div></div>';
    }).join('');
    modal.classList.add('open');
  };

  window.tsCloseAltCodes = function () {
    var modal = document.getElementById('tsAltCodesModal');
    if (modal) modal.classList.remove('open');
  };

  window.tsApplyCustomPassage = function () {
    if (!customInput.value.trim()) {
      noticeEl.textContent = '⚠️ Paste your paragraph inside the custom box first.';
      return;
    }
    loadSelectedPassage();
    noticeEl.textContent = '✅ Custom text applied — start typing!';
  };

  window.tsClearDraft = function () {
    typingInput.value = '';
    updateTelemetry();
    typingInput.focus();
  };

  window.tsResetTest = function () {
    clearInterval(timerId);
    timerId = null;
    isRunning = false;
    isFinished = false;
    remainingSec = durationSec;
    elapsedSec = 0;
    totalKeystrokes = 0;
    backspaceCount = 0;
    typingInput.disabled = false;
    typingInput.value = '';
    passageBox.scrollTop = 0;
    if (resultPanel) resultPanel.classList.remove('open');
    renderPassageWords();
    updateTelemetry();
    noticeEl.textContent = weakDrillActive
      ? '🎯 Weak-Words Mistake Drill Ready — type missed words cleanly!'
      : ('✓ Auto-Saved • Timer starts on your first keystroke (' + Math.round(durationSec / 60) + ' min)');
  };

  window.tsPracticeWeakWords = function () {
    if (!lastMisspelledWords.length) return;
    weakDrillActive = true;
    var pool = [];
    for (var r = 0; r < 3; r++) {
      for (var i = 0; i < lastMisspelledWords.length; i++) pool.push(lastMisspelledWords[i]);
    }
    currentWords = pool.slice(0, 40);
    window.tsSetDuration(60);
    typingInput.focus();
  };

  function saveLocalHistory(entry) {
    try {
      var raw = localStorage.getItem('stenomaster_typing_history_v1');
      var arr = raw ? JSON.parse(raw) : [];
      if (!Array.isArray(arr)) arr = [];
      arr.unshift(entry);
      localStorage.setItem('stenomaster_typing_history_v1', JSON.stringify(arr.slice(0, 10)));
      renderLocalHistory();
    } catch (e) {}
  }

  function renderLocalHistory() {
    var box = document.getElementById('tsHistoryChips');
    var wrap = document.getElementById('tsHistoryWrap');
    if (!box || !wrap) return;
    try {
      var arr = JSON.parse(localStorage.getItem('stenomaster_typing_history_v1') || '[]');
      if (!arr.length) { wrap.style.display = 'none'; return; }
      wrap.style.display = 'block';
      box.innerHTML = arr.slice(0, 6).map(function (h) {
        return '<span class="ts-hist-chip">' + escapeHtml(h.langLabel) + ' • <strong>' + h.netWpm + ' WPM</strong> (' + h.accuracy + '%)</span>';
      }).join('');
    } catch (e) { wrap.style.display = 'none'; }
  }

  window.tsSubmitTest = function (autoExpired) {
    if (isFinished) return;
    var rawText = typingInput.value || '';
    if (!autoExpired && !rawText.trim()) {
      noticeEl.textContent = '⚠️ Please type at least a few words before submitting.';
      return;
    }
    clearInterval(timerId);
    timerId = null;
    isRunning = false;
    isFinished = true;
    typingInput.disabled = true;

    var finalText = getConvertedText(rawText);
    var typedWords = tokenize(finalText);
    var effSec = Math.max(elapsedSec, 5);
    var mins = effSec / 60;

    var align = alignWords(currentWords, typedWords);
    var diffHtml = [];
    var missed = [];
    for (var i = 0; i < align.ops.length; i++) {
      var op = align.ops[i];
      if (op.type === 'ok') {
        diffHtml.push('<span class="diff-ok">' + escapeHtml(op.typed) + '</span>');
      } else if (op.type === 'skip') {
        diffHtml.push('<span class="diff-skip" title="Skipped word">' + escapeHtml(op.ref) + '</span>');
        if (op.ref && missed.indexOf(op.ref) === -1) missed.push(op.ref);
      } else {
        var expPart = op.ref && op.ref !== '(extra)' ? (' <span class="diff-exp">[' + escapeHtml(op.ref) + ']</span>') : '';
        diffHtml.push('<span class="diff-err">' + escapeHtml(op.typed) + expPart + '</span>');
        if (op.ref && op.ref !== '(extra)' && missed.indexOf(op.ref) === -1) missed.push(op.ref);
      }
    }
    lastMisspelledWords = missed;

    var effKeys = Math.max(totalKeystrokes, rawText.length);
    var grossWpm = Math.round((rawText.length / 5) / mins);
    var netWpm = Math.max(0, Math.round((align.correct - align.wrong) / mins));
    var totalAttempted = align.correct + align.wrong;
    var accuracy = totalAttempted > 0 ? Math.round((align.correct / totalAttempted) * 100) : 0;

    document.getElementById('resNetWpm').textContent = String(netWpm);
    document.getElementById('resGrossWpm').textContent = String(grossWpm);
    document.getElementById('resAccuracy').textContent = accuracy + '%';
    document.getElementById('resCorrect').textContent = String(align.correct);
    document.getElementById('resWrong').textContent = String(align.wrong);
    document.getElementById('resKeystrokes').textContent = String(effKeys);
    document.getElementById('resBackspaces').textContent = String(backspaceCount);

    var verdict = 'Keep Practicing 💪';
    var verdictBg = '#d97706';
    if (currentRule === 'upsssc') {
      if (netWpm >= 25 && accuracy >= 95) { verdict = '✅ UPSSSC Qualified (25+ WPM • 95%+)'; verdictBg = '#059669'; }
    } else if (currentRule === 'high_court') {
      if (netWpm >= 40 && accuracy >= 95) { verdict = '🏆 High Court Qualified (40+ WPM)'; verdictBg = '#059669'; }
    } else {
      if (netWpm >= 35 && accuracy >= 93) { verdict = '✅ SSC Qualifying Standard (35+ WPM)'; verdictBg = '#059669'; }
    }

    var badge = document.getElementById('tsVerdictBadge');
    badge.textContent = verdict;
    badge.style.background = verdictBg;
    document.getElementById('tsResultSummaryText').textContent =
      (autoExpired ? '⏱️ Time Completed • ' : '✅ Submitted • ') + 'Mode: ' + typingMode.toUpperCase() + ' • ' + effSec + 's';

    diffBox.innerHTML = diffHtml.join(' ');
    var weakBtn = document.getElementById('tsWeakDrillBtn');
    if (weakBtn) weakBtn.style.display = missed.length ? 'inline-flex' : 'none';

    saveLocalHistory({ langLabel: currentLang === 'english' ? 'ENG' : 'HIN', netWpm: netWpm, accuracy: accuracy });
    resultPanel.classList.add('open');
    resultPanel.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  };

  // Insert mapped Hindi Unicode character smoothly at cursor (with Remington Chhoti-e / Reph ordering!)
  function insertHindiChar(ch) {
    var el = typingInput;
    var start = el.selectionStart || 0;
    var end = el.selectionEnd || 0;
    var val = el.value;
    var before = val.slice(0, start);
    var after = val.slice(end);

    if (typingMode === 'remington') {
      // If typing consonant after standalone chhoti-i ('\u093F') -> swap to consonant + chhoti-i
      if (/^[\u0915-\u0939]/.test(ch) && before.slice(-1) === '\u093F') {
        before = before.slice(0, -1) + ch + '\u093F';
        el.value = before + after;
        el.selectionStart = el.selectionEnd = before.length;
        return;
      }
      // If typing Reph ('र्') after a consonant+matra -> move Reph before syllable start
      if (ch === 'र्') {
        var m = before.match(/((?:[\u0915-\u0939]\u094D)*[\u0915-\u0939](?:[\u093E-\u094C\u0901\u0902])*)$/);
        if (m) {
          var prefix = before.slice(0, before.length - m[1].length);
          el.value = prefix + 'र्' + m[1] + after;
          el.selectionStart = el.selectionEnd = prefix.length + 2 + m[1].length;
          return;
        }
      }
    }

    el.value = before + ch + after;
    el.selectionStart = el.selectionEnd = start + ch.length;
  }

  typingInput.addEventListener('keydown', function (e) {
    if (isFinished) return;
    totalKeystrokes++;
    playKeyTick();

    if (e.key === 'Backspace' || e.key === 'Delete') {
      backspaceCount++;
      if (backspaceMode === 'off') {
        e.preventDefault();
        noticeEl.textContent = '🔒 Backspace is OFF in strict exam mode.';
        return;
      }
      if (backspaceMode === 'word' && e.key === 'Backspace') {
        var pos = typingInput.selectionStart || 0;
        if (pos === 0 || /\s/.test(typingInput.value.charAt(pos - 1))) {
          e.preventDefault();
          noticeEl.textContent = '🔐 Word Lock: Previous completed words cannot be edited.';
          return;
        }
      }
    }
  });

  // Intercept beforeinput so Desktop, Android virtual keyboards & Chromium IME never double-insert raw ASCII
  typingInput.addEventListener('beforeinput', function (e) {
    if (isFinished) {
      e.preventDefault();
      return;
    }
    if (e.inputType === 'deleteContentBackward') {
      if (backspaceMode === 'off') {
        e.preventDefault();
        noticeEl.textContent = '🔒 Backspace is OFF in strict exam mode.';
        return;
      }
      if (backspaceMode === 'word') {
        var pos2 = typingInput.selectionStart || 0;
        if (pos2 === 0 || /\s/.test(typingInput.value.charAt(pos2 - 1))) {
          e.preventDefault();
          noticeEl.textContent = '🔐 Word Lock: Previous completed words cannot be edited.';
          return;
        }
      }
    }
    if (currentLang === 'hindi' && (typingMode === 'remington' || typingMode === 'inscript')) {
      if (e.inputType === 'insertText' && e.data && e.data.length === 1 && !e.isComposing) {
        var map = typingMode === 'remington' ? REMINGTON_MAP : INSCRIPT_MAP;
        if (Object.prototype.hasOwnProperty.call(map, e.data)) {
          e.preventDefault();
          insertHindiChar(map[e.data]);
          startTimerIfNeeded();
          updateTelemetry();
        }
      }
    }
  });

  typingInput.addEventListener('paste', function (e) {
    e.preventDefault();
    noticeEl.textContent = '🚫 Copy-paste is disabled during typing speed tests.';
  });

  typingInput.addEventListener('input', function () {
    if (!isFinished && typingInput.value.length > 0) startTimerIfNeeded();
    updateTelemetry();
  });

  if (modeSel) {
    modeSel.addEventListener('change', function () {
      typingMode = modeSel.value;
      applyFontStyling();
      updateTelemetry();
      var drawer = document.getElementById('practiceKeyboardDrawer');
      if (drawer && drawer.style.display === 'block' && window.stenoKeyboardMap) {
        window.stenoKeyboardMap.setLayout(typingMode === 'inscript' ? 'inscript' : (typingMode === 'remington' ? 'remington' : 'krutidev'));
      }
    });
  }
  if (passageSel) passageSel.addEventListener('change', loadSelectedPassage);

  // Sync mobile keyboard drawer fallback button if keyboard_map.js renders Close button
  window.stenoApp = window.stenoApp || {
    togglePracticeKeyboard: function () { window.tsToggleKeyboard(); },
    showToast: function (msg) { if (noticeEl) noticeEl.textContent = msg; }
  };

  async function hydratePassages() {
    try {
      var res = await fetch('/api/tools/typing-passages');
      var data = await res.json();
      var items = (data && data.passages) || [];
      SITE_PASSAGES = { hindi: [], english: [] };
      for (var i = 0; i < items.length; i++) {
        if (items[i].language === 'english') SITE_PASSAGES.english.push(items[i]);
        else SITE_PASSAGES.hindi.push(items[i]);
      }
      if (!isRunning && typingInput.value.trim().length === 0) {
        var list = SITE_PASSAGES[currentLang] || [];
        populateDropdown(list.length ? ('site_' + list[0].id) : null);
        loadSelectedPassage();
      } else {
        populateDropdown(passageSel.value);
      }
    } catch (e) {}
  }

  // Boot
  var urlLang = new URLSearchParams(window.location.search).get('lang');
  if (urlLang === 'en' || urlLang === 'english') currentLang = 'english';
  else if (urlLang === 'hi' || urlLang === 'hindi') currentLang = 'hindi';

  var btnEn = document.getElementById('tsLangBtnEn');
  var btnHi = document.getElementById('tsLangBtnHi');
  if (btnEn) btnEn.classList.toggle('active', currentLang === 'english');
  if (btnHi) btnHi.classList.toggle('active', currentLang === 'hindi');

  populateModeSelect();
  populateDropdown();
  loadSelectedPassage();
  renderLocalHistory();
  hydratePassages();
})();
