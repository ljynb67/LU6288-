# LU6288 / SYN6288 语音合成库（Mixly 第三方积木库）

面向 LU6288（兼容 SYN6288）语音合成模块的米思齐（Mixly）开源扩展库。积木框里直接输入汉字即可播报，自动转 GBK，无需手动转码；支持中文与变量、传感器数值拼接播报；多句连播自动排队等待，不会互相打断。

## 版本目录
- Mixly1.1.5：Mixly 1.1.5 全局库，兼容 Uno / Nano / Mega / Leonardo / ESP8266 等。
- Mixly3.x_AVR：Mixly 3.x 的 Arduino AVR 板卡（Uno、Nano、Mega2560、Leonardo、Pro Mini 等）。
- Mixly3.x_ESP32：Mixly 3.x 的 ESP32 板卡（DevKit、ESP32-S/C、Node32S 等），引脚用 GPIO 编号。

## 积木功能
初始化（接收脚 / 忙检测脚 / 波特率 9600）、播报（中文 + 变量拼接）、播报中文、播报十六进制、播报字母数字、播报数字、停止播报、查询是否正在播报。

## 发声方式
采用 <G> 文本指令：先发 <G>，再按 GBK 逐字节发送，9600 8N1，无帧头、无校验；软件模拟串口（bit-bang），不依赖 SoftwareSerial。

## 接线
VCC 接 5V，GND 必须共地，模块 RX 接所选接收脚（默认 D4 / GPIO4），TX 不接，喇叭接 SP+ / SP-。

## 限制
变量内只能放数字或英文；单句建议不超过 90 个汉字；只发送不接收。安装方法与常见问题见各目录说明文件。

## 仓库文件说明
- `Mixly3.x_AVR/`：积木定义 `block/Syn6288.js`、代码生成器 `generator/Syn6288.js`、入口 `index.xml`、安装说明与使用说明。
- `Mixly3.x_ESP32/`：积木定义（GPIO 引脚版）、代码生成器（与 AVR 版一致）、入口 `index.xml`、安装说明与使用说明。
- `Mixly1.1.5/`：积木定义 `blockly/blocks/arduino/Syn6288.js`、安装说明。
- 各包内自动生成的 GBK 汉字码表（`Syn6288-gbk.js` 及生成器内嵌码表）与 Mixly 自带整文件（`zh-hans.js`、`index.html`、`code.js`）随原始安装压缩包提供，完整可安装包以压缩包为准。
