/**
 * Audio Player & Dictation Controller for StenoMaster
 * Supports:
 * - HTML5 Audio playback with Range/Streaming
 * - Play/Pause, ±5s jump, Scrubbing
 * - Speeds: 0.5x, 0.75x, 1.0x, 1.25x, 1.5x, 1.75x, 2.0x (persists)
 * - Volume & Mute
 * - Web Speech Synthesis fallback for dictation when audio file is not uploaded
 * - Audio End event notification (without auto-submit)
 */

class StenoAudioPlayer {
  syncPlayBtnUI(icon) {
    const playBtn = document.getElementById('audioPlayBtn');
    if (playBtn) playBtn.innerHTML = icon;
    const isPause = icon.includes('⏸') || icon === '⏸️';
    const miniBtns = document.querySelectorAll('.mini-play-btn, #miniPlayBtn');
    miniBtns.forEach(btn => {
      const iconSpan = btn.querySelector('#miniPlayIcon') || btn.querySelector('span');
      if (iconSpan) {
        iconSpan.textContent = isPause ? '⏸' : '▶';
      }
    });
  }
  constructor() {
    let el = document.getElementById('stenoMainAudio');
    if (!el) {
      el = document.createElement('audio');
      el.id = 'stenoMainAudio';
      el.preload = 'auto';
      el.setAttribute('playsinline', '');
      el.setAttribute('webkit-playsinline', '');
      el.style.display = 'none';
      if (document.body) {
        document.body.appendChild(el);
      } else {
        document.addEventListener('DOMContentLoaded', () => {
          if (!document.getElementById('stenoMainAudio') && document.body) {
            document.body.appendChild(el);
          }
        });
      }
    }
    this.audioElement = el;
    try {
      this.audioElement.preservesPitch = true;
      this.audioElement.mozPreservesPitch = true;
      this.audioElement.webkitPreservesPitch = true;
    } catch (e) {}
    this.isPlaying = false;
    this.currentTime = 0;
    this.duration = 0;
    this.baseTargetWpm = 80;
    this.currentWpm = parseInt(localStorage.getItem('stenomaster_target_wpm') || '80');
    this.playbackSpeed = parseFloat(localStorage.getItem('stenomaster_audio_speed') || '1.0');
    this.isMuted = false;
    this.volume = 1.0;
    this.isSpeechSynthesis = false;
    this.speechUtterance = null;
    this.speechText = '';
    this.speechLang = 'hi-IN';
    this.onEndedCallback = null;
    this.onTimeUpdateCallback = null;

    this.isCountingDown = false;
    this.countdownTimer = null;
    this.countdownSeconds = 3;
    this.audioCtx = null;
    this.countdownAudioMap = null;
    this.enableCountdown = localStorage.getItem('stenomaster_enable_countdown') === 'true';
    this.playRequestedWhenReady = false;

    this.initListeners();
    // Countdown audios loaded lazily on dictation entry or countdown enable
    this.initMediaSession();
  }

  toggleCountdownSetting() {
    this.enableCountdown = !this.enableCountdown;
    if (this.enableCountdown) this.initCountdownAudios();
    try {
      localStorage.setItem('stenomaster_enable_countdown', String(this.enableCountdown));
    } catch(e) {}
    this.updateCountdownUI();
    if (window.stenoApp && typeof window.stenoApp.showToast === 'function') {
      const isEn = document.documentElement.getAttribute('data-app-lang') === 'en';
      window.stenoApp.showToast(this.enableCountdown ? (isEn ? '3s Countdown ON' : '3-सेकंड काउंटडाउन चालू') : (isEn ? 'Instant Play ON' : 'तुरंत प्ले चालू'), 'info');
    }
    return this.enableCountdown;
  }

