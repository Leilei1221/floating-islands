/* 浮空群島載入器：讀取「場次通行證」與它用到的「島嶼積木」。
   本機直接開啟（file://）也能用，所以用 <script> 載入，不用 fetch。 */
window.WS = {
  islands: {}, event: null,
  island(o) { this.islands[o.id] = o; },
  setEvent(o) { this.event = o; },
  eventId() {
    const q = new URLSearchParams(location.search).get('event') || '';
    return /^[a-z0-9-]{1,40}$/.test(q) ? q : 'ws-1215';
  },
  loadEvent(prefix, version) {
    const query = version ? '?v=' + encodeURIComponent(version) : '';
    document.write('<script src="' + prefix + 'events/' + this.eventId() + '.js' + query + '"><\/script>');
  },
  loadIslands(prefix, version) {
    if (!this.event) return;
    const ids = [...new Set(Object.values(this.event.slots || {}))];
    const query = version ? '?v=' + encodeURIComponent(version) : '';
    for (const id of ids) if (/^[a-z0-9-]{1,40}$/.test(id))
      document.write('<script src="' + prefix + 'islands/' + id + '/island.js' + query + '"><\/script>');
  },
  build(prefix) {
    const out = {}, e = this.event || {slots:{}};
    for (const [slot, mid] of Object.entries(e.slots || {})) {
      const m = this.islands[mid];
      out[slot] = m
        ? Object.assign({}, m, (e.overrides || {})[slot] || {}, {module: mid, base: prefix + 'islands/' + mid + '/'})
        : {name: '找不到積木', info: '這場設定了「' + mid + '」，但 islands/' + mid + '/island.js 不存在。', missing: true};
    }
    return out;
  }
};
