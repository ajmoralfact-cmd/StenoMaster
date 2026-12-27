"""
Hindi Converter & Normalization Engine for StenoMaster
Fully compliant with MeriTyping.com & TypingBaba.com word-matching standards.
Supports:
1. Flawless Kruti Dev 010 to Unicode Devanagari conversion (longest-first sequence replacement)
2. Unicode Devanagari to Kruti Dev 010 conversion
3. Canonical Devanagari Normalization (Composite vowels, matras, nuktas, halant, ZWJ/ZWNJ)
4. Standard examination normalization (SSC, UPSSSC, High Court, CPCT)
"""

import re
import unicodedata
from typing import List, Tuple

# -----------------------------------------------------------------------------
# Kruti Dev 010 Multi-Character Rules (MUST BE REPLACED IN THIS EXACT ORDER)
# Longest sequences (3 characters) MUST be processed before 2-char and 1-char sequences
# so that prefixes/suffixes (e.g. 'kS', 'ks', 'k') do not hijack 'vkS', 'vks', 'vk'.
# -----------------------------------------------------------------------------
KD_MULTI: List[Tuple[str, str]] = [
    # 3+ character vowel, reph, and special sequences (longest/most specific first)
    ("vksWe", "ॐ"),
    ("vkW", "ऑ"),
    ("vkS", "औ"),
    ("vks", "ओ"),
    ("vk", "आ"),
    ('"kksZa', 'वर्षों'),
    ('FkksZa', 'र्थों'),
    ('/kksZa', 'र्धों'),
    ("'kksZa", 'र्शों'),
    ('"kkZ', 'र्षा'),
    ('FkkZ', 'र्था'),
    ('/kkZ', 'र्धा'),
    ('?kkZ', 'र्घा'),
    ("'kkZ", 'र्शा'),
    ('[kkZ', 'र्खा'),
    ('HkkZ', 'र्भा'),
    ('.kkZ', 'र्णा'),
    ('TkkZ', 'र्झा'),
    ('"ksZ', 'र्षे'),
    ('FksZ', 'र्थे'),
    ('/ksZ', 'र्धे'),
    ('?ksZ', 'र्घे'),
    ("'ksZ", 'र्शे'),
    ('[ksZ', 'र्खे'),
    ('HksZ', 'र्भे'),
    ('.ksZ', 'र्णे'),
    ('"khZ', 'र्षी'),
    ('FkhZ', 'र्थी'),
    ('/khZ', 'र्धी'),
    ('?khZ', 'र्घी'),
    ("'khZ", 'र्शी'),
    ('[khZ', 'र्खी'),
    ('HkhZ', 'र्भी'),
    ('.khZ', 'र्णी'),
    ('"kZ', 'र्ष'),
    ('FkZ', 'र्थ'),
    ('/kZ', 'र्ध'),
    ('?kZ', 'र्घ'),
    ("'kZ", 'र्श'),
    ('[kZ', 'र्ख'),
    ('HkZ', 'र्भ'),
    ('.kZ', 'र्ण'),
    ('TkZ', 'र्झ'),
    ('f=k', 'त्रि'),
    ('f=', 'त्रि'),
    (":#", "रू"),
    ("Vª", "ट्र"),
    ("Mª", "ड्र"),
    ("Nª", "छ्र"),
    ("<ªª", "ढ्र"),
    ("bZ", "ई"),
    ("b±", "ईं"),
    ("pkS", "चौ"),

    # Conjuncts & nukta prefixes ending in 'k' MUST run BEFORE 'kS' / 'ks' / 'kW'
    ("[k+", "ख़"),
    ("[+", "ख़्"),
    ("M+", "ड़"),
    ("<+", "ढ़"),
    ("t+", "ज़"),
    ("T+", "ज़्"),
    ("Q+", "फ़"),
    ("¶+", "फ़्"),
    ("d+", "क़"),
    ("x+", "ग़"),
    (";+", "य़"),
    ("j+", "ऱ"),
    ("u+", "ऩ"),
    ("?k", "घ"),
    ("Tk", "झ"),
    ("Fk", "थ"),
    ("/k", "ध"),
    ("èk", "ध"),
    ("Ëk", "ध"),
    ("Hk", "भ"),
    ("'k", "श"),
    ('\"k', "ष"),
    (".k", "ण"),
    ("[k", "ख"),
    ("{k", "क्ष"),
    ("{", "क्ष्"),
    ("=k", "त्र"),
    ("Dk", "क"),
    ("Xk", "ग"),
    ("Rk", "त"),
    ("Uk", "न"),
    ("Ik", "प"),
    ("Ck", "ब"),
    ("Ek", "म"),
    ("Yk", "ल"),
    ("Ok", "व"),
    ("Lk", "स"),
    ("Ük", "श"),
    ("nzZ", "र्द्र"),
    ("saz", "्रें"),
    ("aª", "्रं"),
    ("~j", "्र"),
    ("Ùk", "त्त"),
    (",s", "ऐ"),
    ("iz", "प्र"),
    ("ç", "प्र"),
    ("Á", "प्र"),
    ("Ø", "क्र"),
    ("xz", "ग्र"),
    ("Dr", "क्त"),
    ("ä", "क्त"),

    # 2-character vowel & matra sequences (safe after full consonant 'Xk' pairs are resolved)
    ("kSa", "ौं"),
    ("ksa", "ों"),
    ("kas", "ों"),
    ("kS", "ौ"),
    ("ks", "ो"),
    ("kW", "ॉ"),
    ("as", "ें"),
    ("aS", "ैं"),
    ("ah", "ीं"),
    ("aq", "ुं"),
    ("aw", "ूं"),
    ("ak", "ां"),

    # Ligatures and special Kruti characters
    ("Ù", "त्त्"),
    ("é", "न्न"),
    ("™", "न्न्"),
    ("à", "ह्न"),
    ("á", "ह्य"),
    ("â", "हृ"),
    ("ã", "ह्म"),
    ("ºz", "ह्र"),
    ("º", "ह्"),
    ("í", "द्द"),
    ("Ì", "द्द"),
    ("ê", "ट्ट"),
    ("ë", "ट्ठ"),
    ("ì", "ड्ड"),
    ("ï", "ड्ढ"),
    ("î", "्य"),
    ("ô", "क्क"),
    ("æ", "द्र"),
    ("«", "त्र्"),
    ("=", "त्र"),
    ("|", "द्य"),
    (")", "द्ध"),
    ("}", "द्व"),
    ("J", "श्र"),
    ("K", "ज्ञ"),
    ("—", "कृ"),
    ("–", "दृ"),
    ("Ñ", "कृ"),
    ("Ò", "भ"),
    ("Ó", "्य"),
    ("Ô", "ड्ढ"),
    ("Ö", "झ्"),
]

