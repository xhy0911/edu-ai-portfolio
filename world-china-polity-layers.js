import { resolvePolityProfile } from "./world-polity-profiles.js";

// Original, generalized teaching-reference areas. These are not traced from
// scanned atlases and do not claim province-level or survey-grade frontiers.
const sourceTitles = ["中国历史地图集（素本，1987）：研究参照", "时空观念原创教学概览边界"];
const detailedSourceMatches = {
  "Western Han": ["Han Empire", "Han"],
  "Eastern Han": ["Han", "Han Empire"],
  "Western Jin": ["Jin", "Jin Empire"],
  "Sui Dynasty": ["Sui Empire"],
  "Tang Dynasty": ["Tang Empire"],
  "Northern Song": ["Song Empire"],
  "Southern Song": ["Song Empire"],
  "Liao Dynasty": ["Liao"],
  "Western Xia": ["Xixia"],
  "Mongol Empire": ["Mongol Empire"],
  "Yuan Dynasty": ["Yuan Empire"],
  "Ming Dynasty": ["Ming Empire", "Ming Chinese Empire"],
  "Qing Dynasty": ["Qing Empire", "Manchu Empire"],
  "Republic of China": ["China"],
  "People's Republic of China": ["China"],
  "Uyghur Khaganate": ["Uyghurs"],
  "Tibetan Empire": ["Tufan Empire", "Tibetan Empire"],
  "Balhae": ["Balhae"],
  "Kara-Khanid Khanate": ["Karkhanids"],
  "Western Liao": ["Kara Khitai Khaganate"]
};

const ring = (coordinates) => [coordinates];

function feature(name, label, coordinates, capital, period) {
  return {
    type: "Feature",
    properties: {
      NAME: name,
      DISPLAY_NAME_ZH: label,
      CAPITAL_ZH: capital,
      PERIOD_ZH: period,
      BORDERPRECISION: 1,
      BOUNDARY_STATUS: "original-generalized-teaching-reference",
      CONFIDENCE: "medium",
      SOURCE_TITLES: sourceTitles,
      SOURCE_MATCHES: detailedSourceMatches[name] || [],
      CHINA_MANAGED: true
    },
    geometry: { type: "Polygon", coordinates: ring(coordinates) }
  };
}

