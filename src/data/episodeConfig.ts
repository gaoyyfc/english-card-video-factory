export type HookType =
  | 'misconception'
  | 'stop_hard_memorizing'
  | 'three_second_challenge'
  | 'mistake_correction'
  | 'exam_panic'
  | 'word_flash'
  | 'sentence_conflict'
  | 'emotion_release'
  | 'speaking_upgrade';

export type HookTone = 'urgent' | 'curious' | 'exam' | 'playful' | 'serious';

export type HookConfig = {
  type: HookType;
  mainText: string;
  subText: string;
  shockText: string;
  flashWords: string[];
  rootText?: string;
  tone: HookTone;
};

export type CoverConfig = {
  creatorName?: string;
  badgeText?: string;
  headline?: string;
  subHeadline?: string;
  memoryLine?: string;
  retentionPrompt?: string;
  highlightWords?: string[];
  accentAnimalId?: string;
  creatorAnimalId?: string;
};

export type LottiePosition = 'left-bottom' | 'right-bottom' | 'center-bg';

export type LottieConfig = {
  fileName?: string;
  visible?: boolean;
  position?: LottiePosition;
};

export type EpisodeConfig = {
  type: 'root-word' | 'sentence-pattern' | 'read-aloud-vocab';
  episodeId: string;
  exportBaseName: string;
  durationTargetSeconds?: number;
  width?: number;
  height?: number;
  fps?: number;
  bgmId?: string;
  bgmVolume: number;
  bgmSafetyCap?: number;
  bgmDuckingFactor?: number;
  voiceVolume: number;
  sfxVolume: number;
  hook?: HookConfig;
  cover?: CoverConfig;
  lottie?: LottieConfig;
};

export const episodeConfig: EpisodeConfig = {
  type: 'read-aloud-vocab',
  episodeId: '038_kejie_divine_move',
  exportBaseName: '038_kejie_divine_move',
  durationTargetSeconds: 30,
  width: 960,
  height: 720,
  fps: 30,
  bgmId: 'tech_006',
  bgmVolume: 0.16,
  bgmSafetyCap: 0.2,
  bgmDuckingFactor: 0.72,
  voiceVolume: 1,
  sfxVolume: 0.12,
  cover: {
    creatorName: '小猪盖被',
    badgeText: '情景式背单词',
    headline: '柯洁这一手，全场安静',
    subHeadline: '读秒之下捕捉破绽，棋局瞬间逆转',
    memoryLine: '局势胶着 -> 读秒施压 -> 捕捉破绽 -> 精准落子 -> 逆转全场',
    retentionPrompt: '跟读一段高能棋局，顺便记住12个新词',
    highlightWords: ['tight', 'weakness', 'reverse', 'brilliant'],
    accentAnimalId: 'cute_pig',
    creatorAnimalId: 'cute_pig',
  },
};

