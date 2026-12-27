#!/usr/bin/env python3
"""Builds js/quran.js and every audio file.

  python3 tools/build.py data    look up all Qur'an phrases, choose the practice phrases, write js/quran.js
  python3 tools/build.py audio   cut the recitation clips (needs ffmpeg and internet)
  python3 tools/build.py voice   make the English narration (needs kokoro-onnx)

CACHE (default .cache) must hold q.json, made by tools/fetch.sh.
"""
import array, json, os, random, re, subprocess, sys, collections
from concurrent.futures import ThreadPoolExecutor
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from rules import *

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
CACHE = os.environ.get('TAJ_CACHE', ROOT + '/.cache')
Q = json.load(open(CACHE + '/q.json'))
CONTENT = json.loads(subprocess.check_output(['node', ROOT + '/tools/dump.js']))
_A = {}
def A(k):
    if k not in _A: _A[k] = analyse(Q[k]['t'])
    return _A[k]
def key(k): s, a = k.split(':'); return int(s), int(a)

# ---------- looking up a phrase ----------
def usable(k):
    v = Q[k]
    return v['s'] and len(v['s']) == len(v['w']) == len(A(k))
def find(k, f):
    ws = A(k)
    if not f: return 0, len(ws)
    t = norm(f); n = [norm(''.join(c.text for c in w if c.base)) for w in ws]
    for i in range(len(n)):
        s = ''
        for j in range(i, len(n)):
            s += n[j]
            if s == t and (f[0] != 'ء' or ws[i][0].base == 'ء'): return i, j + 1
            if not t.startswith(s): break
    return None
def span(k, i, j):
    s = Q[k]['s']; return s[i][2], s[j - 1][3]
def dur(k, i, j): a, b = span(k, i, j); return (b - a) / 1000

clips, order = {}, []
def clip(k, i, j):
    id_ = '%s-%s-%d-%d' % (*k.split(':'), i, j)
    if id_ not in clips:
        ws = analyse(Q[k]['t'], True)
        if j < len(ws) or ws[j - 1][-1].base == '':
            while ws[j - 1][-1].base == '': ws[j - 1].pop()
        def code(c): return [c.text, c.cls, c.base] if c.base else [c.text, '', '']
        clips[id_] = {'v': k, 'w': [[code(c) for c in w] for w in ws[i:j]],
                      'e': ' '.join(w[1] for n, w in enumerate(Q[k]['w'][i:j]) if not n or Q[k]['w'][i + n - 1][1] != w[1]), 't': ' '.join(w[2] or '' for w in Q[k]['w'][i:j]),
                      'end': int(j == len(ws))}
        order.append((id_, k, i, j))
    return id_
def paused(k, i, j): return any(c.pause for w in A(k)[i:j - 1] for c in w)

SHORT = sorted((k for k in Q if usable(k)), key=lambda k: (key(k)[0] < 78, dur(k, 0, len(Q[k]['w']))))
names, errors = {}, []
def lookup(v, f):
    if v != '*':
        r = find(v, f) if v in Q else None
        return (v, *r) if r and usable(v) else None
    for k in SHORT:
        r = find(k, f)
        if r and r[1] - r[0] == len(f.split()) and not paused(k, *r) and dur(k, *r) < 6: return (k, *r)
def walk(o):
    if isinstance(o, dict):
        if 'v' in o and 'f' in o:
            r = lookup(o['v'], o['f'])
            if not r: errors.append((o['v'], o['f'], Q.get(o['v'], {}).get('t', '')[:120]))
            else:
                names[o['v'] + '|' + o['f']] = clip(*r)
                check_hl(o, clips[names[o['v'] + '|' + o['f']]])
        if o.get('y') == 'tap' and lookup(o['c']['v'], o['c']['f']):
            check_hl({**o['c'], 'h': o['let']}, clips[clip(*lookup(o['c']['v'], o['c']['f']))])
        for x in o.values(): walk(x)
    elif isinstance(o, list):
        for x in o: walk(x)
CLS = re.compile('^[a-z_]+$')
def hits(tok, cl):
    if CLS.match(tok): 
        return [c for w in cl['w'] for c in w if c[1] == tok or (tok == 'madda_obligatory' and c[1] == 'madda_munfasil')]
    n = int(tok[1:] or 0); al = [c for w in cl['w'] for c in w if c[2] == tok[0] or (tok[0] == 'ى' and c[2] == 'ا' and c[0][0] == 'ى')]
    return al if not n else al[n - 1:n]
