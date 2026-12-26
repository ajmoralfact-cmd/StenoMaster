/**
 * StenoMaster Main Client Application
 * Master Controller for State, Routing, Views, Authentication, and Interactions
 */

// Shield Root Hindi Shorthand Content from Chrome / Browser Auto-Translation
if (!customElements.get('hindi-root')) {
  class HindiRootElement extends HTMLElement {
    static get observedAttributes() { return ['text']; }
    constructor() {
      super();
      this._shadow = null;
    }
    connectedCallback() {
      this._render();
    }
    attributeChangedCallback(name, oldVal, newVal) {
      if (name === 'text' && oldVal !== newVal) {
        this._render();
      }
    }
    get text() {
      return this.getAttribute('text') || '';
    }
    set text(val) {
      this.setAttribute('text', val || '');
    }
    _render() {
      let rawText = this.getAttribute('text');
      if (rawText === null || rawText === undefined) {
        rawText = this.textContent || '';
      }
      this.textContent = '';
      if (!this._shadow) {
        try {
          this._shadow = this.attachShadow({ mode: 'closed' });
        } catch (e) {
          this._shadow = this.shadowRoot;
        }
      }
      const safeText = String(rawText || '')
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#039;');
      const content = `
        <style>
          :host { display: inline !important; font-family: inherit; font-size: inherit; font-weight: inherit; color: inherit; line-height: inherit; }
          .steno-hindi-inner { font-family: inherit; font-size: inherit; font-weight: inherit; color: inherit; line-height: inherit; }
        </style>
        <span class="steno-hindi-inner notranslate skiptranslate" translate="no" lang="hi">${safeText}</span>
      `;
      if (this._shadow) {
        this._shadow.innerHTML = content;
      } else {
        this.innerHTML = content;
      }
    }
  }
  customElements.define('hindi-root', HindiRootElement);
}

const I18N_DICTIONARY = {
  hi: {
    "nav_home": "डैशबोर्ड",
    "nav_classes": "अभ्यास कक्षाएं",
    "nav_self_practice": "सेल्फ प्रैक्टिस",
    "nav_subscription": "सदस्यता प्लान",
    "nav_my_practice": "अभ्यास इतिहास",
    "nav_progress": "प्रगति विश्लेषण",
    "nav_leaderboard": "लीडरबोर्ड",
    "nav_bookmarks": "सहेजे गए आलेख",
    "nav_profile": "सेटिंग्स",
    "nav_refer": "रेफरल एवं पुरस्कार",
    "nav_notifications": "सूचनाएं",
    "nav_settings": "सेटिंग्स",
    "nav_rules": "📜 परीक्षा नियम",
    "nav_admin": "एडमिन कंसोल",
    "nav_logout": "लॉगआउट",
    "nav_back": "वापस",
    "nav_back_to_dashboard": "वापस डैशबोर्ड पर जाएं",
    "nav_back_to_classes": "← वापस कक्षाओं पर जाएं",
    "header_plan_validity": "2 फ्री कक्षाएं",
    "header_streak": "Day Streak",
    "header_user_role": "Student",
    "practice_title": "स्टेनो टंकण अभ्यास",
    "practice_instructions": "ऑडियो ध्यानपूर्वक सुनें और शुद्धता के साथ टाइप करें।",
    "practice_exam_rule_label": "🎯 परीक्षा नियम:",
    "practice_rule_ssc": "🎯 SSC Steno (5%/7%)",
    "practice_rule_upsssc": "🏛️ UPSSSC (25 WPM + 5%)",
    "practice_timer_label": "⏱️ टंकण समय:",
    "practice_timer_40": "40 मिनट",
    "practice_timer_30": "30 मिनट",
    "practice_timer_off": "🔓 OFF",
    "practice_typing_mode_label": "Typing Mode:",
    "practice_speed_label": "डिक्टेशन गति:",
    "practice_font_size_title": "फ़ॉन्ट आकार",
    "practice_steno_notes": "📝 स्टेनो आउटलाइन देखें",
    "practice_wpm_multiplier": "(1.0x • मूल गति)",
    "practice_exam_mode_off": "🔒 परीक्षा मोड: बंद",
    "practice_exam_mode_on": "🔒 परीक्षा मोड: चालू",
    "practice_fullscreen": "📺 फुल-स्क्रीन",
    "practice_fullscreen_exit": "✕ सामान्य स्क्रीन",
    "practice_keyboard_off": "⌨️ कीबोर्ड: बंद",
    "practice_keyboard_on": "⌨️ कीबोर्ड: चालू",
    "practice_backspace_on": "🔓 बैकस्पेस: चालू",
    "practice_backspace_off": "🔒 बैकस्पेस: बंद",
    "practice_alt_codes": "⌨️ Alt Codes",
    "practice_otg_off": "⌨️ OTG: बंद",
    "practice_otg_on": "⌨️ OTG: चालू",
    "header_login_btn": "लॉगिन",
    "mobile_gauge_tag": "⚡ मानक परीक्षा गति",
    "mobile_gauge_subtext": "डिक्टेशन सुनकर नोटबुक में लिखें, फिर नीचे टाइपिंग शुरू करें",
    "mobile_start_typing": "✍️ नोटबुक से टाइपिंग शुरू करें",
    "mobile_mini_replay": "डिक्टेशन री-प्ले",
    "mobile_audio_mode": "⏪ ऑडियो मोड",
    "speed_toggle_text": "स्पीड",
    "practice_exam_alert_banner": "चेतावनी: केवल 1 मिनट शेष है! अपनी आशुलिपि आउटलाइन से टंकण शीघ्र पूर्ण करें।",
    "modal_steno_outline_title": "📝 स्टेनो आउटलाइन व नोट्स",
    "practice_compact_player": "🔼 संक्षिप्त",
    "practice_expand_player": "🔽 विस्तृत",
    "practice_words": "शब्द:",
    "practice_chars": "वर्ण:",
    "practice_time": "समय:",
    "practice_draft_saved": "सहेजा गया",
    "practice_clear": "🗑️ साफ़ करें",
    "practice_submit": "🚀 सबमिट करें",
    "filter_all": "सभी",
    "filter_easy": "सरल",
    "filter_medium": "मध्यम",
    "filter_hard": "कठिन",
    "search_placeholder": "आलेख या शीर्षक खोजें...",
    "btn_start_practice": "अभ्यास शुरू करें",
    "btn_unlock_pro": "🔒 प्रो पास अनलॉक करें",
    "label_interface_lang": "🌐 वेबसाइट भाषा:",
    "opt_lang_hi": "हिंदी (Hindi Interface)",
    "opt_lang_en": "English (Pure English Interface)",
    "help_interface_lang": "💡 डिक्टेशन और टाइपिंग पैसेज हमेशा मूल भाषा (हिंदी) में ही रहेंगे। केवल वेबसाइट के मेन्यू व बटन्स बदलेंगे।",
    "toast_lang_changed": "🌐 वेबसाइट भाषा हिंदी में सेट की गई",
    "header_back": "वापस",
    "header_logout": "लॉगआउट",
    "profile_box2_title": "परीक्षा लक्ष्य व टंकण वरीयताएँ",
    "profile_box2_sub": "अपनी तैयारी अनुसार लक्ष्य परीक्षा, भाषा, फॉन्ट व गति चुनें",
    "btn_save_profile": "प्रोफ़ाइल विवरण सहेजें",
    "practice_back": "← वापस जाएं",
    "practice_wpm_label": "डिक्टेशन गति:",
    "dash_welcome_sub": "आपकी दैनिक स्टेनो अभ्यास प्रगति, गति एवं सटीकता का संपूर्ण विवरण",
    "classes_title": "सभी अभ्यास डिक्टेशन",
    "classes_subtitle": "अपनी पसंद की भाषा, कठिनाई और श्रेणी के अनुसार अभ्यास चुनें।",
    "cat_filter_all": "सभी कक्षाएं",
    "cat_filter_free": "🎁 फ्री डेमो",
    "cat_sticky_sub": "इस पूरी कैटेगरी की सभी कक्षाएं अनलॉक करें:",
    "btn_enroll_cat": "⚡ अभी अनलॉक करें →",
    "nav_dashboard": "डैशबोर्ड",
    "live_sync_active": "लाइव सिंक सक्रिय",
    "btn_refresh": "रिफ्रेश",
    "home_classes_title": "अभ्यास कक्षाएं",
    "home_classes_sub": "रामधारी गुप्ता खंड 1, खंड 2 एवं हर्ष स्पेशल डिक्टेशन्स",
    "btn_view_all": "सभी देखें →",
    "card_streak_lbl": "स्ट्रीक",
    "card_goal_lbl": "दैनिक लक्ष्य",
    "card_avgwpm_lbl": "औसत गति",
    "card_acc_lbl": "सटीकता",
    "card_practices_lbl": "कुल अभ्यास",
    "card_points_lbl": "रिवॉर्ड अंक",
    "card_bestwpm_lbl": "सर्वश्रेष्ठ गति",
    "card_time_lbl": "कुल समय",
    "bnav_home": "होम",
    "bnav_classes": "क्लासेस",
    "bnav_practice": "अभ्यास",
    "bnav_history": "इतिहास",
    "bnav_rules": "नियम",
    "bnav_profile": "सेटिंग्स",
    "bnav_settings": "सेटिंग्स",
    "self_practice_title": "स्वयं डिक्टेशन अभ्यास",
    "history_title": "मेरा अभ्यास इतिहास",
    "leaderboard_title": "लाइव स्टेनो लीडरबोर्ड",
    "bookmarks_title": "सहेजे गए बुकमार्क",
    "notifications_title": "सूचनाएं व अपडेट्स",
    "rules_title": "📜 परीक्षा नियम",
    "pwa_install_btn": "ऐप इंस्टॉल करें",
    "practice_instant_play": "⚡ तुरंत प्ले",
    "practice_punct_label": "विराम चिह्न:",
    "practice_punct_off": "🚫 बंद (छूट)",
    "practice_punct_half": "🟡 0.5 (आधा)",
    "practice_punct_full": "🔴 1.0 (पूर्ण)",
    "practice_mode_mangal": "मंगल / यूनिकोड हिंदी",
    "practice_mode_krutidev": "कृति देव 010",
    "practice_mode_inscript": "इन्स्क्रिप्ट हिंदी",
    "practice_mode_remington": "रेमिंगटन हिंदी",
    "modal_submit_title": "क्या आप सचमुच परीक्षा सबमिट करना चाहते हैं?",
    "modal_submit_desc": "सबमिट करने के बाद आपकी गलतियों का विस्तृत विश्लेषण दिखाया जाएगा।",
    "modal_submit_cancel": "वापस जाएं",
    "modal_submit_confirm": "हां, सबमिट करें",
    "modal_altcodes_title": "⌨️ कृति देव 010 / रेमिंगटन विशेष कोड्स",
    "modal_altcodes_sub": "टाइप करते समय Numpad पर Alt दबाकर अंक कोड टाइप करें:",
    "modal_close_btn": "समझ गए",
    "modal_locked_title": "प्रीमियम डिक्टेशन अनलॉक करें",
    "modal_locked_desc": "यह डिक्टेशन StenoMaster Pro सदस्यों के लिए है।",
    "modal_locked_plans_btn": "⚡ सभी प्लान्स देखें →",
    "modal_locked_later": "बाद में देखें",
    "countdown_title": "डिक्टेशन प्रारंभ होने वाली है...",
    "countdown_subtitle": "अपनी नोटबुक और पेंसिल तैयार रखें ✍️",
    "countdown_skip": "⏩ सीधे शुरू करें",
    "countdown_cancel": "✕ रद्द करें",
    "exam_exit_title": "⚠️ परीक्षा हॉल मोड चेतावनी",
    "exam_exit_desc": "सख्त परीक्षा मोड के दौरान टैब बदलना सख्त वर्जित है।",
    "exam_resume_btn": "📺 फुल-स्क्रीन करें और परीक्षा जारी रखें →",
    "exam_exit_btn": "✕ परीक्षा मोड बंद करें"
},
  en: {
    "nav_home": "Dashboard",
    "nav_classes": "Practice Classes",
    "nav_self_practice": "Self Practice",
    "nav_subscription": "Subscription Plans",
    "nav_my_practice": "Practice History",
    "nav_progress": "Progress Analytics",
    "nav_leaderboard": "Leaderboard",
    "nav_bookmarks": "Saved Bookmarks",
    "nav_profile": "Settings",
    "nav_refer": "Refer & Earn",
    "nav_notifications": "Notifications",
    "nav_settings": "Settings",
    "nav_rules": "📜 Exam Rules",
    "nav_admin": "Admin Console",
    "nav_logout": "Logout",
    "nav_back": "Back",
    "nav_back_to_dashboard": "← Back to Dashboard",
    "nav_back_to_classes": "← Back to Classes",
    "header_plan_validity": "2 Free Classes",
    "header_streak": "Day Streak",
    "header_user_role": "Student",
    "practice_title": "Steno Typing Practice Test",
    "practice_instructions": "Listen carefully to the audio and transcribe with maximum accuracy.",
    "practice_exam_rule_label": "🎯 Exam Rule:",
    "practice_rule_ssc": "🎯 SSC Steno (5%/7%)",
    "practice_rule_upsssc": "🏛️ UPSSSC (25 WPM + 5%)",
    "practice_timer_label": "⏱️ Typing Timer:",
    "practice_timer_40": "40 Mins",
    "practice_timer_30": "30 Mins",
    "practice_timer_off": "🔓 OFF",
    "practice_typing_mode_label": "Typing Mode:",
    "practice_speed_label": "Dictation Speed:",
    "practice_font_size_title": "Font Size",
    "practice_steno_notes": "📝 View Steno Outline",
    "practice_wpm_multiplier": "(1.0x • Original Speed)",
    "practice_exam_mode_off": "🔒 Exam Mode: OFF",
    "practice_exam_mode_on": "🔒 Exam Mode: ON",
    "practice_fullscreen": "📺 Full Screen",
    "practice_fullscreen_exit": "✕ Normal Screen",
    "practice_keyboard_off": "⌨️ Keyboard: OFF",
    "practice_keyboard_on": "⌨️ Keyboard: ON",
    "practice_backspace_on": "🔓 Backspace: ON",
    "practice_backspace_off": "🔒 Backspace: OFF",
    "practice_alt_codes": "⌨️ Alt Codes",
    "practice_otg_off": "⌨️ OTG: OFF",
    "practice_otg_on": "⌨️ OTG: ON",
    "header_login_btn": "Login",
    "mobile_gauge_tag": "⚡ Standard Exam Speed",
    "mobile_gauge_subtext": "Listen to dictation, write shorthand in notebook, then start typing below",
    "mobile_start_typing": "✍️ Start Typing from Shorthand Notes",
    "mobile_mini_replay": "Dictation Replay",
    "mobile_audio_mode": "⏪ Audio Mode",
    "speed_toggle_text": "Speed",
    "practice_exam_alert_banner": "Warning: Only 1 minute left! Complete your typing from shorthand notes quickly.",
    "modal_steno_outline_title": "📝 Steno Outline & Notes",
    "practice_compact_player": "🔼 Compact",
    "practice_expand_player": "🔽 Expand",
    "practice_words": "Words:",
    "practice_chars": "Chars:",
    "practice_time": "Time:",
    "practice_draft_saved": "Draft Saved",
    "practice_clear": "🗑️ Clear",
    "practice_submit": "🚀 Submit Test",
    "filter_all": "All",
    "filter_easy": "Easy",
    "filter_medium": "Medium",
    "filter_hard": "Hard",
    "search_placeholder": "Search dictation or passage title...",
    "btn_start_practice": "Start Practice",
    "btn_unlock_pro": "🔒 Unlock Pro Pass",
    "label_interface_lang": "🌐 Interface Language:",
    "opt_lang_hi": "Hindi (Hindi Interface)",
    "opt_lang_en": "English (Pure English Interface)",
    "help_interface_lang": "💡 Dictation passages, audio, and Hindi typing will always stay in original Hindi. Only UI menus and buttons are translated.",
    "toast_lang_changed": "🌐 Interface language set to English",
    "header_back": "Back",
    "header_logout": "Logout",
    "profile_box2_title": "Exam Target & Typing Preferences",
    "profile_box2_sub": "Select your target exam, language, font and target speed",
    "btn_save_profile": "Save Profile Changes",
    "practice_back": "← Go Back",
    "practice_wpm_label": "Dictation Speed:",
    "dash_welcome_sub": "Complete overview of your daily steno practice, speed, and accuracy",
    "classes_title": "All Dictation Classes",
    "classes_subtitle": "Choose your practice according to language, difficulty and category.",
    "cat_filter_all": "All Classes",
    "cat_filter_free": "🎁 Free Demo",
    "cat_sticky_sub": "Unlock all classes in this series:",
    "btn_enroll_cat": "⚡ Enroll Now →",
    "nav_dashboard": "Dashboard",
    "live_sync_active": "Live Sync Active",
    "btn_refresh": "Refresh",
    "home_classes_title": "Practice Classes",
    "home_classes_sub": "Ramdhari Gupta Khand 1, Khand 2 & Harsh Special Dictations",
    "btn_view_all": "View All Classes →",
    "card_streak_lbl": "Streak",
    "card_goal_lbl": "Daily Goal",
    "card_avgwpm_lbl": "Average Speed (WPM)",
    "card_acc_lbl": "Accuracy",
    "card_practices_lbl": "Total Practices",
    "card_points_lbl": "Reward Points",
    "card_bestwpm_lbl": "Best Speed (WPM)",
    "card_time_lbl": "Total Time",
    "bnav_home": "Home",
    "bnav_classes": "Classes",
    "bnav_practice": "Practice",
    "bnav_history": "History",
    "bnav_rules": "Rules",
    "bnav_profile": "Settings",
    "bnav_settings": "Settings",
    "self_practice_title": "Custom Dictation Practice",
    "history_title": "My Practice History",
    "leaderboard_title": "Live Steno Leaderboard",
    "bookmarks_title": "Saved Bookmarks",
    "notifications_title": "Notifications & Updates",
    "rules_title": "📜 Exam Evaluation Rules",
    "pwa_install_btn": "Install App",
    "practice_instant_play": "⚡ Instant Play",
    "practice_punct_label": "Punctuation:",
    "practice_punct_off": "🚫 OFF (Ignored)",
    "practice_punct_half": "🟡 0.5 (Half)",
    "practice_punct_full": "🔴 1.0 (Full)",
    "practice_mode_mangal": "Mangal / Unicode Hindi",
    "practice_mode_krutidev": "Kruti Dev 010",
    "practice_mode_inscript": "Inscript Hindi",
    "practice_mode_remington": "Remington-Style Hindi",
    "modal_submit_title": "Are you sure you want to submit your test?",
    "modal_submit_desc": "After submission, a detailed analysis of your errors will be displayed.",
    "modal_submit_cancel": "Cancel / Go Back",
    "modal_submit_confirm": "Yes, Submit Test",
    "modal_altcodes_title": "⌨️ Kruti Dev 010 / Remington Special Alt Codes",
    "modal_altcodes_sub": "Type numeric code on numpad while holding Alt:",
    "modal_close_btn": "Close",
    "modal_locked_title": "Unlock Premium Dictation",
    "modal_locked_desc": "This dictation is available for StenoMaster Pro members.",
    "modal_locked_plans_btn": "⚡ View All Plans →",
    "modal_locked_later": "Close / Maybe Later",
    "countdown_title": "Dictation is about to begin...",
    "countdown_subtitle": "Keep your shorthand notebook & pencil ready ✍️",
    "countdown_skip": "⏩ Skip Countdown",
    "countdown_cancel": "✕ Cancel",
    "exam_exit_title": "⚠️ Exam Hall Mode Alert",
    "exam_exit_desc": "Switching tabs or exiting full screen is strictly prohibited during strict exam mode.",
    "exam_resume_btn": "📺 Full Screen & Continue Exam →",
    "exam_exit_btn": "✕ Exit Exam Mode"
}
};

window.STENO_UI_TRANSLATIONS = {"उपयोगकर्ता द्वारा प्लेटफ़ॉर्म के ऑडियो डिक्टेशन, टेक्स्ट सामग्री या मूल्यांकन प्रणाली को अवैध रूप से कॉपी करना, रिकॉर्ड कर सार्वजनिक रूप से वितरित करना, स्वचालित बॉट्स (Automated Scripts)": {"en": "Automated Scripts", "hi": "उपयोगकर्ता द्वारा प्लेटफ़ॉर्म के ऑडियो डिक्टेशन, टेक्स्ट सामग्री या मूल्यांकन प्रणाली को अवैध रूप से कॉपी करना, रिकॉर्ड कर सार्वजनिक रूप से वितरित करना, स्वचालित बॉट्स"}, "उपयोगकर्ता द्वारा प्लेटफ़ॉर्म के ऑडियो डिक्टेशन, टेक्स्ट सामग्री या मूल्यांकन प्रणाली को अवैध रूप से कॉपी करना, रिकॉर्ड कर सार्वजनिक रूप से वितरित करना, स्वचालित बॉट्स": {"en": "Automated Scripts", "hi": "उपयोगकर्ता द्वारा प्लेटफ़ॉर्म के ऑडियो डिक्टेशन, टेक्स्ट सामग्री या मूल्यांकन प्रणाली को अवैध रूप से कॉपी करना, रिकॉर्ड कर सार्वजनिक रूप से वितरित करना, स्वचालित बॉट्स"}, "आपके खाते की सुरक्षा एवं परीक्षा गोपनीयता बनाए रखने के लिए, एक समय में केवल एक ही डिवाइस पर सक्रिय रहने की अनुमति है। इस डिवाइस का सत्र (Session)": {"en": "Session", "hi": "आपके खाते की सुरक्षा एवं परीक्षा गोपनीयता बनाए रखने के लिए, एक समय में केवल एक ही डिवाइस पर सक्रिय रहने की अनुमति है। इस डिवाइस का सत्र"}, "सबमिट करने के बाद आपकी गलतियों का विस्तृत विश्लेषण दिखाया जाएगा। (After submission, a detailed analysis of your errors will be displayed.)": {"en": "After submission, a detailed analysis of your errors will be displayed.", "hi": "सबमिट करने के बाद आपकी गलतियों का विस्तृत विश्लेषण दिखाया जाएगा।"}, "After submission, a detailed analysis of your errors will be displayed. (सबमिट करने के बाद आपकी गलतियों का विस्तृत विश्लेषण दिखाया जाएगा।)": {"en": "After submission, a detailed analysis of your errors will be displayed.", "hi": "सबमिट करने के बाद आपकी गलतियों का विस्तृत विश्लेषण दिखाया जाएगा।"}, "आपके खाते की सुरक्षा एवं परीक्षा गोपनीयता बनाए रखने के लिए, एक समय में केवल एक ही डिवाइस पर सक्रिय रहने की अनुमति है। इस डिवाइस का सत्र": {"en": "Session", "hi": "आपके खाते की सुरक्षा एवं परीक्षा गोपनीयता बनाए रखने के लिए, एक समय में केवल एक ही डिवाइस पर सक्रिय रहने की अनुमति है। इस डिवाइस का सत्र"}, "वर्ष का प्रो प्लान लिया जा सकता है। भुगतान की पुष्टि होते ही सदस्यता तुरंत (Instant Unlock)": {"en": "Instant Unlock", "hi": "वर्ष का प्रो प्लान लिया जा सकता है। भुगतान की पुष्टि होते ही सदस्यता तुरंत"}, "क्या आप सचमुच परीक्षा सबमिट करना चाहते हैं? (Are you sure you want to submit your test?)": {"en": "Are you sure you want to submit your test?", "hi": "क्या आप सचमुच परीक्षा सबमिट करना चाहते हैं?"}, "Are you sure you want to submit your test? (क्या आप सचमुच परीक्षा सबमिट करना चाहते हैं?)": {"en": "Are you sure you want to submit your test?", "hi": "क्या आप सचमुच परीक्षा सबमिट करना चाहते हैं?"}, "अपनी नोटबुक और पेंसिल तैयार रखें ✍️ (Keep your shorthand notebook and pencil ready ✍️)": {"en": "Keep your shorthand notebook and pencil ready ✍️", "hi": "अपनी नोटबुक और पेंसिल तैयार रखें ✍️"}, "Keep your shorthand notebook and pencil ready ✍️ (अपनी नोटबुक और पेंसिल तैयार रखें ✍️)": {"en": "Keep your shorthand notebook and pencil ready ✍️", "hi": "अपनी नोटबुक और पेंसिल तैयार रखें ✍️"}, "क्लिपबोर्ड से ऑटो-पेस्ट की अनुमति नहीं मिली। कृपया मैन्युअल पेस्ट करें (Ctrl+V)": {"en": "Ctrl+V", "hi": "क्लिपबोर्ड से ऑटो-पेस्ट की अनुमति नहीं मिली। कृपया मैन्युअल पेस्ट करें"}, "वर्ष का प्रो प्लान लिया जा सकता है। भुगतान की पुष्टि होते ही सदस्यता तुरंत": {"en": "Instant Unlock", "hi": "वर्ष का प्रो प्लान लिया जा सकता है। भुगतान की पुष्टि होते ही सदस्यता तुरंत"}, "कृपया एडमिन ईमेल और पासवर्ड दोनों दर्ज करें। (Admin credentials required)": {"en": "Admin credentials required", "hi": "कृपया एडमिन ईमेल और पासवर्ड दोनों दर्ज करें।"}, "एक ऑनलाइन शैक्षणिक एवं टंकण कौशल मूल्यांकन (Typing & Shorthand Practice)": {"en": "Typing & Shorthand Practice", "hi": "एक ऑनलाइन शैक्षणिक एवं टंकण कौशल मूल्यांकन"}, "After submission, a detailed analysis of your errors will be displayed.": {"en": "After submission, a detailed analysis of your errors will be displayed.", "hi": "सबमिट करने के बाद आपकी गलतियों का विस्तृत विश्लेषण दिखाया जाएगा।"}, "फुल-स्क्रीन करें और परीक्षा जारी रखें → (Full Screen & Continue Exam →)": {"en": "Full Screen & Continue Exam →", "hi": "फुल-स्क्रीन करें और परीक्षा जारी रखें →"}, "Full Screen & Continue Exam → (फुल-स्क्रीन करें और परीक्षा जारी रखें →)": {"en": "Full Screen & Continue Exam →", "hi": "फुल-स्क्रीन करें और परीक्षा जारी रखें →"}, "क्लिपबोर्ड से ऑटो-पेस्ट की अनुमति नहीं मिली। कृपया मैन्युअल पेस्ट करें": {"en": "Ctrl+V", "hi": "क्लिपबोर्ड से ऑटो-पेस्ट की अनुमति नहीं मिली। कृपया मैन्युअल पेस्ट करें"}, "लीडरबोर्ड पर मेरा नाम सार्वजनिक रूप से दिखाएं (Public Leaderboard)": {"en": "Public Leaderboard", "hi": "लीडरबोर्ड पर मेरा नाम सार्वजनिक रूप से दिखाएं"}, "पासवर्ड और पुष्टि पासवर्ड मेल नहीं खाते। (Passwords do not match)": {"en": "Passwords do not match", "hi": "पासवर्ड और पुष्टि पासवर्ड मेल नहीं खाते।"}, "डिक्टेशन प्रारंभ होने वाली है... (Dictation is about to begin...)": {"en": "Dictation is about to begin...", "hi": "डिक्टेशन प्रारंभ होने वाली है..."}, "Dictation is about to begin... (डिक्टेशन प्रारंभ होने वाली है...)": {"en": "Dictation is about to begin...", "hi": "डिक्टेशन प्रारंभ होने वाली है..."}, "इस खाते को एडमिन एक्सेस की अनुमति नहीं है। (Admin access denied)": {"en": "Admin access denied", "hi": "इस खाते को एडमिन एक्सेस की अनुमति नहीं है।"}, "सबमिट करने के बाद आपकी गलतियों का विस्तृत विश्लेषण दिखाया जाएगा।": {"en": "After submission, a detailed analysis of your errors will be displayed.", "hi": "सबमिट करने के बाद आपकी गलतियों का विस्तृत विश्लेषण दिखाया जाएगा।"}, "आधिकारिक त्रुटि फॉर्मूला (SSC / UPSSSC Official Marking Scheme)": {"en": "SSC / UPSSSC Official Marking Scheme", "hi": "आधिकारिक त्रुटि फॉर्मूला"}, "आलेख श्रेणियां सूची एवं संपादन (Passage Categories Management)": {"en": "Passage Categories Management", "hi": "आलेख श्रेणियां सूची एवं संपादन"}, "आलेख या शीर्षक खोजें... (Search dictation or passage title...)": {"en": "Search dictation or passage title...", "hi": "आलेख या शीर्षक खोजें..."}, "Search dictation or passage title... (आलेख या शीर्षक खोजें...)": {"en": "Search dictation or passage title...", "hi": "आलेख या शीर्षक खोजें..."}, "अथवा व्यक्तिगत कैटेगरीज चुनें (Or Pick Individual Categories)": {"en": "Or Pick Individual Categories", "hi": "अथवा व्यक्तिगत कैटेगरीज चुनें"}, "विस्तृत शब्द-दर-शब्द तुलना (Detailed Word-by-Word Comparison)": {"en": "Detailed Word-by-Word Comparison", "hi": "विस्तृत शब्द-दर-शब्द तुलना"}, "Detailed Word-by-Word Comparison (विस्तृत शब्द-दर-शब्द तुलना)": {"en": "Detailed Word-by-Word Comparison", "hi": "विस्तृत शब्द-दर-शब्द तुलना"}, "प्लान स्थिति एवं सदस्यता देखें (Click to view subscription)": {"en": "Click to view subscription", "hi": "प्लान स्थिति एवं सदस्यता देखें"}, "ईमेल और पासवर्ड दोनों दर्ज करें। (ID and password required)": {"en": "ID and password required", "hi": "ईमेल और पासवर्ड दोनों दर्ज करें।"}, "अब अपना टंकण पूरा करें और सबमिट करें। (Dictation Completed)": {"en": "Dictation Completed", "hi": "अब अपना टंकण पूरा करें और सबमिट करें।"}, "उपयोगकर्ता खाता एवं एकल-डिवाइस नियम (Single-Device Policy)": {"en": "Single-Device Policy", "hi": "उपयोगकर्ता खाता एवं एकल-डिवाइस नियम"}, "छात्रों द्वारा बनाई गई कस्टम क्लासेस (Student Submissions)": {"en": "Student Submissions", "hi": "छात्रों द्वारा बनाई गई कस्टम क्लासेस"}, "कीस्ट्रोक क्षमता व निरंतरता (Keystroke & Input Efficiency)": {"en": "Keystroke & Input Efficiency", "hi": "कीस्ट्रोक क्षमता व निरंतरता"}, "Keystroke & Input Efficiency (कीस्ट्रोक क्षमता व निरंतरता)": {"en": "Keystroke & Input Efficiency", "hi": "कीस्ट्रोक क्षमता व निरंतरता"}, "मेरा पिछला भुगतान इतिहास (Payment Submissions & History)": {"en": "Payment Submissions & History", "hi": "मेरा पिछला भुगतान इतिहास"}, "स्टेनो हस्तलिखित आउटलाइन्स (Official Shorthand Outlines)": {"en": "Official Shorthand Outlines", "hi": "स्टेनो हस्तलिखित आउटलाइन्स"}, "परीक्षा हॉल मोड बंद करें और बाहर निकलें (Exit Exam Mode)": {"en": "Exit Exam Mode", "hi": "परीक्षा हॉल मोड बंद करें और बाहर निकलें"}, "एडमिन प्रमाणीकरण विफल रहा। (Admin authentication failed)": {"en": "Admin authentication failed", "hi": "एडमिन प्रमाणीकरण विफल रहा।"}, "गलत एडमिन ईमेल अथवा पासवर्ड। (Invalid admin credentials)": {"en": "Invalid admin credentials", "hi": "गलत एडमिन ईमेल अथवा पासवर्ड।"}, "छात्र नीतियां एवं गारंटी (Policies & Student Protection)": {"en": "Policies & Student Protection", "hi": "छात्र नीतियां एवं गारंटी"}, "आशुलिपिक, इलाहाबाद हाई कोर्ट, दिल्ली उच्च न्यायालय (DHC)": {"en": "DHC", "hi": "आशुलिपिक, इलाहाबाद हाई कोर्ट, दिल्ली उच्च न्यायालय"}, "भारत का अग्रणी ऑनलाइन हिंदी एवं अंग्रेजी आशुलिपि (Steno)": {"en": "Steno", "hi": "भारत का अग्रणी ऑनलाइन हिंदी एवं अंग्रेजी आशुलिपि"}, "गोल्ड कॉइन्स एवं नकद कमीशन लाइव सेटिंग्स (Live Controls)": {"en": "Live Controls", "hi": "गोल्ड कॉइन्स एवं नकद कमीशन लाइव सेटिंग्स"}, "स्टेनो आउटलाइन व पीडीएफ़ नोट्स (Shorthand Outlines PDF)": {"en": "Shorthand Outlines PDF", "hi": "स्टेनो आउटलाइन व पीडीएफ़ नोट्स"}, "सर्वर से प्रतिक्रिया में अधिक समय लगा (Network Timeout)": {"en": "Network Timeout", "hi": "सर्वर से प्रतिक्रिया में अधिक समय लगा"}, "परीक्षा मूल्यांकन व समय सेटिंग्स (Exam & Time Settings)": {"en": "Exam & Time Settings", "hi": "परीक्षा मूल्यांकन व समय सेटिंग्स"}, "प्रीमियम डिक्टेशन अनलॉक करें (Unlock Premium Dictation)": {"en": "Unlock Premium Dictation", "hi": "प्रीमियम डिक्टेशन अनलॉक करें"}, "Unlock Premium Dictation (प्रीमियम डिक्टेशन अनलॉक करें)": {"en": "Unlock Premium Dictation", "hi": "प्रीमियम डिक्टेशन अनलॉक करें"}, "Colorful Gaming Header Banner (जैसे गेम्स में होती है)": {"en": "Colorful Gaming Header Banner", "hi": "जैसे गेम्स में होती है"}, "अतिरिक्त प्लेटफ़ॉर्म सेटिंग्स (Theme & Audio Settings)": {"en": "Theme & Audio Settings", "hi": "अतिरिक्त प्लेटफ़ॉर्म सेटिंग्स"}, "तकनीकी त्रुटि के कारण दोहरा भुगतान (Duplicate Payment)": {"en": "Duplicate Payment", "hi": "तकनीकी त्रुटि के कारण दोहरा भुगतान"}, "छात्र सदस्यता भुगतान सत्यापन (Subscription Payments)": {"en": "Subscription Payments", "hi": "छात्र सदस्यता भुगतान सत्यापन"}, "यूज़रनेम अथवा पासवर्ड। (Invalid username or password)": {"en": "Invalid username or password", "hi": "यूज़रनेम अथवा पासवर्ड।"}, "अनलॉक होने वाले मेडल्स व बैज (Achievements Showcase)": {"en": "Achievements Showcase", "hi": "अनलॉक होने वाले मेडल्स व बैज"}, "हम सुरक्षित प्रमाणीकरण टोकन (Authentication Session)": {"en": "Authentication Session", "hi": "हम सुरक्षित प्रमाणीकरण टोकन"}, "फ्री कक्षाओं का निःशुल्क ट्रायल (Try Before You Buy)": {"en": "Try Before You Buy", "hi": "फ्री कक्षाओं का निःशुल्क ट्रायल"}, "प्रत्येक श्रेणी का अलग मूल्य (Category-Wise Pricing)": {"en": "Category-Wise Pricing", "hi": "प्रत्येक श्रेणी का अलग मूल्य"}, "प्रामाणिक व वास्तविक मूल्यांकन (SSC / UPSSSC Steno)": {"en": "SSC / UPSSSC Steno", "hi": "प्रामाणिक व वास्तविक मूल्यांकन"}, "अपना संदेश या स्टेनो सवाल लिखें... (Type a message)": {"en": "Type a message", "hi": "अपना संदेश या स्टेनो सवाल लिखें..."}, "📝 स्टेनो आउटलाइन व नोट्स (📝 Steno Outlines & Notes)": {"en": "📝 Steno Outlines & Notes", "hi": "📝 स्टेनो आउटलाइन व नोट्स"}, "📝 Steno Outlines & Notes (📝 स्टेनो आउटलाइन व नोट्स)": {"en": "📝 Steno Outlines & Notes", "hi": "📝 स्टेनो आउटलाइन व नोट्स"}, "वेबसाइट इंटरफ़ेस भाषा (Website Interface Language)": {"en": "Website Interface Language", "hi": "वेबसाइट इंटरफ़ेस भाषा"}, "भुगतान सुरक्षा एवं पेमेंट गेटवे (Payment Security)": {"en": "Payment Security", "hi": "भुगतान सुरक्षा एवं पेमेंट गेटवे"}, "आशुलिपिक, इलाहाबाद हाई कोर्ट, दिल्ली उच्च न्यायालय": {"en": "DHC", "hi": "आशुलिपिक, इलाहाबाद हाई कोर्ट, दिल्ली उच्च न्यायालय"}, "जिन भ्रांतियों को नहीं गिना जाएगा (Ignored Errors)": {"en": "Ignored Errors", "hi": "जिन भ्रांतियों को नहीं गिना जाएगा"}, "छात्र सब्सक्राइबर प्रबंधन (Students & Subscribers)": {"en": "Students & Subscribers", "hi": "छात्र सब्सक्राइबर प्रबंधन"}, "परीक्षा नियम: बैकस्पेस लॉक है (Backspace Disabled)": {"en": "Backspace Disabled", "hi": "परीक्षा नियम: बैकस्पेस लॉक है"}, "सभी प्लान्स देखें व अनलॉक करें (View Plans & Pay)": {"en": "View Plans & Pay", "hi": "सभी प्लान्स देखें व अनलॉक करें"}, "का सुरक्षित ऑनलाइन भुगतान करें (Cashfree Pay Now)": {"en": "Cashfree Pay Now", "hi": "का सुरक्षित ऑनलाइन भुगतान करें"}, "नया पासवर्ड पुनः दर्ज करें (Confirm New Password)": {"en": "Confirm New Password", "hi": "नया पासवर्ड पुनः दर्ज करें"}, "क्या डिक्टेशन के बाद गलतियों (Full/Half Mistakes)": {"en": "Full/Half Mistakes", "hi": "क्या डिक्टेशन के बाद गलतियों"}, "आधिकारिक मूल्यांकन मानक (Official Exam Standards)": {"en": "Official Exam Standards", "hi": "आधिकारिक मूल्यांकन मानक"}, "दिवसीय रिफंड पात्रता (7-Day Money-Back Guarantee)": {"en": "7-Day Money-Back Guarantee", "hi": "दिवसीय रिफंड पात्रता"}, "स्वयं डिक्टेशन अभ्यास (Custom Dictation Practice)": {"en": "Custom Dictation Practice", "hi": "स्वयं डिक्टेशन अभ्यास"}, "पिछला अधूरा ड्राफ्ट लोड किया गया (Draft restored)": {"en": "Draft restored", "hi": "पिछला अधूरा ड्राफ्ट लोड किया गया"}, "🏛️ UPSSSC (25 WPM + 5%) (🏛️ UPSSSC (25 WPM + 5%))": {"en": "🏛️ UPSSSC (25 WPM + 5%)", "hi": "🏛️ UPSSSC (25 WPM + 5%)"}, "रेफरल एवं रिवॉर्ड्स प्रबंधन (Refer & Earn Audit)": {"en": "Refer & Earn Audit", "hi": "रेफरल एवं रिवॉर्ड्स प्रबंधन"}, "एक समय में केवल एक ही डिवाइस (Computer / Mobile)": {"en": "Computer / Mobile", "hi": "एक समय में केवल एक ही डिवाइस"}, "हालिया टेस्ट स्कोरकार्ड (Recent Test Scorecards)": {"en": "Recent Test Scorecards", "hi": "हालिया टेस्ट स्कोरकार्ड"}, "भारत का अग्रणी ऑनलाइन हिंदी एवं अंग्रेजी आशुलिपि": {"en": "Steno", "hi": "भारत का अग्रणी ऑनलाइन हिंदी एवं अंग्रेजी आशुलिपि"}, "सरकारी संबंध का अस्वीकरण (Government Disclaimer)": {"en": "Government Disclaimer", "hi": "सरकारी संबंध का अस्वीकरण"}, "Official Mangal / Unicode Text (मंगल संदर्भ पाठ)": {"en": "Official Mangal / Unicode Text", "hi": "मंगल संदर्भ पाठ"}, "Keep your shorthand notebook and pencil ready ✍️": {"en": "Keep your shorthand notebook and pencil ready ✍️", "hi": "अपनी नोटबुक और पेंसिल तैयार रखें ✍️"}, "⚡ Enroll Now (अभी अनलॉक करें) → (⚡ Enroll Now →)": {"en": "⚡ Enroll Now →", "hi": "⚡ Enroll Now (अभी अनलॉक करें) →"}, "⚡ Enroll Now → (⚡ Enroll Now (अभी अनलॉक करें) →)": {"en": "⚡ Enroll Now →", "hi": "⚡ Enroll Now (अभी अनलॉक करें) →"}, "रिफंड एवं रद्दीकरण नीति (Refund & Cancellation)": {"en": "Refund & Cancellation", "hi": "रिफंड एवं रद्दीकरण नीति"}, "इस डिवाइस पर पुनः लॉगिन करें (Login Again Here)": {"en": "Login Again Here", "hi": "इस डिवाइस पर पुनः लॉगिन करें"}, "एडमिन ईमेल या यूज़रनेम (Admin Email / Username)": {"en": "Admin Email / Username", "hi": "एडमिन ईमेल या यूज़रनेम"}, "खाता बनाएं और अभ्यास शुरू करें (Create Account)": {"en": "Create Account", "hi": "खाता बनाएं और अभ्यास शुरू करें"}, "उपयोगकर्ता अधिकार एवं डेटा विलोपन (Your Rights)": {"en": "Your Rights", "hi": "उपयोगकर्ता अधिकार एवं डेटा विलोपन"}, "मेरे पसंदीदा बुकमार्क किए गए लेख (My Bookmarks)": {"en": "My Bookmarks", "hi": "मेरे पसंदीदा बुकमार्क किए गए लेख"}, "पूर्ण रेफरल ऑडिट लॉग (All Referrals Audit Log)": {"en": "All Referrals Audit Log", "hi": "पूर्ण रेफरल ऑडिट लॉग"}, "डिफ़ॉल्ट परीक्षा मोड (Default Platform Preset)": {"en": "Default Platform Preset", "hi": "डिफ़ॉल्ट परीक्षा मोड"}, "मास्टर संदर्भ आलेख (Official Uploaded Passage)": {"en": "Official Uploaded Passage", "hi": "मास्टर संदर्भ आलेख"}, "लीडरबोर्ड पर मेरा नाम सार्वजनिक रूप से दिखाएं": {"en": "Public Leaderboard", "hi": "लीडरबोर्ड पर मेरा नाम सार्वजनिक रूप से दिखाएं"}, "इस आलेख से आपकी टाइपिंग का मिलान (Evaluation)": {"en": "Evaluation", "hi": "इस आलेख से आपकी टाइपिंग का मिलान"}, "स्टेनो डिक्टेशन जेनरेटर (1-Click Steno Audio)": {"en": "1-Click Steno Audio", "hi": "स्टेनो डिक्टेशन जेनरेटर"}, "सभी आवश्यक फ़ील्ड भरें। (All fields required)": {"en": "All fields required", "hi": "सभी आवश्यक फ़ील्ड भरें।"}, "गैर-रिफंडेबल स्थितियां (Non-Refundable Cases)": {"en": "Non-Refundable Cases", "hi": "गैर-रिफंडेबल स्थितियां"}, "शीर्ष रेफरर छात्र (Top Referrers Leaderboard)": {"en": "Top Referrers Leaderboard", "hi": "शीर्ष रेफरर छात्र"}, "परीक्षा मूल्यांकन नियम (Exam Scoring Presets)": {"en": "Exam Scoring Presets", "hi": "परीक्षा मूल्यांकन नियम"}, "वॉइस डिक्टेशन स्टूडियो (Text to Hindi Speech)": {"en": "Text to Hindi Speech", "hi": "वॉइस डिक्टेशन स्टूडियो"}, "अभ्यास मूल्यांकन पूर्ण (Evaluation Completed)": {"en": "Evaluation Completed", "hi": "अभ्यास मूल्यांकन पूर्ण"}, "कृपया पहले मूल डिक्टेशन आलेख (Master Passage)": {"en": "Master Passage", "hi": "कृपया पहले मूल डिक्टेशन आलेख"}, "← वापस डैशबोर्ड पर जाएं (← Back to Dashboard)": {"en": "← Back to Dashboard", "hi": "← वापस डैशबोर्ड पर जाएं"}, "← Back to Dashboard (← वापस डैशबोर्ड पर जाएं)": {"en": "← Back to Dashboard", "hi": "← वापस डैशबोर्ड पर जाएं"}, "📝 स्टेनो आउटलाइन देखें (📝 View Steno Outline)": {"en": "📝 View Steno Outline", "hi": "📝 स्टेनो आउटलाइन देखें"}, "📝 View Steno Outline (📝 स्टेनो आउटलाइन देखें)": {"en": "📝 View Steno Outline", "hi": "📝 स्टेनो आउटलाइन देखें"}, "परिणाम PDF डाउनलोड करें (Download Result PDF)": {"en": "Download Result PDF", "hi": "परिणाम PDF डाउनलोड करें"}, "Download Result PDF (परिणाम PDF डाउनलोड करें)": {"en": "Download Result PDF", "hi": "परिणाम PDF डाउनलोड करें"}, "स्टेनो रैंकिंग लीडरबोर्ड (Steno Leaderboard)": {"en": "Steno Leaderboard", "hi": "स्टेनो रैंकिंग लीडरबोर्ड"}, "PASSAGE TYPING SYSTEM (आलेख टाइपिंग प्रणाली)": {"en": "PASSAGE TYPING SYSTEM", "hi": "आलेख टाइपिंग प्रणाली"}, "कृपया एडमिन ईमेल और पासवर्ड दोनों दर्ज करें।": {"en": "Admin credentials required", "hi": "कृपया एडमिन ईमेल और पासवर्ड दोनों दर्ज करें।"}, "गति स्थिरता ग्राफ़ (WPM vs Time Consistency)": {"en": "WPM vs Time Consistency", "hi": "गति स्थिरता ग्राफ़"}, "पेड सब्सक्रिप्शन नियम (Single-Device Access)": {"en": "Single-Device Access", "hi": "पेड सब्सक्रिप्शन नियम"}, "उपयोगकर्ता एवं रोल प्रबंधन (User Management)": {"en": "User Management", "hi": "उपयोगकर्ता एवं रोल प्रबंधन"}, "ऑल-इन-वन प्रो पास (All-in-One Complete Pass)": {"en": "All-in-One Complete Pass", "hi": "ऑल-इन-वन प्रो पास"}, "लागू कानून एवं क्षेत्राधिकार (Governing Law)": {"en": "Governing Law", "hi": "लागू कानून एवं क्षेत्राधिकार"}, "शब्दों का मूल डिक्टेशन आलेख (Master Passage)": {"en": "Master Passage", "hi": "शब्दों का मूल डिक्टेशन आलेख"}, "गति स्थिरता ग्राफ़ (Speed Consistency Graph)": {"en": "Speed Consistency Graph", "hi": "गति स्थिरता ग्राफ़"}, "Speed Consistency Graph (गति स्थिरता ग्राफ़)": {"en": "Speed Consistency Graph", "hi": "गति स्थिरता ग्राफ़"}, "डिफ़ॉल्ट ऑडियो गति (Default Playback Speed)": {"en": "Default Playback Speed", "hi": "डिफ़ॉल्ट ऑडियो गति"}, "यूज़रनेम अथवा पासवर्ड। (Invalid credentials)": {"en": "Invalid credentials", "hi": "यूज़रनेम अथवा पासवर्ड।"}, "प्रशासनिक नियंत्रण (Admin Security Console)": {"en": "Admin Security Console", "hi": "प्रशासनिक नियंत्रण"}, "सभी अभ्यास डिक्टेशन (All Dictation Classes)": {"en": "All Dictation Classes", "hi": "सभी अभ्यास डिक्टेशन"}, "संपर्क एवं छात्र सहायता केंद्र (Contact Us)": {"en": "Contact Us", "hi": "संपर्क एवं छात्र सहायता केंद्र"}, "सेल्फ प्रैक्टिस (Custom Dictation Practice)": {"en": "Custom Dictation Practice", "hi": "सेल्फ प्रैक्टिस"}, "मेरी सेव की गई प्लेलिस्ट (My Saved Classes)": {"en": "My Saved Classes", "hi": "मेरी सेव की गई प्लेलिस्ट"}, "उत्तर प्रदेश अधीनस्थ सेवा चयन आयोग (UPSSSC)": {"en": "UPSSSC", "hi": "उत्तर प्रदेश अधीनस्थ सेवा चयन आयोग"}, "रिवॉर्ड अंक अर्जन नियम (How to Earn Points)": {"en": "How to Earn Points", "hi": "रिवॉर्ड अंक अर्जन नियम"}, "Royal Sapphire & Ice Blue (प्रीमियम मॉडर्न)": {"en": "Royal Sapphire & Ice Blue", "hi": "प्रीमियम मॉडर्न"}, "किस श्रेणी में अपलोड करें (Select Category)": {"en": "Select Category", "hi": "किस श्रेणी में अपलोड करें"}, "क्या आप सचमुच परीक्षा सबमिट करना चाहते हैं?": {"en": "Are you sure you want to submit your test?", "hi": "क्या आप सचमुच परीक्षा सबमिट करना चाहते हैं?"}, "टाइपिंग सॉफ्टवेयर समस्या (Technical Issue)": {"en": "Technical Issue", "hi": "टाइपिंग सॉफ्टवेयर समस्या"}, "पूरी स्टेनो आउटलाइन बड़ी करके देखें (Zoom)": {"en": "Zoom", "hi": "पूरी स्टेनो आउटलाइन बड़ी करके देखें"}, "कोड स्कैन करें (Alternative QR & WhatsApp)": {"en": "Alternative QR & WhatsApp", "hi": "कोड स्कैन करें"}, "इस खाते को एडमिन एक्सेस की अनुमति नहीं है।": {"en": "Admin access denied", "hi": "इस खाते को एडमिन एक्सेस की अनुमति नहीं है।"}, "आईडी याद रखें (Remember ID on this device)": {"en": "Remember ID on this device", "hi": "आईडी याद रखें"}, "एक ऑनलाइन शैक्षणिक एवं टंकण कौशल मूल्यांकन": {"en": "Typing & Shorthand Practice", "hi": "एक ऑनलाइन शैक्षणिक एवं टंकण कौशल मूल्यांकन"}, "डेटा का उपयोग एवं गैर-साझाकरण (Data Usage)": {"en": "Data Usage", "hi": "डेटा का उपयोग एवं गैर-साझाकरण"}, "रिफंड निपटान समयसीमा (Settlement Timeline)": {"en": "Settlement Timeline", "hi": "रिफंड निपटान समयसीमा"}, "नकद कमीशन व विथड्रॉवल सेटिंग्स (Real Cash)": {"en": "Real Cash", "hi": "नकद कमीशन व विथड्रॉवल सेटिंग्स"}, "वर्तनी, वर्ण व हलन्त दोष (Spelling/Halant)": {"en": "Spelling/Halant", "hi": "वर्तनी, वर्ण व हलन्त दोष"}, "आधिकारिक मूल पाठ (Official Reference Text)": {"en": "Official Reference Text", "hi": "आधिकारिक मूल पाठ"}, "← वापस कक्षाओं पर जाएं (← Back to Classes)": {"en": "← Back to Classes", "hi": "← वापस कक्षाओं पर जाएं"}, "← Back to Classes (← वापस कक्षाओं पर जाएं)": {"en": "← Back to Classes", "hi": "← वापस कक्षाओं पर जाएं"}, "Are you sure you want to submit your test?": {"en": "Are you sure you want to submit your test?", "hi": "क्या आप सचमुच परीक्षा सबमिट करना चाहते हैं?"}, "⚡ सभी प्लान्स देखें → (⚡ View All Plans →)": {"en": "⚡ View All Plans →", "hi": "⚡ सभी प्लान्स देखें →"}, "⚡ View All Plans → (⚡ सभी प्लान्स देखें →)": {"en": "⚡ View All Plans →", "hi": "⚡ सभी प्लान्स देखें →"}, "Official Reference Text (आधिकारिक मूल पाठ)": {"en": "Official Reference Text", "hi": "आधिकारिक मूल पाठ"}, "वापस डैशबोर्ड पर जाएं (Back to Dashboard)": {"en": "Back to Dashboard", "hi": "वापस डैशबोर्ड पर जाएं"}, "लाइव स्टेनो लीडरबोर्ड (Steno Leaderboard)": {"en": "Steno Leaderboard", "hi": "लाइव स्टेनो लीडरबोर्ड"}, "वेबसाइट इंटरफेस भाषा (Interface Language)": {"en": "Interface Language", "hi": "वेबसाइट इंटरफेस भाषा"}, "टाइपिंग फ़ॉन्ट चुनें (Select Typing Font)": {"en": "Select Typing Font", "hi": "टाइपिंग फ़ॉन्ट चुनें"}, "कोई प्लान एक्टिव नहीं है (No Active Plan)": {"en": "No Active Plan", "hi": "कोई प्लान एक्टिव नहीं है"}, "कैटेगरी अनुसार प्लान (Category-wise Plan)": {"en": "Category-wise Plan", "hi": "कैटेगरी अनुसार प्लान"}, "ऑफर विवरण देखें (Click for Offer Details)": {"en": "Click for Offer Details", "hi": "ऑफर विवरण देखें"}, "सामूहिक श्रेणी अनलॉक (Bulk Category Pass)": {"en": "Bulk Category Pass", "hi": "सामूहिक श्रेणी अनलॉक"}, "प्रशासनिक नियंत्रण (Admin Control Center)": {"en": "Admin Control Center", "hi": "प्रशासनिक नियंत्रण"}, "अगला अभ्यास जारी रखें (Continue Practice)": {"en": "Continue Practice", "hi": "अगला अभ्यास जारी रखें"}, "सीधे श्रेणी में सेव करें (Direct Publish)": {"en": "Direct Publish", "hi": "सीधे श्रेणी में सेव करें"}, "प्रीमियम छात्रों के लिए रखें (Is Premium)": {"en": "Is Premium", "hi": "प्रीमियम छात्रों के लिए रखें"}, "🎯 SSC Steno (5%/7%) (🎯 SSC Steno (5%/7%))": {"en": "🎯 SSC Steno (5%/7%)", "hi": "🎯 SSC Steno (5%/7%)"}, "Select Typing Font (टाइपिंग फ़ॉन्ट चुनें)": {"en": "Select Typing Font", "hi": "टाइपिंग फ़ॉन्ट चुनें"}, "मेरा अभ्यास इतिहास (My Practice History)": {"en": "My Practice History", "hi": "मेरा अभ्यास इतिहास"}, "सेटिंग्स सहेजें (Save Platform Settings)": {"en": "Save Platform Settings", "hi": "सेटिंग्स सहेजें"}, "एडमिन कंसोल खोलें (Admin Control Center)": {"en": "Admin Control Center", "hi": "एडमिन कंसोल खोलें"}, "स्टेनो आउटलाइन व नोट्स (Shorthand Notes)": {"en": "Shorthand Notes", "hi": "स्टेनो आउटलाइन व नोट्स"}, "स्टेनो ऑडियो तैयार करें (Generate Audio)": {"en": "Generate Audio", "hi": "स्टेनो ऑडियो तैयार करें"}, "पासवर्ड और पुष्टि पासवर्ड मेल नहीं खाते।": {"en": "Passwords do not match", "hi": "पासवर्ड और पुष्टि पासवर्ड मेल नहीं खाते।"}, "प्रशासनिक नियंत्रण कक्ष (Admin Overview)": {"en": "Admin Overview", "hi": "प्रशासनिक नियंत्रण कक्ष"}, "डिक्टेशन पैकेज चुनें (Select Categories)": {"en": "Select Categories", "hi": "डिक्टेशन पैकेज चुनें"}, "मेरे बुकमार्क किए गए आलेख (My Bookmarks)": {"en": "My Bookmarks", "hi": "मेरे बुकमार्क किए गए आलेख"}, "गोल्ड कॉइन्स एवं नकद कमीशन लाइव सेटिंग्स": {"en": "Live Controls", "hi": "गोल्ड कॉइन्स एवं नकद कमीशन लाइव सेटिंग्स"}, "ऑडियो डिक्टेशन तैयार करें (Generate MP3)": {"en": "Generate MP3", "hi": "ऑडियो डिक्टेशन तैयार करें"}, "आपका टाइप किया हुआ पाठ (Your Raw Typing)": {"en": "Your Raw Typing", "hi": "आपका टाइप किया हुआ पाठ"}, "आपका टाइप किया हुआ पाठ (Your Typed Text)": {"en": "Your Typed Text", "hi": "आपका टाइप किया हुआ पाठ"}, "Your Typed Text (आपका टाइप किया हुआ पाठ)": {"en": "Your Typed Text", "hi": "आपका टाइप किया हुआ पाठ"}, "हिंदी टाइपिंग मोड (Mangal vs Kruti Dev)": {"en": "Mangal vs Kruti Dev", "hi": "हिंदी टाइपिंग मोड"}, "डिफ़ॉल्ट प्लान नाम (Default Plan Title)": {"en": "Default Plan Title", "hi": "डिफ़ॉल्ट प्लान नाम"}, "परीक्षा हॉल मोड बंद करें और बाहर निकलें": {"en": "Exit Exam Hall Mode", "hi": "परीक्षा हॉल मोड बंद करें और बाहर निकलें"}, "पिन किया गया संदेश (Admin Announcement)": {"en": "Admin Announcement", "hi": "पिन किया गया संदेश"}, "पूर्ण व अर्ध गलती (Full & Half Mistake)": {"en": "Full & Half Mistake", "hi": "पूर्ण व अर्ध गलती"}, "कस्टम अभ्यास शुरू करें (Start Practice)": {"en": "Start Practice", "hi": "कस्टम अभ्यास शुरू करें"}, "स्पेस संबंधी भ्रांतियाँ (Spacing Error)": {"en": "Spacing Error", "hi": "स्पेस संबंधी भ्रांतियाँ"}, "त्वरित संदेश भेजें (Send a Quick Query)": {"en": "Send a Quick Query", "hi": "त्वरित संदेश भेजें"}, "गोल्ड कॉइन्स सेटिंग्स (Course Discount)": {"en": "Course Discount", "hi": "गोल्ड कॉइन्स सेटिंग्स"}, "हिंदी आलेख सामग्री (Hindi Passage Text)": {"en": "Hindi Passage Text", "hi": "हिंदी आलेख सामग्री"}, "फुल-स्क्रीन करें और परीक्षा जारी रखें →": {"en": "Go Fullscreen & Continue Test →", "hi": "फुल-स्क्रीन करें और परीक्षा जारी रखें →"}, "स्टेनो आउटलाइन फ़ोटो (High Resolution)": {"en": "High Resolution", "hi": "स्टेनो आउटलाइन फ़ोटो"}, "एकल डिवाइस नियम (Single-Device Access)": {"en": "Single-Device Access", "hi": "एकल डिवाइस नियम"}, "स्वीकार है एवं बंद करें (I Understand)": {"en": "I Understand", "hi": "स्वीकार है एवं बंद करें"}, "नया पासवर्ड सेट करें (Update Password)": {"en": "Update Password", "hi": "नया पासवर्ड सेट करें"}, "एडमिन कंसोल खोलें (Open Admin Console)": {"en": "Open Admin Console", "hi": "एडमिन कंसोल खोलें"}, "शून्य कार्ड भंडारण (Zero Card Storage)": {"en": "Zero Card Storage", "hi": "शून्य कार्ड भंडारण"}, "सभी उपलब्ध डिक्टेशन्स (All Dictations)": {"en": "All Dictations", "hi": "सभी उपलब्ध डिक्टेशन्स"}, "पंजीकृत ईमेल या मोबाइल (Email / Phone)": {"en": "Email / Phone", "hi": "पंजीकृत ईमेल या मोबाइल"}, "सेकंड काउंटडाउन चालू (3s Countdown ON)": {"en": "3s Countdown ON", "hi": "सेकंड काउंटडाउन चालू"}, "✕ सामान्य स्क्रीन (✕ Exit Full Screen)": {"en": "✕ Exit Full Screen", "hi": "✕ सामान्य स्क्रीन"}, "✕ Exit Full Screen (✕ सामान्य स्क्रीन)": {"en": "✕ Exit Full Screen", "hi": "✕ सामान्य स्क्रीन"}, "प्रोफ़ाइल विवरण सहेजें (Save Changes)": {"en": "Save Changes", "hi": "प्रोफ़ाइल विवरण सहेजें"}, "लॉगिन पेज कलर थीम (Login Modal Theme)": {"en": "Login Modal Theme", "hi": "लॉगिन पेज कलर थीम"}, "लॉगआउट सफल। (Logged out successfully)": {"en": "Logged out successfully", "hi": "लॉगआउट सफल।"}, "एक्सेस का प्रकार चुनें (Access Scope)": {"en": "Access Scope", "hi": "एक्सेस का प्रकार चुनें"}, "कोड स्कैन करें (Direct QR & WhatsApp)": {"en": "Direct QR & WhatsApp", "hi": "कोड स्कैन करें"}, "परीक्षा मोड बंद करें (Exit Exam Mode)": {"en": "Exit Exam Mode", "hi": "परीक्षा मोड बंद करें"}, "संपर्क एवं सहायता केंद्र (Contact Us)": {"en": "Contact Us", "hi": "संपर्क एवं सहायता केंद्र"}, "बल्क आलेख आयात (Bulk Import Passages)": {"en": "Bulk Import Passages", "hi": "बल्क आलेख आयात"}, "सामूहिक प्रो पास दें (Bulk Pro Grant)": {"en": "Bulk Pro Grant", "hi": "सामूहिक प्रो पास दें"}, "सर्वर से प्रतिक्रिया में अधिक समय लगा": {"en": "Network Timeout", "hi": "सर्वर से प्रतिक्रिया में अधिक समय लगा"}, "और थीम प्राथमिकताओं (Light/Dark mode)": {"en": "Light/Dark mode", "hi": "और थीम प्राथमिकताओं"}, "Midnight Slate & Gold (डार्क लक्ज़री)": {"en": "Midnight Slate & Gold", "hi": "डार्क लक्ज़री"}, "अब अपना टंकण पूरा करें और सबमिट करें।": {"en": "Dictation Completed", "hi": "अब अपना टंकण पूरा करें और सबमिट करें।"}, "सुधार अपेक्षित (Improvement Required)": {"en": "Improvement Required", "hi": "सुधार अपेक्षित"}, "उ.प्र. अधीनस्थ सेवा चयन आयोग (UPSSSC)": {"en": "UPSSSC", "hi": "उ.प्र. अधीनस्थ सेवा चयन आयोग"}, "🔒 परीक्षा मोड: OFF (🔒 Exam Mode: OFF)": {"en": "🔒 Exam Mode: OFF", "hi": "🔒 परीक्षा मोड: OFF"}, "🔒 Exam Mode: OFF (🔒 परीक्षा मोड: OFF)": {"en": "🔒 Exam Mode: OFF", "hi": "🔒 परीक्षा मोड: OFF"}, "Exit Exam Mode (परीक्षा मोड बंद करें)": {"en": "Exit Exam Mode", "hi": "परीक्षा मोड बंद करें"}, "भुगतान संबंधी प्रश्न (Payment Query)": {"en": "Payment Query", "hi": "भुगतान संबंधी प्रश्न"}, "नियम एवं शर्तें (Terms & Conditions)": {"en": "Terms & Conditions", "hi": "नियम एवं शर्तें"}, "पासवर्ड की पुष्टि (Confirm Password)": {"en": "Confirm Password", "hi": "पासवर्ड की पुष्टि"}, "कृपया पहले मूल आलेख (Master Passage)": {"en": "Master Passage", "hi": "कृपया पहले मूल आलेख"}, "नया खाता बनाएं (Create Free Account)": {"en": "Create Free Account", "hi": "नया खाता बनाएं"}, "छात्रों द्वारा बनाई गई कस्टम क्लासेस": {"en": "Student Submissions", "hi": "छात्रों द्वारा बनाई गई कस्टम क्लासेस"}, "ऑडियो फ़ाइल अपलोड करें (MP3/WAV/M4A)": {"en": "MP3/WAV/M4A", "hi": "ऑडियो फ़ाइल अपलोड करें"}, "प्रगति विश्लेषण (Progress Analytics)": {"en": "Progress Analytics", "hi": "प्रगति विश्लेषण"}, "कम्युनिटी चैट व डाउट मंच (Community)": {"en": "Community", "hi": "कम्युनिटी चैट व डाउट मंच"}, "ड्राफ्ट स्वतः सहेजा गया (Auto-saved)": {"en": "Auto-saved", "hi": "ड्राफ्ट स्वतः सहेजा गया"}, "Progress Analytics (प्रगति विश्लेषण)": {"en": "Progress Analytics", "hi": "प्रगति विश्लेषण"}, "मूल्यांकन परिणाम (Evaluation Result)": {"en": "Evaluation Result", "hi": "मूल्यांकन परिणाम"}, "Evaluation Result (मूल्यांकन परिणाम)": {"en": "Evaluation Result", "hi": "मूल्यांकन परिणाम"}, "Search dictation or passage title...": {"en": "Search dictation or passage title...", "hi": "आलेख या शीर्षक खोजें..."}, "सेटिंग्स सहेजें (Save Live Changes)": {"en": "Save Live Changes", "hi": "सेटिंग्स सहेजें"}, "लक्ष्य गति (Target Dictation Speed)": {"en": "Target Dictation Speed", "hi": "लक्ष्य गति"}, "पूरी स्टेनो आउटलाइन बड़ी करके देखें": {"en": "Zoom", "hi": "पूरी स्टेनो आउटलाइन बड़ी करके देखें"}, "कस्टम दिनों की संख्या (Custom Days)": {"en": "Custom Days", "hi": "कस्टम दिनों की संख्या"}, "। विराम चिह्न अशुद्धि (Punctuation)": {"en": "Punctuation", "hi": "। विराम चिह्न अशुद्धि"}, "स्पेसिंग भ्रांतियाँ (Spacing Error)": {"en": "Spacing Error", "hi": "स्पेसिंग भ्रांतियाँ"}, "उपयोगकर्ता खाता एवं एकल-डिवाइस नियम": {"en": "Single-Device Policy", "hi": "उपयोगकर्ता खाता एवं एकल-डिवाइस नियम"}, "लाइव आवाज़ सुनें (Quick Voice Test)": {"en": "Quick Voice Test", "hi": "लाइव आवाज़ सुनें"}, "सख्त परीक्षा मोड (Strict Exam Mode)": {"en": "Strict Exam Mode", "hi": "सख्त परीक्षा मोड"}, "🔒 परीक्षा मोड: ON (🔒 Exam Mode: ON)": {"en": "🔒 Exam Mode: ON", "hi": "🔒 परीक्षा मोड: ON"}, "🔒 Exam Mode: ON (🔒 परीक्षा मोड: ON)": {"en": "🔒 Exam Mode: ON", "hi": "🔒 परीक्षा मोड: ON"}, "🔒 Backspace: OFF (🔒 Backspace: OFF)": {"en": "🔒 Backspace: OFF", "hi": "🔒 Backspace: OFF"}, "अपनी नोटबुक और पेंसिल तैयार रखें ✍️": {"en": "Keep your shorthand notebook and pencil ready ✍️", "hi": "अपनी नोटबुक और पेंसिल तैयार रखें ✍️"}, "⏩ सीधे शुरू करें (⏩ Skip Countdown)": {"en": "⏩ Skip Countdown", "hi": "⏩ सीधे शुरू करें"}, "⏩ Skip Countdown (⏩ सीधे शुरू करें)": {"en": "⏩ Skip Countdown", "hi": "⏩ सीधे शुरू करें"}, "तकनीकी त्रुटि के कारण दोहरा भुगतान": {"en": "Duplicate Payment", "hi": "तकनीकी त्रुटि के कारण दोहरा भुगतान"}, "रिफंड एवं रद्दीकरण (Refund Policy)": {"en": "Refund Policy", "hi": "रिफंड एवं रद्दीकरण"}, "वर्तमान पासवर्ड (Current Password)": {"en": "Current Password", "hi": "वर्तमान पासवर्ड"}, "उत्तर सबमिट करें (Submit Practice)": {"en": "Submit Practice", "hi": "उत्तर सबमिट करें"}, "मूल डिक्टेशन आलेख (Master Passage)": {"en": "Master Passage", "hi": "मूल डिक्टेशन आलेख"}, "कमजोर शब्द डायरी (Real Weak Words)": {"en": "Real Weak Words", "hi": "कमजोर शब्द डायरी"}, "उत्तर प्रदेश अधीनस्थ सेवा चयन आयोग": {"en": "UPSSSC", "hi": "उत्तर प्रदेश अधीनस्थ सेवा चयन आयोग"}, "अपना संदेश या स्टेनो सवाल लिखें...": {"en": "Type a message", "hi": "अपना संदेश या स्टेनो सवाल लिखें..."}, "सभी को भेजी गईं (Published to All)": {"en": "Published to All", "hi": "सभी को भेजी गईं"}, "आलेख प्रबंधन (Passages Management)": {"en": "Passages Management", "hi": "आलेख प्रबंधन"}, "वैधता अवधि चुनें (Duration to Add)": {"en": "Duration to Add", "hi": "वैधता अवधि चुनें"}, "कोर्स कमीशन आय (Commission Earned)": {"en": "Commission Earned", "hi": "कोर्स कमीशन आय"}, "कैटेगरीज चुनें (Select Categories)": {"en": "Select Categories", "hi": "कैटेगरीज चुनें"}, "सदस्यता प्लान (Subscription Plans)": {"en": "Subscription Plans", "hi": "सदस्यता प्लान"}, "Subscription Plans (सदस्यता प्लान)": {"en": "Subscription Plans", "hi": "सदस्यता प्लान"}, "⌨️ कीबोर्ड: OFF (⌨️ Keyboard: OFF)": {"en": "⌨️ Keyboard: OFF", "hi": "⌨️ कीबोर्ड: OFF"}, "⌨️ Keyboard: OFF (⌨️ कीबोर्ड: OFF)": {"en": "⌨️ Keyboard: OFF", "hi": "⌨️ कीबोर्ड: OFF"}, "वर्तनी अशुद्धि (Spelling Mistakes)": {"en": "Spelling Mistakes", "hi": "वर्तनी अशुद्धि"}, "Spelling Mistakes (वर्तनी अशुद्धि)": {"en": "Spelling Mistakes", "hi": "वर्तनी अशुद्धि"}, "कक्षाओं पर लौटें (Back to Classes)": {"en": "Back to Classes", "hi": "कक्षाओं पर लौटें"}, "Back to Classes (कक्षाओं पर लौटें)": {"en": "Back to Classes", "hi": "कक्षाओं पर लौटें"}, "डैशबोर्ड पर जाएं (Go to Dashboard)": {"en": "Go to Dashboard", "hi": "डैशबोर्ड पर जाएं"}, "Go to Dashboard (डैशबोर्ड पर जाएं)": {"en": "Go to Dashboard", "hi": "डैशबोर्ड पर जाएं"}, "अभ्यास कक्षाएं (Practice Classes)": {"en": "Practice Classes", "hi": "अभ्यास कक्षाएं"}, "रेफरल एवं पुरस्कार (Refer & Earn)": {"en": "Refer & Earn", "hi": "रेफरल एवं पुरस्कार"}, "अभ्यास रिकॉर्ड: टाइपिंग गति (WPM)": {"en": "WPM", "hi": "अभ्यास रिकॉर्ड: टाइपिंग गति"}, "तुरंत प्ले चालू (Instant Play ON)": {"en": "Instant Play ON", "hi": "तुरंत प्ले चालू"}, "ऑल-इन-वन प्लान (Month-wise Plans)": {"en": "Month-wise Plans", "hi": "ऑल-इन-वन प्लान"}, "कस्टम दिन (Custom Number of Days)": {"en": "Custom Number of Days", "hi": "कस्टम दिन"}, "गोल्ड कॉइन्स लेनदेन (Gold Ledger)": {"en": "Gold Ledger", "hi": "गोल्ड कॉइन्स लेनदेन"}, "सर्वश्रेष्ठ रिकॉर्ड (Best Record)": {"en": "Best Record", "hi": "सर्वश्रेष्ठ रिकॉर्ड"}, "किसी एक शब्द की वर्तनी (Spelling)": {"en": "Spelling", "hi": "किसी एक शब्द की वर्तनी"}, "जिन भ्रांतियों को नहीं गिना जाएगा": {"en": "Ignored Errors", "hi": "जिन भ्रांतियों को नहीं गिना जाएगा"}, "कानूनी नीतियां (Legal & Policies)": {"en": "Legal & Policies", "hi": "कानूनी नीतियां"}, "निषिद्ध आचरण (Prohibited Conduct)": {"en": "Prohibited Conduct", "hi": "निषिद्ध आचरण"}, "एक स्वतंत्र निजी एड-टेक (Ed-Tech)": {"en": "Ed-Tech", "hi": "एक स्वतंत्र निजी एड-टेक"}, "उपयोगकर्ता अधिकार एवं डेटा विलोपन": {"en": "Your Rights", "hi": "उपयोगकर्ता अधिकार एवं डेटा विलोपन"}, "पंजीकृत ईमेल आईडी (Email Address)": {"en": "Email Address", "hi": "पंजीकृत ईमेल आईडी"}, "सूचनाएं व अपडेट्स (Notifications)": {"en": "Notifications", "hi": "सूचनाएं व अपडेट्स"}, "त्रुटि वितरण (Error Distribution)": {"en": "Error Distribution", "hi": "त्रुटि वितरण"}, "Practice Classes (अभ्यास कक्षाएं)": {"en": "Practice Classes", "hi": "अभ्यास कक्षाएं"}, "Refer & Earn (रेफरल एवं पुरस्कार)": {"en": "Refer & Earn", "hi": "रेफरल एवं पुरस्कार"}, "🔓 Backspace: ON (🔓 Backspace: ON)": {"en": "🔓 Backspace: ON", "hi": "🔓 Backspace: ON"}, "पुनः अभ्यास करें (Practice Again)": {"en": "Practice Again", "hi": "पुनः अभ्यास करें"}, "Practice Again (पुनः अभ्यास करें)": {"en": "Practice Again", "hi": "पुनः अभ्यास करें"}, "अभ्यास शुरू करें (Start Practice)": {"en": "Start Practice", "hi": "अभ्यास शुरू करें"}, "Start Practice (अभ्यास शुरू करें)": {"en": "Start Practice", "hi": "अभ्यास शुरू करें"}, "ब्रांडिंग सहेजें (Save Branding)": {"en": "Save Branding", "hi": "ब्रांडिंग सहेजें"}, "अभ्यास इतिहास (Practice History)": {"en": "Practice History", "hi": "अभ्यास इतिहास"}, "इस आलेख से आपकी टाइपिंग का मिलान": {"en": "Evaluation", "hi": "इस आलेख से आपकी टाइपिंग का मिलान"}, "ईमेल और पासवर्ड दोनों दर्ज करें।": {"en": "ID and password required", "hi": "ईमेल और पासवर्ड दोनों दर्ज करें।"}, "विद्यार्थी लॉगिन (Student Login)": {"en": "Student Login", "hi": "विद्यार्थी लॉगिन"}, "रेमिंगटन विशेष कोड्स (Alt Codes)": {"en": "Alt Codes", "hi": "रेमिंगटन विशेष कोड्स"}, "मूल्यांकन परिणाम (Result Report)": {"en": "Result Report", "hi": "मूल्यांकन परिणाम"}, "समीक्षा व सभी को भेजें (1-Click)": {"en": "1-Click", "hi": "समीक्षा व सभी को भेजें"}, "प्रशासनिक नियंत्रण (Admin Login)": {"en": "Admin Login", "hi": "प्रशासनिक नियंत्रण"}, "Remington-Style Hindi (रेमिंगटन)": {"en": "Remington-Style Hindi", "hi": "रेमिंगटन"}, "बैंक में निकालें (Withdraw Cash)": {"en": "Withdraw Cash", "hi": "बैंक में निकालें"}, "स्टेनो टंकण अभ्यास (Typing Test)": {"en": "Typing Test", "hi": "स्टेनो टंकण अभ्यास"}, "परीक्षा मूल्यांकन व समय सेटिंग्स": {"en": "Exam Evaluation & Time Settings", "hi": "परीक्षा मूल्यांकन व समय सेटिंग्स"}, "सहायता केंद्र (Student Helpdesk)": {"en": "Student Helpdesk", "hi": "सहायता केंद्र"}, "सामान्य पूछताछ (General Inquiry)": {"en": "General Inquiry", "hi": "सामान्य पूछताछ"}, "ब्रांड लोगो (Current Brand Logo)": {"en": "Current Brand Logo", "hi": "ब्रांड लोगो"}, "किस श्रेणी में जोड़ें (Category)": {"en": "Category", "hi": "किस श्रेणी में जोड़ें"}, "मेरे पसंदीदा बुकमार्क किए गए लेख": {"en": "My Bookmarks", "hi": "मेरे पसंदीदा बुकमार्क किए गए लेख"}, "पिछला अधूरा ड्राफ्ट लोड किया गया": {"en": "Draft restored", "hi": "पिछला अधूरा ड्राफ्ट लोड किया गया"}, "Practice History (अभ्यास इतिहास)": {"en": "Practice History", "hi": "अभ्यास इतिहास"}, "डिक्टेशन गति: (Dictation Speed:)": {"en": "Dictation Speed:", "hi": "डिक्टेशन गति:"}, "Dictation Speed: (डिक्टेशन गति:)": {"en": "Dictation Speed:", "hi": "डिक्टेशन गति:"}, "⌨️ कीबोर्ड: ON (⌨️ Keyboard: ON)": {"en": "⌨️ Keyboard: ON", "hi": "⌨️ कीबोर्ड: ON"}, "⌨️ Keyboard: ON (⌨️ कीबोर्ड: ON)": {"en": "⌨️ Keyboard: ON", "hi": "⌨️ कीबोर्ड: ON"}, "डिक्टेशन प्रारंभ होने वाली है...": {"en": "Dictation is about to begin...", "hi": "डिक्टेशन प्रारंभ होने वाली है..."}, "Detailed Word-by-Word Comparison": {"en": "Detailed Word-by-Word Comparison", "hi": "विस्तृत शब्द-दर-शब्द तुलना"}, "नेविगेशन मेनू खोलें (Open Menu)": {"en": "Open Menu", "hi": "नेविगेशन मेनू खोलें"}, "सेटिंग्स सहेजें (Save Settings)": {"en": "Save Settings", "hi": "सेटिंग्स सहेजें"}, "सेल्फ प्रैक्टिस (Self Practice)": {"en": "Self Practice", "hi": "सेल्फ प्रैक्टिस"}, "भुगतान सुरक्षा एवं पेमेंट गेटवे": {"en": "Payment Security", "hi": "भुगतान सुरक्षा एवं पेमेंट गेटवे"}, "नकद कमीशन व निकासी (Cash & UPI)": {"en": "Cash & UPI", "hi": "नकद कमीशन व निकासी"}, "सूचनाएं व अलर्ट (Notifications)": {"en": "Notifications", "hi": "सूचनाएं व अलर्ट"}, "VIEW: EXAM RULES (परीक्षा नियम)": {"en": "VIEW: EXAM RULES", "hi": "परीक्षा नियम"}, "फ्री कक्षाओं का निःशुल्क ट्रायल": {"en": "Try Before You Buy", "hi": "फ्री कक्षाओं का निःशुल्क ट्रायल"}, "श्रेणी क्रम (Serial / Sequence)": {"en": "Serial / Sequence", "hi": "श्रेणी क्रम"}, "डिक्टेटर आवाज़ (Examiner Voice)": {"en": "Examiner Voice", "hi": "डिक्टेटर आवाज़"}, "निकासी अनुरोध (Payout Requests)": {"en": "Payout Requests", "hi": "निकासी अनुरोध"}, "प्रथम डिक्टेशन (First Practice)": {"en": "First Practice", "hi": "प्रथम डिक्टेशन"}, "त्रुटि सीमा (Permissible Error)": {"en": "Permissible Error", "hi": "त्रुटि सीमा"}, "Self Practice (सेल्फ प्रैक्टिस)": {"en": "Self Practice", "hi": "सेल्फ प्रैक्टिस"}, "2 फ्री कक्षाएं (2 Free Classes)": {"en": "2 Free Classes", "hi": "2 फ्री कक्षाएं"}, "2 Free Classes (2 फ्री कक्षाएं)": {"en": "2 Free Classes", "hi": "2 फ्री कक्षाएं"}, "म्यूट / अनम्यूट (Mute / Unmute)": {"en": "Mute / Unmute", "hi": "म्यूट / अनम्यूट"}, "Mute / Unmute (म्यूट / अनम्यूट)": {"en": "Mute / Unmute", "hi": "म्यूट / अनम्यूट"}, "⏱️ टंकण समय: (⏱️ Typing Timer:)": {"en": "⏱️ Typing Timer:", "hi": "⏱️ टंकण समय:"}, "⏱️ Typing Timer: (⏱️ टंकण समय:)": {"en": "⏱️ Typing Timer:", "hi": "⏱️ टंकण समय:"}, "सीधे शुरू करें (Skip Countdown)": {"en": "Skip Countdown", "hi": "सीधे शुरू करें"}, "Skip Countdown (सीधे शुरू करें)": {"en": "Skip Countdown", "hi": "सीधे शुरू करें"}, "⚡ Enroll Now (अभी अनलॉक करें) →": {"en": "⚡ Enroll Now →", "hi": "⚡ Enroll Now (अभी अनलॉक करें) →"}, "प्लान स्थिति एवं सदस्यता देखें": {"en": "Click to view subscription", "hi": "प्लान स्थिति एवं सदस्यता देखें"}, "स्क्रीन थीम (Appearance Theme)": {"en": "Appearance Theme", "hi": "स्क्रीन थीम"}, "नोट्स अपलोड करें (Image / PDF)": {"en": "Image / PDF", "hi": "नोट्स अपलोड करें"}, "स्टेनो आउटलाइन व पीडीएफ़ नोट्स": {"en": "Shorthand Outlines PDF", "hi": "स्टेनो आउटलाइन व पीडीएफ़ नोट्स"}, "सभी प्लान्स देखें व अनलॉक करें": {"en": "View Plans & Pay", "hi": "सभी प्लान्स देखें व अनलॉक करें"}, "का सुरक्षित ऑनलाइन भुगतान करें": {"en": "Cashfree Pay Now", "hi": "का सुरक्षित ऑनलाइन भुगतान करें"}, "गोपनीयता नीति (Privacy Policy)": {"en": "Privacy Policy", "hi": "गोपनीयता नीति"}, "संपर्क एवं सहायता (Contact Us)": {"en": "Contact Us", "hi": "संपर्क एवं सहायता"}, "पासवर्ड रीसेट (Password Reset)": {"en": "Password Reset", "hi": "पासवर्ड रीसेट"}, "पासवर्ड बदलें (Reset Password)": {"en": "Reset Password", "hi": "पासवर्ड बदलें"}, "संपादित करें (Category Editor)": {"en": "Category Editor", "hi": "संपादित करें"}, "संदर्भ (Admin Note - Optional)": {"en": "Admin Note - Optional", "hi": "संदर्भ"}, "खाता बनाएं और अभ्यास शुरू करें": {"en": "Create Account & Start Practice", "hi": "खाता बनाएं और अभ्यास शुरू करें"}, "संपर्क एवं छात्र सहायता केंद्र": {"en": "Contact Us", "hi": "संपर्क एवं छात्र सहायता केंद्र"}, "प्रामाणिक व वास्तविक मूल्यांकन": {"en": "SSC / UPSSSC Steno", "hi": "प्रामाणिक व वास्तविक मूल्यांकन"}, "कुकीज़ एवं लोकल सेशन (Cookies)": {"en": "Cookies", "hi": "कुकीज़ एवं लोकल सेशन"}, "आलेख श्रेणियां सूची एवं संपादन": {"en": "Passage Categories Management", "hi": "आलेख श्रेणियां सूची एवं संपादन"}, "नकद कमीशन व विथड्रॉवल सेटिंग्स": {"en": "Real Cash", "hi": "नकद कमीशन व विथड्रॉवल सेटिंग्स"}, "प्लेटफ़ॉर्म नाम (Product Name)": {"en": "Product Name", "hi": "प्लेटफ़ॉर्म नाम"}, "श्रेणी चुनें (Select Category)": {"en": "Select Category", "hi": "श्रेणी चुनें"}, "Official Mangal / Unicode Text": {"en": "Official Mangal / Unicode Text", "hi": "मंगल संदर्भ पाठ"}, "दोनों में उत्तीर्ण (Qualified)": {"en": "Qualified", "hi": "दोनों में उत्तीर्ण"}, "कस्टम डिक्टेशन (Self Practice)": {"en": "Self Practice", "hi": "कस्टम डिक्टेशन"}, "डिक्टेशन गति (Dictation Speed)": {"en": "Dictation Speed", "hi": "डिक्टेशन गति"}, "Dictation Speed (डिक्टेशन गति)": {"en": "Dictation Speed", "hi": "डिक्टेशन गति"}, "🎯 परीक्षा नियम: (🎯 Exam Rule:)": {"en": "🎯 Exam Rule:", "hi": "🎯 परीक्षा नियम:"}, "🎯 Exam Rule: (🎯 परीक्षा नियम:)": {"en": "🎯 Exam Rule:", "hi": "🎯 परीक्षा नियम:"}, "Dictation is about to begin...": {"en": "Dictation is about to begin...", "hi": "डिक्टेशन प्रारंभ होने वाली है..."}, "Colorful Gaming Header Banner": {"en": "Colorful Gaming Header Banner", "hi": "जैसे गेम्स में होती है"}, "आधिकारिक रोल कोड (Student ID)": {"en": "Student ID", "hi": "आधिकारिक रोल कोड"}, "अतिरिक्त प्लेटफ़ॉर्म सेटिंग्स": {"en": "Theme & Audio Settings", "hi": "अतिरिक्त प्लेटफ़ॉर्म सेटिंग्स"}, "दिवसीय स्ट्रीक (7 Day Streak)": {"en": "7 Day Streak", "hi": "दिवसीय स्ट्रीक"}, "डिक्टेशन ऑडियो (Audio Source)": {"en": "Audio Source", "hi": "डिक्टेशन ऑडियो"}, "गति चुनें (Click to Generate)": {"en": "Click to Generate", "hi": "गति चुनें"}, "प्लान व वैधता (Plan & Status)": {"en": "Plan & Status", "hi": "प्लान व वैधता"}, "लॉगिन करें (Proceed to Login)": {"en": "Proceed to Login", "hi": "लॉगिन करें"}, "पूर्ण गलतियां (FULL MISTAKES)": {"en": "FULL MISTAKES", "hi": "पूर्ण गलतियां"}, "प्रशासन पोर्टल (Admin Portal)": {"en": "Admin Portal", "hi": "प्रशासन पोर्टल"}, "पंजीकरण करें (Create Account)": {"en": "Create Account", "hi": "पंजीकरण करें"}, "Inscript Hindi (इन्स्क्रिप्ट)": {"en": "Inscript Hindi", "hi": "इन्स्क्रिप्ट"}, "नकद कमीशन निकासी (UPI Payout)": {"en": "UPI Payout", "hi": "नकद कमीशन निकासी"}, "श्रेणी का नाम (Category Name)": {"en": "Category Name", "hi": "श्रेणी का नाम"}, "मंगल यूनिकोड (Mangal Unicode)": {"en": "Mangal Unicode", "hi": "मंगल यूनिकोड"}, "डेटा का उपयोग एवं गैर-साझाकरण": {"en": "Data Usage", "hi": "डेटा का उपयोग एवं गैर-साझाकरण"}, "रिफंड अनुरोध (Refund Request)": {"en": "Refund Request", "hi": "रिफंड अनुरोध"}, "अथवा व्यक्तिगत कैटेगरीज चुनें": {"en": "Or Pick Individual Categories", "hi": "अथवा व्यक्तिगत कैटेगरीज चुनें"}, "समीक्षाधीन (Saved by Student)": {"en": "Saved by Student", "hi": "समीक्षाधीन"}, "आलेख शीर्षक (Dictation Title)": {"en": "Dictation Title", "hi": "आलेख शीर्षक"}, "विशिष्ट कैटेगरीज (Categories)": {"en": "Categories", "hi": "विशिष्ट कैटेगरीज"}, "OK Changes (प्रो सक्रिय करें)": {"en": "OK Changes", "hi": "प्रो सक्रिय करें"}, "परीक्षा नियम: बैकस्पेस लॉक है": {"en": "Backspace Disabled", "hi": "परीक्षा नियम: बैकस्पेस लॉक है"}, "बदले हुए शब्द (Substitutions)": {"en": "Substitutions", "hi": "बदले हुए शब्द"}, "मात्रा अशुद्धि (Matra Errors)": {"en": "Matra Errors", "hi": "मात्रा अशुद्धि"}, "इनपुट क्षमता (Key Efficiency)": {"en": "Key Efficiency", "hi": "इनपुट क्षमता"}, "त्रुटि का प्रकार (Error Type)": {"en": "Error Type", "hi": "त्रुटि का प्रकार"}, "ऐप इंस्टॉल करें (Install App)": {"en": "Install App", "hi": "ऐप इंस्टॉल करें"}, "Install App (ऐप इंस्टॉल करें)": {"en": "Install App", "hi": "ऐप इंस्टॉल करें"}, "⚡ तुरंत प्ले (⚡ Instant Play)": {"en": "⚡ Instant Play", "hi": "⚡ तुरंत प्ले"}, "⚡ Instant Play (⚡ तुरंत प्ले)": {"en": "⚡ Instant Play", "hi": "⚡ तुरंत प्ले"}, "📺 फुल-स्क्रीन (📺 Full Screen)": {"en": "📺 Full Screen", "hi": "📺 फुल-स्क्रीन"}, "📺 Full Screen (📺 फुल-स्क्रीन)": {"en": "📺 Full Screen", "hi": "📺 फुल-स्क्रीन"}, "हां, सबमिट करें (Yes, Submit)": {"en": "Yes, Submit", "hi": "हां, सबमिट करें"}, "Yes, Submit (हां, सबमिट करें)": {"en": "Yes, Submit", "hi": "हां, सबमिट करें"}, "Full Screen & Continue Exam →": {"en": "Full Screen & Continue Exam →", "hi": "फुल-स्क्रीन करें और परीक्षा जारी रखें →"}, "बाद में देखें (Close / Later)": {"en": "Close / Later", "hi": "बाद में देखें"}, "Close / Later (बाद में देखें)": {"en": "Close / Later", "hi": "बाद में देखें"}, "पूर्ण गलतियां (Full Mistakes)": {"en": "Full Mistakes", "hi": "पूर्ण गलतियां"}, "Full Mistakes (पूर्ण गलतियां)": {"en": "Full Mistakes", "hi": "पूर्ण गलतियां"}, "प्रदर्शित नाम (Display Name)": {"en": "Display Name", "hi": "प्रदर्शित नाम"}, "छात्र सदस्यता भुगतान सत्यापन": {"en": "Subscription Payments", "hi": "छात्र सदस्यता भुगतान सत्यापन"}, "प्लान का शीर्षक (Plan Title)": {"en": "Plan Title", "hi": "प्लान का शीर्षक"}, "सदस्यता प्लान (Subscription)": {"en": "Subscription", "hi": "सदस्यता प्लान"}, "एक समय में केवल एक ही डिवाइस": {"en": "Computer / Mobile", "hi": "एक समय में केवल एक ही डिवाइस"}, "इस डिवाइस पर पुनः लॉगिन करें": {"en": "Login Again on This Device", "hi": "इस डिवाइस पर पुनः लॉगिन करें"}, "सेवा (Email & SMTP Settings)": {"en": "Email & SMTP Settings", "hi": "सेवा"}, "गलत एडमिन ईमेल अथवा पासवर्ड।": {"en": "Invalid admin credentials", "hi": "गलत एडमिन ईमेल अथवा पासवर्ड।"}, "क्या डिक्टेशन के बाद गलतियों": {"en": "Full/Half Mistakes", "hi": "क्या डिक्टेशन के बाद गलतियों"}, "नोट: छूट शब्द (Full Mistake)": {"en": "Full Mistake", "hi": "नोट: छूट शब्द"}, "हिंदी-मंगल फ़ॉन्ट (Inscript)": {"en": "Inscript", "hi": "हिंदी-मंगल फ़ॉन्ट"}, "अंकड़ों के जोड़ने (addition)": {"en": "addition", "hi": "अंकड़ों के जोड़ने"}, "अनलॉक होने वाले मेडल्स व बैज": {"en": "Unlockable Medals & Badges", "hi": "अनलॉक होने वाले मेडल्स व बैज"}, "लागू कानून एवं क्षेत्राधिकार": {"en": "Governing Law", "hi": "लागू कानून एवं क्षेत्राधिकार"}, "लक्ष्य परीक्षा (Target Exam)": {"en": "Target Exam", "hi": "लक्ष्य परीक्षा"}, "प्रत्येक श्रेणी का अलग मूल्य": {"en": "Category-Wise Pricing", "hi": "प्रत्येक श्रेणी का अलग मूल्य"}, "प्रीमियम छात्रों के लिए रखें": {"en": "Is Premium", "hi": "प्रीमियम छात्रों के लिए रखें"}, "Total Errors (कुल त्रुटियां)": {"en": "Total Errors", "hi": "कुल त्रुटियां"}, "डिक्टेशन क्लब (10 Practices)": {"en": "10 Practices", "hi": "डिक्टेशन क्लब"}, "स्टेनो योद्धा (50 Practices)": {"en": "50 Practices", "hi": "स्टेनो योद्धा"}, "कृपया पहले मूल डिक्टेशन आलेख": {"en": "Master Passage", "hi": "कृपया पहले मूल डिक्टेशन आलेख"}, "उ.प्र. अधीनस्थ सेवा चयन आयोग": {"en": "UPSSSC", "hi": "उ.प्र. अधीनस्थ सेवा चयन आयोग"}, "आरक्षित वर्ग (OBC/SC/ST/EWS)": {"en": "OBC/SC/ST/EWS", "hi": "आरक्षित वर्ग"}, "। विराम चिह्न (Full Penalty)": {"en": "Full Penalty", "hi": "। विराम चिह्न"}, "कुल कीस्ट्रोक्स (Total Keys)": {"en": "Total Keys", "hi": "कुल कीस्ट्रोक्स"}, "भाषा बदलें (Change Language)": {"en": "Change Language", "hi": "भाषा बदलें"}, "Change Language (भाषा बदलें)": {"en": "Change Language", "hi": "भाषा बदलें"}, "चलाएं / रोकें (Play / Pause)": {"en": "Play / Pause", "hi": "चलाएं / रोकें"}, "Play / Pause (चलाएं / रोकें)": {"en": "Play / Pause", "hi": "चलाएं / रोकें"}, "🔴 1.0 (पूर्ण) (🔴 1.0 (Full))": {"en": "🔴 1.0 (Full)", "hi": "🔴 1.0 (पूर्ण)"}, "🔴 1.0 (Full) (🔴 1.0 (पूर्ण))": {"en": "🔴 1.0 (Full)", "hi": "🔴 1.0 (पूर्ण)"}, "🚀 सबमिट करें (🚀 Submit Test)": {"en": "🚀 Submit Test", "hi": "🚀 सबमिट करें"}, "🚀 Submit Test (🚀 सबमिट करें)": {"en": "🚀 Submit Test", "hi": "🚀 सबमिट करें"}, "प्रीमियम डिक्टेशन अनलॉक करें": {"en": "Unlock Premium Dictations", "hi": "प्रीमियम डिक्टेशन अनलॉक करें"}, "कृति देव 010 (Kruti Dev 010)": {"en": "Kruti Dev 010", "hi": "कृति देव 010"}, "Kruti Dev 010 (कृति देव 010)": {"en": "Kruti Dev 010", "hi": "कृति देव 010"}, "कुल गलतियां (Total Mistakes)": {"en": "Total Mistakes", "hi": "कुल गलतियां"}, "Total Mistakes (कुल गलतियां)": {"en": "Total Mistakes", "hi": "कुल गलतियां"}, "Keystroke & Input Efficiency": {"en": "Keystroke & Input Efficiency", "hi": "कीस्ट्रोक क्षमता व निरंतरता"}, "सर्वश्रेष्ठ गति (Best Speed)": {"en": "Best Speed", "hi": "सर्वश्रेष्ठ गति"}, "Best Speed (सर्वश्रेष्ठ गति)": {"en": "Best Speed", "hi": "सर्वश्रेष्ठ गति"}, "कुल अभ्यास (Total Practices)": {"en": "Total Practices", "hi": "कुल अभ्यास"}, "Total Practices (कुल अभ्यास)": {"en": "Total Practices", "hi": "कुल अभ्यास"}, "एडमिन कंसोल (Admin Console)": {"en": "Admin Console", "hi": "एडमिन कंसोल"}, "रेफरल एवं रिवॉर्ड्स प्रबंधन": {"en": "Refer & Earn Audit", "hi": "रेफरल एवं रिवॉर्ड्स प्रबंधन"}, "वापस कक्षाओं पर जाएं (Back)": {"en": "Back", "hi": "वापस कक्षाओं पर जाएं"}, "अभ्यास रिकॉर्ड: टाइपिंग गति": {"en": "WPM", "hi": "अभ्यास रिकॉर्ड: टाइपिंग गति"}, "मेरी प्रोफ़ाइल (My Profile)": {"en": "My Profile", "hi": "मेरी प्रोफ़ाइल"}, "टाइपिंग समय सीमा (Duration)": {"en": "Duration", "hi": "टाइपिंग समय सीमा"}, "औसत शुद्ध गति (Avg Net WPM)": {"en": "Avg Net WPM", "hi": "औसत शुद्ध गति"}, "प्लान का शीर्षक (Plan Name)": {"en": "Plan Name", "hi": "प्लान का शीर्षक"}, "नया पंजीकरण (Register Free)": {"en": "Register Free", "hi": "नया पंजीकरण"}, "आधी गलतियां (HALF MISTAKES)": {"en": "HALF MISTAKES", "hi": "आधी गलतियां"}, "Enroll Now (अभी अनलॉक करें)": {"en": "Enroll Now", "hi": "अभी अनलॉक करें"}, "कुल देय राशि (Total Amount)": {"en": "Total Amount", "hi": "कुल देय राशि"}, "वैधता अवधि चुनें (Duration)": {"en": "Duration", "hi": "वैधता अवधि चुनें"}, "एक प्रोग्रेसिव वेब ऐप (PWA)": {"en": "PWA", "hi": "एक प्रोग्रेसिव वेब ऐप"}, "हम सुरक्षित प्रमाणीकरण टोकन": {"en": "Authentication Session", "hi": "हम सुरक्षित प्रमाणीकरण टोकन"}, "मोबाइल नंबर (Mobile Number)": {"en": "Mobile Number", "hi": "मोबाइल नंबर"}, "में सभी छात्रों (All Users)": {"en": "All Users", "hi": "में सभी छात्रों"}, "आलेख सूची (Active Passages)": {"en": "Active Passages", "hi": "आलेख सूची"}, "नया छात्र (Referred Friend)": {"en": "Referred Friend", "hi": "नया छात्र"}, "प्रेषक ईमेल (Gmail Address)": {"en": "Gmail Address", "hi": "प्रेषक ईमेल"}, "प्रेषक का नाम (Sender Name)": {"en": "Sender Name", "hi": "प्रेषक का नाम"}, "प्रकाशित करें (Publish Now)": {"en": "Publish Now", "hi": "प्रकाशित करें"}, "शब्दों का मूल डिक्टेशन आलेख": {"en": "Master Passage", "hi": "शब्दों का मूल डिक्टेशन आलेख"}, "कीस्ट्रोक क्षमता व निरंतरता": {"en": "Keystroke & Input Efficiency", "hi": "कीस्ट्रोक क्षमता व निरंतरता"}, "बैकस्पेस उपयोग (Backspaces)": {"en": "Backspaces", "hi": "बैकस्पेस उपयोग"}, "Admin Console (एडमिन कंसोल)": {"en": "Admin Console", "hi": "एडमिन कंसोल"}, "आलेख शीर्षक (Passage Title)": {"en": "Passage Title", "hi": "आलेख शीर्षक"}, "Passage Title (आलेख शीर्षक)": {"en": "Passage Title", "hi": "आलेख शीर्षक"}, "विराम चिह्न: (Punctuation:)": {"en": "Punctuation:", "hi": "विराम चिह्न:"}, "Punctuation: (विराम चिह्न:)": {"en": "Punctuation:", "hi": "विराम चिह्न:"}, "⌨️ Alt Codes (⌨️ Alt Codes)": {"en": "⌨️ Alt Codes", "hi": "⌨️ Alt Codes"}, "आधी गलतियां (Half Mistakes)": {"en": "Half Mistakes", "hi": "आधी गलतियां"}, "Half Mistakes (आधी गलतियां)": {"en": "Half Mistakes", "hi": "आधी गलतियां"}, "टाइप किए शब्द (Typed Words)": {"en": "Typed Words", "hi": "टाइप किए शब्द"}, "Typed Words (टाइप किए शब्द)": {"en": "Typed Words", "hi": "टाइप किए शब्द"}, "अतिरिक्त शब्द (Extra Words)": {"en": "Extra Words", "hi": "अतिरिक्त शब्द"}, "Extra Words (अतिरिक्त शब्द)": {"en": "Extra Words", "hi": "अतिरिक्त शब्द"}, "रिवॉर्ड अंक (Reward Points)": {"en": "Reward Points", "hi": "रिवॉर्ड अंक"}, "Reward Points (रिवॉर्ड अंक)": {"en": "Reward Points", "hi": "रिवॉर्ड अंक"}, "नियम सहेजें (Save Scoring)": {"en": "Save Scoring", "hi": "नियम सहेजें"}, "प्रगति विश्लेषण (Progress)": {"en": "Progress", "hi": "प्रगति विश्लेषण"}, "सर्वश्रेष्ठ गति (Best WPM)": {"en": "Best WPM", "hi": "सर्वश्रेष्ठ गति"}, "स्पीड बूस्टर (0.5x - 2.0x)": {"en": "0.5x - 2.0x", "hi": "स्पीड बूस्टर"}, "स्टेनो हस्तलिखित आउटलाइन्स": {"en": "Official Shorthand Outlines", "hi": "स्टेनो हस्तलिखित आउटलाइन्स"}, "StenoMaster Pro (बल्क पास)": {"en": "StenoMaster Pro", "hi": "बल्क पास"}, "नया पासवर्ड (New Password)": {"en": "New Password", "hi": "नया पासवर्ड"}, "नया पासवर्ड पुनः दर्ज करें": {"en": "Confirm New Password", "hi": "नया पासवर्ड पुनः दर्ज करें"}, "उपयोगकर्ता एवं रोल प्रबंधन": {"en": "User Management", "hi": "उपयोगकर्ता एवं रोल प्रबंधन"}, "एडमिन प्रमाणीकरण विफल रहा।": {"en": "Admin authentication failed", "hi": "एडमिन प्रमाणीकरण विफल रहा।"}, "कुल दंड गलतियां (Mistakes)": {"en": "Mistakes", "hi": "कुल दंड गलतियां"}, "इम्पोर्ट करें (Import Now)": {"en": "Import Now", "hi": "इम्पोर्ट करें"}, "यूनिकोड (Mangal / Unicode)": {"en": "Mangal / Unicode", "hi": "यूनिकोड"}, "अंग्रेजी आशुलिपि (English)": {"en": "English", "hi": "अंग्रेजी आशुलिपि"}, "फोटो से आलेख निकालें (OCR)": {"en": "OCR", "hi": "फोटो से आलेख निकालें"}, "प्रतिस्थापन (substitution)": {"en": "substitution", "hi": "प्रतिस्थापन"}, "छात्र रोल कोड (Student ID)": {"en": "Student ID", "hi": "छात्र रोल कोड"}, "संदेश भेजें (Send Message)": {"en": "Send Message", "hi": "संदेश भेजें"}, "सुरक्षित करें (Save Class)": {"en": "Save Class", "hi": "सुरक्षित करें"}, "छात्र पोर्टल (Student App)": {"en": "Student App", "hi": "छात्र पोर्टल"}, "प्रति शेयर रिवॉर्ड (Coins)": {"en": "Coins", "hi": "प्रति शेयर रिवॉर्ड"}, "संपूर्ण प्रो (All Content)": {"en": "All Content", "hi": "संपूर्ण प्रो"}, "लाइफटाइम (Lifetime Access)": {"en": "Lifetime Access", "hi": "लाइफटाइम"}, "विंडो विचलन (Tab Switches)": {"en": "Tab Switches", "hi": "विंडो विचलन"}, "5 सेकंड पीछे (5s Backward)": {"en": "5s Backward", "hi": "5 सेकंड पीछे"}, "5s Backward (5 सेकंड पीछे)": {"en": "5s Backward", "hi": "5 सेकंड पीछे"}, "🟡 0.5 (आधा) (🟡 0.5 (Half))": {"en": "🟡 0.5 (Half)", "hi": "🟡 0.5 (आधा)"}, "🟡 0.5 (Half) (🟡 0.5 (आधा))": {"en": "🟡 0.5 (Half)", "hi": "🟡 0.5 (आधा)"}, "विस्तृत शब्द-दर-शब्द तुलना": {"en": "Detailed Word-by-Word Comparison", "hi": "विस्तृत शब्द-दर-शब्द तुलना"}, "सहेजे गए आलेख (Bookmarks)": {"en": "Bookmarks", "hi": "सहेजे गए आलेख"}, "नेविगेशन बंद करें (Close)": {"en": "Close", "hi": "नेविगेशन बंद करें"}, "प्रमाणित छात्र (Verified)": {"en": "Verified", "hi": "प्रमाणित छात्र"}, "स्पीड चेंजर (0.5x - 2.0x)": {"en": "0.5x - 2.0x", "hi": "स्पीड चेंजर"}, "गति परीक्षण (Speed Check)": {"en": "Speed Check", "hi": "गति परीक्षण"}, "बेस्ट वैल्यू (BEST VALUE)": {"en": "BEST VALUE", "hi": "बेस्ट वैल्यू"}, "दैनिक लक्ष्य (Daily Goal)": {"en": "Daily Goal", "hi": "दैनिक लक्ष्य"}, "परीक्षा नियम (Exam Rules)": {"en": "Exam Rules", "hi": "परीक्षा नियम"}, "संयुक्त अक्षर (Conjuncts)": {"en": "Conjuncts", "hi": "संयुक्त अक्षर"}, "कोड कॉपी करें (Copy Code)": {"en": "Copy Code", "hi": "कोड कॉपी करें"}, "असीमित (Untimed Practice)": {"en": "Untimed Practice", "hi": "असीमित"}, "टेक्स्ट साफ़ करें (Clear)": {"en": "Clear", "hi": "टेक्स्ट साफ़ करें"}, "मेरे बुकमार्क किए गए आलेख": {"en": "My Bookmarked Dictations", "hi": "मेरे बुकमार्क किए गए आलेख"}, "पूर्ण गलती (Full Mistake)": {"en": "Full Mistake", "hi": "पूर्ण गलती"}, "किसी शब्द या अंक (Figure)": {"en": "Figure", "hi": "किसी शब्द या अंक"}, "अदला-बदली (Transposition)": {"en": "Transposition", "hi": "अदला-बदली"}, "विराम चिह्न (Punctuation)": {"en": "Punctuation", "hi": "विराम चिह्न"}, "छात्र सब्सक्राइबर प्रबंधन": {"en": "Students & Subscribers", "hi": "छात्र सब्सक्राइबर प्रबंधन"}, "शीर्ष रेफरर (Top Student)": {"en": "Top Student", "hi": "शीर्ष रेफरर"}, "Royal Sapphire & Ice Blue": {"en": "Royal Sapphire & Ice Blue", "hi": "प्रीमियम मॉडर्न"}, "किस श्रेणी में अपलोड करें": {"en": "Select Category", "hi": "किस श्रेणी में अपलोड करें"}, "ऑडियो डिक्टेशन तैयार करें": {"en": "Generate MP3", "hi": "ऑडियो डिक्टेशन तैयार करें"}, "प्रगति (Mastery Progress)": {"en": "Mastery Progress", "hi": "प्रगति"}, "सभी कैटेगरीज (All-In-One)": {"en": "All-In-One", "hi": "सभी कैटेगरीज"}, "छूटे हुए शब्द (Omissions)": {"en": "Omissions", "hi": "छूटे हुए शब्द"}, "अतिरिक्त शब्द (Additions)": {"en": "Additions", "hi": "अतिरिक्त शब्द"}, "Bookmarks (सहेजे गए आलेख)": {"en": "Bookmarks", "hi": "सहेजे गए आलेख"}, "Exam Rules (परीक्षा नियम)": {"en": "Exam Rules", "hi": "परीक्षा नियम"}, "तुरंत प्ले (Instant Play)": {"en": "Instant Play", "hi": "तुरंत प्ले"}, "Instant Play (तुरंत प्ले)": {"en": "Instant Play", "hi": "तुरंत प्ले"}, "⌨️ OTG: OFF (⌨️ OTG: OFF)": {"en": "⌨️ OTG: OFF", "hi": "⌨️ OTG: OFF"}, "Conjuncts (संयुक्त अक्षर)": {"en": "Conjuncts", "hi": "संयुक्त अक्षर"}, "सभी कक्षाएं (All Classes)": {"en": "All Classes", "hi": "सभी कक्षाएं"}, "All Classes (सभी कक्षाएं)": {"en": "All Classes", "hi": "सभी कक्षाएं"}, "🎁 फ्री डेमो (🎁 Free Demo)": {"en": "🎁 Free Demo", "hi": "🎁 फ्री डेमो"}, "🎁 Free Demo (🎁 फ्री डेमो)": {"en": "🎁 Free Demo", "hi": "🎁 फ्री डेमो"}, "Daily Goal (दैनिक लक्ष्य)": {"en": "Daily Goal", "hi": "दैनिक लक्ष्य"}, "मेरा पिछला भुगतान इतिहास": {"en": "Payment Submissions & History", "hi": "मेरा पिछला भुगतान इतिहास"}, "अभ्यास कक्षाएं (Classes)": {"en": "Classes", "hi": "अभ्यास कक्षाएं"}, "स्टेनो रैंकिंग लीडरबोर्ड": {"en": "Steno Ranking Leaderboard", "hi": "स्टेनो रैंकिंग लीडरबोर्ड"}, "टाइपिंग सॉफ्टवेयर समस्या": {"en": "Technical Issue", "hi": "टाइपिंग सॉफ्टवेयर समस्या"}, "Client ID (ईमेल न डालें)": {"en": "Client ID", "hi": "ईमेल न डालें"}, "नकद कमीशन (Withdrawable)": {"en": "Withdrawable", "hi": "नकद कमीशन"}, "कोई प्लान एक्टिव नहीं है": {"en": "No Active Plan", "hi": "कोई प्लान एक्टिव नहीं है"}, "कार्यदिवस (Working Days)": {"en": "Working Days", "hi": "कार्यदिवस"}, "मुफ़्त प्लान (Free Plan)": {"en": "Free Plan", "hi": "मुफ़्त प्लान"}, "संपर्क एवं सहायता केंद्र": {"en": "Contact Us", "hi": "संपर्क एवं सहायता केंद्र"}, "छात्र नीतियां एवं गारंटी": {"en": "Policies & Student Protection", "hi": "छात्र नीतियां एवं गारंटी"}, "मेरी सेव की गई प्लेलिस्ट": {"en": "My Saved Classes", "hi": "मेरी सेव की गई प्लेलिस्ट"}, "अर्ध गलती (Half Mistake)": {"en": "Half Mistake", "hi": "अर्ध गलती"}, "सरकारी संबंध का अस्वीकरण": {"en": "Government Disclaimer", "hi": "सरकारी संबंध का अस्वीकरण"}, "मंगल (Inscript/GAIL/CBI)": {"en": "Inscript/GAIL/CBI", "hi": "मंगल"}, "सक्रिय प्रो (Active Pro)": {"en": "Active Pro", "hi": "सक्रिय प्रो"}, "कुल टेस्ट अभ्यास (Tests)": {"en": "Tests", "hi": "कुल टेस्ट अभ्यास"}, "श्रेणी का नाम (Category)": {"en": "Category", "hi": "श्रेणी का नाम"}, "सीधे श्रेणी में सेव करें": {"en": "Direct Publish", "hi": "सीधे श्रेणी में सेव करें"}, "लाइफटाइम (Lifetime Free)": {"en": "Lifetime Free", "hi": "लाइफटाइम"}, "अभ्यास शुरू करें (Start)": {"en": "Start", "hi": "अभ्यास शुरू करें"}, "कम्युनिटी चैट व डाउट मंच": {"en": "Community", "hi": "कम्युनिटी चैट व डाउट मंच"}, "में उत्तीर्ण (Qualified)": {"en": "Qualified", "hi": "में उत्तीर्ण"}, "पोस्ट सुलझी हुई (Solved)": {"en": "Solved", "hi": "पोस्ट सुलझी हुई"}, "अभ्यास मोड (Normal Mode)": {"en": "Normal Mode", "hi": "अभ्यास मोड"}, "आधिकारिक त्रुटि फॉर्मूला": {"en": "SSC / UPSSSC Official Marking Scheme", "hi": "आधिकारिक त्रुटि फॉर्मूला"}, "वर्तनी, वर्ण व हलन्त दोष": {"en": "Spelling/Halant", "hi": "वर्तनी, वर्ण व हलन्त दोष"}, "पुनः अभ्यास करें (Retry)": {"en": "Retry", "hi": "पुनः अभ्यास करें"}, "अतिरिक्त शब्द (Unwanted)": {"en": "Unwanted", "hi": "अतिरिक्त शब्द"}, "थीम बदलें (Toggle Theme)": {"en": "Toggle Theme", "hi": "थीम बदलें"}, "Toggle Theme (थीम बदलें)": {"en": "Toggle Theme", "hi": "थीम बदलें"}, "5 सेकंड आगे (5s Forward)": {"en": "5s Forward", "hi": "5 सेकंड आगे"}, "5s Forward (5 सेकंड आगे)": {"en": "5s Forward", "hi": "5 सेकंड आगे"}, "सबमिट करें (Submit Test)": {"en": "Submit Test", "hi": "सबमिट करें"}, "Submit Test (सबमिट करें)": {"en": "Submit Test", "hi": "सबमिट करें"}, "Unlock Premium Dictation": {"en": "Unlock Premium Dictation", "hi": "प्रीमियम डिक्टेशन अनलॉक करें"}, "📝 स्टेनो आउटलाइन व नोट्स": {"en": "📝 Steno Outlines & Notes", "hi": "📝 स्टेनो आउटलाइन व नोट्स"}, "📝 Steno Outlines & Notes": {"en": "📝 Steno Outlines & Notes", "hi": "📝 स्टेनो आउटलाइन व नोट्स"}, "छूटे शब्द (Missed Words)": {"en": "Missed Words", "hi": "छूटे शब्द"}, "Missed Words (छूटे शब्द)": {"en": "Missed Words", "hi": "छूटे शब्द"}, "सभी देखें → (View All →)": {"en": "View All →", "hi": "सभी देखें →"}, "View All → (सभी देखें →)": {"en": "View All →", "hi": "सभी देखें →"}, "लीडरबोर्ड (Leaderboard)": {"en": "Leaderboard", "hi": "लीडरबोर्ड"}, "सूचनाएं (Notifications)": {"en": "Notifications", "hi": "सूचनाएं"}, "अभ्यास इतिहास (History)": {"en": "History", "hi": "अभ्यास इतिहास"}, "स्टेनो ऑडियो तैयार करें": {"en": "Generate Steno Audio", "hi": "स्टेनो ऑडियो तैयार करें"}, "लक्ष्य गति (Target WPM)": {"en": "Target WPM", "hi": "लक्ष्य गति"}, "स्टेनो डिक्टेशन जेनरेटर": {"en": "1-Click Steno Audio", "hi": "स्टेनो डिक्टेशन जेनरेटर"}, "सभी आवश्यक फ़ील्ड भरें।": {"en": "All fields required", "hi": "सभी आवश्यक फ़ील्ड भरें।"}, "कस्टम दिन (Custom Days)": {"en": "Custom Days", "hi": "कस्टम दिन"}, "पंजीकरण करें (Register)": {"en": "Register", "hi": "पंजीकरण करें"}, "स्वीकार है एवं बंद करें": {"en": "I Understand", "hi": "स्वीकार है एवं बंद करें"}, "रिफंड एवं रद्दीकरण नीति": {"en": "Refund & Cancellation", "hi": "रिफंड एवं रद्दीकरण नीति"}, "टिप्पणी (Admin Remarks)": {"en": "Admin Remarks", "hi": "टिप्पणी"}, "आलेख प्रबंधन (Passages)": {"en": "Passages", "hi": "आलेख प्रबंधन"}, "प्रशासनिक नियंत्रण कक्ष": {"en": "Admin Overview", "hi": "प्रशासनिक नियंत्रण कक्ष"}, "कर्मचारी चयन आयोग (SSC)": {"en": "SSC", "hi": "कर्मचारी चयन आयोग"}, "रीफ़्रेश करें (Refresh)": {"en": "Refresh", "hi": "रीफ़्रेश करें"}, "फ़ॉन्ट आकार (Font Size)": {"en": "Font Size", "hi": "फ़ॉन्ट आकार"}, "आधिकारिक मूल्यांकन मानक": {"en": "Official Exam Standards", "hi": "आधिकारिक मूल्यांकन मानक"}, "हालिया टेस्ट स्कोरकार्ड": {"en": "Recent Test Scorecards", "hi": "हालिया टेस्ट स्कोरकार्ड"}, "स्पेस संबंधी भ्रांतियाँ": {"en": "Spacing Error", "hi": "स्पेस संबंधी भ्रांतियाँ"}, "प्राप्त करें (Send OTP)": {"en": "Send OTP", "hi": "प्राप्त करें"}, "एक स्वतंत्र निजी एड-टेक": {"en": "Ed-Tech", "hi": "एक स्वतंत्र निजी एड-टेक"}, "लाइफटाइम (Lifetime Pro)": {"en": "Lifetime Pro", "hi": "लाइफटाइम"}, "छात्र आईडी (Student ID)": {"en": "Student ID", "hi": "छात्र आईडी"}, "प्राथमिकताएं (Settings)": {"en": "Settings", "hi": "प्राथमिकताएं"}, "ड्राफ्ट स्वतः सहेजा गया": {"en": "Auto-saved", "hi": "ड्राफ्ट स्वतः सहेजा गया"}, "सही शब्द (Correct Text)": {"en": "Correct Text", "hi": "सही शब्द"}, "छूटा हुआ शब्द (Missing)": {"en": "Missing", "hi": "छूटा हुआ शब्द"}, "Leaderboard (लीडरबोर्ड)": {"en": "Leaderboard", "hi": "लीडरबोर्ड"}, "Notifications (सूचनाएं)": {"en": "Notifications", "hi": "सूचनाएं"}, "← वापस जाएं (← Go Back)": {"en": "← Go Back", "hi": "← वापस जाएं"}, "← Go Back (← वापस जाएं)": {"en": "← Go Back", "hi": "← वापस जाएं"}, "← वापस डैशबोर्ड पर जाएं": {"en": "← Back to Dashboard", "hi": "← वापस डैशबोर्ड पर जाएं"}, "Day Streak (Day Streak)": {"en": "Day Streak", "hi": "Day Streak"}, "🏛️ UPSSSC (25 WPM + 5%)": {"en": "🏛️ UPSSSC (25 WPM + 5%)", "hi": "🏛️ UPSSSC (25 WPM + 5%)"}, "Font Size (फ़ॉन्ट आकार)": {"en": "Font Size", "hi": "फ़ॉन्ट आकार"}, "⌨️ OTG: ON (⌨️ OTG: ON)": {"en": "⌨️ OTG: ON", "hi": "⌨️ OTG: ON"}, "सहेजा गया (Draft Saved)": {"en": "Draft Saved", "hi": "सहेजा गया"}, "Draft Saved (सहेजा गया)": {"en": "Draft Saved", "hi": "सहेजा गया"}, "🗑️ साफ़ करें (🗑️ Clear)": {"en": "🗑️ Clear", "hi": "🗑️ साफ़ करें"}, "🗑️ Clear (🗑️ साफ़ करें)": {"en": "🗑️ Clear", "hi": "🗑️ साफ़ करें"}, "मंगल (Mangal (Unicode))": {"en": "Mangal (Unicode)", "hi": "मंगल"}, "Mangal (Unicode) (मंगल)": {"en": "Mangal (Unicode)", "hi": "मंगल"}, "Official Reference Text": {"en": "Official Reference Text", "hi": "आधिकारिक मूल पाठ"}, "Speed Consistency Graph": {"en": "Speed Consistency Graph", "hi": "गति स्थिरता ग्राफ़"}, "परिणाम PDF डाउनलोड करें": {"en": "Download Result PDF", "hi": "परिणाम PDF डाउनलोड करें"}, "अनलॉक करें (Unlock Now)": {"en": "Unlock Now", "hi": "अनलॉक करें"}, "Unlock Now (अनलॉक करें)": {"en": "Unlock Now", "hi": "अनलॉक करें"}, "औसत गति (Average Speed)": {"en": "Average Speed", "hi": "औसत गति"}, "Average Speed (औसत गति)": {"en": "Average Speed", "hi": "औसत गति"}, "आलेख या शीर्षक खोजें...": {"en": "Search dictation or passage title...", "hi": "आलेख या शीर्षक खोजें..."}, "प्रोफ़ाइल विवरण सहेजें": {"en": "Save Changes", "hi": "प्रोफ़ाइल विवरण सहेजें"}, "थीम बदलें (Light/Dark)": {"en": "Light/Dark", "hi": "थीम बदलें"}, "स्टेनो आउटलाइन व नोट्स": {"en": "Steno Outline & Notes", "hi": "स्टेनो आउटलाइन व नोट्स"}, "सेकंड पीछे (Rewind 5s)": {"en": "Rewind 5s", "hi": "सेकंड पीछे"}, "सेकंड आगे (Forward 5s)": {"en": "Forward 5s", "hi": "सेकंड आगे"}, "दैनिक लक्ष्य गति (WPM)": {"en": "WPM", "hi": "दैनिक लक्ष्य गति"}, "सीरियल (Display Order)": {"en": "Display Order", "hi": "सीरियल"}, "एक्सेस का प्रकार चुनें": {"en": "Access Scope", "hi": "एक्सेस का प्रकार चुनें"}, "रिपोर्टर (140-160 WPM)": {"en": "140-160 WPM", "hi": "रिपोर्टर"}, "गति पार (40 WPM Speed)": {"en": "40 WPM Speed", "hi": "गति पार"}, "गति पार (50 WPM Speed)": {"en": "50 WPM Speed", "hi": "गति पार"}, "समीक्षा व सभी को भेजें": {"en": "1-Click", "hi": "समीक्षा व सभी को भेजें"}, "एडमिन ईमेल या यूज़रनेम": {"en": "Admin Email / Username", "hi": "एडमिन ईमेल या यूज़रनेम"}, "कुल अभ्यास (Practices)": {"en": "Practices", "hi": "कुल अभ्यास"}, "अयोग्य (NOT QUALIFIED)": {"en": "NOT QUALIFIED", "hi": "अयोग्य"}, "कस्टम अभ्यास शुरू करें": {"en": "Start Custom Practice", "hi": "कस्टम अभ्यास शुरू करें"}, "मंगल फ़ॉन्ट (Inscript)": {"en": "Inscript", "hi": "मंगल फ़ॉन्ट"}, "किसी एक शब्द की वर्तनी": {"en": "Spelling", "hi": "किसी एक शब्द की वर्तनी"}, "अतिरिक्त स्पेस (Space)": {"en": "Space", "hi": "अतिरिक्त स्पेस"}, "रिफ्रेश करें (Refresh)": {"en": "Refresh", "hi": "रिफ्रेश करें"}, "रिवॉर्ड अंक अर्जन नियम": {"en": "Reward Points Earning Rules", "hi": "रिवॉर्ड अंक अर्जन नियम"}, "पंजीकृत ईमेल या मोबाइल": {"en": "Email / Phone", "hi": "पंजीकृत ईमेल या मोबाइल"}, "गैर-रिफंडेबल स्थितियां": {"en": "Non-Refundable Cases", "hi": "गैर-रिफंडेबल स्थितियां"}, "रेफरर छात्र (Referrer)": {"en": "Referrer", "hi": "रेफरर छात्र"}, "संपर्क (Email / Phone)": {"en": "Email / Phone", "hi": "संपर्क"}, "परीक्षा मूल्यांकन नियम": {"en": "Exam Scoring Presets", "hi": "परीक्षा मूल्यांकन नियम"}, "वॉइस डिक्टेशन स्टूडियो": {"en": "Text to Hindi Speech", "hi": "वॉइस डिक्टेशन स्टूडियो"}, "आलेख का शीर्षक (Title)": {"en": "Title", "hi": "आलेख का शीर्षक"}, "ऑडियो फ़ाइल अपलोड करें": {"en": "MP3/WAV/M4A", "hi": "ऑडियो फ़ाइल अपलोड करें"}, "निर्देश (Instructions)": {"en": "Instructions", "hi": "निर्देश"}, "अभ्यास मूल्यांकन पूर्ण": {"en": "Evaluation Completed", "hi": "अभ्यास मूल्यांकन पूर्ण"}, "प्रक्रियाधीन (Pending)": {"en": "Pending", "hi": "प्रक्रियाधीन"}, "आपका इनपुट (Your Text)": {"en": "Your Text", "hi": "आपका इनपुट"}, "आपका टाइप किया हुआ पाठ": {"en": "Your Typed Text", "hi": "आपका टाइप किया हुआ पाठ"}, "← वापस कक्षाओं पर जाएं": {"en": "← Back to Classes", "hi": "← वापस कक्षाओं पर जाएं"}, "📝 स्टेनो आउटलाइन देखें": {"en": "📝 View Steno Outline", "hi": "📝 स्टेनो आउटलाइन देखें"}, "✕ रद्द करें (✕ Cancel)": {"en": "✕ Cancel", "hi": "✕ रद्द करें"}, "✕ Cancel (✕ रद्द करें)": {"en": "✕ Cancel", "hi": "✕ रद्द करें"}, "NOT QUALIFIED (अयोग्य)": {"en": "NOT QUALIFIED", "hi": "अयोग्य"}, "कुल शब्द (Total Words)": {"en": "Total Words", "hi": "कुल शब्द"}, "Total Words (कुल शब्द)": {"en": "Total Words", "hi": "कुल शब्द"}, "वापस डैशबोर्ड पर जाएं": {"en": "Back to Dashboard", "hi": "वापस डैशबोर्ड पर जाएं"}, "सदस्यता प्लान (Plans)": {"en": "Plans", "hi": "सदस्यता प्लान"}, "लाइव स्टेनो लीडरबोर्ड": {"en": "Steno Leaderboard", "hi": "लाइव स्टेनो लीडरबोर्ड"}, "वेबसाइट इंटरफ़ेस भाषा": {"en": "Website Interface Language", "hi": "वेबसाइट इंटरफ़ेस भाषा"}, "उच्चतम गति (Best WPM)": {"en": "Best WPM", "hi": "उच्चतम गति"}, "WPM (संसदीय रिपोर्टर)": {"en": "WPM", "hi": "संसदीय रिपोर्टर"}, "PASSAGE TYPING SYSTEM": {"en": "PASSAGE TYPING SYSTEM", "hi": "आलेख टाइपिंग प्रणाली"}, "Gross Speed (सकल गति)": {"en": "Gross Speed", "hi": "सकल गति"}, "कस्टम दिनों की संख्या": {"en": "Custom Days", "hi": "कस्टम दिनों की संख्या"}, "पेड सब्सक्रिप्शन नियम": {"en": "Single-Device Access", "hi": "पेड सब्सक्रिप्शन नियम"}, "लॉगिन आईडी (Username)": {"en": "Username", "hi": "लॉगिन आईडी"}, "यूज़रनेम अथवा पासवर्ड।": {"en": "Invalid credentials", "hi": "यूज़रनेम अथवा पासवर्ड।"}, "औसत सटीकता (Accuracy)": {"en": "Accuracy", "hi": "औसत सटीकता"}, "फ्री डेमो (Free Demo)": {"en": "Free Demo", "hi": "फ्री डेमो"}, "सब चुनें (Select All)": {"en": "Select All", "hi": "सब चुनें"}, "। विराम चिह्न अशुद्धि": {"en": "Punctuation", "hi": "। विराम चिह्न अशुद्धि"}, "हिंदी आशुलिपि (Hindi)": {"en": "Hindi", "hi": "हिंदी आशुलिपि"}, "रिवॉर्ड अंक (Rewards)": {"en": "Rewards", "hi": "रिवॉर्ड अंक"}, "Remington-Style Hindi": {"en": "Remington-Style Hindi", "hi": "रेमिंगटन"}, "मुख्य पेज (Dashboard)": {"en": "Dashboard", "hi": "मुख्य पेज"}, "बाद में देखें (Close)": {"en": "Close", "hi": "बाद में देखें"}, "सीधे शुरू करें (Skip)": {"en": "Skip", "hi": "सीधे शुरू करें"}, "एक प्रोग्रेसिव वेब ऐप": {"en": "PWA", "hi": "एक प्रोग्रेसिव वेब ऐप"}, "अगला अभ्यास जारी रखें": {"en": "Continue Practice", "hi": "अगला अभ्यास जारी रखें"}, "सभी उपलब्ध डिक्टेशन्स": {"en": "All Dictations", "hi": "सभी उपलब्ध डिक्टेशन्स"}, "आलेख शीर्षक (Passage)": {"en": "Passage", "hi": "आलेख शीर्षक"}, "वर्तनी (Half Mistake)": {"en": "Half Mistake", "hi": "वर्तनी"}, "इस सप्ताह (This Week)": {"en": "This Week", "hi": "इस सप्ताह"}, "विद्यार्थी (Aspirant)": {"en": "Aspirant", "hi": "विद्यार्थी"}, "अंकड़ों (word/figure)": {"en": "word/figure", "hi": "अंकड़ों"}, "कीबोर्ड (Typing Mode)": {"en": "Typing Mode", "hi": "कीबोर्ड"}, "लाइट थीम (Light Mode)": {"en": "Light Mode", "hi": "लाइट थीम"}, "डार्क थीम (Dark Mode)": {"en": "Dark Mode", "hi": "डार्क थीम"}, "उपलब्ध फ़ॉन्ट (Fonts)": {"en": "Fonts", "hi": "उपलब्ध फ़ॉन्ट"}, "गोल्ड कॉइन्स सेटिंग्स": {"en": "Course Discount", "hi": "गोल्ड कॉइन्स सेटिंग्स"}, "रोकें (Pause Payouts)": {"en": "Pause Payouts", "hi": "रोकें"}, "सक्रिय रखें (Enabled)": {"en": "Enabled", "hi": "सक्रिय रखें"}, "Midnight Slate & Gold": {"en": "Midnight Slate & Gold", "hi": "डार्क लक्ज़री"}, "नाम (Name / Username)": {"en": "Name / Username", "hi": "नाम"}, "किस श्रेणी में जोड़ें": {"en": "Category", "hi": "किस श्रेणी में जोड़ें"}, "स्वयं डिक्टेशन अभ्यास": {"en": "Custom Dictation Practice", "hi": "स्वयं डिक्टेशन अभ्यास"}, "पुनः लोड करें (Retry)": {"en": "Retry", "hi": "पुनः लोड करें"}, "Full Mistakes (पूर्ण)": {"en": "Full Mistakes", "hi": "पूर्ण"}, "अतिरिक्त शब्द (Extra)": {"en": "Extra", "hi": "अतिरिक्त शब्द"}, "⚡ सभी प्लान्स देखें →": {"en": "⚡ View All Plans →", "hi": "⚡ सभी प्लान्स देखें →"}, "डैशबोर्ड (Dashboard)": {"en": "Dashboard", "hi": "डैशबोर्ड"}, "पूर्ण रेफरल ऑडिट लॉग": {"en": "All Referrals Audit Log", "hi": "पूर्ण रेफरल ऑडिट लॉग"}, "श्रेणी सहेजें (Save)": {"en": "Save", "hi": "श्रेणी सहेजें"}, "वापस कक्षाओं पर जाएं": {"en": "Back", "hi": "वापस कक्षाओं पर जाएं"}, "वेबसाइट इंटरफेस भाषा": {"en": "Interface Language", "hi": "वेबसाइट इंटरफेस भाषा"}, "डिक्टेशन गति (Speed)": {"en": "Speed", "hi": "डिक्टेशन गति"}, "तुरंत प्ले (Instant)": {"en": "Instant", "hi": "तुरंत प्ले"}, "टाइपिंग फ़ॉन्ट चुनें": {"en": "Select Typing Font", "hi": "टाइपिंग फ़ॉन्ट चुनें"}, "डिक्टेशन स्पीड (WPM)": {"en": "WPM", "hi": "डिक्टेशन स्पीड"}, "स्टेनो आउटलाइन फ़ोटो": {"en": "Steno Outline Photo", "hi": "स्टेनो आउटलाइन फ़ोटो"}, "कैटेगरी अनुसार प्लान": {"en": "Category-wise Plan", "hi": "कैटेगरी अनुसार प्लान"}, "भुगतान संबंधी प्रश्न": {"en": "Payment Query", "hi": "भुगतान संबंधी प्रश्न"}, "रेमिंगटन विशेष कोड्स": {"en": "Alt Codes", "hi": "रेमिंगटन विशेष कोड्स"}, "परीक्षा मोड बंद करें": {"en": "Exit Exam Mode", "hi": "परीक्षा मोड बंद करें"}, "नया पासवर्ड सेट करें": {"en": "Update Password", "hi": "नया पासवर्ड सेट करें"}, "सामूहिक प्रो पास दें": {"en": "Bulk Pro Grant", "hi": "सामूहिक प्रो पास दें"}, "सामूहिक श्रेणी अनलॉक": {"en": "Bulk Category Pass", "hi": "सामूहिक श्रेणी अनलॉक"}, "परीक्षा नियम (Rules)": {"en": "Rules", "hi": "परीक्षा नियम"}, "पूरा नाम (Full Name)": {"en": "Full Name", "hi": "पूरा नाम"}, "अभी खरीदें (Buy Now)": {"en": "Buy Now", "hi": "अभी खरीदें"}, "डिक्टेशन पैकेज चुनें": {"en": "Select Categories", "hi": "डिक्टेशन पैकेज चुनें"}, "कुल समय (Total Time)": {"en": "Total Time", "hi": "कुल समय"}, "सभी देखें (View All)": {"en": "View All", "hi": "सभी देखें"}, "असफल (NOT QUALIFIED)": {"en": "NOT QUALIFIED", "hi": "असफल"}, "फोटो से आलेख निकालें": {"en": "Extract Text from Photo", "hi": "फोटो से आलेख निकालें"}, "सर्वकालिक (All Time)": {"en": "All Time", "hi": "सर्वकालिक"}, "टाइप (Transcription)": {"en": "Transcription", "hi": "टाइप"}, "पंजीकृत ईमेल (Email)": {"en": "Email", "hi": "पंजीकृत ईमेल"}, "कुकीज़ एवं लोकल सेशन": {"en": "Cookies", "hi": "कुकीज़ एवं लोकल सेशन"}, "दिवसीय रिफंड पात्रता": {"en": "7-Day Money-Back Guarantee", "hi": "दिवसीय रिफंड पात्रता"}, "रिफंड निपटान समयसीमा": {"en": "Settlement Timeline", "hi": "रिफंड निपटान समयसीमा"}, "आपका नाम (Full Name)": {"en": "Full Name", "hi": "आपका नाम"}, "छात्र (Student Info)": {"en": "Student Info", "hi": "छात्र"}, "एक्टिविटी (Activity)": {"en": "Activity", "hi": "एक्टिविटी"}, "चालू (Allow Payouts)": {"en": "Allow Payouts", "hi": "चालू"}, "निकासी राशि (Amount)": {"en": "Amount", "hi": "निकासी राशि"}, "डिफ़ॉल्ट परीक्षा मोड": {"en": "Default Platform Preset", "hi": "डिफ़ॉल्ट परीक्षा मोड"}, "पेज से निकालें (OCR)": {"en": "OCR", "hi": "पेज से निकालें"}, "सेकंड काउंटडाउन चालू": {"en": "3s Countdown ON", "hi": "सेकंड काउंटडाउन चालू"}, "शुद्ध शब्द (Correct)": {"en": "Correct", "hi": "शुद्ध शब्द"}, "Dashboard (डैशबोर्ड)": {"en": "Dashboard", "hi": "डैशबोर्ड"}, "📝 View Steno Outline": {"en": "📝 View Steno Outline", "hi": "📝 स्टेनो आउटलाइन देखें"}, "NOT QUALIFIED (असफल)": {"en": "NOT QUALIFIED", "hi": "असफल"}, "Total Time (कुल समय)": {"en": "Total Time", "hi": "कुल समय"}, "फिल्टर करें (Filter)": {"en": "Filter", "hi": "फिल्टर करें"}, "Filter (फिल्टर करें)": {"en": "Filter", "hi": "फिल्टर करें"}, "नेविगेशन मेनू खोलें": {"en": "Open Menu", "hi": "नेविगेशन मेनू खोलें"}, "वापस जाएं (Go Back)": {"en": "Go Back", "hi": "वापस जाएं"}, "सेटिंग्स (Settings)": {"en": "Settings", "hi": "सेटिंग्स"}, "Net Speed (नेट गति)": {"en": "Net Speed", "hi": "नेट गति"}, "आवाज़ स्तर (Volume)": {"en": "Volume", "hi": "आवाज़ स्तर"}, "इस माह (This Month)": {"en": "This Month", "hi": "इस माह"}, "सभी अभ्यास डिक्टेशन": {"en": "All Dictation Classes", "hi": "सभी अभ्यास डिक्टेशन"}, "सबमिट करें (Submit)": {"en": "Submit", "hi": "सबमिट करें"}, "गोल्ड कॉइन्स लेनदेन": {"en": "Gold Ledger", "hi": "गोल्ड कॉइन्स लेनदेन"}, "विवरण (Description)": {"en": "Description", "hi": "विवरण"}, "कृपया पहले मूल आलेख": {"en": "Master Passage", "hi": "कृपया पहले मूल आलेख"}, "मोबाइल नंबर (Phone)": {"en": "Phone", "hi": "मोबाइल नंबर"}, "आवाज़ चुनें (Voice)": {"en": "Voice", "hi": "आवाज़ चुनें"}, "सर्वश्रेष्ठ रिकॉर्ड": {"en": "Best Record", "hi": "सर्वश्रेष्ठ रिकॉर्ड"}, "स्पेसिंग भ्रांतियाँ": {"en": "Spacing Error", "hi": "स्पेसिंग भ्रांतियाँ"}, "और थीम प्राथमिकताओं": {"en": "Light/Dark mode", "hi": "और थीम प्राथमिकताओं"}, "Dual (दोनों उपलब्ध)": {"en": "Dual", "hi": "दोनों उपलब्ध"}, "Half Mistakes (आधी)": {"en": "Half Mistakes", "hi": "आधी"}, "Settings (सेटिंग्स)": {"en": "Settings", "hi": "सेटिंग्स"}, "← Back to Dashboard": {"en": "← Back to Dashboard", "hi": "← वापस डैशबोर्ड पर जाएं"}, "Volume (आवाज़ स्तर)": {"en": "Volume", "hi": "आवाज़ स्तर"}, "🎯 SSC Steno (5%/7%)": {"en": "🎯 SSC Steno (5%/7%)", "hi": "🎯 SSC Steno (5%/7%)"}, "🚫 OFF (छूट) (🚫 OFF)": {"en": "🚫 OFF", "hi": "🚫 OFF (छूट)"}, "🚫 OFF (🚫 OFF (छूट))": {"en": "🚫 OFF", "hi": "🚫 OFF (छूट)"}, "Go Back (वापस जाएं)": {"en": "Go Back", "hi": "वापस जाएं"}, "नेट गति (Net Speed)": {"en": "Net Speed", "hi": "नेट गति"}, "Download Result PDF": {"en": "Download Result PDF", "hi": "परिणाम PDF डाउनलोड करें"}, "मेरा अभ्यास इतिहास": {"en": "My Practice History", "hi": "मेरा अभ्यास इतिहास"}, "रेफरल एवं पुरस्कार": {"en": "Refer & Earn", "hi": "रेफरल एवं पुरस्कार"}, "आलेख सहेजें (Save)": {"en": "Save", "hi": "आलेख सहेजें"}, "अतिथि पाठक (Guest)": {"en": "Guest", "hi": "अतिथि पाठक"}, "रोकें (Play/Pause)": {"en": "Play/Pause", "hi": "रोकें"}, "डिफ़ॉल्ट ऑडियो गति": {"en": "Default Playback Speed", "hi": "डिफ़ॉल्ट ऑडियो गति"}, "गति स्थिरता ग्राफ़": {"en": "Speed Consistency Graph", "hi": "गति स्थिरता ग्राफ़"}, "लोकप्रिय (POPULAR)": {"en": "POPULAR", "hi": "लोकप्रिय"}, "डिफ़ॉल्ट प्लान नाम": {"en": "Default Plan Title", "hi": "डिफ़ॉल्ट प्लान नाम"}, "लॉगिन करें (Login)": {"en": "Login", "hi": "लॉगिन करें"}, "पासवर्ड (Password)": {"en": "Password", "hi": "पासवर्ड"}, "रिफंड एवं रद्दीकरण": {"en": "Refund & Cancellation", "hi": "रिफंड एवं रद्दीकरण"}, "स्वीकार है (Close)": {"en": "Close", "hi": "स्वीकार है"}, "प्रशासनिक नियंत्रण": {"en": "Admin Login", "hi": "प्रशासनिक नियंत्रण"}, "पिन किया गया संदेश": {"en": "Pinned Announcement", "hi": "पिन किया गया संदेश"}, "ओवरव्यू (Overview)": {"en": "Overview", "hi": "ओवरव्यू"}, "रीफ़्रेश (Refresh)": {"en": "Refresh", "hi": "रीफ़्रेश"}, "रद्द करें (Cancel)": {"en": "Cancel", "hi": "रद्द करें"}, "यूज़रनेम (Username)": {"en": "Username", "hi": "यूज़रनेम"}, "मुख्य पृष्ठ (Home)": {"en": "Home", "hi": "मुख्य पृष्ठ"}, "यूज़रनेम (Login ID)": {"en": "Login ID", "hi": "यूज़रनेम"}, "शून्य कार्ड भंडारण": {"en": "Zero Card Storage", "hi": "शून्य कार्ड भंडारण"}, "नकद कमीशन व निकासी": {"en": "Cash & UPI", "hi": "नकद कमीशन व निकासी"}, "अंग्रेजी (English)": {"en": "English", "hi": "अंग्रेजी"}, "स्टेनो टंकण अभ्यास": {"en": "Typing Test", "hi": "स्टेनो टंकण अभ्यास"}, "पॉज़ शैली (Pacing)": {"en": "Pacing", "hi": "पॉज़ शैली"}, "त्रुटियां (Errors)": {"en": "Errors", "hi": "त्रुटियां"}, "सर्च करें (Search)": {"en": "Search", "hi": "सर्च करें"}, "गतिविधि (Activity)": {"en": "Activity", "hi": "गतिविधि"}, "त्वरित संदेश भेजें": {"en": "Send a Quick Query", "hi": "त्वरित संदेश भेजें"}, "प्रति शेयर रिवॉर्ड": {"en": "Coins", "hi": "प्रति शेयर रिवॉर्ड"}, "हिंदी आलेख सामग्री": {"en": "Hindi Passage Text", "hi": "हिंदी आलेख सामग्री"}, "दोनों में उत्तीर्ण": {"en": "Qualified", "hi": "दोनों में उत्तीर्ण"}, "मात्रा दोष (Wrong)": {"en": "Wrong", "hi": "मात्रा दोष"}, "छूटा हुआ (Missing)": {"en": "Missing", "hi": "छूटा हुआ"}, "मास्टर संदर्भ आलेख": {"en": "Official Uploaded Passage", "hi": "मास्टर संदर्भ आलेख"}, "Subscription Plans": {"en": "Subscription Plans", "hi": "सदस्यता प्लान"}, "Progress Analytics": {"en": "Progress Analytics", "hi": "प्रगति विश्लेषण"}, "🔒 परीक्षा मोड: OFF": {"en": "🔒 Exam Mode: OFF", "hi": "🔒 परीक्षा मोड: OFF"}, "✕ Exit Full Screen": {"en": "✕ Exit Full Screen", "hi": "✕ सामान्य स्क्रीन"}, "Cancel (रद्द करें)": {"en": "Cancel", "hi": "रद्द करें"}, "⚡ View All Plans →": {"en": "⚡ View All Plans →", "hi": "⚡ सभी प्लान्स देखें →"}, "Select Typing Font": {"en": "Select Typing Font", "hi": "टाइपिंग फ़ॉन्ट चुनें"}, "सभी कक्षाएं (All)": {"en": "All", "hi": "सभी कक्षाएं"}, "नेविगेशन बंद करें": {"en": "Close", "hi": "नेविगेशन बंद करें"}, "एडमिन कंसोल खोलें": {"en": "Open Admin Console", "hi": "एडमिन कंसोल खोलें"}, "लॉगिन पेज कलर थीम": {"en": "Login Modal Theme", "hi": "लॉगिन पेज कलर थीम"}, "योग्य (QUALIFIED)": {"en": "QUALIFIED", "hi": "योग्य"}, "औसत गति (Avg WPM)": {"en": "Avg WPM", "hi": "औसत गति"}, "नेट गति (Net WPM)": {"en": "Net WPM", "hi": "नेट गति"}, "हिंदी टाइपिंग मोड": {"en": "Hindi Typing Mode", "hi": "हिंदी टाइपिंग मोड"}, "संपर्क एवं सहायता": {"en": "Contact & Support", "hi": "संपर्क एवं सहायता"}, "पासवर्ड की पुष्टि": {"en": "Confirm Password", "hi": "पासवर्ड की पुष्टि"}, "सटीकता (Accuracy)": {"en": "Accuracy", "hi": "सटीकता"}, "Accuracy (सटीकता)": {"en": "Accuracy", "hi": "सटीकता"}, "सक्रिय प्रो (Pro)": {"en": "Pro", "hi": "सक्रिय प्रो"}, "कार्रवाई (Action)": {"en": "Action", "hi": "कार्रवाई"}, "ऑल-इन-वन प्रो पास": {"en": "All-in-One Complete Pass", "hi": "ऑल-इन-वन प्रो पास"}, "कर्मचारी चयन आयोग": {"en": "SSC", "hi": "कर्मचारी चयन आयोग"}, "अक्रिय (Inactive)": {"en": "Inactive", "hi": "अक्रिय"}, "स्लग (Slug / Key)": {"en": "Slug / Key", "hi": "स्लग"}, "पूर्ण व अर्ध गलती": {"en": "Full & Half Mistake", "hi": "पूर्ण व अर्ध गलती"}, "मूल डिक्टेशन आलेख": {"en": "Master Passage", "hi": "मूल डिक्टेशन आलेख"}, "टेक्स्ट साफ़ करें": {"en": "Clear Text", "hi": "टेक्स्ट साफ़ करें"}, "हिंदी-मंगल फ़ॉन्ट": {"en": "Inscript", "hi": "हिंदी-मंगल फ़ॉन्ट"}, "वर्तनी (Spelling)": {"en": "Spelling", "hi": "वर्तनी"}, "अंकड़ों के जोड़ने": {"en": "addition", "hi": "अंकड़ों के जोड़ने"}, "नाम (Class Title)": {"en": "Class Title", "hi": "नाम"}, "पंजीकृत ईमेल आईडी": {"en": "Email Address", "hi": "पंजीकृत ईमेल आईडी"}, "कुल छात्र (Total)": {"en": "Total", "hi": "कुल छात्र"}, "शीर्ष रेफरर छात्र": {"en": "Top Referrers Leaderboard", "hi": "शीर्ष रेफरर छात्र"}, "Environment (मोड)": {"en": "Environment", "hi": "मोड"}, "टैगलाइन (Tagline)": {"en": "Tagline", "hi": "टैगलाइन"}, "श्रेणी (Category)": {"en": "Category", "hi": "श्रेणी"}, "सटीक (Zero Error)": {"en": "Zero Error", "hi": "सटीक"}, "सूचनाएं व अपडेट्स": {"en": "Notifications", "hi": "सूचनाएं व अपडेट्स"}, "स्टेनो पास (PASS)": {"en": "PASS", "hi": "स्टेनो पास"}, "फ्री क्लास (Free)": {"en": "Free", "hi": "फ्री क्लास"}, "अनुत्तीर्ण (FAIL)": {"en": "FAIL", "hi": "अनुत्तीर्ण"}, "उत्तर दें (Reply)": {"en": "Reply", "hi": "उत्तर दें"}, "← Back to Classes": {"en": "← Back to Classes", "hi": "← वापस कक्षाओं पर जाएं"}, "🔒 परीक्षा मोड: ON": {"en": "🔒 Exam Mode: ON", "hi": "🔒 परीक्षा मोड: ON"}, "✕ सामान्य स्क्रीन": {"en": "✕ Normal Screen", "hi": "✕ सामान्य स्क्रीन"}, "Category (श्रेणी)": {"en": "Category", "hi": "श्रेणी"}, "40 मिनट (40 Mins)": {"en": "40 Mins", "hi": "40 मिनट"}, "40 Mins (40 मिनट)": {"en": "40 Mins", "hi": "40 मिनट"}, "30 मिनट (30 Mins)": {"en": "30 Mins", "hi": "30 मिनट"}, "30 Mins (30 मिनट)": {"en": "30 Mins", "hi": "30 मिनट"}, "Evaluation Result": {"en": "Evaluation Result", "hi": "मूल्यांकन परिणाम"}, "QUALIFIED (योग्य)": {"en": "QUALIFIED", "hi": "योग्य"}, "Spelling Mistakes": {"en": "Spelling Mistakes", "hi": "वर्तनी की भ्रांतियाँ"}, "ब्रांडिंग सहेजें": {"en": "Save Branding", "hi": "ब्रांडिंग सहेजें"}, "वापस जाएं (Back)": {"en": "Back", "hi": "वापस जाएं"}, "स्ट्रीक (Streak)": {"en": "Streak", "hi": "स्ट्रीक"}, "आधिकारिक रोल कोड": {"en": "Student ID", "hi": "आधिकारिक रोल कोड"}, "WPM (मानक ऑडियो)": {"en": "WPM", "hi": "मानक ऑडियो"}, "टाइपिंग समय सीमा": {"en": "Duration", "hi": "टाइपिंग समय सीमा"}, "लक्ष्य गति (WPM)": {"en": "WPM", "hi": "लक्ष्य गति"}, "दैनिक लक्ष्य गति": {"en": "WPM", "hi": "दैनिक लक्ष्य गति"}, "WPM (सुपर स्पीड)": {"en": "WPM", "hi": "सुपर स्पीड"}, "नोट्स अपलोड करें": {"en": "Image / PDF", "hi": "नोट्स अपलोड करें"}, "विद्यार्थी लॉगिन": {"en": "Student Login", "hi": "विद्यार्थी लॉगिन"}, "बंद करें (Close)": {"en": "Close", "hi": "बंद करें"}, "मूल्यांकन परिणाम": {"en": "Evaluation Result", "hi": "मूल्यांकन परिणाम"}, "समाप्त (Expired)": {"en": "Expired", "hi": "समाप्त"}, "अंग्रेजी आशुलिपि": {"en": "English Shorthand", "hi": "अंग्रेजी आशुलिपि"}, "उत्तर सबमिट करें": {"en": "Submit Test", "hi": "उत्तर सबमिट करें"}, "बैंक में निकालें": {"en": "Withdraw Cash", "hi": "बैंक में निकालें"}, "नकद कमीशन निकासी": {"en": "UPI Payout", "hi": "नकद कमीशन निकासी"}, "फ्री टियर (Free)": {"en": "Free", "hi": "फ्री टियर"}, "वैधता अवधि चुनें": {"en": "Duration to Add", "hi": "वैधता अवधि चुनें"}, "कमजोर शब्द डायरी": {"en": "Weak Words Diary", "hi": "कमजोर शब्द डायरी"}, "कुल अंक (Points)": {"en": "Points", "hi": "कुल अंक"}, "VIEW: EXAM RULES": {"en": "VIEW: EXAM RULES", "hi": "परीक्षा नियम"}, "किसी शब्द या अंक": {"en": "Figure", "hi": "किसी शब्द या अंक"}, "वर्णी (spelling)": {"en": "spelling", "hi": "वर्णी"}, "कॉपी करें (Copy)": {"en": "Copy", "hi": "कॉपी करें"}, "कुल टेस्ट अभ्यास": {"en": "Tests", "hi": "कुल टेस्ट अभ्यास"}, "संपर्क (Contact)": {"en": "Contact", "hi": "संपर्क"}, "लाइव आवाज़ सुनें": {"en": "Quick Voice Test", "hi": "लाइव आवाज़ सुनें"}, "विशिष्ट कैटेगरीज": {"en": "Categories", "hi": "विशिष्ट कैटेगरीज"}, "अभ्यास शुरू करें": {"en": "Start Practice", "hi": "अभ्यास शुरू करें"}, "समझ गया (Got It)": {"en": "Got It", "hi": "समझ गया"}, "सुरक्षित (SAVED)": {"en": "SAVED", "hi": "सुरक्षित"}, "सख्त परीक्षा मोड": {"en": "Strict Exam Mode", "hi": "सख्त परीक्षा मोड"}, "अतिरिक्त (Extra)": {"en": "Extra", "hi": "अतिरिक्त"}, "त्रुटि का प्रकार": {"en": "Error Type", "hi": "त्रुटि का प्रकार"}, "पुनः अभ्यास करें": {"en": "Practice Again", "hi": "पुनः अभ्यास करें"}, "गलत शब्द (Wrong)": {"en": "Wrong", "hi": "गलत शब्द"}, "आधिकारिक मूल पाठ": {"en": "Official Reference Text", "hi": "आधिकारिक मूल पाठ"}, "Practice Classes": {"en": "Practice Classes", "hi": "अभ्यास कक्षाएं"}, "Practice History": {"en": "Practice History", "hi": "अभ्यास इतिहास"}, "Dictation Speed:": {"en": "Dictation Speed:", "hi": "डिक्टेशन गति:"}, "🔒 Exam Mode: OFF": {"en": "🔒 Exam Mode: OFF", "hi": "🔒 परीक्षा मोड: बंद"}, "⏱️ Typing Timer:": {"en": "⏱️ Typing Timer:", "hi": "⏱️ टंकण समय:"}, "⌨️ Keyboard: OFF": {"en": "⌨️ Keyboard: OFF", "hi": "⌨️ कीबोर्ड: बंद"}, "🔒 Backspace: OFF": {"en": "🔒 Backspace: OFF", "hi": "🔒 बैकस्पेस: बंद"}, "⏩ सीधे शुरू करें": {"en": "⏩ Start Immediately", "hi": "⏩ सीधे शुरू करें"}, "⏩ Skip Countdown": {"en": "⏩ Skip Countdown", "hi": "⏩ सीधे शुरू करें"}, "Mangal (Unicode)": {"en": "Mangal (Unicode)", "hi": "मंगल"}, "कक्षाओं पर लौटें": {"en": "Back to Classes", "hi": "कक्षाओं पर लौटें"}, "डैशबोर्ड पर जाएं": {"en": "Go to Dashboard", "hi": "डैशबोर्ड पर जाएं"}, "Streak (स्ट्रीक)": {"en": "Streak", "hi": "स्ट्रीक"}, "सेटिंग्स सहेजें": {"en": "Save Settings", "hi": "सेटिंग्स सहेजें"}, "सेल्फ प्रैक्टिस": {"en": "Self Practice", "hi": "सेल्फ प्रैक्टिस"}, "प्रगति विश्लेषण": {"en": "Progress Analytics", "hi": "प्रगति विश्लेषण"}, "डैशबोर्ड (Home)": {"en": "Home", "hi": "डैशबोर्ड"}, "लॉगआउट (Logout)": {"en": "Logout", "hi": "लॉगआउट"}, "भाषा (Language)": {"en": "Language", "hi": "भाषा"}, "सफल (QUALIFIED)": {"en": "QUALIFIED", "hi": "सफल"}, "सर्वश्रेष्ठ गति": {"en": "Best Speed", "hi": "सर्वश्रेष्ठ गति"}, "Grade C (हिंदी)": {"en": "Grade C", "hi": "हिंदी"}, "Grade D (हिंदी)": {"en": "Grade D", "hi": "हिंदी"}, "तुरंत प्ले चालू": {"en": "Instant Play ON", "hi": "तुरंत प्ले चालू"}, "ऑफर विवरण देखें": {"en": "Click for Offer Details", "hi": "ऑफर विवरण देखें"}, "प्लान का शीर्षक": {"en": "Plan Title", "hi": "प्लान का शीर्षक"}, "StenoMaster Pro": {"en": "StenoMaster Pro", "hi": "बल्क पास"}, "नियम एवं शर्तें": {"en": "Terms & Conditions", "hi": "नियम एवं शर्तें"}, "एकल डिवाइस नियम": {"en": "Single-Device Access", "hi": "एकल डिवाइस नियम"}, "वर्तमान पासवर्ड": {"en": "Current Password", "hi": "वर्तमान पासवर्ड"}, "कुल दंड गलतियां": {"en": "Mistakes", "hi": "कुल दंड गलतियां"}, "सभी छात्र (All)": {"en": "All", "hi": "सभी छात्र"}, "स्थिति (Status)": {"en": "Status", "hi": "स्थिति"}, "छात्र (Student)": {"en": "Student", "hi": "छात्र"}, "सूचनाएं व अलर्ट": {"en": "Notifications & Alerts", "hi": "सूचनाएं व अलर्ट"}, "संदेश (Message)": {"en": "Message", "hi": "संदेश"}, "में सभी छात्रों": {"en": "All Users", "hi": "में सभी छात्रों"}, "सभी को भेजी गईं": {"en": "Published to All", "hi": "सभी को भेजी गईं"}, "आलेख पाठ (Text)": {"en": "Text", "hi": "आलेख पाठ"}, "एक्शन (Actions)": {"en": "Actions", "hi": "एक्शन"}, "प्लेटफ़ॉर्म नाम": {"en": "Product Name", "hi": "प्लेटफ़ॉर्म नाम"}, "उत्तीर्ण (PASS)": {"en": "PASS", "hi": "उत्तीर्ण"}, "सक्रिय (Active)": {"en": "Active", "hi": "सक्रिय"}, "पोस्ट सुलझी हुई": {"en": "Solved", "hi": "पोस्ट सुलझी हुई"}, "कुल कीस्ट्रोक्स": {"en": "Total Keys", "hi": "कुल कीस्ट्रोक्स"}, "आंशिक (PARTIAL)": {"en": "PARTIAL", "hi": "आंशिक"}, "शुद्ध (Correct)": {"en": "Correct", "hi": "शुद्ध"}, "Logout (लॉगआउट)": {"en": "Logout", "hi": "लॉगआउट"}, "ऐप इंस्टॉल करें": {"en": "Install App", "hi": "ऐप इंस्टॉल करें"}, "Change Language": {"en": "Change Language", "hi": "भाषा बदलें"}, "Dictation Speed": {"en": "Dictation Speed", "hi": "श्रुतलेख गति"}, "म्यूट / अनम्यूट": {"en": "Mute / Unmute", "hi": "म्यूट / अनम्यूट"}, "🔒 Exam Mode: ON": {"en": "🔒 Exam Mode: ON", "hi": "🔒 परीक्षा मोड: चालू"}, "🎯 परीक्षा नियम:": {"en": "🎯 Exam Rule:", "hi": "🎯 परीक्षा नियम:"}, "⌨️ कीबोर्ड: OFF": {"en": "⌨️ Keyboard: OFF", "hi": "⌨️ कीबोर्ड: OFF"}, "⌨️ Keyboard: ON": {"en": "⌨️ Keyboard: ON", "hi": "⌨️ कीबोर्ड: चालू"}, "🔓 Backspace: ON": {"en": "🔓 Backspace: ON", "hi": "🔓 बैकस्पेस: चालू"}, "हां, सबमिट करें": {"en": "Yes, Submit Test", "hi": "हां, सबमिट करें"}, "Your Typed Text": {"en": "Your Typed Text", "hi": "आपका टाइप किया हुआ पाठ"}, "Back to Classes": {"en": "Back to Classes", "hi": "कक्षाओं पर लौटें"}, "Go to Dashboard": {"en": "Go to Dashboard", "hi": "डैशबोर्ड पर जाएं"}, "Total Practices": {"en": "Total Practices", "hi": "कुल अभ्यास"}, "अभ्यास कक्षाएं": {"en": "Practice Classes", "hi": "अभ्यास कक्षाएं"}, "प्रमाणित छात्र": {"en": "Verified", "hi": "प्रमाणित छात्र"}, "मेरी प्रोफ़ाइल": {"en": "My Profile", "hi": "मेरी प्रोफ़ाइल"}, "दिवसीय स्ट्रीक": {"en": "7 Day Streak", "hi": "दिवसीय स्ट्रीक"}, "डिक्टेशन ऑडियो": {"en": "Audio Source", "hi": "डिक्टेशन ऑडियो"}, "डिक्टेशन स्पीड": {"en": "WPM", "hi": "डिक्टेशन स्पीड"}, "WPM (ग्रेड सी)": {"en": "WPM", "hi": "ग्रेड सी"}, "WPM (उच्च गति)": {"en": "WPM", "hi": "उच्च गति"}, "ऑल-इन-वन प्लान": {"en": "Month-wise Plans", "hi": "ऑल-इन-वन प्लान"}, "कोड स्कैन करें": {"en": "Direct QR & WhatsApp", "hi": "कोड स्कैन करें"}, "बल्क आलेख आयात": {"en": "Bulk Import Passages", "hi": "बल्क आलेख आयात"}, "प्रशासन पोर्टल": {"en": "Admin Portal", "hi": "प्रशासन पोर्टल"}, "समझ गए (Close)": {"en": "Close", "hi": "समझ गए"}, "Inscript Hindi": {"en": "Inscript Hindi", "hi": "इन्स्क्रिप्ट हिंदी"}, "मंगल (Unicode)": {"en": "Unicode", "hi": "मंगल"}, "सीधे शुरू करें": {"en": "Skip Countdown", "hi": "सीधे शुरू करें"}, "शीर्षक (Title)": {"en": "Title", "hi": "शीर्षक"}, "मध्यम (Medium)": {"en": "Medium", "hi": "मध्यम"}, "नया खाता बनाएं": {"en": "Create Free Account", "hi": "नया खाता बनाएं"}, "अतिरिक्त स्पेस": {"en": "Space", "hi": "अतिरिक्त स्पेस"}, "कानूनी नीतियां": {"en": "Legal & Policies", "hi": "कानूनी नीतियां"}, "सामान्य पूछताछ": {"en": "General Inquiry", "hi": "सामान्य पूछताछ"}, "लक्ष्य परीक्षा": {"en": "Target Exam", "hi": "लक्ष्य परीक्षा"}, "एक्शन (Action)": {"en": "Action", "hi": "एक्शन"}, "डिक्टेटर आवाज़": {"en": "Examiner Voice", "hi": "डिक्टेटर आवाज़"}, "पेज से निकालें": {"en": "OCR", "hi": "पेज से निकालें"}, "आलेख का शीर्षक": {"en": "Title", "hi": "आलेख का शीर्षक"}, "अवधि (Seconds)": {"en": "Seconds", "hi": "अवधि"}, "पुरुष (Madhur)": {"en": "Madhur", "hi": "पुरुष"}, "सुधार अपेक्षित": {"en": "Improvement Required", "hi": "सुधार अपेक्षित"}, "सिक्के (Coins)": {"en": "Coins", "hi": "सिक्के"}, "कोर्स कमीशन आय": {"en": "Commission Earned", "hi": "कोर्स कमीशन आय"}, "प्रथम डिक्टेशन": {"en": "First Practice", "hi": "प्रथम डिक्टेशन"}, "कस्टम डिक्टेशन": {"en": "Self Practice", "hi": "कस्टम डिक्टेशन"}, "कैटेगरीज चुनें": {"en": "Select Categories", "hi": "कैटेगरीज चुनें"}, "मात्रा अशुद्धि": {"en": "Matra Errors", "hi": "मात्रा अशुद्धि"}, "बैकस्पेस उपयोग": {"en": "Backspaces", "hi": "बैकस्पेस उपयोग"}, "विवरण (Detail)": {"en": "Detail", "hi": "विवरण"}, "2 फ्री कक्षाएं": {"en": "2 Free Classes", "hi": "2 फ्री कक्षाएं"}, "2 Free Classes": {"en": "2 Free Classes", "hi": "2 फ्री कक्षाएं"}, "⚡ Instant Play": {"en": "⚡ Instant Play", "hi": "⚡ तुरंत प्ले"}, "⌨️ कीबोर्ड: ON": {"en": "⌨️ Keyboard: ON", "hi": "⌨️ कीबोर्ड: ON"}, "शब्द: (Words:)": {"en": "Words:", "hi": "शब्द:"}, "Words: (शब्द:)": {"en": "Words:", "hi": "शब्द:"}, "वर्ण: (Chars:)": {"en": "Chars:", "hi": "वर्ण:"}, "Chars: (वर्ण:)": {"en": "Chars:", "hi": "वर्ण:"}, "Exit Exam Mode": {"en": "Exit Exam Mode", "hi": "परीक्षा मोड बंद करें"}, "Skip Countdown": {"en": "Skip Countdown", "hi": "सीधे शुरू करें"}, "Close (समझ गए)": {"en": "Close", "hi": "समझ गए"}, "Total Mistakes": {"en": "Total Mistakes", "hi": "कुल गलतियां"}, "वर्तनी अशुद्धि": {"en": "Spelling Mistakes", "hi": "वर्तनी अशुद्धि"}, "Practice Again": {"en": "Practice Again", "hi": "पुनः अभ्यास करें"}, "Start Practice": {"en": "Start Practice", "hi": "अभ्यास शुरू करें"}, "⚡ Enroll Now →": {"en": "⚡ Enroll Now →", "hi": "⚡ Enroll Now (अभी अनलॉक करें) →"}, "Medium (मध्यम)": {"en": "Medium", "hi": "मध्यम"}, "सहेजे गए आलेख": {"en": "Bookmarks", "hi": "सहेजे गए आलेख"}, "श्रेणी सहेजें": {"en": "Save", "hi": "श्रेणी सहेजें"}, "सदस्यता प्लान": {"en": "Subscription Plans", "hi": "सदस्यता प्लान"}, "अभ्यास इतिहास": {"en": "Practice History", "hi": "अभ्यास इतिहास"}, "WPM (मूल गति)": {"en": "WPM", "hi": "मूल गति"}, "औसत शुद्ध गति": {"en": "Average Net Speed", "hi": "औसत शुद्ध गति"}, "गति (Net WPM)": {"en": "Net WPM", "hi": "गति"}, "प्रदर्शित नाम": {"en": "Display Name", "hi": "प्रदर्शित नाम"}, "WPM (शुरुआती)": {"en": "WPM", "hi": "शुरुआती"}, "दिनांक (Date)": {"en": "Date", "hi": "दिनांक"}, "प्लान व वैधता": {"en": "Plan & Status", "hi": "प्लान व वैधता"}, "गोपनीयता नीति": {"en": "Privacy Policy", "hi": "गोपनीयता नीति"}, "पासवर्ड रीसेट": {"en": "Password Reset", "hi": "पासवर्ड रीसेट"}, "पासवर्ड बदलें": {"en": "Reset Password", "hi": "पासवर्ड बदलें"}, "पूर्ण गलतियां": {"en": "Full Mistakes", "hi": "पूर्ण गलतियां"}, "इम्पोर्ट करें": {"en": "Import Now", "hi": "इम्पोर्ट करें"}, "अयोग्य (Fail)": {"en": "Fail", "hi": "अयोग्य"}, "आईडी याद रखें": {"en": "Remember ID on this device", "hi": "आईडी याद रखें"}, "हिंदी आशुलिपि": {"en": "Hindi Shorthand", "hi": "हिंदी आशुलिपि"}, "संयुक्त अक्षर": {"en": "Conjunct Characters", "hi": "संयुक्त अक्षर"}, "बाद में देखें": {"en": "Maybe Later", "hi": "बाद में देखें"}, "कोड कॉपी करें": {"en": "Copy Code", "hi": "कोड कॉपी करें"}, "आईडी (UPI ID)": {"en": "UPI ID", "hi": "आईडी"}, "श्रेणी का नाम": {"en": "Category", "hi": "श्रेणी का नाम"}, "हिंदी (Hindi)": {"en": "Hindi", "hi": "हिंदी"}, "रीफ़्रेश करें": {"en": "Refresh", "hi": "रीफ़्रेश करें"}, "नोट: छूट शब्द": {"en": "Full Mistake", "hi": "नोट: छूट शब्द"}, "स्पेस (Space)": {"en": "Space", "hi": "स्पेस"}, "सहायता केंद्र": {"en": "Helpdesk", "hi": "सहायता केंद्र"}, "छात्र रोल कोड": {"en": "Student ID", "hi": "छात्र रोल कोड"}, "सुरक्षित करें": {"en": "Save Class", "hi": "सुरक्षित करें"}, "उपलब्ध फ़ॉन्ट": {"en": "Fonts", "hi": "उपलब्ध फ़ॉन्ट"}, "प्रेषक का नाम": {"en": "Sender Name", "hi": "प्रेषक का नाम"}, "महिला (Swara)": {"en": "Swara", "hi": "महिला"}, "प्रकाशित करें": {"en": "Publish Now", "hi": "प्रकाशित करें"}, "निकासी अनुरोध": {"en": "Payout Requests", "hi": "निकासी अनुरोध"}, "डिक्टेशन क्लब": {"en": "10 Practices", "hi": "डिक्टेशन क्लब"}, "स्टेनो योद्धा": {"en": "50 Practices", "hi": "स्टेनो योद्धा"}, "पुनः लोड करें": {"en": "Retry", "hi": "पुनः लोड करें"}, "मंगल (Mangal)": {"en": "Mangal", "hi": "मंगल"}, "छूटे हुए शब्द": {"en": "Omissions", "hi": "छूटे हुए शब्द"}, "अतिरिक्त शब्द": {"en": "Extra Words", "hi": "अतिरिक्त शब्द"}, "बदले हुए शब्द": {"en": "Substitutions", "hi": "बदले हुए शब्द"}, "। विराम चिह्न": {"en": "Full Penalty", "hi": "। विराम चिह्न"}, "Full Mistakes": {"en": "Full Mistakes", "hi": "पूर्ण गलतियां"}, "Half Mistakes": {"en": "Half Mistakes", "hi": "आधी गलतियां"}, "छूटा हुआ शब्द": {"en": "Missing", "hi": "छूटा हुआ शब्द"}, "Self Practice": {"en": "Self Practice", "hi": "सेल्फ प्रैक्टिस"}, "Notifications": {"en": "Notifications", "hi": "सूचनाएं"}, "Admin Console": {"en": "Admin Console", "hi": "एडमिन कंसोल"}, "डिक्टेशन गति:": {"en": "Dictation Speed:", "hi": "डिक्टेशन गति:"}, "चलाएं / रोकें": {"en": "Play / Pause", "hi": "चलाएं / रोकें"}, "Mute / Unmute": {"en": "Mute / Unmute", "hi": "म्यूट / अनम्यूट"}, "📺 फुल-स्क्रीन": {"en": "📺 Full Screen", "hi": "📺 फुल-स्क्रीन"}, "📺 Full Screen": {"en": "📺 Full Screen", "hi": "📺 फुल-स्क्रीन"}, "Passage Title": {"en": "Passage Title", "hi": "आलेख शीर्षक"}, "🔴 1.0 (पूर्ण)": {"en": "🔴 1.0 (Full)", "hi": "🔴 1.0 (पूर्ण)"}, "🔓 OFF (🔓 OFF)": {"en": "🔓 OFF", "hi": "🔓 OFF"}, "🚀 Submit Test": {"en": "🚀 Submit Test", "hi": "🚀 उत्तर सबमिट करें"}, "Close / Later": {"en": "Close / Later", "hi": "बाद में देखें"}, "Kruti Dev 010": {"en": "Kruti Dev 010", "hi": "कृति देव 010"}, "NOT QUALIFIED": {"en": "NOT QUALIFIED", "hi": "असफल"}, "टाइप किए शब्द": {"en": "Typed Words", "hi": "टाइप किए शब्द"}, "Reward Points": {"en": "Reward Points", "hi": "रिवॉर्ड अंक"}, "Average Speed": {"en": "Average Speed", "hi": "औसत गति"}, "डिक्टेशन गति": {"en": "Dictation Speed", "hi": "डिक्टेशन गति"}, "स्पीड बूस्टर": {"en": "0.5x - 2.0x", "hi": "स्पीड बूस्टर"}, "स्वर (Voice)": {"en": "Voice", "hi": "स्वर"}, "बेस्ट वैल्यू": {"en": "BEST VALUE", "hi": "बेस्ट वैल्यू"}, "मुफ़्त प्लान": {"en": "Free Plan", "hi": "मुफ़्त प्लान"}, "पंजीकरण करें": {"en": "Create Account", "hi": "पंजीकरण करें"}, "संपादित करें": {"en": "Category Editor", "hi": "संपादित करें"}, "आलेख प्रबंधन": {"en": "Passages Management", "hi": "आलेख प्रबंधन"}, "परीक्षा नियम": {"en": "Exam Rules", "hi": "परीक्षा नियम"}, "ईमेल (Email)": {"en": "Email", "hi": "ईमेल"}, "योग्य (Pass)": {"en": "Pass", "hi": "योग्य"}, "शब्द (Words)": {"en": "Words", "hi": "शब्द"}, "वर्ण (Chars)": {"en": "Chars", "hi": "वर्ण"}, "सामान्य (UR)": {"en": "UR", "hi": "सामान्य"}, "दैनिक लक्ष्य": {"en": "Daily Goal", "hi": "दैनिक लक्ष्य"}, "कुल देय राशि": {"en": "Total Amount", "hi": "कुल देय राशि"}, "मंगल यूनिकोड": {"en": "Mangal Unicode", "hi": "मंगल यूनिकोड"}, "रिफ्रेश करें": {"en": "Refresh", "hi": "रिफ्रेश करें"}, "भेजें (Send)": {"en": "Send", "hi": "भेजें"}, "भारत (India)": {"en": "India", "hi": "भारत"}, "पंजीकृत ईमेल": {"en": "Email", "hi": "पंजीकृत ईमेल"}, "प्राप्त करें": {"en": "Send OTP", "hi": "प्राप्त करें"}, "निषिद्ध आचरण": {"en": "Prohibited Conduct", "hi": "निषिद्ध आचरण"}, "रिफंड अनुरोध": {"en": "Refund Request", "hi": "रिफंड अनुरोध"}, "छात्र पोर्टल": {"en": "Student App", "hi": "छात्र पोर्टल"}, "श्रेणी चुनें": {"en": "Select Category", "hi": "श्रेणी चुनें"}, "रोकें (Stop)": {"en": "Stop", "hi": "रोकें"}, "इमोजी (Icon)": {"en": "Icon", "hi": "इमोजी"}, "दोनों (Both)": {"en": "Both", "hi": "दोनों"}, "संपूर्ण प्रो": {"en": "All Content", "hi": "संपूर्ण प्रो"}, "प्राथमिकताएं": {"en": "Settings", "hi": "प्राथमिकताएं"}, "Total Errors": {"en": "Total Errors", "hi": "कुल त्रुटियां"}, "में उत्तीर्ण": {"en": "Qualified", "hi": "में उत्तीर्ण"}, "प्रक्रियाधीन": {"en": "Pending", "hi": "प्रक्रियाधीन"}, "सभी कैटेगरीज": {"en": "All-In-One", "hi": "सभी कैटेगरीज"}, "आरक्षित वर्ग": {"en": "OBC/SC/ST/EWS", "hi": "आरक्षित वर्ग"}, "इनपुट क्षमता": {"en": "Key Efficiency", "hi": "इनपुट क्षमता"}, "त्रुटि वितरण": {"en": "Error Distribution", "hi": "त्रुटि वितरण"}, "Refer & Earn": {"en": "Refer & Earn", "hi": "रेफरल एवं पुरस्कार"}, "Toggle Theme": {"en": "Toggle Theme", "hi": "थीम बदलें"}, "Instant Play": {"en": "Instant Play", "hi": "तुरंत प्ले"}, "⚡ तुरंत प्ले": {"en": "⚡ Instant Play", "hi": "⚡ तुरंत प्ले"}, "Play / Pause": {"en": "Play / Pause", "hi": "चलाएं / रोकें"}, "5 सेकंड पीछे": {"en": "5s Backward", "hi": "5 सेकंड पीछे"}, "🎯 Exam Rule:": {"en": "🎯 Exam Rule:", "hi": "🎯 परीक्षा नियम:"}, "विराम चिह्न:": {"en": "Punctuation:", "hi": "विराम चिह्न:"}, "Punctuation:": {"en": "Punctuation:", "hi": "विराम चिह्न:"}, "🟡 0.5 (Half)": {"en": "🟡 0.5 (Half)", "hi": "🟡 0.5 (आधा)"}, "🔴 1.0 (Full)": {"en": "🔴 1.0 (Full)", "hi": "🔴 1.0 (पूर्ण)"}, "⏱️ टंकण समय:": {"en": "⏱️ Typing Timer:", "hi": "⏱️ टंकण समय:"}, "⌨️ Alt Codes": {"en": "⌨️ Alt Codes", "hi": "⌨️ Alt Codes"}, "समय: (Time:)": {"en": "Time:", "hi": "समय:"}, "Time: (समय:)": {"en": "Time:", "hi": "समय:"}, "🗑️ साफ़ करें": {"en": "🗑️ Clear", "hi": "🗑️ साफ़ करें"}, "🚀 सबमिट करें": {"en": "🚀 Submit Test", "hi": "🚀 सबमिट करें"}, "कृति देव 010": {"en": "Kruti Dev 010", "hi": "कृति देव 010"}, "Missed Words": {"en": "Missed Words", "hi": "छूटे शब्द"}, "सभी कक्षाएं": {"en": "All Classes", "hi": "सभी कक्षाएं"}, "एडमिन कंसोल": {"en": "Admin Console", "hi": "एडमिन कंसोल"}, "नियम सहेजें": {"en": "Save Scoring", "hi": "नियम सहेजें"}, "आलेख सहेजें": {"en": "Save", "hi": "आलेख सहेजें"}, "वापस (Back)": {"en": "Back", "hi": "वापस"}, "स्क्रीन थीम": {"en": "Appearance Theme", "hi": "स्क्रीन थीम"}, "लॉगआउट सफल।": {"en": "Logged out successfully", "hi": "लॉगआउट सफल।"}, "स्पीड चेंजर": {"en": "0.5x - 2.0x", "hi": "स्पीड चेंजर"}, "Gross Speed": {"en": "Gross Speed", "hi": "सकल गति"}, "गति परीक्षण": {"en": "Speed Check", "hi": "गति परीक्षण"}, "नया पंजीकरण": {"en": "New Registration", "hi": "नया पंजीकरण"}, "नया पासवर्ड": {"en": "New Password", "hi": "नया पासवर्ड"}, "आधी गलतियां": {"en": "Half Mistakes", "hi": "आधी गलतियां"}, "सक्रिय प्रो": {"en": "Active Pro", "hi": "सक्रिय प्रो"}, "रिवॉर्ड अंक": {"en": "Reward Points", "hi": "रिवॉर्ड अंक"}, "मुख्य पृष्ठ": {"en": "Main Page", "hi": "मुख्य पृष्ठ"}, "कठिन (Hard)": {"en": "Hard", "hi": "कठिन"}, "मोबाइल नंबर": {"en": "Mobile Number", "hi": "मोबाइल नंबर"}, "आवाज़ चुनें": {"en": "Voice", "hi": "आवाज़ चुनें"}, "फ़ॉन्ट आकार": {"en": "Font Size", "hi": "फ़ॉन्ट आकार"}, "आलेख शीर्षक": {"en": "Passage Title", "hi": "आलेख शीर्षक"}, "मंगल फ़ॉन्ट": {"en": "Inscript", "hi": "मंगल फ़ॉन्ट"}, "प्रतिस्थापन": {"en": "substitution", "hi": "प्रतिस्थापन"}, "विराम चिह्न": {"en": "Punctuation", "hi": "विराम चिह्न"}, "संदेश भेजें": {"en": "Send Message", "hi": "संदेश भेजें"}, "श्रेणी क्रम": {"en": "Serial / Sequence", "hi": "श्रेणी क्रम"}, "शीर्ष रेफरर": {"en": "Top Student", "hi": "शीर्ष रेफरर"}, "रेफरर छात्र": {"en": "Referrer", "hi": "रेफरर छात्र"}, "निकासी राशि": {"en": "Amount", "hi": "निकासी राशि"}, "Environment": {"en": "Environment", "hi": "मोड"}, "सक्रिय रखें": {"en": "Enabled", "hi": "सक्रिय रखें"}, "प्रेषक ईमेल": {"en": "Gmail Address", "hi": "प्रेषक ईमेल"}, "ब्रांड लोगो": {"en": "Current Brand Logo", "hi": "ब्रांड लोगो"}, "तिथि (Date)": {"en": "Date", "hi": "तिथि"}, "त्रुटि सीमा": {"en": "Permissible Error", "hi": "त्रुटि सीमा"}, "विंडो विचलन": {"en": "Tab Switches", "hi": "विंडो विचलन"}, "Leaderboard": {"en": "Leaderboard", "hi": "लीडरबोर्ड"}, "Back (वापस)": {"en": "Back", "hi": "वापस"}, "← वापस जाएं": {"en": "← Go Back", "hi": "← वापस जाएं"}, "Install App": {"en": "Install App", "hi": "ऐप इंस्टॉल करें"}, "5s Backward": {"en": "5s Backward", "hi": "5 सेकंड पीछे"}, "5 सेकंड आगे": {"en": "5s Forward", "hi": "5 सेकंड आगे"}, "🚫 OFF (छूट)": {"en": "🚫 OFF", "hi": "🚫 OFF (छूट)"}, "🟡 0.5 (आधा)": {"en": "🟡 0.5 (Half)", "hi": "🟡 0.5 (आधा)"}, "⌨️ OTG: OFF": {"en": "⌨️ OTG: OFF", "hi": "⌨️ OTG: बंद"}, "Draft Saved": {"en": "Draft Saved", "hi": "सहेजा गया"}, "Submit Test": {"en": "Submit Test", "hi": "उत्तर सबमिट करें"}, "Yes, Submit": {"en": "Yes, Submit", "hi": "हां, सबमिट करें"}, "✕ रद्द करें": {"en": "✕ Cancel", "hi": "✕ रद्द करें"}, "कुल गलतियां": {"en": "Total Mistakes", "hi": "कुल गलतियां"}, "Total Words": {"en": "Total Words", "hi": "कुल शब्द"}, "Typed Words": {"en": "Typed Words", "hi": "टाइप किए शब्द"}, "Extra Words": {"en": "Extra Words", "hi": "अतिरिक्त शब्द"}, "All Classes": {"en": "All Classes", "hi": "सभी कक्षाएं"}, "🎁 फ्री डेमो": {"en": "🎁 Free Demo", "hi": "🎁 फ्री डेमो"}, "🎁 Free Demo": {"en": "🎁 Free Demo", "hi": "🎁 फ्री डेमो"}, "सभी देखें →": {"en": "View All →", "hi": "सभी देखें →"}, "फिल्टर करें": {"en": "Filter", "hi": "फिल्टर करें"}, "Hard (कठिन)": {"en": "Hard", "hi": "कठिन"}, "अतिथि पाठक": {"en": "Guest", "hi": "अतिथि पाठक"}, "तुरंत प्ले": {"en": "Instant Play", "hi": "तुरंत प्ले"}, "WPM (मानक)": {"en": "WPM", "hi": "मानक"}, "सेकंड पीछे": {"en": "Rewind 5s", "hi": "सेकंड पीछे"}, "आवाज़ स्तर": {"en": "Volume", "hi": "आवाज़ स्तर"}, "उच्चतम गति": {"en": "Best Speed", "hi": "उच्चतम गति"}, "लक्ष्य गति": {"en": "Target WPM", "hi": "लक्ष्य गति"}, "लॉगिन करें": {"en": "Login", "hi": "लॉगिन करें"}, "स्वीकार है": {"en": "Close", "hi": "स्वीकार है"}, "लॉगिन आईडी": {"en": "Username", "hi": "लॉगिन आईडी"}, "औसत सटीकता": {"en": "Accuracy", "hi": "औसत सटीकता"}, "अभी खरीदें": {"en": "Buy Now", "hi": "अभी खरीदें"}, "कुल अभ्यास": {"en": "Total Practices", "hi": "कुल अभ्यास"}, "Enroll Now": {"en": "Enroll Now", "hi": "अभी अनलॉक करें"}, "सबमिट करें": {"en": "Submit Test", "hi": "सबमिट करें"}, "सरल (Easy)": {"en": "Easy", "hi": "सरल"}, "समय (Time)": {"en": "Time", "hi": "समय"}, "मोड (Mode)": {"en": "Mode", "hi": "मोड"}, "आज (Today)": {"en": "Today", "hi": "आज"}, "विद्यार्थी": {"en": "Student", "hi": "विद्यार्थी"}, "पूर्ण गलती": {"en": "Full Mistake", "hi": "पूर्ण गलती"}, "समीक्षाधीन": {"en": "Saved by Student", "hi": "समीक्षाधीन"}, "रोल (Role)": {"en": "Role", "hi": "रोल"}, "OK Changes": {"en": "OK Changes", "hi": "प्रो सक्रिय करें"}, "छात्र आईडी": {"en": "Student ID", "hi": "छात्र आईडी"}, "स्टेनो पास": {"en": "PASS", "hi": "स्टेनो पास"}, "फ्री क्लास": {"en": "Free", "hi": "फ्री क्लास"}, "सफल (Paid)": {"en": "Paid", "hi": "सफल"}, "अनुत्तीर्ण": {"en": "FAIL", "hi": "अनुत्तीर्ण"}, "अभ्यास मोड": {"en": "Normal Mode", "hi": "अभ्यास मोड"}, "मात्रा दोष": {"en": "Wrong", "hi": "मात्रा दोष"}, "आपका इनपुट": {"en": "Your Text", "hi": "आपका इनपुट"}, "शुद्ध शब्द": {"en": "Correct", "hi": "शुद्ध शब्द"}, "Exam Rules": {"en": "Exam Rules", "hi": "परीक्षा नियम"}, "Day Streak": {"en": "Day Streak", "hi": "Day Streak"}, "भाषा बदलें": {"en": "Change Language", "hi": "भाषा बदलें"}, "5s Forward": {"en": "5s Forward", "hi": "5 सेकंड आगे"}, "⌨️ OTG: ON": {"en": "⌨️ OTG: ON", "hi": "⌨️ OTG: चालू"}, "अनलॉक करें": {"en": "Unlock Now", "hi": "अनलॉक करें"}, "Unlock Now": {"en": "Unlock Now", "hi": "अनलॉक करें"}, "Total Time": {"en": "Total Time", "hi": "कुल समय"}, "Best Speed": {"en": "Best Speed", "hi": "उच्चतम गति"}, "Daily Goal": {"en": "Daily Goal", "hi": "दैनिक लक्ष्य"}, "View All →": {"en": "View All →", "hi": "सभी देखें →"}, "Easy (सरल)": {"en": "Easy", "hi": "सरल"}, "लीडरबोर्ड": {"en": "Leaderboard", "hi": "लीडरबोर्ड"}, "वापस जाएं": {"en": "Go Back", "hi": "वापस जाएं"}, "थीम बदलें": {"en": "Toggle Theme", "hi": "थीम बदलें"}, "गति (WPM)": {"en": "WPM", "hi": "गति"}, "Net Speed": {"en": "Net Speed", "hi": "नेट गति"}, "WPM (सरल)": {"en": "WPM", "hi": "सरल"}, "सेकंड आगे": {"en": "Forward 5s", "hi": "सेकंड आगे"}, "Client ID": {"en": "Client ID", "hi": "ईमेल न डालें"}, "गति चुनें": {"en": "Click to Generate", "hi": "गति चुनें"}, "नकद कमीशन": {"en": "Withdrawable", "hi": "नकद कमीशन"}, "कार्यदिवस": {"en": "Working Days", "hi": "कार्यदिवस"}, "कस्टम दिन": {"en": "Custom Days", "hi": "कस्टम दिन"}, "सभी छात्र": {"en": "All", "hi": "सभी छात्र"}, "रद्द करें": {"en": "Cancel", "hi": "रद्द करें"}, "फ्री डेमो": {"en": "Free Demo", "hi": "फ्री डेमो"}, "सभी देखें": {"en": "View All", "hi": "सभी देखें"}, "मुख्य पेज": {"en": "Dashboard", "hi": "मुख्य पेज"}, "फ्री टियर": {"en": "Free", "hi": "फ्री टियर"}, "सभी (All)": {"en": "All", "hi": "सभी"}, "अथवा (OR)": {"en": "OR", "hi": "अथवा"}, "पॉज़ शैली": {"en": "Pacing", "hi": "पॉज़ शैली"}, "त्रुटियां": {"en": "Errors", "hi": "त्रुटियां"}, "सर्वकालिक": {"en": "All Time", "hi": "सर्वकालिक"}, "इस सप्ताह": {"en": "This Week", "hi": "इस सप्ताह"}, "अर्ध गलती": {"en": "Half Mistake", "hi": "अर्ध गलती"}, "अदला-बदली": {"en": "Transposition", "hi": "अदला-बदली"}, "सर्च करें": {"en": "Search", "hi": "सर्च करें"}, "कॉपी करें": {"en": "Copy", "hi": "कॉपी करें"}, "OFF (छूट)": {"en": "OFF", "hi": "छूट"}, "डार्क थीम": {"en": "Dark Mode", "hi": "डार्क थीम"}, "आलेख सूची": {"en": "Active Passages", "hi": "आलेख सूची"}, "कुल छात्र": {"en": "Total", "hi": "कुल छात्र"}, "एक्टिविटी": {"en": "Activity", "hi": "एक्टिविटी"}, "नया छात्र": {"en": "Referred Friend", "hi": "नया छात्र"}, "उत्तर दें": {"en": "Reply", "hi": "उत्तर दें"}, "Dashboard": {"en": "Dashboard", "hi": "डैशबोर्ड"}, "Bookmarks": {"en": "Bookmarks", "hi": "सहेजे गए आलेख"}, "← Go Back": {"en": "← Go Back", "hi": "← वापस जाएं"}, "Font Size": {"en": "Font Size", "hi": "फ़ॉन्ट आकार"}, "सहेजा गया": {"en": "Draft Saved", "hi": "सहेजा गया"}, "Conjuncts": {"en": "Conjuncts", "hi": "संयुक्त अक्षर"}, "QUALIFIED": {"en": "QUALIFIED", "hi": "योग्य"}, "छूटे शब्द": {"en": "Missed Words", "hi": "छूटे शब्द"}, "डैशबोर्ड": {"en": "Dashboard", "hi": "डैशबोर्ड"}, "सेटिंग्स": {"en": "Settings", "hi": "सेटिंग्स"}, "रिपोर्टर": {"en": "140-160 WPM", "hi": "रिपोर्टर"}, "लोकप्रिय": {"en": "POPULAR", "hi": "लोकप्रिय"}, "बंद करें": {"en": "Close", "hi": "बंद करें"}, "Accuracy": {"en": "Accuracy", "hi": "सटीकता"}, "रीफ़्रेश": {"en": "Refresh", "hi": "रीफ़्रेश"}, "पूरा नाम": {"en": "Full Name", "hi": "पूरा नाम"}, "कार्रवाई": {"en": "Action", "hi": "कार्रवाई"}, "सब चुनें": {"en": "Select All", "hi": "सब चुनें"}, "अंग्रेजी": {"en": "English", "hi": "अंग्रेजी"}, "आपका नाम": {"en": "Full Name", "hi": "आपका नाम"}, "लाइट थीम": {"en": "Light Mode", "hi": "लाइट थीम"}, "आलेख पाठ": {"en": "Text", "hi": "आलेख पाठ"}, "लाइफटाइम": {"en": "Lifetime Access", "hi": "लाइफटाइम"}, "उत्तीर्ण": {"en": "PASS", "hi": "उत्तीर्ण"}, "सुरक्षित": {"en": "SAVED", "hi": "सुरक्षित"}, "छूटा हुआ": {"en": "Missing", "hi": "छूटा हुआ"}, "अतिरिक्त": {"en": "Extra", "hi": "अतिरिक्त"}, "सही शब्द": {"en": "Correct Text", "hi": "सही शब्द"}, "गलत शब्द": {"en": "Wrong", "hi": "गलत शब्द"}, "Settings": {"en": "Settings", "hi": "सेटिंग्स"}, "Category": {"en": "Category", "hi": "श्रेणी"}, "🗑️ Clear": {"en": "🗑️ Clear", "hi": "🗑️ साफ़ करें"}, "✕ Cancel": {"en": "✕ Cancel", "hi": "✕ रद्द करें"}, "कुल शब्द": {"en": "Total Words", "hi": "कुल शब्द"}, "सूचनाएं": {"en": "Notifications", "hi": "सूचनाएं"}, "स्ट्रीक": {"en": "Streak", "hi": "स्ट्रीक"}, "औसत गति": {"en": "Average Speed", "hi": "औसत गति"}, "नेट गति": {"en": "Net Speed", "hi": "नेट गति"}, "Grade C": {"en": "Grade C", "hi": "हिंदी"}, "Grade D": {"en": "Grade D", "hi": "हिंदी"}, "गति पार": {"en": "50 WPM Speed", "hi": "गति पार"}, "पासवर्ड": {"en": "Password", "hi": "पासवर्ड"}, "टिप्पणी": {"en": "Admin Remarks", "hi": "टिप्पणी"}, "ओवरव्यू": {"en": "Overview", "hi": "ओवरव्यू"}, "यूज़रनेम": {"en": "Login ID", "hi": "यूज़रनेम"}, "यूनिकोड": {"en": "Mangal / Unicode", "hi": "यूनिकोड"}, "सामान्य": {"en": "UR", "hi": "सामान्य"}, "कुल समय": {"en": "Total Time", "hi": "कुल समय"}, "कुल अंक": {"en": "Total Points", "hi": "कुल अंक"}, "अंकड़ों": {"en": "word/figure", "hi": "अंकड़ों"}, "गतिविधि": {"en": "Activity", "hi": "गतिविधि"}, "कीबोर्ड": {"en": "Typing Mode", "hi": "कीबोर्ड"}, "टैगलाइन": {"en": "Tagline", "hi": "टैगलाइन"}, "निर्देश": {"en": "Instructions", "hi": "निर्देश"}, "समझ गया": {"en": "Got It", "hi": "समझ गया"}, "40 मिनट": {"en": "40 Mins", "hi": "40 मिनट"}, "40 Mins": {"en": "40 Mins", "hi": "40 मिनट"}, "30 मिनट": {"en": "30 Mins", "hi": "30 मिनट"}, "30 Mins": {"en": "30 Mins", "hi": "30 मिनट"}, "Go Back": {"en": "Go Back", "hi": "वापस जाएं"}, "लॉगआउट": {"en": "Logout", "hi": "लॉगआउट"}, "सीरियल": {"en": "Display Order", "hi": "सीरियल"}, "दिनांक": {"en": "Date", "hi": "दिनांक"}, "इस माह": {"en": "This Month", "hi": "इस माह"}, "सटीकता": {"en": "Accuracy", "hi": "सटीकता"}, "समाप्त": {"en": "Expired", "hi": "समाप्त"}, "संदर्भ": {"en": "Admin Note - Optional", "hi": "संदर्भ"}, "स्थिति": {"en": "Status", "hi": "स्थिति"}, "अयोग्य": {"en": "NOT QUALIFIED", "hi": "अयोग्य"}, "समझ गए": {"en": "Understood", "hi": "समझ गए"}, "अक्रिय": {"en": "Inactive", "hi": "अक्रिय"}, "शीर्षक": {"en": "Title", "hi": "शीर्षक"}, "असीमित": {"en": "Untimed Practice", "hi": "असीमित"}, "वर्तनी": {"en": "Spelling", "hi": "वर्तनी"}, "संपर्क": {"en": "Email / Phone", "hi": "संपर्क"}, "श्रेणी": {"en": "Category", "hi": "श्रेणी"}, "प्रगति": {"en": "Mastery Progress", "hi": "प्रगति"}, "सिक्के": {"en": "Coins", "hi": "सिक्के"}, "सक्रिय": {"en": "Active", "hi": "सक्रिय"}, "Logout": {"en": "Logout", "hi": "लॉगआउट"}, "Volume": {"en": "Volume", "hi": "आवाज़ स्तर"}, "Words:": {"en": "Words:", "hi": "शब्द:"}, "Chars:": {"en": "Chars:", "hi": "वर्ण:"}, "Cancel": {"en": "Cancel", "hi": "रद्द करें"}, "Streak": {"en": "Streak", "hi": "स्ट्रीक"}, "Filter": {"en": "Filter", "hi": "फिल्टर करें"}, "Medium": {"en": "Medium", "hi": "मध्यम"}, "योग्य": {"en": "QUALIFIED", "hi": "योग्य"}, "रोकें": {"en": "Stop", "hi": "रोकें"}, "छात्र": {"en": "Student", "hi": "छात्र"}, "हिंदी": {"en": "Hindi", "hi": "हिंदी"}, "मध्यम": {"en": "Medium", "hi": "मध्यम"}, "विवरण": {"en": "Detail", "hi": "विवरण"}, "स्पेस": {"en": "Space", "hi": "स्पेस"}, "वर्णी": {"en": "spelling", "hi": "वर्णी"}, "भेजें": {"en": "Send", "hi": "भेजें"}, "संदेश": {"en": "Message", "hi": "संदेश"}, "एक्शन": {"en": "Actions", "hi": "एक्शन"}, "पुरुष": {"en": "Madhur", "hi": "पुरुष"}, "महिला": {"en": "Swara", "hi": "महिला"}, "इमोजी": {"en": "Icon", "hi": "इमोजी"}, "दोनों": {"en": "Both", "hi": "दोनों"}, "आंशिक": {"en": "PARTIAL", "hi": "आंशिक"}, "शुद्ध": {"en": "Correct", "hi": "शुद्ध"}, "🚫 OFF": {"en": "🚫 OFF", "hi": "🚫 OFF (छूट)"}, "🔓 OFF": {"en": "🔓 OFF", "hi": "🔓 OFF"}, "शब्द:": {"en": "Words:", "hi": "शब्द:"}, "वर्ण:": {"en": "Chars:", "hi": "वर्ण:"}, "Time:": {"en": "Time:", "hi": "समय:"}, "Close": {"en": "Close", "hi": "स्वीकार है"}, "भाषा": {"en": "Language", "hi": "भाषा"}, "वापस": {"en": "Back", "hi": "वापस"}, "स्वर": {"en": "Voice", "hi": "स्वर"}, "सेवा": {"en": "Email & SMTP Settings", "hi": "सेवा"}, "ईमेल": {"en": "Email", "hi": "ईमेल"}, "शब्द": {"en": "Words", "hi": "शब्द"}, "वर्ण": {"en": "Chars", "hi": "वर्ण"}, "मंगल": {"en": "Mangal (Unicode)", "hi": "मंगल"}, "आईडी": {"en": "UPI ID", "hi": "आईडी"}, "स्लग": {"en": "Slug / Key", "hi": "स्लग"}, "कठिन": {"en": "Hard", "hi": "कठिन"}, "असफल": {"en": "NOT QUALIFIED", "hi": "असफल"}, "अथवा": {"en": "OR", "hi": "अथवा"}, "टाइप": {"en": "Transcription", "hi": "टाइप"}, "भारत": {"en": "India", "hi": "भारत"}, "चालू": {"en": "Allow Payouts", "hi": "चालू"}, "अवधि": {"en": "Seconds", "hi": "अवधि"}, "Dual": {"en": "Dual", "hi": "दोनों उपलब्ध"}, "सटीक": {"en": "Zero Error", "hi": "सटीक"}, "तिथि": {"en": "Date", "hi": "तिथि"}, "Back": {"en": "Back", "hi": "वापस"}, "समय:": {"en": "Time:", "hi": "समय:"}, "Easy": {"en": "Easy", "hi": "सरल"}, "Hard": {"en": "Hard", "hi": "कठिन"}, "WPM": {"en": "WPM", "hi": "सुपर स्पीड"}, "सफल": {"en": "Paid", "hi": "सफल"}, "गति": {"en": "Speed", "hi": "गति"}, "सरल": {"en": "Easy", "hi": "सरल"}, "सभी": {"en": "All", "hi": "सभी"}, "समय": {"en": "Time", "hi": "समय"}, "मोड": {"en": "Mode", "hi": "मोड"}, "नाम": {"en": "Name / Username", "hi": "नाम"}, "OFF": {"en": "OFF", "hi": "छूट"}, "रोल": {"en": "Role", "hi": "रोल"}, "आज": {"en": "Today", "hi": "आज"}, "Create Account & Start Practice": {"en": "Create Account & Start Practice", "hi": "खाता बनाएं और अभ्यास शुरू करें"}, "Create Free Account": {"en": "Create Free Account", "hi": "नया खाता बनाएं"}, "Create Account": {"en": "Create Account", "hi": "पंजीकरण करें"}, "Login": {"en": "Login", "hi": "लॉगिन करें"}, "पासवर्ड भूल गए?": {"en": "Forgot Password?", "hi": "पासवर्ड भूल गए?"}, "Forgot Password?": {"en": "Forgot Password?", "hi": "पासवर्ड भूल गए?"}, "कस्टम अभ्यास शुरू करें →": {"en": "Start Custom Practice →", "hi": "कस्टम अभ्यास शुरू करें →"}, "Start Custom Practice →": {"en": "Start Custom Practice →", "hi": "कस्टम अभ्यास शुरू करें →"}, "Start Custom Practice": {"en": "Start Custom Practice", "hi": "कस्टम अभ्यास शुरू करें"}, "Generate Steno Audio": {"en": "Generate Steno Audio", "hi": "स्टेनो ऑडियो तैयार करें"}, "मेरी क्लासेज में सेव करें": {"en": "Save to My Classes", "hi": "मेरी क्लासेज में सेव करें"}, "Save to My Classes": {"en": "Save to My Classes", "hi": "मेरी क्लासेज में सेव करें"}, "Extract Text from Photo (OCR)": {"en": "Extract Text from Photo (OCR)", "hi": "फोटो से आलेख निकालें"}, "फोटो अपलोड करें (OCR)": {"en": "Upload Photo (OCR)", "hi": "फोटो अपलोड करें (OCR)"}, "Upload Photo (OCR)": {"en": "Upload Photo (OCR)", "hi": "फोटो अपलोड करें (OCR)"}, "Exam Evaluation & Time Settings": {"en": "Exam Evaluation & Time Settings", "hi": "परीक्षा मूल्यांकन व समय सेटिंग्स"}, "Mangal Unicode": {"en": "Mangal Unicode", "hi": "मंगल यूनिकोड"}, "रेमिंगटन गेल": {"en": "Remington Gail", "hi": "रेमिंगटन गेल"}, "Remington Gail": {"en": "Remington Gail", "hi": "रेमिंगटन गेल"}, "इन्स्क्रिप्ट": {"en": "Inscript", "hi": "इन्स्क्रिप्ट"}, "Inscript": {"en": "Inscript", "hi": "इन्स्क्रिप्ट"}, "Clear Text": {"en": "Clear Text", "hi": "टेक्स्ट साफ़ करें"}, "Submit Practice": {"en": "Submit Practice", "hi": "उत्तर सबमिट करें"}, "Login Again on This Device": {"en": "Login Again on This Device", "hi": "इस डिवाइस पर पुनः लॉगिन करें"}, "Save Class": {"en": "Save Class", "hi": "सुरक्षित करें"}, "Understood": {"en": "Understood", "hi": "समझ गए"}, "संदेश भेजें →": {"en": "Send Message →", "hi": "संदेश भेजें →"}, "Send Message →": {"en": "Send Message →", "hi": "संदेश भेजें →"}, "Send Message": {"en": "Send Message", "hi": "संदेश भेजें"}, "Select Categories": {"en": "Select Categories", "hi": "डिक्टेशन पैकेज चुनें"}, "All-in-One Complete Pass": {"en": "All-in-One Complete Pass", "hi": "ऑल-इन-वन प्रो पास"}, "अथवा व्यक्तिगत श्रेणियां चुनें:": {"en": "Or Pick Individual Categories:", "hi": "अथवा व्यक्तिगत श्रेणियां चुनें:"}, "Or Pick Individual Categories:": {"en": "Or Pick Individual Categories:", "hi": "अथवा व्यक्तिगत श्रेणियां चुनें:"}, "Select All": {"en": "Select All", "hi": "सब चुनें"}, "कुल देय राशि:": {"en": "Total Amount:", "hi": "कुल देय राशि:"}, "Total Amount:": {"en": "Total Amount:", "hi": "कुल देय राशि:"}, "Terms & Conditions": {"en": "Terms & Conditions", "hi": "शर्त एवं नियम"}, "Privacy Policy": {"en": "Privacy Policy", "hi": "गोपनीयता नीति"}, "Refund & Cancellation": {"en": "Refund & Cancellation", "hi": "रिफंड एवं रद्दीकरण"}, "रिफंड नीति": {"en": "Refund Policy", "hi": "रिफंड नीति"}, "Refund Policy": {"en": "Refund Policy", "hi": "रिफंड नीति"}, "Contact & Support": {"en": "Contact & Support", "hi": "संपर्क एवं सहायता"}, "संपर्क करें": {"en": "Contact Us", "hi": "संपर्क करें"}, "Contact Us": {"en": "Contact Us", "hi": "संपर्क करें"}, "Student Helpdesk": {"en": "Student Helpdesk", "hi": "सहायता केंद्र"}, "Legal & Policies": {"en": "Legal & Policies", "hi": "कानूनी नीतियां"}, "अभ्यास जारी रखें →": {"en": "Continue Practice →", "hi": "अभ्यास जारी रखें →"}, "Continue Practice →": {"en": "Continue Practice →", "hi": "अभ्यास जारी रखें →"}, "अभ्यास जारी रखें": {"en": "Continue Practice", "hi": "अभ्यास जारी रखें"}, "Continue Practice": {"en": "Continue Practice", "hi": "अभ्यास जारी रखें"}, "English Shorthand": {"en": "English Shorthand", "hi": "अंग्रेजी आशुलिपि"}, "Hindi Shorthand": {"en": "Hindi Shorthand", "hi": "हिंदी आशुलिपि"}, "Student": {"en": "Student", "hi": "विद्यार्थी"}, "एडमिन": {"en": "Admin", "hi": "एडमिन"}, "Admin": {"en": "Admin", "hi": "एडमिन"}, "सुरक्षित एडमिन लॉगिन": {"en": "Secure Admin Login", "hi": "सुरक्षित एडमिन लॉगिन"}, "Secure Admin Login": {"en": "Secure Admin Login", "hi": "सुरक्षित एडमिन लॉगिन"}, "एडमिन कंसोल खोलें →": {"en": "Open Admin Console →", "hi": "एडमिन कंसोल खोलें →"}, "Open Admin Console →": {"en": "Open Admin Console →", "hi": "एडमिन कंसोल खोलें →"}, "Open Admin Console": {"en": "Open Admin Console", "hi": "एडमिन कंसोल खोलें"}, "Date": {"en": "Date", "hi": "दिनांक"}, "Errors": {"en": "Errors", "hi": "त्रुटियां"}, "Time": {"en": "Time", "hi": "समय"}, "Mode": {"en": "Mode", "hi": "मोड"}, "Action": {"en": "Action", "hi": "कार्रवाई"}, "Total Points": {"en": "Total Points", "hi": "कुल अंक"}, "Speed": {"en": "Speed", "hi": "स्पीड"}, "Average Net Speed": {"en": "Average Net Speed", "hi": "औसत शुद्ध गति"}, "Best Record": {"en": "Best Record", "hi": "सर्वश्रेष्ठ रिकॉर्ड"}, "Weak Words Diary": {"en": "Weak Words Diary", "hi": "कमजोर शब्द डायरी"}, "Official Exam Standards": {"en": "Official Exam Standards", "hi": "आधिकारिक मूल्यांकन मानक"}, "Recent Test Scorecards": {"en": "Recent Test Scorecards", "hi": "हालिया टेस्ट स्कोरकार्ड"}, "Steno Ranking Leaderboard": {"en": "Steno Ranking Leaderboard", "hi": "स्टेनो रैंकिंग लीडरबोर्ड"}, "My Bookmarked Dictations": {"en": "My Bookmarked Dictations", "hi": "मेरे बुकमार्क किए गए आलेख"}, "Notifications & Alerts": {"en": "Notifications & Alerts", "hi": "सूचनाएं व अलर्ट"}, "Hindi Typing Mode": {"en": "Hindi Typing Mode", "hi": "हिंदी टाइपिंग मोड"}, "कृति देव 010 / रेमिंगटन विशेष कोड्स": {"en": "Kruti Dev 010 / Remington Special Codes", "hi": "कृति देव 010 / रेमिंगटन विशेष कोड्स"}, "Kruti Dev 010 / Remington Special Codes": {"en": "Kruti Dev 010 / Remington Special Codes", "hi": "कृति देव 010 / रेमिंगटन विशेष कोड्स"}, "डिक्टेशन का शीर्षक / नाम": {"en": "Dictation Title / Name", "hi": "डिक्टेशन का शीर्षक / नाम"}, "Dictation Title / Name": {"en": "Dictation Title / Name", "hi": "डिक्टेशन का शीर्षक / नाम"}, "Student Login": {"en": "Student Login", "hi": "विद्यार्थी लॉगिन"}, "AI स्टेनो डिक्टेशन": {"en": "AI Steno Dictation", "hi": "AI स्टेनो डिक्टेशन"}, "AI Steno Dictation": {"en": "AI Steno Dictation", "hi": "AI स्टेनो डिक्टेशन"}, "पुरुष आवाज़ (मधुर - गंभीर व स्पष्ट)": {"en": "Male Voice (Madhur - Deep & Clear)", "hi": "पुरुष आवाज़ (मधुर - गंभीर व स्पष्ट)"}, "Male Voice (Madhur - Deep & Clear)": {"en": "Male Voice (Madhur - Deep & Clear)", "hi": "पुरुष आवाज़ (मधुर - गंभीर व स्पष्ट)"}, "महिला आवाज़ (स्वरा - तीक्ष्ण व स्पष्ट)": {"en": "Female Voice (Swara - Sharp & Clear)", "hi": "महिला आवाज़ (स्वरा - तीक्ष्ण व स्पष्ट)"}, "Female Voice (Swara - Sharp & Clear)": {"en": "Female Voice (Swara - Sharp & Clear)", "hi": "महिला आवाज़ (स्वरा - तीक्ष्ण व स्पष्ट)"}, "पुरुष आवाज़": {"en": "Male Voice", "hi": "पुरुष आवाज़"}, "Male Voice": {"en": "Male Voice", "hi": "पुरुष आवाज़"}, "महिला आवाज़": {"en": "Female Voice", "hi": "महिला आवाज़"}, "Female Voice": {"en": "Female Voice", "hi": "महिला आवाज़"}, "मधुर": {"en": "Madhur", "hi": "मधुर"}, "Madhur": {"en": "Madhur", "hi": "मधुर"}, "स्वरा": {"en": "Swara", "hi": "स्वरा"}, "Swara": {"en": "Swara", "hi": "स्वरा"}, "होम": {"en": "Home", "hi": "होम"}, "Home": {"en": "Home", "hi": "होम"}, "कक्षाएं": {"en": "Classes", "hi": "कक्षाएं"}, "Classes": {"en": "Classes", "hi": "कक्षाएं"}, "अभ्यास": {"en": "Practice", "hi": "अभ्यास"}, "Practice": {"en": "Practice", "hi": "अभ्यास"}, "इतिहास": {"en": "History", "hi": "इतिहास"}, "History": {"en": "History", "hi": "इतिहास"}, "प्रोफ़ाइल": {"en": "Profile", "hi": "प्रोफ़ाइल"}, "Profile": {"en": "Profile", "hi": "प्रोफ़ाइल"}, "🔒 परीक्षा मोड: चालू": {"en": "🔒 Exam Mode: ON", "hi": "🔒 परीक्षा मोड: चालू"}, "🔒 परीक्षा मोड: बंद": {"en": "🔒 Exam Mode: OFF", "hi": "🔒 परीक्षा मोड: बंद"}, "🔓 परीक्षा मोड: बंद": {"en": "🔓 Exam Mode: OFF", "hi": "🔓 परीक्षा मोड: बंद"}, "🔓 Exam Mode: OFF": {"en": "🔓 Exam Mode: OFF", "hi": "🔓 परीक्षा मोड: बंद"}, "⌨️ कीबोर्ड: चालू": {"en": "⌨️ Keyboard: ON", "hi": "⌨️ कीबोर्ड: चालू"}, "⌨️ कीबोर्ड: बंद": {"en": "⌨️ Keyboard: OFF", "hi": "⌨️ कीबोर्ड: बंद"}, "🔒 बैकस्पेस: बंद": {"en": "🔒 Backspace: OFF", "hi": "🔒 बैकस्पेस: बंद"}, "🔓 बैकस्पेस: चालू": {"en": "🔓 Backspace: ON", "hi": "🔓 बैकस्पेस: चालू"}, "⌨️ OTG: चालू": {"en": "⌨️ OTG: ON", "hi": "⌨️ OTG: चालू"}, "⌨️ OTG: बंद": {"en": "⌨️ OTG: OFF", "hi": "⌨️ OTG: बंद"}, "✕ Normal Screen": {"en": "✕ Normal Screen", "hi": "✕ सामान्य स्क्रीन"}, "Exit Exam Hall Mode": {"en": "Exit Exam Hall Mode", "hi": "परीक्षा हॉल मोड बंद करें और बाहर निकलें"}, "1. 2 फ्री कक्षाओं का निःशुल्क ट्रायल": {"en": "1. 2 Free Demo Classes Trial", "hi": "1. 2 फ्री कक्षाओं का निःशुल्क ट्रायल"}, "1. 2 Free Demo Classes Trial": {"en": "1. 2 Free Demo Classes Trial", "hi": "1. 2 फ्री कक्षाओं का निःशुल्क ट्रायल"}, "2. उपयोगकर्ता खाता एवं एकल-डिवाइस नियम": {"en": "2. User Account & Single-Device Policy", "hi": "2. उपयोगकर्ता खाता एवं एकल-डिवाइस नियम"}, "2. User Account & Single-Device Policy": {"en": "2. User Account & Single-Device Policy", "hi": "2. उपयोगकर्ता खाता एवं एकल-डिवाइस नियम"}, "4. निषिद्ध आचरण": {"en": "4. Prohibited Conduct", "hi": "4. निषिद्ध आचरण"}, "4. Prohibited Conduct": {"en": "4. Prohibited Conduct", "hi": "4. निषिद्ध आचरण"}, "5. सरकारी संबंध का अस्वीकरण": {"en": "5. Government Relationship Disclaimer", "hi": "5. सरकारी संबंध का अस्वीकरण"}, "5. Government Relationship Disclaimer": {"en": "5. Government Relationship Disclaimer", "hi": "5. सरकारी संबंध का अस्वीकरण"}, "6. लागू कानून एवं क्षेत्राधिकार": {"en": "6. Governing Law & Jurisdiction", "hi": "6. लागू कानून एवं क्षेत्राधिकार"}, "6. Governing Law & Jurisdiction": {"en": "6. Governing Law & Jurisdiction", "hi": "6. लागू कानून एवं क्षेत्राधिकार"}, "2. भुगतान सुरक्षा एवं पेमेंट गेटवे": {"en": "2. Payment Security & SSL Encryption", "hi": "2. भुगतान सुरक्षा एवं पेमेंट गेटवे"}, "2. Payment Security & SSL Encryption": {"en": "2. Payment Security & SSL Encryption", "hi": "2. भुगतान सुरक्षा एवं पेमेंट गेटवे"}, "3. डेटा का उपयोग एवं गोपनीयता": {"en": "3. Data Usage & Privacy Protection", "hi": "3. डेटा का उपयोग एवं गोपनीयता"}, "3. Data Usage & Privacy Protection": {"en": "3. Data Usage & Privacy Protection", "hi": "3. डेटा का उपयोग एवं गोपनीयता"}, "4. कुकीज़ एवं लोकल सेशन": {"en": "4. Cookies & Local Session", "hi": "4. कुकीज़ एवं लोकल सेशन"}, "4. Cookies & Local Session": {"en": "4. Cookies & Local Session", "hi": "4. कुकीज़ एवं लोकल सेशन"}, "5. उपयोगकर्ता अधिकार एवं डेटा विलोपन": {"en": "5. User Rights & Data Deletion", "hi": "5. उपयोगकर्ता अधिकार एवं डेटा विलोपन"}, "5. User Rights & Data Deletion": {"en": "5. User Rights & Data Deletion", "hi": "5. उपयोगकर्ता अधिकार एवं डेटा विलोपन"}, "2. 7-दिवसीय रिफंड गारंटी": {"en": "2. 7-Day Refund Guarantee", "hi": "2. 7-दिवसीय रिफंड गारंटी"}, "2. 7-Day Refund Guarantee": {"en": "2. 7-Day Refund Guarantee", "hi": "2. 7-दिवसीय रिफंड गारंटी"}, "3. रिफंड अनुरोध कैसे दर्ज करें?": {"en": "3. How to Request a Refund?", "hi": "3. रिफंड अनुरोध कैसे दर्ज करें?"}, "3. How to Request a Refund?": {"en": "3. How to Request a Refund?", "hi": "3. रिफंड अनुरोध कैसे दर्ज करें?"}, "4. रिफंड निपटान समयसीमा": {"en": "4. Refund Settlement Timeline", "hi": "4. रिफंड निपटान समयसीमा"}, "4. Refund Settlement Timeline": {"en": "4. Refund Settlement Timeline", "hi": "4. रिफंड निपटान समयसीमा"}, "5. गैर-रिफंडेबल स्थितियां": {"en": "5. Non-Refundable Scenarios", "hi": "5. गैर-रिफंडेबल स्थितियां"}, "5. Non-Refundable Scenarios": {"en": "5. Non-Refundable Scenarios", "hi": "5. गैर-रिफंडेबल स्थितियां"}, "Reward Points Earning Rules": {"en": "Reward Points Earning Rules", "hi": "रिवॉर्ड अंक अर्जन नियम"}, "मोबाइल नंबर, ईमेल, या छात्र आईडी": {"en": "Mobile Number, Email, or Student ID", "hi": "मोबाइल नंबर, ईमेल, या छात्र आईडी"}, "Mobile Number, Email, or Student ID": {"en": "Mobile Number, Email, or Student ID", "hi": "मोबाइल नंबर, ईमेल, या छात्र आईडी"}, "पासवर्ड:": {"en": "Password:", "hi": "पासवर्ड:"}, "Password:": {"en": "Password:", "hi": "पासवर्ड:"}, "नया पासवर्ड:": {"en": "New Password:", "hi": "नया पासवर्ड:"}, "New Password:": {"en": "New Password:", "hi": "नया पासवर्ड:"}, "पासवर्ड की पुष्टि:": {"en": "Confirm Password:", "hi": "पासवर्ड की पुष्टि:"}, "Confirm Password:": {"en": "Confirm Password:", "hi": "पासवर्ड की पुष्टि:"}, "यूज़रनेम:": {"en": "Username:", "hi": "यूज़रनेम:"}, "Username / Login ID:": {"en": "Username / Login ID:", "hi": "यूज़रनेम:"}, "छात्र रोल कोड:": {"en": "Student Roll Code:", "hi": "छात्र रोल कोड:"}, "Student Roll Code:": {"en": "Student Roll Code:", "hi": "छात्र रोल कोड:"}, "Steno Outline Photo": {"en": "Steno Outline Photo", "hi": "स्टेनो आउटलाइन फ़ोटो"}, "Steno Outline & Notes": {"en": "Steno Outline & Notes", "hi": "स्टेनो आउटलाइन व नोट्स"}, "Working Days": {"en": "Working Days", "hi": "कार्यदिवस"}, "दोहरा भुगतान": {"en": "Duplicate Payment", "hi": "दोहरा भुगतान"}, "Duplicate Payment": {"en": "Duplicate Payment", "hi": "दोहरा भुगतान"}, "पेड सब्सक्रिप्शन नियम:": {"en": "Paid Subscription Policy:", "hi": "पेड सब्सक्रिप्शन नियम:"}, "Paid Subscription Policy:": {"en": "Paid Subscription Policy:", "hi": "पेड सब्सक्रिप्शन नियम:"}, "इस डिवाइस का सत्र समाप्त": {"en": "Session expired on this device", "hi": "इस डिवाइस का सत्र समाप्त"}, "Session expired on this device": {"en": "Session expired on this device", "hi": "इस डिवाइस का सत्र समाप्त"}, "सदस्यता तुरंत सक्रिय": {"en": "Membership instantly activated", "hi": "सदस्यता तुरंत सक्रिय"}, "Membership instantly activated": {"en": "Membership instantly activated", "hi": "सदस्यता तुरंत सक्रिय"}, "गलतियों का विस्तृत विश्लेषण": {"en": "Detailed mistake breakdown", "hi": "गलतियों का विस्तृत विश्लेषण"}, "Detailed mistake breakdown": {"en": "Detailed mistake breakdown", "hi": "गलतियों का विस्तृत विश्लेषण"}, "पूर्ण गलती:": {"en": "Full Mistake:", "hi": "पूर्ण गलती:"}, "Full Mistake:": {"en": "Full Mistake:", "hi": "पूर्ण गलती:"}, "अर्ध गलती:": {"en": "Half Mistake:", "hi": "अर्ध गलती:"}, "Half Mistake:": {"en": "Half Mistake:", "hi": "अर्ध गलती:"}, "छूट शब्द (पूर्ण गलती)": {"en": "Omitted Words (Full Mistake)", "hi": "छूट शब्द (पूर्ण गलती)"}, "Omitted Words (Full Mistake)": {"en": "Omitted Words (Full Mistake)", "hi": "छूट शब्द (पूर्ण गलती)"}, "मात्रा/वर्तनी (अर्ध गलती)": {"en": "Matra / Spelling (Half Mistake)", "hi": "मात्रा/वर्तनी (अर्ध गलती)"}, "Matra / Spelling (Half Mistake)": {"en": "Matra / Spelling (Half Mistake)", "hi": "मात्रा/वर्तनी (अर्ध गलती)"}, "प्रोग्रेसिव वेब ऐप": {"en": "Progressive Web App (PWA)", "hi": "प्रोग्रेसिव वेब ऐप"}, "Progressive Web App (PWA)": {"en": "Progressive Web App (PWA)", "hi": "प्रोग्रेसिव वेब ऐप"}, "आशुलिपि व टंकण": {"en": "Shorthand & Typing", "hi": "आशुलिपि व टंकण"}, "Shorthand & Typing": {"en": "Shorthand & Typing", "hi": "आशुलिपि व टंकण"}, "टाइपिंग गति (शब्द/मिनट)": {"en": "Typing Speed (WPM)", "hi": "टाइपिंग गति (शब्द/मिनट)"}, "Typing Speed (WPM)": {"en": "Typing Speed (WPM)", "hi": "टाइपिंग गति (शब्द/मिनट)"}, "गति (शुद्ध शब्द/मिनट)": {"en": "Net Typing Speed (WPM)", "hi": "गति (शुद्ध शब्द/मिनट)"}, "Net Typing Speed (WPM)": {"en": "Net Typing Speed (WPM)", "hi": "गति (शुद्ध शब्द/मिनट)"}, "गति (शब्द/मिनट)": {"en": "Speed (WPM)", "hi": "गति (शब्द/मिनट)"}, "Speed (WPM)": {"en": "Speed (WPM)", "hi": "गति (शब्द/मिनट)"}, "रामधारी गुप्ता खंड 1": {"en": "Ramdhari Gupta Khand 1", "hi": "रामधारी गुप्ता खंड 1"}, "Ramdhari Gupta Khand 1": {"en": "Ramdhari Gupta Khand 1", "hi": "रामधारी गुप्ता खंड 1"}, "रामधारी गुप्ता खंड 2": {"en": "Ramdhari Gupta Khand 2", "hi": "रामधारी गुप्ता खंड 2"}, "Ramdhari Gupta Khand 2": {"en": "Ramdhari Gupta Khand 2", "hi": "रामधारी गुप्ता खंड 2"}, "आनंद मासिक पत्रिका": {"en": "Anand Monthly Magazine", "hi": "आनंद मासिक पत्रिका"}, "Anand Monthly Magazine": {"en": "Anand Monthly Magazine", "hi": "आनंद मासिक पत्रिका"}, "हर्ष स्पेशल डिक्टेशन्स": {"en": "Harsh Special Dictations", "hi": "हर्ष स्पेशल डिक्टेशन्स"}, "Harsh Special Dictations": {"en": "Harsh Special Dictations", "hi": "हर्ष स्पेशल डिक्टेशन्स"}, "कोर्ट / विधिक डिक्टेशन्स": {"en": "Court / Legal Dictations", "hi": "कोर्ट / विधिक डिक्टेशन्स"}, "Court / Legal Dictations": {"en": "Court / Legal Dictations", "hi": "कोर्ट / विधिक डिक्टेशन्स"}, "संपादकीय डिक्टेशन्स": {"en": "Editorial Dictations", "hi": "संपादकीय डिक्टेशन्स"}, "Editorial Dictations": {"en": "Editorial Dictations", "hi": "संपादकीय डिक्टेशन्स"}, "80 शब्द प्रति मिनट": {"en": "80 Words Per Minute", "hi": "80 शब्द प्रति मिनट"}, "80 Words Per Minute": {"en": "80 Words Per Minute", "hi": "80 शब्द प्रति मिनट"}, "100 शब्द प्रति मिनट": {"en": "100 Words Per Minute", "hi": "100 शब्द प्रति मिनट"}, "100 Words Per Minute": {"en": "100 Words Per Minute", "hi": "100 शब्द प्रति मिनट"}, "90 शब्द/मिनट (मानक ऑडियो)": {"en": "90 WPM (Standard Audio)", "hi": "90 शब्द/मिनट (मानक ऑडियो)"}, "90 WPM (Standard Audio)": {"en": "90 WPM (Standard Audio)", "hi": "90 शब्द/मिनट (मानक ऑडियो)"}, "80 शब्द/मिनट (मानक)": {"en": "80 WPM (Standard)", "hi": "80 शब्द/मिनट (मानक)"}, "80 WPM (Standard)": {"en": "80 WPM (Standard)", "hi": "80 शब्द/मिनट (मानक)"}, "60 शब्द/मिनट (सरल)": {"en": "60 WPM (Easy)", "hi": "60 शब्द/मिनट (सरल)"}, "60 WPM (Easy)": {"en": "60 WPM (Easy)", "hi": "60 शब्द/मिनट (सरल)"}, "100 शब्द/मिनट (ग्रेड सी)": {"en": "100 WPM (Grade C)", "hi": "100 शब्द/मिनट (ग्रेड सी)"}, "100 WPM (Grade C)": {"en": "100 WPM (Grade C)", "hi": "100 शब्द/मिनट (ग्रेड सी)"}, "120 शब्द/मिनट (उच्च गति)": {"en": "120 WPM (High Speed)", "hi": "120 शब्द/मिनट (उच्च गति)"}, "120 WPM (High Speed)": {"en": "120 WPM (High Speed)", "hi": "120 शब्द/मिनट (उच्च गति)"}, "⚡ रिपोर्टर (140-160 शब्द/मिनट)": {"en": "⚡ Reporter (140-160 WPM)", "hi": "⚡ रिपोर्टर (140-160 शब्द/मिनट)"}, "⚡ Reporter (140-160 WPM)": {"en": "⚡ Reporter (140-160 WPM)", "hi": "⚡ रिपोर्टर (140-160 शब्द/मिनट)"}, "📋 SSC स्टेनो नियम": {"en": "📋 SSC Steno Rules", "hi": "📋 SSC स्टेनो नियम"}, "📋 SSC Steno Rules": {"en": "📋 SSC Steno Rules", "hi": "📋 SSC स्टेनो नियम"}, "🏛️ UPSSSC नियम 2026": {"en": "🏛️ UPSSSC Rules 2026", "hi": "🏛️ UPSSSC नियम 2026"}, "🏛️ UPSSSC Rules 2026": {"en": "🏛️ UPSSSC Rules 2026", "hi": "🏛️ UPSSSC नियम 2026"}, "⏩ Start Immediately": {"en": "⏩ Start Immediately", "hi": "⏩ सीधे शुरू करें"}, "Unlock Premium Dictations": {"en": "Unlock Premium Dictations", "hi": "प्रीमियम डिक्टेशन अनलॉक करें"}, "यह डिक्टेशन StenoMaster Pro सदस्यों के लिए है।": {"en": "This dictation is exclusively for StenoMaster Pro members.", "hi": "यह डिक्टेशन StenoMaster Pro सदस्यों के लिए है।"}, "This dictation is exclusively for StenoMaster Pro members.": {"en": "This dictation is exclusively for StenoMaster Pro members.", "hi": "यह डिक्टेशन StenoMaster Pro सदस्यों के लिए है।"}, "Maybe Later": {"en": "Maybe Later", "hi": "बाद में देखें"}, "Yes, Submit Test": {"en": "Yes, Submit Test", "hi": "हां, सबमिट करें"}, "🚀 उत्तर सबमिट करें": {"en": "🚀 Submit Test", "hi": "🚀 उत्तर सबमिट करें"}, "🚀 पहला टेस्ट शुरू करें": {"en": "🚀 Start First Test", "hi": "🚀 पहला टेस्ट शुरू करें"}, "🚀 Start First Test": {"en": "🚀 Start First Test", "hi": "🚀 पहला टेस्ट शुरू करें"}, "पहला टेस्ट शुरू करें": {"en": "Start First Test", "hi": "पहला टेस्ट शुरू करें"}, "Start First Test": {"en": "Start First Test", "hi": "पहला टेस्ट शुरू करें"}, "🗑️ टेक्स्ट साफ़ करें": {"en": "🗑️ Clear Text", "hi": "🗑️ टेक्स्ट साफ़ करें"}, "🗑️ Clear Text": {"en": "🗑️ Clear Text", "hi": "🗑️ टेक्स्ट साफ़ करें"}, "🔑 इस डिवाइस पर पुनः लॉगिन करें": {"en": "🔑 Login Again on This Device", "hi": "🔑 इस डिवाइस पर पुनः लॉगिन करें"}, "🔑 Login Again on This Device": {"en": "🔑 Login Again on This Device", "hi": "🔑 इस डिवाइस पर पुनः लॉगिन करें"}, "📺 फुल-स्क्रीन करें और परीक्षा जारी रखें →": {"en": "📺 Go Fullscreen & Continue Test →", "hi": "📺 फुल-स्क्रीन करें और परीक्षा जारी रखें →"}, "📺 Go Fullscreen & Continue Test →": {"en": "📺 Go Fullscreen & Continue Test →", "hi": "📺 फुल-स्क्रीन करें और परीक्षा जारी रखें →"}, "Go Fullscreen & Continue Test →": {"en": "Go Fullscreen & Continue Test →", "hi": "फुल-स्क्रीन करें और परीक्षा जारी रखें →"}, "✕ परीक्षा मोड बंद करें": {"en": "✕ Exit Exam Mode", "hi": "✕ परीक्षा मोड बंद करें"}, "✕ Exit Exam Mode": {"en": "✕ Exit Exam Mode", "hi": "✕ परीक्षा मोड बंद करें"}, "✕ साफ़ करें": {"en": "✕ Clear", "hi": "✕ साफ़ करें"}, "✕ Clear": {"en": "✕ Clear", "hi": "✕ साफ़ करें"}, "साफ़ करें": {"en": "Clear", "hi": "साफ़ करें"}, "Clear": {"en": "Clear", "hi": "साफ़ करें"}, "🎁 फ्री डेमो (2)": {"en": "🎁 Free Demo (2)", "hi": "🎁 फ्री डेमो (2)"}, "🎁 Free Demo (2)": {"en": "🎁 Free Demo (2)", "hi": "🎁 फ्री डेमो (2)"}, "🎁 2 फ्री डेमो टेस्ट": {"en": "🎁 2 Free Demo Tests", "hi": "🎁 2 फ्री डेमो टेस्ट"}, "🎁 2 Free Demo Tests": {"en": "🎁 2 Free Demo Tests", "hi": "🎁 2 फ्री डेमो टेस्ट"}, "🎁 4 फ्री डेमो टेस्ट": {"en": "🎁 4 Free Demo Tests", "hi": "🎁 4 फ्री डेमो टेस्ट"}, "🎁 4 Free Demo Tests": {"en": "🎁 4 Free Demo Tests", "hi": "🎁 4 फ्री डेमो टेस्ट"}, "⚡ ₹49 में खरीदें": {"en": "⚡ Buy for ₹49", "hi": "⚡ ₹49 में खरीदें"}, "⚡ Buy for ₹49": {"en": "⚡ Buy for ₹49", "hi": "⚡ ₹49 में खरीदें"}, "₹49 में खरीदें": {"en": "Buy for ₹49", "hi": "₹49 में खरीदें"}, "Buy for ₹49": {"en": "Buy for ₹49", "hi": "₹49 में खरीदें"}, "⚡ सभी प्लान्स देखें व अनलॉक करें →": {"en": "⚡ View All Plans & Unlock →", "hi": "⚡ सभी प्लान्स देखें व अनलॉक करें →"}, "⚡ View All Plans & Unlock →": {"en": "⚡ View All Plans & Unlock →", "hi": "⚡ सभी प्लान्स देखें व अनलॉक करें →"}, "सभी प्लान्स देखें व अनलॉक करें →": {"en": "View All Plans & Unlock →", "hi": "सभी प्लान्स देखें व अनलॉक करें →"}, "View All Plans & Unlock →": {"en": "View All Plans & Unlock →", "hi": "सभी प्लान्स देखें व अनलॉक करें →"}, "🎯 कस्टम अभ्यास शुरू करें →": {"en": "🎯 Start Custom Practice →", "hi": "🎯 कस्टम अभ्यास शुरू करें →"}, "🎯 Start Custom Practice →": {"en": "🎯 Start Custom Practice →", "hi": "🎯 कस्टम अभ्यास शुरू करें →"}, "🎯 अभ्यास करें": {"en": "🎯 Practice Now", "hi": "🎯 अभ्यास करें"}, "🎯 Practice Now": {"en": "🎯 Practice Now", "hi": "🎯 अभ्यास करें"}, "अभ्यास करें": {"en": "Practice Now", "hi": "अभ्यास करें"}, "Practice Now": {"en": "Practice Now", "hi": "अभ्यास करें"}, "✍️ नोटबुक से टाइपिंग शुरू करें": {"en": "✍️ Start Typing from Notebook", "hi": "✍️ नोटबुक से टाइपिंग शुरू करें"}, "✍️ Start Typing from Notebook": {"en": "✍️ Start Typing from Notebook", "hi": "✍️ नोटबुक से टाइपिंग शुरू करें"}, "नोटबुक से टाइपिंग शुरू करें": {"en": "Start Typing from Notebook", "hi": "नोटबुक से टाइपिंग शुरू करें"}, "Start Typing from Notebook": {"en": "Start Typing from Notebook", "hi": "नोटबुक से टाइपिंग शुरू करें"}, "📁 डिवाइस से ऑडियो": {"en": "📁 Audio from Device", "hi": "📁 डिवाइस से ऑडियो"}, "📁 Audio from Device": {"en": "📁 Audio from Device", "hi": "📁 डिवाइस से ऑडियो"}, "डिवाइस से ऑडियो": {"en": "Audio from Device", "hi": "डिवाइस से ऑडियो"}, "Audio from Device": {"en": "Audio from Device", "hi": "डिवाइस से ऑडियो"}, "📷 फोटो से आलेख निकालें": {"en": "📷 Extract Text from Photo", "hi": "📷 फोटो से आलेख निकालें"}, "📷 Extract Text from Photo": {"en": "📷 Extract Text from Photo", "hi": "📷 फोटो से आलेख निकालें"}, "Extract Text from Photo": {"en": "Extract Text from Photo", "hi": "फोटो से आलेख निकालें"}, "🔍 फोटो स्कैन हो रही है...": {"en": "🔍 Scanning Photo...", "hi": "🔍 फोटो स्कैन हो रही है..."}, "🔍 Scanning Photo...": {"en": "🔍 Scanning Photo...", "hi": "🔍 फोटो स्कैन हो रही है..."}, "फोटो स्कैन हो रही है...": {"en": "Scanning Photo...", "hi": "फोटो स्कैन हो रही है..."}, "Scanning Photo...": {"en": "Scanning Photo...", "hi": "फोटो स्कैन हो रही है..."}, "📘 रामधारी खंड 1": {"en": "📘 Ramdhari Khand 1", "hi": "📘 रामधारी खंड 1"}, "📘 Ramdhari Khand 1": {"en": "📘 Ramdhari Khand 1", "hi": "📘 रामधारी खंड 1"}, "📗 रामधारी खंड 2": {"en": "📗 Ramdhari Khand 2", "hi": "📗 रामधारी खंड 2"}, "📗 Ramdhari Khand 2": {"en": "📗 Ramdhari Khand 2", "hi": "📗 रामधारी खंड 2"}, "📰 दैनिक संपादकीय": {"en": "📰 Daily Editorial", "hi": "📰 दैनिक संपादकीय"}, "📰 Daily Editorial": {"en": "📰 Daily Editorial", "hi": "📰 दैनिक संपादकीय"}, "दैनिक संपादकीय": {"en": "Daily Editorial", "hi": "दैनिक संपादकीय"}, "Daily Editorial": {"en": "Daily Editorial", "hi": "दैनिक संपादकीय"}, "🎧 हिंदी डिक्टेशन": {"en": "🎧 Hindi Dictation", "hi": "🎧 हिंदी डिक्टेशन"}, "🎧 Hindi Dictation": {"en": "🎧 Hindi Dictation", "hi": "🎧 हिंदी डिक्टेशन"}, "हिंदी डिक्टेशन": {"en": "Hindi Dictation", "hi": "हिंदी डिक्टेशन"}, "Hindi Dictation": {"en": "Hindi Dictation", "hi": "हिंदी डिक्टेशन"}, "🎙️ सेल्फ प्रैक्टिस": {"en": "🎙️ Self Practice", "hi": "🎙️ सेल्फ प्रैक्टिस"}, "🎙️ Self Practice": {"en": "🎙️ Self Practice", "hi": "🎙️ सेल्फ प्रैक्टिस"}, "🎙️ AI स्टेनो डिक्टेशन": {"en": "🎙️ AI Steno Dictation", "hi": "🎙️ AI स्टेनो डिक्टेशन"}, "🎙️ AI Steno Dictation": {"en": "🎙️ AI Steno Dictation", "hi": "🎙️ AI स्टेनो डिक्टेशन"}, "🅰️ हिंदी आशुलिपि": {"en": "🅰️ Hindi Shorthand", "hi": "🅰️ हिंदी आशुलिपि"}, "🅰️ Hindi Shorthand": {"en": "🅰️ Hindi Shorthand", "hi": "🅰️ हिंदी आशुलिपि"}, "🔤 अंग्रेजी आशुलिपि": {"en": "🔤 English Shorthand", "hi": "🔤 अंग्रेजी आशुलिपि"}, "🔤 English Shorthand": {"en": "🔤 English Shorthand", "hi": "🔤 अंग्रेजी आशुलिपि"}, "CONTINUE PRACTICE • जारी रखें ▶": {"en": "CONTINUE PRACTICE • Resume ▶", "hi": "CONTINUE PRACTICE • जारी रखें ▶"}, "CONTINUE PRACTICE • Resume ▶": {"en": "CONTINUE PRACTICE • Resume ▶", "hi": "CONTINUE PRACTICE • जारी रखें ▶"}, "जारी रखें ▶": {"en": "Resume ▶", "hi": "जारी रखें ▶"}, "Resume ▶": {"en": "Resume ▶", "hi": "जारी रखें ▶"}, "Google से 1-क्लिक जारी रखें": {"en": "Continue with Google (1-Click)", "hi": "Google से 1-क्लिक जारी रखें"}, "Continue with Google (1-Click)": {"en": "Continue with Google (1-Click)", "hi": "Google से 1-क्लिक जारी रखें"}, "OTP प्राप्त करें": {"en": "Get OTP", "hi": "OTP प्राप्त करें"}, "Get OTP": {"en": "Get OTP", "hi": "OTP प्राप्त करें"}, "🔄 पुनः OTP भेजें": {"en": "🔄 Resend OTP", "hi": "🔄 पुनः OTP भेजें"}, "🔄 Resend OTP": {"en": "🔄 Resend OTP", "hi": "🔄 पुनः OTP भेजें"}, "पुनः OTP भेजें": {"en": "Resend OTP", "hi": "पुनः OTP भेजें"}, "Resend OTP": {"en": "Resend OTP", "hi": "पुनः OTP भेजें"}, "Email OTP सत्यापन": {"en": "Email OTP Verification", "hi": "Email OTP सत्यापन"}, "Email OTP Verification": {"en": "Email OTP Verification", "hi": "Email OTP सत्यापन"}, "15,000+ छात्र अभ्यासशील": {"en": "15,000+ Active Students", "hi": "15,000+ छात्र अभ्यासशील"}, "15,000+ Active Students": {"en": "15,000+ Active Students", "hi": "15,000+ छात्र अभ्यासशील"}, "100% कोर्ट व SSC आधिकारिक ओरिएंटेड": {"en": "100% Court & SSC Official Oriented", "hi": "100% कोर्ट व SSC आधिकारिक ओरिएंटेड"}, "100% Court & SSC Official Oriented": {"en": "100% Court & SSC Official Oriented", "hi": "100% कोर्ट व SSC आधिकारिक ओरिएंटेड"}, "Smart AI Shorthand Engine • सटीक सरकारी त्रुटि मूल्यांकन": {"en": "Smart AI Shorthand Engine • Exact Exam Error Evaluation", "hi": "Smart AI Shorthand Engine • सटीक सरकारी त्रुटि मूल्यांकन"}, "Smart AI Shorthand Engine • Exact Exam Error Evaluation": {"en": "Smart AI Shorthand Engine • Exact Exam Error Evaluation", "hi": "Smart AI Shorthand Engine • सटीक सरकारी त्रुटि मूल्यांकन"}, "Complete Shorthand Mastery • 60 से 160 WPM स्पीड बूस्टर": {"en": "Complete Shorthand Mastery • 60 to 160 WPM Speed Booster", "hi": "Complete Shorthand Mastery • 60 से 160 WPM स्पीड बूस्टर"}, "Complete Shorthand Mastery • 60 to 160 WPM Speed Booster": {"en": "Complete Shorthand Mastery • 60 to 160 WPM Speed Booster", "hi": "Complete Shorthand Mastery • 60 से 160 WPM स्पीड बूस्टर"}, "UPSSSC और SSC स्टेनो परीक्षाओं के आधिकारिक मूल्यांकन नियम — पास/फेल मानदंड, भ्रांति वर्गीकरण एवं टंकण निर्देश": {"en": "Official UPSSSC & SSC Steno Exam Rules — Pass/Fail Criteria, Mistake Classification & Typing Guidelines", "hi": "UPSSSC और SSC स्टेनो परीक्षाओं के आधिकारिक मूल्यांकन नियम — पास/फेल मानदंड, भ्रांति वर्गीकरण एवं टंकण निर्देश"}, "Official UPSSSC & SSC Steno Exam Rules — Pass/Fail Criteria, Mistake Classification & Typing Guidelines": {"en": "Official UPSSSC & SSC Steno Exam Rules — Pass/Fail Criteria, Mistake Classification & Typing Guidelines", "hi": "UPSSSC और SSC स्टेनो परीक्षाओं के आधिकारिक मूल्यांकन नियम — पास/फेल मानदंड, भ्रांति वर्गीकरण एवं टंकण निर्देश"}, "अंतिम 10 टेस्टों का वास्तविक परीक्षा परिणाम व विस्तृत रिपोर्ट": {"en": "Real Exam Results & Detailed Report of Last 10 Tests", "hi": "अंतिम 10 टेस्टों का वास्तविक परीक्षा परिणाम व विस्तृत रिपोर्ट"}, "Real Exam Results & Detailed Report of Last 10 Tests": {"en": "Real Exam Results & Detailed Report of Last 10 Tests", "hi": "अंतिम 10 टेस्टों का वास्तविक परीक्षा परिणाम व विस्तृत रिपोर्ट"}, "अधिकतम अनुमति गलतियां: 5% (UR) | 7% (आरक्षित वर्ग)": {"en": "Max Permissible Mistakes: 5% (UR) | 7% (Reserved)", "hi": "अधिकतम अनुमति गलतियां: 5% (UR) | 7% (आरक्षित वर्ग)"}, "Max Permissible Mistakes: 5% (UR) | 7% (Reserved)": {"en": "Max Permissible Mistakes: 5% (UR) | 7% (Reserved)", "hi": "अधिकतम अनुमति गलतियां: 5% (UR) | 7% (आरक्षित वर्ग)"}, "डिक्टेशन आलेख": {"en": "Dictation Passage", "hi": "डिक्टेशन आलेख"}, "Dictation Passage": {"en": "Dictation Passage", "hi": "डिक्टेशन आलेख"}, "डिक्टेशन का शीर्षक / नाम *": {"en": "Dictation Title / Name *", "hi": "डिक्टेशन का शीर्षक / नाम *"}, "Dictation Title / Name *": {"en": "Dictation Title / Name *", "hi": "डिक्टेशन का शीर्षक / नाम *"}, "आलेख पेस्ट करें या फोटो अपलोड करें:": {"en": "Paste Passage or Upload Photo:", "hi": "आलेख पेस्ट करें या फोटो अपलोड करें:"}, "Paste Passage or Upload Photo:": {"en": "Paste Passage or Upload Photo:", "hi": "आलेख पेस्ट करें या फोटो अपलोड करें:"}, "आवाज़ चुनें:": {"en": "Choose Voice:", "hi": "आवाज़ चुनें:"}, "Choose Voice:": {"en": "Choose Voice:", "hi": "आवाज़ चुनें:"}, "पॉज़ शैली:": {"en": "Pause Style:", "hi": "पॉज़ शैली:"}, "Pause Style:": {"en": "Pause Style:", "hi": "पॉज़ शैली:"}, "ईमेल अथवा यूज़रनेम:": {"en": "Email or Username:", "hi": "ईमेल अथवा यूज़रनेम:"}, "Email or Username:": {"en": "Email or Username:", "hi": "ईमेल अथवा यूज़रनेम:"}, "ईमेल अथवा मोबाइल:": {"en": "Email or Mobile:", "hi": "ईमेल अथवा मोबाइल:"}, "Email or Mobile:": {"en": "Email or Mobile:", "hi": "ईमेल अथवा मोबाइल:"}, "ईमेल *": {"en": "Email *", "hi": "ईमेल *"}, "Email *": {"en": "Email *", "hi": "ईमेल *"}, "पासवर्ड *": {"en": "Password *", "hi": "पासवर्ड *"}, "Password *": {"en": "Password *", "hi": "पासवर्ड *"}, "पूरा नाम *": {"en": "Full Name *", "hi": "पूरा नाम *"}, "Full Name *": {"en": "Full Name *", "hi": "पूरा नाम *"}, "पूरा नाम:": {"en": "Full Name:", "hi": "पूरा नाम:"}, "Full Name:": {"en": "Full Name:", "hi": "पूरा नाम:"}, "आपका नाम:": {"en": "Your Name:", "hi": "आपका नाम:"}, "Your Name:": {"en": "Your Name:", "hi": "आपका नाम:"}, "ईमेल:": {"en": "Email:", "hi": "ईमेल:"}, "Email:": {"en": "Email:", "hi": "ईमेल:"}, "6-अंकीय OTP *": {"en": "6-Digit OTP *", "hi": "6-अंकीय OTP *"}, "6-Digit OTP *": {"en": "6-Digit OTP *", "hi": "6-अंकीय OTP *"}, "नया पासवर्ड *": {"en": "New Password *", "hi": "नया पासवर्ड *"}, "New Password *": {"en": "New Password *", "hi": "नया पासवर्ड *"}, "पासवर्ड की पुष्टि *": {"en": "Confirm Password *", "hi": "पासवर्ड की पुष्टि *"}, "Confirm Password *": {"en": "Confirm Password *", "hi": "पासवर्ड की पुष्टि *"}, "पंजीकृत ईमेल या मोबाइल *": {"en": "Registered Email or Mobile *", "hi": "पंजीकृत ईमेल या मोबाइल *"}, "Registered Email or Mobile *": {"en": "Registered Email or Mobile *", "hi": "पंजीकृत ईमेल या मोबाइल *"}, "✉️ पंजीकृत ईमेल:": {"en": "✉️ Registered Email:", "hi": "✉️ पंजीकृत ईमेल:"}, "✉️ Registered Email:": {"en": "✉️ Registered Email:", "hi": "✉️ पंजीकृत ईमेल:"}, "पासवर्ड सफलतापूर्वक बदल गया!": {"en": "Password changed successfully!", "hi": "पासवर्ड सफलतापूर्वक बदल गया!"}, "Password changed successfully!": {"en": "Password changed successfully!", "hi": "पासवर्ड सफलतापूर्वक बदल गया!"}, "खाता सफलतापूर्वक बन गया!": {"en": "Account created successfully!", "hi": "खाता सफलतापूर्वक बन गया!"}, "Account created successfully!": {"en": "Account created successfully!", "hi": "खाता सफलतापूर्वक बन गया!"}, "परीक्षा हॉल सुरक्षा चेतावनी": {"en": "Exam Hall Security Alert", "hi": "परीक्षा हॉल सुरक्षा चेतावनी"}, "Exam Hall Security Alert": {"en": "Exam Hall Security Alert", "hi": "परीक्षा हॉल सुरक्षा चेतावनी"}, "गलती दर": {"en": "Error Rate", "hi": "गलती दर"}, "Error Rate": {"en": "Error Rate", "hi": "गलती दर"}, "कुल प्रयास": {"en": "Total Attempts", "hi": "कुल प्रयास"}, "Total Attempts": {"en": "Total Attempts", "hi": "कुल प्रयास"}, "टाइपिंग फ़ॉन्ट": {"en": "Typing Font", "hi": "टाइपिंग फ़ॉन्ट"}, "Typing Font": {"en": "Typing Font", "hi": "टाइपिंग फ़ॉन्ट"}, "कीबोर्ड लेआउट": {"en": "Keyboard Layout", "hi": "कीबोर्ड लेआउट"}, "Keyboard Layout": {"en": "Keyboard Layout", "hi": "कीबोर्ड लेआउट"}, "खोजें": {"en": "Search", "hi": "खोजें"}, "Search": {"en": "Search", "hi": "खोजें"}, "कोई टेस्ट डेटा उपलब्ध नहीं है": {"en": "No test data available", "hi": "कोई टेस्ट डेटा उपलब्ध नहीं है"}, "No test data available": {"en": "No test data available", "hi": "कोई टेस्ट डेटा उपलब्ध नहीं है"}, "कोई सक्रिय परिणाम नहीं मिला": {"en": "No active result found", "hi": "कोई सक्रिय परिणाम नहीं मिला"}, "No active result found": {"en": "No active result found", "hi": "कोई सक्रिय परिणाम नहीं मिला"}, "क्लास का नाम दर्ज करें": {"en": "Enter class name", "hi": "क्लास का नाम दर्ज करें"}, "Enter class name": {"en": "Enter class name", "hi": "क्लास का नाम दर्ज करें"}, "त्वरित संदेश भेजें:": {"en": "Send quick message:", "hi": "त्वरित संदेश भेजें:"}, "Send quick message:": {"en": "Send quick message:", "hi": "त्वरित संदेश भेजें:"}, "1. प्लेटफ़ॉर्म का परिचय एवं सेवा का स्वरूप": {"en": "1. Platform Introduction & Scope of Service", "hi": "1. प्लेटफ़ॉर्म का परिचय एवं सेवा का स्वरूप"}, "1. Platform Introduction & Scope of Service": {"en": "1. Platform Introduction & Scope of Service", "hi": "1. प्लेटफ़ॉर्म का परिचय एवं सेवा का स्वरूप"}, "1. हम कौन सी जानकारी एकत्र करते हैं?": {"en": "1. What Information Do We Collect?", "hi": "1. हम कौन सी जानकारी एकत्र करते हैं?"}, "1. What Information Do We Collect?": {"en": "1. What Information Do We Collect?", "hi": "1. हम कौन सी जानकारी एकत्र करते हैं?"}, "3. सदस्यता एवं डिजिटल सेवाओं की डिलीवरी": {"en": "3. Membership & Digital Delivery", "hi": "3. सदस्यता एवं डिजिटल सेवाओं की डिलीवरी"}, "3. Membership & Digital Delivery": {"en": "3. Membership & Digital Delivery", "hi": "3. सदस्यता एवं डिजिटल सेवाओं की डिलीवरी"}, "Reserved कटऑफ": {"en": "Reserved Cutoff", "hi": "Reserved कटऑफ"}, "Reserved Cutoff": {"en": "Reserved Cutoff", "hi": "Reserved कटऑफ"}, "UR कटऑफ": {"en": "UR Cutoff", "hi": "UR कटऑफ"}, "UR Cutoff": {"en": "UR Cutoff", "hi": "UR कटऑफ"}, "SSC परिणाम": {"en": "SSC Results", "hi": "SSC परिणाम"}, "SSC Results": {"en": "SSC Results", "hi": "SSC परिणाम"}, "SSC / UPSSSC परीक्षा पात्रता स्थिति": {"en": "SSC / UPSSSC Exam Eligibility Status", "hi": "SSC / UPSSSC परीक्षा पात्रता स्थिति"}, "SSC / UPSSSC Exam Eligibility Status": {"en": "SSC / UPSSSC Exam Eligibility Status", "hi": "SSC / UPSSSC परीक्षा पात्रता स्थिति"}, "✓ AI ऑडियो तैयार है!": {"en": "✓ AI Audio Ready!", "hi": "✓ AI ऑडियो तैयार है!"}, "✓ AI Audio Ready!": {"en": "✓ AI Audio Ready!", "hi": "✓ AI ऑडियो तैयार है!"}, "✓ अनलॉक्ड": {"en": "✓ Unlocked", "hi": "✓ अनलॉक्ड"}, "✓ Unlocked": {"en": "✓ Unlocked", "hi": "✓ अनलॉक्ड"}, "✓ नोटबुक फ़ोटो भेजने हेतु तैयार": {"en": "✓ Notebook photo ready to send", "hi": "✓ नोटबुक फ़ोटो भेजने हेतु तैयार"}, "✓ Notebook photo ready to send": {"en": "✓ Notebook photo ready to send", "hi": "✓ नोटबुक फ़ोटो भेजने हेतु तैयार"}, "✨ नया छात्र खाता बनाएं": {"en": "✨ Create New Student Account", "hi": "✨ नया छात्र खाता बनाएं"}, "✨ Create New Student Account": {"en": "✨ Create New Student Account", "hi": "✨ नया छात्र खाता बनाएं"}, "नया छात्र खाता बनाएं": {"en": "Create New Student Account", "hi": "नया छात्र खाता बनाएं"}, "Create New Student Account": {"en": "Create New Student Account", "hi": "नया छात्र खाता बनाएं"}, "⬇️ डाउनलोड": {"en": "⬇️ Download", "hi": "⬇️ डाउनलोड"}, "⬇️ Download": {"en": "⬇️ Download", "hi": "⬇️ डाउनलोड"}, "डाउनलोड": {"en": "Download", "hi": "डाउनलोड"}, "Download": {"en": "Download", "hi": "डाउनलोड"}, "💾 डाउनलोड": {"en": "💾 Download", "hi": "💾 डाउनलोड"}, "💾 Download": {"en": "💾 Download", "hi": "💾 डाउनलोड"}, "🅰️ मंगल / यूनिकोड": {"en": "🅰️ Mangal / Unicode", "hi": "🅰️ मंगल / यूनिकोड"}, "🅰️ Mangal / Unicode": {"en": "🅰️ Mangal / Unicode", "hi": "🅰️ मंगल / यूनिकोड"}, "🌟 सभी कक्षाएं": {"en": "🌟 All Classes", "hi": "🌟 सभी कक्षाएं"}, "🌟 All Classes": {"en": "🌟 All Classes", "hi": "🌟 सभी कक्षाएं"}, "🎙️ ऑडियो + आउटलाइन": {"en": "🎙️ Audio + Outlines", "hi": "🎙️ ऑडियो + आउटलाइन"}, "🎙️ Audio + Outlines": {"en": "🎙️ Audio + Outlines", "hi": "🎙️ ऑडियो + आउटलाइन"}, "ऑडियो + आउटलाइन": {"en": "Audio + Outlines", "hi": "ऑडियो + आउटलाइन"}, "Audio + Outlines": {"en": "Audio + Outlines", "hi": "ऑडियो + आउटलाइन"}, "🎙️ श्रुतलेख / डिक्टेशन नियम": {"en": "🎙️ Dictation Rules", "hi": "🎙️ श्रुतलेख / डिक्टेशन नियम"}, "🎙️ Dictation Rules": {"en": "🎙️ Dictation Rules", "hi": "🎙️ श्रुतलेख / डिक्टेशन नियम"}, "श्रुतलेख / डिक्टेशन नियम": {"en": "Dictation Rules", "hi": "श्रुतलेख / डिक्टेशन नियम"}, "Dictation Rules": {"en": "Dictation Rules", "hi": "श्रुतलेख / डिक्टेशन नियम"}, "🏠 मुख्य पेज पर जाएं": {"en": "🏠 Go to Home Page", "hi": "🏠 मुख्य पेज पर जाएं"}, "🏠 Go to Home Page": {"en": "🏠 Go to Home Page", "hi": "🏠 मुख्य पेज पर जाएं"}, "मुख्य पेज पर जाएं": {"en": "Go to Home Page", "hi": "मुख्य पेज पर जाएं"}, "Go to Home Page": {"en": "Go to Home Page", "hi": "मुख्य पेज पर जाएं"}, "👤 लॉगिन": {"en": "👤 Login", "hi": "👤 लॉगिन"}, "👤 Login": {"en": "👤 Login", "hi": "👤 लॉगिन"}, "👨‍🎓 छात्र": {"en": "👨‍🎓 Student", "hi": "👨‍🎓 छात्र"}, "👨‍🎓 Student": {"en": "👨‍🎓 Student", "hi": "👨‍🎓 छात्र"}, "💻 नया डिवाइस:": {"en": "💻 New Device:", "hi": "💻 नया डिवाइस:"}, "💻 New Device:": {"en": "💻 New Device:", "hi": "💻 नया डिवाइस:"}, "📊 100 कुल टेस्ट": {"en": "📊 100 Total Tests", "hi": "📊 100 कुल टेस्ट"}, "📊 100 Total Tests": {"en": "📊 100 Total Tests", "hi": "📊 100 कुल टेस्ट"}, "📊 150 कुल टेस्ट": {"en": "📊 150 Total Tests", "hi": "📊 150 कुल टेस्ट"}, "📊 150 Total Tests": {"en": "📊 150 Total Tests", "hi": "📊 150 कुल टेस्ट"}, "📊 17 कुल टेस्ट": {"en": "📊 17 Total Tests", "hi": "📊 17 कुल टेस्ट"}, "📊 17 Total Tests": {"en": "📊 17 Total Tests", "hi": "📊 17 कुल टेस्ट"}, "📊 4 कुल टेस्ट": {"en": "📊 4 Total Tests", "hi": "📊 4 कुल टेस्ट"}, "📊 4 Total Tests": {"en": "📊 4 Total Tests", "hi": "📊 4 कुल टेस्ट"}, "📊 आपकी प्रगति": {"en": "📊 Your Progress", "hi": "📊 आपकी प्रगति"}, "📊 Your Progress": {"en": "📊 Your Progress", "hi": "📊 आपकी प्रगति"}, "आपकी प्रगति": {"en": "Your Progress", "hi": "आपकी प्रगति"}, "Your Progress": {"en": "Your Progress", "hi": "आपकी प्रगति"}, "📊 त्रुटि गणना एवं पास/फेल मानदंड": {"en": "📊 Error Calculation & Pass/Fail Criteria", "hi": "📊 त्रुटि गणना एवं पास/फेल मानदंड"}, "📊 Error Calculation & Pass/Fail Criteria": {"en": "📊 Error Calculation & Pass/Fail Criteria", "hi": "📊 त्रुटि गणना एवं पास/फेल मानदंड"}, "त्रुटि गणना एवं पास/फेल मानदंड": {"en": "Error Calculation & Pass/Fail Criteria", "hi": "त्रुटि गणना एवं पास/फेल मानदंड"}, "Error Calculation & Pass/Fail Criteria": {"en": "Error Calculation & Pass/Fail Criteria", "hi": "त्रुटि गणना एवं पास/फेल मानदंड"}, "📊 परीक्षा पैटर्न एवं गति मानदंड": {"en": "📊 Exam Pattern & Speed Criteria", "hi": "📊 परीक्षा पैटर्न एवं गति मानदंड"}, "📊 Exam Pattern & Speed Criteria": {"en": "📊 Exam Pattern & Speed Criteria", "hi": "📊 परीक्षा पैटर्न एवं गति मानदंड"}, "परीक्षा पैटर्न एवं गति मानदंड": {"en": "Exam Pattern & Speed Criteria", "hi": "परीक्षा पैटर्न एवं गति मानदंड"}, "Exam Pattern & Speed Criteria": {"en": "Exam Pattern & Speed Criteria", "hi": "परीक्षा पैटर्न एवं गति मानदंड"}, "📊 वास्तविक स्टेनो प्रगति व दक्षता विश्लेषण": {"en": "📊 Real Steno Progress & Mastery Analytics", "hi": "📊 वास्तविक स्टेनो प्रगति व दक्षता विश्लेषण"}, "📊 Real Steno Progress & Mastery Analytics": {"en": "📊 Real Steno Progress & Mastery Analytics", "hi": "📊 वास्तविक स्टेनो प्रगति व दक्षता विश्लेषण"}, "वास्तविक स्टेनो प्रगति व दक्षता विश्लेषण": {"en": "Real Steno Progress & Mastery Analytics", "hi": "वास्तविक स्टेनो प्रगति व दक्षता विश्लेषण"}, "Real Steno Progress & Mastery Analytics": {"en": "Real Steno Progress & Mastery Analytics", "hi": "वास्तविक स्टेनो प्रगति व दक्षता विश्लेषण"}, "📋 SSC Stenographer मूल्यांकन नियम": {"en": "📋 SSC Stenographer Evaluation Rules", "hi": "📋 SSC Stenographer मूल्यांकन नियम"}, "📋 SSC Stenographer Evaluation Rules": {"en": "📋 SSC Stenographer Evaluation Rules", "hi": "📋 SSC Stenographer मूल्यांकन नियम"}, "SSC Stenographer मूल्यांकन नियम": {"en": "SSC Stenographer Evaluation Rules", "hi": "SSC Stenographer मूल्यांकन नियम"}, "SSC Stenographer Evaluation Rules": {"en": "SSC Stenographer Evaluation Rules", "hi": "SSC Stenographer मूल्यांकन नियम"}, "📋 कॉपी करें": {"en": "📋 Copy", "hi": "📋 कॉपी करें"}, "📋 Copy": {"en": "📋 Copy", "hi": "📋 कॉपी करें"}, "Copy": {"en": "Copy", "hi": "कॉपी करें"}, "📋 पेस्ट करें": {"en": "📋 Paste", "hi": "📋 पेस्ट करें"}, "📋 Paste": {"en": "📋 Paste", "hi": "📋 पेस्ट करें"}, "पेस्ट करें": {"en": "Paste", "hi": "पेस्ट करें"}, "Paste": {"en": "Paste", "hi": "पेस्ट करें"}, "📍 नया लॉगिन IP पता:": {"en": "📍 New Login IP Address:", "hi": "📍 नया लॉगिन IP पता:"}, "📍 New Login IP Address:": {"en": "📍 New Login IP Address:", "hi": "📍 नया लॉगिन IP पता:"}, "📚 अभ्यास श्रेणियां": {"en": "📚 Practice Categories", "hi": "📚 अभ्यास श्रेणियां"}, "📚 Practice Categories": {"en": "📚 Practice Categories", "hi": "📚 अभ्यास श्रेणियां"}, "अभ्यास श्रेणियां": {"en": "Practice Categories", "hi": "अभ्यास श्रेणियां"}, "Practice Categories": {"en": "Practice Categories", "hi": "अभ्यास श्रेणियां"}, "📜 कानूनी नीतियां": {"en": "📜 Legal & Policies", "hi": "📜 कानूनी नीतियां"}, "📜 Legal & Policies": {"en": "📜 Legal & Policies", "hi": "📜 कानूनी नीतियां"}, "📜 परीक्षा नियम": {"en": "📜 Exam Rules", "hi": "📜 परीक्षा नियम"}, "📜 Exam Rules": {"en": "📜 Exam Rules", "hi": "📜 परीक्षा नियम"}, "📜 हालिया टेस्ट स्कोरकार्ड": {"en": "📜 Recent Test Scorecards", "hi": "📜 हालिया टेस्ट स्कोरकार्ड"}, "📜 Recent Test Scorecards": {"en": "📜 Recent Test Scorecards", "hi": "📜 हालिया टेस्ट स्कोरकार्ड"}, "📝 400 शब्द": {"en": "📝 400 Words", "hi": "📝 400 शब्द"}, "📝 400 Words": {"en": "📝 400 Words", "hi": "📝 400 शब्द"}, "📝 800 शब्द": {"en": "📝 800 Words", "hi": "📝 800 शब्द"}, "📝 800 Words": {"en": "📝 800 Words", "hi": "📝 800 शब्द"}, "📝 800-1000 शब्द": {"en": "📝 800-1000 Words", "hi": "📝 800-1000 शब्द"}, "📝 800-1000 Words": {"en": "📝 800-1000 Words", "hi": "📝 800-1000 शब्द"}, "📝 क्लास का नाम / शीर्षक (वैकल्पिक):": {"en": "📝 Class Title / Name (Optional):", "hi": "📝 क्लास का नाम / शीर्षक (वैकल्पिक):"}, "📝 Class Title / Name (Optional):": {"en": "📝 Class Title / Name (Optional):", "hi": "📝 क्लास का नाम / शीर्षक (वैकल्पिक):"}, "क्लास का नाम / शीर्षक (वैकल्पिक):": {"en": "Class Title / Name (Optional):", "hi": "क्लास का नाम / शीर्षक (वैकल्पिक):"}, "Class Title / Name (Optional):": {"en": "Class Title / Name (Optional):", "hi": "क्लास का नाम / शीर्षक (वैकल्पिक):"}, "📝 स्टेनो आउटलाइन फ़ोटो": {"en": "📝 Steno Outline Photo", "hi": "📝 स्टेनो आउटलाइन फ़ोटो"}, "📝 Steno Outline Photo": {"en": "📝 Steno Outline Photo", "hi": "📝 स्टेनो आउटलाइन फ़ोटो"}, "📞 संपर्क एवं सहायता": {"en": "📞 Contact & Support", "hi": "📞 संपर्क एवं सहायता"}, "📞 Contact & Support": {"en": "📞 Contact & Support", "hi": "📞 संपर्क एवं सहायता"}, "📞 सहायता केंद्र": {"en": "📞 Helpdesk", "hi": "📞 सहायता केंद्र"}, "📞 Helpdesk": {"en": "📞 Helpdesk", "hi": "📞 सहायता केंद्र"}, "Helpdesk": {"en": "Helpdesk", "hi": "सहायता केंद्र"}, "🔄 रिफंड एवं रद्दीकरण": {"en": "🔄 Refund & Cancellation", "hi": "🔄 रिफंड एवं रद्दीकरण"}, "🔄 Refund & Cancellation": {"en": "🔄 Refund & Cancellation", "hi": "🔄 रिफंड एवं रद्दीकरण"}, "🔒 गोपनीयता नीति": {"en": "🔒 Privacy Policy", "hi": "🔒 गोपनीयता नीति"}, "🔒 Privacy Policy": {"en": "🔒 Privacy Policy", "hi": "🔒 गोपनीयता नीति"}, "🔒 पासवर्ड:": {"en": "🔒 Password:", "hi": "🔒 पासवर्ड:"}, "🔒 Password:": {"en": "🔒 Password:", "hi": "🔒 पासवर्ड:"}, "🔢 गलती प्रतिशत गणना सूत्र": {"en": "🔢 Mistake Percentage Calculation Formula", "hi": "🔢 गलती प्रतिशत गणना सूत्र"}, "🔢 Mistake Percentage Calculation Formula": {"en": "🔢 Mistake Percentage Calculation Formula", "hi": "🔢 गलती प्रतिशत गणना सूत्र"}, "गलती प्रतिशत गणना सूत्र": {"en": "Mistake Percentage Calculation Formula", "hi": "गलती प्रतिशत गणना सूत्र"}, "Mistake Percentage Calculation Formula": {"en": "Mistake Percentage Calculation Formula", "hi": "गलती प्रतिशत गणना सूत्र"}, "🔤 मंगल फॉन्ट": {"en": "🔤 Mangal Font", "hi": "🔤 मंगल फॉन्ट"}, "🔤 Mangal Font": {"en": "🔤 Mangal Font", "hi": "🔤 मंगल फॉन्ट"}, "मंगल फॉन्ट": {"en": "Mangal Font", "hi": "मंगल फॉन्ट"}, "Mangal Font": {"en": "Mangal Font", "hi": "मंगल फॉन्ट"}, "🔥 स्पेशल ऑफर": {"en": "🔥 Special Offer", "hi": "🔥 स्पेशल ऑफर"}, "🔥 Special Offer": {"en": "🔥 Special Offer", "hi": "🔥 स्पेशल ऑफर"}, "स्पेशल ऑफर": {"en": "Special Offer", "hi": "स्पेशल ऑफर"}, "Special Offer": {"en": "Special Offer", "hi": "स्पेशल ऑफर"}, "🕒 लॉगिन समय:": {"en": "🕒 Login Time:", "hi": "🕒 लॉगिन समय:"}, "🕒 Login Time:": {"en": "🕒 Login Time:", "hi": "🕒 लॉगिन समय:"}, "लॉगिन समय:": {"en": "Login Time:", "hi": "लॉगिन समय:"}, "Login Time:": {"en": "Login Time:", "hi": "लॉगिन समय:"}, "🛡️ एडमिन": {"en": "🛡️ Admin", "hi": "🛡️ एडमिन"}, "🛡️ Admin": {"en": "🛡️ Admin", "hi": "🛡️ एडमिन"}, "🛡️ एडमिन कंसोल खोलें": {"en": "🛡️ Open Admin Console", "hi": "🛡️ एडमिन कंसोल खोलें"}, "🛡️ Open Admin Console": {"en": "🛡️ Open Admin Console", "hi": "🛡️ एडमिन कंसोल खोलें"}, "🛡️ सुरक्षित एडमिन लॉगिन": {"en": "🛡️ Secure Admin Login", "hi": "🛡️ सुरक्षित एडमिन लॉगिन"}, "🛡️ Secure Admin Login": {"en": "🛡️ Secure Admin Login", "hi": "🛡️ सुरक्षित एडमिन लॉगिन"}, "SSC एवं UPSSSC आशुलिपिक परीक्षा नियमों के अनुसार टाइपिंग सत्र के दौरान टैब बदलना, विंडो मिनिमाइज करना या बाहर क्लिक करना सख्त वर्जित है।": {"en": "According to SSC & UPSSSC stenographer exam rules, switching tabs, minimizing the window, or clicking outside during the typing session is strictly prohibited.", "hi": "SSC एवं UPSSSC आशुलिपिक परीक्षा नियमों के अनुसार टाइपिंग सत्र के दौरान टैब बदलना, विंडो मिनिमाइज करना या बाहर क्लिक करना सख्त वर्जित है।"}, "According to SSC & UPSSSC stenographer exam rules, switching tabs, minimizing the window, or clicking outside during the typing session is strictly prohibited.": {"en": "According to SSC & UPSSSC stenographer exam rules, switching tabs, minimizing the window, or clicking outside during the typing session is strictly prohibited.", "hi": "SSC एवं UPSSSC आशुलिपिक परीक्षा नियमों के अनुसार टाइपिंग सत्र के दौरान टैब बदलना, विंडो मिनिमाइज करना या बाहर क्लिक करना सख्त वर्जित है।"}, "StenoMaster अपने छात्रों को पूर्ण पारदर्शिता और संतोषजनक सेवा प्रदान करने के लिए प्रतिबद्ध है। हमारी रिफंड और रद्दीकरण नीति भारतीय उपभोक्ता एवं डिजिटल सेवा मानकों के अनुरूप है:": {"en": "StenoMaster is committed to full transparency and student satisfaction. Our refund and cancellation policy complies with Indian consumer and digital service standards:", "hi": "StenoMaster अपने छात्रों को पूर्ण पारदर्शिता और संतोषजनक सेवा प्रदान करने के लिए प्रतिबद्ध है। हमारी रिफंड और रद्दीकरण नीति भारतीय उपभोक्ता एवं डिजिटल सेवा मानकों के अनुरूप है:"}, "StenoMaster is committed to full transparency and student satisfaction. Our refund and cancellation policy complies with Indian consumer and digital service standards:": {"en": "StenoMaster is committed to full transparency and student satisfaction. Our refund and cancellation policy complies with Indian consumer and digital service standards:", "hi": "StenoMaster अपने छात्रों को पूर्ण पारदर्शिता और संतोषजनक सेवा प्रदान करने के लिए प्रतिबद्ध है। हमारी रिफंड और रद्दीकरण नीति भारतीय उपभोक्ता एवं डिजिटल सेवा मानकों के अनुरूप है:"}, "StenoMaster पर आपकी व्यक्तिगत जानकारी की गोपनीयता और सुरक्षा हमारी सर्वोच्च प्राथमिकता है। यह नीति स्पष्ट करती है कि हम आपकी जानकारी कैसे एकत्र, सुरक्षित और उपयोग करते हैं।": {"en": "The privacy and security of your personal data on StenoMaster is our highest priority. This policy outlines how we collect, protect, and use your information.", "hi": "StenoMaster पर आपकी व्यक्तिगत जानकारी की गोपनीयता और सुरक्षा हमारी सर्वोच्च प्राथमिकता है। यह नीति स्पष्ट करती है कि हम आपकी जानकारी कैसे एकत्र, सुरक्षित और उपयोग करते हैं।"}, "The privacy and security of your personal data on StenoMaster is our highest priority. This policy outlines how we collect, protect, and use your information.": {"en": "The privacy and security of your personal data on StenoMaster is our highest priority. This policy outlines how we collect, protect, and use your information.", "hi": "StenoMaster पर आपकी व्यक्तिगत जानकारी की गोपनीयता और सुरक्षा हमारी सर्वोच्च प्राथमिकता है। यह नीति स्पष्ट करती है कि हम आपकी जानकारी कैसे एकत्र, सुरक्षित और उपयोग करते हैं।"}, "StenoMaster पर निःशुल्क अभ्यास प्रारंभ करें।": {"en": "Start practicing for free on StenoMaster.", "hi": "StenoMaster पर निःशुल्क अभ्यास प्रारंभ करें।"}, "Start practicing for free on StenoMaster.": {"en": "Start practicing for free on StenoMaster.", "hi": "StenoMaster पर निःशुल्क अभ्यास प्रारंभ करें।"}, "StenoMaster प्लेटफ़ॉर्म में आपका स्वागत है। हमारी वेबसाइट एवं सेवाओं का उपयोग करने से पूर्व कृपया इन नियमों एवं शर्तों को ध्यानपूर्वक पढ़ें। प्लेटफ़ॉर्म पर पंजीकरण या भुगतान करके आप इन शर्तों से बाध्य होने की सहमति देते हैं।": {"en": "Welcome to StenoMaster. Before using our website and services, please read these Terms and Conditions carefully. By registering or paying on the platform, you agree to be bound by these terms.", "hi": "StenoMaster प्लेटफ़ॉर्म में आपका स्वागत है। हमारी वेबसाइट एवं सेवाओं का उपयोग करने से पूर्व कृपया इन नियमों एवं शर्तों को ध्यानपूर्वक पढ़ें। प्लेटफ़ॉर्म पर पंजीकरण या भुगतान करके आप इन शर्तों से बाध्य होने की सहमति देते हैं।"}, "Welcome to StenoMaster. Before using our website and services, please read these Terms and Conditions carefully. By registering or paying on the platform, you agree to be bound by these terms.": {"en": "Welcome to StenoMaster. Before using our website and services, please read these Terms and Conditions carefully. By registering or paying on the platform, you agree to be bound by these terms.", "hi": "StenoMaster प्लेटफ़ॉर्म में आपका स्वागत है। हमारी वेबसाइट एवं सेवाओं का उपयोग करने से पूर्व कृपया इन नियमों एवं शर्तों को ध्यानपूर्वक पढ़ें। प्लेटफ़ॉर्म पर पंजीकरण या भुगतान करके आप इन शर्तों से बाध्य होने की सहमति देते हैं।"}, "⚡ अभी अनलॉक करें →": {"en": "⚡ Unlock Now →", "hi": "⚡ अभी अनलॉक करें →"}, "⚡ Unlock Now →": {"en": "⚡ Unlock Now →", "hi": "⚡ अभी अनलॉक करें →"}, "अभी अनलॉक करें →": {"en": "Unlock Now →", "hi": "अभी अनलॉक करें →"}, "Unlock Now →": {"en": "Unlock Now →", "hi": "अभी अनलॉक करें →"}, "⚡ स्पीड ▾": {"en": "⚡ Speed ▾", "hi": "⚡ स्पीड ▾"}, "⚡ Speed ▾": {"en": "⚡ Speed ▾", "hi": "⚡ स्पीड ▾"}, "स्पीड ▾": {"en": "Speed ▾", "hi": "स्पीड ▾"}, "Speed ▾": {"en": "Speed ▾", "hi": "स्पीड ▾"}, "👤 लॉगिन / साइन-अप": {"en": "👤 Login / Sign-up", "hi": "👤 लॉगिन / साइन-अप"}, "👤 Login / Sign-up": {"en": "👤 Login / Sign-up", "hi": "👤 लॉगिन / साइन-अप"}, "लॉगिन / साइन-अप": {"en": "Login / Sign-up", "hi": "लॉगिन / साइन-अप"}, "Login / Sign-up": {"en": "Login / Sign-up", "hi": "लॉगिन / साइन-अप"}, "💳 सदस्यता व भुगतान सेक्शन में जाएं →": {"en": "💳 Go to Subscription & Payments →", "hi": "💳 सदस्यता व भुगतान सेक्शन में जाएं →"}, "💳 Go to Subscription & Payments →": {"en": "💳 Go to Subscription & Payments →", "hi": "💳 सदस्यता व भुगतान सेक्शन में जाएं →"}, "सदस्यता व भुगतान सेक्शन में जाएं →": {"en": "Go to Subscription & Payments →", "hi": "सदस्यता व भुगतान सेक्शन में जाएं →"}, "Go to Subscription & Payments →": {"en": "Go to Subscription & Payments →", "hi": "सदस्यता व भुगतान सेक्शन में जाएं →"}, "🔄 रिफ्रेश": {"en": "🔄 Refresh", "hi": "🔄 रिफ्रेश"}, "🔄 Refresh": {"en": "🔄 Refresh", "hi": "🔄 रिफ्रेश"}, "रिफ्रेश": {"en": "Refresh", "hi": "रिफ्रेश"}, "Refresh": {"en": "Refresh", "hi": "रिफ्रेश"}, "← वापस": {"en": "← Back", "hi": "← वापस"}, "← Back": {"en": "← Back", "hi": "← वापस"}, "← वापस लॉगिन पर जाएं": {"en": "← Back to Login", "hi": "← वापस लॉगिन पर जाएं"}, "← Back to Login": {"en": "← Back to Login", "hi": "← वापस लॉगिन पर जाएं"}, "वापस लॉगिन पर जाएं": {"en": "Back to Login", "hi": "वापस लॉगिन पर जाएं"}, "Back to Login": {"en": "Back to Login", "hi": "वापस लॉगिन पर जाएं"}, "← मुख्य पृष्ठ": {"en": "← Main Page", "hi": "← मुख्य पृष्ठ"}, "← Main Page": {"en": "← Main Page", "hi": "← मुख्य पृष्ठ"}, "Main Page": {"en": "Main Page", "hi": "मुख्य पृष्ठ"}, "← ईमेल बदलें": {"en": "← Change Email", "hi": "← ईमेल बदलें"}, "← Change Email": {"en": "← Change Email", "hi": "← ईमेल बदलें"}, "ईमेल बदलें": {"en": "Change Email", "hi": "ईमेल बदलें"}, "Change Email": {"en": "Change Email", "hi": "ईमेल बदलें"}, "⌨️ कृति देव 010": {"en": "⌨️ Kruti Dev 010", "hi": "⌨️ कृति देव 010"}, "⌨️ Kruti Dev 010": {"en": "⌨️ Kruti Dev 010", "hi": "⌨️ कृति देव 010"}, "⌨️ कृति देव 010 / रेमिंगटन विशेष कोड्स": {"en": "⌨️ Kruti Dev 010 / Remington Special Codes", "hi": "⌨️ कृति देव 010 / रेमिंगटन विशेष कोड्स"}, "⌨️ Kruti Dev 010 / Remington Special Codes": {"en": "⌨️ Kruti Dev 010 / Remington Special Codes", "hi": "⌨️ कृति देव 010 / रेमिंगटन विशेष कोड्स"}, "⌨️ हिंदी टाइपिंग मोड": {"en": "⌨️ Hindi Typing Mode", "hi": "⌨️ हिंदी टाइपिंग मोड"}, "⌨️ Hindi Typing Mode": {"en": "⌨️ Hindi Typing Mode", "hi": "⌨️ हिंदी टाइपिंग मोड"}, "⏪ ऑडियो मोड": {"en": "⏪ Audio Mode", "hi": "⏪ ऑडियो मोड"}, "⏪ Audio Mode": {"en": "⏪ Audio Mode", "hi": "⏪ ऑडियो मोड"}, "ऑडियो मोड": {"en": "Audio Mode", "hi": "ऑडियो मोड"}, "Audio Mode": {"en": "Audio Mode", "hi": "ऑडियो मोड"}, "⏱️ केवल टाइपिंग (साइलेंट)": {"en": "⏱️ Typing Only (Silent)", "hi": "⏱️ केवल टाइपिंग (साइलेंट)"}, "⏱️ Typing Only (Silent)": {"en": "⏱️ Typing Only (Silent)", "hi": "⏱️ केवल टाइपिंग (साइलेंट)"}, "केवल टाइपिंग (साइलेंट)": {"en": "Typing Only (Silent)", "hi": "केवल टाइपिंग (साइलेंट)"}, "Typing Only (Silent)": {"en": "Typing Only (Silent)", "hi": "केवल टाइपिंग (साइलेंट)"}, "⚖️ कोर्ट / विधिक": {"en": "⚖️ Court / Legal", "hi": "⚖️ कोर्ट / विधिक"}, "⚖️ Court / Legal": {"en": "⚖️ Court / Legal", "hi": "⚖️ कोर्ट / विधिक"}, "कोर्ट / विधिक": {"en": "Court / Legal", "hi": "कोर्ट / विधिक"}, "Court / Legal": {"en": "Court / Legal", "hi": "कोर्ट / विधिक"}, "⭐ कुल अंक": {"en": "⭐ Total Points", "hi": "⭐ कुल अंक"}, "⭐ Total Points": {"en": "⭐ Total Points", "hi": "⭐ कुल अंक"}, "सुरक्षा चेतावनी: अन्य डिवाइस पर नया लॉगिन डिटेक्ट हुआ": {"en": "Security Alert: New Login Detected on Another Device", "hi": "सुरक्षा चेतावनी: अन्य डिवाइस पर नया लॉगिन डिटेक्ट हुआ"}, "Security Alert: New Login Detected on Another Device": {"en": "Security Alert: New Login Detected on Another Device", "hi": "सुरक्षा चेतावनी: अन्य डिवाइस पर नया लॉगिन डिटेक्ट हुआ"}, "स्टेनोग्राफर परीक्षा मार्गदर्शन एवं टाइपिंग सहायता": {"en": "Stenographer Exam Guidance & Typing Support", "hi": "स्टेनोग्राफर परीक्षा मार्गदर्शन एवं टाइपिंग सहायता"}, "Stenographer Exam Guidance & Typing Support": {"en": "Stenographer Exam Guidance & Typing Support", "hi": "स्टेनोग्राफर परीक्षा मार्गदर्शन एवं टाइपिंग सहायता"}, "सभी गति": {"en": "All Speeds", "hi": "सभी गति"}, "All Speeds": {"en": "All Speeds", "hi": "सभी गति"}, "संदेश:": {"en": "Message:", "hi": "संदेश:"}, "Message:": {"en": "Message:", "hi": "संदेश:"}, "श्रुतलेख गति": {"en": "Dictation Speed", "hi": "श्रुतलेख गति"}, "शर्त एवं नियम": {"en": "Terms & Conditions", "hi": "शर्त एवं नियम"}, "विषय / प्रश्न का प्रकार:": {"en": "Subject / Query Type:", "hi": "विषय / प्रश्न का प्रकार:"}, "Subject / Query Type:": {"en": "Subject / Query Type:", "hi": "विषय / प्रश्न का प्रकार:"}, "लक्ष्य परीक्षा:": {"en": "Target Exam:", "hi": "लक्ष्य परीक्षा:"}, "Target Exam:": {"en": "Target Exam:", "hi": "लक्ष्य परीक्षा:"}, "लक्ष्य परीक्षा नियम": {"en": "Target Exam Rules", "hi": "लक्ष्य परीक्षा नियम"}, "Target Exam Rules": {"en": "Target Exam Rules", "hi": "लक्ष्य परीक्षा नियम"}, "रैंक": {"en": "Rank", "hi": "रैंक"}, "Rank": {"en": "Rank", "hi": "रैंक"}, "रेफरल कोड (वैकल्पिक):": {"en": "Referral Code (Optional):", "hi": "रेफरल कोड (वैकल्पिक):"}, "Referral Code (Optional):": {"en": "Referral Code (Optional):", "hi": "रेफरल कोड (वैकल्पिक):"}, "रेफरल कोड (वैकल्पिक)": {"en": "Referral Code (Optional)", "hi": "रेफरल कोड (वैकल्पिक)"}, "Referral Code (Optional)": {"en": "Referral Code (Optional)", "hi": "रेफरल कोड (वैकल्पिक)"}, "रिपोर्ट": {"en": "Report", "hi": "रिपोर्ट"}, "Report": {"en": "Report", "hi": "रिपोर्ट"}, "रामधारी गुप्ता – खंड 1": {"en": "Ramdhari Gupta – Khand 1", "hi": "रामधारी गुप्ता – खंड 1"}, "Ramdhari Gupta – Khand 1": {"en": "Ramdhari Gupta – Khand 1", "hi": "रामधारी गुप्ता – खंड 1"}, "Username:": {"en": "Username:", "hi": "यूज़रनेम:"}, "मोबाइल नंबर *": {"en": "Mobile Number *", "hi": "मोबाइल नंबर *"}, "Mobile Number *": {"en": "Mobile Number *", "hi": "मोबाइल नंबर *"}, "मूल्यांकन जारी...": {"en": "Evaluation in progress...", "hi": "मूल्यांकन जारी..."}, "Evaluation in progress...": {"en": "Evaluation in progress...", "hi": "मूल्यांकन जारी..."}, "प्रारंभ करें →": {"en": "Start Now →", "hi": "प्रारंभ करें →"}, "Start Now →": {"en": "Start Now →", "hi": "प्रारंभ करें →"}, "प्राथमिक भाषा": {"en": "Primary Language", "hi": "प्राथमिक भाषा"}, "Primary Language": {"en": "Primary Language", "hi": "प्राथमिक भाषा"}, "पोस्ट": {"en": "Post", "hi": "पोस्ट"}, "Post": {"en": "Post", "hi": "पोस्ट"}, "Namaste, विद्यार्थी! 👋": {"en": "Namaste, Student! 👋", "hi": "Namaste, विद्यार्थी! 👋"}, "Namaste, Student! 👋": {"en": "Namaste, Student! 👋", "hi": "Namaste, विद्यार्थी! 👋"}, "📈 गति एवं त्रुटि प्रगति वक्र (Speed & Mistake Trend — Last 10 Tests)": {"en": "📈 Speed & Error Trend Curve (Last 10 Tests)", "hi": "📈 गति एवं त्रुटि प्रगति वक्र (Speed & Mistake Trend — Last 10 Tests)"}, "📈 Speed & Error Trend Curve (Last 10 Tests)": {"en": "📈 Speed & Error Trend Curve (Last 10 Tests)", "hi": "📈 गति एवं त्रुटि प्रगति वक्र (पिछले 10 टेस्ट)"}, "⏱️ 5-सेकंड परीक्षा काउंटडाउन संदेश जोड़ें (\"डिक्टेशन 5 सेकंड में शुरू होगी... स्टार्ट\")": {"en": "⏱️ Add 5-Second Exam Countdown Audio (\"Dictation starts in 5s... Start\")", "hi": "⏱️ 5-सेकंड परीक्षा काउंटडाउन संदेश जोड़ें (\"डिक्टेशन 5 सेकंड में शुरू होगी... स्टार्ट\")"}, "⏱️ Add 5-Second Exam Countdown Audio (\"Dictation starts in 5s... Start\")": {"en": "⏱️ Add 5-Second Exam Countdown Audio (\"Dictation starts in 5s... Start\")", "hi": "⏱️ 5-सेकंड परीक्षा काउंटडाउन संदेश जोड़ें (\"डिक्टेशन 5 सेकंड में शुरू होगी... स्टार्ट\")"}, "'द' एवं 'ह' वर्ग संयुक्त अक्षर": {"en": "Conjunct characters of 'द' and 'ह' family", "hi": "'द' एवं 'ह' वर्ग संयुक्त अक्षर"}, "Conjunct characters of 'द' and 'ह' family": {"en": "Conjunct characters of 'द' and 'ह' family", "hi": "'द' एवं 'ह' वर्ग संयुक्त अक्षर"}, "New Registration": {"en": "New Registration", "hi": "नया पंजीकरण"}, "Password Reset": {"en": "Password Reset", "hi": "पासवर्ड रीसेट"}, "Admin Portal": {"en": "Admin Portal", "hi": "प्रशासन पोर्टल"}, "Pinned Announcement": {"en": "Pinned Announcement", "hi": "पिन किया गया संदेश"}, "Unlockable Medals & Badges": {"en": "Unlockable Medals & Badges", "hi": "अनलॉक होने वाले मेडल्स व बैज"}, "Activity": {"en": "Activity", "hi": "गतिविधि"}, "औसत गलती दर": {"en": "Average Mistake %", "hi": "औसत गलती दर"}, "Average Mistake %": {"en": "Average Mistake %", "hi": "औसत गलती दर"}, "भारत • 100% ऑनलाइन सेवा": {"en": "India • 100% Online Service", "hi": "भारत • 100% ऑनलाइन सेवा"}, "India • 100% Online Service": {"en": "India • 100% Online Service", "hi": "भारत • 100% ऑनलाइन सेवा"}, "Conjunct Characters": {"en": "Conjunct Characters", "hi": "संयुक्त अक्षर"}, "₹49 (एकमुश्त)": {"en": "₹49 (One-Time)", "hi": "₹49 (एकमुश्त)"}, "₹49 (One-Time)": {"en": "₹49 (One-Time)", "hi": "₹49 (एकमुश्त)"}, "⚡ अर्द्ध-अशुद्धियाँ (= 0.5 गलती)": {"en": "⚡ Half Mistakes (= 0.5 Error)", "hi": "⚡ अर्द्ध-अशुद्धियाँ (= 0.5 गलती)"}, "⚡ Half Mistakes (= 0.5 Error)": {"en": "⚡ Half Mistakes (= 0.5 Error)", "hi": "⚡ अर्द्ध-अशुद्धियाँ (= 0.5 गलती)"}, "⚡ अर्ध भ्रांति (= 0.5 गलती)": {"en": "⚡ Half Mistake (= 0.5 Error)", "hi": "⚡ अर्ध भ्रांति (= 0.5 गलती)"}, "⚡ Half Mistake (= 0.5 Error)": {"en": "⚡ Half Mistake (= 0.5 Error)", "hi": "⚡ अर्ध भ्रांति (= 0.5 गलती)"}, "❌ पूर्ण अशुद्धियाँ (= 1 गलती)": {"en": "❌ Full Mistakes (= 1 Error)", "hi": "❌ पूर्ण अशुद्धियाँ (= 1 गलती)"}, "❌ Full Mistakes (= 1 Error)": {"en": "❌ Full Mistakes (= 1 Error)", "hi": "❌ पूर्ण अशुद्धियाँ (= 1 गलती)"}, "❌ पूर्ण भ्रांति (= 1 गलती)": {"en": "❌ Full Mistake (= 1 Error)", "hi": "❌ पूर्ण भ्रांति (= 1 गलती)"}, "❌ Full Mistake (= 1 Error)": {"en": "❌ Full Mistake (= 1 Error)", "hi": "❌ पूर्ण भ्रांति (= 1 गलती)"}, "✅ जिन भ्रांतियों को नहीं गिना जाएगा": {"en": "✅ Ignored Errors (Not Counted)", "hi": "✅ जिन भ्रांतियों को नहीं गिना जाएगा"}, "✅ Ignored Errors (Not Counted)": {"en": "✅ Ignored Errors (Not Counted)", "hi": "✅ जिन भ्रांतियों को नहीं गिना जाएगा"}, "👨 पुरुष आवाज़ (मधुर - गंभीर व स्पष्ट)": {"en": "👨 Male Voice (Madhur - Deep & Clear)", "hi": "👨 पुरुष आवाज़ (मधुर - गंभीर व स्पष्ट)"}, "👨 Male Voice (Madhur - Deep & Clear)": {"en": "👨 Male Voice (Madhur - Deep & Clear)", "hi": "👨 पुरुष आवाज़ (मधुर - गंभीर व स्पष्ट)"}, "👩 महिला आवाज़ (स्वरा - तीक्ष्ण व स्पष्ट)": {"en": "👩 Female Voice (Swara - Sharp & Clear)", "hi": "👩 महिला आवाज़ (स्वरा - तीक्ष्ण व स्पष्ट)"}, "👩 Female Voice (Swara - Sharp & Clear)": {"en": "👩 Female Voice (Swara - Sharp & Clear)", "hi": "👩 महिला आवाज़ (स्वरा - तीक्ष्ण व स्पष्ट)"}, "📈 गति एवं त्रुटि प्रगति वक्र (पिछले 10 टेस्ट)": {"en": "📈 Speed & Error Trend Curve (Last 10 Tests)", "hi": "📈 गति एवं त्रुटि प्रगति वक्र (पिछले 10 टेस्ट)"}, "इन्स्क्रिप्ट हिंदी": {"en": "Inscript Hindi", "hi": "इन्स्क्रिप्ट हिंदी"}, "रेमिंगटन हिंदी": {"en": "Remington Hindi", "hi": "रेमिंगटन हिंदी"}, "Remington Hindi": {"en": "Remington Hindi", "hi": "रेमिंगटन हिंदी"}, "मंगल / यूनिकोड हिंदी": {"en": "Mangal / Unicode Hindi", "hi": "मंगल / यूनिकोड हिंदी"}, "Mangal / Unicode Hindi": {"en": "Mangal / Unicode Hindi", "hi": "मंगल / यूनिकोड हिंदी"}, "मंगल (रेमिंगटन गेल / इन्स्क्रिप्ट)": {"en": "Mangal (Remington Gail / Inscript)", "hi": "मंगल (रेमिंगटन गेल / इन्स्क्रिप्ट)"}, "Mangal (Remington Gail / Inscript)": {"en": "Mangal (Remington Gail / Inscript)", "hi": "मंगल (रेमिंगटन गेल / इन्स्क्रिप्ट)"}, "वर्तनी की भ्रांतियाँ": {"en": "Spelling Mistakes", "hi": "वर्तनी की भ्रांतियाँ"}, "वर्तनी की भूल पर": {"en": "On spelling error", "hi": "वर्तनी की भूल पर"}, "On spelling error": {"en": "On spelling error", "hi": "वर्तनी की भूल पर"}, "अतिरिक्त स्पेस देना": {"en": "Adding extra space", "hi": "अतिरिक्त स्पेस देना"}, "Adding extra space": {"en": "Adding extra space", "hi": "अतिरिक्त स्पेस देना"}, "स्पेस न देना": {"en": "Missing space", "hi": "स्पेस न देना"}, "Missing space": {"en": "Missing space", "hi": "स्पेस न देना"}, "किसी शब्द या अंक का": {"en": "Of any word or figure", "hi": "किसी शब्द या अंक का"}, "Of any word or figure": {"en": "Of any word or figure", "hi": "किसी शब्द या अंक का"}, "शब्द/अंकड़ों के": {"en": "Of words/figures", "hi": "शब्द/अंकड़ों के"}, "Of words/figures": {"en": "Of words/figures", "hi": "शब्द/अंकड़ों के"}, "शब्द/अंकड़ों के जोड़ने पर": {"en": "On adding words/figures", "hi": "शब्द/अंकड़ों के जोड़ने पर"}, "On adding words/figures": {"en": "On adding words/figures", "hi": "शब्द/अंकड़ों के जोड़ने पर"}, "प्रतिस्थापन पर": {"en": "On substitution", "hi": "प्रतिस्थापन पर"}, "On substitution": {"en": "On substitution", "hi": "प्रतिस्थापन पर"}, "Transposition": {"en": "Transposition", "hi": "अदला-बदली"}, "विराम चिह्न संबंधी भ्रांतियाँ:": {"en": "Punctuation Mistakes:", "hi": "विराम चिह्न संबंधी भ्रांतियाँ:"}, "Punctuation Mistakes:": {"en": "Punctuation Mistakes:", "hi": "विराम चिह्न संबंधी भ्रांतियाँ:"}, "(क) स्पेसिंग भ्रांतियाँ:": {"en": "(A) Spacing Mistakes:", "hi": "(क) स्पेसिंग भ्रांतियाँ:"}, "(A) Spacing Mistakes:": {"en": "(A) Spacing Mistakes:", "hi": "(क) स्पेसिंग भ्रांतियाँ:"}, "A. स्पेस संबंधी भ्रांतियाँ:": {"en": "A. Spacing Mistakes:", "hi": "A. स्पेस संबंधी भ्रांतियाँ:"}, "A. Spacing Mistakes:": {"en": "A. Spacing Mistakes:", "hi": "A. स्पेस संबंधी भ्रांतियाँ:"}, "स्वचालित बॉट्स": {"en": "Automated Bots", "hi": "स्वचालित बॉट्स"}, "Automated Bots": {"en": "Automated Bots", "hi": "स्वचालित बॉट्स"}, "एड-टेक": {"en": "Ed-Tech", "hi": "एड-टेक"}, "Ed-Tech": {"en": "Ed-Tech", "hi": "एड-टेक"}, "टंकण कौशल मूल्यांकन": {"en": "Typing Skill Evaluation", "hi": "टंकण कौशल मूल्यांकन"}, "Typing Skill Evaluation": {"en": "Typing Skill Evaluation", "hi": "टंकण कौशल मूल्यांकन"}, "प्रतिलिप्यंतरण/टाइप": {"en": "Transcription / Typing", "hi": "प्रतिलिप्यंतरण/टाइप"}, "Transcription / Typing": {"en": "Transcription / Typing", "hi": "प्रतिलिप्यंतरण/टाइप"}, "प्रमाणीकरण टोकन": {"en": "Authentication Token", "hi": "प्रमाणीकरण टोकन"}, "Authentication Token": {"en": "Authentication Token", "hi": "प्रमाणीकरण टोकन"}, "थीम प्राथमिकताओं": {"en": "Theme Preferences", "hi": "थीम प्राथमिकताओं"}, "Theme Preferences": {"en": "Theme Preferences", "hi": "थीम प्राथमिकताओं"}, "एक ही डिवाइस (कंप्यूटर / मोबाइल)": {"en": "Single Device (Computer / Mobile)", "hi": "एक ही डिवाइस (कंप्यूटर / मोबाइल)"}, "Single Device (Computer / Mobile)": {"en": "Single Device (Computer / Mobile)", "hi": "एक ही डिवाइस (कंप्यूटर / मोबाइल)"}, "आपके द्वारा दिए गए डिक्टेशन टेस्टों का 100% प्रामाणिक व वास्तविक मूल्यांकन": {"en": "100% Authentic & Real Evaluation of Your Dictation Tests", "hi": "आपके द्वारा दिए गए डिक्टेशन टेस्टों का 100% प्रामाणिक व वास्तविक मूल्यांकन"}, "100% Authentic & Real Evaluation of Your Dictation Tests": {"en": "100% Authentic & Real Evaluation of Your Dictation Tests", "hi": "आपके द्वारा दिए गए डिक्टेशन टेस्टों का 100% प्रामाणिक व वास्तविक मूल्यांकन"}, "आदेश:": {"en": "Instruction:", "hi": "आदेश:"}, "Instruction:": {"en": "Instruction:", "hi": "आदेश:"}, "स्पीड": {"en": "Speed", "hi": "स्पीड"}, "स्पीड ▴": {"en": "Speed ▴", "hi": "स्पीड ▴"}, "Speed ▴": {"en": "Speed ▴", "hi": "स्पीड ▴"}, "📄 स्टेनो PDF देखें": {"en": "📄 View Steno PDF", "hi": "📄 स्टेनो PDF देखें"}, "📄 View Steno PDF": {"en": "📄 View Steno PDF", "hi": "📄 स्टेनो PDF देखें"}, "मूल गति": {"en": "Original Speed", "hi": "मूल गति"}, "Original Speed": {"en": "Original Speed", "hi": "मूल गति"}, "(1.0x • मूल गति)": {"en": "(1.0x • Original Speed)", "hi": "(1.0x • मूल गति)"}, "(1.0x • Original Speed)": {"en": "(1.0x • Original Speed)", "hi": "(1.0x • मूल गति)"}, "(1.00x • मूल 80 WPM)": {"en": "(1.00x • Base 80 WPM)", "hi": "(1.00x • मूल 80 WPM)"}, "(1.00x • Base 80 WPM)": {"en": "(1.00x • Base 80 WPM)", "hi": "(1.00x • मूल 80 WPM)"}, "रामधारी गुप्ता खंड - 1": {"en": "Ramdhari Gupta Khand 1", "hi": "रामधारी गुप्ता खंड - 1"}, "रामधारी गुप्ता खंड - 2": {"en": "Ramdhari Gupta Khand 2", "hi": "रामधारी गुप्ता खंड - 2"}, "ऑडियो ध्यानपूर्वक सुनें और शुद्धता के साथ टाइप करें।": {"en": "Listen carefully to the audio and transcribe with accuracy.", "hi": "ऑडियो ध्यानपूर्वक सुनें और शुद्धता के साथ टाइप करें।"}, "Listen carefully to the audio and transcribe with accuracy.": {"en": "Listen carefully to the audio and transcribe with accuracy.", "hi": "ऑडियो ध्यानपूर्वक सुनें और शुद्धता के साथ टाइप करें।"}, "आशुलिपि आउटलाइन से टंकण करें।": {"en": "Type with maximum accuracy from your shorthand notes.", "hi": "आशुलिपि आउटलाइन से टंकण करें।"}, "Type with maximum accuracy from your shorthand notes.": {"en": "Type with maximum accuracy from your shorthand notes.", "hi": "आशुलिपि आउटलाइन से टंकण करें।"}, "ऑडियो सुनें और टाइप करें": {"en": "Listen to audio and type", "hi": "ऑडियो सुनें और टाइप करें"}, "Listen to audio and type": {"en": "Listen to audio and type", "hi": "ऑडियो सुनें और टाइप करें"}};

class StenoApp {
  constructor() {
    this.apiBase = '';
    this.token = localStorage.getItem('stenomaster_token') || null;
    this.currentLang = localStorage.getItem('stenomaster_app_lang') || 'hi';
    this.user = null;
    this.activeView = 'home';
    this.currentPassage = null;
    this.categories = [
      { id: 126, name: "रामधारी गुप्ता (खंड 1)", slug: "ramdhari-gupta-khand-1", passage_count: 100, free_count: 2, price: 49, icon: "📘" },
      { id: 129, name: "रामधारी गुप्ता (खंड 2)", slug: "ramdhari-gupta-khand-2", passage_count: 150, free_count: 2, price: 49, icon: "📙" },
      { id: 130, name: "आनंद पत्रिका अंक 01", slug: "anand-patrika-ank-01", passage_count: 17, free_count: 2, price: 49, icon: "📰" },
      { id: 131, name: "आनंद पत्रिका अंक 02", slug: "anand-patrika-ank-02", passage_count: 17, free_count: 2, price: 49, icon: "📰" }
    ];
    try {
      const cachedCats = localStorage.getItem('stenomaster_cached_categories');
      if (cachedCats) {
        const parsed = JSON.parse(cachedCats);
        if (Array.isArray(parsed) && parsed.length > 0) {
          this.categories = parsed;
        }
      }
    } catch(e) {}
    this.passages = [];
    this.bookmarks = new Set();
    this.selectedCategory = 'all';
    this.selectedLanguage = 'all';
    this.selectedDifficulty = 'all';
    this.searchQuery = '';
    this.currentExamRule = 'ssc_steno';
        this.subscriptionPlans = [
      { id: '1m', days: 30, price: 100, title_hi: '1 माह (30 दिन)', subtitle_hi: 'बेसिक मासिक अभ्यास', name: 'StenoMaster Pro — 1 Month' },
      { id: '3m', days: 90, price: 250, title_hi: '3 माह (90 दिन)', subtitle_hi: 'सबसे लोकप्रिय प्लान', savings: '₹50 की बचत', popular: true, name: 'StenoMaster Pro — 3 Months' },
      { id: '6m', days: 180, price: 450, title_hi: '6 माह (180 दिन)', subtitle_hi: 'सुपर सेवर प्लान', savings: '₹150 की बचत', name: 'StenoMaster Pro — 6 Months' },
      { id: '1y', days: 365, price: 800, title_hi: '1 वर्ष (365 दिन)', subtitle_hi: 'सर्वश्रेष्ठ वार्षिक मूल्य', savings: '₹400 की बचत', name: 'StenoMaster Pro — 1 Year' }
    ];
    this.selectedPlan = null;
    this.allPassages = [];
    this.selectedTypingSystem = localStorage.getItem('stenomaster_preferred_font') || localStorage.getItem('stenomaster_typing_mode') || 'mangal_unicode';
    if (this.selectedTypingSystem === 'krutidev') this.selectedTypingSystem = 'kruti_dev_010';

    // Restore cached user and passages immediately for instant 0ms startup
    try {
      const cachedUser = localStorage.getItem('stenomaster_user');
      if (cachedUser) {
        this.user = JSON.parse(cachedUser);
      }
    } catch(e) {}
    try {
      const cached = localStorage.getItem('stenomaster_cached_passages');
      if (cached) {
        this.allPassages = JSON.parse(cached);
        this.passages = [...this.allPassages];
      }
    } catch(e) {}
    // Automated Cache Versioning & Stale Data Busting
    const CURRENT_DATA_VERSION = 'v16.6_word_counts';
    try {
      if (localStorage.getItem('stenomaster_data_ver') !== CURRENT_DATA_VERSION) {
        localStorage.removeItem('stenomaster_cached_categories');
        localStorage.removeItem('stenomaster_cached_passages');
        localStorage.removeItem('stenomaster_cached_summary');
        try {
          for (let i = 0; i < sessionStorage.length; i++) {
            const k = sessionStorage.key(i);
            if (k && k.startsWith('stenomaster_cat_detail_')) sessionStorage.removeItem(k);
          }
        } catch(e) {}
        localStorage.setItem('stenomaster_data_ver', CURRENT_DATA_VERSION);
      }
    } catch(e) {}

    try {
      const cachedCats = localStorage.getItem('stenomaster_cached_categories');
      if (cachedCats) {
        const parsed = JSON.parse(cachedCats);
        this.categories = Array.isArray(parsed) ? parsed : [];
      }
    } catch(e) {}
    if (!this.categories || this.categories.length === 0) {
      // 0ms instant fallback seed: active user categories
      this.categories = [
        { id: 126, slug: 'ramdhari-gupta-khand-1', name: 'रामधारी गुप्ता (खंड 1)', passage_count: 100, free_count: 2, price: 49, icon_emoji: '📘' },
        { id: 129, slug: 'ramdhari-gupta-khand-2', name: 'रामधारी गुप्ता (खंड 2)', passage_count: 150, free_count: 2, price: 49, icon_emoji: '📙' },
        { id: 130, slug: 'anand-patrika-ank-01', name: 'आनंद पत्रिका अंक 01', passage_count: 17, free_count: 2, price: 49, icon_emoji: '📰' },
        { id: 131, slug: 'anand-patrika-ank-02', name: 'आनंद पत्रिका अंक 02', passage_count: 17, free_count: 2, price: 49, icon_emoji: '📰' },
        { id: 128, slug: 'cat-1789642826908', name: 'Harsh', passage_count: 4, free_count: 4, price: 0, icon_emoji: '⚡' }
      ];
    }
    this._categoryDetailCache = new Map();

    this.init();
  }

  getCanonicalWordCount(p) {
    if (!p) return 400;
    const catId = Number(p.category_id);
    const title = String(p.title || '');
    if (catId === 126 || catId === 129 || title.includes('खंड 1') || title.includes('खंड 2') || title.includes('खंड-1') || title.includes('खंड-2')) {
      return 400;
    }
    if (catId === 130 || title.includes('अंक 01') || title.includes('ank-01')) {
      return 800;
    }
    if (catId === 131 || title.includes('अंक 02') || title.includes('ank-02')) {
      const m = title.match(/Class\s*(\d+)/i);
      if (m && Number(m[1]) >= 13) return 1000;
      if (p.word_count && Number(p.word_count) >= 880) return 1000;
      return 800;
    }
    const raw = Number(p.word_count || 0);
    if (raw >= 340 && raw <= 540) return 400;
    if (raw >= 680 && raw <= 870) return 800;
    if (raw >= 880 && raw <= 1100) return 1000;
    return raw > 0 ? raw : 400;
  }

  setExamRule(rule, showNotification = true) {
    this.currentExamRule = rule === 'upsssc' ? 'upsssc' : 'ssc_steno';
    const sscBtn = document.getElementById('examRuleSscBtn');
    const upssscBtn = document.getElementById('examRuleUpssscBtn');

    if (this.currentExamRule === 'upsssc') {
      if (upssscBtn) {
        upssscBtn.style.background = '#7c3aed';
        upssscBtn.style.color = '#fff';
        upssscBtn.style.borderColor = '#7c3aed';
      }
      if (sscBtn) {
        sscBtn.style.background = 'transparent';
        sscBtn.style.color = 'var(--text-secondary)';
        sscBtn.style.borderColor = 'var(--border)';
      }
      if (showNotification) {
        this.showToast('🏛️ UPSSSC स्किल टेस्ट नियम सक्रिय (25 WPM + 5% त्रुटि सीमा)', 'info');
      }
    } else {
      if (sscBtn) {
        sscBtn.style.background = '#0284c7';
        sscBtn.style.color = '#fff';
        sscBtn.style.borderColor = '#0284c7';
      }
      if (upssscBtn) {
        upssscBtn.style.background = 'transparent';
        upssscBtn.style.color = 'var(--text-secondary)';
        upssscBtn.style.borderColor = 'var(--border)';
      }
      if (showNotification) {
        this.showToast('🎯 SSC स्टेनोग्राफर नियम सक्रिय (Grade C & D: 5%/7% कटऑफ)', 'info');
      }
    }
  }

  setPunctuationMode(mode, showNotification = true) {
    if (!['off', 'half', 'full'].includes(mode)) mode = 'half';
    this.currentPunctuationMode = mode;
    localStorage.setItem('stenomaster_punct_mode', mode);

    const offBtn = document.getElementById('punctModeOffBtn');
    const halfBtn = document.getElementById('punctModeHalfBtn');
    const fullBtn = document.getElementById('punctModeFullBtn');

    [offBtn, halfBtn, fullBtn].forEach(btn => {
      if (btn) btn.classList.remove('active');
    });

    if (mode === 'off' && offBtn) offBtn.classList.add('active');
    else if (mode === 'full' && fullBtn) fullBtn.classList.add('active');
    else if (halfBtn) halfBtn.classList.add('active');

    if (showNotification) {
      if (mode === 'off') {
        this.showToast('🚫 विराम चिह्न छूट सक्रिय: कॉमा / पूर्णविराम छूटने पर गलती नहीं कटेगी!', 'info');
      } else if (mode === 'full') {
        this.showToast('🔴 सख्त नियम सक्रिय: विराम चिह्न त्रुटि पर 1.0 पूर्ण गलती कटेगी!', 'warning');
      } else {
        this.showToast('🟡 SSC मानक सक्रिय: विराम चिह्न त्रुटि पर 0.5 आधी गलती कटेगी!', 'info');
      }
    }
  }

  setPreferredFont(font) {
    const normalizedFont = (font === 'krutidev' || font === 'kruti_dev_010') ? 'kruti_dev_010' : 'mangal_unicode';
    localStorage.setItem('stenomaster_preferred_font', normalizedFont);
    localStorage.setItem('stenomaster_typing_mode', normalizedFont === 'kruti_dev_010' ? 'krutidev' : 'mangal');
    this.selectedTypingSystem = normalizedFont;
    this.updateFontSwitcherUI();
    const fontName = normalizedFont === 'kruti_dev_010' ? 'कृति देव 010 (Kruti Dev)' : 'मंगल / यूनिकोड (Mangal / Unicode)';
    this.showToast(`⌨️ टाइपिंग फ़ॉन्ट चुना गया: ${fontName}`, 'info');
  }

  updateFontSwitcherUI() {
    const saved = localStorage.getItem('stenomaster_preferred_font') || this.selectedTypingSystem || 'mangal_unicode';
    const isKruti = saved === 'kruti_dev_010' || saved === 'krutidev';

    const mangalBtn = document.getElementById('classesFontMangalBtn');
    const krutiBtn = document.getElementById('classesFontKrutiBtn');

    if (mangalBtn) {
      mangalBtn.style.background = isKruti ? 'transparent' : '#0284c7';
      mangalBtn.style.color = isKruti ? 'var(--text-secondary)' : '#fff';
      mangalBtn.style.border = isKruti ? '1px solid var(--border)' : 'none';
    }
    if (krutiBtn) {
      krutiBtn.style.background = isKruti ? '#d97706' : 'transparent';
      krutiBtn.style.color = isKruti ? '#fff' : 'var(--text-secondary)';
      krutiBtn.style.border = isKruti ? 'none' : '1px solid var(--border)';
    }
  }

  // -------------------------------------------------------------------------
  // Browser Native-Style Top Loading Progress Bar
  // -------------------------------------------------------------------------
  startTopLoading() {
    this._activeLoadingOps = (this._activeLoadingOps || 0) + 1;
    const bar = document.getElementById('topLoadingProgressBar');
    if (!bar) return;

    bar.classList.remove('is-done');
    bar.classList.add('is-loading');

    // Safety Watchdog: Never let loading bar stay stuck longer than 2.5s
    clearTimeout(this._topLoadingWatchdog);
    this._topLoadingWatchdog = setTimeout(() => {
      this._activeLoadingOps = 0;
      this.finishTopLoading();
    }, 2500);

    if (this._activeLoadingOps === 1 || !this._topLoadingTimer) {
      bar.style.width = '28%';
      if (this._topLoadingTimer) clearInterval(this._topLoadingTimer);
      let progress = 28;
      this._topLoadingTimer = setInterval(() => {
        if (progress < 85) {
          progress += Math.max(1, (85 - progress) * 0.18);
          bar.style.width = `${progress}%`;
        }
      }, 120);
    }
  }

  finishTopLoading() {
    clearTimeout(this._topLoadingWatchdog);
    this._activeLoadingOps = Math.max(0, (this._activeLoadingOps || 1) - 1);
    const bar = document.getElementById('topLoadingProgressBar');
    if (!bar) return;

    if (this._activeLoadingOps === 0) {
      if (this._topLoadingTimer) {
        clearInterval(this._topLoadingTimer);
        this._topLoadingTimer = null;
      }
      bar.style.width = '100%';
      bar.classList.remove('is-loading');
      bar.classList.add('is-done');
      setTimeout(() => {
        if (this._activeLoadingOps === 0) {
          bar.classList.remove('is-done');
          bar.style.width = '0%';
        }
      }, 350);
    }
  }

  // -------------------------------------------------------------------------
  // Deep URL Hash Routing & Refresh Route Preservation
  // -------------------------------------------------------------------------
  restoreRouteOnLoad(customRoute = null) {
    if (window.location.pathname.startsWith('/practice') || window.location.pathname.endsWith('practice.html')) {
      return;
    }
    let route = customRoute;
    if (!route) {
      route = window.location.hash ? window.location.hash.replace(/^#\/?/, '') : '';
    }
    // When visiting root domain directly without hash, ALWAYS default to 'home'! Never restore stale transient views.
    if (!route) {
      route = 'home';
    }

    const isAdmin = Boolean(this.user && this.user.role === 'admin');

    const [pathPart, queryStr] = route.split('?');
    const path = pathPart.replace(/^\/+|\/+$/g, '');
    const params = {};
    if (queryStr) {
      queryStr.split('&').forEach(pair => {
        const [k, v] = pair.split('=');
        if (k) params[decodeURIComponent(k)] = decodeURIComponent(v || '');
      });
    }

    // 1. Admin route
    if (path.startsWith('admin')) {
      if (!isAdmin) {
        this.showToast('एडमिन एक्सेस के लिए एडमिन आईडी से लॉगिन करें।', 'warning');
        this.navigate('home', {}, true);
        return;
      }
      window.location.href = '/admin.html';
      return;
    }

    // 2. Typing Practice test session
    if (path === 'practice') {
      const passageId = params.id ? parseInt(params.id, 10) : null;
      if (passageId) {
        this.openPractice(passageId, params.system);
      } else {
        this.navigate('classes', {}, true);
      }
      return;
    }

    // 2b. Category detail direct URL restore
    if (path === 'category-detail') {
      const catId = params.id ? parseInt(params.id, 10) : null;
      if (catId) {
        this.openCategoryDetail(catId);
      } else {
        this.navigate('classes', {}, true);
      }
      return;
    }

    // 3. Result report - fallback to home if no active report exists
    if (path === 'result') {
      const reportContainer = document.getElementById('resultReportContainer');
      if (!reportContainer || !reportContainer.firstElementChild) {
        this.navigate(isAdmin ? 'admin' : 'home', {}, true);
        return;
      }
    }

    // 4. Known valid student views
    const validViews = [
      'home', 'classes', 'community', 'self-practice', 'subscription', 'result', 'my-practice',
      'progress', 'leaderboard', 'bookmarks', 'profile', 'refer',
      'notifications', 'settings', 'rules', 'category-detail', 'help'
    ];

    if (validViews.includes(path)) {
      this.navigate(path, params, false, true);
    } else {
      this.navigate(isAdmin ? 'admin' : 'home', {}, true);
    }
  }

  handleHashChange() {
    if (window.location.pathname.startsWith('/practice') || window.location.pathname.endsWith('practice.html')) {
      return;
    }
    if (!this.user || !this.token) return;
    const rawHash = window.location.hash ? window.location.hash.replace(/^#\/?/, '') : '';
    if (!rawHash) return;

    const [pathPart, queryStr] = rawHash.split('?');
    const path = pathPart.replace(/^\/+|\/+$/g, '');
    const params = {};
    if (queryStr) {
      queryStr.split('&').forEach(pair => {
        const [k, v] = pair.split('=');
        if (k) params[decodeURIComponent(k)] = decodeURIComponent(v || '');
      });
    }

    if (path.startsWith('admin')) {
      const isAdmin = Boolean(this.user && this.user.role === 'admin');
      if (isAdmin) {
        window.location.href = '/admin.html';
      }
      return;
    }

    if (path === 'subscription' || path === 'plans') {
      window.location.href = '/plans' + (queryStr ? `?${queryStr}` : '');
      return;
    }

    if (path === 'refer' || path === 'wallet') {
      window.location.href = '/wallet' + (queryStr ? `?${queryStr}` : '');
      return;
    }

    if (path === 'profile' || path === 'settings') {
      window.location.href = '/profile' + (queryStr ? `?${queryStr}` : '');
      return;
    }

    if (path === 'category-detail' && params.id) {
      const catId = parseInt(params.id, 10);
      if (this.currentCategoryId !== catId || this.activeView !== 'category-detail') {
        this.openCategoryDetail(catId);
      }
      return;
    }

    if (path === 'practice' && params.id) {
      if (!window.location.pathname.includes('/practice')) {
        window.location.href = `/practice?id=${params.id}` + (params.system ? `&system=${params.system}` : '');
      }
      return;
    }

    if (path !== this.activeView) {
      this.navigate(path, params, false, true);
    }
  }

  async init() {
    this.initTheme();
    const urlParams = new URLSearchParams(window.location.search);
    const queryTheme = urlParams.get('theme') || urlParams.get('auth_theme');
    const cachedAuthTheme = queryTheme || localStorage.getItem('stenomaster_auth_theme') || 'yellow';
    this.applyAuthTheme(cachedAuthTheme);
    this.initLanguage();
    this.initPWA();
    this.initNavigation();
    this.initSessionHeartbeat();
    this.captureReferralParam();

    // Check for Cashfree payment return redirect
    try {
      const urlParams = new URLSearchParams(window.location.search);
      const returnOrderId = urlParams.get('order_id');
      if (returnOrderId) {
        window.history.replaceState({}, document.title, window.location.pathname);
        setTimeout(() => {
          this.verifyCashfreeOrder(returnOrderId);
        }, 400);
      }

      // Check for Mistakes Drill (My Mistakes Notebook Test)
      const isCustomDrill = urlParams.get('custom_drill');
      const drillText = sessionStorage.getItem('stenomaster_custom_drill_text');
      if (isCustomDrill && drillText) {
        const drillTitle = sessionStorage.getItem('stenomaster_custom_drill_title') || '🎯 मेरी गलतियों का रिवीजन टेस्ट';
        this.currentPassage = {
          id: 999999,
          title: drillTitle,
          official_text: drillText,
          official_mangal_text: drillText,
          language: 'hindi',
          difficulty: 'hard',
          target_wpm: 60,
          duration_seconds: 180,
          instructions: 'गलतियों की डायरी से कठिन शब्दों का अभ्यास। प्रत्येक शब्द को शुद्धता से टाइप करें।',
          typing_system: 'mangal_unicode'
        };
        setTimeout(() => {
          this.startPracticeWithSystem('mangal_unicode');
        }, 600);
      }
    } catch(e) {}

    // Cross-tab real-time sync when Admin grants access, edits passages, or changes language
    window.addEventListener('storage', (e) => {
      if (e.key === 'stenomaster_passages_version' || e.key === 'stenomaster_cached_passages' || e.key === 'stenomaster_user_access_updated') {
        this.fetchCurrentUser().catch(() => {});
        this.loadCategories().catch(() => {});
        this.loadPassages(true).catch(() => {});
      }
      if (e.key === 'stenomaster_app_lang') {
        this.currentLang = e.newValue || 'hi';
        this.applyLanguage(this.currentLang, false);
      }
    });

    // Hashchange listener for smooth browser Back/Forward navigation
    window.addEventListener('hashchange', () => this.handleHashChange());

    // 0ms Instant Hydration: If token exists, display immediate view with zero delay
    if (this.token) {
      this.hideAuthGateway();
      if (this.user) {
        this.updateUserUI();
      }
      this.restoreRouteOnLoad();
      this.initStatsCarousel(); this.initHeroPosterCarousel(); this.renderHorizontalCategories();

      // Parallel background refresh without blocking page render
      Promise.all([
        this.fetchCurrentUser().catch((err) => {
          if (err && err.status === 401) {
            this.showAuthGateway('student');
          }
        }),
        this.loadCategories().catch(() => {}),
        this.loadPassages().catch(() => {})
      ]);
      return;
    }

    // Guest Mode: Allow unrestricted browsing of homepage, categories, and classes
    const hash = window.location.hash || '';
    const search = window.location.search || '';
    const isTryingAdmin = hash.toLowerCase().includes('admin') || search.toLowerCase().includes('admin');

    if (isTryingAdmin) {
      this.showAuthGateway('admin');
    } else {
      this.hideAuthGateway();
      this.updateUserUI();
      this.restoreRouteOnLoad();
      this.initStatsCarousel(); this.initHeroPosterCarousel(); this.renderHorizontalCategories();

      // Parallel background load of categories & dictations for guest browsing
      Promise.all([
        this.loadCategories().catch(() => {}),
        this.loadPassages().catch(() => {})
      ]);

      // Check if URL specifically requested login or signup (e.g. redirected from practice studio, result CTA, or purchase)
      const urlParams = new URLSearchParams(window.location.search);
      const authParam = (urlParams.get('auth') || '').toLowerCase();
      if (authParam === 'login' || authParam === 'register' || authParam === 'signup') {
        const retPractice = urlParams.get('return_practice');
        if (retPractice) {
          sessionStorage.setItem('pending_practice_id', retPractice);
        }
        const retTo = urlParams.get('return_to');
        if (retTo) {
          sessionStorage.setItem('pending_purchase_return', retTo);
        }
        const reason = urlParams.get('reason') || '';
        const saveDemo = urlParams.get('save_demo') === '1';
        let msg = null;
        if (!saveDemo && authParam === 'login') {
          msg = 'डिक्टेशन एवं टाइपिंग अभ्यास शुरू करने के लिए कृपया लॉगिन करें।';
          if (reason === 'purchase') {
            msg = 'सदस्यता प्लान या कोर्स खरीदने के लिए कृपया पहले लॉगिन करें।';
          } else if (reason === 'category') {
            msg = 'डिक्टेशन कैटेगरी अनलॉक करने के लिए कृपया पहले लॉगिन करें।';
          }
        }
        this.showAuthGateway('student', msg);
        if (authParam === 'register' || authParam === 'signup') {
          this.switchStudentAuthMode('signup');
        }
        if (saveDemo) {
          const subTitle = document.getElementById('authModalSubTitle');
          if (subTitle) {
            subTitle.textContent = 'खाता बनते ही आपका डेमो टेस्ट स्कोर, रैंक व हिस्ट्री स्वतः सेव हो जाएगी!';
          }
          this.showToast('🏆 अपना डेमो टेस्ट स्कोर व रैंक सेव करने के लिए फ्री अकाउंट बनाएं!', 'info');
        }
      }
    }
  }


  // -------------------------------------------------------------------------
  // Single-Device Session Heartbeat & Security Monitoring
  // -------------------------------------------------------------------------
  initSessionHeartbeat() {
    if (this.heartbeatTimer) clearInterval(this.heartbeatTimer);
    this.heartbeatTimer = setInterval(async () => {
      if (!this.token) return;
      try {
        const res = await fetch('/api/auth/session-status', {
          headers: { 'Authorization': `Bearer ${this.token}` }
        });
        const data = await res.json().catch(() => ({}));
        if (res.status === 401 && (data.error === 'concurrent_login' || data.code === 'CONCURRENT_LOGIN_DETECTED')) {
          this.handleConcurrentLoginEviction(data);
        }
      } catch (e) {
        // Ignore temporary network interruptions
      }
    }, 15000);
  }

  // -------------------------------------------------------------------------
  // Theme & PWA
  // -------------------------------------------------------------------------
  initTheme() {
    const savedTheme = localStorage.getItem('stenomaster_theme') || 'light';
    this.setTheme(savedTheme);
  }

  setTheme(theme) {
    const isDark = theme === 'dark';
    this.currentTheme = isDark ? 'dark' : 'light';
    document.documentElement.setAttribute('data-theme', this.currentTheme);
    localStorage.setItem('stenomaster_theme', this.currentTheme);

    // Update all theme buttons across top header, mobile navigation, and drawers
    document.querySelectorAll('.theme-toggle-btn, .sub-tool-btn[onclick*="toggleTheme"], #themeToggleBtn').forEach(btn => {
      btn.textContent = isDark ? '☀️' : '🌙';
      btn.title = isDark ? 'लाइट थीम में बदलें (Switch to Light Mode)' : 'डार्क थीम में बदलें (Switch to Dark Mode)';
      btn.setAttribute('aria-label', btn.title);
    });

    const subTheme = document.getElementById('mobileSubThemeIcon');
    if (subTheme) {
      subTheme.textContent = isDark ? '☀️' : '🌙';
    }

    const select = document.getElementById('settingsThemeSelect');
    if (select && select.value !== this.currentTheme) {
      select.value = this.currentTheme;
    }
  }

  toggleTheme() {
    const current = document.documentElement.getAttribute('data-theme') || localStorage.getItem('stenomaster_theme') || 'light';
    const nextTheme = current === 'dark' ? 'light' : 'dark';
    this.setTheme(nextTheme);
    const isEn = this.currentLang === 'en' || (this.currentCategoryData && this.currentCategoryData.language === 'english') || (this.currentCategory && String(this.currentCategory.slug || '').includes('kailash'));
    this.showToast(nextTheme === 'dark' ? (isEn ? '🌙 Dark Mode Activated' : '🌙 डार्क थीम सक्रिय') : (isEn ? '☀️ Light Mode Activated' : '☀️ लाइट थीम सक्रिय'), 'info');
  }

  // -------------------------------------------------------------------------
  // Option 3: Stats Carousel Controls (Mobile)
  // -------------------------------------------------------------------------
  initStatsCarousel() {
    const grid = document.getElementById('horizontalStatsGrid');
    if (!grid || grid._carouselInited) return;
    grid._carouselInited = true;
    grid.addEventListener('scroll', () => {
      const maxScroll = grid.scrollWidth - grid.clientWidth;
      if (maxScroll <= 0) return;
      const progress = grid.scrollLeft / maxScroll;
      const pageIndex = Math.min(2, Math.max(0, Math.round(progress * 2)));
      this.updateStatsCarouselDots(pageIndex);
    }, { passive: true });
  }

  scrollStatsCarousel(dir) {
    const grid = document.getElementById('horizontalStatsGrid');
    if (!grid) return;
    const scrollAmount = grid.clientWidth * 0.75;
    grid.scrollBy({ left: dir * scrollAmount, behavior: 'smooth' });
  }

  goToStatsPage(pageIndex) {
    const grid = document.getElementById('horizontalStatsGrid');
    if (!grid) return;
    const maxScroll = grid.scrollWidth - grid.clientWidth;
    const targetScroll = (maxScroll / 2) * pageIndex;
    grid.scrollTo({ left: targetScroll, behavior: 'smooth' });
    this.updateStatsCarouselDots(pageIndex);
  }

  updateStatsCarouselDots(activeIdx) {
    const dots = document.querySelectorAll('#statsCarouselDots .carousel-dot');
    dots.forEach((dot, idx) => {
      dot.classList.toggle('active', idx === activeIdx);
    });
  }

  // -------------------------------------------------------------------------
  // Internationalization (Hindi + English bilingual default vs Pure English UI)
  // Dictations, passages, audio and Hindi typing mechanics remain 100% untouched
  // -------------------------------------------------------------------------
  initLanguage() {
    this.currentLang = localStorage.getItem('stenomaster_app_lang') || 'hi';
    this.applyLanguage(this.currentLang, false);
  }

  t(key) {
    const dict = (typeof I18N_DICTIONARY !== 'undefined' && I18N_DICTIONARY[this.currentLang]) ? I18N_DICTIONARY[this.currentLang] : (typeof I18N_DICTIONARY !== 'undefined' ? I18N_DICTIONARY.hi : {});
    return (dict && dict[key] !== undefined) ? dict[key] : key;
  }

  setAppLanguage(lang, showToast = true) {
    this.currentLang = (lang === 'en') ? 'en' : 'hi';
    localStorage.setItem('stenomaster_app_lang', this.currentLang);
    this.applyLanguage(this.currentLang, showToast);
  }

  toggleAppLanguage() {
    this.setAppLanguage(this.currentLang === 'en' ? 'hi' : 'en', true);
  }

  applyLanguage(lang, showToast = false) {
    const isEn = lang === 'en';
    this.currentLang = isEn ? 'en' : 'hi';
    document.documentElement.setAttribute('data-app-lang', this.currentLang);
    document.documentElement.setAttribute('lang', isEn ? 'en' : 'hi');

    // Update all language toggle buttons (header/nav/etc)
    document.querySelectorAll('.lang-toggle-btn').forEach(btn => {
      btn.textContent = isEn ? '🌐 हिंदी' : '🌐 EN';
      btn.title = isEn ? 'Switch to Hindi Interface' : 'Switch to Pure English Interface';
      btn.setAttribute('aria-label', btn.title);
    });

    const subLang = document.getElementById('mobileSubLangText');
    if (subLang) {
      subLang.textContent = isEn ? '🌐 हिंदी' : '🌐 EN';
    }

    // Update settings dropdown if present on current page
    const select = document.getElementById('profileInterfaceLangSelect');
    if (select && select.value !== this.currentLang) {
      select.value = this.currentLang;
    }

    // Apply dictionary to elements with data-i18n attributes
    const dict = (typeof I18N_DICTIONARY !== 'undefined' && I18N_DICTIONARY[this.currentLang]) ? I18N_DICTIONARY[this.currentLang] : (typeof I18N_DICTIONARY !== 'undefined' ? I18N_DICTIONARY.hi : {});
    if (dict) {
      document.querySelectorAll('[data-i18n]').forEach(el => {
        const k = el.getAttribute('data-i18n');
        if (dict[k] !== undefined) {
          el.innerHTML = dict[k];
        }
      });
      document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
        const k = el.getAttribute('data-i18n-placeholder');
        if (dict[k] !== undefined) {
          el.setAttribute('placeholder', dict[k]);
        }
      });
      document.querySelectorAll('[data-i18n-title]').forEach(el => {
        const k = el.getAttribute('data-i18n-title');
        if (dict[k] !== undefined) {
          el.setAttribute('title', dict[k]);
        }
      });
    }

    // Re-render sidebar nav if container exists
    if (document.getElementById('sidebarNavItems')) {
      this.renderSidebarNav();
    }

    // Instantly update active category or class views if open
    const cIdInt = this.currentCategoryId ? parseInt(this.currentCategoryId, 10) : (this.currentCategory ? parseInt(this.currentCategory.id, 10) : 0);
    if (this.activeView === 'category-detail' && this.currentCategoryPassages && this.currentCategoryPassages.length) {
      this.renderCategoryPassagesList(this.currentCategoryPassages);
      const subEl = document.getElementById('catDetailSub');
      if (subEl) {
        const isAnand1 = (cIdInt === 130);
        const isAnand2 = (cIdInt === 131);
        const isRamdhari = (cIdInt === 126 || cIdInt === 129);
        const wordsTag = isAnand1 ? (isEn ? '800 words per dictation' : '800 शब्द प्रति डिक्टेशन') : (isAnand2 ? (isEn ? '800-1000 words per dictation' : '800-1000 शब्द प्रति डिक्टेशन') : (isEn ? '400 words per dictation' : '400 शब्द प्रति डिक्टेशन'));
        const speedTag = (isAnand1 || isAnand2) ? (isEn ? '90 WPM (Standard Audio)' : '90 WPM (मानक ऑडियो)') : (isEn ? '80-100 WPM • With Audio' : '80-100 WPM • ऑडियो सहित');
        subEl.textContent = isEn 
          ? `Total ${this.currentCategoryPassages.length} Dictations • ${wordsTag} • ${speedTag}`
          : `कुल ${this.currentCategoryPassages.length} डिक्टेशन्स • ${wordsTag} • ${speedTag}`;
      }
      const fAll = document.getElementById('catFilterAll');
      if (fAll) fAll.textContent = isEn ? 'All Classes' : 'सभी कक्षाएं';
      const fFree = document.getElementById('catFilterFree');
      if (fFree) fFree.textContent = isEn ? '🎁 Free Demo' : '🎁 फ्री डेमो';
    }
    if (this.activeView === 'categories' && this.categories && this.categories.length) {
      this.renderCategories();
    }

    // Update typing engine UI buttons if available (without touching typing passage or input)
    if (window.stenoTypingEngine) {
      if (typeof stenoTypingEngine.updateExamModeUI === 'function') stenoTypingEngine.updateExamModeUI();
      if (typeof stenoTypingEngine.updateFullscreenUI === 'function') stenoTypingEngine.updateFullscreenUI();
      if (typeof stenoTypingEngine.applyOtgMode === 'function') stenoTypingEngine.applyOtgMode();
      if (typeof stenoTypingEngine.updateBackspaceUI === 'function') stenoTypingEngine.updateBackspaceUI();
    }
    const kbBtn = document.getElementById('togglePracticeKeyboardBtn');
    if (kbBtn) {
      const drawer = document.getElementById('practiceKeyboardDrawer');
      const isOpen = drawer && drawer.style.display !== 'none';
      kbBtn.innerHTML = isOpen ? (isEn ? '⌨️ Keyboard: ON' : '⌨️ कीबोर्ड: चालू') : (isEn ? '⌨️ Keyboard: OFF' : '⌨️ कीबोर्ड: बंद');
    }

    // Practice Room Dynamic UI Elements Translation
    const stenoBtn = document.getElementById('practiceStenoNotesBtn');
    if (stenoBtn) {
      const isPdf = this.currentPassage && this.currentPassage.steno_notes_type === 'pdf';
      stenoBtn.textContent = isPdf 
        ? (isEn ? '📄 View Steno PDF' : '📄 स्टेनो PDF देखें') 
        : (isEn ? '📝 View Steno Outline' : '📝 स्टेनो आउटलाइन देखें');
    }
    const orderPrefixEl = document.getElementById('practiceOrderPrefix');
    if (orderPrefixEl) orderPrefixEl.textContent = isEn ? 'Instruction:' : 'आदेश:';

    const speedToggleText = document.querySelector('.speed-toggle-text');
    if (speedToggleText) speedToggleText.textContent = isEn ? 'Speed' : 'स्पीड';

    const instrEl = document.getElementById('practiceInstructions');
    if (instrEl) {
      const rawInstr = (this.currentPassage && this.currentPassage.instructions) ? this.currentPassage.instructions : '';
      if (isEn) {
        const m = rawInstr.match(/\(([^)]+)\)/);
        if (m && /[a-zA-Z]/.test(m[1])) instrEl.textContent = m[1].trim();
        else if (rawInstr.includes('आशुलिपि आउटलाइन')) instrEl.textContent = 'Type with maximum accuracy from your shorthand notes.';
        else instrEl.textContent = 'Listen carefully to the audio and transcribe with accuracy.';
      } else {
        instrEl.textContent = rawInstr ? rawInstr.replace(/\s*\([a-zA-Z0-9\s/&+\-.:]+\)/g, '').replace(/^आदेश:\s*/, '').trim() : (isEn ? 'Listen carefully to the audio and transcribe with accuracy.' : 'ऑडियो ध्यानपूर्वक सुनें और शुद्धता के साथ टाइप करें।');
      }
    }

    const catEl = document.getElementById('practiceCategoryName');
    if (catEl && this.currentPassage) {
      const foundCat = (this.categories || []).find(c => c.id === this.currentPassage.category_id);
      let catText = this.currentPassage.category_name || (foundCat && foundCat.name) || '';
      if (isEn && catText) {
        if (catText.includes('रामधारी') && catText.includes('1')) catText = 'Ramdhari Gupta Khand 1';
        else if (catText.includes('रामधारी') && catText.includes('2')) catText = 'Ramdhari Gupta Khand 2';
        else if (catText.includes('आनंद')) catText = 'Anand Monthly Magazine';
        else if (catText.includes('संपादकीय')) catText = 'Daily Editorial';
        else if (catText.includes('कोर्ट')) catText = 'Court / Legal';
      }
      catEl.innerHTML = catText ? '<hindi-root text="' + this.escapeHtml(catText) + '"></hindi-root>' : '';
      catEl.setAttribute('lang', isEn ? 'en' : 'hi');
    }

    const modeSelect = document.getElementById('typingModeSelect');
    if (modeSelect) {
      const optMangal = modeSelect.querySelector('option[value="mangal"]');
      if (optMangal) optMangal.textContent = isEn ? 'Mangal / Unicode Hindi' : 'मंगल / यूनिकोड हिंदी';
      const optKruti = modeSelect.querySelector('option[value="krutidev"]');
      if (optKruti) optKruti.textContent = isEn ? 'Kruti Dev 010' : 'कृति देव 010';
      const optInscript = modeSelect.querySelector('option[value="inscript"]');
      if (optInscript) optInscript.textContent = isEn ? 'Inscript Hindi' : 'इन्स्क्रिप्ट हिंदी';
      const optRemington = modeSelect.querySelector('option[value="remington"]');
      if (optRemington) optRemington.textContent = isEn ? 'Remington Hindi' : 'रेमिंगटन हिंदी';
    }

    if (window.stenoAudioPlayer) {
      if (typeof stenoAudioPlayer.updateWpmUI === 'function') {
        try { stenoAudioPlayer.updateWpmUI(); } catch (e) {}
      }
      if (typeof stenoAudioPlayer.updateCountdownUI === 'function') {
        try { stenoAudioPlayer.updateCountdownUI(); } catch (e) {}
      }
    }

    if (window.stenoTypingEngine) {
      if (typeof stenoTypingEngine.updateExamModeUI === 'function') stenoTypingEngine.updateExamModeUI();
      if (typeof stenoTypingEngine.updateFullscreenUI === 'function') stenoTypingEngine.updateFullscreenUI();
      if (typeof stenoTypingEngine.applyOtgMode === 'function') stenoTypingEngine.applyOtgMode();
      if (typeof stenoTypingEngine.updateBackspaceUI === 'function') stenoTypingEngine.updateBackspaceUI();
      if (typeof stenoTypingEngine.initMobilePlayerState === 'function') stenoTypingEngine.initMobilePlayerState();
    }

    const draftStatusEl = document.getElementById('draftStatusText');
    if (draftStatusEl) draftStatusEl.textContent = isEn ? 'Draft Saved' : 'सहेजा गया';

    const mobileGaugeTag = document.querySelector('.mobile-gauge-tag');
    if (mobileGaugeTag) mobileGaugeTag.textContent = isEn ? '⚡ Standard Exam Speed' : '⚡ मानक परीक्षा गति';

    const mobileGaugeSub = document.querySelector('.mobile-gauge-subtext');
    if (mobileGaugeSub) mobileGaugeSub.textContent = isEn ? 'Listen to dictation, write shorthand in notebook, then start typing below' : 'डिक्टेशन सुनकर नोटबुक में लिखें, फिर नीचे टाइपिंग शुरू करें';

    const btnStartMobile = document.getElementById('btnStartTypingMobile');
    if (btnStartMobile) {
      const span = btnStartMobile.querySelector('span');
      if (span) span.textContent = isEn ? '✍️ Start Typing from Shorthand Notes' : '✍️ नोटबुक से टाइपिंग शुरू करें';
    }

    const backAudioBtn = document.querySelector('.btn-back-to-audio');
    if (backAudioBtn) backAudioBtn.textContent = isEn ? '⏪ Audio Mode' : '⏪ ऑडियो मोड';

    const examRuleLabel = document.querySelector('[data-i18n="practice_exam_rule_label"]');
    if (examRuleLabel) examRuleLabel.textContent = isEn ? '🎯 Exam Rule:' : '🎯 परीक्षा नियम:';

    const punctLabel = document.querySelector('[data-i18n="practice_punct_label"]');
    if (punctLabel) punctLabel.textContent = isEn ? 'Punctuation:' : 'विराम चिह्न:';

    const timerLabel = document.querySelector('[data-i18n="practice_timer_label"]');
    if (timerLabel) timerLabel.textContent = isEn ? '⏱️ Typing Timer:' : '⏱️ टंकण समय:';

    // Instantly update active plan banner
    try { this.renderActivePlanBanner(); } catch (e) {}

    // Instantly update user UI (validity badge, header role)
    try { this.updateUserUI(); } catch (e) {}

    // Instantly update dashboard metrics cards
    try { this._applySummaryToDOM(this.userSummary || {}); } catch (e) {}

    // Run DOM-wide translation traversal (Strictly protecting core Hindi passages)
    try { this.translateDOM(document.body, this.currentLang); } catch (e) { console.error('translateDOM error:', e); }

    // Initialize or refresh dynamic mutation observer
    this.initLanguageObserver();

    if (showToast) {
      this.showToast(isEn ? '🌐 Interface language set to English' : '🌐 वेबसाइट भाषा हिंदी में सेट की गई', 'info');
    }
  }

  translateDOM(root = document.body, lang = this.currentLang) {
    if (!root) return;
    const isEn = (lang === 'en');
    const dict = window.STENO_UI_TRANSLATIONS || {};

    const isExcluded = (node) => {
      if (!node) return false;
      const el = (node.nodeType === Node.ELEMENT_NODE) ? node : node.parentElement;
      if (!el) return false;
      // Core Hindi passages & titles must NEVER be translated or modified!
      // Core Hindi passages & titles must NEVER be translated or modified!
      // Do NOT check [lang="hi"] on <html> or <body>!
      const langEl = el.closest('[lang="hi"]');
      if (langEl && langEl !== document.documentElement && langEl !== document.body) return true;
      if (el.closest('hindi-root, .notranslate, .skiptranslate, [translate="no"]')) return true;
      if (el.closest('#typingTextarea, #practicePassageTitle, #passageTextDisplay, #originalText, .passage-content, .hindi-passage, .hindi-text, .steno-outline-container, #stenoImageContainer, #stenoNotesModal img, #stenoNotesModal svg')) return true;
      if (el.classList && (el.classList.contains('hindi-passage') || el.classList.contains('passage-title-hindi') || el.classList.contains('raw-hindi-passage'))) return true;
      return false;
    };

    const walker = document.createTreeWalker(
      root,
      NodeFilter.SHOW_TEXT,
      {
        acceptNode: (node) => {
          if (!node.nodeValue || !node.nodeValue.trim()) return NodeFilter.FILTER_REJECT;
          if (isExcluded(node)) return NodeFilter.FILTER_REJECT;
          const parentTag = node.parentElement ? node.parentElement.tagName : '';
          if (['SCRIPT', 'STYLE', 'NOSCRIPT', 'TEXTAREA'].includes(parentTag)) return NodeFilter.FILTER_REJECT;
          return NodeFilter.FILTER_ACCEPT;
        }
      }
    );

    const nodes = [];
    while (walker.nextNode()) {
      nodes.push(walker.currentNode);
    }

    for (const node of nodes) {
      const originalText = node.nodeValue;
      const trimmed = originalText.trim();
      if (!trimmed) continue;

      // 1. Direct dictionary match
      if (dict[trimmed]) {
        const replacement = isEn ? dict[trimmed].en : dict[trimmed].hi;
        if (replacement && replacement !== trimmed) {
          node.nodeValue = originalText.replace(trimmed, replacement);
          continue;
        }
      }

      // 1b. Symbol / Emoji / Arrow stripped matching
      // Handles strings like "🚀 सबमिट करें" -> "🚀 Submit Practice" or "अभ्यास शुरू करें →" -> "Start Practice →"
      const mLead = trimmed.match(/^([\p{Extended_Pictographic}\u2600-\u27bf\ufe0f\s*•—➔▶→←+]+)(.+)$/u);
      if (mLead && mLead[2] && mLead[2].trim()) {
        const lead = mLead[1];
        const core = mLead[2].trim();
        if (dict[core]) {
          const rep = isEn ? dict[core].en : dict[core].hi;
          if (rep) {
            node.nodeValue = originalText.replace(trimmed, lead + rep);
            continue;
          }
        }
      }
      const mTrail = trimmed.match(/^(.+?)\s*([➔▶→←]+)$/u);
      if (mTrail && mTrail[1] && mTrail[1].trim()) {
        const core = mTrail[1].trim();
        const trail = mTrail[2];
        if (dict[core]) {
          const rep = isEn ? dict[core].en : dict[core].hi;
          if (rep) {
            node.nodeValue = originalText.replace(trimmed, rep + ' ' + trail);
            continue;
          }
        }
      }

      // 2. Bilingual Pattern Matching
      if (isEn) {
        // Pattern: "हिंदी (English)" -> "English" (remove bracketed Hindi / extract English)
        const mHiEn = trimmed.match(/^[\u0900-\u097F\s\d,.:;'"!?/\-+]+?\s*\(([\w\s/&+\-.:]+)\)$/);
        if (mHiEn) {
          node.nodeValue = originalText.replace(trimmed, mHiEn[1].trim());
          continue;
        }
        // Pattern: "English (हिंदी)" -> "English" (remove bracketed Hindi)
        const mEnHi = trimmed.match(/^([\w\s/&+\-.:]+?)\s*\([\u0900-\u097F\s\d,.:;'"!?/\-+]+\)$/);
        if (mEnHi) {
          node.nodeValue = originalText.replace(trimmed, mEnHi[1].trim());
          continue;
        }
        // Pattern: "हिंदी / English" -> "English"
        if (trimmed.includes('/') && /[\u0900-\u097F]/.test(trimmed) && /[a-zA-Z]/.test(trimmed)) {
          const parts = trimmed.split('/').map(p => p.trim());
          const eng = parts.find(p => /^[A-Za-z0-9\s&+\-.:]+$/.test(p));
          if (eng) {
            node.nodeValue = originalText.replace(trimmed, eng);
            continue;
          }
        }
      } else {
        // In Hindi Mode:
        // Pattern: "हिंदी (English)" -> "हिंदी" (strip bracketed English)
        const mHiEn = trimmed.match(/^([\u0900-\u097F\s\d,.:;'"!?/\-+]+?)\s*\([\w\s/&+\-.:]+\)$/);
        if (mHiEn) {
          node.nodeValue = originalText.replace(trimmed, mHiEn[1].trim());
          continue;
        }
        // Pattern: "English (हिंदी)" -> "हिंदी"
        const mEnHi = trimmed.match(/^[\w\s/&+\-.:]+?\s*\(([\u0900-\u097F\s\d,.:;'"!?/\-+]+)\)$/);
        if (mEnHi) {
          node.nodeValue = originalText.replace(trimmed, mEnHi[1].trim());
          continue;
        }
        // Pattern: "हिंदी / English" -> "हिंदी"
        if (trimmed.includes('/') && /[\u0900-\u097F]/.test(trimmed) && /[a-zA-Z]/.test(trimmed)) {
          const parts = trimmed.split('/').map(p => p.trim());
          const hi = parts.find(p => /[\u0900-\u097F]/.test(p));
          if (hi) {
            node.nodeValue = originalText.replace(trimmed, hi);
            continue;
          }
        }
      }
    }

    // Translate attributes: title, placeholder, aria-label
    const interactiveEls = root.querySelectorAll ? root.querySelectorAll('button[title], a[title], input[title], div[title], select[title], input[placeholder], [aria-label]') : [];
    interactiveEls.forEach(el => {
      if (isExcluded(el)) return;
      const title = el.getAttribute('title');
      if (title) {
        const tTrim = title.trim();
        if (dict[tTrim]) {
          el.setAttribute('title', isEn ? dict[tTrim].en : dict[tTrim].hi);
        } else if (isEn) {
          const m = tTrim.match(/^[\u0900-\u097F\s\d,.:;'"!?/\-+]+?\s*\(([\w\s/&+\-.:]+)\)$/);
          if (m) el.setAttribute('title', m[1].trim());
        } else {
          const m = tTrim.match(/^([\u0900-\u097F\s\d,.:;'"!?/\-+]+?)\s*\([\w\s/&+\-.:]+\)$/);
          if (m) el.setAttribute('title', m[1].trim());
        }
      }
      const ph = el.getAttribute('placeholder');
      if (ph) {
        const pTrim = ph.trim();
        if (dict[pTrim]) {
          el.setAttribute('placeholder', isEn ? dict[pTrim].en : dict[pTrim].hi);
        }
      }
      const aria = el.getAttribute('aria-label');
      if (aria) {
        const aTrim = aria.trim();
        if (dict[aTrim]) {
          el.setAttribute('aria-label', isEn ? dict[aTrim].en : dict[aTrim].hi);
        }
      }
    });
  }

  initLanguageObserver() {
    if (this._langObserver) return;
    let debounceTimer = null;
    this._langObserver = new MutationObserver((mutations) => {
      if (debounceTimer) clearTimeout(debounceTimer);
      debounceTimer = setTimeout(() => {
        this.translateDOM(document.body, this.currentLang);
        if (this.activeView === 'practice' && this.currentPassage && typeof this.syncPracticeTypingModeUI === 'function') {
          this.syncPracticeTypingModeUI();
        }
      }, 50);
    });
    this._langObserver.observe(document.body, { childList: true, subtree: true });
  }

  initPWA() {
    this.deferredPwaPrompt = null;

    // Purge fake or stale test results from browser localStorage
    try {
      localStorage.removeItem('stenomaster_recent_results');
    } catch (e) {}

    // 1. Purge plain-text passwords and legacy admin credentials from browser storage
    try {
      localStorage.removeItem('stenomaster_saved_admin_creds');
      const stuRaw = localStorage.getItem('stenomaster_saved_student_creds');
      if (stuRaw) {
        const parsed = JSON.parse(stuRaw);
        if (parsed.password || parsed.email_or_username === 'student@stenomaster.com') {
          delete parsed.password;
          if (parsed.email_or_username === 'student@stenomaster.com') {
            localStorage.removeItem('stenomaster_saved_student_creds');
          } else {
            localStorage.setItem('stenomaster_saved_student_creds', JSON.stringify(parsed));
          }
        }
      }
    } catch (e) {}

    // 2. Auto purge all browser caches when app version updates
    const APP_VERSION = 'v13.5';
    if (localStorage.getItem('stenomaster_client_version') !== APP_VERSION) {
      localStorage.setItem('stenomaster_client_version', APP_VERSION);
      if ('caches' in window) {
        caches.keys().then(names => names.forEach(n => caches.delete(n))).catch(() => {});
      }
    }

    if ('serviceWorker' in navigator) {
      const CURRENT_SW_VERSION = 'v17.1';

      // Step 1: Unregister ALL stale/old service workers first
      navigator.serviceWorker.getRegistrations().then((registrations) => {
        const staleUnregistrations = registrations.filter((reg) => {
          const swUrl = reg.active?.scriptURL || reg.installing?.scriptURL || reg.waiting?.scriptURL || '';
          // Keep only registrations pointing to our current version
          return !swUrl.includes(CURRENT_SW_VERSION);
        });
        if (staleUnregistrations.length > 0) {
          console.log(`[SW] Unregistering ${staleUnregistrations.length} stale service worker(s)...`);
          Promise.all(staleUnregistrations.map((reg) => reg.unregister()))
            .then(() => {
              // Clear ALL stale caches
              if ('caches' in window) {
                caches.keys().then((keys) => {
                  keys.forEach((key) => {
                    if (!key.includes('v17.1')) {
                      caches.delete(key);
                      console.log('[SW] Cleared stale cache:', key);
                    }
                  });
                });
              }
            });
        }
      }).catch(() => {});

      // Step 2: Register the current SW
      navigator.serviceWorker.register('/service-worker.js?v=17.0')
        .then((reg) => {
          reg.update().catch(() => {});
          reg.addEventListener('updatefound', () => {
            const newWorker = reg.installing;
            if (newWorker) {
              newWorker.addEventListener('statechange', () => {
                if (newWorker.state === 'installed' && navigator.serviceWorker.controller) {
                  // Auto reload at most once per session to prevent infinite reload loops
                  if (!sessionStorage.getItem('stenomaster_sw_updated_once')) {
                    sessionStorage.setItem('stenomaster_sw_updated_once', 'true');
                    window.location.reload();
                  }
                }
              });
            }
          });
        })
        .catch(err => console.warn('ServiceWorker error:', err));
    }

    window.addEventListener('beforeinstallprompt', (e) => {
      e.preventDefault();
      this.deferredPwaPrompt = e;
      const installBtn = document.getElementById('pwaInstallBtn');
      if (installBtn) {
        installBtn.style.display = 'inline-flex';
      }
      this.showPwaInstallPopup();
    });

    window.addEventListener('appinstalled', () => {
      this.deferredPwaPrompt = null;
      const installBtn = document.getElementById('pwaInstallBtn');
      if (installBtn) installBtn.style.display = 'none';
      this.dismissPwaPopup(true);
      this.showToast('🎉 StenoMaster ऐप सफलतापूर्वक इंस्टॉल हो गया!', 'success');
    });

    // Mount Mobile Download App Popup on Page Load
    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', () => {
        this.mountPwaInstallPopup();
        this.checkGlobalCampaignBanner();
      });
    } else {
      this.mountPwaInstallPopup();
      this.checkGlobalCampaignBanner();
    }
  }

  mountPwaInstallPopup() {
    const isStandalone = window.matchMedia('(display-mode: standalone)').matches || window.navigator.standalone === true;
    if (isStandalone) return;

    if (sessionStorage.getItem('pwa_popup_dismissed') === '1') return;

    if (!document.getElementById('mobilePwaInstallPopup')) {
      const popupDiv = document.createElement('div');
      popupDiv.id = 'mobilePwaInstallPopup';
      popupDiv.className = 'mobile-pwa-popup';
      popupDiv.innerHTML = `
        <div class="mobile-pwa-popup-content">
          <div class="mobile-pwa-popup-left">
            <div class="mobile-pwa-app-icon">🎓</div>
            <div class="mobile-pwa-app-info">
              <div class="mobile-pwa-app-title">
                <strong>StenoMaster App</strong>
                <span class="pwa-verified-badge">✓ Free (2MB)</span>
              </div>
              <div class="mobile-pwa-app-desc">
                ${this.currentLang === 'en' ? 'Download App for Faster Steno Practice' : 'फ़ास्ट स्टेनो अभ्यास के लिए ऐप डाउनलोड करें'}
              </div>
            </div>
          </div>
          <div class="mobile-pwa-popup-actions">
            <button type="button" class="btn-pwa-download" onclick="stenoApp.triggerPwaInstall()">
              <span>📲</span> <span>Install App</span>
            </button>
            <button type="button" class="btn-pwa-close" onclick="stenoApp.dismissPwaPopup()" aria-label="Close" title="${this.currentLang === 'en' ? 'Maybe Later' : 'बाद में'}">✕</button>
          </div>
        </div>
      `;
      document.body.appendChild(popupDiv);
    }

    if (!document.getElementById('pwaInstallGuideModal')) {
      const isEn = this.currentLang === 'en';
      const guideModal = document.createElement('div');
      guideModal.id = 'pwaInstallGuideModal';
      guideModal.className = 'pwa-guide-modal';
      guideModal.innerHTML = `
        <div class="pwa-guide-card">
          <button type="button" class="btn-pwa-close" onclick="stenoApp.closePwaGuideModal()" style="position:absolute; top:14px; right:14px;">✕</button>
          <div style="font-size:2.4rem; margin-bottom:8px;">📱</div>
          <h3 style="margin:0; font-size:1.15rem; font-weight:800; color:#0f172a;">${isEn ? 'Download StenoMaster App' : 'StenoMaster ऐप डाउनलोड करें'}</h3>
          <p style="font-size:0.8rem; color:#64748b; margin:4px 0 16px 0;">${isEn ? 'Install the web app in Chrome in just 2 seconds:' : 'क्रोम ब्राउज़र में सिर्फ 2 सेकंड में ऐप इंस्टॉल करें:'}</p>
          
          <div class="pwa-step-row">
            <div class="pwa-step-num">1</div>
            <div style="font-size:0.82rem; color:#1e293b; line-height:1.4;">
              ${isEn ? 'In Chrome, click the <strong>⋮ (3-dots menu)</strong> in top-right corner.' : 'Chrome में सबसे ऊपर दाईं तरफ <strong>⋮ (3 बिंदु मेनू)</strong> पर क्लिक करें।'}
            </div>
          </div>

          <div class="pwa-step-row">
            <div class="pwa-step-num">2</div>
            <div style="font-size:0.82rem; color:#1e293b; line-height:1.4;">
              ${isEn ? 'Select <strong>"Install app"</strong> or <strong>"Add to Home screen"</strong> in the menu.' : 'मेनू में <strong>"Install app"</strong> या <strong>"Add to Home screen"</strong> चुनें।'}
            </div>
          </div>

          <div class="pwa-step-row">
            <div class="pwa-step-num">3</div>
            <div style="font-size:0.82rem; color:#1e293b; line-height:1.4;">
              ${isEn ? 'Tap <strong>"Install"</strong> — the app will appear right on your screen!' : '<strong>"Install"</strong> पर टैप करें — ऐप सीधे आपके मोबाइल स्क्रीन पर आ जाएगा!'}
            </div>
          </div>

          <button type="button" class="btn-primary" onclick="stenoApp.closePwaGuideModal()" style="width:100%; margin-top:18px; padding:10px 16px; font-size:0.9rem; font-weight:800; border-radius:12px; background:linear-gradient(135deg, #0284c7, #2563eb); border:none; color:#fff; cursor:pointer;">
            ${isEn ? 'Got It' : 'समझ गया (Got It)'}
          </button>
        </div>
      `;
      document.body.appendChild(guideModal);
    }

    setTimeout(() => {
      this.showPwaInstallPopup();
    }, 1200);
  }

  showPwaInstallPopup() {
    const isStandalone = window.matchMedia('(display-mode: standalone)').matches || window.navigator.standalone === true;
    if (isStandalone) return;
    if (sessionStorage.getItem('pwa_popup_dismissed') === '1' || localStorage.getItem('pwa_installed_permanent') === '1') return;

    // Never show install popup on typing or practice pages to prevent covering editor/controls
    if (window.location.pathname.startsWith('/practice') || window.location.pathname.endsWith('practice.html') || this.activeView === 'practice') {
      return;
    }

    const popup = document.getElementById('mobilePwaInstallPopup');
    if (popup) {
      popup.classList.add('visible');
    }
  }

  dismissPwaPopup(permanent = false) {
    const popup = document.getElementById('mobilePwaInstallPopup');
    if (popup) {
      popup.classList.remove('visible');
    }
    sessionStorage.setItem('pwa_popup_dismissed', '1');
    if (permanent) {
      localStorage.setItem('pwa_installed_permanent', '1');
    }
  }

  triggerPwaInstall() {
    if (this.deferredPwaPrompt) {
      this.deferredPwaPrompt.prompt();
      this.deferredPwaPrompt.userChoice.then((choiceResult) => {
        if (choiceResult && choiceResult.outcome === 'accepted') {
          this.dismissPwaPopup(true);
          this.showToast('🎉 StenoMaster ऐप डाउनलोड हो रहा है!', 'success');
        }
        this.deferredPwaPrompt = null;
      });
    } else {
      this.openPwaGuideModal();
    }
  }

  openPwaGuideModal() {
    const modal = document.getElementById('pwaInstallGuideModal');
    if (modal) {
      modal.classList.add('open');
    }
  }

  closePwaGuideModal() {
    const modal = document.getElementById('pwaInstallGuideModal');
    if (modal) {
      modal.classList.remove('open');
    }
  }

  installPwaApp() {
    this.triggerPwaInstall();
  }

  dismissCampaignBanner() {
    try {
      sessionStorage.setItem('steno_campaign_banner_dismissed', '1');
    } catch (e) {}
    const banner = document.getElementById('globalCampaignStudentBanner');
    if (banner) {
      banner.style.display = 'none';
      banner.remove();
    }
  }

  // -------------------------------------------------------------------------
  // Global Campaign Offer - Integrated inside Dashboard Hero Poster
  // -------------------------------------------------------------------------
  async checkGlobalCampaignBanner() {
    // Top banner is deprecated & cleanly removed in favor of integrated poster offer pill
    const existing = document.getElementById('globalCampaignStudentBanner');
    if (existing) existing.remove();

    try {
      const res = await fetch('/api/campaign-status');
      if (!res.ok) return;
      const data = await res.json();

      const badgeEl = document.getElementById('posterOfferBadge');
      const textEl = document.getElementById('posterOfferText');
      const pillEl = document.getElementById('posterOfferPill');

      if (!data || !data.enabled) {
        if (badgeEl) badgeEl.textContent = '🔥 स्पेशल ऑफर';
        if (textEl) textEl.innerHTML = 'स्टेनो प्रो पास पर <strong>56% की भारी छूट</strong> • मात्र ₹100 से शुरू →';
        return;
      }

      const theme = data.theme || 'gold';
      const themeIcons = {
        diwali: '🪔',
        tricolor: '🇮🇳',
        holi: '🎨',
        newyear: '🎆',
        fire: '🔥',
        emerald: '🌿',
        gold: '✨'
      };
      const themeIcon = themeIcons[theme] || '✨';

      if (badgeEl) {
        badgeEl.textContent = `${themeIcon} ${data.badge_text || 'स्पेशल ऑफर'}`;
      }
      if (textEl) {
        textEl.innerHTML = `<strong>${this.escapeHtml(data.banner_message || 'विशेष छूट सक्रिय')}</strong> • तुरंत लाभ उठाएं →`;
      }
      if (pillEl) {
        pillEl.style.display = 'inline-flex';
      }
    } catch (err) {
      console.warn('Campaign status check notice:', err);
    }
  }

  // -------------------------------------------------------------------------
  // API Helper
  // -------------------------------------------------------------------------
  async apiCall(endpoint, method = 'GET', body = null, timeoutMs = 25000) {
    const isBackground = endpoint.includes('/session-status');
    if (!isBackground) {
      this.startTopLoading();
    }

    const headers = { 'Content-Type': 'application/json' };
    if (this.token) {
      headers['Authorization'] = `Bearer ${this.token}`;
    }
    if (method === 'GET') {
      headers['Cache-Control'] = 'no-cache, no-store, must-revalidate';
      headers['Pragma'] = 'no-cache';
    }

    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), timeoutMs);

    const opts = { method, headers, signal: controller.signal };
    if (method === 'GET') {
      opts.cache = 'no-cache';
    }
    if (body) {
      opts.body = JSON.stringify(body);
    }

    try {
      const response = await fetch(endpoint, opts);
      clearTimeout(timer);
      const data = await response.json().catch(() => ({}));

      if (!response.ok) {
        // Check for Single-Device Eviction (Another login detected)
        if (response.status === 401 && (data.error === 'concurrent_login' || data.code === 'CONCURRENT_LOGIN_DETECTED')) {
          this.handleConcurrentLoginEviction(data);
          const err = new Error(data.message || 'आपका खाता किसी अन्य डिवाइस पर लॉगिन हो गया है।');
          err.status = 401;
          err.concurrent = true;
          throw err;
        }

        const err = new Error(data.error || 'Server request failed');
        err.status = response.status;
        throw err;
      }
      return data;
    } catch (err) {
      clearTimeout(timer);
      if (err.name === 'AbortError') {
        const timeoutErr = new Error('सर्वर से प्रतिक्रिया में अधिक समय लगा (Network Timeout)');
        timeoutErr.status = 408;
        throw timeoutErr;
      }
      throw err;
    } finally {
      if (!isBackground) {
        this.finishTopLoading();
      }
    }
  }

  // -------------------------------------------------------------------------
  // Authentication Gateway & Role Selection
  // -------------------------------------------------------------------------
  showAuthGateway(tab = 'student', inlineError = null) {
    // Fix: On practice page, redirect to homepage for re-login instead of showing blank screen
    if (window.location.pathname.startsWith('/practice') || window.location.pathname.endsWith('practice.html')) {
      const practiceId = new URLSearchParams(window.location.search).get('id') || '';
      const returnUrl = practiceId ? `/?auth=login&return_practice=${practiceId}` : '/?auth=login';
      window.location.replace(returnUrl);
      return;
    }

    const gateway = document.getElementById('authGatewayView');
    if (gateway) gateway.style.display = 'flex';
    document.body.style.overflow = 'hidden';

    const hash = window.location.hash || '';
    const search = window.location.search || '';
    const isExplicitAdmin = hash.toLowerCase().includes('admin') || search.toLowerCase().includes('admin');

    const tabAdminBtn = document.getElementById('tabAdminBtn');
    const authControl = document.querySelector('.auth-segmented-control');
    if (tabAdminBtn) {
      tabAdminBtn.style.display = 'inline-flex';
    }
    if (authControl) {
      authControl.style.display = 'flex';
    }

    if (isExplicitAdmin && tab !== 'admin') {
      tab = 'admin';
    }

    this.switchAuthTab(tab);
    this.loadSavedCredentials();
    this.initGoogleAuth();

    const stuErr = document.getElementById('stuAuthError');
    const adminErr = document.getElementById('adminAuthError');
    if (stuErr) { stuErr.style.display = 'none'; stuErr.textContent = ''; }
    if (adminErr) { adminErr.style.display = 'none'; adminErr.textContent = ''; }

    if (inlineError) {
      const errBox = tab === 'admin' ? adminErr : stuErr;
      if (errBox) {
        errBox.style.display = 'flex';
        errBox.textContent = inlineError;
      }
    }
  }

  hideAuthGateway() {
    document.documentElement.classList.remove('no-auth-session');
    const gateway = document.getElementById('authGatewayView');
    if (gateway) gateway.style.display = 'none';
    document.body.style.overflow = '';
  }

  loadSavedCredentials() {
    // 1. Student Saved Credentials (Remember ID only - NEVER password)
    try {
      const stuRaw = localStorage.getItem('stenomaster_saved_student_creds');
      const emailInp = document.getElementById('stuAuthEmail');
      const passInp = document.getElementById('stuAuthPassword');

      if (stuRaw) {
        const stuCreds = JSON.parse(stuRaw);
        if (stuCreds && stuCreds.email_or_username) {
          if (emailInp && !emailInp.value) emailInp.value = stuCreds.email_or_username || '';
        }
      }
      // Security: Never prefill password from localStorage
      if (passInp) passInp.value = '';
    } catch (e) {
      console.warn('Failed to load saved student credentials', e);
    }

    // 2. Admin Credentials: Never remember or prefill in browser
    try {
      localStorage.removeItem('stenomaster_saved_admin_creds');
    } catch (e) {}
  }

  clearSavedStudentCreds() {
    localStorage.removeItem('stenomaster_saved_student_creds');
    const emailInp = document.getElementById('stuAuthEmail');
    const passInp = document.getElementById('stuAuthPassword');
    const card = document.getElementById('stuQuickLoginCard');
    const clearBtn = document.getElementById('stuClearSavedCredsBtn');
    if (emailInp) emailInp.value = '';
    if (passInp) passInp.value = '';
    if (card) card.style.display = 'none';
    if (clearBtn) clearBtn.style.display = 'none';
    this.showToast('सहेजी गई छात्र लॉगिन जानकारी हटा दी गई।', 'info');
  }

  clearSavedAdminCreds() {
    localStorage.removeItem('stenomaster_saved_admin_creds');
    const emailInp = document.getElementById('adminAuthEmail');
    const passInp = document.getElementById('adminAuthPassword');
    const card = document.getElementById('adminQuickLoginCard');
    const clearBtn = document.getElementById('adminClearSavedCredsBtn');
    if (emailInp) emailInp.value = '';
    if (passInp) passInp.value = '';
    if (card) card.style.display = 'none';
    if (clearBtn) clearBtn.style.display = 'none';
  }

  oneClickStudentLogin() {
    // Safe prompt for password
    const stuRaw = localStorage.getItem('stenomaster_saved_student_creds');
    if (!stuRaw) {
      this.showToast('कृपया मोबाइल/ईमेल एवं पासवर्ड दर्ज करके लॉगिन करें।', 'info');
      return;
    }
    const stuCreds = JSON.parse(stuRaw);
    const emailInp = document.getElementById('stuAuthEmail');
    const passInp = document.getElementById('stuAuthPassword');
    if (emailInp && stuCreds.email_or_username) emailInp.value = stuCreds.email_or_username;
    if (passInp && !passInp.value) {
      passInp.focus();
      this.showToast('सुरक्षा के लिए कृपया अपना पासवर्ड दर्ज करें।', 'info');
      return;
    }
    this.handleStudentLogin();
  }

  oneClickAdminLogin() {
    this.showToast('कृपया अपना अधिकृत एडमिन ईमेल एवं पासवर्ड दर्ज करें।', 'info');
    const emailInp = document.getElementById('adminAuthEmail');
    if (emailInp) emailInp.focus();
  }

  async initGoogleAuth() {
    try {
      if (this._googleAuthInitialized) return;
      const res = await this.apiCall('/api/settings');
      const settings = res.settings || {};
      const urlParams = new URLSearchParams(window.location.search);
      const queryTheme = urlParams.get('theme') || urlParams.get('auth_theme');
      if (queryTheme) {
        this.applyAuthTheme(queryTheme);
      } else if (settings.login_theme) {
        this.applyAuthTheme(settings.login_theme);
      }
      this.googleClientId = (settings.google_client_id || '').trim();
      this.googleAuthEnabled = settings.google_auth_enabled !== '0';

      const sec = document.getElementById('googleAuthSection');
      if (sec && !this.googleAuthEnabled) {
        sec.style.display = 'none';
        return;
      }

      const tryRender = () => {
        if (this.googleClientId && window.google && window.google.accounts && window.google.accounts.id) {
          window.google.accounts.id.initialize({
            client_id: this.googleClientId,
            callback: (response) => this.handleGoogleAuthResponse(response),
            auto_select: false
          });

          const container = document.getElementById('googleSignInButtonContainer');
          if (container) {
            container.innerHTML = '';
            window.google.accounts.id.renderButton(container, {
              type: 'standard',
              theme: 'outline',
              size: 'large',
              text: 'continue_with',
              shape: 'rectangular',
              logo_alignment: 'left',
              width: 320
            });
          }
          this._googleAuthInitialized = true;
        }
      };

      if (window.google && window.google.accounts) {
        tryRender();
      } else {
        let attempts = 0;
        const checkTimer = setInterval(() => {
          attempts++;
          if ((window.google && window.google.accounts) || attempts > 15) {
            clearInterval(checkTimer);
            if (window.google && window.google.accounts) tryRender();
          }
        }, 200);
      }
    } catch (e) {
      console.warn('Google Auth init check:', e);
    }
  }

  triggerGoogleAuth() {
    if (this.googleClientId && window.google && window.google.accounts && window.google.accounts.id) {
      window.google.accounts.id.prompt();
    } else {
      this.showToast('Google Client ID अभी एडमिन द्वारा सेट नहीं की गई है। कृपया नीचे दिए गए फ़ॉर्म से लॉगिन करें।', 'info');
    }
  }

  async handleGoogleAuthResponse(googleResp) {
    if (!googleResp || !googleResp.credential) {
      this.showToast('Google प्रमाणीकरण रद्द कर दिया गया।', 'warning');
      return;
    }

    try {
      this.showToast('Google से सत्यापन हो रहा है... ⏳', 'info');
      const res = await this.apiCall('/api/auth/google', 'POST', {
        credential: googleResp.credential,
        referral_code: localStorage.getItem('stenomaster_pending_referral') || ''
      });

      this.token = res.token;
      this.user = res.user;
      localStorage.setItem('stenomaster_token', this.token);
      localStorage.removeItem('stenomaster_pending_referral');
      localStorage.setItem('stenomaster_user', JSON.stringify(this.user));

      this.closeModal('loginModal');
      this.hideAuthGateway();
      this.updateUserUI();

      // Hydrate categories and passages in background without blocking successful login
      try {
        await Promise.all([this.loadCategories(), this.loadPassages()]);
      } catch (hydrateErr) {
        console.warn('Background data hydration warning:', hydrateErr);
      }

      const welcomeMsg = res.is_new 
        ? `स्वागतम्, ${this.user.display_name || this.user.username}! आपका नया छात्र खाता (ID: ${this.user.student_code || ''}) बन गया है 🎉` 
        : `स्वागतम्, ${this.user.display_name || this.user.username}! Google से लॉगिन सफल! 👋`;
      this.showToast(welcomeMsg, 'success');

      if (this.user && this.user.role === 'admin') {
        this.showToast('प्रशासनिक कंसोल में आपका स्वागत है! 🛡️', 'success');
        window.location.href = '/admin.html';
        return;
      }

      // Save any completed guest demo attempt into this user's account first
      if (await this.savePendingGuestDemoAttempt()) {
        return;
      }

      // Check for pending purchase / plan / practice redirection
      if (this.postLoginRedirect()) {
        return;
      }

      // Clear any leftover hash containing 'admin'
      if (window.location.hash && window.location.hash.toLowerCase().includes('admin')) {
        history.replaceState(null, document.title, window.location.pathname + window.location.search);
      }

      const redirectRoute = sessionStorage.getItem('stenomaster_redirect_after_login') || localStorage.getItem('stenomaster_last_route');
      sessionStorage.removeItem('stenomaster_redirect_after_login');
      const targetRoute = (redirectRoute && !redirectRoute.startsWith('admin')) ? redirectRoute : 'home';
      if (redirectRoute && redirectRoute.startsWith('admin')) {
        localStorage.setItem('stenomaster_last_route', 'home');
      }
      this.restoreRouteOnLoad(targetRoute);
    } catch (err) {
      console.error('Google Auth Error:', err);
      const stuErr = document.getElementById('stuAuthError');
      if (stuErr) {
        stuErr.style.display = 'flex';
        stuErr.textContent = err.message || 'Google लॉगिन विफल रहा।';
      }
      this.showToast(err.message || 'Google लॉगिन विफल रहा।', 'error');
    }
  }

  applyAuthTheme(theme) {
    const validThemes = ['yellow', 'blue', 'dark'];
    const activeTheme = validThemes.includes(theme) ? theme : 'yellow';
    const card = document.getElementById('mainAuthCard');
    const view = document.getElementById('authGatewayView');
    if (card) card.setAttribute('data-auth-theme', activeTheme);
    if (view) view.setAttribute('data-auth-theme', activeTheme);
    localStorage.setItem('stenomaster_auth_theme', activeTheme);
  }

  switchAuthTab(tab) {
    const studentBtn = document.getElementById('tabStudentBtn');
    const adminBtn = document.getElementById('tabAdminBtn');
    const indicator = document.getElementById('authSliderIndicator');
    const studentPanel = document.getElementById('studentLoginPanel');
    const adminPanel = document.getElementById('adminLoginPanel');
    const mainTitle = document.getElementById('authModalMainTitle');
    const subTitle = document.getElementById('authModalSubTitle');

    if (tab === 'admin') {
      if (mainTitle) mainTitle.textContent = 'Admin Security Console';
      if (subTitle) subTitle.textContent = 'सुरक्षित प्रशासनिक नियंत्रण एवं प्रबंधन पैनल';
      if (studentBtn) { studentBtn.classList.remove('active'); studentBtn.setAttribute('aria-selected', 'false'); }
      if (adminBtn) { adminBtn.classList.add('active'); adminBtn.setAttribute('aria-selected', 'true'); }
      if (indicator) indicator.classList.add('slide-right');
      if (studentPanel) studentPanel.style.display = 'none';
      if (adminPanel) {
        adminPanel.style.display = 'block';
        this.loadSavedCredentials();
        const inp = document.getElementById('adminAuthEmail');
        if (inp && !inp.value) setTimeout(() => inp.focus(), 80);
      }
    } else {
      const isSignup = document.getElementById('studentSubSignupForm')?.style.display === 'block';
      if (mainTitle) mainTitle.textContent = isSignup ? 'Create an account' : 'Welcome Back';
      if (subTitle) subTitle.textContent = isSignup ? 'नया खाता बनाएं और ऑल-इंडिया स्टेनो टेस्ट शुरू करें' : 'लॉगिन करें और दैनिक रामधारी डिक्टेशन अभ्यास शुरू करें';
      if (studentBtn) { studentBtn.classList.add('active'); studentBtn.setAttribute('aria-selected', 'true'); }
      if (adminBtn) { adminBtn.classList.remove('active'); adminBtn.setAttribute('aria-selected', 'false'); }
      if (indicator) indicator.classList.remove('slide-right');
      if (window.location.hash && window.location.hash.toLowerCase().includes('admin')) {
        history.replaceState(null, document.title, window.location.pathname + window.location.search);
      }
      if (studentPanel) {
        studentPanel.style.display = 'block';
        this.loadSavedCredentials();
        const inp = document.getElementById('stuAuthEmail');
        if (inp && !inp.value) setTimeout(() => inp.focus(), 80);
      }
      if (adminPanel) adminPanel.style.display = 'none';
    }
  }

  switchStudentAuthMode(mode) {
    const loginForm = document.getElementById('studentSubLoginForm');
    const signupForm = document.getElementById('studentSubSignupForm');
    const googleSec = document.getElementById('googleAuthSection');
    const errBox = document.getElementById('stuAuthError');
    const signErr = document.getElementById('stuSignupError');
    const mainTitle = document.getElementById('authModalMainTitle');
    const subTitle = document.getElementById('authModalSubTitle');
    if (errBox) { errBox.style.display = 'none'; errBox.textContent = ''; }
    if (signErr) { signErr.style.display = 'none'; signErr.textContent = ''; }

    if (mode === 'signup') {
      if (mainTitle) mainTitle.textContent = 'Create an account';
      if (subTitle) subTitle.textContent = 'नया खाता बनाएं और ऑल-इंडिया स्टेनो टेस्ट शुरू करें';
      if (loginForm) loginForm.style.display = 'none';
      if (signupForm) signupForm.style.display = 'block';
      if (googleSec) googleSec.style.display = 'none';
      this.applyPendingReferralUI(localStorage.getItem('stenomaster_pending_referral') || '');
      const firstInp = document.getElementById('stuRegFullName');
      if (firstInp) setTimeout(() => firstInp.focus(), 80);
    } else {
      if (mainTitle) mainTitle.textContent = 'Welcome Back';
      if (subTitle) subTitle.textContent = 'लॉगिन करें और दैनिक रामधारी डिक्टेशन अभ्यास शुरू करें';
      if (loginForm) loginForm.style.display = 'block';
      if (signupForm) signupForm.style.display = 'none';
      if (googleSec && this.googleAuthEnabled !== false) googleSec.style.display = 'block';
      const firstInp = document.getElementById('stuAuthEmail');
      if (firstInp && !firstInp.value) setTimeout(() => firstInp.focus(), 80);
    }
  }

  async handleStudentSignup(e) {
    if (e) e.preventDefault();
    const fullName = document.getElementById('stuRegFullName')?.value.trim();
    const phone = document.getElementById('stuRegPhone')?.value.trim();
    const email = document.getElementById('stuRegEmail')?.value.trim();
    const password = document.getElementById('stuRegPassword')?.value;
    const confirmPassword = document.getElementById('stuRegConfirmPassword')?.value;
    const targetExam = document.getElementById('stuRegTargetExam')?.value;
    const prefLanguage = document.getElementById('stuRegPrefLanguage')?.value;
    const prefMode = document.getElementById('stuRegPrefMode')?.value;
    const referralCode = document.getElementById('stuRegReferralCode')?.value.trim() || localStorage.getItem('stenomaster_pending_referral') || '';
    const errBox = document.getElementById('stuSignupError');
    const submitBtn = document.getElementById('stuSignupSubmitBtn');

    if (!fullName || !phone || !email || !password) {
      if (errBox) { errBox.style.display = 'flex'; errBox.textContent = 'सभी आवश्यक फ़ील्ड भरें। (All fields required)'; }
      return;
    }

    if (password !== confirmPassword) {
      if (errBox) { errBox.style.display = 'flex'; errBox.textContent = 'पासवर्ड और पुष्टि पासवर्ड मेल नहीं खाते। (Passwords do not match)'; }
      return;
    }

    if (errBox) { errBox.style.display = 'none'; errBox.textContent = ''; }
    if (submitBtn) { submitBtn.disabled = true; submitBtn.innerHTML = '<span>खाता बनाया जा रहा है...</span>'; }

    try {
      const res = await this.apiCall('/api/auth/register-student', 'POST', {
        full_name: fullName,
        phone,
        email,
        password,
        confirm_password: confirmPassword,
        target_exam: targetExam,
        preferred_language: prefLanguage,
        preferred_typing_mode: prefMode,
        referral_code: referralCode
      });

      this.token = res.token;
      this.user = res.user;
      localStorage.setItem('stenomaster_token', this.token);
      localStorage.removeItem('stenomaster_pending_referral');
      localStorage.setItem('stenomaster_student_registry_updated', Date.now().toString());
      localStorage.setItem('stenomaster_users_version', Date.now().toString());

      this.hideAuthGateway();
      this.updateUserUI();
      await this.loadCategories();
      await this.loadPassages();

      // Store credentials for modal and clipboard
      this._registeredCreds = {
        student_code: res.credentials?.student_code || this.user.student_code || 'STM-2026-000000',
        username: res.credentials?.username || this.user.username,
        email: res.credentials?.email || this.user.email,
        password: password
      };

      // Save student username only (never password) for convenience
      localStorage.setItem('stenomaster_saved_student_creds', JSON.stringify({
        email_or_username: this._registeredCreds.username,
        name: fullName
      }));

      // Populate & open Credentials Modal
      const codeEl = document.getElementById('credStudentCode');
      const userEl = document.getElementById('credUsername');
      const emailEl = document.getElementById('credEmail');
      const passEl = document.getElementById('credPassword');
      if (codeEl) codeEl.textContent = this._registeredCreds.student_code;
      if (userEl) userEl.textContent = this._registeredCreds.username;
      if (emailEl) emailEl.textContent = this._registeredCreds.email;
      if (passEl) passEl.textContent = this._registeredCreds.password;

      this.openModal('studentCredentialsModal');
    } catch (err) {
      if (errBox) {
        errBox.style.display = 'flex';
        errBox.textContent = err.message || 'पंजीकरण विफल रहा।';
      } else {
        this.showToast(err.message || 'पंजीकरण विफल रहा।', 'error');
      }
    } finally {
      if (submitBtn) { submitBtn.disabled = false; submitBtn.innerHTML = '<span>खाता बनाएं और अभ्यास शुरू करें (Create Account)</span> <span>→</span>'; }
    }
  }

  async handleStudentLogin(e) {
    if (e) e.preventDefault();
    const emailInput = document.getElementById('stuAuthEmail');
    const passInput = document.getElementById('stuAuthPassword');
    const errBox = document.getElementById('stuAuthError');
    const submitBtn = document.getElementById('stuLoginSubmitBtn');

    if (!emailInput || !passInput) return;
    const email = emailInput.value.trim();
    const password = passInput.value;

    if (!email || !password) {
      if (errBox) { errBox.style.display = 'flex'; errBox.textContent = 'कृपया आईडी/ईमेल और पासवर्ड दोनों दर्ज करें। (ID and password required)'; }
      return;
    }

    if (errBox) { errBox.style.display = 'none'; errBox.textContent = ''; }
    if (submitBtn) { submitBtn.disabled = true; submitBtn.innerHTML = '<span>लॉगिन हो रहा है...</span>'; }

    try {
      let res;
      try {
        res = await this.apiCall('/api/auth/login', 'POST', {
          email_or_username: email,
          password: password
        }, 15000);
      } catch (firstErr) {
        if (firstErr.status === 408 || firstErr.name === 'AbortError' || (firstErr.message && firstErr.message.includes('Timeout'))) {
          if (submitBtn) submitBtn.innerHTML = '<span>सर्वर सक्रिय हो रहा है, पुनः प्रयास जारी है...</span>';
          res = await this.apiCall('/api/auth/login', 'POST', {
            email_or_username: email,
            password: password
          }, 18000);
        } else {
          throw firstErr;
        }
      }

      this.token = res.token;
      this.user = res.user;
      localStorage.setItem('stenomaster_token', this.token);
      localStorage.removeItem('stenomaster_pending_referral');
      localStorage.setItem('stenomaster_user', JSON.stringify(this.user));

      // Save Student ID/Username only (NEVER password) if Remember Me is checked
      const rememberStudent = document.getElementById('stuRememberMe')?.checked ?? false;
      if (rememberStudent) {
        localStorage.setItem('stenomaster_saved_student_creds', JSON.stringify({
          email_or_username: email,
          name: this.user.display_name || this.user.username
        }));
      } else {
        localStorage.removeItem('stenomaster_saved_student_creds');
      }

      this.hideAuthGateway();
      this.updateUserUI();

      // Hydrate categories and passages in background without blocking successful login
      try {
        await Promise.all([this.loadCategories(), this.loadPassages()]);
      } catch (hydrateErr) {
        console.warn('Background data hydration warning:', hydrateErr);
      }

      this.showToast(`स्वागतम्, ${this.user.display_name || this.user.username}! 👋`, 'success');
      // Strict Role-Based Redirection: Admin goes immediately to Admin Portal
      if (this.user && this.user.role === 'admin') {
        this.showToast('प्रशासनिक कंसोल में आपका स्वागत है! 🛡️', 'success');
        window.location.href = '/admin.html';
        return;
      }


      // Save any completed guest demo attempt into this user's account first
      if (await this.savePendingGuestDemoAttempt()) {
        return;
      }

      // Check for pending purchase / plan / practice redirection
      if (this.postLoginRedirect()) {
        return;
      }

      const redirectRoute = sessionStorage.getItem('stenomaster_redirect_after_login') || localStorage.getItem('stenomaster_last_route');
      sessionStorage.removeItem('stenomaster_redirect_after_login');

      // Clear any leftover hash containing 'admin' to prevent unwanted navigation
      if (window.location.hash && window.location.hash.toLowerCase().includes('admin')) {
        history.replaceState(null, document.title, window.location.pathname + window.location.search);
      }

      // In Student Portal login, always land on Student Portal (home or requested student view)
      const targetRoute = (redirectRoute && !redirectRoute.startsWith('admin')) ? redirectRoute : 'home';
      if (redirectRoute && redirectRoute.startsWith('admin')) {
        localStorage.setItem('stenomaster_last_route', 'home');
      }
      this.restoreRouteOnLoad(targetRoute);
    } catch (err) {
      const msg = err.status === 401 ? 'गलत ईमेल/यूज़रनेम अथवा पासवर्ड। (Invalid username or password)' : (err.message || 'लॉगिन विफल रहा। कृपया पुनः प्रयास करें।');
      const isDeletedAcc = err.status === 403 || (err.message && err.message.includes('हटा दिया गया')) || err.account_deleted;
      if (errBox) {
        errBox.style.display = 'flex';
        if (isDeletedAcc) {
          errBox.innerHTML = `⚠️ <span>${this.escapeHtml(msg)}</span> <a href="javascript:void(0)" onclick="stenoApp.switchStudentAuthMode('signup')" style="margin-left:8px; color:var(--primary); font-weight:800; text-decoration:underline;">नया Sign Up करें &rarr;</a>`;
        } else {
          errBox.textContent = msg;
        }
      } else {
        this.showToast(msg, 'error');
      }
    } finally {
      if (submitBtn) { submitBtn.disabled = false; submitBtn.innerHTML = '<span>लॉगिन करें (Login)</span> <span>→</span>'; }
    }
  }

  async login(emailOrUser, password) {
    const email = (emailOrUser || '').trim();
    const pwd = password || '';
    if (!email || !pwd) {
      this.showToast('कृपया ईमेल/यूज़रनेम और पासवर्ड दर्ज करें।', 'warning');
      return;
    }
    try {
      this.showToast('सत्यापन हो रहा है... ⏳', 'info');
      const res = await this.apiCall('/api/auth/login', 'POST', {
        email_or_username: email,
        password: pwd
      });
      this.token = res.token;
      this.user = res.user;
      localStorage.setItem('stenomaster_token', this.token);
      localStorage.removeItem('stenomaster_pending_referral');
      localStorage.setItem('stenomaster_user', JSON.stringify(this.user));
      this.closeModal('loginModal');
      this.hideAuthGateway();
      this.updateUserUI();
      try {
        await Promise.all([this.loadCategories(), this.loadPassages()]);
      } catch (hydrateErr) {
        console.warn('Background data hydration warning:', hydrateErr);
      }
      this.showToast(`स्वागतम्, ${this.user.display_name || this.user.username}! 👋`, 'success');
      if (this.user && this.user.role === 'admin') {
        this.showToast('प्रशासनिक कंसोल में आपका स्वागत है! 🛡️', 'success');
        window.location.href = '/admin.html';
        return;
      }
      if (await this.savePendingGuestDemoAttempt()) return;
      if (this.postLoginRedirect()) return;
      this.navigate('home');
    } catch (err) {
      const msg = err.status === 401 ? 'गलत ईमेल/यूज़रनेम अथवा पासवर्ड। (Invalid credentials)' : (err.message || 'लॉगिन विफल रहा।');
      this.showToast(msg, 'error');
    }
  }

  async handleAdminLogin(e) {
    if (e) e.preventDefault();
    const emailInput = document.getElementById('adminAuthEmail');
    const passInput = document.getElementById('adminAuthPassword');
    const errBox = document.getElementById('adminAuthError');
    const submitBtn = document.getElementById('adminLoginSubmitBtn');

    if (!emailInput || !passInput) return;
    const email = emailInput.value.trim();
    const password = passInput.value;

    if (!email || !password) {
      if (errBox) { errBox.style.display = 'flex'; errBox.textContent = 'कृपया एडमिन ईमेल और पासवर्ड दोनों दर्ज करें। (Admin credentials required)'; }
      return;
    }

    if (errBox) { errBox.style.display = 'none'; errBox.textContent = ''; }
    if (submitBtn) { submitBtn.disabled = true; submitBtn.innerHTML = '<span>प्रमाणन जांच जारी है...</span>'; }

    try {
      let res;
      try {
        res = await this.apiCall('/api/auth/login', 'POST', {
          email_or_username: email,
          password: password
        }, 15000);
      } catch (firstErr) {
        if (firstErr.status === 408 || firstErr.name === 'AbortError' || (firstErr.message && firstErr.message.includes('Timeout'))) {
          if (submitBtn) submitBtn.innerHTML = '<span>सर्वर सक्रिय हो रहा है, पुनः प्रयास जारी है...</span>';
          res = await this.apiCall('/api/auth/login', 'POST', {
            email_or_username: email,
            password: password
          }, 18000);
        } else {
          throw firstErr;
        }
      }

      // Strict Server-Side Role Enforcement
      if (!res.user || res.user.role !== 'admin') {
        // Reject student attempting to use admin portal
        throw new Error('इस खाते को एडमिन एक्सेस की अनुमति नहीं है। (Admin access denied)');
      }

      this.token = res.token;
      this.user = res.user;
      localStorage.setItem('stenomaster_token', this.token);
      localStorage.removeItem('stenomaster_pending_referral');
      localStorage.setItem('stenomaster_user', JSON.stringify(this.user));

      // Security: Never save admin credentials in browser storage
      localStorage.removeItem('stenomaster_saved_admin_creds');

      this.hideAuthGateway();
      this.updateUserUI();

      this.showToast('प्रशासनिक कंसोल में आपका स्वागत है! 🛡️', 'success');

      sessionStorage.removeItem('stenomaster_redirect_after_login');
      window.location.href = '/admin.html';
      return;
    } catch (err) {
      const msg = err.status === 401 ? 'गलत एडमिन ईमेल अथवा पासवर्ड। (Invalid admin credentials)' : (err.message || 'एडमिन प्रमाणीकरण विफल रहा। (Admin authentication failed)');
      if (errBox) {
        errBox.style.display = 'flex';
        errBox.textContent = msg;
      } else {
        this.showToast(msg, 'error');
      }
    } finally {
      if (submitBtn) { submitBtn.disabled = false; submitBtn.innerHTML = '<span>🛡️ Secure Admin Login</span>'; }
    }
  }

  copyStudentCredentials() {
    if (!this._registeredCreds) return;
    const text = `🎓 StenoMaster - मेरी लॉगिन जानकारी:
━━━━━━━━━━━━━━━━━━━━
छात्र आईडी (Student ID): ${this._registeredCreds.student_code}
यूज़रनेम (Login ID): ${this._registeredCreds.username}
पंजीकृत ईमेल: ${this._registeredCreds.email}
पासवर्ड: ${this._registeredCreds.password}
वेबसाइट: ${window.location.origin}
━━━━━━━━━━━━━━━━━━━━
⚠️ कृपया इसे सुरक्षित रख लें। इसी जानकारी से लॉगिन होगा।`;

    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(() => {
        this.showToast('लॉगिन जानकारी क्लिपबोर्ड पर कॉपी हो गई! 📋', 'success');
      }).catch(() => {
        this.fallbackCopyText(text);
      });
    } else {
      this.fallbackCopyText(text);
    }
  }

  fallbackCopyText(text) {
    const ta = document.createElement('textarea');
    ta.value = text;
    document.body.appendChild(ta);
    ta.select();
    try {
      document.execCommand('copy');
      this.showToast('लॉगिन जानकारी क्लिपबोर्ड पर कॉपी हो गई! 📋', 'success');
    } catch (e) {
      this.showToast('कृपया स्क्रीनशॉट लेकर सेव कर लें।', 'info');
    }
    document.body.removeChild(ta);
  }

  async proceedToPracticeAfterSignup() {
    this.closeModal('studentCredentialsModal');
    if (await this.savePendingGuestDemoAttempt()) {
      return;
    }
    const pendingId = sessionStorage.getItem('pending_practice_id') || (new URLSearchParams(window.location.search)).get('return_practice');
    if (pendingId) {
      sessionStorage.removeItem('pending_practice_id');
      window.location.href = `/practice?id=${pendingId}`;
      return;
    }
    this.showToast(`स्वागतम्, ${this.user.display_name}! 🎓`, 'success');
    this.navigate('home');
  }

  openForgotPassword() {
    const modal = document.getElementById('forgotPasswordModal');
    const step1 = document.getElementById('forgotStep1');
    const step2 = document.getElementById('forgotStep2');
    const step3 = document.getElementById('forgotStep3');
    const err1 = document.getElementById('forgotStep1Error');
    const err2 = document.getElementById('forgotStep2Error');
    const idInput = document.getElementById('forgotIdentifierInput');

    if (err1) err1.style.display = 'none';
    if (err2) err2.style.display = 'none';
    if (step1) step1.style.display = 'block';
    if (step2) step2.style.display = 'none';
    if (step3) step3.style.display = 'none';

    const typedAuth = (document.getElementById('stuAuthEmail')?.value || '').trim();
    if (idInput) {
      idInput.value = typedAuth;
    }

    if (modal) {
      modal.classList.add('active');
      modal.style.display = 'flex';
      document.body.style.overflow = 'hidden';
      setTimeout(() => {
        if (idInput) idInput.focus();
      }, 50);
    }
  }

  closeForgotPassword() {
    const modal = document.getElementById('forgotPasswordModal');
    if (modal) {
      modal.classList.remove('active');
      modal.style.display = 'none';
      document.body.style.overflow = '';
    }
  }

  backToForgotStep1() {
    const step1 = document.getElementById('forgotStep1');
    const step2 = document.getElementById('forgotStep2');
    const err1 = document.getElementById('forgotStep1Error');
    if (err1) err1.style.display = 'none';
    if (step1) step1.style.display = 'block';
    if (step2) step2.style.display = 'none';
  }

  async handleSendForgotOtp() {
    const idInput = document.getElementById('forgotIdentifierInput');
    const identifier = (idInput?.value || '').trim();
    const errEl = document.getElementById('forgotStep1Error');
    const btn = document.getElementById('forgotSendOtpBtn');

    if (errEl) errEl.style.display = 'none';

    if (!identifier) {
      if (errEl) {
        errEl.textContent = 'कृपया अपना पंजीकृत ईमेल या मोबाइल नंबर दर्ज करें।';
        errEl.style.display = 'block';
      }
      if (idInput) idInput.focus();
      return;
    }

    const origHtml = btn ? btn.innerHTML : '';
    if (btn) {
      btn.disabled = true;
      btn.innerHTML = '<span>⏳</span> <span>OTP भेजा जा रहा है...</span>';
    }

    try {
      const res = await this.apiCall('/api/auth/forgot-password/send-otp', 'POST', { identifier });
      if (res && res.success) {
        this.forgotTargetEmail = res.email || identifier;
        
        const targetDisplay = document.getElementById('forgotTargetEmailDisplay');
        if (targetDisplay) targetDisplay.textContent = res.masked_email || res.email || identifier;

        const otpInput = document.getElementById('forgotOtpInput');
        if (otpInput) {
          otpInput.value = res.demo_otp || '';
        }

        const step1 = document.getElementById('forgotStep1');
        const step2 = document.getElementById('forgotStep2');
        if (step1) step1.style.display = 'none';
        if (step2) step2.style.display = 'block';

        this.showToast(res.message || 'OTP सफलता पूर्वक भेज दिया गया है।', 'success');
        this.startForgotResendTimer();

        setTimeout(() => {
          if (otpInput) otpInput.focus();
        }, 50);
      } else {
        throw new Error(res?.error || 'OTP भेजने में त्रुटि हुई');
      }
    } catch (err) {
      if (errEl) {
        errEl.textContent = err.message || 'OTP भेजने में विफल रहा।';
        errEl.style.display = 'block';
      }
    } finally {
      if (btn) {
        btn.disabled = false;
        btn.innerHTML = origHtml;
      }
    }
  }

  async resendForgotOtp() {
    if (this._forgotResendCooling) return;
    await this.handleSendForgotOtp();
  }

  startForgotResendTimer() {
    let timeLeft = 30;
    this._forgotResendCooling = true;
    const btn = document.getElementById('forgotResendOtpBtn');
    if (!btn) return;

    btn.disabled = true;
    btn.style.opacity = '0.6';

    const interval = setInterval(() => {
      timeLeft--;
      if (timeLeft <= 0) {
        clearInterval(interval);
        this._forgotResendCooling = false;
        btn.disabled = false;
        btn.style.opacity = '1';
        btn.textContent = '🔄 पुनः OTP भेजें';
      } else {
        btn.textContent = `पुनः OTP भेजें (${timeLeft}s)`;
      }
    }, 1000);
  }

  async handleVerifyAndResetPassword() {
    const email = this.forgotTargetEmail || (document.getElementById('forgotIdentifierInput')?.value || '').trim();
    const otp = (document.getElementById('forgotOtpInput')?.value || '').trim();
    const newPass = (document.getElementById('forgotNewPasswordInput')?.value || '').trim();
    const confirmPass = (document.getElementById('forgotConfirmPasswordInput')?.value || '').trim();
    const errEl = document.getElementById('forgotStep2Error');
    const btn = document.getElementById('forgotResetSubmitBtn');

    if (errEl) errEl.style.display = 'none';

    if (!otp || otp.length < 6) {
      if (errEl) {
        errEl.textContent = 'कृपया 6 अंकों का सही OTP दर्ज करें।';
        errEl.style.display = 'block';
      }
      document.getElementById('forgotOtpInput')?.focus();
      return;
    }

    if (!newPass || newPass.length < 4) {
      if (errEl) {
        errEl.textContent = 'नया पासवर्ड कम से कम 4 अक्षरों का होना चाहिए।';
        errEl.style.display = 'block';
      }
      document.getElementById('forgotNewPasswordInput')?.focus();
      return;
    }

    if (newPass !== confirmPass) {
      if (errEl) {
        errEl.textContent = 'पासवर्ड और पुष्टि पासवर्ड मेल नहीं खाते।';
        errEl.style.display = 'block';
      }
      document.getElementById('forgotConfirmPasswordInput')?.focus();
      return;
    }

    const origHtml = btn ? btn.innerHTML : '';
    if (btn) {
      btn.disabled = true;
      btn.innerHTML = '<span>⏳</span> <span>पासवर्ड बदला जा रहा है...</span>';
    }

    try {
      const res = await this.apiCall('/api/auth/forgot-password/verify-reset', 'POST', {
        email,
        otp,
        new_password: newPass,
        confirm_password: confirmPass
      });

      if (res && res.success) {
        const step2 = document.getElementById('forgotStep2');
        const step3 = document.getElementById('forgotStep3');
        if (step2) step2.style.display = 'none';
        if (step3) step3.style.display = 'block';

        this.showToast(res.message || '✓ पासवर्ड सफलतापूर्वक रीसेट हो गया!', 'success');

        const loginEmail = document.getElementById('stuAuthEmail');
        const loginPass = document.getElementById('stuAuthPassword');
        if (loginEmail) loginEmail.value = email;
        if (loginPass) loginPass.value = newPass;
      } else {
        throw new Error(res?.error || 'पासवर्ड रीसेट विफल रहा');
      }
    } catch (err) {
      if (errEl) {
        errEl.textContent = err.message || 'पासवर्ड रीसेट विफल रहा। कृपया पुनः प्रयास करें।';
        errEl.style.display = 'block';
      }
    } finally {
      if (btn) {
        btn.disabled = false;
        btn.innerHTML = origHtml;
      }
    }
  }

  finishForgotPasswordLogin() {
    this.closeForgotPassword();
    const submitBtn = document.getElementById('stuLoginSubmitBtn');
    if (submitBtn) {
      submitBtn.focus();
    }
  }

  togglePasswordVisibility(inputId) {
    const el = document.getElementById(inputId);
    if (!el) return;
    el.type = el.type === 'password' ? 'text' : 'password';
  }


  handleLogoClick() {
    if (this.user && this.user.role === 'admin') {
      this.navigate('admin');
    } else {
      this.navigate('home');
    }
  }

  async fetchCurrentUser() {
    try {
      const res = await this.apiCall('/api/auth/me');
      this.user = res.user;
      localStorage.setItem('stenomaster_user', JSON.stringify(this.user));
      this.updateUserUI();
      // Instantly propagate updated permissions across category and passage cards (0ms sync on refresh)
      this.renderHorizontalCategories();
      this.renderCategoryPills();
      if (this.allPassages && this.allPassages.length > 0) {
        this.applyPassageFilters();
      }
      if (this.activeView === 'category-detail' && this.currentCategoryId) {
        this.openCategoryDetail(this.currentCategoryId);
      }
    } catch (err) {
      if (err.status === 401) {
        console.warn('Session expired (401), logging out');
        this.logout(false);
      } else {
        console.warn('Transient error in fetchCurrentUser, retaining session:', err);
      }
      throw err;
    }
  }

  async register(username, email, password, displayName, targetExam, refCode) {
    try {
      const res = await this.apiCall('/api/auth/register', 'POST', {
        username, email, password, display_name: displayName, target_exam: targetExam, referral_code: refCode
      });
      this.token = res.token;
      this.user = res.user;
      localStorage.setItem('stenomaster_token', this.token);
      localStorage.removeItem('stenomaster_pending_referral');
      localStorage.setItem('stenomaster_user', JSON.stringify(this.user));
      localStorage.setItem('stenomaster_student_registry_updated', Date.now().toString());
      localStorage.setItem('stenomaster_users_version', Date.now().toString());
      this.hideAuthGateway();
      this.updateUserUI();
      this.closeModal('registerModal');
      this.showToast('पंजीकरण सफल! Welcome to StenoMaster 🎉', 'success');
      this.navigate('home');
    } catch (err) {
      this.showToast(err.message || 'Account already exists.', 'error');
    }
  }

  logout(showToast = true) {
    if (this.token) {
      this.apiCall('/api/auth/logout', 'POST').catch(() => {});
    }
    if (window.stenoAdmin && typeof window.stenoAdmin.stopSubscribersLiveSync === 'function') {
      window.stenoAdmin.stopSubscribersLiveSync();
    }
    this.token = null;
    this.user = null;
    localStorage.removeItem('stenomaster_token');
    localStorage.removeItem('stenomaster_user');
    localStorage.removeItem('stenomaster_saved_student_creds');
    localStorage.removeItem('stenomaster_saved_admin_creds');
    localStorage.removeItem('stenomaster_recent_results');
    localStorage.removeItem('stenomaster_cached_summary');

    // Wipe all login inputs so that next user on shared device sees clean empty fields
    ['stuAuthEmail', 'stuAuthPassword', 'adminAuthEmail', 'adminAuthPassword', 'standaloneAdminEmail', 'standaloneAdminPass'].forEach(id => {
      const el = document.getElementById(id);
      if (el) el.value = '';
    });

    // Admin page: When logging out from admin, immediately redirect to Student Portal / Home page
    if (window.location.pathname.includes('admin')) {
      var modal = document.getElementById('adminStandaloneAuthModal');
      if (modal) {
        modal.style.display = 'none';
        modal.style.pointerEvents = 'none';
        modal.classList.remove('active');
      }
      window.location.replace('/');
      return;
    }

    this.updateUserUI();
    this.showAuthGateway('student');
    if (showToast) this.showToast('लॉगआउट सफल। (Logged out successfully)', 'info');
  }

  handleConcurrentLoginEviction(data = {}) {
    // 1. Wipe local credentials
    this.token = null;
    this.user = null;
    localStorage.removeItem('stenomaster_token');
    localStorage.removeItem('stenomaster_user');
    localStorage.removeItem('stenomaster_saved_student_creds');
    localStorage.removeItem('stenomaster_saved_admin_creds');
    localStorage.removeItem('stenomaster_recent_results');
    localStorage.removeItem('stenomaster_cached_summary');

    ['stuAuthEmail', 'stuAuthPassword', 'adminAuthEmail', 'adminAuthPassword', 'standaloneAdminEmail', 'standaloneAdminPass'].forEach(id => {
      const el = document.getElementById(id);
      if (el) el.value = '';
    });

    // 2. Halt audio playback immediately
    if (window.stenoAudioPlayer && typeof window.stenoAudioPlayer.stop === 'function') {
      window.stenoAudioPlayer.stop();
    }

    // 3. Halt typing test and timer immediately
    if (window.stenoTypingEngine && typeof window.stenoTypingEngine.stopPractice === 'function') {
      window.stenoTypingEngine.stopPractice();
    }

    // 4. Fill in eviction details
    const ipEl = document.getElementById('concurrentLoginIp');
    if (ipEl) {
      ipEl.textContent = data.superseded_by_ip || 'Other Device IP';
    }

    const timeEl = document.getElementById('concurrentLoginTime');
    if (timeEl) {
      if (data.superseded_at) {
        try {
          const d = new Date(data.superseded_at);
          timeEl.textContent = d.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' });
        } catch (e) {
          timeEl.textContent = data.superseded_at;
        }
      } else {
        timeEl.textContent = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' });
      }
    }

    // 5. Reveal the Security Eviction Modal
    const modal = document.getElementById('concurrentLoginModal');
    if (modal) {
      modal.style.display = 'flex';
    }

    // 6. Update user indicators
    this.updateUserUI();
  }

  openLoginFromConcurrent() {
    const modal = document.getElementById('concurrentLoginModal');
    if (modal) {
      modal.style.display = 'none';
    }
    this.showAuthGateway('student', 'अन्य डिवाइस से लॉगआउट कर दिया गया है। पुनः लॉगिन करें।');
  }

    async oneClickDemoStudentLogin() {
    const emailInput = document.getElementById('stuAuthEmail');
    const passInput = document.getElementById('stuAuthPassword');
    if (emailInput) emailInput.value = 'student@stenomaster.com';
    if (passInput) passInput.value = 'student123';
    await this.handleStudentLogin();
  }


  // -------------------------------------------------------------------------
  // Hero Poster Carousel (Dashboard Exclusive - 3 Demos)
  // -------------------------------------------------------------------------
  initHeroPosterCarousel() {
    if (this.posterCarouselTimer) {
      clearInterval(this.posterCarouselTimer);
      this.posterCarouselTimer = null;
    }
    this.currentPosterSlide = 0;
    const carouselEl = document.getElementById('dashboardHeroPosterCarousel');
    if (!carouselEl) return;

    this.startPosterCarouselTimer();

    // Pause on hover, resume on leave
    carouselEl.onmouseenter = () => {
      if (this.posterCarouselTimer) clearInterval(this.posterCarouselTimer);
    };
    carouselEl.onmouseleave = () => {
      this.startPosterCarouselTimer();
    };
  }

  startPosterCarouselTimer() {
    if (this.posterCarouselTimer) clearInterval(this.posterCarouselTimer);
    this.posterCarouselTimer = setInterval(() => {
      // Rotate through 3 slides
      const nextSlide = (this.currentPosterSlide + 1) % 3;
      this.goToPosterSlide(nextSlide, false);
    }, 5500);
  }

  goToPosterSlide(index, resetTimer = true) {
    this.currentPosterSlide = index;
    const slides = [
      document.getElementById('posterSlide1'),
      document.getElementById('posterSlide2'),
      document.getElementById('posterSlide3')
    ];
    const dotsContainer = document.getElementById('posterCarouselDots');
    const dots = dotsContainer ? dotsContainer.querySelectorAll('.carousel-dot') : [];

    slides.forEach((s, idx) => {
      if (s) {
        if (idx === index) {
          s.classList.add('active');
        } else {
          s.classList.remove('active');
        }
      }
    });

    dots.forEach((d, idx) => {
      if (idx === index) {
        d.classList.add('active');
      } else {
        d.classList.remove('active');
      }
    });

    if (resetTimer) {
      this.startPosterCarouselTimer();
    }
  }

  renderActivePlanBanner() {
    const banner = document.getElementById('dashboardActivePlanBanner');
    if (banner) {
      banner.style.display = 'none';
      banner.hidden = true;
    }
    const actionBtn = document.getElementById('planBannerActionBtn');
    if (actionBtn) {
      actionBtn.style.display = 'none';
      actionBtn.hidden = true;
    }
    const actionDiv = document.getElementById('planBannerAction');
    if (actionDiv) {
      actionDiv.style.display = 'none';
      actionDiv.hidden = true;
    }

    const posterBadge = document.getElementById('posterOfferBadge');
    const posterText = document.getElementById('posterOfferText');
    const isEn = this.currentLang === 'en';
    const isPremium = Boolean(this.user && (this.user.is_premium || this.user.is_free_access || (this.user.subscription_days_left && this.user.subscription_days_left > 0)));
    const daysLeft = (this.user && typeof this.user.subscription_days_left === 'number') ? this.user.subscription_days_left : 0;

    if (posterBadge && posterText) {
      if (isPremium && daysLeft > 0) {
        posterBadge.textContent = '👑 PRO MEMBER';
        posterBadge.style.background = '#10b981';
        posterText.innerHTML = isEn
          ? `Unlimited practice active • <strong>${daysLeft >= 1000 ? 'Lifetime Access' : `${daysLeft} Days Left`}</strong>`
          : `असीमित अभ्यास सक्रिय • <strong>${daysLeft >= 1000 ? 'लाइफटाइम एक्सेस' : `${daysLeft} दिन शेष`}</strong>`;
      } else {
        posterBadge.textContent = isEn ? '🔥 SPECIAL OFFER' : '🔥 स्पेशल ऑफर';
        posterBadge.style.background = '#ef4444';
        posterText.innerHTML = isEn
          ? `Get <strong>56% OFF</strong> on Steno PASS • Starting @ ₹100`
          : `स्टेनो प्रो पास पर <strong>56% की भारी छूट</strong> • मात्र ₹100 से शुरू`;
      }
    }
  }

  // -------------------------------------------------------------------------
  // 3-Dot Slide-Out Sidebar Navigation & Role-Based Menu
  // -------------------------------------------------------------------------
  toggleSidebar() {
    const sidebar = document.getElementById('appSidebar');
    if (sidebar && sidebar.classList.contains('open')) {
      this.closeSidebar();
    } else {
      this.openSidebar();
    }
  }

  openSidebar() {
    const sidebar = document.getElementById('appSidebar');
    const overlay = document.getElementById('sidebarOverlay');
    const toggleBtn = document.getElementById('navToggleBtn');
    if (sidebar) sidebar.classList.add('open');
    if (overlay) overlay.classList.add('open');
    if (toggleBtn) toggleBtn.setAttribute('aria-expanded', 'true');
    this.renderSidebarNav();
  }

  closeSidebar() {
    const sidebar = document.getElementById('appSidebar');
    const overlay = document.getElementById('sidebarOverlay');
    const toggleBtn = document.getElementById('navToggleBtn');
    if (sidebar) sidebar.classList.remove('open');
    if (overlay) overlay.classList.remove('open');
    if (toggleBtn) toggleBtn.setAttribute('aria-expanded', 'false');
  }

  closeMobileDrawer() {
    this.closeSidebar();
  }

  // -------------------------------------------------------------------------
  // User Profile & Header/Sidebar Authentication UI Sync
  // -------------------------------------------------------------------------
  updateUserUI() {
    try {
      const isLogged = Boolean(this.token && this.user);
      const guestLoginBtn = document.getElementById('headerGuestLoginBtn');
      const userProfileBtn = document.getElementById('headerUserProfileBtn');
      const logoutBtn = document.getElementById('headerLogoutBtn');
      const planBadge = document.getElementById('headerPlanValidityBadge');
      const streakBadge = document.getElementById('streakBadge');
      const userAvatar = document.getElementById('headerUserAvatar');
      const userName = document.getElementById('headerUserName');
      const userRole = document.getElementById('headerUserRole');
      const msgUserName = document.getElementById('msgUserName');
      const msgUserIdBadge = document.getElementById('msgUserIdBadge');
      const msgAvatarInitial = document.getElementById('msgAvatarInitial');
      const greetingCard = document.getElementById('mobileStudentGreetingCard');
      const adminHeaderBtn = document.getElementById('headerAdminConsoleBtn');
      const mobileSubAuthBtn = document.getElementById('mobileSubAuthBtn');
      const mobileSubAuthText = document.getElementById('mobileSubAuthText');

      if (guestLoginBtn) {
        guestLoginBtn.style.display = isLogged ? 'none' : 'inline-flex';
      }
      if (userProfileBtn) {
        userProfileBtn.style.display = isLogged ? 'flex' : 'none';
      }
      if (logoutBtn) {
        logoutBtn.style.display = isLogged ? 'inline-flex' : 'none';
      }
      if (planBadge && (window.location.pathname.startsWith('/practice') || window.location.pathname.endsWith('practice.html'))) {
        planBadge.style.display = isLogged ? 'inline-flex' : 'none';
      }
      if (streakBadge && (window.location.pathname.startsWith('/practice') || window.location.pathname.endsWith('practice.html'))) {
        streakBadge.style.display = isLogged ? 'inline-flex' : 'none';
      }
      if (adminHeaderBtn) {
        adminHeaderBtn.style.display = (isLogged && this.user && this.user.role === 'admin') ? 'inline-flex' : 'none';
      }

      // Sync Mobile Sub-Toolbar Auth Button (Login for Guest, Logout for Logged-in User)
      if (mobileSubAuthBtn) {
        if (isLogged) {
          if (mobileSubAuthText) mobileSubAuthText.textContent = '🚪 Logout';
          mobileSubAuthBtn.title = 'लॉगआउट (Logout)';
          mobileSubAuthBtn.onclick = () => this.logout();
        } else {
          if (mobileSubAuthText) mobileSubAuthText.textContent = '👤 लॉगिन';
          mobileSubAuthBtn.title = 'लॉगिन / साइन-अप (Login)';
          mobileSubAuthBtn.onclick = () => this.openModal('loginModal');
        }
      }

      // Sync Mobile User Greeting Card (Strictly hidden for guest, displayed for authenticated user)
      if (greetingCard) {
        if (isLogged && this.user) {
          greetingCard.style.setProperty('display', 'flex', 'important');
          greetingCard.classList.add('logged-in');
        } else {
          greetingCard.style.setProperty('display', 'none', 'important');
          greetingCard.classList.remove('logged-in');
        }
      }

      if (isLogged && this.user) {
        const displayName = this.user.display_name || this.user.username || 'Student';
        const initial = (displayName.charAt(0) || 'S').toUpperCase();
        const studentId = this.user.student_id || this.user.student_code || ('SM' + (this.user.id || '2026'));

        if (userName) userName.textContent = displayName;
        if (msgUserName) msgUserName.textContent = `Hello, ${displayName}`;
        if (msgAvatarInitial) msgAvatarInitial.textContent = initial;
        if (msgUserIdBadge) msgUserIdBadge.textContent = studentId;
        if (userAvatar) userAvatar.textContent = initial;
        if (userRole) {
          const isAdmin = this.user.role === 'admin';
          userRole.textContent = isAdmin ? 'Admin' : (this.user.subscription_status === 'active' || this.user.subscription_status === 'pro' ? 'PRO' : 'Student');
          userRole.className = `header-user-role ${isAdmin ? 'role-admin' : 'role-student'}`;
        }
      }

      // Sync Mobile Redesign Welcome Card
      const mwcStudentName = document.getElementById('mwcStudentName');
      const mwcAvatarInitial = document.getElementById('mwcAvatarInitial');
      const mwcProBadge = document.getElementById('mwcProBadge');

      if (isLogged && this.user) {
        const displayName = this.user.display_name || this.user.username || 'विद्यार्थी';
        const initial = (displayName.charAt(0) || 'S').toUpperCase();
        if (mwcStudentName) mwcStudentName.textContent = displayName;
        if (mwcAvatarInitial) mwcAvatarInitial.textContent = initial;
        if (mwcProBadge) {
          const isPro = this.user.subscription_status === 'active' || this.user.subscription_status === 'pro';
          mwcProBadge.innerHTML = isPro ? '<span>👑 PRO</span>' : '<span>⚡ FREE</span>';
        }
      } else {
        if (mwcStudentName) mwcStudentName.textContent = 'विद्यार्थी';
        if (mwcAvatarInitial) mwcAvatarInitial.textContent = 'S';
        if (mwcProBadge) {
          mwcProBadge.innerHTML = '<span onclick="stenoApp.openModal(\'loginModal\')" style="cursor:pointer;">लॉगिन</span>';
        }
      }

      if (typeof this.renderSidebarNav === 'function') {
        this.renderSidebarNav();
      }
    } catch (e) {
      console.warn('updateUserUI non-fatal error:', e);
    }
  }

  renderSidebarNav() {
    const navContainer = document.getElementById('sidebarNavItems');
    const footerContainer = document.getElementById('sidebarFooter');
    if (!navContainer) return;

    const isAdmin = Boolean(this.user && this.user.role === 'admin');
    const currentView = this.activeView || (window.location.pathname.includes('profile') || window.location.pathname.includes('settings') ? 'settings' : 'home');

    const isEn = this.currentLang === 'en';
    const studentItems = isEn ? [
      { id: 'home', icon: '🏠', label: 'Dashboard', iconBg: '#eff6ff', iconColor: '#2563eb' },
      { id: 'classes', icon: '🎧', label: 'Practice Classes', iconBg: '#e0f2fe', iconColor: '#0284c7' },
      { id: 'subscription', icon: '💳', label: 'Steno PASS', iconBg: '#ecfdf5', iconColor: '#059669', badge: '56% OFF', badgeClass: 'badge-discount', url: '/plans' },
      { id: 'leaderboard', icon: '🏆', label: 'Leaderboard', iconBg: '#fef3c7', iconColor: '#d97706' },
      { id: 'self-practice', icon: '🎙️', label: 'Self Practice', iconBg: '#faf5ff', iconColor: '#8b5cf6', badge: 'NEW', badgeClass: 'badge-new' },
      { id: 'community', icon: '💬', label: 'Student Community', iconBg: '#fce7f3', iconColor: '#db2777' },
      { id: 'my-practice', icon: '📜', label: 'Practice History', iconBg: '#f1f5f9', iconColor: '#475569' },
      { id: 'progress', icon: '📊', label: 'Progress Graph', iconBg: '#ede9fe', iconColor: '#6d28d9' },
      { id: 'rules', icon: '📋', label: 'Exam Rules', iconBg: '#fff1f2', iconColor: '#e11d48' },
      { id: 'blog-guides', icon: '📚', label: 'Steno Guides & Blog', iconBg: '#eff6ff', iconColor: '#2563eb', url: '/blog' },
      { id: 'refer', icon: '🎁', label: 'Wallet & Refer', iconBg: '#ecfdf5', iconColor: '#10b981', url: '/wallet' },
      { id: 'download-app', icon: '📲', label: 'Mobile App', iconBg: '#eff6ff', iconColor: '#2563eb', badge: 'APP', badgeClass: 'badge-app', action: 'installPwa' },
      { id: 'lang-toggle', icon: '🌐', label: 'Switch Language (हिंदी)', iconBg: '#e0f2fe', iconColor: '#0284c7', action: 'toggleLang' },
      { id: 'theme-toggle', icon: '🌙', label: 'Dark / Light Theme', iconBg: '#fef3c7', iconColor: '#d97706', action: 'toggleTheme' },
      { id: 'settings', icon: '⚙️', label: 'Settings', iconBg: '#f1f5f9', iconColor: '#64748b', url: '/profile' }
    ] : [
      { id: 'home', icon: '🏠', label: 'डैशबोर्ड', iconBg: '#eff6ff', iconColor: '#2563eb' },
      { id: 'classes', icon: '🎧', label: 'अभ्यास कक्षाएं', iconBg: '#e0f2fe', iconColor: '#0284c7' },
      { id: 'subscription', icon: '💳', label: 'स्टेनो पास', iconBg: '#ecfdf5', iconColor: '#059669', badge: '56% OFF', badgeClass: 'badge-discount', url: '/plans' },
      { id: 'leaderboard', icon: '🏆', label: 'लीडरबोर्ड', iconBg: '#fef3c7', iconColor: '#d97706' },
      { id: 'self-practice', icon: '🎙️', label: 'सेल्फ प्रैक्टिस', iconBg: '#faf5ff', iconColor: '#8b5cf6', badge: 'NEW', badgeClass: 'badge-new' },
      { id: 'community', icon: '💬', label: 'कम्युनिटी चैट', iconBg: '#fce7f3', iconColor: '#db2777' },
      { id: 'my-practice', icon: '📜', label: 'अभ्यास इतिहास', iconBg: '#f1f5f9', iconColor: '#475569' },
      { id: 'progress', icon: '📊', label: 'प्रगति विश्लेषण', iconBg: '#ede9fe', iconColor: '#6d28d9' },
      { id: 'rules', icon: '📋', label: 'परीक्षा नियम', iconBg: '#fff1f2', iconColor: '#e11d48' },
      { id: 'blog-guides', icon: '📚', label: 'स्टेनो ब्लॉग व गाइड', iconBg: '#eff6ff', iconColor: '#2563eb', url: '/blog' },
      { id: 'refer', icon: '🎁', label: 'वॉलेट व रेफरल', iconBg: '#ecfdf5', iconColor: '#10b981', url: '/wallet' },
      { id: 'download-app', icon: '📲', label: 'मोबाइल ऐप', iconBg: '#eff6ff', iconColor: '#2563eb', badge: 'APP', badgeClass: 'badge-app', action: 'installPwa' },
      { id: 'lang-toggle', icon: '🌐', label: 'भाषा बदलें (English)', iconBg: '#e0f2fe', iconColor: '#0284c7', action: 'toggleLang' },
      { id: 'theme-toggle', icon: '🌙', label: 'थीम बदलें (Dark/Light)', iconBg: '#fef3c7', iconColor: '#d97706', action: 'toggleTheme' },
      { id: 'settings', icon: '⚙️', label: 'सेटिंग्स', iconBg: '#f1f5f9', iconColor: '#64748b', url: '/profile' }
    ];

    navContainer.innerHTML = `
      ${isAdmin ? `
        <a href="/admin.html" class="nav-item admin-item" data-sidebar-item="admin-console-link" style="background:rgba(239,68,68,0.06); border:1px solid rgba(239,68,68,0.2); border-radius:12px; margin-bottom:8px; color:#dc2626;" title="${isEn ? 'Admin Console' : 'एडमिन कंसोल'}">
          <div class="nav-item-icon-bubble" style="background:#fee2e2; color:#dc2626;">🛡️</div>
          <span class="nav-item-title" style="color:#dc2626; font-weight:700;">Admin Console</span>
          <span style="margin-left:auto; font-size:0.8rem; color:#dc2626;">➔</span>
        </a>
      ` : ''}

      ${studentItems.map(item => {
        const realHref = item.url ? item.url : (item.id === 'home' ? '/' : (item.action ? '#' : `#/${item.id}`));
        return `
        <a href="${realHref}" class="nav-item ${currentView === item.id ? 'active' : ''}" data-sidebar-item="${item.id}" title="${item.label}">
          <div class="nav-item-icon-bubble" style="background:${item.iconBg}; color:${item.iconColor};">
            ${item.icon}
          </div>
          <span class="nav-item-title">${item.label}</span>
          ${item.badge ? `<span class="nav-badge-pill ${item.badgeClass}">${item.badge}</span>` : ''}
        </a>`;
      }).join('')}

      <div style="margin:12px 8px 6px 8px; padding-top:10px; border-top:1px solid var(--border); font-size:0.7rem; font-weight:800; color:var(--text-muted); text-transform:uppercase; letter-spacing:0.4px;">
        ${isEn ? 'Practice Guides' : 'डिक्टेशन व गति गाइड'}
      </div>
      <a href="/hindi-steno-practice" class="nav-item" title="Hindi Steno Practice">
        <div class="nav-item-icon-bubble" style="background:#eff6ff; color:#2563eb;">✍️</div>
        <span class="nav-item-title">${isEn ? 'Hindi Steno Practice' : 'हिंदी स्टेनो अभ्यास'}</span>
      </a>
      <a href="/hindi-steno-dictation" class="nav-item" title="Hindi Steno Dictation">
        <div class="nav-item-icon-bubble" style="background:#ecfdf5; color:#059669;">🎧</div>
        <span class="nav-item-title">${isEn ? 'Hindi Dictation Audio' : 'हिंदी डिक्टेशन ऑनलाइन'}</span>
      </a>
      <a href="/80-wpm-hindi-steno-test" class="nav-item" title="80 WPM Hindi Steno Test">
        <div class="nav-item-icon-bubble" style="background:#e0f2fe; color:#0284c7;">⚡</div>
        <span class="nav-item-title">80 WPM हिंदी टेस्ट</span>
      </a>
      <a href="/90-wpm-hindi-steno-test" class="nav-item" title="90 WPM Hindi Steno Test">
        <div class="nav-item-icon-bubble" style="background:#fef3c7; color:#d97706;">📰</div>
        <span class="nav-item-title">90 WPM हिंदी टेस्ट</span>
      </a>
      <a href="/100-wpm-hindi-steno-test" class="nav-item" title="100 WPM Hindi Steno Test">
        <div class="nav-item-icon-bubble" style="background:#f3e8ff; color:#7c3aed;">🚀</div>
        <span class="nav-item-title">100 WPM हिंदी टेस्ट</span>
      </a>
    `;

    studentItems.forEach(item => {
      const el = navContainer.querySelector(`[data-sidebar-item="${item.id}"]`);
      if (!el) return;
      el.addEventListener('click', (e) => {
        e.preventDefault();
        this.closeSidebar();
        if (item.action === 'installPwa') {
          this.triggerPwaInstall();
        } else if (item.action === 'toggleLang') {
          this.toggleAppLanguage();
        } else if (item.action === 'toggleTheme') {
          this.toggleTheme();
        } else if (item.url) {
          window.location.href = item.url;
        } else {
          this.navigate(item.id);
        }
      });
    });

    if (footerContainer) {
      if (this.user) {
        const studentName = (this.user.display_name || this.user.username) || 'Student';
        const initial = studentName.charAt(0).toUpperCase();
        footerContainer.innerHTML = `
          <div class="sidebar-user-preview">
            <div class="sidebar-avatar">${initial}</div>
            <div class="sidebar-user-details">
              <div class="sidebar-user-name">${this.escapeHtml(studentName)}</div>
              <div class="sidebar-user-role">👨‍🎓 Student Account</div>
            </div>
          </div>
          <button class="nav-item sidebar-logout-btn-item" onclick="stenoApp.closeSidebar(); stenoApp.logout();">
            <div class="nav-item-icon-bubble" style="background:#fee2e2; color:#ef4444; width:30px; height:30px; min-width:30px; font-size:0.95rem;">🚪</div>
            <span style="color:#dc2626; font-weight:700;">${isEn ? 'Logout' : 'लॉगआउट (Logout)'}</span>
          </button>
        `;
      } else {
        footerContainer.innerHTML = `
          <div class="sidebar-user-preview" style="background: rgba(37, 99, 235, 0.05); border: 1px dashed rgba(37, 99, 235, 0.25); border-radius: 12px; padding: 10px 12px;">
            <div class="sidebar-avatar" style="background: #2563eb; color: #fff;">👤</div>
            <div class="sidebar-user-details">
              <div class="sidebar-user-name" style="font-size:0.92rem;">अतिथि पाठक (Guest)</div>
              <div class="sidebar-user-role" style="color:#2563eb; font-weight:600;">2 फ्री कक्षाएं उपलब्ध</div>
            </div>
          </div>
          <button class="nav-item" style="background: linear-gradient(135deg, #1e40af 0%, #2563eb 100%); color: #fff; border-radius: 12px; margin-top: 8px; justify-content: center; font-weight: 700; box-shadow: 0 4px 12px rgba(37,99,235,0.25);" onclick="stenoApp.closeSidebar(); stenoApp.openModal('loginModal');">
            <span>👤 लॉगिन / साइन-अप करें →</span>
          </button>
        `;
      }
    }
  }

  initNavigation() {
    // ESC key closes slide drawer
    window.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        this.closeSidebar();
      }
    });

    // Outside click closes slide drawer
    document.addEventListener('click', (e) => {
      const sidebar = document.getElementById('appSidebar');
      const toggleBtn = document.getElementById('navToggleBtn');
      const mobileBtn = document.getElementById('mobileMenuBtn');
      if (sidebar && sidebar.classList.contains('open')) {
        if (!sidebar.contains(e.target) && 
            (!toggleBtn || !toggleBtn.contains(e.target)) && 
            (!mobileBtn || !mobileBtn.contains(e.target))) {
          this.closeSidebar();
        }
      }
    });

    // Mobile nav & existing data-nav triggers (Both click and touch supported)
    document.querySelectorAll('[data-nav]').forEach(item => {
      const handleNav = (e) => {
        if (e) {
          e.preventDefault();
          e.stopPropagation();
        }
        const view = item.getAttribute('data-nav');
        if (view) {
          this.navigate(view);
          this.closeSidebar();
        }
      };
      item.addEventListener('click', handleNav);
      item.addEventListener('touchend', (e) => {
        // Prevent simulated duplicate click
        e.preventDefault();
        handleNav(e);
      }, { passive: false });
    });

    // Mount typing engine
    stenoTypingEngine.mount({
      textarea: document.getElementById('typingTextarea'),
      wordCount: document.getElementById('liveWordCount'),
      charCount: document.getElementById('liveCharCount'),
      timer: document.getElementById('liveTimerText'),
      modeSelector: document.getElementById('typingModeSelect'),
      draftStatus: document.getElementById('draftStatusText'),
      wpmValue: document.getElementById('liveWpmValue'),
      wpmNeedle: document.getElementById('liveSpeedNeedle'),
      wpmArc: document.getElementById('liveSpeedArc'),
      wpmLang: document.getElementById('liveWpmLangTag'),
      wpmTier: document.getElementById('liveWpmTier'),
      speedometer: document.getElementById('liveSpeedometerWidget')
    });

    // Mount Audio callbacks
    stenoAudioPlayer.onTimeUpdateCallback = (current, duration) => {
      const curEl = document.getElementById('audioCurrentTime');
      const remEl = document.getElementById('audioRemainingTime');
      const fillEl = document.getElementById('scrubberFill');

      if (curEl) curEl.textContent = stenoAudioPlayer.formatTime(current);
      if (remEl) remEl.textContent = stenoAudioPlayer.formatTime(Math.max(0, duration - current));
      if (fillEl && duration > 0) {
        fillEl.style.width = `${(current / duration) * 100}%`;
      }
    };

    stenoAudioPlayer.onEndedCallback = () => {
      const playBtn = document.getElementById('audioPlayBtn');
      if (playBtn) playBtn.innerHTML = '▶️';
      this.showToast('डिक्टेशन समाप्त! अब अपना टंकण पूरा करें और सबमिट करें। (Dictation Completed)', 'info');
    };

    // Scrubber click
    const scrubberTrack = document.getElementById('scrubberTrack');
    if (scrubberTrack) {
      scrubberTrack.addEventListener('click', (e) => {
        const rect = scrubberTrack.getBoundingClientRect();
        const pos = (e.clientX - rect.left) / rect.width;
        stenoAudioPlayer.seek(pos * stenoAudioPlayer.duration);
      });
    }

    // Initial sidebar render
    this.renderSidebarNav();
  }

  goBack() {
    // 1. If practice typing test is currently active, confirm before exiting
    if (this.activeView === 'practice' && window.stenoTypingEngine && window.stenoTypingEngine.isStarted && !window.stenoTypingEngine.isCompleted) {
      if (!confirm('क्या आप वाकई टेस्ट छोड़कर वापस जाना चाहते हैं? (Are you sure you want to leave the test?)')) {
        return;
      }
    }

    if (window.stenoAudioPlayer && typeof window.stenoAudioPlayer.stop === 'function') {
      window.stenoAudioPlayer.stop();
    }

    const stickyBar = document.getElementById('catDetailStickyBar');
    if (stickyBar) stickyBar.style.display = 'none';

    // Standalone /practice page handling
    if (window.location.pathname.startsWith('/practice') || window.location.pathname.endsWith('practice.html')) {
      if (this.activeView === 'result') {
        window.location.href = '/';
        return;
      }
      if (window.history.length > 1) {
        window.history.back();
      } else {
        window.location.href = '/';
      }
      return;
    }

    // 2. Context-aware back from Practice or Result report
    if (this.activeView === 'practice' || this.activeView === 'result') {
      if (this.practiceOrigin && this.practiceOrigin.view) {
        const origin = this.practiceOrigin;
        this.practiceOrigin = null;
        if (origin.view === 'category-detail' && origin.categoryId) {
          this.openCategoryDetail(origin.categoryId);
          return;
        }
        if (origin.view && origin.view !== 'practice' && origin.view !== 'result') {
          this.navigate(origin.view, {}, true, true);
          return;
        }
      }
      if (this.currentCategoryId) {
        this.openCategoryDetail(this.currentCategoryId);
        return;
      }
      this.navigate('classes', {}, true, true);
      return;
    }

    // 3. Context-aware back from Category Detail view
    if (this.activeView === 'category-detail') {
      const origin = this.categoryOrigin || 'home';
      this.categoryOrigin = null;
      this.navigate(origin === 'classes' ? 'classes' : 'home', {}, true, true);
      return;
    }

    // 4. Pop through custom navigationHistory until a truly different view is found
    if (this.navigationHistory && this.navigationHistory.length > 0) {
      while (this.navigationHistory.length > 0) {
        const prev = this.navigationHistory.pop();
        if (!prev) continue;
        const targetView = (typeof prev === 'string') ? prev : prev.view;
        const targetParams = (typeof prev === 'object') ? prev.params : {};
        const targetCatId = (typeof prev === 'object') ? prev.categoryId : null;

        if (targetView && targetView !== this.activeView) {
          if (targetView === 'category-detail' && (targetCatId || this.currentCategoryId)) {
            this.openCategoryDetail(targetCatId || this.currentCategoryId);
            return;
          }
          this.navigate(targetView, targetParams, true, true);
          return;
        }
      }
    }

    // 5. Ultimate fallback to Home
    this.navigate('home', {}, true, true);
  }

  showView(viewId) {
    if (typeof viewId === 'string' && viewId.startsWith('view-')) {
      viewId = viewId.replace('view-', '');
    }
    return this.navigate(viewId);
  }

  navigate(viewId, params = {}, updateHash = true, isBack = false) {
    if (this.activeView === viewId && (viewId === 'practice' || viewId === 'category-detail')) {
      return;
    }
    // Role-based access control (RBAC) enforcement
    if (viewId === 'admin') {
      if (!this.user || this.user.role !== 'admin') {
        this.showToast('This account does not have administrator access.', 'error');
        this.navigate('home', {}, true, true);
        return;
      }
      window.location.href = '/admin.html';
      return;
    }

    // Direct multi-page redirection for dedicated standalone pages
    if (viewId === 'subscription') {
      window.location.href = '/plans';
      return;
    }
    if (viewId === 'refer') {
      window.location.href = '/wallet';
      return;
    }
    if (viewId === 'profile' || viewId === 'settings') {
      window.location.href = '/profile';
      return;
    }

    // Only record history when moving forward (never when backing out)
    if (!isBack && !this.isBackNavigating && this.activeView && this.activeView !== viewId) {
      if (!this.navigationHistory) this.navigationHistory = [];
      const last = this.navigationHistory[this.navigationHistory.length - 1];
      const lastView = (typeof last === 'string') ? last : (last && last.view);
      if (lastView !== this.activeView) {
        this.navigationHistory.push({
          view: this.activeView,
          categoryId: this.currentCategoryId || null,
          params: { ...params }
        });
        if (this.navigationHistory.length > 25) this.navigationHistory.shift();
      }
    }

    const headerBackBtn = document.getElementById('headerBackBtn');
    if (headerBackBtn) {
      headerBackBtn.style.display = (viewId === 'home') ? 'none' : 'inline-flex';
    }

    this.startTopLoading();
    this.activeView = viewId;
    this.closeSidebar();

    if (viewId !== 'admin' && window.stenoAdmin && typeof window.stenoAdmin.stopSubscribersLiveSync === 'function') {
      window.stenoAdmin.stopSubscribersLiveSync();
    }

    if (viewId !== 'practice' && window.stenoAudioPlayer && typeof window.stenoAudioPlayer.stop === 'function') {
      window.stenoAudioPlayer.stop();
    }

    if (viewId !== 'community') {
      this.stopCommunityRealtimeSync();
    }

    // Determine target route string
    let routeStr = viewId;
    if (viewId === 'admin') {
      const adminTab = (params && params.adminTab) || (window.stenoAdmin && window.stenoAdmin.activeTab) || localStorage.getItem('stenomaster_last_admin_tab') || 'overview';
      routeStr = `admin/${adminTab}`;
    } else if (viewId === 'classes') {
      if (params && params.speed) {
        this.activeClassesSpeedFilter = parseInt(params.speed, 10) || 0;
        if (this.activeClassesSpeedFilter) {
          routeStr = `classes?speed=${this.activeClassesSpeedFilter}`;
        }
      } else if (!isBack) {
        this.activeClassesSpeedFilter = 0;
      }
    } else if (viewId === 'category-detail') {
      const cId = (params && params.id) || this.currentCategoryId;
      if (cId) routeStr = `category-detail?id=${cId}`;
    } else if (viewId === 'practice') {
      const pId = (params && params.passageId) || (this.currentPassage && this.currentPassage.id);
      if (pId) {
        routeStr = `practice?id=${pId}`;
        if (params && params.system) routeStr += `&system=${params.system}`;
      }
    }

    if (updateHash) {
      const targetHash = `#/${routeStr}`;
      if (window.location.hash !== targetHash) {
        window.location.hash = targetHash;
      }
    }
    // Transient views must never be remembered across browser launches
    if (viewId !== 'result' && viewId !== 'practice' && viewId !== 'admin') {
      localStorage.setItem('stenomaster_last_route', routeStr);
    } else {
      localStorage.setItem('stenomaster_last_route', 'home');
    }

    // Update document title dynamically
    const pageTitles = {
      'home': 'Steno Master – Hindi Stenography Practice & Test',
      'category-detail': 'डिक्टेशन कक्षाएं — StenoMaster',
      'self-practice': 'सेल्फ प्रैक्टिस — StenoMaster',
      'classes': 'अभ्यास कक्षाएं (Classes) — StenoMaster',
      'subscription': 'सदस्यता प्लान (Subscription) — StenoMaster',
      'practice': 'स्टेनो टंकण अभ्यास (Typing Test) — StenoMaster',
      'result': 'मूल्यांकन परिणाम (Result Report) — StenoMaster',
      'my-practice': 'अभ्यास इतिहास (Practice History) — StenoMaster',
      'progress': 'प्रगति विश्लेषण (Progress Analytics) — StenoMaster',
      'leaderboard': 'लीडरबोर्ड (Leaderboard) — StenoMaster',
      'bookmarks': 'सहेजे गए आलेख (Bookmarks) — StenoMaster',
      'community': 'कम्युनिटी चैट व डाउट मंच (Community) — StenoMaster',
      'profile': 'मेरी प्रोफ़ाइल (My Profile) — StenoMaster',
      'refer': 'रेफरल एवं पुरस्कार (Refer & Earn) — StenoMaster',
      'notifications': 'सूचनाएं (Notifications) — StenoMaster',
      'settings': 'प्राथमिकताएं (Settings) — StenoMaster',
      'rules': '📜 परीक्षा नियम — StenoMaster',
      'admin': 'एडमिन कंसोल (Admin Console) — StenoMaster'
    };
    if (pageTitles[viewId]) {
      document.title = pageTitles[viewId];
    }

    // Update active badge in top header
    const viewTitles = {
      'home': 'Dashboard',
      'category-detail': 'Category Classes',
      'self-practice': 'Self Practice',
      'classes': 'Practice Classes',
      'community': 'Community & Doubts',
      'subscription': 'Subscription & Pro Access',
      'practice': 'Typing Test',
      'result': 'Result Report',
      'my-practice': 'Practice History',
      'progress': 'Progress Analytics',
      'leaderboard': 'Leaderboard',
      'bookmarks': 'Bookmarks',
      'profile': 'My Profile',
      'refer': 'Refer & Earn',
      'notifications': 'Notifications',
      'settings': 'Settings',
      'rules': '📜 परीक्षा नियम',
      'admin': 'Admin Console'
    };
    const badge = document.getElementById('activeViewBadge');
    if (badge) {
      badge.textContent = viewTitles[viewId] || viewId;
    }

    // Update active class on nav items
    document.querySelectorAll('[data-nav]').forEach(el => {
      el.classList.toggle('active', el.getAttribute('data-nav') === viewId);
    });
    document.querySelectorAll('[data-sidebar-item]').forEach(el => {
      el.classList.toggle('active', el.getAttribute('data-sidebar-item') === viewId);
    });

    // Hide all views, display targeted view
    document.querySelectorAll('.page-view').forEach(view => {
      view.classList.remove('active');
      if (view.id !== `view-${viewId}`) {
        view.style.display = 'none';
      }
    });

    const targetEl = document.getElementById(`view-${viewId}`);
    if (targetEl) {
      targetEl.classList.add('active');
      targetEl.style.display = 'block';
      window.scrollTo({ top: 0, behavior: 'instant' });
    }

    if (viewId === 'community') {
      document.body.classList.add('view-active-community');
      const pwaPopup = document.querySelector('.mobile-pwa-popup');
      if (pwaPopup) pwaPopup.style.display = 'none';
      const subToolbar = document.getElementById('mobileSubToolbar');
      if (subToolbar) subToolbar.style.display = 'none';
      const campBanner = document.getElementById('globalCampaignStudentBanner');
      if (campBanner) campBanner.style.display = 'none';
    } else {
      document.body.classList.remove('view-active-community');
      const subToolbar = document.getElementById('mobileSubToolbar');
      if (subToolbar && window.innerWidth <= 640) subToolbar.style.display = 'flex';
      let isDismissed = false;
      try {
        isDismissed = sessionStorage.getItem('steno_campaign_banner_dismissed') === '1';
      } catch (e) {}
      const campBanner = document.getElementById('globalCampaignStudentBanner');
      if (campBanner) {
        if (isDismissed) {
          campBanner.style.display = 'none';
          campBanner.remove();
        } else {
          campBanner.style.display = '';
        }
      }
    }

    // Load view specific data
    switch (viewId) {
      case 'home':
        this.renderHome();
        break;
      case 'classes':
        this.renderClasses();
        this.updateFontSwitcherUI();
        break;
      case 'community':
        this.loadCommunityPosts();
        break;
      case 'subscription':
        this.loadSubscription();
        break;
      case 'my-practice':
        this.loadHistory();
        break;
      case 'progress':
        this.loadProgress();
        break;
      case 'leaderboard':
        this.loadLeaderboard();
        break;
      case 'bookmarks':
        this.loadBookmarks();
        break;
      case 'profile':
        this.renderProfile();
        break;
      case 'refer':
        this.loadReferrals();
        break;
      case 'notifications':
        this.loadNotifications();
        break;
      case 'settings':
        this.renderSettings();
        break;
      case 'result': {
        const reportContainer = document.getElementById('resultReportContainer');
        if (!reportContainer || !reportContainer.firstElementChild) {
          if (!window.location.pathname.includes('/practice') && !window.location.pathname.endsWith('practice.html')) {
            this.navigate('home', {}, true);
            return;
          }
        }
        break;
      }
      case 'rules':
        // Rules view is static HTML — just scroll to top, no async load needed
        break;
      case 'self-practice':
        this.initSelfPractice();
        break;
      case 'admin':
        const targetAdminTab = (params && params.adminTab) || (window.stenoAdmin && window.stenoAdmin.activeTab) || localStorage.getItem('stenomaster_last_admin_tab') || 'overview';
        stenoAdmin.loadOverview();
        stenoAdmin.switchTab(targetAdminTab, false);
        break;
    }

    setTimeout(() => {
      this.finishTopLoading();
    }, 180);
  }

  // -------------------------------------------------------------------------
  // Data Loading
  // -------------------------------------------------------------------------
  async loadCategories() {
    // 0ms Instant Hydration from memory/localStorage
    if (this.categories && this.categories.length > 0) {
      this.renderCategoryPills();
      this.renderHorizontalCategories();
      this.prewarmCategories();
    }
    try {
      const res = await this.apiCall('/api/categories');
      if (res && res.categories && res.categories.length > 0) {
        this.categories = res.categories;
        try {
          localStorage.setItem('stenomaster_cached_categories', JSON.stringify(this.categories));
        } catch (e) {}
        this.renderCategoryPills();
        this.renderHorizontalCategories();
        this.prewarmCategories();
      }
    } catch (err) {
      console.error('Failed to load categories:', err);
    }
  }

  prewarmCategories() {
    if (!this.categories || !this.categories.length) return;
    if (this._prewarmTimeout) clearTimeout(this._prewarmTimeout);
    this._prewarmTimeout = setTimeout(() => {
      this.categories.slice(0, 8).forEach(c => {
        if (c && c.id) this.prefetchCategoryDetail(c.id);
      });
    }, 1000);
  }

  filterByExam(examKey, btnEl) {
    this.selectedExamFilter = examKey || 'all';
    if (btnEl) {
      document.querySelectorAll('#classesExamPills .curated-pill').forEach(b => b.classList.remove('active'));
      btnEl.classList.add('active');
    }
    this.applyPassageFilters();
  }

  filterBySource(sourceKey, btnEl) {
    this.selectedSourceFilter = sourceKey || 'all';
    if (btnEl) {
      document.querySelectorAll('#classesSourcePills .curated-pill').forEach(b => b.classList.remove('active'));
      btnEl.classList.add('active');
    }
    this.applyPassageFilters();
  }

  applyPassageFilters() {
    if (!this.allPassages) this.allPassages = [];
    let list = [...this.allPassages];

    // 1. Language Filter
    if (this.selectedLanguage && this.selectedLanguage !== 'all') {
      list = list.filter(p => (p.language || '').toLowerCase() === this.selectedLanguage.toLowerCase());
    }

    // 2. Difficulty Filter
    if (this.selectedDifficulty && this.selectedDifficulty !== 'all') {
      list = list.filter(p => (p.difficulty || '').toLowerCase() === this.selectedDifficulty.toLowerCase());
    }

    // 3. Category Filter
    if (this.selectedCategory && this.selectedCategory !== 'all') {
      const selCatId = Number(this.selectedCategory);
      list = list.filter(p => {
        if (Number(p.category_id) === selCatId) return true;
        if (selCatId === 132 && (p.language === 'english' || (p.tags && p.tags.includes('kailash_chandra')))) return true;
        return false;
      });
    }

    // 4. Curated Target Exam Filter
    if (this.selectedExamFilter && this.selectedExamFilter !== 'all') {
      const ef = this.selectedExamFilter.toLowerCase();
      list = list.filter(p => {
        const text = `${p.title || ''} ${p.category_name || ''} ${p.tags || ''} ${p.instructions || ''}`.toLowerCase();
        if (ef === 'ssc') {
          return text.includes('ssc') || text.includes('ग्रेड') || text.includes('grade') || (p.target_wpm >= 80 && p.target_wpm <= 100);
        } else if (ef === 'upsssc') {
          return text.includes('upsssc') || text.includes('कनिष्ठ') || text.includes('अधीनस्थ') || text.includes('पंचायती');
        } else if (ef === 'court') {
          return text.includes('court') || text.includes('कोर्ट') || text.includes('हाईकोर्ट') || text.includes('विधिक') || text.includes('न्यायालय') || text.includes('legal');
        } else if (ef === 'reporter') {
          return text.includes('रिपोर्टर') || text.includes('विधानसभा') || text.includes('संसद') || (p.target_wpm && p.target_wpm >= 120);
        }
        return true;
      });
    }

    // 5. Curated Source & Books Filter
    if (this.selectedSourceFilter && this.selectedSourceFilter !== 'all') {
      const sf = this.selectedSourceFilter.toLowerCase();
      list = list.filter(p => {
        const text = `${p.title || ''} ${p.category_name || ''} ${p.tags || ''}`.toLowerCase();
        if (sf === 'khand1') {
          return text.includes('खंड 1') || text.includes('खंड-1') || text.includes('rg1') || text.includes('रश्मिरथी') || text.includes('दिनकर');
        } else if (sf === 'khand2') {
          return text.includes('खंड 2') || text.includes('खंड-2') || text.includes('rg2');
        } else if (sf === 'editorial') {
          return text.includes('संपादकीय') || text.includes('दैनिक') || text.includes('जागरण') || text.includes('जनसत्ता') || text.includes('editorial');
        } else if (sf === 'legal') {
          return text.includes('विधिक') || text.includes('कोर्ट') || text.includes('कानून') || text.includes('न्यायालय') || text.includes('legal');
        } else if (sf === 'free') {
          return !!p.is_free_tier || p.id <= 2;
        } else if (sf === 'bookmarks') {
          return this.bookmarks && this.bookmarks.has(p.id);
        }
        return true;
      });
    }

    // 6. Search Query
    if (this.searchQuery && this.searchQuery.trim()) {
      const q = this.searchQuery.trim().toLowerCase();
      list = list.filter(p =>
        (p.title && p.title.toLowerCase().includes(q)) ||
        (p.category_name && p.category_name.toLowerCase().includes(q)) ||
        (p.tags && p.tags.toLowerCase().includes(q))
      );
    }
    this.passages = list;
    if (this.activeView === 'home') this.renderHomeCards();
    if (this.activeView === 'classes') this.renderClasses();
  }

  onSearchInput(val) {
    this.searchQuery = val || '';
    if (this._searchDebounceTimer) clearTimeout(this._searchDebounceTimer);
    this._searchDebounceTimer = setTimeout(() => {
      this.applyPassageFilters();
    }, 160);
  }

  onLanguageFilterChange(val) {
    this.selectedLanguage = val || 'all';
    this.applyPassageFilters();
  }

  onDifficultyFilterChange(val) {
    this.selectedDifficulty = val || 'all';
    this.applyPassageFilters();
  }

  renderPassagesSkeleton() {
    const skeletonHTML = Array(6).fill(0).map(() => `
      <div class="class-card skeleton-card" style="opacity:0.5; pointer-events:none; border:1px solid var(--border); border-radius:12px; padding:18px;">
        <div style="display:flex; justify-content:space-between; margin-bottom:12px;">
          <div style="height:18px; width:70px; background:var(--border); border-radius:4px;"></div>
          <div style="height:18px; width:40px; background:var(--border); border-radius:4px;"></div>
        </div>
        <div style="height:22px; width:80%; background:var(--border); border-radius:4px; margin-bottom:8px;"></div>
        <div style="height:14px; width:40%; background:var(--border); border-radius:4px; margin-bottom:16px;"></div>
        <div style="height:32px; width:100%; background:var(--border); border-radius:6px;"></div>
      </div>
    `).join('');

    const grid = document.getElementById('classesListGrid');
    if (grid && (!this.allPassages || this.allPassages.length === 0)) grid.innerHTML = skeletonHTML;
    const homeGrid = document.getElementById('homeClassCardsGrid');
    if (homeGrid && (!this.allPassages || this.allPassages.length === 0)) homeGrid.innerHTML = skeletonHTML;
  }

  async loadPassages(forceRefresh = false) {
    // 1. If passages exist in memory/cache, render immediately so user sees zero delay
    if (this.allPassages && this.allPassages.length > 0) {
      this.applyPassageFilters();
      this.updateFontSwitcherUI();
    } else {
      this.renderPassagesSkeleton();
    }

    // 2. ALWAYS fetch fresh passages from server to stay 100% in sync with admin edits/deletes
    try {
      const res = await this.apiCall('/api/passages');
      this.allPassages = res.passages || [];

      // Populate bookmarks set
      this.bookmarks.clear();
      this.allPassages.forEach(p => {
        if (p.is_bookmarked) this.bookmarks.add(p.id);
      });

      // Save fresh data to cache
      try {
        localStorage.setItem('stenomaster_cached_passages', JSON.stringify(this.allPassages));
      } catch (e) {}

      // Re-render with 100% updated server data
      this.applyPassageFilters();
      this.updateFontSwitcherUI();
    } catch (err) {
      console.error('Failed to load passages:', err);
    }
  }

  // -------------------------------------------------------------------------
  // View Renderers: Home & Classes
  // -------------------------------------------------------------------------
  renderCategoryPills() {
    const mobileChips = document.getElementById('mobileCategoryChips');
    if (mobileChips && this.categories && this.categories.length > 0) {
      const isEn = this.currentLang === 'en';
      const genuineCats = this.categories.filter(c => {
        if (c.parent_id) return false;
        const slug = String(c.slug || '').toLowerCase();
        if (slug.startsWith('audit-cat-') && (!c.passage_count || c.passage_count === 0)) return false;
        return true;
      });

      let chipsHtml = `
        <button type="button" class="mobile-chip active" onclick="stenoApp.filterCategoryPill('all', this)">
          <span>🌟 ${isEn ? 'All Classes' : 'सभी कक्षाएं'}</span>
        </button>
      `;

      chipsHtml += genuineCats.map(cat => {
        const icon = this.getCategoryIconDisplay(cat.icon, cat.slug, cat.name);
        return `
          <button type="button" class="mobile-chip" onclick="stenoApp.openCategoryDetail(${cat.id})">
            <span>${icon} ${this.escapeHtml(cat.name)}</span>
          </button>
        `;
      }).join('');

      mobileChips.innerHTML = chipsHtml;
    }

    const container = document.getElementById('homeCategoryPills');
    if (container) {
      container.innerHTML = '';
      container.style.display = 'none';
    }
  }

  filterCategoryPill(filterType, btnEl) {
    const chips = document.querySelectorAll('#mobileCategoryChips .mobile-chip');
    chips.forEach(c => c.classList.remove('active'));
    if (btnEl) btnEl.classList.add('active');

    if (filterType === 'all') {
      this.navigate('classes');
    }
  }

  filterCategory(catId, btnEl) {
    this.selectedCategory = catId;
    if (btnEl) {
      document.querySelectorAll('#homeCategoryPills .cat-pill').forEach(b => b.classList.remove('active'));
      btnEl.classList.add('active');
    }
    this.applyPassageFilters();
  }

  renderHome() {
    this.renderCategoryPills();
    this.renderHomeCards();
    this.renderHorizontalCategories();
    this.renderDailyTargetSummary();
  }

  _applySummaryToDOM(res) {
    if (!res) res = this.userSummary || {};
    else this.userSummary = res;
    const isEn = this.currentLang === 'en';
    const goal = res.today_goal || {};
    const stats = res.stats || {};
    const realPoints = stats.points !== undefined && stats.points !== null ? stats.points : 0;
    const streakDays = stats.streak_days || 0;
    const longestStreak = stats.longest_streak || streakDays;

    // Mini target widgets
    const countEl = document.getElementById('todayTargetCompletedCount');
    const minEl = document.getElementById('todayTargetMinutes');
    const speedEl = document.getElementById('todayTargetSpeed');
    const fillEl = document.getElementById('todayTargetProgressFill');

    if (countEl) countEl.textContent = `${goal.completed_dictations || 0} / ${goal.target_dictations || 3}`;
    if (minEl) minEl.textContent = `${goal.completed_minutes || 0} / ${goal.target_minutes || 15} min`;
    if (speedEl) speedEl.textContent = `${goal.target_speed || 40} WPM`;
    if (fillEl) fillEl.style.width = `${goal.percent_completed || 0}%`;

    const avgWpmEl = document.getElementById('homeQuickAvgWpm');
    const avgAccEl = document.getElementById('homeQuickAvgAcc');
    const totalPracEl = document.getElementById('homeQuickTotalPrac');
    const pointsEl = document.getElementById('homeQuickPoints');

    if (avgWpmEl) avgWpmEl.textContent = `${stats.avg_wpm || 0} WPM`;
    if (avgAccEl) avgAccEl.textContent = `${stats.avg_accuracy || 0}%`;
    if (totalPracEl) totalPracEl.textContent = `${stats.total_practices || 0}`;

    // Hydrate Mobile Redesign Metrics (Mobile Native Dashboard)
    const mPerfAvgWpm = document.getElementById('perfAvgWpm');
    const mPerfAccuracy = document.getElementById('perfAccuracy');
    const mPerfStreak = document.getElementById('perfStreak');
    const mPerfCompleted = document.getElementById('perfCompleted');
    const mMccTitle = document.getElementById('mccPassageTitle');

    if (mPerfAvgWpm) mPerfAvgWpm.innerHTML = `${stats.avg_wpm || 0} <small>WPM</small>`;
    if (mPerfAccuracy) mPerfAccuracy.innerHTML = `${stats.avg_accuracy || 0}<small>%</small>`;
    if (mPerfStreak) mPerfStreak.innerHTML = `${streakDays || 0} <small>दिन</small>`;
    if (mPerfCompleted) mPerfCompleted.innerHTML = `${stats.total_practices || 0} <small>सत्र</small>`;

    if (mMccTitle) {
      const lastTitle = localStorage.getItem('stenomaster_last_passage_title');
      if (lastTitle) {
        mMccTitle.textContent = lastTitle;
      }
    }
    if (pointsEl) pointsEl.textContent = `${realPoints} Pts`;

    // Hydrate 'Continue Practice' Card with actual last practiced passage
    const contTitle = document.getElementById('continuePracticeTitle');
    if (contTitle) {
      const lastTitle = localStorage.getItem('stenomaster_last_passage_title');
      if (lastTitle) {
        contTitle.innerHTML = `<hindi-root text="${this.escapeHtml(lastTitle)}"></hindi-root>`;
      }
    }

    // -------------------------------------------------------------------------
    // 8 Dashboard Metric Cards — Attractive, Actionable & Live-Updated
    // -------------------------------------------------------------------------

    // 1. Streak Card
    const hStreak = document.getElementById('hStatStreak');
    const hStreakSub = document.getElementById('hStatStreakSub');
    const hStreakTag = document.getElementById('hStatStreakTag');
    const hStreakRecord = document.getElementById('hStatStreakRecord');
    if (hStreak) hStreak.innerHTML = `<span class="h-stat-num">${streakDays}</span><span class="h-stat-unit hide-mobile">${isEn ? ' Days' : ' दिन'}</span>`;
    if (hStreakSub) {
      if (isEn) {
        hStreakSub.textContent = streakDays > 0 
          ? '🔥 Consistent daily practice active' 
          : 'Complete 1 dictation today to start streak';
      } else {
        hStreakSub.textContent = streakDays > 0 
          ? '🔥 लगातार अभ्यास जारी है' 
          : 'आज 1 डिक्टेशन कर स्ट्रीक शुरू करें';
      }
    }
    if (hStreakTag) {
      if (isEn) {
        hStreakTag.textContent = streakDays > 0 ? `${streakDays} Days Streak` : 'Consistency';
      } else {
        hStreakTag.textContent = streakDays > 0 ? `${streakDays} दिन स्ट्रीक` : 'दैनिक नियमितता';
      }
    }
    if (hStreakRecord) {
      hStreakRecord.textContent = isEn ? `Record High: ${longestStreak} Days` : `अधिकतम रिकॉर्ड: ${longestStreak} दिन`;
    }

    // 2. Daily Goal Card
    const hGoal = document.getElementById('hStatGoal');
    const hGoalSub = document.getElementById('hStatGoalSub');
    const hGoalTag = document.getElementById('hStatGoalTag');
    const hGoalBar = document.getElementById('hStatGoalBar');
    const completedDict = goal.completed_dictations || 0;
    const targetDict = goal.target_dictations || 3;
    const pct = goal.percent_completed || Math.min(100, Math.round((completedDict / targetDict) * 100));
    if (hGoal) hGoal.innerHTML = `<span class="h-stat-num">${completedDict} / ${targetDict}</span><span class="h-stat-unit hide-mobile">${isEn ? ' Dictations' : ' डिक्टेशन'}</span>`;
    if (hGoalSub) {
      if (completedDict >= targetDict) {
        hGoalSub.textContent = isEn ? '🎉 Daily goal achieved (+20 Pts Bonus)' : '🎉 आज का लक्ष्य पूर्ण (+20 Pts बोनस)';
      } else {
        const left = targetDict - completedDict;
        hGoalSub.textContent = isEn ? `${left} dictations left today (${pct}% done)` : `आज ${left} डिक्टेशन शेष हैं (${pct}% पूर्ण)`;
      }
    }
    if (hGoalTag) {
      if (isEn) {
        hGoalTag.textContent = completedDict >= targetDict ? 'Goal Met ✓' : `${pct}% Done`;
      } else {
        hGoalTag.textContent = completedDict >= targetDict ? 'लक्ष्य सिद्ध ✓' : `${pct}% पूर्ण`;
      }
    }
    if (hGoalBar) {
      hGoalBar.style.width = `${pct}%`;
    }

    // 3. Average Speed Card
    const hAvgWpm = document.getElementById('hStatAvgWpm');
    const hAvgWpmSub = document.getElementById('hStatAvgWpmSub');
    const hAvgWpmTag = document.getElementById('hStatAvgWpmTag');
    const hAvgWpmTier = document.getElementById('hStatAvgWpmTier');
    const avgWpm = stats.avg_wpm !== undefined ? Number(stats.avg_wpm) : 0;
    if (hAvgWpm) hAvgWpm.innerHTML = `<span class="h-stat-num">${avgWpm}</span><span class="h-stat-unit"> WPM</span>`;
    if (hAvgWpmSub) hAvgWpmSub.textContent = isEn ? 'Net accurate typing speed' : 'नेट शुद्ध टंकण गति';
    if (hAvgWpmTag) {
      if (isEn) {
        if (avgWpm >= 100) hAvgWpmTag.textContent = 'Court / Grade C';
        else if (avgWpm >= 80) hAvgWpmTag.textContent = 'SSC Grade D';
        else if (avgWpm >= 60) hAvgWpmTag.textContent = 'Intermediate';
        else hAvgWpmTag.textContent = 'Beginner';
      } else {
        if (avgWpm >= 100) hAvgWpmTag.textContent = 'कोर्ट / ग्रेड C';
        else if (avgWpm >= 80) hAvgWpmTag.textContent = 'SSC ग्रेड D';
        else if (avgWpm >= 60) hAvgWpmTag.textContent = 'मध्यम स्तर';
        else hAvgWpmTag.textContent = 'प्रारंभिक';
      }
    }
    if (hAvgWpmTier) {
      if (isEn) {
        if (avgWpm >= 100) hAvgWpmTier.textContent = '🏆 Exam Ready: Excellent High Speed';
        else if (avgWpm >= 80) hAvgWpmTier.textContent = '🎯 SSC Grade D Standard Speed Met';
        else if (avgWpm >= 60) hAvgWpmTier.textContent = '⚡ Intermediate: Target 80+ WPM';
        else hAvgWpmTier.textContent = '🌱 Regular practice pushes speed to 60+';
      } else {
        if (avgWpm >= 100) hAvgWpmTier.textContent = '🏆 परीक्षा तैयार: उत्कृष्ट उच्च गति';
        else if (avgWpm >= 80) hAvgWpmTier.textContent = '🎯 SSC Grade D मानक गति पूर्ण';
        else if (avgWpm >= 60) hAvgWpmTier.textContent = '⚡ मध्यम स्तर: 80 WPM का लक्ष्य रखें';
        else hAvgWpmTier.textContent = '🌱 नियमित अभ्यास से गति 60+ ले जाएं';
      }
    }

    // 4. Accuracy Card
    const hAcc = document.getElementById('hStatAccuracy');
    const hAccSub = document.getElementById('hStatAccSub');
    const hAccTag = document.getElementById('hStatAccTag');
    const hAccTier = document.getElementById('hStatAccTier');
    const avgAcc = stats.avg_accuracy !== undefined ? Number(stats.avg_accuracy) : 0;
    if (hAcc) hAcc.innerHTML = `<span class="h-stat-num">${avgAcc}%</span>`;
    if (hAccSub) {
      if (isEn) {
        if (avgAcc >= 95) hAccSub.textContent = '💎 Excellent Accuracy (Mistakes < 5%)';
        else if (avgAcc >= 90) hAccSub.textContent = '✅ Standard Accuracy (Mistakes < 10%)';
        else hAccSub.textContent = '⚠️ Focus on accuracy (reduce mistakes)';
      } else {
        if (avgAcc >= 95) hAccSub.textContent = '💎 उत्कृष्ट शुद्धता (गलतियां < 5%)';
        else if (avgAcc >= 90) hAccSub.textContent = '✅ मानक शुद्धता (गलतियां < 10%)';
        else hAccSub.textContent = '⚠️ शुद्धता पर ध्यान दें (त्रुटियां कम करें)';
      }
    }
    if (hAccTag) {
      if (isEn) {
        if (avgAcc >= 95) hAccTag.textContent = 'Excellent 💎';
        else if (avgAcc >= 90) hAccTag.textContent = 'Standard';
        else hAccTag.textContent = 'Needs Improvement';
      } else {
        if (avgAcc >= 95) hAccTag.textContent = 'उत्कृष्ट 💎';
        else if (avgAcc >= 90) hAccTag.textContent = 'मानक शुद्धता';
        else hAccTag.textContent = 'सुधार अपेक्षित';
      }
    }
    if (hAccTier) {
      hAccTier.textContent = isEn ? 'Official Exam Benchmark: 95%+' : 'आधिकारिक परीक्षा लक्ष्य: 95%+';
    }

    // 5. Total Practices Card
    const hPractices = document.getElementById('hStatPractices');
    const hPracticesSub = document.getElementById('hStatPracticesSub');
    const hPracticesTag = document.getElementById('hStatPracticesTag');
    const hTotalWords = document.getElementById('hStatTotalWords');
    const totalPrac = stats.total_practices || 0;
    const totalWords = stats.total_words || 0;
    if (hPractices) hPractices.innerHTML = `<span class="h-stat-num">${totalPrac}</span><span class="h-stat-unit hide-mobile">${isEn ? ' Sessions' : ' सत्र'}</span>`;
    if (hPracticesSub) hPracticesSub.textContent = isEn ? 'Successfully completed dictations' : 'सफलतापूर्वक पूर्ण डिक्टेशन';
    if (hPracticesTag) hPracticesTag.textContent = isEn ? `${totalPrac} Completed` : `${totalPrac} पूर्ण`;
    if (hTotalWords) {
      hTotalWords.textContent = isEn 
        ? `Total ${Number(totalWords).toLocaleString('en-US')} Words Typed` 
        : `कुल ${Number(totalWords).toLocaleString('hi-IN')} शब्द टाइप`;
    }

    // 6. Reward Points Card
    const hPoints = document.getElementById('hStatPoints');
    const hPointsSub = document.getElementById('hStatPointsSub');
    const hPointsTag = document.getElementById('hStatPointsTag');
    const hPointsTier = document.getElementById('hStatPointsTier');
    if (hPoints) hPoints.innerHTML = `<span class="h-stat-num">${realPoints}</span><span class="h-stat-unit"> Pts</span>`;
    if (hPointsSub) hPointsSub.textContent = isEn ? 'Earned from accuracy & consistency' : 'सटीकता व नियमितता से अर्जित';
    if (hPointsTag) hPointsTag.textContent = isEn ? 'Verified Points' : 'सत्यापित अंक';
    if (hPointsTier) hPointsTier.textContent = isEn ? '+10 Pts per completed dictation' : '+10 Pts प्रति पूर्ण डिक्टेशन';

    // 7. Best Speed Card
    const hBestWpm = document.getElementById('hStatBestWpm');
    const hBestWpmSub = document.getElementById('hStatBestWpmSub');
    const hBestWpmTag = document.getElementById('hStatBestWpmTag');
    const hBestWpmTier = document.getElementById('hStatBestWpmTier');
    const bestWpm = stats.best_wpm !== undefined ? Number(stats.best_wpm) : 0;
    if (hBestWpm) hBestWpm.innerHTML = `<span class="h-stat-num">${bestWpm}</span><span class="h-stat-unit"> WPM</span>`;
    if (hBestWpmSub) hBestWpmSub.textContent = isEn ? 'Highest record speed' : 'उच्चतम रिकॉर्ड गति';
    if (hBestWpmTag) hBestWpmTag.textContent = isEn ? 'All-Time High 🚀' : 'ऑल-टाइम हाई 🚀';
    if (hBestWpmTier) hBestWpmTier.textContent = isEn ? 'Personal best typing record' : 'व्यक्तिगत सर्वश्रेष्ठ टंकण रिकॉर्ड';

    // 8. Total Time Card
    const hTotalTime = document.getElementById('hStatTotalTime');
    const hTotalTimeSub = document.getElementById('hStatTotalTimeSub');
    const hTotalTimeTag = document.getElementById('hStatTotalTimeTag');
    const hTotalTimeMicro = document.getElementById('hStatTotalTimeMicro');
    if (hTotalTime) hTotalTime.innerHTML = `<span class="h-stat-num">${stats.total_time_formatted || (isEn ? '0 mins' : '0 mins')}</span>`;
    if (hTotalTimeSub) hTotalTimeSub.textContent = isEn ? 'Active typing practice' : 'सक्रिय टाइपिंग अभ्यास';
    if (hTotalTimeTag) hTotalTimeTag.textContent = isEn ? 'Time Invested' : 'समय निवेश';
    if (hTotalTimeMicro) hTotalTimeMicro.textContent = isEn ? 'Maintain 15-30 mins daily practice' : 'दैनिक 15-30 मिनट अभ्यास रखें';
  }

  async refreshDashboardLive(showToast = false) {
    if (!this.user) return;
    try {
      const res = await this.apiCall('/api/progress/summary');
      if (res) {
        this._applySummaryToDOM(res);
        try {
          localStorage.setItem('stenomaster_cached_summary', JSON.stringify(res));
        } catch(e) {}
        if (showToast) {
          this.showToast('डैशबोर्ड आंकड़े लाइव अपडेट हुए! ✓', 'success');
        }
      }
    } catch(err) {
      console.warn('Live refresh error:', err);
    }
  }

  async renderDailyTargetSummary() {
    if (!this.user) return;
    try {
      const cached = localStorage.getItem('stenomaster_cached_summary');
      if (cached) {
        this._applySummaryToDOM(JSON.parse(cached));
      }
    } catch(e) {}
    try {
      const res = await this.apiCall('/api/progress/summary');
      if (res) {
        this._applySummaryToDOM(res);
        try {
          localStorage.setItem('stenomaster_cached_summary', JSON.stringify(res));
        } catch(e) {}
      }
    } catch (err) {
      console.warn('Could not fetch daily target summary');
    }
  }

  renderHomeCards() {
    const grid = document.getElementById('homeClassCardsGrid');
    if (!grid) return;
    grid.innerHTML = '';
    grid.style.display = 'none';
  }

  renderClasses() {
    // Always render horizontal categories immediately (0ms) regardless of passage loading state
    this.renderHorizontalCategories();

    const grid = document.getElementById('classesListGrid');
    if (!grid) return;

    if (this.passages.length === 0) {
      grid.innerHTML = '<div style="grid-column: 1/-1; text-align:center; padding: 40px; color:var(--text-muted);">कोई क्लास नहीं मिली। कृपया फ़िल्टर बदलें।</div>';
      return;
    }

    grid.innerHTML = this.passages.map(p => this.createPassageCardHTML(p)).join('');
  }

  // -------------------------------------------------------------------------
  // Hover / Touch Audio & Passage Pre-Buffering (Instant 0ms Dictation Launch)
  // -------------------------------------------------------------------------
  prefetchPassage(passageId) {
    if (!passageId) return;
    const pId = parseInt(passageId, 10);
    if (!this._prefetchedIds) this._prefetchedIds = new Set();
    if (this._prefetchedIds.has(pId)) return;
    this._prefetchedIds.add(pId);

    // 1. Prefetch Passage Metadata into memory cache
    if (!this._passageDetailsCache) this._passageDetailsCache = new Map();
    if (!this._passageDetailsCache.has(pId)) {
      this.apiCall(`/api/passages/${pId}`).then(res => {
        if (res && res.passage) {
          this._passageDetailsCache.set(pId, res.passage);
        }
      }).catch(() => {});
    }

    // 2. Prefetch Audio Stream into browser memory buffer
    const p = (this.allPassages || []).find(item => Number(item.id) === pId);
    if (p && p.audio_url && !p.is_locked) {
      try {
        if (!this._audioPrefetchCache) this._audioPrefetchCache = new Map();
        if (!this._audioPrefetchCache.has(pId)) {
          const audioPre = new Audio();
          audioPre.preload = 'auto';
          audioPre.src = p.audio_url;
          this._audioPrefetchCache.set(pId, audioPre);
          
          // Limit memory buffer to 6 recent items to avoid memory bloat
          if (this._audioPrefetchCache.size > 6) {
            const firstKey = this._audioPrefetchCache.keys().next().value;
            const oldA = this._audioPrefetchCache.get(firstKey);
            if (oldA) oldA.src = '';
            this._audioPrefetchCache.delete(firstKey);
          }
        }
      } catch (e) {}
    }
  }

  createPassageCardHTML(p) {
    const isBookmarked = this.bookmarks.has(p.id);
    const mins = Math.floor((p.duration_seconds || 180) / 60);
    const secs = (p.duration_seconds || 180) % 60;
    const durStr = `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
    const wordCount = this.getCanonicalWordCount(p);
    const progressPercent = p.best_wpm ? Math.min(100, Math.round((p.best_wpm / p.target_wpm) * 100)) : 0;
    const catId = Number(p.category_id);
    const hasFullAccess = this.isUserProOrUnlocked(catId);
    const isTopTwoDemo = !hasFullAccess && this.isTopTwoDemoPassage(p);
    const isLocked = !hasFullAccess && !isTopTwoDemo;

    return `
      <div class="class-card ${isLocked ? 'locked-card' : ''}" onmouseenter="stenoApp.prefetchPassage(${p.id})" ontouchstart="stenoApp.prefetchPassage(${p.id})" onclick="${isLocked ? `stenoApp.handleLockedPassageClick(${p.id})` : `stenoApp.openPractice(${p.id})`}" style="cursor:pointer;">
        <div>
          <div class="class-card-header">
            <div class="class-badge-group">
              <span class="badge badge-${p.language}">${p.language === 'hindi' ? 'हिंदी' : 'English'}</span>
              <span class="badge badge-${p.difficulty}">${p.difficulty ? p.difficulty.toUpperCase() : 'MEDIUM'}</span>
              ${(p.title && (p.title.includes('रामधारी गुप्ता') || (p.tags && p.tags.includes('रामधारी')))) ? '<span class="badge" style="background:#e0e7ff; color:#3730a3; font-weight:700;">📘 रामधारी गुप्ता</span>' : ''}
              ${(p.title && (p.title.includes('संपादकीय') || (p.tags && p.tags.includes('संपादकीय')))) ? '<span class="badge" style="background:#ecfdf5; color:#065f46; font-weight:700;">📰 दैनिक संपादकीय</span>' : ''}
              ${(p.title && (p.title.includes('विधिक') || p.title.includes('न्यायालय') || (p.tags && p.tags.includes('विधिक')))) ? '<span class="badge" style="background:#fef3c7; color:#92400e; font-weight:700;">⚖️ विधिक / कोर्ट</span>' : ''}
              ${(p.target_wpm && p.target_wpm >= 120) ? '<span class="badge" style="background:#fce7f3; color:#9d174d; font-weight:700;">⚡ रिपोर्टर (140-160 WPM)</span>' : ''}
              <span class="badge" style="background:var(--bg-subtle); color:var(--text-secondary)">⏱ ${durStr}</span>
              <span class="badge" style="background:var(--bg-subtle); color:var(--text-secondary)" title="शब्द संख्या">📝 ${wordCount} शब्द</span>
              ${isTopTwoDemo ? '<span class="badge badge-free-tier">🎁 फ्री क्लास (Free)</span>' : ''}
              ${isLocked ? '<span class="badge badge-locked-tier">🔒 Pro Locked (₹100/माह)</span>' : ''}
              ${!isLocked && !isTopTwoDemo && p.is_premium ? '<span class="badge" style="background:#fef3c7; color:#b45309; font-weight:700; border:1px solid #fde68a;">👑 PRO</span>' : ''}
            </div>
            <button class="bookmark-toggle-btn ${isBookmarked ? 'active' : ''}" onclick="event.stopPropagation(); stenoApp.toggleBookmark(${p.id}, this)" title="बुकमार्क करें">
              ${isBookmarked ? '★' : '☆'}
            </button>
          </div>

          <h4 class="class-title hindi-text notranslate skiptranslate" translate="no" lang="hi" style="margin-top:10px;"><hindi-root text="${this.escapeHtml(p.title)}"></hindi-root></h4>
          <div class="class-category notranslate skiptranslate" translate="no" lang="hi" style="font-size:0.82rem; color:var(--text-muted); margin-bottom:12px;">📂 <hindi-root text="${this.escapeHtml(p.category_name || '')}"></hindi-root></div>

          <div class="class-stats-row">
            <div class="class-stat-item">
              <div class="stat-lbl">लक्ष्य गति</div>
              <div class="stat-val">${p.target_wpm} WPM</div>
            </div>
            <div class="class-stat-item">
              <div class="stat-lbl">सर्वश्रेष्ठ गति</div>
              <div class="stat-val" style="color:var(--primary);">${p.best_wpm ? `${p.best_wpm} WPM` : '—'}</div>
            </div>
            <div class="class-stat-item">
              <div class="stat-lbl">सटीकता</div>
              <div class="stat-val" style="color:var(--accent-green);">${p.best_accuracy ? `${p.best_accuracy}%` : '—'}</div>
            </div>
          </div>

          <!-- Progress Indicator -->
          <div style="margin-top:12px;">
            <div style="display:flex; justify-content:space-between; font-size:0.75rem; color:var(--text-muted); margin-bottom:4px;">
              <span>प्रगति (Mastery Progress)</span>
              <span>${progressPercent}%</span>
            </div>
            <div style="height:5px; background:var(--bg-subtle); border-radius:10px; overflow:hidden;">
              <div style="height:100%; width:${progressPercent}%; background:var(--primary); border-radius:10px; transition:width 0.3s ease;"></div>
            </div>
          </div>
        </div>

        <div class="class-card-footer">
          <span style="font-size:0.8rem; color:var(--text-muted);">${isLocked ? '🔒 प्रो आवश्यक' : 'ऑडियो डिक्टेशन'}</span>
          ${isLocked ? `
            <button class="start-practice-btn btn-locked" onclick="event.stopPropagation(); stenoApp.handleLockedPassageClick(${p.id})">
              <span>🔒 अनलॉक करें (₹100/माह) →</span>
            </button>
          ` : `
            <button class="start-practice-btn" onmouseenter="stenoApp.prefetchPassage(${p.id})" onclick="event.stopPropagation(); stenoApp.openPractice(${p.id})">
              <span>${isTopTwoDemo ? '🎁 फ्री अभ्यास शुरू करें →' : '🎯 अभ्यास शुरू करें →'}</span>
            </button>
          `}
        </div>
      </div>
    `;
  }

  isUserProOrUnlocked(categoryId) {
    if (!this.user) return false;
    if (this.user.role === 'admin' || this.user.is_free_access || this.user.subscription_status === 'active') {
      return true;
    }
    const catIdNum = Number(categoryId);
    const userUnlocked = this.user.unlocked_category_ids || this.user.unlocked_categories || [];
    if (Array.isArray(userUnlocked) && userUnlocked.map(Number).includes(catIdNum)) {
      return true;
    }
    if (this.currentCategoryData && Number(this.currentCategoryData.id) === catIdNum && this.currentCategoryData.is_unlocked) {
      return true;
    }
    return false;
  }

  isTopTwoDemoPassage(passage) {
    if (!passage) return false;
    const pId = Number(passage.id);
    const catId = Number(passage.category_id || (this.currentCategoryData && this.currentCategoryData.id));

    // 1. Check inside currentCategoryPassages if loaded
    if (this.currentCategoryPassages && this.currentCategoryPassages.length) {
      const catList = this.currentCategoryPassages.filter(x => !catId || Number(x.category_id) === catId);
      if (catList.length) {
        const idx = catList.findIndex(x => Number(x.id) === pId);
        if (idx !== -1) return idx < 2;
      }
    }

    // 2. Check inside allPassages if present
    if (this.allPassages && this.allPassages.length && catId) {
      const catPassages = this.allPassages
        .filter(x => Number(x.category_id) === catId)
        .sort((a, b) => Number(a.id) - Number(b.id));
      const idx = catPassages.findIndex(x => Number(x.id) === pId);
      if (idx !== -1) return idx < 2;
    }

    // 3. Fallback: Parse class number from title e.g. "Class 01", "Class 1", "प्रतिलेखन संख्या 1"
    const title = (passage.title || '').toLowerCase();
    const match = title.match(/class\s*0*([1-9][0-9]*)/i) || title.match(/प्रतिलेखन\s*(?:संख्या)?\s*0*([1-9][0-9]*)/i);
    if (match && Number(match[1]) <= 2) return true;

    // 4. Default fallback: only IDs 1 and 2
    return (pId === 1 || pId === 2);
  }

  isPassageFree(passage) {
    if (!passage) return false;
    if (passage.is_free_tier === true || passage.is_premium === 0 || passage.is_premium === false) {
      return true;
    }
    return this.isTopTwoDemoPassage(passage);
  }

  handleLockedPassageClick(passageId) {
    const pId = Number(passageId);
    const p = (this.allPassages || []).find(x => Number(x.id) === pId) || (this.currentCategoryPassages || []).find(x => Number(x.id) === pId);
    if (!this.user && !this.token) {
      sessionStorage.setItem('pending_practice_id', String(passageId));
      this.showAuthGateway('student', 'डिक्टेशन अनलॉक करने एवं अभ्यास के लिए कृपया पहले लॉगिन करें।');
      return;
    }
    if (this.isPassageFree(p)) {
      this.openPractice(passageId);
      return;
    }
    const catId = p ? Number(p.category_id) : 0;
    if (this.isUserProOrUnlocked(catId)) {
      this.openPractice(passageId);
      return;
    }
    this.openModal('lockedClassProModal');
  }


  goToPlans(planId = null) {
    if (!this.user || !this.token) {
      const returnUrl = planId ? `/plans?plan=${planId}` : '/plans';
      sessionStorage.setItem('pending_purchase_return', returnUrl);
      this.closeModal('lockedClassProModal');
      this.closeCategoryCheckoutModal();
      this.showAuthGateway('student', 'प्रो सदस्यता प्लान या कोर्स खरीदने के लिए कृपया पहले लॉगिन करें।');
      return;
    }
    this.closeModal('lockedClassProModal');
    if (planId) {
      window.location.href = `/plans?plan=${planId}`;
    } else {
      window.location.href = '/plans';
    }
  }

  postLoginRedirect() {
    // 1. Check if student had a pending purchase/plan return URL
    const pendingPurchaseReturn = sessionStorage.getItem('pending_purchase_return') || (new URLSearchParams(window.location.search)).get('return_to');
    if (pendingPurchaseReturn) {
      sessionStorage.removeItem('pending_purchase_return');
      window.location.href = pendingPurchaseReturn;
      return true;
    }

    // 2. Check if student had a pending category purchase
    const pendingCat = sessionStorage.getItem('pending_purchase_category');
    if (pendingCat) {
      sessionStorage.removeItem('pending_purchase_category');
      this.openMultiCategoryCheckout(pendingCat === 'all' ? null : Number(pendingCat));
      return true;
    }

    // 3. Check if student clicked a practice class before logging in
    const pendingPracticeId = sessionStorage.getItem('pending_practice_id') || (new URLSearchParams(window.location.search)).get('return_practice');
    if (pendingPracticeId) {
      sessionStorage.removeItem('pending_practice_id');
      window.location.href = `/practice?id=${pendingPracticeId}`;
      return true;
    }

    return false;
  }

  async toggleBookmark(passageId, btnEl) {
    if (!this.user) {
      this.openModal('loginModal');
      return;
    }
    try {
      const res = await this.apiCall('/api/bookmarks/toggle', 'POST', { passage_id: passageId });
      if (res.is_bookmarked) {
        this.bookmarks.add(passageId);
        btnEl.classList.add('active');
        btnEl.textContent = '★';
        this.showToast('आलेख बुकमार्क किया गया ⭐', 'success');
      } else {
        this.bookmarks.delete(passageId);
        btnEl.classList.remove('active');
        btnEl.textContent = '☆';
        this.showToast('बुकमार्क हटाया गया', 'info');
      }
    } catch (err) {
      this.showToast('बुकमार्क अपडेट विफल', 'error');
    }
  }

  // -------------------------------------------------------------------------
  // Practice Dictation Flow (Phase 8)
  // -------------------------------------------------------------------------
  async openPractice(passageId, forcedSystem = null, customPassage = null) {
    if (this.activeView && this.activeView !== 'practice') {
      this.practiceOrigin = {
        view: this.activeView,
        categoryId: this.currentCategoryId || null,
        categoryData: this.currentCategoryData || null
      };
    }
    if (customPassage) {
      this.currentPassage = customPassage;
      const selectedSystem = this.isEnglishPassage(customPassage)
        ? 'english'
        : (forcedSystem || (this.currentPassage.typing_system || 'mangal_unicode'));
      this.startPracticeWithSystem(selectedSystem);
      return;
    }
    try {
      const pId = parseInt(passageId, 10);
      if (pId === 999999) {
        try {
          const stored = sessionStorage.getItem('stenomaster_custom_passage');
          if (stored) {
            const parsed = JSON.parse(stored);
            this.currentPassage = parsed;
            const selectedSystem = forcedSystem || (parsed.typing_system || 'mangal_unicode');
            this.startPracticeWithSystem(selectedSystem);
            return;
          }
        } catch(e) {
          console.warn('Failed to parse cached custom passage:', e);
        }
      }
      const cardEl = document.querySelector(`.class-card[onclick*="openPractice(${passageId})"]`);
      if (cardEl) {
        cardEl.style.transition = 'opacity 0.15s ease, transform 0.15s ease';
        cardEl.style.opacity = '0.75';
        cardEl.style.transform = 'scale(0.99)';
      }

      // 1. Instantaneous 0ms in-memory lookup from this.allPassages or cache
      // (Free demo passages open cleanly even without login; paid passages require auth/Pro)
      const inMem = (this.allPassages || []).find(p => Number(p.id) === pId);
      let passage = this._passageDetailsCache ? this._passageDetailsCache.get(pId) : null;
      if (!passage && inMem) {
        passage = { ...inMem };
      }

      const catId = passage ? Number(passage.category_id) : 0;
      const hasFullAccess = this.isUserProOrUnlocked(catId);
      const isFreePassage = !hasFullAccess && this.isPassageFree(passage);

      // Check lock status before entering
      if (passage && passage.is_locked && !hasFullAccess && !isFreePassage) {
        this.handleLockedPassageClick(pId);
        return;
      }

      // Save last practiced passage ID
      try {
        localStorage.setItem('stenomaster_last_passage_id', String(pId));
        if (passage && passage.title) {
          localStorage.setItem('stenomaster_last_passage_title', passage.title);
        }
      } catch(e) {}

      // Multi-page routing: Launch in dedicated ultra-fast /practice studio
      if (!customPassage && !window.location.pathname.includes('/practice')) {
        window.location.href = `/practice?id=${pId}`;
        return;
      }

      // 2. If available in memory (99.9% of times), launch practice room IN 0ms!
      if (passage) {
        this.currentPassage = passage;
        let systemToStart = 'english';
        if (!this.isEnglishPassage(passage)) {
          const savedPref = forcedSystem || localStorage.getItem('stenomaster_preferred_font') || localStorage.getItem('stenomaster_typing_mode') || 'mangal_unicode';
          const preferredSystem = (savedPref === 'kruti_dev_010' || savedPref === 'krutidev') ? 'kruti_dev_010' : 'mangal_unicode';
          const sys = this.currentPassage.typing_system || 'dual';
          systemToStart = (sys === 'kruti_dev_010') ? 'kruti_dev_010' : (sys === 'mangal_unicode' ? 'mangal_unicode' : preferredSystem);
        }

        this.startPracticeWithSystem(systemToStart);

        // Background hydration for instructions and steno notes (zero UI blocking)
        if (!this._passageDetailsCache || !this._passageDetailsCache.has(pId)) {
          this.apiCall(`/api/passages/${pId}`).then(res => {
            if (res && res.passage) {
              if (this._passageDetailsCache) this._passageDetailsCache.set(pId, res.passage);
              if (this.currentPassage && Number(this.currentPassage.id) === pId) {
                if (res.passage.instructions) {
                  this.currentPassage.instructions = res.passage.instructions;
                  const instrEl = document.getElementById('practiceInstructions');
                  if (instrEl) instrEl.textContent = res.passage.instructions;
                }
                if (res.passage.steno_notes_url) {
                  this.currentPassage.steno_notes_url = res.passage.steno_notes_url;
                  this.currentPassage.steno_notes_type = res.passage.steno_notes_type;
                  const stenoBtn = document.getElementById('practiceStenoNotesBtn');
                  if (stenoBtn) {
                    stenoBtn.style.display = 'inline-flex';
                    stenoBtn.textContent = res.passage.steno_notes_type === 'pdf' ? '📄 स्टेनो PDF देखें' : '📝 स्टेनो आउटलाइन देखें';
                  }
                }
              }
            }
          }).catch(() => {});
        }
        return;
      }

      // Fallback only if item not in memory
      const res = await this.apiCall(`/api/passages/${pId}`);
      passage = res ? res.passage : null;
      if (!passage) {
        this.showToast('यह आलेख अब उपलब्ध नहीं है। सूची अपडेट की जा रही है...', 'warning');
        await this.loadPassages(true);
        return;
      }
      const catIdFallback = passage ? Number(passage.category_id) : 0;
      const hasFullAccessFallback = this.isUserProOrUnlocked(catIdFallback);
      const isFreePassageFallback = !hasFullAccessFallback && this.isPassageFree(passage);
      if (passage.is_locked && !hasFullAccessFallback && !isFreePassageFallback) {
        this.handleLockedPassageClick(pId);
        return;
      }
      this.currentPassage = passage;
      let fallbackSystemToStart = 'english';
      if (!this.isEnglishPassage(passage)) {
        const savedPref = forcedSystem || localStorage.getItem('stenomaster_preferred_font') || localStorage.getItem('stenomaster_typing_mode') || 'mangal_unicode';
        const preferredSystem = (savedPref === 'kruti_dev_010' || savedPref === 'krutidev') ? 'kruti_dev_010' : 'mangal_unicode';
        const sys = this.currentPassage.typing_system || 'dual';
        fallbackSystemToStart = sys === 'kruti_dev_010' ? 'kruti_dev_010' : (sys === 'mangal_unicode' ? 'mangal_unicode' : preferredSystem);
      }
      this.startPracticeWithSystem(fallbackSystemToStart);
    } catch (err) {
      const cardEl = document.querySelector(`.class-card[onclick*="openPractice(${passageId})"]`);
      if (cardEl) {
        cardEl.style.opacity = '1';
        cardEl.style.transform = 'none';
      }
      if (err.message && (err.message.includes('PRO_SUBSCRIPTION_REQUIRED') || err.message.includes('लॉक') || err.message.includes('सदस्यता'))) {
        this.handleLockedPassageClick(passageId);
      } else if (err.message && (err.message.includes('not found') || err.message.includes('नहीं मिला') || err.message.includes('404'))) {
        this.showToast('आलेख सूची अपडेट की जा रही है...', 'info');
        this.loadPassages(true);
      } else {
        this.showToast('आलेख लोड करने में विफलता: ' + err.message, 'error');
      }
    }
  }

  isEnglishPassage(passage) {
    if (!passage) return false;
    const lang = String(passage.language || '').toLowerCase().trim();
    if (lang === 'english' || lang === 'en') return true;
    const cid = Number(passage.category_id || 0);
    return cid >= 132 && cid <= 156;
  }

  syncPracticeTypingModeUI() {
    if (!this.currentPassage) return;
    const isPassageEnglish = this.isEnglishPassage(this.currentPassage);
    const syncModeSelect = document.getElementById('typingModeSelect');
    if (syncModeSelect) {
      if (isPassageEnglish) {
        if (syncModeSelect.options.length !== 1 || syncModeSelect.value !== 'english') {
          syncModeSelect.innerHTML = '<option value="english">English</option>';
        }
        syncModeSelect.value = 'english';
      } else {
        const useEnLabels = this.currentLang === 'en';
        const curEngMode = (window.stenoTypingEngine && window.stenoTypingEngine.typingMode) || '';
        const targetVal = ['mangal', 'krutidev', 'inscript', 'remington'].includes(curEngMode)
          ? curEngMode
          : (this.selectedTypingSystem === 'kruti_dev_010' ? 'krutidev' : 'mangal');
        const desiredHtml = [
          `<option value="mangal">${useEnLabels ? 'Mangal / Unicode Hindi' : 'मंगल / यूनिकोड हिंदी'}</option>`,
          `<option value="krutidev">${useEnLabels ? 'Kruti Dev 010' : 'कृति देव 010'}</option>`,
          `<option value="inscript">${useEnLabels ? 'Inscript Hindi' : 'इन्स्क्रिप्ट हिंदी'}</option>`,
          `<option value="remington">${useEnLabels ? 'Remington Hindi' : 'रेमिंगटन हिंदी'}</option>`
        ].join('');
        if (syncModeSelect.options.length !== 4) {
          syncModeSelect.innerHTML = desiredHtml;
        }
        syncModeSelect.value = targetVal;
      }
    }

    document.querySelectorAll('button[onclick*="altCodesModal"]').forEach(btn => {
      btn.style.display = isPassageEnglish ? 'none' : '';
    });
    const kbToggleBtn = document.getElementById('togglePracticeKeyboardBtn');
    const kbDrawer = document.getElementById('practiceKeyboardDrawer');
    if (kbToggleBtn) kbToggleBtn.style.display = isPassageEnglish ? 'none' : '';
    if (isPassageEnglish && kbDrawer) kbDrawer.style.display = 'none';
  }

  confirmDualModeSelection(selectedSystem) {
    this.closeModal('dualModeSelectModal');
    this.setPreferredFont(selectedSystem);
    this.startPracticeWithSystem(selectedSystem);
  }

  startPracticeWithSystem(selectedSystem) {
    if (!this.currentPassage) return;
    const isPassageEnglish = this.isEnglishPassage(this.currentPassage);
    if (isPassageEnglish) {
      selectedSystem = 'english';
    }
    this.selectedTypingSystem = selectedSystem;

    // Apply typing mode styles to typing engine (English vs Mangal vs Kruti Dev)
    if (isPassageEnglish) {
      stenoTypingEngine.setTypingMode('english');
    } else if (selectedSystem === 'kruti_dev_010') {
      stenoTypingEngine.setTypingMode('krutidev');
    } else {
      stenoTypingEngine.setTypingMode('mangal');
    }

    // Populate Practice Header Info safely
    const titleEl = document.getElementById('practicePassageTitle');
    if (titleEl) {
      titleEl.innerHTML = '<hindi-root text="' + this.escapeHtml(this.currentPassage.title || 'आलेख अभ्यास') + '"></hindi-root>';
      titleEl.classList.add('notranslate', 'skiptranslate');
      titleEl.setAttribute('translate', 'no');
      titleEl.setAttribute('lang', isPassageEnglish ? 'en' : 'hi');
    }
    const isEn = this.currentLang === 'en' || isPassageEnglish;
    const catEl = document.getElementById('practiceCategoryName');
    const foundCat = (this.categories || []).find(c => c.id === this.currentPassage.category_id);
    if (catEl) {
      let catText = this.currentPassage.category_name || (foundCat && foundCat.name) || '';
      if (isEn && catText) {
        if (catText.includes('रामधारी') && catText.includes('1')) catText = 'Ramdhari Gupta Khand 1';
        else if (catText.includes('रामधारी') && catText.includes('2')) catText = 'Ramdhari Gupta Khand 2';
        else if (catText.includes('आनंद')) catText = 'Anand Monthly Magazine';
        else if (catText.includes('संपादकीय')) catText = 'Daily Editorial';
        else if (catText.includes('कोर्ट')) catText = 'Court / Legal';
      }
      catEl.innerHTML = catText ? '<hindi-root text="' + this.escapeHtml(catText) + '"></hindi-root>' : '';
      catEl.classList.add('notranslate', 'skiptranslate');
      catEl.setAttribute('translate', 'no');
      catEl.setAttribute('lang', isEn ? 'en' : 'hi');
    }
    const modeBadgeText = isPassageEnglish
      ? 'STANDARD'
      : (selectedSystem === 'kruti_dev_010' ? 'KRUTI DEV 010' : 'MANGAL / UNICODE');
    const langBadge = document.getElementById('practiceLanguageBadge');
    if (langBadge) {
      langBadge.textContent = isPassageEnglish
        ? 'ENGLISH'
        : `${(this.currentPassage.language || 'hindi').toUpperCase()} (${modeBadgeText})`;
    }
    const diffBadge = document.getElementById('practiceDifficultyBadge');
    if (diffBadge) diffBadge.textContent = (this.currentPassage.difficulty || 'medium').toUpperCase();
    const wpmBadge = document.getElementById('practiceTargetWpm');
    if (wpmBadge) wpmBadge.textContent = `${this.currentPassage.target_wpm || 80} WPM`;
    const isEnMode = this.currentLang === 'en';
    const orderPrefixEl = document.getElementById('practiceOrderPrefix');
    if (orderPrefixEl) orderPrefixEl.textContent = isEnMode ? 'Instruction:' : 'आदेश:';

    const speedToggleText = document.querySelector('.speed-toggle-text');
    if (speedToggleText) speedToggleText.textContent = isEnMode ? 'Speed' : 'स्पीड';

    const instrEl = document.getElementById('practiceInstructions');
    if (instrEl) {
      const rawInstr = (this.currentPassage && this.currentPassage.instructions) ? this.currentPassage.instructions : '';
      if (isEnMode) {
        const m = rawInstr.match(/\(([^)]+)\)/);
        if (m && /[a-zA-Z]/.test(m[1])) instrEl.textContent = m[1].trim();
        else if (rawInstr.includes('आशुलिपि आउटलाइन')) instrEl.textContent = 'Type with maximum accuracy from your shorthand notes.';
        else instrEl.textContent = 'Listen carefully to the audio and transcribe with accuracy.';
      } else {
        instrEl.textContent = rawInstr ? rawInstr.replace(/\s*\([a-zA-Z0-9\s/&+\-.:]+\)/g, '').replace(/^आदेश:\s*/, '').trim() : (isEn ? 'Listen carefully to the audio and transcribe with accuracy.' : 'ऑडियो ध्यानपूर्वक सुनें और शुद्धता के साथ टाइप करें।');
      }
    }

    const stenoBtn = document.getElementById('practiceStenoNotesBtn');
    if (stenoBtn) {
      if (this.currentPassage.steno_notes_url) {
        stenoBtn.style.display = 'inline-flex';
        const isPdf = this.currentPassage.steno_notes_type === 'pdf';
        stenoBtn.textContent = isPdf 
          ? (isEnMode ? '📄 View Steno PDF' : '📄 स्टेनो PDF देखें') 
          : (isEnMode ? '📝 View Steno Outline' : '📝 स्टेनो आउटलाइन देखें');
      } else {
        stenoBtn.style.display = 'none';
      }
    }

    if (window.stenoAudioPlayer && typeof stenoAudioPlayer.updateWpmUI === 'function') {
      stenoAudioPlayer.updateWpmUI();
    }
    this.translateDOM(document.body, this.currentLang);
    this.syncPracticeTypingModeUI();

    // Reference text for audio player if synthesizing speech (never mix: use chosen reference text)
    const audioRefText = selectedSystem === 'kruti_dev_010'
      ? (this.currentPassage.official_kruti_dev_text || this.currentPassage.official_text_krutidev || this.currentPassage.official_text)
      : (this.currentPassage.official_mangal_text || this.currentPassage.official_text);

    // Setup Audio Player with streaming or synthesis fallback
    stenoAudioPlayer.loadAudio(
      this.currentPassage.audio_url,
      this.currentPassage.duration_seconds,
      audioRefText,
      this.currentPassage.language,
      this.currentPassage.target_wpm || 80
    );

    if (window.stenoAudioPlayer && typeof window.stenoAudioPlayer.updateCountdownUI === 'function') {
      window.stenoAudioPlayer.updateCountdownUI();
    }

    // Start typing engine
    stenoTypingEngine.startPractice(this.currentPassage);

    // Initialize exam evaluation rule (SSC vs UPSSSC)
    const userTarget = (this.user && this.user.target_exam || '').toLowerCase();
    const defaultRule = userTarget.includes('upsssc') ? 'upsssc' : 'ssc_steno';
    this.setExamRule(this.currentExamRule || defaultRule, false);
    const savedPunctMode = localStorage.getItem('stenomaster_punct_mode') || 'half';
    this.setPunctuationMode(this.currentPunctuationMode || savedPunctMode, false);

    this.navigate('practice');
    if (window.stenoAudioPlayer) {
      window.stenoAudioPlayer.updateWpmUI();
    }

    // Dictation & timer start ONLY when student clicks the Play (▶️) button
    if (window.stenoAudioPlayer) {
      window.stenoAudioPlayer.pause();
    }
  }

  // -------------------------------------------------------------------------
  // Dynamic Script Loader (Lazy Loads charts & comparison view on-demand)
  // -------------------------------------------------------------------------
  async loadScript(src) {
    const existing = document.querySelector(`script[src="${src}"], script[src^="${src.split('?')[0]}"]`);
    if (existing) return true;
    return new Promise((resolve, reject) => {
      const script = document.createElement('script');
      script.src = src;
      script.async = false;
      script.onload = () => resolve(true);
      script.onerror = (err) => reject(err);
      document.body.appendChild(script);
    });
  }

  async ensureComparisonView() {
    if (window.stenoComparisonView) return window.stenoComparisonView;
    try {
      if (!window.stenoDictionary) await this.loadScript('/js/steno_dictionary.js?v=1.0');
      await this.loadScript('/js/comparison_view.js?v=21.8');
    } catch (e) {
      console.warn('Failed to dynamic load comparison_view.js:', e);
    }
    let attempts = 0;
    while (!window.stenoComparisonView && attempts < 20) {
      await new Promise(r => setTimeout(r, 100));
      attempts++;
    }
    return window.stenoComparisonView;
  }

  async ensureCharts() {
    if (window.stenoCharts) return window.stenoCharts;
    try {
      await this.loadScript('/js/charts.js?v=12.5');
    } catch (e) {
      console.warn('Failed to dynamic load charts.js:', e);
    }
    let attempts = 0;
    while (!window.stenoCharts && attempts < 20) {
      await new Promise(r => setTimeout(r, 100));
      attempts++;
    }
    return window.stenoCharts;
  }

  async openCurrentPassageStenoNotes() {
    if (!this.currentPassage || !this.currentPassage.steno_notes_url) {
      this.showToast('इस आलेख के लिए स्टेनो आउटलाइन संलग्न नहीं है।', 'info');
      return;
    }
    const type = this.currentPassage.steno_notes_type || (this.currentPassage.steno_notes_url.toLowerCase().endsWith('.pdf') ? 'pdf' : 'image');
    await this.ensureComparisonView();
    if (!window.stenoComparisonView) return;
    stenoComparisonView.openStenoLightbox(
      this.currentPassage.steno_notes_url,
      type,
      this.currentPassage.title || 'स्टेनो आउटलाइन व नोट्स'
    );
  }

  renderFallbackResult(report, container) {
    if (!report || !container) return;
    const m = report.metrics || {};
    const ec = report.error_counts || {};
    const isEnLang = String(report.language || '').toLowerCase() === 'english' ||
      String(report.typing_mode || '').toLowerCase() === 'english';
    const langPrefix = isEnLang ? 'English' : 'Hindi';
    const isGuestReport = Boolean(report.is_guest || !this.user || !this.token);
    const guestCtaHtml = isGuestReport ? `
      <div style="margin:0 0 18px 0; padding:16px 18px; border-radius:14px; background:linear-gradient(135deg,#eff6ff 0%,#fef3c7 100%); border:1.5px solid #93c5fd; display:flex; align-items:center; justify-content:space-between; gap:12px; flex-wrap:wrap;">
        <div>
          <strong style="display:block; font-size:0.98rem; color:#0f172a;">🏆 रैंक व हिस्ट्री सेव करने के लिए फ्री अकाउंट बनाएं</strong>
          <span style="font-size:0.84rem; color:#475569;">अकाउंट बनते ही यह स्कोर आपके प्रोफ़ाइल में स्वतः सेव हो जाएगा।</span>
        </div>
        <div style="display:flex; gap:8px; flex-wrap:wrap;">
          <button type="button" class="btn-primary" onclick="stenoApp.openGuestAuthFromResult('signup')" style="padding:8px 16px; font-size:0.86rem; font-weight:800; border-radius:9px;">🚀 फ्री अकाउंट बनाएं</button>
          <button type="button" class="btn-secondary" onclick="stenoApp.openGuestAuthFromResult('login')" style="padding:8px 14px; font-size:0.84rem; font-weight:700; border-radius:9px;">🔑 लॉगिन करें</button>
        </div>
      </div>
    ` : '';
    container.innerHTML = `
      <div style="background:var(--bg-card, #fff); border:1.5px solid var(--border, #e2e8f0); border-radius:16px; padding:24px; box-shadow:0 4px 20px rgba(0,0,0,0.05); margin:20px auto; max-width:800px;">
        <div style="display:flex; justify-content:space-between; align-items:center; border-bottom:1px solid var(--border, #e2e8f0); padding-bottom:16px; margin-bottom:20px; flex-wrap:wrap; gap:12px;">
          <div>
            <h2 style="margin:0; font-size:1.4rem; color:var(--text-main, #0f172a);">🎉 अभ्यास मूल्यांकन पूर्ण (Evaluation Completed)</h2>
            <p style="margin:4px 0 0 0; color:var(--text-muted, #64748b); font-size:0.88rem;">${this.escapeHtml(report.passage_title || 'Stenographer Dictation')}</p>
          </div>
          <button class="btn-primary" onclick="stenoApp.retryPractice()" style="padding:8px 18px; font-size:0.9rem; font-weight:700; border-radius:10px;">🔄 पुनः अभ्यास</button>
        </div>
        ${guestCtaHtml}
        <div style="display:grid; grid-template-columns:repeat(auto-fit, minmax(140px, 1fr)); gap:12px; margin-bottom:24px;">
          <div style="background:rgba(2,132,199,0.08); border:1.5px solid #0284c7; border-radius:12px; padding:14px; text-align:center;">
            <div style="font-size:0.78rem; font-weight:700; color:#0284c7;">${langPrefix} Net Speed</div>
            <div style="font-size:1.8rem; font-weight:900; color:#0284c7;">${m.net_wpm || 0} <span style="font-size:0.85rem;">WPM</span></div>
          </div>
          <div style="background:var(--bg-subtle, #f8fafc); border:1px solid var(--border, #e2e8f0); border-radius:12px; padding:14px; text-align:center;">
            <div style="font-size:0.78rem; font-weight:700; color:var(--text-muted, #64748b);">${langPrefix} Gross Speed</div>
            <div style="font-size:1.8rem; font-weight:900; color:var(--text-main, #0f172a);">${m.gross_wpm || 0} <span style="font-size:0.85rem;">WPM</span></div>
          </div>
          <div style="background:rgba(16,185,129,0.08); border:1.5px solid #10b981; border-radius:12px; padding:14px; text-align:center;">
            <div style="font-size:0.78rem; font-weight:700; color:#10b981;">Accuracy (सटीकता)</div>
            <div style="font-size:1.8rem; font-weight:900; color:#10b981;">${m.accuracy || 0}%</div>
          </div>
          <div style="background:rgba(239,68,68,0.08); border:1.5px solid #ef4444; border-radius:12px; padding:14px; text-align:center;">
            <div style="font-size:0.78rem; font-weight:700; color:#ef4444;">Total Errors (कुल त्रुटियां)</div>
            <div style="font-size:1.8rem; font-weight:900; color:#ef4444;">${ec.total || 0}</div>
          </div>
        </div>
        <div style="display:flex; justify-content:center; gap:12px; margin-top:20px; flex-wrap:wrap;">
          <button class="btn-secondary" onclick="window.location.href='/'" style="padding:10px 20px; font-weight:700; border-radius:10px;">🏠 होम पर जाएं</button>
          <button class="btn-primary" onclick="stenoApp.retryPractice()" style="padding:10px 24px; font-weight:700; border-radius:10px;">🔄 पुनः अभ्यास करें</button>
        </div>
      </div>
    `;
  }

  saveRecentPassageResult(passageId, resultObj) {
    if (!passageId || !resultObj) return;
    try {
      const key = 'stenomaster_recent_results';
      const stored = JSON.parse(localStorage.getItem(key) || '{}');
      stored[Number(passageId)] = resultObj;
      localStorage.setItem(key, JSON.stringify(stored));
    } catch (e) {}
  }

  getRecentPassageResult(passageId) {
    if (!passageId) return null;
    try {
      const stored = JSON.parse(localStorage.getItem('stenomaster_recent_results') || '{}');
      const res = stored[Number(passageId)];
      if (!res || res.net_wpm === undefined) return null;
      const isReal = Boolean(
        (res.total_words && res.total_words > 0) ||
        (res.total_errors && res.total_errors > 0) ||
        (res.time_taken_seconds && res.time_taken_seconds >= 5 && (res.net_wpm > 0 || res.accuracy > 0))
      );
      if (!isReal) return null;
      return res;
    } catch (e) {
      return null;
    }
  }

  async submitPractice(autoSubmit = false) {
    const text = stenoTypingEngine.getText().trim();
    if (!text && !autoSubmit) {
      this.showToast('कृपया सबमिट करने से पहले कुछ टेक्स्ट टाइप करें।', 'error');
      return;
    }

    if (!autoSubmit && !confirm('क्या आप अपना टंकण अभ्यास जमा करना चाहते हैं? (Submit practice for evaluation)')) {
      return;
    }

    // Stop audio & timer
    stenoAudioPlayer.stop();
    const timeTaken = stenoTypingEngine.getElapsedSeconds();
    const typingMode = stenoTypingEngine.typingMode;

    const submitBtn = document.getElementById('submitPracticeBtn');
    if (submitBtn) {
      submitBtn.disabled = true;
      submitBtn.textContent = '⏳ Evaluating your typing...';
    }

    try {
      this.showToast('उत्तर का मूल्यांकन किया जा रहा है... ⚙️', 'info');

      const eng = window.stenoTypingEngine;
      const submitPayload = {
        passage_id: this.currentPassage.id,
        is_custom: Boolean(this.currentPassage.is_custom),
        custom_official_text: this.currentPassage.is_custom ? (this.currentPassage.official_text || this.currentPassage.content) : null,
        typed_text: text,
        typing_mode: this.isEnglishPassage(this.currentPassage) ? 'english' : typingMode,
        selected_typing_system: this.isEnglishPassage(this.currentPassage) ? 'english' : (this.selectedTypingSystem || (typingMode === 'krutidev' ? 'kruti_dev_010' : 'mangal_unicode')),
        exam_rule: this.currentExamRule || 'ssc_steno',
        punctuation_mode: this.currentPunctuationMode || 'half',
        time_taken_seconds: timeTaken,
        tab_switches: (eng && eng.tabSwitchCount) || 0,
        total_keystrokes: (eng && eng.totalKeystrokes) || (text ? text.length : 0),
        backspace_count: (eng && eng.backspaceCount) || 0,
        pace_history: (eng && eng.paceHistory) || []
      };
      const evalReport = await this.apiCall('/api/practice/submit', 'POST', submitPayload, 30000);

      const isGuestSession = !this.user || !this.token;
      if (evalReport) {
        evalReport.is_guest = Boolean(evalReport.is_guest || isGuestSession);
      }
      if (isGuestSession && !this.currentPassage.is_custom) {
        try {
          sessionStorage.setItem('stenomaster_pending_guest_attempt', JSON.stringify(submitPayload));
        } catch (stErr) {
          console.warn('Could not stage guest attempt for post-signup save:', stErr);
        }
      } else {
        try { sessionStorage.removeItem('stenomaster_pending_guest_attempt'); } catch (e) {}
      }

      stenoTypingEngine.stopPractice();
      this.showToast('मूल्यांकन पूर्ण! 🎉', 'success');

      // Instant live real-time dashboard update
      try {
        localStorage.removeItem('stenomaster_cached_summary');
        if (evalReport && evalReport.updated_summary) {
          this._applySummaryToDOM(evalReport.updated_summary);
          localStorage.setItem('stenomaster_cached_summary', JSON.stringify(evalReport.updated_summary));
        } else {
          this.renderDailyTargetSummary();
        }
      } catch (e) {
        console.warn('Post-submit live summary error:', e);
      }

      // Cache latest passage result locally for instant zero-latency UI update in category-detail
      try {
        if (evalReport && evalReport.metrics && this.currentPassage && this.currentPassage.id) {
          const m = evalReport.metrics;
          const es = evalReport.exam_summary || {};
          const ssc = es.ssc || {};
          const upsssc = es.upsssc || {};
          let isPassed = false;
          if (es.is_qualified !== undefined && es.is_qualified !== null) isPassed = Boolean(es.is_qualified);
          else if (ssc.is_qualified_any !== undefined && ssc.is_qualified_any !== null) isPassed = Boolean(ssc.is_qualified_any);
          else if (upsssc.is_qualified !== undefined && upsssc.is_qualified !== null) isPassed = Boolean(upsssc.is_qualified);
          else isPassed = Boolean(Number(m.accuracy || 0) >= 90.0 && Number(m.net_wpm || 0) >= 25.0);

          this.saveRecentPassageResult(this.currentPassage.id, {
            net_wpm: Math.round(Number(m.net_wpm || 0) * 10) / 10,
            accuracy: Math.round(Number(m.accuracy || 0) * 10) / 10,
            total_errors: Number(m.total_errors || 0),
            total_words: Number(m.total_words || 0),
            time_taken_seconds: Number(m.time_taken_seconds || timeTaken || 0),
            is_passed: isPassed,
            created_at: new Date().toISOString()
          });

          if (this.currentPassage.category_id && this._categoryDetailCache) {
            this._categoryDetailCache.delete(Number(this.currentPassage.category_id));
          }
        }
      } catch (cacheErr) {
        console.warn('Post-submit passage result caching error:', cacheErr);
      }

      // Render Result Report Card (Ensure comparison_view is loaded)
      await this.ensureComparisonView();
      const reportContainer = document.getElementById('resultReportContainer');
      let rendered = false;
      if (window.stenoComparisonView && reportContainer) {
        try {
          stenoComparisonView.renderResult(evalReport, reportContainer);
          rendered = true;
        } catch (renderErr) {
          console.error('Error in renderResult:', renderErr);
        }
      }
      if (!rendered && reportContainer) {
        this.renderFallbackResult(evalReport, reportContainer);
      }

      // Explicitly switch view to result and ensure view-practice is hidden
      const practiceEl = document.getElementById('view-practice');
      if (practiceEl) {
        practiceEl.classList.remove('active');
        practiceEl.style.setProperty('display', 'none', 'important');
      }
      const resultEl = document.getElementById('view-result');
      if (resultEl) {
        resultEl.classList.add('active');
        resultEl.style.setProperty('display', 'block', 'important');
      }

      this.navigate('result');
      window.scrollTo({ top: 0, behavior: 'instant' });
      if (!this.user) {
        this.showToast('🏆 स्कोर व रैंक सेव करने के लिए फ्री अकाउंट बनाएं!', 'info');
      }
    } catch (err) {
      if (err.status === 403) {
        this.showToast(err.message || 'यह अभ्यास केवल प्रो सदस्यों के लिए उपलब्ध है।', 'warning');
        this.openModal('subscriptionModal');
      } else if (err.status === 401) {
        this.showToast('यह अभ्यास सेव/जमा करने के लिए कृपया लॉगिन करें।', 'warning');
        if (this.currentPassage && this.currentPassage.id) {
          sessionStorage.setItem('pending_practice_id', String(this.currentPassage.id));
        }
        this.showAuthGateway('student', 'यह अभ्यास जारी रखने के लिए कृपया लॉगिन करें।');
      } else {
        this.showToast('सबमिशन में त्रुटि: ' + err.message, 'error');
      }
    } finally {
      if (submitBtn) {
        submitBtn.disabled = false;
        submitBtn.textContent = '🚀 उत्तर सबमिट करें (Submit Practice)';
      }
    }
  }

  openGuestAuthFromResult(mode = 'signup') {
    const authMode = mode === 'login' ? 'login' : 'register';
    if (window.location.pathname.startsWith('/practice') || window.location.pathname.endsWith('practice.html')) {
      window.location.href = `/?auth=${authMode}&save_demo=1`;
      return;
    }
    this.showAuthGateway('student', null);
    if (mode === 'signup') {
      this.switchStudentAuthMode('signup');
    } else {
      this.switchStudentAuthMode('login');
    }
    const subTitle = document.getElementById('authModalSubTitle');
    if (subTitle) {
      subTitle.textContent = 'खाता बनते ही आपका डेमो टेस्ट स्कोर, रैंक व हिस्ट्री स्वतः सेव हो जाएगी!';
    }
  }

  async savePendingGuestDemoAttempt() {
    if (!this.token || !this.user) return false;
    let raw = null;
    try {
      raw = sessionStorage.getItem('stenomaster_pending_guest_attempt');
    } catch (e) {
      return false;
    }
    if (!raw) return false;

    sessionStorage.removeItem('stenomaster_pending_guest_attempt');
    try {
      const payload = JSON.parse(raw);
      if (!payload || !payload.passage_id || !payload.typed_text) return false;

      const savedReport = await this.apiCall('/api/practice/submit', 'POST', payload, 30000);
      if (savedReport && savedReport.metrics) {
        savedReport.is_guest = false;
        if (savedReport.updated_summary) {
          this._applySummaryToDOM(savedReport.updated_summary);
          localStorage.setItem('stenomaster_cached_summary', JSON.stringify(savedReport.updated_summary));
        }
        const netWpm = Math.round(Number(savedReport.metrics.net_wpm || 0) * 10) / 10;
        this.showToast(`🎉 आपका डेमो टेस्ट स्कोर (${netWpm} WPM) आपके खाते में सहेज लिया गया है!`, 'success');

        await this.ensureComparisonView();
        const reportContainer = document.getElementById('resultReportContainer');
        if (reportContainer) {
          if (window.stenoComparisonView) {
            stenoComparisonView.renderResult(savedReport, reportContainer);
          } else {
            this.renderFallbackResult(savedReport, reportContainer);
          }
          const resultEl = document.getElementById('view-result');
          if (resultEl) {
            resultEl.classList.add('active');
            resultEl.style.setProperty('display', 'block', 'important');
          }
          this.navigate('result');
          window.scrollTo({ top: 0, behavior: 'instant' });
          return true;
        }
      }
    } catch (e) {
      console.warn('Auto-save guest attempt failed:', e);
    }
    return false;
  }

  retryPractice() {
    if (this.currentPassage) {
      this.openPractice(this.currentPassage.id);
    } else {
      this.navigate('classes');
    }
  }

  // -------------------------------------------------------------------------
  // History & Reports
  // -------------------------------------------------------------------------
  async loadHistory() {
    if (!this.user) {
      this.openModal('loginModal');
      return;
    }
    try {
      const res = await this.apiCall('/api/practice/history');
      const tbody = document.querySelector('#historyTable tbody');
      const mobileCardsContainer = document.getElementById('mobileHistoryCardsContainer');
      if (!tbody && !mobileCardsContainer) return;

      const history = res.history || [];
      const isEn = this.currentLang === 'en';

      if (history.length === 0) {
        const emptyMsg = isEn ? 'No practice attempts recorded yet. Start your first dictation!' : 'अभी तक कोई अभ्यास नहीं किया गया है। पहला अभ्यास शुरू करें!';
        if (tbody) {
          tbody.innerHTML = `<tr><td colspan="8" style="text-align:center; padding:30px; color:var(--text-muted);">${emptyMsg}</td></tr>`;
        }
        if (mobileCardsContainer) {
          mobileCardsContainer.innerHTML = `
            <div style="text-align:center; padding:35px 20px; background:var(--bg-card); border:1px dashed var(--border); border-radius:14px; color:var(--text-muted);">
              <div style="font-size:2rem; margin-bottom:8px;">📜</div>
              <div style="font-weight:700; color:var(--text-main); margin-bottom:4px;">${emptyMsg}</div>
            </div>
          `;
        }
        return;
      }

      // Desktop table rows
      if (tbody) {
        tbody.innerHTML = history.map(h => {
          const dt = new Date(h.created_at).toLocaleDateString('hi-IN', { month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' });
          return `
            <tr>
              <td><span style="font-size:0.82rem; color:var(--text-muted);">${dt}</span></td>
              <td><strong>${this.escapeHtml(h.passage_title || '')}</strong></td>
              <td><span style="font-weight:700; color:var(--primary);">${h.net_wpm} WPM</span></td>
              <td><span style="font-weight:700; color:var(--accent-green);">${h.accuracy}%</span></td>
              <td style="color:var(--accent-red);">${h.total_errors}</td>
              <td>${Math.floor(h.time_taken_seconds / 60)}m ${h.time_taken_seconds % 60}s</td>
              <td><span class="badge" style="background:var(--bg-subtle); color:var(--text-secondary);">${this.escapeHtml(h.typing_mode || 'mangal')}</span></td>
              <td>
                <div style="display:flex; gap:6px;">
                  <button class="btn-secondary" style="padding:4px 10px; font-size:0.8rem;" onclick="stenoApp.viewSavedAttemptReport(${h.id})">📊 रिपोर्ट</button>
                  <button class="btn-secondary" style="padding:4px 10px; font-size:0.8rem;" onclick="stenoApp.openPractice(${h.passage_id})">🔄 पुनः</button>
                </div>
              </td>
            </tr>
          `;
        }).join('');
      }

      // Mobile vertically stacked responsive cards
      if (mobileCardsContainer) {
        mobileCardsContainer.innerHTML = history.map(h => {
          const dt = new Date(h.created_at).toLocaleDateString('hi-IN', { month: 'short', day: 'numeric', year: 'numeric', hour: '2-digit', minute: '2-digit' });
          const mins = Math.floor(h.time_taken_seconds / 60);
          const secs = h.time_taken_seconds % 60;
          return `
            <div class="mobile-history-card">
              <div class="mhc-top-bar">
                <span class="mhc-date">📅 ${dt}</span>
                <span class="mhc-badge">${this.escapeHtml(h.typing_mode || 'mangal').toUpperCase()}</span>
              </div>
              <h4 class="mhc-title hindi-text notranslate skiptranslate" translate="no" lang="hi">
                <hindi-root text="${this.escapeHtml(h.passage_title || 'डिक्टेशन अभ्यास')}"></hindi-root>
              </h4>
              <div class="mhc-metrics-grid">
                <div class="mhc-metric-box">
                  <span class="mhc-metric-label">${isEn ? 'Net Speed' : 'नेट गति'}</span>
                  <strong class="mhc-metric-val wpm-val">${h.net_wpm} <small>WPM</small></strong>
                </div>
                <div class="mhc-metric-box">
                  <span class="mhc-metric-label">${isEn ? 'Accuracy' : 'सटीकता'}</span>
                  <strong class="mhc-metric-val acc-val">${h.accuracy}%</strong>
                </div>
                <div class="mhc-metric-box">
                  <span class="mhc-metric-label">${isEn ? 'Errors' : 'त्रुटियां'}</span>
                  <strong class="mhc-metric-val err-val">${h.total_errors}</strong>
                </div>
                <div class="mhc-metric-box">
                  <span class="mhc-metric-label">${isEn ? 'Time' : 'समय'}</span>
                  <strong class="mhc-metric-val time-val">${mins}m ${secs}s</strong>
                </div>
              </div>
              <div class="mhc-actions">
                <button type="button" class="btn-primary mhc-action-btn" onclick="stenoApp.viewSavedAttemptReport(${h.id})">
                  📊 ${isEn ? 'View Report Card' : 'विस्तृत रिपोर्ट कार्ड देखें'}
                </button>
                <button type="button" class="btn-secondary mhc-action-btn" onclick="stenoApp.openPractice(${h.passage_id})">
                  🔄 ${isEn ? 'Retake' : 'पुनः टेस्ट दें'}
                </button>
              </div>
            </div>
          `;
        }).join('');
      }
    } catch (err) {
      console.error('Failed to load history:', err);
    }
  }

  async viewSavedAttemptReport(attemptId) {
    try {
      const res = await this.apiCall(`/api/practice/attempt/${attemptId}`);
      if (res.attempt && res.attempt.report) {
        const report = res.attempt.report;
        report.passage_title = res.attempt.passage_title;
        report.language = res.attempt.language;
        await this.ensureComparisonView();
        const reportContainer = document.getElementById('resultReportContainer');
        let rendered = false;
        if (window.stenoComparisonView && reportContainer) {
          try {
            stenoComparisonView.renderResult(report, reportContainer);
            rendered = true;
          } catch (renderErr) {
            console.error('Error rendering saved report:', renderErr);
          }
        }
        if (!rendered && reportContainer) {
          this.renderFallbackResult(report, reportContainer);
        }
        const practiceEl = document.getElementById('view-practice');
        if (practiceEl) {
          practiceEl.classList.remove('active');
          practiceEl.style.setProperty('display', 'none', 'important');
        }
        const resultEl = document.getElementById('view-result');
        if (resultEl) {
          resultEl.classList.add('active');
          resultEl.style.setProperty('display', 'block', 'important');
        }
        this.navigate('result');
        window.scrollTo({ top: 0, behavior: 'instant' });
      }
    } catch (err) {
      this.showToast('रिपोर्ट लोड करने में विफलता', 'error');
    }
  }

  // -------------------------------------------------------------------------
  // Progress & Charts
  // -------------------------------------------------------------------------
  async loadProgress() {
    if (!this.user) {
      this.openModal('loginModal');
      return;
    }
    try {
      const res = await this.apiCall('/api/progress/summary');
      if (!res) return;

      const stats = res.stats || {};
      const trends = res.trends || [];
      const weakWords = res.weak_words || [];
      const recentAttempts = res.recent_attempts || [];

      const emptyState = document.getElementById('progressEmptyState');
      const dataContainer = document.getElementById('progressDataContainer');

      if (!stats.total_practices || stats.total_practices === 0) {
        if (emptyState) emptyState.style.display = 'block';
        if (dataContainer) dataContainer.style.display = 'none';
        return;
      }

      if (emptyState) emptyState.style.display = 'none';
      if (dataContainer) dataContainer.style.display = 'block';

      // 1. Qualification Status Banner
      const qualIcon = document.getElementById('qualIcon');
      const qualTitle = document.getElementById('qualTitle');
      const qualDesc = document.getElementById('qualDesc');
      const qualPassCount = document.getElementById('qualPassCount');
      const qualFailCount = document.getElementById('qualFailCount');
      const qualPassRate = document.getElementById('qualPassRate');

      const passCount = stats.qualified_count || 0;
      const failCount = stats.not_qualified_count || 0;
      const passRate = stats.pass_percentage || 0;

      if (qualPassCount) qualPassCount.textContent = passCount;
      if (qualFailCount) qualFailCount.textContent = failCount;
      if (qualPassRate) qualPassRate.textContent = `${passRate}%`;

      const avgErr = stats.avg_error_rate !== undefined ? stats.avg_error_rate : (100 - (stats.avg_accuracy || 100));

      if (avgErr <= 5.0) {
        if (qualIcon) qualIcon.textContent = '🌟';
        if (qualTitle) qualTitle.textContent = 'SSC Grade "C" एवं "D" दोनों में उत्तीर्ण (Qualified)';
        if (qualDesc) qualDesc.textContent = `शानदार प्रदर्शन! आपकी औसत गलती दर केवल ${avgErr.toFixed(1)}% है। आप SSC Grade 'C' (≤5%) और Grade 'D' (≤7%) दोनों के आधिकारिक कटऑफ मानक को पूरा कर रहे हैं।`;
      } else if (avgErr <= 7.0) {
        if (qualIcon) qualIcon.textContent = '✅';
        if (qualTitle) qualTitle.textContent = 'SSC Grade "D" में उत्तीर्ण (Qualified)';
        if (qualDesc) qualDesc.textContent = `बहुत अच्छा! आपकी औसत गलती दर ${avgErr.toFixed(1)}% है, जो SSC Grade 'D' (≤7%) के लिए मान्य है। Grade 'C' के लिए गलतियों को 5% से नीचे लाएं।`;
      } else {
        if (qualIcon) qualIcon.textContent = '⚠️';
        if (qualTitle) qualTitle.textContent = 'सुधार अपेक्षित (Improvement Required)';
        if (qualDesc) qualDesc.textContent = `वर्तमान औसत गलती दर ${avgErr.toFixed(1)}% है। SSC/UPSSSC परीक्षा उत्तीर्ण करने के लिए गलतियों को 7% (Grade 'D') या 5% (Grade 'C') से कम करना आवश्यक है।`;
      }

      // 2. Core 4 Metrics
      const elTotal = document.getElementById('progressTotalPractices');
      const elTime = document.getElementById('progressTotalTime');
      const elAvgWpm = document.getElementById('progressAvgWpm');
      const elAvgMistake = document.getElementById('progressAvgMistake');
      const elAvgAcc = document.getElementById('progressAvgAcc');
      const elBestWpm = document.getElementById('progressBestWpm');
      const elBestError = document.getElementById('progressBestError');

      if (elTotal) elTotal.textContent = stats.total_practices;
      if (elTime) elTime.textContent = `${stats.total_time_formatted || '0 mins'} अभ्यास`;
      if (elAvgWpm) elAvgWpm.textContent = `${stats.avg_wpm || 0} WPM`;
      if (elAvgMistake) elAvgMistake.textContent = `${avgErr.toFixed(1)}%`;
      if (elAvgAcc) elAvgAcc.textContent = `सटीकता: ${stats.avg_accuracy || 0}%`;
      if (elBestWpm) elBestWpm.textContent = `${stats.best_wpm || 0} WPM`;
      const bestErr = stats.best_error_rate !== undefined ? stats.best_error_rate : (100 - (stats.best_accuracy || 100));
      if (elBestError) elBestError.textContent = `न्यूनतम गलती: ${bestErr.toFixed(1)}%`;

      // 3. Draw Dual Trend Chart (Lazy-load charts.js on-demand)
      await this.ensureCharts();
      const trendCanvas = document.getElementById('stenoDualTrendChart');
      if (trendCanvas && window.stenoCharts && window.stenoCharts.drawDualTrendChart) {
        const trendPoints = trends.map((t, idx) => ({
          net_wpm: t.net_wpm || 0,
          error_rate: t.error_rate !== undefined ? t.error_rate : (100 - (t.accuracy || 100)),
          label: `T${idx + 1}`
        }));
        stenoCharts.drawDualTrendChart(trendCanvas, trendPoints);
      }

      // 4. Real Weak Words List
      const weakWordsList = document.getElementById('progressWeakWordsList');
      if (weakWordsList) {
        if (weakWords.length === 0) {
          weakWordsList.innerHTML = '<div style="color: var(--text-muted); font-size: 0.88rem; padding: 20px 0; text-align: center;">🎉 बहुत खूब! पिछले टेस्टों में कोई बार-बार होने वाली गलती दर्ज नहीं हुई।</div>';
        } else {
          weakWordsList.innerHTML = `
            <div style="display: flex; flex-direction: column; gap: 8px;">
              ${weakWords.map(w => {
                const catLabel = w.category === 'missing' ? 'छूटा शब्द' : (w.category === 'spelling' ? 'वर्तनी' : (w.category === 'punctuation' ? 'विराम चिह्न' : 'त्रुटि'));
                return `
                  <div style="display: flex; justify-content: space-between; align-items: center; padding: 9px 12px; background: var(--bg-hover); border-radius: var(--radius-sm); border: 1px solid var(--border-subtle);">
                    <div>
                      <strong style="color: var(--text-main); font-size: 0.95rem;">${this.escapeHtml(w.target_word)}</strong>
                      ${w.typed_word && w.typed_word !== '—' && w.typed_word !== '' ? `<span style="font-size: 0.8rem; color: #ef4444; margin-left: 8px; text-decoration: line-through;">${this.escapeHtml(w.typed_word)}</span>` : ''}
                    </div>
                    <div style="display: flex; align-items: center; gap: 8px;">
                      <span style="font-size: 0.72rem; padding: 2px 8px; border-radius: 12px; background: rgba(239,68,68,0.1); color: #ef4444; font-weight: 600;">${catLabel}</span>
                      <span style="font-size: 0.8rem; color: var(--text-muted); font-weight: 700;">${w.count} बार</span>
                    </div>
                  </div>
                `;
              }).join('')}
            </div>
          `;
        }
      }

      // 5. Recent Tests Scorecard Table
      const recentBody = document.getElementById('progressRecentTestsBody');
      if (recentBody) {
        if (recentAttempts.length === 0) {
          recentBody.innerHTML = '<tr><td colspan="8" style="text-align:center; padding: 24px; color: var(--text-muted);">कोई हालिया टेस्ट उपलब्ध नहीं है।</td></tr>';
        } else {
          recentBody.innerHTML = recentAttempts.map((a, idx) => {
            const isQual = Boolean(a.is_qualified || (a.error_rate <= 7.0));
            const badgeClass = isQual 
              ? 'background: rgba(16,185,129,0.12); color: #059669; border: 1px solid rgba(16,185,129,0.25);'
              : 'background: rgba(239,68,68,0.12); color: #dc2626; border: 1px solid rgba(239,68,68,0.25);';
            const badgeText = isQual ? 'QUALIFIED ✓' : 'NOT QUALIFIED ✕';

            return `
              <tr style="border-bottom: 1px solid var(--border-subtle);">
                <td style="padding: 12px 10px; color: var(--text-muted); font-weight: 600;">${idx + 1}</td>
                <td style="padding: 12px 10px; font-size: 0.82rem; color: var(--text-muted);">${a.test_date || '-'}</td>
                <td style="padding: 12px 10px; font-weight: 600; color: var(--text-main); max-width: 220px; overflow: hidden; text-overflow: ellipsis; white-space: nowrap;">${this.escapeHtml(a.title || 'डिक्टेशन')}</td>
                <td style="padding: 12px 10px; text-align: center; font-weight: 700; color: var(--primary);">${a.net_wpm} WPM</td>
                <td style="padding: 12px 10px; text-align: center; font-weight: 700; color: ${a.error_rate <= 7.0 ? '#10b981' : '#ef4444'};">${a.error_rate}%</td>
                <td style="padding: 12px 10px; text-align: center; color: var(--text-muted);">${a.accuracy}%</td>
                <td style="padding: 12px 10px; text-align: center;">
                  <span style="display: inline-block; padding: 2px 10px; border-radius: 12px; font-size: 0.72rem; font-weight: 700; letter-spacing: 0.5px; ${badgeClass}">${badgeText}</span>
                </td>
                <td style="padding: 12px 10px; text-align: right;">
                  <button class="btn btn-sm btn-outline" onclick="stenoApp.viewSavedAttemptReport(${a.id})" style="padding: 4px 10px; font-size: 0.78rem;">रिपोर्ट →</button>
                </td>
              </tr>
            `;
          }).join('');
        }
      }
    } catch (err) {
      console.error('Failed to load progress:', err);
    }
  }

  // -------------------------------------------------------------------------
  // Leaderboard
  // -------------------------------------------------------------------------
  async loadLeaderboard(period = 'all') {
    try {
      const res = await this.apiCall(`/api/leaderboard?period=${period}`);
      const tbody = document.querySelector('#leaderboardTable tbody');
      const mobileContainer = document.getElementById('mobileLeaderboardCardsContainer');
      if (!tbody && !mobileContainer) return;

      const records = res.leaderboard || [];
      const isEn = this.currentLang === 'en';

      if (records.length === 0) {
        const emptyMsg = isEn ? 'No leaderboard records available for this period.' : 'इस अवधि में कोई लीडरबोर्ड रिकॉर्ड उपलब्ध नहीं है।';
        if (tbody) tbody.innerHTML = `<tr><td colspan="6" style="text-align:center; padding:30px;">${emptyMsg}</td></tr>`;
        if (mobileContainer) {
          mobileContainer.innerHTML = `
            <div style="text-align:center; padding:30px 16px; background:var(--bg-card); border:1px dashed var(--border); border-radius:14px; color:var(--text-muted);">
              <div style="font-size:1.8rem; margin-bottom:6px;">🏆</div>
              <div style="font-weight:700; color:var(--text-main);">${emptyMsg}</div>
            </div>
          `;
        }
        return;
      }

      if (tbody) {
        tbody.innerHTML = records.map(r => {
          let rankBadge = r.rank;
          if (r.rank === 1) rankBadge = '🥇 1';
          else if (r.rank === 2) rankBadge = '🥈 2';
          else if (r.rank === 3) rankBadge = '🥉 3';

          return `
            <tr>
              <td><strong class="rank-medal">${rankBadge}</strong></td>
              <td>
                <div style="display:flex; align-items:center; gap:10px;">
                  <div class="user-avatar" style="width:32px; height:32px; font-size:0.8rem;">${(r.display_name || 'S').charAt(0)}</div>
                  <div>
                    <div style="font-weight:700; color:var(--text-main);">${this.escapeHtml(r.display_name || '')}</div>
                    <div style="font-size:0.75rem; color:var(--text-muted);">${this.escapeHtml(r.target_exam || 'Steno Aspirant')}</div>
                  </div>
                </div>
              </td>
              <td><span class="badge" style="background:rgba(245, 158, 11, 0.15); color:#b45309; font-weight:800; font-size:0.92rem; padding:4px 10px; border-radius:8px; border:1px solid rgba(245,158,11,0.3);">⭐ ${r.points} PTS</span></td>
              <td><strong style="color:var(--primary); font-size:1rem;">${r.best_wpm} WPM</strong></td>
              <td><strong style="color:var(--accent-green); font-size:0.95rem;">${r.avg_accuracy}%</strong></td>
              <td style="font-weight:600;">${r.attempts_count}</td>
            </tr>
          `;
        }).join('');
      }

      if (mobileContainer) {
        mobileContainer.innerHTML = records.map(r => {
          let rankBadge = `#${r.rank}`;
          let rankColor = 'var(--text-muted)';
          let rankBg = 'var(--bg-subtle)';
          if (r.rank === 1) { rankBadge = '🥇 1'; rankColor = '#b45309'; rankBg = '#fef3c7'; }
          else if (r.rank === 2) { rankBadge = '🥈 2'; rankColor = '#475569'; rankBg = '#f1f5f9'; }
          else if (r.rank === 3) { rankBadge = '🥉 3'; rankColor = '#9a3412'; rankBg = '#ffedd5'; }

          return `
            <div class="mobile-leaderboard-card" style="background:var(--bg-card); border:1.5px solid var(--border); border-radius:14px; padding:12px 14px; display:flex; flex-direction:column; gap:10px; box-shadow:0 2px 6px rgba(0,0,0,0.03);">
              <div style="display:flex; justify-content:space-between; align-items:center;">
                <div style="display:flex; align-items:center; gap:10px;">
                  <span style="display:inline-flex; align-items:center; justify-content:center; min-width:38px; height:28px; border-radius:8px; background:${rankBg}; color:${rankColor}; font-weight:800; font-size:0.85rem; padding:0 6px;">${rankBadge}</span>
                  <div class="user-avatar" style="width:34px; height:34px; font-size:0.85rem; border-radius:50%; background:linear-gradient(135deg, #0284c7, #2563eb); color:#fff; display:flex; align-items:center; justify-content:center; font-weight:800;">${(r.display_name || 'S').charAt(0)}</div>
                  <div>
                    <strong style="font-size:0.94rem; color:var(--text-main); display:block; line-height:1.2;">${this.escapeHtml(r.display_name || '')}</strong>
                    <span style="font-size:0.72rem; color:var(--text-muted);">${this.escapeHtml(r.target_exam || 'Steno Aspirant')}</span>
                  </div>
                </div>
                <div style="text-align:right;">
                  <span class="badge" style="background:rgba(245, 158, 11, 0.15); color:#b45309; font-weight:800; font-size:0.82rem; padding:3px 8px; border-radius:8px; border:1px solid rgba(245,158,11,0.3);">⭐ ${r.points} PTS</span>
                </div>
              </div>
              <div style="display:grid; grid-template-columns: repeat(3, 1fr); gap:6px; background:var(--bg-subtle); padding:8px 10px; border-radius:10px; text-align:center;">
                <div>
                  <div style="font-size:0.68rem; color:var(--text-muted); font-weight:600;">${isEn ? 'Best Speed' : 'उच्चतम गति'}</div>
                  <strong style="color:var(--primary); font-size:0.95rem;">${r.best_wpm} <small style="font-size:0.7rem;">WPM</small></strong>
                </div>
                <div>
                  <div style="font-size:0.68rem; color:var(--text-muted); font-weight:600;">${isEn ? 'Accuracy' : 'सटीकता'}</div>
                  <strong style="color:var(--accent-green); font-size:0.95rem;">${r.avg_accuracy}%</strong>
                </div>
                <div>
                  <div style="font-size:0.68rem; color:var(--text-muted); font-weight:600;">${isEn ? 'Attempts' : 'प्रयास'}</div>
                  <strong style="color:var(--text-main); font-size:0.95rem;">${r.attempts_count}</strong>
                </div>
              </div>
            </div>
          `;
        }).join('');
      }
    } catch (err) {
      console.error('Failed to load leaderboard:', err);
    }
  }

  // -------------------------------------------------------------------------
  // Bookmarks
  // -------------------------------------------------------------------------
  async loadBookmarks() {
    if (!this.user) {
      this.openModal('loginModal');
      return;
    }
    try {
      const res = await this.apiCall('/api/bookmarks');
      const grid = document.getElementById('bookmarksListGrid');
      if (!grid) return;

      const bookmarks = res.bookmarks || [];
      if (bookmarks.length === 0) {
        grid.innerHTML = '<div style="grid-column: 1/-1; text-align:center; padding: 40px; color:var(--text-muted);">आपने अभी तक कोई आलेख बुकमार्क नहीं किया है।</div>';
        return;
      }

      grid.innerHTML = bookmarks.map(p => this.createPassageCardHTML(p)).join('');
    } catch (err) {
      console.error('Failed to load bookmarks:', err);
    }
  }

  // -------------------------------------------------------------------------
  // Profile, Subscription, Refer & Earn, Notifications, Settings
  // -------------------------------------------------------------------------
  async renderProfile() {
    if (!this.user) {
      this.openModal('loginModal');
      return;
    }

    const stuCode = this.user.student_code || `STM-2026-${String(this.user.user_id || this.user.id || 1).padStart(6, '0')}`;
    const displayName = (this.user.display_name || this.user.username || 'Student').trim();
    const username = (this.user.username || '').trim();
    const email = this.user.email || '';
    const phone = this.user.phone ? String(this.user.phone).replace('+91', '').trim() : '';

    // 1. Hero Header Elements
    const heroName = document.getElementById('profileHeroName');
    const heroAvatar = document.getElementById('profileHeroAvatar');
    const heroStuCode = document.getElementById('profileHeroStudentCode');
    const heroEmail = document.getElementById('profileHeroEmailDisplay');

    if (heroName) heroName.textContent = displayName;
    if (heroAvatar) {
      const initial = displayName.charAt(0).toUpperCase();
      heroAvatar.textContent = initial || '🎓';
    }
    if (heroStuCode) heroStuCode.textContent = stuCode;
    if (heroEmail) heroEmail.textContent = email || 'ईमेल दर्ज नहीं है';

    // 2. Subscription & Remaining Days in Hero Card
    const isPremium = Boolean(this.user.subscription_status === 'active' || this.user.is_premium || this.user.is_free_access);
    const daysLeft = typeof this.user.subscription_days_left === 'number'
      ? this.user.subscription_days_left
      : (this.user.days_left !== undefined ? this.user.days_left : 0);
    const expStr = this.user.subscription_end
      ? new Date(this.user.subscription_end).toLocaleDateString('hi-IN', { day:'numeric', month:'short', year:'numeric' })
      : (isPremium ? 'सक्रिय' : 'समाप्त');

    const heroDaysLeft = document.getElementById('profileHeroDaysLeft');
    const heroPlanStatus = document.getElementById('profileHeroPlanStatus');

    if (isPremium) {
      const daysText = daysLeft > 0 ? `${daysLeft} दिन शेष` : 'सक्रिय';
      if (heroDaysLeft) heroDaysLeft.textContent = `👑 Pro Active • ${daysText}`;
      if (heroPlanStatus) heroPlanStatus.textContent = `वैधता: ${expStr}`;
    } else {
      if (heroDaysLeft) heroDaysLeft.textContent = 'मुफ़्त प्लान (Free Plan)';
      if (heroPlanStatus) heroPlanStatus.textContent = 'प्रो अपग्रेड उपलब्ध';
    }

    // 3. Populate Editable Form Inputs (Box 1: Account Credentials)
    const nameInput = document.getElementById('profileDisplayNameInput');
    const unameInput = document.getElementById('profileUsernameInput');
    const emailInput = document.getElementById('profileEmailInput');
    const phoneInput = document.getElementById('profilePhoneInput');
    const stuCodeEl = document.getElementById('profileStudentCodeDisplay');

    if (nameInput) nameInput.value = displayName;
    if (unameInput) unameInput.value = username;
    if (emailInput) emailInput.value = email;
    if (phoneInput) phoneInput.value = phone;
    if (stuCodeEl) stuCodeEl.textContent = stuCode;

    // 4. Populate Editable Form Inputs (Box 2: Exam & Typing Preferences)
    const examSelect = document.getElementById('profileTargetExamSelect');
    const langSelect = document.getElementById('profileLanguageSelect');
    const modeSelect = document.getElementById('profileTypingModeSelect');
    const wpmInput = document.getElementById('profileTargetWpmInput');
    const lbVis = document.getElementById('profileLeaderboardVisibility');
    const interfaceLangSelect = document.getElementById('profileInterfaceLangSelect');

    if (examSelect) examSelect.value = this.user.target_exam || 'SSC Stenographer';
    if (langSelect) langSelect.value = this.user.preferred_language || 'hindi';
    if (modeSelect) modeSelect.value = this.user.preferred_typing_mode || 'mangal';
    if (wpmInput) wpmInput.value = this.user.target_wpm || 80;
    if (lbVis) lbVis.checked = !!this.user.show_on_leaderboard;
    if (interfaceLangSelect) interfaceLangSelect.value = this.currentLang || 'hi';

    // 5. Clear Password Inputs
    const currPassInput = document.getElementById('profileCurrentPasswordInput');
    const newPassInput = document.getElementById('profileNewPasswordInput');
    const confPassInput = document.getElementById('profileConfirmPasswordInput');
    if (currPassInput) currPassInput.value = '';
    if (newPassInput) newPassInput.value = '';
    if (confPassInput) confPassInput.value = '';

    // 6. Asynchronously fetch Rank, Points & Streak for Hero Card
    try {
      const [progRes, lbRes] = await Promise.all([
        this.apiCall('/api/progress/summary').catch(() => null),
        this.apiCall('/api/leaderboard?period=all').catch(() => null)
      ]);

      const stats = (progRes && progRes.stats) ? progRes.stats : {};

      // Reward Points
      const points = (stats.points !== undefined && stats.points !== null)
        ? stats.points
        : (this.user.reward_points || 0);
      const heroPoints = document.getElementById('profileHeroPoints');
      if (heroPoints) heroPoints.textContent = `${points} Pts`;

      // Streak & Practices
      const streak = stats.streak_days || 0;
      const heroStreak = document.getElementById('profileHeroStreak');
      if (heroStreak) heroStreak.textContent = `${streak} दिन लगातार 🔥`;

      const practices = stats.total_practices || 0;
      const heroTotalPrac = document.getElementById('profileHeroTotalPractices');
      if (heroTotalPrac) heroTotalPrac.textContent = `${practices} डिक्टेशन पूर्ण`;

      // Leaderboard Rank
      const heroRank = document.getElementById('profileHeroRank');
      if (lbRes && lbRes.leaderboard && Array.isArray(lbRes.leaderboard)) {
        const myEntry = lbRes.leaderboard.find(e =>
          (this.user.user_id && e.user_id === this.user.user_id) ||
          (this.user.id && e.user_id === this.user.id) ||
          (this.user.username && e.username === this.user.username)
        );
        if (myEntry && myEntry.rank) {
          if (heroRank) heroRank.textContent = `रैंक #${myEntry.rank} 🏆`;
        } else {
          if (heroRank) heroRank.textContent = `शीर्ष 100 में`;
        }
      } else {
        if (heroRank) heroRank.textContent = `रैंक #1`;
      }
    } catch (err) {
      console.warn('Could not load extra profile stats:', err);
    }
  }

  copyStudentId() {
    const code = this.user ? (this.user.student_code || `STM-2026-${String(this.user.user_id || this.user.id || 1).padStart(6, '0')}`) : '';
    if (!code) return;
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(code).then(() => {
        this.showToast(`छात्र पहचान कोड ${code} क्लिपबोर्ड पर कॉपी हो गया! 📋`, 'success');
      }).catch(() => {
        this.showToast(`कोड: ${code}`, 'info');
      });
    } else {
      this.showToast(`कोड: ${code}`, 'info');
    }
  }

  togglePasswordVisibility(inputId, btn) {
    const inp = document.getElementById(inputId);
    if (!inp) return;
    if (inp.type === 'password') {
      inp.type = 'text';
      btn.textContent = '🙈';
    } else {
      inp.type = 'password';
      btn.textContent = '👁️';
    }
  }

  async saveProfile(e) {
    if (e && e.preventDefault) e.preventDefault();
    const btn = document.getElementById('btnSaveProfile');
    const origText = btn ? btn.innerHTML : '';
    if (btn) {
      btn.disabled = true;
      btn.innerHTML = '<span>⏳</span> <span>सहेजा जा रहा है...</span>';
    }

    const payload = {
      display_name: (document.getElementById('profileDisplayNameInput')?.value || '').trim(),
      username: (document.getElementById('profileUsernameInput')?.value || '').trim(),
      email: (document.getElementById('profileEmailInput')?.value || '').trim(),
      phone: (document.getElementById('profilePhoneInput')?.value || '').trim(),
      target_exam: document.getElementById('profileTargetExamSelect')?.value || 'SSC Stenographer',
      preferred_language: document.getElementById('profileLanguageSelect')?.value || 'hindi',
      preferred_typing_mode: document.getElementById('profileTypingModeSelect')?.value || 'mangal',
      target_wpm: parseInt(document.getElementById('profileTargetWpmInput')?.value) || 80,
      show_on_leaderboard: !!document.getElementById('profileLeaderboardVisibility')?.checked
    };

    const interfaceLang = document.getElementById('profileInterfaceLangSelect')?.value;
    if (interfaceLang && interfaceLang !== this.currentLang) {
      this.setAppLanguage(interfaceLang, false);
    }

    try {
      const res = await this.apiCall('/api/profile/update', 'POST', payload);
      this.showToast(res.message || 'प्रोफ़ाइल व खाता विवरण सफलतापूर्वक अपडेट हो गया! ✅', 'success');
      await this.fetchCurrentUser();
      await this.renderProfile();
    } catch (err) {
      this.showToast('प्रोफ़ाइल अपडेट में त्रुटि: ' + (err.message || 'अज्ञात त्रुटि'), 'error');
    } finally {
      if (btn) {
        btn.disabled = false;
        btn.innerHTML = origText;
      }
    }
  }

  async changePassword(e) {
    if (e && e.preventDefault) e.preventDefault();
    const currPass = (document.getElementById('profileCurrentPasswordInput')?.value || '').trim();
    const newPass = (document.getElementById('profileNewPasswordInput')?.value || '').trim();
    const confPass = (document.getElementById('profileConfirmPasswordInput')?.value || '').trim();

    if (!currPass) {
      this.showToast('कृपया अपना वर्तमान पासवर्ड दर्ज करें।', 'warning');
      return;
    }
    if (!newPass || newPass.length < 4) {
      this.showToast('नया पासवर्ड कम से कम 4 अक्षरों का होना चाहिए।', 'warning');
      return;
    }
    if (newPass !== confPass) {
      this.showToast('नया पासवर्ड और पुष्टि पासवर्ड मेल नहीं खा रहे हैं!', 'error');
      return;
    }

    const btn = document.getElementById('btnChangePassword');
    const origText = btn ? btn.innerHTML : '';
    if (btn) {
      btn.disabled = true;
      btn.innerHTML = '<span>⏳</span> <span>पासवर्ड अपडेट हो रहा है...</span>';
    }

    try {
      const res = await this.apiCall('/api/profile/change-password', 'POST', {
        current_password: currPass,
        new_password: newPass
      });
      this.showToast(res.message || 'पासवर्ड सफलतापूर्वक बदल दिया गया है! ✅', 'success');
      document.getElementById('profileChangePasswordForm')?.reset();
    } catch (err) {
      this.showToast('पासवर्ड बदलने में त्रुटि: ' + (err.message || 'अज्ञात त्रुटि'), 'error');
    } finally {
      if (btn) {
        btn.disabled = false;
        btn.innerHTML = origText;
      }
    }
  }

  captureReferralParam() {
    try {
      const urlParams = new URLSearchParams(window.location.search);
      if (urlParams.has('ref')) {
        const refCode = (urlParams.get('ref') || '').trim().toUpperCase();
        if (refCode) {
          localStorage.setItem('stenomaster_pending_referral', refCode);
          console.log('[Referral] Auto-captured referral code:', refCode);
          setTimeout(() => {
            this.applyPendingReferralUI(refCode);
            if (!this.token) {
              this.switchStudentAuthMode('signup');
              this.showToast(`🎉 रेफरल कोड '${refCode}' सक्रिय! पंजीकरण पर आपको 50 वेलकम बोनस अंक मिलेंगे।`, 'success', 6000);
            }
          }, 400);
        }
      } else {
        const stored = localStorage.getItem('stenomaster_pending_referral');
        if (stored) {
          this.applyPendingReferralUI(stored);
        }
      }
    } catch (e) {
      console.warn('Failed to parse referral param:', e);
    }
  }

  applyPendingReferralUI(refCode) {
    if (!refCode) return;
    const stuRefInput = document.getElementById('stuRegReferralCode');
    if (stuRefInput) {
      stuRefInput.value = refCode;
      const notice = document.getElementById('stuRegReferralNotice');
      if (notice) notice.style.display = 'block';
    }
    const regRefInput = document.getElementById('regReferralCode');
    if (regRefInput) {
      regRefInput.value = refCode;
    }
  }

  handleReferralInput(val) {
    const notice = document.getElementById('stuRegReferralNotice');
    if (notice) {
      notice.style.display = (val && val.trim().length > 2) ? 'block' : 'none';
    }
  }

  // =========================================================================
  // DUAL-WALLET: GOLD COINS (1 COIN = ₹1) & 10% CASH COMMISSION SYSTEM
  // =========================================================================
  async loadReferrals() {
    if (!this.user) {
      this.openModal('loginModal');
      return;
    }
    try {
      const [refRes, walletRes] = await Promise.all([
        this.apiCall('/api/referrals/stats').catch(e => ({})),
        this.apiCall('/api/wallet/details').catch(e => ({}))
      ]);

      const refCode = (refRes && refRes.referral_code) || this.user.referral_code || 'SMSTENO';
      const codeEl = document.getElementById('referralCodeDisplay');
      if (codeEl) codeEl.textContent = refCode;
      const linkEl = document.getElementById('referralShareLink');
      if (linkEl) linkEl.textContent = `${window.location.origin}/?ref=${refCode}`;

      // 1. Gold Coins
      const goldCoins = (walletRes && walletRes.gold_coins !== undefined) ? walletRes.gold_coins : 0;
      const totalGold = (walletRes && walletRes.total_gold_coins_earned !== undefined) ? walletRes.total_gold_coins_earned : goldCoins;
      this.currentGoldCoins = goldCoins;

      const goldEl = document.getElementById('walletGoldCoins');
      if (goldEl) goldEl.textContent = goldCoins;
      const totalGoldEl = document.getElementById('walletTotalGold');
      if (totalGoldEl) totalGoldEl.textContent = totalGold;

      // 2. 10% Real Cash Commission
      const commBal = (walletRes && walletRes.commission_balance !== undefined) ? walletRes.commission_balance : 0.0;
      const totalComm = (walletRes && walletRes.total_commission_earned !== undefined) ? walletRes.total_commission_earned : commBal;
      this.currentCommissionBalance = commBal;

      const commEl = document.getElementById('walletCommissionBalance');
      if (commEl) commEl.textContent = Number(commBal).toFixed(2);
      const totalCommEl = document.getElementById('walletTotalCommission');
      if (totalCommEl) totalCommEl.textContent = Number(totalComm).toFixed(2);

      // Modals balance elements
      const modalBalEl = document.getElementById('modalWithdrawAvailableBal');
      if (modalBalEl) modalBalEl.textContent = `₹${Number(commBal).toFixed(2)}`;
      const modalCoinsEl = document.getElementById('modalRedeemAvailableCoins');
      if (modalCoinsEl) modalCoinsEl.textContent = `${goldCoins} 🪙`;

      // Subscription view live coins banner
      const subCoinsEl = document.getElementById('subAvailableCoins');
      if (subCoinsEl) subCoinsEl.textContent = goldCoins;

      // Today's shares quota
      const goldHistory = (walletRes && walletRes.gold_history) || [];
      const todayStr = new Date().toISOString().split('T')[0];
      const sharesToday = goldHistory.filter(h => h.type === 'share_reward' && (h.created_at || '').startsWith(todayStr)).length;
      const quotaEl = document.getElementById('shareQuotaText');
      if (quotaEl) quotaEl.textContent = `${Math.min(sharesToday, 3)}/3`;

      // Referred students count badge
      const referrals = (refRes && refRes.history) || [];
      const badge = document.getElementById('referralHistoryBadge');
      if (badge) badge.textContent = referrals.length;

      // Dynamic Settings Binding from Admin Live Controls
      const s = (walletRes && walletRes.settings) || {};
      const commPct = s.commission_percent !== undefined ? s.commission_percent : 10.0;
      const shareCoins = s.coins_per_share !== undefined ? s.coins_per_share : 1;
      const maxShares = s.max_daily_shares !== undefined ? s.max_daily_shares : 3;
      const refSignupCoins = s.coins_per_signup_referrer !== undefined ? s.coins_per_signup_referrer : 5;
      const minWith = s.min_withdrawal_amount !== undefined ? s.min_withdrawal_amount : 50;
      const coinVal = s.coin_value_inr !== undefined ? s.coin_value_inr : 1.0;
      const goldEnabled = s.gold_coins_enabled !== false;
      const commEnabled = s.commission_enabled !== false;
      const withEnabled = s.withdrawals_enabled !== false;

      // Save on instance
      this.walletSettings = s;
      this.currentMinWithdrawal = minWith;
      this.currentCommissionPercent = commPct;

      // Dynamic UI Updates
      const badgeComm = document.getElementById('badgeCommPerk');
      if (badgeComm) {
        badgeComm.textContent = commEnabled ? `💸 ${commPct}% नकद कमीशन (Withdrawable)` : '🔴 नकद कमीशन सुविधा बंद है';
        badgeComm.style.background = commEnabled ? '' : 'rgba(239,68,68,0.15)';
        badgeComm.style.color = commEnabled ? '' : '#ef4444';
      }

      const badgeGold = document.getElementById('badgeGoldCoinsPerk');
      if (badgeGold) {
        badgeGold.textContent = goldEnabled ? `🪙 1 कॉइन = ₹${coinVal} (कोर्स खरीद मान्य)` : '🔴 गोल्ड कॉइन्स सुविधा बंद है';
        badgeGold.style.background = goldEnabled ? '' : 'rgba(239,68,68,0.15)';
        badgeGold.style.color = goldEnabled ? '' : '#ef4444';
      }

      const perkComm = document.getElementById('perkCourseCommText');
      if (perkComm) {
        perkComm.innerHTML = commEnabled 
          ? `<strong>${commPct}% कोर्स खरीद कमीशन:</strong> जब भी आपका रेफर्ड छात्र कोई कोर्स खरीदेगा, उसका ${commPct}% रियल कैश आपके वॉलेट में जुड़ेगा!`
          : `<strong>कोर्स खरीद कमीशन:</strong> वर्तमान में प्रशासनिक कारणों से कमीशन सुविधा रोक दी गई है।`;
      }

      const perkWith = document.getElementById('perkWithdrawText');
      if (perkWith) {
        perkWith.innerHTML = withEnabled
          ? `<strong>सीधे UPI में विथड्रॉवल:</strong> न्यूनतम ₹${minWith} होते ही सीधे PhonePe, GPay, Paytm या बैंक UPI में निकालें!`
          : `<strong>UPI विथड्रॉवल:</strong> वर्तमान में निकासी सुविधा रखरखाव हेतु अस्थायी रूप से बंद है।`;
      }

      const perkShare = document.getElementById('perkShareRewardText');
      if (perkShare) {
        perkShare.innerHTML = goldEnabled
          ? `<strong>शेयर रिवॉर्ड:</strong> हर शेयर पर तुरंत +${shareCoins} गोल्ड कॉइन (दैनिक कोटा ${maxShares} कॉइन्स)`
          : `<strong>शेयर रिवॉर्ड:</strong> गोल्ड कॉइन्स रिवॉर्ड सुविधा वर्तमान में बंद है।`;
      }

      const perkSignup = document.getElementById('perkSignupRewardText');
      if (perkSignup) {
        perkSignup.innerHTML = goldEnabled
          ? `<strong>साइन-अप रिवॉर्ड:</strong> नए छात्र के जुड़ने पर +${refSignupCoins} गोल्ड कॉइन्स`
          : `<strong>साइन-अप रिवॉर्ड:</strong> साइन-अप कॉइन्स सुविधा वर्तमान में बंद है।`;
      }

      const quotaEl2 = document.getElementById('shareQuotaText');
      if (quotaEl2) quotaEl2.textContent = `${Math.min(sharesToday, maxShares)}/${maxShares} 🪙`;

      const waBtn = document.getElementById('btnShareWhatsAppText');
      if (waBtn) waBtn.textContent = `💬 WhatsApp पर शेयर करें (+${shareCoins} 🪙)`;
      const tgBtn = document.getElementById('btnShareTelegramText');
      if (tgBtn) tgBtn.textContent = `✈️ Telegram पर भेजें (+${shareCoins} 🪙)`;

      const minWithInput = document.getElementById('withdrawAmountInput');
      if (minWithInput) {
        minWithInput.min = minWith;
        minWithInput.placeholder = `न्यूनतम ₹${minWith}`;
      }

      // Render tab contents
      this.renderGoldHistory(goldHistory);
      this.renderCommissionHistory((walletRes && walletRes.commission_history) || [], (walletRes && walletRes.withdrawals) || []);
      this.renderReferralHistory(referrals);

    } catch (err) {
      console.error('Failed to load wallet & referrals:', err);
    }
  }

  switchWalletHistoryTab(tab) {
    const tabs = ['gold', 'comm', 'students'];
    tabs.forEach(t => {
      const btn = document.getElementById(`wTab${t === 'gold' ? 'Gold' : t === 'comm' ? 'Comm' : 'Students'}`);
      const panel = document.getElementById(`walletTabPanel-${t}`);
      if (btn) btn.classList.toggle('active', t === tab);
      if (panel) panel.style.display = (t === tab) ? 'block' : 'none';
    });
  }

  renderGoldHistory(history) {
    const container = document.getElementById('walletTabPanel-gold');
    if (!container) return;
    if (!history || history.length === 0) {
      container.innerHTML = `
        <div style="text-align: center; padding: 28px 16px; color: var(--text-muted);">
          <div style="font-size: 2.2rem; margin-bottom: 8px;">🪙</div>
          <p style="font-weight: 600; margin-bottom: 4px; color: var(--text-main);">अभी तक कोई गोल्ड कॉइन लेनदेन नहीं हुआ है</p>
          <p style="font-size: 0.85rem; max-width: 440px; margin: 0 auto; line-height:1.5;">
            ऐप को WhatsApp या Telegram पर शेयर करें और तुरंत <strong>1 गोल्ड कॉइन</strong> अर्जित करें! (1 कॉइन = ₹1)
          </p>
        </div>
      `;
      return;
    }

    container.innerHTML = `
      <table class="data-table" style="width: 100%; border-collapse: collapse; font-size: 0.88rem; margin-top: 6px;">
        <thead>
          <tr style="border-bottom: 2px solid var(--border); text-align: left; color: var(--text-muted);">
            <th style="padding: 10px 12px;">विवरण (Description)</th>
            <th style="padding: 10px 12px;">प्रकार</th>
            <th style="padding: 10px 12px;">सिक्के (Coins)</th>
            <th style="padding: 10px 12px;">तिथि (Date)</th>
          </tr>
        </thead>
        <tbody>
          ${history.map(item => {
            const isCredit = item.amount > 0;
            const dateStr = item.created_at ? new Date(item.created_at).toLocaleDateString('hi-IN', { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' }) : 'हाल ही में';
            return `
              <tr style="border-bottom: 1px solid var(--border-subtle);">
                <td style="padding: 10px 12px; font-weight: 600; color: var(--text-main);">${this.escapeHtml(item.description || 'गोल्ड कॉइन लेनदेन')}</td>
                <td style="padding: 10px 12px;"><span class="badge badge-info">${this.escapeHtml(item.type || 'reward')}</span></td>
                <td style="padding: 10px 12px; font-weight: 800; color: ${isCredit ? '#d97706' : '#ef4444'};">
                  ${isCredit ? '+' : ''}${item.amount} 🪙
                </td>
                <td style="padding: 10px 12px; color: var(--text-muted); font-size:0.8rem;">${dateStr}</td>
              </tr>
            `;
          }).join('')}
        </tbody>
      </table>
    `;
  }

  renderCommissionHistory(commHistory, withdrawals) {
    const container = document.getElementById('walletTabPanel-comm');
    if (!container) return;

    const hasComm = commHistory && commHistory.length > 0;
    const hasWith = withdrawals && withdrawals.length > 0;

    if (!hasComm && !hasWith) {
      container.innerHTML = `
        <div style="text-align: center; padding: 28px 16px; color: var(--text-muted);">
          <div style="font-size: 2.2rem; margin-bottom: 8px;">💸</div>
          <p style="font-weight: 600; margin-bottom: 4px; color: var(--text-main);">अभी कोई नकद कमीशन अथवा निकासी लेनदेन नहीं है</p>
          <p style="font-size: 0.85rem; max-width: 440px; margin: 0 auto; line-height:1.5;">
            जब भी आपका कोई रेफर्ड छात्र प्रो कोर्स खरीदेगा, आपको तुरंत <strong>10% नकद कमीशन (रुपये)</strong> मिलेगा जिसे आप सीधे अपने बैंक UPI में ट्रांसफर कर सकते हैं!
          </p>
        </div>
      `;
      return;
    }

    let html = '';
    if (hasWith) {
      html += `
        <div style="font-weight:800; font-size:0.95rem; margin-bottom:8px; color:var(--text-main);">🏦 UPI निकासी अनुरोध (Payout Requests):</div>
        <table class="data-table" style="width: 100%; border-collapse: collapse; font-size: 0.88rem; margin-bottom:20px;">
          <thead>
            <tr style="border-bottom: 2px solid var(--border); text-align: left; color: var(--text-muted);">
              <th style="padding: 10px 12px;">निकासी राशि</th>
              <th style="padding: 10px 12px;">UPI आईडी</th>
              <th style="padding: 10px 12px;">स्थिति (Status)</th>
              <th style="padding: 10px 12px;">अनुरोध तिथि</th>
            </tr>
          </thead>
          <tbody>
            ${withdrawals.map(w => {
              const dt = w.created_at ? new Date(w.created_at).toLocaleDateString('hi-IN', { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' }) : '—';
              let badge = '<span class="badge badge-warning">⏳ प्रक्रियाधीन (Pending)</span>';
              if (w.status === 'approved') badge = '<span class="badge badge-success">✅ सफल (Paid)</span>';
              if (w.status === 'rejected') badge = '<span class="badge badge-hard">❌ अस्वीकृत (वापस)</span>';
              return `
                <tr style="border-bottom: 1px solid var(--border-subtle);">
                  <td style="padding: 10px 12px; font-weight:800; color:#059669;">₹${Number(w.amount).toFixed(2)}</td>
                  <td style="padding: 10px 12px;"><code>${this.escapeHtml(w.upi_id)}</code></td>
                  <td style="padding: 10px 12px;">${badge}</td>
                  <td style="padding: 10px 12px; color:var(--text-muted); font-size:0.8rem;">${dt}</td>
                </tr>
              `;
            }).join('')}
          </tbody>
        </table>
      `;
    }

    if (hasComm) {
      html += `
        <div style="font-weight:800; font-size:0.95rem; margin-bottom:8px; color:var(--text-main);">💰 10% कोर्स कमीशन आय (Commission Earned):</div>
        <table class="data-table" style="width: 100%; border-collapse: collapse; font-size: 0.88rem;">
          <thead>
            <tr style="border-bottom: 2px solid var(--border); text-align: left; color: var(--text-muted);">
              <th style="padding: 10px 12px;">विवरण</th>
              <th style="padding: 10px 12px;">कमीशन राशि</th>
              <th style="padding: 10px 12px;">तिथि</th>
            </tr>
          </thead>
          <tbody>
            ${commHistory.map(c => {
              const dt = c.created_at ? new Date(c.created_at).toLocaleDateString('hi-IN', { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' }) : '—';
              const isCredit = c.amount > 0;
              return `
                <tr style="border-bottom: 1px solid var(--border-subtle);">
                  <td style="padding: 10px 12px; font-weight:600; color:var(--text-main);">${this.escapeHtml(c.description || 'कोर्स खरीद कमीशन')}</td>
                  <td style="padding: 10px 12px; font-weight:800; color:${isCredit ? '#059669' : '#ef4444'};">
                    ${isCredit ? '+' : ''}₹${Number(c.amount).toFixed(2)}
                  </td>
                  <td style="padding: 10px 12px; color:var(--text-muted); font-size:0.8rem;">${dt}</td>
                </tr>
              `;
            }).join('')}
          </tbody>
        </table>
      `;
    }

    container.innerHTML = html;
  }

  async claimShareReward(platform = 'share') {
    try {
      const res = await this.apiCall('/api/wallet/share-reward', 'POST', { platform });
      if (res && res.earned > 0) {
        this.showToast(res.message, 'success');
        this.loadReferrals();
      } else if (res && res.message) {
        this.showToast(res.message, 'info');
      }
    } catch (e) {
      console.warn('Share reward notice:', e);
    }
  }

  shareOnWhatsApp() {
    const refCode = document.getElementById('referralCodeDisplay')?.textContent?.trim() || this.user?.referral_code || 'STENO101';
    const link = `${window.location.origin}/?ref=${refCode}`;
    const text = `🎯 StenoMaster पर स्टेनोग्राफी और टाइपिंग की सर्वश्रेष्ठ तैयारी करें! मेरे रेफरल कोड *${refCode}* से जुड़ें और तुरंत पाएं +5 गोल्ड कॉइन्स वेलकम बोनस (1 कॉइन = ₹1):
${link}`;
    window.open(`https://api.whatsapp.com/send?text=${encodeURIComponent(text)}`, '_blank');
    this.claimShareReward('whatsapp');
  }

  shareOnTelegram() {
    const refCode = document.getElementById('referralCodeDisplay')?.textContent?.trim() || this.user?.referral_code || 'STENO101';
    const link = `${window.location.origin}/?ref=${refCode}`;
    const text = `🎯 StenoMaster पर स्टेनोग्राफी और टाइपिंग की तैयारी करें! मेरे रेफरल कोड ${refCode} से जुड़ें और पाएं +5 गोल्ड कॉइन्स वेलकम बोनस!`;
    window.open(`https://t.me/share/url?url=${encodeURIComponent(link)}&text=${encodeURIComponent(text)}`, '_blank');
    this.claimShareReward('telegram');
  }

  copyReferralLink() {
    const link = document.getElementById('referralShareLink')?.textContent || `${window.location.origin}/?ref=${this.user?.referral_code || ''}`;
    navigator.clipboard.writeText(link).then(() => {
      this.showToast('रेफरल लिंक कॉपी किया गया! 🔗', 'success');
      this.claimShareReward('link_copy');
    });
  }

  openWithdrawModal() {
    if (!this.user) {
      this.openModal('loginModal');
      return;
    }
    const bal = this.currentCommissionBalance || 0;
    const modalBal = document.getElementById('modalWithdrawAvailableBal');
    if (modalBal) modalBal.textContent = `₹${Number(bal).toFixed(2)}`;
    const amtInput = document.getElementById('withdrawAmountInput');
    if (amtInput) amtInput.value = bal >= 50 ? Math.floor(bal) : '';
    this.openModal('modalWithdrawCash');
  }

  async submitWithdrawal(event) {
    if (event) event.preventDefault();
    const amt = parseFloat(document.getElementById('withdrawAmountInput')?.value || 0);
    const upi = document.getElementById('withdrawUpiInput')?.value?.trim();

    if (!amt || amt < 50) {
      this.showToast('न्यूनतम निकासी राशि ₹50 है।', 'warning');
      return;
    }
    if (!upi || !upi.includes('@')) {
      this.showToast('कृपया एक वैध UPI आईडी दर्ज करें (उदा. mobile@upi)', 'warning');
      return;
    }

    const btn = document.getElementById('btnSubmitWithdrawal');
    if (btn) { btn.disabled = true; btn.textContent = 'अनुरोध दर्ज हो रहा है...'; }

    try {
      const res = await this.apiCall('/api/wallet/withdraw', 'POST', { amount: amt, upi_id: upi });
      this.showToast(res.message || 'निकासी अनुरोध दर्ज हो गया!', 'success');
      this.closeModal('modalWithdrawCash');
      await this.loadReferrals();
    } catch (err) {
      this.showToast(err.message || 'निकासी अनुरोध विफल रहा', 'error');
    } finally {
      if (btn) { btn.disabled = false; btn.textContent = 'अनुरोध दर्ज करें 💸'; }
    }
  }

  openGoldCoinRedeemModal() {
    if (!this.user) {
      this.openModal('loginModal');
      return;
    }
    const coins = this.currentGoldCoins || 0;
    const modalCoins = document.getElementById('modalRedeemAvailableCoins');
    if (modalCoins) modalCoins.textContent = `${coins} 🪙`;
    this.openModal('modalRedeemGoldCoins');
  }

  async purchaseWithCoins(planId) {
    if (!this.user) {
      this.openModal('loginModal');
      return;
    }
    const planPrices = { '1m': 100, '3m': 250, '6m': 450, '1y': 800 };
    const required = planPrices[planId] || 100;
    const current = this.currentGoldCoins || 0;

    if (current < required) {
      this.showToast(`अपर्याप्त गोल्ड कॉइन्स! इस प्लान हेतु ${required} कॉइन्स चाहिए, जबकि आपके पास ${current} कॉइन्स हैं।`, 'warning');
      return;
    }

    const conf = confirm(`क्या आप अपने ${required} गोल्ड कॉइन्स (मूल्य ₹${required}) का उपयोग करके इस प्रो प्लान को 100% मुफ़्त में अनलॉक करना चाहते हैं?`);
    if (!conf) return;

    try {
      const res = await this.apiCall('/api/wallet/purchase-with-coins', 'POST', { plan_id: planId });
      this.showToast(res.message || '🎉 प्रो प्लान सफलतापूर्वक अनलॉक हो गया!', 'success');
      this.closeModal('modalRedeemGoldCoins');
      await this.loadUserProfile();
      await this.loadReferrals();
    } catch (err) {
      this.showToast(err.message || 'कोर्स अनलॉक विफल', 'error');
    }
  }

  async loadNotifications() {
    if (!this.user) {
      this.openModal('loginModal');
      return;
    }
    try {
      const res = await this.apiCall('/api/notifications');
      const listEl = document.getElementById('notificationsList');
      if (!listEl) return;

      const notes = res.notifications || [];
      if (notes.length === 0) {
        listEl.innerHTML = '<div style="text-align:center; padding:30px; color:var(--text-muted);">कोई नई अधिसूचना नहीं है।</div>';
        return;
      }

      listEl.innerHTML = notes.map(n => `
        <div class="stat-card" style="margin-bottom:12px; border-left: 4px solid var(--primary);">
          <div>
            <div style="font-weight:700; font-size:0.95rem;">${n.title}</div>
            <div style="font-size:0.85rem; color:var(--text-secondary); margin-top:2px;">${n.message}</div>
            <div style="font-size:0.75rem; color:var(--text-muted); margin-top:6px;">${new Date(n.created_at).toLocaleDateString()}</div>
          </div>
        </div>
      `).join('');

      // Mark read
      this.apiCall('/api/notifications/mark-read', 'POST').catch(() => {});
    } catch (err) {
      console.error('Failed to load notifications:', err);
    }
  }

  renderSettings() {
    const themeSelect = document.getElementById('settingsThemeSelect');
    if (themeSelect) themeSelect.value = localStorage.getItem('stenomaster_theme') || 'light';

    const modeSelect = document.getElementById('settingsTypingModeSelect');
    if (modeSelect) modeSelect.value = localStorage.getItem('stenomaster_typing_mode') || 'mangal';

    const speedSelect = document.getElementById('settingsAudioSpeedSelect');
    if (speedSelect) speedSelect.value = localStorage.getItem('stenomaster_audio_speed') || '1.0';
  }

  saveSettings(e) {
    e.preventDefault();
    const theme = document.getElementById('settingsThemeSelect').value;
    const mode = document.getElementById('settingsTypingModeSelect').value;
    const speed = document.getElementById('settingsAudioSpeedSelect').value;

    this.setTheme(theme);
    stenoTypingEngine.setTypingMode(mode);
    stenoAudioPlayer.setSpeed(speed);

    this.showToast('सेटिंग्स सुरक्षित कर ली गईं! ✅', 'success');
  }

  // -------------------------------------------------------------------------
  // Modals & Toast Utilities
  // -------------------------------------------------------------------------
  openModal(modalId) {
    if (modalId === 'loginModal') {
      this.showAuthGateway('student');
      return;
    }
    const modal = document.getElementById(modalId);
    if (modal) {
      modal.style.display = 'flex';
      modal.classList.add('active');
      document.body.style.overflow = 'hidden';
    } else {
      console.warn('Modal not found:', modalId);
    }
  }

  closeModal(modalId) {
    if (modalId === 'loginModal') {
      this.hideAuthGateway();
      return;
    }
    const modal = document.getElementById(modalId);
    if (modal) {
      modal.classList.remove('active');
      modal.style.display = 'none';
      document.body.style.overflow = '';
    }
  }

  togglePolicyAccordion(policyId) {
    const content = document.getElementById(policyId);
    if (!content) return;
    const isVisible = content.style.display === 'block';
    content.style.display = isVisible ? 'none' : 'block';
    const icon = document.getElementById(`${policyId}-icon`);
    if (icon) {
      icon.textContent = isVisible ? '▼' : '▲';
    }
    if (!isVisible) {
      setTimeout(() => {
        content.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      }, 50);
    }
  }

  showToast(message, type = 'info') {
    const container = document.getElementById('toastContainer');
    if (!container) return;

    const toast = document.createElement('div');
    toast.className = `toast ${type}`;
    const icon = type === 'success' ? '✅' : (type === 'error' ? '❌' : 'ℹ️');
    toast.innerHTML = `<span>${icon}</span> <span>${message}</span>`;
    container.appendChild(toast);

    setTimeout(() => {
      toast.style.opacity = '0';
      toast.style.transition = 'opacity 0.3s ease';
      setTimeout(() => toast.remove(), 300);
    }, 3500);
  }

  updateSpeedChips(clickedChip) {
    if (!clickedChip) return;
    document.querySelectorAll('.speed-selector-group .speed-chip').forEach(c => c.classList.remove('active'));
    clickedChip.classList.add('active');
  }

  // -----------------------------------------------------------------------
  // Exam Rules Tab Switching (UPSSSC / SSC)
  // -----------------------------------------------------------------------
  switchRulesTab(tab, clickedBtn) {
    // Toggle panel visibility
    const upssscPanel = document.getElementById('rules-upsssc');
    const sscPanel = document.getElementById('rules-ssc');
    if (upssscPanel) upssscPanel.style.display = tab === 'upsssc' ? 'block' : 'none';
    if (sscPanel) sscPanel.style.display = tab === 'ssc' ? 'block' : 'none';

    // Toggle button active states
    document.querySelectorAll('.rules-tab-btn').forEach(btn => btn.classList.remove('active'));
    if (clickedBtn) clickedBtn.classList.add('active');
  }

  // Accordion card open/close for rules page
  toggleRuleCard(headerEl) {
    if (!headerEl) return;
    const card = headerEl.closest('.rules-card');
    if (!card) return;
    const body = card.querySelector('.rules-card-body');
    const arrow = card.querySelector('.rules-arrow');
    if (!body) return;

    const isOpen = body.style.display !== 'none' && body.style.maxHeight !== '0px';
    if (isOpen) {
      body.style.display = 'none';
      if (arrow) arrow.textContent = '▾';
    } else {
      body.style.display = 'block';
      if (arrow) arrow.textContent = '▴';
    }
  }

  openRewardsModal() {
    const summary = this.userSummary || {};
    const stats = summary.stats || {};
    const achievements = summary.achievements || [];
    const points = stats.points !== undefined && stats.points !== null ? stats.points : 0;
    const streak = stats.streak_days || 0;

    // 1. Live Current Points
    const ptsEl = document.getElementById('rewardModalCurrentPoints');
    if (ptsEl) ptsEl.textContent = `${points} Pts`;

    // 2. Live Current Streak
    const stkEl = document.getElementById('rewardModalCurrentStreak');
    if (stkEl) stkEl.textContent = `${streak} दिन`;

    // 3. Player Level & Tier
    const tierEl = document.getElementById('rewardModalPlayerTier');
    if (tierEl) {
      if (points >= 500) {
        tierEl.textContent = '👑 Steno Master';
        tierEl.style.background = 'linear-gradient(135deg, #f59e0b, #d97706)';
      } else if (points >= 250) {
        tierEl.textContent = '⚔️ Steno Warrior';
        tierEl.style.background = 'linear-gradient(135deg, #8b5cf6, #ec4899)';
      } else if (points >= 100) {
        tierEl.textContent = '⭐ Steno Achiever';
        tierEl.style.background = 'linear-gradient(135deg, #3b82f6, #06b6d4)';
      } else {
        tierEl.textContent = '🌱 Steno Cadet';
        tierEl.style.background = 'linear-gradient(135deg, #10b981, #059669)';
      }
    }

    // 4. Badges Evaluation
    const totalPrac = stats.total_practices || 0;
    const bestWpm = stats.best_wpm || 0;
    const bestAcc = stats.best_accuracy || 0;

    const unlockedKeys = new Set(achievements.map(a => a.badge_key));
    if (totalPrac >= 1) unlockedKeys.add('first_practice');
    if (totalPrac >= 10) unlockedKeys.add('practice_10');
    if (totalPrac >= 50) unlockedKeys.add('practice_50');
    if (bestAcc >= 90) unlockedKeys.add('accuracy_90');
    if (bestAcc >= 95) unlockedKeys.add('accuracy_95');
    if (bestWpm >= 40) unlockedKeys.add('speed_40');
    if (bestWpm >= 50) unlockedKeys.add('speed_50');
    if (streak >= 7) unlockedKeys.add('streak_7');

    const allBadges = [
      { key: 'first_practice', icon: '🧭', name: 'प्रथम डिक्टेशन (First Practice)', desc: 'पहली डिक्टेशन सफलतापूर्वक पूर्ण की।' },
      { key: 'practice_10', icon: '🎯', name: '10 डिक्टेशन क्लब (10 Practices)', desc: '10 डिक्टेशन अभ्यास सफलतापूर्ण पूरे किए।' },
      { key: 'practice_50', icon: '🛡️', name: 'स्टेनो योद्धा (50 Practices)', desc: '50 डिक्टेशन अभ्यास पूर्ण किए।' },
      { key: 'accuracy_90', icon: '⭐', name: '90% सटीकता स्टार (90% Accuracy)', desc: 'डिक्टेशन में 90%+ शुद्धता प्राप्त की।' },
      { key: 'accuracy_95', icon: '🎖️', name: '95% सटीकता मास्टर (95% Accuracy)', desc: '95%+ आधिकारिक परीक्षा स्तरीय शुद्धता।' },
      { key: 'speed_40', icon: '⚡', name: '40 WPM गति पार (40 WPM Speed)', desc: '40 शब्द प्रति मिनट की स्टेनो गति पार की।' },
      { key: 'speed_50', icon: '📈', name: '50 WPM गति पार (50 WPM Speed)', desc: '50 शब्द प्रति मिनट की उच्च गति दर्ज की।' },
      { key: 'streak_7', icon: '🔥', name: '7-दिवसीय स्ट्रीक (7 Day Streak)', desc: 'लगातार 7 दिन नियमित अभ्यास किया।' }
    ];

    let unlockedCount = 0;
    const grid = document.getElementById('rewardBadgesShowcaseGrid');
    if (grid) {
      grid.innerHTML = allBadges.map(b => {
        const isUnlocked = unlockedKeys.has(b.key);
        if (isUnlocked) unlockedCount++;
        return `
          <div class="badge-achievement-card ${isUnlocked ? 'unlocked' : ''}">
            <div class="badge-icon-box">${b.icon}</div>
            <div class="badge-info-box">
              <div class="badge-title-row">
                <span class="badge-name">${b.name}</span>
                <span class="badge-status-tag ${isUnlocked ? 'tag-unlocked' : 'tag-locked'}">
                  ${isUnlocked ? '✓ UNLOCKED' : '🔒 LOCKED'}
                </span>
              </div>
              <div class="badge-desc">${b.desc}</div>
            </div>
          </div>
        `;
      }).join('');
    }

    const countEl = document.getElementById('rewardModalBadgesCount');
    if (countEl) countEl.textContent = `${unlockedCount} / ${allBadges.length}`;
    const progEl = document.getElementById('rewardModalUnlockProgress');
    if (progEl) progEl.textContent = `${unlockedCount} / ${allBadges.length} अनलॉक`;

    this.openModal('rewardsModal');
  }

  togglePracticeKeyboard() {
    if (this.isEnglishPassage(this.currentPassage)) return;
    const drawer = document.getElementById('practiceKeyboardDrawer');
    const btn = document.getElementById('togglePracticeKeyboardBtn');
    if (!drawer) return;
    const isCurrentlyOpen = drawer.style.display !== 'none';
    if (isCurrentlyOpen) {
      drawer.style.display = 'none';
      if (btn) {
        btn.className = 'btn-secondary';
        const isEnKb = (this.currentLang === 'en');
        btn.innerHTML = isEnKb ? '⌨️ Keyboard: OFF' : '⌨️ कीबोर्ड: बंद';
      }
      this.showToast('कीबोर्ड विजुअल छिपाया गया', 'info');
    } else {
      drawer.style.display = 'block';
      // Sync layout with current typing mode
      const curMode = (window.stenoTypingEngine && window.stenoTypingEngine.typingMode) || 'mangal';
      if (window.stenoKeyboardMap) {
        if (curMode === 'krutidev') {
          stenoKeyboardMap.currentLayout = 'krutidev';
        } else if (curMode === 'inscript') {
          stenoKeyboardMap.currentLayout = 'inscript';
        } else {
          stenoKeyboardMap.currentLayout = 'remington';
        }
        stenoKeyboardMap.renderPracticeDrawer();
      }
      if (btn) {
        btn.className = 'btn-primary';
        const isEnKb = (this.currentLang === 'en');
        btn.innerHTML = isEnKb ? '⌨️ Keyboard: ON' : '⌨️ कीबोर्ड: चालू';
      }
      this.showToast('कीबोर्ड विजुअल सक्रिय! टाइपिंग करते समय देखें', 'success');
    }
    const ta = document.getElementById('typingTextarea');
    if (ta && document.activeElement !== ta) {
      ta.focus();
    }
  }

  escapeHtml(str) {
    if (!str) return '';
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#039;');
  }


  // -------------------------------------------------------------------------
  // Self Practice / Custom Audio & Text Handlers (v6.8 - ai 03 Steno Engine)
  // -------------------------------------------------------------------------
  initSelfPractice() {
    this.selfAudioMode = this.selfAudioMode || 'ai';
    const voiceSel = document.getElementById('selfAiVoiceSelect');
    if (voiceSel && !voiceSel.value) {
      voiceSel.value = 'male';
    }
    this.switchSelfAudioMode(this.selfAudioMode);
    this.updateSelfTextStats();
    this.loadMyCustomClasses();
  }

  switchSelfAudioMode(mode) {
    this.selfAudioMode = mode;
    const aiBtn = document.getElementById('selfTabAiBtn');
    const uploadBtn = document.getElementById('selfTabUploadBtn');
    const silentBtn = document.getElementById('selfTabSilentBtn');

    const aiZone = document.getElementById('selfAiVoiceZone');
    const uploadZone = document.getElementById('selfAudioUploadZone');
    const uploadPreviewWrap = document.getElementById('selfAudioPreviewWrap');
    const silentNote = document.getElementById('selfSilentNote');

    if (aiBtn) aiBtn.className = mode === 'ai' ? 'btn-sm btn-primary' : 'btn-sm btn-secondary';
    if (uploadBtn) uploadBtn.className = mode === 'upload' ? 'btn-sm btn-primary' : 'btn-sm btn-secondary';
    if (silentBtn) silentBtn.className = mode === 'silent' ? 'btn-sm btn-primary' : 'btn-sm btn-secondary';

    if (aiZone) aiZone.style.display = mode === 'ai' ? 'block' : 'none';
    if (uploadZone) uploadZone.style.display = mode === 'upload' ? 'block' : 'none';
    if (uploadPreviewWrap) uploadPreviewWrap.style.display = (mode === 'upload' && this.selfAudioBlobUrl) ? 'block' : 'none';
    if (silentNote) silentNote.style.display = mode === 'silent' ? 'block' : 'none';
  }

  handleSelfAudioFile(input) {
    if (!input || !input.files || !input.files[0]) return;
    const file = input.files[0];
    this.selfAudioBlobUrl = URL.createObjectURL(file);
    this.selfAudioFileName = file.name;

    const nameEl = document.getElementById('selfAudioFileName');
    if (nameEl) nameEl.textContent = `✓ ${file.name} (${(file.size / 1024 / 1024).toFixed(2)} MB)`;

    const preview = document.getElementById('selfAudioPreview');
    const previewWrap = document.getElementById('selfAudioPreviewWrap');
    if (preview && previewWrap) {
      preview.src = this.selfAudioBlobUrl;
      previewWrap.style.display = 'block';
    }
    this.showToast(`ऑडियो लोड हुआ: ${file.name}`, 'success');
  }

  updateSelfTextStats() {
    const text = (document.getElementById('selfMasterText')?.value || '').trim();
    const words = text ? text.split(/\s+/).length : 0;
    const chars = text.length;

    const wordEl = document.getElementById('selfWordCount');
    const charEl = document.getElementById('selfCharCount');
    const estEl = document.getElementById('selfEstTime');

    if (wordEl) wordEl.textContent = words.toString();
    if (charEl) charEl.textContent = chars.toString();
    if (estEl) {
      const speed = parseInt(document.getElementById('selfTargetSpeed')?.value || '80', 10);
      const minutes = (words / speed).toFixed(1);
      estEl.textContent = `${minutes} मिनट (${speed} WPM)`;
    }
  }

  async pasteFromClipboardToSelf() {
    try {
      const text = await navigator.clipboard.readText();
      const ta = document.getElementById('selfMasterText');
      if (ta && text) {
        ta.value = text;
        this.updateSelfTextStats();
    this.loadMyCustomClasses();
        this.showToast('टेक्स्ट क्लिपबोर्ड से पेस्ट किया गया! 📋', 'success');
      }
    } catch (e) {
      this.showToast('क्लिपबोर्ड से ऑटो-पेस्ट की अनुमति नहीं मिली। कृपया मैन्युअल पेस्ट करें (Ctrl+V)', 'info');
    }
  }

  async handleSelfPhotoUpload(input) {
    if (!input || !input.files || !input.files[0]) return;
    const file = input.files[0];
    input.value = '';

    const progressBox = document.getElementById('selfOcrProgressBox');
    const statusText = document.getElementById('selfOcrStatusText');
    const percentText = document.getElementById('selfOcrPercentText');
    const progressBar = document.getElementById('selfOcrProgressBar');
    const photoBtn = document.getElementById('selfPhotoUploadBtn');

    if (progressBox) progressBox.style.display = 'block';
    if (photoBtn) photoBtn.disabled = true;

    try {
      this.showToast('📷 फोटो स्कैन की जा रही है, कृपया प्रतीक्षा करें...', 'info');

      if (!window.stenoOcr) {
        await new Promise((resolve, reject) => {
          const s = document.createElement('script');
          s.src = '/js/ocr_service.js?v=1.1';
          s.onload = resolve;
          s.onerror = () => reject(new Error('OCR स्क्रिप्ट लोड करने में त्रुटि'));
          document.head.appendChild(s);
        });
      }

      const result = await window.stenoOcr.extractText(file, ({ status, percent }) => {
        if (statusText) statusText.textContent = `🔍 ${status}`;
        if (percentText) percentText.textContent = `${percent}%`;
        if (progressBar) progressBar.style.width = `${percent}%`;
      });

      if (!result.text || result.text.length < 5) {
        this.showToast('फोटो में कोई स्पष्ट टेक्स्ट नहीं मिला। कृपया साफ एवं सीधी फोटो अपलोड करें।', 'warning');
        return;
      }

      const ta = document.getElementById('selfMasterText');
      if (ta) {
        if (ta.value.trim().length > 0) {
          ta.value = ta.value.trim() + '\n\n' + result.text;
        } else {
          ta.value = result.text;
        }
        this.updateSelfTextStats();
    this.loadMyCustomClasses();
        ta.focus();
      }

      this.showToast(`✓ फोटो से ${result.wordCount} शब्द सफलतापूर्वक निकाले गए! 🎉`, 'success');

      setTimeout(() => {
        if (progressBox) progressBox.style.display = 'none';
        if (progressBar) progressBar.style.width = '0%';
      }, 2500);

    } catch (err) {
      console.error('Photo OCR error:', err);
      this.showToast(`OCR स्कैन त्रुटि: ${err.message}`, 'danger');
      if (statusText) statusText.textContent = '❌ स्कैन विफल: ' + (err.message || 'त्रुटि');
    } finally {
      if (photoBtn) photoBtn.disabled = false;
    }
  }

  async generateSelfAiAudio() {
    const text = (document.getElementById('selfMasterText')?.value || '').trim();
    if (!text || text.split(/\s+/).length < 5) {
      this.showToast('कृपया पहले मूल डिक्टेशन आलेख (Master Passage) में कम से कम 5-10 शब्द लिखें या पेस्ट करें।', 'warning');
      const ta = document.getElementById('selfMasterText');
      if (ta) ta.focus();
      return null;
    }

    const speed = parseInt(document.getElementById('selfTargetSpeed')?.value || '80', 10);
    const voice = document.getElementById('selfAiVoiceSelect')?.value || 'male';
    const pauseMode = document.getElementById('selfAiPauseMode')?.value || 'exam';
    const addIntro = document.getElementById('selfAiIntroCheck')?.checked || false;

    const btn = document.getElementById('selfAiGenerateBtn');
    const btnIcon = document.getElementById('selfAiBtnIcon');
    const btnText = document.getElementById('selfAiBtnText');

    if (btn) btn.disabled = true;
    if (btnIcon) btnIcon.textContent = '⏳';
    if (btnText) btnText.textContent = 'AI स्टेनो ऑडियो तैयार हो रहा है...';

    this.showToast('🎙️ AI स्टेनो ऑडियो तैयार हो रहा है (1-1 शब्द रुक-रुक कर और सटीक WPM टाइमिंग के साथ)...', 'info');

    try {
      const res = await fetch('/api/practice/generate-ai-audio', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          ...(this.token ? { 'Authorization': `Bearer ${this.token}` } : {})
        },
        body: JSON.stringify({
          text: text,
          speed_wpm: speed,
          voice: voice,
          pause_mode: pauseMode,
          add_intro: addIntro,
          title: 'self_practice'
        })
      });

      const data = await res.json();
      if (!res.ok || !data.success) {
        throw new Error(data.error || 'AI ऑडियो जनरेट करने में विफलता');
      }

      this.selfGeneratedAudioUrl = data.audio_url;
      this.selfGeneratedDuration = data.duration_seconds;
      this.selfGeneratedText = text;
      this.selfGeneratedSpeed = speed;
      this.selfGeneratedVoice = voice;

      const previewWrap = document.getElementById('selfAiPreviewWrap');
      const audioPlayer = document.getElementById('selfAiAudioPlayer');
      const metaEl = document.getElementById('selfAiAudioMeta');

      if (previewWrap && audioPlayer) {
        audioPlayer.src = data.audio_url;
        if (metaEl) {
          const m = Math.floor(data.duration_seconds / 60);
          const s = data.duration_seconds % 60;
          metaEl.textContent = `${data.word_count} शब्द • ${m}m ${s}s • ${speed} WPM (${voice === 'female' ? 'महिला' : 'पुरुष'})`;
        }
        previewWrap.style.display = 'block';
      }

      this.showToast(`✓ AI स्टेनो ऑडियो तैयार! (${speed} WPM - ai 03 स्टाइल)`, 'success');
      return data.audio_url;
    } catch (err) {
      console.error('generateSelfAiAudio error:', err);
      this.showToast(`ऑडियो जनरेशन त्रुटि: ${err.message}`, 'danger');
      return null;
    } finally {
      if (btn) btn.disabled = false;
      if (btnIcon) btnIcon.textContent = '⚡';
      if (btnText) btnText.textContent = 'AI स्टेनो ऑडियो पुनः तैयार करें';
    }
  }

  async startCustomPractice() {
    const masterText = (document.getElementById('selfMasterText')?.value || '').trim();
    if (!masterText || masterText.split(/\s+/).length < 5) {
      this.showToast('कृपया कम से कम 5-10 शब्दों का मूल डिक्टेशन आलेख (Master Passage) पेस्ट करें।', 'warning');
      const ta = document.getElementById('selfMasterText');
      if (ta) ta.focus();
      return;
    }

    const words = masterText.split(/\s+/).length;
    const targetSpeed = parseInt(document.getElementById('selfTargetSpeed')?.value || '80', 10);
    const targetExam = document.getElementById('selfTargetExam')?.value || 'ssc_steno';
    const fontMode = document.getElementById('selfFontMode')?.value || 'mangal_unicode';
    const durationMinutes = parseInt(document.getElementById('selfDuration')?.value || '10', 10);

    let audioUrl = null;
    let actualDuration = durationMinutes > 0 ? durationMinutes * 60 : Math.max(300, Math.round((words / targetSpeed) * 60));

    if (this.selfAudioMode === 'ai') {
      const curVoice = document.getElementById('selfAiVoiceSelect')?.value || 'male';
      const needsRegen = !this.selfGeneratedAudioUrl || 
                         this.selfGeneratedText !== masterText || 
                         this.selfGeneratedSpeed !== targetSpeed ||
                         this.selfGeneratedVoice !== curVoice;

      if (needsRegen) {
        const genUrl = await this.generateSelfAiAudio();
        if (!genUrl) {
          return;
        }
      }
      audioUrl = this.selfGeneratedAudioUrl;
      if (this.selfGeneratedDuration) {
        actualDuration = this.selfGeneratedDuration;
      }
    } else if (this.selfAudioMode === 'upload') {
      if (!this.selfAudioBlobUrl) {
        this.showToast('कृपया एक ऑडियो फ़ाइल चुनें अथवा "केवल टाइपिंग (साइलेंट)" मोड चुनें।', 'warning');
        return;
      }
      audioUrl = this.selfAudioBlobUrl;
    } else {
      // silent mode
      audioUrl = null;
    }

    const isEn = /[a-zA-Z]{5,}/.test(masterText);
    const customPassage = {
      id: 999999,
      is_custom: true,
      title: isEn ? 'Custom Dictation (Self Practice)' : 'कस्टम डिक्टेशन (Self Practice)',
      category_name: 'Self Practice',
      language: isEn ? 'english' : 'hindi',
      difficulty: 'medium',
      target_wpm: targetSpeed,
      speed_wpm: targetSpeed,
      duration_seconds: actualDuration,
      official_text: masterText,
      official_mangal_text: masterText,
      official_kruti_dev_text: masterText,
      audio_url: audioUrl,
      exam_rule: targetExam,
      typing_system: isEn ? 'mangal_unicode' : fontMode,
      is_free_tier: true,
      is_premium: false
    };

    try {
      sessionStorage.setItem('stenomaster_custom_passage', JSON.stringify(customPassage));
    } catch(e) {}

    this.currentExamRule = targetExam;
    this.openPractice(999999, fontMode, customPassage);
    this.showToast(`सेल्फ प्रैक्टिस शुरू! (${fontMode === 'kruti_dev_010' ? 'कृति देव 010' : 'मंगल यूनिकोड'} | ${targetSpeed} WPM)`, 'success');
  }


  // -------------------------------------------------------------------------
  // Horizontal Category Cards & Classes View (Screenshot 1 & 2 Style)
  // -------------------------------------------------------------------------
  // -------------------------------------------------------------------------
  // Horizontal Category Cards & Classes View (Screenshot 1 & 2 Style)
  // -------------------------------------------------------------------------
  getCategoryIconDisplay(icon, slug, name) {
    const iconMap = {
      'feather': '🪶',
      'scale': '⚖️',
      'book-open': '📖',
      'book': '📚',
      'award': '🏆',
      'shield': '🛡️',
      'mic': '🎙️',
      'landmark': '🏛️',
      'file-text': '📄',
      'briefcase': '💼',
      'star': '⭐',
      'scroll': '📜'
    };
    if (icon && iconMap[String(icon).toLowerCase()]) return iconMap[String(icon).toLowerCase()];
    if (icon && !/^[a-zA-Z0-9_-]+$/.test(String(icon).trim())) return String(icon).trim();

    const str = `${slug || ''} ${name || ''}`.toLowerCase();
    if (str.includes('kailash')) return '🏛️';
    if (str.includes('ramdhari') || str.includes('dinkar')) return '🪶';
    if (str.includes('vidhik') || str.includes('court') || str.includes('legal') || str.includes('nyay') || str.includes('scale')) return '⚖️';
    if (str.includes('samvidhan') || str.includes('constitution') || str.includes('sansad') || str.includes('landmark')) return '🏛️';
    if (str.includes('editorial') || str.includes('sampadkiya') || str.includes('patrika')) return '📰';
    if (str.includes('ssc') || str.includes('upsssc') || str.includes('award')) return '🏆';
    return '📘';
  }

  getCategoryTheme(cat, isUnlocked) {
    const str = `${cat.slug || ''} ${cat.name || ''}`.toLowerCase();
    let accent = '#2563eb';
    let emblemBg = '#eff6ff';
    let emblemBorder = '#bfdbfe';

    if (str.includes('khand_2') || str.includes('खंड - 2') || str.includes('खंड 2')) {
      accent = '#059669';
      emblemBg = '#ecfdf5';
      emblemBorder = '#a7f3d0';
    } else if (str.includes('kailash')) {
      accent = '#4f46e5';
      emblemBg = '#eef2ff';
      emblemBorder = '#c7d2fe';
    } else if (str.includes('anand') || str.includes('आनंद') || str.includes('editorial') || str.includes('sampadkiya')) {
      accent = '#d97706';
      emblemBg = '#fffbeb';
      emblemBorder = '#fde68a';
    } else if (str.includes('court') || str.includes('vidhik') || str.includes('legal') || str.includes('न्यायालय')) {
      accent = '#7c3aed';
      emblemBg = '#faf5ff';
      emblemBorder = '#e9d5ff';
    } else {
      accent = '#2563eb';
      emblemBg = '#eff6ff';
      emblemBorder = '#bfdbfe';
    }

    return {
      accentColor: accent,
      borderColor: '#dbe4ef',
      bgGradient: '#ffffff',
      boxShadow: '0 8px 24px -4px rgba(30, 64, 175, 0.08), 0 2px 6px -1px rgba(0, 0, 0, 0.03)',
      emblemBg: emblemBg,
      emblemBorder: emblemBorder
    };
  }

  prefetchCategoryDetail(categoryId) {
    if (!categoryId) return;
    const cId = parseInt(categoryId, 10);
    // Always purge cached detail for Kailash Chandra so the fresh 24 volumes directory displays
    if (cId === 132 || (cId >= 133 && cId <= 156)) {
      try { sessionStorage.removeItem('stenomaster_cat_detail_' + cId); } catch(e){}
      if (this._categoryDetailCache) this._categoryDetailCache.delete(cId);
    }
    if (!this._categoryDetailCache) this._categoryDetailCache = new Map();
    if (this._categoryDetailCache.has(cId)) return;
    this.apiCall(`/api/categories/detail?id=${cId}`).then(res => {
      if (res && res.category) {
        this._categoryDetailCache.set(cId, res);
      }
    }).catch(() => {});
  }

  renderHorizontalCategories() {
    try {
      const homeContainer = document.getElementById('homeCategoriesList');
      const classesContainer = document.getElementById('classesCategoriesList');
      if (!homeContainer && !classesContainer) return;

      const cats = this.categories || [];
      if (!cats.length) {
        const skeleton = `
          <div class="stat-card" style="padding:18px; border-radius:16px; opacity:0.6; display:flex; align-items:center; gap:16px; margin-bottom:12px;">
            <div style="width:58px; height:58px; border-radius:16px; background:var(--border);"></div>
            <div style="flex:1;">
              <div style="height:20px; width:45%; background:var(--border); border-radius:4px; margin-bottom:8px;"></div>
              <div style="height:15px; width:65%; background:var(--border); border-radius:4px;"></div>
            </div>
          </div>
        `;
        if (homeContainer) homeContainer.innerHTML = skeleton;
        if (classesContainer) classesContainer.innerHTML = skeleton;
        return;
      }

      // Show all genuine top-level categories (child categories like the 24 volumes are viewed inside parent)
      const displayCats = cats.filter(c => {
        if (c.parent_id) return false;
        const slug = String(c.slug || '').toLowerCase();
        if (slug.startsWith('audit-cat-') && (!c.passage_count || c.passage_count === 0)) return false;
        return true;
      });

      const isEn = this.currentLang === 'en';
      const buildCatCard = (cat) => {
        const userUnlockedIds = (this.user && (this.user.unlocked_category_ids || this.user.unlocked_categories)) || [];
        const hasFullAccess = Boolean(this.user && (this.user.role === 'admin' || this.user.subscription_status === 'active' || this.user.is_free_access));
        const isCatDirectlyUnlocked = Array.isArray(userUnlockedIds) && userUnlockedIds.map(Number).includes(Number(cat.id));
        const isUnlocked = Boolean(hasFullAccess || isCatDirectlyUnlocked || cat.is_unlocked || cat.price === 0);
        const price = (cat.price !== undefined && cat.price !== null) ? cat.price : 49;
        const iconDisplay = this.getCategoryIconDisplay(cat.icon, cat.slug, cat.name);
        const passageCount = parseInt(cat.passage_count || 0, 10);
        const freeCount = parseInt(cat.free_count !== undefined && cat.free_count !== null ? cat.free_count : (passageCount > 0 ? 1 : 0), 10);
        const theme = this.getCategoryTheme(cat, isUnlocked);

        return `
          <div class="category-series-card" onmouseenter="stenoApp.prefetchCategoryDetail(${cat.id})" ontouchstart="stenoApp.prefetchCategoryDetail(${cat.id})" onclick="stenoApp.openCategoryDetail(${cat.id})" style="background:${theme.bgGradient}; border:1.5px solid ${theme.borderColor}; border-radius:18px; padding:18px 22px; display:flex; align-items:center; justify-content:space-between; gap:18px; cursor:pointer; transition:all 0.25s cubic-bezier(0.16, 1, 0.3, 1); margin-bottom:14px; box-shadow:${theme.boxShadow}; position:relative; overflow:hidden;">
            <!-- Left Accent Strip -->
            <div style="position:absolute; top:0; left:0; width:5px; height:100%; background:${theme.accentColor};"></div>

            <!-- LEFT SECTION: Emblem Avatar + Title & Badges -->
            <div class="cat-left-section" style="display:flex; align-items:center; gap:16px;">
              <div style="width:60px; height:60px; min-width:60px; border-radius:16px; background:${theme.emblemBg}; border:1.5px solid ${theme.emblemBorder}; display:flex; align-items:center; justify-content:center; font-size:2rem; flex-shrink:0; box-shadow:0 3px 10px rgba(0,0,0,0.05);">
                ${iconDisplay}
              </div>
              <div>
                <div style="display:flex; align-items:center; gap:8px; flex-wrap:wrap; margin-bottom:4px;">
                  <h4 class="notranslate skiptranslate" translate="no" lang="hi" style="margin:0; font-size:1.18rem; font-weight:800; color:var(--text-main); line-height:1.35;"><hindi-root text="${this.escapeHtml(cat.name)}"></hindi-root></h4>
                  ${isUnlocked 
                    ? `<span class="badge" style="background:#10b981; color:#fff; font-size:0.75rem; font-weight:800; padding:4px 10px; border-radius:6px;">✓ ${isEn ? 'UNLOCKED' : 'अनलॉक्ड'}</span>` 
                    : `<span class="badge badge-paid" onclick="event.stopPropagation(); stenoApp.openCategoryDetail(${cat.id})" style="background:linear-gradient(135deg, #0284c7, #2563eb); color:#fff; font-weight:800; font-size:0.78rem; padding:4px 11px; border-radius:8px; box-shadow:0 2px 8px rgba(2,132,199,0.3); cursor:pointer; display:inline-flex; align-items:center; gap:5px;" title="${isEn ? 'Click to view classes & free demo' : 'कक्षाएं एवं फ्री डेमो देखने के लिए क्लिक करें'}">🎁 ${freeCount > 0 ? (isEn ? `${freeCount} Free Demos` : `${freeCount} फ्री डेमो`) : ''} • ₹${price} <span style="font-size:0.72rem; text-decoration:underline; opacity:0.95;">(${isEn ? 'View ➔' : 'देखें ➔'})</span></span>`
                  }
                </div>
                <div style="font-size:0.86rem; color:var(--text-muted); display:flex; align-items:center; gap:10px; flex-wrap:wrap; margin-top:3px;">
                  <span style="font-weight:700; color:var(--text-main);">📊 <strong>${passageCount}</strong> ${isEn ? 'Total Tests' : 'कुल टेस्ट'}</span>
                  <span style="color:var(--border);">•</span>
                  <span style="color:#059669; font-weight:800;">🎁 <strong>${freeCount}</strong> ${isEn ? 'Free Demo Tests' : 'फ्री डेमो टेस्ट'}</span>
                </div>
              </div>
            </div>

            <!-- MIDDLE SECTION: Rich Specifications & Feature Highlights (Filling the empty space!) -->
            <div class="cat-middle-specs" style="display:flex; flex-direction:column; gap:6px;">
              <div style="display:flex; gap:8px; flex-wrap:wrap; align-items:center;">
                <span style="background:rgba(2,132,199,0.1); color:#0284c7; border:1px solid rgba(2,132,199,0.25); font-weight:800; font-size:0.8rem; padding:4px 10px; border-radius:8px; display:inline-flex; align-items:center; gap:4px;">
                  ⚡ ${(String(cat.slug||'') === 'hindi-100wpm-special') ? '100 WPM (मानक ऑडियो)' : (Number(cat.id) === 130 || Number(cat.id) === 131) ? '90 WPM (मानक ऑडियो)' : (Number(cat.id) === 132 || String(cat.slug||'').includes('kailash')) ? '80 - 100 WPM (English)' : '80 - 100 WPM'}
                </span>
                <span style="background:rgba(99,102,241,0.1); color:#4f46e5; border:1px solid rgba(99,102,241,0.25); font-weight:800; font-size:0.8rem; padding:4px 10px; border-radius:8px; display:inline-flex; align-items:center; gap:4px;">
                  📝 ${(Number(cat.id) === 132 || String(cat.slug||'').includes('kailash')) ? (isEn ? '800 words • 24 Volumes' : '800 शब्द • 24 वॉल्यूम') : (String(cat.slug||'') === 'hindi-100wpm-special' ? '350-400 शब्द • 100 WPM' : (Number(cat.id) === 126 || Number(cat.id) === 129 ? '400 शब्द' : (Number(cat.id) === 130 ? '800 शब्द' : (Number(cat.id) === 131 ? '800-1000 शब्द' : '400 शब्द'))))}
                </span>
                <span style="background:rgba(16,185,129,0.1); color:#059669; border:1px solid rgba(16,185,129,0.25); font-weight:800; font-size:0.8rem; padding:4px 10px; border-radius:8px; display:inline-flex; align-items:center; gap:4px;">
                  🎙️ ${isEn ? 'Audio + Steno Notes' : 'ऑडियो + आउटलाइन'}
                </span>
              </div>
              <div style="font-size:0.82rem; color:var(--text-muted); font-weight:600; display:flex; align-items:center; gap:6px; flex-wrap:wrap; line-height:1.4;">
                <span>⌨️ ${isEn ? 'Mangal & Kruti Dev 010' : 'मंगल (रेमिंगटन गेल/CBI) एवं कृति देव 010'}</span>
                <span>•</span>
                <span>${isEn ? 'Instant AI Evaluation' : 'तुरंत AI मूल्यांकन'}</span>
              </div>
            </div>

            <!-- RIGHT SECTION: Action / Unlock Button -->
            <div class="cat-action-section" style="display:flex; align-items:center; justify-content:flex-end; gap:8px;">
              ${(isUnlocked || price === 0)
                ? `<button type="button" class="btn-primary" style="padding:10px 22px; font-size:0.92rem; font-weight:800; border-radius:12px; background:linear-gradient(135deg, #0284c7, #2563eb); border:none; box-shadow:0 4px 14px rgba(2,132,199,0.35); display:inline-flex; align-items:center; gap:6px; cursor:pointer;" onclick="event.stopPropagation(); stenoApp.openCategoryDetail(${cat.id})">
                    <span>🎯 ${isEn ? 'Practice Now' : 'अभ्यास करें'}</span> <span style="font-size:1.1rem; line-height:1;">➔</span>
                  </button>`
                : `<div style="display:flex; align-items:center; gap:8px; flex-wrap:wrap; justify-content:flex-end;">
                    ${freeCount > 0 ? `
                      <button type="button" class="btn-primary" style="padding:9px 18px; font-size:0.88rem; font-weight:800; border-radius:12px; background:linear-gradient(135deg, #0284c7, #2563eb); border:none; box-shadow:0 4px 14px rgba(2,132,199,0.35); display:inline-flex; align-items:center; gap:6px; cursor:pointer;" onclick="event.stopPropagation(); stenoApp.openCategoryDetail(${cat.id})" title="${isEn ? 'Start free demo tests' : 'फ्री डेमो टेस्ट शुरू करें'}">
                        <span>🎁 ${isEn ? `Free Demo (${freeCount})` : `फ्री डेमो (${freeCount})`}</span> <span style="font-size:1.05rem; line-height:1;">➔</span>
                      </button>
                    ` : ''}
                    <button type="button" class="btn-secondary" style="padding:8px 15px; font-size:0.84rem; font-weight:800; border-radius:12px; background:rgba(16,185,129,0.08); color:#059669; border:1.5px solid #10b981; display:inline-flex; align-items:center; gap:5px; cursor:pointer; transition:all 0.15s ease;" onclick="event.stopPropagation(); stenoApp.openMultiCategoryCheckout(${cat.id})" title="${isEn ? `Unlock all ${passageCount} classes for ₹${price}` : `सभी ${passageCount} कक्षाएं ₹${price} में अनलॉक करें`}">
                      <span>⚡ ${isEn ? `Unlock ₹${price}` : `₹${price} में खरीदें`}</span>
                    </button>
                  </div>`
              }
            </div>
          </div>
        `;
      };
      const homeCatsOnly = displayCats.filter(c => String(c.slug || '') !== 'hindi-100wpm-special');
      const homeHtml = homeCatsOnly.map(buildCatCard).join('');
      const html = displayCats.map(buildCatCard).join('');

      if (homeContainer) homeContainer.innerHTML = homeHtml;
      if (classesContainer) {
        classesContainer.innerHTML = html;
        if (this.activeClassesSpeedFilter) {
          this.filterClassesBySpeed(this.activeClassesSpeedFilter);
        } else if (typeof this.syncSpeedChipsUI === 'function') {
          this.syncSpeedChipsUI(0);
        }
      }
    } catch (err) {
      console.error('Error in renderHorizontalCategories:', err);
    }
  }

  async openCategoryDetail(categoryId) {
    this.closeSidebar();
    if (this.activeView && this.activeView !== 'category-detail') {
      this.categoryOrigin = this.activeView;
    }

    // Defensive fallback: If categoryId is undefined/null or NaN, fallback to Khand 1 (126)
    if (!categoryId || isNaN(parseInt(categoryId, 10))) {
      const firstCat = (this.categories && this.categories[0]) ? this.categories[0].id : 126;
      categoryId = firstCat;
    }
    const cIdInt = parseInt(categoryId, 10);
    this.currentCategoryId = cIdInt;
    this.navigate('category-detail', { id: cIdInt });

    const titleEl = document.getElementById('catDetailTitle');
    const nameEl = document.getElementById('catDetailName');
    const iconEl = document.getElementById('catDetailIcon');
    const subEl = document.getElementById('catDetailSub');
    const badgeEl = document.getElementById('catDetailAccessBadge');
    const listEl = document.getElementById('catDetailPassagesList');
    const stickyBar = document.getElementById('catDetailStickyBar');
    const stickyPrice = document.getElementById('catStickyPrice');

    if (!this._categoryDetailCache) this._categoryDetailCache = new Map();
    let cached = this._categoryDetailCache.get(cIdInt);
    if (!cached) {
      try {
        const stored = sessionStorage.getItem('stenomaster_cat_detail_' + cIdInt);
        if (stored) {
          const parsed = JSON.parse(stored);
          // Only use cache if it actually contains passages
          if (parsed && Array.isArray(parsed.passages) && parsed.passages.length > 0) {
            cached = parsed;
            this._categoryDetailCache.set(cIdInt, cached);
          } else {
            sessionStorage.removeItem('stenomaster_cat_detail_' + cIdInt);
          }
        }
      } catch (e) {}
    }

    const isEn = this.currentLang === 'en';
    const fAll = document.getElementById('catFilterAll');
    if (fAll) fAll.textContent = isEn ? 'All Classes' : 'सभी कक्षाएं (All)';
    const fFree = document.getElementById('catFilterFree');
    if (fFree) fFree.textContent = isEn ? '🎁 Free Demo' : '🎁 फ्री डेमो (Free Demo)';

    // 0ms Instant Header Hydration from categories in memory
    const catMeta = (this.categories || []).find(c => c.id === cIdInt || String(c.id) === String(categoryId));
    if (catMeta) {
      if (nameEl) {
        nameEl.innerHTML = '<hindi-root text="' + this.escapeHtml(catMeta.name || 'डिक्टेशन टेस्ट सीरीज') + '"></hindi-root>';
        nameEl.classList.add('notranslate', 'skiptranslate');
        nameEl.setAttribute('translate', 'no');
        nameEl.setAttribute('lang', 'hi');
      }
      if (iconEl) iconEl.textContent = catMeta.icon_emoji || '📘';
      if (subEl) {
        const isAnand1 = (cIdInt === 130);
        const isAnand2 = (cIdInt === 131);
        const isRamdhari = (cIdInt === 126 || cIdInt === 129);
        const isKailash = (cIdInt === 132 || String(catMeta.slug || '').includes('kailash'));
        let wordsTag = isKailash ? (isEn ? '800 words • 24 Volumes' : '800 शब्द • 24 वॉल्यूम') : (isAnand1 ? '800 शब्द प्रति डिक्टेशन' : (isAnand2 ? '800-1000 शब्द प्रति डिक्टेशन' : (isRamdhari ? '400 शब्द प्रति डिक्टेशन' : '400 शब्द प्रति डिक्टेशन')));
        let speedTag = isKailash ? (isEn ? '80-100 WPM (English Shorthand)' : '80-100 WPM (इंग्लिश आशुलिपि)') : ((isAnand1 || isAnand2) ? '90 WPM (मानक ऑडियो)' : '80-100 WPM • ऑडियो सहित');
        subEl.textContent = isEn 
          ? `Total ${catMeta.passage_count || 17} Dictations • ${wordsTag} • ${speedTag}`
          : `कुल ${catMeta.passage_count || 17} डिक्टेशन्स • ${wordsTag} • ${speedTag}`;
      }
    }

    // 0ms Instant Passages Hydration from allPassages in memory + recent test results
    if (!cached && catMeta && cIdInt !== 132 && !String(catMeta.slug || '').startsWith('kailash-chandra')) {
      const userUnlocked = (this.user && (this.user.unlocked_category_ids || this.user.unlocked_categories)) || [];
      const hasFullAccess = Boolean(this.user && (this.user.role === 'admin' || this.user.subscription_status === 'active' || this.user.is_free_access));
      const isCatDirect = Array.isArray(userUnlocked) && userUnlocked.map(Number).includes(cIdInt);
      const isUnlocked = Boolean(hasFullAccess || isCatDirect || catMeta.is_unlocked || catMeta.price === 0);

      const localPassages = (this.allPassages || []).filter(p => Number(p.category_id) === cIdInt || String(p.category_id) === String(categoryId));
      if (localPassages.length > 0) {
        cached = {
          category: {
            ...catMeta,
            is_unlocked: isUnlocked
          },
          passages: localPassages.map((p, idx) => ({
            ...p,
            is_accessible: isUnlocked || (idx < 2),
            user_result: p.user_result || (this.getRecentPassageResult ? this.getRecentPassageResult(p.id) : null)
          }))
        };
        this._categoryDetailCache.set(cIdInt, cached);
      }
    }

    const applyDetailData = (res) => {
      const cat = res.category || {};
      const userUnlocked = (this.user && (this.user.unlocked_category_ids || this.user.unlocked_categories)) || [];
      const hasFullAccess = Boolean(this.user && (this.user.role === 'admin' || this.user.subscription_status === 'active' || this.user.is_free_access));
      const isCatDirect = Array.isArray(userUnlocked) && userUnlocked.map(Number).includes(cIdInt);
      const isUnlocked = Boolean(hasFullAccess || isCatDirect || cat.is_unlocked || cat.price === 0);

      cat.is_unlocked = isUnlocked;
      this.currentCategoryData = cat;
      this.currentCategoryPassages = (res.passages || []).map((p, idx) => {
        const uRes = p.user_result || (this.getRecentPassageResult ? this.getRecentPassageResult(p.id) : null);
        if (p.user_result && this.saveRecentPassageResult) {
          this.saveRecentPassageResult(p.id, p.user_result);
        }
        return {
          ...p,
          is_accessible: isUnlocked || (idx < 2),
          user_result: uRes
        };
      });

      try {
        sessionStorage.setItem('stenomaster_cat_detail_' + cIdInt, JSON.stringify({
          category: cat,
          passages: this.currentCategoryPassages
        }));
      } catch (e) {}

      if (nameEl) {
        nameEl.innerHTML = '<hindi-root text="' + this.escapeHtml(cat.name || 'डिक्टेशन टेस्ट सीरीज') + '"></hindi-root>';
        nameEl.classList.add('notranslate', 'skiptranslate');
        nameEl.setAttribute('translate', 'no');
        nameEl.setAttribute('lang', 'hi');
      }
      if (iconEl) iconEl.textContent = cat.icon_emoji || '📘';
      if (subEl) {
        const isAnand1 = (cIdInt === 130);
        const isAnand2 = (cIdInt === 131);
        const isRamdhari = (cIdInt === 126 || cIdInt === 129);
        const wordsTag = isAnand1 ? '800 शब्द प्रति डिक्टेशन' : (isAnand2 ? '800-1000 शब्द प्रति डिक्टेशन' : (isRamdhari ? '400 शब्द प्रति डिक्टेशन' : '400 शब्द प्रति डिक्टेशन'));
        const speedTag = (isAnand1 || isAnand2) ? '90 WPM (मानक ऑडियो)' : '80-100 WPM • ऑडियो सहित';
        subEl.textContent = isEn 
          ? `Total ${this.currentCategoryPassages.length} Dictations • ${wordsTag} • ${speedTag}`
          : `कुल ${this.currentCategoryPassages.length} डिक्टेशन्स • ${wordsTag} • ${speedTag}`;
      }

      if (badgeEl) {
        badgeEl.innerHTML = isUnlocked
          ? `<span class="badge badge-success" style="font-size:0.78rem; padding:5px 12px; font-weight:800;">${isEn ? '🟢 FULLY UNLOCKED' : '🟢 पूर्ण अनलॉक्ड'}</span>`
          : `<div style="display:flex; align-items:center; gap:8px; flex-wrap:wrap;">
              <span class="badge" style="background:#ecfdf5; color:#065f46; font-weight:800; font-size:0.8rem; padding:6px 12px; border-radius:8px; border:1px solid #a7f3d0;">
                🎁 2 फ्री डेमो अनलॉक्ड
              </span>
              <button type="button" class="btn-primary" onclick="stenoApp.openMultiCategoryCheckout(${cat.id})" style="font-size:0.82rem; padding:7px 16px; font-weight:800; background:linear-gradient(135deg, #10b981, #059669); border:none; border-radius:10px; box-shadow:0 3px 10px rgba(16,185,129,0.3); cursor:pointer;">
                ⚡ ${isEn ? `Unlock All (${cat.passage_count || 150} Classes) for ₹${cat.price || 49} ➔` : `सभी 150 कक्षाएं ₹${cat.price || 49} में अनलॉक करें ➔`}
              </button>
            </div>`;
      }

      if (stickyBar) {
        if (!isUnlocked) {
          stickyBar.style.display = 'block';
          const stickySubText = document.getElementById('catStickySub');
          if (stickySubText) stickySubText.textContent = isEn ? '🎁 Class 1 & 2 are 100% Free Demos! Unlock all remaining classes:' : '🎁 क्लास 1 व 2 बिल्कुल फ्री डेमो हैं! बाकी सभी 148 कक्षाएं अनलॉक करें:';
          if (stickyPrice) stickyPrice.textContent = `₹${cat.price || 49} (${isEn ? 'Full Access' : 'एकमुश्त / Full Access'})`;
          const enrollBtn = document.getElementById('catStickyEnrollBtn');
          if (enrollBtn) enrollBtn.textContent = isEn ? '⚡ Unlock All Classes →' : '⚡ पूरी श्रेणी अनलॉक करें (₹49) →';
        } else {
          stickyBar.style.display = 'none';
        }
      }

      // Render Subcategories / Volume Selector if present
      const subcats = res.subcategories || (cat && cat.subcategories) || [];
      const subWrap = document.getElementById('catDetailSubcategoriesWrap');
      const listEl = document.getElementById('catDetailPassagesList');
      const filterBar = document.querySelector('.cat-filter-btn')?.parentElement;
      const pdfWrap = document.getElementById('volumePdfBannerWrap');

      if (subWrap) {
        if (subcats && subcats.length > 0) {
          subWrap.classList.remove('is-hidden-dir');
          subWrap.style.display = 'block';
          this.subcategoriesCache = subcats;
          this.renderKcVolumesDirectory(subcats);

          // If viewing the parent category (ID 132 or slug includes 'kailash'), show 24 Volumes Directory first
          if (cIdInt === 132 || String(catMeta?.slug || '').startsWith('kailash-chandra')) {
            this.showKcVolumesDirectory();
          } else {
            const sIdx = subcats.findIndex(s => s.id === cIdInt);
            const vNum = sIdx !== -1 ? sIdx + 1 : 1;
            this.openKcVolume(cIdInt, vNum);
          }
        } else {
          subWrap.classList.add('is-hidden-dir');
          subWrap.style.display = 'none';
          subWrap.innerHTML = '';
          if (listEl) {
            listEl.classList.remove('is-hidden-dir');
            listEl.style.removeProperty('display');
          }
          if (filterBar) filterBar.style.display = 'flex';
          this.renderCategoryPassagesList(this.currentCategoryPassages);
        }
      }
    };

    const isKcDirectoryView = (cIdInt === 132 || String(catMeta?.slug || '').startsWith('kailash-chandra'));
    if (isKcDirectoryView && listEl) {
      listEl.classList.add('is-hidden-dir');
      listEl.style.setProperty('display', 'none', 'important');
      listEl.innerHTML = '';
    }

    // 0ms Instant Hydration if already prefetched, visited, or reconstructed from memory
    if (cached) {
      applyDetailData(cached);
    } else if (listEl && !isKcDirectoryView) {
      listEl.classList.remove('is-hidden-dir');
      listEl.style.removeProperty('display');
      listEl.innerHTML = `
        <div style="display:flex; flex-direction:column; gap:12px; margin-top:8px;">
          ${[1, 2, 3, 4].map(() => `
            <div style="background:var(--bg-card); border:1.5px solid var(--border); border-radius:14px; padding:18px; display:flex; justify-content:space-between; align-items:center; opacity:0.65;">
              <div style="width:65%;">
                <div style="height:16px; width:70%; background:var(--bg-subtle); border-radius:6px; margin-bottom:10px;"></div>
                <div style="height:12px; width:45%; background:var(--bg-subtle); border-radius:4px;"></div>
              </div>
              <div style="height:34px; width:110px; background:var(--bg-subtle); border-radius:20px;"></div>
            </div>
          `).join('')}
        </div>
      `;
    }

    try {
      const res = await this.apiCall(`/api/categories/detail?id=${cIdInt}`);
      if (res && res.category) {
        this._categoryDetailCache.set(cIdInt, res);
        if (this.currentCategoryId === cIdInt) {
          applyDetailData(res);
        }
      } else {
        throw new Error('श्रेणी डेटा लोड नहीं हो सका');
      }
    } catch (err) {
      if (!cached && listEl) {
        listEl.innerHTML = `
          <div style="text-align:center; padding:30px 20px; background:rgba(239,68,68,0.04); border-radius:12px; border:1px dashed rgba(239,68,68,0.25); margin-top:10px;">
            <div style="font-size:1.8rem; margin-bottom:8px;">⚠️</div>
            <div style="color:var(--accent-red); font-weight:700; font-size:0.95rem; margin-bottom:6px;">त्रुटि: ${this.escapeHtml(err.message || 'Server request failed')}</div>
            <div style="font-size:0.8rem; color:var(--text-muted); margin-bottom:14px;">सर्वर या इंटरनेट में क्षणिक देरी हुई। कृपया दोबारा प्रयास करें।</div>
            <button type="button" class="btn-primary" onclick="stenoApp.openCategoryDetail(${cIdInt})" style="padding:7px 20px; font-size:0.85rem; font-weight:800; border-radius:10px; cursor:pointer;">🔄 पुनः लोड करें (Retry)</button>
          </div>
        `;
      }
    }
  }

  backFromCategoryDetail() {
    const stickyBar = document.getElementById('catDetailStickyBar');
    if (stickyBar) stickyBar.style.display = 'none';
    this.goBack();
  }


  renderKcVolumesDirectory(subcats) {
    const subWrap = document.getElementById('catDetailSubcategoriesWrap');
    if (!subWrap) return;

    const isEn = this.currentLang === 'en' || (this.currentCategoryData && this.currentCategoryData.language === 'english') || (this.currentCategory && String(this.currentCategory.slug || '').includes('kailash'));

    subWrap.innerHTML = `
      <div style="margin-bottom:20px;">
        <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:12px; margin-bottom:16px;">
          <div style="font-size:1.15rem; font-weight:800; color:var(--text-main); display:flex; align-items:center; gap:8px;">
            <span>📚</span>
            <span>${isEn ? 'Select Volume (24 Volumes Directory)' : 'वॉल्यूम चुनें (कुल 24 वॉल्यूम)'}</span>
            <span style="font-size:0.76rem; font-weight:700; padding:3px 10px; border-radius:20px; background:rgba(37,99,235,0.12); color:#2563eb; border:1px solid rgba(37,99,235,0.25);">
              ${subcats.length} ${isEn ? 'Volumes' : 'वॉल्यूम'} • 528 ${isEn ? 'Dictations' : 'डिक्टेशन्स'}
            </span>
          </div>
          <div>
            <input type="text" class="search-box" oninput="stenoApp.filterKcVolumes(this.value)" placeholder="${isEn ? '🔍 Search Volume (e.g. Vol 1, 2)...' : '🔍 सर्च वॉल्यूम (उदा. Vol 1)...'}" style="padding:8px 14px; border-radius:10px; border:1.5px solid var(--border); background:var(--bg-card); color:var(--text-main); font-size:0.82rem; width:250px; outline:none;">
          </div>
        </div>

        <div class="volumes-grid" id="kcVolumesGridContainer">
          ${subcats.map((sub, sIdx) => {
            const volNum = sIdx + 1;
            const vPad = String(volNum).padStart(2, '0');
            const startTx = (volNum - 1) * 22 + 1;
            const endTx = volNum * 22;
            const wpm = (volNum <= 5) ? 80 : ((volNum <= 10) ? 100 : 120);

            // Compute completed count for this volume
            let completedCount = 0;
            if (this.currentCategoryPassages && Array.isArray(this.currentCategoryPassages)) {
              completedCount = this.currentCategoryPassages.filter(p => Number(p.category_id) === Number(sub.id) && (p.user_result || (this.getRecentPassageResult && this.getRecentPassageResult(p.id)))).length;
            }
            const compPct = Math.round((completedCount / 22) * 100);

            return `
              <div class="vol-box" data-vol-num="${volNum}" data-title="volume ${volNum} vol ${volNum}" onclick="stenoApp.openKcVolume(${sub.id}, ${volNum})">
                <div class="vol-head">
                  <div class="vol-icon-badge">
                    <span class="vol-icon-label">VOL</span>
                    <span class="vol-icon-num">${vPad}</span>
                  </div>
                  <div class="vol-title-info">
                    <div class="vol-main-title">${isEn ? `Volume ${volNum}` : `वॉल्यूम ${volNum}`}</div>
                    <div class="vol-tx-range">${isEn ? `Transcription ${startTx} to ${endTx}` : `प्रतिलेखन संख्या ${startTx} से ${endTx}`}</div>
                  </div>
                </div>

                <div class="vol-stats-pills">
                  <span class="v-pill v-pill-speed">⚡ ${wpm} WPM</span>
                  <span class="v-pill v-pill-count">📝 22 ${isEn ? 'Tests' : 'टेस्ट'}</span>
                  <span class="v-pill v-pill-free">🎁 2 ${isEn ? 'Free Demos' : 'फ्री डेमो'}</span>
                </div>

                <div class="vol-feature-strip">
                  <span>📄 ${isEn ? 'Steno PDF Outlines' : 'स्टेनो PDF आउटलाइन्स'}</span>
                  <span style="color:#10b981; font-weight:800;">✓ Ready</span>
                </div>

                <div class="vol-progress-wrap">
                  <div class="vol-progress-labels">
                    <span>${isEn ? `Progress: ${completedCount}/22 Completed` : `प्रगति: ${completedCount}/22 पूर्ण`}</span>
                    <span>${compPct}%</span>
                  </div>
                  <div class="vol-progress-track">
                    <div class="vol-progress-bar" style="width:${compPct}%;"></div>
                  </div>
                </div>

                <button type="button" class="vol-open-btn">
                  <span>${isEn ? 'View Classes' : 'कक्षाएं देखें'}</span>
                  <span class="vol-arrow">➜</span>
                </button>
              </div>
            `;
          }).join('')}
        </div>
      </div>
    `;
  }

  filterKcVolumes(query) {
    const q = (query || '').toLowerCase().trim();
    const boxes = document.querySelectorAll('#kcVolumesGridContainer .vol-box');
    boxes.forEach(box => {
      const title = (box.getAttribute('data-title') || '').toLowerCase();
      const num = box.getAttribute('data-vol-num') || '';
      if (!q || title.includes(q) || num === q) {
        box.style.display = 'flex';
      } else {
        box.style.display = 'none';
      }
    });
  }

  showKcVolumesDirectory() {
    const subWrap = document.getElementById('catDetailSubcategoriesWrap');
    const listEl = document.getElementById('catDetailPassagesList');
    const filterBar = document.querySelector('.cat-filter-btn')?.parentElement;
    const pdfWrap = document.getElementById('volumePdfBannerWrap');
    const titleEl = document.getElementById('catDetailTitle');
    const nameEl = document.getElementById('catDetailName');
    const subEl = document.getElementById('catDetailSub');

    if (subWrap) {
      subWrap.classList.remove('is-hidden-dir');
      subWrap.style.display = 'block';
    }
    if (listEl) {
      listEl.classList.add('is-hidden-dir');
      listEl.style.setProperty('display', 'none', 'important');
      listEl.innerHTML = '';
    }
    if (filterBar) filterBar.style.display = 'none';
    if (pdfWrap) pdfWrap.style.display = 'none';

    const isEn = this.currentLang === 'en' || (this.currentCategoryData && this.currentCategoryData.language === 'english') || (this.currentCategory && String(this.currentCategory.slug || '').includes('kailash'));

    if (nameEl) {
      nameEl.textContent = isEn ? 'Kailash Chandra Magazine (24 Volumes)' : 'कैलाश चंद्र मैगज़ीन (संपूर्ण 24 वॉल्यूम)';
    }
    if (subEl) {
      subEl.textContent = isEn 
        ? 'Total 24 Volumes • 528 Dictations • 80 & 100 WPM • Complete Shorthand Outlines PDF'
        : 'कुल 24 वॉल्यूम • 528 डिक्टेशन्स • 80 एवं 100 WPM • सम्पूर्ण स्टेनो आउटलाइन PDF सहित';
    }

    const backBtn = document.querySelector('#view-category-detail .back-btn');
    if (backBtn) {
      backBtn.onclick = () => this.goBack();
      backBtn.innerHTML = isEn ? '← Back' : '← वापस';
    }
  }

  openKcVolume(subCatId, volNum) {
    const subWrap = document.getElementById('catDetailSubcategoriesWrap');
    const listEl = document.getElementById('catDetailPassagesList');
    const filterBar = document.querySelector('.cat-filter-btn')?.parentElement;
    const pdfWrap = document.getElementById('volumePdfBannerWrap');
    const nameEl = document.getElementById('catDetailName');
    const subEl = document.getElementById('catDetailSub');
    const backBtn = document.querySelector('#view-category-detail .back-btn');

    if (subWrap) {
      subWrap.classList.add('is-hidden-dir');
      subWrap.style.setProperty('display', 'none', 'important');
    }
    if (listEl) {
      listEl.classList.remove('is-hidden-dir');
      listEl.style.removeProperty('display');
    }
    if (filterBar) filterBar.style.display = 'flex';

    const isEn = this.currentLang === 'en' || (this.currentCategoryData && this.currentCategoryData.language === 'english') || (this.currentCategory && String(this.currentCategory.slug || '').includes('kailash'));

    const startTx = (volNum - 1) * 22 + 1;
    const endTx = volNum * 22;
    const wpm = (volNum <= 5) ? 80 : ((volNum <= 10) ? 100 : 120);

    if (nameEl) {
      nameEl.textContent = isEn ? `Volume ${volNum}` : `वॉल्यूम ${volNum}`;
    }
    if (subEl) {
      subEl.textContent = isEn 
        ? `Transcriptions ${startTx} to ${endTx} • ${wpm} WPM • Original Audio`
        : `प्रतिलेखन संख्या ${startTx} से ${endTx} • ${wpm} WPM • आधिकारिक ऑडियो`;
    }

    if (backBtn) {
      backBtn.onclick = () => this.showKcVolumesDirectory();
      backBtn.innerHTML = isEn ? '← Back to 24 Volumes' : '← सभी 24 वॉल्यूम';
    }

    if (pdfWrap) {
      const vPad = String(volNum).padStart(2, '0');
      const pdfUrl = `/uploads/kailash_chandra/outlines/Kailash_Chandra_Vol_${vPad}_Outlines.pdf`;
      pdfWrap.style.display = 'block';
      pdfWrap.innerHTML = `
        <div style="background:linear-gradient(135deg, rgba(37,99,235,0.08), rgba(99,102,241,0.08)); border:1.5px solid rgba(37,99,235,0.25); border-radius:14px; padding:12px 18px; margin:4px 0 16px; display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:10px;">
          <div style="display:flex; align-items:center; gap:12px;">
            <span style="font-size:1.6rem;">📘</span>
            <div>
              <div style="font-weight:800; font-size:0.92rem; color:var(--text-main);">
                ${isEn ? `Volume ${volNum} Complete Shorthand Outlines (PDF)` : `वॉल्यूम ${volNum} सम्पूर्ण स्टेनो आउटलाइन्स (PDF)`}
              </div>
              <div style="font-size:0.76rem; color:var(--text-muted);">
                ${isEn ? 'All 22 passages handwritten Pitman shorthand outlines in one PDF' : 'सभी 22 पैसेज के हस्तलिखित स्टेनो आउटलाइन्स एक ही PDF में'}
              </div>
            </div>
          </div>
          <a href="${pdfUrl}" target="_blank" download="Kailash_Chandra_Vol_${vPad}_Outlines.pdf" style="display:inline-flex; align-items:center; gap:6px; padding:8px 18px; background:#2563eb; color:#fff !important; border-radius:8px; font-weight:700; font-size:0.84rem; text-decoration:none; box-shadow:0 2px 8px rgba(37,99,235,0.25);">
            📥 ${isEn ? 'Download PDF' : 'PDF डाउनलोड करें'}
          </a>
        </div>
      `;
    }

    const filtered = (this.currentCategoryPassages || []).filter(p => Number(p.category_id) === Number(subCatId));
    this.renderCategoryPassagesList(filtered.length > 0 ? filtered : this.currentCategoryPassages);
  }

  filterVolume(subCatId, btnEl, volNum) {
    document.querySelectorAll('.vol-chip').forEach(b => {
      b.style.borderColor = 'var(--border)';
      b.style.background = 'var(--bg-card)';
      b.style.color = 'var(--text-main)';
      b.classList.remove('active');
    });
    if (btnEl) {
      btnEl.style.borderColor = '#2563eb';
      btnEl.style.background = '#2563eb';
      btnEl.style.color = '#fff';
      btnEl.classList.add('active');
    }
    const isEn = true; // Kailash Chandra is an English shorthand course, always pure English
    const pdfWrap = document.getElementById('volumePdfBannerWrap');
    if (pdfWrap) {
      if (volNum) {
        const vPad = String(volNum).padStart(2, '0');
        const pdfUrl = `/uploads/kailash_chandra/outlines/Kailash_Chandra_Vol_${vPad}_Outlines.pdf`;
        pdfWrap.style.display = 'block';
        pdfWrap.innerHTML = `
          <div style="background:linear-gradient(135deg, rgba(37,99,235,0.08), rgba(99,102,241,0.08)); border:1.5px solid rgba(37,99,235,0.25); border-radius:12px; padding:12px 16px; margin:4px 0 16px; display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:10px;">
            <div style="display:flex; align-items:center; gap:10px;">
              <span style="font-size:1.5rem;">📘</span>
              <div>
                <div style="font-weight:800; font-size:0.9rem; color:var(--text-main);">
                  ${isEn ? `Volume ${volNum} Complete Shorthand Outlines (PDF)` : `वॉल्यूम ${volNum} सम्पूर्ण स्टेनो आउटलाइन्स (PDF)`}
                </div>
                <div style="font-size:0.76rem; color:var(--text-muted);">
                  ${isEn ? 'All 22 passages handwritten Pitman shorthand outlines in one PDF' : 'सभी 22 पैसेज के हस्तलिखित स्टेनो आउटलाइन्स एक ही PDF में'}
                </div>
              </div>
            </div>
            <a href="${pdfUrl}" target="_blank" download="Kailash_Chandra_Vol_${vPad}_Outlines.pdf" style="display:inline-flex; align-items:center; gap:6px; padding:7px 16px; background:#2563eb; color:#fff; border-radius:8px; font-weight:700; font-size:0.82rem; text-decoration:none; box-shadow:0 2px 6px rgba(37,99,235,0.25); transition:transform 0.15s ease;">
              📥 ${isEn ? 'Download PDF' : 'PDF डाउनलोड करें'}
            </a>
          </div>
        `;
      } else {
        pdfWrap.style.display = 'none';
        pdfWrap.innerHTML = '';
      }
    }
    if (subCatId === 'all') {
      this.renderCategoryPassagesList(this.currentCategoryPassages);
    } else {
      const filtered = (this.currentCategoryPassages || []).filter(p => Number(p.category_id) === Number(subCatId));
      this.renderCategoryPassagesList(filtered);
    }
  }

  filterCategoryPassages(type, btnEl) {
    document.querySelectorAll('.cat-filter-btn').forEach(b => {
      b.classList.remove('btn-primary');
      b.classList.add('btn-secondary');
    });
    if (btnEl) {
      btnEl.classList.remove('btn-secondary');
      btnEl.classList.add('btn-primary');
    }

    if (!this.currentCategoryPassages) return;
    let filtered = [...this.currentCategoryPassages];
    if (type === 'free') {
      filtered = filtered.filter(p => this.isTopTwoDemoPassage(p));
    } else if (type === '80') {
      filtered = filtered.filter(p => (p.target_wpm || 80) <= 85);
    } else if (type === '100') {
      filtered = filtered.filter(p => (p.target_wpm || 80) >= 95);
    }
    this.renderCategoryPassagesList(filtered);
  }

  renderCategoryPassagesList(passages) {
    const container = document.getElementById('catDetailPassagesList');
    if (!container) return;

    if (!passages || passages.length === 0) {
      container.innerHTML = `
        <div style="text-align:center; padding:45px 20px; background:var(--bg-subtle); border-radius:16px; border:1.5px dashed var(--border); margin-top:14px; grid-column:1/-1;">
          <div style="font-size:2.5rem; margin-bottom:12px;">🎧</div>
          <h3 style="font-weight:800; font-size:1.15rem; color:var(--text-main); margin-bottom:8px;">इस श्रेणी में डिक्टेशन्स जल्द आ रही हैं!</h3>
          <p style="font-size:0.88rem; color:var(--text-muted); max-width:440px; margin:0 auto 20px; line-height:1.5;">
            प्रशासन द्वारा इस श्रेणी में नए ऑडियो एवं अभ्यास टेस्ट शीघ्र ही जोड़े जा रहे हैं। कृपया अन्य श्रेणियों का अभ्यास करें।
          </p>
          <button type="button" class="btn-secondary" onclick="stenoApp.goBack()" style="padding:10px 24px; font-size:0.9rem; font-weight:700; border-radius:12px; cursor:pointer;">← वापस जाएं</button>
        </div>
      `;
      return;
    }

    const isEn = this.currentLang === 'en';
    const catId = Number(this.currentCategoryId || (this.currentCategoryData && this.currentCategoryData.id));
    const userHasAccess = this.isUserProOrUnlocked(catId);
    const catPrice = (this.currentCategoryData && this.currentCategoryData.price) || 49;

    container.innerHTML = passages.map((p, idx) => {
      // Free demo is ONLY for top 2 tests (idx < 2) AND ONLY when the student does NOT have pro/pass/unlocked
      const isTopTwoDemo = !userHasAccess && (idx < 2);
      const isAcc = Boolean(userHasAccess || isTopTwoDemo);
      const wpm = p.target_wpm || 80;
      const wordCount = this.getCanonicalWordCount(p) || 800;

      // Extract Class Number & Clean Title/Topic
      let volNum = 1;
      if (p.category_id && p.category_id >= 133 && p.category_id <= 156) {
        volNum = p.category_id - 133 + 1;
      } else if (p.category_id === 132) {
        volNum = Math.ceil((idx + 1) / 22);
      }

      let classNum = idx + 1;
      let txTitle = `Transcription No. ${classNum}`;
      let topicText = '';

      const mClass = String(p.title || '').match(/Class\s*(\d+)\s*[-:]?\s*(.*)/i);
      if (mClass) {
        classNum = parseInt(mClass[1], 10);
        txTitle = `Transcription No. ${classNum}`;
        topicText = mClass[2].replace(/[.।]+$/, '').trim();
      } else {
        topicText = String(p.title || '').replace(/[.।]+$/, '').trim();
      }

      if (!topicText || topicText.length < 3) {
        topicText = (p.official_text || '').slice(0, 32).trim() || 'General Dictation';
      }
      if (topicText.length > 28) topicText = topicText.slice(0, 26) + '...';

      // Calibrated Difficulty level score (4.8 to 6.6)
      const diffVal = (4.8 + ((p.id * 13) % 19) / 10).toFixed(1);
      const diffPct = Math.min(100, Math.round((diffVal / 10) * 100));
      const diffColor = diffVal < 5.2 ? '#10b981' : (diffVal < 6.0 ? '#eab308' : '#f97316');

      // Check for user attempt result
      const localRes = this.getRecentPassageResult ? this.getRecentPassageResult(p.id) : null;
      const res = p.user_result || localRes;
      const hasRealAttempt = Boolean(
        res &&
        res.net_wpm !== undefined &&
        ((res.total_words && res.total_words > 0) || (res.time_taken_seconds && res.time_taken_seconds >= 5 && (res.net_wpm > 0 || res.accuracy > 0)))
      );

      let resultBadge = '';
      if (hasRealAttempt) {
        const isPass = Boolean(res.is_passed);
        resultBadge = `
          <div style="font-size:0.7rem; font-weight:800; padding:2px 8px; border-radius:6px; background:${isPass ? 'rgba(16,185,129,0.15)' : 'rgba(239,68,68,0.15)'}; color:${isPass ? '#059669' : '#dc2626'}; border:1px solid ${isPass ? 'rgba(16,185,129,0.3)' : 'rgba(239,68,68,0.3)'};">
            ${isPass ? '✓ PASSED' : '✕ PRACTICE'} • ${res.net_wpm || 0} WPM
          </div>
        `;
      }

      const btnText = hasRealAttempt 
        ? (isEn ? `🔄 Retake (${res.net_wpm} WPM)` : `🔄 पुनः टेस्ट (${res.net_wpm} WPM)`) 
        : (isTopTwoDemo 
            ? (isEn ? '▶ Take Test' : '▶ Take Test') 
            : (isEn ? '▶ Take Test' : '▶ Take Test'));

      return `
        <div class="modern-dict-box ${isTopTwoDemo ? 'free-demo-card' : ''}">
          <div>
            <div class="modern-dict-top">
              <div>
                <div class="modern-dict-title notranslate skiptranslate" translate="no" lang="en">${txTitle}</div>
                <div class="modern-dict-sub">${isEn ? `Class ${classNum} • Volume ${volNum}` : `कक्षा ${classNum} • वॉल्यूम ${volNum}`}</div>
              </div>
              <div class="modern-dict-actions">
                <span class="modern-action-icon" title="Bookmark">🔖</span>
                <span class="modern-action-icon" title="Favorite">🤍</span>
              </div>
            </div>

            <div class="modern-dict-diff">
              <div class="modern-diff-label">DIFFICULTY LEVEL</div>
              <div class="modern-diff-row">
                <div class="modern-diff-score">📶 ${diffVal} /10</div>
                <div class="modern-diff-bar">
                  <div class="modern-diff-fill" style="width:${diffPct}%; background:${diffColor};"></div>
                </div>
              </div>
            </div>

            <div class="modern-meta-list">
              <div class="modern-meta-item">
                <span class="modern-dot dot-topic"></span>
                <span>Topic: <strong class="modern-topic-name" title="${this.escapeHtml(topicText)}">${this.escapeHtml(topicText)}</strong></span>
              </div>
              <div class="modern-meta-item">
                <span class="modern-dot dot-words"></span>
                <span>${wordCount} ${isEn ? 'Words' : 'शब्द'}</span>
              </div>
              <div class="modern-meta-item">
                <span class="modern-dot dot-speed"></span>
                <span>${isEn ? 'All Speeds' : 'सभी गतियां'} (${wpm} WPM)</span>
              </div>
            </div>
          </div>

          <div class="modern-dict-footer">
            <div style="display:flex; justify-content:space-between; align-items:center;">
              ${isTopTwoDemo 
                ? `<span class="modern-tag-free">✔ FREE</span>`
                : (userHasAccess 
                    ? `<span class="modern-tag-free">👑 PRO</span>` 
                    : `<span class="modern-tag-paid">👑 PAID</span>`
                  )
              }
              ${resultBadge}
            </div>

            ${isAcc 
              ? `<button type="button" class="modern-btn-take-test" onclick="stenoApp.openPractice(${p.id})">
                  ${btnText}
                </button>`
              : `<button type="button" class="modern-btn-take-test" style="background:#1e293b; color:#fbbf24 !important;" onclick="stenoApp.openMultiCategoryCheckout(${p.category_id || catId})">
                  🔒 ${isEn ? 'Unlock Series' : 'अनलॉक करें'} (₹${catPrice})
                </button>`
            }
          </div>
        </div>
      `;
    }).join('');
  }


  switchSubPlanTab(tab = 'month') {
    this.subSelectedTab = tab;
    const monthBtn = document.getElementById('subTabMonthBtn');
    const catBtn = document.getElementById('subTabCategoryBtn');
    const monthWrap = document.getElementById('subMonthlyPlansWrap');
    const catWrap = document.getElementById('subCategoryPlansWrap');

    if (tab === 'month') {
      if (monthBtn) {
        monthBtn.style.background = 'var(--primary, #2563eb)';
        monthBtn.style.color = '#fff';
        monthBtn.style.boxShadow = '0 2px 8px rgba(37,99,235,0.25)';
      }
      if (catBtn) {
        catBtn.style.background = 'transparent';
        catBtn.style.color = 'var(--text-secondary, #64748b)';
        catBtn.style.boxShadow = 'none';
      }
      if (monthWrap) monthWrap.style.display = 'block';
      if (catWrap) catWrap.style.display = 'none';

      const qrCatChip = document.getElementById('qrChipCategory');
      if (qrCatChip) qrCatChip.style.display = 'none';
      const curPlan = this.selectedPlan || (this.subscriptionPlans && this.subscriptionPlans[0]) || { id: '1m', price: 100, days: 30, name: 'StenoMaster Pro — 1 Month (₹100/माह)' };
      this.setQrPlan(curPlan.id, curPlan.price);
    } else {
      if (catBtn) {
        catBtn.style.background = 'var(--primary, #2563eb)';
        catBtn.style.color = '#fff';
        catBtn.style.boxShadow = '0 2px 8px rgba(37,99,235,0.25)';
      }
      if (monthBtn) {
        monthBtn.style.background = 'transparent';
        monthBtn.style.color = 'var(--text-secondary, #64748b)';
        monthBtn.style.boxShadow = 'none';
      }
      if (monthWrap) monthWrap.style.display = 'none';
      if (catWrap) catWrap.style.display = 'block';

      this.renderCategorySubscriptionView();
    }
  }

    setCategoryQr(amount, count = 1) {
    const finalPrice = Math.round(Number(amount) || 49);
    const bottomQrImg = document.getElementById('subActiveQrImg');
    if (bottomQrImg) {
      const upiUri = `upi://pay?pa=8795622714harsh@ybl&pn=StenoMaster&am=${finalPrice}.00&cu=INR&tn=StenoMaster_${count}_Categories`;
      bottomQrImg.src = `https://api.qrserver.com/v1/create-qr-code/?size=240x240&data=${encodeURIComponent(upiUri)}`;
    }
    const lbl = document.getElementById('qrPayAmountLabel');
    if (lbl) lbl.textContent = `₹${finalPrice}`;
    const inp = document.getElementById('payAmountInput');
    if (inp) inp.value = finalPrice;
    const planNameInp = document.getElementById('payPlanNameInput');
    if (planNameInp) {
      planNameInp.value = `StenoMaster Categories Unlock (${count} श्रेणियां - ₹${finalPrice})`;
    }
  }

  renderCategorySubscriptionView() {
    const wrap = document.getElementById('subCategoryPlansWrap');
    if (!wrap) return;

    const data = this.selectedCategoryCheckout;
    if (!data || !data.categories || data.categories.length === 0) {
      wrap.innerHTML = `
        <div style="background:var(--bg-card); border:2px dashed var(--border); border-radius:16px; padding:32px 20px; text-align:center;">
          <div style="font-size:2.4rem; margin-bottom:8px;">📚</div>
          <h4 style="margin:0 0 6px 0; font-size:1.15rem; font-weight:800; color:var(--text-main);">कैटेगरी अनुसार डिक्टेशन पैकेज (₹49 प्रति श्रेणी)</h4>
          <p style="margin:0 auto 16px auto; max-width:500px; font-size:0.86rem; color:var(--text-muted); line-height:1.5;">
            यदि आप पूरे 1 माह के प्लान के बजाय केवल अपनी विशेष पसंदीदा कैटेगरीज लेना चाहते हैं, तो नीचे बटन पर क्लिक करके कैटेगरीज चुनें।
          </p>
          <button type="button" class="btn-primary" onclick="stenoApp.openMultiCategoryCheckout()" style="padding:10px 24px; font-size:0.92rem; font-weight:800; border-radius:10px;">
            🛒 कैटेगरीज चुनें (Select Categories) →
          </button>
        </div>
      `;
      return;
    }

    const catBadges = data.categories.map(c => `
      <span style="display:inline-flex; align-items:center; gap:6px; background:rgba(37,99,235,0.1); border:1px solid rgba(37,99,235,0.25); color:var(--primary); padding:6px 12px; border-radius:8px; font-size:0.85rem; font-weight:700;">
        <span>✓</span> <span>${this.escapeHtml(c.name)}</span> <span style="color:#0284c7; font-weight:800;">₹${c.price}</span>
      </span>
    `).join(' ');

    wrap.innerHTML = `
      <div style="background:linear-gradient(135deg, rgba(2,132,199,0.06), rgba(16,185,129,0.06)); border:2px solid #0284c7; border-radius:18px; padding:22px; margin-bottom:20px; box-shadow:0 8px 24px rgba(2,132,199,0.08);">
        <div style="display:flex; justify-content:space-between; align-items:flex-start; flex-wrap:wrap; gap:12px; margin-bottom:16px;">
          <div>
            <div style="display:flex; align-items:center; gap:8px;">
              <span style="font-size:1.4rem;">📚</span>
              <h4 style="margin:0; font-size:1.15rem; font-weight:800; color:var(--text-main);">चयनित कैटेगरीज (Selected Categories - ${data.categories.length})</h4>
            </div>
            <p style="margin:4px 0 0 0; font-size:0.78rem; color:#10b981; font-weight:700;">✓ लाइफटाइम / वार्षिक डिक्टेशन एक्सेस</p>
          </div>
          <button type="button" class="btn-secondary" onclick="stenoApp.openMultiCategoryCheckout()" style="padding:6px 14px; font-size:0.8rem; font-weight:700; border-radius:8px;">
            ✏️ कैटेगरीज बदलें / और जोड़ें
          </button>
        </div>

        <div style="display:flex; flex-wrap:wrap; gap:8px; margin-bottom:18px;">
          ${catBadges}
        </div>

        <div style="background:var(--bg-surface, #ffffff); border:1px solid var(--border); border-radius:12px; padding:14px 18px; display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:10px; margin-bottom:16px;">
          <div>
            <div style="font-size:0.78rem; color:var(--text-muted);">कुल देय राशि (Total Amount):</div>
            <div style="font-size:0.75rem; color:var(--text-secondary);">${data.categories.length} श्रेणी × ₹49 प्रति श्रेणी</div>
          </div>
          <div style="font-size:1.8rem; font-weight:900; color:#0284c7;">
            ₹${data.totalAmount}
          </div>
        </div>

        <div style="display:flex; flex-direction:column; gap:10px;">
          <button type="button" class="btn-primary" onclick="stenoApp.openUpiCheckoutModal('category')" style="width:100%; padding:14px; font-size:1.05rem; font-weight:800; border-radius:12px; background:linear-gradient(135deg, #0284c7, #0369a1); border:none; box-shadow:0 4px 16px rgba(2,132,199,0.35); display:flex; justify-content:center; align-items:center; gap:8px; cursor:pointer;">
            <span>📱</span> <span>PhonePe / Google Pay / Paytm QR कोड से ₹${data.totalAmount} पे करें</span>
            <span>→</span>
          </button>
        </div>
      </div>
    `;

    // Dynamically generate QR code with the exact total category amount!
    this.setCategoryQr(data.totalAmount, data.categories.length);

    const payDaysInput = document.getElementById('payPlanDaysInput');
    if (payDaysInput) payDaysInput.value = 365;

    let qrCatChip = document.getElementById('qrChipCategory');
    const chipContainer = document.getElementById('qrPlanChipsContainer') || document.querySelector('.qr-plan-chip')?.parentElement;
    if (!qrCatChip && chipContainer) {
      qrCatChip = document.createElement('button');
      qrCatChip.type = 'button';
      qrCatChip.id = 'qrChipCategory';
      qrCatChip.className = 'qr-plan-chip active';
      qrCatChip.style.background = '#0284c7';
      qrCatChip.style.color = '#ffffff';
      chipContainer.prepend(qrCatChip);
    }
    if (qrCatChip) {
      qrCatChip.style.display = 'inline-block';
      qrCatChip.textContent = `📚 चयनित कैटेगरीज (₹${data.totalAmount})`;
      qrCatChip.onclick = () => {
        this.setCategoryQr(data.totalAmount, data.categories.length);
        document.querySelectorAll('.qr-plan-chip').forEach(c => c.classList.remove('active'));
        qrCatChip.classList.add('active');
      };
      document.querySelectorAll('.qr-plan-chip').forEach(c => {
        if (c !== qrCatChip) c.classList.remove('active');
      });
    }
  }

  async paySelectedCategoriesCashfree() {
    if (!this.user) {
      this.showAuthGateway('student', 'कैटेगरीज खरीदने के लिए कृपया पहले लॉगिन करें।');
      return;
    }

    const data = this.selectedCategoryCheckout;
    if (!data || !data.category_ids || data.category_ids.length === 0) {
      this.showToast('कोई कैटेगरी चयनित नहीं है।', 'warning');
      return;
    }

    const btn = document.getElementById('btnPayCategoryCashfree');
    const origText = btn ? btn.innerHTML : '';
    if (btn) {
      btn.disabled = true;
      btn.innerHTML = '<span>⏳</span> <span>Cashfree सुरक्षित पेमेंट लोड हो रहा है...</span>';
    }

    try {
      this.showToast(`Cashfree पेमेंट पेज (₹${data.totalAmount}) खोला जा रहा है... 🔐`, 'info');
      const res = await this.apiCall('/api/subscription/create-custom-category-order', 'POST', {
        category_ids: data.category_ids,
        all_in_one: false
      });

      if (!res || !res.success) {
        throw new Error(res?.error || 'ऑर्डर बनाने में असमर्थ।');
      }

      if (res.cashfree_configured && res.cashfree_session_id && window.Cashfree) {
        const cashfree = window.Cashfree({
          mode: res.cashfree_env === 'PRODUCTION' ? 'production' : 'sandbox'
        });
        cashfree.checkout({
          paymentSessionId: res.cashfree_session_id,
          redirectTarget: '_modal'
        }).then((result) => {
          if (result && result.error) {
            this.showToast(`भुगतान: ${result.error.message || 'भुगतान रद्द किया गया'}`, 'warning');
          }
          if (result && result.paymentDetails) {
            this.showToast('✓ भुगतान सफल! कैटेगरीज अनलॉक हो रही हैं...', 'success');
            setTimeout(() => {
              this.loadCategories();
              this.loadPassages(true);
            }, 1500);
          }
        });
      } else {
        this.showToast(`ऑनलाइन पेमेंट गेटवे अनुपलब्ध है। कृपया नीचे दिए गए QR कोड से ₹${data.totalAmount} का भुगतान करें।`, 'info');
        document.getElementById('qrAccordionSection')?.scrollIntoView({ behavior: 'smooth' });
      }
    } catch (err) {
      this.showToast(`त्रुटि: ${err.message}`, 'danger');
    } finally {
      if (btn) {
        btn.disabled = false;
        btn.innerHTML = origText;
      }
    }
  }

  enrollCurrentCategory() {
    if (this.currentCategoryId) {
      this.openMultiCategoryCheckout(this.currentCategoryId);
    } else {
      this.openMultiCategoryCheckout();
    }
  }

  // -------------------------------------------------------------------------
  // Multi-Category Custom Checkout Operations
  // -------------------------------------------------------------------------
  openMultiCategoryCheckout(preSelectedCatId = null) {
    if (!this.user || !this.token) {
      sessionStorage.setItem('pending_purchase_category', preSelectedCatId ? String(preSelectedCatId) : 'all');
      this.closeCategoryCheckoutModal();
      this.showAuthGateway('student', 'डिक्टेशन कैटेगरी अनलॉक करने के लिए कृपया पहले लॉगिन करें।');
      return;
    }
    const modal = document.getElementById('categoryCheckoutModal');
    const container = document.getElementById('checkoutCategoriesChecklist');
    const allInOneCheck = document.getElementById('checkAllInOnePass');
    if (allInOneCheck) allInOneCheck.checked = false;

    if (!modal || !container) return;

    const cats = this.categories || [];
    container.innerHTML = cats.map(cat => {
      const isPre = preSelectedCatId && (cat.id === preSelectedCatId || cat.id === Number(preSelectedCatId));
      const price = cat.price || 49;
      const isAlreadyUnlocked = Boolean(cat.is_unlocked);

      return `
        <label class="checkout-cat-item" style="display:flex; justify-content:space-between; align-items:center; padding:10px 14px; border:1px solid var(--border); border-radius:10px; background:var(--bg-card); cursor:${isAlreadyUnlocked ? 'default' : 'pointer'}; transition:background 0.15s;">
          <div style="display:flex; align-items:center; gap:10px;">
            <input type="checkbox" class="cat-checkout-checkbox" value="${cat.id}" data-price="${price}" ${isPre ? 'checked' : ''} ${isAlreadyUnlocked ? 'disabled checked' : ''} onchange="stenoApp.updateCheckoutTotal()" style="width:18px; height:18px; accent-color:#0284c7; cursor:pointer;">
            <div>
              <div style="font-weight:700; font-size:0.88rem; color:var(--text-main);"><hindi-root text="${this.escapeHtml(cat.name)}"></hindi-root></div>
              <div style="font-size:0.72rem; color:var(--text-muted);">${cat.passage_count || 0} डिक्टेशन्स • 80-100 WPM</div>
            </div>
          </div>
          <div style="text-align:right;">
            ${isAlreadyUnlocked 
              ? '<span class="badge badge-success" style="font-size:0.65rem;">पहले से अनलॉक ✓</span>'
              : `<span style="font-weight:800; color:#0284c7; font-size:0.95rem;">₹${price}</span>`
            }
          </div>
        </label>
      `;
    }).join('');

    modal.classList.add('active');
    modal.style.display = 'flex';
    document.body.style.overflow = 'hidden';
    this.updateCheckoutTotal();
  }

  closeCategoryCheckoutModal() {
    const modal = document.getElementById('categoryCheckoutModal');
    if (modal) {
      modal.classList.remove('active');
      modal.style.display = 'none';
      document.body.style.overflow = '';
    }
  }

  selectAllCategories() {
    const allInOneCheck = document.getElementById('checkAllInOnePass');
    if (allInOneCheck) allInOneCheck.checked = false;
    document.querySelectorAll('.cat-checkout-checkbox:not(:disabled)').forEach(cb => {
      cb.checked = true;
    });
    this.updateCheckoutTotal();
  }

  toggleAllInOnePass() {
    const allInOneCheck = document.getElementById('checkAllInOnePass');
    const isChecked = allInOneCheck ? allInOneCheck.checked : false;

    if (isChecked) {
      document.querySelectorAll('.cat-checkout-checkbox:not(:disabled)').forEach(cb => {
        cb.checked = false;
      });
    }
    this.updateCheckoutTotal();
  }

  updateCheckoutTotal() {
    const allInOneCheck = document.getElementById('checkAllInOnePass');
    const isAllInOne = allInOneCheck ? allInOneCheck.checked : false;

    const countEl = document.getElementById('checkoutSelectedCount');
    const totalEl = document.getElementById('checkoutTotalPrice');
    const payBtn = document.getElementById('checkoutProceedPayBtn');

    if (isAllInOne) {
      if (countEl) countEl.textContent = 'सभी कैटेगरीज (All-In-One)';
      if (totalEl) totalEl.textContent = '₹100';
      if (payBtn) {
        payBtn.disabled = false;
        payBtn.style.opacity = '1';
      }
      return;
    }

    let total = 0;
    let selectedCount = 0;
    document.querySelectorAll('.cat-checkout-checkbox:not(:disabled)').forEach(cb => {
      if (cb.checked) {
        total += Number(cb.getAttribute('data-price') || 49);
        selectedCount++;
      }
    });

    if (countEl) countEl.textContent = `${selectedCount}`;
    if (totalEl) totalEl.textContent = `₹${total}`;

    if (payBtn) {
      payBtn.disabled = total <= 0;
      payBtn.style.opacity = total <= 0 ? '0.5' : '1';
    }

    // Live sync selectedCategoryCheckout state
    if (selectedCount > 0) {
      const selectedCats = [];
      document.querySelectorAll('.cat-checkout-checkbox:not(:disabled)').forEach(cb => {
        if (cb.checked) {
          const catId = parseInt(cb.value, 10);
          const cat = (this.categories || []).find(c => c.id === catId) || { id: catId, name: 'डिक्टेशन श्रेणी' };
          selectedCats.push({
            id: catId,
            name: cat.name,
            price: Number(cb.getAttribute('data-price') || cat.price || 49)
          });
        }
      });
      this.selectedCategoryCheckout = {
        categories: selectedCats,
        category_ids: selectedCats.map(c => c.id),
        totalAmount: total,
        all_in_one: false
      };
      sessionStorage.setItem('stenomaster_category_checkout', JSON.stringify(this.selectedCategoryCheckout));
    }
  }

    proceedCategoryPayment() {
    if (!this.user || !this.token) {
      this.closeCategoryCheckoutModal();
      this.showAuthGateway('student', 'भुगतान जारी रखने के लिए कृपया पहले लॉगिन करें।');
      return;
    }
    const allInOneCheck = document.getElementById('checkAllInOnePass');
    const isAllInOne = allInOneCheck ? allInOneCheck.checked : false;

    const selectedCats = [];
    document.querySelectorAll('.cat-checkout-checkbox:not(:disabled)').forEach(cb => {
      if (cb.checked) {
        const catId = parseInt(cb.value, 10);
        const cat = (this.categories || []).find(c => c.id === catId) || { id: catId, name: 'डिक्टेशन श्रेणी' };
        selectedCats.push({
          id: catId,
          name: cat.name,
          price: Number(cb.getAttribute('data-price') || cat.price || 49)
        });
      }
    });

    if (!isAllInOne && selectedCats.length === 0) {
      this.showToast('कृपया कम से कम एक कैटेगरी चुनें या ऑल-इन-वन प्रो पास चुनें।', 'warning');
      return;
    }

    if (isAllInOne) {
      this.closeCategoryCheckoutModal();
      window.location.href = '/plans?plan=1m';
      return;
    }

    let total = 0;
    selectedCats.forEach(c => { total += c.price; });

    const data = {
      categories: selectedCats,
      category_ids: selectedCats.map(c => c.id),
      totalAmount: total,
      all_in_one: false
    };

    this.selectedCategoryCheckout = data;
    sessionStorage.setItem('stenomaster_category_checkout', JSON.stringify(data));
    this.closeCategoryCheckoutModal();

    // If currently on plans page or container exists, switch tab and update QR instantly!
    if (window.location.pathname.includes('plans') || document.getElementById('subCategoryPlansWrap')) {
      this.switchSubPlanTab('category');
      const catCard = document.getElementById('subCategoryPlansWrap');
      if (catCard) {
        catCard.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      }
      this.showToast(`✓ चयनित ${selectedCats.length} कैटेगरीज (₹${total}) सुरक्षित हो गई हैं!`, 'success');
    } else {
      window.location.href = '/plans?tab=category';
    }
  }

  openCategoryUpiModal(orderData) {
    const amt = orderData.amount;
    const upiId = orderData.upi_id || 'stenomaster@upi';
    const promptMsg = `कुल देय राशि: ₹${amt}\nUPI ID: ${upiId}\n\nपेमेंट पूर्ण करने के बाद कृपया UPI UTR / Ref Number दर्ज करें:`;
    const utr = prompt(promptMsg, '');
    if (!utr) return;

    this.submitCategoryUpiPayment(orderData.order_id, orderData.category_ids, orderData.all_in_one, utr, amt);
  }

  async submitCategoryUpiPayment(orderId, catIds, allInOne, utr, amount) {
    try {
      const res = await this.apiCall('/api/subscription/submit-category-upi', 'POST', {
        order_id: orderId,
        category_ids: catIds,
        all_in_one: allInOne,
        utr_number: utr,
        amount: amount
      });
      if (res && res.success) {
        this.showToast(res.message || '✓ पेमेंट अनुरोध भेजा गया! पुष्टि होते ही कक्षाएं अनलॉक हो जाएंगी।', 'success');
      } else {
        throw new Error(res?.error || 'अनुरोध भेजने में विफल');
      }
    } catch (err) {
      this.showToast(`त्रुटि: ${err.message}`, 'danger');
    }
  }


    openSaveCustomClassModal() {
    const masterText = (document.getElementById('selfMasterText')?.value || '').trim();
    if (!masterText || masterText.split(/\s+/).length < 5) {
      this.showToast('कृपया पहले मूल आलेख (Master Passage) में कम से कम 5-10 शब्द लिखें या फोटो स्कैन करें।', 'warning');
      const ta = document.getElementById('selfMasterText');
      if (ta) ta.focus();
      return;
    }

    const modal = document.getElementById('saveCustomClassModal');
    const input = document.getElementById('modalSaveClassTitle');
    const existingTitle = (document.getElementById('selfClassTitle')?.value || '').trim();
    const targetSpeed = parseInt(document.getElementById('selfTargetSpeed')?.value || '80', 10);
    const fontMode = document.getElementById('selfFontMode')?.value || 'mangal_unicode';
    const words = masterText.split(/\s+/).length;

    let defaultTitle = existingTitle;
    if (!defaultTitle) {
      const cleanWords = masterText.replace(/[^\u0900-\u097F\w\s]/g, ' ').trim().split(/\s+/).slice(0, 5).join(' ');
      if (cleanWords && cleanWords.length >= 3) {
        defaultTitle = `${cleanWords} (${targetSpeed} WPM)`;
      } else {
        defaultTitle = `कस्टम डिक्टेशन (${targetSpeed} WPM)`;
      }
    }

    if (input) {
      input.value = defaultTitle;
    }

    const chipWpm = document.getElementById('modalSaveChipWpm');
    if (chipWpm) chipWpm.textContent = `⚡ ${targetSpeed} WPM`;
    const chipWords = document.getElementById('modalSaveChipWords');
    if (chipWords) chipWords.textContent = `📝 ${words} शब्द`;
    const chipFont = document.getElementById('modalSaveChipFont');
    if (chipFont) chipFont.textContent = `🔤 ${fontMode === 'kruti_dev_010' ? 'कृति देव' : 'मंगल'}`;

    if (modal) {
      modal.classList.add('active');
      modal.style.display = 'flex';
      document.body.style.overflow = 'hidden';
      setTimeout(() => {
        if (input) {
          input.focus();
          input.select();
        }
      }, 50);
    }
  }

  closeSaveCustomClassModal() {
    const modal = document.getElementById('saveCustomClassModal');
    if (modal) {
      modal.classList.remove('active');
      modal.style.display = 'none';
      document.body.style.overflow = '';
    }
  }

  async confirmSaveCustomClass() {
    const input = document.getElementById('modalSaveClassTitle');
    const title = (input?.value || '').trim();
    if (!title) {
      this.showToast('कृपया क्लास का नाम (शीर्षक) अवश्य दर्ज करें।', 'warning');
      if (input) input.focus();
      return;
    }

    const mainTitleInput = document.getElementById('selfClassTitle');
    if (mainTitleInput) mainTitleInput.value = title;

    const modalConfirmBtn = document.getElementById('modalConfirmSaveBtn');
    const originalText = modalConfirmBtn ? modalConfirmBtn.innerHTML : '';
    if (modalConfirmBtn) {
      modalConfirmBtn.disabled = true;
      modalConfirmBtn.innerHTML = '<span>⏳</span> <span>सेव हो रहा है...</span>';
    }

    try {
      const saved = await this.saveCurrentCustomClass(title);
      if (saved) {
        this.closeSaveCustomClassModal();
      }
    } finally {
      if (modalConfirmBtn) {
        modalConfirmBtn.disabled = false;
        modalConfirmBtn.innerHTML = originalText;
      }
    }
  }

  async saveCurrentCustomClass(forcedTitle = null) {
    const masterText = (document.getElementById('selfMasterText')?.value || '').trim();
    if (!masterText || masterText.split(/\s+/).length < 5) {
      this.showToast('कृपया पहले मूल आलेख (Master Passage) में कम से कम 5-10 शब्द लिखें या फोटो स्कैन करें।', 'warning');
      const ta = document.getElementById('selfMasterText');
      if (ta) ta.focus();
      return false;
    }

    const titleInput = (forcedTitle || document.getElementById('selfClassTitle')?.value || '').trim();
    const targetSpeed = parseInt(document.getElementById('selfTargetSpeed')?.value || '80', 10);
    const targetExam = document.getElementById('selfTargetExam')?.value || 'ssc_steno';
    const fontMode = document.getElementById('selfFontMode')?.value || 'mangal_unicode';
    const durationMinutes = parseInt(document.getElementById('selfDuration')?.value || '10', 10);
    const words = masterText.split(/\s+/).length;
    let actualDuration = durationMinutes > 0 ? durationMinutes * 60 : Math.max(300, Math.round((words / targetSpeed) * 60));

    const finalTitle = titleInput || ('कस्टम डिक्टेशन ' + targetSpeed + ' WPM');

    const saveBtn = document.getElementById('selfSaveClassBtn');
    if (saveBtn) {
      saveBtn.disabled = true;
      saveBtn.innerHTML = '<span>⏳</span> <span>सेव हो रहा है...</span>';
    }

    try {
      let audioUrl = null;
      if (this.selfAudioMode === 'ai') {
        const needsRegen = !this.selfGeneratedAudioUrl || 
                           this.selfGeneratedText !== masterText || 
                           this.selfGeneratedSpeed !== targetSpeed;
        if (needsRegen) {
          this.showToast('AI स्टेनो ऑडियो तैयार किया जा रहा है...', 'info');
          const genUrl = await this.generateSelfAiAudio();
          if (!genUrl) {
            this.showToast('ऑडियो जनरेट नहीं हो सका। कृपया पुनः प्रयास करें।', 'warning');
            return false;
          }
        }
        audioUrl = this.selfGeneratedAudioUrl;
        if (this.selfGeneratedDuration) actualDuration = this.selfGeneratedDuration;
      }

      const payload = {
        title: finalTitle,
        official_text: masterText,
        target_wpm: targetSpeed,
        duration_seconds: actualDuration,
        audio_url: audioUrl || '',
        typing_system: fontMode,
        exam_rule: targetExam
      };

      const res = await this.apiCall('/api/practice/save-custom-class', 'POST', payload);
      if (res && res.success) {
        this.showToast(res.message || `✓ क्लास "${finalTitle}" सुरक्षित हो गई!`, 'success');
        await this.loadMyCustomClasses(true);
        return true;
      } else {
        throw new Error(res?.error || 'क्लास सेव करने में त्रुटि');
      }
    } catch (err) {
      console.error('saveCurrentCustomClass error:', err);
      this.showToast(`त्रुटि: ${err.message}`, 'danger');
      return false;
    } finally {
      if (saveBtn) {
        saveBtn.disabled = false;
        saveBtn.innerHTML = '<span>💾</span> <span>My Classes में सेव करें</span>';
      }
    }
  }


  async loadMyCustomClasses(force = false) {
    const container = document.getElementById('myCustomClassesList');
    const loadingEl = document.getElementById('myCustomClassesLoading');
    const emptyEl = document.getElementById('myCustomClassesEmpty');
    if (!container) return;

    if (loadingEl) loadingEl.style.display = 'block';
    if (emptyEl) emptyEl.style.display = 'none';

    try {
      const res = await this.apiCall('/api/practice/my-custom-classes');
      this.myCustomClasses = res.custom_classes || [];

      if (loadingEl) loadingEl.style.display = 'none';

      if (!this.myCustomClasses.length) {
        if (emptyEl) emptyEl.style.display = 'block';
        container.innerHTML = '';
        return;
      }

      if (emptyEl) emptyEl.style.display = 'none';

      const countBadge = document.getElementById('mySavedClassesCountBadge');
      if (countBadge) {
        countBadge.textContent = `${this.myCustomClasses.length} डिक्टेशन सुरक्षित`;
      }

      const gradientThemes = [
        'playlist-theme-purple',
        'playlist-theme-emerald',
        'playlist-theme-rose',
        'playlist-theme-blue'
      ];

      container.innerHTML = this.myCustomClasses.map((item, idx) => {
        const theme = gradientThemes[idx % gradientThemes.length];
        const isPub = item.status === 'published';
        const dateStr = item.created_at ? new Date(item.created_at).toLocaleDateString('hi-IN', { day:'numeric', month:'short', year:'numeric' }) : '';
        const fontTitle = item.typing_system === 'kruti_dev_010' ? 'कृति देव 010' : 'मंगल (Mangal)';

        return `
          <div class="saved-playlist-card-3d ${theme}">
            <div class="saved-playlist-inner">
              <div>
                <div style="display:flex; justify-content:space-between; align-items:flex-start; gap:10px; margin-bottom:12px;">
                  <div style="display:flex; align-items:center; gap:10px; min-width:0;">
                    <div class="playlist-card-icon-wrap" style="width:38px; height:38px; border-radius:12px; display:flex; align-items:center; justify-content:center; font-size:1.15rem; flex-shrink:0; background:rgba(255,255,255,0.85); box-shadow:0 2px 6px rgba(0,0,0,0.06);">
                      🎙️
                    </div>
                    <h4 style="margin:0; font-size:1.02rem; font-weight:800; color:var(--text-main); line-height:1.35; letter-spacing:-0.2px; word-break:break-word;">
                      ${this.escapeHtml(item.title)}
                    </h4>
                  </div>
                  <span class="badge ${isPub ? 'badge-success' : 'badge-warning'}" style="font-size:0.72rem; padding:3px 10px; border-radius:14px; white-space:nowrap; font-weight:700; display:inline-flex; align-items:center; gap:4px; box-shadow:0 1px 3px rgba(0,0,0,0.06);">
                    ${isPub ? '🟢 सभी के लिए लाइव' : '🟡 सुरक्षित (SAVED)'}
                  </span>
                </div>

                <div style="display:flex; gap:6px; flex-wrap:wrap; font-size:0.76rem; margin-bottom:14px;">
                  <span style="background:rgba(99, 102, 241, 0.12); color:#4f46e5; border:1px solid rgba(99, 102, 241, 0.25); padding:3px 10px; border-radius:8px; font-weight:800;">⚡ ${item.target_wpm || 80} WPM</span>
                  <span style="background:var(--bg-subtle, #f1f5f9); color:var(--text-secondary); border:1px solid var(--border-subtle); padding:3px 10px; border-radius:8px; font-weight:600;">📝 ${this.getCanonicalWordCount(item)} शब्द</span>
                  <span style="background:var(--bg-subtle, #f1f5f9); color:var(--text-secondary); border:1px solid var(--border-subtle); padding:3px 10px; border-radius:8px; font-weight:600;">🔤 ${fontTitle}</span>
                  ${dateStr ? `<span style="background:var(--bg-subtle, #f1f5f9); color:var(--text-muted); border:1px solid var(--border-subtle); padding:3px 10px; border-radius:8px;">📅 ${dateStr}</span>` : ''}
                </div>

                ${item.audio_url ? `
                  <div style="margin-bottom:14px; background:rgba(2,132,199,0.06); padding:8px 12px; border-radius:14px; border:1px solid rgba(2,132,199,0.18);">
                    <div style="font-size:0.72rem; font-weight:700; color:#0284c7; margin-bottom:6px; display:flex; align-items:center; gap:5px;">
                      <span>🔊</span> <span>ऑडियो डिक्टेशन प्लेयर:</span>
                    </div>
                    <audio controls src="${item.audio_url}" style="width:100%; height:34px; border-radius:8px;" preload="none"></audio>
                  </div>
                ` : ''}
              </div>

              <div style="display:flex; justify-content:space-between; align-items:center; margin-top:14px; padding-top:12px; border-top:1px dashed var(--border-subtle);">
                <button type="button" class="btn-primary" style="padding:8px 20px; font-size:0.86rem; font-weight:800; border-radius:25px; display:inline-flex; align-items:center; gap:6px; background:linear-gradient(135deg, #0284c7, #2563eb); border:none; box-shadow:0 4px 12px rgba(37,99,235,0.32); cursor:pointer; transition:all 0.2s;" onclick="stenoApp.playCustomClassById(${item.id})">
                  <span>🎯</span> <span>अभ्यास शुरू करें →</span>
                </button>
                <button type="button" style="width:36px; height:36px; border-radius:10px; background:rgba(239, 68, 68, 0.08); border:1px solid rgba(239, 68, 68, 0.2); color:#ef4444; display:flex; align-items:center; justify-content:center; font-size:0.95rem; cursor:pointer; transition:all 0.2s;" onclick="stenoApp.deleteCustomClass(${item.id})" title="क्लास हटाएं">
                  <span>🗑️</span>
                </button>
              </div>
            </div>
          </div>
        `;
      }).join('');
    } catch (err) {
      if (loadingEl) loadingEl.style.display = 'none';
      console.error('loadMyCustomClasses error:', err);
    }
  }

  playCustomClassById(passageId) {
    if (!this.myCustomClasses) return;
    const p = this.myCustomClasses.find(x => x.id === passageId);
    if (!p) {
      this.showToast('क्लास विवरण नहीं मिला।', 'warning');
      return;
    }

    const passageObj = {
      id: p.id,
      is_custom: true,
      title: p.title,
      category_name: 'My Saved Classes',
      language: p.language || 'hindi',
      difficulty: p.difficulty || 'medium',
      target_wpm: p.target_wpm || 80,
      speed_wpm: p.target_wpm || 80,
      duration_seconds: p.duration_seconds || 300,
      official_text: p.official_text,
      official_mangal_text: p.official_text,
      official_kruti_dev_text: p.official_text_krutidev || p.official_text,
      audio_url: p.audio_url || null,
      typing_system: p.typing_system || 'mangal_unicode',
      is_free_tier: true,
      is_premium: false
    };

    const fontMode = p.typing_system || 'mangal_unicode';
    this.openPractice(p.id, fontMode, passageObj);
    this.showToast(`कस्टम क्लास शुरू: ${p.title} (${p.target_wpm} WPM)`, 'success');
  }

  async deleteCustomClass(passageId) {
    if (!confirm('क्या आप वाकई इस कस्टम क्लास को हटाना चाहते हैं?')) return;
    try {
      const res = await this.apiCall('/api/practice/delete-custom-class', 'POST', { passage_id: passageId });
      if (res && res.success) {
        this.showToast('क्लास सफलतापूर्वक हटा दी गई।', 'info');
        await this.loadMyCustomClasses(true);
      }
    } catch (err) {
      this.showToast(`हटाने में त्रुटि: ${err.message}`, 'danger');
    }
  }


  async loadSubscription() {
    try {
      const [subRes, walletRes] = await Promise.all([
        this.apiCall('/api/subscription/details').catch(() => null),
        this.apiCall('/api/wallet/details').catch(() => null)
      ]);

      if (walletRes && walletRes.gold_coins !== undefined) {
        this.currentGoldCoins = walletRes.gold_coins;
        const subCoinsEl = document.getElementById('subAvailableCoins');
        if (subCoinsEl) subCoinsEl.textContent = walletRes.gold_coins;
        const modalCoinsEl = document.getElementById('modalRedeemAvailableCoins');
        if (modalCoinsEl) modalCoinsEl.textContent = `${walletRes.gold_coins} 🪙`;
      }

      if (subRes && subRes.subscription) {
        const sub = subRes.subscription;
        const statusBox = document.getElementById('subActivePlanBox');
        if (sub.is_premium || sub.status === 'active') {
          if (statusBox) {
            statusBox.className = 'sub-active-bar bar-active';
            statusBox.innerHTML = `
              <div class="sub-active-bar-inner">
                <div class="sub-active-bar-left">
                  <span class="sub-active-lead">🟢 सक्रिय प्रो सदस्यता (${this.escapeHtml(sub.plan_name || 'StenoMaster Pro')})</span>
                  <span class="sub-active-desc">— शेष दिन: <strong>${sub.days_left || 0} दिन</strong> (वैधता: ${new Date(sub.subscription_end).toLocaleDateString('hi-IN')})</span>
                </div>
                <div class="sub-active-bar-right">
                  <span class="sub-active-pill-active">सक्रिय (Active)</span>
                </div>
              </div>
            `;
          }
        }
      }
    } catch (err) {
      console.warn('Subscription load notice:', err);
    }
  }

  applyPromoCode(rawCode) {
    const input = document.getElementById('promoCodeInput');
    const code = (rawCode || (input ? input.value : '') || '').trim().toUpperCase();

    if (!code) {
      this.showToast('कृपया प्रोमो कोड दर्ज करें।', 'warning');
      if (input) input.focus();
      return;
    }

    const validCodes = {
      'ADITI10': 10,
      'STENO10': 10
    };

    if (!validCodes[code]) {
      this.showToast('अमान्य प्रोमो कोड! कृपया सही कोड दर्ज करें।', 'error');
      return;
    }

    const discountPct = validCodes[code];
    this.appliedPromoCode = code;
    this.appliedDiscountPercent = discountPct;

    // 1. Show Applied Banner
    const appliedBanner = document.getElementById('promoAppliedBanner');
    const appliedTitle = document.getElementById('promoAppliedTitle');
    const promoCard = document.getElementById('promoCodeCard');
    if (appliedBanner) {
      appliedBanner.style.display = 'flex';
      if (appliedTitle) {
        appliedTitle.textContent = `कूपन '${code}' लागू! (-${discountPct}% छूट)`;
      }
    }
    if (promoCard) {
      promoCard.style.display = 'none';
    }

    // 2. Update Plan Cards in DOM with 10% discount
    const planDiscounted = {
      '1m': Math.round(100 * (1 - discountPct / 100)),
      '3m': Math.round(250 * (1 - discountPct / 100)),
      '6m': Math.round(450 * (1 - discountPct / 100)),
      '1y': Math.round(800 * (1 - discountPct / 100))
    };

    const p1 = document.querySelector('.sub-plan-card[data-plan-id="1m"] .plan-price-amount');
    if (p1) p1.innerHTML = `<span style="font-size:0.7em; text-decoration:line-through; opacity:0.6; margin-right:4px;">₹100</span>₹${planDiscounted['1m']}`;
    const btn1 = document.querySelector('.sub-plan-card[data-plan-id="1m"] .plan-buy-btn');
    if (btn1) btn1.innerHTML = `<span>⚡ ₹${planDiscounted['1m']} में अभी खरीदें</span> <span>→</span>`;

    const p2 = document.querySelector('.sub-plan-card[data-plan-id="3m"] .plan-price-amount');
    if (p2) p2.innerHTML = `<span style="font-size:0.7em; text-decoration:line-through; opacity:0.6; margin-right:4px;">₹250</span>₹${planDiscounted['3m']}`;
    const btn2 = document.querySelector('.sub-plan-card[data-plan-id="3m"] .plan-buy-btn');
    if (btn2) btn2.innerHTML = `<span>⚡ ₹${planDiscounted['3m']} में अभी खरीदें</span> <span>→</span>`;

    const p3 = document.querySelector('.sub-plan-card[data-plan-id="6m"] .plan-price-amount');
    if (p3) p3.innerHTML = `<span style="font-size:0.7em; text-decoration:line-through; opacity:0.6; margin-right:4px;">₹450</span>₹${planDiscounted['6m']}`;
    const btn3 = document.querySelector('.sub-plan-card[data-plan-id="6m"] .plan-buy-btn');
    if (btn3) btn3.innerHTML = `<span>⚡ ₹${planDiscounted['6m']} में अभी खरीदें</span> <span>→</span>`;

    const p4 = document.querySelector('.sub-plan-card[data-plan-id="1y"] .plan-price-amount');
    if (p4) p4.innerHTML = `<span style="font-size:0.7em; text-decoration:line-through; opacity:0.6; margin-right:4px;">₹800</span>₹${planDiscounted['1y']}`;
    const btn4 = document.querySelector('.sub-plan-card[data-plan-id="1y"] .plan-buy-btn');
    if (btn4) btn4.innerHTML = `<span>👑 ₹${planDiscounted['1y']} में VIP बनें</span> <span>→</span>`;

    // 3. Update QR Section chips & label
    this.setQrPlan('1m', 100);

    this.showToast(`🎉 प्रोमो कोड '${code}' लागू! आपको 10% अतिरिक्त छूट मिली है।`, 'success');
  }

  removePromoCode() {
    this.appliedPromoCode = null;
    this.appliedDiscountPercent = 0;

    const appliedBanner = document.getElementById('promoAppliedBanner');
    const promoCard = document.getElementById('promoCodeCard');
    const input = document.getElementById('promoCodeInput');
    if (appliedBanner) appliedBanner.style.display = 'none';
    if (promoCard) promoCard.style.display = 'flex';
    if (input) input.value = '';

    const p1 = document.querySelector('.sub-plan-card[data-plan-id="1m"] .plan-price-amount');
    if (p1) p1.innerHTML = '₹100';
    const btn1 = document.querySelector('.sub-plan-card[data-plan-id="1m"] .plan-buy-btn');
    if (btn1) btn1.innerHTML = '<span>⚡ अभी खरीदें (Buy Now)</span> <span>→</span>';

    const p2 = document.querySelector('.sub-plan-card[data-plan-id="3m"] .plan-price-amount');
    if (p2) p2.innerHTML = '₹250';
    const btn2 = document.querySelector('.sub-plan-card[data-plan-id="3m"] .plan-buy-btn');
    if (btn2) btn2.innerHTML = '<span>⚡ अभी खरीदें (Buy Now)</span> <span>→</span>';

    const p3 = document.querySelector('.sub-plan-card[data-plan-id="6m"] .plan-price-amount');
    if (p3) p3.innerHTML = '₹450';
    const btn3 = document.querySelector('.sub-plan-card[data-plan-id="6m"] .plan-buy-btn');
    if (btn3) btn3.innerHTML = '<span>⚡ अभी खरीदें (Buy Now)</span> <span>→</span>';

    const p4 = document.querySelector('.sub-plan-card[data-plan-id="1y"] .plan-price-amount');
    if (p4) p4.innerHTML = '₹800';
    const btn4 = document.querySelector('.sub-plan-card[data-plan-id="1y"] .plan-buy-btn');
    if (btn4) btn4.innerHTML = '<span>👑 अभी VIP बनें (Get VIP)</span> <span>→</span>';

    this.setQrPlan('1m', 100);

    this.showToast('कूपन कोड हटा दिया गया।', 'info');
  }

  setQrPlan(planId, basePrice) {
    const defaultPrices = { '1m': 100, '3m': 250, '6m': 450, '1y': 800 };
    const price = basePrice || defaultPrices[planId] || 100;
    let finalPrice = price;
    if (this.appliedDiscountPercent && this.appliedDiscountPercent > 0) {
      finalPrice = Math.round(price * (1 - this.appliedDiscountPercent / 100));
    }

    const lbl = document.getElementById('qrPayAmountLabel');
    if (lbl) lbl.textContent = `₹${finalPrice}`;
    const inp = document.getElementById('payAmountInput');
    if (inp) inp.value = finalPrice;

    const planNameInp = document.getElementById('payPlanNameInput');
    const planNames = {
      '1m': 'StenoMaster Pro — 1 Month (₹100/माह)',
      '3m': 'StenoMaster Pro — 3 Months (₹250/90 दिन)',
      '6m': 'StenoMaster Pro — 6 Months (₹450/180 दिन)',
      '1y': 'StenoMaster Pro — 1 Year (₹800/365 दिन)'
    };
    if (planNameInp) {
      let pName = planNames[planId] || `StenoMaster Pro — ${planId}`;
      if (this.appliedPromoCode) {
        pName += ` [Promo: ${this.appliedPromoCode}]`;
      }
      planNameInp.value = pName;
    }

    // Dynamic QR generation with exact pre-filled amount for bottom QR code
    const bottomQrImg = document.getElementById('subActiveQrImg');
    if (bottomQrImg) {
      const upiUri = `upi://pay?pa=8795622714harsh@ybl&pn=StenoMaster&am=${finalPrice}.00&cu=INR&tn=StenoMaster_${planId}_Pass`;
      bottomQrImg.src = `https://api.qrserver.com/v1/create-qr-code/?size=240x240&data=${encodeURIComponent(upiUri)}`;
    }

    // Update chips display
    const planDiscounted = {
      '1m': this.appliedDiscountPercent ? Math.round(100 * (1 - this.appliedDiscountPercent / 100)) : 100,
      '3m': this.appliedDiscountPercent ? Math.round(250 * (1 - this.appliedDiscountPercent / 100)) : 250,
      '6m': this.appliedDiscountPercent ? Math.round(450 * (1 - this.appliedDiscountPercent / 100)) : 450,
      '1y': this.appliedDiscountPercent ? Math.round(800 * (1 - this.appliedDiscountPercent / 100)) : 800
    };
    const c1 = document.querySelector('.qr-plan-chip[data-plan-id="1m"]');
    if (c1) c1.textContent = `1 माह (₹${planDiscounted['1m']})`;
    const c2 = document.querySelector('.qr-plan-chip[data-plan-id="3m"]');
    if (c2) c2.textContent = `3 माह (₹${planDiscounted['3m']})`;
    const c3 = document.querySelector('.qr-plan-chip[data-plan-id="6m"]');
    if (c3) c3.textContent = `6 माह (₹${planDiscounted['6m']})`;
    const c4 = document.querySelector('.qr-plan-chip[data-plan-id="1y"]');
    if (c4) c4.textContent = `1 वर्ष (₹${planDiscounted['1y']})`;

    document.querySelectorAll('.qr-plan-chip').forEach(c => {
      if (c.getAttribute('data-plan-id') === planId) c.classList.add('active');
      else c.classList.remove('active');
    });
  }

  openUpiCheckoutModal(planId = '1m') {
    if (!this.user || !this.token) {
      const returnUrl = `/plans?plan=${planId}`;
      sessionStorage.setItem('pending_purchase_return', returnUrl);
      window.location.href = `/?auth=login&return_to=${encodeURIComponent(returnUrl)}&reason=purchase`;
      return;
    }

    let plan;
    let payableAmount;
    let oldPriceHtml = '';
    let note;

    if (planId === 'category' || planId === 'categories') {
      const data = this.selectedCategoryCheckout || { totalAmount: 49, categories: [{ name: 'डिक्टेशन श्रेणी' }] };
      payableAmount = data.totalAmount || 49;
      const count = (data.categories || []).length || 1;
      plan = {
        name: `डिक्टेशन पैकेज (${count} श्रेणियां)`,
        validity: 'लाइफटाइम / 1 वर्ष',
        price: payableAmount
      };
      note = `StenoMaster_${count}_Categories`;
    } else {
      const planDetails = {
        '1m': { name: 'बेसिक स्टेनो पास (1 माह)', validity: '30 दिन', price: 100 },
        '3m': { name: 'सिल्वर स्टेनो पास (3 माह)', validity: '90 दिन', price: 250 },
        '6m': { name: 'सुपर सेवर पास (6 माह)', validity: '180 दिन', price: 450 },
        '1y': { name: 'गोल्ड प्रो पास (1 वर्ष VIP)', validity: '365 दिन', price: 800 }
      };
      plan = planDetails[planId] || planDetails['1m'];
      payableAmount = plan.price;
      if (this.appliedDiscountPercent && this.appliedDiscountPercent > 0) {
        payableAmount = Math.round(plan.price * (1 - this.appliedDiscountPercent / 100));
        oldPriceHtml = `<del style="color:#94a3b8; font-size:0.85rem; margin-right:4px;">₹${plan.price}</del> <span style="background:#dcfce7; color:#15803d; font-size:0.7rem; font-weight:700; padding:1px 6px; border-radius:6px;">-${this.appliedDiscountPercent}% छूट</span>`;
      }
      note = `StenoMaster_${planId}_Pass`;
    }

    this.currentCheckoutPlanId = planId;
    this.currentCheckoutPlan = plan;
    this.currentCheckoutPayableAmount = payableAmount;

    const modalPlanName = document.getElementById('modalPlanName');
    const modalPlanValidity = document.getElementById('modalPlanValidity');
    const modalPlanOldPrice = document.getElementById('modalPlanOldPrice');
    const modalPayableAmount = document.getElementById('modalPayableAmount');
    const modalQrCaptionAmount = document.getElementById('modalQrCaptionAmount');

    if (modalPlanName) modalPlanName.textContent = plan.name;
    if (modalPlanValidity) modalPlanValidity.textContent = `वैधता: ${plan.validity} • कक्षाएं अनलॉक`;
    if (modalPlanOldPrice) modalPlanOldPrice.innerHTML = oldPriceHtml;
    if (modalPayableAmount) modalPayableAmount.textContent = `₹${payableAmount}`;
    if (modalQrCaptionAmount) modalQrCaptionAmount.textContent = `₹${payableAmount}`;

    // Dynamic UPI URI with PRE-FILLED EXACT AMOUNT!
    const upiId = '8795622714harsh@ybl';
    const upiUri = `upi://pay?pa=${upiId}&pn=StenoMaster&am=${payableAmount}.00&cu=INR&tn=${note}`;

    const qrUrl = `https://api.qrserver.com/v1/create-qr-code/?size=240x240&data=${encodeURIComponent(upiUri)}`;
    const qrImg = document.getElementById('modalDynamicQrImg');
    if (qrImg) qrImg.src = qrUrl;

    const directBtn = document.getElementById('modalDirectUpiAppBtn');
    if (directBtn) {
      directBtn.href = upiUri;
      directBtn.innerHTML = `<span>🚀 PhonePe / GPay / Paytm से सीधे पे करें (₹${payableAmount})</span>`;
    }

    const utrInput = document.getElementById('modalUtrInput');
    if (utrInput) utrInput.value = '';
    const utrMsg = document.getElementById('modalUtrMsg');
    if (utrMsg) utrMsg.style.display = 'none';

    this.openModal('directUpiPaymentModal');
  }

  async submitModalUtr() {
    if (!this.user) {
      this.openModal('loginModal');
      return;
    }

    const utrInput = document.getElementById('modalUtrInput');
    const utr = (utrInput ? utrInput.value : '').trim();
    const utrMsg = document.getElementById('modalUtrMsg');

    if (!utr || utr.length < 8) {
      this.showToast('कृपया वैध 12-अंकीय UPI UTR / Transaction ID दर्ज करें।', 'warning');
      if (utrInput) utrInput.focus();
      return;
    }

    const btn = document.getElementById('modalSubmitUtrBtn');
    if (btn) {
      btn.disabled = true;
      btn.textContent = 'सत्यापित हो रहा है...';
    }

    try {
      let planName = this.currentCheckoutPlan ? this.currentCheckoutPlan.name : 'StenoMaster Pro Pass';
      if (this.appliedPromoCode) {
        planName += ` [Promo: ${this.appliedPromoCode}]`;
      }
      const amount = this.currentCheckoutPayableAmount || 100;

      const res = await this.apiCall('/api/subscription/request-payment', 'POST', {
        transaction_id: utr,
        plan_name: planName,
        amount: amount,
        promo_code: this.appliedPromoCode || null
      });

      if (res && res.success) {
        if (utrMsg) {
          utrMsg.style.display = 'block';
          utrMsg.style.color = '#15803d';
          utrMsg.innerHTML = '✅ <strong>अनुरोध प्राप्त हुआ!</strong> आपका भुगतान सत्यापित होते ही प्रो सदस्यता चालू कर दी जाएगी।';
        }
        this.showToast('🎉 भुगतान अनुरोध जमा हो गया! सत्यापन के बाद आपका प्लान सक्रिय हो जाएगा।', 'success');
        setTimeout(() => {
          this.closeModal('directUpiPaymentModal');
        }, 2500);
      } else {
        if (utrMsg) {
          utrMsg.style.display = 'block';
          utrMsg.style.color = '#dc2626';
          utrMsg.textContent = (res && res.error) || 'सबमिट करने में त्रुटि आई। कृपया पुनः प्रयास करें।';
        }
        this.showToast((res && res.error) || 'त्रुटि आई', 'error');
      }
    } catch (e) {
      this.showToast('नेटवर्क त्रुटि। कृपया Telegram पर संपर्क करें।', 'error');
    } finally {
      if (btn) {
        btn.disabled = false;
        btn.textContent = 'सबमिट करें ✓';
      }
    }
  }


  async handlePaymentSubmit(e) {
    if (e) e.preventDefault();
    if (!this.user || !this.token) {
      const returnUrl = '/plans';
      sessionStorage.setItem('pending_purchase_return', returnUrl);
      window.location.href = `/?auth=login&return_to=${encodeURIComponent(returnUrl)}&reason=purchase`;
      return;
    }

    const utrInput = document.getElementById('payTransactionIdInput');
    const utr = (utrInput ? utrInput.value : '').trim();
    const amtInput = document.getElementById('payAmountInput');
    const amount = amtInput ? parseFloat(amtInput.value) || 100 : 100;
    const planNameInput = document.getElementById('payPlanNameInput');
    let planName = planNameInput ? planNameInput.value : 'StenoMaster Pro';
    if (this.appliedPromoCode) {
      planName += ` [Promo: ${this.appliedPromoCode}]`;
    }
    const msgEl = document.getElementById('paymentSubmitMsg');
    const submitBtn = document.getElementById('submitPaymentBtn');

    if (!utr || utr.length < 8) {
      this.showToast('कृपया वैध 12-अंकीय UPI UTR / Transaction ID दर्ज करें।', 'warning');
      if (utrInput) utrInput.focus();
      return;
    }

    if (submitBtn) {
      submitBtn.disabled = true;
      submitBtn.textContent = 'सत्यापित हो रहा है... ⏳';
    }

    try {
      const res = await this.apiCall('/api/subscription/request-payment', 'POST', {
        transaction_id: utr,
        plan_name: planName,
        amount: amount,
        promo_code: this.appliedPromoCode || null
      });

      if (res && res.success) {
        if (msgEl) {
          msgEl.style.display = 'block';
          msgEl.style.color = '#15803d';
          msgEl.innerHTML = '✅ <strong>अनुरोध प्राप्त हुआ!</strong> आपका भुगतान सत्यापित होते ही प्रो सदस्यता चालू कर दी जाएगी।';
        }
        this.showToast('🎉 भुगतान अनुरोध जमा हो गया! सत्यापन के बाद आपका प्लान सक्रिय हो जाएगा।', 'success');
        if (utrInput) utrInput.value = '';
      } else {
        throw new Error(res?.error || 'भुगतान अनुरोध दर्ज नहीं हो सका।');
      }
    } catch (err) {
      this.showToast(err.message || 'UTR सबमिशन विफल रहा।', 'error');
      if (msgEl) {
        msgEl.style.display = 'block';
        msgEl.style.color = '#dc2626';
        msgEl.textContent = 'त्रुटि: ' + (err.message || 'सबमिशन विफल रहा।');
      }
    } finally {
      if (submitBtn) {
        submitBtn.disabled = false;
        submitBtn.textContent = 'मैन्युअल UTR सबमिट करें';
      }
    }
  }

  proceedToCashfreePg() {
    // Cashfree disabled - direct UPI only
    this.showToast('सीधा UPI व QR कोड भुगतान उपलब्ध है।', 'info');
  }

  copyUpiId() {
    navigator.clipboard.writeText('8795622714harsh@ybl');
    this.showToast('UPI ID (8795622714harsh@ybl) कॉपी हो गई!', 'success');
  }

  async initiateCashfreePayment(planId = '1m') {
    if (!this.user || !this.token) {
      const returnUrl = `/plans?plan=${planId}`;
      sessionStorage.setItem('pending_purchase_return', returnUrl);
      window.location.href = `/?auth=login&return_to=${encodeURIComponent(returnUrl)}&reason=purchase`;
      return;
    }

    const planPrices = { '1m': 100, '3m': 250, '6m': 450, '1y': 800 };
    const planDays = { '1m': 30, '3m': 90, '6m': 180, '1y': 365 };
    const coins = this.currentGoldCoins || 0;
    const required = planPrices[planId] || 100;

    // Check if user has enough coins to get it 100% free
    if (coins >= required) {
      const ask = confirm(`🎉 बधाई! आपके पास ${coins} गोल्ड कॉइन्स हैं! क्या आप इस ₹${required} के प्लान को 100% मुफ़्त (0 रुपये) में कॉइन्स से अनलॉक करना चाहते हैं?`);
      if (ask) {
        await this.purchaseWithCoins(planId);
        return;
      }
    }

    this.showToast('Cashfree पेमेंट लोड हो रहा है... 🔐', 'info');
    try {
      const returnUrl = `${window.location.origin}/?order_id={order_id}`;
      const payload = {
        plan_id: planId,
        plan_days: planDays[planId] || 30,
        return_url: returnUrl
      };
      if (this.appliedPromoCode) {
        payload.promo_code = this.appliedPromoCode;
      }
      const res = await this.apiCall('/api/payment/cashfree/create-order', 'POST', payload);

      if (res && res.payment_session_id && window.Cashfree) {
        const cashfree = window.Cashfree({
          mode: res.cashfree_env === 'PRODUCTION' ? 'production' : 'sandbox'
        });
        cashfree.checkout({
          paymentSessionId: res.payment_session_id,
          redirectTarget: '_self'
        });
      } else if (res && res.payment_link) {
        window.location.href = res.payment_link;
      } else {
        if (typeof this.openQrPaymentModal === 'function') {
          this.openQrPaymentModal(planId);
        } else {
          this.showToast('भुगतान गेटवे आरंभ नहीं हो सका। कृपया पुनः प्रयास करें।', 'error');
        }
      }
    } catch (err) {
      if (typeof this.openQrPaymentModal === 'function') {
        this.openQrPaymentModal(planId);
      } else {
        this.showToast('भुगतान आरंभ विफल: ' + (err.message || ''), 'error');
      }
    }
  }

  toggleOtgMode() {
    if (window.stenoTypingEngine) {
      window.stenoTypingEngine.toggleOtgMode();
    }
  }

  togglePracticeFullscreen() {
    if (window.stenoTypingEngine) {
      window.stenoTypingEngine.toggleFullScreen();
    }
  }

  toggleMobilePlayer() {
    if (window.stenoTypingEngine) {
      window.stenoTypingEngine.toggleMobilePlayer();
    }
  }

  // -------------------------------------------------------------------------
  // Continue Practice Helper (Always Resumes or Starts First Passage)
  // -------------------------------------------------------------------------
  continueLastPractice() {
    let pId = localStorage.getItem('stenomaster_last_passage_id');
    if (!pId && this.allPassages && this.allPassages.length > 0) {
      pId = this.allPassages[0].id;
    }
    if (!pId) pId = 47; // Default Ramdhari Gupta Khand 1 Class 1
    this.openPractice(pId);
  }

  openSpeedPractice(wpm) {
    const targetSpeed = parseInt(wpm, 10) || 0;
    this.activeClassesSpeedFilter = targetSpeed;
    this.navigate('classes', targetSpeed ? { speed: targetSpeed } : {});
    setTimeout(() => {
      this.filterClassesBySpeed(targetSpeed);
    }, 30);
  }

  syncSpeedChipsUI(wpm) {
    const target = parseInt(wpm, 10) || 0;
    document.querySelectorAll('.desktop-speed-chip').forEach(btn => {
      const btnSpeed = parseInt(btn.getAttribute('data-speed') || '0', 10);
      btn.classList.toggle('btn-primary', btnSpeed === target);
      btn.classList.toggle('btn-secondary', btnSpeed !== target);
    });
    document.querySelectorAll('.mobile-speed-chip').forEach(btn => {
      const oc = btn.getAttribute('onclick') || '';
      const isMatch = oc.includes(`(${target},`) || (target === 0 && oc.includes('(0,'));
      btn.classList.toggle('active', isMatch);
    });
  }

  filterClassesMobile(query) {
    const q = (query || '').toLowerCase().trim();
    const catList = document.getElementById('classesCategoriesList');
    if (!catList) return;
    const cards = catList.querySelectorAll('.category-series-card, .series-card, .category-row-card');
    cards.forEach(card => {
      const text = card.textContent.toLowerCase();
      if (!q || text.includes(q)) {
        card.style.display = 'flex';
      } else {
        card.style.display = 'none';
      }
    });
  }

  filterClassesBySpeed(wpm, btnEl) {
    const targetWpm = parseInt(wpm, 10) || 0;
    this.activeClassesSpeedFilter = targetWpm;
    this.syncSpeedChipsUI(targetWpm);
    if (btnEl && btnEl.classList.contains('mobile-speed-chip')) {
      document.querySelectorAll('.mobile-speed-chip').forEach(c => c.classList.remove('active'));
      btnEl.classList.add('active');
    }
    const catList = document.getElementById('classesCategoriesList');
    if (!catList) return;
    const cards = catList.querySelectorAll('.category-series-card, .series-card, .category-row-card');
    cards.forEach(card => {
      if (!targetWpm || targetWpm === 0) {
        card.style.display = 'flex';
      } else {
        const text = card.textContent;
        let speedMatch = text.includes(`${targetWpm} WPM`) || text.includes(`${targetWpm} शब्द`) || text.includes(`गति ${targetWpm}`);
        if (!speedMatch && (targetWpm === 80 || targetWpm === 100)) {
          speedMatch = text.includes('80 - 100') || text.includes('80-100');
        }
        card.style.display = speedMatch ? 'flex' : 'none';
      }
    });
  }

  switchClassesLang(lang, btnEl) {
    if (btnEl) {
      document.querySelectorAll('.mobile-lang-tab-btn').forEach(b => b.classList.remove('active'));
      btnEl.classList.add('active');
    }
    const catList = document.getElementById('classesCategoriesList');
    if (!catList) return;
    const cards = catList.querySelectorAll('.category-series-card, .series-card, .category-row-card');
    cards.forEach(card => {
      const text = card.textContent.toLowerCase();
      if (lang === 'hi') {
        const isEnglish = text.includes('english') || text.includes('kailash chandra') || text.includes('progressive');
        card.style.display = isEnglish ? 'none' : '';
      } else {
        const isEnglish = text.includes('english') || text.includes('kailash chandra') || text.includes('progressive');
        card.style.display = isEnglish ? '' : 'none';
      }
    });
  }

  // -------------------------------------------------------------------------
  // Cashfree Order Verification Callback
  // -------------------------------------------------------------------------
  async verifyCashfreeOrder(orderId) {
    if (!orderId) return;
    this.showToast('भुगतान स्थिति जांची जा रही है... 🔐', 'info');
    try {
      const res = await this.apiCall('/api/payment/cashfree/verify', 'POST', { order_id: orderId });
      if (res && res.success) {
        this.showToast('🎉 बधाई! आपकी सदस्यता सफलतापूर्वक सक्रिय हो गई है!', 'success');
        await this.fetchCurrentUser();
        await this.loadCategories();
        await this.loadPassages(true);
        this.updateHeaderPlanBadge();
      } else {
        const msg = res?.message || res?.error || 'भुगतान सत्यापन पूर्ण नहीं हो सका।';
        this.showToast(`सूचना: ${msg}`, 'warning');
      }
    } catch (err) {
      console.warn('Cashfree verification failed:', err);
      // Soft fail: refresh current user state in case webhook already processed it
      await this.fetchCurrentUser().catch(() => {});
      this.updateHeaderPlanBadge();
    }
  }

  // =========================================================================
  // TELEGRAM & WHATSAPP STYLE ALL-STUDENTS GROUP CHAT METHODS
  // =========================================================================

  filterCommunityTag(tag) {
    this.communityTag = tag;
    document.querySelectorAll('#communityTagsFilter .tg-cat-btn').forEach(btn => {
      btn.classList.toggle('active', btn.getAttribute('data-tag') === tag);
    });
    this.loadCommunityPosts(true);
  }

  toggleEmojiBar() {
    const dock = document.getElementById('tgQuickEmojiDock');
    if (dock) {
      dock.style.display = (dock.style.display === 'none' || dock.style.display === '') ? 'flex' : 'none';
    }
  }

  setupCommunityViewportKeyboard() {
    if (this._commViewportKeyboardBound) return;
    this._commViewportKeyboardBound = true;

    if (window.visualViewport) {
      window.visualViewport.addEventListener('resize', () => {
        if (this.activeView !== 'community') return;
        const chatWrap = document.querySelector('.tg-chat-app-wrapper');
        const bottomNav = document.querySelector('.mobile-bottom-nav');
        if (!chatWrap) return;

        // When virtual keyboard opens on mobile, visualViewport height shrinks significantly
        const isKeyboardOpen = window.visualViewport.height < (window.innerHeight - 150);
        if (isKeyboardOpen) {
          const keyboardH = window.innerHeight - window.visualViewport.height;
          chatWrap.style.height = `${window.visualViewport.height - 56}px`;
          if (bottomNav) bottomNav.style.display = 'none';
        } else {
          chatWrap.style.height = '';
          if (bottomNav && window.innerWidth <= 640) bottomNav.style.display = 'grid';
        }
        setTimeout(() => this.scrollChatToBottom(false), 80);
      });
    }

    const textarea = document.getElementById('commPostTextarea');
    if (textarea) {
      textarea.addEventListener('focus', () => {
        setTimeout(() => this.scrollChatToBottom(true), 250);
      });
    }
  }

  insertCommunityEmoji(emoji) {
    const textarea = document.getElementById('commPostTextarea');
    if (!textarea) return;
    const start = textarea.selectionStart || textarea.value.length;
    const end = textarea.selectionEnd || textarea.value.length;
    const text = textarea.value;
    textarea.value = text.substring(0, start) + emoji + text.substring(end);
    textarea.focus();
    const newPos = start + emoji.length;
    textarea.setSelectionRange(newPos, newPos);
    this.autoResizeChatInput(textarea);
  }

  autoResizeChatInput(el) {
    if (!el) return;
    el.style.height = 'auto';
    el.style.height = Math.min(el.scrollHeight, 90) + 'px';
  }

  handleChatInputKeydown(event) {
    if (event.key === 'Enter' && !event.shiftKey) {
      event.preventDefault();
      this.submitCommunityPost();
    }
  }

  handleCommunityPhotoFileSelected(event) {
    const file = event.target.files && event.target.files[0];
    if (!file) return;

    if (!file.type.startsWith('image/')) {
      this.showToast('कृपया केवल इमेज (.jpg, .png, .webp) फ़ाइल चुनें।', 'error');
      return;
    }

    if (file.size > 8 * 1024 * 1024) {
      this.showToast('फ़ोटो का आकार 8MB से अधिक नहीं होना चाहिए।', 'error');
      return;
    }

    const reader = new FileReader();
    reader.onload = (e) => {
      const rawDataUrl = e.target.result;
      try {
        const img = new Image();
        img.onload = () => {
          const maxDim = 1400;
          let w = img.width;
          let h = img.height;
          if (w > maxDim || h > maxDim) {
            if (w > h) {
              h = Math.round((h * maxDim) / w);
              w = maxDim;
            } else {
              w = Math.round((w * maxDim) / h);
              h = maxDim;
            }
          }
          const canvas = document.createElement('canvas');
          canvas.width = w;
          canvas.height = h;
          const ctx = canvas.getContext('2d');
          ctx.fillStyle = '#ffffff';
          ctx.fillRect(0, 0, w, h);
          ctx.drawImage(img, 0, 0, w, h);
          const compressedDataUrl = canvas.toDataURL('image/jpeg', 0.85);

          this.selectedCommunityImage = {
            filename: (file.name || 'steno_photo.jpg').replace(/\.[^.]+$/, '') + '.jpg',
            data: compressedDataUrl
          };

          const previewBox = document.getElementById('commImagePreviewContainer');
          const previewImg = document.getElementById('commImagePreviewImg');
          const previewName = document.getElementById('commImagePreviewName');
          if (previewBox && previewImg && previewName) {
            previewImg.src = compressedDataUrl;
            previewName.textContent = file.name;
            previewBox.style.display = 'flex';
          }
        };
        img.onerror = () => {
          this.selectedCommunityImage = { filename: file.name, data: rawDataUrl };
        };
        img.src = rawDataUrl;
      } catch (err) {
        this.selectedCommunityImage = { filename: file.name, data: rawDataUrl };
      }
    };
    reader.readAsDataURL(file);
  }

  removeCommunitySelectedImage() {
    this.selectedCommunityImage = null;
    const previewBox = document.getElementById('commImagePreviewContainer');
    const fileInput = document.getElementById('commPhotoFileInput');
    if (previewBox) previewBox.style.display = 'none';
    if (fileInput) fileInput.value = '';
  }

  replyToCommunityMessage(postId, authorName, snippet) {
    this.activeReply = {
      postId: postId,
      authorName: authorName,
      snippet: (snippet || '').substring(0, 70)
    };

    const banner = document.getElementById('tgReplyingBanner');
    const nameEl = document.getElementById('tgReplyingToName');
    const snipEl = document.getElementById('tgReplyingToSnippet');
    if (banner && nameEl && snipEl) {
      nameEl.textContent = `~ ${authorName}`;
      snipEl.textContent = this.activeReply.snippet;
      banner.style.display = 'flex';
    }

    const input = document.getElementById('commPostTextarea');
    if (input) {
      input.focus();
    }
  }

  cancelCommunityReply() {
    this.activeReply = null;
    const banner = document.getElementById('tgReplyingBanner');
    if (banner) banner.style.display = 'none';
  }

  toggleCommunitySearch() {
    const drawer = document.getElementById('tgSearchDrawer');
    if (!drawer) return;
    const isHidden = drawer.style.display === 'none' || drawer.style.display === '';
    drawer.style.display = isHidden ? 'flex' : 'none';
    if (isHidden) {
      const input = document.getElementById('tgSearchInput');
      if (input) input.focus();
    }
  }

  searchCommunityMessages() {
    const input = document.getElementById('tgSearchInput');
    const q = input ? input.value.trim() : '';
    this.communitySearchQuery = q;
    this.loadCommunityPosts(true);
  }

  clearCommunitySearch() {
    const input = document.getElementById('tgSearchInput');
    if (input) input.value = '';
    this.communitySearchQuery = '';
    const drawer = document.getElementById('tgSearchDrawer');
    if (drawer) drawer.style.display = 'none';
    this.loadCommunityPosts(true);
  }

  scrollChatToBottom(smooth = true) {
    const viewport = document.getElementById('communityChatViewport');
    if (viewport) {
      viewport.scrollTo({
        top: viewport.scrollHeight,
        behavior: smooth ? 'smooth' : 'auto'
      });
    }
  }

  handleChatScroll(viewport) {
    const btn = document.getElementById('tgScrollBottomBtn');
    if (!btn || !viewport) return;
    const distanceFromBottom = viewport.scrollHeight - (viewport.scrollTop + viewport.clientHeight);
    btn.style.display = distanceFromBottom > 140 ? 'flex' : 'none';
  }

  scrollToPinnedMessage() {
    if (!this.pinnedPostId) return;
    const el = document.getElementById(`tgMsgRow_${this.pinnedPostId}`);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'center' });
      el.classList.add('is-highlighted');
      setTimeout(() => el.classList.remove('is-highlighted'), 2000);
    }
  }

  dismissPinnedBanner() {
    const banner = document.getElementById('tgPinnedMessageBar');
    if (banner) banner.style.display = 'none';
  }

  playChatSound(type = 'sent') {
    try {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return;
      if (!this._commAudioCtx) {
        this._commAudioCtx = new AudioCtx();
      }
      if (this._commAudioCtx.state === 'suspended') {
        this._commAudioCtx.resume();
      }
      const ctx = this._commAudioCtx;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.connect(gain);
      gain.connect(ctx.destination);

      const now = ctx.currentTime;
      if (type === 'sent') {
        // Subtle Telegram-style sent tick (880Hz -> 1200Hz, 35ms)
        osc.type = 'sine';
        osc.frequency.setValueAtTime(880, now);
        osc.frequency.exponentialRampToValueAtTime(1200, now + 0.035);
        gain.gain.setValueAtTime(0.05, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.035);
        osc.start(now);
        osc.stop(now + 0.035);
      } else {
        // Subtle incoming message chime (587Hz -> 880Hz, 70ms)
        osc.type = 'sine';
        osc.frequency.setValueAtTime(587.33, now);
        osc.frequency.setValueAtTime(880, now + 0.035);
        gain.gain.setValueAtTime(0.07, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.08);
        osc.start(now);
        osc.stop(now + 0.08);
      }
    } catch (e) {
      // Audio context blocked or not permitted; fail silently
    }
  }

  startCommunityRealtimeSync() {
    this.stopCommunityRealtimeSync();

    // High-speed real-time polling every 2.5 seconds (2500ms)
    this._commChatPoller = setInterval(() => {
      if (this.activeView === 'community' && !document.hidden) {
        this.syncCommunityNewMessages();
      }
    }, 2500);

    // Sync immediately when window/tab is focused
    if (!this._commVisibilityBound) {
      this._commVisibilityBound = true;
      document.addEventListener('visibilitychange', () => {
        if (!document.hidden && this.activeView === 'community') {
          this.syncCommunityNewMessages();
        }
      });
    }
  }

  stopCommunityRealtimeSync() {
    if (this._commChatPoller) {
      clearInterval(this._commChatPoller);
      this._commChatPoller = null;
    }
  }

  async syncCommunityNewMessages() {
    if (this._isCommPolling || this.activeView !== 'community') return;
    // When filtered by specific category or search query, skip incremental sync
    if ((this.communityTag && this.communityTag !== 'सभी') || this.communitySearchQuery) {
      return;
    }
    if (!this.lastCommunityPostId) {
      return this.loadCommunityPosts(false);
    }

    this._isCommPolling = true;
    try {
      const res = await this.apiCall(`/api/community/posts?since_id=${this.lastCommunityPostId}&order=asc`);
      const newPosts = (res && res.posts) || [];
      if (newPosts.length > 0) {
        const feedEl = document.getElementById('communityPostsFeed');
        const currentUserId = this.user ? (this.user.user_id || this.user.id) : null;
        const isAdmin = Boolean(this.user && this.user.role === 'admin');

        // Check if user is scrolled near the bottom of chat viewport
        const viewport = document.getElementById('communityChatViewport');
        const isNearBottom = viewport ? (viewport.scrollHeight - viewport.scrollTop - viewport.clientHeight < 250) : true;
        let hasIncomingFromOthers = false;

        newPosts.forEach(post => {
          // If already in DOM (e.g. from optimistic instant send)
          const existingRow = document.getElementById(`tgMsgRow_${post.id}`);
          if (existingRow) {
            this.lastCommunityPostId = Math.max(this.lastCommunityPostId, post.id);
            return;
          }

          if (feedEl) {
            // Remove empty state placeholder if present
            const emptyState = feedEl.querySelector('.comm-empty-state');
            if (emptyState) feedEl.innerHTML = '';

            let s = String(post.created_at || '').trim();
            if (s && !s.endsWith('Z') && !s.includes('+') && !s.match(/-\d{2}:\d{2}$/)) {
              s += 'Z';
            }
            const d = new Date(s);
            const postDateKey = !isNaN(d.getTime()) ? d.toDateString() : 'today';
            if (!this._lastRenderedDateKey || this._lastRenderedDateKey !== postDateKey) {
              feedEl.insertAdjacentHTML('beforeend', `<div class="tg-date-pill">${this.formatDatePill(post.created_at)}</div>`);
              this._lastRenderedDateKey = postDateKey;
            }

            const rowHtml = this.buildSingleCommunityPostHtml(post, currentUserId, isAdmin);
            feedEl.insertAdjacentHTML('beforeend', rowHtml);
          }

          if (!this.communityPosts) this.communityPosts = [];
          this.communityPosts.push(post);
          this.lastCommunityPostId = Math.max(this.lastCommunityPostId, post.id);

          if (post.user_id !== currentUserId) {
            hasIncomingFromOthers = true;
          }
        });

        if (hasIncomingFromOthers) {
          this.playChatSound('received');
        }

        if (isNearBottom) {
          this.scrollChatToBottom(true);
        }
      }
    } catch (err) {
      console.warn('Realtime chat sync warning:', err);
    } finally {
      this._isCommPolling = false;
    }
  }

  async loadCommunityPosts(forceRefresh = false) {
    if (!this.user) {
      const feedEl = document.getElementById('communityPostsFeed');
      if (feedEl) {
        feedEl.innerHTML = `
          <div class="tg-date-pill">${this.formatDatePill(new Date().toISOString())}</div>
          <div class="tg-msg-row incoming" style="max-width: 90%; align-self: center; margin: 24px auto; text-align: center;">
            <div class="tg-msg-bubble" style="background:#ffffff; border-radius:14px; padding:22px; box-shadow:0 4px 15px rgba(0,0,0,0.06); border: 1px solid #e2e8f0;">
              <div style="font-size: 2.2rem; margin-bottom: 8px;">🔒 💬</div>
              <strong style="color:#0f172a; font-size: 1rem; display:block; margin-bottom: 6px;">StenoMaster कम्युनिटी चैट</strong>
              <p style="font-size: 0.82rem; color:#64748b; margin: 0 0 14px 0; line-height: 1.5;">
                ऑल-इंडिया स्टेनो छात्रों से जुड़ने, आउटलाइन्स पूछने और चर्चा में भाग लेने के लिए कृपया लॉगिन करें।
              </p>
              <button type="button" class="btn-primary btn-sm" onclick="app.openModal('loginModal')" style="border-radius:18px; padding:8px 22px; font-weight:600;">
                🔑 लॉगिन / रजिस्टर करें
              </button>
            </div>
          </div>
        `;
      }
      this.openModal('loginModal');
      return;
    }

    const feedEl = document.getElementById('communityPostsFeed');
    if (forceRefresh && feedEl && (!this.communityPosts || this.communityPosts.length === 0)) {
      feedEl.innerHTML = `
        <div class="comm-feed-loading">
          <div class="comm-spinner"></div>
          <span>ग्रुप संदेश लोड हो रहे हैं...</span>
        </div>
      `;
    }

    try {
      let url = '/api/community/posts?limit=80&order=asc';
      if (this.communityTag && this.communityTag !== 'सभी') {
        url += `&tag=${encodeURIComponent(this.communityTag)}`;
      }
      if (this.communitySearchQuery) {
        url += `&search=${encodeURIComponent(this.communitySearchQuery)}`;
      }

      const res = await this.apiCall(url);
      const posts = (res && res.posts) || [];
      this.communityPosts = posts;

      this.renderCommunityPosts(posts);

      // Handle Pinned Message Strip
      const pinnedPost = posts.slice().reverse().find(p => p.is_pinned);
      const pinnedBar = document.getElementById('tgPinnedMessageBar');
      const pinnedText = document.getElementById('tgPinnedMessageText');
      if (pinnedPost && pinnedBar && pinnedText) {
        this.pinnedPostId = pinnedPost.id;
        pinnedText.textContent = pinnedPost.content || 'पिन की गई स्टेनो आउटलाइन';
        pinnedBar.style.display = 'flex';
      } else if (pinnedBar) {
        pinnedBar.style.display = 'none';
      }

      // Automatically scroll to bottom on load / refresh
      setTimeout(() => this.scrollChatToBottom(false), 50);

      // Setup mobile keyboard auto-resizing
      this.setupCommunityViewportKeyboard();

      // Setup high-speed real-time polling
      this.startCommunityRealtimeSync();
    } catch (err) {
      console.error('Failed to load community chat:', err);
      if (feedEl && (!this.communityPosts || this.communityPosts.length === 0)) {
        feedEl.innerHTML = `
          <div class="comm-empty-state" style="background:#fff; border-radius:12px; padding:30px; text-align:center;">
            <div style="font-size:2rem; margin-bottom:8px;">⚠️</div>
            <p>चैट लोड करने में समस्या आई: ${this.escapeHtml(err.message || 'नेटवर्क समस्या')}</p>
            <button class="btn-primary btn-sm" onclick="stenoApp.loadCommunityPosts(true)" style="margin-top:10px;">पुनः प्रयास करें</button>
          </div>
        `;
      }
    }
  }

  buildSingleCommunityPostHtml(post, currentUserId, isAdmin) {
    if (!currentUserId && this.user) {
      currentUserId = this.user.user_id != null ? this.user.user_id : this.user.id;
    }
    const isMe = Boolean(currentUserId && String(currentUserId) === String(post.user_id));
    if (isAdmin === undefined && this.user) {
      isAdmin = Boolean(this.user.role === 'admin');
    }
    const authorName = post.display_name || post.username || 'विद्यार्थी';
    const initial = authorName.charAt(0).toUpperCase();
    const isPostAdmin = post.role === 'admin';
    const isProAuthor = post.role === 'admin' || post.subscription_status === 'active';
    const timeStr = this.formatChatTime(post.created_at);
    const isLiked = Boolean(post.is_liked);
    const isPinned = Boolean(post.is_pinned);
    const isSolved = Boolean(post.is_solved);
    const isPending = Boolean(post.is_pending);
    const tag = post.category_tag || 'सामान्य';
    const colorIndex = Math.abs((post.user_id || 1) * 31) % 7;

    return `
      <div class="tg-msg-row ${isMe ? 'outgoing' : 'incoming'}" id="tgMsgRow_${post.id}">
        ${!isMe ? `
          <div class="tg-sender-avatar" title="${this.escapeHtml(authorName)}">
            ${initial}
          </div>
        ` : ''}

        <div class="tg-msg-bubble ${isPinned ? 'is-pinned-post' : ''}">
          <!-- Bubble Header -->
          <div class="tg-bubble-header">
            <span class="tg-sender-name ${isMe ? '' : 'sender-color-' + colorIndex}">
              ~ ${this.escapeHtml(authorName)}
            </span>
            <div class="tg-meta-chips">
              ${isPostAdmin ? '<span class="tg-role-chip admin">🛡️ Admin</span>' : ''}
              ${!isPostAdmin && isProAuthor ? '<span class="tg-role-chip pro">👑 Pro</span>' : ''}
              ${tag !== 'सामान्य' ? `<span class="tg-tag-chip">${this.escapeHtml(tag)}</span>` : ''}
            </div>
          </div>

          <!-- Telegram / WhatsApp Quote Banner (if replying to another message) -->
          ${post.reply_to_author ? `
            <div class="tg-msg-quote" onclick="stenoApp.scrollToMessage(${post.reply_to_id})">
              <div class="tg-quote-author">~ ${this.escapeHtml(post.reply_to_author)}</div>
              <div class="tg-quote-text">${this.escapeHtml(post.reply_to_snippet || '')}</div>
            </div>
          ` : ''}

          <!-- Telegram Style Photo Message Bubble -->
          ${post.image_url ? `
            <div class="tg-photo-bubble-wrap" onclick="stenoApp.openCommunityImageZoom('${this.escapeHtml(post.image_url)}')">
              <img src="${this.escapeHtml(post.image_url)}" alt="Steno Outline Photo" class="tg-msg-photo-img" loading="lazy" onerror="this.onerror=null; this.closest('.tg-photo-bubble-wrap').style.display='none';">
              <div class="tg-photo-overlay-badge">
                <span>🔍 बड़ा देखें</span>
              </div>
            </div>
          ` : ''}

          <!-- Message Text -->
          ${post.content ? `
            <div class="tg-msg-text notranslate" translate="no" lang="hi">
              ${this.formatCommunityContent(post.content)}
            </div>
          ` : ''}

          <!-- Bubble Footer -->
          <div class="tg-bubble-footer">
            <div class="tg-bubble-actions">
              <button type="button" class="tg-action-icon" onclick="stenoApp.replyToCommunityMessage(${post.id}, '${this.escapeHtml(authorName)}', '${this.escapeHtml(post.content || 'फ़ोटो')}')" title="उत्तर दें (Reply)">
                ↩️
              </button>
              <button type="button" class="tg-action-icon" onclick="stenoApp.toggleCommunityPostLike(${post.id})" title="लाइक करें">
                ${isLiked ? '❤️' : '🤍'}
              </button>
              ${(isMe || isAdmin) ? `
                <button type="button" class="tg-action-icon" onclick="stenoApp.deleteCommunityPost(${post.id})" title="मैसेज हटाएं">
                  🗑️
                </button>
              ` : ''}
              ${isAdmin ? `
                <button type="button" class="tg-action-icon" onclick="stenoApp.adminTogglePinPost(${post.id})" title="${isPinned ? 'अनपिन करें' : 'पिन करें'}">
                  📌
                </button>
              ` : ''}
            </div>

            ${isSolved ? '<span class="tg-solved-badge" title="समाधान प्राप्त">✓ हल हुआ</span>' : ''}
            <span>${timeStr}</span>
            ${isMe ? `
              <span class="tg-ticks ${isPending ? 'pending' : 'delivered'}" title="${isPending ? 'भेजा जा रहा है...' : 'वितरित'}">
                ${isPending ? '⏱️' : '✓✓'}
              </span>
            ` : ''}
          </div>

          <!-- Floating Reaction Badge -->
          <div class="tg-msg-reaction ${isLiked ? 'liked' : ''}" style="${post.likes_count > 0 ? '' : 'display:none;'}" onclick="stenoApp.toggleCommunityPostLike(${post.id})" title="${post.likes_count || 0} छात्रों को पसंद आया">
            <span>❤️</span> <span>${post.likes_count || 0}</span>
          </div>
        </div>
      </div>
    `;
  }

  renderCommunityPosts(posts) {
    const feedEl = document.getElementById('communityPostsFeed');
    if (!feedEl) return;

    const currentUserId = this.user ? (this.user.user_id || this.user.id) : null;
    const isAdmin = Boolean(this.user && this.user.role === 'admin');
    const userName = this.user ? (this.user.display_name || this.user.username || 'विद्यार्थी') : 'विद्यार्थी';

    // Check if this user is a "new user" (has never posted a message in the community)
    let hasUserPosted = false;
    if (currentUserId) {
      const storedPosted = localStorage.getItem('sm_has_posted_community_' + currentUserId);
      const postedInFeed = Array.isArray(posts) && posts.some(p => (p.user_id === currentUserId));
      hasUserPosted = Boolean(storedPosted || postedInFeed);
    }
    const isNewUser = !hasUserPosted;

    // Build Welcome Message HTML (ONLY FOR NEW USERS)
    const welcomeCardHtml = isNewUser ? `
      <div id="tgWelcomeCard" class="tg-msg-row incoming" style="max-width: 92%; align-self: center; margin: 12px auto; animation: tgMsgFadeIn 0.3s ease;">
        <div class="tg-msg-bubble" style="text-align: center; background: linear-gradient(135deg, #ffffff 0%, #f0fdf4 100%); border: 1.5px solid #86efac; border-radius: 16px; padding: 18px 16px; box-shadow: 0 4px 15px rgba(22, 163, 74, 0.08);">
          <div style="font-size: 2.2rem; margin-bottom: 6px;">👋 ✍️</div>
          <div style="display:inline-block; background:#dcfce7; color:#15803d; font-size:0.72rem; font-weight:700; padding:2px 10px; border-radius:12px; margin-bottom:8px; text-transform:uppercase; letter-spacing:0.5px;">
            नया छात्र स्वागत
          </div>
          <strong style="display:block; color:#0f172a; font-size: 1rem; margin-bottom: 6px;">
            ${userName ? 'नमस्ते ' + this.escapeHtml(userName) + '! ' : ''}StenoMaster ऑल-इंडिया कम्युनिटी में आपका स्वागत है!
          </strong>
          <p style="font-size: 0.82rem; color:#475569; margin: 0 0 12px 0; line-height: 1.5;">
            यहाँ आप रामधारी खंड 1 व 2, SSC, UPSSSC, हाईकोर्ट परीक्षा के कठिन शब्दों की आउटलाइन्स पूछ सकते हैं अथवा नोटबुक की फ़ोटो भेजकर साथी छात्रों से सहायता ले सकते हैं।
          </p>
          <div style="background:#ffffff; border:1px dashed #cbd5e1; border-radius:10px; padding:8px 12px; margin-bottom:12px; font-size:0.78rem; color:#64748b;">
            💡 <em>नीचे अपना पहला सवाल, आउटलाइन या 'नमस्ते' लिखकर भेजें। पहला संदेश भेजते ही यह वेलकम कार्ड स्वतः हट जाएगा।</em>
          </div>
          <button type="button" class="btn-primary btn-sm" onclick="const ta = document.getElementById('commPostTextarea'); if(ta){ ta.focus(); ta.placeholder='अपना पहला संदेश यहाँ लिखें...'; }" style="border-radius:20px; padding:7px 18px; font-size:0.85rem; font-weight:600; box-shadow: 0 2px 8px rgba(2, 132, 199, 0.25);">
            💬 पहला सवाल या संदेश लिखें
          </button>
        </div>
      </div>
    ` : '';

    if (!posts || posts.length === 0) {
      if (isNewUser) {
        feedEl.innerHTML = `
          <div class="tg-date-pill">${this.formatDatePill(new Date().toISOString())}</div>
          ${welcomeCardHtml}
        `;
      } else {
        feedEl.innerHTML = `
          <div class="tg-date-pill">${this.formatDatePill(new Date().toISOString())}</div>
          <div class="tg-msg-row incoming" style="max-width: 90%; align-self: center; margin: 24px auto; text-align: center;">
            <div class="tg-msg-bubble" style="background:#ffffff; border-radius:12px; padding:18px 24px; color:#64748b; font-size:0.86rem; box-shadow:0 2px 8px rgba(0,0,0,0.04);">
              💬 कम्युनिटी चैट में अभी कोई नया संदेश नहीं है। नीचे से चर्चा शुरू करें!
            </div>
          </div>
        `;
      }
      this.lastCommunityPostId = 0;
      return;
    }

    const htmlParts = [];
    let lastDateKey = null;

    posts.forEach(post => {
      let s = String(post.created_at || '').trim();
      if (s && !s.endsWith('Z') && !s.includes('+') && !s.match(/-\d{2}:\d{2}$/)) {
        s += 'Z';
      }
      const d = new Date(s);
      const dateKey = !isNaN(d.getTime()) ? d.toDateString() : 'today';
      if (dateKey !== lastDateKey) {
        htmlParts.push(`<div class="tg-date-pill">${this.formatDatePill(post.created_at)}</div>`);
        lastDateKey = dateKey;
      }
      htmlParts.push(this.buildSingleCommunityPostHtml(post, currentUserId, isAdmin));
    });

    if (isNewUser) {
      htmlParts.push(welcomeCardHtml);
    }

    this._lastRenderedDateKey = lastDateKey;
    feedEl.innerHTML = htmlParts.join('');

    // Track highest post ID
    const validIds = posts.map(p => (typeof p.id === 'number' ? p.id : parseInt(p.id, 10))).filter(id => !isNaN(id) && id > 0);
    this.lastCommunityPostId = validIds.length > 0 ? Math.max(...validIds) : 0;
  }

  scrollToMessage(msgId) {
    if (!msgId) return;
    const el = document.getElementById(`tgMsgRow_${msgId}`);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'center' });
      el.style.transition = 'background 0.3s';
      el.style.background = 'rgba(2, 132, 199, 0.15)';
      setTimeout(() => { el.style.background = 'transparent'; }, 1500);
    }
  }

  formatDatePill(isoStr) {
    if (!isoStr) return 'आज';
    try {
      let s = String(isoStr).trim();
      if (!s.endsWith('Z') && !s.includes('+') && !s.match(/-\d{2}:\d{2}$/)) {
        s += 'Z';
      }
      const d = new Date(s);
      if (isNaN(d.getTime())) return 'आज';

      const today = new Date();
      const yesterday = new Date();
      yesterday.setDate(today.getDate() - 1);

      const isToday = d.toDateString() === today.toDateString();
      const isYesterday = d.toDateString() === yesterday.toDateString();

      const months = ['जनवरी', 'फ़रवरी', 'मार्च', 'अप्रैल', 'मई', 'जून', 'जुलाई', 'अगस्त', 'सितंबर', 'अक्टूबर', 'नवंबर', 'दिसंबर'];
      const dateText = `${d.getDate()} ${months[d.getMonth()]} ${d.getFullYear()}`;

      if (isToday) return `आज, ${dateText}`;
      if (isYesterday) return `कल, ${dateText}`;
      return dateText;
    } catch (e) {
      return 'आज';
    }
  }

  formatChatTime(isoStr) {
    if (!isoStr) return '';
    try {
      let s = String(isoStr).trim();
      // Ensure ISO string has timezone designator (if raw without timezone, treat as UTC from server)
      if (!s.endsWith('Z') && !s.includes('+') && !s.match(/-\d{2}:\d{2}$/)) {
        s += 'Z';
      }
      const d = new Date(s);
      if (isNaN(d.getTime())) return '';

      // Format in standard 12-hour Indian local time format (e.g. 08:21 pm)
      let hours = d.getHours();
      const minutes = d.getMinutes();
      const ampm = hours >= 12 ? 'pm' : 'am';
      hours = hours % 12;
      hours = hours ? hours : 12;
      const strHours = hours < 10 ? '0' + hours : hours;
      const strMinutes = minutes < 10 ? '0' + minutes : minutes;
      return `${strHours}:${strMinutes} ${ampm}`;
    } catch (e) {
      return '';
    }
  }

  formatCommunityContent(text) {
    if (!text) return '';
    let escaped = this.escapeHtml(text);
    escaped = escaped.replace(/(https?:\/\/[^\s]+)/g, '<a href="$1" target="_blank" rel="noopener noreferrer" style="color:#0284c7; text-decoration:underline;">$1</a>');
    escaped = escaped.replace(/\n/g, '<br>');
    return escaped;
  }

  async submitCommunityPost() {
    if (!this.user) {
      this.openModal('loginModal');
      return;
    }

    const textarea = document.getElementById('commPostTextarea');
    const content = (textarea ? textarea.value : '').trim();
    const tag = this.communityTag && this.communityTag !== 'सभी' ? this.communityTag : 'सामान्य';

    if (!content && !this.selectedCommunityImage) {
      this.showToast('कृपया संदेश लिखें अथवा नोटबुक की आउटलाइन फ़ोटो जोड़ें।', 'warning');
      if (textarea) textarea.focus();
      return;
    }

    // Capture pending inputs before clearing
    const attachedImage = this.selectedCommunityImage;
    const activeReply = this.activeReply;
    const tempId = 'temp_' + Date.now();
    const currentUserId = this.user.user_id || this.user.id;
    const authorName = this.user.display_name || this.user.username || 'विद्यार्थी';
    const nowIso = new Date().toISOString();

    // Mark user as having posted a message in community
    if (currentUserId) {
      try {
        localStorage.setItem('sm_has_posted_community_' + currentUserId, '1');
      } catch (e) {}
    }

    // 1. INSTANT LOCAL OPTIMISTIC UI: Clear input immediately (0ms delay!)
    if (textarea) {
      textarea.value = '';
      textarea.style.height = 'auto';
      textarea.focus();
    }
    this.removeCommunitySelectedImage();
    this.cancelCommunityReply();

    // 2. Play subtle sent tick sound
    this.playChatSound('sent');

    // Ek message bhejne ke baad welcome card turant hat jaye
    const welcomeCard = document.getElementById('tgWelcomeCard');
    if (welcomeCard) {
      welcomeCard.style.transition = 'opacity 0.25s ease, transform 0.25s ease';
      welcomeCard.style.opacity = '0';
      welcomeCard.style.transform = 'scale(0.95)';
      setTimeout(() => {
        if (welcomeCard && welcomeCard.parentNode) {
          welcomeCard.parentNode.removeChild(welcomeCard);
        }
      }, 250);
    }

    // 3. Construct optimistic message object & immediately inject into the feed
    const feedEl = document.getElementById('communityPostsFeed');
    const optimisticPost = {
      id: tempId,
      user_id: currentUserId,
      content: content,
      image_url: attachedImage ? (attachedImage.data || null) : null,
      category_tag: tag,
      likes_count: 0,
      replies_count: 0,
      is_pinned: 0,
      is_solved: 0,
      created_at: nowIso,
      username: this.user.username,
      display_name: authorName,
      avatar: this.user.avatar || 'user-default',
      role: this.user.role || 'student',
      is_liked: false,
      is_pending: true,
      reply_to_id: activeReply ? activeReply.postId : null,
      reply_to_author: activeReply ? activeReply.authorName : null,
      reply_to_snippet: activeReply ? activeReply.snippet : null
    };

    if (feedEl) {
      const welcomeCardInDom = feedEl.querySelector('#tgWelcomeCard');
      if (welcomeCardInDom) welcomeCardInDom.remove();
      const emptyState = feedEl.querySelector('.comm-empty-state');
      if (emptyState) feedEl.innerHTML = '';
      feedEl.querySelectorAll('.tg-msg-bubble').forEach(b => {
        if (b.textContent.includes('कम्युनिटी चैट में अभी कोई नया संदेश नहीं है')) {
          const row = b.closest('.tg-msg-row');
          if (row) row.remove();
        }
      });

      const postDateKey = new Date(nowIso).toDateString();
      if (!this._lastRenderedDateKey || this._lastRenderedDateKey !== postDateKey) {
        feedEl.insertAdjacentHTML('beforeend', `<div class="tg-date-pill">${this.formatDatePill(nowIso)}</div>`);
        this._lastRenderedDateKey = postDateKey;
      }

      const rowHtml = this.buildSingleCommunityPostHtml(optimisticPost, currentUserId, this.user.role === 'admin');
      feedEl.insertAdjacentHTML('beforeend', rowHtml);
      this.scrollChatToBottom(true);
    }

    if (!this.communityPosts) this.communityPosts = [];
    this.communityPosts.push(optimisticPost);

    // 4. Background network upload & post creation
    try {
      let imageUrl = null;
      if (attachedImage) {
        const upRes = await this.apiCall('/api/community/upload-image', 'POST', {
          data: attachedImage.data,
          image: attachedImage.data,
          filename: attachedImage.filename
        });
        if (upRes && upRes.image_url) {
          imageUrl = upRes.image_url;
        }
      }

      const payload = {
        content: content,
        category_tag: tag,
        image_url: imageUrl,
        created_at: nowIso,
        reply_to_id: activeReply ? activeReply.postId : null,
        reply_to_author: activeReply ? activeReply.authorName : null,
        reply_to_snippet: activeReply ? activeReply.snippet : null
      };

      const res = await this.apiCall('/api/community/posts', 'POST', payload);
      if (res && res.success && res.post_id) {
        const realId = res.post_id;
        const tempRow = document.getElementById(`tgMsgRow_${tempId}`);
        if (tempRow) {
          tempRow.id = `tgMsgRow_${realId}`;
          const ticksEl = tempRow.querySelector('.tg-ticks');
          if (ticksEl) {
            ticksEl.classList.remove('pending');
            ticksEl.classList.add('delivered');
            ticksEl.textContent = '✓✓';
            ticksEl.title = 'वितरित';
          }
          if (imageUrl) {
            const imgEl = tempRow.querySelector('.tg-msg-photo-img');
            if (imgEl) imgEl.src = imageUrl;
          }
        }
        optimisticPost.id = realId;
        optimisticPost.is_pending = false;
        if (imageUrl) optimisticPost.image_url = imageUrl;
        this.lastCommunityPostId = Math.max(this.lastCommunityPostId || 0, realId);
      } else {
        throw new Error(res?.error || 'सर्वर से पुष्टि नहीं मिली');
      }
    } catch (err) {
      console.error('Post submit error:', err);
      const tempRow = document.getElementById(`tgMsgRow_${tempId}`);
      if (tempRow) {
        const ticksEl = tempRow.querySelector('.tg-ticks');
        if (ticksEl) {
          ticksEl.innerHTML = '<span style="color:#ef4444; font-size:0.75rem;" title="भेजने में विफल">⚠️ विफल</span>';
        }
      }
      this.showToast('संदेश भेजने में समस्या: ' + (err.message || 'नेटवर्क त्रुटि'), 'error');
    }
  }

  async toggleCommunityPostLike(postId) {
    if (!postId || String(postId).startsWith('temp_')) return;
    const rowEl = document.getElementById(`tgMsgRow_${postId}`);
    const heartBtn = rowEl ? rowEl.querySelector('.tg-action-icon[title="लाइक करें"]') : null;
    const reactionEl = rowEl ? rowEl.querySelector('.tg-msg-reaction') : null;

    const post = this.communityPosts ? this.communityPosts.find(p => p.id === postId) : null;
    if (post) {
      post.is_liked = !post.is_liked;
      post.likes_count = Math.max(0, (post.likes_count || 0) + (post.is_liked ? 1 : -1));
      if (heartBtn) heartBtn.textContent = post.is_liked ? '❤️' : '🤍';
      if (reactionEl) {
        if (post.likes_count > 0) {
          reactionEl.className = `tg-msg-reaction ${post.is_liked ? 'liked' : ''}`;
          reactionEl.innerHTML = `<span>❤️</span> <span>${post.likes_count}</span>`;
          reactionEl.style.display = 'inline-flex';
        } else {
          reactionEl.style.display = 'none';
        }
      }
    }

    try {
      await this.apiCall(`/api/community/posts/${postId}/like`, 'POST');
    } catch (err) {
      console.error('Like toggle failed:', err);
    }
  }

  async toggleCommunityPostSolve(postId) {
    try {
      const res = await this.apiCall(`/api/community/posts/${postId}/solve`, 'POST');
      if (res && res.success) {
        this.showToast(res.is_solved ? '✅ पोस्ट सुलझी हुई (Solved) मार्क की गई!' : 'स्थिति अपडेट की गई।', 'success');
        this.loadCommunityPosts(false);
      }
    } catch (err) {
      this.showToast(err.message || 'त्रुटि हुई', 'error');
    }
  }

  async adminTogglePinPost(postId) {
    try {
      const res = await this.apiCall(`/api/admin/community/posts/${postId}/pin`, 'POST');
      if (res && res.success) {
        this.showToast(res.is_pinned ? '📌 पोस्ट शीर्ष पर पिन की गई!' : 'पिन हटा दिया गया।', 'info');
        this.loadCommunityPosts(true);
      }
    } catch (err) {
      this.showToast(err.message || 'त्रुटि हुई', 'error');
    }
  }

  async deleteCommunityPost(postId) {
    if (!postId) return;
    if (!confirm('क्या आप वाकई अपना यह संदेश हटाना चाहते हैं?')) return;
    const row = document.getElementById(`tgMsgRow_${postId}`);
    if (row) {
      row.style.transition = 'opacity 0.2s ease, transform 0.2s ease';
      row.style.opacity = '0';
      row.style.transform = 'scale(0.85)';
      setTimeout(() => row.remove(), 220);
    }
    if (this.communityPosts) {
      this.communityPosts = this.communityPosts.filter(p => p.id !== postId && String(p.id) !== String(postId));
    }
    if (String(postId).startsWith('temp_')) return;
    try {
      const res = await this.apiCall(`/api/community/posts/${postId}/delete`, 'POST');
      if (res && res.success) {
        this.showToast('संदेश सफलतापूर्वक हटा दिया गया।', 'info');
      } else {
        throw new Error(res?.error || 'हटाने में विफलता');
      }
    } catch (err) {
      this.showToast(err.message || 'हटाने में त्रुटि', 'error');
      this.loadCommunityPosts(false);
    }
  }

  openCommunityImageZoom(imgUrl) {
    const modal = document.getElementById('communityImageZoomModal');
    const img = document.getElementById('communityZoomedImg');
    const dlLink = document.getElementById('commZoomDownloadLink');
    if (img) img.src = imgUrl;
    if (dlLink) dlLink.href = imgUrl;
    if (modal) modal.style.display = 'flex';
  }

  closeCommunityImageZoom() {
    const modal = document.getElementById('communityImageZoomModal');
    if (modal) modal.style.display = 'none';
  }

}



window.stenoApp = new StenoApp();
window.app = window.stenoApp;
