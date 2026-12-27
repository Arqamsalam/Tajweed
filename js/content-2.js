/* Chapters 6–10. Helpers (CH, c, W, Q, S, T) come from content-1.js */
CH({
  id: 'c6', title: 'Raa and laam: heavy or light?', ar: 'أَحْكَامُ الرَّاء وَاللَّام', sub: 'Two shape-shifting letters and how to read them',
  src: '1C Lesson 6 · Science of Tajweed, Lessons 3 and 4 · Review Guide',
  quote: ['Take on good deeds that you are able to keep doing.', 'Prophet Muhammad ﷺ (Bukhari)'],
  steps: [
    { t: 'watch', n: 'The laam of “Allah”', s: [
      W('Laam is light. Almost always.', 'The letter laam is light, like a feather, in every word but one. That one special word is the name of Allah. In that name, the laam can become heavy and grand.', { k: 'big', ar: 'ٱللَّه', en: 'the only word with a heavy laam' }),
      W('Look at the vowel before', 'To know which, look at the vowel just before the name. If it is a fathah or a dammah, the laam is heavy. Your mouth is already wide or round, so the big sound fits.', { k: 'cards', i: [['ـَ ٱللَّه', 'fathah before: heavy'], ['ـُ ٱللَّه', 'dammah before: heavy']] }, [c('112:1', 'هو الله', 'ل2'), c('19:30', 'عبد الله', 'ل')]),
      W('Kasrah makes it light', 'If the vowel before is a kasrah, the laam is light. Your jaw is already low, so the sound stays thin. You say this one every single day. Bismillah!', { k: 'cards', i: [['ـِ ٱللَّه', 'kasrah before: light']] }, [c('1:1', 'بسم الله', 'ل'), c('110:2', 'دين الله', 'ل')]),
      W('What if a resting letter is in the way?', 'Sometimes a resting letter stands between them. Then peek over its shoulder, one step further back. In ilallaah, the vowel you hear is a, so it is heavy. In fillaah, the vowel is i, so it is light. By the way, the laam in ila itself is still light!', { k: 'cards', i: [['إِلَى ٱللَّهِ', '“a” before: heavy'], ['فِى ٱللَّهِ', '“i” before: light']] }, [c('*', 'الى الله', 'ل3'), c('*', 'فى الله', 'ل')]),
    ] },
    { t: 'quiz', n: 'Grand laam or light laam?', i: [
      Q('Is the laam in “Allah” heavy or light here?', ['Light', 'Heavy'], 'What is the vowel on the م?', 'بِسْمِ ends with a kasrah, so the laam is light.', { c: c('1:1', 'بسم الله', 'ل') }),
      Q('Is the laam in “Allah” heavy or light here?', ['Heavy', 'Light'], 'What is the vowel on the و?', 'هُوَ ends with a fathah, so the laam is heavy.', { c: c('112:1', 'هو الله', 'ل2') }),
      Q('Is the laam in “al-hamdu” heavy?', ['No, it is light', 'Yes, it is heavy'], 'Is this word the name of Allah?', 'Laam is only ever heavy in the name “Allah”. Everywhere else it is light.', { c: c('1:2', 'الحمد', 'ل') }),
      Q('Heavy or light? A resting letter is in the way, so look one step back.', ['Light: the vowel is “i”', 'Heavy: the vowel is “a”'], 'Fee… which vowel do you hear?', 'In فِى the vowel is a kasrah, so the laam is light.', { c: c('*', 'فى الله', 'ل') }),
    ] },
    { t: 'detective', n: 'Qur’an detective: the name of Allah', pool: 'laam', q: 8 },
    { t: 'watch', n: 'When raa is heavy', s: [
      W('Raa has two outfits', 'Raa has two outfits. A heavy winter coat, and a light summer shirt. If raa carries a vowel, it is easy. If raa is resting, look at its neighbours.', { k: 'vs', a: ['رَ رُ', 'winter coat: heavy'], b: ['رِ', 'summer shirt: light'] }),
      W('Fathah or dammah: heavy', 'Case one. If raa has a fathah or a dammah, it wears the heavy coat. Rabb. Ruhamaa.', { k: 'cards', i: [['رَ', 'heavy'], ['رُ', 'heavy']] }, [c('114:1', 'برب', 'ر'), c('48:29', 'رحماء', 'ر')]),
      W('Resting after fathah or dammah: heavy', 'Case two. If raa is resting, look back one letter. If you see a fathah or a dammah there, raa is heavy.', { k: 'cards', i: [['ـَرْ', 'heavy'], ['ـُرْ', 'heavy']] }, [c('78:27', 'يرجون', 'ر'), c('18:73', 'ترهقنى', 'ر')]),
      W('A heavy friend next door', 'Case three. A resting raa after a kasrah is normally light. But if a heavy letter comes right after it, in the same word, raa puts on the coat to match its friend. Like mirsaad, where the next letter is saad.', { k: 'cards', i: [['ـِرْ + ص', 'the next letter is heavy, so raa is heavy']] }, [c('78:21', 'مرصادا', 'ر'), c('9:122', 'فرقة', 'ر')]),
      W('A helper kasrah does not count', 'Case four. Sometimes a kasrah is only a helper, borrowed to join two words together, or to start a verb. It is not a real part of the word. So raa ignores it, and stays heavy.', { k: 'cards', i: [['ٱرْجِعِى', 'helper kasrah: heavy']] }, [c('89:28', 'ارجعى', 'ر'), c('21:28', 'لمن ارتضى', 'ر')]),
      W('Stopping on raa: look two back', 'Case five. When you stop on raa and the letter before it is resting too, look two letters back. A fathah or dammah there means heavy. Al asr. Khusr. Al fajr.', { k: 'cards', i: [['ـَـْرْ', 'heavy'], ['ـُـْرْ', 'heavy']] }, [c('103:1', 'والعصر', 'ر'), c('103:2', 'خسر', 'ر'), c('89:1', 'والفجر', 'ر')]),
    ] },
    { t: 'watch', n: 'When raa is light', s: [
      W('Raa with a kasrah', 'Now the summer shirt. Case one. If raa itself has a kasrah, it is light. Rizq. Rijaal. Easy!', { k: 'cards', i: [['رِ', 'light']] }, [c('51:57', 'رزق', 'ر'), c('72:6', 'رجال', 'ر')]),
      W('Resting after a real kasrah', 'Case two. If raa is resting after a real kasrah in the same word, and no heavy letter follows in that word, it is light. Like Firawn.', { k: 'cards', i: [['ـِرْ', 'light']] }, [c('89:10', 'وفرعون', 'ر'), c('110:3', 'واستغفره', 'ر')]),
      W('Stopping after a resting yaa', 'Case three. If you stop on raa, and the letter before it is a resting yaa, raa is always light. Khayr. Qadeer. Yaa makes everything softer.', { k: 'cards', i: [['ـيْرْ', 'light']] }, [c('67:1', 'قدير', 'ر'), c('100:11', 'لخبير', 'ر')]),
      W('Stopping: look two back', 'Case four. You stop on raa, the letter before it is resting and light, and two back there is a kasrah. Then raa is light. Like hijr.', { k: 'cards', i: [['ـِـْرْ', 'light']] }, [c('89:5', 'حجر', 'ر'), c('38:1', 'الذكر', 'ر')]),
      W('Sometimes both are fine', 'In a few special words, both ways are correct, or the scholars prefer one. Firq, misr, and al qitr are examples. In misr, heavy is preferred. In al qitr, light is preferred. And in one word, majraahaa, the raa is light and tilted, almost like ray.', { k: 'cards', i: [['فِرْقٍ', '26:63 · both, most prefer light'], ['مِصْرَ', '12:21 · both when stopping, heavy preferred'], ['ٱلْقِطْرِ', '34:12 · both when stopping, light preferred'], ['مَجْرٜىٰهَا', '11:41 · light, tilted (imaalah)']] }, [c('11:41', 'مجرىها', 'ر')]),
    ] },
    { t: 'quiz', n: 'Dress the raa', i: [
      S('Which outfit?', { 'Heavy coat': 'رَ رُ ـَرْ ـُرْ', 'Light shirt': 'رِ ـِرْ' }, 'Fathah and dammah are heavy. Kasrah is light.', 'Fathah and dammah make raa heavy. A kasrah makes it light.'),
      Q('There is a kasrah before this resting raa. So why is it heavy?', ['A heavy letter comes after it in the same word', 'It has a fathah', 'You are stopping on it'], 'Look at the letter after ر.', 'ص is a heavy letter, right after the raa, in the same word. So raa matches it.', { c: c('78:21', 'مرصادا', 'ر') }),
      Q('You stop here. Heavy or light?', ['Light: resting yaa before it', 'Heavy'], 'Which letter is just before the ر?', 'A resting yaa before raa makes it light when you stop.', { c: c('67:1', 'قدير', 'ر') }),
      Q('You stop here. Heavy or light?', ['Heavy: a fathah two letters back', 'Light'], 'Skip over the resting ص. What is the vowel on the ع?', 'عَصْر: the ص rests, and the ع has a fathah. So raa is heavy.', { c: c('103:1', 'والعصر', 'ر') }),
      Q('What is a “helper” kasrah?', ['A borrowed kasrah that is not part of the word', 'A kasrah on a heavy letter', 'A very long kasrah'], 'It only helps you to start or join.', 'It is borrowed to join words or start a verb. Raa does not listen to it, so it stays heavy.'),
      Q('In أَنذِرْ قَوْمَكَ (71:1) a heavy ق comes after the raa. Is the raa heavy?', ['No, the ق is in the next word, so raa stays light', 'Yes, ق makes it heavy'], 'Are they in the same word?', 'The heavy friend only counts inside the same word.', { c: c('71:1', 'انذر قومك', 'ر') }),
    ] },
    { t: 'detective', n: 'Qur’an detective: raa', pool: 'raa', q: 12 },
    { t: 'surah', n: 'Recite Al-Fajr, 1–14', s: 89, a: [1, 14] },
    { t: 'match', n: 'Word match', w: [['قَسَم', 'oath'], ['عِمَاد', 'pillar'], ['مِثْل', 'similar thing'], ['صَخْر', 'rock'], ['الوَادِي', 'valley'], ['أَوْتَاد', 'pegs, stakes'], ['فَسَاد', 'corruption'], ['سَوْط', 'whip'], ['صَوْت', 'voice']] },
    { t: 'boss' },
  ],
  bag: [
    { t: 'Grammar gem: “the one who”', p: 'These words join two ideas, like glue. ٱلَّذِينَ جَابُوا ٱلصَّخْرَ means “those who carved the rocks”.', x: [['الَّذِي', 'the one who (he)'], ['الَّتِي', 'the one who (she)'], ['الَّذِينَ', 'those who'], ['مَنْ', 'whoever'], ['مَا', 'whatever']] },
    { t: 'Word-building: Form III', p: 'Add an alif after the first root letter and you get “doing it with someone”. تُجَادِلُكَ (58:1) is about a woman who argued her case with the Prophet ﷺ, and Allah heard her.', x: [['جَادَلَ', 'to argue with'], ['خَاطَبَ', 'to talk to'], ['سَابَقَ', 'to race with']] },
    { t: 'Story time: wudu washes sins away', p: 'The Prophet ﷺ said that when a believer makes wudu and washes the face, the wrong things the eyes looked at fall away with the water. When washing the hands, the wrong things the hands did fall away. When washing the feet, the wrong places the feet walked to fall away, until the person comes out clean. (Muslim)', x: [['تَوَضَّأَ', 'to make wudu'], ['غَسَلَ', 'to wash'], ['قَطْر', 'drops'], ['وَجْه', 'face']] },
  ],
});

