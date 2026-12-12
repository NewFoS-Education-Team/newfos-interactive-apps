/* Synthetic teaching observations; not a calibrated geophysical or NDE model. */
(function(root){
const dot=(a,b)=>a.reduce((s,x,i)=>s+x*b[i],0);
function angle(a,b){const den=Math.sqrt(dot(a,a)*dot(b,b));if(den===0)return null;return Math.acos(Math.max(-1,Math.min(1,dot(a,b)/den)))*180/Math.PI}
function waveform(n,channel,delay=0,gain=1,disturbance=0){return Array.from({length:n},(_,i)=>{const t=i/(n-1)*6*Math.PI;return gain*(Math.sin(t-channel*.7-delay)+.35*Math.cos(2*t+channel*.45-delay*.6)) + disturbance*Math.sin(3.73*t+channel*1.1)})}
function pair(site,amount,noise,channel,n=128){const base=waveform(n,channel);let delay=0,gain=1;if(site==='forest'){delay=amount*(.2+.22*channel);gain=1-.18*amount}else if(site==='volcano'){delay=amount*(.2+.3*(channel===1?1.7:1));gain=1+.15*amount}else if(site==='structure'){delay=amount*(channel===1?1.1:.18);gain=1-amount*(channel===1?.45:.08)}return {base,now:waveform(n,channel,delay,gain,noise)}}
function ambient(n,lag,sourceCount=8){const a=[],b=[];for(let i=0;i<n;i++){let x=0,y=0;for(let j=0;j<sourceCount;j++){const w=.17+j*.061,phase=j*j*.83+j*.27;x+=Math.sin(w*i+phase);y+=Math.sin(w*(i-lag)+phase)}a.push(x/sourceCount);b.push(y/sourceCount)}return {a,b}}
function correlate(a,b,maxLag=24){const out=[];for(let k=-maxLag;k<=maxLag;k++){let xy=0,xx=0,yy=0;for(let i=0;i<a.length;i++){const j=i+k;if(j<0||j>=b.length)continue;xy+=a[i]*b[j];xx+=a[i]*a[i];yy+=b[j]*b[j]}out.push({lag:k,value:xx*yy?xy/Math.sqrt(xx*yy):0})}return out}
const api={angle,waveform,pair,ambient,correlate};if(typeof module!=='undefined')module.exports=api;else root.GaiaModels=api;
})(typeof globalThis!=='undefined'?globalThis:this);