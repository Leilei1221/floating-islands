/* 島嶼積木：Claude 入門（路徑相對於本資料夾） */
WS.island({
  id: 'claude-intro',
  name: '工匠工坊島', sub: 'Claude',
  info: '認識 Claude 的帳號、設定與 Skill 操作。',
  handouts: [{label: '講義：Claude 基本設定（6 張圖）＋交辦工作入口、互動網頁分享', page: true}],
  videos: [
    {label: '影片八：Claude 註冊與安裝桌面版、Chrome 擴充功能', file: 'videos/影片八_Claude註冊與安裝桌面版、Chrome擴充功能.mp4', note: '課前・Mac 示範・2 分 33 秒'},
    {label: '影片五：把 Skill 裝進 Claude 網頁版', file: 'videos/影片五_把Skill裝進Claude網頁版.mp4', note: '1 分 54 秒'},
    {label: '影片七：Claude 付費版半自動部署（選看）', file: 'videos/影片七_Claude付費版半自動部署.mp4', note: '需 Pro＋Claude in Chrome・2 分 55 秒'},
    {label: '影片九：在 Claude 桌面版呼叫與修改 Skill', file: 'videos/影片九_在Claude桌面版呼叫與修改Skill.mp4', note: '2 分 55 秒'}
  ],
  practice: [],
  notes: [
    '【個人化設定】Claude：左下角名字 → 設定 → 您的 Claude → 指示｜ChatGPT：頭像 → 設定 → 個人化 → 自訂指示｜Gemini：齒輪 → 個人化智慧服務 → 給 Gemini 的指令（要一條一條按新增）',
    '設定後要開新對話才會生效；指示裡不要放學生個資',
    '【Claude 必做三件事】① 設定 → 功能 → 開「在雲端執行程式碼」 ② 裝桌面版 App ③ 裝 Chrome 擴充功能',
    '【Skill 安裝】外掛程式 → 新增 → 上傳外掛程式（.zip／.skill／.md）',
    '【Skill 呼叫】方法①：輸入 / 選技能｜方法②：按 ＋ → 外掛程式 → 選技能｜方法③：直接用關鍵字說',
    '【連接器】外掛程式 → 連接器 → 顯示全部 → ＋ → 瀏覽器「繼續連接」→ 選帳號 → 看權限「繼續」',
    '【三家對照】專案：Claude Project ／ ChatGPT Projects ／ Gemini Gem→技能｜成品：Artifact ／ Work ／ Canvas｜瀏覽器操作：只有 Claude 有（Claude in Chrome）',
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
      {file: 'images/Claude設定_0_入口.png', caption: 'Claude 設定 0：入口'},
      {file: 'images/Claude設定_1_帳戶.png', caption: 'Claude 設定 1：帳戶'},
      {file: 'images/Claude設定_2_使用量.png', caption: 'Claude 設定 2：使用量'},
      {file: 'images/Claude設定_3_功能.png', caption: 'Claude 設定 3：功能'},
      {file: 'images/Claude設定_4_語言.png', caption: 'Claude 設定 4：語言'},
      {file: 'images/Claude設定_5_贈送朋友.png', caption: 'Claude 設定 5：贈送朋友'},
      {file: 'images/交辦工作入口_3_Claude.png', caption: '交辦工作入口 3：Claude'},
      {file: 'images/互動網頁分享_1_Claude.png', caption: '互動網頁分享 1：Claude'}
    ],
    points: ['先開：設定 → 功能 →「在雲端執行程式碼」，不開就不能用 Skill', '上傳：外掛程式 → 新增 → 上傳外掛程式（.zip／.skill／.md）', '呼叫：輸入「/」選技能，或直接講要做的事', '修改：技能「⋯」→「使用 Claude 編輯」']
  },
  roomArt: 'images/room.jpg',
  guide: 'phoebe'
});
