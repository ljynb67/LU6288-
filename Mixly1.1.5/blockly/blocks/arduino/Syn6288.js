'use strict';
goog.provide('Blockly.Blocks.syn6288');
goog.require('Blockly.Blocks');

var SYN6288_PIN = [
    ['D2', '2'], ['D3', '3'], ['D4', '4'], ['D5', '5'], ['D6', '6'],
    ['D7', '7'], ['D8', '8'], ['D9', '9'], ['D10', '10'],
    ['D11', '11'], ['D12', '12'], ['D13', '13']
];

var SYN6288_PIN_NONE = [
    ['不接', '-1'], ['D2', '2'], ['D3', '3'], ['D4', '4'], ['D5', '5'],
    ['D6', '6'], ['D7', '7'], ['D8', '8'], ['D9', '9'], ['D10', '10'],
    ['D11', '11'], ['D12', '12'], ['D13', '13']
];

var SYN6288_PORT = [
    ['软串口', 'soft'],
    ['硬串口Serial', 'hard'],
    ['Serial1', 'serial1']
];

var SYN6288_BAUD = [
    ['9600', '9600'],
    ['4800', '4800'],
    ['57600', '57600'],
    ['115200', '115200']
];

var SYN6288_CN = [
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

Blockly.Blocks['syn6288_init'] = {
    init: function () {
        this.setColour(120);
        this.appendDummyInput()
            .appendField('语音模块 初始化')
            .appendField('串口')
            .appendField(new Blockly.FieldDropdown(SYN6288_PORT), 'PORT');
        this.appendDummyInput()
            .appendField('模块接收脚')
            .appendField(new Blockly.FieldDropdown(SYN6288_PIN), 'RX')
            .appendField('模块发送脚')
            .appendField(new Blockly.FieldDropdown(SYN6288_PIN), 'TX');
        this.appendDummyInput()
            .appendField('忙检测脚')
            .appendField(new Blockly.FieldDropdown(SYN6288_PIN_NONE), 'BUSY')
            .appendField('波特率')
            .appendField(new Blockly.FieldDropdown(SYN6288_BAUD), 'BAUD');
        this.setPreviousStatement(true);
        this.setNextStatement(true);
        this.setTooltip('放在“初始化”里只执行一次。');
    }
};

Blockly.Blocks['syn6288_say_text'] = {
    init: function () {
        this.setColour(120);
        this.appendValueInput('IN')
            .setCheck([String, Number])
            .appendField('播报')
            .appendField(new Blockly.FieldTextInput('你好'), 'TEXT');
        this.setPreviousStatement(true);
        this.setNextStatement(true);
        this.setTooltip('框里直接打中文；也可以在左边接「合并文本」这类积木，把中文和变量拼起来一起说。变量部分只能是数字或英文。');
    }
};

Blockly.Blocks['syn6288_say_cn'] = {
    init: function () {
        this.setColour(120);
        this.appendDummyInput()
            .appendField('播报中文')
            .appendField(new Blockly.FieldDropdown(SYN6288_CN), 'TEXT');        this.setPreviousStatement(true);
        this.setNextStatement(true);
        this.setTooltip('下拉选一句现成中文直接播报。');
    }
};

Blockly.Blocks['syn6288_speak_hex'] = {
    init: function () {
        this.setColour(120);
        this.appendValueInput('TEXT')
            .setCheck(String)
            .appendField('播报中文（十六进制）');
        this.setPreviousStatement(true);
        this.setNextStatement(true);
        this.setTooltip('自己核对字节时用，你好 = C4E3BAC3');
    }
};

Blockly.Blocks['syn6288_speak_ascii'] = {
    init: function () {
        this.setColour(120);
        this.appendValueInput('TEXT')
            .setCheck([String, Number])
            .appendField('播报字母数字');
        this.setPreviousStatement(true);
        this.setNextStatement(true);
        this.setTooltip('英文、数字、符号，中文放这里读不出来。');
    }
};

Blockly.Blocks['syn6288_speak_num'] = {
    init: function () {
        this.setColour(120);
        this.appendValueInput('NUM')
            .setCheck([Number, String])
            .appendField('播报数字');
        this.setPreviousStatement(true);
        this.setNextStatement(true);
        this.setTooltip('接数值变量，25 读“二十五”。');
    }
};

Blockly.Blocks['syn6288_stop'] = {
    init: function () {
        this.setColour(120);
        this.appendDummyInput().appendField('停止播报');
        this.setPreviousStatement(true);
        this.setNextStatement(true);
        this.setTooltip('立刻停止播报。');
    }
};

Blockly.Blocks['syn6288_busy'] = {
    init: function () {
        this.setColour(120);
        this.appendDummyInput().appendField('正在播报中？');
        this.setOutput(true, Boolean);
        this.setTooltip('正在播报返回真。');
    }
};

Blockly.Blocks['syn6288_sweep'] = {
    init: function () {
        this.setColour(120);
        this.appendDummyInput()
            .appendField('语音模块 全协议试音（依次试 6 种）');
        this.setPreviousStatement(true);
        this.setNextStatement(true);
        this.setTooltip('依次用 6 种常见协议各念一遍，哪种出声就说明你的模块用哪种协议');
    }
};