def check_hl(o, cl):
    for tok in (o['h'] or '').split():
        if not hits(tok, cl): errors.append(('highlight', tok, o['v'], o['f'], [c for w in cl['w'] for c in w]))

# ---------- practice phrases ----------
# phrases that would sound wrong or odd when they stand alone
BLOCK = json.load(open(ROOT + '/tools/block.json')) if os.path.exists(ROOT + '/tools/block.json') else []
WANT = 24
pools = collections.defaultdict(list)
rnd = random.Random(7)
def order_keys():
    ks = [k for k in Q if usable(k)]
    return sorted(ks, key=lambda k: (key(k)[0] < 78, key(k)[0] < 50 and key(k)[0] != 1, key(k)))
KEYS = order_keys()
def cand(k):
    """every letter of an ayah, with its word range"""
    for wi, w in enumerate(A(k)):
        for ci, c in enumerate(w):
            if c.base: yield wi, ci, c
def add(pool, ans, k, i, j, wi, ci, why='', x='', seen=None):
    if j > len(A(k)) or paused(k, i, j) or dur(k, i, j) > (7 if ans in ('farq', 'laazim', 'aarid') else 4.2) or dur(k, i, j) < .45: return False
    t = ' '.join(''.join(c.text for c in w if c.base) for w in A(k)[i:j])
    if any(b in norm(t) for b in BLOCK) or (pool, t) in SEEN: return False
    SEEN.add((pool, t))
    pools[pool].append([clip(k, i, j), ans, wi - i, ci, why, x]); return True
SEEN = set()
def gather(pool, picker, quota, keys=None, perx=2):
    """picker(k) yields (ans, i, j, wi, ci, why, x). Spreads the choices over as many letters as possible."""
    got = collections.Counter(); gx = collections.Counter(); left = dict(quota)
    for lim in range(1, perx + 1):
        for k in keys or KEYS:
            per = 0
            for ans, i, j, wi, ci, why, x in picker(k):
                if left.get(ans, 0) <= 0 or gx[ans, x or why] >= lim or per >= 2: continue
                if add(pool, ans, k, i, j, wi, ci, why, x): left[ans] -= 1; gx[ans, x or why] += 1; per += 1
            if not any(v > 0 for v in left.values()): return
def basmala(k): return False

def p_al(k):
    for wi, ci, c in cand(k):
        if c.cls in ('laam_shamsiyah', 'laam_qamariyah') and not (c.nxt == 'ل'and 'للَّ' in ''.join(z.text for z in A(k)[wi])):
            yield ('sun' if c.cls == 'laam_shamsiyah' else 'moon'), wi, wi + 1, wi, ci, '', c.nxt
def p_heavy(k):
    for wi, ci, c in cand(k):
        if c.vowel and not c.tan and c.base in 'خصضغطقظ' : yield 'heavy', wi, wi + 1, wi, ci, '', c.base
        elif c.vowel and not c.tan and c.base in 'سذدتكهحثزش': yield 'light', wi, wi + 1, wi, ci, '', c.base
def p_qal(k):
    ws = A(k); L = len(ws) - 1
    for wi, ci, c in cand(k):
        if c.cls != 'qalaqah': continue
        last = wi == L and not any(z.base for z in ws[wi][ci + 1:])
        if last: yield ('biggest' if c.has(SHAD) else 'big'), wi, wi + 1, wi, ci, '', c.base
        elif not last and c.has(SUK): yield 'small', wi, wi + 1, wi, ci, '', c.base
