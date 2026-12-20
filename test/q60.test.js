/**
 * Q60 譯法 → sounding object for 極く on single quiz testing.
 *   node test/q60.test.js
 */
'use strict';

const assert = require('assert');
const fs = require('fs');
const path = require('path');

const root = path.join(__dirname, '..');
const QUIZ_PATH = 'data/quizzes/q60-goku-yifa-to-sounding-object-v1.json';
const IMAGE =
  'https://raw.githubusercontent.com/larryleungtsz/flashcard-app/9bb9cbac845d0da464e3e275835569e4dcc6cc10/images/goku-combined-v1.jpeg';
const GO = { left: 52.33, top: 5.73, width: 38.37, height: 93.75 };
const FIST = { left: 63.37, top: 5.73, width: 27.33, height: 43.75 };
const MEANING = { left: 23.84, top: 0.0, width: 28.2, height: 84.9 };

function read(rel) {
  return fs.readFileSync(path.join(root, rel), 'utf8');
}

function pointInHotspot(point, hotspot) {
  return (
    point.x >= hotspot.left &&
    point.x <= hotspot.left + hotspot.width &&
    point.y >= hotspot.top &&
    point.y <= hotspot.top + hotspot.height
  );
}

const quiz = JSON.parse(read(QUIZ_PATH));
const indexHtml = read('index.html');
const q60Html = read('q60.html');
const q60Js = read('js/q60.js');
const readme = read('README.md');
const quizFiles = fs.readdirSync(path.join(root, 'data/quizzes')).filter(function (name) {
  return name.endsWith('.json');
});

assert.ok(quizFiles.indexOf('q60-goku-yifa-to-sounding-object-v1.json') !== -1);
assert.strictEqual(quiz.q_number, 'Q60');
assert.strictEqual(quiz.direction, '譯法 → sounding object');
assert.strictEqual(quiz.passage_yifa, '極之');
assert.strictEqual(quiz.slides[0].shown_text, '極之');
assert.strictEqual(quiz.slides[0].instruction, '');
assert.strictEqual(quiz.slides[0].instruction_shown, false);
assert.strictEqual(quiz.slides[0].button, '我已經記住咗');
assert.strictEqual(quiz.slides[1].instruction, '喺張圖點番同發音有關既物件');
assert.ok(quiz.slides[1].instruction.indexOf('既') !== -1);
assert.strictEqual(quiz.slides[1].show_passage_yifa, false);
assert.strictEqual(quiz.image, IMAGE);
assert.strictEqual(quiz.image_size.width, 2752);
assert.strictEqual(quiz.image_size.height, 1536);
assert.strictEqual(quiz.hotspot.left, GO.left);
assert.strictEqual(quiz.hotspot.top, GO.top);
assert.strictEqual(quiz.hotspot.width, GO.width);
assert.strictEqual(quiz.hotspot.height, GO.height);
assert.strictEqual(quiz.meaning_hotspot.hotspot.left, MEANING.left);
assert.strictEqual(quiz.feedback.correct_mark, '啱');
assert.strictEqual(quiz.feedback.correct_mark.charCodeAt(0), 0x5571);
assert.strictEqual(quiz.grading.on_fail_message, '錯咗');
assert.strictEqual(quiz.grading.boundary, 'inclusive');

assert.ok(indexHtml.indexOf('<h1>single quiz testing</h1>') !== -1);
assert.ok(indexHtml.indexOf('TEST / 測試 · single quiz testing') !== -1);
assert.ok(indexHtml.indexOf('href="q60.html"') !== -1);
assert.ok(indexHtml.indexOf('Q60') !== -1);
assert.ok(indexHtml.indexOf('href="q60.html"') !== -1);
assert.ok(indexHtml.indexOf('T1') === -1);
assert.ok(indexHtml.indexOf('website-manager-progress-v2-test') === -1);

assert.ok(q60Html.indexOf('TEST / 測試 · single quiz testing') !== -1);
assert.ok(q60Js.indexOf('我已經記住咗') !== -1);
assert.ok(q60Js.indexOf('喺張圖點番同發音有關既物件') !== -1);
assert.ok(q60Js.indexOf('極之') !== -1);
assert.ok(q60Js.indexOf(IMAGE) !== -1);
assert.ok(q60Js.indexOf('website-manager-progress-v2-test') === -1);
assert.ok(readme.indexOf('website-manager-progress-v2-test') !== -1);

assert.strictEqual(pointInHotspot({ x: 77.035, y: 27.605 }, GO), true);
assert.strictEqual(pointInHotspot({ x: 55, y: 30 }, GO), true);
assert.strictEqual(pointInHotspot({ x: 38, y: 40 }, GO), false);
assert.strictEqual(pointInHotspot({ x: 38, y: 40 }, MEANING), true);
assert.strictEqual(pointInHotspot({ x: 10, y: 10 }, GO), false);
assert.strictEqual(pointInHotspot({ x: GO.left, y: GO.top }, GO), true);
assert.strictEqual(pointInHotspot({ x: GO.left + GO.width, y: GO.top + GO.height }, GO), true);
assert.ok(FIST.left >= GO.left);
assert.ok(FIST.top >= GO.top);
assert.ok(FIST.left + FIST.width <= GO.left + GO.width);
assert.ok(FIST.top + FIST.height <= GO.top + GO.height);

console.log('ok  q60 spec, home list, and hotspot grading');
