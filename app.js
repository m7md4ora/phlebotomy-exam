(function () {
  'use strict';

  var LETTERS = ['أ', 'ب', 'ج', 'د'];
  var TOTAL = QUESTIONS.length;
  var state = { i: 0, ans: [] };
  for (var k = 0; k < TOTAL; k++) state.ans.push(null);

  var $ = function (id) { return document.getElementById(id); };
  var screens = {
    start: $('screen-start'),
    quiz: $('screen-quiz'),
    result: $('screen-result')
  };

  var CAPTIONS = {
    tubes: 'التيوبات وألوانها: أزرق فاتح (سيترات) · سيرم · هبارين · EDTA · فلورايد',
    order: 'ترتيب السحب من 1 لـ 6',
    arm: 'أوردة منطقة الكوع',
    armLabeled: '',
    equip: 'أدوات السحب: بترفلاي · هولدر وإبرة · سرنجة',
    hemo: 'سيرم سليم (أصفر) مقابل سيرم متحلل (أحمر)'
  };

  function show(name) {
    Object.keys(screens).forEach(function (key) {
      screens[key].hidden = key !== name;
    });
    $('progressWrap').hidden = name !== 'quiz';
    window.scrollTo(0, 0);
  }

  function figureHTML(key) {
    if (!key || !FIG[key]) return '';
    var cap = CAPTIONS[key] ? '<figcaption>' + CAPTIONS[key] + '</figcaption>' : '';
    return '<figure class="fig">' + FIG[key] + cap + '</figure>';
  }

  function markSelected(btn, idx, q) {
    btn.classList.add('sel');
    if (q.type === 'tf') btn.classList.add(idx === 0 ? 'yes' : 'no');
  }

  /* ---------------- السؤال ---------------- */
  function renderQuestion() {
    var q = QUESTIONS[state.i];
    $('qTopic').textContent = q.t;
    $('qCount').textContent = 'السؤال ' + (state.i + 1) + ' من ' + TOTAL;
    $('topMeta').textContent = (state.i + 1) + ' من ' + TOTAL;
    $('progressBar').style.width = Math.round((state.i / TOTAL) * 100) + '%';

    var figWrap = $('qFig');
    var html = figureHTML(q.fig);
    figWrap.innerHTML = html;
    figWrap.hidden = !html;

    $('qText').textContent = q.q;

    var box = $('options');
    box.innerHTML = '';
    var opts = q.type === 'tf' ? ['صح', 'غلط'] : q.o;

    opts.forEach(function (text, idx) {
      var b = document.createElement('button');
      b.type = 'button';
      b.className = 'opt' + (q.type === 'tf' ? ' tf' : '');
      var letter = document.createElement('span');
      letter.className = 'letter';
      letter.textContent = q.type === 'tf' ? (idx === 0 ? '✓' : '✕') : LETTERS[idx];
      var span = document.createElement('span');
      span.className = 'txt';
      span.textContent = text;
      b.appendChild(letter);
      b.appendChild(span);
      b.addEventListener('click', function () { pick(idx); });
      if (state.ans[state.i] === idx) markSelected(b, idx, q);
      box.appendChild(b);
    });

    $('nextBtn').disabled = state.ans[state.i] === null;
    $('nextBtn').textContent = state.i === TOTAL - 1 ? 'اعرض النتيجة' : 'التالي';

    try { $('qText').focus({ preventScroll: true }); } catch (e) { /* ignore */ }
  }

  function pick(idx) {
    var q = QUESTIONS[state.i];
    state.ans[state.i] = idx;
    var buttons = $('options').querySelectorAll('.opt');
    for (var n = 0; n < buttons.length; n++) {
      buttons[n].classList.remove('sel', 'yes', 'no');
    }
    markSelected(buttons[idx], idx, q);
    $('nextBtn').disabled = false;
  }

  function next() {
    if (state.ans[state.i] === null) return;
    if (state.i < TOTAL - 1) {
      state.i++;
      renderQuestion();
    } else {
      finish();
    }
  }

  /* ---------------- النتيجة ---------------- */
  function finish() {
    $('progressBar').style.width = '100%';
    $('topMeta').textContent = TOTAL + ' من ' + TOTAL;

    var correct = 0;
    QUESTIONS.forEach(function (q, i) { if (state.ans[i] === q.a) correct++; });
    var wrong = TOTAL - correct;
    var pct = Math.round((correct / TOTAL) * 100);

    $('resPct').textContent = pct + '%';
    $('resOk').textContent = correct;
    $('resBad').textContent = wrong;
    $('resTotal').textContent = TOTAL;

    var msg;
    if (pct >= 90) msg = 'ممتاز. مستواك في سحب العينات قوي.';
    else if (pct >= 75) msg = 'جيد جدًا. باقي شوية مراجعة على الأخطاء.';
    else if (pct >= 60) msg = 'مقبول. راجع الأخطاء تحت كويس.';
    else msg = 'محتاج تراجع مواضيع السحب تاني، وابدأ من الأخطاء تحت.';
    $('resMsg').textContent = msg;

    var ring = $('ringFg');
    var len = 414.7;
    ring.style.strokeDashoffset = String(len);
    setTimeout(function () {
      ring.style.strokeDashoffset = String(len * (1 - pct / 100));
    }, 80);

    buildReview(wrong);
    buildAll(correct);

    show('result');
    $('jumpReview').style.display = wrong ? '' : 'none';
  }

  function answerText(q, idx) {
    if (idx === null || idx === undefined) return 'مفيش إجابة';
    return q.type === 'tf' ? (idx === 0 ? 'صح' : 'غلط') : q.o[idx];
  }

  function buildReview(wrong) {
    var wrap = $('reviewWrap');
    wrap.innerHTML = '';
    if (!wrong) {
      var card = document.createElement('div');
      card.className = 'card';
      card.style.textAlign = 'center';
      card.innerHTML = '<h2 class="rev-title" style="margin-bottom:6px">كل الأسئلة صح</h2>' +
        '<p class="rev-sub">مفيش أخطاء تراجعها. جرّب الإعادة لو عايز تتأكد إنك ثابت.</p>';
      wrap.appendChild(card);
      return;
    }

    var head = document.createElement('div');
    head.innerHTML = '<h2 class="rev-title">مراجعة الأخطاء</h2>' +
      '<p class="rev-sub">' + wrong + ' سؤال غلط من ' + TOTAL + ' — كل واحد مع الإجابة الصح والسبب.</p>';
    wrap.appendChild(head);

    QUESTIONS.forEach(function (q, i) {
      if (state.ans[i] === q.a) return;
      var item = document.createElement('div');
      item.className = 'rev-item';

      var headEl = document.createElement('div');
      headEl.className = 'rev-head';
      headEl.innerHTML = '<span class="tag-bad">غلط</span>' +
        '<span class="rev-topic">' + q.t + '</span>' +
        '<span class="rev-num">سؤال ' + (i + 1) + '</span>';
      item.appendChild(headEl);

      var qt = document.createElement('p');
      qt.className = 'rev-q';
      qt.textContent = q.q;
      item.appendChild(qt);

      var yours = document.createElement('div');
      yours.className = 'ans wrong';
      yours.innerHTML = '<b>إجابتك:</b> ';
      yours.appendChild(document.createTextNode(answerText(q, state.ans[i])));
      item.appendChild(yours);

      var right = document.createElement('div');
      right.className = 'ans right';
      right.innerHTML = '<b>الإجابة الصح:</b> ';
      right.appendChild(document.createTextNode(answerText(q, q.a)));
      item.appendChild(right);

      var exp = document.createElement('div');
      exp.className = 'exp';
      exp.textContent = q.e;
      item.appendChild(exp);

      if (q.figE && FIG[q.figE]) {
        var f = document.createElement('div');
        f.innerHTML = figureHTML(q.figE);
        item.appendChild(f);
      }
      wrap.appendChild(item);
    });
  }

  function buildAll(correct) {
    var wrap = $('allWrap');
    wrap.innerHTML = '';
    var card = document.createElement('div');
    card.className = 'card allcard';

    var head = document.createElement('div');
    head.className = 'allhead';
    head.innerHTML = '<h3>كل الأسئلة</h3><span>' + correct + ' صح · ' + (TOTAL - correct) + ' غلط</span>';
    card.appendChild(head);

    var list = document.createElement('div');
    list.className = 'alllist';
    QUESTIONS.forEach(function (q, i) {
      var ok = state.ans[i] === q.a;
      var row = document.createElement('div');
      row.className = 'allrow';
      var dot = document.createElement('span');
      dot.className = 'dot ' + (ok ? 'ok' : 'bad');
      dot.textContent = ok ? '✓' : '✕';
      var t = document.createElement('span');
      t.className = 't';
      t.textContent = (i + 1) + '. ' + q.q;
      row.appendChild(dot);
      row.appendChild(t);
      list.appendChild(row);
    });
    card.appendChild(list);
    wrap.appendChild(card);
  }

  /* ---------------- التحكم ---------------- */
  function start() {
    state.i = 0;
    for (var n = 0; n < TOTAL; n++) state.ans[n] = null;
    $('reviewWrap').innerHTML = '';
    $('allWrap').innerHTML = '';
    show('quiz');
    renderQuestion();
  }

  $('heroFig').innerHTML = FIG.tubes;
  $('startBtn').addEventListener('click', start);
  $('nextBtn').addEventListener('click', next);
  $('againBtn').addEventListener('click', start);

  document.addEventListener('keydown', function (ev) {
    if (screens.quiz.hidden) return;
    if (ev.key === 'Enter' && !$('nextBtn').disabled) { ev.preventDefault(); next(); }
    var map = { '1': 0, '2': 1, '3': 2, '4': 3 };
    if (map[ev.key] !== undefined) {
      var btns = $('options').querySelectorAll('.opt');
      if (btns[map[ev.key]]) btns[map[ev.key]].click();
    }
  });
})();
