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
  welcome: {
    title: '歡迎登島',
    lead: '歡迎來到行政數位轉化工作坊。從點名、座位表、簽到等日常工作出發，認識 AI Skill 與連接器，練習把活動登記與報名流程做成可用的工具。',
    sections: [
      {title: '先到寶庫島', items: [
        '電視牆有上午、下午場講義。',
        '圖書館可下載 AI 與 Muse 的 Skill，筆記區有五支 Skill 的使用說明與工具連結。'
      ]},
      {title: '怎麼走', items: [
        '點地圖上的島名，再按「走進教室」，可查看該島的教材。',
        '想關閉這張卡片，按右上角「關閉」。按「回到全圖」可回到群島總覽。'
      ]}
    ]
  },
  overrides: {
    treasury: {
      sub: 'AI 與 Muse Skill',
      info: '到圖書館下載工作坊的 AI 與 Muse Skill。',
      task: '',
      handouts: [
        {label: '上午場講義：高優行政 AI 實戰（網頁）', file: 'files/ws-1215-morning.html', tv: true},
        {label: '下午場講義：Excel 經費表實戰與 Skill 製作（網頁）', file: 'files/ws-1215-afternoon.html', tv: true}
      ],
      practice: [{label: '練習用的經費審查檔案（示範用 Excel）', file: 'files/假預算經費表（示範用）.xlsx'}],
      noteFiles: [{label: '高優行政五支 Skill 使用說明', file: 'files/youhao-skill-guide.html'}],
      librarySections: [
        {
          title: 'AI 區',
          folder: 'ai',
          description: '在 Claude 安裝時，請逐一上傳各支 Skill 的 ZIP。下載整包後，先解壓縮取得五個安裝檔。要使用經費控帳或成果報告時，先完成活動簽呈 Skill 的首次設定。',
          bundle: 'workshop-ai-skills.zip',
          skills: [
            {file: 'budget-assembler.zip', title: '經費表自動組裝助理', description: '把各子計畫的 Excel 經費表組成彙整母版，保留概算表公式。'},
            {file: 'budget-auditor.zip', title: '經費健檢助理', description: '檢查經費項目、計算、分類與比例上限，並產出健檢報告。'},
            {file: 'youhao-ledger.zip', title: '經費控帳助理', description: '登記支出、查餘額與核銷對帳。'},
            {file: 'youhao-result-report.zip', title: '成果報告助理（預覽版）', description: '逐步撰寫單一分支計畫的成果報告。'},
            {file: 'youhao-signoff.zip', title: '活動簽呈助理', description: '起草活動簽呈與活動說明，並依計畫資料核對經費。附件未含產生 Word 用的兩份範本。'}
          ]
        },
        {
          title: 'Muse 區',
          folder: 'muse',
          description: '下載整包後，先解壓縮取得五個 Muse 專用 .skill 檔。學員版首次使用請依檔案內的說明匯入本校資料。',
          bundle: 'workshop-muse-skills.zip',
          skills: [
            {file: 'budget-assembler.skill', title: '經費表自動組裝助理', description: '組裝各子計畫的 Excel 經費表，保留概算表公式。'},
            {file: 'budget-auditor.skill', title: '經費健檢助理', description: '檢查費用項目、計算、分類與比例上限。'},
            {file: 'hlhs-youhao-ledger-learner.skill', title: '經費控帳助理（學員版）', description: '登記支出、查餘額與核銷對帳。'},
            {file: 'hlhs-youhao-result-report-learner.skill', title: '成果報告助理（學員預覽版）', description: '逐步撰寫單一分支計畫的成果報告。'},
            {file: 'hlhs-youhao-signoff-learner.skill', title: '活動簽呈助理（學員版）', description: '起草活動簽呈和活動說明，並依計畫核對經費。'}
          ]
        }
      ]
    },
    workshop: {name: 'Claude AI島', slot: '開場＋操作課 ④',
      task: '開場：完成 Claude 申請帳號、登入，認識成品、專案、Skill、連接器等操作設定。操作課 ④：在 Claude 安裝、呼叫、編輯 Skill，並設計自己的 Skill。'},
    farm: {name: 'Excel 預算區', slot: '第 5 節'}, observatory: {name: 'Muse AI', slot: '第 6 節・付費版示範'},
    factory: {name: 'GAS自動化', slot: '操作課 ②③'}, crystal: {name: 'gemini AI', slot: '操作課 ①②'},
    forest: {name: 'chatgpt AI'},
    portal: {name: '連接器設定'}
  }
});
