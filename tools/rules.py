"""Works out the tajweed rule of every letter from the Uthmani text, letter by letter.

Each word becomes a list of clusters: a letter plus its marks.
  text   what to draw          base   simple letter used for matching (all hamzahs are ء)
  cls    rule name or ''       nxt    the letter that decides the rule (for noon, meem, laam)
"""
import re, unicodedata

FATH, DAMM, KASR = 'َ', 'ُ', 'ِ'
TAN = {'ً': 'a', 'ٌ': 'u', 'ٍ': 'i'}
SUK, SHAD, MADDA = 'ْ', 'ّ', 'ٓ'
PAUSE = set('ۖۗۘۙۚۛۜ')
HEAVY = set('خصضغطقظ')
THROAT = set('ءهعحغخ')
QALQ = set('قطبجد')
SUN = set('تثدذرزسشصضطظلن')
HAMZA = {'أ': 'ء', 'إ': 'ء', 'ؤ': 'ء', 'ئ': 'ء', 'آ': 'ا'}

class C:
    __slots__ = ('text', 'base', 'm', 'w', 'cls', 'nxt', 'pause')
    def __init__(s, text, base, w):
        s.text, s.base, s.m, s.w, s.cls, s.nxt, s.pause = text, base, '', w, '', '', False
    def has(s, x): return x in s.m
    @property
    def vowel(s):
        for ch in s.m:
            if ch == FATH: return 'a'
            if ch == DAMM: return 'u'
            if ch == KASR: return 'i'
            if ch in TAN: return TAN[ch]
        return ''
    @property
    def tan(s): return any(ch in TAN for ch in s.m)
    @property
    def silent(s): return '۟' in s.m or s.base == 'ٱ'

def split_words(t):
    out = []
    for tok in re.sub('[۞۩\u200f]', ' ', t).split():
        if all(ch in PAUSE for ch in tok): out[-1] += ' ' + tok
        else: out.append(tok)
    return out

def clusters(word, wi):
    cs = []
    for ch in word:
        if ch == ' ': continue
        if ch in PAUSE:
            cs[-1].pause = True
            cs.append(C(' ' + ch, '', wi)); continue
        cat = unicodedata.category(ch)
        if cat[0] == 'L' and ch not in '':
            base = {'ـ': 'ـ', 'ۥ': 'ۥ', 'ۦ': 'ۦ'}.get(ch, HAMZA.get(ch, ch))
            cs.append(C(ch, base, wi))
        else:
            c = cs[-1]; c.text += ch; c.m += ch
            if c.base == 'ـ' and ch == 'ٰ': c.base = 'ا'
            if c.base == 'ـ' and ch == 'ٔ': c.base = 'ء'
            if c.base == 'ـ' and ch in 'ۧ': c.base = 'ي'
            if c.base == 'ـ' and ch in 'ۨ': c.base = 'ن'
    for c in cs:
        # Uthmani script writes a final yaa without dots: ى with its own vowel, or after a kasrah, is yaa
        if c.base == 'ى' and 'ٰ' not in c.m and c.m: c.base = 'ي'
        if c.base in ('و', 'ى') and 'ٰ' in c.m and not c.vowel: c.base = 'ا'   # صلوٰة, هُدَىٰ
    for a, b in zip(cs, cs[1:]):
        if b.base == 'ى' and a.vowel == 'i' and not a.tan: b.base = 'ي'
        elif b.base == 'ى' and a.vowel == 'a' and not a.tan and not b.m: b.base = 'ا'
    return cs

