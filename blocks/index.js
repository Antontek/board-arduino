// Arduino 積木包：數位與類比腳位、PWM、聲音、時間與數值對應，以及伺服馬達、直流馬達（驅動板）、超音波、按鈕、序列埠讀取。
// 資料夾格式見平台的 blockly/packs/folder.js：
//   definitions.json      積木定義
//   toolbox.json          積木清單的分類與預設值
//   generator/cpp.js      C++（Arduino）的產生方式
//   msg/<語言>.json       積木與分類的文字
import { packFromFolder } from '@/blockly/packs/folder'

export default packFromFolder('arduino', import.meta.glob(['./**/*', '!./index.js'], { eager: true }))
