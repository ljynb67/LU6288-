(function () {
    'use strict';
    goog.require('Blockly');

    // 生成公共代码：在指定引脚上用软件模拟串口 + 文本指令格式发送
    function syn6288Definitions(port, rx, tx, busy, baud) {
        var b = parseInt(baud, 10) || 9600;
        var d = '';
        d += '// 语音模块：文本指令格式，说话内容前加 "<G>"，直接发 GBK 字节\n';
        d += '// 用软件模拟串口在指定引脚上发送，不依赖 SoftwareSerial\n';
        d += 'const uint8_t syn6288TxPin = ' + rx + ';\n';
        d += 'const int syn6288BusyPin = ' + busy + ';\n';
        d += 'const unsigned int syn6288BitUs = (unsigned int)(1000000UL / ' + b + 'UL);\n';
        d += '\n';
        d += 'void syn6288TxLevel(uint8_t v) { digitalWrite(syn6288TxPin, v); }\n';
        d += '\n';
        d += '// 引脚初始化，只做一次\n';
        d += 'void syn6288BeginOnce() {\n';
        d += '  static bool done = false;\n';
        d += '  if (done) return;\n';
        d += '  done = true;\n';
        d += '  pinMode(syn6288TxPin, OUTPUT);\n';
        d += '  digitalWrite(syn6288TxPin, HIGH);\n';
        d += '  if (syn6288BusyPin >= 0) { pinMode(syn6288BusyPin, INPUT); }\n';
        d += '  delay(300);\n';
        d += '}\n';
        d += '\n';
        d += '// 模拟串口发一个字节（8N1）\n';
        d += 'void syn6288Bit(uint8_t b) {\n';
        d += '  uint32_t t = micros();\n';
        d += '  syn6288TxLevel(LOW);\n';
        d += '  while (micros() - t < syn6288BitUs) { }\n';
        d += '  for (uint8_t i = 0; i < 8; i++) {\n';
        d += '    syn6288TxLevel((b >> i) & 1);\n';
        d += '    while (micros() - t < syn6288BitUs * (uint32_t)(i + 2)) { }\n';
        d += '  }\n';
        d += '  syn6288TxLevel(HIGH);\n';
        d += '  while (micros() - t < syn6288BitUs * 10UL) { }\n';
        d += '}\n';
        d += '\n';
        d += '// 发送语音：<G> + GBK 文本\n';
        d += 'uint32_t syn6288DoneAt = 0;\n';
        d += '// 等上一句播完，避免下一条把上一条打断或吞掉\n';
        d += 'void syn6288WaitIdle(void) {\n';
        d += '  while ((int32_t)(syn6288DoneAt - millis()) > 0) { delay(5); }\n';
        d += '}\n';
        d += 'void syn6288SendText(uint8_t *body, uint16_t n) {\n';
        d += '  syn6288BeginOnce();\n';
        d += '  syn6288WaitIdle();\n';
        d += '  syn6288Bit(0x3C);\n';
        d += '  syn6288Bit(0x47);\n';
        d += '  syn6288Bit(0x3E);\n';
        d += '  for (uint16_t i = 0; i < n; i++) { syn6288Bit(body[i]); }\n';
        d += '  delay(50);\n';
        d += '  uint32_t est = 600UL + (uint32_t)n * 300UL;\n';
        d += '  if (est > 15000UL) est = 15000UL;\n';
        d += '  syn6288DoneAt = millis() + est;\n';
        d += '}\n';
        d += '\n';
        d += '// 朗读 ASCII 文本（英文、数字、符号）\n';
        d += 'void syn6288PlayAscii(String s) {\n';
        d += '  syn6288BeginOnce();\n';
        d += '  uint16_t n = s.length();\n';
        d += '  if (n > 200) n = 200;\n';
        d += '  uint8_t b[200];\n';
        d += '  for (uint16_t i = 0; i < n; i++) { b[i] = (uint8_t)s.charAt(i); }\n';
        d += '  syn6288SendText(b, n);\n';
        d += '}\n';
        d += '\n';
        d += '// 朗读 GBK 十六进制串，例如 "C4E3BAC3" 表示“你好”\n';
        d += 'void syn6288PlayHex(String hx) {\n';
        d += '  syn6288BeginOnce();\n';
        d += '  hx.replace(" ", "");\n';
        d += '  hx.replace(",", "");\n';
        d += '  hx.replace("\\r", "");\n';
        d += '  hx.replace("\\n", "");\n';
        d += '  uint16_t n = hx.length() / 2;\n';
        d += '  if (n > 200) n = 200;\n';
        d += '  uint8_t b[200];\n';
        d += '  for (uint16_t i = 0; i < n; i++) {\n';
        d += '    b[i] = (uint8_t)strtol(hx.substring(i * 2, i * 2 + 2).c_str(), NULL, 16);\n';
        d += '  }\n';
        d += '  syn6288SendText(b, n);\n';
        d += '}\n';
        d += '\n';
        d += '// 停止播报\n';
        d += 'void syn6288Stop(void) {\n';
        d += '  syn6288BeginOnce();\n';
        d += '  syn6288Bit(0x3C);\n';
        d += '  syn6288Bit(0x53);\n';
        d += '  syn6288Bit(0x3E);\n';
        d += '}\n';
        d += '\n';
        d += '// 拼接播报缓冲区：中文按 GBK 塞进去，变量按 ASCII 塞进去，最后一次性发送\n';
        d += 'uint8_t syn6288Buf[200];\n';
        d += 'uint16_t syn6288Len = 0;\n';
        d += 'void syn6288SayStart(void) { syn6288BeginOnce(); syn6288Len = 0; }\n';
        d += 'void syn6288PushHex(const char *hx) {\n';
        d += '  uint16_t L = strlen(hx);\n';
        d += '  for (uint16_t i = 0; i + 1 < L && syn6288Len < 190; i += 2) {\n';
        d += '    char t[3];\n';
        d += '    t[0] = hx[i]; t[1] = hx[i + 1]; t[2] = 0;\n';
        d += '    syn6288Buf[syn6288Len++] = (uint8_t)strtol(t, NULL, 16);\n';
        d += '  }\n';
        d += '}\n';
        d += 'void syn6288PushAscii(String s) {\n';
        d += '  for (uint16_t i = 0; i < s.length() && syn6288Len < 190; i++) {\n';
        d += '    syn6288Buf[syn6288Len++] = (uint8_t)s.charAt(i);\n';
        d += '  }\n';
        d += '}\n';
        d += 'void syn6288SayEnd(void) { syn6288SendText(syn6288Buf, syn6288Len); }\n';
        d += 'return d;\n';
    }

    // 把接进来的积木拆成片段：中文字面量编译期转 GBK，变量/数字走运行期 ASCII
    function syn6288Pieces(block) {
        var out = [];
        if (!block) return out;
        var t = block.type;
        if (t === 'text') {
            out.push({ hex: (typeof syn6288ToHex === 'function') ? syn6288ToHex(block.getFieldValue('TEXT') || '') : '' });
            return out;
        }
        if (t === 'text_join') {
            var names = ['A', 'B'];
            for (var i = 0; i < names.length; i++) {
                var child = block.getInputTargetBlock(names[i]);
                if (child) out = out.concat(syn6288Pieces(child));
            }
            return out;
        }
        var code = Blockly.Arduino.blockToCode(block);
        if (Array.isArray(code)) code = code[0];
        if (code) out.push({ expr: 'String(' + code + ')' });
        return out;
    }

    // 1. 初始化
    Blockly.Arduino.forBlock.syn6288_init = function () {
        var port = this.getFieldValue('PORT');
        var rx = this.getFieldValue('RX');
        var tx = this.getFieldValue('TX');
        var busy = this.getFieldValue('BUSY');
        var baud = this.getFieldValue('BAUD') || '9600';

        Blockly.Arduino.definitions_['define_syn6288'] = syn6288Definitions(port, rx, tx, busy, baud);

        var code = '';
        code += '// 语音模块初始化\n';
        code += 'syn6288BeginOnce();\n';
        return code;
    };

    // 2. 播报（直接输入文字，自动转 GBK；也可接合并文本拼接变量）
    Blockly.Arduino.forBlock.syn6288_say_text = function () {
        var sub = this.getInputTargetBlock('IN');
        if (sub) {
            var pcs = syn6288Pieces(sub);
            if (pcs.length) {
                var c = '// 播报（拼接）\nsyn6288SayStart();\n';
                for (var i = 0; i < pcs.length; i++) {
                    if (pcs[i].hex !== undefined) {
                        if (pcs[i].hex) c += 'syn6288PushHex("' + pcs[i].hex + '");\n';
                    } else {
                        c += 'syn6288PushAscii(' + pcs[i].expr + ');\n';
                    }
                }
                c += 'syn6288SayEnd();\n';
                return c;
            }
        }
        var txt = this.getFieldValue('TEXT') || '';
        var hex = (typeof syn6288ToHex === 'function') ? syn6288ToHex(txt) : '';
        if (hex.length > 400) hex = hex.substring(0, 400);
        var note = String(txt).replace(/[\r\n]+/g, ' ').replace(/\*\//g, '');
        return '// 播报：' + note + '\nsyn6288PlayHex("' + hex + '");\n';
    };

    // 3. 播报中文（下拉）
    Blockly.Arduino.forBlock.syn6288_say_cn = function () {
        var hex = this.getFieldValue('TEXT');
        return '// 播报中文\nsyn6288PlayHex("' + hex + '");\n';
    };

    // 3. 播报自定义中文（十六进制）
    Blockly.Arduino.forBlock.syn6288_speak_hex = function () {
        var txt = Blockly.Arduino.valueToCode(this, 'TEXT', Blockly.Arduino.ORDER_ATOMIC) || '""';
        return '// 播报自定义中文（十六进制）\nsyn6288PlayHex(String(' + txt + '));\n';
    };

    // 4. 播报字母数字
    Blockly.Arduino.forBlock.syn6288_speak_ascii = function () {
        var txt = Blockly.Arduino.valueToCode(this, 'TEXT', Blockly.Arduino.ORDER_ATOMIC) || '""';
        return '// 播报字母数字\nsyn6288PlayAscii(String(' + txt + '));\n';
    };

    // 5. 播报数字
    Blockly.Arduino.forBlock.syn6288_speak_num = function () {
        var num = Blockly.Arduino.valueToCode(this, 'NUM', Blockly.Arduino.ORDER_ATOMIC) || '0';
        return '// 播报数字\nsyn6288PlayAscii(String(' + num + '));\n';
    };

    // 6. 停止播报
    Blockly.Arduino.forBlock.syn6288_stop = function () {
        return '// 停止播报\nsyn6288Stop();\n';
    };

    // 7. 是否正在播报
    Blockly.Arduino.forBlock.syn6288_busy = function () {
        var code = '(syn6288BusyPin >= 0 && digitalRead(syn6288BusyPin) == HIGH)';
        return [code, Blockly.Arduino.ORDER_ATOMIC];
    };

})();
