"""
Production HTTP Server & REST API for StenoMaster
Built with Python standard library (http.server, socketserver).
Provides:
- Multi-threaded HTTP request handling
- Session authentication & role-based access control (Student / Admin)
- RESTful JSON APIs for typing practice, audio handling, bookmarks, leaderboard, referrals
- Strict server-side evaluation & score computation (reference text never leaked)
- Audio upload & static file serving with Range header support for seeking
"""

import sys
if hasattr(sys.stdout, 'reconfigure'):
    sys.stdout.reconfigure(encoding='utf-8')
if hasattr(sys.stderr, 'reconfigure'):
    sys.stderr.reconfigure(encoding='utf-8')

import http.server
import socketserver
import urllib.parse
import urllib.request
import json
import os
import mimetypes
import socket
import re
from datetime import datetime
from typing import Optional, Dict, Any, List

import db
import hindi_converter
import evaluation
import ai_voice_service
import sitemap_generator
from cashfree_service import CashfreeService

PORT = 8085
BASE_DIR = os.path.dirname(os.path.abspath(__file__))
STATIC_DIR = os.path.join(BASE_DIR, 'public')
IS_SERVERLESS = bool(os.environ.get('VERCEL') or os.environ.get('AWS_LAMBDA_FUNCTION_NAME'))
UPLOADS_DIR = '/tmp/uploads' if IS_SERVERLESS else os.path.join(BASE_DIR, 'uploads')

try:
    os.makedirs(STATIC_DIR, exist_ok=True)
    os.makedirs(UPLOADS_DIR, exist_ok=True)
except Exception:
    pass

# Register font mime types so browsers properly load TTF/WOFF/WOFF2 fonts
mimetypes.add_type('font/ttf', '.ttf')
mimetypes.add_type('font/woff', '.woff')
mimetypes.add_type('font/woff2', '.woff2')
mimetypes.add_type('font/otf', '.otf')


def get_local_ip():
    try:
        s = socket.socket(socket.AF_INET, socket.SOCK_DGRAM)
        s.settimeout(1.0)
        s.connect(("8.8.8.8", 80))
        ip = s.getsockname()[0]
        s.close()
        return ip
    except Exception:
        return "127.0.0.1"


def validate_promo_code(code: str) -> dict:
    clean = (code or '').strip().upper()
    valid_codes = {
        'ADITI10': {'discount_percent': 10, 'title': 'Aditi Special 10% OFF'},
        'STENO10': {'discount_percent': 10, 'title': 'Steno Special 10% OFF'}
    }
    if clean in valid_codes:
        pct = valid_codes[clean]['discount_percent']
        return {
            'valid': True,
            'code': clean,
            'discount_percent': pct,
            'title': valid_codes[clean]['title'],
            'message': f"🎉 प्रोमो कोड '{clean}' सफलतापूर्वक लागू हो गया! आपको {pct}% की विशेष छूट मिली है।"
        }
    return {
        'valid': False,
        'code': clean,
        'error': 'अमान्य कूपन कोड। कृपया सही प्रोमो कोड दर्ज करें।'
    }


