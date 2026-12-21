/**
 * Q61 sounding object → Speaking for 極く on single quiz testing.
 *   node test/q61.test.js
 */
'use strict';

const assert = require('assert');
const fs = require('fs');
const path = require('path');
const vm = require('vm');

const root = path.join(__dirname, '..');
const QUIZ_PATH = 'data/quizzes/q61-goku-sounding-object-to-speaking-v1.json';
const IMAGE =
  'https://raw.githubusercontent.com/larryleungtsz/flashcard-app/9bb9cbac845d0da464e3e275835569e4dcc6cc10/images/goku-combined-v1.jpeg';

function read(rel) {
  return fs.readFileSync(path.join(root, rel), 'utf8');
}

const quiz = JSON.parse(read(QUIZ_PATH));
const indexHtml = read('index.html');
const q60Html = read('q60.html');
const q60Js = read('js/q60.js');
const q61Html = read('q61.html');
const q61Js = read('js/q61.js');
const css = read('css/app.css');
const readme = read('README.md');
const quizFiles = fs.readdirSync(path.join(root, 'data/quizzes')).filter(function (name) {
  return name.endsWith('.json');
});

assert.deepStrictEqual(quizFiles.sort(), [
  'q60-goku-yifa-to-sounding-object-v1.json',
  'q61-goku-sounding-object-to-speaking-v1.json',
  'q62-goku-sentence-scene-setting-speaking-v1.json',
]);
assert.strictEqual(quiz.q_number, 'Q61');
assert.strictEqual(quiz.direction, 'sounding object → Speaking');
assert.strictEqual(quiz.chunk.text, '極く');
assert.strictEqual(quiz.slides[0].instruction, '');
assert.strictEqual(quiz.slides[0].instruction_shown, false);
assert.strictEqual(quiz.slides[0].button, '已記住張圖');
assert.strictEqual(quiz.slides[0].picture_tap_grades, false);
assert.strictEqual(quiz.slides[0].picture_tap_advances, false);
assert.strictEqual(quiz.slides[0].show_chunk, false);
assert.strictEqual(quiz.image, IMAGE);
assert.strictEqual(quiz.image_size.width, 2752);
assert.strictEqual(quiz.image_size.height, 1536);
assert.strictEqual(quiz.hotspot.left, 52.33);
assert.strictEqual(quiz.hotspot.top, 5.73);
assert.strictEqual(quiz.hotspot.width, 38.37);
assert.strictEqual(quiz.hotspot.height, 93.75);
assert.strictEqual(quiz.slides[0].box_style.border, '2px solid #3dd68c');
assert.strictEqual(quiz.slides[1].instruction, '請錄低日文讀音');
assert.strictEqual(quiz.slides[1].show_image, false);
assert.strictEqual(quiz.slides[1].show_hotspot, false);
assert.strictEqual(quiz.recording_ui.record_button_states[2], '再錄');
assert.strictEqual(quiz.recording_ui.complete_beside_retake, true);
assert.strictEqual(quiz.recording_ui.skip_button_label, '暫時跳過');
assert.strictEqual(quiz.recording_ui.skip_visible_when_status, '未開到咪。');
assert.strictEqual(quiz.recording_ui.skip_hidden_until_mic_open_fails, true);
assert.strictEqual(quiz.recording_ui.skip_hidden_after_successful_recording, true);
assert.strictEqual(quiz.recording_ui.skip_does_not_send_recording, true);
assert.strictEqual(quiz.recording_ui.after_skip, 'return_to_single_quiz_testing_home');
assert.strictEqual(quiz.recording_ui.play_official_chunk_audio_on_submit, false);
assert.strictEqual(quiz.recording_retention.filename_pattern, 'Q61_{chunk_name}_{yyyyMMdd-HHmmss}_HKT.{ext}');
assert.strictEqual(quiz.recording_retention.live_relay_accepts_q61, false);