def p_laam(k):
    ws = A(k)
    for wi, w in enumerate(ws):
        t = ''.join(c.text for c in w if c.base)
        m = [i for i, c in enumerate(w) if c.base == 'ل' and c.has(SHAD) and re.search('ل[\u064e\u0651]*ه', t)]
        if not m or not re.search('^([وفبت][\u064e\u0650])?ٱلل[\u064e\u0651]*ه|^لِل[\u064e\u0651]*ه[\u0650]', t): continue
        ci = m[0]
        prev = [c for c in w[:ci] if c.vowel]
        if prev: yield ('light' if prev[-1].vowel == 'i' else 'heavy'), wi, wi + 1, wi, ci, prev[-1].vowel, prev[-1].vowel + t
        elif wi:
            pv = [c for c in ws[wi - 1] if c.vowel or c.cls.startswith('madda') or 'ٰ' in c.m]
            if not pv or any(c.tan for c in ws[wi - 1]) or any(c.pause for c in ws[wi-1]): continue
            vw = pv[-1].vowel or ('a' if pv[-1].base == 'ا' else '')
            if vw: yield ('light' if vw == 'i' else 'heavy'), wi - 1, wi + 1, wi, ci, vw, vw + ws[wi - 1][-1].base
def p_raa(k):
    ws = A(k); L = len(ws) - 1
    if len(ws[0]) and not any(c.vowel for c in ws[0]): return
    for wi, ci, c in cand(k):
        if c.base != 'ر': continue
        w = [z for z in ws[wi] if z.base]; i = w.index(c)
        stop = wi == L and i == len(w) - 1 and not (c.tan and c.vowel == 'a')
        pv = w[i - 1] if i else None
        if stop:
            if not pv or c.has(SHAD): continue
            if pv.vowel in ('a', 'u'): yield 'heavy', wi, wi + 1, wi, ci, 'hs', ''
            elif pv.vowel == 'i': yield 'light', wi, wi + 1, wi, ci, 'ls', ''
            elif pv.base == 'ي': yield 'light', wi, wi + 1, wi, ci, 'ly', ''
            elif pv.base in 'او' and not pv.has(SUK): yield 'heavy', wi, wi + 1, wi, ci, 'hl', ''
            elif i > 1 and w[i - 2].vowel in ('a', 'u') and pv.has(SUK) and ''.join(z.text for z in w) not in ('يَسْرِ',): yield 'heavy', wi, wi + 1, wi, ci, 'hp', ''
            elif i > 1 and w[i - 2].vowel == 'i' and pv.has(SUK) and pv.base not in HEAVY: yield 'light', wi, wi + 1, wi, ci, 'lp', ''
        elif c.vowel in ('a', 'u'): yield 'heavy', wi, wi + 1, wi, ci, 'hv', ''
        elif c.vowel == 'i':  yield 'light', wi, wi + 1, wi, ci, 'lv', ''
        elif c.has(SUK) and pv:
            nx = w[i + 1] if i + 1 < len(w) else None
            if pv.base == 'ٱ':
                continue
            if pv.vowel in ('a', 'u'): yield 'heavy', wi, wi + 1, wi, ci, 'hs', ''
            elif pv.vowel == 'i' and nx and nx.base in HEAVY and nx.vowel != 'i': yield 'heavy', wi, wi + 1, wi, ci, 'hh', nx.base
            elif pv.vowel == 'i' and not (nx and nx.base in HEAVY): yield 'light', wi, wi + 1, wi, ci, 'ls', ''
def p_gh(k):
    for wi, ci, c in cand(k):
        if c.cls == 'ghunnah' and ci: yield 'yes', wi, wi + 1, wi, ci, 'yes', c.base + str(ci > 1)
        elif c.has(SHAD) and ci > 1 and c.base in 'بلدسكقرج' and c.vowel: yield 'no', wi, wi + 1, wi, ci, 'no', c.base
        elif c.base in 'نم' and c.vowel and not c.has(SHAD) and not c.tan and not c.cls and ci: yield 'no', wi, wi + 1, wi, ci, 'nos', c.base
def rng(k, wi, c):
    ws = A(k); w = [z for z in ws[wi] if z.base]
    i = w.index(c)
    inside = not c.tan and any(not z.silent for z in w[i + 1:])
    return (wi, wi + 1) if inside else (wi, wi + 2)
def nice(k, i, j):
    """skip two-word cuts that end on a tiny linking word"""
    if j > len(A(k)): return False
    last = ''.join(z.text for z in A(k)[j - 1] if z.base)
    return j - i == 1 or (len(norm(last)) > 1 and norm(last) not in ('من', 'ول', 'لمن', 'لذي', 'عن', 'لم', 'لن', 'في', 'بن', 'منهم', 'منه', 'ليه', 'بي'))
