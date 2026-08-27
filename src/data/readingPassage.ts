export type StoryTextToken = {type: 'text'; text: string};
export type StoryWordToken = {type: 'word'; wordId: string};
export type StoryToken = StoryTextToken | StoryWordToken;
export type StoryLine = {id: string; tokens: StoryToken[]};

export type ReadingTargetWord = {
  id: string;
  word: string;
  phonetic: string;
  partOfSpeech: string;
  meaning: string;
  scenePhrase: string;
  sceneMeaning: string;
  order: number;
};

export type ReadingPassage = {
  episodeId: string;
  title: string;
  topicLabel: string;
  challengeLabel: string;
  sourceText: string;
  sceneHook: string;
  memoryLine: string;
  storyLines: StoryLine[];
  targetWords: ReadingTargetWord[];
};

export const readingPassage: ReadingPassage = {
  episodeId: '038_kejie_divine_move',
  title: '柯洁神之一手',
  topicLabel: '情景式背单词',
  challengeLabel: '30秒记12词',
  sourceText: '读秒压力下，柯洁捕捉破绽，精准落子，让原本胶着的棋局瞬间逆转。',
  sceneHook: '所有人都以为他要防守，下一秒棋盘直接安静。',
  memoryLine: '局势胶着 -> 读秒施压 -> 捕捉破绽 -> 精准落子 -> 逆转全场',
  storyLines: [
    {id: 'l1', tokens: [{type: 'text', text: '棋盘局势 '}, {type: 'word', wordId: 'tight'}, {type: 'text', text: '，双方都在 '}, {type: 'word', wordId: 'calculate'}, {type: 'text', text: '。'}]},
    {id: 'l2', tokens: [{type: 'text', text: '读秒进入 '}, {type: 'word', wordId: 'countdown'}, {type: 'text', text: '，每一步都带着 '}, {type: 'word', wordId: 'pressure'}, {type: 'text', text: '。'}]},
    {id: 'l3', tokens: [{type: 'text', text: '大家以为要 '}, {type: 'word', wordId: 'defend'}, {type: 'text', text: '，柯洁却突然 '}, {type: 'word', wordId: 'spot'}, {type: 'text', text: ' 一处 '}, {type: 'word', wordId: 'weakness'}, {type: 'text', text: '。'}]},
    {id: 'l4', tokens: [{type: 'text', text: '棋子落得 '}, {type: 'word', wordId: 'precise'}, {type: 'text', text: '，整个房间瞬间安静。'}]},
    {id: 'l5', tokens: [{type: 'text', text: '对手开始 '}, {type: 'word', wordId: 'hesitate'}, {type: 'text', text: '，原本的优势变得 '}, {type: 'word', wordId: 'fragile'}, {type: 'text', text: '。'}]},
    {id: 'l6', tokens: [{type: 'text', text: '这一手直接 '}, {type: 'word', wordId: 'reverse'}, {type: 'text', text: ' 局面，全场只剩一句：'}, {type: 'word', wordId: 'brilliant'}, {type: 'text', text: '。'}]},
  ],
  targetWords: [
    {id: 'tight', word: 'tight', phonetic: '/taɪt/', partOfSpeech: 'adj.', meaning: '胶着的；紧张的', scenePhrase: '棋盘局势非常胶着', sceneMeaning: '形容局面接近、没有明显空间或余地。', order: 1},
    {id: 'calculate', word: 'calculate', phonetic: '/ˈkælkjuleɪt/', partOfSpeech: 'v.', meaning: '计算；推演', scenePhrase: '双方都在计算后续变化', sceneMeaning: '仔细判断数字、可能性或下一步结果。', order: 2},
    {id: 'countdown', word: 'countdown', phonetic: '/ˈkaʊntdaʊn/', partOfSpeech: 'n.', meaning: '倒计时', scenePhrase: '棋局进入读秒倒计时', sceneMeaning: '从规定数字逐步数到零的计时过程。', order: 3},
    {id: 'pressure', word: 'pressure', phonetic: '/ˈpreʃər/', partOfSpeech: 'n.', meaning: '压力', scenePhrase: '每一步都承受巨大压力', sceneMeaning: '迫使人迅速判断或行动的紧张感。', order: 4},
    {id: 'defend', word: 'defend', phonetic: '/dɪˈfend/', partOfSpeech: 'v.', meaning: '防守；保卫', scenePhrase: '大家以为他会选择防守', sceneMeaning: '保护自己的位置，阻止对方进攻。', order: 5},
    {id: 'spot', word: 'spot', phonetic: '/spɒt/', partOfSpeech: 'v.', meaning: '发现；看出', scenePhrase: '突然看出棋盘上的机会', sceneMeaning: '在复杂环境里快速注意到某事物。', order: 6},
    {id: 'weakness', word: 'weakness', phonetic: '/ˈwiːknəs/', partOfSpeech: 'n.', meaning: '弱点；破绽', scenePhrase: '捕捉到对手的一处破绽', sceneMeaning: '容易被利用或攻击的不利之处。', order: 7},
    {id: 'precise', word: 'precise', phonetic: '/prɪˈsaɪs/', partOfSpeech: 'adj.', meaning: '精准的', scenePhrase: '落子位置极其精准', sceneMeaning: '准确而细致，没有多余偏差。', order: 8},
    {id: 'hesitate', word: 'hesitate', phonetic: '/ˈhezɪteɪt/', partOfSpeech: 'v.', meaning: '犹豫', scenePhrase: '对手面对新变化开始犹豫', sceneMeaning: '因为不确定而暂时无法作出决定。', order: 9},
    {id: 'fragile', word: 'fragile', phonetic: '/ˈfrædʒaɪl/', partOfSpeech: 'adj.', meaning: '脆弱的；不稳的', scenePhrase: '原本的优势突然不稳', sceneMeaning: '容易被破坏、失去或发生改变。', order: 10},
    {id: 'reverse', word: 'reverse', phonetic: '/rɪˈvɜːrs/', partOfSpeech: 'v.', meaning: '逆转；扭转', scenePhrase: '一手棋直接扭转局面', sceneMeaning: '让原来的方向、结果或形势反过来。', order: 11},
    {id: 'brilliant', word: 'brilliant', phonetic: '/ˈbrɪliənt/', partOfSpeech: 'adj.', meaning: '绝妙的；精彩的', scenePhrase: '全场感叹这手棋太绝妙', sceneMeaning: '形容想法或表现非常出色、令人惊叹。', order: 12},
  ],
};
