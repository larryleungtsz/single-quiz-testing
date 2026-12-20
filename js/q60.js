(function () {
  var IMAGE =
    'https://raw.githubusercontent.com/larryleungtsz/flashcard-app/9bb9cbac845d0da464e3e275835569e4dcc6cc10/images/goku-combined-v1.jpeg';
  var YIFA = '極之';
  var REMEMBER_LABEL = '我已經記住咗';
  var INSTRUCTION = '喺張圖點番同發音有關既物件';
  var OK_MARK = '啱';
  var NEXT_LABEL = '下一題';
  var FAIL = '錯咗';
  var REVEAL_MS = 1200;
  var HOTSPOT = { left: 52.33, top: 5.73, width: 38.37, height: 93.75 };

  var root = document.getElementById('runner');
  var slide = 1;
  var locked = false;
  var hint = null;
  var correctBox = null;
  var revealTimer = null;

  function el(tag, className, text) {
    var node = document.createElement(tag);
    if (className) node.className = className;
    if (text != null) node.textContent = text;
    return node;
  }

  function pointInHotspot(point, hotspot) {
    if (!point || !hotspot) return false;
    return (
      point.x >= hotspot.left &&
      point.x <= hotspot.left + hotspot.width &&
      point.y >= hotspot.top &&
      point.y <= hotspot.top + hotspot.height
    );
  }

  function clearTimer() {
    if (revealTimer != null) {
      clearTimeout(revealTimer);
      revealTimer = null;
    }
  }

  function renderSlide1() {
    root.innerHTML = '';
    locked = false;
    hint = null;
    correctBox = null;
    clearTimer();
    root.appendChild(el('p', 'q60-yifa', YIFA));
    var remember = el('button', 'btn btn-primary q60-remember', REMEMBER_LABEL);
    remember.type = 'button';
    remember.addEventListener('click', function () {
      slide = 2;
      renderSlide2();
    });
    root.appendChild(remember);
  }

  function paintBox(wrap, hotspot, className) {
    var box = el('div', className);
    box.style.left = hotspot.left + '%';
    box.style.top = hotspot.top + '%';
    box.style.width = hotspot.width + '%';
    box.style.height = hotspot.height + '%';
    wrap.appendChild(box);
    return box;
  }

  function renderSlide2() {
    root.innerHTML = '';
    locked = false;
    hint = null;
    correctBox = null;
    clearTimer();

    root.appendChild(el('p', 'instruction', INSTRUCTION));
    var wrap = el('div', 'tap-wrap q60-combined');
    var img = document.createElement('img');
    img.src = IMAGE;
    img.alt = '';
    img.className = 'tap-img';
    img.draggable = false;
    img.width = 2752;
    img.height = 1536;
    wrap.appendChild(img);
    root.appendChild(wrap);

    var feedback = el('div', 'quiz-feedback');
    feedback.setAttribute('aria-live', 'polite');
    root.appendChild(feedback);

    function clearHint() {
      if (hint) {
        hint.remove();
        hint = null;
      }
    }

    function clearFeedback() {
      feedback.textContent = '';
      feedback.className = 'quiz-feedback';
    }

    img.addEventListener('click', function (evt) {
      if (locked) return;
      var rect = img.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      var point = {
        x: ((evt.clientX - rect.left) / rect.width) * 100,
        y: ((evt.clientY - rect.top) / rect.height) * 100,
      };
      if (pointInHotspot(point, HOTSPOT)) {
        locked = true;
        clearHint();
        clearFeedback();
        clearTimer();
        correctBox = paintBox(wrap, HOTSPOT, 'hotspot-selected q60-correct-box');
        var mark = el('p', 'q60-ok-line', OK_MARK);
        var nextBtn = el('button', 'btn btn-primary q60-next', NEXT_LABEL);
        nextBtn.type = 'button';
        nextBtn.addEventListener('click', function () {
          window.location.href = 'index.html';
        });
        root.appendChild(mark);
        root.appendChild(nextBtn);
        return;
      }
      locked = true;
      clearHint();
      feedback.textContent = FAIL;
      feedback.className = 'quiz-feedback bad q60-fail';
      hint = paintBox(wrap, HOTSPOT, 'hotspot-hint q60-hotspot');
      clearTimer();
      revealTimer = setTimeout(function () {
        revealTimer = null;
        if (!wrap.parentNode) return;
        clearHint();
        clearFeedback();
        locked = false;
      }, REVEAL_MS);
    });
  }

  renderSlide1();

  window.Q60 = {
    pointInHotspot: pointInHotspot,
    HOTSPOT: HOTSPOT,
    IMAGE: IMAGE,
    YIFA: YIFA,
    REMEMBER_LABEL: REMEMBER_LABEL,
    INSTRUCTION: INSTRUCTION,
  };
})();
