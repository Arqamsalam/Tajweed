"""English narration with the open Kokoro voice. Arabic terms get their own pronunciation (SAY).
The Qur'an itself is never spoken by a computer voice: it is always a real recitation."""
import re, os, json, subprocess, sys, hashlib

SAY = {}
def add(t):
    for ln in t.strip().splitlines():
        a, b = ln.split('=')
        for x in a.split(','): SAY[x.strip().lower()] = b.strip()
add('''
noori=nˈʊɹi
tajweed=tædʒwˈiːd
quran=kʊɹˈɑːn
allah=ɑlˈɑː
bismillah=bɪsmɪlˈɑː
assalaamu=æsælˈɑːmʊ
alaykum=ælˈeɪkʊm
jibreel=dʒɪbɹˈiːl
muhammad=mʊhˈɑːmæd
makhraj=mˈɑkhɹɑːdʒ
sifah=sˈiːfæ
sifaat=siːfˈɑːt
tahqeeq=tæhkˈiːk
hadr=hˈɑːdəɹ
tadweer=tædwˈiːɹ
fathah=fˈɑːthæ
fathahs=fˈɑːthæz
dammah=dˈɑːmmæ
kasrah=kˈæsɹæ
sukoon=sʊkˈuːn
shaddah=ʃˈɑːdæ
tanween=tænwˈiːn
saakin=sˈɑːkɪn
saakinah=sˈɑːkɪnæ
mutaharrik=mʊtæhˈɑːɹɪk
madd=mˈæd
fatihah=fˈɑːtɪhæ
rahmaan=ɹæhmˈɑːn
raheem=ɹæhˈiːm
rabbi=ɹˈɑːbbi
rabb=ɹˈɑːbb
iyyaaka=ɪjjˈɑːkæ
siraat=sɪɹˈɑːt
amta=ˈæmtæ
ihdina=ˈɪhdɪnæ
hamzah=hˈæmzæ
hamzahs=hˈæmzæz
baa=bˈɑː
taa=tˈɑː
thaa=θˈɑː
jeem=dʒˈiːm
haa=hˈɑː
khaa=khˈɑː
daal=dˈɑːl
thaal=ðˈɑːl
raa=ɹˈɑː
zay=zˈeɪ
seen_=sˈiːn
sheen=ʃˈiːn
saad=sˈɑːd
daad=dˈɑːd
zaa=zˈɑː
ayn=ˈaɪn
ghayn=ɡˈaɪn
faa=fˈɑː
qaaf=kˈɑːf
kaaf=kˈæf
laam=lˈɑːm
meem=mˈiːm
noon=nˈuːn
waw=wˈaʊ
yaa=jˈɑː
yaas=jˈɑːz
alif=ˈælɪf
shams=ʃˈæms
ash=æʃ
qamar=kˈɑːmɑːɹ
hams=hˈæms
jahr=dʒˈæhəɹ
shiddah=ʃˈɪdæ
rakhaawah=ɹækhˈɑːwæ
isti=ɪstɪ
istifaal=ɪstɪfˈɑːl
itbaaq=ɪtbˈɑːk
infitaah=ɪnfɪtˈɑːh
tafkheem=tæfkhˈiːm
tarqeeq=tɑːɹkˈiːk
khussa=khˈʊssæ
daghtin=dˈɑːɡtɪn
qiz=kˈɪz
fahath=fæhˈæθ
thahu=θæhˈuː
shakhsun=ʃˈækhsʊn
sakat=sækˈæt
ajid=ˈædʒɪd
qatin=kˈɑːtɪn
bakat=bækˈæt
lin=lˈɪn
umar=ˈuːmɑːɹ
qalqalah=kˈælkælæ
qutbu=kˈʊtbʊ
jad=dʒˈæd
safeer=sæfˈiːɹ
leen=lˈiːn
inhiraaf=ɪnhɪɹˈɑːf
takreer=tækɹˈiːɹ
tafash=tæfˈæʃ
istitaalah=ɪstɪtˈɑːlæ
ghunnah=ɡˈʊnnæ
surah=sˈʊɹæ
surahs=sˈʊɹæz
ayah=ˈɑːjæ
al=æl
ar=æɹ
naml=nˈæml
anaam=ænˈɑːm
yunus=jˈuːnʊs
ilallaah=ɪlælˈɑː
fillaah=fɪlˈɑː
ila=ˈɪlæ
ruhamaa=ɹʊhæmˈɑː
mirsaad=mɪɹsˈɑːd
asr=ˈɑːsəɹ
khusr=khˈʊsəɹ
fajr=fˈædʒəɹ
rizq=ɹˈɪzk
rijaal=ɹɪdʒˈɑːl
firawn=fˈɪɹaʊn
khayr=khˈaɪɹ
qadeer=kɑːdˈiːɹ
hijr=hˈɪdʒəɹ
firq=fˈɪɹk
misr=mˈɪsəɹ
qitr=kˈɪtəɹ
majraahaa=mædʒɹeɪhˈɑː
ray=ɹˈeɪ
inna=ˈɪnnæ
thumma=θˈʊmmæ
jannah=dʒˈænnæ
naas=nˈɑːs
khalaqakum=khˈælækækʊm
min=mˈɪn
nafs=nˈæfs
shafawi=ʃæfæwˈiː
ikhfaa=ɪkhfˈɑː
idghaam=ɪdɡˈɑːm
izhaar=ɪzhˈɑːɹ
iqlaab=ɪklˈɑːb
hamdu=hˈæmdʊ
an=æn
kitaabun=kɪtˈɑːbʊn
yarmaloon=jɑːɹmælˈuːn
yanmoo=jænmˈuː
rabbihim=ɹˈɑːbbɪhɪm
mir=mˈɪɹ
baad=bˈæʔd
mim=mˈɪm
mutamaathilayn=mʊtæmæθɪlˈeɪn
mutajaanisayn=mʊtædʒænɪsˈeɪn
mutaqaaribayn=mʊtækɑːɹɪbˈeɪn
qul=kˈʊl
qur=kˈʊɹ
ahattu=æhˈɑːttʊ
khawf=khˈaʊf
bayt=bˈeɪt
noo=nˈuː
hee=hˈiː
tabee=tæbˈiː
ee=ˈiː
ghaashiyatu=ɡɑːʃˈiːjætʊ
ghaashiyah=ɡɑːʃˈiːjæ
muttasil=mˈʊttæsɪl
munfasil=mˈʊnfæsɪl
badal=bˈædæl
aarid=ˈɑːɹɪd
lis=lɪs
quraysh=kʊɹˈeɪʃ
laazim=lˈɑːzɪm
iwad=ˈiːwæd
dabhan=dˈɑːbhæn
dabhaa=dˈɑːbhɑː
tamkeen=tæmkˈiːn
nabiyyeen=næbɪjjˈiːn
silah=sˈɪlæ
farq=fˈɑːɹk
aallaahu=ɑːlˈɑːhʊ
aan=ˈɑːn
aal=ˈɑːl
ayyuhaa=ˈaɪjʊhɑː
dunyaa=dˈʊnjɑː
ad=æd
naam=nˈɑːm
islam=ɪslˈɑːm
aa=ˈɑː
fff=fːːː
sss=sːːː
asss=ˈæsːːː
rrrr=ɹːːː
mmm=mːːː
mmmm=mːːː
''')
# words that are also English: only Arabic in these phrases
PHRASES = [(r'\ban\b(?= (nafs|naas|nabiyyeen|naml|amta))', 'an'), ]
ENGLISH_AN = re.compile(r'\b(an|ad|min|ray|al)\b', re.I)

