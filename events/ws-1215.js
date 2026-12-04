/* 場次通行證：115-1 行政數位轉化工作坊（12/15 中南場、12/16 北東場）
   slots：地圖上的島位 → 要放的島嶼積木。沒列出的島位顯示「本場未開放」。
   overrides：只改這一場的文字（島名、任務、段落、繳交方式）。 */
WS.setEvent({
  id: 'ws-1215',
  title: '行政數位轉化工作坊',
  sub: '12/15 中南場 彰化女中圖書館 4 樓｜12/16 北東場 師大附中新民樓寰宇教室｜09:10–16:10',
  slots: {
    treasury: 'downloads', workshop: 'claude-intro', forest: 'chatgpt-skill', crystal: 'gemini-skill',
    factory: 'gas-deploy', portal: 'connectors', farm: 'excel-budget', observatory: 'budget-tracking'
  },
  overrides: {
    workshop: {slot: '開場＋操作課 ④',
      task: '開場：完成 Claude 申請帳號、登入，認識成品、專案、Skill、連接器等操作設定。操作課 ④：在 Claude 安裝、呼叫、編輯 Skill，並設計自己的 Skill。'},
    farm: {slot: '第 5 節'}, observatory: {slot: '第 6 節・付費版示範'},
    factory: {slot: '操作課 ②③'}, crystal: {slot: '操作課 ①②'}
  }
});