  updateCountdownUI() {
    const btn = document.getElementById('toggleCountdownBtn');
    if (btn) {
      const isEn = (window.stenoApp && window.stenoApp.currentLang === 'en') || document.documentElement.getAttribute('data-app-lang') === 'en';
      if (this.enableCountdown) {
        btn.innerHTML = isEn ? '⏳ 3s Countdown: ON' : '⏳ 3s काउंटडाउन: ON';
        btn.style.background = '#dbeafe';
        btn.style.color = '#1e40af';
        btn.style.borderColor = '#93c5fd';
        btn.title = isEn ? '3-second countdown before dictation is active. Click for instant play.' : 'डिक्टेशन शुरू होने से पहले 3 सेकंड काउंटडाउन ऑन है। तुरंत प्ले करने के लिए क्लिक करें।';
      } else {
        btn.innerHTML = isEn ? '⚡ Instant Play' : '⚡ तुरंत प्ले';
        btn.style.background = 'var(--bg-subtle, #f3f4f6)';
        btn.style.color = 'var(--text-secondary, #4b5563)';
        btn.style.borderColor = 'var(--border-subtle, #e5e7eb)';
        btn.title = isEn ? 'Instant play active. Click to enable 3-second countdown.' : 'प्ले बटन दबाते ही तुरंत ऑडियो बजेगा। 3-सेकंड काउंटडाउन के लिए क्लिक करें।';
      }
    }
  }

  initListeners() {
    this.audioElement.addEventListener('timeupdate', () => {
      this.currentTime = this.audioElement.currentTime;
      this.duration = this.audioElement.duration || this.duration;
      if (this.onTimeUpdateCallback) {
        this.onTimeUpdateCallback(this.currentTime, this.duration);
      }
    });

    this.audioElement.addEventListener('playing', () => {
      this.isPlaying = true;
      this.playRequestedWhenReady = false;
      const playBtn = document.getElementById('audioPlayBtn');
      this.syncPlayBtnUI('⏸️');
    });

    this.audioElement.addEventListener('pause', () => {
      if (!this.isCountingDown) {
        this.isPlaying = false;
        const playBtn = document.getElementById('audioPlayBtn');
        this.syncPlayBtnUI('▶️');
      }
    });

    this.audioElement.addEventListener('waiting', () => {
      const playBtn = document.getElementById('audioPlayBtn');
      this.syncPlayBtnUI('⏳');
    });

    this.audioElement.addEventListener('ended', () => {
      this.isPlaying = false;
      const playBtn = document.getElementById('audioPlayBtn');
      this.syncPlayBtnUI('▶️');
      if (this.onEndedCallback) {
        this.onEndedCallback();
      }
    });

    this.audioElement.addEventListener('loadedmetadata', () => {
      this.duration = this.audioElement.duration || this.duration;
      if (this.playbackSpeed) {
        this.audioElement.playbackRate = this.playbackSpeed;
      }
      if (this.onTimeUpdateCallback) {
        this.onTimeUpdateCallback(this.currentTime, this.duration);
      }
    });

    this.audioElement.addEventListener('canplay', () => {
      if (this.playbackSpeed) {
        this.audioElement.playbackRate = this.playbackSpeed;
        this.audioElement.defaultPlaybackRate = this.playbackSpeed;
        try { this.audioElement.preservesPitch = true; } catch (e) {}
      }
      if (this.playRequestedWhenReady) {
        this.playRequestedWhenReady = false;
        this.startActualPlayback();
      }
    });

    this.audioElement.addEventListener('play', () => {
      if (this.playbackSpeed) {
        this.audioElement.playbackRate = this.playbackSpeed;
        this.audioElement.defaultPlaybackRate = this.playbackSpeed;
        try { this.audioElement.preservesPitch = true; } catch (e) {}
      }
    });

    this.audioElement.addEventListener('error', (e) => {
      console.warn('Audio element error, falling back to Web Speech Synthesis if text available');
      if (this.speechText) {
        this.startSpeechSynthesisFallback();
      }
    });
  }