# Single-character mappings
KD_SINGLE: List[Tuple[str, str]] = [
    # Half consonants (CRITICAL: L is आधा स, Y is आधा ल)
    ("L", "स्"),   # Shift+l = आधा स
    ("l", "स"),   # l = स
    ("Y", "ल्"),   # Shift+y = आधा ल
    ("y", "ल"),   # y = ल
    ("D", "क्"),
    ("d", "क"),
    ("[", "ख्"),
    ("X", "ग्"),
    ("x", "ग"),
    ("?", "घ्"),
    ("P", "च्"),
    ("p", "च"),
    ("N", "छ"),
    ("T", "ज्"),
    ("t", "ज"),
    (">", "झ"),
    ("÷", "झ्"),
    ("V", "ट"),
    ("B", "ठ"),
    ("M", "ड"),
    ("<", "ढ"),
    (".", "ण्"),
    ("R", "त्"),
    ("r", "त"),
    ("F", "थ्"),
    ("n", "द"),
    ("/", "ध्"),
    ("Ë", "ध्"),
    ("è", "ध्"),
    ("U", "न्"),
    ("u", "न"),
    ("I", "प्"),
    ("i", "प"),
    ("Q", "फ"),
    ("¶", "फ्"),
    ("C", "ब्"),
    ("c", "ब"),
    ("H", "भ्"),
    ("E", "म्"),
    ("e", "म"),
    (";", "य"),
    ("¸", "य्"),
    ("j", "र"),
    ("O", "व्"),
    ("o", "व"),
    ("'", "श्"),
    ("Ü", "श्"),
    ('\"', "ष्"),
    ("g", "ह"),
    ("G", "ळ"),
    ("³", "ङ"),
    ("¥", "ञ"),

    # Matras
    ("k", "ा"),
    ("h", "ी"),
    ("q", "ु"),
    ("w", "ू"),
    ("`", "ृ"),
    ("s", "े"),
    ("S", "ै"),
    ("a", "ं"),
    ("¡", "ँ"),
    ("%", "ः"),
    ("W", "ॅ"),
    ("‚", "ॉ"),
    ("~", "्"),
    ("+", "़"),
    ("z", "्र"),
    ("ª", "्र"),

    # Independent Vowels
    ("v", "अ"),
    ("b", "इ"),
    ("m", "उ"),
    ("Å", "ऊ"),
    ("Ã", "ई"),
    (",", "ए"),
    ("_", "ऋ"),
    ("#", "रु"),
    (":", "रु"),

    # Punctuation (replace '-' -> '.' BEFORE '&' -> '-' so hyphen stays '-' and decimal/dot stays '.')
    ("A", "।"),
    ("]", ","),
    ("\\", "?"),
    ("@", "/"),
    ("^", "‘"),
    ("*", "’"),
    ("-", "."),
    ("&", "-"),
    ("", "-"),
    ("", "-"),
    ("­", "-"),
    ("Þ", "“"),
    ("ß", "”"),
    ("¼", "("),
    ("½", ")"),
    ("¿", "{"),
    ("À", "}"),
]


