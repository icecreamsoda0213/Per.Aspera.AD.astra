// ============================================================
//  Per Aspera Ad Astra 設定檔
//  平常只要改這個檔案。只改「引號裡面的字」，引號和逗號要留著。
//  暫時不用的項目：在那一行最前面加 // 就會隱藏。
//  改壞時網頁上方會出現提醒，把剛剛改的地方還原即可。
// ============================================================

// ===== 1. 進站畫面（一行一段，會逐字打出來）=====
var BOOT = [
  "> Connection established.",
  "> This web space is dedicated to 0213 ⇋ 5012. It features non-self-insert shipping content, including password-protected SP meal content.",
  "> Please read at your own discretion and consider your personal well-being before proceeding. Should you experience any discomfort, please leave immediately.",
];

// ===== 2. 首頁 =====
var HOME = {
  title: ["【A Date with Death 2】", "0213⇆5012 HL/BL ship"],   // 大圖上方的兩行標題
  // 大圖輪播，可增減
  photos: [
    "images/home/CP_001.jpg",
    "images/home/CP_002.jpg",
    "images/home/CP_003.png",
  ],
  // 時鐘下方的小圖輪播，可增減
  small: [
    "images/home/small_img01.gif",
    "images/home/small_img02.gif",
    "images/home/small_img03.gif",
    "images/home/small_img04.jpg",
    // "images/home/small_img05.jpg",
  ],
  // Before You Read
  notes: [
    "This ship is switch / versatile",
    "Unless otherwise specified, 0213 can be read as either male or female.",
    "Please read at your own risk and mind your own boundaries.",
  ]
};

// 首頁 Updates 卡片。link 是點了去哪裡，例如 "#article/article-1"、"#story"、"#au-1"
var UPDATES = [
  { t: "網站開張！", date: "2026/12/10", desc: "歡迎來到本站！", img: "images/article/001.jpg", link: "#article/article-1" },
  // { t: "事件標題 2", date: "2026/11/25", desc: "這裡放網站更新的說明文字。", img: "", link: "#articles" },
];

// ===== 3. 背景音樂（按下進場按鈕後自動播放）=====
var MUSIC_VOLUME = 0.1;   // 預設音量，0 到 1，0.1 就是 10%
var MUSIC = [
  { title: "Flowers at night", artist: "Flehmann", src: "music/BGM_01.mp3", cover: "music/cover01.jpg" },
  { title: "星が帰るとき", artist: "蛯名めぐみ feat. Flehmann", src: "music/BGM_02.mp3", cover: "music/cover02.jpg" },
  { title: "追憶", artist: "DOVA-SYNDROME", src: "music/BGM_03.mp3", cover: "music/cover03.jpg" },
];

// ===== 4. 文章 =====
// 一篇一行，排在越上面，列表就越前面。
// file 是內文檔名（英文、數字、-，不能重複），內文放在 articles/檔名.txt
var ARTICLES = [
  { t: "網站開張！", date: "2026/12/20", desc: "歡迎來到本站！我是管理員Matcha！", file: "article-1", img: "images/article/001.jpg" },
  // { t: "文章標題 2", date: "2026/11/25", desc: "這裡放文章摘要，最多顯示兩行。", file: "article-2", img: "images/article2.jpg" },
  // { t: "文章標題 3", date: "2026/11/25", desc: "這裡放文章摘要，最多顯示兩行。", file: "article-3", img: "images/article3.jpg" },
];

// ===== 5. 角色介紹 =====
// avatar 頭像（3:4）　full 點頭像後放大的立繪。留空 "" 會顯示灰底文字
var CHARACTERS = [
  { name: "0213", avatar: "", full: "", spec: [
    ["Gender", "Male or female both ok"],
    ["Station", "29th"],
    ["Position", "Trainee"],
    ["Glamour", "Uranomitra franciae"],
    ["Hobbies", "—"],
    ["Likes", "—"],
    ["Dislikes", "—"],
    ["Brief Introduction", "—"],
  ]},
  { name: "5012", avatar: "", full: "", spec: [
    ["Gender", "Male"],
    ["Station", "5th → 29th"],
    ["Position", "Trainer"],
    ["Glamour", "Owl"],
    ["Hobbies", "—"],
    ["Likes", "—"],
    ["Dislikes", "—"],
    ["Brief Introduction", "—"],
  ]},
];

