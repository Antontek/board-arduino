// Arduino 積木產生的 C++（Arduino 語言）：{ 積木 type: (block, generator) => 程式碼 }。
// 取值的積木回傳 [程式碼, 運算優先順序]。除伺服馬達使用 Servo 函式庫（Arduino 官方函式庫，Arduino IDE 內建）外，
// 函式與常數皆為 Arduino 核心內建（Arduino.h），不需要另外 #include。
// 程式的外框（setup()、loop()）與共用積木的寫法由平台的 C++ 產生器提供。
//
// 計時器與 PWM（Uno／ATmega328P）：Servo 函式庫使用 Timer1，D9、D10 無法再以 analogWrite() 輸出 PWM；
// tone() 使用 Timer2，影響 D3、D11 的 PWM。以 generator.claim 登記「PWM D<腳位>」，同一腳位的 PWM 被不同用途使用時，
// 平台在相關積木上顯示警告（blockly/codegen.js 的資源佔用）。
import { value } from "@/blockly/packs/helpers";

const pin = (block) => block.getFieldValue("PIN");

// 工作區中是否有啟用中的「腳位 設為」積木設定此腳位
const hasPinMode = (block, p) =>
  block.workspace
    .getBlocksByType("arduino_pin_mode", false)
    .some((b) => b.isEnabled() && b.getFieldValue("PIN") === p);

// 同一腳位的 PWM 被不同用途使用時顯示警告；name 為積木包 msg/ 的文字代號
const claimPwm = (generator, block, pins, name) => {
  for (const p of pins) generator.claim(`PWM D${p}`, `%{BKY_${name}}`, block);
};

// ── 直流馬達 ──
// 「設定直流馬達」積木以設定值（provides）提供驅動板的種類，並把腳位寫成常數（M1_IN1、M1_EN…）；
// 「直流馬達 速度」「停止」依種類呼叫對應的函式。沒有設定積木時，常數未定義，編譯時指出缺少的腳位（例如 M1_IN1）
const motorOf = (block) => block.getFieldValue("MOTOR");
const motorKey = (motor) => `arduino.motor.${motor}`;
// L298N、L293D、TB6612：in1、in2 決定方向，en 以 PWM 控制速度
const DRIVE_MOTOR = `void driveMotor(int in1, int in2, int en, int speed) {
  speed = constrain(speed, -255, 255);
  digitalWrite(in1, speed > 0 ? HIGH : LOW);
  digitalWrite(in2, speed < 0 ? HIGH : LOW);
  analogWrite(en, abs(speed));
}`;
// L9110S、DRV8833：兩個輸入皆為 PWM，一邊輸出 PWM、另一邊為 LOW
const DRIVE_MOTOR_PWM = `void driveMotorPwm(int a, int b, int speed) {
  speed = constrain(speed, -255, 255);
  if (speed >= 0) {
    analogWrite(a, speed);
    digitalWrite(b, LOW);
  } else {
    digitalWrite(a, LOW);
    analogWrite(b, -speed);
  }
}`;
function driveMotor(block, generator, speed) {
  const m = motorOf(block);
  if (generator.config(motorKey(m)) === "pwm") {
    generator.add("functions", "driveMotorPwm", DRIVE_MOTOR_PWM);
    return `driveMotorPwm(${m}_A, ${m}_B, ${speed});\n`;
  }
  generator.add("functions", "driveMotor", DRIVE_MOTOR);
  return `driveMotor(${m}_IN1, ${m}_IN2, ${m}_EN, ${speed});\n`;
}
// 腳位常數與 pinMode：常數放在全域，pinMode 放在設定積木的位置
function motorPins(block, generator, names) {
  const m = motorOf(block);
  const pins = names.map((name) => [`${m}_${name}`, block.getFieldValue(name)]);
  generator.add(
    "globals",
    `motor ${m}`,
    pins.map(([constant, p]) => `const int ${constant} = ${p};`).join("\n"),
  );
  return pins.map(([constant]) => `pinMode(${constant}, OUTPUT);\n`).join("");
}

// ── 超音波（HC-SR04）：10 微秒的觸發脈衝，量測回波的時間；逾時（約 5 公尺）或沒有回波時為 -1 ──
// 聲波來回每公分約 58 微秒；逾時的回傳值與 O Bricks 超音波擴充功能（hcsr04.py）相同
const ULTRASONIC_CM = `float ultrasonicCm(int trig, int echo) {
  digitalWrite(trig, LOW);
  delayMicroseconds(2);
  digitalWrite(trig, HIGH);
  delayMicroseconds(10);
  digitalWrite(trig, LOW);
  unsigned long duration = pulseIn(echo, HIGH, 30000UL);
  if (duration == 0) return -1;
  return duration / 58.0;
}`;

