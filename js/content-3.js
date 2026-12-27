/* Chapters 11–15. Helpers (CH, c, W, Q, S, T) come from content-1.js */
CH({
  id: 'c11', title: 'Letter friends', ar: 'أَنْوَاعُ الإِدْغَام', sub: 'When two letters join: twins, housemates and neighbours',
  src: 'Science of Tajweed, Lesson 7 · Review Guide',
  quote: ['Allah loves for the Qur’an to be read just as it was revealed.', 'Hadith quoted in The Science of Tajweed'],
  steps: [
    { t: 'watch', n: 'Twins, housemates, neighbours', s: [
      W('Joining is everywhere', 'You already know idghaam. One letter jumps into the next. You saw it with noon, with meem, and with the laam of al. But other letters do it too! It happens when the first letter is resting, and the second one is moving.', { k: 'steps', i: ['First letter: resting', 'Second letter: moving', 'They become one letter with a shaddah'] }),
      W('Twins', 'First, the twins. The very same letter, twice. One at the end of a word, and one at the start of the next. The tongue does not lift in between. This is mutamaathilayn, two that are the same.', { k: 'merge', a: 'ت', b: 'تَ', o: 'تَّ', en: 'twins: the same letter' }, [c('2:16', 'ربحت تجرتهم', 'ت2'), c('5:61', 'وقد دخلوا', 'د2'), c('2:60', 'اضرب بعصاك', 'ب2')]),
      W('Housemates', 'Next, the housemates. They live at the same address, but have different personalities. Daal and taa. Taa and heavy taa. Thaal and zaa. Thaa and thaal. Baa and meem. This is mutajaanisayn.', { k: 'cards', i: [['د ← ت', 'same address'], ['ت ← ط', 'same address'], ['ذ ← ظ', 'same address'], ['ث ← ذ', 'same address'], ['ب ← م', 'same address']] }, [c('2:256', 'قد تبين', 'ت'), c('4:64', 'اذ ظلموا', 'ظ'), c('11:42', 'اركب معنا', 'م')]),
      W('Neighbours', 'Last, the neighbours. Their addresses are very close, and so are their personalities. Laam and raa. Qaaf and kaaf. Say qul rabbi, and the laam melts away. Qur rabbi! This is mutaqaaribayn.', { k: 'cards', i: [['ل ← ر', 'close by'], ['ق ← ك', 'close by']] }, [c('23:93', 'قل رب', 'ر'), c('4:158', 'بل رفعه', 'ر'), c('77:20', 'نخلقكم', 'ك')]),
      W('All the way in, or half way', 'Sometimes the first letter disappears completely. That is complete idghaam. But sometimes it leaves a bit of itself behind. Listen to ahattu. The bounce of the heavy taa is gone, but its heaviness is still there. That is incomplete idghaam, like a guest who leaves a coat on the chair.', { k: 'vs', a: ['قَد تَّبَيَّنَ', 'complete', 'nothing is left of د'], b: ['أَحَطتُ', 'incomplete', 'ط leaves its heaviness'] }, [c('27:22', 'احطت', 'ط'), c('5:28', 'بسطت', 'ط')]),
    ] },
    { t: 'quiz', n: 'Who are they?', i: [
      Q('ت followed by ت: what are they?', ['Twins (the same letter)', 'Housemates (same address)', 'Neighbours (close addresses)'], 'Look carefully. Are they different at all?', 'The same letter twice is mutamaathilayn: twins.', { c: c('2:16', 'ربحت تجرتهم', 'ت2') }),
      Q('د followed by ت: what are they?', ['Housemates (same address)', 'Twins (the same letter)', 'Neighbours (close addresses)'], 'Both come from the tongue tip and the gums of the top front teeth.', 'د and ت share one makhraj but have different sifaat: mutajaanisayn, housemates.', { c: c('2:256', 'قد تبين', 'ت') }),
      Q('ل followed by ر: what are they?', ['Neighbours (close addresses)', 'Twins (the same letter)', 'Housemates (same address)'], 'Their addresses are next to each other, but not the same.', 'ل and ر are close in place and in personality: mutaqaaribayn, neighbours.', { c: c('23:93', 'قل رب', 'ر') }),
      Q('In this word, something of the ط is left behind. What is it?', ['Its heaviness', 'Its bounce', 'Nothing'], 'The guest left a coat on the chair.', 'The heaviness stays, but the qalqalah bounce goes. That is incomplete idghaam.', { c: c('27:22', 'احطت', 'ط') }),
      Q('How do you know a letter has joined completely?', ['The next letter has a shaddah', 'The letter is bigger', 'There is a tiny meem'], 'Two in one…', 'The first letter has no sukoon drawn on it, and the second wears a shaddah.'),
      Q('For joining to happen, the first letter must be…', ['resting', 'moving', 'heavy'], 'It has to be still to slide into the next one.', 'The first is saakin (resting) and the second is mutaharrik (moving).'),
    ] },
    { t: 'detective', n: 'Qur’an detective: letter friends', pool: 'friends', q: 9 },
    { t: 'surah', n: 'Recite Al-Buruj', s: 85, a: [1, 22] },
    { t: 'match', n: 'Term match', w: [['مُتَمَاثِلَيْن', 'twins: same letter'], ['مُتَجَانِسَيْن', 'housemates: same address'], ['مُتَقَارِبَيْن', 'neighbours: close addresses'], ['كَامِل', 'complete'], ['نَاقِص', 'incomplete'], ['إِدْغَام', 'joining']] },
    { t: 'boss' },
  ],
  bag: [
    { t: 'Go deeper: a tricky pair', p: 'In 77:20, نَخْلُقكُّم, the ق meets a ك. Most readers join completely, so the ق vanishes. Some keep a little of its heaviness. Both are correct, and the complete way is more common.' },
    { t: 'Hidden treasure', p: 'The joining of ب into م, in ٱرْكَب مَّعَنَا, happens only once in the whole Qur’an (11:42). It is Prophet Nuh calling his son: “Come aboard with us!”' },
  ],
});

