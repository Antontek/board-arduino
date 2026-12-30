// Arduino 的範例：同一個資料夾的 .obk 檔，打包時放進開發板套件的 samples/。格式見網站的 lib/projects/samples.js
//   id        全站不能重複（範例的網址用它）
//   file      這個資料夾裡的檔名
//   boards    適用的開發板（第一個是開啟時預設的開發板）；codeType 是程式碼類型
//   level     難度：basic（入門）| advanced（進階）| contest（競賽）
//   name / desc / tags 可以寫成 { 'zh-hant': …, en: … } 依語言顯示
// 閃爍 LED、按鈕控制 LED、讀取可變電阻、呼吸燈、伺服馬達來回轉動與 Arduino IDE 內建範例（Blink、Button、AnalogReadSerial、Fade、Servo › Sweep）的接線相同
const BOARDS = ["arduino.uno"];

export default [
  {
    id: "arduino-blink",
    file: "blink.obk",
    boards: BOARDS,
    codeType: "cpp",
    level: "basic",
    name: {
      "zh-hant": "閃爍 LED",
      "zh-hans": "闪烁 LED",
      en: "Blink",
      ja: "LED の点滅",
    },
    desc: {
      "zh-hant":
        "板上的 LED（D13）亮 1 秒、暗 1 秒，一直重複。不用接任何零件。",
      "zh-hans":
        "板上的 LED（D13）亮 1 秒、灭 1 秒，一直重复。不用接任何元件。",
      en: "The on-board LED (D13) turns on for 1 second and off for 1 second, over and over. No parts needed.",
      ja: "ボード上の LED（D13）が 1 秒点灯、1 秒消灯をくり返します。部品は不要です。",
    },
    tags: {
      "zh-hant": ["數位輸出", "LED"],
      "zh-hans": ["数字输出", "LED"],
      en: ["Digital output", "LED"],
      ja: ["デジタル出力", "LED"],
    },
  },
  {
    id: "arduino-button-led",
    file: "button-led.obk",
    boards: BOARDS,
    codeType: "cpp",
    level: "basic",
    name: {
      "zh-hant": "按鈕控制 LED",
      "zh-hans": "按钮控制 LED",
      en: "Button and LED",
      ja: "ボタンで LED",
    },
    desc: {
      "zh-hant":
        "按鈕接在 D2 與 GND 之間（使用內建上拉電阻），按住時板上的 LED 亮、放開時暗。",
      "zh-hans":
        "按钮接在 D2 与 GND 之间（使用内置上拉电阻），按住时板上的 LED 亮、松开时灭。",
      en: "A button between D2 and GND (using the internal pull-up). The on-board LED is on while the button is held.",
      ja: "D2 と GND の間にボタンをつなぎます（内部プルアップを使用）。押している間ボード上の LED が点灯します。",
    },
    tags: {
      "zh-hant": ["數位輸入", "按鈕"],
      "zh-hans": ["数字输入", "按钮"],
      en: ["Digital input", "Button"],
      ja: ["デジタル入力", "ボタン"],
    },
  },
  {
    id: "arduino-potentiometer",
    file: "potentiometer.obk",
    boards: BOARDS,
    codeType: "cpp",
    level: "basic",
    name: {
      "zh-hant": "讀取可變電阻",
      "zh-hans": "读取可变电阻",
      en: "Read a potentiometer",
      ja: "可変抵抗の読み取り",
    },
    desc: {
      "zh-hant":
        "可變電阻的中間腳接 A0、兩側接 5V 與 GND，每 0.1 秒把讀值（0～1023）輸出到主控台。",
      "zh-hans":
        "可变电阻的中间脚接 A0、两侧接 5V 与 GND，每 0.1 秒把读数（0～1023）输出到控制台。",
      en: "Potentiometer wiper to A0, outer pins to 5V and GND. Prints the reading (0–1023) to the console every 0.1 seconds.",
      ja: "可変抵抗の中央のピンを A0、両端を 5V と GND につなぎ、0.1 秒ごとに読み取った値（0～1023）をコンソールに出力します。",
    },
    tags: {
      "zh-hant": ["類比輸入", "主控台"],
      "zh-hans": ["模拟输入", "控制台"],
      en: ["Analog input", "Console"],
      ja: ["アナログ入力", "コンソール"],
    },
  },
  {
    id: "arduino-fade",
    file: "fade.obk",
    boards: BOARDS,
    codeType: "cpp",
    level: "basic",
    name: {
      "zh-hant": "呼吸燈",
      "zh-hans": "呼吸灯",
      en: "Fade",
      ja: "LED のフェード",
    },
    desc: {
      "zh-hant":
        "LED 串接 220Ω 電阻接在 D9，用 PWM 讓 LED 慢慢變亮再慢慢變暗。",
      "zh-hans":
        "LED 串联 220Ω 电阻接在 D9，用 PWM 让 LED 慢慢变亮再慢慢变暗。",
      en: "An LED with a 220 Ω resistor on D9 slowly brightens and dims using PWM.",
      ja: "220Ω の抵抗をつないだ LED を D9 に接続し、PWM でゆっくり明るく、ゆっくり暗くします。",
    },
    tags: {
      "zh-hant": ["PWM", "變數"],
      "zh-hans": ["PWM", "变量"],
      en: ["PWM", "Variables"],
      ja: ["PWM", "変数"],
    },
  },
  {
    id: "arduino-servo-sweep",
    file: "servo-sweep.obk",
    boards: BOARDS,
    codeType: "cpp",
    level: "basic",
    name: {
      "zh-hant": "伺服馬達來回轉動",
      "zh-hans": "舵机来回转动",
      en: "Servo sweep",
      ja: "サーボの往復",
    },
    desc: {
      "zh-hant":
        "伺服馬達的訊號線接 D9、電源線接 5V 與 GND，從 0 度慢慢轉到 180 度再轉回來。",
      "zh-hans":
        "舵机的信号线接 D9、电源线接 5V 与 GND，从 0 度慢慢转到 180 度再转回来。",
      en: "Servo signal wire to D9, power to 5V and GND. Slowly turns from 0 to 180 degrees and back.",
      ja: "サーボの信号線を D9、電源線を 5V と GND につなぎ、0 度から 180 度までゆっくり回して戻します。",
    },
    tags: {
      "zh-hant": ["伺服馬達", "變數"],
      "zh-hans": ["舵机", "变量"],
      en: ["Servo", "Variables"],
      ja: ["サーボ", "変数"],
    },
  },
  {
    id: "arduino-dc-motor",
    file: "dc-motor.obk",
    boards: BOARDS,
    codeType: "cpp",
    level: "basic",
    name: {
      "zh-hant": "直流馬達正轉反轉",
      "zh-hans": "直流电机正转反转",
      en: "DC motor forward and back",
      ja: "DC モーターの正転と逆転",
    },
    desc: {
      "zh-hant":
        "馬達接 L298N 驅動板的 OUT1、OUT2；驅動板 IN1 接 D7、IN2 接 D8、ENA 接 D5（拔掉 ENA 跳線帽）。馬達正轉 2 秒、停 1 秒、反轉 2 秒、停 1 秒。",
      "zh-hans":
        "电机接 L298N 驱动板的 OUT1、OUT2；驱动板 IN1 接 D7、IN2 接 D8、ENA 接 D5（拔掉 ENA 跳线帽）。电机正转 2 秒、停 1 秒、反转 2 秒、停 1 秒。",
      en: "Motor on OUT1 and OUT2 of an L298N driver; driver IN1 to D7, IN2 to D8, ENA to D5 (remove the ENA jumper). Runs forward 2 s, stops 1 s, runs backward 2 s, stops 1 s.",
      ja: "モーターを L298N ドライバーの OUT1、OUT2 に、ドライバーの IN1 を D7、IN2 を D8、ENA を D5 につなぎます（ENA のジャンパーを外します）。正転 2 秒、停止 1 秒、逆転 2 秒、停止 1 秒をくり返します。",
    },
    tags: {
      "zh-hant": ["直流馬達", "PWM"],
      "zh-hans": ["直流电机", "PWM"],
      en: ["DC motor", "PWM"],
      ja: ["DC モーター", "PWM"],
    },
  },
  {
    id: "arduino-ultrasonic",
    file: "ultrasonic.obk",
    boards: BOARDS,
    codeType: "cpp",
    level: "basic",
    name: {
      "zh-hant": "超音波測距",
      "zh-hans": "超声波测距",
      en: "Ultrasonic distance",
      ja: "超音波で距離を測る",
    },
    desc: {
      "zh-hant":
        "超音波感測器（HC-SR04）Trig 接 D12、Echo 接 D11、VCC 接 5V、GND 接 GND。每 0.1 秒輸出距離（公分），20 公分以內時板上的 LED（D13）亮起。",
      "zh-hans":
        "超声波传感器（HC-SR04）Trig 接 D12、Echo 接 D11、VCC 接 5V、GND 接 GND。每 0.1 秒输出距离（厘米），20 厘米以内时板上的 LED（D13）亮起。",
      en: "HC-SR04 ultrasonic sensor: Trig to D12, Echo to D11, VCC to 5V, GND to GND. Prints the distance (cm) every 0.1 seconds and lights the on-board LED (D13) within 20 cm.",
      ja: "超音波センサー（HC-SR04）の Trig を D12、Echo を D11、VCC を 5V、GND を GND につなぎます。0.1 秒ごとに距離（cm）を出力し、20 cm 以内でボード上の LED（D13）を点灯します。",
    },
    tags: {
      "zh-hant": ["超音波", "主控台"],
      "zh-hans": ["超声波", "控制台"],
      en: ["Ultrasonic", "Console"],
      ja: ["超音波", "コンソール"],
    },
  },
  {
    id: "arduino-serial-led",
    file: "serial-led.obk",
    boards: BOARDS,
    codeType: "cpp",
    level: "basic",
    name: {
      "zh-hant": "用序列埠開關 LED",
      "zh-hans": "用串口开关 LED",
      en: "Serial LED control",
      ja: "シリアルで LED を操作",
    },
    desc: {
      "zh-hant":
        "在主控台輸入 on 或 off，開關板上的 LED（D13），並回覆目前的狀態。不用接任何零件。",
      "zh-hans":
        "在控制台输入 on 或 off，开关板上的 LED（D13），并回复当前的状态。不用接任何元件。",
      en: "Type on or off in the console to switch the on-board LED (D13); the board replies with the new state. No parts needed.",
      ja: "コンソールで on または off を入力すると、ボード上の LED（D13）を点灯・消灯し、状態を返します。部品は不要です。",
    },
    tags: {
      "zh-hant": ["序列埠", "文字"],
      "zh-hans": ["串口", "文字"],
      en: ["Serial", "Text"],
      ja: ["シリアル", "文字列"],
    },
  },
  {
    id: "arduino-button-toggle",
    file: "button-toggle.obk",
    boards: BOARDS,
    codeType: "cpp",
    level: "basic",
    name: {
      "zh-hant": "按一下切換 LED",
      "zh-hans": "按一下切换 LED",
      en: "Button toggle",
      ja: "ボタンで LED を切り替え",
    },
    desc: {
      "zh-hant":
        "按鈕接 D2 與 GND（內建上拉電阻）。每按一下，板上的 LED（D13）就切換亮或暗；按鈕的彈跳已處理。",
      "zh-hans":
        "按钮接 D2 与 GND（内置上拉电阻）。每按一下，板上的 LED（D13）就切换亮或灭；已处理按钮抖动。",
      en: "Button between D2 and GND (built-in pull-up). Each press toggles the on-board LED (D13); bouncing is handled.",
      ja: "ボタンを D2 と GND につなぎます（内蔵プルアップ）。押すたびにボード上の LED（D13）が点灯・消灯を切り替えます。チャタリングは処理済みです。",
    },
    tags: {
      "zh-hant": ["按鈕", "變數"],
      "zh-hans": ["按钮", "变量"],
      en: ["Button", "Variables"],
      ja: ["ボタン", "変数"],
    },
  },
  {
    id: "arduino-obstacle-car",
    file: "obstacle-car.obk",
    boards: BOARDS,
    codeType: "cpp",
    level: "advanced",
    name: {
      "zh-hant": "超音波避障車",
      "zh-hans": "超声波避障车",
      en: "Obstacle-avoiding car",
      ja: "障害物をよける車",
    },
    desc: {
      "zh-hant":
        "兩個馬達接 L298N：左輪 IN1 D7、IN2 D8、ENA D5，右輪 IN3 D4、IN4 D2、ENB D6；超音波 Trig D12、Echo D11。往前走，前方 20 公分內有東西時後退再轉彎。",
      "zh-hans":
        "两个电机接 L298N：左轮 IN1 D7、IN2 D8、ENA D5，右轮 IN3 D4、IN4 D2、ENB D6；超声波 Trig D12、Echo D11。往前走，前方 20 厘米内有东西时后退再转弯。",
      en: "Two motors on an L298N: left IN1 D7, IN2 D8, ENA D5; right IN3 D4, IN4 D2, ENB D6; ultrasonic Trig D12, Echo D11. Drives forward, backs up and turns when something is within 20 cm.",
      ja: "2 つのモーターを L298N に：左 IN1 D7、IN2 D8、ENA D5、右 IN3 D4、IN4 D2、ENB D6。超音波 Trig D12、Echo D11。前進し、20 cm 以内に物があると後退して曲がります。",
    },
    tags: {
      "zh-hant": ["直流馬達", "超音波"],
      "zh-hans": ["直流电机", "超声波"],
      en: ["DC motor", "Ultrasonic"],
      ja: ["DC モーター", "超音波"],
    },
  },
];
