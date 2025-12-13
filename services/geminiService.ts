import { QuizQuestion, TongueTwister, DifficultyGroup } from '../types';

// Helper to shuffle arrays
const shuffle = <T>(array: T[]): T[] => {
  return array.sort(() => Math.random() - 0.5);
};

// --- STATIC DATA BANK (20 Questions per category) ---

const QUESTION_BANK: Record<string, QuizQuestion[]> = {
  [DifficultyGroup.BPMF]: [
    { id: 'b1', wordCharacter: '爸爸', pinyinFull: 'bà ba', correctInitial: 'b', options: ['b', 'p', 'd', 'm'], englishMeaning: '父親' },
    { id: 'b2', wordCharacter: '背包', pinyinFull: 'bēi bāo', correctInitial: 'b', options: ['b', 'p', 'm', 'f'], englishMeaning: '背在背上的包' },
    { id: 'b3', wordCharacter: '鼻子', pinyinFull: 'bí zi', correctInitial: 'b', options: ['b', 'p', 'd', 'l'], englishMeaning: '呼吸器官' },
    { id: 'b4', wordCharacter: '白雲', pinyinFull: 'bái yún', correctInitial: 'b', options: ['b', 'p', 'm', 'h'], englishMeaning: '天上的雲' },
    { id: 'b5', wordCharacter: '菠蘿', pinyinFull: 'bō luó', correctInitial: 'b', options: ['b', 'p', 'f', 't'], englishMeaning: '鳳梨' },
    { id: 'p1', wordCharacter: '婆婆', pinyinFull: 'pó po', correctInitial: 'p', options: ['p', 'b', 'm', 'f'], englishMeaning: '老婆婆' },
    { id: 'p2', wordCharacter: '蘋果', pinyinFull: 'píng guǒ', correctInitial: 'p', options: ['p', 'b', 'q', 'd'], englishMeaning: '水果' },
    { id: 'p3', wordCharacter: '螃蟹', pinyinFull: 'páng xiè', correctInitial: 'p', options: ['p', 'b', 'm', 't'], englishMeaning: '海鮮' },
    { id: 'p4', wordCharacter: '跑步', pinyinFull: 'pǎo bù', correctInitial: 'p', options: ['p', 'b', 'f', 'h'], englishMeaning: '運動' },
    { id: 'p5', wordCharacter: '葡萄', pinyinFull: 'pú táo', correctInitial: 'p', options: ['p', 'b', 't', 'k'], englishMeaning: '水果' },
    { id: 'm1', wordCharacter: '媽媽', pinyinFull: 'mā ma', correctInitial: 'm', options: ['m', 'n', 'f', 'b'], englishMeaning: '母親' },
    { id: 'm2', wordCharacter: '木頭', pinyinFull: 'mù tou', correctInitial: 'm', options: ['m', 'n', 'l', 'p'], englishMeaning: '樹木材料' },
    { id: 'm3', wordCharacter: '米飯', pinyinFull: 'mǐ fàn', correctInitial: 'm', options: ['m', 'f', 'n', 'b'], englishMeaning: '食物' },
    { id: 'm4', wordCharacter: '貓咪', pinyinFull: 'māo mī', correctInitial: 'm', options: ['m', 'n', 'h', 'f'], englishMeaning: '寵物' },
    { id: 'm5', wordCharacter: '帽子', pinyinFull: 'mào zi', correctInitial: 'm', options: ['m', 'n', 'p', 'b'], englishMeaning: '戴在頭上的' },
    { id: 'f1', wordCharacter: '飛機', pinyinFull: 'fēi jī', correctInitial: 'f', options: ['f', 'h', 'k', 'p'], englishMeaning: '交通工具' },
    { id: 'f2', wordCharacter: '風箏', pinyinFull: 'fēng zhēng', correctInitial: 'f', options: ['f', 'h', 's', 'x'], englishMeaning: '玩具' },
    { id: 'f3', wordCharacter: '衣服', pinyinFull: 'yī fu', correctInitial: 'f', options: ['f', 'h', 'b', 'p'], englishMeaning: '穿在身上的(第二字)' }, // Context: fu
    { id: 'f4', wordCharacter: '飯碗', pinyinFull: 'fàn wǎn', correctInitial: 'f', options: ['f', 'h', 'k', 'm'], englishMeaning: '餐具' },
    { id: 'f5', wordCharacter: '蜂蜜', pinyinFull: 'fēng mì', correctInitial: 'f', options: ['f', 'h', 'p', 'b'], englishMeaning: '甜甜的' },
  ],
  [DifficultyGroup.DTNL]: [
    { id: 'd1', wordCharacter: '弟弟', pinyinFull: 'dì di', correctInitial: 'd', options: ['d', 't', 'l', 'b'], englishMeaning: '家人' },
    { id: 'd2', wordCharacter: '大象', pinyinFull: 'dà xiàng', correctInitial: 'd', options: ['d', 't', 'g', 'q'], englishMeaning: '動物' },
    { id: 'd3', wordCharacter: '蛋糕', pinyinFull: 'dàn gāo', correctInitial: 'd', options: ['d', 't', 'n', 'k'], englishMeaning: '甜點' },
    { id: 'd4', wordCharacter: '電燈', pinyinFull: 'diàn dēng', correctInitial: 'd', options: ['d', 't', 'l', 'n'], englishMeaning: '家電' },
    { id: 'd5', wordCharacter: '袋鼠', pinyinFull: 'dài shǔ', correctInitial: 'd', options: ['d', 't', 'g', 'k'], englishMeaning: '動物' },
    { id: 't1', wordCharacter: '兔子', pinyinFull: 'tù zi', correctInitial: 't', options: ['t', 'd', 'f', 'k'], englishMeaning: '動物' },
    { id: 't2', wordCharacter: '太陽', pinyinFull: 'tài yáng', correctInitial: 't', options: ['t', 'd', 'k', 'h'], englishMeaning: '天體' },
    { id: 't3', wordCharacter: '頭髮', pinyinFull: 'tóu fa', correctInitial: 't', options: ['t', 'd', 'f', 'p'], englishMeaning: '身體部位' },
    { id: 't4', wordCharacter: '跳舞', pinyinFull: 'tiào wǔ', correctInitial: 't', options: ['t', 'd', 'q', 'x'], englishMeaning: '活動' },
    { id: 't5', wordCharacter: '糖果', pinyinFull: 'táng guǒ', correctInitial: 't', options: ['t', 'd', 'k', 'g'], englishMeaning: '零食' },
    { id: 'n1', wordCharacter: '牛奶', pinyinFull: 'niú nǎi', correctInitial: 'n', options: ['n', 'l', 'm', 'h'], englishMeaning: '飲品' },
    { id: 'n2', wordCharacter: '南瓜', pinyinFull: 'nán guā', correctInitial: 'n', options: ['n', 'l', 'm', 'f'], englishMeaning: '蔬菜' },
    { id: 'n3', wordCharacter: '泥土', pinyinFull: 'ní tǔ', correctInitial: 'n', options: ['n', 'l', 'm', 'd'], englishMeaning: '自然' },
    { id: 'n4', wordCharacter: '你好', pinyinFull: 'nǐ hǎo', correctInitial: 'n', options: ['n', 'l', 'm', 'r'], englishMeaning: '問候' },
    { id: 'n5', wordCharacter: '紐扣', pinyinFull: 'niǔ kòu', correctInitial: 'n', options: ['n', 'l', 'z', 'c'], englishMeaning: '衣服配件' },
    { id: 'l1', wordCharacter: '快樂', pinyinFull: 'kuài lè', correctInitial: 'l', options: ['l', 'n', 'r', 'd'], englishMeaning: '心情(第二字)' },
    { id: 'l2', wordCharacter: '老虎', pinyinFull: 'lǎo hǔ', correctInitial: 'l', options: ['l', 'n', 'r', 'h'], englishMeaning: '動物' },
    { id: 'l3', wordCharacter: '禮物', pinyinFull: 'lǐ wù', correctInitial: 'l', options: ['l', 'n', 'y', 'w'], englishMeaning: '驚喜' },
    { id: 'l4', wordCharacter: '藍色', pinyinFull: 'lán sè', correctInitial: 'l', options: ['l', 'n', 'b', 'p'], englishMeaning: '顏色' },
    { id: 'l5', wordCharacter: '拉手', pinyinFull: 'lā shǒu', correctInitial: 'l', options: ['l', 'n', 'd', 't'], englishMeaning: '動作' },
  ],
  [DifficultyGroup.GKH]: [
    { id: 'g1', wordCharacter: '哥哥', pinyinFull: 'gē ge', correctInitial: 'g', options: ['g', 'k', 'h', 'j'], englishMeaning: '家人' },
    { id: 'g2', wordCharacter: '鴿子', pinyinFull: 'gē zi', correctInitial: 'g', options: ['g', 'k', 'h', 'd'], englishMeaning: '鳥類' },
    { id: 'g3', wordCharacter: '骨頭', pinyinFull: 'gǔ tou', correctInitial: 'g', options: ['g', 'k', 'h', 'b'], englishMeaning: '身體' },
    { id: 'g4', wordCharacter: '西瓜', pinyinFull: 'xī guā', correctInitial: 'g', options: ['g', 'k', 'x', 'q'], englishMeaning: '水果(第二字)' },
    { id: 'g5', wordCharacter: '高山', pinyinFull: 'gāo shān', correctInitial: 'g', options: ['g', 'k', 'h', 's'], englishMeaning: '自然' },
    { id: 'k1', wordCharacter: '蝌蚪', pinyinFull: 'kē dǒu', correctInitial: 'k', options: ['k', 'g', 'h', 't'], englishMeaning: '動物' },
    { id: 'k2', wordCharacter: '開門', pinyinFull: 'kāi mén', correctInitial: 'k', options: ['k', 'g', 'h', 'f'], englishMeaning: '動作' },
    { id: 'k3', wordCharacter: '褲子', pinyinFull: 'kù zi', correctInitial: 'k', options: ['k', 'g', 'h', 'p'], englishMeaning: '衣物' },
    { id: 'k4', wordCharacter: '看書', pinyinFull: 'kàn shū', correctInitial: 'k', options: ['k', 'g', 'h', 'c'], englishMeaning: '動作' },
    { id: 'k5', wordCharacter: '考試', pinyinFull: 'kǎo shì', correctInitial: 'k', options: ['k', 'g', 'h', 's'], englishMeaning: '學校' },
    { id: 'h1', wordCharacter: '喝水', pinyinFull: 'hē shuǐ', correctInitial: 'h', options: ['h', 'f', 'k', 'g'], englishMeaning: '動作' },
    { id: 'h2', wordCharacter: '荷花', pinyinFull: 'hé huā', correctInitial: 'h', options: ['h', 'f', 'k', 'g'], englishMeaning: '植物' },
    { id: 'h3', wordCharacter: '猴子', pinyinFull: 'hóu zi', correctInitial: 'h', options: ['h', 'f', 'k', 'n'], englishMeaning: '動物' },
    { id: 'h4', wordCharacter: '海豚', pinyinFull: 'hǎi tún', correctInitial: 'h', options: ['h', 'k', 'f', 'x'], englishMeaning: '動物' },
    { id: 'h5', wordCharacter: '紅色', pinyinFull: 'hóng sè', correctInitial: 'h', options: ['h', 'f', 'g', 'k'], englishMeaning: '顏色' },
    // Fillers to reach 20 mixed
    { id: 'm_g6', wordCharacter: '蘑菇', pinyinFull: 'mó gu', correctInitial: 'g', options: ['g', 'k', 'm', 'h'], englishMeaning: '植物(第二字)' },
    { id: 'm_k6', wordCharacter: '快樂', pinyinFull: 'kuài lè', correctInitial: 'k', options: ['k', 'g', 'h', 'f'], englishMeaning: '心情' },
    { id: 'm_h6', wordCharacter: '黑板', pinyinFull: 'hēi bǎn', correctInitial: 'h', options: ['h', 'f', 'k', 'x'], englishMeaning: '學校' },
    { id: 'm_k7', wordCharacter: '卡片', pinyinFull: 'kǎ piàn', correctInitial: 'k', options: ['k', 'g', 'h', 'q'], englishMeaning: '物品' },
    { id: 'm_g7', wordCharacter: '各個', pinyinFull: 'gè gè', correctInitial: 'g', options: ['g', 'k', 'h', 'z'], englishMeaning: '每一個' },
  ],
  [DifficultyGroup.NL_CHALLENGE]: [
    { id: 'nl1', wordCharacter: '牛奶', pinyinFull: 'niú nǎi', correctInitial: 'n', options: ['n', 'l', 'm', 'h'], englishMeaning: 'niú (牛)' },
    { id: 'nl2', wordCharacter: '奶奶', pinyinFull: 'nǎi nai', correctInitial: 'n', options: ['n', 'l', 'h', 'k'], englishMeaning: 'nǎi (奶)' },
    { id: 'nl3', wordCharacter: '老人', pinyinFull: 'lǎo rén', correctInitial: 'l', options: ['l', 'n', 'r', 'd'], englishMeaning: 'lǎo (老)' },
    { id: 'nl4', wordCharacter: '籃球', pinyinFull: 'lán qiú', correctInitial: 'l', options: ['l', 'n', 'b', 'p'], englishMeaning: 'lán (籃)' },
    { id: 'nl5', wordCharacter: '男女', pinyinFull: 'nán nǚ', correctInitial: 'n', options: ['n', 'l', 'm', 'r'], englishMeaning: 'nán (男)' },
    { id: 'nl6', wordCharacter: '努力', pinyinFull: 'nǔ lì', correctInitial: 'n', options: ['n', 'l', 'm', 'h'], englishMeaning: 'nǔ (努)' },
    { id: 'nl7', wordCharacter: '綠色', pinyinFull: 'lǜ sè', correctInitial: 'l', options: ['l', 'n', 'y', 'j'], englishMeaning: 'lǜ (綠)' },
    { id: 'nl8', wordCharacter: '泥巴', pinyinFull: 'ní bā', correctInitial: 'n', options: ['n', 'l', 'm', 'd'], englishMeaning: 'ní (泥)' },
    { id: 'nl9', wordCharacter: '老師', pinyinFull: 'lǎo shī', correctInitial: 'l', options: ['l', 'n', 's', 'r'], englishMeaning: 'lǎo (老)' },
    { id: 'nl10', wordCharacter: '哪裡', pinyinFull: 'nǎ lǐ', correctInitial: 'n', options: ['n', 'l', 'm', 'h'], englishMeaning: 'nǎ (哪)' },
    { id: 'nl11', wordCharacter: '那裡', pinyinFull: 'nà lǐ', correctInitial: 'n', options: ['n', 'l', 'd', 't'], englishMeaning: 'nà (那)' },
    { id: 'nl12', wordCharacter: '辣味', pinyinFull: 'là wèi', correctInitial: 'l', options: ['l', 'n', 'k', 'h'], englishMeaning: 'là (辣)' },
    { id: 'nl13', wordCharacter: '能夠', pinyinFull: 'néng gòu', correctInitial: 'n', options: ['n', 'l', 'm', 'g'], englishMeaning: 'néng (能)' },
    { id: 'nl14', wordCharacter: '路燈', pinyinFull: 'lù dēng', correctInitial: 'l', options: ['l', 'n', 'd', 'r'], englishMeaning: 'lù (路)' },
    { id: 'nl15', wordCharacter: '南瓜', pinyinFull: 'nán guā', correctInitial: 'n', options: ['n', 'l', 'm', 'f'], englishMeaning: 'nán (南)' },
    { id: 'nl16', wordCharacter: '臉蛋', pinyinFull: 'liǎn dàn', correctInitial: 'l', options: ['l', 'n', 'j', 'q'], englishMeaning: 'liǎn (臉)' },
    { id: 'nl17', wordCharacter: '難過', pinyinFull: 'nán guò', correctInitial: 'n', options: ['n', 'l', 'h', 'k'], englishMeaning: 'nán (難)' },
    { id: 'nl18', wordCharacter: '快樂', pinyinFull: 'kuài lè', correctInitial: 'l', options: ['l', 'n', 'd', 't'], englishMeaning: 'lè (樂)' },
    { id: 'nl19', wordCharacter: '腦袋', pinyinFull: 'nǎo dai', correctInitial: 'n', options: ['n', 'l', 'm', 'h'], englishMeaning: 'nǎo (腦)' },
    { id: 'nl20', wordCharacter: '流汗', pinyinFull: 'liú hàn', correctInitial: 'l', options: ['l', 'n', 'r', 'y'], englishMeaning: 'liú (流)' },
  ],
  [DifficultyGroup.HF_CHALLENGE]: [
    { id: 'hf1', wordCharacter: '飛機', pinyinFull: 'fēi jī', correctInitial: 'f', options: ['f', 'h', 'k', 'p'], englishMeaning: 'fēi (飛)' },
    { id: 'hf2', wordCharacter: '灰塵', pinyinFull: 'huī chén', correctInitial: 'h', options: ['h', 'f', 'k', 'g'], englishMeaning: 'huī (灰)' },
    { id: 'hf3', wordCharacter: '發生', pinyinFull: 'fā shēng', correctInitial: 'f', options: ['f', 'h', 'b', 'p'], englishMeaning: 'fā (發)' },
    { id: 'hf4', wordCharacter: '花生', pinyinFull: 'huā shēng', correctInitial: 'h', options: ['h', 'f', 'g', 'k'], englishMeaning: 'huā (花)' },
    { id: 'hf5', wordCharacter: '喝水', pinyinFull: 'hē shuǐ', correctInitial: 'h', options: ['h', 'f', 'k', 'g'], englishMeaning: 'hē (喝)' },
    { id: 'hf6', wordCharacter: '佛像', pinyinFull: 'fó xiàng', correctInitial: 'f', options: ['f', 'h', 'b', 'p'], englishMeaning: 'fó (佛)' },
    { id: 'hf7', wordCharacter: '紅色', pinyinFull: 'hóng sè', correctInitial: 'h', options: ['h', 'f', 'l', 'n'], englishMeaning: 'hóng (紅)' },
    { id: 'hf8', wordCharacter: '粉紅', pinyinFull: 'fěn hóng', correctInitial: 'f', options: ['f', 'h', 'p', 'b'], englishMeaning: 'fěn (粉)' },
    { id: 'hf9', wordCharacter: '好像', pinyinFull: 'hǎo xiàng', correctInitial: 'h', options: ['h', 'f', 'k', 'g'], englishMeaning: 'hǎo (好)' },
    { id: 'hf10', wordCharacter: '方法', pinyinFull: 'fāng fǎ', correctInitial: 'f', options: ['f', 'h', 'b', 'p'], englishMeaning: 'fāng (方)' },
    { id: 'hf11', wordCharacter: '黃色', pinyinFull: 'huáng sè', correctInitial: 'h', options: ['h', 'f', 'g', 'k'], englishMeaning: 'huáng (黃)' },
    { id: 'hf12', wordCharacter: '房子', pinyinFull: 'fáng zi', correctInitial: 'f', options: ['f', 'h', 'p', 'b'], englishMeaning: 'fáng (房)' },
    { id: 'hf13', wordCharacter: '回憶', pinyinFull: 'huí yì', correctInitial: 'h', options: ['h', 'f', 'k', 'g'], englishMeaning: 'huí (回)' },
    { id: 'hf14', wordCharacter: '肥胖', pinyinFull: 'féi pàng', correctInitial: 'f', options: ['f', 'h', 'p', 'b'], englishMeaning: 'féi (肥)' },
    { id: 'hf15', wordCharacter: '蝴蝶', pinyinFull: 'hú dié', correctInitial: 'h', options: ['h', 'f', 'g', 'k'], englishMeaning: 'hú (蝴)' },
    { id: 'hf16', wordCharacter: '斧頭', pinyinFull: 'fǔ tou', correctInitial: 'f', options: ['f', 'h', 'b', 'p'], englishMeaning: 'fǔ (斧)' },
    { id: 'hf17', wordCharacter: '畫畫', pinyinFull: 'huà huà', correctInitial: 'h', options: ['h', 'f', 'k', 'x'], englishMeaning: 'huà (畫)' },
    { id: 'hf18', wordCharacter: '仿佛', pinyinFull: 'fǎng fú', correctInitial: 'f', options: ['f', 'h', 'b', 'p'], englishMeaning: 'fǎng (仿)' },
    { id: 'hf19', wordCharacter: '歡樂', pinyinFull: 'huān lè', correctInitial: 'h', options: ['h', 'f', 'g', 'k'], englishMeaning: 'huān (歡)' },
    { id: 'hf20', wordCharacter: '飯碗', pinyinFull: 'fàn wǎn', correctInitial: 'f', options: ['f', 'h', 'm', 'n'], englishMeaning: 'fàn (飯)' },
  ],
  [DifficultyGroup.HK_CHALLENGE]: [
    { id: 'hk1', wordCharacter: '開門', pinyinFull: 'kāi mén', correctInitial: 'k', options: ['k', 'h', 'g', 'f'], englishMeaning: 'kāi (開)' },
    { id: 'hk2', wordCharacter: '喝水', pinyinFull: 'hē shuǐ', correctInitial: 'h', options: ['h', 'k', 'f', 'g'], englishMeaning: 'hē (喝)' },
    { id: 'hk3', wordCharacter: '快樂', pinyinFull: 'kuài lè', correctInitial: 'k', options: ['k', 'h', 'g', 'q'], englishMeaning: 'kuài (快)' },
    { id: 'hk4', wordCharacter: '還是', pinyinFull: 'hái shì', correctInitial: 'h', options: ['h', 'k', 'f', 'x'], englishMeaning: 'hái (還)' },
    { id: 'hk5', wordCharacter: '褲子', pinyinFull: 'kù zi', correctInitial: 'k', options: ['k', 'h', 'g', 'p'], englishMeaning: 'kù (褲)' },
    { id: 'hk6', wordCharacter: '護士', pinyinFull: 'hù shi', correctInitial: 'h', options: ['h', 'k', 'f', 'l'], englishMeaning: 'hù (護)' },
    { id: 'hk7', wordCharacter: '考試', pinyinFull: 'kǎo shì', correctInitial: 'k', options: ['k', 'h', 'g', 's'], englishMeaning: 'kǎo (考)' },
    { id: 'hk8', wordCharacter: '好人', pinyinFull: 'hǎo rén', correctInitial: 'h', options: ['h', 'k', 'f', 'n'], englishMeaning: 'hǎo (好)' },
    { id: 'hk9', wordCharacter: '看見', pinyinFull: 'kàn jiàn', correctInitial: 'k', options: ['k', 'h', 'g', 'j'], englishMeaning: 'kàn (看)' },
    { id: 'hk10', wordCharacter: '孩子', pinyinFull: 'hái zi', correctInitial: 'h', options: ['h', 'k', 'f', 'y'], englishMeaning: 'hái (孩)' },
    { id: 'hk11', wordCharacter: '口袋', pinyinFull: 'kǒu dài', correctInitial: 'k', options: ['k', 'h', 'g', 't'], englishMeaning: 'kǒu (口)' },
    { id: 'hk12', wordCharacter: '後面', pinyinFull: 'hòu miàn', correctInitial: 'h', options: ['h', 'k', 'f', 'm'], englishMeaning: 'hòu (後)' },
    { id: 'hk13', wordCharacter: '科學', pinyinFull: 'kē xué', correctInitial: 'k', options: ['k', 'h', 'g', 'x'], englishMeaning: 'kē (科)' },
    { id: 'hk14', wordCharacter: '黑板', pinyinFull: 'hēi bǎn', correctInitial: 'h', options: ['h', 'k', 'f', 'x'], englishMeaning: 'hēi (黑)' },
    { id: 'hk15', wordCharacter: '客人', pinyinFull: 'kè rén', correctInitial: 'k', options: ['k', 'h', 'g', 'q'], englishMeaning: 'kè (客)' },
    { id: 'hk16', wordCharacter: '畫畫', pinyinFull: 'huà huà', correctInitial: 'h', options: ['h', 'k', 'f', 'w'], englishMeaning: 'huà (畫)' },
    { id: 'hk17', wordCharacter: '恐龍', pinyinFull: 'kǒng lóng', correctInitial: 'k', options: ['k', 'h', 'g', 'd'], englishMeaning: 'kǒng (恐)' },
    { id: 'hk18', wordCharacter: '河馬', pinyinFull: 'hé mǎ', correctInitial: 'h', options: ['h', 'k', 'f', 'm'], englishMeaning: 'hé (河)' },
    { id: 'hk19', wordCharacter: '苦瓜', pinyinFull: 'kǔ guā', correctInitial: 'k', options: ['k', 'h', 'g', 'q'], englishMeaning: 'kǔ (苦)' },
    { id: 'hk20', wordCharacter: '很多', pinyinFull: 'hěn duō', correctInitial: 'h', options: ['h', 'k', 'f', 'n'], englishMeaning: 'hěn (很)' },
  ]
};

