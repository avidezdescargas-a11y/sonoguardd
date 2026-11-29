import {test} from 'node:test';
import assert from 'node:assert/strict';
import {parseSpectrumLine,adcSpectrum} from '../public/arduino-spectrum.js';
test('real ADC frame and 1000 Hz FFT',()=>{const samples=Array.from({length:512},(_,i)=>Math.round(512+200*Math.sin(2*Math.PI*1000*i/8000)));const line='SGF,-35.5,'+samples.map(x=>x.toString(16).padStart(3,'0')).join('');const f=parseSpectrumLine(line);assert.equal(f.db,-35.5);assert.deepEqual([...f.samples],samples);const sp=adcSpectrum(f.samples);assert.equal(sp.indexOf(Math.max(...sp)),64);assert.equal(parseSpectrumLine(line.slice(0,-1)),null);assert.equal(parseSpectrumLine('SGF,-20,'+'fff'.repeat(512)),null);});
test('constant ADC produces no spectrum',()=>assert.ok(adcSpectrum(new Uint16Array(512).fill(512)).every(x=>x===-110)));