CH({
  id: 'c12', title: 'Stretching sounds', ar: 'المَدّ ١', sub: 'Madd letters and the natural stretch',
  src: '1C Lesson 11 · Science of Tajweed, Lesson 8 · Review Guide',
  quote: ['The Qur’an is a proof for you or against you.', 'Prophet Muhammad ﷺ (Muslim)'],
  steps: [
    { t: 'watch', n: 'The stretchy letters', s: [
      W('What is a madd?', 'Madd means to stretch. Like pulling a piece of dough, the sound gets longer, but it stays the same sound. If you stretch the wrong letter, or forget to stretch the right one, you can even change the meaning of a word!', { k: 'stretch', ar: 'ـا', n: 2 }),
      W('Three stretchy letters', 'Only three letters can stretch. Alif, after a fathah. Waw with a sukoon, after a dammah. And yaa with a sukoon, after a kasrah. One word in the Quran has all three. Noo hee haa.', { k: 'cards', i: [['ـَا', '“aa”'], ['ـُو', '“oo”'], ['ـِي', '“ee”']] }, [c('11:49', 'نوحيها', 'ا و ي')]),
      W('The vowel must match', 'Look closely. The vowel before must match the letter. Alif loves fathah. Waw loves dammah. Yaa loves kasrah. If waw or yaa is resting after a fathah instead, it is not a madd letter. It is a soft letter, called leen, like in khawf and bayt.', { k: 'vs', a: ['ـُو ـِي', 'madd: the vowel matches'], b: ['ـَوْ ـَيْ', 'leen: fathah before it'] }, [c('106:4', 'خوف', 'و'), c('106:3', 'البيت', 'ي')]),
    ] },
    { t: 'quiz', n: 'Can it stretch?', i: [
      Q('What does madd mean?', ['To stretch', 'To hide', 'To bounce'], 'Think of dough.', 'Madd means to stretch or lengthen a sound.'),
      S('Madd letter, or leen (soft) letter?', { 'Madd': 'ـُو ـِي ـَا', 'Leen': 'ـَوْ ـَيْ' }, 'Does the vowel match the letter?', 'When the vowel matches it is a madd letter. A fathah before a resting و or ي makes it leen.'),
      Q('Which vowel must come before a madd waw?', ['Dammah', 'Fathah', 'Kasrah'], 'Which vowel looks like a tiny waw?', 'Waw matches with dammah: “oo”.'),
      T('Tap the letter that stretches.', c('114:2', 'ملك الناس', ''), 'ا', 'Say it slowly. Where does your voice get longer?', 'The alif in an-naas stretches.'),
    ] },
    { t: 'watch', n: 'Counting the stretch', s: [
      W('Counting with your fingers', 'How long do we stretch? We measure in counts. One count is about as long as closing or opening one finger. The basic stretch is two counts. Not one, not three. Just two.', { k: 'stretch', ar: 'قَا', n: 2 }),
      W('The natural madd', 'When a madd letter has no hamzah and no sukoon after it, it is the natural madd, madd tabee ee. It is called natural because anyone with a good ear does it without thinking. It is always two counts.', { k: 'cards', i: [['قَالَ', '2 counts'], ['يَقُولُ', '2 counts'], ['قِيلَ', '2 counts']] }, [c('87:2', 'فسوى', 'ى'), c('87:10', 'سيذكر من يخشى', 'ى'), c('87:14', 'تزكى', 'ى')]),
      W('Two families of madd', 'There are two families. The original madd is calm, and just two counts. The other family is excited, because something woke it up! Two things can wake up a madd. A hamzah, or a sukoon. We will meet them in the next chapter.', { k: 'tree', r: 'مَدّ', i: [['أَصْلِيّ', 'original', 'nothing after it: 2 counts'], ['فَرْعِيّ', 'awakened', 'a hamzah ء or a sukoon after it']] }),
      W('When you stop on the round taa', 'A small tip. When you stop on a round taa, it turns into a soft haa. Al ghaashiyatu becomes al ghaashiyah. The madd before it stays the same.', { k: 'flip', a: 'ـَةُ', b: '', o: 'ـَهْ', en: 'when you stop' }, [c('88:1', 'حديث الغشية', 'ة')]),
    ] },
    { t: 'stretch', n: 'Stretch for two', i: [[c('87:2', 'فسوى', 'ى'), 2, 'Stretch the “aa”'], [c('109:1', 'الكفرون', 'و'), 2, 'Stretch the “oo” for two counts'], [c('114:1', 'قل اعوذ', 'و'), 2, 'Stretch the “oo”']] },
    { t: 'quiz', n: 'Count it out', i: [
      Q('How many counts is the natural madd?', ['2', '4', '6'], 'Two fingers.', 'The natural madd is always exactly 2 counts.'),
      Q('Which two things “wake up” a madd and make it longer?', ['A hamzah or a sukoon', 'A dot or a circle', 'A fathah or a kasrah'], 'One is a letter that looks like a little hook. The other is a resting mark.', 'A hamzah or a sukoon after a madd letter turns it into a derived madd.'),
      Q('You stop on ٱلْغَـٰشِيَةِ. What does the ة sound like?', ['A soft h', 'A strong t', 'A long aa'], 'Al-ghaashiya…', 'The round taa turns into ه when you stop.', { c: c('88:1', 'حديث الغشية', 'ة') }),
      Q('What is a haraka, a count?', ['About the time to open or close a finger', 'Exactly one second', 'One whole word'], 'It changes with your reading speed.', 'A count is a feeling of time, not a clock second. If you read slowly, it is slower.'),
    ] },
    { t: 'detective', n: 'Qur’an detective: spot the madd', pool: 'madd1', q: 10 },
    { t: 'surah', n: 'Recite Al-A’la', s: 87, a: [1, 19] },
    { t: 'match', n: 'Word match', w: [['جَهْر', 'out loud'], ['يُسْرَى', 'ease'], ['ذِكْرَى', 'reminder'], ['خَيْر', 'better'], ['صُحُف', 'scrolls, scriptures'], ['غُثَاء', 'dry stalks'], ['هَدَى', 'to guide'], ['نَسِيَ', 'to forget']] },
    { t: 'boss' },
  ],
  bag: [
    { t: 'Grammar gem: the ending tells the job', p: 'The last vowel of an Arabic noun tells you its job in the sentence, like a name badge.', x: [['ـُ', 'the doer: “Allah created”'], ['ـَ', 'the one it is done to: “I praised my Lord”'], ['ـِ', 'after words like “in” and “of”']] },
    { t: 'Word-building: Form VII', p: 'Put اِنْـ in front and the thing happens by itself. The names of surahs 82 and 84 come from words like this.', x: [['اِنْفَطَرَ', 'to split open'], ['اِنْشَقَّ', 'to be torn apart'], ['اِنْقَلَبَ', 'to turn over']] },
    { t: 'Story time: the dua for rain', p: 'It had not rained for a long time. During the Friday talk a man asked the Prophet ﷺ to make dua. He raised his hands, and the sky, which had no clouds at all, filled up. It rained for a whole week! The next Friday someone asked him to pray for it to stop, because the roads were flooding. He asked Allah to send the rain around the town, onto the hills and valleys and trees. The people walked home in the sunshine. (Bukhari and Muslim)' },
  ],
});