  loadAudio(audioUrl, durationSeconds = 180, fallbackText = '', language = 'hindi', targetWpm = 80) {
    this.stop();
    this.duration = durationSeconds;
    this.currentTime = 0;
    this.speechText = fallbackText;
    this.speechLang = language.toLowerCase() === 'hindi' ? 'hi-IN' : 'en-US';
    this.baseTargetWpm = parseInt(targetWpm) || 80;

    // Default to the passage's official target WPM (e.g. 90 WPM for Anand Patrika, 80 WPM for Khand 1)
    // User can subsequently adjust speed via the speed changer buttons at any time
    this.currentWpm = this.baseTargetWpm;

    const rate = this.currentWpm / (this.baseTargetWpm || 80);
    this.playbackSpeed = Math.max(0.4, Math.min(2.5, rate));

    if (this.enableCountdown) this.initCountdownAudios();
    if (audioUrl && audioUrl.trim() !== '') {
      this.isSpeechSynthesis = false;
      this.audioUrl = audioUrl;
      this.audioElement.src = audioUrl;
      this.audioElement.preload = 'auto';
      this.audioElement.playbackRate = this.playbackSpeed;
      this.audioElement.defaultPlaybackRate = this.playbackSpeed;
      try {
        this.audioElement.preservesPitch = true;
      } catch (e) {}
      this.audioElement.volume = this.isMuted ? 0 : this.volume;
      this.audioElement.load();
    } else {
      // Use dynamic Speech Synthesis
      this.isSpeechSynthesis = true;
    }
    setTimeout(() => this.updateWpmUI(), 50);
  }

  play(forceDirect = false) {
    if (!forceDirect && this.enableCountdown && this.currentTime === 0 && !this.isCountingDown) {
      this.startCountdown();
      return;
    }
    this.startActualPlayback();
  }

  initCountdownAudios() {
    if (this.countdownAudioMap) return;
    try {
      this.countdownAudioMap = {
        5: new Audio('/assets/audio/count_5.wav'),
        4: new Audio('/assets/audio/count_4.wav'),
        3: new Audio('/assets/audio/count_3.wav'),
        2: new Audio('/assets/audio/count_2.wav'),
        1: new Audio('/assets/audio/count_1.wav'),
        0: new Audio('/assets/audio/count_start.wav')
      };
      Object.values(this.countdownAudioMap).forEach(aud => {
        aud.preload = 'auto';
        aud.volume = 1.0;
      });
    } catch (e) {
      console.warn('Countdown audio preload warning:', e);
    }
  }

  stopCountdownAudios() {
    if (this.countdownAudioMap) {
      Object.values(this.countdownAudioMap).forEach(a => {
        try {
          a.pause();
          a.currentTime = 0;
        } catch (e) {}
      });
    }
    if (window.speechSynthesis) {
      try { window.speechSynthesis.cancel(); } catch (e) {}
    }
  }

  playCountdownVoice(count) {
    this.initCountdownAudios();
    this.stopCountdownAudios();

    // 1. High-quality sweet natural voice (Microsoft Zira / Pre-rendered clean audio)
    if (this.countdownAudioMap && this.countdownAudioMap[count]) {
      const aud = this.countdownAudioMap[count];
      aud.currentTime = 0;
      const promise = aud.play();
      if (promise !== undefined) {
        promise.catch((err) => {
          console.warn('Audio play blocked, using sweet speech fallback:', err);
          this.speakCountdownFallback(count);
        });
        return;
      }
    }

    // 2. Sweet speech synthesis fallback
    this.speakCountdownFallback(count);
  }

