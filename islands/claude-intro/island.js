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
