/* ==========================================================================
   2027年 十干別・四柱推命開運ノート — 無料 日干チェッカー
   日柱（日の干支）はユリウス通日（JDN）から求めます。
     干支番号 n = (JDN + 49) mod 60   （0 = 甲子）
     天干 = n mod 10 ／ 地支 = n mod 12
   基準の照合: 2000-01-01 = 戊午（n=54）、1949-10-01 = 甲子（n=0）、
   1984-05-20 = 甲寅（n=50）、2027-02-04 = 甲寅（n=50）。
   ========================================================================== */
(function () {
  'use strict';

  var YEAR_MIN = 1900;
  var YEAR_MAX = 2026;
  var GUMROAD_URL = 'https://7556050994622.gumroad.com/l/2027-jukkan';

  var STEMS = [
    {
      ch: '甲', kana: 'きのえ', id: 'kinoe', type: '陽の木 ｜ 大樹', elem: 'elem-wood',
      ts: '傷官', tsKana: 'しょうかん', jun: '墓', junKana: 'ぼ',
      hidden: '正財', hiddenKana: 'せいざい',
      theme: '才能を形に。表現と成果の年', page: 'P.05', pdfTitle: '才能を灯し、形に変える年',
      desc: '2027年の丁は、甲から見て「傷官」。大樹が枝を伸ばして花を咲かせるように、これまでの経験や工夫を外へ表現する力が高まる年です。蓄えてきたものを整理し、ひとつの形にまとめるタイミングでもあります。言葉が鋭くなりやすいので、発信の前のひと呼吸を忘れずに。'
    },
    {
      ch: '乙', kana: 'きのと', id: 'kinoto', type: '陰の木 ｜ 草花', elem: 'elem-wood',
      ts: '食神', tsKana: 'しょくじん', jun: '養', junKana: 'よう',
      hidden: '偏財', hiddenKana: 'へんざい',
      theme: '楽しみと収入。実りの準備', page: 'P.06', pdfTitle: 'やわらかな喜びが実りを呼ぶ年',
      desc: '2027年の丁は、乙から見て「食神」。草花が日の光を浴びてのびやかに育つように、楽しむ力・味わう力が自然とまわりを明るくします。グルメや趣味、学びなど、心がほどける時間が思わぬ縁や収入のきっかけに。無理に急がず、じっくり力を蓄えることが後の大輪につながります。'
    },
    {
      ch: '丙', kana: 'ひのえ', id: 'hinoe', type: '陽の火 ｜ 太陽', elem: 'elem-fire',
      ts: '劫財', tsKana: 'ごうざい', jun: '衰', junKana: 'すい',
      hidden: '傷官', hiddenKana: 'しょうかん',
      theme: '協力と競争。お金は線引きを', page: 'P.07', pdfTitle: '仲間と競い、分かち合う一年',
      desc: '2027年の丁は、丙から見て「劫財」。太陽のそばに灯火がともるように、人の縁がぐっと濃くなる年です。仲間との協力で夢がふくらむ一方、ライバルの存在や費用・役割の奪い合いにも注意を。経験を活かし、落ち着いて動くのが上手な一年です。'
    },
    {
      ch: '丁', kana: 'ひのと', id: 'hinoto', type: '陰の火 ｜ 灯火', elem: 'elem-fire',
      ts: '比肩', tsKana: 'ひけん', jun: '冠帯', junKana: 'かんたい',
      hidden: '食神', hiddenKana: 'しょくじん',
      theme: '主役の年。自分の軸を立てる', page: 'P.08', pdfTitle: '自分の火を、まっすぐ灯す年',
      desc: '2027年は、丁の日干にとって「比肩」の年。自分の意志と個性が芯から強まり、誰の真似でもない道を歩きたくなる一年です。学び直しや独立、得意分野の確立など、自立のための一歩が力になります。周囲と比べすぎず、自分のペースを守ることが運を伸ばす鍵です。'
    },
    {
      ch: '戊', kana: 'つちのえ', id: 'tsuchinoe', type: '陽の土 ｜ 大地', elem: 'elem-earth',
      ts: '印綬', tsKana: 'いんじゅ', jun: '衰', junKana: 'すい',
      hidden: '劫財', hiddenKana: 'ごうざい',
      theme: '学びと支え。足場を固める', page: 'P.09', pdfTitle: '学びと支えで、足場を固める年',
      desc: '2027年の丁は、戊から見て「印綬」。山や大地を照らす暖かな光のように、目上の人・知識・資格があなたを後押ししてくれる年です。学び直しや書類・契約、家や職場の基盤づくりに追い風。受け取ったものをじっくり噛みしめて形にしていきましょう。'
    },
    {
      ch: '己', kana: 'つちのと', id: 'tsuchinoto', type: '陰の土 ｜ 田園', elem: 'elem-earth',
      ts: '偏印', tsKana: 'へんいん', jun: '冠帯', junKana: 'かんたい',
      hidden: '比肩', hiddenKana: 'ひけん',
      theme: 'ひらめきと自立。学び直しに吉', page: 'P.10', pdfTitle: 'ひらめきと独自の道が、芽吹く年',
      desc: '2027年の丁は、己から見て「偏印」。畑の土が小さな灯りに温められるように、直感や独自の発想が冴える年です。人とは違う視点、ニッチな専門性、ひとりで深く考える時間が宝物になります。考えすぎて迷わないよう、小さく試すことが開運のコツです。'
    },
    {
      ch: '庚', kana: 'かのえ', id: 'kanoe', type: '陽の金 ｜ 鉱石', elem: 'elem-metal',
      ts: '正官', tsKana: 'せいかん', jun: '冠帯', junKana: 'かんたい',
      hidden: '印綬', hiddenKana: 'いんじゅ',
      theme: '責任と評価。昇進・役割の変化', page: 'P.11', pdfTitle: '試練が磨きとなり評価が高まる年',
      desc: '2027年の丁は、庚から見て「正官」。荒削りの金が丁の火で練られ、名刀のように磨き上がる年です。責任ある立場やルールの整備、昇進・転職・試験など、公私ともに「試される場」が評価と信用に変わります。堂々と一歩を踏み出して。'
    },
    {
      ch: '辛', kana: 'かのと', id: 'kanoto', type: '陰の金 ｜ 宝石', elem: 'elem-metal',
      ts: '偏官', tsKana: 'へんかん', jun: '衰', junKana: 'すい',
      hidden: '偏印', hiddenKana: 'へんいん',
      theme: 'プレッシャーを原動力に変える', page: 'P.12', pdfTitle: 'プレッシャーを力に変える決断の年',
      desc: '2027年の丁は、辛から見て「偏官（七殺）」。宝石が小さな火に照らされて輝きを増すように、厳しい場面や刺激があなたの才覚を研ぎ澄ませます。変化の速い環境や新しい挑戦に身を置くほど本領を発揮できる年。培った技術と段取りで勝つことが大切です。'
    },
    {
      ch: '壬', kana: 'みずのえ', id: 'mizunoe', type: '陽の水 ｜ 大海', elem: 'elem-water',
      ts: '正財', tsKana: 'せいざい', jun: '養', junKana: 'よう',
      hidden: '正官', hiddenKana: 'せいかん',
      theme: '堅実なお金と信用の年', page: 'P.13', pdfTitle: '堅実に実る、コツコツが大きな財に',
      desc: '2027年の丁は、壬から見て「正財」。そして壬と丁は「丁壬の干合」で結ばれます。収入・契約・家庭など「確かなもの」を築く力が高まる年で、焦らず育てるほど実りが大きくなります。誠実な積み重ねが、思わぬところで大きな信用と財につながるでしょう。'
    },
    {
      ch: '癸', kana: 'みずのと', id: 'mizunoto', type: '陰の水 ｜ 雨露', elem: 'elem-water',
      ts: '偏財', tsKana: 'へんざい', jun: '墓', junKana: 'ぼ',
      hidden: '偏官', hiddenKana: 'へんかん',
      theme: 'ご縁とお金が動く。配分の見直しを', page: 'P.14', pdfTitle: 'ご縁とひらめきが幸運を運ぶ年',
      desc: '2027年の丁は、癸から見て「偏財」。そして丁と癸は「丁癸の冲」でぶつかり合います。人とのご縁や移動、新しい環境から思わぬチャンスが転がり込む年です。臨時収入や華やかな誘いに浮かれず、使う・残すの配分を決めることが開運の鍵です。'
    }
  ];

  var BRANCHES = [
    { ch: '子', kana: 'ね' }, { ch: '丑', kana: 'うし' }, { ch: '寅', kana: 'とら' }, { ch: '卯', kana: 'う' },
    { ch: '辰', kana: 'たつ' }, { ch: '巳', kana: 'み' }, { ch: '午', kana: 'うま' }, { ch: '未', kana: 'ひつじ' },
    { ch: '申', kana: 'さる' }, { ch: '酉', kana: 'とり' }, { ch: '戌', kana: 'いぬ' }, { ch: '亥', kana: 'い' }
  ];

  /* ---------- Calendar maths ---------- */

  // Julian Day Number for a proleptic Gregorian date (Fliegel & Van Flandern, 1968)
  function jdn(y, m, d) {
    var a = Math.floor((14 - m) / 12);
    var yy = y + 4800 - a;
    var mm = m + 12 * a - 3;
    return d + Math.floor((153 * mm + 2) / 5) + 365 * yy +
      Math.floor(yy / 4) - Math.floor(yy / 100) + Math.floor(yy / 400) - 32045;
  }

  // Day pillar: n = (JDN + 49) mod 60; 0 = 甲子
  function dayPillar(y, m, d) {
    var n = ((jdn(y, m, d) + 49) % 60 + 60) % 60;
    return { n: n, stem: n % 10, branch: n % 12 };
  }

  function daysInMonth(y, m) {
    if (!m) return 31;
    if (!y) return m === 2 ? 29 : ([4, 6, 9, 11].indexOf(m) !== -1 ? 30 : 31);
    return new Date(Date.UTC(y, m, 0)).getUTCDate();
  }

  /* ---------- DOM helpers ---------- */

  function el(tag, className, text) {
    var node = document.createElement(tag);
    if (className) node.className = className;
    if (text !== undefined && text !== null) node.textContent = text;
    return node;
  }

  function option(value, label) {
    var o = document.createElement('option');
    o.value = String(value);
    o.textContent = label;
    return o;
  }

  /* ---------- Init UI ---------- */

  var form = document.getElementById('nikkan-form');
  var yearSel = document.getElementById('birth-year');
  var monthSel = document.getElementById('birth-month');
  var daySel = document.getElementById('birth-day');
  var msgBox = document.getElementById('calc-msg');
  var resultBox = document.getElementById('calc-result');
  var cards = Array.prototype.slice.call(document.querySelectorAll('.jukkan-card'));

  var currentStemIndex = -1;

  function populateYears() {
    if (!yearSel) return;
    for (var y = YEAR_MAX; y >= YEAR_MIN; y--) {
      yearSel.appendChild(option(y, y + '年'));
    }
  }

  function populateMonths() {
    if (!monthSel) return;
    for (var m = 1; m <= 12; m++) {
      monthSel.appendChild(option(m, m + '月'));
    }
  }

  function populateDays() {
    if (!daySel) return;
    var y = parseInt(yearSel.value, 10);
    var m = parseInt(monthSel.value, 10);
    var keep = daySel.value;
    var max = daysInMonth(y || 0, m || 0);
    daySel.textContent = '';
    daySel.appendChild(option('', '日'));
    for (var d = 1; d <= max; d++) {
      daySel.appendChild(option(d, d + '日'));
    }
    if (keep && parseInt(keep, 10) <= max) {
      daySel.value = keep;
    } else {
      daySel.value = '';
    }
    syncPlaceholder();
  }

  function syncPlaceholder() {
    [yearSel, monthSel, daySel].forEach(function (s) {
      if (!s) return;
      s.classList.toggle('is-placeholder', s.value === '');
    });
  }

  /* ---------- Result ---------- */

  function clearHighlight() {
    cards.forEach(function (card) {
      card.classList.remove('is-mine');
      var badge = card.querySelector('.jc-you');
      if (badge) badge.hidden = true;
    });
    currentStemIndex = -1;
  }

  function highlightCard(stem) {
    clearHighlight();
    var card = document.getElementById(stem.id);
    if (!card) return;
    card.classList.add('is-mine');
    var badge = card.querySelector('.jc-you');
    if (badge) badge.hidden = false;
    currentStemIndex = STEMS.indexOf(stem);
  }

  function hideResult() {
    if (resultBox) {
      resultBox.hidden = true;
      resultBox.textContent = '';
    }
    clearHighlight();
  }

  function setMessage(text) {
    if (msgBox) msgBox.textContent = text || '';
  }

  function renderResult(y, m, d, shouldScroll) {
    var p = dayPillar(y, m, d);
    var stem = STEMS[p.stem];
    var branch = BRANCHES[p.branch];
    var pillarCh = stem.ch + branch.ch;

    resultBox.textContent = '';

    var head = el('div', 'result-head');
    var emblem = el('span', 'result-emblem ' + stem.elem, stem.ch);
    emblem.setAttribute('aria-hidden', 'true');
    var idBox = el('div', 'result-id');
    idBox.appendChild(el('p', 'result-kicker', 'あなたの日干（にっかん）'));

    var stemLine = el('p', 'result-stem');
    stemLine.appendChild(el('strong', '', stem.ch));
    stemLine.appendChild(el('span', 'r-kana', stem.kana));
    stemLine.appendChild(el('span', 'r-type', stem.type));
    idBox.appendChild(stemLine);

    idBox.appendChild(el('p', 'result-pillar',
      '生年月日：' + y + '年' + m + '月' + d + '日 ／ 日柱：' + pillarCh + '（' + stem.kana + '・' + branch.kana + '）の日'));

    head.appendChild(emblem);
    head.appendChild(idBox);
    resultBox.appendChild(head);

    var theme = el('p', 'result-theme');
    theme.appendChild(el('span', '', '2027年のひとこと'));
    theme.appendChild(document.createTextNode(stem.theme));
    resultBox.appendChild(theme);

    var badges = el('div', 'result-badges');
    badges.appendChild(el('span', 'badge badge-navy', '通変星 ' + stem.ts + '（' + stem.tsKana + '）'));
    badges.appendChild(el('span', 'badge badge-gold', '十二運 ' + stem.jun + '（' + stem.junKana + '）'));
    badges.appendChild(el('span', 'badge badge-gold', '隠れテーマ ' + stem.hidden + '（' + stem.hiddenKana + '）'));
    resultBox.appendChild(badges);

    resultBox.appendChild(el('p', 'result-desc', stem.desc));

    var actions = el('div', 'result-actions');
    var cardLink = el('a', 'btn btn-navy btn-sm', '十干別カードを見る');
    cardLink.href = '#' + stem.id;
    cardLink.setAttribute('data-card-link', '');
    actions.appendChild(cardLink);

    var pdfLink = el('a', 'btn btn-gold btn-sm', 'PDF ' + stem.page + '「' + stem.pdfTitle + '」を読む（$5）');
    pdfLink.href = GUMROAD_URL;
    pdfLink.target = '_blank';
    pdfLink.rel = 'noopener';
    actions.appendChild(pdfLink);

    resultBox.appendChild(actions);

    resultBox.hidden = false;
    highlightCard(stem);

    if (shouldScroll && typeof resultBox.scrollIntoView === 'function') {
      var rect = resultBox.getBoundingClientRect();
      if (rect.bottom > window.innerHeight || rect.top < 80) {
        resultBox.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
    }
  }

  /* ---------- Events ---------- */

  function readValues() {
    var y = parseInt(yearSel.value, 10);
    var m = parseInt(monthSel.value, 10);
    var d = parseInt(daySel.value, 10);
    return {
      y: isNaN(y) ? null : y,
      m: isNaN(m) ? null : m,
      d: isNaN(d) ? null : d
    };
  }

  function handleSubmit(e) {
    if (e) e.preventDefault();
    var v = readValues();
    if (v.y === null || v.m === null || v.d === null) {
      setMessage('生年・月・日をすべて選んでください。');
      var missing = v.y === null ? yearSel : (v.m === null ? monthSel : daySel);
      if (missing) missing.focus();
      return;
    }
    if (v.y < YEAR_MIN || v.y > YEAR_MAX) {
      setMessage('生年は' + YEAR_MIN + '年〜' + YEAR_MAX + '年の範囲で選んでください。');
      return;
    }
    if (v.d > daysInMonth(v.y, v.m)) {
      setMessage('日付が正しくありません。もう一度ご確認ください。');
      return;
    }
    setMessage('');
    renderResult(v.y, v.m, v.d, true);
  }

  function handleChange() {
    syncPlaceholder();
    var v = readValues();
    if (v.y !== null && v.m !== null && v.d !== null && v.d <= daysInMonth(v.y, v.m)) {
      setMessage('');
      renderResult(v.y, v.m, v.d, false);
    } else {
      setMessage('');
      hideResult();
    }
  }

  function init() {
    if (!form || !yearSel || !monthSel || !daySel || !resultBox) return;
    populateYears();
    populateMonths();
    populateDays();

    yearSel.addEventListener('change', function () { populateDays(); handleChange(); });
    monthSel.addEventListener('change', function () { populateDays(); handleChange(); });
    daySel.addEventListener('change', handleChange);
    form.addEventListener('submit', handleSubmit);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }

  // Exposed for verification / testing
  window.JukkanCalc = {
    jdn: jdn,
    dayPillar: dayPillar,
    daysInMonth: daysInMonth,
    STEMS: STEMS,
    BRANCHES: BRANCHES,
    YEAR_MIN: YEAR_MIN,
    YEAR_MAX: YEAR_MAX
  };
})();