  speakCountdownFallback(count) {
    if (!window.speechSynthesis) return;
    try {
      window.speechSynthesis.cancel();
      const words = {
        5: 'Five',
        4: 'Four',
        3: 'Three',
        2: 'Two',
        1: 'One',
        0: 'Start!'
      };
      const utt = new SpeechSynthesisUtterance(words[count] || String(count));
      utt.lang = 'en-US';
      utt.rate = 0.95; // Sweet, gentle, natural rate
      utt.pitch = 1.1; // Gentle, sweet pitch

      const voices = window.speechSynthesis.getVoices();
      if (voices && voices.length > 0) {
        const sweetVoice = voices.find(v => 
          (v.name.includes('Zira') || v.name.includes('Natural') || v.name.includes('Samantha') || v.name.includes('Google US English') || v.name.includes('Female')) && v.lang.startsWith('en')
        ) || voices.find(v => v.lang.startsWith('en'));
        if (sweetVoice) utt.voice = sweetVoice;
      }

      window.speechSynthesis.speak(utt);
    } catch (e) {
      // Ignore speech synthesis issues
    }
  }

  togglePlay() {
    if (this.isCountingDown) {
      this.cancelCountdown();
      return false;
    }
    if (this.isPlaying) {
      this.pause();
      return false;
    }

    // Direct synchronous start:
    // On mobile screens, never let timers break user-gesture audio autoplay policy!
    const isMobile = (typeof window !== 'undefined') && (window.innerWidth <= 768 || /Android|iPhone|iPad|iPod/i.test(navigator.userAgent));
    if (!isMobile && this.enableCountdown && this.currentTime === 0) {
      this.startCountdown();
      return true;
    }

    return this.startActualPlayback();
  }

  startCountdown() {
    this.cancelCountdown();
    this.isCountingDown = true;
    this.countdownSeconds = 3;

    // Pre-arm HTML5 audio element within direct user gesture (muted continuous playback)
    if (this.audioElement && this.audioElement.src && !this.isSpeechSynthesis) {
      try {
        this.audioElement.muted = true;
        const p = this.audioElement.play();
        if (p !== undefined) {
          p.catch((err) => {
            console.warn('Countdown pre-arm warning:', err);
          });
        }
      } catch (e) {}
    }

    const overlay = document.getElementById('stenoCountdownOverlay');
    const playBtn = document.getElementById('audioPlayBtn');

    if (playBtn) playBtn.innerHTML = '⏳';
    if (overlay) {
      overlay.style.display = 'flex';
      void overlay.offsetWidth; // Force layout
      overlay.classList.add('active');
    }

    this.runCountdownTick();
  }