CH({
  id: 'c13', title: 'Awakened madds', ar: 'المَدّ ٢', sub: 'When a hamzah or a sukoon makes it longer',
  src: '1C Lesson 12 · Science of Tajweed, Lesson 8 · Review Guide',
  quote: ['A believer is never full of hearing good things, until the journey ends in Paradise.', 'Prophet Muhammad ﷺ (al-Tirmidhi)'],
  steps: [
    { t: 'watch', n: 'Woken by a hamzah', s: [
      W('Hamzah wakes the madd', 'Hamzah is a strong letter from the bottom of the throat. Madd is soft and airy. To get from soft to strong, we need more time, like running a few steps before a big jump. So the madd becomes longer.', { k: 'stretch', ar: 'ـَآءَ', n: 4 }),
      W('Same word: madd muttasil', 'If the hamzah is in the same word, it is madd muttasil, the connected madd. It must be stretched for four or five counts. If you stop on that hamzah, you may go up to six.', { k: 'cards', i: [['جَآءَ', 'same word: 4 or 5 counts']] }, [c('86:1', 'والسماء', 'madda_obligatory'), c('110:1', 'جاء', 'madda_obligatory'), c('98:4', 'جاءتهم', 'madda_obligatory')]),
      W('Next word: madd munfasil', 'If the hamzah is waiting at the start of the next word, it is madd munfasil, the separated madd. Stretch it four or five counts too. Some ways of reading make it just two. And if you stop on the first word, there is no hamzah to wake it, so it goes back to two. In yaa ayyuhaa, the yaa is really its own little word.', { k: 'cards', i: [['إِنَّآ أَ', 'next word: 4 or 5 counts']] }, [c('97:1', 'انا انزلنه', 'madda_obligatory'), c('109:1', 'يايها', 'madda_obligatory'), c('104:3', 'ماله اخلده', 'madda_obligatory')]),
      W('Choose one, and stick with it', 'If you pick four counts, use four for all of them. If you pick five, use five for all. Do not mix them up in one reading. It is like clapping to a song. Keep the same beat.', { k: 'steps', i: ['Choose 4 or 5', 'Keep the same number all the way through'] }),
      W('Hamzah first: madd badal', 'What if the hamzah comes before the madd letter? Then it is madd badal, the swapped madd. Long ago there were two hamzahs, and the second one was swapped for a madd letter. It is just two counts.', { k: 'flip', a: 'أَأْ', b: '', o: 'آ', en: 'two hamzahs: the second becomes a madd · 2 counts' }, [c('98:7', 'ءامنوا', 'ا'), c('98:4', 'اوتوا', 'و')]),
    ] },
    { t: 'quiz', n: 'Where is the hamzah?', i: [
      Q('Which madd is this?', ['Muttasil: hamzah in the same word', 'Munfasil: hamzah in the next word', 'Badal: hamzah first'], 'Is the hamzah in this word, or the next one?', 'The hamzah is in the very same word: muttasil, 4 or 5 counts.', { c: c('110:1', 'جاء', 'madda_obligatory') }),
      Q('Which madd is this?', ['Munfasil: hamzah in the next word', 'Muttasil: hamzah in the same word', 'Badal: hamzah first'], 'Find where one word ends and the next begins.', 'The madd ends the first word, and the hamzah starts the second: munfasil.', { c: c('97:1', 'انا انزلنه', 'madda_obligatory') }),
      Q('Which madd is this?', ['Badal: hamzah first, 2 counts', 'Muttasil: 4 or 5 counts', 'Natural: no hamzah'], 'Which comes first, the hamzah or the madd letter?', 'The hamzah comes before the madd letter, so it is badal: 2 counts.', { c: c('98:7', 'ءامنوا', 'ا') }),
      Q('In munfasil, you stop on the first word. How long is the madd now?', ['2 counts', '6 counts', '5 counts'], 'If you stop, the hamzah never arrives!', 'No hamzah means nothing wakes it up, so it is a natural 2 counts.'),
    ] },
    { t: 'watch', n: 'Woken by a sukoon', s: [
      W('A sukoon at the stop', 'When you stop at the end of an ayah, the last letter becomes resting. If there is a madd letter just before it, the madd wakes up. You may stretch it two, four or six counts. This is madd aarid lis sukoon. Aarid means visiting. The sukoon only visits when you stop.', { k: 'stretch', ar: 'ـِينْ', n: 4 }, [c('1:2', 'العلمين', 'ي'), c('1:5', 'نستعين', 'ي'), c('107:1', 'بالدين', 'ي')]),
      W('Soft letters at the stop', 'The same thing happens to the soft leen letters, when you stop. Quraysh. Khawf. Two, four or six counts. And again, pick one length and keep it.', { k: 'cards', i: [['قُرَيْشْ', 'when you stop: 2, 4 or 6'], ['خَوْفْ', 'when you stop: 2, 4 or 6']] }, [c('106:1', 'لايلف قريش', 'ي2'), c('106:4', 'من خوف', 'و')]),
      W('A sukoon that lives there: madd laazim', 'Sometimes the sukoon is not a visitor. It lives there, inside the word, all the time. Then the madd must be six counts. Always! It is madd laazim, the necessary madd. If a shaddah follows, it is heavy. If a plain sukoon follows, it is light.', { k: 'stretch', ar: 'ـَآلِّ', n: 6 }, [c('1:7', 'الضالين', 'madda_necessary'), c('69:1', 'الحاقة', 'madda_necessary'), c('10:91', 'ءالـن', 'madda_necessary')]),
    ] },
    { t: 'watch', n: 'The mystery letters', s: [
      W('Letters at the start of surahs', 'Twenty nine surahs begin with separate letters, like alif laam meem. We read each one by its name. Fourteen letters are used this way. How long do we stretch them?', { k: 'big', ar: 'الٓمٓ', en: 'alif · laam · meem' }, [c('2:1', '', 'madda_necessary')]),
      W('No stretch, two counts, six counts', 'Alif has no madd at all. Five letters get two counts. Haa, yaa, taa, haa, raa. Seven letters get six counts. Noon, qaaf, saad, seen, laam, kaaf and meem. And the letter ayn may be four or six.', { k: 'levels', i: [['ا', 'no stretch'], ['ح ي ط ه ر', '2 counts'], ['ع', '4 or 6 counts'], ['ن ق ص س ل ك م', '6 counts']] }, [c('19:1', '', 'madda_necessary'), c('20:1', '', ''), c('36:1', '', 'madda_necessary')]),
    ] },
    { t: 'quiz', n: 'How long?', i: [
      Q('How many counts is madd laazim?', ['Always 6', '2, 4 or 6', '4 or 5'], 'It is necessary. No choice!', 'Laazim means necessary. It is always 6 counts.', { c: c('1:7', 'الضالين', 'madda_necessary') }),
      Q('You stop at the end of this ayah. How long may the last madd be?', ['2, 4 or 6 counts', 'Only 6 counts', 'Only 2 counts'], 'The sukoon is just visiting, so you get a choice.', 'Madd ‘aarid lis-sukoon gives you a choice of 2, 4 or 6.', { c: c('1:5', 'نستعين', 'ي') }),
      S('How long are these surah-opening letters?', { 'No stretch': 'ا', '2 counts': 'ح ي ط', '6 counts': 'ق ص م' }, 'Say the letter’s name. Does it end in “aa”, or does it have three sounds?', 'Alif: none. ح ي ط ه ر: two. ن ق ص س ل ك م: six.'),
      Q('What does “‘aarid” tell you about the sukoon?', ['It is only visiting, because you stopped', 'It lives in the word all the time', 'It is a mistake'], 'Visitor or resident?', 'If you keep reading instead of stopping, the sukoon is gone and the madd is a natural 2 counts.'),
      Q('Order from shortest to longest. Which is right?', ['Natural, muttasil, laazim', 'Laazim, natural, muttasil', 'Muttasil, natural, laazim'], '2, then 4 or 5, then 6.', 'Natural is 2, muttasil is 4 or 5, laazim is 6.'),
    ] },
    { t: 'stretch', n: 'Feel the difference', i: [[c('87:2', 'فسوى', 'ى'), 2, 'Natural madd'], [c('110:1', 'جاء', 'madda_obligatory'), 4, 'Madd muttasil'], [c('1:7', 'الضالين', 'madda_necessary'), 6, 'Madd laazim']] },
    { t: 'detective', n: 'Qur’an detective: name that madd', pool: 'madd2', q: 14 },
    { t: 'surah', n: 'Recite At-Tariq', s: 86, a: [1, 17] },
    { t: 'match', n: 'Word match', w: [['نَجْم', 'star'], ['حَافِظ', 'guardian'], ['مَاء', 'water'], ['قَادِر', 'able'], ['سَرَائِر', 'secrets'], ['قُوَّة', 'strength'], ['نَاصِر', 'helper'], ['كَيْد', 'plot'], ['رُوَيْدًا', 'slowly, for a while']] },
    { t: 'boss' },
  ],
  bag: [
    { t: 'Grammar gem: saying “is not”', p: 'Arabic can say “is not” with مَا or لَيْسَ. A small بِـ on the next word makes the “not” even stronger, as in وَمَا هُوَ بِٱلْهَزْلِ: “and it is not a joke” (86:14).', x: [['مَا هُوَ بِـ…', 'he is not…'], ['لَيْسَ بِـ…', 'he is not…']] },
    { t: 'Word-building: ten tins for the same mix', p: 'You have met many verb patterns. Arabic has ten common ones. Each pattern adds a flavour to the root.', x: [['فَعَلَ', '1 · basic'], ['فَعَّلَ', '2 · make it happen'], ['فَاعَلَ', '3 · with someone'], ['أَفْعَلَ', '4 · cause it'], ['تَفَعَّلَ', '5 · to yourself'], ['تَفَاعَلَ', '6 · each other'], ['اِنْفَعَلَ', '7 · happens by itself'], ['اِفْتَعَلَ', '8 · for yourself'], ['اِفْعَلَّ', '9 · colours'], ['اِسْتَفْعَلَ', '10 · to seek it']] },
    { t: 'Story time: the desert man’s questions', p: 'A man from the desert came to the Prophet ﷺ and asked, “Who raised the sky? Who spread the earth? Who set up the mountains?” Each time the answer was “Allah.” Then he asked about the five prayers, zakah, fasting and hajj. When he had heard the answers he promised to do them, not more and not less. The Prophet ﷺ said that if he was truthful, he would enter Paradise. (Muslim)' },
  ],
});