def p_meem(k):
    M = {'ikhafa_shafawi': 'hide', 'idgham_shafawi': 'join', 'izhar_shafawi': 'clear'}
    for wi, ci, c in cand(k):
        if c.cls in M and c.nxt:
            i, j = rng(k, wi, c)
            if nice(k, i, j): yield M[c.cls], i, j, wi, ci, '', c.nxt
def noonp(M):
    def p(k):
        for wi, ci, c in cand(k):
            if c.cls in M and c.nxt:
                i, j = rng(k, wi, c)
                if nice(k, i, j): yield M[c.cls], i, j, wi, ci, 'inside' if c.cls == 'izhar' and c.nxt in 'وي' else '', c.nxt
    return p
def p_m1(k):
    for wi, ci, c in cand(k):
        w = A(k)[wi]
        if c.cls == 'madda_normal' and w[ci - 1].base != 'ء':
            t = {'ا': 'alif', 'و': 'waw', 'ي': 'yaa'}.get(c.base)
            if t and not c.vowel and not (t == 'yaa' and c.text[0] == 'ـ') and not (t == 'alif' and c.text[0] == 'و'): yield t, wi, wi + 1, wi, ci, '', c.text[0]
        elif c.cls == 'leen': yield 'leen', wi, wi + 1, wi, ci, '', c.base
def p_m2(k):
    ws = A(k)
    for wi, ci, c in cand(k):
        w = ws[wi]
        if c.cls == 'madda_normal' and c.base in 'اوي' and ci and not c.vowel and c.text[0] != 'و' * (c.base == 'ا'):
            yield ('badal' if w[ci - 1].base == 'ء' else 'natural'), wi, wi + 1, wi, ci, '', c.base
        elif c.cls == 'madda_obligatory': yield 'muttasil', wi, wi + 1, wi, ci, '', c.base + w[ci-1].base
        elif c.cls == 'madda_munfasil' and c.base in 'اوي':
            vocative = ws[wi][0].base in 'يه' and any(z.base == 'ء' and z.w == wi for z in w[ci:])
            if vocative and w[0].base == 'ه': continue
            if vocative: yield 'munfasil', wi, wi + 1, wi, ci, 'voc', 'ي'
            elif nice(k, wi, wi + 2): yield 'munfasil', wi, wi + 2, wi, ci, '', c.base + w[ci-1].base
        elif c.cls == 'madda_permissible': yield 'aarid', wi, wi + 1, wi, ci, '', c.base + w[ci-1].base
        elif c.cls == 'madda_necessary' and any(z.vowel for z in ws[0]): yield 'laazim', wi, wi + 1, wi, ci, '', c.base + w[ci-1].base
def p_m3(k):
    ws = A(k); L = len(ws) - 1
    for wi, ci, c in cand(k):
        w = ws[wi]
        if wi == L and c.tan and c.vowel == 'a' and c.base != 'ة': 
            yield 'iwad', wi, wi + 1, wi, ci + 1 if ci + 1 < len(w) and w[ci + 1].base else ci, '', c.base
        elif c.cls == 'leen_stop': yield 'leen', wi, wi + 1, wi, ci, '', c.text + str(k)
        elif c.base in 'ۥۦ' and wi < L and w[ci - 1].base == 'ه':
            if nice(k, wi, wi + 2): yield ('silahb' if c.cls == 'madda_munfasil' else 'silahs'), wi, wi + 2, wi, ci, '', c.base + w[ci - 2].base
        elif c.base == 'ي' and c.cls in ('madda_normal','madda_permissible') and ci and w[ci - 1].base == 'ي' and w[ci - 1].has(SHAD): yield 'tamkeen', wi, wi + 1, wi, ci, '', str(k)

