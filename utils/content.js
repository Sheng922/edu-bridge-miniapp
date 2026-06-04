var TOTAL_DAYS = 56

var SUBJECT_ORDER = ["pinyin", "math", "chars", "english"]

var SUBJECTS = [
  { key: "pinyin", name: "拼音", icon: "拼", minutes: "约15分钟", color: "#2f7d5c", finalGoal: "会认会读全部拼音，能正确拼读音节，看到拼音能读出来。" },
  { key: "math", name: "数学", icon: "数", minutes: "约15分钟", color: "#d56a4a", finalGoal: "从10以内开始循序渐进，掌握加减法的计算方法和检查习惯。" },
  { key: "chars", name: "认字", icon: "字", minutes: "约15分钟", color: "#7a5cc7", finalGoal: "认识并能在生活场景中读出100个常用字。" },
  { key: "english", name: "英文", icon: "A", minutes: "约15分钟", color: "#b48519", finalGoal: "认识26个字母，听懂并认读动物、颜色、家庭、学习用品等日常词。" }
]

var SUBJECT_STAGES = [
  { day: 1, name: "从零开始", desc: "适合完全没系统学过，从第1课基础内容开始。" },
  { day: 8, name: "基础入门", desc: "适合已经接触过一点点，从第8课开始。" },
  { day: 22, name: "中段提升", desc: "适合基础内容基本认识，从第22课开始强化。" },
  { day: 36, name: "后段巩固", desc: "适合多数内容见过，从第36课开始补弱项。" },
  { day: 50, name: "综合复习", desc: "适合基础较好，只做最后几课综合复习。" }
]

var PINYIN_WEEKS = [
  "单韵母、复韵母和四声",
  "基础声母 b p m f d t n l",
  "声母 g k h j q x 与拼读",
  "平舌音、翘舌音和 r",
  "复韵母和前鼻韵母",
  "后鼻韵母与整体认读",
  "两拼音节、三拼音节和听辨",
  "入学前拼音综合复习"
]

var MATH_WEEKS = [
  "5以内数量和加减启蒙",
  "10以内加减和分合",
  "20以内不进退位加减",
  "20以内进位加法和退位减法",
  "50以内加减计算",
  "100以内加减计算",
  "连续加减和应用题",
  "加减法综合复习"
]

var CHARS = [
  { char: "人", pinyin: "ren", word: "大人" },
  { char: "口", pinyin: "kou", word: "门口" },
  { char: "手", pinyin: "shou", word: "小手" },
  { char: "日", pinyin: "ri", word: "日子" },
  { char: "月", pinyin: "yue", word: "月亮" },
  { char: "山", pinyin: "shan", word: "小山" },
  { char: "水", pinyin: "shui", word: "喝水" },
  { char: "火", pinyin: "huo", word: "火车" },
  { char: "木", pinyin: "mu", word: "木头" },
  { char: "土", pinyin: "tu", word: "土地" },
  { char: "上", pinyin: "shang", word: "上面" },
  { char: "下", pinyin: "xia", word: "下面" },
  { char: "大", pinyin: "da", word: "大小" },
  { char: "小", pinyin: "xiao", word: "小孩" },
  { char: "多", pinyin: "duo", word: "多少" },
  { char: "少", pinyin: "shao", word: "少量" },
  { char: "天", pinyin: "tian", word: "天空" },
  { char: "云", pinyin: "yun", word: "白云" },
  { char: "田", pinyin: "tian", word: "田地" },
  { char: "虫", pinyin: "chong", word: "小虫" },
  { char: "鱼", pinyin: "yu", word: "小鱼" },
  { char: "鸟", pinyin: "niao", word: "小鸟" },
  { char: "早", pinyin: "zao", word: "早上" },
  { char: "中", pinyin: "zhong", word: "中间" },
  { char: "晚", pinyin: "wan", word: "晚上" },
  { char: "左", pinyin: "zuo", word: "左边" },
  { char: "右", pinyin: "you", word: "右边" },
  { char: "书", pinyin: "shu", word: "书包" },
  { char: "本", pinyin: "ben", word: "本子" },
  { char: "笔", pinyin: "bi", word: "铅笔" },
  { char: "门", pinyin: "men", word: "门口" },
  { char: "车", pinyin: "che", word: "汽车" },
  { char: "路", pinyin: "lu", word: "马路" },
  { char: "家", pinyin: "jia", word: "家人" },
  { char: "校", pinyin: "xiao", word: "学校" },
  { char: "一", pinyin: "yi", word: "一个" },
  { char: "二", pinyin: "er", word: "二月" },
  { char: "三", pinyin: "san", word: "三天" },
  { char: "四", pinyin: "si", word: "四个" },
  { char: "五", pinyin: "wu", word: "五本" },
  { char: "六", pinyin: "liu", word: "六只" },
  { char: "七", pinyin: "qi", word: "七点" },
  { char: "八", pinyin: "ba", word: "八岁" },
  { char: "九", pinyin: "jiu", word: "九月" },
  { char: "十", pinyin: "shi", word: "十个" },
  { char: "爸", pinyin: "ba", word: "爸爸" },
  { char: "妈", pinyin: "ma", word: "妈妈" },
  { char: "爷", pinyin: "ye", word: "爷爷" },
  { char: "奶", pinyin: "nai", word: "奶奶" },
  { char: "哥", pinyin: "ge", word: "哥哥" },
  { char: "姐", pinyin: "jie", word: "姐姐" },
  { char: "弟", pinyin: "di", word: "弟弟" },
  { char: "妹", pinyin: "mei", word: "妹妹" },
  { char: "我", pinyin: "wo", word: "我们" },
  { char: "你", pinyin: "ni", word: "你好" },
  { char: "他", pinyin: "ta", word: "他们" },
  { char: "她", pinyin: "ta", word: "她们" },
  { char: "的", pinyin: "de", word: "我的" },
  { char: "是", pinyin: "shi", word: "是的" },
  { char: "有", pinyin: "you", word: "有用" },
  { char: "没", pinyin: "mei", word: "没有" },
  { char: "看", pinyin: "kan", word: "看见" },
  { char: "听", pinyin: "ting", word: "听见" },
  { char: "说", pinyin: "shuo", word: "说话" },
  { char: "读", pinyin: "du", word: "读书" },
  { char: "写", pinyin: "xie", word: "写字" },
  { char: "来", pinyin: "lai", word: "回来" },
  { char: "去", pinyin: "qu", word: "出去" },
  { char: "开", pinyin: "kai", word: "打开" },
  { char: "关", pinyin: "guan", word: "关门" },
  { char: "坐", pinyin: "zuo", word: "坐下" },
  { char: "走", pinyin: "zou", word: "走路" },
  { char: "跑", pinyin: "pao", word: "跑步" },
  { char: "吃", pinyin: "chi", word: "吃饭" },
  { char: "喝", pinyin: "he", word: "喝水" },
  { char: "饭", pinyin: "fan", word: "米饭" },
  { char: "米", pinyin: "mi", word: "大米" },
  { char: "果", pinyin: "guo", word: "水果" },
  { char: "菜", pinyin: "cai", word: "青菜" },
  { char: "头", pinyin: "tou", word: "头发" },
  { char: "眼", pinyin: "yan", word: "眼睛" },
  { char: "耳", pinyin: "er", word: "耳朵" },
  { char: "鼻", pinyin: "bi", word: "鼻子" },
  { char: "牙", pinyin: "ya", word: "牙齿" },
  { char: "脚", pinyin: "jiao", word: "小脚" },
  { char: "衣", pinyin: "yi", word: "衣服" },
  { char: "裤", pinyin: "ku", word: "裤子" },
  { char: "鞋", pinyin: "xie", word: "鞋子" },
  { char: "包", pinyin: "bao", word: "书包" },
  { char: "桌", pinyin: "zhuo", word: "桌子" },
  { char: "椅", pinyin: "yi", word: "椅子" },
  { char: "灯", pinyin: "deng", word: "台灯" },
  { char: "床", pinyin: "chuang", word: "小床" },
  { char: "房", pinyin: "fang", word: "房间" },
  { char: "园", pinyin: "yuan", word: "公园" },
  { char: "花", pinyin: "hua", word: "花朵" },
  { char: "草", pinyin: "cao", word: "小草" },
  { char: "猫", pinyin: "mao", word: "小猫" },
  { char: "狗", pinyin: "gou", word: "小狗" },
  { char: "老", pinyin: "lao", word: "老师" }
]

