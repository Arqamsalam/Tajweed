# Noori's tajweed path

A tajweed course for children of about 10 and up. It is a plain website: no accounts, no server, no build step.

Fifteen chapters hang on a path like unlit lanterns. Each chapter has narrated animated lessons, quizzes with hints and explained answers, games with real Qur'an words, a surah to recite, a word-match game, and a lantern challenge. Every part opens only when the one before it is finished, and the next lantern opens only when the challenge is passed. Lighting all fifteen gives a certificate.

## Open it

Open `index.html` in a browser, or run a small server in this folder:

```bash
python3 -m http.server 8000
```

Then visit <http://localhost:8000>. To put it online with GitHub Pages, choose Settings, then Pages, and deploy this branch from the root folder. Please read "Before you share it" first.

Progress is saved in the browser on that device. Grown-ups can open every chapter, or start again, from the settings button at the top right.

## What each chapter covers

| Lantern | Topic | From the sources |
| --- | --- | --- |
| 1 | What tajweed is, the marks, common slips | Lesson 1; book introduction |
| 2 | Makhaarij: where letters come from | Lesson 2; book, makhaarij |
| 3 | Sun and moon letters | Lesson 3 |
| 4 | Sifaat with opposites | Lesson 4; book, sifaat |
| 5 | Sifaat without opposites, qalqalah | Lesson 5; book, sifaat |
| 6 | Heavy and light raa and laam | Lesson 6; book |
| 7 | Noon and meem with shaddah | Lesson 7; book |
| 8 | Meem saakinah | Lesson 8; book |
| 9 and 10 | Noon saakinah and tanween | Lessons 9 and 10; book |
| 11 | Mithlayn, mutajaanisayn, mutaqaaribayn | Book |
| 12, 13 and 14 | Madd | Lessons 11 and 12; book |
| 15 | Review | Everything |

## Where things come from

- **Teaching content:** the sixteen PDFs supplied by the owner of this repository, reworded for children. The PDFs are not in this repository.
- **Qur'an text, word meanings and timings:** [quran.com](https://quran.com) API.
- **Recitation:** Sheikh Mahmoud Khalil al-Husary, from [everyayah.com](https://everyayah.com). Every Qur'an sound in the course is his voice.
- **English narration:** a computer voice, [Kokoro](https://huggingface.co/hexgrad/Kokoro-82M) (Apache 2.0). It never recites Qur'an.
- **Fonts:** Baloo 2, Andika, Amiri and Amiri Quran, all under the Open Font License (see `fonts/`).
- **Extra practice words:** found by `tools/rules.py`, which reads every ayah letter by letter and marks the tajweed rules.

## Before you share it

- The supplied book is marked "All Rights Reserved" and the lessons belong to their publisher. The wording here is new, but the plan of the course follows them, so ask for permission before making the site public.
- The word clips are cut by computer from full recitations. Ask a tajweed teacher to listen through them.
- The sources differ in a few places. Madd muttasil is taught here as 4 or 5 counts, as in the lessons.

## Change or rebuild it

Lessons and quiz questions are in `js/content-1.js`, `content-2.js` and `content-3.js`. Practice questions are in `js/pools.js`. If you change only English words on the screen, just reload the page. If you add Qur'an phrases or change narration, rebuild:

```bash
tools/fetch.sh
```

```bash
python3 tools/build.py audio
```

```bash
python3 tools/build.py voice
```

```bash
python3 tools/build.py data
```

You need Python 3, Node and ffmpeg. The narration also needs `pip install kokoro-onnx soundfile` and the Kokoro model files, given as `KOKORO_MODEL` and `KOKORO_VOICES`.

`tools/preview.py` makes a copy in `.preview/` with the sounds joined into a few files, for hosts that limit the number of files.
