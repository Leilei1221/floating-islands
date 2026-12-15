/* 島嶼積木：GAS（路徑相對於本資料夾）
   操作圖依原順序排列，保留第 6 至 15 張。 */
WS.island({
  id: 'gas-deploy',
  name: '齒輪工廠島', sub: 'GAS',
  info: '把 AI 給的程式變成學校的網頁。',
  task: '先用 Gemini 製作活動申請與登記網頁，再練習製作一般活動報名表，部署在 GAS 上。',
  handouts: [
    {label: '活動登記示範表單', url: 'https://script.google.com/macros/s/AKfycbwotpbiFN44jYAMn9uxhipk1j5BrL-FIbrVQVbGfKzFY4cTwXYeD-x4fisNpM2dTQa0uA/exec', tv: true},
    {label: 'AI 工作坊報名表', url: 'https://bit.ly/4AQWYDA', tv: true}
  ],
  noteFiles: [{label: 'Gemini × GAS：活動登記與活動報名', file: 'files/gemini-gas-workshop.html', allowClipboard: true}],
  videos: [
    {label: '影片二：用 Skill 建立活動登記網頁', file: 'videos/影片二_用Skill建立活動登記網頁.mp4', note: '3 分 41 秒'},
    {label: '影片二（GAS 操作篇）：用 Apps Script 建立活動登記網頁', file: 'videos/影片二_GAS操作篇_用Apps Script建立活動登記網頁.mp4', note: '三家通用・3 分 55 秒'}
  ],
  page: {
    images: [
      {file: 'images/1794876611217.jpg', caption: '操作圖 6'},
      {file: 'images/1794876718801.jpg', caption: '操作圖 7'},
      {file: 'images/1794876737560.jpg', caption: '操作圖 8'},
      {file: 'images/1794876753295.jpg', caption: '操作圖 9'},
      {file: 'images/1794876766763.jpg', caption: '操作圖 10'},
      {file: 'images/1794876782179.jpg', caption: '操作圖 11'},
      {file: 'images/1794876910933.jpg', caption: '操作圖 12'},
      {file: 'images/1794876972047.jpg', caption: '操作圖 13'},
      {file: 'images/截圖 2026-11-17 上午10.36.43.png', caption: '操作圖 14'},
      {file: 'images/messageImage_1794883068073.jpg', caption: '操作圖 15'}
    ]
  },
  roomArt: 'images/room.jpg',
  guide: 'xiaoxiong'
});