FRIENDS = [  # from the book, Lesson 7, with a few more of the same kind
 ('2:16', 'ربحت تجرتهم', 'twins', 'ت + ت'), ('5:61', 'وقد دخلوا', 'twins', 'د + د'), ('2:60', 'اضرب بعصاك', 'twins', 'ب + ب'), ('17:33', 'يسرف فى', 'twins', 'ف + ف'),
 ('89:17', 'بل لا', 'twins', 'ل + ل'), ('4:78', 'يدرككم', 'twins', 'ك + ك'), ('21:87', 'اذ ذهب', 'twins', 'ذ + ذ'),
 ('2:256', 'قد تبين', 'house', 'د + ت'), ('10:89', 'اجيبت دعوتكما', 'house', 'ت + د'), ('3:72', 'وقالت طايفة', 'house', 'ت + ط'), ('4:64', 'اذ ظلموا', 'house', 'ذ + ظ'),
 ('7:176', 'يلهث ذلك', 'house', 'ث + ذ'), ('11:42', 'اركب معنا', 'house', 'ب + م'), ('109:4', 'عبدتم', 'house', 'د + ت'), ('74:14', 'ومهدت', 'house', 'د + ت'), ('27:22', 'احطت', 'house', 'ط + ت'), ('5:28', 'بسطت', 'house', 'ط + ت'),
 ('17:24', 'وقل رب', 'near', 'ل + ر'), ('23:93', 'قل رب', 'near', 'ل + ر'), ('4:158', 'بل رفعه', 'near', 'ل + ر'), ('77:20', 'نخلقكم', 'near', 'ق + ك'), ('21:56', 'بل ربكم', 'near', 'ل + ر'), ('18:22', 'قل ربى', 'near', 'ل + ر')]

def make_pools():
    gather('al', p_al, {'sun': 28, 'moon': 28})
    gather('heavy', p_heavy, {'heavy': 14, 'light': 12})
    gather('qalqalah', p_qal, {'small': 12, 'big': 12, 'biggest': 6}, perx=3)
    # words with a shaddah where the reciter really stops in the middle of the ayah
    for k, f in [('78:39', 'الحق'), ('2:189', 'والحج'), ('3:62', 'الحق'), ('2:71', 'بالحق')]:
        i, j = find(k, f); wi = i if k != '3:62' else 4; w = A(k)[wi]
        ci = max(n for n, c in enumerate(w) if c.base)
        if add('qalqalah', 'biggest', k, wi, wi + 1, wi, ci, '', w[ci].base): clips[pools['qalqalah'][-1][0]]['end'] = 1
    gather('laam', p_laam, {'heavy': 10, 'light': 8}, [k for k in KEYS if key(k)[0] > 1], perx=2)
    gather('raa', p_raa, {'heavy': 20, 'light': 14}, perx=5)
    for k, f in [('89:28', 'ارجعى'), ('21:28', 'لمن ارتضى'), ('24:50', 'ام ارتابوا')]:
        i, j = find(k, f); wi = j - 1; ci = [n for n, c in enumerate(A(k)[wi]) if c.base == 'ر'][0]
        add('raa', 'heavy', k, i, j, wi, ci, 'hw')
    gather('ghunnah', p_gh, {'yes': 14, 'no': 14}, perx=4)
    gather('meem', p_meem, {'hide': 10, 'join': 10, 'clear': 14}, perx=10)
    gather('noon1', noonp({'izhar': 'clear', 'idgham_ghunnah': 'hum', 'idgham_wo_ghunnah': 'nohum'}), {'clear': 14, 'hum': 12, 'nohum': 8}, perx=4)
    gather('noon2', noonp({'izhar': 'clear', 'idgham_ghunnah': 'join', 'idgham_wo_ghunnah': 'join', 'iqlab': 'flip', 'ikhafa': 'hide'}), {'clear': 8, 'join': 8, 'flip': 9, 'hide': 24}, perx=9)
    gather('madd1', p_m1, {'alif': 7, 'waw': 7, 'yaa': 7, 'leen': 8}, perx=7)
    gather('madd2', p_m2, {'natural': 6, 'badal': 7, 'muttasil': 8, 'munfasil': 8, 'aarid': 8, 'laazim': 8}, perx=5)
    gather('madd3', p_m3, {'iwad': 6, 'leen': 4, 'tamkeen': 5, 'silahb': 6, 'silahs': 6}, perx=3)
    for k, f in [('10:59', 'ءالله'), ('27:59', 'ءالله'), ('6:143', 'ءالذكرين'), ('10:91', 'ءالـن')]:
        i, j = find(k, f); ci = [n for n, c in enumerate(A(k)[i]) if c.cls == 'madda_necessary'][0]
        if k == '27:59': SEEN.clear()
        add('madd3', 'farq', k, i, j, i, ci)
    for k, f, a, x in FRIENDS:
        r = find(k, f)
        if not r: errors.append(('friends', k, f)); continue
        i, j = r; a1, a2 = x[0], x[-1]
        ci = None
        flat = [(wi, n, c) for wi in range(i, j) for n, c in enumerate(A(k)[wi]) if c.base]
        for (w1, n1, c1), (w2, n2, c2) in zip(flat, flat[1:]):
            if c1.base == a1 and c2.base == a2 and not c1.vowel: ci = (w1, n1)
        if not ci: errors.append(('friends-letter', k, f)); continue
        pools['friends'].append([clip(k, i, j), a, ci[0] - i, ci[1], '', x])