// ===== 6. 作品（主線、短篇、AU 都用同一種寫法）=====
// 漫畫：{ t: "標題", date: "日期", comic: "資料夾名", pages: 頁數 },
//   圖片放在 comics/資料夾名/：封面 cover.jpg，內頁 01.jpg、02.jpg、03.jpg…
//   內頁如果是 png，再加上 ext: "png"（封面和內頁都要是 png）
// 小說：{ t: "標題", date: "日期", novel: "檔名", cover: "封面圖路徑" },
//   內文放在 novels/檔名.txt

// 主線故事
var STORY = [
  // { t: "第 01 話 章名", date: "2026/11/25", comic: "story-01", pages: 4 },
  // { t: "第 02 話 章名", date: "2026/11/25", comic: "story-02", pages: 4 },
  // { t: "第 03 話 章名", date: "2026/11/25", comic: "story-03", pages: 4 },
];

// 短篇作品
var SHORT = [
  // { t: "短篇 01 作品名", date: "2026/11/25", comic: "short-01", pages: 4 },
  // { t: "短篇 02 作品名", date: "2026/11/25", novel: "short-02", cover: "" },
];

// AU 世界線。code 是編號，不能重複
// lock: true 會顯示鎖頭圖示；note 是頁面上方的提醒文字，留空就不顯示
// 要連到有密碼的平台：在 works 裡用「圖加連結」的寫法，點了會開新分頁
//   { t: "第 01 話 章名", date: "2026/12/31", cover: "images/封面.jpg", url: "https://平台網址" },
var AU = [
  { code: "AU-01", t: "001 人魚奇幻AU", desc: "一句話簡介。", img: "", lock: false, note: "", works: [
    // { t: "第 01 話 章名", date: "2026/11/25", comic: "au1-01", pages: 4 },
  ]},
  { code: "AU-02", t: "002 現代師生AU", desc: "一句話簡介。", img: "", lock: false, note: "", works: [
    // { t: "第 01 話 章名", date: "2026/11/25", comic: "au2-01", pages: 4 },
  ]},
  { code: "AU-03", t: "003 現代警探AU", desc: "一句話簡介。", img: "", lock: false, note: "", works: [
    // { t: "第 01 話 章名", date: "2026/11/25", comic: "au3-01", pages: 4 },
  ]},
  { code: "AU-04", t: "004 嚮哨星際AU", desc: "一句話簡介。", img: "", lock: false, note: "", works: [
    // { t: "第 01 話 章名", date: "2026/11/25", comic: "au4-01", pages: 4 },
  ]},
  { code: "AU-05", t: "005 研究員x人外AU", desc: "一句話簡介。", img: "", lock: true, note: "此AU有些許獵奇、SCP要素，請斟酌觀看。", works: [
     { t: "AU05", by: "作者名", img: "images/封面.jpg", url: "https://平台網址"　},
  ]},
  //{ code: "AU-06", t: "未命名", desc: "需要密碼才能閱讀。", img: "", lock: true, note: "", works: [
    // { t: "第 01 話 章名", date: "2026/11/25", comic: "au6-01", pages: 4 },
  // ]},
];