CH({
  id: 'c7', title: 'The humming letters', ar: 'النُّون وَالمِيم المُشَدَّدَتَان', sub: 'Noon and meem with a shaddah',
  src: '1C Lesson 7 · Science of Tajweed, Lesson 5 (note on shaddah) · Review Guide',
  quote: ['Repenting from sins is a must. But leaving sins is even more of a must.', 'Imam Ali (may Allah be pleased with him)'],
  steps: [
    { t: 'watch', n: 'Meet ghunnah', s: [
      W('The bee in your nose', 'Close your mouth and hum. Mmmm. Now pinch your nose. The sound stops! That hum is called ghunnah, and it comes out of your nose. Two letters always have it. Noon and meem.', { k: 'mouth', on: ['nose'], i: [['ن', 'noon'], ['م', 'meem']] }),
      W('How long is a count?', 'We measure sounds in counts. One count is the time it takes to say one short vowel, or to open one finger. A long ghunnah lasts two counts. If you read slowly, the counts are slow. If you read quickly, they are quick.', { k: 'stretch', ar: 'ـنَّ', n: 2 }),
      W('Shaddah makes it hum', 'A shaddah means two letters squeezed into one. So when noon or meem wears a shaddah, stay on it and hum for about two counts. Inna. Thumma. Do not rush past!', { k: 'merge', a: 'نْ', b: 'نَ', o: 'نَّ', en: 'hum for 2 counts' }, [c('108:1', 'انا', 'ghunnah'), c('102:4', 'ثم', 'ghunnah')]),
      W('Three places to find it', 'You will find it inside one word, as in jannah. You will find it after al, as in an naas, because noon is a sun letter. And you will find it where two words meet, as in khalaqakum min nafs.', { k: 'steps', i: ['Inside one word', 'After “al”, with noon', 'Where two words meet'] }, [c('98:8', 'جنت', 'ghunnah'), c('114:1', 'الناس', 'ghunnah'), c('4:1', 'خلقكم من نفس', 'idgham_shafawi idgham_ghunnah')]),
      W('Only noon and meem', 'Other letters can wear a shaddah too, like baa or laam. Press on them, but do not hum. Only noon and meem get the two count hum. And this is the strongest hum of all.', { k: 'vs', a: ['نَّ مَّ', 'hum for 2 counts'], b: ['بَّ لَّ', 'press, but no hum'] }),
    ] },
    { t: 'quiz', n: 'Hum or no hum?', i: [
      Q('Where does ghunnah come from?', ['The nose', 'The throat', 'The lips'], 'Pinch it and the sound stops!', 'Ghunnah is a hum from the nose (al-khayshoom).'),
      Q('How long do you hum on a noon with a shaddah?', ['About 2 counts', '6 counts', 'No time at all'], 'Open two fingers, one after the other.', 'About two counts: two short vowels long.'),
      S('Which ones hum?', { 'Hum': 'نَّ مَّ', 'No hum': 'بَّ لَّ سَّ' }, 'Only two letters live partly in the nose.', 'Only noon and meem hum.'),
      T('Tap the letter you hum on.', c('102:4', 'ثم', ''), 'م', 'Find the noon or meem with a shaddah.', 'The م has a shaddah: hum for two counts.'),
      T('Tap the letter you hum on.', c('114:6', 'الجنة', ''), 'ن', 'Find the noon or meem with a shaddah.', 'The ن has a shaddah: al-jannnah.'),
      Q('Why does the noon in this word have a shaddah?', ['ن is a sun letter, so the laam melted into it', 'It is the last letter', 'It has a tanween'], 'Think of chapter 3!', 'ن is a sun letter. The laam of “al” melts into it, giving a shaddah and a hum.', { c: c('114:1', 'الناس', 'ghunnah') }),
    ] },
    { t: 'stretch', n: 'Hold the hum', i: [[c('108:1', 'انا', 'ghunnah'), 2, 'Hold the noon'], [c('102:4', 'ثم', 'ghunnah'), 2, 'Hold the meem'], [c('114:6', 'الجنة والناس', 'ghunnah'), 2, 'Hold the noon']] },
    { t: 'detective', n: 'Qur’an detective: hum or no hum', pool: 'ghunnah', q: 10 },
    { t: 'surah', n: 'Recite Al-Fajr, 15–21', s: 89, a: [15, 21] },
    { t: 'match', n: 'Word match', w: [['اِبْتِلَاء', 'test'], ['فَم', 'mouth'], ['حَسَنَة', 'good deed'], ['تُرَاث', 'inheritance'], ['أَكْرَمَ', 'to honour'], ['لِقَاء', 'meeting'], ['شَهْوَة', 'desire'], ['جَزَاء', 'reward']] },
    { t: 'boss' },
  ],
  bag: [
    { t: 'Grammar gem: the bodyguard noon', p: 'أَكْرَمَنِ means “He honoured me”. The “me” is just a little yaa. A noon stands in front of it, like a bodyguard, to protect the end of the verb. In the Qur’an the yaa is often dropped, and only the bodyguard’s kasrah is left!', x: [['أَكْرَمَنِ', 'He honoured me (89:15)'], ['أَهَانَنِ', 'He humiliated me (89:16)'], ['دَعَانِ', 'he calls Me (2:186)']] },
    { t: 'Word-building: Form VIII', p: 'Put an alif in front and slip a ت in after the first root letter. It often means doing something for yourself.', x: [['اِبْتَلَى', 'to test'], ['اِسْتَمَعَ', 'to listen'], ['اِتَّبَعَ', 'to follow'], ['اِتَّخَذَ', 'to take for yourself']] },
    { t: 'Story time: the gift of fasting', p: 'Every good deed is multiplied from ten to seven hundred times. But Allah says fasting is special: “It is for Me, and I reward it.” A fasting person has two happy moments: one when breaking the fast, and one when meeting Allah. Fasting is a shield. If someone is rude to you, say: “I am fasting.” (Bukhari and Muslim)' },
  ],
});