assert.ok(indexHtml.indexOf('<h1>single quiz testing</h1>') !== -1);
assert.ok(indexHtml.indexOf('TEST / 測試 · single quiz testing') !== -1);
assert.ok(indexHtml.indexOf('href="q60.html"') !== -1);
assert.ok(indexHtml.indexOf('href="q61.html"') !== -1);
assert.ok(indexHtml.indexOf('Q60') !== -1);
assert.ok(indexHtml.indexOf('Q61') !== -1);
assert.ok(indexHtml.indexOf('T1') === -1);
assert.ok(indexHtml.indexOf('website-manager-progress-v2-test') === -1);

assert.ok(q60Html.indexOf('js/q60.js') !== -1);
assert.ok(q60Js.indexOf('我已經記住咗') !== -1);
assert.ok(q61Html.indexOf('TEST / 測試 · single quiz testing') !== -1);
assert.ok(q61Js.indexOf('已記住張圖') !== -1);
assert.ok(q61Js.indexOf('請錄低日文讀音') !== -1);
assert.ok(q61Js.indexOf('開始錄音') !== -1);
assert.ok(q61Js.indexOf('停止錄音') !== -1);
assert.ok(q61Js.indexOf('再錄') !== -1);
assert.ok(q61Js.indexOf('重新錄') === -1);
assert.ok(q61Js.indexOf('提交') !== -1);
assert.ok(q61Js.indexOf('暫時跳過') !== -1);
assert.ok(q61Js.indexOf('未開到咪。') !== -1);
assert.ok(q61Js.indexOf('重聽自己') !== -1);
assert.ok(q61Js.indexOf('聽正確答案') === -1);
assert.ok(q61Js.indexOf('下一題') === -1);
assert.ok(q61Js.indexOf(IMAGE) !== -1);
assert.ok(q61Js.indexOf('https://q34-test-site-relay.larrytesting.workers.dev') !== -1);
assert.ok(q61Js.indexOf('website-manager-progress-v2-test') === -1);
assert.ok(q61Js.indexOf('localStorage') === -1);
assert.ok(q61Js.indexOf('sessionStorage') === -1);
assert.ok(css.indexOf('2px solid #3dd68c') !== -1 || css.indexOf('2px solid var(--ok)') !== -1);
assert.ok(readme.indexOf('Q61') !== -1);
assert.ok(readme.indexOf('invalid_quiz') !== -1);
assert.ok(readme.indexOf('暫時跳過') !== -1);
assert.ok(readme.indexOf('未開到咪。') !== -1);

function fakeNode() {
  return {
    style: {},
    className: '',
    textContent: '',
    hidden: false,
    children: [],
    appendChild: function (child) {
      this.children.push(child);
      return child;
    },
    addEventListener: function () {},
    setAttribute: function () {},
  };
}

const sandbox = {
  window: {},
  document: {
    getElementById: function () {
      return fakeNode();
    },
    createElement: function () {
      return fakeNode();
    },
  },
};
sandbox.window = sandbox;
vm.createContext(sandbox);
vm.runInContext(q61Js, sandbox);
assert.strictEqual(sandbox.Q61.REDO_LABEL, '再錄');
assert.strictEqual(sandbox.Q61.SKIP_LABEL, '暫時跳過');
assert.strictEqual(sandbox.Q61.STATUS_NO_MIC, '未開到咪。');
assert.strictEqual(sandbox.Q61.INSTRUCTION, '請錄低日文讀音');
assert.strictEqual(
  sandbox.Q61.recordingFilename({
    at: new Date(Date.UTC(2026, 11, 20, 9, 5, 6)),
    mimeType: 'audio/webm;codecs=opus',
  }),
  'Q61_極く_20261220-170506_HKT.webm'
);
assert.strictEqual(sandbox.Q61.formatHktStamp(new Date(Date.UTC(2026, 11, 20, 9, 5, 6))), '20261220-170506');

console.log('ok  q61 spec, home list, recording labels, and HKT filename');

function FakeEl(tag) {
  this.tagName = String(tag || 'div').toUpperCase();
  this.style = {};
  this.className = '';
  this._text = '';
  this.hidden = false;
  this.children = [];
  this.listeners = {};
  this.attributes = {};
  this.parentNode = null;
  this.type = '';
  this.src = '';
  this.alt = '';
  this.controls = false;
  this.draggable = false;
  this.width = 0;
  this.height = 0;
}

