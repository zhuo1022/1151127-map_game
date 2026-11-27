export type CityInfo = {
  name: string;
  zh: string;
  state: string; // 州的英文名
  lon: number;
  lat: number;
  emoji: string;
  fact: string;
};

export const CITIES: CityInfo[] = [
  { name: "New York City", zh: "紐約市", state: "New York", lon: -74.006, lat: 40.7128, emoji: "🗽", fact: "自由女神像就在這裡，是美國人口最多的城市！" },
  { name: "Los Angeles", zh: "洛杉磯", state: "California", lon: -118.2437, lat: 34.0522, emoji: "🎬", fact: "好萊塢電影的故鄉，陽光超級充足。" },
  { name: "San Francisco", zh: "舊金山", state: "California", lon: -122.4194, lat: 37.7749, emoji: "🌉", fact: "有著名的紅色金門大橋和叮叮車。" },
  { name: "San Diego", zh: "聖地牙哥", state: "California", lon: -117.1611, lat: 32.7157, emoji: "🐼", fact: "聖地牙哥動物園非常有名，氣候四季宜人。" },
  { name: "Chicago", zh: "芝加哥", state: "Illinois", lon: -87.6298, lat: 41.8781, emoji: "🍕", fact: "以厚厚的深盤披薩和摩天大樓聞名，又叫「風城」。" },
  { name: "Houston", zh: "休士頓", state: "Texas", lon: -95.3698, lat: 29.7604, emoji: "🚀", fact: "NASA 太空任務控制中心就在這裡！" },
  { name: "Dallas", zh: "達拉斯", state: "Texas", lon: -96.797, lat: 32.7767, emoji: "🤠", fact: "充滿牛仔風情的德州大城市。" },
  { name: "Austin", zh: "奧斯汀", state: "Texas", lon: -97.7431, lat: 30.2672, emoji: "🎸", fact: "德州首府，號稱「世界現場音樂之都」。" },
  { name: "Miami", zh: "邁阿密", state: "Florida", lon: -80.1918, lat: 25.7617, emoji: "🏖️", fact: "有美麗的海灘和溫暖的熱帶氣候。" },
  { name: "Orlando", zh: "奧蘭多", state: "Florida", lon: -81.3792, lat: 28.5383, emoji: "🎢", fact: "有好多大型主題樂園，是遊樂園天堂！" },
  { name: "Seattle", zh: "西雅圖", state: "Washington", lon: -122.3321, lat: 47.6062, emoji: "☕", fact: "常常下雨的咖啡之城，有太空針塔。" },
  { name: "Portland", zh: "波特蘭", state: "Oregon", lon: -122.6765, lat: 45.5152, emoji: "🌹", fact: "被稱為「玫瑰之城」，到處都是綠意。" },
  { name: "Las Vegas", zh: "拉斯維加斯", state: "Nevada", lon: -115.1398, lat: 36.1699, emoji: "🎰", fact: "沙漠中閃閃發亮的不夜城。" },
  { name: "Phoenix", zh: "鳳凰城", state: "Arizona", lon: -112.074, lat: 33.4484, emoji: "🌵", fact: "被沙漠和仙人掌包圍的炎熱城市。" },
  { name: "Denver", zh: "丹佛", state: "Colorado", lon: -104.9903, lat: 39.7392, emoji: "🏔️", fact: "海拔剛好約一英里高，又叫「一英里高城」。" },
  { name: "Salt Lake City", zh: "鹽湖城", state: "Utah", lon: -111.891, lat: 40.7608, emoji: "🧂", fact: "旁邊有一座超鹹的大鹽湖。" },
  { name: "Boston", zh: "波士頓", state: "Massachusetts", lon: -71.0589, lat: 42.3601, emoji: "🎓", fact: "美國最古老的城市之一，附近有哈佛大學。" },
  { name: "Philadelphia", zh: "費城", state: "Pennsylvania", lon: -75.1652, lat: 39.9526, emoji: "🔔", fact: "美國獨立宣言在這裡簽署，還有自由鐘。" },
  { name: "Pittsburgh", zh: "匹茲堡", state: "Pennsylvania", lon: -79.9959, lat: 40.4406, emoji: "🌁", fact: "擁有超過 400 座橋，被稱為「橋城」。" },
  { name: "Atlanta", zh: "亞特蘭大", state: "Georgia", lon: -84.388, lat: 33.749, emoji: "🥤", fact: "可口可樂的故鄉！" },
  { name: "Nashville", zh: "納什維爾", state: "Tennessee", lon: -86.7816, lat: 36.1627, emoji: "🎤", fact: "鄉村音樂之都，到處都能聽到吉他聲。" },
  { name: "Memphis", zh: "孟菲斯", state: "Tennessee", lon: -90.049, lat: 35.1495, emoji: "🎵", fact: "藍調音樂和貓王的故鄉。" },
  { name: "New Orleans", zh: "紐奧良", state: "Louisiana", lon: -90.0715, lat: 29.9511, emoji: "🎺", fact: "爵士樂的發源地，嘉年華會超熱鬧。" },
  { name: "Detroit", zh: "底特律", state: "Michigan", lon: -83.0458, lat: 42.3314, emoji: "🚗", fact: "被稱為「汽車之城」，美國汽車工業重鎮。" },
  { name: "Minneapolis", zh: "明尼亞波利斯", state: "Minnesota", lon: -93.265, lat: 44.9778, emoji: "❄️", fact: "冬天很冷，有超大的購物中心。" },
  { name: "St. Louis", zh: "聖路易", state: "Missouri", lon: -90.1994, lat: 38.627, emoji: "🌈", fact: "有一座巨大的銀色「大拱門」。" },
  { name: "Kansas City", zh: "堪薩斯城", state: "Missouri", lon: -94.5786, lat: 39.0997, emoji: "🍖", fact: "以美味的烤肉聞名（大部分其實在密蘇里州喔）！" },
  { name: "Baltimore", zh: "巴爾的摩", state: "Maryland", lon: -76.6122, lat: 39.2904, emoji: "🦀", fact: "以藍蟹料理聞名的港口城市。" },
  { name: "Honolulu", zh: "檀香山", state: "Hawaii", lon: -157.8583, lat: 21.3069, emoji: "🌺", fact: "夏威夷首府，有著名的威基基海灘。" },
  { name: "Anchorage", zh: "安克拉治", state: "Alaska", lon: -149.9003, lat: 61.2181, emoji: "🐻", fact: "阿拉斯加最大城市，附近常有麋鹿和熊出沒。" },
  { name: "Charlotte", zh: "夏洛特", state: "North Carolina", lon: -80.8431, lat: 35.2271, emoji: "🏁", fact: "美國重要的金融中心，也熱愛賽車。" },
  { name: "Columbus", zh: "哥倫布", state: "Ohio", lon: -82.9988, lat: 39.9612, emoji: "🏈", fact: "俄亥俄州首府，大學美式足球超熱門。" },
];
