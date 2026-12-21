# single quiz testing

呢個係測試站。主頁列出 Q60、Q61 同 Q62，撳入去就可以直接打開。冇時間表、冇等候鐘數、冇練習隊列。

| | |
|---|---|
| Repo | https://github.com/larryleungtsz/single-quiz-testing |
| GitHub Pages | https://larryleungtsz.github.io/single-quiz-testing/ |

頁頂有固定橙色橫額：**TEST / 測試 · single quiz testing · 測試題庫 · 唔係正式練習站**。

呢個站同 [larrytesting](https://github.com/larryleungtsz/larrytesting) 分開。larrytesting 係另一個測試站，跑成條 T1–T3 時間表。呢度而家有 Q60、Q61 同 Q62，冇時間表、冇等候鐘數、冇練習隊列。

## Q60 `q60-goku-yifa-to-sounding-object-v1`

譯法 → sounding object。只出極く。題名未定。

- Slide 1 只出示已鎖場合譯法「極之」。唔寫說明。唔出「極く」。掣寫「我已經記住咗」，撳咗去 Slide 2。
- Slide 2 唔留「極之」，亦唔出「極く」。說明係「喺張圖點番同發音有關既物件」，保留「既」。
- Slide 2 出示結合圖，答緊嗰陣圖冇框：https://raw.githubusercontent.com/larryleungtsz/flashcard-app/9bb9cbac845d0da464e3e275835569e4dcc6cc10/images/goku-combined-v1.jpeg ，圖 2752×1536。
- 點一次。點中包住綠色哥布林同巨型綠色拳頭嘅框，就算啱。拳頭都算。溫度計意思物件唔係正解。框：left 52.33, top 5.73, width 38.37, height 93.75，單位 percent，邊界計入。
- 點啱：綠色框框住嗰格，出「下一題」，掣上面有綠色「啱」。唔會自動跳。要撳「下一題」。
- 點錯：畫面底中浮出「錯咗」，框住正解，可以再試。重做時個框收返，圖再變返冇標記。

## Q61 `q61-goku-sounding-object-to-speaking-v1`

sounding object → Speaking。只出極く。題名未定。

- Slide 1 出示極く結合圖，並畫上 Q55 嗰個綠框，包住綠色哥布林同巨型綠色拳頭。圖：https://raw.githubusercontent.com/larryleungtsz/flashcard-app/9bb9cbac845d0da464e3e275835569e4dcc6cc10/images/goku-combined-v1.jpeg ，圖 2752×1536。框：left 52.33, top 5.73, width 38.37, height 93.75，單位 percent。綠框跟 Q55：2px solid #3dd68c。
- Slide 1 唔寫說明。唔出「極く」。撳圖唔計分，亦唔會去下一頁。掣寫「已記住張圖」，撳咗去 Slide 2。
- Slide 2 唔留圖，亦唔留綠框，亦唔出「極く」。說明係「請錄低日文讀音」。
- 錄音跟 larrytesting Q54，但重錄掣寫「再錄」，唔寫「重新錄」。開始掣寫「開始錄音」。錄緊嗰陣同一個掣寫「停止錄音」。冇自動停止。
- 第一次錄完之後，錄音掣變「再錄」，「提交」出現喺「再錄」旁邊，並有「重聽自己」。未錄完之前，「提交」係收埋。
- 如果畫面出「未開到咪。」，錄音掣旁邊出「暫時跳過」。未失敗之前收埋。錄成功都唔出。之後再開到咪就收返。再試仍然出「未開到咪。」就再出，包括錄音掣寫「再錄」嗰陣。瀏覽器未支援錄音而出「呢個瀏覽器未支援錄音。」就唔出「暫時跳過」，除非畫面同時係「未開到咪。」。
- 撳「暫時跳過」唔寄錄音，直接返主頁，同 Q61 提交／Q60 下一題去同一個 `index.html`。
- 撳「提交」先寄而家呢段錄音，然後直接返主頁。唔出「聽正確答案」，亦唔播官方 chunk 音。停低錄音同再錄都唔寄信。
- 寄信跟 Q54 同一個測試站 relay：POST https://q34-test-site-relay.larrytesting.workers.dev 。檔名 `Q61_極く_{yyyyMMdd-HHmmss}_HKT.{ext}`，時間用香港時間。而家呢個 relay 未接受 Q61，會回 `invalid_quiz`。寄唔到都要離開呢題。未改 relay worker。

## Q62 `q62-goku-sentence-scene-setting-speaking-v1`

句子級口語。一次一題。題名未定。

- 題目畫面只出提示，唔出目標日文句「極く狭い路地の奥にひっそりとある店で、」。
- 提示原文已鎖：「如果有人講「ZZZ」而你想用日文表達交代場景，鋪墊下文，咁你用日文會點講?」。「交代場景，鋪墊下文」已鎖。
- 每次打開，用 `Math.random` 從下面三句抽一句，放入「」入面，保留引號：
  1. 聽朋友講有間好難搵嘅小店。
  2. 行完主街之後，我轉入後面嗰條小路。
  3. 地圖標得唔清，我靠住口碑去搵。
- 預期錄音係「極く狭い路地の奥にひっそりとある店で、」，包括句末「で、」。
- 錄音跟 Q61。開始掣寫「開始錄音」。錄緊嗰陣同一個掣寫「停止錄音」。冇自動停止。重錄掣寫「再錄」。
- 第一次錄完之後，錄音掣變「再錄」，「提交」出現喺「再錄」旁邊，並有「重聽自己」。未錄完之前，「提交」係收埋。
- 如果畫面出「未開到咪。」，錄音掣旁邊出「暫時跳過」。未失敗之前收埋。錄成功都唔出。之後再開到咪就收返。再試仍然出「未開到咪。」就再出，包括錄音掣寫「再錄」嗰陣。瀏覽器未支援錄音而出「呢個瀏覽器未支援錄音。」就唔出「暫時跳過」，除非畫面同時係「未開到咪。」。
- 撳「暫時跳過」唔寄錄音，直接返主頁，同 Q62 提交／Q61 提交／Q60 下一題去同一個 `index.html`。
- 撳「提交」先寄而家呢段錄音，然後直接返主頁。唔出「聽正確答案」，亦唔播正確答案。停低錄音同再錄都唔寄信。
- 寄信跟 Q61 同一個測試站 relay：POST https://q34-test-site-relay.larrytesting.workers.dev 。檔名 `Q62_{yyyyMMdd-HHmmss}_HKT.{ext}`，時間用香港時間。payload 保留 Q61 欄位，並加上今次抽中嘅 ZZZ 同完整提示。而家呢個 relay 未接受 Q62，會回 `invalid_quiz`。寄唔到都要離開呢題。未改 relay worker。

GitHub Pages 由 `main` 分支根目錄發佈，同 larrytesting 一樣。呢個站唔用 `website-manager-progress-v2-test`。