def phonemes(tok, text):
    text = text.replace('Quran\u2019s', 'Quran').replace('-', ' ')
    text = re.sub(r'\bAn (Naas|naas|Nabiyyeen|nabiyyeen|Naml|amta)', r'An_ \1', text, flags=re.I)
    text = re.sub(r'((?:[Hh]aa|[Ss]aad|[Qq]aaf|[Nn]oon|[Zz]aa), |saad and )[Ss]een\b', r'\1seen_', text)
    text = re.sub(r'\b[Ss]een(?=, (laam|and|saad|sheen|ha))', 'seen_', text)
    # single vowels spoken as sounds: "say a", "the vowel is i"
    text = re.sub(r'\b(a|u|i)(?=[.,!?]| sound)', lambda m: {'a': 'vowel_a', 'u': 'vowel_u', 'i': 'vowel_i'}[m.group(1)], text)
    out, buf = '', ''
    def flush():
        nonlocal out, buf
        end = ''
        if re.search(r'(^|\s)[Aa]\s+$', buf): buf = re.sub(r'[Aa]\s+$', '', buf); end = 'ɐ '
        if buf.strip(' .,!?;:') :
            lead = re.match(r'\s*', buf).group(); tail = re.search(r'\s*$', buf).group()
            out += lead + tok.phonemize(buf.strip(), 'en-us').strip() + tail
        else: out += buf
        out += end; buf = ''
    for part in re.split(r"([A-Za-z_’']+)", text):
        k = part.lower()
        if k.startswith('vowel_'): flush(); out += {'a': 'ˈæ', 'u': 'ˈuː', 'i': 'ˈiː'}[k[-1]]
        elif k == 'an_': flush(); out += 'æn'
        elif k in SAY and k not in ('an', 'ray', 'ad'): flush(); out += SAY[k]
        elif k == 'ad' and 'dunyaa' in text: flush(); out += 'æd'
        else: buf += part
    flush()
    return re.sub(r'\s+', ' ', out).strip()

