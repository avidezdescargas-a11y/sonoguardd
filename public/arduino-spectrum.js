// 512 real ADC samples, uniformly sampled at 8 kHz by the UNO.
export const SAMPLE_RATE=8000, FRAME_SIZE=512;
export function parseSpectrumLine(line){
 const m=/^SGF,(-?\d+(?:\.\d+)?),([0-9a-fA-F]{1536})$/.exec(line.trim());
 if(!m)return null;const db=Number(m[1]);if(!Number.isFinite(db)||db < -100||db > 0)return null;
 const samples=new Uint16Array(FRAME_SIZE);for(let i=0;i<FRAME_SIZE;i++){const x=parseInt(m[2].slice(i*3,i*3+3),16);if(x>1023)return null;samples[i]=x;}
 return {db,samples};
}
export function adcSpectrum(samples){
 const n=samples.length, re=new Float64Array(n),im=new Float64Array(n);let mean=0,windowSum=0;
 for(const x of samples)mean+=x;mean/=n;
 for(let i=0,j=0;i<n;i++){const w=.5-.5*Math.cos(2*Math.PI*i/(n-1));windowSum+=w;re[j]=(samples[i]-mean)*w/512*.4;let bit=n>>1;while(bit&&(j&bit)){j^=bit;bit>>=1;}j^=bit;}
 for(let len=2;len<=n;len*=2){for(let i=0;i<n;i+=len){for(let j=0;j<len/2;j++){const a=-2*Math.PI*j/len,c=Math.cos(a),s=Math.sin(a),k=i+j,l=k+len/2,r=re[l]*c-im[l]*s,t=re[l]*s+im[l]*c;re[l]=re[k]-r;im[l]=im[k]-t;re[k]+=r;im[k]+=t;}}}
 return Float32Array.from(re.subarray(0,n/2),(r,i)=>i===0?-110:Math.max(-110,Math.min(0,20*Math.log10(Math.max(1e-6,2*Math.hypot(r,im[i])/windowSum)))));
}
