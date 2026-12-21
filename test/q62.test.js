/**
 * Q62 sentence-level speaking for 極く狭い路地の奥にひっそりとある店で、
 * on single quiz testing.
 *   node test/q62.test.js
 */
'use strict';

const assert = require('assert');
const fs = require('fs');
const path = require('path');
const vm = require('vm');

const root = path.join(__dirname, '..');
const QUIZ_PATH = 'data/quizzes/q62-goku-sentence-scene-setting-speaking-v1.json';
const TARGET = '極く狭い路地の奥にひっそりとある店で、';
const PROMPT_TEMPLATE =
  '如果有人講「ZZZ」而你想用日文表達交代場景，鋪墊下文，咁你用日文會點講?';
const LOCKED_PHRASE = '交代場景，鋪墊下文';
const ZZZ = [
  '聽朋友講有間好難搵嘅小店。',
  '行完主街之後，我轉入後面嗰條小路。',
  '地圖標得唔清，我靠住口碑去搵。',
];
const PROMPTS = ZZZ.map(function (zzz) {
  return PROMPT_TEMPLATE.replace('ZZZ', zzz);
});

function read(rel) {
  return fs.readFileSync(path.join(root, rel), 'utf8');
}

const quiz = JSON.parse(read(QUIZ_PATH));
const indexHtml = read('index.html');
const q60Html = read('q60.html');
const q61Html = read('q61.html');
const q62Html = read('q62.html');
const q62Js = read('js/q62.js');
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
assert.strictEqual(quiz.q_number, 'Q62');
assert.strictEqual(quiz.question_number, 62);
assert.strictEqual(quiz.level, 'sentence');
assert.strictEqual(quiz.page_count, 1);
assert.strictEqual(quiz.title_status, '未定');
assert.strictEqual(quiz.question_title_status, '未定');
assert.strictEqual(quiz.sentence, TARGET);
assert.strictEqual(quiz.expected_recording, TARGET);
assert.ok(quiz.expected_recording.endsWith('で、'));
assert.strictEqual(quiz.show_target_sentence_on_question, false);
assert.strictEqual(quiz.locked_phrase, LOCKED_PHRASE);
assert.strictEqual(quiz.locked_phrase_status, '已鎖');
assert.strictEqual(quiz.prompt_template, PROMPT_TEMPLATE);
assert.ok(quiz.prompt_template.indexOf(LOCKED_PHRASE) !== -1);
assert.deepStrictEqual(quiz.zzz_options, ZZZ);
assert.strictEqual(quiz.recording_ui.follows_q61, true);
assert.strictEqual(quiz.recording_ui.record_button_states[0], '開始錄音');
assert.strictEqual(quiz.recording_ui.record_button_states[1], '停止錄音');
assert.strictEqual(quiz.recording_ui.record_button_states[2], '再錄');
assert.strictEqual(quiz.recording_ui.complete_button_label, '提交');
assert.strictEqual(quiz.recording_ui.complete_beside_retake, true);
assert.strictEqual(quiz.recording_ui.skip_button_label, '暫時跳過');
assert.strictEqual(quiz.recording_ui.skip_visible_when_status, '未開到咪。');
assert.strictEqual(quiz.recording_ui.skip_hidden_until_mic_open_fails, true);
assert.strictEqual(quiz.recording_ui.skip_hidden_after_successful_recording, true);
assert.strictEqual(quiz.recording_ui.skip_does_not_send_recording, true);
assert.strictEqual(quiz.recording_ui.after_skip, 'return_to_single_quiz_testing_home');
assert.strictEqual(quiz.recording_ui.show_hear_correct_answer, false);
assert.strictEqual(quiz.recording_ui.play_official_answer_audio_on_submit, false);
assert.strictEqual(quiz.recording_ui.after_submit, 'return_to_single_quiz_testing_home');
assert.strictEqual(quiz.recording_retention.filename_pattern, 'Q62_{yyyyMMdd-HHmmss}_HKT.{ext}');
assert.strictEqual(quiz.recording_retention.live_relay_accepts_q62, false);
assert.strictEqual(quiz.not_written_to_notion, true);
assert.strictEqual(quiz.not_written_to_lucid, true);
assert.strictEqual(quiz.not_written_to_miro, true);

assert.ok(indexHtml.indexOf('<h1>single quiz testing</h1>') !== -1);
assert.ok(indexHtml.indexOf('TEST / 測試 · single quiz testing') !== -1);
assert.ok(indexHtml.indexOf('href="q60.html"') !== -1);
assert.ok(indexHtml.indexOf('href="q61.html"') !== -1);
assert.ok(indexHtml.indexOf('href="q62.html"') !== -1);
assert.ok(indexHtml.indexOf('Q60') !== -1);
assert.ok(indexHtml.indexOf('Q61') !== -1);
assert.ok(indexHtml.indexOf('Q62') !== -1);
assert.ok(indexHtml.indexOf(LOCKED_PHRASE) !== -1);
assert.ok(indexHtml.indexOf('T1') === -1);
assert.ok(indexHtml.indexOf('website-manager-progress-v2-test') === -1);
assert.ok(indexHtml.indexOf(TARGET) === -1);

