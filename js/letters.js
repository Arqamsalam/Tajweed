/* One Qur'an word for every letter, and the areas of the mouth map. */
window.LETTERS = {
  'ء': c('113:1', 'اعوذ', 'ء1'), 'ه': c('112:1', 'هو', 'ه'), 'ع': c('78:1', 'عم', 'ع'), 'ح': c('102:2', 'حتى', 'ح'),
  'غ': c('113:3', 'غاسق', 'غ'), 'خ': c('96:2', 'خلق', 'خ'), 'ق': c('112:1', 'قل', 'ق'), 'ك': c('102:3', 'كلا', 'ك'),
  'ج': c('98:8', 'جزاوهم', 'ج'), 'ش': c('113:2', 'شر', 'ش'), 'ي': c('78:18', 'يوم', 'ي'), 'ض': c('100:1', 'ضبحا', 'ض'),
  'ل': c('109:6', 'لكم', 'ل'), 'ن': c('101:11', 'نار', 'ن'), 'ر': c('98:2', 'رسول', 'ر'), 'ط': c('105:3', 'طيرا', 'ط'),
  'د': c('109:6', 'دينكم', 'د'), 'ت': c('111:1', 'تبت', 'ت'), 'ص': c('100:3', 'صبحا', 'ص'), 'س': c('97:5', 'سلم', 'س'),
  'ز': c('102:2', 'زرتم', 'ز'), 'ظ': c('77:30', 'ظل', 'ظ'), 'ذ': c('111:3', 'ذات', 'ذ'), 'ث': c('102:4', 'ثم', 'ث'),
  'ف': c('108:2', 'فصل', 'ف'), 'و': c('103:1', 'والعصر', 'و'), 'م': c('114:2', 'ملك', 'م'), 'ب': c('1:1', 'بسم', 'ب'),
};
window.REGIONS = [
  { id: 'th3', n: 'Bottom of the throat', l: 'ء ه', d: 'The deepest place, down near your chest.' },
  { id: 'th2', n: 'Middle of the throat', l: 'ع ح', d: 'Squeeze here for ع. Breathe out here for ح.' },
  { id: 'th1', n: 'Top of the throat', l: 'غ خ', d: 'Close to your mouth, like gargling water.' },
  { id: 'tb', n: 'Back of the tongue', l: 'ق ك', d: 'The back of the tongue goes up. ق is a little deeper than ك.' },
  { id: 'tm', n: 'Middle of the tongue', l: 'ج ش ي', d: 'The middle of the tongue rises to the roof of the mouth.' },
  { id: 'ts', n: 'Sides of the tongue', l: 'ض ل', d: 'ض uses the side and the back teeth. ل uses the front edges and the gums.' },
  { id: 'tt', n: 'Tip of the tongue', l: 'ن ر ط د ت ص س ز ظ ذ ث', d: 'The busiest place of all! Eleven letters start here.' },
  { id: 'lips', n: 'The lips', l: 'ف ب م و', d: 'ف: top teeth on the bottom lip. ب م: lips together. و: lips in a circle.' },
  { id: 'nose', n: 'The nose', l: 'ن م', d: 'The hum of ن and م comes out here. It is called ghunnah.' },
  { id: 'jawf', n: 'The empty space', l: '', d: 'The open space of your mouth and throat. The three stretchy madd letters ا و ي float out from here.' },
];