CH({
  id: 'c14', title: 'Special madds', ar: 'المُدُودُ الخَاصَّة', sub: 'Five rare stretches for explorers',
  src: 'Science of Tajweed, Lesson 8 (Exceptional madds) · Review Guide',
  quote: ['The most honourable of my Ummah are the holders of the Qur’an.', 'Hadith quoted in The Science of Tajweed'],
  steps: [
    { t: 'watch', n: 'Two that appear when you stop', s: [
      W('Madd iwad: a swap', 'Iwad means instead of. When you stop on a tanween with two fathahs, you do not say an. You say a long aa instead, for two counts. Dabhan becomes dabhaa. Remember: the round taa does not do this. It turns into haa.', { k: 'flip', a: 'ـً', b: '', o: 'ـَا', en: 'when you stop · 2 counts' }, [c('100:1', 'ضبحا', 'ا'), c('78:13', 'سراجا وهاجا', 'ا'), c('110:3', 'توابا', 'ا')]),
      W('Madd leen: the soft stretch', 'You met this one already. Stop after a soft waw or yaa, and stretch two, four or six counts.', { k: 'stretch', ar: 'ـَيْتْ', n: 4 }, [c('106:3', 'هذا البيت', 'ي'), c('106:4', 'خوف', 'و')]),
    ] },
    { t: 'watch', n: 'Two that need care', s: [
      W('Madd tamkeen: hold the yaas apart', 'Sometimes a strong yaa with a shaddah and a kasrah is followed by a madd yaa. Tamkeen means to hold firmly. Say both yaas clearly, so that one does not swallow the other. Two counts. An nabiyyeen.', { k: 'cards', i: [['ـِيِّي', 'say both · 2 counts']] }, [c('4:86', 'حييتم', 'ي'), c('2:61', 'النبين', 'ي')]),
      W('Madd silah: the invisible letter', 'The little haa at the end of a word often means his, or him. If the letters on both sides have vowels, you join them with a tiny waw or a tiny yaa. You read it, even though it is small. Silah means connection. It is two counts.', { k: 'chain', i: ['Letter with a vowel', 'هُ or هِ', 'tiny و or ي', 'Letter with a vowel'] }, [c('84:15', 'ربه كان', 'ه')]),
      W('Big silah, small silah', 'And if a hamzah comes after the little letter? It wakes up, just like munfasil! That is the greater silah, four or five counts. Without a hamzah, it is the smaller silah, just two counts. And when you stop on the haa, the silah disappears.', { k: 'vs', a: ['مَالَهُۥٓ أَ', 'greater silah', 'hamzah after: 4 or 5'], b: ['رَبَّهُۥ كَا', 'smaller silah', 'no hamzah: 2'] }, [c('104:3', 'ماله اخلده', 'madda_obligatory'), c('84:15', 'ربه كان', 'ه')]),
    ] },
    { t: 'watch', n: 'The rarest one', s: [
      W('Madd farq: a question or a fact?', 'Farq means difference. This madd shows the difference between a question and a fact. Aallaahu, with a long stretch, means, is it Allah? It is six counts, and it is found in only six places in the whole Quran.', { k: 'vs', a: ['ءَآللَّهُ', 'a question', '6 counts'], b: ['ٱللَّهُ', 'a fact', 'no extra madd'] }, [c('10:59', 'قل ءالله', 'madda_necessary'), c('6:143', 'ءالذكرين', 'madda_necessary'), c('10:91', 'ءالـن', 'madda_necessary')]),
      W('A treasure map of six', 'Here is your treasure map. Two are in Surah Yunus and Surah An Naml, with the name of Allah. Two are in Surah Al Anaam. And two are in Surah Yunus, with the word aal aan, meaning, is it now?', { k: 'cards', i: [['ءَآللَّهُ', '10:59 and 27:59'], ['ءَآلذَّكَرَيْنِ', '6:143 and 6:144'], ['ءَآلْـَٔـٰنَ', '10:51 and 10:91']] }),
    ] },
    { t: 'quiz', n: 'Treasure check', i: [
      Q('You stop on this word. What do you say?', ['dabhaa, with 2 counts', 'dabhan', 'dabh'], 'Swap the “an” for…', 'Madd ‘iwad: the tanween becomes a 2-count “aa” when you stop.', { c: c('100:1', 'ضبحا', 'ا') }),
      Q('What wakes up the greater silah?', ['A hamzah after the little haa', 'A shaddah', 'A full stop'], 'Same thing that wakes munfasil.', 'A hamzah after it makes it long: 4 or 5 counts.', { c: c('104:3', 'ماله اخلده', 'madda_obligatory') }),
      Q('How many places in the Qur’an have madd farq?', ['6', '29', '114'], 'It is the rarest one.', 'Only six: twice آللَّهُ, twice آلذَّكَرَيْنِ, twice آلْـٰٔنَ.'),
      Q('What is the job of madd farq?', ['To show a question, not a fact', 'To make the ayah longer', 'To show you must stop'], 'Farq means difference.', 'It shows the difference between asking and telling.'),
      Q('What must you be careful about in madd tamkeen?', ['Say both yaas clearly', 'Never say the yaa', 'Turn yaa into waw'], 'Hold them firmly apart.', 'Tamkeen means holding firmly, so that one yaa does not swallow the other.', { c: c('4:86', 'حييتم', 'ي') }),
    ] },
    { t: 'detective', n: 'Qur’an detective: special madds', pool: 'madd3', q: 10 },
    { t: 'surah', n: 'Recite Al-Humazah', s: 104, a: [1, 9] },
    { t: 'match', n: 'Term match', w: [['عِوَض', 'instead of'], ['لِين', 'softness'], ['تَمْكِين', 'holding firmly'], ['صِلَة', 'connection'], ['فَرْق', 'difference'], ['لَازِم', 'necessary']] },
    { t: 'boss' },
  ],
  bag: [
    { t: 'What comes after this?', p: 'Your book saves some topics for a later level: the seven alifs, the tiny breathless pause (sakt), and two special ways of ending a word with the lips (ishmaam and rawm). Ask your teacher about them when you are ready.' },
  ],
});

