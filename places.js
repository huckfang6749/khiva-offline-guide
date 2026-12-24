// 座標：Overture Maps 2026-12-16 版建築輪廓的中心點（授權見 NOTICE）
const PLACES = [
  {
    id: 'kalta-minor', name: '卡爾塔米諾宣禮塔', local: 'Kalta Minor', lat: 41.37835, lon: 60.35798,
    guide: {
      summary: '一座沒有蓋完的宣禮塔，又粗又矮，外牆幾乎貼滿彩色釉面磚。',
      facts: [['高度', '約 29 公尺'], ['底部直徑', '約 14.5 公尺'], ['停工', '1855 年'], ['門票', '在外面看不需要通票']],
      look: [
        ['塔的底部', '直徑約 14.5 公尺，原本是為了支撐更高的塔身。'],
        ['一圈圈的釉面磚', '有藍綠、深藍和白色，每一圈花紋都不同。幾乎整座貼滿的宣禮塔非常少見。'],
        ['塔上的文字', '據說留有詩人阿加希的詩句，他親眼看著這座塔興建。'],
        ['旁邊的經學院', '阿明汗經學院由同一位統治者興建，退後幾步可以一起看。']
      ],
      story: [
        '「卡爾塔」是短的意思，所以塔名就是「矮的宣禮塔」。',
        '19 世紀中葉，希瓦統治者穆罕默德・阿明汗下令興建。1855 年他在和土庫曼部族的戰事中去世，工程停止，高度就停在約 29 公尺。',
        '傳說他想蓋一座能望見布哈拉的高塔，布哈拉的統治者卻暗中收買建築師，建築師最後逃走。不過布哈拉離這裡將近 400 公里，再高也看不到，這只是傳說。'
      ],
      differ: ['開工年份：有 1851、1852、1853 年三種說法。', '原定高度：多數寫 70～80 公尺，也有寫 110 公尺。'],
      sources: [
        ['Wikipedia：Kaltaminor', 'https://en.wikipedia.org/wiki/Kaltaminor'],
        ['Uzbekistan.travel', 'https://uzbekistan.travel/en/o/kalta-minor'],
        ['Advantour', 'https://www.advantour.com/uzbekistan/khiva/kalta-minor.htm'],
        ['Lonely Planet', 'https://www.lonelyplanet.com/points-of-interest/kalta-minor-minaret/443757']
      ],
      checked: '2026-12-24',
      audio: { url: 'audio/kalta-minor.mp3', version: 1, bytes: 1098231 }
    }
  },
  { id: 'amin-khan', name: '阿明汗經學院', local: 'Muhammad Aminxon madrasasi', lat: 41.37809, lon: 60.35756 },
  { id: 'west-gate', name: '西門', local: 'Ota Darvoza', lat: 41.37867, lon: 60.35717 },
  { id: 'rahim-khan', name: '拉希姆汗經學院', local: 'Muhammad Rahimxon madrasasi', lat: 41.3785, lon: 60.35947 },
  { id: 'juma', name: '聚禮清真寺', local: 'Juma masjid', lat: 41.37751, lon: 60.35994 },
  { id: 'pahlavon', name: '帕赫拉萬・馬哈茂德陵墓', local: 'Pahlavon Mahmud maqbarasi', lat: 41.37697, lon: 60.35946 },
  { id: 'islam-khoja', name: '伊斯蘭霍加宣禮塔', local: 'Islom Xo‘ja minorasi', lat: 41.37659, lon: 60.36012 },
  { id: 'tosh-hovli', name: '石頭宮', local: 'Tosh Hovli', lat: 41.3782, lon: 60.36143 },
  { id: 'allakuli', name: '阿拉庫里汗經學院', local: 'Olloqulixon madrasasi', lat: 41.37746, lon: 60.36219 },
  { id: 'east-gate', name: '東門', local: 'Polvon Darvoza', lat: 41.37717, lon: 60.36218 },
  { id: 'south-gate', name: '南門', local: 'Tosh Darvoza', lat: 41.37486, lon: 60.3597 },
  { id: 'north-gate', name: '北門', local: 'Bog‘cha Darvoza', lat: 41.38161, lon: 60.36123 }
];
