/**
 * 示例诗词。每句一行，一行最多七个字，A4 横向才排得下。
 *
 * fixes 是人工校正：拼音库对多音字会猜错（比如「曲项」的「曲」读成 qǔ），
 * 键的格式见 annotate.js 的说明。expect 是逐字读音，用来跑 npm test，
 * 拼音库升级后一旦读音变化就会报错。
 */
export const PRESETS = [
  {
    id: 'jingyesi',
    title: '静夜思',
    author: '〔唐〕李白',
    text: '床前明月光，\n疑是地上霜。\n举头望明月，\n低头思故乡。',
    fixes: {},
    expect: {
      title: 'jìng yè sī',
      author: 'táng lǐ bái',
      body: 'chuáng qián míng yuè guāng yí shì dì shàng shuāng jǔ tóu wàng míng yuè dī tóu sī gù xiāng',
    },
  },
  {
    id: 'yonge',
    title: '咏鹅',
    author: '〔唐〕骆宾王',
    text: '鹅，鹅，鹅，\n曲项向天歌。\n白毛浮绿水，\n红掌拨清波。',
    fixes: { 'body:曲#0': 'qū' },
    expect: {
      title: 'yǒng é',
      author: 'táng luò bīn wáng',
      body: 'é é é qū xiàng xiàng tiān gē bái máo fú lǜ shuǐ hóng zhǎng bō qīng bō',
    },
  },
  {
    id: 'chunxiao',
    title: '春晓',
    author: '〔唐〕孟浩然',
    text: '春眠不觉晓，\n处处闻啼鸟。\n夜来风雨声，\n花落知多少。',
    fixes: {},
    expect: {
      title: 'chūn xiǎo',
      author: 'táng mèng hào rán',
      body: 'chūn mián bù jué xiǎo chù chù wén tí niǎo yè lái fēng yǔ shēng huā luò zhī duō shǎo',
    },
  },
  {
    id: 'minnong',
    title: '悯农',
    author: '〔唐〕李绅',
    text: '锄禾日当午，\n汗滴禾下土。\n谁知盘中餐，\n粒粒皆辛苦。',
    fixes: {},
    expect: {
      title: 'mǐn nóng',
      author: 'táng lǐ shēn',
      body: 'chú hé rì dāng wǔ hàn dī hé xià tǔ shuí zhī pán zhōng cān lì lì jiē xīn kǔ',
    },
  },
  {
    id: 'dengguanquelou',
    title: '登鹳雀楼',
    author: '〔唐〕王之涣',
    text: '白日依山尽，\n黄河入海流。\n欲穷千里目，\n更上一层楼。',
    fixes: {},
    expect: {
      title: 'dēng guàn què lóu',
      author: 'táng wáng zhī huàn',
      body: 'bái rì yī shān jìn huáng hé rù hǎi liú yù qióng qiān lǐ mù gèng shàng yì céng lóu',
    },
  },
  {
    id: 'hua',
    title: '画',
    author: '〔唐〕王维',
    text: '远看山有色，\n近听水无声。\n春去花还在，\n人来鸟不惊。',
    fixes: {},
    expect: {
      title: 'huà',
      author: 'táng wáng wéi',
      body: 'yuǎn kàn shān yǒu sè jìn tīng shuǐ wú shēng chūn qù huā hái zài rén lái niǎo bù jīng',
    },
  },
  {
    id: 'feng',
    title: '风',
    author: '〔唐〕李峤',
    text: '解落三秋叶，\n能开二月花。\n过江千尺浪，\n入竹万竿斜。',
    fixes: {},
    expect: {
      title: 'fēng',
      author: 'táng lǐ qiáo',
      body: 'jiě luò sān qiū yè néng kāi èr yuè huā guò jiāng qiān chǐ làng rù zhú wàn gān xié',
    },
  },
  {
    id: 'jiangnan',
    title: '江南',
    author: '〔汉〕乐府',
    text: '江南可采莲，\n莲叶何田田。\n鱼戏莲叶间。\n鱼戏莲叶东，\n鱼戏莲叶西，\n鱼戏莲叶南，\n鱼戏莲叶北。',
    fixes: {},
    expect: {
      title: 'jiāng nán',
      author: 'hàn yuè fǔ',
      body: 'jiāng nán kě cǎi lián lián yè hé tián tián yú xì lián yè jiān yú xì lián yè dōng yú xì lián yè xī yú xì lián yè nán yú xì lián yè běi',
    },
  },
  {
    id: 'zaofa',
    title: '早发白帝城',
    author: '〔唐〕李白',
    text: '朝辞白帝彩云间，\n千里江陵一日还。\n两岸猿声啼不住，\n轻舟已过万重山。',
    fixes: { 'body:朝#0': 'zhāo', 'body:还#0': 'huán' },
    expect: {
      title: 'zǎo fā bái dì chéng',
      author: 'táng lǐ bái',
      body: 'zhāo cí bái dì cǎi yún jiān qiān lǐ jiāng líng yí rì huán liǎng àn yuán shēng tí bú zhù qīng zhōu yǐ guò wàn chóng shān',
    },
  },
  {
    id: 'xiaochi',
    title: '小池',
    author: '〔宋〕杨万里',
    text: '泉眼无声惜细流，\n树阴照水爱晴柔。\n小荷才露尖尖角，\n早有蜻蜓立上头。',
    fixes: {},
    expect: {
      title: 'xiǎo chí',
      author: 'sòng yáng wàn lǐ',
      body: 'quán yǎn wú shēng xī xì liú shù yīn zhào shuǐ ài qíng róu xiǎo hé cái lù jiān jiān jiǎo zǎo yǒu qīng tíng lì shàng tóu',
    },
  },
];

export const DEFAULT_PRESET = PRESETS[0];
