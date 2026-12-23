// 每個作品一個 tab。新增作品：複製一段 { ... }，改內容，圖片放在同一個資料夾。
// problem、why、dropped 留空字串時，頁面不顯示那一欄。
// arch 是系統架構圖：main 由左到右排（link 是中間的箭頭），base 是下面的橫條。
// kind 決定顏色：front 前端、back 後端、data 資料、ext 外部服務、cloud 雲端與架設、dev 開發與測試、none 沒有用到。
// shot: true 表示圖片是實際畫面，放在架構圖上面；沒寫就放在架構圖下面。圖片一律用靜態截圖。
// 要放兩張以上的畫面，就用 images: [{ name, image, width, height, alt }, ...] 取代 image。
const WORKS = [
  {
    id: "ai-docs",               // 網址會是 #ai-docs，定了就不要改，只用英文、數字和 -
    tab: "AI 文件問答",
    title: "AI 文件問答系統",
    status: "練習作品，待 POC 驗證",
    intro: "上傳文件後，可以直接用問的。系統先找出文件裡相近的段落，再請 AI 照著段落回答。",
    problem: "",                 // 要解決什麼問題
    why: "",                     // 為什麼這樣選
    dropped: "",                 // 考慮過但放棄了什麼
    arch: {
      main: [
        { kind: "front", name: "前端", where: "使用者的瀏覽器", boxes: [
          ["Vue", "提問、看答案、上傳文件"]
        ] },
        { link: "API" },
        { kind: "back", name: "後端", where: "Docker 容器", boxes: [
          ["C# API（.NET）", "收問題、找段落、問 AI"],
          ["Ollama", "把文字轉成向量"]
        ] },
        { link: "讀寫資料" },
        { kind: "data", name: "資料", where: "Docker 容器", boxes: [
          ["PostgreSQL", "存資料和向量"],
          ["pgvector", "找意思最相近的段落"]
        ] }
      ],
      base: [
        { kind: "ext", name: "外部服務", where: "", boxes: [
          ["Groq API", "看段落寫答案，之後可換成自家主機"]
        ] },
        { kind: "cloud", name: "雲端與架設", where: "", boxes: [
          ["Oracle Cloud", "一台主機跑全部容器"],
          ["Docker Compose", "一個指令啟動整套"],
          ["GitHub", "放程式碼，主機從這裡更新"]
        ] }
      ]
    },
    image: "rag-poc.png", width: 1008, height: 897,
    alt: "AI 文件問答系統總覽。一台 Oracle Cloud 主機用 Docker 跑 Vue、C# API、Ollama 和 PostgreSQL，AI 回答由外部服務提供。"
  },
  {
    id: "bike-mes",
    tab: "MES 腳踏車",
    title: "BikeMES：腳踏車工廠製造管理系統",
    status: "個人作品，用 AI 提示詞獨立開發",
    intro: "從接單、排程、生產、品檢到出貨和會計，都在同一套系統裡完成。",
    problem: "",
    why: "",
    dropped: "",
    arch: {
      main: [
        { kind: "front", name: "前端", where: "使用者的瀏覽器", boxes: [
          ["Vue 3＋TypeScript", "所有操作畫面"],
          ["Naive UI、Tailwind CSS", "表格、表單和版面"],
          ["Pinia", "記住登入和畫面狀態"],
          ["自製甘特圖", "用 SVG 畫排程"]
        ] },
        { link: "API（JSON）" },
        { kind: "back", name: "後端", where: ".NET 10", boxes: [
          ["ASP.NET Core Web API", "訂單、生產、物料、品質、會計"],
          ["JWT", "確認登入和權限"],
          ["背景服務", "抓匯率、送通知、清舊紀錄"],
          ["EF Core、Dapper", "存取資料、跑報表"]
        ] },
        { link: "SQL" },
        { kind: "data", name: "資料", where: "資料庫和檔案", boxes: [
          ["SQL Server", "訂單、工單、庫存、帳務"],
          ["附件資料夾", "照片和文件"],
          ["Serilog", "每天的系統紀錄"]
        ] }
      ],
      base: [
        { kind: "ext", name: "外部服務", where: "", boxes: [
          ["台灣銀行牌告匯率", "每天自動抓一次"],
          ["LINE Messaging API", "廠內通知，設定後啟用"]
        ] },
        { kind: "cloud", name: "雲端與架設", where: "", boxes: [
          ["GitHub Pages", "線上展示版：前端加模擬資料"],
          ["本機主機", "完整版：API 和 SQL Server"],
          ["Dev Container", "用 Docker 準備開發環境"]
        ] },
        { kind: "dev", name: "開發與測試", where: "", boxes: [
          ["Vite", "打包前端"],
          ["xUnit", "自動測試後端規則"],
          ["壓力測試工具", "模擬多人同時使用"],
          ["Swagger", "API 說明和試打"]
        ] }
      ]
    },
    shot: true, image: "bike-mes.jpg", width: 1440, height: 810,
    alt: "BikeMES 的生產甘特圖。左邊是功能選單，右邊依訂單列出工單，並標示每一站的時間和交期。"
  },
  {
    id: "lord-domain",
    tab: "城主領地",
    title: "城主領地：經營一座城",
    status: "個人作品，用 AI 提示詞獨立開發",
    intro: "蓋房子、收資源、解鎖科技，讓城市越來越繁榮。用瀏覽器就能玩，沒有網路也可以。",
    problem: "",
    why: "",
    dropped: "",
    arch: {
      main: [
        { kind: "front", name: "前端", where: "玩家的瀏覽器", boxes: [
          ["HTML、CSS", "選單和面板"],
          ["JavaScript", "資源、科技、繁榮度的規則"],
          ["WebGL", "畫出整座城"],
          ["Canvas 2D", "裝置不支援 WebGL 時改用"]
        ] },
        { link: "存檔、讀檔" },
        { kind: "data", name: "資料", where: "玩家的裝置裡", boxes: [
          ["localStorage", "正在玩的進度"],
          ["IndexedDB", "其他存檔，先壓縮再存"]
        ] },
        { kind: "none", name: "後端：不需要", where: "規則都在瀏覽器裡執行，沒有伺服器和雲端資料庫。", boxes: [] }
      ],
      base: [
        { kind: "cloud", name: "雲端與架設", where: "", boxes: [
          ["GitHub Pages", "放網頁檔案，打開網址就能用"],
          ["Service Worker", "把遊戲留在裝置裡，沒網路也能玩"],
          ["PWA", "可以加到手機桌面"]
        ] }
      ]
    },
    shot: true, image: "lord-domain.jpg", width: 1280, height: 720,
    alt: "城主領地的遊戲畫面。中央是城主府，周圍有民房、伐木場、採石場和農田，下方是建築選單。"
  },
  {
    id: "donghan-qcard",
    tab: "東漢Q卡",
    title: "東漢Q卡：三國卡牌遊戲",
    status: "個人作品，用 AI 提示詞獨立開發",
    intro: "抽武將、組隊伍，再到大地圖上出征佔領土地。",
    problem: "",
    why: "",
    dropped: "",
    arch: {
      main: [
        { kind: "front", name: "前端", where: "玩家的瀏覽器", boxes: [
          ["HTML、CSS", "抽卡、武將、戰鬥畫面"],
          ["Canvas 2D", "畫出六邊形大地圖"],
          ["JavaScript 規則", "抽卡機率、行軍、任務"],
          ["戰鬥引擎", "算出勝負，產生戰報"]
        ] },
        { link: "存檔、讀檔" },
        { kind: "data", name: "資料", where: "玩家的裝置裡", boxes: [
          ["localStorage", "正在玩的進度和戰報"],
          ["IndexedDB", "其他存檔，先壓縮再存"],
          ["隊伍碼", "複製給朋友，就能挑戰"]
        ] },
        { kind: "none", name: "後端：不需要", where: "規則都在瀏覽器裡執行，沒有伺服器和雲端資料庫。", boxes: [] }
      ],
      base: [
        { kind: "cloud", name: "雲端與架設", where: "", boxes: [
          ["GitHub Pages", "放網頁檔案，打開網址就能用"],
          ["Service Worker", "把遊戲留在裝置裡，沒網路也能玩"],
          ["PWA", "可以加到手機桌面"]
        ] }
      ]
    },
    shot: true, images: [
      { name: "抽卡", image: "qcard-draw.jpg", width: 1316, height: 740,
        alt: "東漢Q卡的抽卡畫面。一次翻開十張武將卡，用金、紫、藍、青、白的邊框區分品階。" },
      { name: "大地圖格子", image: "qcard-map.jpg", width: 1280, height: 720,
        alt: "東漢Q卡的大地圖。整張地圖由六邊形格子組成，有城池、道路、山、田地和河流。" }
    ]
  },
  {
    id: "mage-sandbox",
    tab: "法師練習場",
    title: "見習法師練習場",
    status: "個人作品，用 AI 提示詞獨立開發",
    intro: "3D 動作遊戲，用來練習施法手感。可以單人練習，也可以開房間多人對戰。",
    problem: "",
    why: "",
    dropped: "",
    arch: {
      main: [
        { kind: "front", name: "前端", where: "每位玩家的瀏覽器", boxes: [
          ["Three.js", "畫 3D 場景、角色和光效"],
          ["JavaScript", "移動、法術、命中判定"],
          ["HTML、CSS", "選單、血條、觸控按鈕"],
          ["localStorage", "記住設定和配裝"]
        ] },
        { link: "REST 送出 SSE 接收" },
        { kind: "back", name: "雲端後端", where: "Google 代管，不用自己架伺服器", boxes: [
          ["Firebase Realtime Database", "即時轉送位置和招式"],
          ["安全規則", "檢查房間和寫入的資料"]
        ] },
        { link: "即時同步" },
        { kind: "data", name: "雲端資料", where: "對戰時才用到", boxes: [
          ["房間", "房號、人數、地圖"],
          ["玩家狀態", "位置、血量、準備好了沒"],
          ["招式事件", "誰放了什麼法術"]
        ] }
      ],
      base: [
        { kind: "cloud", name: "雲端與架設", where: "", boxes: [
          ["GitHub Pages", "放網頁檔案，打開網址就能用"],
          ["Service Worker", "單人練習沒網路也能玩"],
          ["PWA", "可以加到手機桌面"]
        ] }
      ]
    },
    shot: true, image: "mage-sandbox.jpg", width: 1280, height: 720,
    alt: "見習法師練習場的遊戲畫面。法師站在海島上，前方剛放出一道火牆，右下角是法術按鈕。"
  },
  {
    id: "happy-academy",
    tab: "兒童英語練習",
    title: "快樂學園：兒童英語練習",
    status: "個人作品，用 AI 提示詞獨立開發",
    intro: "給 3 到 6 歲的孩子，用點一點、拖一拖的小遊戲學英語和數字，每一題都有語音。",
    problem: "",
    why: "",
    dropped: "",
    arch: {
      main: [
        { kind: "front", name: "前端", where: "iPad 或手機的瀏覽器", boxes: [
          ["Vue 3＋TypeScript", "地圖、關卡、家長區"],
          ["10 種遊戲元件", "點選、拖曳、拼圖等玩法"],
          ["Pinia、Vue Router", "管理狀態和換頁"],
          ["Web Audio", "播放語音和音效"]
        ] },
        { link: "讀題目 存進度" },
        { kind: "data", name: "資料", where: "跟著網頁下載，進度留在裝置", boxes: [
          ["JSON 題庫", "每一關的題目"],
          ["m4a 語音", "每一句先錄好"],
          ["localStorage", "孩子的學習進度"]
        ] },
        { kind: "none", name: "後端：不需要", where: "平常不連伺服器，家長用手機遙控時才連 Firebase。", boxes: [] }
      ],
      base: [
        { kind: "ext", name: "外部服務", where: "", boxes: [
          ["Firebase", "家長手機配對遙控，匿名登入"]
        ] },
        { kind: "cloud", name: "雲端與架設", where: "", boxes: [
          ["GitHub Pages", "放網頁檔案，打開網址就能用"],
          ["Service Worker", "下載後沒網路也能玩"],
          ["PWA", "可以加到平板桌面"]
        ] },
        { kind: "dev", name: "開發與測試", where: "", boxes: [
          ["Vite", "打包網頁"],
          ["Vitest", "自動測試玩法和題目"],
          ["Ajv", "檢查題庫格式"],
          ["Kokoro", "在本機產生英文語音"]
        ] }
      ]
    },
    shot: true, image: "happy-academy.jpg", width: 1280, height: 720,
    alt: "快樂學園的地圖畫面。中間是知識樹，周圍有數字穀倉、ABC 樹屋、形狀城堡、動物園和故事屋。"
  }
];