// ===== 7. 委託及禮物 =====
// type：art 繪圖、text 文章、goods 周邊、sp SP meal（圖加連結，要填 url 才會顯示圖）　img 圖片（4:3）留空會顯示灰底　url 可不填，填了點卡片會開新分頁
var GIFTS = [
  { type: "art",   t: "001", by: "𝖳𝗁𝖺𝗇𝗄𝗌 𝖿𝗈𝗋 小慕", img: "images/gift/001.jpg", url: "" },
  { type: "art",   t: "002", by: "𝖳𝗁𝖺𝗇𝗄𝗌 𝖿𝗈𝗋 Yorunokage", img: "images/gift/002.png", url: "" },
  { type: "art",   t: "003", by: "𝖳𝗁𝖺𝗇𝗄𝗌 𝖿𝗈𝗋 Yorunokage", img: "images/gift/003.png", url: "" },
  { type: "art",   t: "004", by: "𝖳𝗁𝖺𝗇𝗄𝗌 𝖿𝗈𝗋 Yorunokage", img: "images/gift/004.jpg", url: "" },
  { type: "art",   t: "005", by: "𝖳𝗁𝖺𝗇𝗄𝗌 𝖿𝗈𝗋 嬌嫩老登", img: "images/gift/005.jpg", url: "" },
  { type: "art",   t: "006", by: "𝖳𝗁𝖺𝗇𝗄𝗌 𝖿𝗈𝗋 Yangjin", img: "images/gift/006.jpg", url: "" },
  { type: "art",   t: "007", by: "𝖳𝗁𝖺𝗇𝗄𝗌 𝖿𝗈𝗋 Aren", img: "images/gift/007.jpg", url: "" },
  { type: "art",   t: "008", by: "𝖳𝗁𝖺𝗇𝗄𝗌 𝖿𝗈𝗋 猫山モノ", img: "images/gift/008.png", url: "" },
  { type: "art",   t: "009", by: "𝖳𝗁𝖺𝗇𝗄𝗌 𝖿𝗈𝗋 呼吸蛋", img: "images/gift/009.jpg", url: "" },
  { type: "art",   t: "010", by: "𝖳𝗁𝖺𝗇𝗄𝗌 𝖿𝗈𝗋 三月", img: "images/gift/010.png", url: "" },
  { type: "art",   t: "011", by: "𝖳𝗁𝖺𝗇𝗄𝗌 𝖿𝗈𝗋 蘋果池", img: "images/gift/011.png", url: "" },
  { type: "art",   t: "012", by: "𝖳𝗁𝖺𝗇𝗄𝗌 𝖿𝗈𝗋 噗泥", img: "images/gift/012.png", url: "" },
  { type: "art",   t: "013", by: "𝖳𝗁𝖺𝗇𝗄𝗌 𝖿𝗈𝗋 沈船", img: "images/gift/013.png", url: "" },
  { type: "art",   t: "014", by: "𝖳𝗁𝖺𝗇𝗄𝗌 𝖿𝗈𝗋 旅人", img: "images/gift/014.png", url: "" },
  { type: "text",  t: "作品標題", by: "作者 @帳號", img: "", url: "" },
  { type: "art",   t: "作品標題", by: "作者 @帳號", img: "", url: "" },
 // { type: "goods", t: "作品標題", by: "作者 @帳號", img: "", url: "" },
  { type: "sp", t: "001", by: "作者名", img: "images/封面.jpg", url: "https://平台網址" },
];

// ===== 8. 訪客區 Google 表單 =====
var FORM = {
  embed: "https://docs.google.com/forms/d/e/1FAIpQLSf7s0P94qGencKWhu6jNzNA_MclxcHI0vZaaSGtIsE8tjO7lw/viewform?embedded=true",
  link:  "https://docs.google.com/forms/d/e/1FAIpQLSf7s0P94qGencKWhu6jNzNA_MclxcHI0vZaaSGtIsE8tjO7lw/viewform?usp=publish-editor"
};

// ===== 9. 頁尾 =====
var UPDATED = "2026/12/20";   // Last Updated
var COPYRIGHT = "All content on this website consists of fanworks based on the game's universe. The original worldbuilding and related materials remain the property of the game's developers and respective copyright holders. Original characters, writings, and creative works featured on this website remain the property of their respective creators.Reposting, adapting, or using any content for commercial purposes without prior permission from the respective creators is prohibited.AI Usage Disclosure-AI assistance (Claude) was used during the development process to help write and organize the code.Except for the works on the Commissions & Gifts page, which were created by and belong to their respective artists, all artwork, illustrations, character designs, and visual assets were created entirely by me, without the use of generative AI.I also respect the rights of fellow creators and do not submit artwork or materials that I do not own or have permission to use to AI tools.Thank you!版權聲明｜本站內容皆為基於遊戲世界觀之二次創作。原作世界觀及相關素材之版權歸原遊戲製作團隊及其著作權人所有；本站所刊載之原創角色、文字及創作內容，其著作權歸各原作者所有。未經作者事先許可，請勿擅自轉載、改作或用於任何商業用途。關於 AI 的使用-這個網站的程式部分有使用 AI（Claude）協助開發。除此之外，所有美術創作，包括插畫、角色設計與視覺素材，皆由我親自完成；委託及禮物頁的作品除外，其版權歸原作者所有。我也重視創作者的著作權與創作權益，不會將非本人所有或未經授權的作品提供給 AI 使用。謝謝。";
// 橫幅跑馬燈（200x40，建議做 400x80）。img 留空會顯示灰底文字，url 是點了去的網址
var BANNERS = [
  { img: "", url: "" },
  { img: "", url: "" },
];