// 5 Specific Tongue Twisters covering:
// 1. b p m f
// 2. d t n l
// 3. g k h
// 4. n l
// 5. h f

const TONGUE_TWISTER_POOL: TongueTwister[] = [
  // 1. b p m f
  {
    title: "八百標兵",
    content: "八百標兵奔北坡，砲兵並排北邊跑。",
    pinyin: "bā bǎi biāo bīng bēn běi pō, pào bīng bìng pái běi biān pǎo.",
    focus: "b p m f"
  },
  // 2. d t n l
  {
    title: "弟弟提燈籠",
    content: "弟弟提燈籠，燈籠亮通通。弟弟不小心，燈籠碰了頭。",
    pinyin: "dì di tí dēng long, dēng long liàng tōng tōng. dì di bù xiǎo xīn, dēng long pèng le tóu.",
    focus: "d t n l"
  },
  // 3. g k h
  {
    title: "哥哥捉鴿子",
    content: "哥哥捉鴿子，鴿子飛過河。哥哥跑過河，鴿子飛上坡。",
    pinyin: "gē ge zhuō gē zi, gē zi fēi guò hé. gē ge pǎo guò hé, gē zi fēi shàng pō.",
    focus: "g k h"
  },
  // 4. n l
  {
    title: "劉奶奶買牛奶",
    content: "劉奶奶找牛奶奶買牛奶，牛奶奶給劉奶奶拿牛奶。",
    pinyin: "liú nǎi nai zhǎo niú nǎi nai mǎi niú nǎi, niú nǎi nai gěi liú nǎi nai ná niú nǎi.",
    focus: "n l"
  },
  // 5. h f
  {
    title: "畫鳳凰",
    content: "粉紅牆上畫鳳凰，鳳凰畫在粉紅牆。紅鳳凰、粉鳳凰，紅粉鳳凰、花鳳凰。",
    pinyin: "fěn hóng qiáng shàng huà fèng huáng, fèng huáng huà zài fěn hóng qiáng...",
    focus: "h f"
  }
];

export const generateQuizQuestions = async (group: string): Promise<QuizQuestion[]> => {
  const questions = QUESTION_BANK[group];
  if (!questions) {
    return shuffle(QUESTION_BANK[DifficultyGroup.BPMF]).slice(0, 5);
  }
  return shuffle([...questions]);
};

export const generateTongueTwister = async (group: string): Promise<TongueTwister> => {
  // If we want a specific one, we could filter, but for the "Challenge" button we use random.
  // We'll pick a random one from the pool of 5.
  const randomIndex = Math.floor(Math.random() * TONGUE_TWISTER_POOL.length);
  return TONGUE_TWISTER_POOL[randomIndex];
};