  runCountdownTick() {
    if (!this.isCountingDown) return;

    const badge = document.getElementById('countdownNumberBadge');
    const title = document.getElementById('countdownTitle');
    const sub = document.getElementById('countdownSubtitle');
    const ambient = document.getElementById('countdownGlowAmbient');
    const ring1 = document.getElementById('countdownRing1');
    const ring2 = document.getElementById('countdownRing2');
    const ring3 = document.getElementById('countdownRing3');

    const config = {
      5: {
        badgeClass: 'countdown-number-badge count-5',
        glow: 'rgba(139, 92, 246, 0.55)',
        ringColor: 'rgba(168, 85, 247, 0.65)',
        text: '5',
        title: 'स्टेनो डिक्टेशन प्रारंभ होने वाली है...',
        sub: 'Five • तैयार हो जाइए ✍️'
      },
      4: {
        badgeClass: 'countdown-number-badge count-4',
        glow: 'rgba(6, 182, 212, 0.55)',
        ringColor: 'rgba(56, 189, 248, 0.65)',
        text: '4',
        title: 'स्टेनो डिक्टेशन प्रारंभ होने वाली है...',
        sub: 'Four • नोटबुक और पेंसिल हाथ में लें ✍️'
      },
      3: {
        badgeClass: 'countdown-number-badge count-3',
        glow: 'rgba(16, 185, 129, 0.55)',
        ringColor: 'rgba(52, 211, 153, 0.65)',
        text: '3',
        title: 'स्टेनो डिक्टेशन प्रारंभ होने वाली है...',
        sub: 'Three • ध्यान केंद्रित करें 🎧'
      },
      2: {
        badgeClass: 'countdown-number-badge count-2',
        glow: 'rgba(245, 158, 11, 0.55)',
        ringColor: 'rgba(251, 146, 60, 0.65)',
        text: '2',
        title: 'स्टेनो डिक्टेशन प्रारंभ होने वाली है...',
        sub: 'Two • बस शुरू होने वाला है...'
      },
      1: {
        badgeClass: 'countdown-number-badge count-1',
        glow: 'rgba(239, 68, 68, 0.55)',
        ringColor: 'rgba(251, 113, 133, 0.65)',
        text: '1',
        title: 'स्टेनो डिक्टेशन प्रारंभ होने वाली है...',
        sub: 'One • तैयार रहें!'
      },
      0: {
        badgeClass: 'countdown-number-badge count-go',
        glow: 'rgba(234, 179, 8, 0.65)',
        ringColor: 'rgba(250, 204, 21, 0.75)',
        text: 'START!',
        title: '🎉 डिक्टेशन प्रारंभ!',
        sub: 'Start • शॉर्टहैंड आउटलाइन बनाना शुरू करें! ✍️'
      }
    };

    const cur = config[this.countdownSeconds];
    if (cur) {
      if (badge) {
        badge.textContent = cur.text;
        badge.className = cur.badgeClass;
        badge.style.animation = 'none';
        void badge.offsetWidth;
        badge.style.animation = 'countPop 0.55s cubic-bezier(0.34, 1.56, 0.64, 1)';
      }
      if (ambient) {
        ambient.style.background = `radial-gradient(circle, ${cur.glow} 0%, transparent 70%)`;
      }
      if (ring1) ring1.style.borderColor = cur.ringColor;
      if (ring2) ring2.style.borderColor = cur.ringColor;
      if (ring3) ring3.style.borderColor = cur.ringColor;
      const isEn = (window.stenoApp && window.stenoApp.currentLang === 'en') || document.documentElement.getAttribute('data-app-lang') === 'en';
      if (title) {
        if (this.countdownSeconds === 0) {
          title.textContent = isEn ? '🎉 Dictation Started!' : cur.title;
        } else {
          title.textContent = isEn ? 'Dictation is about to begin...' : cur.title;
        }
      }
      if (sub) {
        if (isEn) {
          const enSubs = {
            5: 'Five • Get ready ✍️',
            4: 'Four • Take your shorthand notebook & pencil ✍️',
            3: 'Three • Focus carefully 🎧',
            2: 'Two • About to start...',
            1: 'One • Ready!',
            0: 'Start • Begin writing shorthand outlines! ✍️'
          };
          sub.textContent = enSubs[this.countdownSeconds] || cur.sub;
        } else {
          sub.textContent = cur.sub;
        }
      }
    }

    this.playCountdownVoice(this.countdownSeconds);

    if (this.countdownSeconds > 0) {
      this.countdownTimer = setTimeout(() => {
        if (!this.isCountingDown) return;
        this.countdownSeconds--;
        this.runCountdownTick();
      }, 1000);
    } else {
      setTimeout(() => {
        this.finishCountdownAndPlay();
      }, 700);
    }
  }

  finishCountdownAndPlay() {
    this.isCountingDown = false;
    this.stopCountdownAudios();
    const overlay = document.getElementById('stenoCountdownOverlay');
    if (overlay) {
      overlay.classList.remove('active');
      setTimeout(() => {
        overlay.style.display = 'none';
      }, 250);
    }
    if (this.audioElement && !this.isSpeechSynthesis && this.audioElement.src) {
      try {
        if (this.audioElement.readyState >= 1) {
          this.audioElement.currentTime = 0;
        }
      } catch (e) {}
      this.audioElement.muted = this.isMuted;
      this.audioElement.volume = this.isMuted ? 0 : this.volume;
    }
    this.startActualPlayback();
  }

  skipCountdown() {
    if (this.countdownTimer) clearTimeout(this.countdownTimer);
    this.stopCountdownAudios();
    this.finishCountdownAndPlay();
  }