CH({
  id: 'c15', title: 'Sunrise: the grand review', ar: 'المُرَاجَعَة', sub: 'Everything together, then your certificate',
  src: 'Tajweed Review Guide · every earlier chapter',
  quote: ['Recite the Qur’an with measured recitation.', 'Qur’an 73:4'],
  steps: [
    { t: 'watch', n: 'The whole map', s: [
      W('Look how far you have come', 'Look behind you, explorer. Fourteen lanterns are shining! One more, and the sun comes up. Let us fly over everything you know.', { k: 'steps', i: ['Addresses and personalities', 'Heavy and light', 'Noon, meem and joining', 'Madd'] }),
      W('Three questions for any letter', 'When you meet a letter, ask three questions. Where does it live? What is its personality? And who is its neighbour? With those three questions, you can work out almost any rule.', { k: 'steps', i: ['Where does it live? (makhraj)', 'What is its personality? (sifah)', 'Who comes next? (the rules)'] }),
      W('Noon and meem side by side', 'Noon saakinah has four choices. Clear, join, flip and hide. Meem saakinah has three. Hide, join, and clear. And with a shaddah, both of them hum for two counts.', { k: 'vs', a: ['نْ', 'clear · join · flip · hide', '4 rules'], b: ['مْ', 'hide · join · clear', '3 rules'] }, [c('106:4', 'اطعمهم من جوع وءامنهم من خوف', 'م ن')]),
      W('The madd ladder', 'And here is the ladder of stretches. Natural, two counts. Muttasil and munfasil, four or five. Visiting sukoon, two, four or six. Laazim, always six.', { k: 'levels', i: [['طَبِيعِيّ', '2 counts'], ['مُتَّصِل · مُنْفَصِل', '4 or 5 counts'], ['عَارِض', '2, 4 or 6 counts'], ['لَازِم', '6 counts']] }, [c('1:7', 'ولا الضالين', 'madda_necessary')]),
    ] },
    { t: 'detective', n: 'Mix 1: letters', pool: 'mixA', q: 12 },
    { t: 'detective', n: 'Mix 2: noon, meem and friends', pool: 'mixB', q: 12 },
    { t: 'detective', n: 'Mix 3: madd', pool: 'mixC', q: 10 },
    { t: 'surah', n: 'Al-Fatihah, with everything you know', s: 1, a: [1, 7] },
    { t: 'boss', n: 'The final challenge', q: 20, pass: 15 },
  ],
  bag: [],
});