Object.defineProperty(FakeEl.prototype, 'textContent', {
  get: function () {
    return this._text;
  },
  set: function (value) {
    this._text = value == null ? '' : String(value);
  },
});

Object.defineProperty(FakeEl.prototype, 'innerHTML', {
  get: function () {
    return '';
  },
  set: function () {
    this.children.forEach(function (child) {
      child.parentNode = null;
    });
    this.children = [];
    this._text = '';
  },
});

FakeEl.prototype.appendChild = function (child) {
  child.parentNode = this;
  this.children.push(child);
  return child;
};

FakeEl.prototype.addEventListener = function (type, fn) {
  if (!this.listeners[type]) this.listeners[type] = [];
  this.listeners[type].push(fn);
};

FakeEl.prototype.click = function () {
  var list = this.listeners.click || [];
  for (var i = 0; i < list.length; i++) list[i]({ type: 'click', target: this });
};

FakeEl.prototype.setAttribute = function (name, value) {
  this.attributes[name] = value;
};

function findByClass(node, className) {
  if (!node) return null;
  var classes = String(node.className || '').split(/\s+/);
  if (classes.indexOf(className) !== -1) return node;
  var kids = node.children || [];
  for (var i = 0; i < kids.length; i++) {
    var found = findByClass(kids[i], className);
    if (found) return found;
  }
  return null;
}

function findByText(node, text) {
  if (!node) return null;
  if (node.textContent === text && (!node.children || node.children.length === 0)) return node;
  var kids = node.children || [];
  for (var i = 0; i < kids.length; i++) {
    var found = findByText(kids[i], text);
    if (found) return found;
  }
  return null;
}

function flush() {
  return new Promise(function (resolve) {
    setImmediate(resolve);
  });
}

function fakeStream() {
  return {
    getTracks: function () {
      return [
        {
          stop: function () {},
        },
      ];
    },
  };
}

function FakeMediaRecorder(stream) {
  this.stream = stream;
  this.state = 'inactive';
  this.mimeType = 'audio/webm';
  this.ondataavailable = null;
  this.onstop = null;
}
FakeMediaRecorder.isTypeSupported = function (type) {
  return type === 'audio/webm';
};
FakeMediaRecorder.prototype.start = function () {
  this.state = 'recording';
};
FakeMediaRecorder.prototype.stop = function () {
  this.state = 'inactive';
  if (typeof this.ondataavailable === 'function') {
    this.ondataavailable({ data: new Blob(['take'], { type: this.mimeType }) });
  }
  if (typeof this.onstop === 'function') this.onstop();
};

function loadRunner(options) {
  options = options || {};
  var root = new FakeEl('div');
  var fetchCalls = [];
  var locationState = { href: 'q61.html' };
  var gum = options.getUserMedia;
  var mediaRecorder = Object.prototype.hasOwnProperty.call(options, 'MediaRecorder')
    ? options.MediaRecorder
    : FakeMediaRecorder;
  var ctx = {
    console: console,
    Date: Date,
    Promise: Promise,
    Blob: Blob,
    URL: URL,
    Uint8Array: Uint8Array,
    JSON: JSON,
    setTimeout: setTimeout,
    clearTimeout: clearTimeout,
    document: {
      getElementById: function (id) {
        return id === 'runner' ? root : null;
      },
      createElement: function (tag) {
        return new FakeEl(tag);
      },
    },
    navigator: {
      mediaDevices:
        typeof gum === 'function'
          ? {
              getUserMedia: gum,
            }
          : options.mediaDevices === null
            ? null
            : {
                getUserMedia: function () {
                  return Promise.reject(new Error('denied'));
                },
              },
    },
    MediaRecorder: mediaRecorder,
    fetch: function () {
      fetchCalls.push(Array.prototype.slice.call(arguments));
      return Promise.resolve({ ok: true });
    },
  };
  ctx.window = ctx;
  ctx.location = locationState;
  ctx.window.location = locationState;
  ctx.window.fetch = ctx.fetch;
  vm.createContext(ctx);
  vm.runInContext(q61Js, ctx);
  return {
    ctx: ctx,
    root: root,
    fetchCalls: fetchCalls,
    locationState: locationState,
    remember: function () {
      return findByText(root, '已記住張圖');
    },
    record: function () {
      return findByClass(root, 'q61-record');
    },
    skip: function () {
      return findByClass(root, 'q61-skip');
    },
    submit: function () {
      return findByClass(root, 'q61-submit');
    },
    status: function () {
      return findByClass(root, 'record-status');
    },
    actions: function () {
      return findByClass(root, 'q61-record-actions');
    },
  };
}