LETTERS = 'ءبتثجحخدذرزسشصضطظعغفقكلمنهوي'
def machines():
    m = {'al': {}, 'meem': {}, 'noon': {}}
    def grab(name, picker):
        for k in KEYS:
            if len(m[name]) == 28: break
            for ans, i, j, wi, ci, why, x in picker(k):
                if why != 'inside' and x in LETTERS and x not in m[name] and x and j <= len(A(k)) and not paused(k, i, j) and .4 < dur(k, i, j) < 4.2:
                    t = ' '.join(''.join(c.text for c in w if c.base) for w in A(k)[i:j])
                    if not any(b in norm(t) for b in BLOCK): m[name][x] = [clip(k, i, j), wi - i, ci]
    def alp(k):
        for r in p_al(k): yield r
    grab('al', alp); grab('meem', p_meem)
    grab('noon', noonp({'izhar': 'c', 'idgham_ghunnah': 'j', 'idgham_wo_ghunnah': 'j', 'iqlab': 'f', 'ikhafa': 'h'}))
    if 'ل' not in m['al']:
        for k in KEYS:
            r = [z for z in p_al(k) if z[6] == 'ل']
            if r: _, i, j, wi, ci, _, _ = r[0]; m['al']['ل'] = [clip(k, i, j), wi - i, ci]; break
    return m

def surahs():
    want = {}
    for ch in CONTENT['course']:
        for s in ch['steps']:
            if s['t'] == 'surah': want.setdefault(s['s'], set()).update(range(s['a'][0], s['a'][1] + 1))
    out = {}
    for s, ay in want.items():
        for a in sorted(ay):
            k = '%d:%d' % (s, a); v = Q[k]
            if not usable(k): errors.append(('surah', k)); continue
            out[k] = {'w': [[[c.text, c.cls, c.base] for c in w] for w in A(k)], 'e': [w[1] for w in v['w']], 'r': [w[2] or '' for w in v['w']], 's': [[x[2], x[3]] for x in v['s']]}
    return out

def scenes():
    for ch in CONTENT['course']:
        for si, s in enumerate(ch['steps']):
            if s['t'] == 'watch':
                for i, sc in enumerate(s['s']): yield '%s-%d-%d' % (ch['id'], si, i), sc['say']

def data():
    walk(CONTENT['course']); walk(CONTENT['letters']); make_pools(); m = machines(); sur = surahs()
    if errors:
        for e in errors: print('PROBLEM', *e)
        if '--force' not in sys.argv: sys.exit('fix these first')
    dj = lambda o: json.dumps(o, ensure_ascii=False, separators=(',', ':'))
    nar = {}
    try:
        nar = json.load(open(CACHE + '/nar.json'))
    except FileNotFoundError: pass
    with open(ROOT + '/js/quran.js', 'w') as f:
        f.write('/* Made by tools/build.py. Do not edit by hand.\n   Text, word meanings and timings: quran.com. Recitation: Mahmoud Khalil al-Husary, everyayah.com. */\nwindow.QURAN = {\nclips: {\n')
        f.write(',\n'.join(dj(k) + ':' + dj(v) for k, v in clips.items()))
        f.write('\n},\nnames: ' + dj(names) + ',\nayahs: {\n' + ',\n'.join(dj(k) + ':' + dj(v) for k, v in sur.items()) + '\n},\npools: ' + dj(pools) + ',\nmachines: ' + dj(m) + ',\nvoice: ' + dj(nar) + '\n};\n')
    json.dump(order, open(CACHE + '/cuts.json', 'w'))
    json.dump(list(sur), open(CACHE + '/sur.json', 'w'))
    print(len(clips), 'clips', round(sum(dur(k, i, j) for _, k, i, j in order)), 's;', len(sur), 'ayahs', round(sum(dur(k, 0, len(A(k))) for k in sur)), 's')
    if '--list' in sys.argv:
        for p, l in pools.items():
            print('\n##', p, dict(collections.Counter(x[1] for x in l)))
            for x in l:
                cl = clips[x[0]]; w = cl['w'][x[2]]
                print(' ', x[1], x[4], x[5], '|', ' '.join(''.join(c[0] for c in z) for z in cl['w']), '| ⟨%s⟩' % w[x[3]][0], cl['v'], '|', cl['e'])
        for n, d in m.items(): print(n, len(d), 'missing', [l for l in LETTERS if l not in d])