CH({
  id: 'c8', title: 'Meem saakinah', ar: 'المِيمُ السَّاكِنَة', sub: 'Three things a resting meem can do',
  src: '1C Lesson 8 · Science of Tajweed, Lesson 5 · Review Guide',
  quote: ['Knowledge is not what is memorised. Knowledge is what benefits.', 'Imam al-Shafi’i'],
  steps: [
    { t: 'watch', n: 'Hide, or join', s: [
      W('A resting meem looks at its neighbour', 'Meem saakinah is a meem with a sukoon. It is resting. Before you read it, peek at the very next letter. That neighbour decides what meem does. There are three choices. They are all called shafawi, which means from the lips.', { k: 'tree', r: 'مْ', i: [['ب', 'hide', 'Ikhfaa shafawi'], ['م', 'join', 'Idghaam shafawi'], ['26 others', 'clear', 'Izhaar shafawi']] }),
      W('Before ب: hide it', 'If the next letter is baa, hide the meem. This is ikhfaa shafawi. Let your lips touch gently, like holding a butterfly, and hum through your nose. Do not squeeze!', { k: 'hide', a: 'م', b: 'بِ', en: 'lips touch softly + hum' }, [c('105:4', 'ترميهم بحجارة', 'ikhafa_shafawi'), c('*', 'وما هم بمؤمنين', 'ikhafa_shafawi')]),
      W('Before م: join them', 'If the next letter is another meem, the two join hands and become one strong meem, with a shaddah. This is idghaam shafawi. Hum for two counts. This hum is even stronger.', { k: 'merge', a: 'مْ', b: 'مَا', o: 'مَّا', en: 'one strong meem + hum' }, [c('106:4', 'اطعمهم من جوع', 'idgham_shafawi'), c('*', 'لكم ما', 'idgham_shafawi')]),
      W('Clues on the page', 'The page helps you. When meem hides or joins, its sukoon is taken away. If it joins, the next meem also wears a shaddah. If the meem should be clear, you will see its sukoon sitting on top.', { k: 'cards', i: [['هُم بِـ', 'no sukoon: hide'], ['لَهُم مَّـ', 'no sukoon + shaddah: join'], ['هُمْ فِـ', 'sukoon: clear']] }),
    ] },
    { t: 'quiz', n: 'Hide or join?', i: [
      Q('A resting meem is followed by ب. What do you do?', ['Hide it softly and hum', 'Say it clearly with no hum', 'Skip it'], 'Butterfly lips!', 'Meem before ب is ikhfaa shafawi: a soft touch of the lips, with ghunnah.', { c: c('105:4', 'ترميهم بحجارة', 'ikhafa_shafawi') }),
      Q('A resting meem is followed by م. What happens?', ['They join into one strong meem and hum', 'You say meem twice', 'Meem becomes noon'], 'مْ + مَ = ?', 'They join into مَّ with a hum of two counts: idghaam shafawi.', { c: c('106:4', 'اطعمهم من', 'idgham_shafawi') }),
      Q('What does “shafawi” mean?', ['From the lips', 'From the nose', 'From the throat'], 'Where is meem made?', 'Shafah means lip. Meem is a lip letter, so these are the “lip rules”.'),
      Q('You see a meem at the end of a word with no sukoon drawn on it. What is the page telling you?', ['Meem will hide or join', 'Meem must be clear', 'It is a printing mistake'], 'The sukoon is there only when meem is clear.', 'When the sukoon is missing, meem hides (before ب) or joins (before م).'),
    ] },
    { t: 'watch', n: 'Keep it clear', s: [
      W('Everyone else: clear', 'If the next letter is anything except baa or meem, say the meem clearly. This is izhaar shafawi. Press your lips together, let go, and move on. No extra humming.', { k: 'clear', a: 'مْ', b: 'فِ', en: 'press the lips, no extra hum' }, [c('109:6', 'لكم دينكم', 'م'), c('105:5', 'فجعلهم كعصف', 'م'), c('105:3', 'عليهم طيرا', 'م')]),
      W('Watch out for و and ف', 'Here is a trap. Waw and faa live on the lips too, right next door to meem. So lazy lips try to blend them. Do not fall for it! Before waw and faa, the meem must be extra clear.', { k: 'cards', i: [['مْ + و', 'trap! stay clear'], ['مْ + ف', 'trap! stay clear']] }, [c('1:7', 'عليهم ولا', 'م'), c('*', 'هم فيها', 'م')]),
      W('It works inside a word, too', 'Izhaar shafawi can also happen in the middle of a word, like in al hamdu, and an amta. But hiding before baa only happens between two words.', { k: 'steps', i: ['Clear: inside a word or between words', 'Hide before ب: only between words'] }, [c('1:2', 'الحمد', 'م'), c('1:7', 'انعمت', 'م')]),
    ] },
    { t: 'machine', n: 'The meem machine', m: 'meem' },
    { t: 'quiz', n: 'Three-way choice', i: [
      S('What will meem do before each letter?', { 'Hide': 'ب', 'Join': 'م', 'Clear': 'و ف ل ت' }, 'Only one letter makes it hide, and only one makes it join.', 'ب hides, م joins, and all 26 others are clear.'),
      Q('Which rule is this?', ['Izhaar: clear', 'Ikhfaa: hide', 'Idghaam: join'], 'Watch out for the trap letter و!', 'و is a trap. Meem must stay clear: izhaar shafawi.', { c: c('1:7', 'عليهم ولا', 'م') }),
      Q('Which rule is this?', ['Ikhfaa: hide', 'Izhaar: clear', 'Idghaam: join'], 'Which letter comes after the meem?', 'After the meem comes ب, so hide it with a hum.', { c: c('100:11', 'ربهم بهم', 'ikhafa_shafawi') }),
      Q('Which two letters are the “traps”?', ['و and ف', 'ب and م', 'ك and ل'], 'They live close to the lips.', 'و and ف are made with the lips, so people blend meem into them by mistake.'),
    ] },
    { t: 'detective', n: 'Qur’an detective: meem saakinah', pool: 'meem', q: 12 },
    { t: 'surah', n: 'Recite Al-Fajr, 22–30', s: 89, a: [22, 30] },
    { t: 'match', n: 'Word match', w: [['صَفّ', 'row'], ['حَيَاة', 'life'], ['مُطْمَئِنّ', 'content, at peace'], ['مَلِك', 'king'], ['جَنَاح', 'wing'], ['طَلَبَ', 'to seek'], ['أَوْثَقَ', 'to tie tightly'], ['تَذَكَّرَ', 'to remember']] },
    { t: 'boss' },
  ],
  bag: [
    { t: 'Grammar gem: commands and duas', p: 'ٱرْجِعِى means “return!” The same kind of word can be a command, an invitation or a dua. If Allah speaks to us, it is a command or invitation. If we speak to Allah, it is a dua, like رَبَّنَا اغْفِرْ لِي, “Our Lord, forgive me”.', x: [['اِرْجِعْ', 'return! (one boy)'], ['اِرْجِعِي', 'return! (one girl)'], ['اِرْجِعَا', 'return! (two)'], ['اِرْجِعُوا', 'return! (three or more)']] },
    { t: 'Word-building: Form V', p: 'Add تَ and double the middle letter. It often means doing something to yourself, bit by bit. Many thinking words use it!', x: [['تَذَكَّرَ', 'to remember'], ['تَعَلَّمَ', 'to learn'], ['تَفَكَّرَ', 'to think deeply'], ['تَدَبَّرَ', 'to ponder']] },
    { t: 'Three kinds of soul', x: [['النَّفْسُ الأَمَّارَةُ بِالسُّوء', 'the soul that pushes you to bad (12:53)'], ['النَّفْسُ اللَّوَّامَة', 'the soul that blames itself (75:2)'], ['النَّفْسُ المُطْمَئِنَّة', 'the peaceful soul (89:27)']] },
    { t: 'Story time: the seeker of knowledge', p: 'A man travelled all the way from Madinah to Damascus just to hear one hadith! He was told: whoever takes a path to look for knowledge, Allah gives them a path to Paradise. Angels lower their wings for them. Even the fish in the sea ask forgiveness for them. Scholars are the heirs of the prophets. The prophets did not leave gold or silver. They left knowledge. (Abu Dawud)' },
  ],
});

