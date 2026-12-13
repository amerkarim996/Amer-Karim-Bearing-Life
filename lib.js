(function(root,factory){if(typeof module==='object'&&module.exports)module.exports=factory();else root.BearingLab=factory();}(typeof self!=='undefined'?self:this,function(){
'use strict';
const TYPES={BALL:{p:3,name:'مدحرجات كرية'},ROLLER:{p:10/3,name:'مدحرجات أسطوانية'}};
function num(raw,label){const s=String(raw).trim().replace(/[\u0660-\u0669]/g,c=>String(c.charCodeAt(0)-1632)).replace(/[\u06f0-\u06f9]/g,c=>String(c.charCodeAt(0)-1776)).replace(/[\u066b\u060c]/g,'.').replace(/[\u2212\u2013]/g,'-');if(!/^[+-]?\d+(\.\d+)?$/.test(s))throw Error('اكتب '+label+' رقمًا.');return +s;}
function fmt(x){if(x===0)return '0';const a=Math.abs(x);if(a>=1e7||a<1e-4)return x.toExponential(4).replace(/^-/,'−');let s=x.toPrecision(6);if(s.indexOf('e')>=0)s=x.toFixed(10);s=s.replace(/(\.\d*?)0+$/,'$1').replace(/\.$/,'');return s.replace(/^-/,'−');}
function positive(raw,label){const v=num(raw,label);if(v<=0)throw Error(label+' يجب أن يكون أكبر من صفر.');return v;}
function type(raw){
  const key=String(raw).trim().toUpperCase();
  const T=TYPES[key];
  if(!T)throw Error('اكتب نوع المدحرجات: BALL أو ROLLER.');
  return {key,T};
}
function rating(typeRaw,capacityRaw,loadRaw){
  const {key,T}=type(typeRaw);
  const C=positive(capacityRaw,'الحمل الديناميكي (kN)'),P=positive(loadRaw,'الحمل المكافئ (kN)');
  const ratio=C/P;
  return {type:key,p:T.p,name:T.name,ratio,life:Math.pow(ratio,T.p),revolutions:Math.pow(ratio,T.p)*1e6};
}
function hours(typeRaw,capacityRaw,loadRaw,rpmRaw){
  const r=rating(typeRaw,capacityRaw,loadRaw);
  const n=positive(rpmRaw,'سرعة الدوران (rpm)');
  return {life:r.life,hours:r.life*1e6/(60*n),p:r.p,name:r.name,ratio:r.ratio};
}
function loadFor(typeRaw,capacityRaw,wantedHoursRaw,rpmRaw){
  const {key,T}=type(typeRaw);
  const C=positive(capacityRaw,'الحمل الديناميكي (kN)'),H=positive(wantedHoursRaw,'العمر المطلوب (h)'),n=positive(rpmRaw,'سرعة الدوران (rpm)');
  const life=60*n*H/1e6;
  return {life,load:C/Math.pow(life,1/T.p),p:T.p,name:T.name};
}
return {rating,hours,loadFor,fmt,TYPES};
}));