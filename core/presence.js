/* 浮空群島「誰在哪間教室」：
   - 在線人數：Supabase Realtime Presence，只在記憶體裡同步，不存資料，關掉網頁幾秒內就消失。
   - 累計人次：每個分頁進入一間教室記一次（重新整理不重複記），存在 Supabase 的 fi_visits，只有場次、教室、時間。
   - 完全匿名：每個分頁一個隨機代號與小人顏色，不收姓名、帳號或任何個資。
   - 連不上網路或 Supabase 時，頁面照常可用，只是不顯示人數。 */
window.PRESENCE = (function () {
  const URL = 'https://fcstpyiggvhduaztwlrf.supabase.co';
  const KEY = 'sb_publishable_6Xo2ujpvxUS3fblNYpw7iA_2No_Ja34'; // publishable key，本來就設計成可公開
  const LIB = 'https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2/dist/umd/supabase.min.js';
  const COLORS = ['#7a5cc7', '#d9654b', '#3f8f6b', '#2f78b7', '#c58a1e', '#c0507f', '#5a8f2f', '#8a5a3c'];

  const store = (k, make) => { try { let v = sessionStorage.getItem(k); if (v == null) { v = make(); sessionStorage.setItem(k, v); } return v; } catch (e) { return make(); } };
  const me = store('fi-me', () => Math.random().toString(36).slice(2, 10));
  const look = +store('fi-look', () => String(Math.floor(Math.random() * COLORS.length)));

  function loadLib() {
    if (window.supabase && window.supabase.createClient) return Promise.resolve();
    return new Promise((ok, fail) => { const s = document.createElement('script'); s.src = LIB; s.onload = ok; s.onerror = fail; document.head.appendChild(s); });
  }

  /* 小人物：帽子＋臉＋袍子，顏色依 look */
  function figure(n, mine) {
    const c = COLORS[n % COLORS.length];
    const w = document.createElement('span');
    w.className = 'fi-fig' + (mine ? ' fi-me' : '');
    w.innerHTML = '<svg viewBox="0 0 20 30" aria-hidden="true"><path d="M10 0L15.5 9.5H4.5Z" fill="' + c + '"/><circle cx="10" cy="13" r="4.4" fill="#f7dcc0"/><circle cx="8.5" cy="13" r=".7" fill="#432d21"/><circle cx="11.5" cy="13" r=".7" fill="#432d21"/><path d="M3.5 29Q10 15 16.5 29Z" fill="' + c + '"/></svg>' + (mine ? '<b>你</b>' : '');
    return w;
  }

  /* start({event, island, onChange})：island 是教室代碼（factory…），在地圖頁傳 null。
     onChange 收到 {people:[{key,island,look,mine}], online:{教室:人數}, total, visits:{教室:人次}|null} */
  function start(opt) {
    const state = { people: [], online: {}, total: 0, visits: null };
    let client;
    const emit = () => { try { opt.onChange(state); } catch (e) { console.warn(e); } };
    const refreshVisits = () => client.rpc('fi_visit_counts', { p_event: opt.event }).then(({ data, error }) => {
      if (error) return;
      state.visits = {}; (data || []).forEach(r => { state.visits[r.island] = Number(r.visits); }); emit();
    });
    loadLib().then(() => {
      client = window.supabase.createClient(URL, KEY, { auth: { persistSession: false, autoRefreshToken: false } });
      const ch = client.channel('fi:' + opt.event, { config: { presence: { key: me } } });
      ch.on('presence', { event: 'sync' }, () => {
        const st = ch.presenceState(); const people = [], online = {};
        Object.keys(st).forEach(key => { const m = st[key][st[key].length - 1] || {};
          people.push({ key, island: m.island || null, look: m.look || 0, mine: key === me });
          if (m.island) online[m.island] = (online[m.island] || 0) + 1; });
        state.people = people; state.online = online; state.total = people.length; emit();
      });
      ch.subscribe(s => { if (s === 'SUBSCRIBED') ch.track({ island: opt.island || null, look }); });

      let p = Promise.resolve();
      const flag = 'fi-v-' + opt.event + '-' + opt.island;
      if (opt.island && !store(flag + '-seen', () => '')) {
        p = client.rpc('fi_record_visit', { p_event: opt.event, p_island: opt.island }).then(({ error }) => { if (!error) try { sessionStorage.setItem(flag + '-seen', '1'); } catch (e) {} });
      }
      p.then(refreshVisits);
      setInterval(() => { if (!document.hidden) refreshVisits(); }, 60000);
    }).catch(() => { /* 離線：不顯示人數 */ });
    return state;
  }

  return { start, figure, me, look, COLORS };
})();
