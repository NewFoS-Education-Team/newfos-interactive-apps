/* Conceptual, dimensionless engineering models; not device-specific simulation. */
(function(root){
function filter(f,center,width,stages){const single=1/(1+Math.pow((f-center)/width,2));return Math.pow(single,stages)}
function junction(z1,z2){const r=(z2-z1)/(z2+z1);return {reflection:r*r,transmission:1-r*r}}
function chip(cells,f){const weights=cells.map(v=>v?.6:1);let re=0,im=0;weights.forEach((w,i)=>{const a=2*Math.PI*f*i;re+=w*Math.cos(a);im+=w*Math.sin(a)});return (re*re+im*im)/(cells.length*cells.length)}
function route(enabled,leak){return enabled?{a:1-leak,b:leak}:{a:leak,b:1-leak}}
const api={filter,junction,chip,route};if(typeof module!=='undefined')module.exports=api;else root.RafaModels=api;
})(typeof globalThis!=='undefined'?globalThis:this);