const layers = [
  {
    id: "western-zhou-overview",
    start: -1046,
    end: -771,
    features: [
      feature("Western Zhou", "西周", [[102, 33], [106, 31], [111, 32], [114, 35], [113, 39], [109, 41], [104, 40], [101, 37], [102, 33]], "镐京、成周", "西周时期")
    ]
  },
  {
    id: "spring-autumn",
    start: -770,
    end: -476,
    features: [
      feature("State of Qin", "秦国", [[99, 33], [103, 31], [107, 32], [110, 35], [109, 40], [105, 41], [101, 39], [99, 33]], "雍城，后迁咸阳", "春秋时期"),
      feature("State of Jin", "晋国", [[108, 35], [112, 34], [116, 36], [116, 40], [113, 42], [109, 40], [108, 35]], "绛、曲沃、新田", "春秋时期"),
      feature("Zhou Royal House", "周王室", [[111.5, 33.5], [113.5, 33.5], [114, 35.5], [112, 36], [111.5, 33.5]], "洛邑", "春秋时期"),
      feature("State of Zheng", "郑国", [[112.8, 33], [115, 33.2], [115, 35], [113.3, 35.2], [112.8, 33]], "新郑", "春秋时期"),
      feature("State of Wei Spring Autumn", "卫国", [[113.5, 35.2], [116, 35.2], [116.5, 37.5], [114.5, 38], [113.5, 35.2]], "帝丘、朝歌一带", "春秋时期"),
      feature("State of Song", "宋国", [[114.5, 32.5], [117.8, 32.8], [117.5, 35.3], [115, 35.5], [114.5, 32.5]], "商丘", "春秋时期"),
      feature("State of Lu", "鲁国", [[116.5, 34], [120, 34.5], [120.5, 36.8], [117.2, 37], [116.5, 34]], "曲阜", "春秋时期"),
      feature("State of Qi", "齐国", [[117, 36], [121, 35.5], [122.8, 38.5], [120.5, 41.2], [116.5, 40], [117, 36]], "临淄", "春秋时期"),
      feature("State of Yan", "燕国", [[115.5, 39], [120.5, 39.5], [123, 42.5], [120, 44.5], [116, 43], [115.5, 39]], "蓟", "春秋时期"),
      feature("State of Chu", "楚国", [[107, 26], [111, 24], [116, 25], [118, 28], [116.5, 32], [113, 35], [109, 34], [107, 31], [107, 26]], "郢", "春秋时期")
    ]
  },
  {
    id: "late-spring-autumn",
    start: -475,
    end: -453,
    features: [
      feature("State of Qin", "秦国", [[98, 31], [104, 28], [108, 31], [111, 35], [110, 41], [104, 41], [100, 38], [98, 31]], "雍城，后迁咸阳", "春秋末期"),
      feature("State of Jin", "晋国", [[109, 35], [114, 35], [116.5, 38], [115.5, 42], [111.5, 42], [109, 39], [109, 35]], "新田", "春秋末期"),
      feature("State of Qi", "齐国", [[117, 35.5], [122.5, 36], [123, 39.5], [120.5, 41.5], [116.5, 39.5], [117, 35.5]], "临淄", "春秋末期"),
      feature("State of Yan", "燕国", [[115.5, 39.5], [122.5, 40], [124, 43.5], [120, 45], [116, 43], [115.5, 39.5]], "蓟", "春秋末期"),
      feature("State of Chu", "楚国", [[106, 25], [111, 23], [117, 25], [119, 29], [116, 34], [111, 35], [107, 31], [106, 25]], "郢", "春秋末期"),
      feature("State of Wu", "吴国", [[118, 29], [121.5, 29.5], [122, 33], [119, 34], [117.5, 32], [118, 29]], "吴都", "春秋末期"),
      feature("State of Yue", "越国", [[119, 27], [122.5, 27.5], [122.5, 31], [120, 32], [118.5, 29.5], [119, 27]], "会稽", "春秋末期"),
      feature("Zhou Royal House", "周王室", [[111.5, 33.5], [113.5, 33.5], [114, 35.5], [112, 36], [111.5, 33.5]], "洛邑", "春秋末期")
    ]
  },
  {
    id: "warring-states",
    start: -452,
    end: -222,
    features: [
      feature("State of Qin", "秦国", [[98, 28], [103, 25], [108, 27], [111, 32], [111, 36], [109, 41], [103, 41], [99, 37], [98, 28]], "咸阳", "战国时期"),
      feature("State of Chu", "楚国", [[106, 24], [111, 22], [117, 24], [120, 28], [118, 33], [114, 35], [110, 33], [107, 29], [106, 24]], "郢，后迁寿春", "战国时期"),
      feature("State of Qi", "齐国", [[117, 35.3], [122.6, 35.8], [123, 39.5], [120, 41.5], [116.5, 39], [117, 35.3]], "临淄", "战国时期"),
      feature("State of Yan", "燕国", [[115.5, 39], [122, 39.5], [125, 43.5], [121, 45.5], [116, 43], [115.5, 39]], "蓟", "战国时期"),
      feature("State of Han", "韩国", [[111, 33], [114, 33], [114.5, 35.5], [112.5, 36.5], [110.8, 35], [111, 33]], "新郑", "战国时期"),
      feature("State of Wei Warring States", "魏国", [[112.5, 34.8], [116.8, 34.8], [117, 38], [114.5, 39], [112, 37], [112.5, 34.8]], "大梁", "战国时期"),
      feature("State of Zhao", "赵国", [[113.5, 37], [118, 37], [119, 41.5], [115, 43], [111.5, 40], [113.5, 37]], "邯郸", "战国时期"),
      feature("Zhou Royal House", "周王室", [[111.7, 34], [113.1, 34], [113.5, 35.2], [112, 35.5], [111.7, 34]], "洛邑", "战国时期")
    ]
  },
  {
    id: "qin-unification",
    start: -221,
    end: -206,
    features: [
      feature("Qin Dynasty", "秦朝", [[98, 23], [104, 21.5], [111, 22], [118, 24.5], [120, 29], [119, 36], [116, 41], [110, 43], [103, 41], [98, 36], [96, 30], [98, 23]], "咸阳", "秦朝")
    ]
  },
  {
    id: "western-han-core",
    start: -202,
    end: 7,
    features: [
      feature("Western Han", "西汉", [[97, 23], [104, 21], [113, 21], [119, 24], [121, 30], [120, 38], [116, 42], [108, 42], [101, 39], [97, 34], [97, 23]], "长安", "西汉时期")
    ]
  },
  {
    id: "xin-gengshi-core",
    start: 8,
    end: 25,
    features: [
      feature("Xin Dynasty", "新朝", [[99, 23], [105, 21], [113, 21], [119, 25], [120, 31], [119, 38], [115, 41], [108, 42], [101, 39], [98, 33], [99, 23]], "长安", "新朝与更始政权时期")
    ]
  },
  {
    id: "eastern-han-core",
    start: 25,
    end: 219,
    features: [
      feature("Eastern Han", "东汉", [[100, 23], [106, 21], [114, 22], [120, 25], [121, 31], [120, 39], [116, 42], [109, 42], [102, 39], [99, 33], [100, 23]], "洛阳", "东汉时期")
    ]
  },
  {
    id: "three-kingdoms-core",
    start: 220,
    end: 265,
    features: [
      feature("Cao Wei", "曹魏", [[105, 31], [112, 31], [118, 34], [119, 41], [114, 43], [107, 41], [104, 36], [105, 31]], "洛阳", "三国时期"),
      feature("Shu Han", "蜀汉", [[97, 26], [102, 24], [106, 27], [106, 33], [102, 35], [98, 32], [97, 26]], "成都", "三国时期"),
      feature("Eastern Wu", "孙吴", [[108, 24], [115, 23], [120, 26], [120, 33], [116, 35], [111, 33], [108, 29], [108, 24]], "建业", "三国时期")
    ]
  },
  {
    id: "western-jin-core",
    start: 266,
    end: 316,
    features: [
      feature("Western Jin", "西晋", [[99, 23], [105, 21], [114, 22], [120, 25], [120, 32], [118, 40], [113, 43], [105, 41], [99, 36], [99, 23]], "洛阳", "西晋时期")
    ]
  },
  {
    id: "eastern-jin-sixteen-core",
    start: 317,
    end: 419,
    features: [
      feature("Eastern Jin", "东晋", [[105, 23], [113, 22], [120, 25], [120, 32], [116, 34], [110, 33], [105, 29], [105, 23]], "建康", "东晋时期"),
      feature("Sixteen Kingdoms", "十六国诸政权", [[96, 31], [104, 30], [111, 32], [116, 36], [115, 42], [107, 43], [99, 40], [96, 35], [96, 31]], "多中心政权并立", "十六国时期")
    ]
  },
  {
    id: "liu-song-northern-wei",
    start: 420,
    end: 479,
    features: [
      feature("Liu Song", "刘宋", [[105, 23], [113, 22], [120, 25], [120, 32], [115, 34], [109, 33], [105, 29], [105, 23]], "建康", "南北朝时期"),
      feature("Northern Wei", "北魏", [[96, 32], [105, 30], [114, 33], [118, 39], [115, 44], [106, 45], [98, 41], [96, 36], [96, 32]], "平城、洛阳", "南北朝时期")
    ]
  },
  {
    id: "southern-qi-northern-wei",
    start: 480,
    end: 502,
    features: [
      feature("Southern Qi", "南齐", [[106, 23], [113, 22], [120, 25], [120, 32], [115, 34], [109, 33], [106, 29], [106, 23]], "建康", "南北朝时期"),
      feature("Northern Wei", "北魏", [[96, 32], [105, 30], [114, 33], [118, 39], [115, 44], [106, 45], [98, 41], [96, 36], [96, 32]], "洛阳", "南北朝时期")
    ]
  },
  {
    id: "liang-northern-wei",
    start: 503,
    end: 533,
    features: [
      feature("Liang Dynasty", "梁朝", [[106, 23], [113, 22], [120, 25], [120, 32], [115, 34], [109, 33], [106, 29], [106, 23]], "建康", "南北朝时期"),
      feature("Northern Wei", "北魏", [[96, 32], [105, 30], [114, 33], [118, 39], [115, 44], [106, 45], [98, 41], [96, 36], [96, 32]], "洛阳", "南北朝时期")
    ]
  },
  {
    id: "liang-eastern-western-wei",
    start: 534,
    end: 556,
    features: [
      feature("Liang Dynasty", "梁朝", [[106, 23], [113, 22], [120, 25], [120, 32], [115, 34], [109, 33], [106, 29], [106, 23]], "建康", "南北朝时期"),
      feature("Western Wei", "西魏", [[96, 33], [104, 31], [109, 34], [109, 40], [103, 42], [97, 39], [96, 33]], "长安", "南北朝时期"),
      feature("Eastern Wei", "东魏", [[108, 34], [115, 34], [118, 39], [115, 43], [109, 42], [108, 34]], "邺城", "南北朝时期")
    ]
  },
  {
    id: "chen-northern-qi-zhou",
    start: 557,
    end: 580,
    features: [
      feature("Chen Dynasty", "陈朝", [[108, 23], [114, 22], [120, 25], [120, 31], [115, 33], [110, 32], [108, 28], [108, 23]], "建康", "南北朝时期"),
      feature("Northern Zhou", "北周", [[96, 32], [105, 31], [110, 34], [110, 40], [105, 43], [98, 40], [96, 35], [96, 32]], "长安", "南北朝时期"),
      feature("Northern Qi", "北齐", [[108, 34], [115, 34], [118, 39], [115, 43], [109, 42], [108, 34]], "邺城", "南北朝时期")
    ]
  },
  {
    id: "sui-core",
    start: 581,
    end: 617,
    features: [
      feature("Sui Dynasty", "隋朝", [[99, 22], [105, 20], [114, 21], [120, 24], [121, 31], [119, 39], [114, 43], [106, 42], [99, 38], [97, 31], [99, 22]], "大兴城", "隋朝时期")
    ]
  },
  {
    id: "tang-core",
    start: 618,
    end: 906,
    features: [
      feature("Tang Dynasty", "唐朝", [[98, 22], [105, 20], [114, 21], [121, 24], [123, 31], [121, 39], [116, 44], [108, 43], [101, 40], [97, 33], [98, 22]], "长安", "唐朝时期")
    ]
  },
  {
    id: "later-liang-core",
    start: 907,
    end: 922,
    features: [
      feature("Later Liang", "后梁", [[108, 31], [114, 31], [118, 34], [117, 38], [112, 39], [108, 36], [108, 31]], "开封", "五代十国时期")
    ]
  },
  {
    id: "later-tang-core",
    start: 923,
    end: 935,
    features: [
      feature("Later Tang", "后唐", [[105, 31], [113, 31], [118, 34], [117, 39], [112, 41], [106, 38], [105, 31]], "洛阳", "五代十国时期")
    ]
  },
  {
    id: "later-jin-core",
    start: 936,
    end: 946,
    features: [
      feature("Later Jin", "后晋", [[108, 31], [114, 31], [117, 34], [116, 38], [112, 39], [108, 36], [108, 31]], "开封", "五代十国时期")
    ]
  },
  {
    id: "later-han-core",
    start: 947,
    end: 950,
    features: [
      feature("Later Han", "后汉", [[108, 31], [114, 31], [117, 34], [116, 38], [112, 39], [108, 36], [108, 31]], "开封", "五代十国时期")
    ]
  },
  {
    id: "later-zhou-core",
    start: 951,
    end: 959,
    features: [
      feature("Later Zhou", "后周", [[108, 31], [114, 31], [117, 34], [116, 38], [112, 39], [108, 36], [108, 31]], "开封", "五代十国时期")
    ]
  },
  {
    id: "former-shu",
    start: 907,
    end: 925,
    features: [
      feature("Former Shu", "前蜀", [[98, 26], [103, 25], [106, 28], [105, 33], [101, 34], [98, 31], [98, 26]], "成都", "五代十国时期")
    ]
  },
  {
    id: "wu-ten-kingdoms",
    start: 902,
    end: 937,
    features: [
      feature("Wu Kingdom Ten Kingdoms", "吴国", [[112, 28], [117, 27], [120, 29], [120, 33], [116, 34], [112, 32], [112, 28]], "广陵", "五代十国时期")
    ]
  },
  {
    id: "wuyue",
    start: 907,
    end: 978,
    features: [
      feature("Wu Yue", "吴越", [[118, 27], [121, 27], [122, 29], [121, 31], [119, 31], [118, 29], [118, 27]], "杭州", "五代十国时期")
    ]
  },
  {
    id: "min-kingdom",
    start: 909,
    end: 945,
    features: [
      feature("Min Kingdom", "闽国", [[116, 24], [120, 24], [121, 26], [120, 28], [117, 27], [116, 24]], "长乐", "五代十国时期")
    ]
  },
  {
    id: "southern-han",
    start: 917,
    end: 971,
    features: [
      feature("Southern Han", "南汉", [[108, 21], [113, 21], [115, 23], [113, 25], [109, 24], [108, 21]], "广州", "五代十国时期")
    ]
  },
  {
    id: "jingnan",
    start: 924,
    end: 963,
    features: [
      feature("Jingnan", "荆南", [[110, 29], [113, 29], [113.5, 31], [111, 32], [109.8, 30.5], [110, 29]], "江陵", "五代十国时期")
    ]
  },
  {
    id: "later-shu",
    start: 934,
    end: 965,
    features: [
      feature("Later Shu", "后蜀", [[98, 26], [103, 25], [106, 28], [105, 33], [101, 34], [98, 31], [98, 26]], "成都", "五代十国时期")
    ]
  },
  {
    id: "southern-tang",
    start: 937,
    end: 975,
    features: [
      feature("Southern Tang", "南唐", [[110, 27], [116, 27], [120, 29], [120, 33], [116, 34], [111, 32], [110, 27]], "金陵", "五代十国时期")
    ]
  },
  {
    id: "northern-han",
    start: 951,
    end: 979,
    features: [
      feature("Northern Han", "北汉", [[109, 35], [113, 35], [114, 38], [112, 40], [109, 39], [109, 35]], "太原", "五代十国时期")
    ]
  },
  {
    id: "northern-song-liao-xia",
    start: 960,
    end: 1125,
    features: [
      feature("Northern Song", "北宋", [[101, 23], [107, 22], [116, 23], [120, 26], [120, 33], [116, 37], [110, 37], [104, 34], [101, 29], [101, 23]], "开封", "北宋时期"),
      feature("Liao Dynasty", "辽朝", [[111, 38], [120, 37], [127, 40], [128, 47], [121, 50], [113, 46], [111, 38]], "上京临潢府", "辽朝时期"),
      feature("Western Xia", "西夏", [[96, 33], [102, 32], [106, 35], [104, 40], [99, 40], [96, 37], [96, 33]], "兴庆府", "北宋时期")
    ]
  },
  {
    id: "song-jin-xia",
    start: 1126,
    end: 1205,
    features: [
      feature("Southern Song", "南宋", [[102, 22], [109, 21], [117, 23], [121, 26], [120, 32], [116, 34], [109, 33], [103, 30], [102, 22]], "临安", "南宋时期"),
      feature("Jurchen Jin", "金朝", [[105, 32], [114, 32], [121, 35], [123, 41], [118, 45], [110, 43], [104, 38], [105, 32]], "中都、开封", "金朝时期"),
      feature("Western Xia", "西夏", [[96, 33], [102, 32], [106, 35], [104, 40], [99, 40], [96, 37], [96, 33]], "兴庆府", "宋金并立时期")
    ]
  },
  {
    id: "song-jin-xia-mongol",
    start: 1206,
    end: 1226,
    features: [
      feature("Southern Song", "南宋", [[102, 22], [109, 21], [117, 23], [121, 26], [120, 32], [116, 34], [109, 33], [103, 30], [102, 22]], "临安", "南宋、金、西夏与蒙古并立时期"),
      feature("Jurchen Jin", "金朝", [[105, 32], [114, 32], [121, 35], [123, 41], [118, 45], [110, 43], [104, 38], [105, 32]], "中都、开封", "南宋、金、西夏与蒙古并立时期"),
      feature("Western Xia", "西夏", [[96, 33], [102, 32], [106, 35], [104, 40], [99, 40], [96, 37], [96, 33]], "兴庆府", "南宋、金、西夏与蒙古并立时期"),
      feature("Mongol Empire", "蒙古帝国", [[88, 35], [99, 33], [106, 36], [111, 42], [116, 47], [109, 51], [98, 49], [89, 44], [88, 35]], "哈拉和林", "蒙古帝国建立后")
    ]
  },
  {
    id: "song-jin-mongol",
    start: 1227,
    end: 1234,
    features: [
      feature("Southern Song", "南宋", [[102, 22], [109, 21], [117, 23], [121, 26], [120, 32], [116, 34], [109, 33], [103, 30], [102, 22]], "临安", "南宋、金与蒙古并立时期"),
      feature("Jurchen Jin", "金朝", [[105, 32], [114, 32], [121, 35], [123, 41], [118, 45], [110, 43], [104, 38], [105, 32]], "中都、开封", "南宋、金与蒙古并立时期"),
      feature("Mongol Empire", "蒙古帝国", [[88, 35], [99, 33], [106, 36], [111, 42], [116, 47], [109, 51], [98, 49], [89, 44], [88, 35]], "哈拉和林", "蒙古帝国南进时期")
    ]
  },
  {
    id: "southern-song-mongol-transition",
    start: 1235,
    end: 1270,
    features: [
      feature("Southern Song", "南宋", [[102, 22], [109, 21], [117, 23], [121, 26], [120, 32], [116, 34], [109, 33], [103, 30], [102, 22]], "临安", "南宋与蒙古势力并存时期"),
      feature("Mongol Empire", "蒙古帝国", [[88, 35], [99, 33], [106, 36], [111, 42], [116, 47], [109, 51], [98, 49], [89, 44], [88, 35]], "哈拉和林", "蒙古帝国南进时期")
    ]
  },
  {
    id: "southern-song-yuan-transition",
    start: 1271,
    end: 1279,
    features: [
      feature("Southern Song", "南宋", [[102, 22], [109, 21], [117, 23], [121, 26], [120, 32], [116, 34], [109, 33], [103, 30], [102, 22]], "临安", "南宋与元朝并立时期"),
      feature("Yuan Dynasty", "元朝", [[86, 22], [100, 20], [113, 21], [122, 25], [127, 33], [124, 42], [117, 48], [106, 48], [96, 43], [88, 35], [86, 22]], "大都", "元朝建立后的全国格局")
    ]
  },
  {
    id: "yuan-core",
    start: 1280,
    end: 1368,
    features: [
      feature("Yuan Dynasty", "元朝", [[86, 22], [100, 20], [113, 21], [122, 25], [127, 33], [124, 42], [117, 48], [106, 48], [96, 43], [88, 35], [86, 22]], "大都", "元朝时期")
    ]
  },
  {
    id: "ming-core",
    start: 1368,
    end: 1644,
    features: [
      feature("Ming Dynasty", "明朝", [[98, 22], [105, 20], [114, 21], [121, 24], [123, 31], [120, 40], [114, 43], [106, 42], [99, 38], [97, 31], [98, 22]], "南京、北京", "明朝时期")
    ]
  },
  {
    id: "qing-core",
    start: 1645,
    end: 1911,
    features: [
      feature("Qing Dynasty", "清朝", [[74, 25], [91, 20], [108, 20], [121, 23], [134, 31], [132, 43], [123, 51], [108, 53], [95, 47], [78, 39], [74, 25]], "北京", "清朝时期")
    ]
  },
  {
    id: "republic-of-china-core",
    start: 1912,
    end: 1948,
    features: [
      feature("Republic of China", "中华民国", [[75, 25], [90, 20], [108, 20], [122, 23], [134, 31], [132, 43], [123, 50], [108, 53], [95, 47], [78, 39], [75, 25]], "南京", "中华民国大陆时期")
    ]
  },
  {
    id: "prc-core",
    start: 1949,
    end: 2100,
    features: [
      feature("People's Republic of China", "中华人民共和国", [[75, 25], [90, 20], [108, 20], [122, 23], [134, 31], [132, 43], [123, 50], [108, 53], [95, 47], [78, 39], [75, 25]], "北京", "中华人民共和国时期")
    ]
  },
  {
    id: "tuyuhun",
    start: 313,
    end: 663,
    features: [
      feature("Tuyuhun", "吐谷浑", [[88, 34], [94, 32], [101, 33], [103, 37], [99, 40], [93, 39], [88, 34]], "伏俟城", "吐谷浑时期")
    ]
  },
  {
    id: "dai-northern-frontier",
    start: 315,
    end: 376,
    features: [
      feature("Dai State", "代国", [[108, 38], [114, 38], [116, 41], [112, 43], [108, 41], [108, 38]], "盛乐", "代国时期")
    ]
  },
  {
    id: "sixteen-kingdoms-west",
    start: 385,
    end: 431,
    features: [
      feature("Western Qin", "西秦", [[99, 34], [104, 33], [106, 36], [103, 38], [99, 37], [99, 34]], "金城、苑川", "十六国时期"),
      feature("Southern Liang", "南凉", [[96, 35], [101, 35], [102, 38], [98, 39], [96, 35]], "乐都", "十六国时期")
    ]
  },
  {
    id: "gao-chang",
    start: 460,
    end: 640,
    features: [
      feature("Gaochang Kingdom", "高昌国", [[86, 41], [91, 41], [92, 44], [88, 45], [85, 43], [86, 41]], "高昌城", "高昌国时期")
    ]
  },
  {
    id: "tibetan-empire",
    start: 633,
    end: 842,
    features: [
      feature("Tibetan Empire", "吐蕃", [[75, 29], [83, 27], [94, 28], [103, 31], [101, 37], [91, 39], [81, 37], [75, 29]], "逻些", "吐蕃时期")
    ]
  },
  {
    id: "nanzhao",
    start: 738,
    end: 902,
    features: [
      feature("Nanzhao Kingdom", "南诏", [[97, 22], [102, 21], [105, 24], [105, 28], [101, 29], [98, 26], [97, 22]], "太和城", "南诏时期")
    ]
  },
  {
    id: "uyghur-khaganate",
    start: 744,
    end: 840,
    features: [
      feature("Uyghur Khaganate", "回鹘汗国", [[88, 44], [99, 43], [111, 45], [112, 51], [103, 53], [92, 51], [88, 44]], "斡耳朵八里", "回鹘汗国时期")
    ]
  },
  {
    id: "balhae",
    start: 698,
    end: 926,
    features: [
      feature("Balhae", "渤海国", [[121, 40], [128, 40], [134, 43], [132, 47], [125, 47], [120, 44], [121, 40]], "上京龙泉府", "渤海国时期")
    ]
  },
  {
    id: "khotan",
    start: -232,
    end: 1006,
    features: [
      feature("Kingdom of Khotan", "于阗国", [[74, 35], [81, 35], [84, 38], [81, 40], [76, 39], [74, 35]], "于阗城", "于阗国时期")
    ]
  },
  {
    id: "kucha",
    start: -176,
    end: 1001,
    features: [
      feature("Kingdom of Kucha", "龟兹国", [[79, 40], [85, 40], [87, 42], [85, 44], [80, 44], [79, 40]], "龟兹城", "龟兹国时期")
    ]
  },
  {
    id: "dali",
    start: 937,
    end: 1254,
    features: [
      feature("Dali Kingdom", "大理国", [[97, 22], [102, 21], [105, 23], [105, 27], [101, 29], [98, 27], [97, 22]], "大理", "大理国时期")
    ]
  },
  {
    id: "dongdan",
    start: 926,
    end: 982,
    features: [
      feature("Dongdan Kingdom", "东丹国", [[120, 40], [128, 40], [133, 43], [131, 47], [124, 47], [120, 44], [120, 40]], "东平府", "东丹国时期")
    ]
  },
  {
    id: "karakhanid",
    start: 840,
    end: 1212,
    features: [
      feature("Kara-Khanid Khanate", "喀喇汗国", [[68, 37], [78, 36], [86, 39], [86, 45], [78, 47], [70, 44], [68, 37]], "八剌沙衮、喀什噶尔", "喀喇汗国时期")
    ]
  },
  {
    id: "western-liao",
    start: 1124,
    end: 1218,
    features: [
      feature("Western Liao", "西辽", [[63, 38], [75, 36], [87, 39], [88, 46], [79, 50], [68, 48], [63, 38]], "虎思斡耳朵", "西辽时期")
    ]
  }
];

