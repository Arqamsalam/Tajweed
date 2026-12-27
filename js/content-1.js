/* Course content, chapters 1–5.
   Every Qur'an phrase is written as c('surah:ayah','letters to find','what to highlight').
   The real Arabic text and the audio are looked up by tools/build.py, never typed by hand. */
window.COURSE = [];
const CH = o => COURSE.push(o);
const c = (v, f, h) => ({ v, f: f || '', h: h || '' });
const W = (title, say, k, c) => ({ title, say, k, c });                       // lecture scene
const Q = (q, o, hint, why, x) => ({ y: 'mcq', q, o, hint, why, ...x });       // first option is the right one
const S = (q, bins, hint, why) => ({ y: 'sort', q, bins, hint, why });         // drop letters in baskets
const T = (q, clip, let_, hint, why) => ({ y: 'tap', q, c: clip, let: let_, hint, why }); // tap the right letter

CH({
  id: 'c1', title: 'Welcome to tajweed', ar: 'التَّجْوِيد', sub: 'What it is, where it came from, and the little marks on the letters',
  src: '1C Lesson 1 · Science of Tajweed, Introduction · Review Guide',
  quote: ['A kind word is charity.', 'Prophet Muhammad ﷺ (Riyad al-Salihin)'],
  steps: [
    { t: 'watch', n: 'What is tajweed?', s: [
      W('Hello, explorer!', 'Assalaamu alaykum, explorer! I am Noori, a little lantern. The road ahead is still dark. Every chapter you finish lights one more lantern, until the sun comes up. Ready? Let us say Bismillah, and begin.', { k: 'big', ar: 'بِسْمِ ٱللَّهِ', en: 'In the name of Allah' }),
      W('Tajweed means “making it better”', 'The word tajweed means making something better. Think about football. Anyone can kick a ball. A coach shows you how to kick it well. Tajweed is your coach for reading the Quran. It gives every letter its own right sound.', { k: 'big', ar: 'تَحْسِين', en: 'to make something better' }),
      W('A flame passed from candle to candle', 'Angel Jibreel brought the Quran to Prophet Muhammad, peace be upon him. The Prophet taught his companions exactly what he heard. They taught their students, and those students taught others, all the way to you. Like lighting one candle from another, the flame stays the same.', { k: 'chain', i: ['Angel Jibreel', 'Prophet Muhammad ﷺ', 'The companions', 'Teachers', 'You!'] }),
      W('Who wrote the rules?', 'Islam spread to many lands, and new readers began to mix up the sounds. So scholars listened very closely to the best readers, and wrote down what they were doing. They did not invent the rules. It is like writing down your grandmother’s bread recipe. The bread came first!', { k: 'steps', i: ['Islam reached many lands', 'New readers mixed up some sounds', 'Scholars listened to the best readers', 'They wrote down what they heard'] }),
      W('Do I have to learn it?', 'There are two parts. Knowing all the rules and their names is like being a firefighter. A town needs some people to do it. But reading the Quran with tajweed is like washing your hands. It is for everyone who reads. Allah says, recite the Quran with measured recitation. Listen.', { k: 'cards', i: [['العِلْم', 'Knowing every rule: some people must'], ['القِرَاءَة', 'Reading correctly: every reader must']] }, [c('73:4', 'ورتل القرءان ترتيلا')]),
      W('Slow, medium, quick', 'You can recite at three speeds. Tahqeeq is slow and careful, like walking on stepping stones. Hadr is quick, like a stream, but it still keeps every rule. Tadweer is right in between. All three are allowed. Beginners love the slow one!', { k: 'speeds' }),
    ] },
    { t: 'quiz', n: 'Quick check', i: [
      Q('What does the word “tajweed” mean?', ['Making something better', 'Reading very fast', 'Learning by heart'], 'Think of the football coach.', 'Tajweed means making something better. A coach makes your kick better, and tajweed makes your reading better.'),
      Q('Did scholars make up the tajweed rules?', ['No, they wrote down how the best readers already read', 'Yes, they invented them', 'Yes, to make reading harder'], 'Remember grandmother’s bread. What came first, the bread or the recipe?', 'The reading came first. Scholars listened and wrote it down so nobody would lose it.'),
      Q('Who has to read the Quran with correct sounds?', ['Everyone who reads it', 'Only teachers', 'Only grown-ups'], 'Is it like being a firefighter, or like washing your hands?', 'Knowing every rule’s name is a job for some people. Reading correctly is for everyone who reads.'),
      Q('You read slowly and carefully, like stepping on stones. Which speed is that?', ['Tahqeeq', 'Hadr', 'Tadweer'], 'Hadr is the quick one. Tadweer is the middle one.', 'Tahqeeq is the slow, careful speed. It is great for learning.'),
      Q('In quick reading (Hadr), can you skip the tajweed rules?', ['No, the rules always stay', 'Yes, because it is fast'], 'A fast runner still has to stay on the track.', 'Hadr is quick, but it still follows every rule.'),
    ] },
    { t: 'watch', n: 'Addresses and marks', s: [
      W('Every letter has an address', 'Every sound starts somewhere in your mouth, nose or throat. That starting place is called a makhraj. It is the letter’s home address. If a letter leaves from the wrong house, it turns into a different letter!', { k: 'mouth', on: ['jawf', 'throat', 'tongue', 'lips', 'nose'], i: [['الحَلْق', 'throat'], ['اللِّسَان', 'tongue'], ['الشَّفَتَان', 'lips'], ['الخَيْشُوم', 'nose'], ['الجَوْف', 'empty space']] }),
      W('Every letter has a personality', 'Some letters live in the same house. So how do we tell them apart? By their personality! Some are loud, some whisper, some are heavy, some are light. This is called a sifah. Address plus personality makes the perfect sound.', { k: 'cards', i: [['مَخْرَج', 'makhraj: the address'], ['صِفَة', 'sifah: the personality']] }),
      W('Three short vowels', 'Letters need little marks to move. Fathah means opening. Open your mouth and say a. Dammah means a hug. Your lips hug into a circle, and say u. Kasrah means lowering. Your jaw goes down, and says i.', { k: 'cards', i: [['بَ', 'fathah · opening · “ba”'], ['بُ', 'dammah · a hug · “bu”'], ['بِ', 'kasrah · lowering · “bi”']] }),
      W('Sukoon, shaddah and tanween', 'A sukoon is a resting circle. The letter sits still with no vowel. A shaddah means the same letter twice. The first one rests, and the second one moves. And tanween is a double mark. It adds a secret noon sound at the end.', { k: 'cards', i: [['بْ', 'sukoon · resting'], ['بّ', 'shaddah · two letters in one'], ['بٌ', 'tanween · a hidden “n”']] }),
      W('Still, moving, stretching', 'So a letter can be in one of three moods. Saakin is still, and two parts of your mouth bump together. Mutaharrik is moving, and those parts spring apart. And a madd letter stretches, like chewing gum.', { k: 'cards', i: [['مْ', 'saakin: lips bump together'], ['مَ', 'mutaharrik: lips spring apart'], ['مَا', 'madd: the sound stretches']] }),
    ] },
    { t: 'quiz', n: 'Marks match-up', i: [
      Q('What is a makhraj?', ['The place a letter’s sound comes from', 'The name of a surah', 'A mark above the letter'], 'It is the letter’s home address.', 'Makhraj means exit point: the exact spot in your mouth, nose or throat where the sound starts.'),
      Q('Which mark means “opening”?', ['بَ', 'بُ', 'بِ'], 'You open your mouth to say “ba”.', 'Fathah means opening. It sits on top of the letter and says “a”.', { ar: 1 }),
      Q('Which mark means your lips “hug” into a circle?', ['بُ', 'بِ', 'بَ'], 'It looks like a tiny waw.', 'Dammah means a hug. Your lips come together in a circle and say “u”.', { ar: 1 }),
      Q('What does this mark do?', ['It tells the letter to rest, with no vowel', 'It doubles the letter', 'It adds an “n” sound'], 'Sukoon means calm, or resting.', 'Sukoon means the letter is still. It has no a, i or u.', { big: 'بْ' }),
      Q('A shaddah is really…', ['two of the same letter: one resting, one moving', 'one very long vowel', 'a stop sign'], 'بْ + بَ = ?', 'بْ + بَ = بَّ. The first letter rests and the second one moves.', { big: 'بَّ' }),
      Q('Tanween adds a hidden letter sound at the end. Which one?', ['ن', 'م', 'ل'], 'Say “kitaabun”. What do you hear last?', 'Tanween is a hidden noon. You say it, but you do not see it written.', { ar: 1 }),
      Q('A letter with a kasrah is called…', ['maksoor', 'maftooh', 'madmoom'], 'Listen for “k-s-r” hiding inside the name.', 'Kasrah gives maksoor, fathah gives maftooh, and dammah gives madmoom.', { big: 'بِ' }),
    ] },
    { t: 'watch', n: 'Six slips in Al-Fatihah', s: [
      W('Why small slips matter', 'You read Al Fatihah in every prayer, so let us make it shine! Here are six slips many people make. Listen to each one, and then copy the reciter.', { k: 'big', ar: 'الفَاتِحَة', en: 'The Opening' }),
      W('Slips one and two', 'Slip one. In Ar Rahmaan and Ar Raheem, the letter haa is breathy, like fogging up a window. Do not swap it for a plain h. Slip two. Do not forget the shaddah in rabbi and iyyaaka. Lean on those letters.', { k: 'cards', i: [['ح', 'not ه'], ['بِّ', 'with shaddah'], ['يَّ', 'with shaddah']] }, [c('1:3', 'الرحمن الرحيم', 'ح'), c('1:2', 'رب', 'ب'), c('1:5', 'اياك', 'ي')]),
      W('Slips three and four', 'Slip three. The taa in siraat is heavy. Do not turn it into a light taa. Slip four. An amta has the letter ayn, squeezed from the middle of the throat. Do not turn it into a hamzah.', { k: 'cards', i: [['ط', 'not ت'], ['ع', 'not ء']] }, [c('1:6', 'الصراط', 'ط'), c('1:7', 'انعمت', 'ع')]),
      W('Slips five and six', 'Slip five. In ihdina, the haa is soft and comes from deep down. Do not make it the foggy one. Slip six. The famous daad! It comes from the side of the tongue. It is not a daal, not a zay, and not a zaa.', { k: 'cards', i: [['ه', 'not ح'], ['ض', 'not د ز ظ']] }, [c('1:6', 'اهدنا', 'ه'), c('1:7', 'الضالين', 'ض')]),
    ] },
    { t: 'quiz', n: 'Fix the slip', i: [
      Q('Which letter is in this word?', ['ح', 'ه', 'خ'], 'Fog up a window: “haaa”.', 'It is ح, the breathy one from the middle of the throat.', { ar: 1, c: c('1:3', 'الرحمن', 'ح') }),
      Q('In this word, which letter must you not turn into ت?', ['ط', 'د', 'س'], 'It is heavy and strong.', 'It is ط. If you say it too lightly, it becomes ت.', { ar: 1, c: c('1:6', 'الصراط', 'ط') }),
      Q('Some people say hamzah here. What should it be?', ['ع', 'ء', 'غ'], 'Squeeze the middle of your throat.', 'It is ع, from the middle of the throat.', { ar: 1, c: c('1:7', 'انعمت', 'ع') }),
      T('Tap the letter that people wrongly read as د, ز or ظ.', c('1:7', 'الضالين'), 'ض', 'It comes from the side of the tongue, and has one dot on top.', 'ض is made with the side of the tongue. It has its own special sound.'),
      T('Tap the letter with a shaddah.', c('1:2', 'رب'), 'ب', 'Look for the tiny “w” shape: ّ', 'The ب has a shaddah, so lean on it: rab-bi.'),
    ] },
    { t: 'surah', n: 'Recite Al-Fatihah', s: 1, a: [1, 7] },
    { t: 'match', n: 'Word match', w: [['مَلِك', 'king'], ['دِين', 'religion'], ['مَخْرَج', 'exit point of a letter'], ['شَفَة', 'lip'], ['فَاتِحَة', 'opening'], ['نَعَمْ', 'yes']] },
    { t: 'boss' },
  ],
  bag: [
    { t: 'Grammar gem: “of” phrases (idaafah)', p: 'Put two nouns side by side and Arabic hears the word “of” between them. رَبِّ ٱلْعَـٰلَمِينَ means “Lord of the worlds”. The first noun owns or belongs to the second. You can even make a chain, like links: “Master of the Day of Judgement”.', x: [['رَسُولُ اللهِ', 'the Messenger of Allah'], ['مَكْرُ اللَّيْلِ', 'the plotting of (in) the night'], ['بَهِيمَةُ الأَنْعَامِ', 'animals of the livestock']] },
    { t: 'Word-building: roots and patterns', p: 'Arabic words are like cakes. The root letters are the mix, and the pattern is the tin. The root ع ب د is about worship. The root ع و ن is about help. Pour “help” into the “seeking” tin and you get “to seek help”.', x: [['نَعْبُدُ', 'we worship'], ['نَسْتَعِينُ', 'we seek help']] },
    { t: 'How to read a new Arabic text', p: 'Step 1: circle the words you already know. They are like pegs to hang the story on. Step 2: guess the others from the sentence, the root letters and the shape of the word. Step 3: now translate, and use the word list to check your guesses.' },
    { t: 'Story time: Ilham and Abdul-Aziz', d: [['إِلْهَام', 'مَا اسْمُكَ؟', 'What is your name?'], ['عَبْدُ العَزِيز', 'اسْمِي عَبْدُ العَزِيزِ.', 'My name is Abdul-Aziz.'], ['إِلْهَام', 'أَنَا اسْمِي إِلْهَام.', 'My name is Ilham.'], ['عَبْدُ العَزِيز', 'تَشَرَّفْنَا. كَيْفَ الحَالُ؟', 'Honoured to meet you. How are you?'], ['إِلْهَام', 'أَنَا بِخَيْرٍ. الحَمْدُ لِلّٰهِ.', 'I am well. Praise be to Allah.'], ['إِلْهَام', 'هَلْ أَنْتَ طَالِبٌ؟', 'Are you a student?'], ['عَبْدُ العَزِيز', 'نَعَمْ، أَنَا طَالِبٌ.', 'Yes, I am a student.'], ['إِلْهَام', 'إِلَى اللِّقَاءِ.', 'So long!'], ['عَبْدُ العَزِيز', 'مَعَ السَّلَامَةِ.', 'Goodbye.']] },
  ],
});