var ENGLISH = [
  { letter: "A", word: "apple", cn: "苹果" },
  { letter: "B", word: "ball", cn: "球" },
  { letter: "C", word: "cat", cn: "猫" },
  { letter: "D", word: "dog", cn: "狗" },
  { letter: "E", word: "egg", cn: "鸡蛋" },
  { letter: "F", word: "fish", cn: "鱼" },
  { letter: "G", word: "go", cn: "走" },
  { letter: "H", word: "hat", cn: "帽子" },
  { letter: "I", word: "ice", cn: "冰" },
  { letter: "J", word: "juice", cn: "果汁" },
  { letter: "K", word: "kite", cn: "风筝" },
  { letter: "L", word: "lion", cn: "狮子" },
  { letter: "M", word: "milk", cn: "牛奶" },
  { letter: "N", word: "nose", cn: "鼻子" },
  { letter: "O", word: "orange", cn: "橙子" },
  { letter: "P", word: "pen", cn: "笔" },
  { letter: "Q", word: "queen", cn: "女王" },
  { letter: "R", word: "red", cn: "红色" },
  { letter: "S", word: "sun", cn: "太阳" },
  { letter: "T", word: "tree", cn: "树" },
  { letter: "U", word: "up", cn: "向上" },
  { letter: "V", word: "van", cn: "小货车" },
  { letter: "W", word: "water", cn: "水" },
  { letter: "X", word: "box", cn: "盒子" },
  { letter: "Y", word: "yellow", cn: "黄色" },
  { letter: "Z", word: "zoo", cn: "动物园" },
  { letter: "M", word: "mom", cn: "妈妈" },
  { letter: "D", word: "dad", cn: "爸爸" },
  { letter: "B", word: "book", cn: "书" },
  { letter: "S", word: "school", cn: "学校" },
  { letter: "H", word: "hello", cn: "你好" },
  { letter: "B", word: "bye", cn: "再见" },
  { letter: "R", word: "rabbit", cn: "兔子" },
  { letter: "B", word: "bird", cn: "鸟" },
  { letter: "D", word: "duck", cn: "鸭子" },
  { letter: "P", word: "pig", cn: "猪" },
  { letter: "C", word: "cow", cn: "奶牛" },
  { letter: "H", word: "horse", cn: "马" },
  { letter: "M", word: "monkey", cn: "猴子" },
  { letter: "P", word: "panda", cn: "熊猫" },
  { letter: "B", word: "bear", cn: "熊" },
  { letter: "T", word: "tiger", cn: "老虎" },
  { letter: "G", word: "green", cn: "绿色" },
  { letter: "B", word: "blue", cn: "蓝色" },
  { letter: "B", word: "black", cn: "黑色" },
  { letter: "W", word: "white", cn: "白色" },
  { letter: "P", word: "pink", cn: "粉色" },
  { letter: "P", word: "purple", cn: "紫色" },
  { letter: "O", word: "one", cn: "一" },
  { letter: "T", word: "two", cn: "二" },
  { letter: "T", word: "three", cn: "三" },
  { letter: "F", word: "four", cn: "四" },
  { letter: "F", word: "five", cn: "五" },
  { letter: "S", word: "six", cn: "六" },
  { letter: "S", word: "seven", cn: "七" },
  { letter: "E", word: "eight", cn: "八" },
  { letter: "N", word: "nine", cn: "九" },
  { letter: "T", word: "ten", cn: "十" },
  { letter: "B", word: "bag", cn: "包" },
  { letter: "R", word: "ruler", cn: "尺子" },
  { letter: "P", word: "pencil", cn: "铅笔" },
  { letter: "E", word: "eraser", cn: "橡皮" },
  { letter: "D", word: "desk", cn: "桌子" },
  { letter: "C", word: "chair", cn: "椅子" },
  { letter: "F", word: "father", cn: "爸爸" },
  { letter: "M", word: "mother", cn: "妈妈" },
  { letter: "B", word: "brother", cn: "兄弟" },
  { letter: "S", word: "sister", cn: "姐妹" }
]

