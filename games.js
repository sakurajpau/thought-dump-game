/*
 * KoKoRo 潜在意識ゲームの一覧と公開月。
 * - from: その月の1日（日本時間）から「ほかの潜在意識ゲーム」や games.html に出ます。
 * - 公開前のゲームも URL を直接開けば遊べます（LINE のメニューから直接リンクできます）。
 * - URL に ?preview をつけて開くと、その端末では公開前のゲームもすべて表示されます（?preview=0 で解除）。
 * 新しいゲームを足すときは、ここに1行足すだけで全ページのリンクに反映されます。
 */
(function () {
  var GAMES = [
    { href: 'subconscious.html', name: '潜在意識カード',          sub: '直感で1枚ひく',         from: '2026-12' },
    { href: 'twoway.html',       name: '直感ふたつの道',          sub: '3秒で選ぶ二択',         from: '2027-01' },
    { href: 'forest.html',       name: 'こころの森の散歩',        sub: 'イメージの旅',          from: '2027-01' },
    { href: 'color.html',        name: 'こころの色えらび',        sub: '直感で選ぶ5つの色',     from: '2027-02' },
    { href: 'sentence.html',     name: '「ほんとうは」文章完成',  sub: '書き出しの続きを書く',  from: '2027-02' },
    { href: 'association.html',  name: '連想ことばゲーム',        sub: 'ことばの連想から',      from: '2027-03' },
    { href: 'bodymap.html',      name: 'からだの声マップ',        sub: 'からだのサインを聴く',  from: '2027-03' },
    { href: 'inkblot.html',      name: 'インクのしみ',            sub: 'なにに見える？',        from: '2027-04' },
    { href: 'hakoniwa.html',     name: 'こころの箱庭',            sub: 'ちいさな世界をつくる',  from: '2027-04' },
    { href: 'dream.html',        name: '夢のかけら日記',          sub: '夢のしるしを読む',      from: '2027-05' },
    { href: 'innerchild.html',   name: '小さなわたしとの対話',    sub: '内なる子に話しかける',  from: '2027-05' },
    { href: 'weather.html',      name: 'こころの天気予報',        sub: '毎日の心の天気',        from: '2027-06' },
    { href: 'circles.html',      name: '境界線の円',              sub: '人との心の距離',        from: '2027-06' },
    { href: 'balloon.html',      name: '手放しの風船',            sub: '気がかりを空へ',        from: '2027-07' },
    { href: 'mirror.html',       name: 'ゆるせない人は鏡',        sub: '苦手な人が映すもの',    from: '2027-07' },
    { href: 'feelings.html',     name: '感情の名前さがし',        sub: 'もやもやに名前を',      from: '2027-08' },
    { href: 'parts.html',        name: 'こころの中の住人たち',    sub: '内なる声を聴く',        from: '2027-08' },
    { href: 'doors.html',        name: '三つの扉',                sub: 'みじかいイメージの旅',  from: '2027-09' },
    { href: 'lifeline.html',     name: '人生の山と谷',            sub: 'これまでの線を描く',    from: '2027-09' },
    { href: 'omamori.html',      name: 'ことばのお守り',          sub: '自分だけのことば',      from: '2027-10' },
    { href: 'beliefs.html',      name: '思いこみのメガネ',        sub: '「〜すべき」をほどく',  from: '2027-10' },
    { href: 'energy.html',       name: 'エネルギーの出入り帳',    sub: '満たすもの・減らすもの', from: '2027-11' },
    { href: 'letter.html',       name: '出さない手紙',            sub: '言えなかったことばを',  from: '2027-11' },
    { href: 'goodthings.html',   name: '今日の3つのよかった',     sub: '寝る前の小さな瓶',      from: '2027-12' },
    { href: 'future.html',       name: '未来のわたしからの手紙',  sub: '1年後の自分から',       from: '2027-12' },
    { href: 'kuchiguse.html',    name: '口ぐせの書きかえ',        sub: 'いつものことばを見直す', from: '2028-01' },
    { href: 'council.html',      name: '自分会議',                sub: 'ふたつの気持ちを話させる', from: '2028-01' },
    { href: 'mask.html',         name: '仮面と素顔',              sub: '外の顔と本音',          from: '2028-02' },
    { href: 'rooms.html',        name: 'こころの部屋の片づけ',    sub: 'しまいこんだ気持ち',    from: '2028-02' },
    { href: 'stars.html',        name: 'わたしの星座',            sub: '強みをつなぐ',          from: '2028-03' },
    { href: 'plant.html',        name: 'こころの植物を育てる',    sub: '30日のひとこと',        from: '2028-03' }
  ];

  function thisMonth() {
    // 日本時間の年月（YYYY-MM）
    var d = new Date(Date.now() + 9 * 3600 * 1000);
    return d.getUTCFullYear() + '-' + String(d.getUTCMonth() + 1).padStart(2, '0');
  }
  var preview = false;
  try {
    var q = new URLSearchParams(location.search);
    if (q.has('preview')) {
      if (q.get('preview') === '0') localStorage.removeItem('kokoro-preview');
      else localStorage.setItem('kokoro-preview', '1');
    }
    preview = localStorage.getItem('kokoro-preview') === '1';
  } catch (e) {}

  var month = thisMonth();
  var self = (location.pathname.split('/').pop() || 'index.html');
  function esc(s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function isOpen(g) { return preview || g.from <= month; }

  window.KOKORO = {
    games: GAMES,
    month: month,
    preview: preview,
    isOpen: isOpen,
    released: function () { return GAMES.filter(isOpen); },
    upcoming: function () { return GAMES.filter(function (g) { return !isOpen(g); }); },
    others: function () { return GAMES.filter(function (g) { return isOpen(g) && g.href !== self; }); }
  };

  // 各ページの「ほかの潜在意識ゲーム」欄を、公開ずみのゲームだけで描きなおす。
  // ページ側があとから描きかえても、そのたびに描きなおす。
  var GRID = '.more-games, .games';
  var MINI = '.more-mini, .games-mini';
  function paint(el, html, hideTarget, empty) {
    if (el.__kokoro === el.innerHTML && el.__kokoroHtml === html) return;
    el.innerHTML = html;
    el.__kokoro = el.innerHTML;
    el.__kokoroHtml = html;
    if (hideTarget) hideTarget.style.display = empty ? 'none' : '';
  }
  var MAX = 6; // ここに並べる数。多いときは新しいものから6本＋「ぜんぶ見る」
  function render() {
    var all = window.KOKORO.others();
    var empty = all.length === 0;
    var list = all.slice().reverse().slice(0, MAX);
    var more = all.length > MAX;
    var grid = list.map(function (g) {
      return '<a href="' + g.href + '">' + esc(g.name) + '<small>' + esc(g.sub) + '</small></a>';
    }).join('') + (more ? '<a href="games.html">ぜんぶ見る<small>' + (all.length + 1) + '本のゲーム一覧</small></a>' : '');
    var links = list.map(function (g) { return '<a href="' + g.href + '">' + esc(g.name) + '</a>'; }).join('') +
      (more ? '<a href="games.html">ぜんぶ見る</a>' : '');
    document.querySelectorAll(GRID).forEach(function (el) {
      paint(el, grid, el.closest('.card') || el, empty);
    });
    document.querySelectorAll(MINI).forEach(function (el) {
      var prefix = el.classList.contains('games-mini') ? 'ほかの潜在意識ゲーム<br>' : 'ほかのゲーム：';
      paint(el, empty ? '' : prefix + links, el, empty);
    });
  }
  function start() {
    render();
    new MutationObserver(render).observe(document.body, { childList: true, subtree: true });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start);
  else start();
})();
