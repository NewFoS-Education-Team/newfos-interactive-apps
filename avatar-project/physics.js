/* Idealized educational models; no hardware validation implied. */
(function(root){
 const rad=d=>d*Math.PI/180;
 function waves(p,b,r,n=931){let peak=0,sum=0;const rows=Array.from({length:n},(_,i)=>{const t=i/(n-1)*8*Math.PI,a=Math.sin(t),v=b*Math.sin(r*t+rad(p)),s=a+v;peak=Math.max(peak,Math.abs(s));sum+=s*s;return [a,v,s]});return {rows,peak,rms:Math.sqrt(sum/n)}}
 function encode(bits,offset,noise=0){return [...bits].map((bit,i)=>{const phase=bit==='1'?180:0;const sample=Math.cos(rad(phase-offset))+noise*Math.sin(i*13.7+1.2);return {bit,phase,sample,decoded:sample<0?'1':'0'}})}
 function mix(f1,f2,a,b,k){const bins=new Map();function add(f,v){f=Math.round(f*1000)/1000;bins.set(f,(bins.get(f)||0)+v)}add(f1,a);add(f2,b);add(0,k*(a*a+b*b)/2);add(2*f1,k*a*a/2);add(2*f2,k*b*b/2);add(Math.abs(f1-f2),k*a*b);add(f1+f2,k*a*b);return [...bins].map(([frequency,coefficient])=>({frequency,amplitude:Math.abs(coefficient)})).filter(x=>x.amplitude>1e-9).sort((x,y)=>x.frequency-y.frequency)}
 const api={waves,encode,mix};if(typeof module!=='undefined')module.exports=api;else root.AvatarPhysics=api;
})(typeof globalThis!=='undefined'?globalThis:this);