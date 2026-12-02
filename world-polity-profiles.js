// Curated first-pass profiles. Unknown or date-conflicting map labels stay explicit instead of being inferred.
const profiles = {
  "Western Zhou": profile("西周", -1046, -771, "镐京、成周", [], [
    phase(-1046, -771, "西周", "镐京、成周", "约公元前1046年至前771年")
  ]),
  "Zhou Royal House": profile("周王室", -1046, -256, "镐京、洛邑", [], [
    phase(-1046, -771, "西周", "镐京、成周", "约公元前1046年至前771年"),
    phase(-770, -256, "东周王室", "洛邑", "公元前770年至前256年")
  ]),
  "State of Qin": profile("秦国", -770, -221, "雍城、咸阳", []),
  "Qin Dynasty": profile("秦朝", -221, -206, "咸阳", [
    leader(-221, -210, "秦始皇嬴政", "皇帝"),
    leader(-210, -207, "秦二世胡亥", "皇帝"),
    leader(-207, -206, "子婴", "秦王")
  ]),
  "State of Jin": profile("晋国", -1033, -453, "绛、曲沃、新田", []),
  "State of Qi": profile("齐国", -1046, -221, "临淄", []),
  "State of Yan": profile("燕国", -1046, -222, "蓟", []),
  "State of Chu": profile("楚国", -1030, -223, "郢、陈、寿春", []),
  "State of Zheng": profile("郑国", -806, -375, "新郑", []),
  "State of Wei Spring Autumn": profile("卫国", -1040, -209, "朝歌、帝丘、濮阳一带", []),
  "State of Song": profile("宋国", -1046, -286, "商丘", []),
  "State of Lu": profile("鲁国", -1046, -256, "曲阜", []),
  "State of Wu": profile("吴国", -585, -473, "吴都", []),
  "State of Yue": profile("越国", -520, -334, "会稽", []),
  "State of Han": profile("韩国", -403, -230, "新郑", []),
  "State of Wei Warring States": profile("魏国", -403, -225, "安邑、大梁", []),
  "State of Zhao": profile("赵国", -403, -222, "邯郸", []),
  "Western Han": profile("西汉", -202, 8, "长安", [
    leader(-202, -195, "汉高祖刘邦", "皇帝"),
    leader(-141, -87, "汉武帝刘彻", "皇帝")
  ]),
  "Eastern Han": profile("东汉", 25, 220, "洛阳", [
    leader(25, 57, "汉光武帝刘秀", "皇帝")
  ]),
  "Western Jin": profile("西晋", 266, 316, "洛阳", [
    leader(266, 290, "晋武帝司马炎", "皇帝")
  ]),
  "Eastern Jin": profile("东晋", 317, 420, "建康", [
    leader(317, 323, "晋元帝司马睿", "皇帝")
  ]),
  "Sui Dynasty": profile("隋朝", 581, 618, "大兴城", [
    leader(581, 604, "隋文帝杨坚", "皇帝"),
    leader(604, 618, "隋炀帝杨广", "皇帝")
  ]),
  "Tang Dynasty": profile("唐朝", 618, 907, "长安", [
    leader(618, 626, "唐高祖李渊", "皇帝"),
    leader(626, 649, "唐太宗李世民", "皇帝"),
    leader(712, 756, "唐玄宗李隆基", "皇帝")
  ]),
  "Northern Song": profile("北宋", 960, 1127, "开封", [
    leader(960, 976, "宋太祖赵匡胤", "皇帝"),
    leader(1067, 1085, "宋神宗赵顼", "皇帝")
  ]),
  "Southern Song": profile("南宋", 1127, 1279, "临安", [
    leader(1127, 1162, "宋高宗赵构", "皇帝")
  ]),
  "Liao Dynasty": profile("辽朝", 907, 1125, "上京临潢府", [
    leader(907, 926, "辽太祖耶律阿保机", "皇帝")
  ]),
  "Western Xia": profile("西夏", 1038, 1227, "兴庆府", []),
  "Jurchen Jin": profile("金朝", 1115, 1234, "上京、中都、开封", [
    leader(1115, 1123, "金太祖完颜阿骨打", "皇帝")
  ]),
  "Yuan Dynasty": profile("元朝", 1271, 1368, "大都", [
    leader(1271, 1294, "元世祖忽必烈", "皇帝")
  ]),
  "Ming Dynasty": profile("明朝", 1368, 1644, "南京、北京", [
    leader(1368, 1398, "明太祖朱元璋", "皇帝"),
    leader(1402, 1424, "明成祖朱棣", "皇帝")
  ]),
  "Qing Dynasty": profile("清朝", 1636, 1912, "北京", [
    leader(1661, 1722, "康熙帝玄烨", "皇帝"),
    leader(1735, 1796, "乾隆帝弘历", "皇帝")
  ]),
  "Republic of China": profile("中华民国", 1912, 1949, "南京", []),
  "People's Republic of China": profile("中华人民共和国", 1949, 2100, "北京", []),
  "Xi Chu": profile("西楚", -206, -202, "彭城", [leader(-206, -202, "项羽", "西楚霸王")]),
  "Xin Dynasty": profile("新朝", 8, 23, "长安", [leader(8, 23, "王莽", "皇帝")]),
  "Gengshi Han": profile("玄汉", 23, 25, "长安、洛阳", [leader(23, 25, "刘玄", "更始帝")]),
  "Cao Wei": profile("曹魏", 220, 265, "洛阳", [leader(220, 226, "魏文帝曹丕", "皇帝"), leader(226, 239, "魏明帝曹叡", "皇帝")]),
  "Shu Han": profile("蜀汉", 221, 263, "成都", [leader(221, 223, "汉昭烈帝刘备", "皇帝"), leader(223, 263, "刘禅", "皇帝")]),
  "Eastern Wu": profile("孙吴", 222, 280, "建业", [leader(229, 252, "吴大帝孙权", "皇帝")]),
  "Liu Song": profile("刘宋", 420, 479, "建康", []),
  "Southern Qi": profile("南齐", 479, 502, "建康", []),
  "Liang Dynasty": profile("梁朝", 502, 557, "建康", []),
  "Chen Dynasty": profile("陈朝", 557, 589, "建康", []),
  "Northern Wei": profile("北魏", 386, 534, "平城、洛阳", []),
  "Eastern Wei": profile("东魏", 534, 550, "邺城", []),
  "Western Wei": profile("西魏", 535, 556, "长安", []),
  "Northern Qi": profile("北齐", 550, 577, "邺城", []),
  "Northern Zhou": profile("北周", 557, 581, "长安", []),
  "Later Liang": profile("后梁", 907, 923, "开封", []),
  "Later Tang": profile("后唐", 923, 936, "洛阳", []),
  "Later Jin": profile("后晋", 936, 947, "开封", []),
  "Later Han": profile("后汉", 947, 950, "开封", []),
  "Later Zhou": profile("后周", 951, 960, "开封", []),
  "Wu Kingdom Ten Kingdoms": profile("吴国", 902, 937, "广陵", []),
  "Wu Yue": profile("吴越", 907, 978, "杭州", []),
  "Southern Tang": profile("南唐", 937, 975, "金陵", []),
  "Min Kingdom": profile("闽国", 909, 945, "长乐", []),
  "Southern Han": profile("南汉", 917, 971, "广州", []),
  "Former Shu": profile("前蜀", 907, 925, "成都", []),
  "Later Shu": profile("后蜀", 934, 965, "成都", []),
  "Jingnan": profile("荆南", 924, 963, "江陵", []),
  "Northern Han": profile("北汉", 951, 979, "太原", []),
  "Jin Dynasty Jurchen": profile("金朝", 1115, 1234, "上京、中都、开封", []),
  "Jin Empire Jurchen": profile("金朝", 1115, 1234, "上京、中都、开封", []),
  "Tuyuhun": profile("吐谷浑", 313, 663, "伏俟城", []),
  "Dai State": profile("代国", 315, 376, "盛乐", []),
  "Western Qin": profile("西秦", 385, 431, "金城、苑川", []),
  "Southern Liang": profile("南凉", 397, 414, "乐都", []),
  "Gaochang Kingdom": profile("高昌国", 460, 640, "高昌城", []),
  "Nanzhao Kingdom": profile("南诏", 738, 902, "太和城", []),
  "Uyghur Khaganate": profile("回鹘汗国", 744, 840, "斡耳朵八里", []),
  "Balhae": profile("渤海国", 698, 926, "上京龙泉府", []),
  "Dongdan Kingdom": profile("东丹国", 926, 982, "东平府", []),
  "Kingdom of Khotan": profile("于阗国", -232, 1006, "于阗城", []),
  "Kingdom of Kucha": profile("龟兹国", -176, 1001, "龟兹城", []),
  "Dali Kingdom": profile("大理国", 937, 1254, "大理", []),
  "Kara-Khanid Khanate": profile("喀喇汗国", 840, 1212, "八剌沙衮、喀什噶尔", []),
  "Western Liao": profile("西辽", 1124, 1218, "虎思斡耳朵", []),
  "Ancient Egypt": profile("古埃及", -3100, 639, "孟斐斯、底比斯等", []),
  "Sumer": profile("苏美尔城邦", -3300, -1900, "乌鲁克、乌尔等", []),
  "Akkadian Empire": profile("阿卡德帝国", -2334, -2192, "阿卡德", []),
  "Ur III": profile("乌尔第三王朝", -2112, -2004, "乌尔", []),
  "Old Babylonian Empire": profile("古巴比伦王国", -1894, -1595, "巴比伦", []),
  "Hittite Empire": profile("赫梯帝国", -1650, -1190, "哈图沙", []),
  "Neo-Assyrian Empire": profile("新亚述帝国", -934, -609, "尼姆鲁德、尼尼微", []),
  "Neo-Babylonian Empire": profile("新巴比伦王国", -626, -539, "巴比伦", []),
  "Median Empire": profile("米底王国", -678, -550, "埃克巴坦那", []),
  "Rashidun Caliphate": profile("正统哈里发时期", 632, 661, "麦地那、库法", []),
  "Samanid Empire": profile("萨曼王朝", 874, 999, "布哈拉", []),
  "Ghaznavid Empire": profile("伽色尼王朝", 962, 1186, "伽色尼、拉合尔", []),
  "Seljuk Empire": profile("塞尔柱帝国", 1037, 1194, "伊斯法罕", []),
  "Timurid Empire": profile("帖木儿帝国", 1370, 1507, "撒马尔罕", []),
  "Afsharid Dynasty": profile("阿夫沙尔王朝", 1736, 1803, "马什哈德", []),
  "Qajar Iran": profile("恺加王朝", 1779, 1925, "德黑兰", []),
  "Pahlavi Iran": profile("巴列维王朝", 1925, 1979, "德黑兰", []),
  "Mycenaean Greece": profile("迈锡尼文明", -1600, -1100, "迈锡尼、皮洛斯等", []),
  "Kingdom of Macedon": profile("马其顿王国", -800, -146, "佩拉", []),
  "Frankish Kingdom": profile("法兰克王国", 481, 843, "巴黎、亚琛等", []),
  "West Francia": profile("西法兰克王国", 843, 987, "巴黎", []),
  "East Francia": profile("东法兰克王国", 843, 962, "雷根斯堡等", []),
  "Holy Roman Empire": profile("神圣罗马帝国", 962, 1806, "多中心政体", []),
  "Kievan Rus": profile("基辅罗斯", 882, 1240, "基辅", []),
  "Harappan Civilization": profile("哈拉帕文明", -2500, -1750, "哈拉帕、摩亨佐-达罗", []),
  "Vedic Civilization": profile("吠陀文明", -1500, -500, "恒河流域及西北部", []),
  "Magadha": profile("摩揭陀王国", -600, -200, "王舍城、华氏城", []),
  "Indo-Scythian Kingdom": profile("印度-斯基泰王国", -150, 400, "印度西北部多中心", []),
  "Hephthalite Empire": profile("嚈哒帝国", 400, 565, "巴克特里亚及中亚多中心", []),
  "Chola Empire": profile("朱罗王朝", -300, 1279, "坦贾武尔、恒河孔达朱罗补罗", []),
  "Kush": profile("库施王国", -1070, 350, "那帕塔、麦罗埃", []),
  "Aksumite Empire": profile("阿克苏姆帝国", -150, 960, "阿克苏姆", []),
  "Teotihuacan": profile("特奥蒂瓦坎文明", -100, 750, "特奥蒂瓦坎", []),
  "Maya Civilization": profile("玛雅文明", -2000, 1697, "多城邦文明", []),
  "Zhoa": profile("周王朝", -1046, -256, "镐京、成周、洛邑", [], [
    phase(-1046, -771, "西周", "镐京、成周", "约公元前1046年至前771年"),
    phase(-770, -256, "东周", "洛邑", "公元前770年至前256年")
  ]),
  "Zhou states": profile("东周诸侯国", -770, -256, "洛邑（周王室）及诸侯都城", []),
  "Zhow states": profile("东周诸侯国", -770, -256, "洛邑（周王室）及诸侯都城", []),
  "Wu": profile("吴国", -585, -473, "吴都（今苏州一带）", []),
  "Yue": profile("越国", -520, -334, "会稽", []),
  "Qin": profile("秦国", -770, -206, "雍城、咸阳", [
    leader(-221, -210, "秦始皇嬴政", "皇帝"),
    leader(-210, -207, "秦二世胡亥", "皇帝"),
    leader(-207, -206, "子婴", "秦王")
  ], [
    phase(-770, -222, "秦国", "雍城（后迁咸阳）", "约公元前770年至前221年"),
    phase(-221, -206, "秦朝", "咸阳", "公元前221年至前206年")
  ]),
  "Min-Yue": profile("闽越", -202, -110, "东冶", []),
  "Nan-Yue": profile("南越国", -204, -111, "番禺", []),
  "Xiongnu": profile("匈奴", -209, 91, "单于庭（龙城等）", []),
  "Donghu tribes": profile("东胡部族", -700, -150, "部族联盟，无固定都城", []),
  "Gojoseon": profile("古朝鲜", -400, -108, "王险城（传统说法）", []),
  "Han Empire": profile("西汉", -202, 8, "长安", [
    leader(-202, -195, "汉高祖刘邦", "皇帝"),
    leader(-195, -188, "汉惠帝刘盈", "皇帝"),
    leader(-180, -157, "汉文帝刘恒", "皇帝"),
    leader(-157, -141, "汉景帝刘启", "皇帝"),
    leader(-141, -87, "汉武帝刘彻", "皇帝"),
    leader(-87, -74, "汉昭帝刘弗陵", "皇帝"),
    leader(-74, -49, "汉宣帝刘询", "皇帝"),
    leader(-49, -33, "汉元帝刘奭", "皇帝"),
    leader(-33, -7, "汉成帝刘骜", "皇帝"),
    leader(-7, 1, "汉哀帝刘欣", "皇帝"),
    leader(1, 6, "汉平帝刘衎", "皇帝")
  ]),
  "Han": profile("汉朝", -202, 220, "长安、洛阳", [
    leader(-7, 1, "汉哀帝刘欣", "皇帝", "西汉"),
    leader(25, 57, "汉光武帝刘秀", "皇帝"),
    leader(57, 75, "汉明帝刘庄", "皇帝"),
    leader(75, 88, "汉章帝刘炟", "皇帝"),
    leader(88, 106, "汉和帝刘肇", "皇帝"),
    leader(106, 125, "汉安帝刘祜", "皇帝"),
    leader(125, 144, "汉顺帝刘保", "皇帝"),
    leader(146, 168, "汉桓帝刘志", "皇帝"),
    leader(168, 189, "汉灵帝刘宏", "皇帝"),
    leader(189, 220, "汉献帝刘协", "皇帝")
  ], [
    phase(-202, 8, "西汉", "长安", "公元前202年至公元8年"),
    phase(25, 220, "东汉", "洛阳", "公元25年至220年")
  ]),
  "Jin": profile("晋朝", 266, 420, "洛阳、建康", [], [
    phase(266, 316, "西晋", "洛阳", "266年至316年"),
    phase(317, 420, "东晋", "建康", "317年至420年")
  ]),
  "Jin Empire": profile("晋朝", 266, 420, "洛阳、建康", []),
  "Han Zhao": profile("汉赵", 304, 329, "平阳、长安", []),
  "Sixteen Kingdoms": profile("十六国诸政权", 304, 439, "多中心政权并立", []),
  "Northern Liang": profile("北凉", 397, 439, "张掖、姑臧", []),
  "Toba Wei": profile("北魏", 386, 534, "平城、洛阳", []),
  "Post-Ming Warlords": profile("明清鼎革时期地方政权", 1644, 1683, "多中心政权并立", []),
  "Chinese Warlords": profile("民国军阀割据地区", 1916, 1928, "北平、南京及各地军政中心", []),
  "Chinese warlords": profile("民国地方军事势力", 1916, 1938, "南京及各地军政中心", []),
  "China": profile("中国", 1945, null, "南京（1945—1949）、北京（1949年至今）", [
    leader(1945, 1949, "蒋中正", "国民政府主席"),
    leader(1949, 1976, "毛泽东", "国家领导人")
  ], [
    phase(1945, 1948, "中华民国", "南京", "1945年至1949年"),
    phase(1949, null, "中华人民共和国", "北京", "1949年至今")
  ]),
  "Sui Empire": profile("隋朝", 581, 618, "大兴城（长安）", [
    leader(581, 604, "隋文帝杨坚", "皇帝"),
    leader(604, 618, "隋炀帝杨广", "皇帝")
  ]),
  "Tang Empire": profile("唐朝", 618, 907, "长安", [
    leader(618, 626, "唐高祖李渊", "皇帝"),
    leader(626, 649, "唐太宗李世民", "皇帝"),
    leader(649, 683, "唐高宗李治", "皇帝"),
    leader(683, 684, "唐中宗李显", "皇帝"),
    leader(684, 690, "唐睿宗李旦", "皇帝"),
    leader(690, 705, "武则天", "皇帝", "武周"),
    leader(705, 710, "唐中宗李显", "皇帝"),
    leader(710, 712, "唐睿宗李旦", "皇帝"),
    leader(712, 756, "唐玄宗李隆基", "皇帝"),
    leader(756, 762, "唐肃宗李亨", "皇帝"),
    leader(762, 779, "唐代宗李豫", "皇帝"),
    leader(779, 805, "唐德宗李适", "皇帝"),
    leader(805, 820, "唐宪宗李纯", "皇帝"),
    leader(820, 840, "唐文宗李昂", "皇帝"),
    leader(840, 846, "唐武宗李炎", "皇帝"),
    leader(846, 859, "唐宣宗李忱", "皇帝"),
    leader(859, 873, "唐懿宗李漼", "皇帝"),
    leader(873, 888, "唐僖宗李儇", "皇帝"),
    leader(888, 904, "唐昭宗李晔", "皇帝"),
    leader(904, 907, "唐哀帝李柷", "皇帝")
  ], [
    phase(690, 705, "武周", "神都洛阳", "公元 690 年至 705 年")
  ]),
  "Tufan Empire": profile("吐蕃", 629, 842, "逻些（拉萨）", [
    leader(676, 704, "赤都松赞", "赞普")
  ]),
  "Tibetan Empire": profile("吐蕃", 629, 842, "逻些（拉萨）", []),
  "Nan Chao": profile("南诏", 738, 902, "太和城", [
    leader(779, 808, "异牟寻", "国王")
  ]),
  "Hindu kingdoms": profile("印度教诸王国", 320, 1200, "多个区域中心", [], [
    phase(320, 550, "笈多及后笈多时期诸王国", "华氏城及诸区域中心", "约公元 320 年至 550 年"),
    phase(550, 1200, "印度教诸王国", "多个区域中心", "约公元 550 年至 1200 年")
  ]),
  "Rashtrakuta state": profile("罗湿陀罗拘陀王朝", 753, 982, "曼亚凯塔", [
    leader(753, 756, "丹蒂杜尔迦", "国王"),
    leader(756, 773, "黑天一世", "国王"),
    leader(773, 793, "瞿频罗阇", "国王")
  ]),
  "Parhae": profile("渤海国", 698, 926, "上京龙泉府", [
    leader(794, 809, "康王大嵩璘", "国王")
  ]),
  "Song Empire": profile("宋朝", 960, 1279, "东京开封府", [
    leader(960, 976, "宋太祖赵匡胤", "皇帝"),
    leader(976, 997, "宋太宗赵炅", "皇帝"),
    leader(997, 1022, "宋真宗赵恒", "皇帝"),
    leader(1022, 1063, "宋仁宗赵祯", "皇帝"),
    leader(1063, 1067, "宋英宗赵曙", "皇帝"),
    leader(1067, 1085, "宋神宗赵顼", "皇帝"),
    leader(1085, 1100, "宋哲宗赵煦", "皇帝"),
    leader(1100, 1126, "宋徽宗赵佶", "皇帝"),
    leader(1126, 1127, "宋钦宗赵桓", "皇帝"),
    leader(1127, 1162, "宋高宗赵构", "皇帝"),
    leader(1162, 1189, "宋孝宗赵昚", "皇帝"),
    leader(1189, 1194, "宋光宗赵惇", "皇帝"),
    leader(1194, 1224, "宋宁宗赵扩", "皇帝"),
    leader(1224, 1264, "宋理宗赵昀", "皇帝"),
    leader(1264, 1274, "宋度宗赵禥", "皇帝"),
    leader(1274, 1276, "宋恭帝赵㬎", "皇帝"),
    leader(1276, 1278, "宋端宗赵昰", "皇帝"),
    leader(1278, 1279, "宋少帝赵昺", "皇帝")
  ], [phase(1128, 1279, "南宋", "临安", "公元 1127 年至 1279 年")]),
  "Liao": profile("辽朝", 907, 1125, "上京临潢府", [
    leader(907, 926, "辽太祖耶律阿保机", "皇帝"),
    leader(926, 947, "辽太宗耶律德光", "皇帝"),
    leader(947, 951, "辽世宗耶律阮", "皇帝"),
    leader(951, 969, "辽穆宗耶律璟", "皇帝"),
    leader(969, 982, "辽景宗耶律贤", "皇帝"),
    leader(982, 1031, "辽圣宗耶律隆绪", "皇帝"),
    leader(1031, 1055, "辽兴宗耶律宗真", "皇帝"),
    leader(1055, 1101, "辽道宗耶律洪基", "皇帝"),
    leader(1101, 1125, "辽天祚帝耶律延禧", "皇帝")
  ]),
  "Xixia": profile("西夏", 1038, 1227, "兴庆府", [
    leader(1038, 1048, "夏景宗李元昊", "皇帝"),
    leader(1048, 1067, "夏毅宗李谅祚", "皇帝"),
    leader(1067, 1086, "夏惠宗李秉常", "皇帝"),
    leader(1086, 1139, "夏崇宗李乾顺", "皇帝"),
    leader(1139, 1193, "夏仁宗李仁孝", "皇帝"),
    leader(1193, 1206, "夏桓宗李纯佑", "皇帝"),
    leader(1206, 1211, "夏襄宗李安全", "皇帝"),
    leader(1211, 1223, "夏神宗李遵顼", "皇帝"),
    leader(1223, 1226, "夏献宗李德旺", "皇帝"),
    leader(1226, 1227, "夏末帝李睍", "皇帝")
  ]),
  "Mongol Empire": profile("蒙古帝国", 1206, 1294, "哈拉和林", [
    leader(1206, 1227, "成吉思汗铁木真", "大汗"),
    leader(1229, 1241, "窝阔台", "大汗"),
    leader(1246, 1248, "贵由", "大汗"),
    leader(1251, 1259, "蒙哥", "大汗"),
    leader(1260, 1294, "忽必烈", "大汗")
  ]),
  "Yuan Empire": profile("元朝", 1271, 1368, "大都", [
    leader(1271, 1294, "元世祖忽必烈", "皇帝"),
    leader(1294, 1307, "元成宗铁穆耳", "皇帝"),
    leader(1307, 1311, "元武宗海山", "皇帝"),
    leader(1311, 1320, "元仁宗爱育黎拔力八达", "皇帝"),
    leader(1320, 1323, "元英宗硕德八剌", "皇帝"),
    leader(1323, 1328, "元泰定帝也孙铁木儿", "皇帝"),
    leader(1333, 1368, "元顺帝妥懽帖睦尔", "皇帝")
  ]),
  "Ming Empire": mingProfile(),
  "Ming Chinese Empire": mingProfile(),
  "Qing Empire": qingProfile(),
  "Manchu Empire": qingProfile(),
  "Korea": profile("高丽", 918, 1392, "开京", [
    leader(997, 1009, "高丽穆宗王讼", "国王"),
    leader(1213, 1259, "高丽高宗王皞", "国王"),
    leader(1308, 1313, "高丽忠宣王王璋", "国王")
  ]),
  "Japan": profile("日本", 794, 1185, "平安京", [
    leader(781, 806, "桓武天皇", "天皇"),
    leader(986, 1011, "一条天皇", "天皇")
  ], [phase(794, 1185, "日本（平安时代）", "平安京", "公元 794 年至 1185 年（平安时代）")]),
  "Byzantine Empire": profile("拜占庭帝国", 330, 1453, "君士坦丁堡", [
    leader(685, 695, "查士丁尼二世", "皇帝"),
    leader(705, 711, "查士丁尼二世", "皇帝"),
    leader(741, 775, "君士坦丁五世", "皇帝"),
    leader(797, 802, "伊琳娜", "皇帝"),
    leader(976, 1025, "巴西尔二世", "皇帝"),
    leader(1195, 1203, "阿莱克修斯三世", "皇帝"),
    leader(1391, 1425, "曼努埃尔二世", "皇帝")
  ]),
  "Umayyad Caliphate": profile("倭马亚哈里发国", 661, 750, "大马士革", [
    leader(685, 705, "阿卜杜勒·马立克", "哈里发"),
    leader(705, 715, "瓦利德一世", "哈里发")
  ]),
  "Abbasid Caliphate": profile("阿拔斯哈里发国", 750, 1258, "巴格达", [
    leader(754, 775, "曼苏尔", "哈里发"),
    leader(786, 809, "哈伦·拉希德", "哈里发"),
    leader(813, 833, "马蒙", "哈里发"),
    leader(908, 932, "穆克台迪尔", "哈里发"),
    leader(1180, 1225, "纳赛尔", "哈里发")
  ]),
  "Fatimid Caliphate": profile("法蒂玛哈里发国", 909, 1171, "开罗", [
    leader(975, 996, "阿齐兹", "哈里发"),
    leader(996, 1021, "哈基姆", "哈里发"),
    leader(1036, 1094, "穆斯坦绥尔", "哈里发")
  ]),
  "Sasanian Empire": profile("萨珊帝国", 224, 651, "泰西封", [
    leader(590, 628, "霍斯劳二世", "万王之王")
  ]),
  "Ottoman Empire": profile("奥斯曼帝国", 1299, 1922, "伊斯坦布尔", [
    leader(1389, 1402, "巴耶济德一世", "苏丹"),
    leader(1451, 1481, "穆罕默德二世", "苏丹"),
    leader(1481, 1512, "巴耶济德二世", "苏丹"),
    leader(1520, 1566, "苏莱曼一世", "苏丹"),
    leader(1595, 1603, "穆罕默德三世", "苏丹"),
    leader(1648, 1687, "穆罕默德四世", "苏丹"),
    leader(1789, 1807, "塞利姆三世", "苏丹"),
    leader(1909, 1918, "穆罕默德五世", "苏丹"),
    leader(1918, 1922, "穆罕默德六世", "苏丹")
  ], [
    phase(1326, 1365, "奥斯曼帝国", "布尔萨", "公元 1299 年至 1922 年"),
    phase(1365, 1453, "奥斯曼帝国", "埃迪尔内", "公元 1299 年至 1922 年"),
    phase(1453, 1922, "奥斯曼帝国", "君士坦丁堡（后称伊斯坦布尔）", "公元 1299 年至 1922 年")
  ]),
  "Mughal Empire": profile("莫卧儿帝国", 1526, 1857, "阿格拉", [
    leader(1556, 1605, "阿克巴", "皇帝"),
    leader(1628, 1658, "沙贾汗", "皇帝"),
    leader(1658, 1707, "奥朗则布", "皇帝"),
    leader(1760, 1806, "沙阿·阿拉姆二世", "皇帝")
  ]),
  "Russian Empire": profile("俄罗斯帝国", 1721, 1917, "圣彼得堡", [
    leader(1894, 1917, "尼古拉二世", "皇帝")
  ], [phase(1914, 1917, "俄罗斯帝国", "彼得格勒", "公元 1721 年至 1917 年")]),
  "German Empire": profile("德意志帝国", 1871, 1918, "柏林", [leader(1888, 1918, "威廉二世", "皇帝")]),
  "Austro-Hungarian Empire": profile("奥匈帝国", 1867, 1918, "维也纳 / 布达佩斯", [leader(1867, 1916, "弗朗茨·约瑟夫一世", "皇帝兼国王")]),
  "Empire of Japan": profile("大日本帝国", 1868, 1947, "东京", [
    leader(1868, 1912, "明治天皇", "天皇"),
    leader(1912, 1926, "大正天皇", "天皇"),
    leader(1926, 1947, "昭和天皇", "天皇")
  ]),
  "United States": profile("美国", 1776, null, "华盛顿哥伦比亚特区", [
    leader(1913, 1921, "伍德罗·威尔逊", "总统"),
    leader(1933, 1945, "富兰克林·德拉诺·罗斯福", "总统"),
    leader(1945, 1953, "哈里·S·杜鲁门", "总统")
  ]),
  "USSR": profile("苏联", 1922, 1991, "莫斯科", [leader(1924, 1953, "约瑟夫·斯大林", "最高领导人")]),
  "Chinese warlords": profile("中国军阀割据区", 1912, 1928, "无统一首都", [leader(1912, 1928, "各地军阀", "地方军事统治者")]),

  // Ancient Mediterranean, Nile valley, West Asia and South Asia
  "Achaemenid Empire": profile("阿契美尼德波斯帝国", -550, -330, "波斯波利斯", [leader(-486, -465, "薛西斯一世", "万王之王")]),
  "Carthaginian Empire": profile("迦太基共和国", -650, -146, "迦太基城", []),
  "Carthage": profile("迦太基共和国", -650, -146, "迦太基城", []),
  "Roman Republic": profile("罗马共和国", -509, -27, "罗马", []),
  "Rome": profile("罗马共和国", -509, -27, "罗马", []),
  "Roman Empire": profile("罗马帝国", -27, 476, "罗马", [leader(-27, 14, "奥古斯都", "元首"), leader(54, 68, "尼禄", "元首"), leader(98, 117, "图拉真", "皇帝")]),
  "Ptolemaic Kingdom": profile("托勒密埃及", -305, -30, "亚历山大港", [leader(-80, -51, "托勒密十二世", "国王"), leader(-51, -30, "克娄巴特拉七世", "女王")]),
  "Seleucid Kingdom": profile("塞琉古帝国", -312, -63, "安条克", []),
  "Parthia": profile("帕提亚帝国", -247, 224, "泰西封", []),
  "Parthian Empire": profile("帕提亚帝国", -247, 224, "泰西封", []),
  "Meroe": profile("库施王国（麦罗埃时期）", -760, 350, "麦罗埃", []),
  "Axum": profile("阿克苏姆王国", 100, 940, "阿克苏姆", []),
  "Numidia": profile("努米底亚王国", -202, -46, "喀耳忒", []),
  "Mauretania": profile("毛里塔尼亚王国", -300, 44, "凯撒里亚", []),
  "Nabatean Kingdom": profile("纳巴泰王国", -312, 106, "佩特拉", []),
  "Saba": profile("萨巴王国", -1000, 275, "马里卜", []),
  "Himyarite Kingdom": profile("希木叶尔王国", 110, 525, "扎法尔", []),
  "Mauryan Empire": profile("孔雀帝国", -322, -185, "华氏城", [leader(-322, -297, "旃陀罗笈多", "皇帝"), leader(-268, -232, "阿育王", "皇帝")]),
  "Gupta Empire": profile("笈多帝国", 320, 550, "华氏城", []),
  "Kushan Empire": profile("贵霜帝国", 30, 375, "富楼沙", []),
  "Satavahanihara": profile("萨塔瓦哈纳王朝", -100, 225, "波提斯塔那", []),
  "Greek city-states": profile("古希腊城邦", -800, -146, "雅典、斯巴达等多中心", []),
  "Macedon and Hellenic League": profile("马其顿及希腊同盟", -359, -146, "佩拉", []),
  "Kingdom of Antigonus": profile("安提柯王国", -306, -301, "安提柯尼亚", []),
  "Kingdom of Kassander": profile("卡山德王国", -305, -297, "佩拉", []),
  "Kingdom of Lysimachus": profile("吕西马科斯王国", -306, -281, "吕西马其亚", []),

  // Ancient East Asia and the Americas
  "Xiongnu": profile("匈奴帝国", -209, 93, "龙城及单于庭", []),
  "Koguryo": profile("高句丽", -37, 668, "国内城、平壤", []),
  "Paekche": profile("百济", -18, 660, "泗沘", []),
  "Silla": profile("新罗", -57, 935, "金城", [
    leader(692, 702, "孝昭王", "国王")
  ]),
  "Judea": profile("犹太地区", -140, 135, "耶路撒冷", []),
  "Teotihuacán": profile("特奥蒂瓦坎文明", 100, 550, "特奥蒂瓦坎", []),
  "Moche": profile("莫切文明", 100, 800, "莫切河谷", []),
  "Nazca": profile("纳斯卡文明", -100, 800, "纳斯卡河谷", []),
  "Monte Albán": profile("蒙特阿尔班萨波特克政权", -500, 800, "蒙特阿尔班", []),
  "Chavin": profile("查文文化", -900, -200, "查文德万塔尔", []),
  "Israel": profile("以色列国", 1948, null, "耶路撒冷（地位存在国际争议）", []),
  "Hejaz": profile("汉志王国", 1916, 1925, "麦加", []),
  "Hail": profile("杰贝勒沙马尔酋长国", 1836, 1921, "哈伊勒", []),
  "Emirate of Bin Shal'an": profile("鲁瓦拉部族势力范围", 1800, 1921, "游牧政治中心", []),
  "Olmec": profile("奥尔梅克文明", -1500, -400, "圣洛伦索、拉本塔", []),
  "Paracas": profile("帕拉卡斯文化", -800, 100, "帕拉卡斯半岛", []),

  // Late antiquity and early medieval polities
  "Eastern Roman Empire": profile("东罗马帝国", 330, 1453, "君士坦丁堡", []),
  "Western Roman Empire": profile("西罗马帝国", 395, 476, "拉文纳", []),
  "Persia": profile("萨珊波斯", 224, 651, "泰西封", []),
  "Empire of Ghana": profile("加纳帝国", 300, 1200, "库姆比萨利赫", []),
  "Hunnic Empire": profile("匈人帝国", 370, 469, "多瑙河流域游牧王庭", []),
  "Jin": profile("晋朝", 266, 420, "洛阳、建康", [], [
    phase(266, 316, "西晋", "洛阳", "266年至316年"),
    phase(317, 420, "东晋", "建康", "317年至420年")
  ]),
  "Ruanruan": profile("柔然汗国", 330, 555, "漠北游牧王庭", []),
  "Gaya": profile("伽倻", 42, 562, "金官伽倻", []),

  // Africa
  "Ghana": profile("加纳帝国", 300, 1200, "库姆比萨利赫", []),
  "Mali": profile("马里帝国", 1235, 1670, "尼亚尼", []),
  "Songhai": profile("桑海帝国", 1464, 1591, "加奥", []),
  "Kanem": profile("卡涅姆帝国", 700, 1380, "恩吉米", []),
  "Bornu-Kanem": profile("卡涅姆-博尔努帝国", 1380, 1893, "恩加扎尔加穆", []),
  "Great Zimbabwe": profile("大津巴布韦王国", 1100, 1450, "大津巴布韦", []),
  "Ethiopia": profile("埃塞俄比亚帝国", 1270, 1974, "贡德尔及巡回宫廷", []),
  "Benin": profile("贝宁王国", 1180, 1897, "贝宁城", []),
  "Oyo": profile("奥约帝国", 1300, 1896, "奥约伊莱", []),
  "Congo": profile("刚果王国", 1390, 1914, "姆班扎刚果", []),
  "Hausa States": profile("豪萨诸城邦", 1000, 1808, "卡诺等城市", []),
  "Luba": profile("卢巴王国", 1585, 1889, "姆维贝莱", []),
  "Lunda": profile("隆达王国", 1665, 1887, "穆孙巴", []),
  "Asante": profile("阿散蒂帝国", 1701, 1902, "库马西", []),
  "Dahomey": profile("达荷美王国", 1625, 1904, "阿波美", []),
  "Almohad Caliphate": profile("穆瓦希德哈里发国", 1121, 1269, "马拉喀什", []),
  "Hafsid Caliphate": profile("哈夫斯王朝", 1229, 1574, "突尼斯", []),
  "Mamluke Sultanate": profile("马穆鲁克苏丹国", 1250, 1517, "开罗", [
    leader(1500, 1500, "年内多次易主，需按月份核定", "苏丹", "", "在本年份内发生多次苏丹更替，资料卡不按整年强行指定单一统治者。")
  ]),
  "Makkura": profile("马库里亚王国", 550, 1365, "栋古拉", []),
  "Alwa": profile("阿洛迪亚王国", 580, 1504, "索巴", []),
  "Funj": profile("丰吉苏丹国", 1504, 1821, "森纳尔", []),
  "Darfur": profile("达尔富尔苏丹国", 1603, 1916, "法希尔", []),
  "Wadai": profile("瓦达伊苏丹国", 1635, 1912, "瓦拉及阿贝歇", []),
  "Mossi States": profile("莫西诸王国", 1100, 1896, "瓦加杜古等城市", []),
  "Expansionist Kingdom of Merina": profile("梅里纳王国", 1787, 1897, "塔那那利佛", []),

  // Asia
  "Khmer Empire": profile("高棉帝国", 802, 1431, "吴哥", []),
  "Ayutthaya": profile("阿瑜陀耶王国", 1351, 1767, "阿瑜陀耶", []),
  "Sukhothai": profile("素可泰王国", 1238, 1438, "素可泰", []),
  "Srivijaya Empire": profile("室利佛逝帝国", 650, 1377, "巨港", []),
  "Bagan": profile("蒲甘王国", 849, 1297, "蒲甘", []),
  "Pagan": profile("蒲甘王国", 849, 1297, "蒲甘", []),
  "Sultanate of Delhi": profile("德里苏丹国", 1206, 1526, "德里", []),
  "Vijayanagara": profile("毗奢耶那伽罗帝国", 1336, 1646, "亨比", []),
  "Bengal": profile("孟加拉苏丹国", 1352, 1576, "高尔", []),
  "Champa": profile("占城", 192, 1832, "多处王都，需按年代复核", [], [
    phase(192, 1000, "占城", "多处王都，需按阶段复核", "公元 192 年至 1832 年")
  ]),
  "Goryeo": profile("高丽", 918, 1392, "开京", []),
  "Đại Việt": profile("大越", 968, 1804, "升龙", []),
  "Timurid Empire": profile("帖木儿帝国", 1370, 1507, "撒马尔罕", []),
  "Safavid Empire": profile("萨法维帝国", 1501, 1736, "大不里士", [
    leader(1642, 1666, "阿拔斯二世", "沙阿")
  ], [
    phase(1501, 1548, "萨法维帝国", "大不里士", "公元 1501 年至 1736 年"),
    phase(1548, 1598, "萨法维帝国", "加兹温", "公元 1501 年至 1736 年"),
    phase(1598, 1736, "萨法维帝国", "伊斯法罕", "公元 1501 年至 1736 年")
  ]),
  "Malacca": profile("马六甲苏丹国", 1400, 1511, "马六甲", []),
  "Lan Na": profile("兰纳王国", 1292, 1775, "清迈", []),
  "Laos": profile("澜沧王国", 1353, 1707, "琅勃拉邦", []),
  "Orissa": profile("奥里萨的伽阇波提王朝", 1434, 1541, "卡塔克", []),
  "Kara Khitai Khaganate": profile("西辽", 1124, 1218, "虎思斡耳朵", []),
  "Kwarizm-Shah": profile("花剌子模沙朝", 1077, 1231, "玉龙杰赤", []),
  "Chagatai Khanate": profile("察合台汗国", 1225, 1687, "阿力麻里", []),
  "Golden Horde": profile("金帐汗国", 1242, 1502, "萨莱", []),
  "Crimean Khanate": profile("克里米亚汗国", 1441, 1783, "巴赫奇萨赖", []),

  // Americas
  "Tiahuanaco Empire": profile("蒂亚瓦纳科文明", 500, 1000, "蒂亚瓦纳科", []),
  "Huari Empire": profile("瓦里帝国", 600, 1000, "瓦里", []),
  "Maya city-states": profile("玛雅城邦", 250, 1697, "多座城邦中心", []),
  "Chimú Empire": profile("奇穆王国", 900, 1470, "昌昌城", []),
  "Inca Empire": profile("印加帝国", 1438, 1533, "库斯科", [
    leader(1493, 1527, "瓦伊纳·卡帕克", "萨帕·印卡")
  ]),
  "Mexihcah (Triple Alliance)": profile("阿兹特克三邦同盟", 1428, 1521, "特诺奇蒂特兰", [
    leader(1486, 1502, "阿维特索特尔", "特拉托阿尼")
  ]),
  "Aztec Empire": profile("阿兹特克三邦同盟", 1428, 1521, "特诺奇蒂特兰", [
    leader(1486, 1502, "阿维特索特尔", "特拉托阿尼")
  ]),
  "Muisca": profile("穆伊斯卡联盟", 800, 1537, "巴卡塔", []),
  "Iroquois": profile("易洛魁联盟", 1142, 1784, "奥农达加", []),
  "Wallmapu (Mapuche)": profile("马普切地区", 1400, null, "多部落中心", []),
  "Zapotec Empire": profile("萨波特克诸邦", 300, 1521, "蒙特阿尔班", []),
  "Mixtec Empire": profile("米斯特克诸邦", 1000, 1521, "图图特佩克", []),
  "Aymara kingdoms": profile("艾马拉诸王国", 1100, 1538, "高原多中心", []),
  "Taino": profile("泰诺酋邦", 1200, 1530, "安的列斯群岛多中心", [])
};