// ── 按鈕：腳位接 GND，使用內建上拉電阻（按下為 LOW）；讀值穩定 20 毫秒才更新狀態（防彈跳） ──
// buttonPressed 記錄尚未被「被按了一下」讀取的按下，讓「按著」與「被按了一下」用於同一個按鈕時互不影響
const BUTTON_STATE = `bool buttonStable[NUM_DIGITAL_PINS];
bool buttonReading[NUM_DIGITAL_PINS];
bool buttonPressed[NUM_DIGITAL_PINS];
unsigned long buttonChangedAt[NUM_DIGITAL_PINS];`;
const UPDATE_BUTTON = `void updateButton(int pin) {
  bool reading = digitalRead(pin) == LOW;
  if (reading != buttonReading[pin]) {
    buttonReading[pin] = reading;
    buttonChangedAt[pin] = millis();
  }
  if (reading != buttonStable[pin] && millis() - buttonChangedAt[pin] >= 20) {
    buttonStable[pin] = reading;
    if (reading) buttonPressed[pin] = true;
  }
}`;
const BUTTON_CLICKED = `bool buttonClicked(int pin) {
  updateButton(pin);
  bool clicked = buttonPressed[pin];
  buttonPressed[pin] = false;
  return clicked;
}`;
const BUTTON_DOWN = `bool buttonDown(int pin) {
  updateButton(pin);
  return buttonStable[pin];
}`;

// ── 序列埠：速度與「顯示」積木（平台的 C++ 產生器）相同 ──
const serialBegin = (generator) =>
  generator.add("setup", "Serial.begin", "Serial.begin(115200);");
// 讀到換行為止（Serial 的預設逾時 1 秒），去掉前後的空白與 \r
const SERIAL_READ_LINE = `String serialReadLine() {
  String line = Serial.readStringUntil('\\n');
  line.trim();
  return line;
}`;

// 設定值：「設定直流馬達」提供驅動板的種類（driver：IN1、IN2、EN；pwm：A、B）
export const provides = {
  arduino_motor_setup: (block) => ({ [motorKey(motorOf(block))]: "driver" }),
  arduino_motor_setup_pwm: (block) => ({ [motorKey(motorOf(block))]: "pwm" }),
};

// 板上的 LED（標示 L）接在 LED_BUILTIN（Arduino 核心定義的腳位常數）；Arduino AVR 開發板（Uno、Nano、Mega）皆為 D13
const LED_PIN = "13";

