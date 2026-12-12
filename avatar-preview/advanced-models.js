/* Mathematical teaching models, not acoustic hardware implementations. */
(function(root){
const wrap=x=>((x%360)+360)%360;
const linked=d=>[wrap(d),wrap(2*d),wrap(3*d)];
function gate(v,name){const [a,b,c,d]=v,h=Math.SQRT1_2;switch(name){case 'X':return [c,d,a,b];case 'Z':return [a,b,-c,-d];case 'H':return [(a+c)*h,(b+d)*h,(a-c)*h,(b-d)*h];case 'CNOT':return [a,b,d,c];default:throw Error('Unknown gate')}}
function period(a,m){let v=1,seq=[],seen=new Set();while(!seen.has(v)&&seq.length<=m){seen.add(v);seq.push(v);v=v*a%m}return {seq,period:v===1?seq.length:null}}
function spectrum(samples){const n=samples.length;return Array.from({length:n},(_,k)=>{let re=0,im=0;samples.forEach((x,j)=>{const angle=2*Math.PI*k*j/n;re+=x*Math.cos(angle);im-=x*Math.sin(angle)});return Math.hypot(re,im)/n})}
const api={wrap,linked,gate,period,spectrum};if(typeof module!=='undefined')module.exports=api;else root.AdvancedPhysics=api;
})(typeof globalThis!=='undefined'?globalThis:this);