(function () {
  var TARGET_SENTENCE = '極く狭い路地の奥にひっそりとある店で、';
  var PROMPT_TEMPLATE =
    '如果有人講「ZZZ」而你想用日文表達交代場景，鋪墊下文，咁你用日文會點講?';
  var LOCKED_PHRASE = '交代場景，鋪墊下文';
  var ZZZ_OPTIONS = [
    '聽朋友講有間好難搵嘅小店。',
    '行完主街之後，我轉入後面嗰條小路。',
    '地圖標得唔清，我靠住口碑去搵。',
  ];
  var RECORD_LABEL = '開始錄音';
  var STOP_LABEL = '停止錄音';
  var REDO_LABEL = '再錄';
  var SUBMIT_LABEL = '提交';
  var SKIP_LABEL = '暫時跳過';
  var REPLAY_LABEL = '重聽自己';
  var STATUS_IDLE = '錄音將會分析你嘅語言能力';
  var STATUS_REC = '錄音中…';
  var STATUS_DONE = '可以重聽自己。錄音將會分析你嘅語言能力';
  var STATUS_UNSUPPORTED = '呢個瀏覽器未支援錄音。';
  var STATUS_NO_MIC = '未開到咪。';
  var STATUS_NO_STOP = '停唔到錄音。';
  var QUIZ_ID = 'q62-goku-sentence-scene-setting-speaking-v1';
  var OBJECTIVE = 'sentence_scene_setting_speaking';
  var Q_NUMBER = 'Q62';
  // Same test-site relay Q61 uses. The live worker currently accepts Q34,
  // Q35, Q4, Q7, and Q54 only, so a Q62 post comes back invalid_quiz.
  // A failed post must not block leaving the question.
  var RELAY_URL = 'https://q34-test-site-relay.larrytesting.workers.dev';

  var root = document.getElementById('runner');
  var recorder = null;
  var chosenZzz = pickZzz();
  var promptText = buildPrompt(chosenZzz);

  function el(tag, className, text) {
    var node = document.createElement(tag);
    if (className) node.className = className;
    if (text != null) node.textContent = text;
    return node;
  }

  function pad(n) {
    return (n < 10 ? '0' : '') + n;
  }

  /** Asia/Hong_Kong has no daylight-saving shift. yyyyMMdd-HHmmss from UTC+8. */
  function formatHktStamp(date) {
    var ms = date instanceof Date ? date.getTime() : Number(date);
    if (!isFinite(ms)) ms = Date.now();
    var hkt = new Date(ms + 8 * 60 * 60 * 1000);
    return (
      String(hkt.getUTCFullYear()) +
      pad(hkt.getUTCMonth() + 1) +
      pad(hkt.getUTCDate()) +
      '-' +
      pad(hkt.getUTCHours()) +
      pad(hkt.getUTCMinutes()) +
      pad(hkt.getUTCSeconds())
    );
  }

  function recordingExtension(mimeType) {
    var mime = String(mimeType || '')
      .toLowerCase()
      .split(';')[0]
      .trim();
    if (mime === 'audio/webm' || mime === 'video/webm') return 'webm';
    if (mime === 'audio/mp4' || mime === 'video/mp4') return 'mp4';
    if (mime === 'audio/m4a' || mime === 'audio/x-m4a' || mime === 'audio/aac') return 'm4a';
    if (mime === 'audio/ogg' || mime === 'audio/opus') return 'ogg';
    if (mime === 'audio/wav' || mime === 'audio/wave' || mime === 'audio/x-wav') return 'wav';
    if (mime === 'audio/mpeg' || mime === 'audio/mp3') return 'mp3';
    var sub = mime.indexOf('/') === -1 ? '' : mime.split('/')[1];
    sub = sub.replace(/^x-/, '').replace(/[^a-z0-9]/g, '');
    return sub || 'webm';
  }

  function recordingFilename(spec) {
    spec = spec || {};
    var stamp = formatHktStamp(spec.at || new Date());
    var ext = spec.ext || recordingExtension(spec.mimeType);
    return Q_NUMBER + '_' + stamp + '_HKT.' + ext;
  }

  /** Each visit picks exactly one of the three ZZZ lines with Math.random. */
  function pickZzz(randomFn) {
    var rand = typeof randomFn === 'function' ? randomFn : Math.random;
    var n = Number(rand());
    if (!isFinite(n)) n = 0;
    var i = Math.floor(n * ZZZ_OPTIONS.length);
    if (i < 0) i = 0;
    if (i >= ZZZ_OPTIONS.length) i = ZZZ_OPTIONS.length - 1;
    return ZZZ_OPTIONS[i];
  }

  function buildPrompt(zzz) {
    return PROMPT_TEMPLATE.replace('ZZZ', zzz == null ? '' : String(zzz));
  }

  function bytesToBase64(bytes) {
    var alphabet = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/';
    var out = '';
    var i = 0;
    var len = bytes ? bytes.length : 0;
    while (i + 2 < len) {
      var n = (bytes[i] << 16) | (bytes[i + 1] << 8) | bytes[i + 2];
      out += alphabet.charAt((n >> 18) & 63);
      out += alphabet.charAt((n >> 12) & 63);
      out += alphabet.charAt((n >> 6) & 63);
      out += alphabet.charAt(n & 63);
      i += 3;
    }
    if (i < len) {
      var a = bytes[i];
      var b = i + 1 < len ? bytes[i + 1] : 0;
      var rest = (a << 16) | (b << 8);
      out += alphabet.charAt((rest >> 18) & 63);
      out += alphabet.charAt((rest >> 12) & 63);
      out += i + 1 < len ? alphabet.charAt((rest >> 6) & 63) : '=';
      out += '=';
    }
    return out;
  }

  function blobToBase64(blob) {
    return new Promise(function (resolve, reject) {
      if (!blob || typeof blob.arrayBuffer !== 'function') {
        reject(new Error('no audio'));
        return;
      }
      blob.arrayBuffer().then(function (buf) {
        resolve(bytesToBase64(new Uint8Array(buf)));
      }, reject);
    });
  }

  function createAudioRecorder(stream) {
    var mime = '';
    if (typeof MediaRecorder !== 'undefined' && MediaRecorder.isTypeSupported && MediaRecorder.isTypeSupported('audio/webm')) {
      mime = 'audio/webm';
    }
    return mime ? new MediaRecorder(stream, { mimeType: mime }) : new MediaRecorder(stream);
  }

  /**
   * Fire-and-forget POST of the take currently shown. Stop and 再錄 do not
   * call this. A missing take posts nothing. Extra fields zzz and prompt
   * sit beside the Q61 payload keys. The live relay currently rejects Q62
   * with invalid_quiz; that rejection is not a reason to skip the post,
   * and a network or HTTP failure is ignored so the learner still leaves.
   */
  function postQ62Recording(take) {
    if (!take || !take.blob) return;
    var filename = take.filename == null ? '' : String(take.filename);
    if (filename.indexOf('Q62_') !== 0) return;
    var relayFetch = window.fetch;
    if (typeof relayFetch !== 'function') return;
    var timeHkt = formatHktStamp(new Date()) + ' HKT';
    var mime = take.mimeType == null ? '' : String(take.mimeType).trim();
    try {
      return blobToBase64(take.blob).then(function (audio) {
        var payload = {
          filename: filename,
          chunk: take.chunkName == null ? TARGET_SENTENCE : String(take.chunkName),
          quiz_id: QUIZ_ID,
          time_hkt: timeHkt,
          audio: audio,
          q_number: Q_NUMBER,
          objective: OBJECTIVE,
          prompt: take.prompt == null ? promptText : String(take.prompt),
          zzz: take.zzz == null ? chosenZzz : String(take.zzz),
        };
        if (mime) payload.mime = mime;
        var body = JSON.stringify(payload);
        var started;
        try {
          started = relayFetch(RELAY_URL, {
            method: 'POST',
            credentials: 'omit',
            keepalive: true,
            headers: { 'Content-Type': 'application/json' },
            body: body,
          });
        } catch (eKeepalive) {
          started = relayFetch(RELAY_URL, {
            method: 'POST',
            credentials: 'omit',
            headers: { 'Content-Type': 'application/json' },
            body: body,
          });
        }
        if (started && typeof started.then === 'function') {
          started.then(
            function () {},
            function () {}
          );
        }
      });
    } catch (err) {
      return Promise.resolve();
    }
  }

  function leaveToHome() {
    window.location.href = 'index.html';
  }

  function disposeRecorder() {
    if (recorder && typeof recorder.dispose === 'function') recorder.dispose();
    recorder = null;
  }

  function mountRecorder(parent) {
    var rec = null;
    var chunks = [];
    var objectUrl = null;
    var stream = null;
    var disposed = false;
    var arming = false;
    var hasTake = false;
    var submitted = false;
    var finishedTake = null;
    var status = el('p', 'record-status', STATUS_IDLE);
    var recordBtn = el('button', 'btn q4-record q62-record', RECORD_LABEL);
    recordBtn.type = 'button';
    var playback = el('div', 'record-playback');
    var recordBox = el('div', 'record-box q4-record-box q62-record-box');
    var actions = el('div', 'q62-record-actions');
    var submit = el('button', 'btn btn-primary q62-submit', SUBMIT_LABEL);
    submit.type = 'button';
    submit.hidden = true;
    var skip = el('button', 'btn q62-skip', SKIP_LABEL);
    skip.type = 'button';
    skip.hidden = true;

    function revoke() {
      if (objectUrl) {
        try {
          URL.revokeObjectURL(objectUrl);
        } catch (e) {
          /* already gone */
        }
        objectUrl = null;
      }
    }

    function stopTracks() {
      if (!stream) return;
      try {
        stream.getTracks().forEach(function (track) {
          track.stop();
        });
      } catch (e) {
        /* ignore */
      }
      stream = null;
    }

    function showSubmit() {
      submit.hidden = false;
    }

    function hideSubmit() {
      submit.hidden = true;
    }

    function syncSkip() {
      skip.hidden = status.textContent !== STATUS_NO_MIC;
    }

    function failMic(msg) {
      status.textContent = msg;
      recordBtn.textContent = hasTake ? REDO_LABEL : RECORD_LABEL;
      syncSkip();
    }

    recordBtn.addEventListener('click', function () {
      if (disposed || arming || submitted) return;
      if (rec && rec.state === 'recording') {
        try {
          rec.stop();
        } catch (e) {
          failMic(STATUS_NO_STOP);
        }
        return;
      }
      var devices = navigator.mediaDevices;
      if (!devices || typeof devices.getUserMedia !== 'function' || typeof MediaRecorder === 'undefined') {
        failMic(STATUS_UNSUPPORTED);
        return;
      }
      arming = true;
      devices.getUserMedia({ audio: true }).then(
        function (nextStream) {
          arming = false;
          if (disposed) {
            try {
              nextStream.getTracks().forEach(function (track) {
                track.stop();
              });
            } catch (e) {
              /* ignore */
            }
            return;
          }
          stopTracks();
          stream = nextStream;
          var nextRec;
          try {
            nextRec = createAudioRecorder(nextStream);
          } catch (eCreate) {
            stopTracks();
            failMic(STATUS_UNSUPPORTED);
            return;
          }
          chunks = [];
          nextRec.ondataavailable = function (event) {
            if (event.data && event.data.size) chunks.push(event.data);
          };
          nextRec.onstop = function () {
            var mimeType = nextRec && nextRec.mimeType ? nextRec.mimeType : 'audio/webm';
            var take = chunks.slice();
            chunks = [];
            stopTracks();
            if (disposed) return;
            var blob = new Blob(take, { type: mimeType });
            revoke();
            objectUrl = URL.createObjectURL(blob);
            playback.innerHTML = '';
            var taken = document.createElement('audio');
            taken.controls = true;
            taken.src = objectUrl;
            playback.appendChild(el('p', 'hint', REPLAY_LABEL));
            playback.appendChild(taken);
            status.textContent = STATUS_DONE;
            syncSkip();
            recordBtn.textContent = REDO_LABEL;
            finishedTake = {
              blob: blob,
              mimeType: mimeType,
              chunkName: TARGET_SENTENCE,
              filename: recordingFilename({ mimeType: mimeType }),
              zzz: chosenZzz,
              prompt: promptText,
            };
            hasTake = true;
            showSubmit();
          };
          try {
            nextRec.start();
          } catch (eStart) {
            rec = null;
            stopTracks();
            failMic(STATUS_NO_MIC);
            return;
          }
          rec = nextRec;
          hasTake = false;
          finishedTake = null;
          hideSubmit();
          revoke();
          playback.innerHTML = '';
          recordBtn.textContent = STOP_LABEL;
          status.textContent = STATUS_REC;
          syncSkip();
        },
        function () {
          arming = false;
          if (!disposed) failMic(STATUS_NO_MIC);
        }
      );
    });

    submit.addEventListener('click', function () {
      if (submitted || submit.hidden) return;
      if (!hasTake || !finishedTake) return;
      submitted = true;
      var take = finishedTake;
      var leaving = false;
      function leaveOnce() {
        if (leaving) return;
        leaving = true;
        dispose();
        leaveToHome();
      }
      var posted;
      try {
        posted = postQ62Recording(take);
      } catch (ePost) {
        posted = null;
      }
      if (posted && typeof posted.then === 'function') {
        posted.then(leaveOnce, leaveOnce);
      } else {
        leaveOnce();
      }
    });

    skip.addEventListener('click', function () {
      if (disposed || skip.hidden || submitted) return;
      submitted = true;
      dispose();
      leaveToHome();
    });

    actions.appendChild(recordBtn);
    actions.appendChild(skip);
    actions.appendChild(submit);
    recordBox.appendChild(status);
    recordBox.appendChild(playback);
    recordBox.appendChild(actions);
    parent.appendChild(recordBox);

    function dispose() {
      disposed = true;
      chunks = [];
      if (rec && rec.state === 'recording') {
        rec.ondataavailable = null;
        var stopped = rec;
        rec = null;
        stopped.onstop = function () {
          stopTracks();
        };
        try {
          stopped.stop();
        } catch (e) {
          stopTracks();
        }
      } else {
        stopTracks();
      }
      revoke();
      playback.innerHTML = '';
    }
    dispose.box = recordBox;
    dispose.submit = submit;
    return dispose;
  }

  function renderQuestion() {
    disposeRecorder();
    root.innerHTML = '';
    root.appendChild(el('p', 'instruction q62-instruction', promptText));
    recorder = mountRecorder(root);
  }

  renderQuestion();

  window.Q62 = {
    TARGET_SENTENCE: TARGET_SENTENCE,
    PROMPT_TEMPLATE: PROMPT_TEMPLATE,
    LOCKED_PHRASE: LOCKED_PHRASE,
    ZZZ_OPTIONS: ZZZ_OPTIONS.slice(),
    chosenZzz: chosenZzz,
    promptText: promptText,
    RECORD_LABEL: RECORD_LABEL,
    STOP_LABEL: STOP_LABEL,
    REDO_LABEL: REDO_LABEL,
    SUBMIT_LABEL: SUBMIT_LABEL,
    SKIP_LABEL: SKIP_LABEL,
    STATUS_NO_MIC: STATUS_NO_MIC,
    STATUS_UNSUPPORTED: STATUS_UNSUPPORTED,
    REPLAY_LABEL: REPLAY_LABEL,
    QUIZ_ID: QUIZ_ID,
    OBJECTIVE: OBJECTIVE,
    RELAY_URL: RELAY_URL,
    pickZzz: pickZzz,
    buildPrompt: buildPrompt,
    formatHktStamp: formatHktStamp,
    recordingFilename: recordingFilename,
    recordingExtension: recordingExtension,
    postQ62Recording: postQ62Recording,
  };
})();