def run(scenes, root, cache, args):
    """args: part/parts, e.g. 0/4, so several can run at once"""
    import numpy as np, soundfile as sf
    from kokoro_onnx import Kokoro
    n, m = (int(x) for x in (args[0] if args else '0/1').split('/'))
    k = Kokoro(os.environ['KOKORO_MODEL'], os.environ['KOKORO_VOICES'])
    os.makedirs(root + '/audio/n', exist_ok=True); os.makedirs(cache + '/nar', exist_ok=True)
    for name, text in scenes[n::m]:
        ph = phonemes(k.tokenizer, text)
        h = hashlib.md5(ph.encode()).hexdigest()[:10]; mark = '%s/nar/%s.json' % (cache, name)
        out = '%s/audio/n/%s.mp3' % (root, name)
        if os.path.exists(mark) and json.load(open(mark))['h'] == h and os.path.exists(out): continue
        # one sentence group at a time keeps the rhythm natural
        parts, cur = [], ''
        for s in re.findall(r'[^.!?]+[.!?]*\s*', ph):
            if len(cur) + len(s) > 330: parts.append(cur); cur = ''
            cur += s
        if cur.strip(): parts.append(cur)
        a = []
        for p in parts:
            x, sr = k.create(p.strip(), voice='af_heart', speed=.92, is_phonemes=True)
            a += [x, np.zeros(int(sr * .22), dtype=x.dtype)]
        a = np.concatenate(a); wav = '%s/nar/%s.wav' % (cache, name); sf.write(wav, a, sr)
        subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', wav, '-ac', '1', '-ar', '24000', '-b:a', '40k', '-map_metadata', '-1', out], check=True)
        os.remove(wav); json.dump({'h': h, 'd': round(len(a) / sr, 2)}, open(mark, 'w'))
    done = {s[0]: json.load(open('%s/nar/%s.json' % (cache, s[0])))['d'] for s in scenes if os.path.exists('%s/nar/%s.json' % (cache, s[0]))}
    json.dump(done, open(cache + '/nar.json', 'w'))
    print('part', n, 'done;', len(done), 'of', len(scenes), 'scenes,', round(sum(done.values()) / 60, 1), 'minutes')