CH({
  id: 'c2', title: 'Where letters are born', ar: 'مَخَارِجُ الحُرُوف', sub: 'The home address of all 29 letters',
  src: '1C Lesson 2 · Science of Tajweed, Lesson 1 · Review Guide',
  quote: ['Clean soil is a source of purification for every Muslim.', 'Prophet Muhammad ﷺ (al-Tirmidhi)'],
  steps: [
    { t: 'watch', n: 'Five neighbourhoods', s: [
      W('Your mouth is a city', 'Imagine your mouth is a city with five neighbourhoods. The empty space, the throat, the tongue, the lips and the nose. Every Arabic letter lives in one of them. Let us go and visit!', { k: 'mouth', on: ['jawf', 'throat', 'tongue', 'lips', 'nose'], i: [['الجَوْف', 'empty space'], ['الحَلْق', 'throat'], ['اللِّسَان', 'tongue'], ['الشَّفَتَان', 'lips'], ['الخَيْشُوم', 'nose']] }),
      W('The empty space (al-jawf)', 'First, the empty space, from your chest, up the throat, and out through the mouth. Nothing touches. The air just flows, like wind through a tunnel. The three long vowels live here. Aa, oo, and ee.', { k: 'mouth', on: ['jawf'], i: [['ـَا', 'alif after fathah: aa'], ['ـُو', 'waw after dammah: oo'], ['ـِي', 'yaa after kasrah: ee']] }, [c('1:4', 'ملك', 'madda_normal'), c('1:7', 'المغضوب', 'و'), c('1:5', 'نستعين', 'ي')]),
      W('The throat (al-halq)', 'Your throat is a building with three floors, and two letters live on each floor. At the bottom are hamzah and haa. In the middle are ayn, and the breathy haa. At the top are ghayn and khaa. Six letters in all.', { k: 'mouth', on: ['th1', 'th2', 'th3'], i: [['غ خ', 'top floor'], ['ع ح', 'middle floor'], ['ء ه', 'bottom floor']] }, [c('112:1', 'هو', 'ه'), c('78:1', 'عم', 'ع'), c('96:2', 'خلق', 'خ')]),
      W('The lips (ash-shafataan)', 'Four letters live at the front door, on your lips. For faa, your top front teeth touch your bottom lip, very lightly. For baa and meem, both lips press together. For waw, your lips make an open circle, like blowing a bubble.', { k: 'mouth', on: ['lips'], i: [['ف', 'top teeth on bottom lip'], ['ب م', 'lips together'], ['و', 'lips in a circle']] }, [c('105:4', 'ترميهم بحجارة', 'ب'), c('108:2', 'فصل', 'ف')]),
      W('The nose (al-khayshoom)', 'Hold your nose and try to say mmm. You cannot! That is because meem and noon hum through your nose. This humming sound is called ghunnah. You will meet it again and again, so give it a wave.', { k: 'mouth', on: ['nose'], i: [['غُنَّة', 'the humming sound'], ['ن م', 'the two humming letters']] }, [c('114:6', 'الجنة والناس', 'ghunnah')]),
    ] },
    { t: 'quiz', n: 'Find the neighbourhood', i: [
      Q('How many letters live in the throat?', ['Six', 'Two', 'Eighteen'], 'Three floors, two letters on each floor.', '3 floors × 2 letters = 6: ء ه ع ح غ خ.'),
      S('Put each throat letter on the right floor.', { 'Top': 'غ خ', 'Middle': 'ع ح', 'Bottom': 'ء ه' }, 'ء and ه are the deepest. غ and خ feel like gargling, close to your mouth.', 'Bottom: ء ه. Middle: ع ح. Top: غ خ.'),
      Q('For which letter do your top teeth touch your bottom lip?', ['ف', 'ب', 'و'], 'Say “fish”.', 'ف is made when the upper front teeth touch the bottom lip lightly, and air flows out.', { ar: 1 }),
      Q('Where do the long vowels aa, oo and ee come from?', ['The empty space (jawf)', 'The lips', 'The tip of the tongue'], 'Nothing touches when you say “aaa”.', 'They flow from al-jawf, the empty space, like wind through a tunnel.'),
      Q('Hold your nose. Which letter becomes impossible to say?', ['م', 'ف', 'س'], 'Which one hums?', 'م and ن need the nose. Their humming is called ghunnah.', { ar: 1 }),
      Q('Your lips press together for ب and م. What about و?', ['They make an open circle', 'They press together too', 'They touch the teeth'], 'Blow a pretend bubble.', 'For و the lips stay apart, in the shape of a circle.', { big: 'و' }),
    ] },
    { t: 'watch', n: 'The busy tongue', s: [
      W('Eighteen letters, one tongue', 'The tongue is the busiest neighbourhood. Eighteen letters live here! We split it into four streets. The back, the middle, the side and the tip.', { k: 'mouth', on: ['tb', 'tm', 'ts', 'tt'], i: [['ق ك', 'back'], ['ج ش ي', 'middle'], ['ض ل', 'side'], ['ن ر ط د ت ص س ز ظ ذ ث', 'tip']] }),
      W('Back street: ق and ك', 'Qaaf lives at the very back. The deepest part of the tongue goes up, near the little dangly thing at the back of your mouth. Kaaf lives next door, just a bit further forward.', { k: 'mouth', on: ['tb'], i: [['ق', 'the very back'], ['ك', 'a little in front']] }, [c('112:1', 'قل', 'ق'), c('102:3', 'كلا', 'ك')]),
      W('Middle street: ج ش ي', 'For jeem, the middle of the tongue goes up and touches the roof. For sheen it goes close, and air spreads out, like telling a baby to hush. And for yaa, when it is not a long vowel, the middle of the tongue rises up too.', { k: 'mouth', on: ['tm'], i: [['ج', 'touches the roof'], ['ش', 'close, with air'], ['ي', 'rises, like in بَيْت']] }, [c('113:2', 'شر', 'ش'), c('106:3', 'البيت', 'ي')]),
      W('Side street: ض and ل', 'Daad is famous. The back sides of the tongue press on the upper back teeth. Laam uses the edges of the tongue, touching the gums behind your top front teeth.', { k: 'mouth', on: ['ts'], i: [['ض', 'sides touch the back teeth'], ['ل', 'edges touch the front gums']] }, [c('100:1', 'ضبحا', 'ض'), c('109:6', 'لكم', 'ل')]),
      W('Tip street, part one', 'The tip has eleven letters, in four little groups. For noon and raa, the tip touches the gums above the teeth. For taa, daal, and heavy taa, the tip taps the roots of the top front teeth.', { k: 'mouth', on: ['tt'], i: [['ن ر', 'gums above the teeth'], ['ط د ت', 'roots of the top teeth']] }, [c('105:3', 'طيرا', 'ط'), c('111:1', 'تبت', 'ت')]),
      W('Tip street, part two', 'For saad, seen and zay, leave a tiny gap by the front teeth, so the air can whistle through. For thaa, dhaal and zaa, the tip peeks out to touch the edge of the top front teeth. Look in a mirror. Can you see your tongue?', { k: 'mouth', on: ['tt'], i: [['ص س ز', 'tiny gap, whistling air'], ['ظ ذ ث', 'tip touches the teeth edge']] }, [c('97:5', 'سلم', 'س'), c('102:4', 'ثم', 'ث')]),
    ] },
    { t: 'mouth', n: 'Explore the mouth map' },
    { t: 'quiz', n: 'Tongue twisters', i: [
      S('Which street of the tongue?', { 'Back': 'ق ك', 'Middle': 'ج ش ي', 'Side': 'ض ل' }, 'ق is the deepest. ش is like “shhh”. ض uses the side.', 'Back: ق ك. Middle: ج ش ي. Side: ض ل.'),
      S('Sort these tip letters.', { 'Taps the teeth roots': 'ط د ت', 'Whistles': 'ص س ز', 'Tongue peeks out': 'ظ ذ ث' }, 'Say each one. Does it tap, whistle, or tickle your teeth?', 'ط د ت tap. ص س ز whistle. ظ ذ ث touch the edge of the top teeth.'),
      Q('Which letter lives further back in the mouth?', ['ق', 'ك'], 'One is a deep “q”, the other is like “kite”.', 'ق is at the very back of the tongue. ك is a little in front of it.', { ar: 1 }),
      Q('How many letters come from the tongue?', ['18', '6', '4'], 'It is the busiest neighbourhood.', 'Tongue 18, throat 6, lips 4, and the long vowels from the empty space.'),
      Q('You look in the mirror and see the tip of your tongue. Which letter are you saying?', ['ذ', 'ز', 'د'], 'It sounds like “this”.', 'For ث ذ ظ the tongue tip touches the edge of the top front teeth.', { ar: 1 }),
    ] },
    { t: 'watch', n: 'Alif or hamzah?', s: [
      W('29 letters, not 28!', 'Many people say Arabic has 28 letters. But alif and hamzah are not the same letter. They are like cousins who look alike. Count them both, and you get 29.', { k: 'cards', i: [['ا', 'alif'], ['ء', 'hamzah']] }),
      W('Four differences', 'Here is how to tell the cousins apart. One. Hamzah can wear any vowel, but alif only rests. Two. Hamzah comes from the throat, and alif from the empty space. Three. Hamzah is always light, but alif copies the letter before it. Four. Hamzah cannot be stretched, but alif can.', { k: 'vs', a: ['ء', 'takes any vowel', 'from the throat', 'always light', 'never stretched'], b: ['ا', 'only rests', 'from the empty space', 'heavy or light', 'can be stretched'] }),
    ] },
    { t: 'quiz', n: 'Cousin check', i: [
      Q('Which one can be stretched?', ['ا', 'ء'], 'Which one is like chewing gum?', 'Alif can be stretched in a madd. Hamzah cannot.', { ar: 1 }),
      Q('Where does hamzah come from?', ['The bottom of the throat', 'The empty space', 'The lips'], 'It shares a floor with ه.', 'Hamzah lives at the bottom of the throat, next to ه.', { big: 'ء' }),
      Q('Alif can be heavy or light. What decides?', ['The letter before it', 'The letter after it', 'How fast you read'], 'Alif is a copycat.', 'Alif copies the letter before it: heavy after a heavy letter, light after a light one.', { big: 'ا' }),
      T('Tap the letter that comes from the lips.', c('112:1', 'قل هو'), 'و', 'Which one makes your lips a circle?', 'و is a lip letter. ق and ل are tongue letters, and ه is from the throat.'),
      T('Tap the letter from the middle of the throat.', c('103:1', 'والعصر'), 'ع', 'The middle floor has ع and ح.', 'ع lives on the middle floor of the throat.'),
      T('Tap the letter from the very back of the tongue.', c('91:2', 'والقمر'), 'ق', 'It is the deepest tongue letter, with two dots.', 'ق comes from the very back of the tongue.'),
    ] },
    { t: 'surah', n: 'Recite Ash-Shams, 1–8', s: 91, a: [1, 8] },
    { t: 'match', n: 'Word match', w: [['شَمْس', 'sun'], ['قَمَر', 'moon'], ['نَهَار', 'day'], ['لَيْل', 'night'], ['سَمَاء', 'sky'], ['أَرْض', 'earth'], ['نَفْس', 'soul'], ['فُجُور', 'wickedness'], ['تَقْوَى', 'God-consciousness']] },
    { t: 'boss' },
  ],
  bag: [
    { t: 'Word family: ح ل ق', p: 'Words from the same root are like brothers and sisters. This root is about circles and shaving. Your throat is a ring, too!', x: [['حَلَقَ', 'to shave'], ['حُلْقُوم', 'throat'], ['حَلْقَة', 'ring, circle'], ['حَلَّاق', 'barber']] },
    { t: 'Grammar gem: he-words and she-words', p: 'Every Arabic noun is a “he” or a “she”. The sun is a “she”! That is why the surah says ضُحَىٰهَا, “her brightness”. The most common she-sign is ة. Countries, cities and many body parts that come in pairs are she-words too.', x: [['أُمّ', 'mother'], ['يَد', 'hand'], ['عَيْن', 'eye'], ['دَار', 'home'], ['نَار', 'fire']] },
    { t: 'Word-building: Form II', p: 'Double the middle letter and you get “to make something happen”. In this surah, سَوَّىٰ means Allah made the soul balanced and complete.', x: [['عَلَّمَ', 'to teach (make someone know)'], ['طَهَّرَ', 'to purify'], ['حَسَّنَ', 'to beautify']] },
    { t: 'Places named in the Qur’an', x: [['مَكَّة', 'Makkah'], ['مِصْر', 'Egypt'], ['بَابِل', 'Babylon'], ['مَدْيَن', 'Midian'], ['عَرَفَات', 'the plains of Arafat']] },
    { t: 'Story time: Are you a student?', d: [['أَمِيرَة', 'أَنَا صَدِيقَةُ إِلْهَام.', 'I am a friend of Ilham.'], ['عَادِل', 'مِنْ أَيْنَ أَنْتِ؟', 'Where are you from?'], ['أَمِيرَة', 'أَنَا مِنَ الأُرْدُنّ.', 'I am from Jordan.'], ['عَادِل', 'هَلْ أَنْتِ طَالِبَة؟', 'Are you a student?'], ['أَمِيرَة', 'نَعَمْ، أَنَا طَالِبَة.', 'Yes, I am a student.'], ['عَادِل', 'مَاذَا تَدْرُسِينَ؟', 'What do you study?'], ['أَمِيرَة', 'أَدْرُسُ العَلَاقَاتِ الدَّوْلِيَّة. وَأَنْتَ؟', 'International relations. And you?'], ['عَادِل', 'أَدْرُسُ الأَدَبَ الإِنْكِلِيزِيّ.', 'I study English literature.']] },
  ],
});

