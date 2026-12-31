// Arduino 開發板套件（arduino.avr）：Arduino AVR 系列的開發板，目前為 Arduino Uno R3。
// 程式碼類型使用平台的 cpp（C++／Arduino）：共用積木的 C++ 寫法由平台提供，本資料夾僅包含開發板設定、
// 積木（blocks/）及範例（samples/）。產生的程式與 Arduino IDE 的草稿碼（sketch）相同，可直接貼到 Arduino IDE 編譯、上傳。
// 「執行」「下載」：桌面版以本套件的編譯工具包（toolchain/）在電腦上編譯，網頁版送至編譯伺服器，再透過 USB 寫入開發板（平台的 arduino 協定）。
// 打包：在 O Bricks Board Kit 執行 npm run pack -- <此資料夾的路徑>
import { boardImage, defineBoards } from '@/lib/registry/define'
import blocks from './blocks'
import samples from './samples'

// 照片來源（Wikimedia Commons 的檔案頁）
const commons = file => `https://commons.wikimedia.org/wiki/File:${encodeURIComponent(file.replace(/ /g, '_'))}`

// Uno R3 的腳位（ATmega328P）：D0、D1 為序列埠（Serial，輸出到主控台使用），不列入 gpio；D13 接板上的 LED（LED_BUILTIN）。
// 值為 Arduino 程式使用的腳位編號；analog 的值為類比通道編號，產生程式碼時寫成 A0～A5
const digital = Array.from({ length: 12 }, (_, i) => {
  const pin = String(i + 2)
  return [pin === '13' ? 'D13 (LED)' : `D${pin}`, pin]
}) // D2～D13
const analog = Array.from({ length: 6 }, (_, i) => [`A${i}`, String(i)]) // A0～A5

export default defineBoards({
  name: 'Arduino',
  order: 50, // 新建專案時的卡片順序，數值小者在前

  packs: [blocks],
  samples,

  boards: [
    {
      id: 'arduino.uno', // 廠商.開發板；專案檔記錄此值，發布後不得變更
      name: 'Arduino Uno R3',
      desc: {
        'zh-hant': 'Arduino Uno R3（ATmega328P）：數位腳位 D2～D13（PWM：3、5、6、9、10、11）、類比輸入 A0～A5',
        'zh-hans': 'Arduino Uno R3（ATmega328P）：数字引脚 D2～D13（PWM：3、5、6、9、10、11）、模拟输入 A0～A5',
        en: 'Arduino Uno R3 (ATmega328P): digital pins D2–D13 (PWM: 3, 5, 6, 9, 10, 11), analog inputs A0–A5',
        ja: 'Arduino Uno R3（ATmega328P）：デジタルピン D2～D13（PWM：3、5、6、9、10、11）、アナログ入力 A0～A5',
      },
      image: boardImage(new URL('./images/uno.jpg', import.meta.url)),
      imageCredit: { author: 'SparkFun Electronics', license: 'CC BY 2.0', url: commons('Arduino Uno - R3.jpg') },
      targets: {
        cpp: {
          blocks: ['core', 'arduino'],
          // 編譯與寫入：桌面版使用編譯工具包，網頁版使用編譯伺服器（皆為 Arduino 官方 arduino-cli）取得 Intel HEX，
          // 再透過 USB 以 Uno 的開機程式（Optiboot，STK500 第 1 版）寫入。數值取自 arduino:avr 的 boards.txt 與 ATmega328P 規格
          protocol: 'arduino',
          compilers: ['arduino-cli', 'arduino-server'],
          fqbn: 'arduino:avr:uno',
          upload: {
            protocol: 'stk500v1', // boards.txt：upload.protocol=arduino
            baudRate: 115200, // upload.speed
            pageSize: 128, // ATmega328P 快閃記憶體每頁 64 字組（128 bytes）
            maxSize: 32256, // upload.maximum_size（32 KB 扣除開機程式的 512 bytes）
            signature: '1e950f', // ATmega328P 的晶片簽章
          },
        },
      },
      chip: /\bATmega328P?\b/i,
      transports: ['serial'],
      baudRate: 115200, // 與「輸出到主控台」產生的 Serial.begin(115200) 相同
      // 埠與腳位的格式見平台的 blockly/ports.js
      ports: {
        gpio: digital,
        analog,
        i2c: [['I2C', '0']],
        uart: [['Serial', '0']],
        spi: [['SPI', '0']],
      },
      pins: {
        i2c: { 0: { sda: '18', scl: '19' } }, // A4、A5
        uart: { 0: { tx: '1', rx: '0' } },
        spi: { 0: { sck: '13', mosi: '11', miso: '12' } },
      },
    },
  ],
})
