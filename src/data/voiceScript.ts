export type VoiceScriptLine = {
  id: string;
  text: string;
  emotionInstruction: string;
  speedHint: string;
  subtitle: string;
  instruction: string;
};

const instruction = '自然朗读中英混排文案。中文读中文，遇到英文目标词就读英文。不要解释，不要上课腔，语速适中。';

export const voiceScript: VoiceScriptLine[] = [
  {id: 'word-tight', text: '棋盘局势 tight，', emotionInstruction: '直接进入紧张胶着的比赛现场。', speedHint: 'medium', subtitle: 'tight = 胶着的；紧张的', instruction},
  {id: 'word-calculate', text: '双方都在 calculate。', emotionInstruction: '读出双方正在快速推演的感觉。', speedHint: 'medium', subtitle: 'calculate = 计算；推演', instruction},
  {id: 'word-countdown', text: '读秒进入 countdown，', emotionInstruction: '让倒计时的紧迫感自然出现。', speedHint: 'medium', subtitle: 'countdown = 倒计时', instruction},
  {id: 'word-pressure', text: '每一步都带着 pressure。', emotionInstruction: '强调落子承受的压力。', speedHint: 'medium', subtitle: 'pressure = 压力', instruction},
  {id: 'word-defend', text: '大家以为要 defend，', emotionInstruction: '像观众已经猜到他会防守。', speedHint: 'medium', subtitle: 'defend = 防守；保卫', instruction},
  {id: 'word-spot', text: '柯洁却突然 spot', emotionInstruction: '语气出现转折，像突然发现机会。', speedHint: 'medium', subtitle: 'spot = 发现；看出', instruction},
  {id: 'word-weakness', text: '一处 weakness。', emotionInstruction: '落在关键破绽上，简洁有力。', speedHint: 'medium', subtitle: 'weakness = 弱点；破绽', instruction},
  {id: 'word-precise', text: '棋子落得 precise，整个房间瞬间安静。', emotionInstruction: '读出落子后的震撼和安静。', speedHint: 'medium', subtitle: 'precise = 精准的', instruction},
  {id: 'word-hesitate', text: '对手开始 hesitate，', emotionInstruction: '表现对手被打乱后的迟疑。', speedHint: 'medium', subtitle: 'hesitate = 犹豫', instruction},
  {id: 'word-fragile', text: '原本的优势突然变得 fragile。', emotionInstruction: '读出优势突然松动的变化。', speedHint: 'medium', subtitle: 'fragile = 脆弱的；不稳的', instruction},
  {id: 'word-reverse', text: '这一手直接 reverse 局面，', emotionInstruction: '语气上扬，突出局势被扭转。', speedHint: 'medium', subtitle: 'reverse = 逆转；扭转', instruction},
  {id: 'word-brilliant', text: '全场只剩一句：brilliant。', emotionInstruction: '用惊叹但克制的语气收尾。', speedHint: 'medium', subtitle: 'brilliant = 绝妙的；精彩的', instruction},
];
