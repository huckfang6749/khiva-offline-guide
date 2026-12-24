// 座標：Overture Maps 2026-12-16 版建築輪廓的中心點（授權見 NOTICE）
const PLACES = [
  {
    id: 'kalta-minor', name: '卡爾塔米諾宣禮塔', local: 'Kalta Minor', lat: 41.37835, lon: 60.35798,
    guide: {
      facts: [['名字的意思', '矮的宣禮塔'], ['高度', '多數資料寫 29 公尺，也有寫 26 或 28 公尺'], ['底部直徑', '14 公尺多'], ['停工', '1855 年'], ['下令興建的人', '希瓦統治者穆罕默德・阿明汗'], ['參觀', '在外面看就好，多數旅遊資料說不能登塔']],
      parts: [
        { title: '先聽這段：這是什麼塔', where: '在哪裡聽都可以', bytes: 224862, text: [
          '眼前這座又粗又矮的藍色大塔，叫做卡爾塔米諾。卡爾塔是短的意思，所以名字就是「矮的宣禮塔」。',
          '它原本要蓋成伊斯蘭世界最高的宣禮塔，結果蓋到一半就停工，從此停在現在的高度，反而成了希瓦最好認的地標。',
          '接下來的每一段都可以單獨聽。你看到哪裡，就點哪一段。'
        ] },
        { title: '塔身：粗細和顏色', where: '站在塔前，看整座塔', bytes: 338964, text: [
          '如果你正站在塔前，先看它有多粗。底部直徑超過 14 公尺，塔身越往上越窄。照原本的設計，上面會收得更細，這樣塔蓋得很高也能站穩。所以你看到的，其實只是一座巨塔的下半截。',
          '再看顏色。塔身貼滿釉面磚，有土耳其藍、深藍、綠色和白色，排成一圈一圈的幾何花紋。一般宣禮塔多半露出磚牆，只用彩磚點綴，所以很多資料說，這是唯一整座貼滿釉面磚的宣禮塔。當地人也叫它「藍色宣禮塔」。'
        ] },
        { title: '塔頂：一圈文字', where: '抬頭看靠近塔頂的地方', bytes: 527882, text: [
          '抬頭看，靠近塔頂的地方有一圈文字。這是用波斯文寫的詩，作者是希瓦的詩人兼史官阿加希，他親眼看著這座塔往上蓋。',
          '詩裡把塔比喻成天堂裡的神樹，又說它是「撐起天空宮殿的柱子」。這句話還藏了一個謎題：把每個字母代表的數字加起來，是伊斯蘭曆 1269 年，換算成西曆，就是 1852 到 1853 年。',
          '這圈文字曾經被毀掉。據老人家回憶，1932 年五一勞動節遊行，忽然下起雨，把布條上的標語沖掉了。旁邊的老人笑說：你們的標語連一場雨都撐不過，看看我們塔上的字，就算過了一百年，還是像新的。官員聽了很生氣，就叫人開槍把字打掉。',
          '1997 年，希瓦慶祝建城 2500 年，工匠才依照舊資料把文字修復。所以你現在看到的，是後來重新做的。'
        ] },
        { title: '旁邊的經學院和小橋', where: '塔旁邊的大型磚造建築', bytes: 299676, text: [
          '如果你看到塔旁邊有一棟很大的磚造建築，那就是阿明汗經學院。經學院是教伊斯蘭宗教和學問的學校。這一棟和卡爾塔米諾宣禮塔，都是希瓦統治者阿明汗下令興建的。',
          '這裡以前最多可以住 260 位學生，現在改成旅館。',
          '經學院二樓有一座小橋通到塔上，塔裡有木樓梯。不過多數旅遊資料說，現在不能登塔。想登高看風景，可以改去伊斯蘭霍加宣禮塔。'
        ] },
        { title: '歷史故事：為什麼沒蓋完', where: '找個陰涼的地方慢慢聽', bytes: 527046, text: [
          '這一段要說的是，卡爾塔米諾宣禮塔為什麼只蓋了一半。下令蓋塔的人叫阿明汗，他在 1845 年當上希瓦的統治者。據說他想超過印度 73 公尺高的古達明納塔。',
          '這座塔原本要蓋多高？有一說是 70 到 80 公尺，但也有一說是 110 公尺。動工的時間，有一說是 1851 年，也有一說是 1852 或 1853 年。',
          '1855 年，阿明汗帶兵攻打南方的薩拉赫斯，那裡靠近今天土庫曼和伊朗的邊界。他打了敗仗，再也沒有回來。有一說他戰死沙場，但也有一說他是被俘虜後砍頭，頭顱還送到波斯國王面前，國王下令好好安葬。統治者一死，工程就停了。',
          '不過當地老人家還有另一種說法：繼位的人不想繼續蓋，因為塔就算蓋好了，大家記得的也是阿明汗，不是他。'
        ] },
        { title: '傳說：建築師的翅膀', where: '找個陰涼的地方慢慢聽', bytes: 419631, text: [
          '卡爾塔米諾宣禮塔沒有蓋完，民間因此流傳不少傳說。以下都是傳說，不是史實。',
          '最有名的一個說，布哈拉的統治者聽到希瓦在蓋高塔，偷偷找上建築師，請他之後到布哈拉蓋一座更高的。希瓦的統治者阿明汗知道後非常生氣，想殺掉建築師。',
          '結局有好幾種：有一說建築師連夜逃走，也有一說他被人從塔上推下去。還有一說最神奇，他躲在塔頂，用紙和蘆葦做了一對翅膀，在清晨飛走了。',
          '另一個傳說是，阿明汗想蓋一座能望見布哈拉的高塔。不過布哈拉離這裡將近 400 公里，就算真的蓋到 110 公尺，也不可能看到。'
        ] }
      ],
      sources: [
        ['society.uz：塔頂詩句與修復經過（烏茲別克文）', 'https://society.uz/uz/news/detail/news/2285'],
        ['Hurriyat 報：當地傳說（烏茲別克文）', 'https://uzhurriyat.uz/2021/01/27/kalta-minor-nega-kalta/?lang=lat'],
        ['Wikipedia：Kaltaminor', 'https://en.wikipedia.org/wiki/Kaltaminor'],
        ['維基百科烏茲別克文版：Kaltaminor', 'https://uz.wikipedia.org/wiki/Kaltaminor'],
        ['Wikipedia：Muhammad Amin Bahadur Khan', 'https://en.wikipedia.org/wiki/Muhammad_Amin_Bahadur_Khan'],
        ['Uzbekistan.travel', 'https://uzbekistan.travel/en/o/kalta-minor-khiva/'],
        ['Advantour', 'https://www.advantour.com/uzbekistan/khiva/kalta-minor.htm'],
        ['OrexCA', 'https://www.orexca.com/uzbekistan/khiva/kalta_minor.htm'],
        ['Lonely Planet', 'https://www.lonelyplanet.com/points-of-interest/kalta-minor-minaret/443757']
      ],
      checked: '2026-12-24',
      audio: { url: 'audio/kalta-minor.mp3', version: 3, bytes: 2338061 }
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
