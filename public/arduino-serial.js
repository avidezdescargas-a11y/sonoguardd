// Web Serial: one newline-delimited RMS reading per frame, in relative dBFS.
export function parseArduinoLine(line){
  const m=/^SG,(-?\d+(?:\.\d+)?)$/.exec(line.trim());
  if(!m)return null;
  const n=Number(m[1]);return Number.isFinite(n)&&n>=-100&&n<=0?n:null;
}
export async function openArduino(onSample,onError){
  if(!navigator.serial)throw Error('Web Serial requires Chrome or Edge on a computer (HTTPS or localhost).');
  const port=await navigator.serial.requestPort();
  await port.open({baudRate:115200});
  let closing=false;const reader=port.readable.getReader();
  const decoder=new TextDecoder();let buffer='';
  const done=(async()=>{try{while(!closing){const {value,done}=await reader.read();if(done)break;buffer+=decoder.decode(value,{stream:true});let i;while((i=buffer.indexOf('\n'))>=0){const n=parseArduinoLine(buffer.slice(0,i));buffer=buffer.slice(i+1);if(n!==null&&!closing)onSample(n);}if(buffer.length>256)buffer='';}if(!closing)onError(new Error('Arduino disconnected'));}catch(e){if(!closing)onError(e);}finally{reader.releaseLock();}})();
  return async()=>{closing=true;try{await reader.cancel();}catch{}await done;try{await port.close();}catch{}};
}
