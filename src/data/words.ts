export type RootWord = {
  word: string;
  phonetic: string;
  partOfSpeech: string;
  meaning: string;
  rootChunk?: string;
};

export const rootInfo = {
  root: 'all-',
  meaning: 'all / 全部、完全、整个',
  explanation:
    'all- 放在词前，核心就是“全部、完全、整个”。看到 all-，先把后面的意思推到“全范围”或“最高程度”。',
};

export const words: RootWord[] = [
  {word: 'all-round', rootChunk: 'all', phonetic: '/ˌɔːl ˈraʊnd/', partOfSpeech: 'adj.', meaning: '全面的；多才多艺的'},
  {word: 'all-inclusive', rootChunk: 'all', phonetic: '/ˌɔːl ɪnˈkluːsɪv/', partOfSpeech: 'adj.', meaning: '全包的；包括一切的'},
  {word: 'all-purpose', rootChunk: 'all', phonetic: '/ˌɔːl ˈpɜːrpəs/', partOfSpeech: 'adj.', meaning: '通用的；多用途的'},
  {word: 'all-powerful', rootChunk: 'all', phonetic: '/ˌɔːl ˈpaʊərfəl/', partOfSpeech: 'adj.', meaning: '全能的；权力无边的'},
  {word: 'all-time', rootChunk: 'all', phonetic: '/ˌɔːl ˈtaɪm/', partOfSpeech: 'adj.', meaning: '空前的；历来的'},
  {word: 'all-out', rootChunk: 'all', phonetic: '/ˌɔːl ˈaʊt/', partOfSpeech: 'adj./adv.', meaning: '全力以赴的；彻底地'},
  {word: 'altogether', rootChunk: 'all', phonetic: '/ˌɔːltəˈɡeðər/', partOfSpeech: 'adv.', meaning: '完全地；总共'},
];
