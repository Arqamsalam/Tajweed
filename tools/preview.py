#!/usr/bin/env python3
"""Makes .preview/, a copy of the site with few files, for hosts that limit how many files a page may have.
The sounds are joined into larger mp3 files, and js/packs.js says where each one starts."""
import json, os, shutil
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__))); OUT = ROOT + '/.preview'
shutil.rmtree(OUT, ignore_errors=True); os.makedirs(OUT + '/audio')
for d in ('css', 'js', 'fonts'): shutil.copytree(ROOT + '/' + d, OUT + '/' + d)
groups = {}
for kind in 'nqs':
    size, part = 0, 0
    for f in sorted(os.listdir(ROOT + '/audio/' + kind)):
        n = os.path.getsize(f'{ROOT}/audio/{kind}/{f}')
        if kind == 'n': g = 'n-' + f.split('-')[0]          # one chapter's narration together
        else:
            if size + n > 900000: part, size = part + 1, 0
            size += n; g = f'{kind}-{part}'
        groups.setdefault(g, []).append(f'audio/{kind}/{f}')
index = {}
for g, files in groups.items():
    at = 0
    with open(f'{OUT}/audio/{g}.mp3', 'wb') as o:
        for f in files:
            b = open(ROOT + '/' + f, 'rb').read(); o.write(b); index[f] = [f'audio/{g}.mp3', at, len(b)]; at += len(b)
open(OUT + '/js/packs.js', 'w').write('window.PACK = {\n' + ',\n'.join(json.dumps(k) + ': ' + json.dumps(v) for k, v in index.items()) + '\n};\n')
page = open(ROOT + '/index.html').read()
open(OUT + '/index.html', 'w').write(page.replace('<script src="js/draw.js">', '<script src="js/packs.js"></script>\n<script src="js/draw.js">'))
print(len(index), 'sounds in', len(groups), 'files')
