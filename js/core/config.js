export const DATA_VERSION = 'dual-exams-20261118';

const EXAMS = {
  'aws-cip': {
    slug: 'aws-cip',
    code: 'AIP-C01',
    title: 'AWS AIP-C01 中文题库',
    primaryLanguage: 'zh-CN',
    questionsPath: '../../data/questions-zh.json',
    solutionsPath: '../../data/solutions.json',
    storagePrefix: 'aws-aip-c01',
  },
  'ccar-f': {
    slug: 'ccar-f',
    code: 'CCAR-F',
    title: 'Claude CCAR-F 中文题库',
    primaryLanguage: 'en',
    questionsPath: '../../data/ccar-f/questions-zh.json',
    solutionsPath: '../../data/ccar-f/solutions.json',
    storagePrefix: 'anthropic-ccar-f',
  },
  'ccar-p': {
    slug: 'ccar-p',
    code: 'CCAR-P',
    title: 'Claude CCAR-P 中文题库',
    primaryLanguage: 'en',
    questionsPath: '../../data/ccar-p/questions-zh.json',
    solutionsPath: '../../data/ccar-p/solutions.json',
    storagePrefix: 'anthropic-ccar-p',
    dataVersion: 'ccar-p-128-20261203',
    // 已删除的原卷题号映射到保留的第一题，供旧链接和标记使用。
    duplicateIds: {
      11: 7, 12: 4, 24: 19, 25: 17, 26: 14, 30: 28,
      32: 29, 49: 23, 52: 33, 55: 45, 56: 51, 57: 37,
      59: 46, 72: 58, 75: 60, 93: 81, 94: 9, 95: 79,
      96: 70, 97: 74, 99: 63, 100: 76, 101: 78, 124: 10,
      131: 121, 132: 110, 133: 104, 134: 112, 135: 119, 157: 102,
      158: 31, 160: 114, 161: 145, 162: 155, 163: 153,
    },
  },
};

const examSlug = document.documentElement.dataset.exam;
export const EXAM = EXAMS[examSlug];

if (!EXAM) throw new Error(`未知题库：${examSlug || '未指定'}`);

export function canonicalQuestionId(id) {
  return EXAM.duplicateIds?.[id] ?? id;
}

function versionedDataUrl(path) {
  const url = new URL(path, import.meta.url);
  url.searchParams.set('v', EXAM.dataVersion ?? DATA_VERSION);
  return url.href;
}

export const DATA_PATHS = {
  questions: versionedDataUrl(EXAM.questionsPath),
  solutions: versionedDataUrl(EXAM.solutionsPath),
};

export const STORAGE_KEYS = {
  answers: `${EXAM.storagePrefix}-answer-records-v1`,
  markedQuestions: `${EXAM.storagePrefix}-marked-questions-v1`,
  memorizationMode: `${EXAM.storagePrefix}-memorization-mode-v1`,
};
