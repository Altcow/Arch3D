// 每個作品一個 tab。新增作品：複製一段 { ... }，改內容，圖片放在同一個資料夾。
// problem、why、dropped 留空字串時，頁面不顯示那一欄。
// shot: true 表示圖片是實際畫面，放在流程上面；沒寫就是架構圖，放在流程下面。圖片一律用靜態截圖。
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
    flows: [
      { name: "有人提問時", steps: [
        ["Vue", "使用者輸入問題"],
        ["C# API", "收下問題"],
        ["Ollama", "把問題轉成向量"],
        ["PostgreSQL", "找最相近的段落"],
        ["外部 AI", "照段落寫出答案"],
        ["Vue", "顯示答案"]
      ]},
      { name: "上傳文件時", steps: [
        ["Vue", "上傳文件"],
        ["C# API", "收下文件"],
        ["Ollama", "把段落轉成向量"],
        ["PostgreSQL", "存段落和向量"]
      ]}
    ],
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
    flows: [
      { name: "一張訂單怎麼走", steps: [
        ["客戶訂單", "業務輸入訂單"],
        ["工單", "生管開工單、算用料"],
        ["甘特圖", "排出每一站的時間"],
        ["品檢", "放行，或先扣住"],
        ["出貨、會計", "出貨後進入帳務"]
      ]},
      { name: "按下查詢時", steps: [
        ["Vue 3", "使用者操作畫面"],
        ["ASP.NET Core API", "確認登入和權限"],
        ["EF Core、Dapper", "分別查單筆和報表"],
        ["SQL Server", "讀出訂單和工單"],
        ["Vue 3", "畫出甘特圖"]
      ]}
    ],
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
    flows: [
      { name: "蓋一棟房子時", steps: [
        ["畫面", "玩家選建築、點位置"],
        ["JavaScript", "檢查材料，扣掉資源"],
        ["計分規則", "重算繁榮度和人口"],
        ["WebGL", "重畫整座城"],
        ["瀏覽器儲存", "每 10 秒自動存檔"]
      ]},
      { name: "下次再打開時", steps: [
        ["Service Worker", "沒網路也能開啟"],
        ["瀏覽器儲存", "讀回上次的城"],
        ["JavaScript", "補算離開時的收成"],
        ["WebGL", "畫出城市，接著玩"]
      ]}
    ],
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
    flows: [
      { name: "抽卡時", steps: [
        ["畫面", "玩家選卡池、按 10 抽"],
        ["JavaScript", "檢查還剩幾抽"],
        ["抽卡規則", "用機率和保底決定品階"],
        ["HTML、CSS", "把卡片一張張翻開"],
        ["瀏覽器儲存", "武將存進名冊"]
      ]},
      { name: "在大地圖出征時", steps: [
        ["Canvas", "畫出六邊形地圖"],
        ["畫面", "玩家選目標格和隊伍"],
        ["找路程式", "算出路線和時間"],
        ["行軍計時", "離線時也會繼續走"],
        ["戰鬥引擎", "抵達後算出勝負"],
        ["戰報", "記下結果，可以重播"]
      ]}
    ],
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
    flows: [
      { name: "施放一個法術時", steps: [
        ["鍵盤、搖桿、觸控", "玩家選法術、瞄準"],
        ["JavaScript", "檢查魔力和冷卻時間"],
        ["Three.js", "畫出 3D 角色和火焰"],
        ["JavaScript", "判斷打中誰、扣多少血"]
      ]},
      { name: "多人對戰時", steps: [
        ["畫面", "房主開房，朋友輸入房號"],
        ["Firebase", "轉送每個人的位置和招式"],
        ["攻擊的人", "判斷有沒有打中"],
        ["被打的人", "扣自己的血量"],
        ["房主", "結算這一回合"]
      ]}
    ],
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
    flows: [
      { name: "孩子玩一關時", steps: [
        ["Vue", "在地圖上選一棟房子"],
        ["JSON 題庫", "讀出這一關的題目"],
        ["遊戲元件", "從 10 種玩法載入一種"],
        ["Web Audio", "播放題目語音"],
        ["瀏覽器儲存", "記住學習進度"]
      ]},
      { name: "新增一關時", steps: [
        ["JSON 題庫", "寫好題目"],
        ["Kokoro", "把句子變成語音"],
        ["Ajv", "檢查題目格式"],
        ["Vitest", "自動測試"],
        ["Vite", "打包成網頁"]
      ]}
    ],
    shot: true, image: "happy-academy.jpg", width: 1280, height: 720,
    alt: "快樂學園的地圖畫面。中間是知識樹，周圍有數字穀倉、ABC 樹屋、形狀城堡、動物園和故事屋。"
  }
];