assert.ok(q60Html.indexOf('js/q60.js') !== -1);
assert.ok(q61Html.indexOf('js/q61.js') !== -1);
assert.ok(q62Html.indexOf('TEST / 測試 · single quiz testing') !== -1);
assert.ok(q62Html.indexOf('js/q62.js') !== -1);
assert.ok(q62Html.indexOf(TARGET) === -1);
assert.ok(q62Js.indexOf(PROMPT_TEMPLATE) !== -1);
assert.ok(q62Js.indexOf(LOCKED_PHRASE) !== -1);
assert.ok(q62Js.indexOf(ZZZ[0]) !== -1);
assert.ok(q62Js.indexOf(ZZZ[1]) !== -1);
assert.ok(q62Js.indexOf(ZZZ[2]) !== -1);
assert.ok(q62Js.indexOf('開始錄音') !== -1);
assert.ok(q62Js.indexOf('停止錄音') !== -1);
assert.ok(q62Js.indexOf('再錄') !== -1);
assert.ok(q62Js.indexOf('重新錄') === -1);
assert.ok(q62Js.indexOf('提交') !== -1);
assert.ok(q62Js.indexOf('暫時跳過') !== -1);
assert.ok(q62Js.indexOf('未開到咪。') !== -1);
assert.ok(q62Js.indexOf('重聽自己') !== -1);
assert.ok(q62Js.indexOf('聽正確答案') === -1);
assert.ok(q62Js.indexOf('下一題') === -1);
assert.ok(q62Js.indexOf('https://q34-test-site-relay.larrytesting.workers.dev') !== -1);
assert.ok(q62Js.indexOf('website-manager-progress-v2-test') === -1);
assert.ok(q62Js.indexOf('localStorage') === -1);
assert.ok(q62Js.indexOf('sessionStorage') === -1);
assert.ok(css.indexOf('.q62-record') !== -1);
assert.ok(readme.indexOf('Q62') !== -1);
assert.ok(readme.indexOf('invalid_quiz') !== -1);
assert.ok(readme.indexOf('暫時跳過') !== -1);
assert.ok(readme.indexOf('未開到咪。') !== -1);
assert.ok(readme.indexOf(LOCKED_PHRASE) !== -1);
assert.ok(readme.indexOf(PROMPT_TEMPLATE) !== -1);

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
  Math: Math,
};
sandbox.window = sandbox;
vm.createContext(sandbox);
vm.runInContext(q62Js, sandbox);
assert.strictEqual(sandbox.Q62.REDO_LABEL, '再錄');
assert.strictEqual(sandbox.Q62.SKIP_LABEL, '暫時跳過');
assert.strictEqual(sandbox.Q62.STATUS_NO_MIC, '未開到咪。');
assert.strictEqual(sandbox.Q62.PROMPT_TEMPLATE, PROMPT_TEMPLATE);
assert.strictEqual(sandbox.Q62.LOCKED_PHRASE, LOCKED_PHRASE);
assert.deepStrictEqual(Array.from(sandbox.Q62.ZZZ_OPTIONS), ZZZ);
assert.strictEqual(sandbox.Q62.buildPrompt(ZZZ[0]), PROMPTS[0]);
assert.strictEqual(sandbox.Q62.buildPrompt(ZZZ[1]), PROMPTS[1]);
assert.strictEqual(sandbox.Q62.buildPrompt(ZZZ[2]), PROMPTS[2]);
assert.ok(PROMPTS[0].indexOf('「' + ZZZ[0] + '」') !== -1);
assert.ok(PROMPTS[1].indexOf('「' + ZZZ[1] + '」') !== -1);
assert.ok(PROMPTS[2].indexOf('「' + ZZZ[2] + '」') !== -1);
assert.strictEqual(sandbox.Q62.pickZzz(function () { return 0; }), ZZZ[0]);
assert.strictEqual(sandbox.Q62.pickZzz(function () { return 0.34; }), ZZZ[1]);
assert.strictEqual(sandbox.Q62.pickZzz(function () { return 0.99; }), ZZZ[2]);
assert.ok(ZZZ.indexOf(sandbox.Q62.chosenZzz) !== -1);
assert.strictEqual(sandbox.Q62.promptText, sandbox.Q62.buildPrompt(sandbox.Q62.chosenZzz));
assert.ok(sandbox.Q62.promptText.indexOf(TARGET) === -1);
assert.strictEqual(
  sandbox.Q62.recordingFilename({
    at: new Date(Date.UTC(2026, 11, 20, 9, 5, 6)),
    mimeType: 'audio/webm;codecs=opus',
  }),
  'Q62_20261220-170506_HKT.webm'
);
assert.strictEqual(sandbox.Q62.formatHktStamp(new Date(Date.UTC(2026, 11, 20, 9, 5, 6))), '20261220-170506');

