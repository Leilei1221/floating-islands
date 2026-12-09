/* 場次通行證：六家高中 高中優質化AI數位雲端推動實務－增能工作坊（試行場）
   島位安排為暫定，待蕾蕾確認。 */
WS.setEvent({
  id: 'liujia-1209',
  title: '高中優質化AI數位雲端推動實務－增能工作坊',
  sub: '六家高中竹韻樓 2F 會議室｜12/9（三）09:30–15:30',
  slots: {
    treasury: 'downloads', workshop: 'claude-intro', crystal: 'gemini-skill',
    factory: 'gas-deploy', portal: 'connectors', farm: 'excel-budget'
  },
  welcome: {
    title: '歡迎登島',
    lead: '今天是一整天的 AI 行政實戰。上午認識 Claude 的連接器與 Skill，並看講師示範高優行政流程；下午每個人選一項自己的工作，建立自己的 Skill。這裡是上課時的資料站，回學校後也能再來看。',
    sections: [
      {title: '先做這件事', items: [
        '點「寶庫島」→「走進教室」→ 電視牆，開今天的講義（上午場、下午場）',
        '練習用經費表和 Skill 檔，在寶庫島的圖書館下載'
      ]},
      {title: '怎麼走', items: [
        '點地圖上的島名，這裡會顯示這座島的說明',
        '按「走進教室」，裡面有圖書館、電視牆、筆記區',
        '島名被這張卡片擋住時，先按卡片右上角「關閉」',
        '按右上角「回到全圖」，回到整個群島'
      ]}
    ]
  },
  overrides: {
    workshop: {slot: '上午一',
      task: '看範本 Skill 跑一次，再挑一項自己的高優工作，用反推法或對話法建立自己的 Skill；範本 Skill 帶回校改成自己學校版。'},
    portal: {slot: '上午二'},
    /* 寶庫島練習區：六家場多一個公文 Skill（覆寫會整份換掉，所以原本 5 項也要列；改 islands/downloads/island.js 的 practice 時這裡要同步） */
    treasury: {practice: [
      {label: '練習用經費表-假資料（Excel，budget-auditor 練習用）', file: 'files/練習用經費表-假資料.xlsx'},
      {label: 'activity-register-builder.zip（活動量化登記網頁建置助理）', file: 'files/activity-register-builder.zip'},
      {label: 'event-signup-builder.zip（活動報名與資料收集網頁建置助理）', file: 'files/event-signup-builder.zip'},
      {label: 'budget-assembler（經費表自動組裝助理）', file: 'files/budget-assembler_SKILL.md'},
      {label: 'budget-auditor（經費表健檢助理）', file: 'files/budget-auditor_SKILL.md'},
      {label: 'official-doc-writer.skill（公文自動生成助理：簽呈、活動說明、函覆）', file: 'files/official-doc-writer.skill'}
    ]}
  }
});