function goToSlide2(page) {
  var remember = page.remember();
  assert.ok(remember, 'slide 1 remember button');
  remember.click();
  assert.ok(page.record(), 'slide 2 record button');
}

function skipIsBesideRecord(page) {
  var actions = page.actions();
  var record = page.record();
  var skip = page.skip();
  assert.ok(actions && record && skip);
  assert.strictEqual(record.parentNode, actions);
  assert.strictEqual(skip.parentNode, actions);
  var recordIndex = actions.children.indexOf(record);
  var skipIndex = actions.children.indexOf(skip);
  assert.ok(recordIndex !== -1 && skipIndex === recordIndex + 1);
}

async function runSkipTests() {
  var denied = loadRunner();
  goToSlide2(denied);
  assert.strictEqual(denied.record().textContent, '開始錄音');
  assert.strictEqual(denied.skip().textContent, '暫時跳過');
  assert.strictEqual(denied.skip().hidden, true);
  assert.notStrictEqual(denied.status().textContent, '未開到咪。');

  denied.record().click();
  await flush();
  assert.strictEqual(denied.status().textContent, '未開到咪。');
  assert.strictEqual(denied.record().textContent, '開始錄音');
  assert.strictEqual(denied.skip().hidden, false);
  skipIsBesideRecord(denied);
  assert.strictEqual(denied.submit().hidden, true);

  denied.skip().click();
  assert.strictEqual(denied.locationState.href, 'index.html');
  assert.strictEqual(denied.fetchCalls.length, 0);

  var unsupported = loadRunner({ mediaDevices: null, MediaRecorder: undefined });
  goToSlide2(unsupported);
  unsupported.record().click();
  await flush();
  assert.strictEqual(unsupported.status().textContent, '呢個瀏覽器未支援錄音。');
  assert.strictEqual(unsupported.skip().hidden, true);

  var allowMic = true;
  var success = loadRunner({
    getUserMedia: function () {
      if (!allowMic) return Promise.reject(new Error('denied'));
      return Promise.resolve(fakeStream());
    },
  });
  goToSlide2(success);
  assert.strictEqual(success.skip().hidden, true);
  success.record().click();
  await flush();
  assert.strictEqual(success.status().textContent, '錄音中…');
  assert.strictEqual(success.record().textContent, '停止錄音');
  assert.strictEqual(success.skip().hidden, true);
  success.record().click();
  await flush();
  assert.strictEqual(success.status().textContent, '可以重聽自己。錄音將會分析你嘅語言能力');
  assert.strictEqual(success.record().textContent, '再錄');
  assert.strictEqual(success.skip().hidden, true);
  assert.strictEqual(success.submit().hidden, false);

  allowMic = false;
  success.record().click();
  await flush();
  assert.strictEqual(success.status().textContent, '未開到咪。');
  assert.strictEqual(success.record().textContent, '再錄');
  assert.strictEqual(success.skip().hidden, false);
  skipIsBesideRecord(success);

  allowMic = true;
  success.record().click();
  await flush();
  assert.strictEqual(success.status().textContent, '錄音中…');
  assert.strictEqual(success.skip().hidden, true);

  console.log('ok  q61 skip stays hidden until 未開到咪。, then leaves home without posting');
}

runSkipTests().catch(function (err) {
  console.error(err);
  process.exit(1);
});