var PINYIN_DAY_SETS = [
  [
    pinyinSet("单韵母 a o e", [["a", "啊"], ["o", "喔"], ["e", "鹅"]], ["ā", "á", "ǎ", "à"]),
    pinyinSet("单韵母 i u ü", [["i", "衣"], ["u", "乌"], ["ü", "迂"]], ["ī", "í", "ǐ", "ì"]),
    pinyinSet("复韵母 ai ei ui", [["ai", "挨"], ["ei", "诶"], ["ui", "威"]], ["bai", "mei", "hui"]),
    pinyinSet("复韵母 ao ou iu", [["ao", "熬"], ["ou", "欧"], ["iu", "优"]], ["bao", "kou", "liu"]),
    pinyinSet("复韵母 ie üe er", [["ie", "耶"], ["üe", "约"], ["er", "儿"]], ["jie", "que", "er"]),
    pinyinSet("本周韵母复习", [["a", "啊"], ["i", "衣"], ["ai", "挨"], ["ao", "熬"]], ["a-o-e", "i-u-ü"]),
    pinyinSet("自由补学：韵母听辨", [["u", "乌"], ["ü", "迂"], ["ei", "诶"], ["ou", "欧"]], ["听一听，找不同"])
  ],
  [
    pinyinSet("声母 b p m f", [["b", "玻"], ["p", "坡"], ["m", "摸"], ["f", "佛"]], ["ba", "pa", "ma", "fa"]),
    pinyinSet("声母 d t n l", [["d", "得"], ["t", "特"], ["n", "讷"], ["l", "乐"]], ["da", "ta", "na", "la"]),
    pinyinSet("b p 和 d t 对比", [["b", "玻"], ["p", "坡"], ["d", "得"], ["t", "特"]], ["ba-pa", "da-ta"]),
    pinyinSet("m f 和 n l 对比", [["m", "摸"], ["f", "佛"], ["n", "讷"], ["l", "乐"]], ["ma-fa", "na-la"]),
    pinyinSet("八个基础声母拼读", [["b", "玻"], ["p", "坡"], ["m", "摸"], ["l", "乐"]], ["bo", "po", "mi", "lu"]),
    pinyinSet("本周声母复习", [["b", "玻"], ["d", "得"], ["n", "讷"], ["f", "佛"]], ["听声母，找卡片"]),
    pinyinSet("自由补学：易混声母", [["p", "坡"], ["t", "特"], ["m", "摸"], ["n", "讷"]], ["慢读三遍"])
  ],
  [
    pinyinSet("声母 g k h", [["g", "哥"], ["k", "科"], ["h", "喝"]], ["ga", "ka", "ha"]),
    pinyinSet("声母 j q x", [["j", "鸡"], ["q", "七"], ["x", "西"]], ["ji", "qi", "xi"]),
    pinyinSet("g k h 与韵母拼读", [["g", "哥"], ["k", "科"], ["h", "喝"], ["a", "啊"]], ["gu", "ku", "hu"]),
    pinyinSet("j q x 和 ü 相拼", [["j", "鸡"], ["q", "七"], ["x", "西"], ["ü", "迂"]], ["ju", "qu", "xu"]),
    pinyinSet("g k h / j q x 混合", [["g", "哥"], ["j", "鸡"], ["q", "七"], ["h", "喝"]], ["ge-ji", "ke-qi"]),
    pinyinSet("本周拼读复习", [["k", "科"], ["x", "西"], ["u", "乌"], ["ü", "迂"]], ["听音找声母"]),
    pinyinSet("自由补学：j q x", [["j", "鸡"], ["q", "七"], ["x", "西"]], ["小ü见到 j q x"])
  ],
  [
    pinyinSet("平舌音 z c s", [["z", "资"], ["c", "雌"], ["s", "思"]], ["zi", "ci", "si"]),
    pinyinSet("翘舌音 zh ch sh", [["zh", "知"], ["ch", "吃"], ["sh", "诗"]], ["zhi", "chi", "shi"]),
    pinyinSet("声母 r 和整体认读 ri", [["r", "日"], ["ri", "日"], ["z", "资"], ["zh", "知"]], ["re", "ri"]),
    pinyinSet("平舌翘舌对比", [["z", "资"], ["zh", "知"], ["c", "雌"], ["ch", "吃"]], ["zi-zhi", "ci-chi"]),
    pinyinSet("s sh 和 r 听辨", [["s", "思"], ["sh", "诗"], ["r", "日"]], ["si-shi-ri"]),
    pinyinSet("本周平翘舌复习", [["z", "资"], ["c", "雌"], ["sh", "诗"], ["r", "日"]], ["听音举卡"]),
    pinyinSet("自由补学：慢读平翘舌", [["zh", "知"], ["ch", "吃"], ["sh", "诗"]], ["舌头位置慢慢找"])
  ],
  [
    pinyinSet("前鼻韵母 an en in", [["an", "安"], ["en", "恩"], ["in", "因"]], ["ban", "men", "lin"]),
    pinyinSet("前鼻韵母 un ün", [["un", "温"], ["ün", "晕"], ["n", "讷"], ["l", "乐"]], ["lun", "jun"]),
    pinyinSet("复韵母和前鼻音对比", [["ai", "挨"], ["an", "安"], ["ei", "诶"], ["en", "恩"]], ["bai-ban", "mei-men"]),
    pinyinSet("ie üe er 复习", [["ie", "耶"], ["üe", "约"], ["er", "儿"], ["x", "西"]], ["xie", "que", "er"]),
    pinyinSet("前鼻音词语拼读", [["an", "安"], ["en", "恩"], ["in", "因"], ["un", "温"]], ["shan", "ren", "jin"]),
    pinyinSet("本周韵母复习", [["an", "安"], ["in", "因"], ["ün", "晕"], ["er", "儿"]], ["听末尾鼻音"]),
    pinyinSet("自由补学：前鼻音", [["en", "恩"], ["un", "温"], ["ün", "晕"]], ["嘴巴收住"])
  ],
  [
    pinyinSet("后鼻韵母 ang eng", [["ang", "昂"], ["eng", "亨"], ["an", "安"], ["en", "恩"]], ["fang", "feng"]),
    pinyinSet("后鼻韵母 ing ong", [["ing", "英"], ["ong", "翁"], ["in", "因"], ["un", "温"]], ["ming", "hong"]),
    pinyinSet("前后鼻音对比", [["an", "安"], ["ang", "昂"], ["in", "因"], ["ing", "英"]], ["ban-bang", "jin-jing"]),
    pinyinSet("整体认读 yi wu yu", [["yi", "衣"], ["wu", "乌"], ["yu", "鱼"], ["ü", "迂"]], ["yi", "wu", "yu"]),
    pinyinSet("整体认读 zhi chi shi ri", [["zhi", "知"], ["chi", "吃"], ["shi", "诗"], ["ri", "日"]], ["zhi-chi-shi-ri"]),
    pinyinSet("本周整体认读复习", [["yi", "衣"], ["yu", "鱼"], ["shi", "诗"], ["ang", "昂"]], ["整体读出来"]),
    pinyinSet("自由补学：鼻韵母", [["eng", "亨"], ["ong", "翁"], ["ang", "昂"]], ["鼻音收尾"])
  ],
  [
    pinyinSet("两拼音节练习", [["b", "玻"], ["a", "啊"], ["m", "摸"], ["i", "衣"]], ["ba", "mi", "fu"]),
    pinyinSet("三拼音节练习", [["g", "哥"], ["u", "乌"], ["a", "啊"], ["h", "喝"]], ["gua", "hua", "kuai"]),
    pinyinSet("声调变化听辨", [["ma", "妈"], ["ma2", "麻"], ["ma3", "马"], ["ma4", "骂"]], ["mā-má-mǎ-mà"]),
    pinyinSet("看图拼读词语", [["shu", "书"], ["bao", "包"], ["hua", "花"], ["niao", "鸟"]], ["shu bao", "hua niao"]),
    pinyinSet("易混音综合", [["z", "资"], ["zh", "知"], ["n", "讷"], ["l", "乐"]], ["zi-zhi", "na-la"]),
    pinyinSet("本周拼读复习", [["ba", "爸"], ["ma", "妈"], ["shu", "书"], ["yu", "鱼"]], ["拼读小词"]),
    pinyinSet("自由补学：慢拼快读", [["gua", "瓜"], ["hua", "花"], ["xue", "学"]], ["先分开，再连起来"])
  ],
  [
    pinyinSet("单韵母总复习", [["a", "啊"], ["o", "喔"], ["e", "鹅"], ["ü", "迂"]], ["四声快问快答"]),
    pinyinSet("声母总复习", [["b", "玻"], ["g", "哥"], ["j", "鸡"], ["zh", "知"]], ["听声母找卡片"]),
    pinyinSet("韵母总复习", [["ai", "挨"], ["an", "安"], ["ang", "昂"], ["ong", "翁"]], ["前后鼻音"]),
    pinyinSet("整体认读总复习", [["yi", "衣"], ["yu", "鱼"], ["zhi", "知"], ["shi", "诗"]], ["整体认读不拆开"]),
    pinyinSet("入学前综合拼读", [["shu", "书"], ["xue", "学"], ["bao", "包"], ["hua", "花"]], ["看图读词"]),
    pinyinSet("8周复习挑战", [["ba", "爸"], ["ma", "妈"], ["xue", "学"], ["ri", "日"]], ["家长随机抽卡"]),
    pinyinSet("自由补学：个人薄弱音", [["z", "资"], ["zh", "知"], ["an", "安"], ["ang", "昂"]], ["错题优先复习"])
  ]
]

function pinyinSet(title, pairs, examples) {
  return {
    title: title,
    items: pairs.map(function(pair) {
      return pinyinItem(pair[0], pair[1])
    }),
    examples: examples || []
  }
}

function pinyinItem(symbol, audioText) {
  return {
    label: symbol,
    text: audioText,
    src: "/assets/audio/pinyin/" + audioKey(symbol) + ".m4a"
  }
}

function englishItem(item) {
  return Object.assign({}, item, {
    label: item.word,
    text: item.word,
    src: "/assets/audio/english/" + audioKey(item.word) + ".m4a"
  })
}

