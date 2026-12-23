// 每個作品一個 tab。新增作品：複製一段 { ... }，改內容，圖片放在同一個資料夾。
// problem、why、dropped 留空字串時，頁面不顯示那一欄。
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
  }
];