def normalize_devanagari_canonical(text: str) -> str:
    """
    Standardizes all Devanagari character representations so that
    visually identical words always match 100% identically, exactly as on
    TypingBaba.com and MeriTyping.com:
    - Composite vowels (अ + ौ = औ, अ + ो = ओ, etc.)
    - Matra combinations (ा + ो = ो, ो + ं = ों)
    - Nukta variants (ड + ़ = ड़, etc.)
    - Chandrabindu vs Anusvara normalization
    - Zero-width characters (ZWJ, ZWNJ, BOM)
    - Punctuation quotes & dashes
    """
    if not text:
        return ""

    t = unicodedata.normalize('NFC', text)

    # 1. Composite / Decomposed vowels (VERY COMMON in Hindi typing engines)
    vowel_fixes = [
        ('\u0905\u094c', '\u0914'),  # अ + ौ -> औ
        ('\u0905\u094b', '\u0913'),  # अ + ो -> ओ
        ('\u0905\u093e', '\u0906'),  # अ + ा -> आ
        ('\u0905\u0947', '\u090f'),  # अ + े -> ए
        ('\u0905\u0948', '\u0910'),  # अ + ै -> ऐ
        ('\u0907\u0940', '\u0908'),  # इ + ी -> ई
        ('\u0909\u0942', '\u090a'),  # उ + ू -> ऊ
        ('\u0906\u0947', '\u0913'),  # आ + े -> ओ
        ('\u0906\u0948', '\u0914'),  # आ + ै -> औ
        ('अों', 'ओं'),
        ('आें', 'ओं'),
        ('अौ', 'औ'),
        ('अो', 'ओ'),
        ('अा', 'आ'),
        ('अे', 'ए'),
        ('अै', 'ऐ'),
    ]
    for old, new in vowel_fixes:
        t = t.replace(old, new)

    # 2. Matra normalization
    matra_fixes = [
        ('\u093e\u094b', '\u094b'),  # ा + ो -> ो
        ('\u093e\u094c', '\u094c'),  # ा + ौ -> ौ
        ('\u094b\u0902', 'ों'),      # ो + ं -> ों
        ('\u094c\u0902', 'ौं'),      # ौ + ं -> ौं
        ('\u0947\u0902', 'ें'),      # े + ं -> ें
        ('\u0948\u0902', 'ैं'),      # ै + ं -> ैं
        ('\u0940\u0902', 'ीं'),      # ी + ं -> ीं
        ('\u0941\u0902', 'ुं'),      # ु + ं -> ुं
        ('\u0942\u0902', 'ूं'),      # ू + ं -> ूं
    ]
    for old, new in matra_fixes:
        t = t.replace(old, new)

    # 3. Nukta canonical representation (precomposed characters)
    nukta_map = [
        ('\u0921\u093c', 'ड़'),
        ('\u0922\u093c', 'ढ़'),
        ('\u091c\u093c', 'ज़'),
        ('\u092b\u093c', 'फ़'),
        ('\u0915\u093c', 'क़'),
        ('\u0916\u093c', 'ख़'),
        ('\u0917\u093c', 'ग़'),
        ('\u092f\u093c', 'य़'),
        ('\u0958', 'क़'),
        ('\u0959', 'ख़'),
        ('\u095a', 'ग़'),
        ('\u095b', 'ज़'),
        ('\u095c', 'ड़'),
        ('\u095d', 'ढ़'),
        ('\u095e', 'फ़'),
        ('\u095f', 'य़'),
    ]
    for old, new in nukta_map:
        t = t.replace(old, new)

    # 4. Strip zero-width joiners / non-joiners / byte order marks / dotted circles
    t = t.replace('\u200B', '').replace('\u200C', '').replace('\u200D', '').replace('\uFEFF', '')
    t = t.replace('\u25CC', '')  # Dotted circle placeholder
    t = t.replace('\u00A0', ' ') # Non-breaking space
    t = t.replace('\u00AD', '')  # Soft hyphen

    # 5. Composite matras
    t = t.replace('\u093e\u0947', '\u094b').replace('\u093e\u0948', '\u094c')

    # 6. Devanagari Reph Order Normalization (Fix for words like चर्चा, गर्मी, शर्मा, खर्चा, दर्जा, वर्गों)
    # Case A: Inverted matra after reph: consonant + र् + matra (e.g. चचर्ा -> चर्चा, गमर्ी -> गर्मी, खचर्ा -> खर्चा)
    pat_inverted_matra = re.compile(r'((?:[क-ह]्)*[क-ह])र्([ा-ौ])([ँं])?')
    t = pat_inverted_matra.sub(lambda m: 'र्' + m.group(1) + m.group(2) + (m.group(3) or ''), t)

    # Case B: Trailing halanted र (र्) after a consonant or consonant+matra (e.g. चचार् -> चर्चा, धमर् -> धर्म, कायर् -> कार्य, पाटीर् -> पार्टी)
    pat_trailing_reph = re.compile(r'((?:[क-ह]्)*[क-ह](?:[ा-ौ])?(?:[ँं])?)र्(?=[^क-ह]|$)')
    t = pat_trailing_reph.sub(lambda m: 'र्' + m.group(1), t)

    # 5. Punctuation standardization
    t = t.replace('“', '"').replace('”', '"').replace('‘', "'").replace('’', "'")
    t = t.replace('–', '-').replace('—', '-')
    t = t.replace('&', '-')
    t = t.replace('|', '।')

    # Normalize whitespace
    t = re.sub(r'[ \t]+', ' ', t)
    t = re.sub(r'\n+', '\n', t)
    return unicodedata.normalize('NFC', t.strip())


