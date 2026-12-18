(() => {
    'use strict';
    goog.require('Blockly.Blocks');

    // 引脚下拉选项（默认 D4，与多数扩展板 S4 对应）
    var PIN_LIST = [
        ['GPIO4', '4'], ['GPIO2', '2'], ['GPIO5', '5'], ['GPIO12', '12'],
        ['GPIO13', '13'], ['GPIO14', '14'], ['GPIO15', '15'], ['GPIO16', '16'],
        ['GPIO17', '17'], ['GPIO18', '18'], ['GPIO19', '19'], ['GPIO21', '21'],
        ['GPIO22', '22'], ['GPIO23', '23'], ['GPIO25', '25'], ['GPIO26', '26'],
        ['GPIO27', '27'], ['GPIO32', '32'], ['GPIO33', '33']
    ];

    var PIN_LIST_NONE = [
        ['不接', '-1'], ['GPIO2', '2'], ['GPIO4', '4'], ['GPIO5', '5'],
        ['GPIO12', '12'], ['GPIO13', '13'], ['GPIO14', '14'], ['GPIO15', '15'],
        ['GPIO16', '16'], ['GPIO17', '17'], ['GPIO18', '18'], ['GPIO19', '19'],
        ['GPIO21', '21'], ['GPIO22', '22'], ['GPIO23', '23'], ['GPIO25', '25'],
        ['GPIO26', '26'], ['GPIO27', '27'], ['GPIO32', '32'], ['GPIO33', '33']
    ];

    var PORT_LIST = [
        ['软串口', 'soft'],
        ['硬串口Serial', 'hard'],
        ['Serial1', 'serial1']
    ];

    var BAUD_LIST = [
        ['9600', '9600'],
        ['4800', '4800'],
        ['57600', '57600'],
        ['115200', '115200']
    ];

    // 常用中文句子（GBK 十六进制）
    var CN_LIST = [
        ['你好', 'C4E3BAC3'],
        ['你好，欢迎光临', 'C4E3BAC3A3ACBBB6D3ADB9E2C1D9'],
        ['欢迎光临', 'BBB6D3ADB9E2C1D9'],
        ['测试成功', 'B2E2CAD4B3C9B9A6'],
        ['语音模块测试成功', 'D3EFD2F4C4A3BFE9B2E2CAD4B3C9B9A6'],
        ['请稍等', 'C7EBC9D4B5C8'],
        ['谢谢', 'D0BBD0BB'],
        ['再见', 'D4D9BCFB'],
        ['播报完毕', 'B2A5B1A8CDEAB1CF'],
        ['当前温度', 'B5B1C7B0CEC2B6C8']
    ];

    // 1. 初始化
    Blockly.Blocks.syn6288_init = {
        init: function () {
            this.appendDummyInput()
                .appendField('语音模块 初始化');
            this.appendDummyInput()
                .appendField('模块接收脚')
                .appendField(new Blockly.FieldDropdown(PIN_LIST), 'RX')
                .appendField('模块发送脚')
                .appendField(new Blockly.FieldDropdown(PIN_LIST), 'TX');
            this.appendDummyInput()
                .appendField('忙检测脚')
                .appendField(new Blockly.FieldDropdown(PIN_LIST_NONE), 'BUSY')
                .appendField('波特率')
                .appendField(new Blockly.FieldDropdown(BAUD_LIST), 'BAUD');
            this.setPreviousStatement(true, null);
            this.setNextStatement(true, null);
            this.setColour('#0F9D58');
            this.setTooltip('放在“初始化”里只执行一次。软串口：模块接收脚接模块RX，模块发送脚接模块TX，GND 必须共地。硬串口Serial 会占用下载口。Serial1 只有 Mega/32 位板有。忙检测脚不接选“不接”。');
        }
    };

    // 2. 播报中文（直接输入文字，自动转 GBK；左边可接合并文本）
    Blockly.Blocks.syn6288_say_text = {
        init: function () {
            this.appendValueInput('IN')
                .appendField('播报')
                .appendField(new Blockly.FieldTextInput('你好'), 'TEXT')
                .setCheck([String, Number]);
            this.setPreviousStatement(true, null);
            this.setNextStatement(true, null);
            this.setColour('#0F9D58');
            this.setTooltip('框里直接打中文；也可以在左边接「合并文本」把中文和变量拼起来一起说。变量部分只能是数字或英文。');
        }
    };

    // 3. 播报中文（下拉）
    Blockly.Blocks.syn6288_say_cn = {
        init: function () {
            this.appendDummyInput()
                .appendField('播报中文')
                .appendField(new Blockly.FieldDropdown(CN_LIST), 'TEXT');
            this.setPreviousStatement(true, null);
            this.setNextStatement(true, null);
            this.setColour('#0F9D58');
            this.setTooltip('下拉选一句现成中文，直接播报，不用自己转码。');
        }
    };

    // 3. 播报自定义中文（十六进制）
    Blockly.Blocks.syn6288_speak_hex = {        init: function () {
            this.appendValueInput('TEXT', String)
                .appendField('播报中文（十六进制）')
                .setCheck(String);
            this.setPreviousStatement(true, null);
            this.setNextStatement(true, null);
            this.setColour('#0F9D58');
            this.setTooltip('下拉里没有的词：先用 GBK转换.ps1 把中文转成十六进制，再粘进来。你好 = C4E3BAC3');
        }
    };

    // 4. 播报字母数字
    Blockly.Blocks.syn6288_speak_ascii = {
        init: function () {
            this.appendValueInput('TEXT')
                .appendField('播报字母数字')
                .setCheck([String, Number]);
            this.setPreviousStatement(true, null);
            this.setNextStatement(true, null);
            this.setColour('#0F9D58');
            this.setTooltip('读英文字母、数字、符号，例如 Hello、12.5。中文放这里读不出来。');
        }
    };

    // 5. 播报数字
    Blockly.Blocks.syn6288_speak_num = {
        init: function () {
            this.appendValueInput('NUM')
                .appendField('播报数字')
                .setCheck([Number, String]);
            this.setPreviousStatement(true, null);
            this.setNextStatement(true, null);
            this.setColour('#0F9D58');
            this.setTooltip('把数值直接读出来，25 读成“二十五”，可以接传感器变量。');
        }
    };

    // 6. 停止播报
    Blockly.Blocks.syn6288_stop = {
        init: function () {
            this.appendDummyInput().appendField('停止播报');
            this.setPreviousStatement(true, null);
            this.setNextStatement(true, null);
            this.setColour('#0F9D58');
            this.setTooltip('立刻停下当前播报。');
        }
    };

    // 7. 是否正在播报
    Blockly.Blocks.syn6288_busy = {
        init: function () {
            this.appendDummyInput().appendField('正在播报中？');
            this.setOutput(true, Boolean);
            this.setColour('#0F9D58');
            this.setTooltip('正在播报返回真。忙检测脚选了“不接”就永远返回假。');
        }
    };

})();