function audioKey(text) {
  return String(text)
    .replace(/ü/g, "v")
    .replace(/ā/g, "a1")
    .replace(/á/g, "a2")
    .replace(/ǎ/g, "a3")
    .replace(/à/g, "a4")
    .replace(/[^a-zA-Z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .toLowerCase()
}

function rotateOptions(options, seed) {
  var copy = options.slice()
  var times = seed % copy.length
  while (times > 0) {
    copy.push(copy.shift())
    times -= 1
  }
  return copy
}

function getItem(pool, index) {
  return pool[index % pool.length]
}

function getMeta(subject) {
  for (var i = 0; i < SUBJECTS.length; i += 1) {
    if (SUBJECTS[i].key === subject) return SUBJECTS[i]
  }
  return SUBJECTS[0]
}

function subjectName(key) {
  return getMeta(key).name || key
}

function lessonLabel(day) {
  return "第" + (Number(day) || 1) + "课"
}

function getNextSubjectKey(subject) {
  var index = SUBJECT_ORDER.indexOf(subject)
  if (index < 0 || index >= SUBJECT_ORDER.length - 1) return ""
  return SUBJECT_ORDER[index + 1]
}

function dayInfo(day) {
  var safeDay = Math.max(1, Math.min(TOTAL_DAYS, Number(day) || 1))
  var week = Math.ceil(safeDay / 7)
  var weekDay = ((safeDay - 1) % 7) + 1
  var mode = weekDay <= 5 ? "study" : weekDay === 6 ? "review" : "catchup"
  return { day: safeDay, week: week, weekDay: weekDay, mode: mode }
}

function buildPinyinLesson(info) {
  var meta = getMeta("pinyin")
  var set = PINYIN_DAY_SETS[info.week - 1][info.weekDay - 1]
  var modeText = info.mode === "review" ? "复习挑战" : info.mode === "catchup" ? "自由补学" : "今日新学"
  var examples = set.examples.length ? set.examples : set.items.map(function(item) { return item.label })
  var labels = set.items.map(function(item) { return item.label }).join("、")
  return makeSubjectLesson(info, meta, {
    title: lessonLabel(info.day) + "：拼音" + modeText,
    theme: set.title,
    goal: "认识并能听辨 " + labels + "，能跟读并完成简单拼读。",
    focusItems: labels,
    audioItems: set.items,
    parentTalk: "今天这一课练 " + labels + "。你先听我点发音，不急着读；听出差别后，再看口型跟读。",
    parentGuide: [
      "先把 " + labels + " 三到四张卡片并排放好，让孩子知道今天只比较这一组。",
      "每个音都按“听一遍、看口型、跟读两遍、闭眼听辨”走一轮。",
      "如果孩子混淆 " + (set.items[0] ? set.items[0].label : "") + " 和 " + (set.items[1] ? set.items[1].label : "") + "，就只比较这两个音，别继续加新音。"
    ],
    steps: [
      "听音导入 3 分钟：家长点发音，让孩子只听不急着读，听完说像哪个声音。",
      "口型跟读 4 分钟：每个音跟读 3 遍，重点看嘴巴大小、舌头位置和声音长短。",
      "听辨游戏 4 分钟：家长随机点 2 个音，让孩子指出听到的是哪一个。",
      "拼读练习 3 分钟：用今天的音拼 2-3 个短音节或生活词。",
      "快速回顾 1 分钟：让孩子选一个最容易混的音再听一次。"
    ],
    examples: examples,
    tips: "最终目标：会认会读全部拼音，看到拼音能正确拼读出来。当天不追求写很多遍。"
  })
}

function getMathPlan(info) {
  var n = info.day
  var smallA = (n % 3) + 1
  var smallB = ((n + 1) % (5 - smallA)) + 1
  var tenA = (n % 5) + 3
  var tenB = ((n + 2) % (10 - tenA)) + 1
  var teenA = (n % 8) + 11
  var teenB = ((n + 3) % 8) + 2
  var twoA = (n % 25) + 21
  var twoB = (n % 9) + 1
  var hundredA = (n % 35) + 41
  var hundredB = (n % 18) + 2

  if (info.week === 1) {
    return {
      theme: "5以内数量和加减启蒙",
      goal: "能用实物理解5以内的合起来和拿走，开始建立加法、减法含义。",
      focus: "5以内数数、比多少、合起来、拿走",
      parentTalk: "今天只练5以内，重点题是 " + smallA + " + " + smallB + " 和 " + (smallA + smallB) + " - " + smallA + "。你先用手边的小物品摆出来，再告诉我合起来或拿走后还剩几个。",
      parentGuide: [
        "准备 " + (smallA + smallB) + " 个以内的小物品，让孩子实际摆，不急着口算。",
        "今天先说完整句：“原来有 " + smallA + " 个，又来了 " + smallB + " 个，一共有几个？”",
        "如果孩子算错 " + (smallA + smallB) + " - " + smallA + "，把物品重新摆一遍，让孩子自己数出来。"
      ],
      steps: [
        "数一数 3 分钟：摆出1到5个物品，让孩子点数。",
        "合起来 4 分钟：摆 " + smallA + " 个，再添 " + smallB + " 个，说一共有几个。",
        "拿走 4 分钟：摆 " + (smallA + smallB) + " 个，拿走 " + smallA + " 个，说还剩几个。",
        "孩子出题 3 分钟：让孩子摆一道题考家长。",
        "收尾 1 分钟：问孩子“加法是变多还是变少”。"
      ],
      examples: [smallA + " + " + smallB, (smallA + smallB) + " - " + smallA, "哪个更多？"]
    }
  }

  if (info.week === 2) {
    return {
      theme: "10以内加减和分合",
      goal: "熟悉10以内数的分合，能做10以内加减。",
      focus: "10以内分合、加法、减法、凑10",
      parentTalk: "今天练10以内，主线是 " + tenA + " + " + tenB + " 和 " + (tenA + tenB) + " - " + tenB + "。我们先拆一拆、合一合，再做加减，不靠猜答案。",
      parentGuide: [
        "用 " + (tenA + tenB) + " 个小物品分成 " + tenA + " 和 " + tenB + " 两堆，让孩子看到一个数可以拆成两部分。",
        "加法先说“合起来”，减法先说“拿走”。",
        "孩子能摆对 " + tenA + " + " + tenB + " 以后，再逐步过渡到口算。"
      ],
      steps: [
        "分合热身 3 分钟：把10以内一个数分成两堆。",
        "加法 4 分钟：练 " + tenA + " + " + tenB + "，先摆再说。",
        "减法 4 分钟：练 " + (tenA + tenB) + " - " + tenB + "，看拿走后剩下多少。",
        "口算 3 分钟：家长出3道10以内题，孩子说方法。",
        "收尾 1 分钟：找一道最慢的题，明天复习。"
      ],
      examples: [tenA + " + " + tenB, (tenA + tenB) + " - " + tenB, "几和几合成10？"]
    }
  }

  if (info.week === 3) {
    return {
      theme: "20以内不进退位加减",
      goal: "理解十几由一个十和几个一组成，能做20以内不进退位加减。",
      focus: "十几、十和几、20以内不进位加法、不退位减法",
      parentTalk: "今天开始出现 " + teenA + " 这样的十几。先把一个十看成一捆，再看旁边有几个一。",
      parentGuide: [
        "用10个一组的方式摆出 " + teenA + "，让孩子看到“1个十”和“" + (teenA - 10) + "个一”。",
        "今天的不进退位题先练 " + teenA + " 附近的个位变化，十位保持不变。",
        "让孩子说：“十没有变，个位从 " + (teenA - 10) + " 变了。”"
      ],
      steps: [
        "十几认识 3 分钟：摆出 " + teenA + "，说1个十和几个一。",
        "加法 4 分钟：练 " + teenA + " + " + Math.min(20 - teenA, 3) + "。",
        "减法 4 分钟：练 " + teenA + " - " + Math.min(teenA - 10, 4) + "。",
        "讲方法 3 分钟：孩子说十位有没有变。",
        "收尾 1 分钟：从 " + (teenA - 2) + " 数到 " + (teenA + 2) + "。"
      ],
      examples: [teenA + " + " + Math.min(20 - teenA, 3), teenA + " - " + Math.min(teenA - 10, 4), "十几是1个十和几个一？"]
    }
  }

  if (info.week === 4) {
    return {
      theme: "20以内进位加法和退位减法",
      goal: "理解凑十和破十，能做20以内进位加法和退位减法。",
      focus: "凑十、破十、20以内进位和退位",
      parentTalk: "今天的难点是跨过10，重点练 8 + " + ((n % 5) + 3) + " 和 13 - " + ((n % 5) + 4) + "。我们先凑成10，再处理剩下的数。",
      parentGuide: [
        "加法用“凑十”：8 还差2到10，先把后面的数拆出2。",
        "减法用“破十”：13 可以先拆成10和3，再拿走。",
        "允许画十格图，先理解再加快速度。"
      ],
      steps: [
        "凑十热身 3 分钟：说出8和几凑10、7和几凑10。",
        "进位加法 4 分钟：练 8 + " + ((n % 5) + 3) + "。",
        "退位减法 4 分钟：练 13 - " + ((n % 5) + 4) + "。",
        "画图讲解 3 分钟：孩子用十格图讲一题。",
        "收尾 1 分钟：问孩子今天哪一步最难。"
      ],
      examples: ["8 + " + ((n % 5) + 3), "13 - " + ((n % 5) + 4), "先凑十还是先破十？"]
    }
  }

  if (info.week === 5) {
    return {
      theme: "50以内加减计算",
      goal: "能做50以内加减，初步理解十位和个位分别变化。",
      focus: "50以内加法、50以内减法、整十加减",
      parentTalk: "今天数字变大到50以内，重点看 " + twoA + " 这个数。先看十位，再看个位，别急着报答案。",
      parentGuide: [
        "先把 " + twoA + " 说成“" + (Math.floor(twoA / 10) * 10) + " 和 " + (twoA % 10) + "”，帮助孩子拆数。",
        "如果孩子算慢，就把 " + Math.min(twoB, 50 - twoA) + " 也拆开再算。",
        "检查时让孩子反过来想：" + twoA + " 加完以后，能不能再减回来。"
      ],
      steps: [
        "拆数热身 3 分钟：把 " + twoA + " 说成几十和几。",
        "加法 4 分钟：练 " + twoA + " + " + Math.min(twoB, 50 - twoA) + "。",
        "减法 4 分钟：练 " + twoA + " - " + Math.min(twoB, twoA - 1) + "。",
        "验算 3 分钟：用反向运算检查一题。",
        "收尾 1 分钟：说今天是十位变了还是个位变了。"
      ],
      examples: [twoA + " + " + Math.min(twoB, 50 - twoA), twoA + " - " + Math.min(twoB, twoA - 1), "几十和几"]
    }
  }

  if (info.week === 6) {
    return {
      theme: "100以内加减计算",
      goal: "能做100以内加减，逐步形成稳定计算步骤。",
      focus: "100以内加法、100以内减法、进退位、验算",
      parentTalk: "今天练100以内，重点数是 " + hundredA + "。先拆数，再计算，最后用反向运算检查。",
      parentGuide: [
        "家长用问题引导：" + hundredA + " 的十位和个位分别是多少？这题要不要进位或退位？",
        "孩子错了不要重讲全部，只定位是拆数、进位还是退位哪一步错。",
        "每次只追求3到5题做清楚，比如先把 " + hundredA + " 这一类题讲稳。"
      ],
      steps: [
        "拆数热身 3 分钟：把 " + hundredA + " 拆成几十和几。",
        "加法 4 分钟：练 " + hundredA + " + " + Math.min(hundredB, 99 - hundredA) + "。",
        "减法 4 分钟：练 " + hundredA + " - " + Math.min(hundredB, hundredA - 1) + "。",
        "检查 3 分钟：用加减互逆验算一题。",
        "收尾 1 分钟：孩子说最容易错的是进位还是退位。"
      ],
      examples: [hundredA + " + " + Math.min(hundredB, 99 - hundredA), hundredA + " - " + Math.min(hundredB, hundredA - 1), "用反向运算检查"]
    }
  }

  if (info.week === 7) {
    return {
      theme: "连续加减和应用题",
      goal: "能处理两步加减和简单应用题，知道先算什么、后算什么。",
      focus: "连续加减、两步应用题、读题列式",
      parentTalk: "今天不是只算一个式子，重点练两步题。先读题，想清楚第一步算什么。",
      parentGuide: [
        "应用题先圈出 18、7、5 这样的数字，再划问题，最后说关系。",
        "连续加减让孩子先用一句话说：“我第一步要算放进去以后有多少。”",
        "如果孩子乱算，让他回到题目问题，不要直接纠答案。"
      ],
      steps: [
        "读题 3 分钟：家长读一遍，孩子复述一遍。",
        "第一步 4 分钟：判断先加还是先减。",
        "第二步 4 分钟：算出最后结果。",
        "答句 3 分钟：用一句完整话回答问题。",
        "收尾 1 分钟：说清楚两步分别算了什么。"
      ],
      examples: ["23 + 15 - 8", "书包里有18支笔，又放进7支，拿走5支，还剩几支？"]
    }
  }

  return {
    theme: "加减法综合复习",
    goal: "综合复习5以内、10以内、20以内、50以内、100以内加减。",
    focus: "加减混合、错题复习、速度和准确率",
    parentTalk: "最后几课像小体检。我们看哪里稳，哪里还需要回去补一点。",
    parentGuide: [
      "每天混合几类加减题，不新增难点。",
      "家长重点看过程，不只看答案。",
      "把错题归类：数数、分合、凑十、退位、读题。"
    ],
    steps: [
      "口算热身 3 分钟：10以内两题，20以内两题。",
      "混合计算 5 分钟：一题加法、一题减法、一题连续加减。",
      "应用题 4 分钟：找信息、列式、回答。",
      "错题归类 2 分钟：说错在哪里。",
      "收尾 1 分钟：选一个明天要复习的点。"
    ],
    examples: ["8 + 7", "15 - 8", "36 + 18", "54 - 27"]
  }
}

function buildMathLesson(info) {
  var meta = getMeta("math")
  var plan = getMathPlan(info)
  return makeSubjectLesson(info, meta, {
    title: lessonLabel(info.day) + "：数学带练",
    theme: plan.theme,
    goal: plan.goal,
    focusItems: plan.focus,
    mathPlan: plan,
    audioItems: [],
    parentTalk: plan.parentTalk,
    parentGuide: plan.parentGuide,
    steps: plan.steps,
    examples: plan.examples,
    tips: "最终目标：掌握加减法计算。每天只练一个小台阶，先理解，再速度。"
  })
}

function buildCharsLesson(info) {
  var meta = getMeta("chars")
  var start = (info.day - 1) * 2
  var chars = [getItem(CHARS, start), getItem(CHARS, start + 1), getItem(CHARS, start + 12), getItem(CHARS, start + 24)]
  return makeSubjectLesson(info, meta, {
    title: lessonLabel(info.day) + "：认字带读",
    theme: "生活高频字：" + chars.map(function(item) { return item.char }).join("、"),
    goal: "认识 4 个生活高频字，能在词语或短句里认出来，不要求默写。",
    focusItems: chars.map(function(item) { return item.char + "（" + item.word + "）" }).join("、"),
    charItems: chars,
    audioItems: [],
    parentTalk: "今天认 " + chars.map(function(item) { return item.char }).join("、") + "。我们把字放进“" + chars[0].word + "、" + chars[1].word + "”这样的词里认，不单独死记。",
    parentGuide: [
      "先读今天的词：" + chars.map(function(item) { return item.word }).join("、") + "，再指出里面的新字。",
      "让孩子在家里、书上或包装上找一找有没有“" + chars[0].char + "”或“" + chars[1].char + "”。",
      "孩子认错时，用词语提示，比如“" + chars[0].word + " 的 " + chars[0].char + "”，不要只说“不对”。"
    ],
    steps: [
      "看字形 3 分钟：家长指读每个字，说读音和一个生活词。",
      "找一找 4 分钟：在绘本、包装、家里标签里找相同或相近的字。",
      "放进词里 4 分钟：把字和词连起来读，不孤立背字。",
      "短句复现 3 分钟：家长说一句短句，让孩子找出今天学过的字。",
      "收尾 1 分钟：让孩子选一个最熟的字讲给家长听。"
    ],
    examples: chars.map(function(item) { return item.char + "：" + item.word }),
    tips: "最终目标：日常生活100个常用字能认、能读、能在词语里理解。"
  })
}

function buildEnglishLesson(info) {
  var meta = getMeta("english")
  var start = (info.day - 1) * 2
  var words = [englishItem(getItem(ENGLISH, start)), englishItem(getItem(ENGLISH, start + 1)), englishItem(getItem(ENGLISH, start + 13))]
  var phrase = info.day % 2 === 0 ? "I see a " + words[0].word + "." : "This is a " + words[0].word + "."
  return makeSubjectLesson(info, meta, {
    title: lessonLabel(info.day) + "：英文启蒙",
    theme: words.map(function(item) { return item.word }).join(" / "),
    goal: "听懂并跟读 3 个常见词，能把英文声音和中文意思连起来。",
    focusItems: words.map(function(item) { return item.letter + " - " + item.word + "（" + item.cn + "）" }).join("、"),
    audioItems: words,
    parentTalk: "今天听 " + words.map(function(item) { return item.word }).join("、") + "。先听声音和意思，再轻声跟读，不要求拼写。",
    parentGuide: [
      "先点 " + words[0].word + " 的发音，让孩子选出中文“" + words[0].cn + "”。",
      "每个词最多跟读3遍，今天重点是 " + words.map(function(item) { return item.cn }).join("、") + " 这些意思。",
      "如果家里能看到相关物品，就顺口说一句：" + phrase
    ],
    steps: [
      "听音 3 分钟：每个词先听 2 遍，孩子只需要指认中文意思。",
      "跟读 4 分钟：家长点发音，孩子跟读，声音轻一点也可以。",
      "配对 4 分钟：家长说中文，孩子指出对应英文词。",
      "短句 3 分钟：用一个简单句带过，不做语法讲解。",
      "回顾 1 分钟：让孩子选一个最喜欢的词再听一次。"
    ],
    examples: [phrase, words[0].word + " 是" + words[0].cn, words[1].word + " 是" + words[1].cn],
    tips: "最终目标：26个字母和一批动物、颜色、数字、家庭、学习用品等日常单词。"
  })
}

function makeSubjectLesson(info, meta, detail) {
  var lesson = Object.assign({}, detail, {
    day: info.day,
    week: info.week,
    weekDay: info.weekDay,
    mode: info.mode,
    subject: meta.key,
    subjectName: meta.name,
    icon: meta.icon,
    color: meta.color,
    duration: meta.minutes,
    finalGoal: meta.finalGoal
  })
  lesson.quiz = buildSubjectQuiz(lesson)
  return lesson
}

function buildSubjectQuiz(lesson) {
  if (lesson.subject === "pinyin") return buildPinyinQuiz(lesson)
  if (lesson.subject === "math") return buildMathQuiz(lesson)
  if (lesson.subject === "chars") return buildCharsQuiz(lesson)
  return buildEnglishQuiz(lesson)
}

function buildPinyinQuiz(lesson) {
  var audioItems = lesson.audioItems
  var first = audioItems[0]
  var second = audioItems[1] || first
  var third = audioItems[2] || first
  return [
    question(lesson, "listen-1", "听发音，选择对应的拼音卡片。", [first.label, second.label, third.label], first.label, "听音时先分辨口型和声音，再选卡片。", first.src),
    question(lesson, "listen-2", "听发音，选择对应的拼音卡片。", [second.label, first.label, third.label], second.label, "这一题考的是听辨，不用看提示猜。", second.src),
    question(lesson, "listen-3", "听发音，选择对应的拼音卡片。", [third.label, first.label, second.label], third.label, "听到哪个音，就点对应的拼音。", third.src),
    question(lesson, "symbol", "看拼音卡片“" + first.label + "”，它的发音更接近哪一个？", [first.text, second.text, third.text], first.text, "看到拼音卡片，也要能想到对应的发音。", "")
  ]
}

function buildMathQuiz(lesson) {
  var week = lesson.week
  var n = lesson.day
  var smallA = (n % 3) + 1
  var smallB = ((n + 1) % (5 - smallA)) + 1
  var tenA = (n % 5) + 3
  var tenB = ((n + 2) % (10 - tenA)) + 1
  var teenA = (n % 8) + 11
  var teenB = ((n + 3) % 8) + 2
  var twoA = (n % 25) + 21
  var twoB = (n % 9) + 1
  var hundredA = (n % 35) + 41
  var hundredB = (n % 18) + 2

  if (week === 1) {
    var smallSum = smallA + smallB
    var smallDiff = smallSum - smallA
    return [
      question(lesson, "add5", "数学小题：" + smallA + " + " + smallB + " = ?", [String(smallSum), String(smallSum - 1), String(smallSum + 1)], String(smallSum), "用物品摆一摆，合起来就是加法。", ""),
      question(lesson, "sub5", "数学小题：" + smallSum + " - " + smallA + " = ?", [String(smallDiff), String(smallDiff + 1), String(Math.max(0, smallDiff - 1))], String(smallDiff), "拿走以后剩下多少，就是减法。", ""),
      question(lesson, "more5", "数学小题：" + smallA + " 和 " + smallSum + "，哪个更多？", [String(smallSum), String(smallA), "一样多"], String(smallSum), "先点数，再比较多少。", ""),
      question(lesson, "meaning5", "数学小题：加法一般表示什么？", ["合起来变多", "拿走变少", "完全不变"], "合起来变多", "加法表示合起来、添上去。", "")
    ]
  }
  if (week === 2) {
    var tenSum = tenA + tenB
    var tenDiff = tenSum - tenB
    return [
      question(lesson, "add10", "数学小题：" + tenA + " + " + tenB + " = ?", [String(tenSum), String(tenSum + 1), String(tenSum - 1)], String(tenSum), "10以内加法可以用分合来想。", ""),
      question(lesson, "sub10", "数学小题：" + tenSum + " - " + tenB + " = ?", [String(tenDiff), String(tenDiff + 1), String(tenDiff - 1)], String(tenDiff), "减法可以想加法的反面。", ""),
      question(lesson, "compose10", "数学小题：" + tenSum + " 可以分成 " + tenA + " 和几？", [String(tenB), String(tenB + 1), String(Math.max(1, tenB - 1))], String(tenB), "分合能帮助孩子理解加减。", ""),
      question(lesson, "make10", "数学小题：" + tenA + " 和几可以凑成10？", [String(10 - tenA), String(tenA), String(tenB)], String(10 - tenA), "凑10是后面进位加法的基础。", "")
    ]
  }
  if (week === 3) {
    var teenAdd = Math.min(20 - teenA, 3)
    var teenSub = Math.min(teenA - 10, 4)
    return [
      question(lesson, "teen-add", "数学小题：" + teenA + " + " + teenAdd + " = ?", [String(teenA + teenAdd), String(teenA + teenAdd + 1), String(teenA - teenAdd)], String(teenA + teenAdd), "十几加几，不进位时十位不变。", ""),
      question(lesson, "teen-sub", "数学小题：" + teenA + " - " + teenSub + " = ?", [String(teenA - teenSub), String(teenA - teenSub + 1), String(teenA + teenSub)], String(teenA - teenSub), "十几减几，不退位时先看个位。", ""),
      question(lesson, "teen-place", "数学小题：" + teenA + " 是1个十和几个一？", [String(teenA - 10), String(teenA), "1"], String(teenA - 10), "十几就是1个十和几个一。", ""),
      question(lesson, "teen-next", "数学小题：" + teenA + " 后面一个数是？", [String(teenA + 1), String(teenA - 1), String(teenA + 10)], String(teenA + 1), "后面一个数就是加1。", "")
    ]
  }
  if (week === 4) {
    var add20 = (n % 5) + 3
    var sub20 = (n % 5) + 4
    return [
      question(lesson, "carry20", "数学小题：8 + " + add20 + " = ?", [String(8 + add20), String(10 + add20), String(8 + add20 - 1)], String(8 + add20), "先把8凑成10，再加剩下的。", ""),
      question(lesson, "borrow20", "数学小题：13 - " + sub20 + " = ?", [String(13 - sub20), String(13 - sub20 + 1), String(13 - sub20 - 1)], String(13 - sub20), "退位减法可以先破十。", ""),
      question(lesson, "make10-method", "数学小题：9 + 6 可以先把9凑成几？", ["10", "6", "15"], "10", "凑十能让进位加法更清楚。", ""),
      question(lesson, "break10-method", "数学小题：12 - 7 可以先把12拆成什么？", ["10和2", "7和5", "1和2"], "10和2", "破十法先把十拿出来。", "")
    ]
  }
  if (week === 5) {
    var add50 = Math.max(1, Math.min(twoB, 50 - twoA))
    var sub50 = Math.min(twoB, twoA - 1)
    return [
      question(lesson, "add50", "数学小题：" + twoA + " + " + add50 + " = ?", [String(twoA + add50), String(twoA + add50 + 1), String(twoA + add50 - 10)], String(twoA + add50), "两位数加法先看个位是否需要进位。", ""),
      question(lesson, "sub50", "数学小题：" + twoA + " - " + sub50 + " = ?", [String(twoA - sub50), String(twoA - sub50 + 1), String(twoA - sub50 - 1)], String(twoA - sub50), "两位数减法先看个位是否够减。", ""),
      question(lesson, "split50", "数学小题：" + twoA + " 可以拆成几十和几？", [Math.floor(twoA / 10) * 10 + "和" + (twoA % 10), twoA + "和0", "1和" + twoA], Math.floor(twoA / 10) * 10 + "和" + (twoA % 10), "拆数能帮助计算。", ""),
      question(lesson, "check50", "数学小题：加法算完可以用什么检查？", ["反过来做减法", "只看答案", "换一个数字"], "反过来做减法", "加减互逆可以帮助检查。", "")
    ]
  }
  if (week === 6) {
    var add100 = Math.max(1, Math.min(hundredB, 99 - hundredA))
    var sub100 = Math.min(hundredB, hundredA - 1)
    return [
      question(lesson, "add100", "数学小题：" + hundredA + " + " + add100 + " = ?", [String(hundredA + add100), String(hundredA + add100 + 1), String(hundredA + add100 - 10)], String(hundredA + add100), "100以内加法仍然先拆数再计算。", ""),
      question(lesson, "sub100", "数学小题：" + hundredA + " - " + sub100 + " = ?", [String(hundredA - sub100), String(hundredA - sub100 + 1), String(hundredA - sub100 - 1)], String(hundredA - sub100), "遇到退位时要先借一个十。", ""),
      question(lesson, "inverse100", "数学小题：如果 47 + 18 = 65，那么 65 - 18 = ?", ["47", "18", "65"], "47", "加减互逆可以检查答案。", ""),
      question(lesson, "step100", "数学小题：做100以内加减，先想什么？", ["是否需要进位或退位", "先写最大数字", "直接猜答案"], "是否需要进位或退位", "先判断方法，再计算。", "")
    ]
  }
  return [
    question(lesson, "mixed-add", "综合小题：8 + 7 = ?", ["15", "14", "16"], "15", "8可以先凑成10。", ""),
    question(lesson, "mixed-sub", "综合小题：15 - 8 = ?", ["7", "6", "8"], "7", "15减8可以用破十法。", ""),
    question(lesson, "mixed-two", "综合小题：36 + 18 = ?", ["54", "44", "55"], "54", "先算个位，再算十位。", ""),
    question(lesson, "word-problem", "应用题：有18支笔，又放进7支，拿走5支，还剩几支？", ["20", "21", "19"], "20", "先算18+7，再减5。", "")
  ]
}

function buildCharsQuiz(lesson) {
  var items = lesson.charItems || []
  var first = items[0]
  var second = items[1] || first
  var third = items[2] || first
  var fourth = items[3] || first
  var chars = items.map(function(item) { return item.char })
  return [
    question(lesson, "pinyin", "认字小题：哪个字读作 " + first.pinyin + "？", rotateOptions([first.char, second.char, "猫"], lesson.day), first.char, first.char + " 可以组成词语：" + first.word + "。", ""),
    question(lesson, "word", "认字小题：“" + second.word + "”里学过哪个字？", rotateOptions([second.char, third.char, "米"], lesson.day + 1), second.char, "把字放回词语里认，会更稳。", ""),
    question(lesson, "pick", "认字小题：下面哪个字今天出现过？", rotateOptions([third.char, "猫", "草"], lesson.day + 2), third.char, "先看字形，再回想今天的词语。", ""),
    question(lesson, "match", "认字小题：“" + fourth.word + "”对应哪个字？", rotateOptions([fourth.char, first.char, "米"], lesson.day + 3), fourth.char, "看到词语时，先找到今天学过的字。", "")
  ]
}

function buildEnglishQuiz(lesson) {
  var words = lesson.audioItems
  var first = words[0]
  var second = words[1] || first
  var third = words[2] || first
  return [
    question(lesson, "listen", "英文小题：听发音，选择这个词的意思。", [first.cn, second.cn, third.cn], first.cn, first.word + " 的意思是" + first.cn + "。", first.src),
    question(lesson, "word", "英文小题：" + second.cn + " 对应哪个英文词？", rotateOptions([second.word, first.word, third.word], lesson.day), second.word, second.word + " 的意思是" + second.cn + "。", second.src),
    question(lesson, "letter", "英文小题：" + third.word + " 是哪个字母开头？", rotateOptions([third.letter, first.letter, second.letter], lesson.day + 1), third.letter, third.word + " 是 " + third.letter + " 开头。", third.src)
    ,
    question(lesson, "listen-word", "英文小题：听发音，选择你听到的英文词。", rotateOptions([third.word, first.word, second.word], lesson.day + 2), third.word, "这题考听到声音后能不能对应到单词。", third.src)
  ]
}

function question(lesson, suffix, prompt, options, answer, explain, audioSrc) {
  return {
    id: "d" + lesson.day + "-" + lesson.subject + "-" + suffix,
    subject: lesson.subject,
    knowledge: lesson.theme,
    prompt: prompt,
    options: rotateOptions(options, lesson.day + suffix.length),
    answer: answer,
    explain: explain,
    audioSrc: audioSrc || ""
  }
}

function getSubjectLesson(day, subject) {
  var info = dayInfo(day)
  var key = SUBJECT_ORDER.indexOf(subject) >= 0 ? subject : "pinyin"
  if (key === "pinyin") return buildPinyinLesson(info)
  if (key === "math") return buildMathLesson(info)
  if (key === "chars") return buildCharsLesson(info)
  return buildEnglishLesson(info)
}

function getSubjectLessons(day) {
  return SUBJECT_ORDER.map(function(subject) {
    return getSubjectLesson(day, subject)
  })
}

function getLesson(day) {
  var info = dayInfo(day)
  var subjects = getSubjectLessons(info.day)
  var modeTitle = info.mode === "study" ? "四个独立板块" : info.mode === "review" ? "本周复习挑战" : "自由补学日"
  return {
    day: info.day,
    week: info.week,
    weekDay: info.weekDay,
    mode: info.mode,
    title: lessonLabel(info.day) + "：" + modeTitle,
    theme: "拼音、数学、认字、英文分开学习，每科约15分钟",
    duration: "每科约15分钟",
    pinyinTopic: PINYIN_WEEKS[info.week - 1],
    mathTopic: MATH_WEEKS[info.week - 1],
    subjects: subjects
  }
}

function getAllLessons() {
  var lessons = []
  for (var i = 1; i <= TOTAL_DAYS; i += 1) {
    lessons.push(getLesson(i))
  }
  return lessons
}

function getWeeks() {
  var weeks = []
  for (var week = 1; week <= 8; week += 1) {
    var days = []
    for (var day = 1; day <= 7; day += 1) {
      var lesson = getLesson((week - 1) * 7 + day)
      days.push({
        day: lesson.day,
        weekDay: lesson.weekDay,
        title: lesson.title,
        theme: lesson.theme,
        mode: lesson.mode,
        duration: lesson.duration
      })
    }
    weeks.push({
      week: week,
      pinyinTopic: PINYIN_WEEKS[week - 1],
      mathTopic: MATH_WEEKS[week - 1],
      days: days
    })
  }
  return weeks
}

function getAudioManifest() {
  var pinyin = {}
  var english = {}
  for (var week = 0; week < PINYIN_DAY_SETS.length; week += 1) {
    for (var day = 0; day < PINYIN_DAY_SETS[week].length; day += 1) {
      var items = PINYIN_DAY_SETS[week][day].items
      for (var i = 0; i < items.length; i += 1) {
        pinyin[audioKey(items[i].label)] = items[i].text
      }
    }
  }
  for (var j = 0; j < ENGLISH.length; j += 1) {
    english[audioKey(ENGLISH[j].word)] = ENGLISH[j].word
  }
  return { pinyin: pinyin, english: english }
}

function getSubjectStages(subject) {
  var key = SUBJECT_ORDER.indexOf(subject) >= 0 ? subject : "pinyin"
  return SUBJECT_STAGES.map(function(stage) {
    return {
      subject: key,
      day: stage.day,
      name: stage.name,
      desc: stage.desc,
      title: contentStageTitle(stage.day, key)
    }
  })
}

function contentStageTitle(day, subject) {
  var lesson = getSubjectLesson(day, subject)
  return "第" + lesson.week + "周 · " + lesson.theme
}

function getPlacementQuiz(subject) {
  var key = SUBJECT_ORDER.indexOf(subject) >= 0 ? subject : "pinyin"
  if (key === "pinyin") {
    return [
      placementQuestion(key, "p1", "听发音，选择对应的拼音卡片。", ["a", "o", "e"], "a", "/assets/audio/pinyin/a.m4a"),
      placementQuestion(key, "p2", "听发音，选择对应的声母。", ["b", "p", "m"], "b", "/assets/audio/pinyin/b.m4a"),
      placementQuestion(key, "p3", "听发音，选择对应的拼音。", ["zh", "z", "ch"], "zh", "/assets/audio/pinyin/zh.m4a"),
      placementQuestion(key, "p4", "听发音，选择对应的韵母。", ["ang", "an", "en"], "ang", "/assets/audio/pinyin/ang.m4a"),
      placementQuestion(key, "p5", "听发音，选择对应的整体认读音节。", ["yi", "yu", "wu"], "yi", "/assets/audio/pinyin/yi.m4a"),
      placementQuestion(key, "p6", "看拼音“xue”，更接近哪个读音？", ["学", "书", "花"], "学", "")
    ]
  }
  if (key === "math") {
    return [
      placementQuestion(key, "m1", "数学测评：68 + 7 = ?", ["75", "65", "76"], "75", ""),
      placementQuestion(key, "m2", "数学测评：43 - 8 = ?", ["35", "34", "36"], "35", ""),
      placementQuestion(key, "m3", "数学测评：326 的百位是几？", ["3", "2", "6"], "3", ""),
      placementQuestion(key, "m4", "数学测评：245 + 132 = ?", ["377", "367", "387"], "377", ""),
      placementQuestion(key, "m5", "数学测评：604 - 278 = ?", ["326", "336", "426"], "326", ""),
      placementQuestion(key, "m6", "数学测评：7 × 8 = ?", ["56", "54", "64"], "56", "")
    ]
  }
  if (key === "chars") {
    return [
      placementQuestion(key, "c1", "认字测评：哪个字读作 ren？", ["人", "口", "木"], "人", ""),
      placementQuestion(key, "c2", "认字测评：“小手”里学过哪个字？", ["手", "山", "云"], "手", ""),
      placementQuestion(key, "c3", "认字测评：哪个字可以组成“学校”？", ["校", "鱼", "土"], "校", ""),
      placementQuestion(key, "c4", "认字测评：哪个字表示数字 8？", ["八", "六", "九"], "八", ""),
      placementQuestion(key, "c5", "认字测评：哪个字可以组成“马路”？", ["路", "月", "虫"], "路", ""),
      placementQuestion(key, "c6", "认字测评：哪个字读作 shi？", ["十", "田", "云"], "十", "")
    ]
  }
  return [
    placementQuestion(key, "e1", "英文测评：听发音，选择意思。", ["苹果", "球", "猫"], "苹果", "/assets/audio/english/apple.m4a"),
    placementQuestion(key, "e2", "英文测评：听发音，选择你听到的词。", ["ball", "book", "bye"], "ball", "/assets/audio/english/ball.m4a"),
    placementQuestion(key, "e3", "英文测评：dog 的意思是？", ["狗", "鱼", "帽子"], "狗", ""),
    placementQuestion(key, "e4", "英文测评：milk 是哪个字母开头？", ["M", "N", "L"], "M", "/assets/audio/english/milk.m4a"),
    placementQuestion(key, "e5", "英文测评：学校 对应哪个英文词？", ["school", "sun", "tree"], "school", ""),
    placementQuestion(key, "e6", "英文测评：听发音，选择你听到的词。", ["hello", "yellow", "water"], "hello", "/assets/audio/english/hello.m4a")
  ]
}

function placementQuestion(subject, id, prompt, options, answer, audioSrc) {
  return {
    id: "placement-" + subject + "-" + id,
    subject: subject,
    prompt: prompt,
    options: options,
    answer: answer,
    audioSrc: audioSrc || "",
    explain: "这道题用于判断当前起点。"
  }
}

function recommendStartDay(score) {
  if (score <= 1) return SUBJECT_STAGES[0].day
  if (score <= 3) return SUBJECT_STAGES[1].day
  if (score <= 4) return SUBJECT_STAGES[2].day
  if (score <= 5) return SUBJECT_STAGES[3].day
  return SUBJECT_STAGES[4].day
}

module.exports = {
  TOTAL_DAYS: TOTAL_DAYS,
  SUBJECTS: SUBJECTS,
  SUBJECT_ORDER: SUBJECT_ORDER,
  getLesson: getLesson,
  getSubjectLesson: getSubjectLesson,
  getSubjectLessons: getSubjectLessons,
  getAllLessons: getAllLessons,
  getWeeks: getWeeks,
  getNextSubjectKey: getNextSubjectKey,
  getAudioManifest: getAudioManifest,
  getSubjectStages: getSubjectStages,
  getPlacementQuiz: getPlacementQuiz,
  recommendStartDay: recommendStartDay,
  subjectName: subjectName
}