def kruti_dev_to_unicode(text: str) -> str:
    """
    Converts Kruti Dev 010 typed text to standard Unicode Devanagari.
    Applies multi-character replacements in descending length order,
    reorders chhoti 'i' (f) and reph (Z), and finishes with canonical normalization.
    """
    if not text:
        return ""

    # Smart Preprocessing:
    # In Kruti Dev, ',' key is 'ए' (used at start of word like ',d' -> 'एक').
    # But when ',' follows a character or precedes space/period/end-of-line (e.g. 'egksn;,' or 'dks,'),
    # it is a punctuation comma, NOT the vowel 'ए'.
    # In Kruti Dev, ']' is the mapping for comma. We convert trailing commas to ']' so they map to ','.
    modified = text
    # Protect numeric/standalone percentage '%' so it does not turn into visarga 'ः'
    PCT_PLACEHOLDER = "\uE001"
    modified = re.sub(r'(?:(?<=\d)|(?<=^)|(?<=\s))%', PCT_PLACEHOLDER, modified)

    # Phase 1: Multi-character sequences (longest first)
    for kd, uni in KD_MULTI:
        modified = modified.replace(kd, uni)

    # Phase 2: Single-character mappings
    for kd, uni in KD_SINGLE:
        modified = modified.replace(kd, uni)

    modified = modified.replace(PCT_PLACEHOLDER, "%")

    # Phase 3: Reorder chhoti 'i' matra (f) including nukta consonants & multi-char conjuncts
    def fix_chhoti_i(match):
        chars = match.group(1)
        return chars + "ि"

    modified = re.sub(r'f([\u0915-\u0939]\u093C?(?:\u094D[\u0915-\u0939]\u093C?)+)', fix_chhoti_i, modified)
    modified = re.sub(r'f([\u0915-\u0939]\u093C?)', fix_chhoti_i, modified)
    modified = modified.replace("f", "ि")

    # Phase 4: Reorder reph (Z)
    # In Kruti Dev, 'Z' is typed after consonant/matra, but in Unicode Devanagari it goes before
    reph_pat = re.compile(
        r'((?:[\u0915-\u0939]\u094D)*[\u0915-\u0939]'
        r'(?:[\u093E-\u094C])?'
        r'(?:[\u0901\u0902])?)'
        r'Z'
        r'([\u0901\u0902])?'
    )
    def repl_reph_correct(m):
        base_with_marks = m.group(1)
        trailing_anusvara = m.group(2) or ''
        return 'र्' + base_with_marks + trailing_anusvara

    modified = reph_pat.sub(repl_reph_correct, modified)
    modified = re.sub(r'([क-ह](?:[\u093E-\u094C])?)Z', r'र्\1', modified)
    modified = modified.replace('Z', 'र्')

    # Phase 5: Canonical Devanagari normalization
    # Post-fix accidental comma typed on vocatives (e.g. महोदयए -> महोदय,)
    modified = re.sub(r'(\bमहोदय|\bअध्यक्ष|\bसभापति|\bउपसभापति|\bमंत्री)ए\b', r'\1,', modified)
    return normalize_devanagari_canonical(modified)