CH({
  id: 'c3', title: 'Sun letters and moon letters', ar: 'الشَّمْسِيَّة وَالقَمَرِيَّة', sub: 'When the laam in “al” speaks, and when it hides',
  src: '1C Lesson 3 · Review Guide',
  quote: ['O people, observe moderation.', 'Prophet Muhammad ﷺ (Ibn Majah)'],
  steps: [
    { t: 'watch', n: 'The two families', s: [
      W('The little word “al”', 'In English we say “the”. The moon. In Arabic we stick al on the front of the word. Al qamar. The laam in al is resting, with a sukoon. But sometimes you hear it, and sometimes it hides.', { k: 'big', ar: 'الـ', en: '“the”' }),
      W('Moon letters: the laam shines', 'At night you can see the moon and the stars together. In the same way, with moon letters, you can hear the laam and the next letter together. Al-qamar. The laam is clear. This is called izhaar.', { k: 'sky', m: 'moon' }, [c('91:2', 'والقمر', 'ل'), c('106:3', 'البيت', 'ل')]),
      W('Sun letters: the laam hides', 'When the sun comes up, the stars disappear. With sun letters, the laam disappears too! We do not say al-shams. We say ash-shams. The laam melts into the next letter. This melting is called idghaam.', { k: 'sky', m: 'sun' }, [c('91:1', 'والشمس', 'laam_shamsiyah'), c('114:1', 'الناس', 'laam_shamsiyah')]),
      W('Clues in the Quran page', 'The page gives you clues. For a moon letter, the laam wears a sukoon. In the Quran it looks like a tiny head of the letter khaa. For a sun letter, the laam wears nothing at all, and the next letter wears a shaddah.', { k: 'vs', a: ['ٱلْقَمَر', 'laam has a sukoon', 'say the laam'], b: ['ٱلشَّمْس', 'laam has nothing', 'next letter has a shaddah'] }),
      W('Fourteen and fourteen', 'There are fourteen moon letters and fourteen sun letters. Here is a secret. Laam lives near the tip of the tongue. Sun letters live close to it, so laam melts into them easily. Moon letters live further away, so laam stays itself.', { k: 'cards', i: [['ا ب ج ح خ ع غ ف ق ك م ه و ي', 'moon letters'], ['ت ث د ذ ر ز س ش ص ض ط ظ ل ن', 'sun letters']] }),
    ] },
    { t: 'machine', n: 'The “al” machine', m: 'al' },
    { t: 'quiz', n: 'Sun or moon?', i: [
      Q('How do you say this word?', ['ash-shams', 'al-shams'], 'Is the star visible when the sun is up?', 'ش is a sun letter, so the laam hides: ash-shams.', { c: c('91:1', 'والشمس', 'laam_shamsiyah') }),
      Q('How do you say this word?', ['al-qamar', 'aq-qamar'], 'Moon and stars can be seen together.', 'ق is a moon letter, so the laam is clear: al-qamar.', { c: c('91:2', 'والقمر', 'ل') }),
      S('Sort into families.', { 'Sun letters': 'ش ن س ر', 'Moon letters': 'ق ب م ك' }, 'Sun letters live near the tip of the tongue, close to laam.', 'ش ن س ر melt the laam. ق ب م ك keep it clear.'),
      Q('You see a shaddah on the letter right after “al”. What does it tell you?', ['It is a sun letter: skip the laam', 'It is a moon letter: say the laam', 'Stop reading'], 'The laam melted into that letter and made it stronger.', 'The shaddah is the melted laam. So do not say the laam by itself.'),
      Q('Which mark does the laam wear before a moon letter?', ['A sukoon', 'A shaddah', 'Nothing'], 'In the Quran it looks like a tiny khaa head without a dot.', 'Before a moon letter the laam has a clear sukoon.'),
      Q('How many sun letters are there?', ['14', '7', '28'], 'The 28 letters are shared equally.', '14 sun letters and 14 moon letters.'),
    ] },
    { t: 'detective', n: 'Qur’an detective: sun or moon', pool: 'al', q: 10 },
    { t: 'surah', n: 'Recite Ash-Shams, 9–15', s: 91, a: [9, 15] },
    { t: 'match', n: 'Word match', w: [['نَاقَة', 'she-camel'], ['ذَنْب', 'sin'], ['عُقْبَى', 'end, outcome'], ['نَجْم', 'star'], ['مَطَر', 'rain'], ['نِعْمَة', 'blessing'], ['ضُحَى', 'morning light'], ['خَلَقَ', 'to create'], ['عَلَامَة', 'sign']] },
    { t: 'boss' },
  ],
  bag: [
    { t: 'Grammar gem: “the” without al', p: 'Some words already mean one special thing, so they do not need al. Names, like ثَمُود. Words like “he” and “I”. Pointing words like “this”. Calling words like “O boy!”.', x: [['هُوَ', 'he'], ['هٰذَا', 'this'], ['الَّذِي', 'the one who'], ['يَا وَلَدُ', 'O boy!'], ['كِتَابُ زَيْد', 'Zayd’s book']] },
    { t: 'Word-building: Form IV', p: 'Add أَ at the front and you often get “to make something happen”. أَفْلَحَ means to succeed. It first described a farmer whose seeds grew well. Clean your soul, and you will harvest good things too.', x: [['أَهْلَكَ', 'to destroy'], ['أَحْسَنَ', 'to do good'], ['أَعْجَزَ', 'to make someone unable']] },
    { t: 'Sound words', p: 'Some four-letter words sound like what they mean! دَمْدَمَ, in this surah, means to crush. Say it loudly. Boom, boom!', x: [['وَسْوَسَ', 'to whisper'], ['زُلْزِلَ', 'to be shaken']] },
    { t: 'A camel for every day', p: 'Language experts say Arabic has over 100 words for camels. At least ten words for them are in the Qur’an.', x: [['نَاقَة', 'a female camel'], ['جَمَل', 'a camel (4 years or older)'], ['بَعِير', 'a camel carrying a load'], ['الإِبِل', 'a big group of camels'], ['ضَامِر', 'a thin camel']] },
    { t: 'Story time: Who is your Lord?', d: [['سَلْمَى', 'مَنْ رَبُّكِ؟', 'Who is your Lord?'], ['جُوَيْرِيَة', 'رَبِّيَ اللهُ الَّذِي خَلَقَنِي.', 'My Lord is Allah, who created me.'], ['سَلْمَى', 'بِأَيِّ شَيْءٍ تَعْرِفِينَ رَبَّكِ؟', 'How do you know your Lord?'], ['جُوَيْرِيَة', 'بِعَلَامَاتٍ كَثِيرَةٍ: اللَّيْلُ وَالنَّهَارُ وَالشَّمْسُ وَالقَمَرُ.', 'By many signs: the night, the day, the sun and the moon.']] },
  ],
});