class StenoMasterHandler(http.server.SimpleHTTPRequestHandler):
    def __init__(self, *args, **kwargs):
        super().__init__(*args, directory=STATIC_DIR, **kwargs)

    def send_header(self, keyword, value):
        if keyword.lower() == 'cache-control':
            self._cache_control_set = True
        super().send_header(keyword, value)

    def end_headers(self):
        self.send_header('Access-Control-Allow-Origin', '*')
        if not getattr(self, '_cache_control_set', False):
            self.send_header('Cache-Control', 'no-cache, no-store, must-revalidate')
            self.send_header('Pragma', 'no-cache')
            self.send_header('Expires', '0')
        super().end_headers()

    # -------------------------------------------------------------------------
    # Response Helpers
    # -------------------------------------------------------------------------
    def _send_json(self, status_code: int, data: dict, cache_control: str = None):
        body = json.dumps(data, ensure_ascii=False, default=str).encode('utf-8')
        self.send_response(status_code)
        self.send_header('Content-Type', 'application/json; charset=utf-8')
        self.send_header('Content-Length', str(len(body)))
        self.send_header('Access-Control-Allow-Origin', '*')
        self.send_header('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE, OPTIONS')
        self.send_header('Access-Control-Allow-Headers', 'Content-Type, Authorization')
        if cache_control:
            self.send_header('Cache-Control', cache_control)
        else:
            self.send_header('Cache-Control', 'no-store, no-cache, must-revalidate')
        self.send_header('Connection', 'close')
        self.end_headers()
        self.wfile.write(body)
        self.close_connection = True
        try:
            cl = int(self.headers.get('Content-Length', 0))
            if cl > 0 and not hasattr(self, '_cached_json_body'):
                self.rfile.read(cl)
        except Exception:
            pass

    def do_OPTIONS(self):
        self.send_response(200)
        self.send_header('Access-Control-Allow-Origin', '*')
        self.send_header('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE, OPTIONS')
        self.send_header('Access-Control-Allow-Headers', 'Content-Type, Authorization')
        self.end_headers()

    def _get_client_ip(self):
        """Extracts visitor's public internet IP address, supporting Cloudflare Tunnel and proxies."""
        if 'CF-Connecting-IP' in self.headers:
            return self.headers['CF-Connecting-IP'].strip()
        if 'X-Forwarded-For' in self.headers:
            return self.headers['X-Forwarded-For'].split(',')[0].strip()
        if 'X-Real-IP' in self.headers:
            return self.headers['X-Real-IP'].strip()
        if hasattr(self, 'client_address') and self.client_address:
            return self.client_address[0]
        return '127.0.0.1'

    def _parse_device_name(self, user_agent: str) -> str:
        """Parses a human-readable operating system and browser name from User-Agent string."""
        if not user_agent:
            return "Web Browser"
        ua = user_agent.lower()
        os_str = "Computer"
        if "windows" in ua:
            os_str = "Windows PC"
        elif "android" in ua:
            os_str = "Android Mobile"
        elif "iphone" in ua or "ipad" in ua or "ios" in ua:
            os_str = "iOS Device"
        elif "macintosh" in ua or "mac os" in ua:
            os_str = "Mac"
        elif "linux" in ua:
            os_str = "Linux PC"

        browser_str = "Browser"
        if "chrome" in ua and "edg" not in ua and "opr" not in ua:
            browser_str = "Chrome"
        elif "edg" in ua:
            browser_str = "Edge"
        elif "firefox" in ua:
            browser_str = "Firefox"
        elif "safari" in ua and "chrome" not in ua:
            browser_str = "Safari"
        elif "opera" in ua or "opr" in ua:
            browser_str = "Opera"

        return f"{os_str} • {browser_str}"

    def _get_auth_token(self):
        auth_header = self.headers.get('Authorization')
        if auth_header and auth_header.startswith('Bearer '):
            return auth_header.split('Bearer ')[1].strip()
        parsed = urllib.parse.urlparse(self.path)
        params = urllib.parse.parse_qs(parsed.query)
        token = params.get('token', [None])[0]
        return token

    def _get_auth_user(self):
        """Extracts Bearer token from header or query string and returns authenticated user (cached per request)."""
        if getattr(self, '_auth_user_resolved', False):
            return getattr(self, '_cached_auth_user', None)
        self._auth_user_resolved = True
        token = self._get_auth_token()
        if not token:
            self._cached_auth_user = None
            return None
        res = db.verify_session(token)
        if isinstance(res, dict) and res.get('_session_error') == 'concurrent_login':
            self._session_evicted_info = res
            self._cached_auth_user = None
            return None
        self._cached_auth_user = res
        return res

    def _send_auth_required(self):
        """Sends 401 Unauthorized, distinguishing concurrent login eviction from missing tokens."""
        if hasattr(self, '_session_evicted_info') and self._session_evicted_info:
            self._send_json(401, {
                "error": "concurrent_login",
                "code": "CONCURRENT_LOGIN_DETECTED",
                "message": "आपका खाता किसी अन्य कंप्यूटर अथवा डिवाइस पर लॉगिन कर लिया गया है।",
                "superseded_by_ip": self._session_evicted_info.get("superseded_by_ip", "Other Device"),
                "superseded_at": self._session_evicted_info.get("superseded_at")
            })
        else:
            self._send_json(401, {"error": "Authentication required", "code": "UNAUTHORIZED"})

    def _verify_google_id_token(self, credential: str) -> Optional[dict]:
        """Verifies Google ID token against Google's public tokeninfo endpoint."""
        if not credential:
            return None
        try:
            url = f"https://oauth2.googleapis.com/tokeninfo?id_token={urllib.parse.quote(credential)}"
            req = urllib.request.Request(url, headers={"User-Agent": "StenoMaster-Auth/1.0"})
            with urllib.request.urlopen(req, timeout=10) as resp:
                if resp.status != 200:
                    return None
                data = json.loads(resp.read().decode('utf-8'))

            iss = data.get('iss', '')
            if iss not in ('accounts.google.com', 'https://accounts.google.com'):
                return None
            if not data.get('email'):
                return None

            # Verify audience if client_id configured in admin settings
            settings = db.get_admin_settings()
            expected_aud = (settings.get('google_client_id') or '').strip()
            if expected_aud and data.get('aud') != expected_aud:
                return None

            return data
        except Exception:
            return None

    def _read_json_body(self):
        if hasattr(self, '_cached_json_body'):
            return self._cached_json_body
        content_length = int(self.headers.get('Content-Length', 0))
        if content_length <= 0:
            self._cached_json_body = {}
            return {}
        body = self.rfile.read(content_length).decode('utf-8')
        try:
            self._cached_json_body = json.loads(body)
        except Exception:
            self._cached_json_body = {}
        return self._cached_json_body

    # -------------------------------------------------------------------------
    # GET Handlers
    # -------------------------------------------------------------------------
    def do_HEAD(self):
        self.do_GET()

    def do_GET(self):
        parsed = urllib.parse.urlparse(self.path)
        path = parsed.path
        params = urllib.parse.parse_qs(parsed.query)
        user = None
        user_id = None

        # Serve uploaded audio files with Range support, local disk cache, and high-speed CDN redirect
        if path.startswith('/uploads/'):
            filename = urllib.parse.unquote(os.path.basename(path))
            if filename.startswith('audio_rk_class_'):
                filename = filename.replace('audio_rk_class_', 'audio_rk1_class_')
            rel_sub = urllib.parse.unquote(path[len('/uploads/'):].strip('/'))
            file_path = os.path.join(UPLOADS_DIR, filename)
            if not os.path.exists(file_path):
                candidates = [
                    os.path.join(BASE_DIR, 'public', 'uploads', rel_sub),
                    os.path.join(BASE_DIR, 'uploads', rel_sub),
                    os.path.join(BASE_DIR, 'public', 'uploads', filename),
                    os.path.join(BASE_DIR, 'uploads', filename),
                    os.path.join(BASE_DIR, 'public', 'uploads', 'kailash_chandra', 'audio', filename),
                    os.path.join(BASE_DIR, 'public', 'uploads', 'kailash_chandra', 'outlines', filename),
                ]
                for c in candidates:
                    if os.path.exists(c):
                        file_path = c
                        break

            # 1. If found on local disk (local server dev), serve directly with HTTP 206 Range support
            if os.path.exists(file_path):
                self._serve_audio_file(file_path)
                return

            # 2. High-speed global CDN redirects BEFORE Supabase DB lookup so catalog media/PDFs put ZERO load on Supabase
            is_official_catalog_audio = (
                filename.startswith('audio_rk1_class_') or
                filename.startswith('audio_rk2_class_') or
                filename.startswith('audio_ank1_class_') or
                filename.startswith('audio_ank2_class_') or
                filename.startswith('audio_100wpm_') or
                filename.startswith('audio_rk_class_')
            )
            if is_official_catalog_audio:
                cdn_url = f"https://github.com/ajmoralfact-cmd/StenoMaster/releases/download/audio-v1/{filename}"
                self.send_response(302)
                self.send_header('Location', cdn_url)
                self.send_header('Access-Control-Allow-Origin', '*')
                self.send_header('Cache-Control', 'public, max-age=604800, immutable')
                self.end_headers()
                return

            # 2a. High-speed global CDN redirect for Kailash Chandra audio dictations
            if filename.startswith('audio_kc_'):
                cdn_url = f"https://github.com/ajmoralfact-cmd/StenoMaster/releases/download/kc-audio-v1/{filename}"
                self.send_response(302)
                self.send_header('Location', cdn_url)
                self.send_header('Access-Control-Allow-Origin', '*')
                self.send_header('Cache-Control', 'public, max-age=604800, immutable')
                self.end_headers()
                return

            # 2b. High-speed global CDN redirect for Kailash Chandra Outlines & 24 Split Volume PDFs (Zero Supabase load)
            if filename.startswith('outline_kc_') or (filename.startswith('Kailash_Chandra_Vol_') and filename.endswith('.pdf')):
                cdn_url = f"https://github.com/ajmoralfact-cmd/StenoMaster/releases/download/kc-notes-v1/{filename}"
                self.send_response(302)
                self.send_header('Location', cdn_url)
                self.send_header('Access-Control-Allow-Origin', '*')
                self.send_header('Cache-Control', 'public, max-age=31536000, immutable')
                self.end_headers()
                return

            # 2c. High-speed global CDN redirect for Anand Patrika shorthand notes images
            rel_subpath = path[len('/uploads/'):].strip('/')
            clean_subpath = urllib.parse.unquote(rel_subpath)
            if 'anand_patrika_ank_01' in clean_subpath or clean_subpath.startswith('page_'):
                base_page = os.path.basename(clean_subpath)
                asset_name = f"anand_patrika_ank_01_{base_page}"
                cdn_url = f"https://github.com/ajmoralfact-cmd/StenoMaster/releases/download/notes-v1/{asset_name}"
                self.send_response(302)
                self.send_header('Location', cdn_url)
                self.send_header('Access-Control-Allow-Origin', '*')
                self.send_header('Cache-Control', 'public, max-age=604800, immutable')
                self.end_headers()
                return

            if 'anand_patrika_ank_02' in clean_subpath or clean_subpath.startswith('class_'):
                base_page = os.path.basename(clean_subpath)
                asset_name = f"anand_patrika_ank_02_{base_page}"
                cdn_url = f"https://github.com/ajmoralfact-cmd/StenoMaster/releases/download/notes-v1/{asset_name}"
                self.send_response(302)
                self.send_header('Location', cdn_url)
                self.send_header('Access-Control-Allow-Origin', '*')
                self.send_header('Cache-Control', 'public, max-age=604800, immutable')
                self.end_headers()
                return

            # 3. Check persistent database (Supabase / SQLite) ONLY for dynamic/user/admin uploaded files
            file_rec = db.get_uploaded_file(filename)
            if file_rec:
                try:
                    os.makedirs(os.path.dirname(file_path), exist_ok=True)
                    with open(file_path, 'wb') as f:
                        f.write(file_rec[1])
                    self._serve_audio_file(file_path)
                    return
                except Exception:
                    self._serve_in_memory_file(filename, file_rec[0], file_rec[1])
                    return

            self.send_error(404, "File not found")
            return

        # Serve admin portal
        if path in ('/admin', '/admin/'):
            admin_file = os.path.join(STATIC_DIR, 'admin.html')
            if os.path.exists(admin_file):
                self.send_response(200)
                self.send_header('Content-Type', 'text/html; charset=utf-8')
                self.send_header('Cache-Control', 'no-cache')
                with open(admin_file, 'rb') as f:
                    content = f.read()
                self.send_header('Content-Length', str(len(content)))
                self.end_headers()
        # Serve practice portal
        if path in ('/practice', '/practice/'):
            practice_file = os.path.join(STATIC_DIR, 'practice.html')
            if os.path.exists(practice_file):
                self.send_response(200)
                self.send_header('Content-Type', 'text/html; charset=utf-8')
                self.send_header('Cache-Control', 'no-cache')
                with open(practice_file, 'rb') as f:
                    content = f.read()
                self.send_header('Content-Length', str(len(content)))
                self.end_headers()
                self.wfile.write(content)
                return

        # Serve auto-synced XML Sitemap
        if path == '/sitemap.xml':
            try:
                if not IS_SERVERLESS:
                    xml_text, _, _ = sitemap_generator.sync_sitemap_files(BASE_DIR)
                else:
                    xml_text, _ = sitemap_generator.build_sitemap_xml(STATIC_DIR)
                content = xml_text.encode('utf-8')
                self.send_response(200)
                self.send_header('Content-Type', 'application/xml; charset=utf-8')
                self.send_header('Cache-Control', 'public, max-age=0, must-revalidate')
                self.send_header('Content-Length', str(len(content)))
                self.end_headers()
                self.wfile.write(content)
                return
            except Exception:
                pass

        # Serve SEO Landing Pages (clean URLs without .html)
        seo_landing_map = {
            '/hindi-steno-practice': 'hindi-steno-practice.html',
            '/hindi-steno-practice/': 'hindi-steno-practice.html',
            '/hindi-steno-dictation': 'hindi-steno-dictation.html',
            '/hindi-steno-dictation/': 'hindi-steno-dictation.html',
            '/80-wpm-hindi-steno-test': '80-wpm-hindi-steno-test.html',
            '/80-wpm-hindi-steno-test/': '80-wpm-hindi-steno-test.html',
            '/90-wpm-hindi-steno-test': '90-wpm-hindi-steno-test.html',
            '/90-wpm-hindi-steno-test/': '90-wpm-hindi-steno-test.html',
            '/100-wpm-hindi-steno-test': '100-wpm-hindi-steno-test.html',
            '/100-wpm-hindi-steno-test/': '100-wpm-hindi-steno-test.html',
            '/english-steno-practice': 'english-steno-practice.html',
            '/english-steno-practice/': 'english-steno-practice.html',
            '/kailash-chandra-shorthand-dictation': 'kailash-chandra-shorthand-dictation.html',
            '/kailash-chandra-shorthand-dictation/': 'kailash-chandra-shorthand-dictation.html',
            '/english-steno-80-100-wpm-test': 'english-steno-80-100-wpm-test.html',
            '/english-steno-80-100-wpm-test/': 'english-steno-80-100-wpm-test.html',
            '/ramdhari-gupta-khand-1-dictation': 'ramdhari-gupta-khand-1-dictation.html',
            '/ramdhari-gupta-khand-1-dictation/': 'ramdhari-gupta-khand-1-dictation.html',
            '/ramdhari-gupta-khand-2-dictation': 'ramdhari-gupta-khand-2-dictation.html',
            '/ramdhari-gupta-khand-2-dictation/': 'ramdhari-gupta-khand-2-dictation.html',
            '/ssc-stenographer-skill-test': 'ssc-stenographer-skill-test.html',
            '/ssc-stenographer-skill-test/': 'ssc-stenographer-skill-test.html',
            '/upsssc-stenographer-hindi-test': 'upsssc-stenographer-hindi-test.html',
            '/upsssc-stenographer-hindi-test/': 'upsssc-stenographer-hindi-test.html',
            '/allahabad-high-court-steno-dictation': 'allahabad-high-court-steno-dictation.html',
            '/allahabad-high-court-steno-dictation/': 'allahabad-high-court-steno-dictation.html',
            '/anand-patrika-hindi-steno-dictation': 'anand-patrika-hindi-steno-dictation.html',
            '/anand-patrika-hindi-steno-dictation/': 'anand-patrika-hindi-steno-dictation.html',
            '/krutidev-to-mangal-converter': 'krutidev-to-mangal-converter.html',
            '/krutidev-to-mangal-converter/': 'krutidev-to-mangal-converter.html',
            '/hindi-typing-speed-test': 'hindi-typing-speed-test.html',
            '/hindi-typing-speed-test/': 'hindi-typing-speed-test.html',
            '/english-typing-speed-test': 'english-typing-speed-test.html',
            '/english-typing-speed-test/': 'english-typing-speed-test.html',
            '/plans': 'plans.html',
            '/plans/': 'plans.html',
            '/blog': 'blog.html',
            '/blog/': 'blog.html',
            '/blog/hindi-stenography-kaise-sikhe': 'blog/hindi-stenography-kaise-sikhe.html',
            '/blog/hindi-stenography-kaise-sikhe/': 'blog/hindi-stenography-kaise-sikhe.html',
            '/blog/80-wpm-hindi-steno-ki-taiyari-kaise-kare': 'blog/80-wpm-hindi-steno-ki-taiyari-kaise-kare.html',
            '/blog/80-wpm-hindi-steno-ki-taiyari-kaise-kare/': 'blog/80-wpm-hindi-steno-ki-taiyari-kaise-kare.html',
            '/blog/90-wpm-steno-dictation-abhyas-kaise-kare': 'blog/90-wpm-steno-dictation-abhyas-kaise-kare.html',
            '/blog/90-wpm-steno-dictation-abhyas-kaise-kare/': 'blog/90-wpm-steno-dictation-abhyas-kaise-kare.html',
            '/blog/100-wpm-hindi-steno-speed-kaise-badhaye': 'blog/100-wpm-hindi-steno-speed-kaise-badhaye.html',
            '/blog/100-wpm-hindi-steno-speed-kaise-badhaye/': 'blog/100-wpm-hindi-steno-speed-kaise-badhaye.html',
            '/blog/hindi-steno-dictation-mistakes-kaise-kam-kare': 'blog/hindi-steno-dictation-mistakes-kaise-kam-kare.html',
            '/blog/hindi-steno-dictation-mistakes-kaise-kam-kare/': 'blog/hindi-steno-dictation-mistakes-kaise-kam-kare.html',
            '/blog/stenography-exam-ki-taiyari-kaise-kare': 'blog/stenography-exam-ki-taiyari-kaise-kare.html',
            '/blog/stenography-exam-ki-taiyari-kaise-kare/': 'blog/stenography-exam-ki-taiyari-kaise-kare.html',
            '/blog/hindi-steno-typing-speed-kaise-badhaye': 'blog/hindi-steno-typing-speed-kaise-badhaye.html',
            '/blog/hindi-steno-typing-speed-kaise-badhaye/': 'blog/hindi-steno-typing-speed-kaise-badhaye.html',
            '/blog/daily-steno-practice-routine': 'blog/daily-steno-practice-routine.html',
            '/blog/daily-steno-practice-routine/': 'blog/daily-steno-practice-routine.html',
        }
        if path in seo_landing_map:
            seo_file = os.path.join(STATIC_DIR, seo_landing_map[path])
            if os.path.exists(seo_file):
                self.send_response(200)
                self.send_header('Content-Type', 'text/html; charset=utf-8')
                self.send_header('Cache-Control', 'no-cache')
                with open(seo_file, 'rb') as f:
                    content = f.read()
                self.send_header('Content-Length', str(len(content)))
                self.end_headers()
                self.wfile.write(content)
                return

        # Serve settings & profile portal
        if path in ('/settings', '/settings/', '/profile', '/profile/'):
            profile_file = os.path.join(STATIC_DIR, 'profile.html')
            if os.path.exists(profile_file):
                self.send_response(200)
                self.send_header('Content-Type', 'text/html; charset=utf-8')
                self.send_header('Cache-Control', 'no-cache')
                with open(profile_file, 'rb') as f:
                    content = f.read()
                self.send_header('Content-Length', str(len(content)))
                self.end_headers()
                self.wfile.write(content)
                return

        # API Routes (resolve auth once per request after static routes)
        if path.startswith('/api/') and path != '/api/auth/session-status':
            user = self._get_auth_user()
            user_id = user['user_id'] if user else None

        if path == '/api/auth/session-status':
            token = self._get_auth_token()
            if not token:
                self._send_json(401, {"status": "invalid", "error": "No token provided"})
                return
            st = db.get_session_status(token)
            if st.get("status") == "terminated" or st.get("error") == "concurrent_login":
                self._send_json(401, {
                    "status": "terminated",
                    "error": "concurrent_login",
                    "code": "CONCURRENT_LOGIN_DETECTED",
                    "message": "यह खाता किसी अन्य डिवाइस अथवा कंप्यूटर पर लॉगिन हो गया है।",
                    "superseded_by_ip": st.get("superseded_by_ip", "Another Device"),
                    "superseded_at": st.get("superseded_at")
                })
            elif st.get("status") == "active":
                self._send_json(200, {
                    "status": "active",
                    "ip": st.get("ip_address"),
                    "device": st.get("device_name"),
                    "subscription_status": st.get("subscription_status", "free"),
                    "subscription_plan": st.get("subscription_plan", ""),
                    "unlocked_cats_count": st.get("unlocked_cats_count", 0)
                })
            else:
                self._send_json(401, {"status": "invalid", "error": "Session expired or invalid"})
            return

        if path == '/api/auth/me':
            if not user:
                self._send_auth_required()
            else:
                sub_info = db.get_user_subscription_info(user['user_id'])
                user_dict = dict(user)
                user_dict['subscription_status'] = sub_info.get('status', 'free')
                user_dict['subscription_plan'] = sub_info.get('plan', 'Free Tier')
                user_dict['subscription_start'] = sub_info.get('start_date')
                user_dict['subscription_end'] = sub_info.get('end_date')
                user_dict['subscription_days_left'] = sub_info.get('days_left', 0)
                user_dict['is_premium'] = sub_info.get('is_premium', False)
                user_dict['is_free_access'] = sub_info.get('is_free_access', False)
                user_dict['unlocked_category_ids'] = user.get('unlocked_category_ids', [])
                sub_info['unlocked_category_ids'] = user_dict['unlocked_category_ids']
                sub_info['is_free_access'] = user_dict['is_free_access']
                self._send_json(200, {"user": user_dict, "subscription": sub_info}, cache_control='private, no-cache, no-store, must-revalidate')
            return

        if path == '/api/categories':
            user = self._get_auth_user()
            user_id = user['user_id'] if user else None
            cats = db.get_categories_with_user_status(user_id)
            if not user_id:
                cache_ctrl = 'public, max-age=60, s-maxage=300, stale-while-revalidate=600'
            else:
                cache_ctrl = 'private, no-cache, no-store, must-revalidate'
            self._send_json(200, {"categories": cats}, cache_control=cache_ctrl)
            return

        if path == '/api/categories/detail':
            user = self._get_auth_user()
            user_id = user['user_id'] if user else None
            cat_id = params.get('id', [None])[0] or params.get('category_id', [None])[0] or params.get('category', [None])[0] or params.get('slug', [None])[0]
            if not cat_id:
                self._send_json(400, {"error": "Category ID is required"})
                return
            data = db.get_passages_by_category(cat_id, user_id)
            if not user_id:
                cache_ctrl = 'public, max-age=60, s-maxage=300, stale-while-revalidate=600'
            else:
                cache_ctrl = 'private, no-cache, no-store, must-revalidate'
            self._send_json(200, data, cache_control=cache_ctrl)
            return

        if path == '/api/tools/typing-passages':
            # Public read-only endpoint: strictly curated FREE demo passages only (never premium)
            all_passages = db.get_passages(
                user_id=None,
                include_official_text=True,
                summary=False
            )
            curated_free_ids = {1, 2, 147, 148, 297, 298, 860, 861, 331, 332, 353, 375}
            samples = []
            for p in all_passages:
                pid = int(p.get('id') or 0)
                if pid in curated_free_ids and bool(p.get('is_free_tier')):
                    text = (p.get('official_text') or '').strip()
                    if text:
                        samples.append({
                            'id': pid,
                            'title': p.get('title') or '',
                            'category_name': p.get('category_name') or '',
                            'language': (p.get('language') or 'hindi').lower(),
                            'word_count': len(text.split()),
                            'text': text
                        })
            self._send_json(200, {'passages': samples}, cache_control='public, max-age=300')
            return

        if path == '/api/passages':
            lang = params.get('language', [None])[0]
            diff = params.get('difficulty', [None])[0]
            cat_id = params.get('category_id', [None])[0] or params.get('category', [None])[0] or params.get('id', [None])[0]
            search = params.get('search', [None])[0]
            if cat_id:
                if str(cat_id).isdigit():
                    cat_id = int(cat_id)
                elif 'khand-1' in str(cat_id).lower() or 'khand_1' in str(cat_id).lower():
                    cat_id = 126
                elif 'khand-2' in str(cat_id).lower() or 'khand_2' in str(cat_id).lower():
                    cat_id = 129
                else:
                    try:
                        cat_id = int(cat_id)
                    except ValueError:
                        cat_id = None

            passages = db.get_passages(
                language=lang,
                difficulty=diff,
                category_id=cat_id,
                search=search,
                user_id=user_id,
                include_official_text=False,  # Security: never expose to student
                summary=True  # Ultra-lightweight summary payload (10x faster homepage)
            )
            # Vercel Edge CDN Caching: private for logged-in users, public for guests
            if not user_id:
                cache_ctrl = 'public, max-age=60, s-maxage=300, stale-while-revalidate=600'
            else:
                cache_ctrl = 'private, no-cache, no-store, must-revalidate'
            self._send_json(200, {"passages": passages}, cache_control=cache_ctrl)
            return

        if path.startswith('/api/passages/'):
            try:
                p_id = int(path.split('/')[-1])
                is_admin = bool(user and user.get('role') == 'admin')

                if p_id == 999999:
                    self._send_json(200, {
                        "passage": {
                            "id": 999999,
                            "title": "कस्टम डिक्टेशन (Self Practice)",
                            "category_name": "Self Practice",
                            "difficulty": "medium",
                            "target_wpm": 80,
                            "duration_seconds": 300,
                            "typing_system": "mangal_unicode",
                            "language": "hindi",
                            "status": "published",
                            "is_free_tier": True,
                            "is_premium": False
                        }
                    })
                    return

                # Strict Freemium Access Control (First 2 classes free, all others locked)
                if not is_admin and not db.is_passage_accessible(user_id, p_id):
                    self._send_json(403, {
                        "error": "PRO_SUBSCRIPTION_REQUIRED",
                        "is_locked": True,
                        "message": "यह आलेख केवल प्रो सदस्यों के लिए उपलब्ध है। अभ्यास जारी रखने के लिए कृपया ₹100 प्रति माह सदस्यता सक्रिय करें।"
                    })
                    return

                passage = db.get_passage_detail(p_id, user_id=user_id, include_official=False, is_admin=is_admin)
                if not passage:
                    self._send_json(404, {"error": "Passage not found or not published"})
                else:
                    self._send_json(200, {"passage": passage})
            except ValueError:
                self._send_json(400, {"error": "Invalid passage ID"})
            return

        if path == '/api/bookmarks':
            if not user:
                self._send_auth_required()
                return
            bookmarks = db.get_user_bookmarks(user['user_id'])
            self._send_json(200, {"bookmarks": bookmarks})
            return

        if path == '/api/practice/history':
            if not user:
                self._send_auth_required()
                return
            history = db.get_practice_history(user['user_id'])
            self._send_json(200, {"history": history})
            return

        if path.startswith('/api/practice/attempt/'):
            if not user:
                self._send_auth_required()
                return
            try:
                att_id = int(path.split('/')[-1])
                attempt = db.get_attempt_detail(att_id, user_id=user['user_id'] if user['role'] != 'admin' else None)
                if not attempt:
                    self._send_json(404, {"error": "Attempt not found"})
                else:
                    self._send_json(200, {"attempt": attempt})
            except ValueError:
                self._send_json(400, {"error": "Invalid attempt ID"})
            return

        if path == '/api/progress/summary':
            if not user:
                self._send_auth_required()
                return
            summary = db.get_user_progress_summary(user['user_id'])
            self._send_json(200, summary)
            return

        if path == '/api/home-pulse':
            pulse = db.get_home_pulse()
            self._send_json(200, pulse, cache_control='public, max-age=120, stale-while-revalidate=300')
            return

        if path == '/api/leaderboard':
            period = params.get('period', ['all'])[0]
            leaderboard = db.get_leaderboard(period=period)
            self._send_json(200, {"leaderboard": leaderboard, "period": period})
            return

        if path == '/api/settings':
            admin_settings = dict(db.get_admin_settings())
            # Redact payment gateway credentials for students / public visitors
            if not user or user.get('role') != 'admin':
                admin_settings.pop('cashfree_secret_key', None)
                admin_settings.pop('smtp_pass', None)
                admin_settings.pop('cashfree_app_id', None)
            self._send_json(200, {"settings": admin_settings})
            return

        if path == '/api/debug/db-migration':
            res = db.manual_run_migrations()
            self._send_json(200, res)
            return

        if path == '/api/notifications':
            if not user:
                self._send_auth_required()
                return
            conn = db.get_db()
            c = conn.cursor()
            c.execute("SELECT * FROM notifications WHERE user_id = ? ORDER BY id DESC LIMIT 20", (user['user_id'],))
            notes = [dict(r) for r in c.fetchall()]
            conn.close()
            self._send_json(200, {"notifications": notes})
            return

        if path == '/api/referrals/stats':
            if not user:
                self._send_auth_required()
                return
            conn = db.get_db()
            c = conn.cursor()
            c.execute("""
                SELECT r.id, r.referral_code, r.reward_points, r.status, r.created_at,
                       u.username as referred_username, p.display_name as referred_display_name
                FROM referrals r
                JOIN users u ON r.referred_user_id = u.id
                LEFT JOIN profiles p ON p.user_id = u.id
                WHERE r.referrer_user_id = ?
                ORDER BY r.id DESC
            """, (user['user_id'],))
            referrals = [dict(r) for r in c.fetchall()]

            c.execute("SELECT points FROM profiles WHERE user_id = ?", (user['user_id'],))
            prof = c.fetchone()
            points = prof['points'] if prof else 0
            conn.close()

            self._send_json(200, {
                "referral_code": user.get("referral_code", ""),
                "total_referrals": len(referrals),
                "points_earned": sum(r["reward_points"] for r in referrals),
                "total_points": points,
                "history": referrals
            })
            return

        # Dual-Wallet Details (Gold Coins & 10% Cash Commission)
        if path == '/api/wallet/details':
            if not user:
                self._send_auth_required()
                return
            data = db.get_user_wallet_data(user['user_id'])
            self._send_json(200, data)
            return

        # Phase 3: Rewards History
        if path == '/api/rewards/history':
            if not user:
                self._send_auth_required()
                return
            history = db.get_user_reward_history(user['user_id'])
            self._send_json(200, {"history": history, "transactions": history})
            return

        # Phase 3: Subscription Details & Plans
        if path == '/api/subscription/plans':
            self._send_json(200, {"plans": db.get_subscription_plans()}, cache_control='public, s-maxage=120, stale-while-revalidate=600')
            return

        if path == '/api/subscription/details':
            admin_settings = db.get_admin_settings()
            sub_info = db.get_user_subscription_info(user['user_id']) if user else {
                "is_premium": False,
                "status": "free",
                "days_left": 0
            }
            cf_cfg = CashfreeService.get_config()
            share_status = db.get_user_share_summary(user['user_id']) if user else {
                "enabled": True,
                "share_balance_inr": 0,
                "share_count": 0,
                "share_reward_per_visit": int(admin_settings.get('coins_per_share', 5) or 5),
                "share_visits_count": 0
            }
            self._send_json(200, {
                "plan_name": admin_settings.get('subscription_plan_name', 'StenoMaster Pro — 1 Month (₹100/माह)'),
                "plan_price": admin_settings.get('subscription_plan_price', '100'),
                "qr_url": admin_settings.get('subscription_qr_url', '/assets/qr_payment.png'),
                "upi_id": admin_settings.get('subscription_upi_id', 'stenomaster@upi'),
                "plans": db.get_subscription_plans(),
                "subscription_status": sub_info.get("status", "free"),
                "subscription_plan": sub_info.get("plan"),
                "subscription_start": sub_info.get("start_date"),
                "subscription_end": sub_info.get("end_date"),
                "days_left": sub_info.get("days_left", 0),
                "subscription_days_left": sub_info.get("days_left", 0),
                "is_premium": sub_info.get("is_premium", False),
                "free_passages_count": 2,
                "share_status": share_status,
                "cashfree_configured": CashfreeService.is_configured(),
                "cashfree_env": cf_cfg.get("env", "SANDBOX")
            })
            return

        # Phase 3: Student's Payment Proof Submissions (Manual UPI)
        if path == '/api/subscription/my-requests':
            if not user:
                self._send_auth_required()
                return
            requests = db.get_user_payment_requests(user['user_id'])
            self._send_json(200, {"requests": requests})
            return

        # Validate Promo Code Endpoint
        if path == '/api/payment/validate-promo':
            code = params.get('code', [''])[0]
            res = validate_promo_code(code)
            status_code = 200 if res.get('valid') else 400
            self._send_json(status_code, res)
            return

        # Cashfree Student Payment History
        if path == '/api/payment/cashfree/history':
            if not user:
                self._send_auth_required()
                return
            orders = db.get_user_cashfree_orders(user['user_id'])
            self._send_json(200, {"orders": orders})
            return

        # Student Saved Custom Classes
        if path == '/api/practice/my-custom-classes':
            if not user:
                self._send_auth_required()
                return
            classes = db.get_student_custom_passages(user['user_id'])
            self._send_json(200, {"custom_classes": classes})
            return

        # Public Global Free Campaign Status (for banner display in app)
        if path == '/api/campaign-status':
            status = db.admin_get_global_free_campaign()
            self._send_json(200, status, cache_control='public, max-age=15, stale-while-revalidate=60')
            return

        # Community Chat & Doubt Forum (Free For All Students - Telegram/WhatsApp Style)
        if path == '/api/community/posts':
            limit = int(params.get('limit', [60])[0])
            offset = int(params.get('offset', [0])[0])
            tag = params.get('tag', [None])[0]
            search = params.get('search', [None])[0]
            order = params.get('order', ['asc'])[0]
            since_id_raw = params.get('since_id', [None])[0]
            since_id = int(since_id_raw) if (since_id_raw and since_id_raw.isdigit()) else None
            posts = db.get_community_posts(limit=limit, offset=offset, current_user_id=user_id, category_tag=tag, search=search, order=order, since_id=since_id)
            self._send_json(200, {"posts": posts}, cache_control='private, no-cache, no-store')
            return

        if path.startswith('/api/community/posts/') and path.endswith('/replies'):
            try:
                parts = path.strip('/').split('/')
                post_id = int(parts[3])
                replies = db.get_community_replies(post_id)
                self._send_json(200, {"replies": replies}, cache_control='private, no-cache, no-store')
                return
            except Exception as e:
                self._send_json(400, {"error": f"अमान्य पोस्ट आईडी: {e}"})
                return

        # ------------------ Admin Routes ------------------
        # Public Utility Tool: Bidirectional Kruti Dev 010 <-> Mangal Unicode Font Converter
        if path == '/api/tools/convert-font':
            data = self._read_json_body()
            text = data.get("text", "")
            if not isinstance(text, str):
                text = str(text or "")
            if len(text) > 50000:
                self._send_json(400, {"error": "एक बार में अधिकतम 50,000 वर्ण ही बदले जा सकते हैं।"})
                return
            direction = (data.get("direction") or "to_mangal").strip().lower()
            if direction == 'to_kruti':
                result = hindi_converter.unicode_to_kruti_dev(text)
            else:
                result = hindi_converter.kruti_dev_to_unicode(text)
            self._send_json(200, {"success": True, "result": result, "direction": direction})
            return

        if path.startswith('/api/admin/'):
            if not user:
                self._send_auth_required()
                return
            if user['role'] != 'admin':
                self._send_json(403, {"error": "Admin access required"})
                return

            if path == '/api/admin/global-free-campaign':
                data = db.admin_get_global_free_campaign()
                self._send_json(200, data)
                return

            if path == '/api/admin/overview':
                data = db.get_admin_overview()
                self._send_json(200, data)
                return

            if path == '/api/admin/passages':
                page_str = params.get('page', [None])[0]
                limit_str = params.get('limit', [None])[0]
                search = params.get('search', [None])[0]
                cat_id_str = params.get('category_id', [None])[0]

                page = int(page_str) if page_str and page_str.isdigit() else 1
                limit = int(limit_str) if limit_str and limit_str.isdigit() else 25
                cat_id = int(cat_id_str) if cat_id_str and cat_id_str.isdigit() else None
                result = db.get_admin_passages_paginated(page=page, limit=limit, search=search, category_id=cat_id)
                self._send_json(200, result)
                return

            if path == '/api/admin/custom-classes':
                force = bool(params.get('refresh', [None])[0] or params.get('force', [None])[0])
                custom_submissions = db.admin_get_custom_submissions(force_refresh=force)
                self._send_json(200, {"custom_classes": custom_submissions})
                return

            if path == '/api/admin/users':
                view = params.get('view', [None])[0] or params.get('status', [None])[0]
                only_deleted = (view == 'deleted' or params.get('deleted', [None])[0] in ('1', 'true'))
                want_all = params.get('all', [None])[0] in ('1', 'true')
                has_page_param = ('page' in params or 'limit' in params) and not want_all
                if has_page_param:
                    try:
                        page_num = max(1, int(params.get('page', ['1'])[0]))
                    except (TypeError, ValueError):
                        page_num = 1
                    raw_limit = params.get('limit', ['15'])[0]
                    limit_num = 999999 if raw_limit == 'all' else max(1, min(500, int(raw_limit) if str(raw_limit).isdigit() else 15))
                    sort_mode = params.get('sort', ['newest'])[0]
                    filter_mode = params.get('filter', ['all'])[0]
                    search_q = params.get('q', [''])[0]
                    payload = db.get_admin_users_page(
                        view='deleted' if only_deleted else 'active',
                        page=page_num,
                        limit=limit_num,
                        sort=sort_mode,
                        filter_mode=filter_mode,
                        search_q=search_q,
                    )
                    self._send_json(200, payload)
                    return

                all_users = db.get_admin_users(include_deleted=True)
                non_admins = [u for u in all_users if u.get('role') != 'admin']
                deleted_users = [u for u in non_admins if u.get('is_deleted')]
                active_users = [u for u in non_admins if not u.get('is_deleted')]
                students = deleted_users if only_deleted else active_users
                self._send_json(200, {
                    "users": students,
                    "deleted_count": len(deleted_users),
                    "active_count": len(active_users),
                    "view": "deleted" if only_deleted else "active"
                })
                return

            if path == '/api/admin/user-details':
                uid_str = params.get('user_id', [None])[0]
                if not uid_str or not str(uid_str).isdigit():
                    self._send_json(400, {"error": "मान्य user_id आवश्यक है"})
                    return
                res = db.get_admin_student_details(int(uid_str))
                self._send_json(200 if res.get('success') else 404, res)
                return

            if path == '/api/admin/payments':
                payments = db.get_all_payment_requests()
                self._send_json(200, {"payments": payments})
                return

            if path == '/api/admin/rewards':
                txs = db.get_all_reward_transactions()
                self._send_json(200, {"transactions": txs})
                return

            if path == '/api/admin/withdrawals':
                withdrawals = db.get_admin_withdrawals()
                self._send_json(200, {"withdrawals": withdrawals})
                return

            if path == '/api/admin/referrals':
                referrals_data = db.get_admin_referrals()
                self._send_json(200, referrals_data)
                return

            self._send_json(404, {"error": "Admin endpoint not found"})
            return

        # Fall back to serving static files from public directory
        super().do_GET()

    # -------------------------------------------------------------------------
    # POST Handlers
    # -------------------------------------------------------------------------
    def do_POST(self):
        parsed = urllib.parse.urlparse(self.path)
        path = parsed.path
        self._read_json_body()
        user = self._get_auth_user()

        # 1. User Authentication
        if path == '/api/auth/register-student':
            data = self._read_json_body()
            name = data.get('full_name', '').strip()
            phone = data.get('phone', '').strip()
            email = data.get('email', '').strip()
            password = data.get('password', '').strip()
            confirm_password = data.get('confirm_password', '').strip()
            target_exam = data.get('target_exam', 'SSC Stenographer')
            pref_lang = data.get('preferred_language', 'hindi')
            pref_mode = data.get('preferred_typing_mode', 'mangal')
            ref_code = data.get('referral_code', '').strip()

            if password != confirm_password:
                self._send_json(400, {"error": "पासवर्ड और पुष्टि पासवर्ड मेल नहीं खाते (Passwords do not match)"})
                return

            res = db.create_student_registration(
                full_name=name,
                phone=phone,
                email=email,
                password=password,
                target_exam=target_exam,
                preferred_language=pref_lang,
                preferred_typing_mode=pref_mode,
                referral_code=ref_code
            )
            if not res.get("success"):
                self._send_json(400, res)
                return

            client_ip = self._get_client_ip()
            user_agent = self.headers.get('User-Agent', '')
            device_name = self._parse_device_name(user_agent)

            token = db.create_session(
                res["user_id"],
                ip_address=client_ip,
                user_agent=user_agent,
                device_name=device_name
            )
            user_obj = db.verify_session(token)
            self._send_json(201, {
                "token": token,
                "user": user_obj,
                "credentials": {
                    "username": res.get("username"),
                    "student_code": res.get("student_code"),
                    "email": res.get("email"),
                    "password": password
                },
                "login_ip": client_ip,
                "login_device": device_name
            })
            return

        if path in ('/api/auth/forgot-password/send-otp', '/api/auth/forgot-password'):
            data = self._read_json_body()
            identifier = data.get('email') or data.get('identifier') or ''
            res = db.create_and_send_password_otp(identifier)
            status_code = 200 if res.get('success') else 400
            self._send_json(status_code, res)
            return

        if path == '/api/auth/forgot-password/verify-reset':
            data = self._read_json_body()
            email = data.get('email', '').strip()
            otp = data.get('otp', '').strip()
            new_pass = data.get('new_password', '').strip()
            confirm_pass = data.get('confirm_password', '').strip()

            if new_pass and confirm_pass and new_pass != confirm_pass:
                self._send_json(400, {"success": False, "error": "नया पासवर्ड और पुष्टि पासवर्ड मेल नहीं खाते। (Passwords do not match)"})
                return

            res = db.verify_otp_and_reset_password(email, otp, new_pass)
            status_code = 200 if res.get('success') else 400
            self._send_json(status_code, res)
            return


        if path == '/api/auth/register':
            data = self._read_json_body()
            username = data.get('username', '').strip()
            email = data.get('email', '').strip()
            password = data.get('password', '').strip()
            display_name = data.get('display_name', '').strip()
            target_exam = data.get('target_exam', 'SSC Stenographer')
            ref_code = data.get('referral_code', '').strip()

            if not username or not email or not password:
                self._send_json(400, {"error": "सभी आवश्यक फ़ील्ड भरें (All fields required)"})
                return

            res = db.create_user(username, email, password, display_name, target_exam, ref_code)
            if not res["success"]:
                self._send_json(400, res)
                return

            client_ip = self._get_client_ip()
            user_agent = self.headers.get('User-Agent', '')
            device_name = self._parse_device_name(user_agent)

            token = db.create_session(
                res["user_id"],
                ip_address=client_ip,
                user_agent=user_agent,
                device_name=device_name
            )
            user_obj = db.verify_session(token)
            self._send_json(201, {
                "token": token,
                "user": user_obj,
                "login_ip": client_ip,
                "login_device": device_name
            })
            return

        if path == '/api/auth/google':
            data = self._read_json_body()
            credential = (data.get('credential') or '').strip()
            if not credential:
                self._send_json(400, {"error": "Google credential token required"})
                return

            google_info = self._verify_google_id_token(credential)
            if not google_info or not google_info.get('email'):
                self._send_json(400, {"error": "Google प्रमाणीकरण विफल रहा अथवा अमान्य टोकन। (Invalid Google Token)"})
                return

            client_ip = self._get_client_ip()
            user_agent = self.headers.get('User-Agent', '')
            device_name = self._parse_device_name(user_agent)

            ref_code = (data.get('referral_code') or '').strip()
            try:
                result = db.authenticate_or_register_google_user(
                    google_id=google_info.get('sub', ''),
                    email=google_info.get('email', ''),
                    full_name=google_info.get('name', ''),
                    avatar_url=google_info.get('picture', ''),
                    referral_code=ref_code
                )
                if not result.get("success"):
                    self._send_json(400, result)
                    return

                token = db.create_session(
                    result["user_id"],
                    ip_address=client_ip,
                    user_agent=user_agent,
                    device_name=device_name
                )
                user_obj = db.verify_session(token)
                self._send_json(200, {
                    "token": token,
                    "user": user_obj,
                    "is_new": result.get("is_new", False),
                    "login_ip": client_ip,
                    "login_device": device_name
                })
            except Exception as e:
                import traceback
                traceback.print_exc()
                self._send_json(500, {"error": f"Google पंजीकरण त्रुटि: {str(e)}"})
            return

        if path == '/api/auth/login':
            try:
                data = self._read_json_body()
                email_or_user = (data.get('email_or_username') or data.get('email') or data.get('username') or '').strip()
                password = data.get('password', '').strip()

                user_row = None
                for attempt in range(2):
                    try:
                        user_row = db.authenticate_user(email_or_user, password)
                        break
                    except Exception as db_err:
                        print(f"Auth DB attempt {attempt+1} warning: {db_err}")
                        if attempt == 0:
                            import time
                            time.sleep(0.3)
                        else:
                            raise db_err

                if not user_row:
                    self._send_json(401, {"error": "गलत ईमेल/यूज़रनेम अथवा पासवर्ड (Invalid credentials)"})
                    return

                if user_row.get('is_deleted'):
                    self._send_json(403, {
                        "error": user_row.get('message') or "यह खाता हटा दिया गया है। कृपया नए सिरे से पंजीकरण (Sign Up) करें।",
                        "account_deleted": True
                    })
                    return

                if user_row.get('is_active') is False or user_row.get('error') == 'INACTIVE_USER':
                    self._send_json(403, {
                        "error": user_row.get('message') or "यह खाता निष्क्रिय है। कृपया एडमिन से संपर्क करें।",
                        "account_inactive": True
                    })
                    return

                client_ip = self._get_client_ip()
                user_agent = self.headers.get('User-Agent', '')
                device_name = self._parse_device_name(user_agent)

                token = db.create_session(
                    user_row['id'],
                    ip_address=client_ip,
                    user_agent=user_agent,
                    device_name=device_name
                )
                user_obj = db.verify_session(token)
                self._send_json(200, {
                    "token": token,
                    "user": user_obj,
                    "login_ip": client_ip,
                    "login_device": device_name
                })
                return
            except Exception as e:
                print(f"Login endpoint error: {e}")
                self._send_json(500, {"error": f"प्रमाणीकरण सर्वर में त्रुटि: {str(e)}"})
                return

        if path == '/api/auth/logout':
            token = self.headers.get('Authorization', '').replace('Bearer ', '').strip()
            if token:
                db.delete_session(token)
            self._send_json(200, {"message": "Logged out successfully"})
            return

        # 2. Bookmarks
        if path == '/api/bookmarks/toggle':
            if not user:
                self._send_auth_required()
                return
            data = self._read_json_body()
            passage_id = data.get("passage_id")
            if not passage_id:
                self._send_json(400, {"error": "Missing passage_id"})
                return
            is_bookmarked = db.toggle_bookmark(user['user_id'], passage_id)
            self._send_json(200, {"is_bookmarked": is_bookmarked})
            return

        # Unique Referral Link Visit Tracking (+₹5 per genuine unique visitor)
        if path == '/api/referral/track-visit':
            data = self._read_json_body() or {}
            ref_code = str(data.get('ref_code') or '').strip().upper()
            visitor_uid = str(data.get('visitor_uid') or '').strip()
            landing_path = str(data.get('landing_path') or '/').strip()
            client_ip = self._get_client_ip()
            logged_uid = user['user_id'] if user else None
            res = db.record_referral_visit(
                ref_code=ref_code,
                visitor_ip=client_ip,
                visitor_uid=visitor_uid,
                logged_in_user_id=logged_uid,
                landing_path=landing_path
            )
            self._send_json(200, res)
            return

        # Share Reward (1st-share starter boost + visit tracking guidance)
        if path == '/api/wallet/share-reward':
            if not user:
                self._send_auth_required()
                return
            data = self._read_json_body() or {}
            platform = data.get('platform', 'share')
            res = db.award_share_gold_coin(user['user_id'], platform)
            self._send_json(200, res)
            return

        # Share Unlock Endpoint (10 Shares = 1 Category ₹49 Free)
        if path in ('/api/share/unlock', '/api/wallet/purchase-with-coins'):
            if not user:
                self._send_auth_required()
                return
            data = self._read_json_body() or {}
            plan_id = data.get('plan_id') or '1m'
            category_ids = data.get('category_ids') if isinstance(data.get('category_ids'), list) else None
            duration_months = data.get('duration_months')
            plan_days = data.get('plan_days')
            promo_code = str(data.get('promo_code') or '').strip().upper()
            discount_pct = 0.0
            if promo_code:
                promo_info = validate_promo_code(promo_code)
                if promo_info.get('valid'):
                    discount_pct = float(promo_info.get('discount_percent') or 0)
            res = db.purchase_course_with_gold_coins(
                user['user_id'],
                plan_id=plan_id,
                category_ids=category_ids,
                duration_months=duration_months,
                plan_days=plan_days,
                discount_percent=discount_pct
            )
            if not res.get('success'):
                self._send_json(400, res)
            else:
                self._send_json(200, res)
            return

        # Dual-Wallet: Cash Commission Withdrawal to UPI
        if path == '/api/wallet/withdraw':
            if not user:
                self._send_auth_required()
                return
            data = self._read_json_body() or {}
            amount = data.get('amount')
            upi_id = data.get('upi_id', '').strip()
            if not amount or not upi_id:
                self._send_json(400, {'error': 'राशि एवं UPI ID आवश्यक है'})
                return
            try:
                clean_amount = float(amount)
            except ValueError:
                self._send_json(400, {'error': 'अमान्य राशि दर्ज की गई है'})
                return
            res = db.create_withdrawal_request(user['user_id'], clean_amount, upi_id)
            if not res.get('success'):
                self._send_json(400, res)
            else:
                self._send_json(200, res)
            return

        # Auto UPI Intent & Easy Checkout Verification Entry
        if path == '/api/subscription/upi-intent':
            if not user:
                self._send_auth_required()
                return
            data = self._read_json_body() or {}
            plan_id = str(data.get('plan_id') or '').strip()
            plan_name = data.get('plan_name', 'StenoMaster Pro')
            amount = float(data.get('amount') or 100)
            category_ids = data.get('category_ids') if isinstance(data.get('category_ids'), list) else None
            duration_months = data.get('duration_months')
            plan_days = data.get('plan_days')
            intent_ref = str(data.get('intent_ref') or '').strip()
            utr = str(data.get('transaction_id') or data.get('utr') or '').strip()
            promo_code = str(data.get('promo_code') or '').strip().upper()
            use_coins = bool(data.get('use_share_credit', False) or data.get('use_coins', False))

            discount_pct = 0.0
            if promo_code:
                promo_info = validate_promo_code(promo_code)
                if promo_info.get('valid'):
                    discount_pct = float(promo_info.get('discount_percent') or 0)

            if category_ids:
                calc = db.calculate_categories_checkout_amount(
                    category_ids,
                    duration_months=duration_months,
                    plan_days=plan_days,
                    discount_percent=discount_pct
                )
                if calc.get("effective_ids"):
                    category_ids = calc["effective_ids"]
                    amount = calc["final_amount"]
                    plan_days = calc["days"]
            elif plan_id in ('1m', '3m', '6m', '1y'):
                plans_map = {p["id"]: p for p in db.get_subscription_plans()}
                p_info = plans_map.get(plan_id)
                if p_info:
                    amount = float(p_info["price"])
                    if discount_pct > 0:
                        amount = max(1.0, float(round(amount * (1.0 - discount_pct / 100.0))))
                    plan_days = int(p_info["days"])

            res = db.create_or_update_upi_intent(
                user_id=user['user_id'],
                plan_name=plan_name,
                amount=amount,
                category_ids=category_ids,
                plan_days=plan_days,
                intent_ref=intent_ref,
                utr=utr,
                use_coins=use_coins
            )
            if not res.get("success"):
                code = 409 if res.get("duplicate") else 400
                self._send_json(code, res)
                return
            if promo_code:
                try:
                    db.set_user_promo_code(user['user_id'], promo_code)
                except Exception:
                    pass
            self._send_json(200, {
                "success": True,
                "request_id": res["request_id"],
                "intent_ref": res.get("intent_ref", ""),
                "amount": res.get("amount", amount),
                "coins_used": res.get("coins_used", 0),
                "message": "पेमेंट विवरण सत्यापन में दर्ज हो गया है। स्वीकृति मिलते ही कोर्स तुरंत खुल जाएगा।"
            })
            return

        # Phase 3: Subscription Payment Request Submission
        if path == '/api/subscription/request-payment':
            if not user:
                self._send_auth_required()
                return
            data = self._read_json_body() or {}
            txn_id = str(data.get('transaction_id') or '').strip()
            plan_id = str(data.get('plan_id') or '').strip()
            plan_name = data.get('plan_name', 'StenoMaster Pro — 1 Month (₹100/माह)')
            amount = float(data.get('amount', 100))
            screenshot_url = data.get('screenshot_url', '')
            category_ids = data.get('category_ids') if isinstance(data.get('category_ids'), list) else None
            duration_months = data.get('duration_months')
            plan_days = data.get('plan_days')
            intent_ref = str(data.get('intent_ref') or '').strip()
            promo_code = str(data.get('promo_code') or '').strip().upper()
            use_coins = bool(data.get('use_share_credit', False) or data.get('use_coins', False))
            if not promo_code and '[Promo:' in plan_name:
                m = re.search(r'\[Promo:\s*([^\]]+)\]', plan_name, re.IGNORECASE)
                if m:
                    promo_code = m.group(1).strip().upper()

            if not txn_id:
                self._send_json(400, {"error": "यूटीआर / ट्रांजेक्शन आईडी आवश्यक है (Transaction ID is required)"})
                return

            discount_pct = 0.0
            if promo_code:
                promo_info = validate_promo_code(promo_code)
                if promo_info.get('valid'):
                    discount_pct = float(promo_info.get('discount_percent') or 0)

            if category_ids:
                calc = db.calculate_categories_checkout_amount(
                    category_ids,
                    duration_months=duration_months,
                    plan_days=plan_days,
                    discount_percent=discount_pct
                )
                if calc.get("effective_ids"):
                    category_ids = calc["effective_ids"]
                    amount = calc["final_amount"]
                    plan_days = calc["days"]
            elif plan_id in ('1m', '3m', '6m', '1y'):
                plans_map = {p["id"]: p for p in db.get_subscription_plans()}
                p_info = plans_map.get(plan_id)
                if p_info:
                    amount = float(p_info["price"])
                    if discount_pct > 0:
                        amount = max(1.0, float(round(amount * (1.0 - discount_pct / 100.0))))
                    plan_days = int(p_info["days"])

            pay_res = db.create_payment_request(
                user['user_id'],
                plan_name,
                amount,
                txn_id,
                screenshot_url,
                category_ids=category_ids,
                plan_days=plan_days,
                intent_ref=intent_ref,
                use_coins=use_coins
            )
            if not pay_res.get("success"):
                code = 409 if pay_res.get("duplicate") else 400
                self._send_json(code, {"success": False, "duplicate": bool(pay_res.get("duplicate")), "error": pay_res.get("error")})
                return

            req_id = pay_res["request_id"]
            if promo_code:
                try:
                    db.set_user_promo_code(user['user_id'], promo_code)
                except Exception:
                    pass
            self._send_json(201, {
                "success": True,
                "request_id": req_id,
                "message": "भुगतान अनुरोध दर्ज हो गया। सत्यापन के बाद कोर्स तुरंत सक्रिय होगा।"
            })
            return

        # =====================================================================
        # Community Chat & Doubt Forum POST Endpoints (100% Free For All Students)
        # =====================================================================
        if path == '/api/community/upload-image':
            if not user:
                self._send_auth_required()
                return
            self._handle_community_image_upload(user)
            return

        if path == '/api/community/posts':
            if not user:
                self._send_auth_required()
                return
            data = self._read_json_body() or {}
            content = (data.get('content') or '').strip()
            image_url = data.get('image_url')
            category_tag = data.get('category_tag') or 'सामान्य'
            reply_to_id = data.get('reply_to_id')
            reply_to_author = data.get('reply_to_author')
            reply_to_snippet = data.get('reply_to_snippet')
            created_at = data.get('created_at')

            if not content and not image_url:
                self._send_json(400, {"error": "कृपया प्रश्न या संदेश लिखें अथवा फ़ोटो संलग्न करें।"})
                return

            res = db.create_community_post(
                user_id=user['user_id'],
                content=content,
                image_url=image_url,
                category_tag=category_tag,
                reply_to_id=reply_to_id,
                reply_to_author=reply_to_author,
                reply_to_snippet=reply_to_snippet,
                created_at=created_at
            )
            self._send_json(201, res)
            return

        if path.startswith('/api/community/posts/') and path.endswith('/replies'):
            if not user:
                self._send_auth_required()
                return
            try:
                parts = path.strip('/').split('/')
                post_id = int(parts[3])
                data = self._read_json_body() or {}
                content = (data.get('content') or '').strip()
                image_url = data.get('image_url')

                if not content and not image_url:
                    self._send_json(400, {"error": "कृपया उत्तर या संदेश लिखें।"})
                    return

                res = db.add_community_reply(post_id, user['user_id'], content, image_url)
                self._send_json(201, res)
                return
            except Exception as e:
                self._send_json(400, {"error": f"अमान्य अनुरोध: {e}"})
                return

        if path.startswith('/api/community/posts/') and path.endswith('/like'):
            if not user:
                self._send_auth_required()
                return
            try:
                parts = path.strip('/').split('/')
                post_id = int(parts[3])
                res = db.toggle_community_like(post_id, user['user_id'])
                self._send_json(200, res)
                return
            except Exception as e:
                self._send_json(400, {"error": f"अमान्य अनुरोध: {e}"})
                return

        if path.startswith('/api/community/posts/') and path.endswith('/solve'):
            if not user:
                self._send_auth_required()
                return
            try:
                parts = path.strip('/').split('/')
                post_id = int(parts[3])
                res = db.toggle_solve_community_post(post_id, user['user_id'], is_admin=(user.get('role') == 'admin'))
                self._send_json(200, res)
                return
            except Exception as e:
                self._send_json(400, {"error": f"अमान्य अनुरोध: {e}"})
                return

        if path.startswith('/api/community/posts/') and path.endswith('/delete'):
            if not user:
                self._send_auth_required()
                return
            try:
                parts = path.strip('/').split('/')
                post_id = int(parts[3])
                res = db.delete_community_post(post_id, user['user_id'], is_admin=(user.get('role') == 'admin'))
                self._send_json(200 if res.get('success') else 403, res)
                return
            except Exception as e:
                self._send_json(400, {"error": f"अमान्य अनुरोध: {e}"})
                return

        if path.startswith('/api/community/replies/') and path.endswith('/delete'):
            if not user:
                self._send_auth_required()
                return
            try:
                parts = path.strip('/').split('/')
                reply_id = int(parts[3])
                res = db.delete_community_reply(reply_id, user['user_id'], is_admin=(user.get('role') == 'admin'))
                self._send_json(200 if res.get('success') else 403, res)
                return
            except Exception as e:
                self._send_json(400, {"error": f"अमान्य अनुरोध: {e}"})
                return

        if path.startswith('/api/admin/community/posts/') and path.endswith('/pin'):
            if not user or user.get('role') != 'admin':
                self._send_json(403, {"error": "एडमिन अधिकार आवश्यक है।"})
                return
            try:
                parts = path.strip('/').split('/')
                post_id = int(parts[4])
                res = db.toggle_pin_community_post(post_id)
                self._send_json(200, res)
                return
            except Exception as e:
                self._send_json(400, {"error": f"अमान्य अनुरोध: {e}"})
                return

        # Multi-Category Custom Purchase Endpoints
        if path == '/api/subscription/create-custom-category-order':
            if not user:
                self._send_auth_required()
                return
            data = self._read_json_body()
            cat_ids = data.get('category_ids', [])
            all_in_one = bool(data.get('all_in_one', False))

            if not cat_ids and not all_in_one:
                self._send_json(400, {"error": "कृपया कम से कम एक श्रेणी चुनें। (Please select at least one category)"})
                return

            user_id = user['user_id']
            conn = db.get_db()
            c = conn.cursor()

            if all_in_one:
                total_amount = 100
                plan_title = "ऑल-इन-वन प्रो पास (सभी श्रेणियां)"
                cat_names = ["सभी श्रेणियां"]
                valid_cat_ids = []
            else:
                clean_cat_ids = [int(x) for x in cat_ids if str(x).isdigit()]
                if not clean_cat_ids:
                    conn.close()
                    self._send_json(400, {"error": "कोई मान्य श्रेणी नहीं मिली। (No valid categories found)"})
                    return
                ph = '%s' if getattr(db, 'is_postgres', lambda: False)() else '?'
                placeholders = ','.join([ph] * len(clean_cat_ids))
                c.execute(f"SELECT id, name, price FROM categories WHERE id IN ({placeholders})", tuple(clean_cat_ids))
                rows = c.fetchall()
                if not rows:
                    conn.close()
                    self._send_json(400, {"error": "कोई मान्य श्रेणी नहीं मिली। (No valid categories found)"})
                    return
                cat_info_list = [dict(r) for r in rows]
                total_amount = sum(int(ci.get('price') or 49) for ci in cat_info_list)
                cat_names = [ci['name'] for ci in cat_info_list]
                valid_cat_ids = [ci['id'] for ci in cat_info_list]
                plan_title = f"{len(valid_cat_ids)} श्रेणियां अनलॉक ({', '.join(cat_names[:2])})"

            conn.close()

            cf_session_id = None
            is_cf = CashfreeService.is_configured()
            order_id = f"CAT_{user_id}_{int(__import__('time').time())}_{__import__('uuid').uuid4().hex[:6].upper()}"

            if is_cf:
                try:
                    cf_res = CashfreeService.create_order(user, amount=float(total_amount), plan_days=30)
                    if cf_res.get('payment_session_id'):
                        cf_session_id = cf_res.get('payment_session_id')
                        order_id = cf_res.get('order_id', order_id)
                except Exception as e:
                    print(f"Cashfree custom category order error: {e}")

            admin_settings = db.get_admin_settings()
            self._send_json(200, {
                "success": True,
                "order_id": order_id,
                "amount": total_amount,
                "plan_title": plan_title,
                "category_ids": valid_cat_ids,
                "category_names": cat_names,
                "all_in_one": all_in_one,
                "cashfree_session_id": cf_session_id,
                "cashfree_configured": bool(cf_session_id),
                "upi_id": admin_settings.get('subscription_upi_id', 'stenomaster@upi'),
                "qr_url": admin_settings.get('subscription_qr_url', '/assets/qr_payment.png')
            })
            return

        if path == '/api/subscription/submit-category-upi':
            if not user:
                self._send_auth_required()
                return
            data = self._read_json_body()
            order_id = data.get('order_id', '')
            cat_ids = data.get('category_ids', [])
            all_in_one = bool(data.get('all_in_one', False))
            duration_months = data.get('duration_months')
            plan_days_req = data.get('plan_days')
            utr = data.get('utr_number', '').strip()
            amount = data.get('amount', 0)
            receipt_url = data.get('receipt_url', '')

            if not utr:
                self._send_json(400, {"error": "कृपया UPI UTR / Transaction Reference Number दर्ज करें।"})
                return

            plan_days_val = 30
            if not all_in_one and cat_ids:
                calc = db.calculate_categories_checkout_amount(
                    cat_ids,
                    duration_months=duration_months,
                    plan_days=plan_days_req
                )
                if calc.get("effective_ids"):
                    cat_ids = calc["effective_ids"]
                    amount = calc["final_amount"]
                    plan_days_val = calc["days"]
                    plan_str = f"Categories Unlock ({len(cat_ids)} श्रेणियां • {calc['label_hi']})"
                else:
                    plan_str = f"Categories Unlock ({len(cat_ids)} श्रेणियां)"
            else:
                plan_str = "All-In-One Pass" if all_in_one else f"Categories Unlock ({len(cat_ids)} श्रेणियां)"

            import json
            cat_notes = json.dumps({"category_ids": cat_ids, "all_in_one": all_in_one, "order_id": order_id, "plan_days": plan_days_val})
            pay_res = db.create_payment_request(
                user_id=user['user_id'],
                plan_name=plan_str,
                amount=float(amount or 0),
                transaction_id=utr,
                screenshot_url=receipt_url,
                category_ids=[] if all_in_one else cat_ids,
                plan_days=plan_days_val,
                admin_notes=cat_notes,
                use_coins=bool(data.get('use_share_credit', False) or data.get('use_coins', False))
            )
            if not pay_res.get("success"):
                code = 409 if pay_res.get("duplicate") else 400
                self._send_json(code, {"success": False, "duplicate": bool(pay_res.get("duplicate")), "error": pay_res.get("error")})
                return
            req_id = pay_res["request_id"]
            self._send_json(200, {
                "success": True,
                "request_id": req_id,
                "message": "✓ आपका पेमेंट अनुरोध प्राप्त हो गया है। एडमिन द्वारा पुष्टि होते ही श्रेणियां तुरंत अनलॉक हो जाएंगी।"
            })
            return

        if path == '/api/payment/validate-promo':
            data = self._read_json_body() or {}
            code = data.get('code') or params.get('code', [''])[0]
            res = validate_promo_code(code)
            status_code = 200 if res.get('valid') else 400
            self._send_json(status_code, res)
            return

        # Phase 3 / Cashfree PG Payment Endpoints
        if path == '/api/payment/cashfree/create-order':
            if not user:
                self._send_auth_required()
                return
            data = self._read_json_body()
            plans = db.get_subscription_plans()
            plan_id = str(data.get('plan_id') or '').strip()
            plan_days_req = int(data.get('plan_days') or 30)

            # Match plan strictly against server-defined tiers to prevent client-side price tampering
            matched_plan = next((p for p in plans if p.get('id') == plan_id or p.get('days') == plan_days_req), None)
            if matched_plan:
                amount = float(matched_plan['price'])
                plan_days = int(matched_plan['days'])
            else:
                first_plan = plans[0] if plans else {'price': 100.0, 'days': 30}
                amount = float(first_plan['price'])
                plan_days = int(first_plan['days'])

            # Promo Code Support (e.g. ADITI10 -> 10% discount)
            promo_code = str(data.get('promo_code') or '').strip().upper()
            applied_discount = 0
            if promo_code:
                promo_info = validate_promo_code(promo_code)
                if promo_info.get('valid'):
                    discount_pct = promo_info['discount_percent']
                    discount_amount = round(amount * (discount_pct / 100.0), 2)
                    amount = max(1.0, round(amount - discount_amount, 2))
                    applied_discount = discount_pct

            return_url = data.get('return_url')

            res = CashfreeService.create_order(user, amount=amount, plan_days=plan_days, return_url=return_url)
            if res.get("success") and applied_discount > 0:
                res["promo_applied"] = promo_code
                res["discount_percent"] = applied_discount
                res["final_amount"] = amount
            if res.get("success"):
                self._send_json(200, res)
            else:
                self._send_json(400, res)
            return

        if path == '/api/payment/cashfree/verify':
            if not user:
                self._send_auth_required()
                return
            data = self._read_json_body()
            order_id = (data.get('order_id') or '').strip()
            if not order_id:
                self._send_json(400, {"error": "Missing order_id"})
                return

            order = db.get_cashfree_order(order_id)
            if not order:
                self._send_json(404, {"error": "Order not found"})
                return
            # Strict ownership verification: student cannot verify or tamper with another student's order
            if order.get("user_id") != user["user_id"] and user.get("role") != "admin":
                self._send_json(403, {"error": "Unauthorized: This order belongs to another student account."})
                return

            res = CashfreeService.verify_order(order_id)
            if "status" in res and "order_status" not in res:
                res["order_status"] = res["status"]
            if res.get("success"):
                self._send_json(200, res)
            else:
                self._send_json(400, res)
            return

        if path == '/api/payment/cashfree/webhook':
            try:
                data = self._read_json_body()
                order_data = data.get("data", {}).get("order", {}) or data.get("order", {})
                order_id = order_data.get("order_id")
                payment_data = data.get("data", {}).get("payment", {}) or data.get("payment", {})
                if order_id and (payment_data.get("payment_status") == "SUCCESS" or data.get("type") == "PAYMENT_SUCCESS_WEBHOOK"):
                    db.mark_cashfree_order_paid(
                        order_id=order_id,
                        cf_payment_id=payment_data.get("cf_payment_id"),
                        payment_method=payment_data.get("payment_group") or "Cashfree Webhook"
                    )
            except Exception as e:
                print("Cashfree webhook error:", e)
            self._send_json(200, {"status": "OK"})
            return

        # 3. Practice Submission & Evaluation Engine (CRITICAL)
        if path == '/api/practice/submit':
            data = self._read_json_body()
            passage_id = data.get('passage_id')
            raw_input = data.get('typed_text', '')
            typing_mode = data.get('typing_mode', 'mangal')
            selected_typing_system = (data.get('selected_typing_system') or '').strip().lower()
            time_taken = int(data.get('time_taken_seconds', 60))
            is_custom = bool(data.get('is_custom') or str(passage_id) == '999999')

            if not raw_input.strip():
                self._send_json(400, {"error": "Typed text is required"})
                return

            user_id = user['user_id'] if user else None
            is_admin = bool(user and user.get('role') == 'admin')

            # Handle Custom Self-Practice Mode (Requires authenticated account)
            if is_custom:
                if not user:
                    self._send_auth_required()
                    return
                custom_text = (data.get('custom_official_text') or data.get('official_text') or '').strip()
                if not custom_text:
                    self._send_json(400, {"error": "Custom master passage text is required"})
                    return
                passage = {
                    "id": 999999,
                    "title": "कस्टम डिक्टेशन (Self Practice)",
                    "difficulty": "medium",
                    "typing_system": selected_typing_system or "mangal_unicode",
                    "official_text": custom_text,
                    "official_text_krutidev": custom_text,
                    "language": "hindi",
                    "steno_notes_url": "",
                    "steno_notes_type": ""
                }
                official_text = custom_text
                official_text_krutidev = custom_text
                passage_system = selected_typing_system or 'mangal_unicode'
                language = 'hindi'
                passage_id = 1
            else:
                if not passage_id:
                    self._send_json(400, {"error": "Passage and typed text are required"})
                    return

                # Strict Access Check (First 2 free passages accessible without login, others require Pro)
                if not is_admin and not db.is_passage_accessible(user_id, passage_id):
                    if not user:
                        self._send_auth_required()
                    else:
                        self._send_json(403, {
                            "error": "PRO_SUBSCRIPTION_REQUIRED",
                            "is_locked": True,
                            "message": "यह डिक्टेशन अभ्यास केवल प्रो सदस्यों के लिए उपलब्ध है। कृपया ₹100 का मासिक प्लान सक्रिय करें।"
                        })
                    return

                # Deduplication: Prevent duplicate attempts within 5s (logged in users)
                if user:
                    recent = db.get_recent_duplicate_attempt(user['user_id'], passage_id, raw_input, max_age_seconds=5)
                    if recent:
                        self._send_json(200, recent)
                        return

                # Retrieve official text securely from DB (Security: never trust client reference text)
                passage = db.get_passage_detail(passage_id, include_official=True, is_admin=True)
                if not passage:
                    self._send_json(404, {"error": "Passage not found"})
                    return

                # Students cannot practice on draft passages
                if passage.get('status') != 'published' and not is_admin:
                    self._send_json(403, {"error": "This passage is in draft mode and not yet published."})
                    return

                official_text = passage.get('official_text', '')
            official_text_krutidev = passage.get('official_text_krutidev', '')
            language = passage.get('language', 'hindi')
            passage_system = passage.get('typing_system') or 'dual'

            # Canonical Typing System & Reference Selection (Phase 8 & 10)
            if language == 'english' or passage_system == 'english' or selected_typing_system == 'english':
                effective_typing_system = 'english'
                eval_official_text = official_text
            elif passage_system == 'mangal_unicode':
                effective_typing_system = 'mangal_unicode'
                eval_official_text = official_text
            elif passage_system == 'kruti_dev_010':
                effective_typing_system = 'kruti_dev_010'
                eval_official_text = official_text_krutidev
            elif passage_system == 'dual':
                if selected_typing_system in ('kruti_dev_010', 'krutidev', 'kruti'):
                    effective_typing_system = 'kruti_dev_010'
                    eval_official_text = official_text_krutidev
                else:
                    effective_typing_system = 'mangal_unicode'
                    eval_official_text = official_text
            else:
                effective_typing_system = 'mangal_unicode'
                eval_official_text = official_text

            eval_language = language
            eval_student_text = raw_input

            # Hindi Evaluation: Match real Hindi words to real Hindi words
            if language == 'hindi':
                eval_language = 'hindi'
                # Benchmark standard (TypingBaba / Testbook): Always use clean Unicode official_text as the primary truth source
                if official_text and official_text.strip():
                    eval_official_text = official_text
                elif official_text_krutidev and official_text_krutidev.strip():
                    eval_official_text = hindi_converter.kruti_dev_to_unicode(official_text_krutidev)
                else:
                    eval_official_text = eval_official_text or ''

                if typing_mode in ('krutidev', 'devlys'):
                    if re.search(r'[\u0900-\u097F]', raw_input):
                        eval_student_text = hindi_converter.normalize_devanagari_canonical(raw_input)
                    else:
                        eval_student_text = hindi_converter.kruti_dev_to_unicode(raw_input)
                else:
                    eval_student_text = hindi_converter.convert_input_text(raw_input, typing_mode, language)

                eval_official_text = hindi_converter.normalize_devanagari_canonical(eval_official_text)
                eval_student_text = hindi_converter.normalize_devanagari_canonical(eval_student_text)
                normalized_student_text = eval_student_text
            else:
                eval_student_text = raw_input
                normalized_student_text = raw_input
                eval_official_text = official_text

            # Retrieve configured scoring rule & target exam mode
            admin_settings = db.get_admin_settings()
            requested_exam_rule = data.get('exam_rule')
            punctuation_mode = (data.get('punctuation_mode') or 'half').strip().lower()
            if not requested_exam_rule:
                user_target = (user.get('target_exam') if user else '').lower()
                if 'upsssc' in user_target:
                    requested_exam_rule = 'upsssc'
                else:
                    requested_exam_rule = admin_settings.get('scoring_mode', 'ssc_steno')

            # Run dynamic token evaluation
            eval_result = evaluation.evaluate_practice_attempt(
                official_text=eval_official_text,
                student_text=eval_student_text,
                time_taken_seconds=max(5, time_taken),
                language=eval_language,
                scoring_mode=requested_exam_rule,
                scoring_config=admin_settings,
                exam_rule=requested_exam_rule,
                punctuation_mode=punctuation_mode
            )

            # Save historical attempt in DB (for logged-in students)
            if user:
                attempt_id = db.save_practice_attempt(
                    user_id=user['user_id'],
                    passage_id=passage_id,
                    eval_result=eval_result,
                    typing_mode=typing_mode,
                    raw_input=raw_input,
                    normalized_input=normalized_student_text
                )
            else:
                attempt_id = None

            eval_result["attempt_id"] = attempt_id
            eval_result["is_guest"] = (user is None)
            eval_result["passage_title"] = passage["title"]
            eval_result["language"] = eval_language
            eval_result["typing_mode"] = typing_mode
            eval_result["typing_system"] = passage_system
            eval_result["selected_typing_system"] = effective_typing_system
            eval_result["exam_rule"] = eval_result.get("exam_rule", requested_exam_rule)
            eval_result["difficulty"] = passage["difficulty"]
            eval_result["official_text"] = passage.get("official_text", "")
            eval_result["official_text_krutidev"] = passage.get("official_text_krutidev", "")
            eval_result["student_text"] = raw_input
            eval_result["total_keystrokes"] = int(data.get("total_keystrokes") or len(raw_input or ""))
            eval_result["backspace_count"] = int(data.get("backspace_count") or 0)
            eval_result["pace_history"] = data.get("pace_history") or []
            eval_result["steno_notes_url"] = passage.get("steno_notes_url", "")
            eval_result["steno_notes_type"] = passage.get("steno_notes_type", "")

            # Include live-updated progress summary in response for instantaneous dashboard update
            if user:
                try:
                    eval_result["updated_summary"] = db.get_user_progress_summary(user['user_id'])
                except Exception as sum_err:
                    print(f"Updated summary inclusion notice: {sum_err}")

            self._send_json(200, eval_result)
            return

        # 4. Profile & Account Update (Name, Username, Email, Phone, Exam Settings)
        if path == '/api/profile/update':
            if not user:
                self._send_auth_required()
                return
            data = self._read_json_body()
            res = db.update_student_full_profile(user['user_id'], data)
            if res.get("success"):
                self._send_json(200, res)
            else:
                self._send_json(400, res)
            return

        # 4b. Change Password
        if path == '/api/profile/change-password':
            if not user:
                self._send_auth_required()
                return
            data = self._read_json_body()
            curr_pass = data.get("current_password", "")
            new_pass = data.get("new_password", "")
            res = db.change_user_password(user['user_id'], curr_pass, new_pass)
            if res.get("success"):
                self._send_json(200, res)
            else:
                self._send_json(400, res)
            return

        # 5. Mark notifications read
        if path == '/api/notifications/mark-read':
            if not user:
                self._send_auth_required()
                return
            conn = db.get_db()
            c = conn.cursor()
            c.execute("UPDATE notifications SET is_read = 1 WHERE user_id = ?", (user['user_id'],))
            conn.commit()
            conn.close()
            self._send_json(200, {"message": "Notifications marked as read"})
            return

        # AI Steno Audio Generation (Self-Practice / Custom Dictation - ai 03 steno cadence)
        if path == '/api/practice/generate-ai-audio':
            data = self._read_json_body()
            text = (data.get('text') or '').strip()
            speed_wpm = int(data.get('speed_wpm') or 80)
            title = (data.get('title') or 'self_practice').strip()
            voice = (data.get('voice') or 'male').strip()
            add_intro = bool(data.get('add_intro', False))
            pause_mode = data.get('pause_mode', 'exam')

            if not text:
                self._send_json(400, {"error": "हिंदी आलेख टेक्स्ट आवश्यक है (Hindi text is required)"})
                return

            try:
                mp3_bytes, word_count, est_duration = ai_voice_service.generate_hindi_speech_mp3(
                    text, target_wpm=speed_wpm, voice=voice, add_intro=add_intro, pause_mode=pause_mode
                )
                clean_slug = re.sub(r'[^a-zA-Z0-9_-]', '_', title)[:30].strip('_')
                if not clean_slug:
                    clean_slug = "self_practice"
                ts = int(datetime.now().timestamp())
                filename = f"audio_ai_{ts}_{speed_wpm}wpm_{clean_slug}.mp3"
                save_path = os.path.join(UPLOADS_DIR, filename)
                try:
                    with open(save_path, 'wb') as f:
                        f.write(mp3_bytes)
                except Exception:
                    pass

                # Save to persistent database (SQLite / Supabase)
                db.save_uploaded_file(filename, 'audio/mpeg', mp3_bytes)
                audio_url = f"/uploads/{filename}"

                self._send_json(200, {
                    "success": True,
                    "audio_url": audio_url,
                    "filename": filename,
                    "duration_seconds": est_duration,
                    "word_count": word_count,
                    "target_wpm": speed_wpm,
                    "voice": voice,
                    "add_intro": add_intro
                })
                return
            except Exception as e:
                self._send_json(500, {"error": f"AI वॉइस जनरेशन में त्रुटि: {str(e)}"})
                return

        # Optical Character Recognition (OCR - Photo to Text) Endpoint
        if path == '/api/ocr/extract-text':
            data = self._read_json_body()
            img_b64 = data.get('image_base64', '')
            if not img_b64:
                self._send_json(400, {"error": "इमेज डेटा आवश्यक है (Image data required)"})
                return

            try:
                import io
                import base64
                from PIL import Image
                if ',' in img_b64:
                    img_b64 = img_b64.split(',', 1)[1]
                img_bytes = base64.b64decode(img_b64)
                img = Image.open(io.BytesIO(img_bytes))

                import pytesseract
                text = pytesseract.image_to_string(img, lang='hin+eng')
                self._send_json(200, {"success": True, "text": text.strip()})
                return
            except Exception:
                # If pytesseract binary is not installed on system, inform client to use browser OCR engine
                self._send_json(200, {"success": False, "use_client_ocr": True, "message": "Using browser OCR engine"})
                return

        # Student Save Custom Class
        if path == '/api/practice/save-custom-class':
            if not user:
                self._send_auth_required()
                return
            data = self._read_json_body()
            try:
                passage_id = db.save_student_custom_passage(user['user_id'], data)
                self._send_json(200, {
                    "success": True,
                    "passage_id": passage_id,
                    "message": "✓ क्लास को सफलतापूर्वक My Classes में सेव कर लिया गया है! 🎉"
                })
            except ValueError as ve:
                self._send_json(400, {"error": str(ve)})
            except Exception as e:
                self._send_json(500, {"error": f"क्लास सेव करने में त्रुटि: {str(e)}"})
            return

        # Student Delete Custom Class
        if path == '/api/practice/delete-custom-class':
            if not user:
                self._send_auth_required()
                return
            data = self._read_json_body()
            p_id = data.get("passage_id") or data.get("id")
            if not p_id:
                self._send_json(400, {"error": "Missing passage_id"})
                return
            db.delete_student_custom_passage(user['user_id'], int(p_id))
            self._send_json(200, {"success": True, "message": "क्लास हटा दी गई है।"})
            return

        # 6. Admin Actions
        # Public Utility Tool: Bidirectional Kruti Dev 010 <-> Mangal Unicode Font Converter
        if path == '/api/tools/convert-font':
            data = self._read_json_body()
            text = data.get("text", "")
            if not isinstance(text, str):
                text = str(text or "")
            if len(text) > 50000:
                self._send_json(400, {"error": "एक बार में अधिकतम 50,000 वर्ण ही बदले जा सकते हैं।"})
                return
            direction = (data.get("direction") or "to_mangal").strip().lower()
            if direction == 'to_kruti':
                result = hindi_converter.unicode_to_kruti_dev(text)
            else:
                result = hindi_converter.kruti_dev_to_unicode(text)
            self._send_json(200, {"success": True, "result": result, "direction": direction})
            return

        if path.startswith('/api/admin/'):
            if not user:
                self._send_auth_required()
                return
            if user['role'] != 'admin':
                self._send_json(403, {"error": "Admin access required"})
                return

            # Admin Custom Classes Management (1-Click Publish to All Users)
            if path == '/api/admin/custom-classes/publish':
                data = self._read_json_body()
                p_id = data.get("passage_id") or data.get("id")
                if not p_id:
                    self._send_json(400, {"error": "Missing passage_id"})
                    return
                cat_id = int(data.get("category_id") or 1)
                title = data.get("title")
                is_prem = int(data.get("is_premium") or 0)
                db.admin_publish_custom_to_all(int(p_id), cat_id, title, is_prem)
                self._send_json(200, {
                    "success": True,
                    "message": "✓ क्लास को सफलतापूर्वक सभी छात्रों के लिए प्रकाशित कर दिया गया है! 🚀"
                })
                return

            if path == '/api/admin/custom-classes/delete':
                data = self._read_json_body()
                p_id = data.get("passage_id") or data.get("id")
                if not p_id:
                    self._send_json(400, {"error": "Missing passage_id"})
                    return
                db.admin_delete_custom_submission(int(p_id))
                self._send_json(200, {"success": True, "message": "क्लास सफलतापूर्वक हटा दी गई।"})
                return

            if path == '/api/admin/categories/update-order':
                data = self._read_json_body()
                orders = data.get("orders")
                if orders and isinstance(orders, list):
                    res = db.admin_update_category_orders_bulk(orders)
                    self._send_json(200, res)
                    return
                cat_id = data.get("category_id") or data.get("id")
                sort_order = data.get("sort_order")
                if not cat_id or sort_order is None:
                    self._send_json(400, {"error": "Category ID and sort_order are required"})
                    return
                try:
                    cat_id = int(cat_id)
                    sort_order = int(sort_order)
                except (ValueError, TypeError):
                    self._send_json(400, {"error": "Invalid category ID or sort_order"})
                    return
                res = db.admin_update_category_order(cat_id, sort_order)
                self._send_json(200, res)
                return

            if path == '/api/admin/categories/update-price':
                data = self._read_json_body()
                cat_id = data.get('category_id')
                price = data.get('price')
                if not cat_id or price is None:
                    self._send_json(400, {"error": "Category ID and price required"})
                    return
                res = db.admin_update_category_price(int(cat_id), int(price))
                self._send_json(200, res)
                return

            if path == '/api/admin/passages/save':
                data = self._read_json_body()
                try:
                    passage_id = db.admin_save_passage(data)
                    self._send_json(200, {"success": True, "passage_id": passage_id})
                except ValueError as ve:
                    self._send_json(400, {"error": str(ve)})
                except Exception as e:
                    self._send_json(500, {"error": f"Internal server error: {e}"})
                return

            if path == '/api/admin/convert-font':
                data = self._read_json_body()
                text = data.get("text", "")
                direction = data.get("direction", "to_kruti")  # 'to_kruti' or 'to_mangal'
                if direction == 'to_kruti':
                    result = hindi_converter.unicode_to_kruti_dev(text)
                else:
                    result = hindi_converter.kruti_dev_to_unicode(text)
                self._send_json(200, {"success": True, "result": result})
                return

            if path == '/api/admin/passages/delete':
                data = self._read_json_body()
                p_id = data.get("id")
                if p_id:
                    db.admin_delete_passage(p_id)
                self._send_json(200, {"success": True})
                return

            if path == '/api/admin/passages/toggle-status':
                data = self._read_json_body()
                p_id = data.get("id")
                if not p_id:
                    self._send_json(400, {"error": "Missing passage id"})
                    return
                new_status = db.admin_toggle_passage_status(int(p_id))
                self._send_json(200, {"success": True, "status": new_status})
                return

            if path == '/api/admin/categories/save':
                data = self._read_json_body()
                cat_id = data.get("category_id") or data.get("id")
                if cat_id:
                    try:
                        cat_id = int(cat_id)
                    except ValueError:
                        cat_id = None
                name = data.get("name", "").strip()
                slug = data.get("slug", "").strip()
                if not name:
                    self._send_json(400, {"error": "श्रेणी का नाम आवश्यक है (Category name required)"})
                    return
                if not slug:
                    import time
                    slug = f"cat-{int(time.time())}"
                desc = data.get("description", "")
                lang = data.get("language", "both")
                icon = data.get("icon", "book")
                try:
                    price = int(data.get("price", 49))
                except (ValueError, TypeError):
                    price = 49
                try:
                    order = int(data.get("sort_order", 0))
                except (ValueError, TypeError):
                    order = 0
                saved_id = db.admin_save_category(name, slug, desc, lang, icon, order, category_id=cat_id, price=price)
                db.invalidate_categories_cache()
                self._send_json(200, {"success": True, "category_id": saved_id})
                return

            if path == '/api/admin/categories/delete':
                data = self._read_json_body()
                cat_id = data.get("category_id") or data.get("id")
                if not cat_id:
                    self._send_json(400, {"error": "Category ID is required"})
                    return
                try:
                    db.admin_delete_category(int(cat_id))
                    db.invalidate_categories_cache()
                    self._send_json(200, {"success": True})
                except ValueError as ve:
                    self._send_json(400, {"error": str(ve)})
                except Exception as e:
                    self._send_json(500, {"error": str(e)})
                return

            if path == '/api/admin/users/reset-password':
                data = self._read_json_body()
                user_id = data.get('user_id')
                new_pass = data.get('new_password', '').strip()
                if not user_id or not new_pass:
                    self._send_json(400, {"success": False, "error": "छात्र ID और नया पासवर्ड आवश्यक है।"})
                    return
                res = db.admin_reset_user_password(int(user_id), new_pass)
                status_code = 200 if res.get('success') else 400
                self._send_json(status_code, res)
                return

            if path == '/api/admin/settings/test-email':
                data = self._read_json_body()
                target_email = data.get('target_email') or user.get('email') or ''
                if not target_email or '@' not in target_email:
                    self._send_json(400, {"success": False, "error": "कृपया मान्य टेस्ट ईमेल दर्ज करें।"})
                    return
                res = db.test_admin_smtp_settings(target_email)
                status_code = 200 if res.get('success') else 400
                self._send_json(status_code, res)
                return

            if path == '/api/admin/settings/update':
                data = self._read_json_body()
                db.update_admin_settings(data)
                self._send_json(200, {"message": "Settings updated successfully"})
                return

            if path == '/api/admin/bulk-import':
                data = self._read_json_body()
                items = data.get("passages", [])
                imported_count = 0
                for item in items:
                    if item.get("title") and item.get("official_text"):
                        db.admin_save_passage(item)
                        imported_count += 1
                self._send_json(200, {"imported_count": imported_count})
                return

            if path == '/api/admin/generate-ai-audio':
                if not user or user.get('role') != 'admin':
                    self._send_json(403, {"error": "प्रशासनिक अनुमति आवश्यक है (Admin role required)"})
                    return
                data = self._read_json_body()
                text = (data.get('text') or '').strip()
                speed_wpm = int(data.get('speed_wpm') or 80)
                title = (data.get('title') or 'dictation').strip()
                voice = (data.get('voice') or 'male').strip()
                add_intro = bool(data.get('add_intro', True))
                pause_mode = data.get('pause_mode', 'exam')

                if not text:
                    self._send_json(400, {"error": "हिंदी आलेख टेक्स्ट आवश्यक है"})
                    return

                try:
                    mp3_bytes, word_count, est_duration = ai_voice_service.generate_hindi_speech_mp3(
                        text, target_wpm=speed_wpm, voice=voice, add_intro=add_intro, pause_mode=pause_mode
                    )
                    clean_slug = re.sub(r'[^a-zA-Z0-9_-]', '_', title)[:30].strip('_')
                    if not clean_slug:
                        clean_slug = "dictation"
                    ts = int(datetime.now().timestamp())
                    filename = f"audio_ai_{ts}_{speed_wpm}wpm_{clean_slug}.mp3"
                    save_path = os.path.join(UPLOADS_DIR, filename)
                    try:
                        with open(save_path, 'wb') as f:
                            f.write(mp3_bytes)
                    except Exception:
                        pass

                    # Save to persistent database (SQLite / Supabase)
                    db.save_uploaded_file(filename, 'audio/mpeg', mp3_bytes)
                    audio_url = f"/uploads/{filename}"

                    self._send_json(200, {
                        "success": True,
                        "audio_url": audio_url,
                        "filename": filename,
                        "duration_seconds": est_duration,
                        "word_count": word_count,
                        "target_wpm": speed_wpm,
                        "voice": voice,
                        "add_intro": add_intro
                    })
                    return
                except Exception as e:
                    self._send_json(500, {"error": f"AI वॉइस जनरेशन में त्रुटि: {str(e)}"})
                    return

            if path == '/api/admin/audio-upload':
                self._handle_audio_upload()
                return

            if path == '/api/admin/audio-upload-chunk':
                self._handle_audio_upload_chunk()
                return

            if path == '/api/admin/steno-notes-upload':
                self._handle_steno_notes_upload()
                return

            # Phase 3: Admin Review Payment Requests
            if path == '/api/admin/payments/review':
                data = self._read_json_body()
                req_id = data.get('request_id')
                action = data.get('action')  # 'approve' or 'reject'
                notes = data.get('notes', '')
                if not req_id or action not in ('approve', 'reject'):
                    self._send_json(400, {"error": "मान्य request_id एवं action ('approve' अथवा 'reject') आवश्यक है"})
                    return
                res = db.admin_review_payment(int(req_id), action, user['user_id'], notes)
                status_code = 200 if res.get('success') else 400
                self._send_json(status_code, res)
                return

            if path == '/api/admin/withdrawals/review':
                data = self._read_json_body() or {}
                req_id = data.get('request_id') or data.get('req_id')
                action = data.get('action')
                notes = data.get('notes', '')
                if not req_id or action not in ('approve', 'reject'):
                    self._send_json(400, {"error": "मान्य request_id एवं action ('approve' अथवा 'reject') आवश्यक है"})
                    return
                res = db.admin_review_withdrawal(int(req_id), action, user['user_id'], notes)
                self._send_json(200, res)
                return

            # Admin Manual Subscriber Management: Grant / Extend Pro or Grant Specific Categories
            if path == '/api/admin/users/grant-subscription':
                data = self._read_json_body()
                target_user_id = data.get('user_id')
                access_scope = data.get('access_scope', 'all')
                category_ids = data.get('category_ids', [])
                plan_name = data.get('plan_name', 'StenoMaster Pro')
                days = int(data.get('days', 30))
                notes = data.get('notes', '')
                try:
                    paid_amount = float(data.get('paid_amount') or 0)
                except (TypeError, ValueError):
                    paid_amount = 0.0
                if not target_user_id:
                    self._send_json(400, {"error": "user_id आवश्यक है"})
                    return
                if access_scope == 'categories':
                    res = db.admin_grant_category_access(int(target_user_id), category_ids, days, user['user_id'], notes)
                    if res.get('success') and paid_amount > 0:
                        cats_str = ', '.join(res.get('granted_categories') or []) or f"{len(category_ids)} श्रेणियां"
                        db.record_manual_admin_payment(
                            int(target_user_id),
                            cats_str,
                            paid_amount,
                            admin_id=user['user_id'],
                            category_ids=category_ids,
                            days=days,
                            notes=notes or 'Admin Grant Direct Payment',
                        )
                else:
                    res = db.admin_grant_subscription(int(target_user_id), plan_name, days, user['user_id'], notes)
                    if res.get('success') and paid_amount > 0:
                        db.record_manual_admin_payment(
                            int(target_user_id),
                            res.get('plan') or plan_name,
                            paid_amount,
                            admin_id=user['user_id'],
                            days=days,
                            notes=notes or 'Admin Grant Direct Payment',
                        )
                self._send_json(200 if res.get('success') else 400, res)
                return

            # Admin Revoke / Expire Pro
            if path == '/api/admin/users/revoke-subscription':
                data = self._read_json_body()
                target_user_id = data.get('user_id')
                reason = data.get('reason', '')
                if not target_user_id:
                    self._send_json(400, {"error": "user_id आवश्यक है"})
                    return
                res = db.admin_revoke_subscription(int(target_user_id), user['user_id'], reason)
                self._send_json(200 if res.get('success') else 400, res)
                return

            # Admin Toggle Free Access (All 24+ Exercises Free for Student)
            if path == '/api/admin/users/toggle-free-access':
                data = self._read_json_body()
                target_user_id = data.get('user_id')
                is_free = bool(data.get('is_free_access'))
                if not target_user_id:
                    self._send_json(400, {"error": "user_id आवश्यक है"})
                    return
                res = db.admin_toggle_free_access(int(target_user_id), is_free, user['user_id'])
                self._send_json(200 if res.get('success') else 400, res)
                return

            if path == '/api/admin/users/set-promo-code':
                data = self._read_json_body() or {}
                target_uid = int(data.get('user_id') or 0)
                promo_code = str(data.get('promo_code') or '').strip().upper()
                if not target_uid:
                    self._send_json(400, {"error": "user_id आवश्यक है"})
                    return

            # Admin User Soft Delete (Moves to Deleted section & disables login)
            if path == '/api/admin/users/delete':
                data = self._read_json_body() or {}
                target_user_id = data.get('user_id')
                target_user_ids = data.get('user_ids') or ([target_user_id] if target_user_id else [])
                if not target_user_ids:
                    self._send_json(400, {"error": "user_id या user_ids आवश्यक है"})
                    return
                res = db.admin_soft_delete_users([int(x) for x in target_user_ids], user.get('user_id', 1))
                self._send_json(200 if res.get('success') else 400, res)
                return

            # Admin User Restore (Brings user back to active list)
            if path == '/api/admin/users/restore':
                data = self._read_json_body() or {}
                target_user_id = data.get('user_id')
                target_user_ids = data.get('user_ids') or ([target_user_id] if target_user_id else [])
                if not target_user_ids:
                    self._send_json(400, {"error": "user_id या user_ids आवश्यक है"})
                    return
                res = db.admin_restore_users([int(x) for x in target_user_ids], user.get('user_id', 1))
                self._send_json(200 if res.get('success') else 400, res)
                return

            # Admin User Permanent Delete (Completely purges record)
            if path == '/api/admin/users/permanent-delete':
                data = self._read_json_body() or {}
                target_user_id = data.get('user_id')
                target_user_ids = data.get('user_ids') or ([target_user_id] if target_user_id else [])
                if not target_user_ids:
                    self._send_json(400, {"error": "user_id या user_ids आवश्यक है"})
                    return
                res = db.admin_permanent_delete_users([int(x) for x in target_user_ids], user.get('user_id', 1))
                self._send_json(200 if res.get('success') else 400, res)
                return
                db.set_user_promo_code(target_uid, promo_code)
                self._send_json(200, {"success": True, "user_id": target_uid, "promo_code": promo_code})
                return

            # Phase 3: Admin Subscription & Cashfree Settings Update
            if path == '/api/admin/subscription/settings':
                data = self._read_json_body()
                plan_name = data.get('plan_name') or data.get('subscription_plan_name')
                plan_price = data.get('plan_price') or data.get('subscription_plan_price')
                p1m = data.get('subscription_price_1m')
                p3m = data.get('subscription_price_3m')
                p6m = data.get('subscription_price_6m')
                p1y = data.get('subscription_price_1y')
                upi_id = data.get('subscription_upi_id')
                qr_url = data.get('qr_url') or data.get('subscription_qr_url')
                cf_app_id = data.get('cashfree_app_id')
                cf_secret = data.get('cashfree_secret_key')
                cf_env = data.get('cashfree_env')
                google_client_id = data.get('google_client_id')
                google_auth_enabled = data.get('google_auth_enabled')

                updates = {}
                if plan_name: updates['subscription_plan_name'] = str(plan_name).strip()
                if plan_price: updates['subscription_plan_price'] = str(plan_price).strip()
                if p1m is not None: updates['subscription_price_1m'] = str(p1m).strip()
                if p3m is not None: updates['subscription_price_3m'] = str(p3m).strip()
                if p6m is not None: updates['subscription_price_6m'] = str(p6m).strip()
                if p1y is not None: updates['subscription_price_1y'] = str(p1y).strip()
                if upi_id is not None: updates['subscription_upi_id'] = str(upi_id).strip()
                if qr_url: updates['subscription_qr_url'] = str(qr_url).strip()
                if cf_app_id is not None: updates['cashfree_app_id'] = str(cf_app_id).strip()
                if cf_secret is not None: updates['cashfree_secret_key'] = str(cf_secret).strip()
                if cf_env is not None: updates['cashfree_env'] = str(cf_env).strip().upper()
                if google_client_id is not None: updates['google_client_id'] = str(google_client_id).strip()
                if google_auth_enabled is not None: updates['google_auth_enabled'] = '1' if str(google_auth_enabled).lower() in ('1', 'true') else '0'

                if updates:
                    db.update_admin_settings(updates)
                self._send_json(200, {"success": True, "message": "सदस्यता, Google एवं Cashfree सेटिंग्स सफलतापूर्वक सुरक्षित की गईं!"})
                return

            # Phase 3: Admin Upload Payment QR Code
            if path == '/api/admin/subscription/upload-qr':
                self._handle_qr_upload()
                return

            # ── Global Free Campaign ──────────────────────────────────────
            if path == '/api/admin/global-free-campaign':
                data = self._read_json_body()
                enabled = bool(data.get('enabled', False))
                days = int(data.get('days', 7))
                banner_msg = data.get('banner_message', '')
                theme = data.get('theme', 'gold')
                adjust_days = data.get('adjust_days')
                if adjust_days is not None:
                    adjust_days = int(adjust_days)
                new_end_iso = data.get('new_end_iso')
                res = db.admin_set_global_free_campaign(
                    enabled=enabled,
                    days=days,
                    banner_msg=banner_msg,
                    theme=theme,
                    adjust_days=adjust_days,
                    new_end_iso=new_end_iso,
                    admin_id=user['user_id']
                )
                self._send_json(200 if res.get('success') else 400, res)
                return

            # ── Bulk Grant Pro Subscription ──────────────────────────────
            if path == '/api/admin/bulk-grant-subscription':
                data = self._read_json_body()
                user_ids = data.get('user_ids', [])
                plan_name = data.get('plan_name', 'StenoMaster Pro (बल्क पास)')
                days = int(data.get('days', 30))
                if not user_ids:
                    self._send_json(400, {"error": "user_ids आवश्यक है"})
                    return
                res = db.admin_bulk_grant_subscription([int(u) for u in user_ids], plan_name, days, user['user_id'])
                self._send_json(200, res)
                return

            # ── Bulk Grant Category Access ────────────────────────────────
            if path == '/api/admin/bulk-grant-category':
                data = self._read_json_body()
                user_ids = data.get('user_ids', [])
                category_ids = data.get('category_ids', [])
                days = int(data.get('days', 30))
                if not user_ids or not category_ids:
                    self._send_json(400, {"error": "user_ids और category_ids दोनों आवश्यक हैं"})
                    return
                res = db.admin_bulk_grant_category_access([int(u) for u in user_ids], [int(c) for c in category_ids], days, user['user_id'])
                self._send_json(200, res)
                return

            self._send_json(404, {"error": "Admin endpoint not found"})
            return

        self.send_error(404, "Endpoint not found")

    # -------------------------------------------------------------------------
    # Audio Upload Handling (Base64 JSON or Multipart)
    # -------------------------------------------------------------------------
    def _handle_audio_upload(self):
        content_type = self.headers.get('Content-Type', '')
        if 'application/json' in content_type:
            data = self._read_json_body()
            import base64
            orig_filename = data.get('filename', f"audio_{int(datetime.now().timestamp())}.mp3")
            clean_basename, ext = os.path.splitext(os.path.basename(orig_filename))
            ext = ext.lower() if ext else '.mp3'
            clean_basename = re.sub(r'[^a-zA-Z0-9_-]', '_', clean_basename)
            clean_basename = re.sub(r'_+', '_', clean_basename).strip('_')
            if not clean_basename:
                clean_basename = "audio"
            filename = f"audio_{int(datetime.now().timestamp())}_{clean_basename}{ext}"
            b64_data = data.get('data', '')
            if ',' in b64_data:
                b64_data = b64_data.split(',')[1]
            raw_bytes = base64.b64decode(b64_data)
            save_path = os.path.join(UPLOADS_DIR, filename)
            try:
                with open(save_path, 'wb') as f:
                    f.write(raw_bytes)
            except Exception:
                pass
            # Save to persistent database so Vercel / all devices can access it!
            db.save_uploaded_file(filename, 'audio/mpeg', raw_bytes)
            audio_url = f"/uploads/{filename}"
            self._send_json(200, {"audio_url": audio_url, "filename": filename})
        else:
            self._send_json(400, {"error": "Please provide audio payload in JSON base64 format"})

    def _handle_audio_upload_chunk(self):
        content_type = self.headers.get('Content-Type', '')
        if 'application/json' in content_type:
            data = self._read_json_body()
            import base64
            upload_id = data.get('upload_id')
            chunk_index = int(data.get('chunk_index', 0))
            total_chunks = int(data.get('total_chunks', 1))
            orig_filename = data.get('filename', f"audio_{int(datetime.now().timestamp())}.mp3")
            b64_data = data.get('data', '')
            if ',' in b64_data:
                b64_data = b64_data.split(',')[1]

            try:
                raw_bytes = base64.b64decode(b64_data)
            except Exception as e:
                self._send_json(400, {"error": f"Base64 decode failed: {e}"})
                return

            if not upload_id:
                self._send_json(400, {"error": "Missing upload_id"})
                return

            # Save this chunk to persistent database
            db.save_upload_chunk(upload_id, chunk_index, raw_bytes)

            # If this is the final chunk, assemble all chunks
            if chunk_index == total_chunks - 1:
                clean_basename, ext = os.path.splitext(os.path.basename(orig_filename))
                ext = ext.lower() if ext else '.mp3'
                clean_basename = re.sub(r'[^a-zA-Z0-9_-]', '_', clean_basename)
                clean_basename = re.sub(r'_+', '_', clean_basename).strip('_')
                if not clean_basename:
                    clean_basename = "audio"
                timestamp_prefix = int(datetime.now().timestamp())
                final_filename = f"audio_{timestamp_prefix}_{clean_basename}{ext}"
                res_name = db.assemble_upload_chunks(upload_id, total_chunks, final_filename, mime_type='audio/mpeg')
                if res_name:
                    # Also write to local disk cache if possible
                    try:
                        file_rec = db.get_uploaded_file(res_name)
                        if file_rec:
                            save_path = os.path.join(UPLOADS_DIR, res_name)
                            with open(save_path, 'wb') as f:
                                f.write(file_rec[1])
                    except Exception:
                        pass
                    audio_url = f"/uploads/{res_name}"
                    self._send_json(200, {
                        "success": True,
                        "audio_url": audio_url,
                        "filename": res_name,
                        "completed": True
                    })
                    return
                else:
                    self._send_json(500, {"error": "कुछ चंक्स सर्वर पर नहीं पहुंचे, कृपया पुनः प्रयास करें"})
                    return

            self._send_json(200, {
                "success": True,
                "received_chunk": chunk_index + 1,
                "total_chunks": total_chunks,
                "completed": False
            })
        else:
            self._send_json(400, {"error": "Please provide payload in JSON format"})

    def _handle_steno_notes_upload(self):
        content_type = self.headers.get('Content-Type', '')
        if 'application/json' in content_type:
            data = self._read_json_body()
            import base64
            orig_filename = data.get('filename', f"steno_{int(datetime.now().timestamp())}.png")
            clean_name = os.path.basename(orig_filename).replace(' ', '_')
            ext = os.path.splitext(clean_name)[1].lower()
            if ext not in ('.png', '.jpg', '.jpeg', '.webp', '.pdf'):
                self._send_json(400, {"error": "अनुमति प्राप्त फ़ाइल प्रकार: .png, .jpg, .jpeg, .webp, .pdf"})
                return
            b64_data = data.get('data', '')
            if ',' in b64_data:
                b64_data = b64_data.split(',')[1]
            try:
                raw_bytes = base64.b64decode(b64_data)
            except Exception as e:
                self._send_json(400, {"error": f"Base64 decode failed: {e}"})
                return
            timestamp_prefix = int(datetime.now().timestamp())
            final_filename = f"steno_{timestamp_prefix}_{clean_name}"
            save_path = os.path.join(UPLOADS_DIR, final_filename)
            try:
                with open(save_path, 'wb') as f:
                    f.write(raw_bytes)
            except Exception:
                pass
            file_type = 'pdf' if ext == '.pdf' else 'image'
            mime_type = 'application/pdf' if ext == '.pdf' else f"image/{ext[1:]}"
            # Save to persistent database
            db.save_uploaded_file(final_filename, mime_type, raw_bytes)
            file_url = f"/uploads/{final_filename}"
            self._send_json(200, {
                "success": True,
                "file_url": file_url,
                "filename": final_filename,
                "file_type": file_type
            })
        else:
            self._send_json(400, {"error": "Please provide steno notes file in JSON base64 format"})

    def _handle_community_image_upload(self, user):
        content_type = self.headers.get('Content-Type', '')
        if 'application/json' in content_type:
            data = self._read_json_body()
            import base64
            orig_filename = data.get('filename', f"doubt_{int(datetime.now().timestamp())}.jpg")
            clean_name = os.path.basename(orig_filename).replace(' ', '_')
            ext = os.path.splitext(clean_name)[1].lower()
            if ext not in ('.png', '.jpg', '.jpeg', '.webp'):
                ext = '.jpg'
                clean_name += '.jpg'
            b64_data = data.get('data') or data.get('image') or data.get('image_data') or ''
            if ',' in b64_data:
                b64_data = b64_data.split(',')[1]
            try:
                raw_bytes = base64.b64decode(b64_data)
            except Exception as e:
                self._send_json(400, {"error": f"Base64 decode failed: {e}"})
                return

            if not raw_bytes:
                self._send_json(400, {"error": "कृपया मान्य फ़ोटो फ़ाइल चुनें (फ़ोटो डेटा रिक्त है)।"})
                return

            if len(raw_bytes) > 8 * 1024 * 1024:
                self._send_json(400, {"error": "फ़ोटो का आकार 8 MB से कम होना चाहिए।"})
                return

            timestamp_prefix = int(datetime.now().timestamp())
            import random
            rand_suffix = random.randint(100, 999)
            final_filename = f"doubt_{timestamp_prefix}_{rand_suffix}_{clean_name}"
            save_path = os.path.join(UPLOADS_DIR, final_filename)
            try:
                with open(save_path, 'wb') as f:
                    f.write(raw_bytes)
            except Exception:
                pass

            mime_type = 'image/png' if ext == '.png' else ('image/webp' if ext == '.webp' else 'image/jpeg')
            db.save_uploaded_file(final_filename, mime_type, raw_bytes)
            image_url = f"/uploads/{final_filename}"
            self._send_json(200, {
                "success": True,
                "image_url": image_url,
                "filename": final_filename
            })
        else:
            self._send_json(400, {"error": "Please provide payload in JSON format"})

    def _handle_qr_upload(self):
        content_type = self.headers.get('Content-Type', '')
        if 'application/json' in content_type:
            data = self._read_json_body()
            import base64
            filename = data.get('filename', f"qr_{int(datetime.now().timestamp())}.png")
            clean_basename, ext = os.path.splitext(os.path.basename(filename))
            ext = ext.lower() if ext else '.png'
            if ext not in ('.png', '.jpg', '.jpeg', '.webp'):
                self._send_json(400, {"error": "अनुमति प्राप्त फ़ाइल प्रकार: .png, .jpg, .jpeg, .webp"})
                return
            b64_data = data.get('data', '')
            if ',' in b64_data:
                b64_data = b64_data.split(',')[1]
            try:
                raw_bytes = base64.b64decode(b64_data)
            except Exception as e:
                self._send_json(400, {"error": f"Base64 decode failed: {str(e)}"})
                return

            clean_filename = f"qr_payment_{int(datetime.now().timestamp())}{ext}"
            mime_type = 'image/png' if ext == '.png' else ('image/jpeg' if ext in ('.jpg', '.jpeg') else ('image/webp' if ext == '.webp' else 'image/png'))

            # 1. Save to local disk if directory is writable (graceful on read-only serverless)
            try:
                os.makedirs(UPLOADS_DIR, exist_ok=True)
                with open(os.path.join(UPLOADS_DIR, clean_filename), 'wb') as f:
                    f.write(raw_bytes)
            except Exception:
                pass

            try:
                assets_dir = os.path.join(os.path.dirname(os.path.abspath(__file__)), 'public', 'assets')
                os.makedirs(assets_dir, exist_ok=True)
                with open(os.path.join(assets_dir, 'qr_payment.png'), 'wb') as f:
                    f.write(raw_bytes)
            except Exception:
                pass

            # 2. Save into persistent database (Supabase / SQLite) so ALL serverless instances can serve it
            db.save_uploaded_file(clean_filename, mime_type, raw_bytes)
            db.save_uploaded_file('qr_payment.png', mime_type, raw_bytes)

            qr_url = f"/uploads/{clean_filename}"
            db.update_admin_settings({"subscription_qr_url": qr_url})
            self._send_json(200, {
                "qr_url": qr_url,
                "filename": clean_filename,
                "message": "QR Code updated successfully"
            })
        else:
            self._send_json(400, {"error": "Please provide QR image payload in JSON base64 format"})

    # -------------------------------------------------------------------------
    # Audio File Streaming with HTTP 206 Partial Content (Range Support)
    # -------------------------------------------------------------------------
    def _serve_audio_file(self, file_path: str):
        file_size = os.path.getsize(file_path)
        range_header = self.headers.get('Range', None)
        mime_type, _ = mimetypes.guess_type(file_path)
        if not mime_type:
            fp_lower = file_path.lower()
            if fp_lower.endswith('.pdf'):
                mime_type = 'application/pdf'
            elif fp_lower.endswith(('.jpg', '.jpeg')):
                mime_type = 'image/jpeg'
            elif fp_lower.endswith('.png'):
                mime_type = 'image/png'
            elif fp_lower.endswith('.webp'):
                mime_type = 'image/webp'
            else:
                mime_type = 'audio/mpeg'

        if not range_header:
            self.send_response(200)
            self.send_header('Content-Type', mime_type)
            self.send_header('Content-Length', str(file_size))
            self.send_header('Accept-Ranges', 'bytes')
            self.send_header('Access-Control-Allow-Origin', '*')
            self.end_headers()
            with open(file_path, 'rb') as f:
                self.wfile.write(f.read())
            return

        # HTTP Range header parsing: bytes=START-END
        try:
            byte_range = range_header.replace('bytes=', '').strip()
            parts = byte_range.split('-')
            start = int(parts[0]) if parts[0] else 0
            end = int(parts[1]) if len(parts) > 1 and parts[1] else file_size - 1

            if start >= file_size or end >= file_size:
                self.send_error(416, "Requested Range Not Satisfiable")
                return

            length = end - start + 1
            self.send_response(206)
            self.send_header('Content-Type', mime_type)
            self.send_header('Content-Range', f"bytes {start}-{end}/{file_size}")
            self.send_header('Content-Length', str(length))
            self.send_header('Accept-Ranges', 'bytes')
            self.send_header('Access-Control-Allow-Origin', '*')
            self.end_headers()

            with open(file_path, 'rb') as f:
                f.seek(start)
                self.wfile.write(f.read(length))
        except Exception as e:
            self.send_error(500, f"Error streaming audio: {str(e)}")

    def _serve_in_memory_file(self, filename: str, mime_type: str, data: bytes):
        file_size = len(data)
        range_header = self.headers.get('Range', None)
        if not mime_type:
            mime_type, _ = mimetypes.guess_type(filename)
        if not mime_type:
            mime_type = 'audio/mpeg' if filename.endswith('.mp3') else 'application/octet-stream'

        if not range_header:
            self.send_response(200)
            self.send_header('Content-Type', mime_type)
            self.send_header('Content-Length', str(file_size))
            self.send_header('Accept-Ranges', 'bytes')
            self.send_header('Access-Control-Allow-Origin', '*')
            self.end_headers()
            self.wfile.write(data)
            return

        try:
            import re
            range_match = re.match(r'bytes=(\d+)-(\d*)', range_header)
            if not range_match:
                self.send_response(200)
                self.send_header('Content-Type', mime_type)
                self.send_header('Content-Length', str(file_size))
                self.send_header('Accept-Ranges', 'bytes')
                self.send_header('Access-Control-Allow-Origin', '*')
                self.end_headers()
                self.wfile.write(data)
                return

            start = int(range_match.group(1))
            end = int(range_match.group(2)) if range_match.group(2) else file_size - 1
            if start >= file_size or end >= file_size or start > end:
                self.send_response(416)
                self.send_header('Content-Range', f"bytes */{file_size}")
                self.end_headers()
                return

            length = end - start + 1
            self.send_response(206)
            self.send_header('Content-Type', mime_type)
            self.send_header('Content-Range', f"bytes {start}-{end}/{file_size}")
            self.send_header('Content-Length', str(length))
            self.send_header('Accept-Ranges', 'bytes')
            self.send_header('Access-Control-Allow-Origin', '*')
            self.end_headers()
            self.wfile.write(data[start:end+1])
        except Exception:
            self.send_response(200)
            self.send_header('Content-Type', mime_type)
            self.send_header('Content-Length', str(file_size))
            self.send_header('Access-Control-Allow-Origin', '*')
            self.end_headers()
            self.wfile.write(data)


class ThreadedHTTPServer(socketserver.ThreadingMixIn, http.server.HTTPServer):
    daemon_threads = True


def run_server(port=PORT):
    db.init_db()
    server_address = ('', port)
    httpd = ThreadedHTTPServer(server_address, StenoMasterHandler)
    local_ip = get_local_ip()
    print("=" * 65)
    print("   [*] STENOMASTER - Professional Stenographer Platform")
    print("   Tagline: Listen. Type. Improve. Master Steno.")
    print("=" * 65)
    print(f"   Local Access:      http://localhost:{port}")
    print(f"   Network / Mobile:  http://{local_ip}:{port}")
    print("   Default Admin:     admin@stenomaster.com / admin123")
    print("   Default Student:   student@stenomaster.com / student123")
    print("=" * 65)
    try:
        httpd.serve_forever()
    except KeyboardInterrupt:
        print("\nServer stopped.")


if __name__ == '__main__':
    port = int(sys.argv[1]) if len(sys.argv) > 1 else PORT
    run_server(port)