  cancelCountdown() {
    this.isCountingDown = false;
    if (this.countdownTimer) {
      clearTimeout(this.countdownTimer);
      this.countdownTimer = null;
    }
    this.stopCountdownAudios();
    const overlay = document.getElementById('stenoCountdownOverlay');
    if (overlay) {
      overlay.classList.remove('active');
      overlay.style.display = 'none';
    }
    const playBtn = document.getElementById('audioPlayBtn');
    this.syncPlayBtnUI('▶️');
  }

  startActualPlayback() {
    // Auto-resolve missing or empty audio src
    if (!this.audioElement.src || this.audioElement.src === window.location.href || this.audioElement.src.length === 0) {
      const passage = window.stenoApp && window.stenoApp.currentPassage;
      let fallbackUrl = this.audioUrl || (passage && passage.audio_url);
      if (!fallbackUrl) {
        const urlId = new URLSearchParams(window.location.search).get('id');
        if (urlId) {
          const num = parseInt(urlId, 10);
          if (num > 0 && num <= 100) {
            fallbackUrl = `/uploads/audio_rk1_class_${String(num).padStart(3, '0')}.mp3`;
          } else if (num >= 331 && num <= 858) {
            const kcNum = num - 330;
            const vol = Math.floor((kcNum - 1) / 22) + 1;
            fallbackUrl = `/uploads/kailash_chandra/audio/audio_kc_vol${String(vol).padStart(2, '0')}_ex${String(kcNum).padStart(2, '0')}.mp3`;
          }
        }
      }
      if (fallbackUrl && fallbackUrl.trim().length > 0) {
        this.audioUrl = fallbackUrl;
        this.audioElement.src = fallbackUrl;
        this.audioElement.preload = 'auto';
        this.audioElement.load();
      }
    }

    if (this.isSpeechSynthesis) {
      this.isPlaying = true;
      this.syncPlayBtnUI('⏸️');
      this.playSpeechSynthesis();
      return true;
    }

    this.audioElement.muted = this.isMuted;
    this.audioElement.volume = this.isMuted ? 0 : this.volume;
    if (this.playbackSpeed) {
      this.audioElement.playbackRate = this.playbackSpeed;
      this.audioElement.defaultPlaybackRate = this.playbackSpeed;
      try { this.audioElement.preservesPitch = true; } catch (e) {}
    }

    // Direct synchronous play execution in gesture
    try {
      const promise = this.audioElement.play();
      if (promise !== undefined) {
        promise.then(() => {
          this.isPlaying = true;
          this.playRequestedWhenReady = false;
          this.syncPlayBtnUI('⏸️');
        }).catch((err) => {
          console.warn('HTML5 audio play rejected:', err);
          if (this.speechText && this.speechText.trim()) {
            this.isSpeechSynthesis = true;
            this.isPlaying = true;
            this.syncPlayBtnUI('⏸️');
            this.playSpeechSynthesis();
          } else {
            this.isPlaying = false;
            this.syncPlayBtnUI('▶️');
          }
        });
      }
    } catch(err) {
      console.warn('Direct play error:', err);
    }
    return true;
  }

  pause() {
    this.cancelCountdown();
    this.isPlaying = false;
    if (this.isSpeechSynthesis) {
      if (window.speechSynthesis) {
        window.speechSynthesis.pause();
      }
    } else {
      this.audioElement.pause();
    }
    const playBtn = document.getElementById('audioPlayBtn');
    this.syncPlayBtnUI('▶️');
  }

  stop() {
    this.cancelCountdown();
    this.isPlaying = false;
    this.currentTime = 0;
    if (window.speechSynthesis) {
      window.speechSynthesis.cancel();
    }
    if (this.audioElement) {
      this.audioElement.pause();
      this.audioElement.currentTime = 0;
    }
    const playBtn = document.getElementById('audioPlayBtn');
    this.syncPlayBtnUI('▶️');
  }