CH({
  id: 'c4', title: 'Letter superpowers: pairs', ar: 'الصِّفَاتُ المُتَضَادَّة', sub: 'Whisper or loud, stop or flow, heavy or light',
  src: '1C Lesson 4 · Science of Tajweed, Lesson 2 · Review Guide',
  quote: ['Whoever does not “sing” the Qur’an is not one of us.', 'Prophet Muhammad ﷺ (Bukhari)'],
  steps: [
    { t: 'watch', n: 'Breath: whisper or loud', s: [
      W('Same house, different kids', 'Taa, daal and heavy taa live in the very same spot. So why do they sound different? Because each letter has its own superpowers, called sifaat. There are seventeen main ones. Today we meet the ones that come in opposite pairs, like hot and cold.', { k: 'cards', i: [['ت', 'light and whispery'], ['د', 'light and loud'], ['ط', 'heavy and loud']] }),
      W('Hams: the whisper', 'Hold your hand in front of your mouth and say fff, or sss. Feel the wind? That is hams, a whisper. The breath keeps flowing. If a candle were there, its flame would dance.', { k: 'candle', ar: 'فْ', on: 1 }, [c('103:2', 'خسر', 'س')]),
      W('Ten whispering letters', 'Ten letters whisper. Scholars hid them in a little sentence, so you can remember them. Fahath-thahu shakhsun sakat. For taa and kaaf, the puff is clearest when they carry a sukoon.', { k: 'cards', i: [['فَحَثَّهُ شَخْصٌ سَكَتَ', 'the memory sentence'], ['ف ح ث ه ش خ ص س ك ت', 'the ten whispering letters']] }),
      W('Jahr: the loud voice', 'All the other letters have jahr. The breath is held back, and your voice does the work. Say baa. The candle flame stays still. Put a finger on your throat, and feel it buzz.', { k: 'candle', ar: 'بْ', on: 0 }),
    ] },
    { t: 'quiz', n: 'The candle test', i: [
      Q('You say this letter and the candle flame dances. Which power is it?', ['Hams (whisper)', 'Jahr (loud)'], 'Dancing flame means breath is flowing.', 'Breath flows out with س, so it has hams.', { big: 'سْ' }),
      S('Will the candle flame dance or stay still?', { 'Dances (hams)': 'ف ح س ش', 'Stays still (jahr)': 'ب د ز ع' }, 'Try each one with your hand in front of your mouth.', 'ف ح س ش are in “fahath-thahu shakhsun sakat”. The others are jahr.'),
      Q('How many letters whisper?', ['10', '7', '14'], 'Count them in فَحَثَّهُ شَخْصٌ سَكَتَ.', 'Ten letters have hams: ف ح ث ه ش خ ص س ك ت. The rest have jahr.'),
      T('Tap a whispering letter (hams).', c('91:4', 'يغشىها'), 'ش ه', 'Listen for “shhh”. There is a second one near the end, too.', 'ش and ه are both hams letters, so either one is right.'),
    ] },
    { t: 'watch', n: 'Sound: stop, slide or in between', s: [
      W('Shiddah: the door slams', 'Say ab. Your voice stops, like a door slamming shut. That is shiddah, a strong stop. Eight letters do it. The memory words are, ajid qatin bakat.', { k: 'door', m: 0, ar: 'ء ج د ق ط ب ك ت', en: 'أَجِدُ قَطٍ بَكَتْ' }),
      W('Rakhaawah: the door is open', 'Now say asss. You could keep going until your breath runs out! The door is wide open, and the sound flows. That is rakhaawah, or softness.', { k: 'door', m: 2, ar: 'س ش ف ح ه ز …', en: 'all the remaining letters' }),
      W('Tawassut: the door is half open', 'Five letters are in the middle. The sound does not slam shut, but it does not flow freely either. The door is half open. They are laam, noon, ayn, meem and raa. The memory words are, lin umar.', { k: 'door', m: 1, ar: 'ل ن ع م ر', en: 'لِنْ عُمَر' }),
      W('Why it matters', 'These three tell you how long to hold a resting letter. Slam letters are short. Half open letters are medium. Open letters take the longest. Listen to the ends of these words.', { k: 'steps', i: ['Shiddah: short', 'Tawassut: medium', 'Rakhaawah: longer'] }, [c('112:1', 'احد', 'د'), c('105:5', 'ماكول', 'ل'), c('114:1', 'الناس', 'س')]),
    ] },
    { t: 'quiz', n: 'Which door?', i: [
      S('Slam, half-open or wide open?', { 'Slams (shiddah)': 'ب د ق', 'Half open (tawassut)': 'ل ن م', 'Wide open (rakhaawah)': 'س ف ش' }, 'Can you hold the sound for five seconds? Then the door is open.', 'ب د ق stop at once. ل ن م are in the middle. س ف ش flow on.'),
      Q('Which memory words hold the five “half-open” letters?', ['لِنْ عُمَر', 'أَجِدُ قَطٍ بَكَتْ', 'فَحَثَّهُ شَخْصٌ سَكَتَ'], 'It has only five letters.', 'لِنْ عُمَر gives ل ن ع م ر, the tawassut letters.', { ar: 1 }),
      Q('You can hold this sound for as long as your breath lasts. It has…', ['rakhaawah', 'shiddah'], 'Is the door open or shut?', 'The sound of س keeps flowing, so it has rakhaawah.', { big: 'سْ' }),
      Q('These powers tell you how long to hold a letter when it has a…', ['sukoon', 'fathah', 'dammah'], 'The letter must be resting.', 'We notice stop, middle and flow most when the letter is saakin.'),
    ] },
    { t: 'watch', n: 'Tongue: heavy or light', s: [
      W('Isti’laa: the tongue climbs', 'For seven letters, the back of the tongue climbs up to the roof of the mouth. The sound becomes thick and heavy, like an elephant’s footsteps. This is isti’laa, and we call these the heavy letters. The memory words are, khussa daghtin qiz.', { k: 'weigh', h: 'خ ص ض غ ط ق ظ', l: 'all the others' }),
      W('Istifaal: the tongue rests low', 'For all the other letters, the tongue stays low, and the sound is thin and light, like a feather. This is istifaal. Heavy sounds are called tafkheem. Light sounds are called tarqeeq.', { k: 'vs', a: ['صَ', 'heavy', 'tafkheem', 'tongue goes up'], b: ['سَ', 'light', 'tarqeeq', 'tongue stays low'] }),
      W('Itbaaq: the lid closes', 'Four of the heavy letters are super heavy. The tongue sticks up to the roof, like a lid closing on a pot. They are saad, daad, heavy taa and zaa. This is itbaaq, closing. All other letters have infitaah, opening.', { k: 'cards', i: [['ص ض ط ظ', 'itbaaq: always super heavy'], ['ق غ خ', 'heavy, but the lid stays open']] }, [c('86:1', 'والطارق', 'ط'), c('1:7', 'المغضوب', 'ض')]),
      W('Heavy letters can get tired', 'Saad, daad, taa and zaa are strong all the time. But qaaf, ghayn and khaa get weaker when they carry a kasrah. Think of a weightlifter. Some never get tired. Others wobble a little when they bend down.', { k: 'cards', i: [['ص ض ط ظ', 'always strong'], ['قِ', 'weaker with kasrah'], ['غِ خِ', 'weaker with kasrah, or resting after a kasrah']] }),
      W('Three shape-shifters', 'Three letters can change. The laam in the name Allah, the letter raa, and the alif. Sometimes they are heavy, sometimes light. We will learn their secrets soon. Also, there is a fifth pair, about the edges of the mouth. This course only gives you its name.', { k: 'cards', i: [['ل', 'only in the name “Allah”'], ['ر', 'chapter 6'], ['ا', 'copies the letter before it']] }),
    ] },
    { t: 'quiz', n: 'Elephant or feather?', i: [
      S('Heavy or light?', { 'Heavy': 'ص ط ق خ', 'Light': 'س ت ك ح' }, 'The heavy letters hide in خُصَّ ضَغْطٍ قِظْ.', 'ص ط ق خ are heavy. Look at their light twins: س ت ك ح.'),
      S('Super heavy, or just heavy?', { 'Super heavy (itbaaq)': 'ص ض ط ظ', 'Heavy': 'ق غ خ' }, 'For which ones does the lid close?', 'Only ص ض ط ظ have itbaaq.'),
      Q('What does your tongue do for a heavy letter?', ['The back of it goes up', 'It stays flat', 'It sticks out'], 'Isti’laa means rising.', 'The back of the tongue rises to the roof, and the sound becomes thick.'),
      Q('Which letter becomes weaker when it has a kasrah?', ['ق', 'ط', 'ص'], 'The four super-heavy ones never get tired.', 'ق (and غ خ) are weaker with a kasrah. ص ض ط ظ are always strong.', { ar: 1 }),
      T('Tap the heavy letter.', c('86:1', 'والطارق'), 'ط ق', 'There are two heavy letters. Tap either one!', 'Both ط and ق are heavy. ط is even super heavy.'),
    ] },
    { t: 'detective', n: 'Qur’an detective: heavy or light', pool: 'heavy', q: 10 },
    { t: 'surah', n: 'Recite Al-Balad, 1–10', s: 90, a: [1, 10] },
    { t: 'match', n: 'Word match', w: [['بَلَد', 'city'], ['وَالِد', 'parent'], ['كَبَد', 'hardship'], ['مَال', 'wealth'], ['عَيْن', 'eye'], ['لِسَان', 'tongue'], ['شَفَتَيْنِ', 'two lips'], ['إِنْسَان', 'human being'], ['يَقُولُ', 'he says']] },
    { t: 'boss' },
  ],
  bag: [
    { t: 'Grammar gem: exactly two', p: 'Arabic has a special ending for “two of something”. One eye is عَيْن. Two eyes is عَيْنَيْنِ. This surah counts your gifts: two eyes, two lips and two paths.', x: [['عَيْنَيْنِ', 'two eyes'], ['شَفَتَيْنِ', 'two lips'], ['النَّجْدَيْنِ', 'the two paths']] },
    { t: 'Three ways to say no', p: 'لَا says “does not”. لَمْ says “did not”. لَنْ says “never will”. The surah uses all three!', x: [['لَا يَسْكُنُ', 'he does not live'], ['لَمْ يَسْكُنْ', 'he did not live'], ['لَنْ يَسْكُنَ', 'he will not live']] },
    { t: 'Word family: ح ل ل', p: 'This root is about untying a knot. Prophet Musa asked Allah: “Untie the knot from my tongue.” It is a lovely dua before you recite!', x: [['وَاحْلُلْ عُقْدَةً مِنْ لِسَانِي', 'and untie the knot from my tongue (20:27)']] },
    { t: 'Story time: What is your religion?', d: [['سَلْمَى', 'مَا دِينُكِ؟', 'What is your religion?'], ['جُوَيْرِيَة', 'دِينِيَ الإِسْلَام.', 'My religion is Islam.'], ['سَلْمَى', 'مَنْ هُوَ الرَّسُولُ؟', 'Who is the Messenger?'], ['جُوَيْرِيَة', 'هُوَ النَّبِيُّ مُحَمَّدٌ ﷺ.', 'He is the Prophet Muhammad ﷺ.'], ['جُوَيْرِيَة', 'الصَّلَاةُ رُكْنٌ مِنْ أَرْكَانِ الإِسْلَام.', 'Prayer is one of the pillars of Islam.']] },
  ],
});