export default {
  // 與「數位輸出」相同：未以「腳位 設為」設定 D13 時，於 setup() 開頭設為輸出。
  // 登記代號與「數位輸出 腳位 D13」相同，兩者並用時 pinMode 只加一次
  arduino_builtin_led: (block, generator) => {
    if (!hasPinMode(block, LED_PIN))
      generator.add(
        "setup",
        `pinMode ${LED_PIN}`,
        "pinMode(LED_BUILTIN, OUTPUT);",
      );
    return `digitalWrite(LED_BUILTIN, ${block.getFieldValue("STATE")});\n`;
  },
  arduino_pin_mode: (block) =>
    `pinMode(${pin(block)}, ${block.getFieldValue("MODE")});\n`,
  // 未以「腳位 設為」設定的腳位，於 setup() 開頭設為輸出（與 Arduino 範例 Blink 相同），同一腳位只加一次
  arduino_digital_write: (block, generator) => {
    const p = pin(block);
    if (!hasPinMode(block, p))
      generator.add("setup", `pinMode ${p}`, `pinMode(${p}, OUTPUT);`);
    return `digitalWrite(${p}, ${block.getFieldValue("STATE")});\n`;
  },
  // 腳位重置後即為輸入（INPUT），不另外設定
  arduino_digital_read: (block, generator) => [
    `digitalRead(${pin(block)})`,
    generator.Order.FUNCTION_CALL,
  ],
  // 類比通道編號 → A0～A5（Arduino 核心定義的腳位常數）
  arduino_analog_read: (block, generator) => [
    `analogRead(A${pin(block)})`,
    generator.Order.FUNCTION_CALL,
  ],
  // analogWrite() 會自行將腳位設為輸出
  arduino_analog_write: (block, generator) => {
    claimPwm(generator, block, [pin(block)], "ARDUINO_PWM");
    return `analogWrite(${pin(block)}, ${value(generator, block, "VALUE", "0")});\n`;
  },
  arduino_tone: (block, generator) => {
    claimPwm(generator, block, ["3", "11"], "ARDUINO_TONE_NAME");
    return `tone(${pin(block)}, ${value(generator, block, "FREQ", "440")});\n`;
  },
  arduino_no_tone: (block) => `noTone(${pin(block)});\n`,
  arduino_millis: (block, generator) => [
    "millis()",
    generator.Order.FUNCTION_CALL,
  ],
  arduino_map: (block, generator) => {
    const args = ["VALUE", "FROM_LOW", "FROM_HIGH", "TO_LOW", "TO_HIGH"].map(
      (name) => value(generator, block, name, "0"),
    );
    return [`map(${args.join(", ")})`, generator.Order.FUNCTION_CALL];
  },

  // 伺服馬達：每個腳位一個 Servo 物件（servo_9），於 setup() 開頭 attach。
  // Servo::write() 將小於 0 的角度視為 0、大於 180（且小於 544）的視為 180
  arduino_servo_write: (block, generator) => {
    const p = pin(block);
    generator.add("imports", "#include <Servo.h>");
    generator.add("globals", `servo ${p}`, `Servo servo_${p};`);
    generator.add("setup", `servo ${p}`, `servo_${p}.attach(${p});`);
    claimPwm(generator, block, ["9", "10"], "ARDUINO_SERVO");
    return `servo_${p}.write(${value(generator, block, "ANGLE", "90")});\n`;
  },

  arduino_motor_setup: (block, generator) => {
    claimPwm(generator, block, [block.getFieldValue("EN")], "ARDUINO_DC_MOTOR");
    return motorPins(block, generator, ["IN1", "IN2", "EN"]);
  },
  arduino_motor_setup_pwm: (block, generator) => {
    claimPwm(
      generator,
      block,
      [block.getFieldValue("A"), block.getFieldValue("B")],
      "ARDUINO_DC_MOTOR",
    );
    return motorPins(block, generator, ["A", "B"]);
  },
  arduino_motor_run: (block, generator) =>
    driveMotor(block, generator, value(generator, block, "SPEED", "0")),
  arduino_motor_stop: (block, generator) => driveMotor(block, generator, "0"),

  arduino_ultrasonic: (block, generator) => {
    const trig = block.getFieldValue("TRIG");
    const echo = block.getFieldValue("ECHO");
    generator.add("setup", `pinMode ${trig}`, `pinMode(${trig}, OUTPUT);`);
    generator.add("setup", `pinMode ${echo}`, `pinMode(${echo}, INPUT);`);
    generator.add("functions", "ultrasonicCm", ULTRASONIC_CM);
    return [`ultrasonicCm(${trig}, ${echo})`, generator.Order.FUNCTION_CALL];
  },

  arduino_button: (block, generator) => {
    const p = pin(block);
    const clicked = block.getFieldValue("STATE") === "CLICKED";
    generator.add("setup", `pinMode ${p}`, `pinMode(${p}, INPUT_PULLUP);`);
    generator.add("globals", "button state", BUTTON_STATE);
    generator.add("functions", "updateButton", UPDATE_BUTTON);
    if (clicked) generator.add("functions", "buttonClicked", BUTTON_CLICKED);
    else generator.add("functions", "buttonDown", BUTTON_DOWN);
    return [
      `${clicked ? "buttonClicked" : "buttonDown"}(${p})`,
      generator.Order.FUNCTION_CALL,
    ];
  },

  arduino_serial_available: (block, generator) => {
    serialBegin(generator);
    return ["Serial.available() > 0", generator.Order.RELATIONAL];
  },
  arduino_serial_read_line: (block, generator) => {
    serialBegin(generator);
    generator.add("functions", "serialReadLine", SERIAL_READ_LINE);
    return ["serialReadLine()", generator.Order.FUNCTION_CALL];
  },
  // 讀取一行再轉成數字：Serial.parseFloat() 會留下換行字元，下一次讀取時要等逾時才回傳 0
  arduino_serial_read_number: (block, generator) => {
    serialBegin(generator);
    generator.add("functions", "serialReadLine", SERIAL_READ_LINE);
    return ["serialReadLine().toFloat()", generator.Order.FUNCTION_CALL];
  },
};
