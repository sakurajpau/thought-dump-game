/*
 * KoKoRo 潜在意識ゲームの一覧。
 * - 2週間ごとに1本ずつ、上から順番に自動で入れかわります（日本時間。START の日から数えます）。
 *   最後まで行ったら、最初に戻ります。
 *   LINE のメニューには games.html を1つ入れておくだけで、いまの1本が表示されます。
 * - いま以外のゲームも、URL を直接開けば遊べます（一覧やリンクに出ないだけ）。
 * - URL に ?preview をつけて開くと、その端末ではすべてのゲームが表示されます（?preview=0 で解除）。
 * 新しいゲームを足すときは、ここに1行足すだけで全ページのリンクに反映されます。
 * （from は以前の「月ごと」の名残で、いまは使っていません）
 */
(function () {
  var GAMES = [
    { href: 'subconscious.html', name: '潜在意識カード',          sub: '直感で1枚ひく',         from: '2026-11' },
    { href: 'twoway.html',       name: '直感ふたつの道',          sub: '直感で選ぶ二択',         from: '2026-12' },
    { href: 'forest.html',       name: 'こころの森の散歩',        sub: 'イメージの旅',          from: '2026-12' },
    { href: 'color.html',        name: 'こころの色えらび',        sub: '直感で選ぶ5つの色',     from: '2027-01' },
    { href: 'sentence.html',     name: '「ほんとうは」文章完成',  sub: '書き出しの続きを書く',  from: '2027-01' },
    { href: 'association.html',  name: '連想ことばゲーム',        sub: 'ことばの連想から',      from: '2027-02' },
    { href: 'bodymap.html',      name: 'からだの声マップ',        sub: 'からだのサインを聴く',  from: '2027-02' },
    { href: 'inkblot.html',      name: 'インクのしみ',            sub: 'なにに見える？',        from: '2027-03' },
    { href: 'hakoniwa.html',     name: 'こころの箱庭',            sub: 'ちいさな世界をつくる',  from: '2027-03' },
    { href: 'dream.html',        name: '夢のかけら日記',          sub: '夢のしるしを読む',      from: '2027-04' },
    { href: 'innerchild.html',   name: '小さなわたしとの対話',    sub: '内なる子に話しかける',  from: '2027-04' },
    { href: 'weather.html',      name: 'こころの天気予報',        sub: '毎日の心の天気',        from: '2027-05' },
    { href: 'circles.html',      name: '境界線の円',              sub: '人との心の距離',        from: '2027-05' },
    { href: 'balloon.html',      name: '手放しの風船',            sub: '気がかりを空へ',        from: '2027-06' },
    { href: 'mirror.html',       name: 'ゆるせない人は鏡',        sub: '苦手な人が映すもの',    from: '2027-06' },
    { href: 'feelings.html',     name: '感情の名前さがし',        sub: 'もやもやに名前を',      from: '2027-07' },
    { href: 'parts.html',        name: 'こころの中の住人たち',    sub: '内なる声を聴く',        from: '2027-07' },
    { href: 'doors.html',        name: '三つの扉',                sub: 'みじかいイメージの旅',  from: '2027-08' },
    { href: 'lifeline.html',     name: '人生の山と谷',            sub: 'これまでの線を描く',    from: '2027-08' },
    { href: 'omamori.html',      name: 'ことばのお守り',          sub: '自分だけのことば',      from: '2027-09' },
    { href: 'beliefs.html',      name: '思いこみのメガネ',        sub: '「〜すべき」をほどく',  from: '2027-09' },
    { href: 'energy.html',       name: 'エネルギーの出入り帳',    sub: '満たすもの・減らすもの', from: '2027-10' },
    { href: 'letter.html',       name: '出さない手紙',            sub: '言えなかったことばを',  from: '2027-10' },
    { href: 'goodthings.html',   name: '今日の3つのよかった',     sub: '寝る前の小さな瓶',      from: '2027-11' },
    { href: 'future.html',       name: '未来のわたしからの手紙',  sub: '1年後の自分から',       from: '2027-11' },
    { href: 'kuchiguse.html',    name: '口ぐせの書きかえ',        sub: 'いつものことばを見直す', from: '2027-12' },
    { href: 'council.html',      name: '自分会議',                sub: 'ふたつの気持ちを話させる', from: '2027-12' },
    { href: 'mask.html',         name: '仮面と素顔',              sub: '外の顔と本音',          from: '2028-01' },
    { href: 'rooms.html',        name: 'こころの部屋の片づけ',    sub: 'しまいこんだ気持ち',    from: '2028-01' },
    { href: 'stars.html',        name: 'わたしの星座',            sub: '強みをつなぐ',          from: '2028-02' },
    { href: 'plant.html',        name: 'こころの植物を育てる',    sub: '30日のひとこと',        from: '2028-02' },
    { href: 'coin.html',         name: '迷ったらコイン',          sub: '表と裏で本音を知る',    from: '2028-03' },
    { href: 'freewrite.html',    name: '止まらないペン',          sub: '3分間、書きつづける',   from: '2028-03' },
    { href: 'treasure.html',     name: 'いまここの宝さがし',      sub: '五感で見つける',        from: '2028-04' },
    { href: 'tree.html',         name: 'こころの木',              sub: 'わたしの木を描く',      from: '2028-04' },
    { href: 'sound.html',        name: 'こころの音さがし',        sub: '直感でえらぶ音',        from: '2028-05' },
    { href: 'friend.html',       name: '親友に話すように',        sub: '自分にやさしいことば',  from: '2028-05' },
    { href: 'wish100.html',      name: '願いごと100',             sub: '5分で書けるだけ',       from: '2028-06' },
    { href: 'hats.html',         name: 'わたしの帽子',            sub: 'いくつもの役割',        from: '2028-06' },
    { href: 'day.html',          name: '理想の一日',              sub: 'いまの一日とくらべる',  from: '2028-07' },
    { href: 'memory.html',       name: '思い出の引き出し',        sub: '3つの思い出から',       from: '2028-07' },
    { href: 'bubbles.html',      name: '思考のしゃぼん玉',        sub: '浮かんだ考えを見送る',  from: '2028-08' },
    { href: 'values.html',       name: '大切なものカード',        sub: '価値観をしぼりこむ',    from: '2028-08' },
    { href: 'cup.html',          name: 'こころのコップ',          sub: 'あふれる前に気づく',    from: '2028-09' },
    { href: 'story.html',        name: 'わたしの物語',            sub: 'むかしむかし、から書く', from: '2028-09' },
    { href: 'scale.html',        name: 'こころの天秤',            sub: '迷いを両手にのせる',    from: '2028-10' },
    { href: 'sayno.html',        name: '断る練習',                sub: 'やさしく「NO」を言う',  from: '2028-10' },
    { href: 'mandala.html',      name: 'こころの曼荼羅ぬりえ',    sub: '色をぬって落ちつく',    from: '2028-11' },
    { href: 'vision.html',       name: '未来の宝地図',            sub: 'ことばと絵でつくる',    from: '2028-11' },
    { href: 'maze.html',         name: 'こころの迷路',            sub: '分かれ道をえらぶ',      from: '2028-12' },
    { href: 'award.html',        name: 'わたしへの表彰状',        sub: '1年のがんばりをたたえる', from: '2028-12' }
  ];

  var START = '2026-12-13';   // 数えはじめる日（日本時間）。こころの森の散歩 から
  var FIRST = 2;              // START の日に出すゲーム（上から数えて 0 始まり）
  var DAYS = 14;              // 何日ごとに入れかえるか
  function thisMonth() {
    // 日本時間の年月（YYYY-MM）
    var d = new Date(Date.now() + 9 * 3600 * 1000);
    return d.getUTCFullYear() + '-' + String(d.getUTCMonth() + 1).padStart(2, '0');
  }
  function nowIndex() {
    // 日本時間の今日が、START から数えて何回目の2週間か
    var p = START.split('-');
    var start = Date.UTC(+p[0], +p[1] - 1, +p[2]);
    var jst = new Date(Date.now() + 9 * 3600 * 1000);
    var today = Date.UTC(jst.getUTCFullYear(), jst.getUTCMonth(), jst.getUTCDate());
    var n = Math.floor((today - start) / (DAYS * 86400000));
    if (n < 0) n = 0;
    return (FIRST + n) % GAMES.length;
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
  var idx = nowIndex();
  function nextDate() {
    // 次に入れかわる日（M/D）
    var p = START.split('-');
    var start = Date.UTC(+p[0], +p[1] - 1, +p[2]);
    var jst = new Date(Date.now() + 9 * 3600 * 1000);
    var today = Date.UTC(jst.getUTCFullYear(), jst.getUTCMonth(), jst.getUTCDate());
    var n = Math.max(0, Math.floor((today - start) / (DAYS * 86400000)));
    var d = new Date(start + (n + 1) * DAYS * 86400000);
    return (d.getUTCMonth() + 1) + '/' + d.getUTCDate();
  }
  // いまのゲームの画面に出す「2週間ごとに入れかわります」の案内
  function swapNote() {
    var nx = GAMES[(idx + 1) % GAMES.length];
    return 'このゲームは、2週間ごとに入れかわります<br>次は ' + nextDate() + ' から「' + esc(nx.name) + '」';
  }

  window.KOKORO = {
    games: GAMES,
    month: month,
    preview: preview,
    // いまの1本（preview のときは全部）
    current: function () { return preview ? GAMES.slice() : [GAMES[idx]]; },
    // 次の1本
    next: function () { return [GAMES[(idx + 1) % GAMES.length]]; },
    // このページ以外の、いまのゲーム
    others: function () { return this.current().filter(function (g) { return g.href !== self; }); }
  };

  // 各ページの「ほかの潜在意識ゲーム」欄を、いまのゲームだけで描きなおす。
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
  var MAX = 6; // ここに並べる数（preview のときだけ多くなる）
  function render() {
    var all = window.KOKORO.others();
    var empty = all.length === 0;
    var list = all.slice(0, MAX);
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
      // いまのゲームの画面では、ほかのゲームのかわりに入れかわりの案内を出す
      var isCurrent = !preview && GAMES[idx].href === self;
      if (empty && isCurrent) paint(el, swapNote(), el, false);
      else paint(el, empty ? '' : prefix + links, el, empty);
    });
  }
  function start() {
    render();
    new MutationObserver(render).observe(document.body, { childList: true, subtree: true });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start);
  else start();
})();