def unicode_to_kruti_dev(text: str) -> str:
    """
    Converts standard Unicode Devanagari (Mangal) text to Kruti Dev 010 keystrokes.
    """
    if not text:
        return ""

    t = unicodedata.normalize('NFC', text)
    # Strip invisible joiners/placeholders before conversion
    t = t.replace('\u200B', '').replace('\u200C', '').replace('\u200D', '').replace('\uFEFF', '').replace('\u25CC', '')

    # Map ASCII/Unicode punctuation FIRST so they don't collide with Kruti glyphs
    # (e.g. literal '/' becomes '@' because '/' in Kruti Dev 010 is आधा ध)
    t = t.replace('।', 'A')
    t = t.replace('–', '&').replace('—', '&').replace('-', '&')
    t = t.replace('.', '-')   # '-' renders dot/period in Kruti Dev 010 ('.' is ण्)
    t = t.replace('/', '@')   # '@' renders '/' in Kruti Dev 010 ('/' is ध्)
    t = t.replace('?', '\\')  # '\\' renders '?' in Kruti Dev 010 ('?' is घ्)
    t = t.replace(',', ']')   # ']' renders ',' in Kruti Dev 010 (',' is ए)
    t = t.replace('(', '¼').replace(')', '½')
    t = t.replace('{', '¿').replace('}', 'À')
    t = t.replace('“', 'Þ').replace('”', 'ß')
    t = t.replace('‘', '^').replace('’', '*')

    # Replace straight ASCII double & single quotes alternately so they don't render as श् / ष्
    dq_open = True
    sq_open = True
    quote_fixed = []
    for ch in t:
        if ch == '"':
            quote_fixed.append('Þ' if dq_open else 'ß')
            dq_open = not dq_open
        elif ch == "'":
            quote_fixed.append('^' if sq_open else '*')
            sq_open = not sq_open
        else:
            quote_fixed.append(ch)
    t = ''.join(quote_fixed)

    # Normalize precomposed Nukta consonants before i-matra / reph reordering
    for pre, dec in [
        ('\u0958', 'क\u093C'), ('\u0959', 'ख\u093C'), ('\u095A', 'ग\u093C'),
        ('\u095B', 'ज\u093C'), ('\u095C', 'ड\u093C'), ('\u095D', 'ढ\u093C'),
        ('\u095E', 'फ\u093C'), ('\u095F', 'य\u093C'),
    ]:
        t = t.replace(pre, dec)

    # Reorder Chhoti i matra (\u093F)
    def repl_i(m):
        return 'f' + m.group(1)
    t = re.sub(r'((?:[\u0915-\u0939]\u093C?\u094D)*[\u0915-\u0939]\u093C?)\u093F', repl_i, t)

    # Reorder Reph (र्) before consonant/matra/anusvara -> consonant/matra + Z
    def repl_reph(m):
        return m.group(1) + 'Z'
    t = re.sub(
        r'\u0930\u094D((?:[\u0915-\u0939]\u093C?\u094D)*[\u0915-\u0939]\u093C?(?:[\u093E\u0940\u0941\u0942\u0947\u0948\u094B\u094C])?(?:[\u0901\u0902])?)',
        repl_reph,
        t,
    )

    # Nukta characters
    nukta_map = [
        ('ड\u093C', 'M+'), ('ढ\u093C', '<+'), ('ज\u093C', 't+'),
        ('फ\u093C', 'Q+'), ('क\u093C', 'd+'), ('ख\u093C', '[k+'),
        ('ग\u093C', 'x+'), ('य\u093C', ';+'), ('\u093C', '+')
    ]
    for u, k in nukta_map:
        t = t.replace(u, k)

    # Conjuncts / ligatures (longest/specific first)
    ligs = [
        ('श्र', 'J'), ('त्र्', '='), ('त्र', '=k'), ('ज्ञ', 'K'), ('क्ष्', '{'), ('क्ष', '{k'),
        ('द्य', '|'), ('द्ध', ')'), ('द्व', '}'), ('द्द', 'í'), ('त्त', 'Ùk'), ('न्न', 'é'),
        ('ह्न', 'à'), ('ह्य', 'á'), ('हृ', 'â'), ('ह्म', 'ã'),
        ('ट्ट', 'ê'), ('ट्ठ', 'ë'), ('ड्ड', 'ì'), ('ड्ढ', 'ï'), ('क्क', 'ô'),
        ('प्र', 'iz'), ('क्र', 'Ø'), ('द्र', 'æ'), ('ट्र', 'Vª'), ('ड्र', 'Mª'), ('छ्र', 'Nª'), ('ढ्र', '<ª'),
        ('क्त', 'Dr'), ('रू', ':#'), ('रु', ':'),
        ('ॐ', 'vksWe'),
    ]
    for u, k in ligs:
        t = t.replace(u, k)

    # Generic padden 'ra' (consonant + ् + र) -> full consonant + 'z' (e.g. ग्र->xz, ब्र->cz, फ्र->Qz, म्र->ez)
    t = re.sub(r'([\u0915-\u0939])\u094D\u0930', r'\1z', t)

    # Vowels
    vowels = [
        ('ऑ', 'vkW'), ('ओ', 'vks'), ('औ', 'vkS'), ('आ', 'vk'), ('अ', 'v'),
        ('ई', 'bZ'), ('इ', 'b'), ('ऊ', 'Å'), ('उ', 'm'),
        ('ऋ', '_'), ('ऐ', ',s'), ('ए', ',')
    ]
    for u, k in vowels:
        t = t.replace(u, k)

    # Half consonants (consonant + halant) — matched to KD_SINGLE
    halfs = [
        ('क्', 'D'), ('ख्', '['), ('ग्', 'X'), ('घ्', '?'),
        ('च्', 'P'), ('छ्', 'N~'), ('ज्', 'T'), ('झ्', '÷'),
        ('ट्', 'V~'), ('ठ्', 'B~'), ('ड्', 'M~'), ('ढ्', '<~'),
        ('ण्', '.'), ('त्', 'R'), ('थ्', 'F'), ('द्', 'n~'),
        ('ध्', '/'), ('न्', 'U'), ('प्', 'I'), ('फ्', '¶'),
        ('ब्', 'C'), ('भ्', 'H'), ('म्', 'E'), ('य्', '¸'),
        ('र्', 'Z'), ('ल्', 'Y'), ('व्', 'O'), ('श्', "'"),
        ('ष्', '"'), ('स्', 'L'), ('ह्', 'º')
    ]
    for u, k in halfs:
        t = t.replace(u, k)

    # Full consonants
    full_c = [
        ('क', 'd'), ('ख', '[k'), ('ग', 'x'), ('घ', '?k'),
        ('ङ', '³'), ('च', 'p'), ('छ', 'N'), ('ज', 't'),
        ('झ', 'Tk'), ('ञ', '¥'), ('ट', 'V'), ('ठ', 'B'),
        ('ड', 'M'), ('ढ', '<'), ('ण', '.k'), ('त', 'r'),
        ('थ', 'Fk'), ('द', 'n'), ('ध', '/k'), ('न', 'u'),
        ('प', 'i'), ('फ', 'Q'), ('ब', 'c'), ('भ', 'Hk'),
        ('म', 'e'), ('य', ';'), ('र', 'j'), ('ल', 'y'),
        ('व', 'o'), ('श', "'k"), ('ष', '"k'), ('स', 'l'),
        ('ह', 'g'), ('ड़', 'M+'), ('ढ़', '<+')
    ]
    for u, k in full_c:
        t = t.replace(u, k)

    # Matras
    matras = [
        ('ॉ', 'kW'), ('ो', 'ks'), ('ौ', 'kS'), ('ा', 'k'), ('ी', 'h'),
        ('ु', 'q'), ('ू', 'w'), ('ृ', '`'), ('े', 's'),
        ('ै', 'S'), ('ं', 'a'), ('ँ', '¡'), ('ः', '%'), ('्', '~')
    ]
    for u, k in matras:
        t = t.replace(u, k)

    digits = [
        ('०', '0'), ('१', '1'), ('२', '2'), ('३', '3'), ('४', '4'),
        ('५', '5'), ('६', '6'), ('७', '7'), ('८', '8'), ('९', '9')
    ]
    for u, k in digits:
        t = t.replace(u, k)

    return t


