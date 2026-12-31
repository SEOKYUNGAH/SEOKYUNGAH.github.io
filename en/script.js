/* ==========================================================================
   2027 BaZi Day Master Guide (English) — Free Day Master Calculator
   Day Pillar from the Julian Day Number (same maths as the Japanese site's
   日干チェッカー):
     pillar index n = (JDN + 49) mod 60   (0 = Jia Zi 甲子)
     Heavenly Stem  = n mod 10  /  Earthly Branch = n mod 12
   Reference checks: 2000-01-01 = Wu Wu (n=54), 1949-10-01 = Jia Zi (n=0),
   1984-05-20 = Jia Yin (n=50), 2027-02-04 = Jia Yin (n=50).
   ========================================================================== */
(function () {
  'use strict';

  var YEAR_MIN = 1900;
  var YEAR_MAX = 2026;
  var GUMROAD_URL = 'https://7556050994622.gumroad.com/l/2027-bazi-guide';

  var STEMS = [
  {
    "no": "01",
    "kanji": "甲",
    "pinyin": "Jiǎ",
    "name": "Jia",
    "elem": "Wood",
    "polarity": "Yang",
    "image": "The Great Tree",
    "ts": "Hurting Officer",
    "tsCn": "Shang Guan",
    "hidden": "Direct Wealth",
    "hiddenCn": "Zheng Cai",
    "stage": "Grave",
    "stageCn": "Mu",
    "theme": "Bring your talent into the light — and give it a form",
    "colors": [
      [
        "Fresh Leaf Green",
        "#7BA05B"
      ],
      [
        "Sky Blue",
        "#8FBBD1"
      ]
    ],
    "page": "P.05",
    "elemInk": "#5E7F58",
    "elemTint": "#EEF2E9"
  },
  {
    "no": "02",
    "kanji": "乙",
    "pinyin": "Yǐ",
    "name": "Yi",
    "elem": "Wood",
    "polarity": "Yin",
    "image": "Wildflowers",
    "ts": "Eating God",
    "tsCn": "Shi Shen",
    "hidden": "Indirect Wealth",
    "hiddenCn": "Pian Cai",
    "stage": "Nurture",
    "stageCn": "Yang",
    "theme": "Small, steady joys ripen into something sweet",
    "colors": [
      [
        "Young Leaf Green",
        "#A8C97F"
      ],
      [
        "Golden Yellow",
        "#E8B84B"
      ]
    ],
    "page": "P.06",
    "elemInk": "#5E7F58",
    "elemTint": "#EEF2E9"
  },
  {
    "no": "03",
    "kanji": "丙",
    "pinyin": "Bǐng",
    "name": "Bing",
    "elem": "Fire",
    "polarity": "Yang",
    "image": "The Sun",
    "ts": "Rob Wealth",
    "tsCn": "Jie Cai",
    "hidden": "Hurting Officer",
    "hiddenCn": "Shang Guan",
    "stage": "Decline",
    "stageCn": "Shuai",
    "theme": "Share the spotlight — and keep your wallet in view",
    "colors": [
      [
        "Vermilion",
        "#D0533B"
      ],
      [
        "Tangerine",
        "#E6914A"
      ]
    ],
    "page": "P.07",
    "elemInk": "#B04A3A",
    "elemTint": "#F8ECE7"
  },
  {
    "no": "04",
    "kanji": "丁",
    "pinyin": "Dīng",
    "name": "Ding",
    "elem": "Fire",
    "polarity": "Yin",
    "image": "The Candle Flame",
    "ts": "Friend",
    "tsCn": "Bi Jian",
    "hidden": "Eating God",
    "hiddenCn": "Shi Shen",
    "stage": "Crown Belt",
    "stageCn": "Guan Dai",
    "theme": "Keep your own flame steady and true",
    "colors": [
      [
        "Deep Crimson",
        "#B8303A"
      ],
      [
        "Amethyst",
        "#7B5EA7"
      ]
    ],
    "page": "P.08",
    "elemInk": "#B04A3A",
    "elemTint": "#F8ECE7"
  },
  {
    "no": "05",
    "kanji": "戊",
    "pinyin": "Wù",
    "name": "Wu",
    "elem": "Earth",
    "polarity": "Yang",
    "image": "The Mountain",
    "ts": "Direct Resource",
    "tsCn": "Zheng Yin",
    "hidden": "Rob Wealth",
    "hiddenCn": "Jie Cai",
    "stage": "Decline",
    "stageCn": "Shuai",
    "theme": "Lay your foundation with learning and support",
    "colors": [
      [
        "Ochre",
        "#C8A45C"
      ],
      [
        "Warm Beige",
        "#D9C7A7"
      ]
    ],
    "page": "P.09",
    "elemInk": "#A4813F",
    "elemTint": "#F6EFE0"
  },
  {
    "no": "06",
    "kanji": "己",
    "pinyin": "Jǐ",
    "name": "Ji",
    "elem": "Earth",
    "polarity": "Yin",
    "image": "The Garden",
    "ts": "Indirect Resource",
    "tsCn": "Pian Yin",
    "hidden": "Friend",
    "hiddenCn": "Bi Jian",
    "stage": "Crown Belt",
    "stageCn": "Guan Dai",
    "theme": "Let intuition and your own odd path sprout",
    "colors": [
      [
        "Chestnut Brown",
        "#8B6B4A"
      ],
      [
        "Raw Linen",
        "#F1E8D8"
      ]
    ],
    "page": "P.10",
    "elemInk": "#A4813F",
    "elemTint": "#F6EFE0"
  },
  {
    "no": "07",
    "kanji": "庚",
    "pinyin": "Gēng",
    "name": "Geng",
    "elem": "Metal",
    "polarity": "Yang",
    "image": "Iron Ore",
    "ts": "Direct Officer",
    "tsCn": "Zheng Guan",
    "hidden": "Direct Resource",
    "hiddenCn": "Zheng Yin",
    "stage": "Crown Belt",
    "stageCn": "Guan Dai",
    "theme": "Pressure becomes polish — and your value shows",
    "colors": [
      [
        "Silver",
        "#C0C6CC"
      ],
      [
        "Antique Gold",
        "#C9A84C"
      ]
    ],
    "page": "P.11",
    "elemInk": "#6F7278",
    "elemTint": "#EEEEF0"
  },
  {
    "no": "08",
    "kanji": "辛",
    "pinyin": "Xīn",
    "name": "Xin",
    "elem": "Metal",
    "polarity": "Yin",
    "image": "The Jewel",
    "ts": "Seven Killings",
    "tsCn": "Qi Sha",
    "hidden": "Indirect Resource",
    "hiddenCn": "Pian Yin",
    "stage": "Decline",
    "stageCn": "Shuai",
    "theme": "Turn pressure into fuel — decide, and shine",
    "colors": [
      [
        "Wine Red",
        "#8E354A"
      ],
      [
        "Ink Black",
        "#2B2D33"
      ]
    ],
    "page": "P.12",
    "elemInk": "#6F7278",
    "elemTint": "#EEEEF0"
  },
  {
    "no": "09",
    "kanji": "壬",
    "pinyin": "Rén",
    "name": "Ren",
    "elem": "Water",
    "polarity": "Yang",
    "image": "The Great River",
    "ts": "Direct Wealth",
    "tsCn": "Zheng Cai",
    "hidden": "Direct Officer",
    "hiddenCn": "Zheng Guan",
    "stage": "Nurture",
    "stageCn": "Yang",
    "theme": "Steady steps grow into real wealth",
    "colors": [
      [
        "Deep Navy Blue",
        "#2C4A6E"
      ],
      [
        "Aqua Blue",
        "#9CC7D8"
      ]
    ],
    "page": "P.13",
    "elemInk": "#35597A",
    "elemTint": "#E9EFF4"
  },
  {
    "no": "10",
    "kanji": "癸",
    "pinyin": "Guǐ",
    "name": "Gui",
    "elem": "Water",
    "polarity": "Yin",
    "image": "Rain and Dew",
    "ts": "Indirect Wealth",
    "tsCn": "Pian Cai",
    "hidden": "Seven Killings",
    "hiddenCn": "Qi Sha",
    "stage": "Grave",
    "stageCn": "Mu",
    "theme": "Luck rides in on people and bright ideas",
    "colors": [
      [
        "Marigold Yellow",
        "#E2B544"
      ],
      [
        "Misty Grey",
        "#B9C4CC"
      ]
    ],
    "page": "P.14",
    "elemInk": "#35597A",
    "elemTint": "#E9EFF4"
  }
];

  var BRANCHES = [
  {
    "ch": "子",
    "name": "Zi",
    "pinyin": "Zǐ",
    "animal": "Rat",
    "elem": "Water"
  },
  {
    "ch": "丑",
    "name": "Chou",
    "pinyin": "Chǒu",
    "animal": "Ox",
    "elem": "Earth"
  },
  {
    "ch": "寅",
    "name": "Yin",
    "pinyin": "Yín",
    "animal": "Tiger",
    "elem": "Wood"
  },
  {
    "ch": "卯",
    "name": "Mao",
    "pinyin": "Mǎo",
    "animal": "Rabbit",
    "elem": "Wood"
  },
  {
    "ch": "辰",
    "name": "Chen",
    "pinyin": "Chén",
    "animal": "Dragon",
    "elem": "Earth"
  },
  {
    "ch": "巳",
    "name": "Si",
    "pinyin": "Sì",
    "animal": "Snake",
    "elem": "Fire"
  },
  {
    "ch": "午",
    "name": "Wu",
    "pinyin": "Wǔ",
    "animal": "Horse",
    "elem": "Fire"
  },
  {
    "ch": "未",
    "name": "Wei",
    "pinyin": "Wèi",
    "animal": "Goat",
    "elem": "Earth"
  },
  {
    "ch": "申",
    "name": "Shen",
    "pinyin": "Shēn",
    "animal": "Monkey",
    "elem": "Metal"
  },
  {
    "ch": "酉",
    "name": "You",
    "pinyin": "Yǒu",
    "animal": "Rooster",
    "elem": "Metal"
  },
  {
    "ch": "戌",
    "name": "Xu",
    "pinyin": "Xū",
    "animal": "Dog",
    "elem": "Earth"
  },
  {
    "ch": "亥",
    "name": "Hai",
    "pinyin": "Hài",
    "animal": "Pig",
    "elem": "Water"
  }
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

  // Day pillar: n = (JDN + 49) mod 60; 0 = Jia Zi 甲子
  function dayPillar(y, m, d) {
    var n = ((jdn(y, m, d) + 49) % 60 + 60) % 60;
    return { n: n, stem: n % 10, branch: n % 12 };
  }

  function daysInMonth(y, m) {
    return new Date(Date.UTC(y, m, 0)).getUTCDate();
  }

  /* ---------- DOM helpers ---------- */

  function el(tag, className, text) {
    var node = document.createElement(tag);
    if (className) node.className = className;
    if (text !== undefined && text !== null) node.textContent = text;
    return node;
  }

  function swatch(name, hex) {
    var s = el('span', 'swatch');
    var dot = el('i', 'swatch-dot');
    dot.style.background = hex;
    dot.setAttribute('aria-hidden', 'true');
    s.appendChild(dot);
    s.appendChild(el('span', 'swatch-name', name));
    s.appendChild(el('small', 'swatch-hex', hex));
    return s;
  }

  /* ---------- Result ---------- */

  var form = document.getElementById('dm-calc-form');
  var dateInput = document.getElementById('birth-date');
  var msgBox = document.getElementById('calc-msg');
  var resultBox = document.getElementById('calc-result');
  var cards = Array.prototype.slice.call(document.querySelectorAll('.dm-card'));
  var currentStemIndex = -1;

  function clearHighlight() {
    cards.forEach(function (card) {
      card.classList.remove('is-mine');
      var badge = card.querySelector('.dm-you');
      if (badge) badge.hidden = true;
    });
    currentStemIndex = -1;
  }

  function highlightCard(stem, index) {
    clearHighlight();
    var card = document.getElementById(stem.name.toLowerCase());
    if (!card) return;
    card.classList.add('is-mine');
    var badge = card.querySelector('.dm-you');
    if (badge) badge.hidden = false;
    currentStemIndex = index;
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

  function prettyDate(y, m, d) {
    var months = ['January', 'February', 'March', 'April', 'May', 'June', 'July',
      'August', 'September', 'October', 'November', 'December'];
    return d + ' ' + months[m - 1] + ' ' + y;
  }

  function renderResult(y, m, d, shouldScroll) {
    var p = dayPillar(y, m, d);
    var stem = STEMS[p.stem];
    var branch = BRANCHES[p.branch];
    var pillarCh = stem.kanji + branch.ch;
    var pillarEn = stem.name + ' ' + branch.name;

    resultBox.textContent = '';

    var head = el('div', 'result-head');
    var emblem = el('span', 'result-emblem', stem.kanji);
    emblem.style.setProperty('--e', stem.elemInk);
    emblem.style.setProperty('--t', stem.elemTint);
    emblem.setAttribute('aria-hidden', 'true');
    var idBox = el('div', 'result-id');
    idBox.appendChild(el('p', 'result-kicker', 'YOUR DAY MASTER'));

    var stemLine = el('p', 'result-stem');
    stemLine.appendChild(el('strong', '', stem.name + ' ' + stem.kanji));
    stemLine.appendChild(el('span', 'r-pinyin', stem.pinyin));
    stemLine.appendChild(el('span', 'r-type', stem.polarity + ' ' + stem.elem + ' · ' + stem.image));
    idBox.appendChild(stemLine);

    idBox.appendChild(el('p', 'result-pillar',
      'Born ' + prettyDate(y, m, d) + ' · Day Pillar ' + pillarCh + ' (' + pillarEn + ' — ' +
      stem.name + ' on ' + branch.name + ' / ' + branch.animal + ')'));
    idBox.appendChild(el('p', 'result-of', 'Day Master ' + stem.no + ' of 10 · ' + stem.polarity + ' ' + stem.elem));

    head.appendChild(emblem);
    head.appendChild(idBox);
    resultBox.appendChild(head);

    var theme = el('p', 'result-theme');
    theme.appendChild(el('span', 'rt-label', '2027 THEME'));
    theme.appendChild(el('span', 'rt-text', stem.theme));
    resultBox.appendChild(theme);

    var badges = el('div', 'result-badges');
    badges.appendChild(el('span', 'badge badge-navy', 'Ten God vs 丁 Ding · ' + stem.ts + ' (' + stem.tsCn + ')'));
    badges.appendChild(el('span', 'badge badge-gold', 'Twelve Stage in 未 Wei · ' + stem.stage + ' (' + stem.stageCn + ')'));
    badges.appendChild(el('span', 'badge badge-gold', "Wei's hidden stem · " + stem.hidden + ' (' + stem.hiddenCn + ')'));
    resultBox.appendChild(badges);

    var lucky = el('div', 'result-lucky');
    lucky.appendChild(el('p', 'rl-label', 'LUCKY COLOURS FOR 2027'));
    var sw = el('div', 'swatches');
    stem.colors.forEach(function (c) { sw.appendChild(swatch(c[0], c[1])); });
    lucky.appendChild(sw);
    resultBox.appendChild(lucky);

    var actions = el('div', 'result-actions');
    var cardLink = el('a', 'btn btn-navy btn-sm', 'See my Day Master card ↓');
    cardLink.href = '#' + stem.name.toLowerCase();
    cardLink.setAttribute('data-card-link', '');
    actions.appendChild(cardLink);

    var pdfLink = el('a', 'btn btn-gold btn-sm', 'Read page ' + stem.page + ' in the guide — $5');
    pdfLink.appendChild(el('span', 'arrow', ' ↗'));
    pdfLink.href = GUMROAD_URL;
    pdfLink.target = '_blank';
    pdfLink.rel = 'noopener';
    actions.appendChild(pdfLink);
    resultBox.appendChild(actions);

    resultBox.hidden = false;
    highlightCard(stem, p.stem);

    if (shouldScroll && typeof resultBox.scrollIntoView === 'function') {
      var rect = resultBox.getBoundingClientRect();
      if (rect.bottom > window.innerHeight || rect.top < 80) {
        resultBox.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
    }
  }

  /* ---------- Events ---------- */

  function readDate() {
    if (!dateInput || !dateInput.value) return null;
    var parts = dateInput.value.split('-');
    if (parts.length !== 3) return null;
    var y = parseInt(parts[0], 10);
    var m = parseInt(parts[1], 10);
    var d = parseInt(parts[2], 10);
    if (isNaN(y) || isNaN(m) || isNaN(d)) return null;
    return { y: y, m: m, d: d };
  }

  function validate(v) {
    if (!v) return 'Please choose your date of birth.';
    if (v.y < YEAR_MIN || v.y > YEAR_MAX) {
      return 'Please choose a birth year between ' + YEAR_MIN + ' and ' + YEAR_MAX + '.';
    }
    if (v.m < 1 || v.m > 12) return 'Please check the month.';
    if (v.d < 1 || v.d > daysInMonth(v.y, v.m)) return 'That date does not exist — please check the day.';
    return '';
  }

  function handleSubmit(e) {
    if (e) e.preventDefault();
    var v = readDate();
    var err = validate(v);
    if (err) {
      setMessage(err);
      if (dateInput) dateInput.focus();
      return;
    }
    setMessage('');
    renderResult(v.y, v.m, v.d, true);
  }

  function handleChange() {
    var v = readDate();
    var err = v ? validate(v) : '';
    if (v && !err) {
      setMessage('');
      renderResult(v.y, v.m, v.d, false);
    } else {
      setMessage('');
      hideResult();
    }
  }

  function init() {
    if (!form || !dateInput || !resultBox) return;
    dateInput.addEventListener('change', handleChange);
    dateInput.addEventListener('input', handleChange);
    form.addEventListener('submit', handleSubmit);
    if (dateInput.value) handleChange();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }

  // Exposed for verification / testing
  window.BaZiCalc = {
    jdn: jdn,
    dayPillar: dayPillar,
    daysInMonth: daysInMonth,
    STEMS: STEMS,
    BRANCHES: BRANCHES,
    YEAR_MIN: YEAR_MIN,
    YEAR_MAX: YEAR_MAX
  };
})();
