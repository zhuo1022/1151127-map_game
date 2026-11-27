export type Region = "東北部" | "南部" | "中西部" | "西部";

export type StateInfo = {
  name: string; // 英文名（與地圖資料一致）
  zh: string;
  abbr: string;
  region: Region;
  nickname: string;
};

export const STATES: StateInfo[] = [
  { name: "Alabama", zh: "阿拉巴馬州", abbr: "AL", region: "南部", nickname: "棉花之州" },
  { name: "Alaska", zh: "阿拉斯加州", abbr: "AK", region: "西部", nickname: "最後的邊疆" },
  { name: "Arizona", zh: "亞利桑那州", abbr: "AZ", region: "西部", nickname: "大峽谷之州" },
  { name: "Arkansas", zh: "阿肯色州", abbr: "AR", region: "南部", nickname: "自然之州" },
  { name: "California", zh: "加利福尼亞州", abbr: "CA", region: "西部", nickname: "黃金之州" },
  { name: "Colorado", zh: "科羅拉多州", abbr: "CO", region: "西部", nickname: "百年之州" },
  { name: "Connecticut", zh: "康乃狄克州", abbr: "CT", region: "東北部", nickname: "憲法之州" },
  { name: "Delaware", zh: "德拉瓦州", abbr: "DE", region: "南部", nickname: "第一州" },
  { name: "Florida", zh: "佛羅里達州", abbr: "FL", region: "南部", nickname: "陽光之州" },
  { name: "Georgia", zh: "喬治亞州", abbr: "GA", region: "南部", nickname: "桃子之州" },
  { name: "Hawaii", zh: "夏威夷州", abbr: "HI", region: "西部", nickname: "阿囉哈之州" },
  { name: "Idaho", zh: "愛達荷州", abbr: "ID", region: "西部", nickname: "寶石之州" },
  { name: "Illinois", zh: "伊利諾州", abbr: "IL", region: "中西部", nickname: "草原之州" },
  { name: "Indiana", zh: "印第安納州", abbr: "IN", region: "中西部", nickname: "胡希爾之州" },
  { name: "Iowa", zh: "愛荷華州", abbr: "IA", region: "中西部", nickname: "鷹眼之州" },
  { name: "Kansas", zh: "堪薩斯州", abbr: "KS", region: "中西部", nickname: "向日葵之州" },
  { name: "Kentucky", zh: "肯塔基州", abbr: "KY", region: "南部", nickname: "藍草之州" },
  { name: "Louisiana", zh: "路易斯安那州", abbr: "LA", region: "南部", nickname: "鵜鶘之州" },
  { name: "Maine", zh: "緬因州", abbr: "ME", region: "東北部", nickname: "松樹之州" },
  { name: "Maryland", zh: "馬里蘭州", abbr: "MD", region: "南部", nickname: "老線之州" },
  { name: "Massachusetts", zh: "麻薩諸塞州", abbr: "MA", region: "東北部", nickname: "海灣之州" },
  { name: "Michigan", zh: "密西根州", abbr: "MI", region: "中西部", nickname: "五大湖之州" },
  { name: "Minnesota", zh: "明尼蘇達州", abbr: "MN", region: "中西部", nickname: "萬湖之州" },
  { name: "Mississippi", zh: "密西西比州", abbr: "MS", region: "南部", nickname: "木蘭花之州" },
  { name: "Missouri", zh: "密蘇里州", abbr: "MO", region: "中西部", nickname: "索證之州" },
  { name: "Montana", zh: "蒙大拿州", abbr: "MT", region: "西部", nickname: "大天空之州" },
  { name: "Nebraska", zh: "內布拉斯加州", abbr: "NE", region: "中西部", nickname: "玉米剝殼者之州" },
  { name: "Nevada", zh: "內華達州", abbr: "NV", region: "西部", nickname: "銀之州" },
  { name: "New Hampshire", zh: "新罕布夏州", abbr: "NH", region: "東北部", nickname: "花崗岩之州" },
  { name: "New Jersey", zh: "紐澤西州", abbr: "NJ", region: "東北部", nickname: "花園之州" },
  { name: "New Mexico", zh: "新墨西哥州", abbr: "NM", region: "西部", nickname: "迷人之州" },
  { name: "New York", zh: "紐約州", abbr: "NY", region: "東北部", nickname: "帝國之州" },
  { name: "North Carolina", zh: "北卡羅來納州", abbr: "NC", region: "南部", nickname: "焦油腳跟之州" },
  { name: "North Dakota", zh: "北達科他州", abbr: "ND", region: "中西部", nickname: "和平花園之州" },
  { name: "Ohio", zh: "俄亥俄州", abbr: "OH", region: "中西部", nickname: "七葉樹之州" },
  { name: "Oklahoma", zh: "奧克拉荷馬州", abbr: "OK", region: "南部", nickname: "早到者之州" },
  { name: "Oregon", zh: "奧勒岡州", abbr: "OR", region: "西部", nickname: "海狸之州" },
  { name: "Pennsylvania", zh: "賓夕法尼亞州", abbr: "PA", region: "東北部", nickname: "拱心石之州" },
  { name: "Rhode Island", zh: "羅德島州", abbr: "RI", region: "東北部", nickname: "海洋之州" },
  { name: "South Carolina", zh: "南卡羅來納州", abbr: "SC", region: "南部", nickname: "棕櫚之州" },
  { name: "South Dakota", zh: "南達科他州", abbr: "SD", region: "中西部", nickname: "總統山之州" },
  { name: "Tennessee", zh: "田納西州", abbr: "TN", region: "南部", nickname: "志願者之州" },
  { name: "Texas", zh: "德克薩斯州", abbr: "TX", region: "南部", nickname: "孤星之州" },
  { name: "Utah", zh: "猶他州", abbr: "UT", region: "西部", nickname: "蜂巢之州" },
  { name: "Vermont", zh: "佛蒙特州", abbr: "VT", region: "東北部", nickname: "綠山之州" },
  { name: "Virginia", zh: "維吉尼亞州", abbr: "VA", region: "南部", nickname: "老自治領" },
  { name: "Washington", zh: "華盛頓州", abbr: "WA", region: "西部", nickname: "常青之州" },
  { name: "West Virginia", zh: "西維吉尼亞州", abbr: "WV", region: "南部", nickname: "山岳之州" },
  { name: "Wisconsin", zh: "威斯康辛州", abbr: "WI", region: "中西部", nickname: "獾之州" },
  { name: "Wyoming", zh: "懷俄明州", abbr: "WY", region: "西部", nickname: "平等之州" },
];

export const STATE_BY_NAME: Record<string, StateInfo> = Object.fromEntries(
  STATES.map((s) => [s.name, s]),
);