CH({
  id: 'c9', title: 'Noon saakinah: clear or join', ar: 'النُّونُ السَّاكِنَة ١', sub: 'Tanween, izhaar and idghaam',
  src: '1C Lesson 9 · Science of Tajweed, Lesson 6 · Review Guide',
  quote: ['The most intelligent people are the most forgiving of others.', 'Umar ibn al-Khattab (may Allah be pleased with him)'],
  steps: [
    { t: 'watch', n: 'The secret noon', s: [
      W('Noon saakinah', 'A noon with a sukoon is resting. It is called noon saakinah. Just like meem, it looks at the next letter before deciding what to do. But noon has four choices!', { k: 'tree', r: 'نْ', i: [['ء ه ع ح غ خ', 'clear', 'Izhaar'], ['ي ر م ل و ن', 'join', 'Idghaam'], ['ب', 'flip', 'Iqlaab'], ['15 others', 'hide', 'Ikhfaa']] }),
      W('Tanween is a noon in disguise', 'Remember tanween, the double mark? Say it slowly. Kitaabun. You hear a noon at the end! You can hear it, but you cannot see it. So every rule for noon saakinah also works for tanween.', { k: 'flip', a: 'غَفُورًا', b: '', o: 'غَفُورَنْ', en: 'written with tanween, said with noon' }),
      W('Your detective steps', 'So here is your plan. Step one. Find a resting noon, or a tanween. Step two. Look at the very next letter. Step three. Name the rule. You are going to be so good at this.', { k: 'steps', i: ['Find نْ or tanween', 'Look at the next letter', 'Name the rule'] }),
    ] },
    { t: 'watch', n: 'Rule 1: izhaar, say it clearly', s: [
      W('Izhaar means clear', 'Izhaar means to make clear. When noon meets a letter from the throat, they are far apart. Noon is made at the front of your mouth, and throat letters are deep at the back. Far away friends cannot hold hands. So noon is said clearly, with no extra hum.', { k: 'clear', a: 'نْ', b: 'أَ', en: 'front of the mouth … back of the throat' }),
      W('The six throat letters', 'You know them already. Hamzah, haa, ayn, haa, ghayn, khaa. All six live in the throat building.', { k: 'mouth', on: ['th1', 'th2', 'th3'], i: [['غ خ', 'top'], ['ع ح', 'middle'], ['ء ه', 'bottom']] }, [c('1:7', 'انعمت', 'ن'), c('106:4', 'من خوف', 'ن'), c('108:2', 'وانحر', 'ن')]),
      W('With tanween', 'It works with tanween as well. Listen to the clear n sound, before the throat letter.', { k: 'steps', i: ['Say the noon', 'No extra hum', 'Then the throat letter'] }, [c('101:11', 'نار حامية', 'ح'), c('31:34', 'عليم خبير', 'خ')]),
    ] },
    { t: 'quiz', n: 'Clear noon', i: [
      Q('Why do noon’s rules also work for tanween?', ['Tanween ends with an “n” sound', 'They look the same', 'Tanween is always at the end of an ayah'], 'Say “kitaabun” slowly.', 'Tanween is a hidden resting noon. You hear it, but it is not written.'),
      S('Which letters make noon clear (izhaar)?', { 'Izhaar': 'ء ه ع ح غ خ', 'Not izhaar': 'ب ل ت' }, 'Which ones come from the throat?', 'The six throat letters: ء ه ع ح غ خ.'),
      Q('Why is noon clear before throat letters?', ['They are far apart in the mouth', 'They are very heavy', 'They are sun letters'], 'Can far-away friends hold hands?', 'Noon is at the front and the throat is at the back. They are too far apart to blend.'),
      T('Tap the letter that tells you to say noon clearly.', c('106:4', 'من خوف', ''), 'خ', 'Look at the letter after the resting noon.', 'خ is a throat letter, so the noon is clear.'),
    ] },
    { t: 'watch', n: 'Rule 2: idghaam, join in', s: [
      W('Idghaam means joining', 'Idghaam means to put one thing inside another. The noon jumps into the next letter, like a raindrop falling into a puddle. You cannot see the drop any more! Six letters do this. They are in the word, yarmaloon.', { k: 'big', ar: 'يَرْمَلُونَ', en: 'the six joining letters: ي ر م ل و ن' }),
      W('With a hum: ي ن م و', 'Four of them join with a hum, for two counts. They are in the word, yanmoo. Yaa, noon, meem and waw. The noon jumps in, but it leaves its hum behind.', { k: 'merge', a: 'مَنْ', b: 'يَقُولُ', o: 'مَيَّقُولُ', en: 'join + hum for 2 counts' }, [c('99:7', 'فمن يعمل', 'idgham_ghunnah'), c('99:7', 'خيرا يره', 'idgham_ghunnah'), c('111:5', 'حبل من مسد', 'idgham_ghunnah')]),
      W('Without a hum: ل ر', 'The other two, laam and raa, swallow the noon completely. No noon, and no hum. Min rabbihim becomes mir rabbihim. Clean and quick!', { k: 'merge', a: 'مِنْ', b: 'رَبِّ', o: 'مِرَّبِّ', en: 'join, no hum at all' }, [c('*', 'من ربهم', 'idgham_wo_ghunnah'), c('104:1', 'همزة لمزة', 'idgham_wo_ghunnah')]),
      W('Complete and incomplete', 'With laam, raa, meem and noon, the noon disappears, and you will see a shaddah on the next letter. With waw and yaa, a little hum of noon stays behind, so it is called incomplete. The page shows no shaddah there.', { k: 'vs', a: ['مِن رَّبِّ', 'complete', 'shaddah on the next letter'], b: ['مَن يَقُولُ', 'incomplete', 'no shaddah, a hum stays'] }),
      W('Only between two words', 'One more thing. Idghaam only happens when the noon is at the end of one word, and the joining letter starts the next word. Inside a single word, the noon stays clear, like in ad dunyaa.', { k: 'steps', i: ['… نْ at the end of word one', 'ي ر م ل و ن at the start of word two'] }, [c('79:38', 'الحيوة الدنيا', 'ن')]),
    ] },
    { t: 'quiz', n: 'Join in!', i: [
      Q('Which word holds the six idghaam letters?', ['يَرْمَلُونَ', 'يَنْمُو', 'قُطْبُ جَدٍّ'], 'Count six letters.', 'يَرْمَلُونَ gives ي ر م ل و ن.', { ar: 1 }),
      S('Join with a hum or without?', { 'With hum': 'ي ن م و', 'Without hum': 'ل ر' }, 'The hum letters are in يَنْمُو.', 'ي ن م و keep the hum. ل ر swallow the noon completely.'),
      Q('Which rule is this?', ['Idghaam with a hum', 'Idghaam without a hum', 'Izhaar'], 'Which letter comes after the noon?', 'After the noon comes ي, one of يَنْمُو: join and hum.', { c: c('99:7', 'فمن يعمل', 'idgham_ghunnah') }),
      Q('Which rule is this?', ['Idghaam without a hum', 'Idghaam with a hum', 'Izhaar'], 'Look at the letter after the tanween.', 'The tanween meets ل, so it is swallowed: no hum.', { c: c('104:1', 'همزة لمزة', 'idgham_wo_ghunnah') }),
      Q('Can idghaam of noon happen inside a single word?', ['No, only between two words', 'Yes, always'], 'It needs a puddle in the next word.', 'It only happens between two words.'),
    ] },
    { t: 'detective', n: 'Qur’an detective: clear or join', pool: 'noon1', q: 12 },
    { t: 'surah', n: 'Recite Al-Ghashiyah, 1–16', s: 88, a: [1, 16] },
    { t: 'match', n: 'Word match', w: [['حَدِيث', 'news, story'], ['وُجُوه', 'faces'], ['نَار', 'fire'], ['طَعَام', 'food'], ['جُوع', 'hunger'], ['العَالِي', 'high, lofty'], ['لَاغِيَة', 'silly talk'], ['سُرُر', 'beds, couches'], ['أَكْوَاب', 'drinking cups']] },
    { t: 'boss' },
  ],
  bag: [
    { t: 'Grammar gem: doers and done-tos', p: 'Add an alif after the first root letter and you get the doer. Add مَـ in front and a و inside, and you get the thing it was done to. Al-Ghashiyah is full of them!', x: [['خَاشِعَة', 'one who is humble'], ['عَامِلَة', 'one who works'], ['مَرْفُوعَة', 'something raised'], ['مَصْفُوفَة', 'something lined up']] },
    { t: 'Word-building: Form X', p: 'Add اِسْتَـ and you get “to seek it”. In Al-Fatihah, نَسْتَعِينُ means “we seek help”.', x: [['اِسْتَغْفَرَ', 'to seek forgiveness'], ['اِسْتَعْجَلَ', 'to seek to hurry'], ['اِسْتَنْصَرَ', 'to seek help to win']] },
    { t: 'Story time: the heart', p: 'The Prophet ﷺ taught that halal is clear and haram is clear. In between are doubtful things. Stay away from doubtful things to stay safe, like a shepherd who keeps his sheep far from the king’s private field. Then he said: in the body there is a small piece of flesh. If it is good, the whole body is good. If it goes bad, the whole body goes bad. It is the heart. (Bukhari and Muslim)' },
  ],
});