def analyse(text, stop=True):
    """-> list of words, each a list of C. The last word is read with a stop."""
    words = [clusters(w, i) for i, w in enumerate(split_words(text))]
    flat = [c for w in words for c in w if c.base]
    mystery = len(words[0]) and all(not c.vowel and not c.has(SUK) for c in words[0] if c.base)
    def after(i):
        """the next letter that is really pronounced"""
        c = flat[i]
        for j in range(i + 1, len(flat)):
            d = flat[j]
            if c.tan and d.w == c.w and d.base in 'اى': continue
            if d.silent and d.base != 'ٱ': continue
            return d
        return None
    for i, c in enumerate(flat):
        p = flat[i - 1] if i else None
        n = flat[i + 1] if i + 1 < len(flat) else None
        if mystery and c.w == 0:
            if c.has(MADDA): c.cls = 'madda_necessary'
            continue
        if c.base == 'ٱ': c.cls = c.cls or 'ham_wasl'; continue
        if c.silent: c.cls = 'slnt'; continue
        last = not any(d.w > c.w for d in flat[i + 1:i + 6])
        d = after(i)
        nn = (c.base == 'ن' and not c.vowel and not c.has(SHAD)) or c.tan
        # sun laam
        if c.base == 'ل' and p and p.base == 'ٱ' and not c.vowel:
            if n and n.has(SHAD) and not c.has(SUK): c.cls, c.nxt = 'laam_shamsiyah', n.base
            elif n: c.cls, c.nxt = 'laam_qamariyah', n.base
            continue
        if c.base in 'نم' and c.has(SHAD) and not c.cls: c.cls = 'ghunnah'
        if nn and d and not (c.tan and d.w == c.w) and d.base != 'ٱ':
            c.nxt = d.base
            if d.w == c.w and d.base in 'وي': c.cls = 'izhar'
            elif d.base in THROAT: c.cls = 'izhar'
            elif d.base == 'ب': c.cls = 'iqlab'
            elif d.base in 'ينمو': c.cls = 'idgham_ghunnah'; d.cls = 'idgham_ghunnah'
            elif d.base in 'لر': c.cls = 'idgham_wo_ghunnah'; d.cls = 'idgham_wo_ghunnah'
            elif d.base in 'صذثكجشقسدطزفتضظ': c.cls = 'ikhafa'
        elif c.base == 'م' and not c.vowel and not c.has(SHAD) and d and d.base != 'ٱ':
            c.nxt = d.base
            if d.base == 'ب': c.cls = 'ikhafa_shafawi'
            elif d.base == 'م': c.cls = 'idgham_shafawi'; d.cls = 'idgham_shafawi'
            else: c.cls = 'izhar_shafawi'
        if c.cls: continue
        # qalqalah
        if c.base in QALQ and last and i == len(flat) - 1:
            c.cls = 'qalaqah'; continue
        if c.base in QALQ and (c.has(SUK)): c.cls = 'qalaqah'; continue
        # madd
        inw = n if n and n.w == c.w else None
        nw = n if n and n.w != c.w else None
        is_madd = False; letter = c.base
        if c.base == 'ا' and p and not p.tan and (p.vowel == 'a' or 'ٰ' in c.m) and not c.vowel: is_madd = True
        if c.base == 'و' and p and p.vowel == 'u' and not p.tan and not c.vowel and not c.has(SHAD) and not c.has(SUK) and p.w == c.w: is_madd = True
        if c.base == 'ي' and p and p.vowel == 'i' and not p.tan and not c.vowel and not c.has(SHAD) and not c.has(SUK) and p.w == c.w: is_madd = True
        if c.base in 'ۥۦ': is_madd = True
        if c.base not in 'اۥۦ' and 'ٰ' in c.m and c.vowel == 'a': is_madd = True   # وَٰ , ذَٰ
        if is_madd:
            if c.has(MADDA):
                voc = p is not None and p.base in 'يه' and p.vowel == 'a' and [x for x in flat if x.w == c.w][0] is p
                if inw and inw.base == 'ء': c.cls = 'madda_munfasil' if (voc and '\u0640' in c.text) else 'madda_obligatory'
                elif not inw or all(x.silent for x in flat[i+1:] if x.w == c.w): c.cls = 'madda_munfasil'
                else: c.cls = 'madda_necessary'
            elif inw is None and nw is not None and nw.base == 'ٱ': c.cls = ''   # dropped before a joined word
            elif inw and inw.silent and n and any(True for x in flat[i+1:i+4] if x.w > c.w and x.base == 'ٱ' and all(y.silent for y in flat[i+1:flat.index(x)])): c.cls = ''
            else: c.cls = 'madda_normal'
        # leen
        elif c.base in 'وي' and c.has(SUK) and p and p.vowel == 'a': c.cls = 'leen'
        # sakt etc. ignored
    # stop at the end of the ayah: madd or leen just before the last letter
    if stop:
        tail = [c for c in flat if not c.silent]
        if len(tail) > 2 and tail[-1].base in 'اى' and tail[-2].tan: pass
        elif len(tail) > 1 and tail[-1].vowel and tail[-2].w == tail[-1].w:
            if tail[-2].cls == 'madda_normal': tail[-2].cls = 'madda_permissible'
            elif tail[-2].cls == 'leen': tail[-2].cls = 'leen_stop'
    return words

def norm(s):
    s = ''.join(ch for ch in s if unicodedata.category(ch)[0] == 'L' and ch not in 'ـۥۦ')
    s = re.sub('[اأإآٱء]', '', s)
    return s.replace('ؤ', 'و').replace('ئ', 'ي').replace('ى', 'ي')
