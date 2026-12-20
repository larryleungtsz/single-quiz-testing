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
