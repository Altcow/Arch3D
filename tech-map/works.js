// 每個作品一個 tab。新增作品：複製一段 { ... }，改內容，圖片放在同一個資料夾。
// problem、why、dropped 留空字串時，頁面不顯示那一欄。
// links 是作品的公開網址 [按鈕文字, 網址]，沒有上線就留空。credits 是別人素材的來源標示。
// arch 是系統架構圖：main 由左到右排（link 是中間的箭頭，用 | 換行），base 是下面的橫條。
// group 是外框：{ group: 名稱, items: [...] }，把同一台主機或同一個 Docker 裡的東西包起來。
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
        { kind: "front", name: "瀏覽器", where: "使用者的電腦或手機", boxes: [
          ["Chrome、Safari 等", "打開網址，提問、看答案、上傳文件"]
        ] },
        { link: "打開網頁" },
        { group: "Docker：同一台主機，跑四個容器", items: [
          { kind: "front", name: "前端", where: "1 個容器", boxes: [
            ["Vue", "提供網頁檔案給瀏覽器"]
          ] },
          { link: "API" },
          { kind: "back", name: "後端", where: "2 個容器", boxes: [
            ["C# API（.NET）", "收問題、找段落、問 AI"],
            ["Ollama", "把文字轉成向量"]
          ] },
          { link: "讀寫|資料" },
          { kind: "data", name: "資料", where: "1 個容器", boxes: [
            ["PostgreSQL＋pgvector", "存資料和向量，找意思最相近的段落"]
          ] }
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
    links: [["打開展示版", "https://altcow.github.io/BikeMES-web/"]],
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
          ["背景服務", "定時清理過期的紀錄"],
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
          ["台灣銀行牌告匯率", "程式已寫，尚未完成實際串接"],
          ["LINE Messaging API", "廠內通知，程式已寫，未啟用"]
        ] },
        { kind: "cloud", name: "雲端與架設", where: "", boxes: [
          ["GitHub Pages", "線上展示版：前端加模擬資料"],
          ["本機主機", "完整版：API 和 SQL Server"],
          ["Dev Container", "用 Docker 準備開發環境，設定已寫，未啟用"]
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
    links: [["開始玩", "https://altcow.github.io/LordDomain_city/"]],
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
    links: [["開始玩", "https://altcow.github.io/LordDomain/"]],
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
    links: [["開始玩", "https://altcow.github.io/MageSandbox/"]],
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
        { link: "REST 送出|SSE 接收" },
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
    shot: true, images: [
      { name: "法師：隕石墜擊", image: "mage-meteor.jpg", width: 1280, height: 720,
        alt: "法師站在海島上，一顆巨大的隕石帶著火光從天空砸下來，畫面上跳出傷害數字。" },
      { name: "劍士：旋風斬", image: "mage-whirl.jpg", width: 1280, height: 720,
        alt: "劍士原地大旋轉，藍白色的劍光往四周散開，畫面上寫著旋風斬。" }
    ]
  },
  {
    id: "board-game",
    tab: "桌遊",
    title: "多人連線桌遊平台",
    status: "個人作品，用 AI 提示詞獨立開發",
    links: [],
    intro: "輸入房號就能一起玩，每個人用自己的手機，人不夠時由電腦補位。畫面是狼人殺，左右是兩位玩家的手機。",
    problem: "",
    why: "",
    dropped: "",
    arch: {
      main: [
        { kind: "front", name: "前端", where: "每位玩家的手機", boxes: [
          ["Three.js", "畫 3D 夜晚小鎮和角色"],
          ["HTML、CSS", "玩家名單、投票、事件紀錄"],
          ["localStorage", "記住座位，斷線可以接回"]
        ] },
        { link: "WebSocket|即時連線" },
        { kind: "back", name: "後端", where: "Cloudflare 上，一個房間一份", boxes: [
          ["Worker", "依房號帶到同一個房間"],
          ["Durable Object", "房間的主機，以它的紀錄為準"],
          ["規則引擎", "檢查動作、發身分、計票"],
          ["資訊過濾", "每人只收到自己能看的內容"],
          ["電腦玩家", "人數不足時補位"]
        ] },
        { link: "存檔、還原" },
        { kind: "data", name: "資料", where: "跟著房間保存", boxes: [
          ["房間快照", "房間休眠後，可以接著玩"],
          ["定時器", "回合倒數、清掉閒置的房間"]
        ] }
      ],
      base: [
        { kind: "cloud", name: "雲端與架設", where: "", boxes: [
          ["Cloudflare Workers", "網頁和連線用同一個網址"],
          ["Node.js 伺服器", "在自己的電腦開發時使用"],
          ["PWA", "可以加到手機桌面"]
        ] },
        { kind: "dev", name: "開發與測試", where: "", boxes: [
          ["TypeScript", "前後端共用同一套規則"],
          ["Vite", "打包前端"],
          ["自動測試", "檢查規則和多人連線"],
          ["GitHub Actions", "更新程式後自動檢查"]
        ] }
      ]
    },
    shot: true, image: "board-game.jpg", width: 1688, height: 1560,
    alt: "狼人殺的兩支手機畫面。兩位玩家在同一個房間，看到同一個 3D 夜晚小鎮，但下方可以做的動作不同。"
  },
  {
    id: "wolf-night",
    tab: "大野狼",
    title: "大野狼來了：兩支手機一起玩",
    status: "個人作品，用 AI 提示詞獨立開發",
    links: [["小朋友的手機", "https://altcow.github.io/WolfNight/"], ["家長的手機", "https://altcow.github.io/WolfNight/parent.html"]],
    intro: "小朋友在一支手機上躲大野狼，家長用另一支手機看狀況，隨時叫狼出現或走開。",
    problem: "",
    why: "",
    dropped: "",
    arch: {
      main: [
        { kind: "front", name: "小朋友的手機", where: "遊戲畫面，產生 6 位數配對碼", boxes: [
          ["Three.js", "畫 3D 房間和大野狼"],
          ["JavaScript", "狼的行動、躲藏、抓到判定"],
          ["Web Audio", "即時合成狼叫和腳步聲"],
          ["麥克風", "家長開啟後，狼會聽到聲音"]
        ] },
        { link: "送出狀態|收到指令" },
        { kind: "back", name: "中間的雲端", where: "Firebase，不用自己架伺服器", boxes: [
          ["Realtime Database", "兩邊寫入，另一邊馬上收到"],
          ["房間", "用配對碼把兩支手機連在一起"],
          ["匿名登入", "不用註冊帳號"]
        ] },
        { link: "看到狀態|下指令" },
        { kind: "front", name: "家長的手機", where: "遙控畫面，輸入配對碼", boxes: [
          ["即時狀態", "狼在哪裡、小朋友幾顆星"],
          ["遙控按鈕", "叫狼出現、走開、暫停"],
          ["設定", "嚇人程度、音量、麥克風"],
          ["互動紀錄", "看剛剛發生什麼事"]
        ] }
      ],
      base: [
        { kind: "cloud", name: "雲端與架設", where: "", boxes: [
          ["GitHub Pages", "放網頁檔案，打開網址就能用"],
          ["Service Worker", "沒網路時，小朋友的手機可以單獨玩"],
          ["PWA", "可以加到手機桌面"]
        ] }
      ]
    },
    shot: true, image: "wolf-night.jpg", width: 1600, height: 1410,
    alt: "兩支手機的畫面。左邊是小朋友的遊戲，大野狼在房間裡走動；右邊是家長的遙控畫面，有叫狼發現小孩、叫狼走開、暫停和嚇人程度。"
  },
  {
    id: "happy-academy",
    tab: "兒童英語練習",
    title: "快樂學園：兒童英語練習",
    status: "個人作品，用 AI 提示詞獨立開發",
    links: [["開始玩", "https://altcow.github.io/happy-academy-web/"]],
    intro: "給 3 到 6 歲的孩子，用點一點、拖一拖的小遊戲學英語和數字，每一題都有語音。",
    problem: "孩子會亂點換關和字幕按鈕，玩到一半關卡一直跳。所以把換關按鈕從關卡畫面拿掉，換關和字幕交給家長控制。",
    why: "家長用自己的手機掃一次 QR，或輸入 6 位數字，就能遙控孩子的 iPad。指令由 Firebase 轉送，只傳換關、字幕和目前位置，不傳學習紀錄。",
    dropped: "兩台直接連線（WebRTC）。它要互相掃兩次 QR，但遙控只是單向下指令，步驟太多。",
    arch: {
      main: [
        { kind: "front", name: "前端", where: "iPad 或手機的瀏覽器", boxes: [
          ["Vue 3＋TypeScript", "地圖、關卡、家長區"],
          ["10 種遊戲元件", "點選、拖曳、拼圖等玩法"],
          ["Pinia、Vue Router", "管理狀態和換頁"],
          ["Web Audio", "播放語音和音效"]
        ] },
        { link: "讀題目|存進度" },
        { kind: "data", name: "資料", where: "跟著網頁下載，進度留在裝置", boxes: [
          ["JSON 題庫", "每一關的題目"],
          ["m4a 語音", "每一句先錄好"],
          ["localStorage", "孩子的學習進度"]
        ] },
        { kind: "none", name: "後端：不需要", where: "平常不連伺服器，家長用手機遙控時才連 Firebase。", boxes: [] }
      ],
      base: [
        { kind: "ext", name: "外部服務", where: "", boxes: [
          ["Firebase", "把家長手機按的「換關、字幕」傳到孩子的 iPad。只在配對遙控時連線，平常玩不會用到"]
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
    shot: true, images: [
      { name: "英文故事《獅子與小老鼠》", image: "happy-lion.jpg", width: 1280, height: 720,
        alt: "英文故事頁。獅子和小老鼠在草地上說話，下方有英文句子 Please let me go, said the mouse. One day, I will help you. 和中文翻譯。" },
      { name: "學區地圖", image: "happy-academy.jpg", width: 1280, height: 720,
        alt: "快樂學園的地圖畫面。中間是知識樹，周圍有數字穀倉、ABC 樹屋、形狀城堡、動物園和故事屋。" }
    ],
    creditNote: "這是非商業的個人作品。以下語音來自他人，其他素材的來源列在遊戲裡的「家長區 → 版權與致謝」。",
    credits: [
      ["英文單音 12 個（th、ar、oi 等）", "Philip Neal Whitman，俄亥俄州立大學 Intercultural English Language Programs", "CC BY-NC", "https://ielp.ehe.osu.edu/IPA_English", "從 PDF 取出並剪輯，部分由兩個單音接成"],
      ["英文單音 3 個（ng、長短 oo）", "Peter Isotalo、Denelson83，Wikimedia Commons", "CC BY-SA 3.0", "https://creativecommons.org/licenses/by-sa/3.0/", "剪輯過，剪輯後的檔案同樣以 CC BY-SA 3.0 提供"],
      ["英文單音 3 個（sh、ch、長 e）", "Copyright (c) 2020, Curious Learning（Feed the Monster）", "BSD 2-Clause", "https://github.com/curiouslearning/ftm-languagepacks/blob/master/LICENSE", "剪去靜音、調整音量"]
    ]
  }
];