export function resolvePolityProfile(rawName, year) {
  const sourceName = String(rawName || "").trim();
  const base = profiles[sourceName];
  if (!base) return fallbackProfile(sourceName);

  const activePhase = base.phases.find((item) => inRange(year, item.start, item.end));
  const activeLeader = base.leaders.find((item) => inRange(year, item.start, item.end));
  const existing = inRange(year, base.start, base.end);
  const phaseName = activeLeader?.stateName || activePhase?.nameZh || base.nameZh;

  return {
    covered: true,
    sourceName,
    nameZh: phaseName,
    capital: activePhase?.capital || base.capital || "资料待考",
    lifespan: activePhase?.lifespan || formatLifespan(base.start, base.end),
    ruler: existing ? activeLeader?.name || "当年统治者资料待补" : `该政权已于${endForDisplay(base.end)}前结束`,
    office: existing ? activeLeader?.office || "职衔资料待补" : "不适用（年份不符）",
    summary: existing
      ? activeLeader?.summary || `${phaseName}在本时间节点以${activePhase?.capital || base.capital || "其统治中心"}为政治中心${activeLeader ? `，由${activeLeader.name}以${activeLeader.office}身份统治` : "，当年统治者仍待补充"}。`
      : `${base.nameZh}并不存续于当前年份；此处仅保留历史底图的原始名称，不能据此认定为当年的实际政权。`,
    existing,
    note: existing
      ? "资料卡按当前时间轴年份匹配；统治者按年份粒度呈现，年内改元或继位需要结合具体日期进一步核对。"
      : `该名称通常存续于${formatLifespan(base.start, base.end)}，与当前年份不相符。此处保留底图原始标记，并提示年代错位。`
  };
}

