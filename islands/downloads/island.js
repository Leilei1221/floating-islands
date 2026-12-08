/* 島嶼積木：檔案庫（路徑相對於本資料夾） */
WS.island({
  id: 'downloads',
  name: '寶庫島', sub: '檔案庫',
  info: '全天會用到的檔案都在這裡。',
  task: '待補',
  handouts: [
    {label: '上午場講義：高優行政 AI 實戰（網頁）', file: 'files/liujia-morning.html', tv: true},
    {label: '下午場講義：AI 三國鼎立 × 自己建 Skill（網頁）', file: 'files/liujia-afternoon.html', tv: true},
    {label: '工作坊 Skill 清單與簡介（Word）', file: 'files/工作坊Skill清單與簡介.docx'},
    {label: '115高中優質化經費表母版（Excel）', file: 'files/115高中優質化經費表母版.xlsx'},
    {label: '115高中優質化經費表空白匯整版（Excel）', file: 'files/115高中優質化經費表空白匯整版.xlsx'}
  ],
  practice: [
    {label: '練習用經費表-假資料（Excel，budget-auditor 練習用）', file: 'files/練習用經費表-假資料.xlsx'},
    {label: 'activity-register-builder.zip（活動量化登記網頁建置助理）', file: 'files/activity-register-builder.zip'},
    {label: 'event-signup-builder.zip（活動報名與資料收集網頁建置助理）', file: 'files/event-signup-builder.zip'},
    {label: 'budget-assembler（經費表自動組裝助理）', file: 'files/budget-assembler_SKILL.md'},
    {label: 'budget-auditor（經費表健檢助理）', file: 'files/budget-auditor_SKILL.md'}
  ],
  notes: [
    '📌 好用 AI 工具推薦',
    '【拾音 Shiyin】免費開源的會議錄音助手。錄音後自動產生逐字稿、辨識講者、整理摘要與待辦事項。本機處理不上傳，支援 Zoom／Meet／Teams。AI 摘要需自備 API（Claude 或 ChatGPT）。👉 https://shiyin.weibuilds.com',
    '【Typeless】AI 語音輸入工具，講話就能打字。自動去除贅字、修正口誤、整理文句結構，支援 100+ 語言與即時翻譯。免費版每週有限字數，Pro 版年繳 $12/月。全平台可用（Mac／Win／Linux／iOS／Android）。👉 https://www.typeless.com',
    '【Editkin】開源免費的本機影片剪輯器，搭配 AI 助手透過 MCP 傳送剪輯指令，可以先預覽再套用。瀏覽器與桌面版皆可使用，影片不用上傳雲端。👉 https://hao0321.com/works/editkin/',
    '【Notion】免費的全方位工作空間，集文件、資料庫、Wiki、專案管理於一身。教育工作者用學校 email 可申請免費 Education Plus Plan。可連接 Claude 做 AI 問答與自動化。👉 https://www.notion.com'
  ],
  guide: 'bilu'
});
