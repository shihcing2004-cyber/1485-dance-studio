// L-1485 Dance Studio 設定檔：只要改這個檔案
window.L1485_CONFIG = {
  // 1) 貼上 Firebase 給你的設定（firebaseConfig 那一段大括號），沒填就只能自己玩
  firebase: {
    apiKey: "AIzaSyDmHYKkC2KlKRZUuuyM7T0pK4yQTC5IiJ8",
    authDomain: "l-1485-e8380.firebaseapp.com",
    // 建 Realtime Database 時選「新加坡」就會是這個網址；選了別的地區，請換成資料庫頁面最上方那串網址
    databaseURL: "https://l-1485-e8380-default-rtdb.asia-southeast1.firebasedatabase.app",
    projectId: "l-1485-e8380",
    storageBucket: "l-1485-e8380.firebasestorage.app",
    messagingSenderId: "798404689656",
    appId: "1:798404689656:web:e9c6369cb8698f5bcb450d"
  },
  // 例如：
  // firebase: {
  //   apiKey: "AIza....",
  //   authDomain: "l1485-dance.firebaseapp.com",
  //   databaseURL: "https://l1485-dance-default-rtdb.asia-southeast1.firebasedatabase.app",
  //   projectId: "l1485-dance",
  //   appId: "1:123:web:abc"
  // },

  // 2) 房間名稱：同一個名稱的人會在同一間練舞室
  room: "main",

  // 3) dot 歌單：貼 YouTube 歌單連結（網址裡要有 list=）
  dotPlaylist: "https://youtu.be/186lRcEXoHM",

  // 3-1) 搭保母車到 MAMA 黑袍場景時換的歌（貼 YouTube 連結；留空就繼續放上面那首）
  mamaMusic: "https://youtu.be/5f5Kt8KSxI0",

  // 3-2) 點練習室角落的鼓／吉他時換放的歌（再點一次或播完就換回練習室的歌）
  drumMusic: "https://youtu.be/gJ254rTVUC8",

  // 3-3) KASE-cream 房間投影幕播的影片（點投影幕播放）
  kaseVideo: "https://youtu.be/rUhvmVuLack",

  // 3-4) 進 KASE-cream 房間的背景音樂（Cing 12/11：就是 cream 這首）
  kaseMusic: "https://youtu.be/rUhvmVuLack",

  // 4) 電腦螢幕播放的 MV（YouTube 影片 ID）：EXO 'I'm Home'
  mvVideoId: "7hTbNeHqGD8",

  // 5) 同一間練舞室最多幾個人（超過會跳出「練舞室滿了」）；Firebase 免費方案上限是同時 100 個連線
  maxPlayers: 30
};
