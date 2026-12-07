/* 島嶼積木：Gemini（路徑相對於本資料夾） */
WS.island({
  id: 'gemini-skill',
  name: '水晶塔島', sub: 'Gemini',
  info: '把 Skill 裝進 Gemini 並呼叫。',
  task: 'Gemini 安裝與呼叫。',
  handouts: [{label: '講義：交辦工作入口、互動網頁分享（Gemini）', page: true}],
  videos: [
    {label: '影片一：把 Skill 裝進 Gemini', file: 'videos/影片一_把Skill裝進Gemini.mp4', note: '1 分 40 秒'}
  ],
  notes: [
    '【個人化設定】Claude：左下角名字 → 設定 → 您的 Claude → 指示｜ChatGPT：頭像 → 設定 → 個人化 → 自訂指示｜Gemini：齒輪 → 個人化智慧服務 → 給 Gemini 的指令（要一條一條按新增）',
    '設定後要開新對話才會生效；指示裡不要放學生個資',
    '【Skill 安裝・Gemini】齒輪 → Gems → 新建 Gem → 貼上指令 → 儲存 → 回對話選該 Gem',
    '【注意】學校帳號（edu）與個人 Google 帳號的 Gemini 功能不同；部分進階功能需 Gemini Advanced（Google One AI Premium）',
    '【連接器】Gemini 原生整合 Google Workspace：在對話中直接 @ 提及 Google 文件、試算表、簡報，或請它搜尋 Gmail、日曆',
    '【Gemini 獨家】NotebookLM（上傳文件→自動筆記＋摘要＋Podcast）、Canvas（文件協作畫布）、Workspace 深度整合（直接讀寫 Google 文件/試算表/簡報/Gmail）、Gemini Live（語音即時對話）、Veo（影片生成）、Lyria（音樂生成）',
    '【注意】Gems 目前無法分享給他人（不像 ChatGPT 的 GPTs 可公開）；學校帳號可能無法使用 Gems，需切換個人帳號；免費版有每日訊息上限',
    '【驗收 4 點】① 數字算對了嗎 ② 人名日期編號對嗎 ③ 格式對嗎 ④ 有沒有標「待確認」（沒標不代表全對）'
  ],
  prompts: [
    {label: '個人化設定範例（三家通用，把○○改成你的名字）', text: '1. 請以繁體中文回答問題\n2. 談論課程請用表格\n3. 每次回應都要先說「○○美女/帥哥您好」\n4. 請以正確性為最重要的考量'},
    {label: 'Prompt 1：整理高優計畫（三家通用）', text: '我是高中優質化計畫的承辦人。\n請幫我讀取附件中的計畫書，整理成以下表格：\n\n| 子計畫編號 | 子計畫名稱 | 負責人 | 經費（元） | 預計辦理時間 | 量化指標 |\n\n請用繁體中文，數字用半形。如果有資料不確定的地方，請標註「待確認」。'},
    {label: 'Prompt 2：產出活動簽呈（三家通用）', text: '請幫我寫一份高優計畫的活動簽呈，資訊如下：\n- 子計畫：A2-8 社區共好\n- 活動名稱：社區健康促進講座\n- 日期：115年3月15日（六）\n- 時間：09:00-12:00\n- 地點：本校視聽教室\n- 講師：○○大學○○教授\n- 參加人數：預計 40 人\n- 經費來源：高優計畫 A2-8\n\n請依教育部公文格式撰寫，含主旨、說明、擬辦。'},
    {label: 'Prompt 3：製作活動量化登記網頁（搭配 Skill，三家通用）', text: '（安裝 activity-register-builder Skill 後）\n請幫我建立「社區健康促進講座」的活動量化登記網頁，\n學校是「國立○○高中」，115學年度。'}
  ],
  page: {
    images: [
      {file: 'images/交辦工作入口_1_Gemini任務.png', caption: '交辦工作入口 1：Gemini 任務'},
      {file: 'images/互動網頁分享_3_Gemini.png', caption: '互動網頁分享 3：Gemini'}
    ]
  },
  roomArt: 'images/room.jpg',
  guide: 'odin'
});