function profile(nameZh, start, end, capital, leaders = [], phases = []) {
  return { nameZh, start, end, capital, leaders, phases };
}

function phase(start, end, nameZh, capital, lifespan) {
  return { start, end, nameZh, capital, lifespan };
}

function leader(start, end, name, office, stateName = "", summary = "") {
  return { start, end, name, office, stateName, summary };
}

function mingProfile() {
  return profile("明朝", 1368, 1644, "北京", [
    leader(1368, 1398, "明太祖朱元璋", "皇帝"), leader(1398, 1402, "建文帝朱允炆", "皇帝"),
    leader(1402, 1424, "明成祖朱棣", "皇帝"), leader(1424, 1425, "明仁宗朱高炽", "皇帝"),
    leader(1425, 1435, "明宣宗朱瞻基", "皇帝"), leader(1435, 1449, "明英宗朱祁镇", "皇帝"),
    leader(1449, 1457, "明代宗朱祁钰", "皇帝"), leader(1457, 1464, "明英宗朱祁镇", "皇帝"),
    leader(1464, 1487, "明宪宗朱见深", "皇帝"), leader(1487, 1505, "明孝宗朱祐樘", "皇帝"),
    leader(1505, 1521, "明武宗朱厚照", "皇帝"), leader(1521, 1567, "明世宗朱厚熜", "皇帝"),
    leader(1567, 1572, "明穆宗朱载垕", "皇帝"), leader(1572, 1620, "明神宗朱翊钧", "皇帝"),
    leader(1620, 1627, "明熹宗朱由校", "皇帝"), leader(1627, 1644, "明思宗朱由检", "皇帝")
  ], [phase(1368, 1420, "明朝", "南京", "公元 1368 年至 1644 年")]);
}