  seek(seconds) {
    seconds = Math.max(0, Math.min(seconds, this.duration));
    this.currentTime = seconds;
    if (!this.isSpeechSynthesis && this.audioElement) {
      this.audioElement.currentTime = seconds;
    }
    if (this.onTimeUpdateCallback) {
      this.onTimeUpdateCallback(this.currentTime, this.duration);
    }
  }

  seekRelative(deltaSeconds) {
    const target = this.currentTime + deltaSeconds;
    this.seek(target);
  }

  setSpeed(speed) {
    this.playbackSpeed = parseFloat(speed);
    localStorage.setItem('stenomaster_audio_speed', this.playbackSpeed.toString());
    if (this.audioElement) {
      this.audioElement.playbackRate = this.playbackSpeed;
      this.audioElement.defaultPlaybackRate = this.playbackSpeed;
      try { this.audioElement.preservesPitch = true; } catch (e) {}
    }
    if (this.isSpeechSynthesis && this.speechUtterance) {
      this.speechUtterance.rate = this.playbackSpeed;
    }
    // Also estimate WPM from baseTargetWpm * speed
    this.currentWpm = Math.round((this.baseTargetWpm || 80) * this.playbackSpeed);
    this.updateWpmUI();
  }

  setWpm(wpm) {
    const parsed = parseInt(wpm);
    if (isNaN(parsed)) return;
    this.currentWpm = Math.max(40, Math.min(120, parsed));
    localStorage.setItem('stenomaster_target_wpm', this.currentWpm.toString());

    const base = this.baseTargetWpm || 80;
    const rate = this.currentWpm / base;
    this.playbackSpeed = Math.max(0.4, Math.min(2.5, rate));
    localStorage.setItem('stenomaster_audio_speed', this.playbackSpeed.toFixed(2));

    if (this.audioElement) {
      this.audioElement.playbackRate = this.playbackSpeed;
      this.audioElement.defaultPlaybackRate = this.playbackSpeed;
      try { this.audioElement.preservesPitch = true; } catch (e) {}
    }
    if (this.isSpeechSynthesis && this.speechUtterance) {
      this.speechUtterance.rate = this.playbackSpeed;
    }

    this.updateWpmUI();
  }

  stepWpm(delta) {
    this.setWpm((this.currentWpm || 80) + delta);
  }

  resetToPassageWpm() {
    this.setWpm(this.baseTargetWpm || 80);
  }

  setBaseTargetWpm(wpm) {
    this.baseTargetWpm = parseInt(wpm) || 80;
    this.setWpm(this.currentWpm || this.baseTargetWpm);
  }

  updateWpmUI() {
    const wpmValEl = document.getElementById('wpmSpeederValue');
    const multEl = document.getElementById('wpmMultiplierBadge');
    const slider = document.getElementById('wpmRangeSlider');

    const wpm = this.currentWpm || 80;
    const base = this.baseTargetWpm || 80;
    const rate = this.playbackSpeed || (wpm / base);
    const rateStr = rate.toFixed(2);

    if (wpmValEl) wpmValEl.textContent = `${wpm} WPM`;
    const gaugeEl = document.getElementById('mobileGaugeWpm');
    if (gaugeEl) gaugeEl.textContent = wpm;
    const miniSpeedEl = document.getElementById('miniSpeedBadge');
    if (miniSpeedEl) miniSpeedEl.textContent = `${wpm} WPM`;
    if (multEl) {
      const isEn = (window.stenoApp && window.stenoApp.currentLang === 'en') || document.documentElement.getAttribute('data-app-lang') === 'en';
      if (wpm === base) {
        multEl.textContent = isEn ? '(1.0x • Original Speed)' : '(1.0x • मूल गति)';
      } else if (wpm < base) {
        multEl.textContent = isEn ? `(${rateStr}x • Slower)` : `(${rateStr}x • धीमी गति)`;
      } else {
        multEl.textContent = isEn ? `(${rateStr}x • Faster)` : `(${rateStr}x • तीव्र गति)`;
      }
    }
    if (slider) slider.value = wpm;

    // Update active preset chip
    const chips = document.querySelectorAll('#wpmPresetChips .wpm-chip');
    chips.forEach(chip => {
      const chipWpm = parseInt(chip.getAttribute('data-wpm'));
      if (chipWpm === wpm) {
        chip.classList.add('active');
      } else {
        chip.classList.remove('active');
      }
    });
  }

