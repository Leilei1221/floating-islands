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
  overrides: {
    workshop: {slot: '上午一',
      task: '看範本 Skill 跑一次，再挑一項自己的高優工作，用反推法或對話法建立自己的 Skill；範本 Skill 帶回校改成自己學校版。'},
    portal: {slot: '上午二'}
  }
});