const regionalLayerIds = new Set([
  "former-shu", "wu-ten-kingdoms", "wuyue", "min-kingdom", "southern-han", "jingnan",
  "later-shu", "southern-tang", "northern-han",
  "tuyuhun", "dai-northern-frontier", "sixteen-kingdoms-west", "gao-chang", "tibetan-empire",
  "nanzhao", "uyghur-khaganate", "balhae", "khotan", "kucha", "dali", "dongdan",
  "karakhanid", "western-liao"
]);

const polityRenderPriority = new Map([
  ["Zhou Royal House", 3], ["State of Wei Spring Autumn", 3], ["State of Zheng", 3], ["State of Han", 4],
  ["State of Jin", 1], ["State of Chu", 1],
  ["Western Qin", 3], ["Southern Liang", 5], ["Tuyuhun", 4], ["Tibetan Empire", 2],
  ["Kingdom of Khotan", 4], ["Kingdom of Kucha", 4], ["Kara-Khanid Khanate", 3], ["Western Liao", 2],
  ["Dongdan Kingdom", 3], ["Balhae", 2],
  ["Jingnan", 3], ["Wu Kingdom Ten Kingdoms", 2], ["Southern Tang", 2],
  ["Western Xia", 3], ["Mongol Empire", 2],
  ["Southern Song", 3], ["Yuan Dynasty", 2], ["Ming Dynasty", 3]
]);

export function chinaPolityLayerForYear(year) {
  const features = layers
    .filter((layer) => year >= layer.start && year <= layer.end)
    .flatMap((layer) => layer.features.map((item) => ({
      ...item,
      properties: {
        ...item.properties,
        SOURCE_LAYER_ID: layer.id,
        OVERLAP_ROLE: regionalLayerIds.has(layer.id) ? "regional-polity" : "primary-framework",
        POLITICAL_PRIORITY: polityRenderPriority.get(item.properties.NAME) || (regionalLayerIds.has(layer.id) ? 2 : 1),
        OBJECT_TYPE: item.properties.NAME === "Sixteen Kingdoms" ? "历史背景范围" : "政权"
      }
    })))
    .filter((item) => {
      const profile = resolvePolityProfile(item.properties.NAME, year);
      return !profile.covered || profile.existing;
    });
  if (!features.length) return null;
  return {
    id: features.map((item) => item.properties.NAME).sort().join("+"),
    features
  };
}

export function chinaPolityFeaturesForYear(year) {
  const layer = chinaPolityLayerForYear(year);
  return layer ? layer.features.map((item) => structuredClone(item)) : [];
}