  setVolume(vol) {
    this.volume = Math.max(0, Math.min(1, parseFloat(vol)));
    this.isMuted = this.volume === 0;
    if (this.audioElement) {
      this.audioElement.volume = this.volume;
    }
  }

  toggleMute() {
    this.isMuted = !this.isMuted;
    if (this.audioElement) {
      this.audioElement.muted = this.isMuted;
    }
    return this.isMuted;
  }

  playSpeechSynthesis() {
    if (!window.speechSynthesis) return;

    if (window.speechSynthesis.paused) {
      window.speechSynthesis.resume();
      this.isPlaying = true;
      return;
    }

    window.speechSynthesis.cancel();
    const textToSpeak = this.speechText || 'स्टेनो डिक्टेशन प्रारंभ।';
    this.speechUtterance = new SpeechSynthesisUtterance(textToSpeak);
    this.speechUtterance.lang = this.speechLang;
    this.speechUtterance.rate = this.playbackSpeed;

    // Pick appropriate voice
    const voices = window.speechSynthesis.getVoices();
    const voice = voices.find(v => v.lang.startsWith(this.speechLang.substring(0, 2))) || voices[0];
    if (voice) {
      this.speechUtterance.voice = voice;
    }

    // Estimate duration based on word count
    const words = textToSpeak.split(/\s+/).length;
    // Avg speaking rate is ~120 words per minute
    this.duration = Math.max(30, Math.round((words / 120) * 60 / this.playbackSpeed));

    // Progress ticker
    if (this.speechTimer) clearInterval(this.speechTimer);
    this.speechTimer = setInterval(() => {
      if (this.isPlaying) {
        this.currentTime += 0.5;
        if (this.currentTime >= this.duration) {
          this.currentTime = this.duration;
        }
        if (this.onTimeUpdateCallback) {
          this.onTimeUpdateCallback(this.currentTime, this.duration);
        }
      }
    }, 500);

    this.speechUtterance.onend = () => {
      this.isPlaying = false;
      if (this.speechTimer) clearInterval(this.speechTimer);
      if (this.onEndedCallback) {
        this.onEndedCallback();
      }
    };

    window.speechSynthesis.speak(this.speechUtterance);
  }

  startSpeechSynthesisFallback() {
    this.isSpeechSynthesis = true;
    if (this.isPlaying) {
      this.playSpeechSynthesis();
    }
  }

  formatTime(seconds) {
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  }

  initMediaSession() {
    if (!('mediaSession' in navigator)) return;
    navigator.mediaSession.metadata = new MediaMetadata({
      title: 'StenoMaster Dictation',
      artist: 'StenoMaster',
      album: 'Shorthand Practice'
    });
    navigator.mediaSession.setActionHandler('play', () => {
      this.startActualPlayback();
    });
    navigator.mediaSession.setActionHandler('pause', () => {
      this.pause();
    });
    navigator.mediaSession.setActionHandler('stop', () => {
      this.stop();
    });
    navigator.mediaSession.setActionHandler('seekbackward', () => {
      this.seekRelative(-5);
    });
    navigator.mediaSession.setActionHandler('seekforward', () => {
      this.seekRelative(5);
    });
    navigator.mediaSession.setActionHandler('previoustrack', () => {
      this.seek(0);
    });
  }
}

window.stenoAudioPlayer = new StenoAudioPlayer();
