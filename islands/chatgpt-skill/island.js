/* 島嶼積木：ChatGPT（路徑相對於本資料夾） */
WS.island({
  id: 'chatgpt-skill',
  name: '森林法塔島', sub: 'ChatGPT',
  info: '網頁版和桌機版的裝法不一樣。',
  task: '待補',
  handouts: [{label: '講義：互動網頁分享、交辦工作入口（ChatGPT）', page: true}],
  videos: [
    {label: '影片三：把 Skill 裝進 ChatGPT 網頁版', file: 'videos/影片三_把Skill裝進ChatGPT網頁版.mp4', note: '2 分 3 秒'},
    {label: '影片四：把 Skill 裝進 ChatGPT 桌機版', file: 'videos/影片四_把Skill裝進ChatGPT桌機版.mp4', note: '1 分 34 秒'}
  ],
  notes: [
    '【個人化設定】Claude：左下角名字 → 設定 → 您的 Claude → 指示｜ChatGPT：頭像 → 設定 → 個人化 → 自訂指示｜Gemini：齒輪 → 個人化智慧服務 → 給 Gemini 的指令（要一條一條按新增）',
    '設定後要開新對話才會生效；指示裡不要放學生個資',
    '【Skill 安裝・網頁版】探索 GPTs → 搜尋技能名稱 → 點進去 →「開始聊天」或「加入我的 GPTs」',
    '【Skill 呼叫】在對話框輸入 @ → 選擇已安裝的技能名稱 → 輸入指令',
    '【GPTs 轉型中】OpenAI 正將 GPTs 品牌重新定位為「Skills」，過渡期間介面可能有變化',
    '【連接器】頭像 → 設定 → 連接的應用程式 → 選服務 → 授權登入 → 設定權限（建議最小權限）',
    '【ChatGPT 獨家】GPTs 市集、Work（長篇文件＋即時預覽）、Projects（專案管理）、語音模式、Sora（影片生成）',
    '【注意】Canvas 部分功能已整合進 Work；舊版 Plugins 正被 GPTs/Skills 取代；Free 用戶有時會被切到 GPT-4o-mini；Memory 要手動開啟（設定 → 個人化 → 記憶）',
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
      {file: 'images/互動網頁分享_2_ChatGPT.png', caption: '互動網頁分享 2：ChatGPT'},
      {file: 'images/交辦工作入口_2_ChatGPT工作.png', caption: '交辦工作入口 2：ChatGPT 工作'}
    ]
  },
  roomArt: 'images/room.jpg',
  guide: 'jiejie'
});
