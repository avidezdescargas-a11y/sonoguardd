import {parseSpectrumLine} from './arduino-spectrum.js?v=spectrumfix2';
// Web Serial: one newline-delimited RMS reading per frame, in relative dBFS.
export function parseArduinoLine(line){
  const m=/^SG,(-?\d+(?:\.\d+)?)$/.exec(line.trim());
  if(!m)return null;
  const n=Number(m[1]);return Number.isFinite(n)&&n>=-100&&n<=0?n:null;
}
export function requestArduinoPort(){
  if(!globalThis.isSecureContext)throw Error('Abre SonoGuard mediante HTTPS o localhost.');
  if(!navigator.serial)throw Error('Web Serial no disponible. Usa Chrome o Edge de escritorio.');
  return navigator.serial.requestPort();
}
export async function openArduino(onSample,onError,selectedPort){
  const port=selectedPort ?? await requestArduinoPort();
  await port.open({baudRate:115200});
  let closing=false;const reader=port.readable.getReader();
  const decoder=new TextDecoder();let buffer='';
  const done=(async()=>{try{while(!closing){const {value,done}=await reader.read();if(done)break;buffer+=decoder.decode(value,{stream:true});let i;while((i=buffer.indexOf('\n'))>=0){const line=buffer.slice(0,i),frame=parseSpectrumLine(line),n=parseArduinoLine(line);buffer=buffer.slice(i+1);if(!closing){if(frame)onSample(frame.db,frame.samples);else if(n!==null)onSample(n,null);}}if(buffer.length>4096)buffer='';}if(!closing)onError(new Error('Arduino disconnected'));}catch(e){if(!closing)onError(e);}finally{reader.releaseLock();}})();
  return async()=>{closing=true;try{await reader.cancel();}catch{}await done;try{await port.close();}catch{}};
}