console.log('ok  q62 spec, home list, prompt texts, random ZZZ, and HKT filename');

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

function collectText(node, out) {
  if (!node) return out;
  if (node.textContent) out.push(node.textContent);
  var kids = node.children || [];
  for (var i = 0; i < kids.length; i++) collectText(kids[i], out);
  return out;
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
  var locationState = { href: 'q62.html' };
  var gum = options.getUserMedia;
  var mediaRecorder = Object.prototype.hasOwnProperty.call(options, 'MediaRecorder')
    ? options.MediaRecorder
    : FakeMediaRecorder;
  var mathObj = Object.create(Math);
  if (typeof options.random === 'function') mathObj.random = options.random;
  var ctx = {
    console: console,
    Date: Date,
    Promise: Promise,
    Blob: Blob,
    URL: URL,
    Uint8Array: Uint8Array,
    JSON: JSON,
    Math: mathObj,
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
  vm.runInContext(q62Js, ctx);
  return {
    ctx: ctx,
    root: root,
    fetchCalls: fetchCalls,
    locationState: locationState,
    instruction: function () {
      return findByClass(root, 'q62-instruction');
    },
    record: function () {
      return findByClass(root, 'q62-record');
    },
    skip: function () {
      return findByClass(root, 'q62-skip');
    },
    submit: function () {
      return findByClass(root, 'q62-submit');
    },
    status: function () {
      return findByClass(root, 'record-status');
    },
    actions: function () {
      return findByClass(root, 'q62-record-actions');
    },
    pageText: function () {
      return collectText(root, []).join('\n');
    },
  };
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

async function runPromptAndSkipTests() {
  var first = loadRunner({ random: function () { return 0; } });
  assert.strictEqual(first.instruction().textContent, PROMPTS[0]);
  assert.ok(first.pageText().indexOf(TARGET) === -1);
  assert.ok(first.pageText().indexOf('聽正確答案') === -1);
  assert.strictEqual(first.record().textContent, '開始錄音');
  assert.strictEqual(first.skip().hidden, true);
  assert.strictEqual(first.submit().hidden, true);

  var second = loadRunner({ random: function () { return 0.5; } });
  assert.strictEqual(second.instruction().textContent, PROMPTS[1]);
  var third = loadRunner({ random: function () { return 0.9; } });
  assert.strictEqual(third.instruction().textContent, PROMPTS[2]);

  var denied = loadRunner({ random: function () { return 0; } });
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

  var unsupported = loadRunner({ mediaDevices: null, MediaRecorder: undefined, random: function () { return 0; } });
  unsupported.record().click();
  await flush();
  assert.strictEqual(unsupported.status().textContent, '呢個瀏覽器未支援錄音。');
  assert.strictEqual(unsupported.skip().hidden, true);

  var allowMic = true;
  var success = loadRunner({
    random: function () { return 0.5; },
    getUserMedia: function () {
      if (!allowMic) return Promise.reject(new Error('denied'));
      return Promise.resolve(fakeStream());
    },
  });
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
  assert.ok(success.pageText().indexOf('重聽自己') !== -1);
  assert.ok(success.pageText().indexOf(TARGET) === -1);
  assert.strictEqual(success.fetchCalls.length, 0);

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

  console.log('ok  q62 prompt hides the Japanese sentence; skip stays hidden until 未開到咪。');
}

async function runSubmitTest() {
  var page = loadRunner({
    random: function () { return 0.9; },
    getUserMedia: function () {
      return Promise.resolve(fakeStream());
    },
  });
  page.record().click();
  await flush();
  page.record().click();
  await flush();
  assert.strictEqual(page.submit().hidden, false);
  page.submit().click();
  await flush();
  await flush();
  assert.strictEqual(page.fetchCalls.length, 1);
  assert.strictEqual(page.fetchCalls[0][0], 'https://q34-test-site-relay.larrytesting.workers.dev');
  var body = JSON.parse(page.fetchCalls[0][1].body);
  assert.ok(String(body.filename).indexOf('Q62_') === 0);
  assert.strictEqual(body.q_number, 'Q62');
  assert.strictEqual(body.quiz_id, 'q62-goku-sentence-scene-setting-speaking-v1');
  assert.strictEqual(body.zzz, ZZZ[2]);
  assert.strictEqual(body.prompt, PROMPTS[2]);
  assert.strictEqual(body.chunk, TARGET);
  assert.ok(body.audio);
  assert.strictEqual(page.locationState.href, 'index.html');
  console.log('ok  q62 submit posts current take with chosen ZZZ and prompt, then returns home');
}

runPromptAndSkipTests()
  .then(runSubmitTest)
  .catch(function (err) {
    console.error(err);
    process.exit(1);
  });