function qingProfile() {
  return profile("清朝", 1636, 1912, "北京", [
    leader(1636, 1644, "清太宗皇太极", "皇帝"), leader(1644, 1661, "顺治帝福临", "皇帝"),
    leader(1661, 1722, "康熙帝玄烨", "皇帝"), leader(1722, 1735, "雍正帝胤禛", "皇帝"),
    leader(1735, 1796, "乾隆帝弘历", "皇帝"), leader(1796, 1820, "嘉庆帝颙琰", "皇帝"),
    leader(1820, 1850, "道光帝旻宁", "皇帝"), leader(1850, 1861, "咸丰帝奕詝", "皇帝"),
    leader(1861, 1875, "同治帝载淳", "皇帝"), leader(1875, 1908, "光绪帝载湉", "皇帝"),
    leader(1908, 1912, "宣统帝溥仪", "皇帝")
  ], [phase(1636, 1644, "清朝", "盛京", "公元 1636 年至 1912 年")]);
}

function fallbackProfile(sourceName) {
  return {
    covered: false,
    sourceName,
    nameZh: sourceName || "待考区域",
    capital: "资料待考",
    lifespan: "资料待考",
    ruler: "资料待考",
    office: "资料待考",
    summary: "这一地图区域尚未进入政权简介库，名称与时段需要逐条考订后补入。",
    existing: true,
    note: "该地图区域尚未进入政权资料卡库。名称、首都、存续年代与当年统治者需要逐条考订后补入。"
  };
}

function inRange(year, start, end) {
  return Number.isFinite(year) && year >= start && (end === null || year <= end);
}

function formatLifespan(start, end) {
  const format = (value) => value < 0 ? `公元前 ${Math.abs(value)} 年` : `公元 ${value} 年`;
  return end === null ? `${format(start)}至今` : `${format(start)}至${format(end)}`;
}

function endForDisplay(end) {
  return end < 0 ? `公元前 ${Math.abs(end)} 年` : `公元 ${end} 年`;
}