def normalize_hindi_unicode(text: str) -> str:
    """
    Normalizes Hindi Unicode text to canonical representation.
    """
    return normalize_devanagari_canonical(text)


def normalize_for_comparison(text: str, language: str = 'hindi') -> str:
    """
    Prepares text for token-level comparison by normalizing punctuation,
    spaces, and script-specific characters while preserving words.
    """
    if not text:
        return ""

    if language.lower() == 'hindi':
        text = normalize_devanagari_canonical(text)
    else:
        text = unicodedata.normalize('NFKC', text)
        text = text.replace('“', '"').replace('”', '"').replace('‘', "'").replace('’', "'")
        text = text.replace('–', '-').replace('—', '-')

    text = re.sub(r'\s+', ' ', text)
    return text.strip()


def convert_input_text(text: str, mode: str, language: str = 'hindi') -> str:
    """
    Converts student typed text based on selected typing mode:
    - 'mangal': Unicode Devanagari directly (canonically normalized)
    - 'krutidev': Kruti Dev 010 -> Unicode
    - 'inscript': Inscript layout (produces Unicode, normalize)
    - 'remington': Remington typing (produces Unicode, normalize)
    """
    if not text:
        return ""

    mode = (mode or 'mangal').lower().strip()
    if 'kruti' in mode or 'devlys' in mode:
        return kruti_dev_to_unicode(text)
    else:
        return normalize_devanagari_canonical(text) if language.lower() == 'hindi' else text.strip()