def fetch(k):
    s, a = key(k); p = '%s/mp3/%03d%03d.mp3' % (CACHE, s, a)
    if not os.path.exists(p) or os.path.getsize(p) < 1000:
        os.makedirs(CACHE + '/mp3', exist_ok=True)
        subprocess.run(['curl', '-sSf', '--retry', '3', '-o', p, 'https://everyayah.com/data/Husary_64kbps/%03d%03d.mp3' % (s, a)], check=True)
    return p
def quiet(f, lo, hi):
    """The quietest instant (ms) between lo and hi, so a cut does not catch the next word."""
    pre = max(0, lo - 300)  # mp3 sound fades in for a moment after a jump, so start early
    raw = subprocess.run(['ffmpeg', '-v', 'error', '-ss', str(pre / 1000), '-i', f, '-ss', str((lo - pre) / 1000), '-t', str((hi - lo) / 1000), '-ac', '1', '-ar', '16000', '-f', 's16le', '-'], capture_output=True, check=True).stdout
    y = array.array('h', raw[:len(raw) // 2 * 2]); best = min(range(0, max(1, len(y) - 320), 40), key=lambda i: sum(v * v for v in y[i:i + 320]))
    return lo + (best + 160) / 16
def audio():
    cuts = json.load(open(CACHE + '/cuts.json')); sur = json.load(open(CACHE + '/sur.json'))
    for d in ('q', 's'): os.makedirs(ROOT + '/audio/' + d, exist_ok=True)
    with ThreadPoolExecutor(8) as ex: list(ex.map(fetch, sorted({c[1] for c in cuts} | set(sur))))
    ff = ['ffmpeg', '-v', 'error', '-y']
    def one(c):
        id_, k, i, j = c; o = ROOT + '/audio/q/' + id_ + '.mp3'
        if os.path.exists(o): return
        a, b = span(k, i, j); n = len(Q[k]['w'])
        f = fetch(k); a = max(0, a - 60) if i == 0 else quiet(f, a - 90, a + 35); b = b + 450 if j == n else quiet(f, b - 35, b + 90); d = (b - a) / 1000
        pre = max(0, a - 300)
        subprocess.run(ff + ['-ss', str(pre / 1000), '-i', f, '-ss', str((a - pre) / 1000), '-t', str(d), '-af', 'afade=t=in:st=%.3f:d=0.02,afade=t=out:st=%.3f:d=0.04' % ((a - pre) / 1000, (a - pre) / 1000 + d - .04), '-ac', '1', '-ar', '32000', '-b:a', '56k', '-map_metadata', '-1', o], check=True)
    def ay(k):
        s, a = key(k); o = '%s/audio/s/%s-%s.mp3' % (ROOT, s, a)
        if not os.path.exists(o): subprocess.run(ff + ['-i', fetch(k), '-ac', '1', '-ar', '32000', '-b:a', '56k', '-map_metadata', '-1', o], check=True)
    with ThreadPoolExecutor(6) as ex: list(ex.map(one, cuts)); list(ex.map(ay, sur))
    keep = {c[0] + '.mp3' for c in cuts}
    for f in os.listdir(ROOT + '/audio/q'):
        if f not in keep: os.remove(ROOT + '/audio/q/' + f)
    print('audio ok', len(keep), len(sur))

if __name__ == '__main__':
    cmd = sys.argv[1] if len(sys.argv) > 1 else ''
    if cmd == 'data': data()
    elif cmd == 'audio': audio()
    elif cmd == 'voice':
        import voice; voice.run(list(scenes()), ROOT, CACHE, sys.argv[2:])
    else: print(__doc__)