CH({
  id: 'c5', title: 'Letter superpowers: specials', ar: 'صِفَاتٌ لَا ضِدَّ لَهَا', sub: 'Whistle, bounce, glide and stretch',
  src: '1C Lesson 5 · Science of Tajweed, Lesson 2 · Review Guide',
  quote: ['There is a reward in serving every living animal.', 'Prophet Muhammad ﷺ (Bukhari)'],
  steps: [
    { t: 'watch', n: 'Qalqalah: the bouncing ball', s: [
      W('Powers with no opposite', 'Last time, powers came in pairs. Today we meet seven powers that have no opposite. A letter can have one of them, or two, or none. Let us start with the most fun one.', { k: 'cards', i: [['قَلْقَلَة', 'bounce'], ['صَفِير', 'whistle'], ['لِين', 'softness'], ['اِنْحِرَاف', 'leaning'], ['تَكْرِير', 'repeating'], ['تَفَشِّي', 'spreading'], ['اِسْتِطَالَة', 'lengthening']] }),
      W('Drop the ball!', 'Drop a ball on the floor. It hits, then bounces. Qalqalah is just like that. When one of these letters rests on a sukoon, your mouth closes, and then quickly pops open, with a little echo.', { k: 'bounce', ar: 'قْ' }, [c('112:1', 'احد', 'qalaqah')]),
      W('Five bouncy letters', 'Only five letters bounce. Qaaf, taa, baa, jeem and daal. The memory words are, qutbu jad. They only bounce when they have a sukoon, or when you stop on them.', { k: 'cards', i: [['قُطْبُ جَدٍّ', 'the memory words'], ['ق ط ب ج د', 'the five bouncy letters']] }),
      W('Small, medium and big bounces', 'In the middle of a word, the bounce is small. That is the minor qalqalah. When you stop at the end of a word, it is bigger. That is the major one. And if you stop on a bouncy letter with a shaddah, it is the biggest bounce of all!', { k: 'levels', i: [['small', 'middle of a word'], ['big', 'stopping at the end'], ['biggest', 'stopping on a shaddah']] }, [c('96:1', 'اقرا', 'qalaqah'), c('112:1', 'احد', 'qalaqah'), c('111:1', 'وتب', 'qalaqah')]),
      W('Do not add a vowel!', 'Be careful. A bounce is tiny. Do not turn it into a full vowel. We say ahad, with a little echo. We do not say ahada. Let go gently, like letting go of a tiny spring.', { k: 'vs', a: ['أَحَدْ', 'yes: a tiny echo'], b: ['أَحَدَ', 'no: a full fathah'] }),
    ] },
    { t: 'quiz', n: 'Bounce check', i: [
      S('Which letters bounce?', { 'Bounces': 'ق ط ب ج د', 'No bounce': 'س ل م ك' }, 'Remember قُطْبُ جَدٍّ.', 'Only ق ط ب ج د have qalqalah.'),
      Q('When does a bouncy letter bounce?', ['When it has a sukoon or you stop on it', 'When it has a fathah', 'Always'], 'A ball bounces when it hits the floor and stops.', 'Qalqalah happens when the letter is resting.'),
      Q('How big is this bounce when you stop here?', ['The biggest: a shaddah at a stop', 'Small: the middle of a word', 'No bounce'], 'Look at the mark on the last letter.', 'You stop on ب with a shaddah, so it is the strongest qalqalah.', { c: c('111:1', 'وتب', 'qalaqah') }),
      T('Tap the letter that bounces.', c('90:4', 'لقد', ''), 'د', 'Find a letter of قُطْبُ جَدٍّ that has a sukoon.', 'The د has a sukoon, so it bounces. The ق has a fathah, so it does not.'),
      T('Tap the letter that bounces.', c('96:1', 'اقرا', ''), 'ق', 'Which bouncy letter is resting?', 'ق has a sukoon in the middle of the word: a small bounce.'),
    ] },
    { t: 'detective', n: 'Qur’an detective: how big is the bounce?', pool: 'qalqalah', q: 10 },
    { t: 'watch', n: 'Whistle, glide and spread', s: [
      W('Safeer: the whistle', 'Zay, saad and seen have safeer. It sounds like a bird’s whistle, or a buzzing bee. It is strongest when they carry a sukoon. Your source book orders them zay, saad, seen, from weakest to strongest.', { k: 'cards', i: [['ز', 'buzz'], ['ص', 'thick whistle'], ['س', 'thin whistle']] }, [c('97:5', 'سلم', 'س'), c('103:3', 'بالصبر', 'ص')]),
      W('Leen: the soft slide', 'Leen means softness. It happens when a resting waw or yaa comes after a fathah. Aw, as in khawf. Ay, as in bayt. It is like sliding gently down a slide.', { k: 'cards', i: [['ـَوْ', 'fathah + waw: “aw”'], ['ـَيْ', 'fathah + yaa: “ay”']] }, [c('106:4', 'خوف', 'و'), c('106:3', 'البيت', 'ي')]),
      W('Raa: the letter to control', 'The tip of the tongue wants to tremble on the letter raa. That is takreer, repeating. This is a power to hold back! Tap just once. Not a long rrrr, like a motorbike.', { k: 'vs', a: ['رَ', 'yes: one light tap'], b: ['ررررَ', 'no: a motorbike'] }),
      W('Inhiraaf: the leaning letters', 'Laam and raa both have inhiraaf, which means leaning. Each one leans away from its own home, towards the other one’s home. Like two neighbours chatting over a fence.', { k: 'cards', i: [['ل', 'leans towards ر'], ['ر', 'leans towards ل']] }),
      W('Sheen spreads, daad stretches', 'Sheen has tafash-shee, spreading. The air fills your whole mouth, like water from a sprinkler. Do not do that to the letter jeem! And daad has istitaalah, lengthening. Its sound travels along the side of the tongue, all the way to laam’s home.', { k: 'cards', i: [['ش', 'tafash-shee: air spreads'], ['ض', 'istitaalah: long journey']] }, [c('91:1', 'والشمس', 'ش'), c('100:1', 'ضبحا', 'ض')]),
    ] },
    { t: 'quiz', n: 'Match the power', i: [
      Q('Which letters whistle?', ['ز س ص', 'ق ط ب', 'ل ر ن'], 'Think of a bee and a bird.', 'ز س ص have safeer, the whistle.', { ar: 1 }),
      Q('Which power must you hold back?', ['Takreer (repeating raa)', 'Safeer (whistle)', 'Qalqalah (bounce)'], 'No motorbikes, please!', 'The takreer of ر should be kept small. Tap once.'),
      Q('Is there a leen letter in this word?', ['Yes: resting waw after a fathah', 'No'], 'Look at the mark before the و.', 'خَوْف has fathah, then a resting waw: leen.', { c: c('106:4', 'خوف', 'و') }),
      Q('Which letter spreads air all over the mouth?', ['ش', 'ج', 'ض'], 'Shhhh!', 'ش has tafash-shee. A common mistake is doing it with ج.', { ar: 1 }),
      Q('Which letter has the longest journey, called istitaalah?', ['ض', 'ص', 'د'], 'It starts at the back sides of the tongue.', 'ض stretches along the side of the tongue until it reaches the place of ل.', { ar: 1 }),
      T('Tap the leen letter.', c('106:3', 'البيت', ''), 'ي', 'A resting waw or yaa after a fathah.', 'The ي is resting after a fathah: “ay”.'),
    ] },
    { t: 'surah', n: 'Recite Al-Balad, 11–20', s: 90, a: [11, 20] },
    { t: 'match', n: 'Word match', w: [['إِطْعَام', 'feeding'], ['مِسْكِين', 'poor person'], ['يَتِيم', 'orphan'], ['رَقَبَة', 'neck; slave'], ['ظِلّ', 'shade'], ['ذَكَرَ', 'to remember'], ['خَافَ', 'to fear'], ['يَمِين', 'right'], ['شِمَال', 'left']] },
    { t: 'boss' },
  ],
  bag: [
    { t: 'Letters that push', p: 'Many Arabic words that start with ز are about pushing or moving with force. And the well of Zamzam has been gushing with water since the time of Hajar!', x: [['زَلْزَلَ', 'to quake'], ['زَحَفَ', 'to advance'], ['زَجَرَ', 'to drive away'], ['زَمْزَم', 'Zamzam']] },
    { t: 'Grammar gem: pointing words', p: 'Pointing words tell you if something is near or far. أُولَٰئِكَ أَصْحَابُ الْمَيْمَنَةِ means “those are the people of the right”.', x: [['هٰذَا / هٰذِهِ', 'this'], ['ذٰلِكَ / تِلْكَ', 'that'], ['هٰؤُلَاءِ', 'these'], ['أُولٰئِكَ', 'those'], ['هُنَا / هُنَاكَ', 'here / there']] },
    { t: 'Word-building: Form VI', p: 'Add تَ at the front and an alif in the middle, and you get “doing it to each other”. وَتَوَاصَوْا means they encourage each other to be patient and kind.', x: [['تَعَاوَنَ', 'to help each other'], ['تَعَارَفَ', 'to get to know each other'], ['تَسَاءَلَ', 'to ask each other']] },
    { t: 'Story time: seven people in the shade', p: 'The Prophet ﷺ told us about seven people whom Allah will shade on a day when there is no other shade: a fair leader, a young person who grows up worshipping Allah, someone who remembers Allah alone and cries, someone whose heart is attached to the masjid, two friends who love each other for Allah, someone who says “I fear Allah” when invited to do wrong, and someone who gives charity so secretly that the left hand does not know what the right hand gave. (Bukhari and Muslim)' },
  ],
});
