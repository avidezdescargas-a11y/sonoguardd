import {test} from 'node:test';
import assert from 'node:assert/strict';
import {parseArduinoLine} from '../public/arduino-serial.js';
test('Arduino protocol rejects malformed or out-of-range readings',()=>{assert.equal(parseArduinoLine('SG,-32.50\r'),-32.5);assert.equal(parseArduinoLine('SG,0'),0);for(const x of ['SG,1','SG,-101','SG,NaN','123','SG,','SG,-20,x'])assert.equal(parseArduinoLine(x),null)});