CH({
  id: 'c10', title: 'Noon saakinah: flip or hide', ar: 'النُّونُ السَّاكِنَة ٢', sub: 'Iqlaab and ikhfaa',
  src: '1C Lesson 10 · Science of Tajweed, Lesson 6 · Review Guide',
  quote: ['Whoever wants more provision and a longer life should keep family ties.', 'Prophet Muhammad ﷺ (Bukhari and Muslim)'],
  steps: [
    { t: 'watch', n: 'Rule 3: iqlaab, flip it', s: [
      W('Iqlaab means flipping', 'Iqlaab means to change, or to turn over, like flipping a pancake. When noon saakinah or tanween meets the letter baa, the noon flips into a meem!', { k: 'flip', a: 'نْ', b: 'ب', o: 'مْ', en: 'noon turns into meem' }),
      W('Why does it flip?', 'Try to say min baad quickly, ten times. Your lips get ready for baa too early, and you end up saying mim baad. Noon and baa are made in different places, but meem and baa both use the lips. So the flip makes it easy.', { k: 'mouth', on: ['lips'], i: [['م ب', 'both use the lips']] }, [c('98:4', 'من بعد', 'iqlab'), c('2:91', 'انبياء', 'iqlab')]),
      W('How to say it', 'Close your lips softly, with no squeezing, and hum for about two counts. The page helps you, with a tiny little meem drawn above the noon, or above the tanween.', { k: 'cards', i: [['نۢ', 'the tiny meem says: flip!']] }, [c('96:15', 'لنسفعا بالناصية', 'iqlab'), c('104:4', 'لينبذن', 'iqlab')]),
    ] },
    { t: 'quiz', n: 'Pancake time', i: [
      Q('Which letter makes noon flip into meem?', ['ب', 'م', 'ف'], 'Only one letter does it, and it uses both lips.', 'Only ب causes iqlaab.', { ar: 1 }),
      Q('What little sign does the page give you for iqlaab?', ['A tiny meem', 'A shaddah', 'A star'], 'What does noon turn into?', 'A tiny م sits above the noon or the tanween.'),
      Q('How do your lips feel in iqlaab?', ['Closed softly, no squeezing', 'Pressed very hard', 'Wide open'], 'Remember the butterfly.', 'The lips close gently while you hum.'),
      T('Tap the letter that flips.', c('104:4', 'لينبذن', ''), 'ن1', 'Which letter turns into meem?', 'The first noon is resting before ب, so it flips into a meem.'),
    ] },
    { t: 'watch', n: 'Rule 4: ikhfaa, hide it', s: [
      W('Ikhfaa means hiding', 'Ikhfaa means to hide. It is halfway between clear and join. The noon plays hide and seek! You do not say a clear noon, and you do not melt it away. You just hear a hum, while your mouth gets ready for the next letter.', { k: 'hide', a: 'ن', b: 'كُ', en: 'a hidden noon: only the hum is left' }),
      W('The other fifteen letters', 'Which letters? All the ones that are left! Six are clear, six join, one flips, and fifteen hide. That makes twenty eight.', { k: 'cards', i: [['ص ذ ث ك ج', 'hide'], ['ش ق س د ط', 'hide'], ['ز ف ت ض ظ', 'hide']] }, [c('105:4', 'من سجيل', 'ikhafa'), c('114:4', 'من شر', 'ikhafa'), c('109:3', 'انتم', 'ikhafa')]),
      W('Do not let the tongue hang', 'Move your tongue to the place of the next letter, and hum there for two counts. If the next letter comes from the back, middle or side of the tongue, rest the tip behind your bottom front teeth.', { k: 'steps', i: ['Leave the place of noon', 'Go to the place of the next letter', 'Hum for 2 counts', 'Say the next letter'] }),
      W('Heavy hum, light hum', 'The hum copies the next letter. Before saad, daad, taa, zaa and qaaf, the hum is heavy. Before the others, it is light. Compare qaaf and kaaf. They are neighbours, but one hum is thick and one is thin.', { k: 'vs', a: ['مِن قَ', 'heavy hum', 'ص ض ط ظ ق'], b: ['مِن كُ', 'light hum', 'the other ten'] }, [c('*', 'من قبل', 'ikhafa'), c('*', 'منكم', 'ikhafa')]),
    ] },
    { t: 'machine', n: 'The noon machine', m: 'noon' },
    { t: 'quiz', n: 'Hide and seek', i: [
      Q('Ikhfaa is halfway between which two rules?', ['Izhaar and idghaam', 'Iqlaab and madd', 'Qalqalah and leen'], 'Clear … hidden … joined.', 'It is not fully clear, and not fully joined.'),
      Q('How many letters cause ikhfaa?', ['15', '6', '1'], '28 − 6 − 6 − 1 = ?', '6 clear + 6 join + 1 flip = 13. The other 15 hide.'),
      S('Will the hum be heavy or light?', { 'Heavy hum': 'ص ط ق', 'Light hum': 'ك ت ف' }, 'The hum copies the next letter.', 'Before ص ض ط ظ ق the hum is heavy.'),
      S('Sort by rule.', { 'Clear': 'ع خ', 'Join': 'ل ي', 'Flip': 'ب', 'Hide': 'ك س' }, 'Throat = clear. Yarmaloon = join. Baa = flip. The rest = hide.', 'ع خ are throat letters. ل ي are in yarmaloon. ب flips. ك س hide.'),
      Q('Which rule is this?', ['Ikhfaa: hide', 'Izhaar: clear', 'Iqlaab: flip'], 'Look at the letter after the noon.', 'After the noon comes ش, one of the fifteen: hide it and hum.', { c: c('114:4', 'من شر', 'ikhafa') }),
    ] },
    { t: 'stretch', n: 'Hold the hidden hum', i: [[c('114:4', 'من شر', 'ikhafa'), 2, 'Hold the hidden noon'], [c('98:4', 'من بعد', 'iqlab'), 2, 'Hold the flipped noon'], [c('99:7', 'فمن يعمل', 'idgham_ghunnah'), 2, 'Hold the joined noon']] },
    { t: 'detective', n: 'Qur’an detective: all four rules', pool: 'noon2', q: 14 },
    { t: 'surah', n: 'Recite Al-Ghashiyah, 17–26', s: 88, a: [17, 26] },
    { t: 'match', n: 'Word match', w: [['إِبِل', 'camels'], ['حِسَاب', 'reckoning'], ['سَطْح', 'flat surface, roof'], ['جِبَال', 'mountains'], ['أَرَادَ', 'to want'], ['نَصَبَ', 'to set up, raise'], ['أَجَابَ', 'to answer'], ['سَمَاء', 'sky']] },
    { t: 'boss' },
  ],
  bag: [
    { t: 'Grammar gem: question words', x: [['مَنْ', 'who?'], ['مَا / مَاذَا', 'what?'], ['مَتَى', 'when?'], ['أَيْنَ', 'where?'], ['كَيْفَ', 'how?'], ['لِمَاذَا', 'why?'], ['كَمْ', 'how much?'], ['هَلْ', 'is it that…?']], p: 'In this surah كَيْفَ, “how”, comes four times. Allah asks us to look at the camel, the sky, the mountains and the earth, and to wonder how they were made.' },
    { t: 'Word-building: hiding the doer', p: 'خَلَقَ means “He created”. خُلِقَتْ means “it was created”. Change the vowels to u-i, and the doer is not mentioned any more.', x: [['خُلِقَتْ', 'it was created'], ['رُفِعَتْ', 'it was raised'], ['نُصِبَتْ', 'it was set up'], ['سُطِحَتْ', 'it was spread out']] },
    { t: 'Did you know?', p: 'Most people say الإِبِل here means camels. The translator Muhammad Asad chose “clouds full of water”, because the next ayahs talk about the sky, the mountains and the ground. Old Arabic dictionaries include that meaning too.' },
    { t: 'Story time: the greatest surah', p: 'A companion was praying when the Prophet ﷺ called him. Afterwards, the Prophet ﷺ told him: “Shall I not teach you the greatest surah in the Qur’an before you leave the masjid?” He took his hand, and told him it was Al-Fatihah: the seven verses we repeat again and again. (Bukhari)' },
  ],
});
