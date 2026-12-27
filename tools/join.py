"""Helper for fetch.sh: reads quran.com pages and joins them into q.json."""
import glob, json, sys
if sys.argv[1] == 'next':
    print(json.load(open(sys.argv[2]))['pagination']['next_page'] or '')
else:
    q = {}
    for f in glob.glob(sys.argv[2] + '/*-*.json'):
        for v in json.load(open(f))['verses']:
            q[v['verse_key']] = {
                't': v['text_uthmani'].strip(), 'tj': v['text_uthmani_tajweed'],
                'w': [[w['text_uthmani'], w['translation']['text'], w['transliteration']['text']] for w in v['words'] if w['char_type_name'] == 'word'],
                'a': v['audio']['url'], 's': v['audio'].get('segments')}
    json.dump(q, open(sys.argv[2] + '/q.json', 'w'), ensure_ascii=False)
    print(len(q), 'ayahs')
