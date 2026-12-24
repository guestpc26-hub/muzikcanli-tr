(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))n(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const a of r.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&n(a)}).observe(document,{childList:!0,subtree:!0});function e(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerPolicy&&(r.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?r.credentials="include":s.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function n(s){if(s.ep)return;s.ep=!0;const r=e(s);fetch(s.href,r)}})();/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Oc="174",jf=0,wh=1,Qf=2,xu=1,Su=2,Li=3,as=0,Dn=1,Pn=2,ns=0,hr=1,ia=2,Th=3,Eh=4,tp=5,Es=100,ep=101,np=102,ip=103,sp=104,rp=200,ap=201,op=202,lp=203,Cl=204,kl=205,cp=206,hp=207,dp=208,up=209,fp=210,pp=211,mp=212,gp=213,_p=214,Pl=0,Dl=1,Ll=2,gr=3,Il=4,Nl=5,Bl=6,Ol=7,Mu=0,vp=1,yp=2,is=0,bp=1,xp=2,Sp=3,wu=4,Mp=5,wp=6,Tp=7,Tu=300,_r=301,vr=302,go=303,Fl=304,Ro=306,fi=1e3,Rs=1001,Ul=1002,Yn=1003,Ep=1004,pa=1005,On=1006,zo=1007,Cs=1008,zi=1009,Eu=1010,Au=1011,sa=1012,Fc=1013,ks=1014,vi=1015,ca=1016,Uc=1017,zc=1018,yr=1020,Ru=35902,Cu=1021,ku=1022,si=1023,Pu=1024,Du=1025,dr=1026,br=1027,Gc=1028,Hc=1029,Lu=1030,Vc=1031,Wc=1033,no=33776,io=33777,so=33778,ro=33779,zl=35840,Gl=35841,Hl=35842,Vl=35843,Wl=36196,$l=37492,Xl=37496,ql=37808,Kl=37809,Yl=37810,Zl=37811,Jl=37812,jl=37813,Ql=37814,tc=37815,ec=37816,nc=37817,ic=37818,sc=37819,rc=37820,ac=37821,ao=36492,oc=36494,lc=36495,Iu=36283,cc=36284,hc=36285,dc=36286,Ap=3200,Rp=3201,Nu=0,Cp=1,Ii="",Xe="srgb",xr="srgb-linear",_o="linear",Fe="srgb",Os=7680,Ah=519,kp=512,Pp=513,Dp=514,Bu=515,Lp=516,Ip=517,Np=518,Bp=519,uc=35044,Rh="300 es",Ni=2e3,vo=2001;class Er{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){const n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){const n=this._listeners;if(n===void 0)return;const s=n[t];if(s!==void 0){const r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){const e=this._listeners;if(e===void 0)return;const n=e[t.type];if(n!==void 0){t.target=this;const s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}}const xn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let Ch=1234567;const Zr=Math.PI/180,Sr=180/Math.PI;function yi(){const i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(xn[i&255]+xn[i>>8&255]+xn[i>>16&255]+xn[i>>24&255]+"-"+xn[t&255]+xn[t>>8&255]+"-"+xn[t>>16&15|64]+xn[t>>24&255]+"-"+xn[e&63|128]+xn[e>>8&255]+"-"+xn[e>>16&255]+xn[e>>24&255]+xn[n&255]+xn[n>>8&255]+xn[n>>16&255]+xn[n>>24&255]).toLowerCase()}function pe(i,t,e){return Math.max(t,Math.min(e,i))}function $c(i,t){return(i%t+t)%t}function Op(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function Fp(i,t,e){return i!==t?(e-i)/(t-i):0}function Jr(i,t,e){return(1-e)*i+e*t}function Up(i,t,e,n){return Jr(i,t,1-Math.exp(-e*n))}function zp(i,t=1){return t-Math.abs($c(i,t*2)-t)}function Gp(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function Hp(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function Vp(i,t){return i+Math.floor(Math.random()*(t-i+1))}function Wp(i,t){return i+Math.random()*(t-i)}function $p(i){return i*(.5-Math.random())}function Xp(i){i!==void 0&&(Ch=i);let t=Ch+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function qp(i){return i*Zr}function Kp(i){return i*Sr}function Yp(i){return(i&i-1)===0&&i!==0}function Zp(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Jp(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function jp(i,t,e,n,s){const r=Math.cos,a=Math.sin,o=r(e/2),l=a(e/2),c=r((t+n)/2),h=a((t+n)/2),d=r((t-n)/2),u=a((t-n)/2),f=r((n-t)/2),g=a((n-t)/2);switch(s){case"XYX":i.set(o*h,l*d,l*u,o*c);break;case"YZY":i.set(l*u,o*h,l*d,o*c);break;case"ZXZ":i.set(l*d,l*u,o*h,o*c);break;case"XZX":i.set(o*h,l*g,l*f,o*c);break;case"YXY":i.set(l*f,o*h,l*g,o*c);break;case"ZYZ":i.set(l*g,l*f,o*h,o*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function di(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Be(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}const Lr={DEG2RAD:Zr,RAD2DEG:Sr,generateUUID:yi,clamp:pe,euclideanModulo:$c,mapLinear:Op,inverseLerp:Fp,lerp:Jr,damp:Up,pingpong:zp,smoothstep:Gp,smootherstep:Hp,randInt:Vp,randFloat:Wp,randFloatSpread:$p,seededRandom:Xp,degToRad:qp,radToDeg:Kp,isPowerOfTwo:Yp,ceilPowerOfTwo:Zp,floorPowerOfTwo:Jp,setQuaternionFromProperEuler:jp,normalize:Be,denormalize:di};class Pt{constructor(t=0,e=0){Pt.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=pe(this.x,t.x,e.x),this.y=pe(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=pe(this.x,t,e),this.y=pe(this.y,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(pe(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(pe(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class he{constructor(t,e,n,s,r,a,o,l,c){he.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c)}set(t,e,n,s,r,a,o,l,c){const h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],d=n[7],u=n[2],f=n[5],g=n[8],y=s[0],m=s[3],p=s[6],b=s[1],_=s[4],v=s[7],S=s[2],w=s[5],E=s[8];return r[0]=a*y+o*b+l*S,r[3]=a*m+o*_+l*w,r[6]=a*p+o*v+l*E,r[1]=c*y+h*b+d*S,r[4]=c*m+h*_+d*w,r[7]=c*p+h*v+d*E,r[2]=u*y+f*b+g*S,r[5]=u*m+f*_+g*w,r[8]=u*p+f*v+g*E,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-n*r*h+n*o*l+s*r*c-s*a*l}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],d=h*a-o*c,u=o*l-h*r,f=c*r-a*l,g=e*d+n*u+s*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const y=1/g;return t[0]=d*y,t[1]=(s*c-h*n)*y,t[2]=(o*n-s*a)*y,t[3]=u*y,t[4]=(h*e-s*l)*y,t[5]=(s*r-o*e)*y,t[6]=f*y,t[7]=(n*l-c*e)*y,t[8]=(a*e-n*r)*y,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){const l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(Go.makeScale(t,e)),this}rotate(t){return this.premultiply(Go.makeRotation(-t)),this}translate(t,e){return this.premultiply(Go.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const Go=new he;function Ou(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function yo(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Qp(){const i=yo("canvas");return i.style.display="block",i}const kh={};function Ms(i){i in kh||(kh[i]=!0,console.warn(i))}function t0(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}function e0(i){const t=i.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function n0(i){const t=i.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}const Ph=new he().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Dh=new he().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function i0(){const i={enabled:!0,workingColorSpace:xr,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Fe&&(s.r=Bi(s.r),s.g=Bi(s.g),s.b=Bi(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Fe&&(s.r=ur(s.r),s.g=ur(s.g),s.b=ur(s.b))),s},fromWorkingColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},toWorkingColorSpace:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Ii?_o:this.spaces[s].transfer},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[xr]:{primaries:t,whitePoint:n,transfer:_o,toXYZ:Ph,fromXYZ:Dh,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Xe},outputColorSpaceConfig:{drawingBufferColorSpace:Xe}},[Xe]:{primaries:t,whitePoint:n,transfer:Fe,toXYZ:Ph,fromXYZ:Dh,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Xe}}}),i}const De=i0();function Bi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function ur(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}let Fs;class s0{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{Fs===void 0&&(Fs=yo("canvas")),Fs.width=t.width,Fs.height=t.height;const n=Fs.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=Fs}return e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=yo("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Bi(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Bi(e[n]/255)*255):e[n]=Bi(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let r0=0;class Xc{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:r0++}),this.uuid=yi(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Ho(s[a].image)):r.push(Ho(s[a]))}else r=Ho(s);n.url=r}return e||(t.images[this.uuid]=n),n}}function Ho(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?s0.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let a0=0;class wn extends Er{constructor(t=wn.DEFAULT_IMAGE,e=wn.DEFAULT_MAPPING,n=Rs,s=Rs,r=On,a=Cs,o=si,l=zi,c=wn.DEFAULT_ANISOTROPY,h=Ii){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:a0++}),this.uuid=yi(),this.name="",this.source=new Xc(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Pt(0,0),this.repeat=new Pt(1,1),this.center=new Pt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new he,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Tu)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case fi:t.x=t.x-Math.floor(t.x);break;case Rs:t.x=t.x<0?0:1;break;case Ul:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case fi:t.y=t.y-Math.floor(t.y);break;case Rs:t.y=t.y<0?0:1;break;case Ul:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}wn.DEFAULT_IMAGE=null;wn.DEFAULT_MAPPING=Tu;wn.DEFAULT_ANISOTROPY=1;class Ue{constructor(t=0,e=0,n=0,s=1){Ue.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r;const l=t.elements,c=l[0],h=l[4],d=l[8],u=l[1],f=l[5],g=l[9],y=l[2],m=l[6],p=l[10];if(Math.abs(h-u)<.01&&Math.abs(d-y)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+u)<.1&&Math.abs(d+y)<.1&&Math.abs(g+m)<.1&&Math.abs(c+f+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const _=(c+1)/2,v=(f+1)/2,S=(p+1)/2,w=(h+u)/4,E=(d+y)/4,k=(g+m)/4;return _>v&&_>S?_<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(_),s=w/n,r=E/n):v>S?v<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(v),n=w/s,r=k/s):S<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(S),n=E/r,s=k/r),this.set(n,s,r,e),this}let b=Math.sqrt((m-g)*(m-g)+(d-y)*(d-y)+(u-h)*(u-h));return Math.abs(b)<.001&&(b=1),this.x=(m-g)/b,this.y=(d-y)/b,this.z=(u-h)/b,this.w=Math.acos((c+f+p-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=pe(this.x,t.x,e.x),this.y=pe(this.y,t.y,e.y),this.z=pe(this.z,t.z,e.z),this.w=pe(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=pe(this.x,t,e),this.y=pe(this.y,t,e),this.z=pe(this.z,t,e),this.w=pe(this.w,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(pe(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class o0 extends Er{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new Ue(0,0,t,e),this.scissorTest=!1,this.viewport=new Ue(0,0,t,e);const s={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:On,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);const r=new wn(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];const a=n.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;const s=Object.assign({},t.textures[e].image);this.textures[e].source=new Xc(s)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class os extends o0{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class Fu extends wn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Yn,this.minFilter=Yn,this.wrapR=Rs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class l0 extends wn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Yn,this.minFilter=Yn,this.wrapR=Rs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class ha{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let l=n[s+0],c=n[s+1],h=n[s+2],d=n[s+3];const u=r[a+0],f=r[a+1],g=r[a+2],y=r[a+3];if(o===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=d;return}if(o===1){t[e+0]=u,t[e+1]=f,t[e+2]=g,t[e+3]=y;return}if(d!==y||l!==u||c!==f||h!==g){let m=1-o;const p=l*u+c*f+h*g+d*y,b=p>=0?1:-1,_=1-p*p;if(_>Number.EPSILON){const S=Math.sqrt(_),w=Math.atan2(S,p*b);m=Math.sin(m*w)/S,o=Math.sin(o*w)/S}const v=o*b;if(l=l*m+u*v,c=c*m+f*v,h=h*m+g*v,d=d*m+y*v,m===1-o){const S=1/Math.sqrt(l*l+c*c+h*h+d*d);l*=S,c*=S,h*=S,d*=S}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=d}static multiplyQuaternionsFlat(t,e,n,s,r,a){const o=n[s],l=n[s+1],c=n[s+2],h=n[s+3],d=r[a],u=r[a+1],f=r[a+2],g=r[a+3];return t[e]=o*g+h*d+l*f-c*u,t[e+1]=l*g+h*u+c*d-o*f,t[e+2]=c*g+h*f+o*u-l*d,t[e+3]=h*g-o*d-l*u-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(s/2),d=o(r/2),u=l(n/2),f=l(s/2),g=l(r/2);switch(a){case"XYZ":this._x=u*h*d+c*f*g,this._y=c*f*d-u*h*g,this._z=c*h*g+u*f*d,this._w=c*h*d-u*f*g;break;case"YXZ":this._x=u*h*d+c*f*g,this._y=c*f*d-u*h*g,this._z=c*h*g-u*f*d,this._w=c*h*d+u*f*g;break;case"ZXY":this._x=u*h*d-c*f*g,this._y=c*f*d+u*h*g,this._z=c*h*g+u*f*d,this._w=c*h*d-u*f*g;break;case"ZYX":this._x=u*h*d-c*f*g,this._y=c*f*d+u*h*g,this._z=c*h*g-u*f*d,this._w=c*h*d+u*f*g;break;case"YZX":this._x=u*h*d+c*f*g,this._y=c*f*d+u*h*g,this._z=c*h*g-u*f*d,this._w=c*h*d-u*f*g;break;case"XZY":this._x=u*h*d-c*f*g,this._y=c*f*d-u*h*g,this._z=c*h*g+u*f*d,this._w=c*h*d+u*f*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],d=e[10],u=n+o+d;if(u>0){const f=.5/Math.sqrt(u+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(a-s)*f}else if(n>o&&n>d){const f=2*Math.sqrt(1+n-o-d);this._w=(h-l)/f,this._x=.25*f,this._y=(s+a)/f,this._z=(r+c)/f}else if(o>d){const f=2*Math.sqrt(1+o-n-d);this._w=(r-c)/f,this._x=(s+a)/f,this._y=.25*f,this._z=(l+h)/f}else{const f=2*Math.sqrt(1+d-n-o);this._w=(a-s)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(pe(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-s*o,this._w=a*h-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const n=this._x,s=this._y,r=this._z,a=this._w;let o=a*t._w+n*t._x+s*t._y+r*t._z;if(o<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,o=-o):this.copy(t),o>=1)return this._w=a,this._x=n,this._y=s,this._z=r,this;const l=1-o*o;if(l<=Number.EPSILON){const f=1-e;return this._w=f*a+e*this._w,this._x=f*n+e*this._x,this._y=f*s+e*this._y,this._z=f*r+e*this._z,this.normalize(),this}const c=Math.sqrt(l),h=Math.atan2(c,o),d=Math.sin((1-e)*h)/c,u=Math.sin(e*h)/c;return this._w=a*d+this._w*u,this._x=n*d+this._x*u,this._y=s*d+this._y*u,this._z=r*d+this._z*u,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class L{constructor(t=0,e=0,n=0){L.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Lh.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Lh.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){const e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*n),h=2*(o*e-r*s),d=2*(r*n-a*e);return this.x=e+l*c+a*d-o*h,this.y=n+l*h+o*c-r*d,this.z=s+l*d+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=pe(this.x,t.x,e.x),this.y=pe(this.y,t.y,e.y),this.z=pe(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=pe(this.x,t,e),this.y=pe(this.y,t,e),this.z=pe(this.z,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(pe(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Vo.copy(this).projectOnVector(t),this.sub(Vo)}reflect(t){return this.sub(Vo.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(pe(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Vo=new L,Lh=new ha;class Ds{constructor(t=new L(1/0,1/0,1/0),e=new L(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(ai.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(ai.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=ai.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,ai):ai.fromBufferAttribute(r,a),ai.applyMatrix4(t.matrixWorld),this.expandByPoint(ai);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),ma.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),ma.copy(n.boundingBox)),ma.applyMatrix4(t.matrixWorld),this.union(ma)}const s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,ai),ai.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Ir),ga.subVectors(this.max,Ir),Us.subVectors(t.a,Ir),zs.subVectors(t.b,Ir),Gs.subVectors(t.c,Ir),Ki.subVectors(zs,Us),Yi.subVectors(Gs,zs),ps.subVectors(Us,Gs);let e=[0,-Ki.z,Ki.y,0,-Yi.z,Yi.y,0,-ps.z,ps.y,Ki.z,0,-Ki.x,Yi.z,0,-Yi.x,ps.z,0,-ps.x,-Ki.y,Ki.x,0,-Yi.y,Yi.x,0,-ps.y,ps.x,0];return!Wo(e,Us,zs,Gs,ga)||(e=[1,0,0,0,1,0,0,0,1],!Wo(e,Us,zs,Gs,ga))?!1:(_a.crossVectors(Ki,Yi),e=[_a.x,_a.y,_a.z],Wo(e,Us,zs,Gs,ga))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,ai).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(ai).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Ai[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Ai[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Ai[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Ai[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Ai[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Ai[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Ai[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Ai[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Ai),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}}const Ai=[new L,new L,new L,new L,new L,new L,new L,new L],ai=new L,ma=new Ds,Us=new L,zs=new L,Gs=new L,Ki=new L,Yi=new L,ps=new L,Ir=new L,ga=new L,_a=new L,ms=new L;function Wo(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){ms.fromArray(i,r);const o=s.x*Math.abs(ms.x)+s.y*Math.abs(ms.y)+s.z*Math.abs(ms.z),l=t.dot(ms),c=e.dot(ms),h=n.dot(ms);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}const c0=new Ds,Nr=new L,$o=new L;class Ls{constructor(t=new L,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):c0.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Nr.subVectors(t,this.center);const e=Nr.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Nr,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):($o.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Nr.copy(t.center).add($o)),this.expandByPoint(Nr.copy(t.center).sub($o))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}}const Ri=new L,Xo=new L,va=new L,Zi=new L,qo=new L,ya=new L,Ko=new L;class Co{constructor(t=new L,e=new L(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Ri)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=Ri.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Ri.copy(this.origin).addScaledVector(this.direction,e),Ri.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Xo.copy(t).add(e).multiplyScalar(.5),va.copy(e).sub(t).normalize(),Zi.copy(this.origin).sub(Xo);const r=t.distanceTo(e)*.5,a=-this.direction.dot(va),o=Zi.dot(this.direction),l=-Zi.dot(va),c=Zi.lengthSq(),h=Math.abs(1-a*a);let d,u,f,g;if(h>0)if(d=a*l-o,u=a*o-l,g=r*h,d>=0)if(u>=-g)if(u<=g){const y=1/h;d*=y,u*=y,f=d*(d+a*u+2*o)+u*(a*d+u+2*l)+c}else u=r,d=Math.max(0,-(a*u+o)),f=-d*d+u*(u+2*l)+c;else u=-r,d=Math.max(0,-(a*u+o)),f=-d*d+u*(u+2*l)+c;else u<=-g?(d=Math.max(0,-(-a*r+o)),u=d>0?-r:Math.min(Math.max(-r,-l),r),f=-d*d+u*(u+2*l)+c):u<=g?(d=0,u=Math.min(Math.max(-r,-l),r),f=u*(u+2*l)+c):(d=Math.max(0,-(a*r+o)),u=d>0?r:Math.min(Math.max(-r,-l),r),f=-d*d+u*(u+2*l)+c);else u=a>0?-r:r,d=Math.max(0,-(a*u+o)),f=-d*d+u*(u+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(Xo).addScaledVector(va,u),f}intersectSphere(t,e){Ri.subVectors(t.center,this.origin);const n=Ri.dot(this.direction),s=Ri.dot(Ri)-n*n,r=t.radius*t.radius;if(s>r)return null;const a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,l;const c=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,u=this.origin;return c>=0?(n=(t.min.x-u.x)*c,s=(t.max.x-u.x)*c):(n=(t.max.x-u.x)*c,s=(t.min.x-u.x)*c),h>=0?(r=(t.min.y-u.y)*h,a=(t.max.y-u.y)*h):(r=(t.max.y-u.y)*h,a=(t.min.y-u.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),d>=0?(o=(t.min.z-u.z)*d,l=(t.max.z-u.z)*d):(o=(t.max.z-u.z)*d,l=(t.min.z-u.z)*d),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Ri)!==null}intersectTriangle(t,e,n,s,r){qo.subVectors(e,t),ya.subVectors(n,t),Ko.crossVectors(qo,ya);let a=this.direction.dot(Ko),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;Zi.subVectors(this.origin,t);const l=o*this.direction.dot(ya.crossVectors(Zi,ya));if(l<0)return null;const c=o*this.direction.dot(qo.cross(Zi));if(c<0||l+c>a)return null;const h=-o*Zi.dot(Ko);return h<0?null:this.at(h/a,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Le{constructor(t,e,n,s,r,a,o,l,c,h,d,u,f,g,y,m){Le.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c,h,d,u,f,g,y,m)}set(t,e,n,s,r,a,o,l,c,h,d,u,f,g,y,m){const p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=s,p[1]=r,p[5]=a,p[9]=o,p[13]=l,p[2]=c,p[6]=h,p[10]=d,p[14]=u,p[3]=f,p[7]=g,p[11]=y,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Le().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,n=t.elements,s=1/Hs.setFromMatrixColumn(t,0).length(),r=1/Hs.setFromMatrixColumn(t,1).length(),a=1/Hs.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),d=Math.sin(r);if(t.order==="XYZ"){const u=a*h,f=a*d,g=o*h,y=o*d;e[0]=l*h,e[4]=-l*d,e[8]=c,e[1]=f+g*c,e[5]=u-y*c,e[9]=-o*l,e[2]=y-u*c,e[6]=g+f*c,e[10]=a*l}else if(t.order==="YXZ"){const u=l*h,f=l*d,g=c*h,y=c*d;e[0]=u+y*o,e[4]=g*o-f,e[8]=a*c,e[1]=a*d,e[5]=a*h,e[9]=-o,e[2]=f*o-g,e[6]=y+u*o,e[10]=a*l}else if(t.order==="ZXY"){const u=l*h,f=l*d,g=c*h,y=c*d;e[0]=u-y*o,e[4]=-a*d,e[8]=g+f*o,e[1]=f+g*o,e[5]=a*h,e[9]=y-u*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){const u=a*h,f=a*d,g=o*h,y=o*d;e[0]=l*h,e[4]=g*c-f,e[8]=u*c+y,e[1]=l*d,e[5]=y*c+u,e[9]=f*c-g,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){const u=a*l,f=a*c,g=o*l,y=o*c;e[0]=l*h,e[4]=y-u*d,e[8]=g*d+f,e[1]=d,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=f*d+g,e[10]=u-y*d}else if(t.order==="XZY"){const u=a*l,f=a*c,g=o*l,y=o*c;e[0]=l*h,e[4]=-d,e[8]=c*h,e[1]=u*d+y,e[5]=a*h,e[9]=f*d-g,e[2]=g*d-f,e[6]=o*h,e[10]=y*d+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(h0,t,d0)}lookAt(t,e,n){const s=this.elements;return Wn.subVectors(t,e),Wn.lengthSq()===0&&(Wn.z=1),Wn.normalize(),Ji.crossVectors(n,Wn),Ji.lengthSq()===0&&(Math.abs(n.z)===1?Wn.x+=1e-4:Wn.z+=1e-4,Wn.normalize(),Ji.crossVectors(n,Wn)),Ji.normalize(),ba.crossVectors(Wn,Ji),s[0]=Ji.x,s[4]=ba.x,s[8]=Wn.x,s[1]=Ji.y,s[5]=ba.y,s[9]=Wn.y,s[2]=Ji.z,s[6]=ba.z,s[10]=Wn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],d=n[5],u=n[9],f=n[13],g=n[2],y=n[6],m=n[10],p=n[14],b=n[3],_=n[7],v=n[11],S=n[15],w=s[0],E=s[4],k=s[8],x=s[12],M=s[1],P=s[5],R=s[9],I=s[13],U=s[2],q=s[6],V=s[10],X=s[14],W=s[3],it=s[7],bt=s[11],Z=s[15];return r[0]=a*w+o*M+l*U+c*W,r[4]=a*E+o*P+l*q+c*it,r[8]=a*k+o*R+l*V+c*bt,r[12]=a*x+o*I+l*X+c*Z,r[1]=h*w+d*M+u*U+f*W,r[5]=h*E+d*P+u*q+f*it,r[9]=h*k+d*R+u*V+f*bt,r[13]=h*x+d*I+u*X+f*Z,r[2]=g*w+y*M+m*U+p*W,r[6]=g*E+y*P+m*q+p*it,r[10]=g*k+y*R+m*V+p*bt,r[14]=g*x+y*I+m*X+p*Z,r[3]=b*w+_*M+v*U+S*W,r[7]=b*E+_*P+v*q+S*it,r[11]=b*k+_*R+v*V+S*bt,r[15]=b*x+_*I+v*X+S*Z,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],d=t[6],u=t[10],f=t[14],g=t[3],y=t[7],m=t[11],p=t[15];return g*(+r*l*d-s*c*d-r*o*u+n*c*u+s*o*f-n*l*f)+y*(+e*l*f-e*c*u+r*a*u-s*a*f+s*c*h-r*l*h)+m*(+e*c*d-e*o*f-r*a*d+n*a*f+r*o*h-n*c*h)+p*(-s*o*h-e*l*d+e*o*u+s*a*d-n*a*u+n*l*h)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],d=t[9],u=t[10],f=t[11],g=t[12],y=t[13],m=t[14],p=t[15],b=d*m*c-y*u*c+y*l*f-o*m*f-d*l*p+o*u*p,_=g*u*c-h*m*c-g*l*f+a*m*f+h*l*p-a*u*p,v=h*y*c-g*d*c+g*o*f-a*y*f-h*o*p+a*d*p,S=g*d*l-h*y*l-g*o*u+a*y*u+h*o*m-a*d*m,w=e*b+n*_+s*v+r*S;if(w===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const E=1/w;return t[0]=b*E,t[1]=(y*u*r-d*m*r-y*s*f+n*m*f+d*s*p-n*u*p)*E,t[2]=(o*m*r-y*l*r+y*s*c-n*m*c-o*s*p+n*l*p)*E,t[3]=(d*l*r-o*u*r-d*s*c+n*u*c+o*s*f-n*l*f)*E,t[4]=_*E,t[5]=(h*m*r-g*u*r+g*s*f-e*m*f-h*s*p+e*u*p)*E,t[6]=(g*l*r-a*m*r-g*s*c+e*m*c+a*s*p-e*l*p)*E,t[7]=(a*u*r-h*l*r+h*s*c-e*u*c-a*s*f+e*l*f)*E,t[8]=v*E,t[9]=(g*d*r-h*y*r-g*n*f+e*y*f+h*n*p-e*d*p)*E,t[10]=(a*y*r-g*o*r+g*n*c-e*y*c-a*n*p+e*o*p)*E,t[11]=(h*o*r-a*d*r-h*n*c+e*d*c+a*n*f-e*o*f)*E,t[12]=S*E,t[13]=(h*y*s-g*d*s+g*n*u-e*y*u-h*n*m+e*d*m)*E,t[14]=(g*o*s-a*y*s-g*n*l+e*y*l+a*n*m-e*o*m)*E,t[15]=(a*d*s-h*o*s+h*n*l-e*d*l-a*n*u+e*o*u)*E,this}scale(t){const e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,l=t.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+n,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){const s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,h=a+a,d=o+o,u=r*c,f=r*h,g=r*d,y=a*h,m=a*d,p=o*d,b=l*c,_=l*h,v=l*d,S=n.x,w=n.y,E=n.z;return s[0]=(1-(y+p))*S,s[1]=(f+v)*S,s[2]=(g-_)*S,s[3]=0,s[4]=(f-v)*w,s[5]=(1-(u+p))*w,s[6]=(m+b)*w,s[7]=0,s[8]=(g+_)*E,s[9]=(m-b)*E,s[10]=(1-(u+y))*E,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){const s=this.elements;let r=Hs.set(s[0],s[1],s[2]).length();const a=Hs.set(s[4],s[5],s[6]).length(),o=Hs.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],oi.copy(this);const c=1/r,h=1/a,d=1/o;return oi.elements[0]*=c,oi.elements[1]*=c,oi.elements[2]*=c,oi.elements[4]*=h,oi.elements[5]*=h,oi.elements[6]*=h,oi.elements[8]*=d,oi.elements[9]*=d,oi.elements[10]*=d,e.setFromRotationMatrix(oi),n.x=r,n.y=a,n.z=o,this}makePerspective(t,e,n,s,r,a,o=Ni){const l=this.elements,c=2*r/(e-t),h=2*r/(n-s),d=(e+t)/(e-t),u=(n+s)/(n-s);let f,g;if(o===Ni)f=-(a+r)/(a-r),g=-2*a*r/(a-r);else if(o===vo)f=-a/(a-r),g=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=c,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=h,l[9]=u,l[13]=0,l[2]=0,l[6]=0,l[10]=f,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=Ni){const l=this.elements,c=1/(e-t),h=1/(n-s),d=1/(a-r),u=(e+t)*c,f=(n+s)*h;let g,y;if(o===Ni)g=(a+r)*d,y=-2*d;else if(o===vo)g=r*d,y=-1*d;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-u,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-f,l[2]=0,l[6]=0,l[10]=y,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}const Hs=new L,oi=new Le,h0=new L(0,0,0),d0=new L(1,1,1),Ji=new L,ba=new L,Wn=new L,Ih=new Le,Nh=new ha;class xi{constructor(t=0,e=0,n=0,s=xi.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],d=s[2],u=s[6],f=s[10];switch(e){case"XYZ":this._y=Math.asin(pe(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-pe(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(pe(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-pe(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(pe(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-pe(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Ih.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Ih,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Nh.setFromEuler(this),this.setFromQuaternion(Nh,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}xi.DEFAULT_ORDER="XYZ";class qc{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let u0=0;const Bh=new L,Vs=new ha,Ci=new Le,xa=new L,Br=new L,f0=new L,p0=new ha,Oh=new L(1,0,0),Fh=new L(0,1,0),Uh=new L(0,0,1),zh={type:"added"},m0={type:"removed"},Ws={type:"childadded",child:null},Yo={type:"childremoved",child:null};class Ke extends Er{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:u0++}),this.uuid=yi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Ke.DEFAULT_UP.clone();const t=new L,e=new xi,n=new ha,s=new L(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Le},normalMatrix:{value:new he}}),this.matrix=new Le,this.matrixWorld=new Le,this.matrixAutoUpdate=Ke.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Ke.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new qc,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Vs.setFromAxisAngle(t,e),this.quaternion.multiply(Vs),this}rotateOnWorldAxis(t,e){return Vs.setFromAxisAngle(t,e),this.quaternion.premultiply(Vs),this}rotateX(t){return this.rotateOnAxis(Oh,t)}rotateY(t){return this.rotateOnAxis(Fh,t)}rotateZ(t){return this.rotateOnAxis(Uh,t)}translateOnAxis(t,e){return Bh.copy(t).applyQuaternion(this.quaternion),this.position.add(Bh.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Oh,t)}translateY(t){return this.translateOnAxis(Fh,t)}translateZ(t){return this.translateOnAxis(Uh,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Ci.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?xa.copy(t):xa.set(t,e,n);const s=this.parent;this.updateWorldMatrix(!0,!1),Br.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ci.lookAt(Br,xa,this.up):Ci.lookAt(xa,Br,this.up),this.quaternion.setFromRotationMatrix(Ci),s&&(Ci.extractRotation(s.matrixWorld),Vs.setFromRotationMatrix(Ci),this.quaternion.premultiply(Vs.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(zh),Ws.child=t,this.dispatchEvent(Ws),Ws.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(m0),Yo.child=t,this.dispatchEvent(Yo),Yo.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Ci.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Ci.multiply(t.parent.matrixWorld)),t.applyMatrix4(Ci),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(zh),Ws.child=t,this.dispatchEvent(Ws),Ws.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){const a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Br,t,f0),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Br,p0,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){const n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){const d=l[c];r(t.shapes,d)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){const l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){const o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),d=a(t.shapes),u=a(t.skeletons),f=a(t.animations),g=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),d.length>0&&(n.shapes=d),u.length>0&&(n.skeletons=u),f.length>0&&(n.animations=f),g.length>0&&(n.nodes=g)}return n.object=s,n;function a(o){const l=[];for(const c in o){const h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const s=t.children[n];this.add(s.clone())}return this}}Ke.DEFAULT_UP=new L(0,1,0);Ke.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ke.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const li=new L,ki=new L,Zo=new L,Pi=new L,$s=new L,Xs=new L,Gh=new L,Jo=new L,jo=new L,Qo=new L,tl=new Ue,el=new Ue,nl=new Ue;class ii{constructor(t=new L,e=new L,n=new L){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),li.subVectors(t,e),s.cross(li);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){li.subVectors(s,e),ki.subVectors(n,e),Zo.subVectors(t,e);const a=li.dot(li),o=li.dot(ki),l=li.dot(Zo),c=ki.dot(ki),h=ki.dot(Zo),d=a*c-o*o;if(d===0)return r.set(0,0,0),null;const u=1/d,f=(c*l-o*h)*u,g=(a*h-o*l)*u;return r.set(1-f-g,g,f)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Pi)===null?!1:Pi.x>=0&&Pi.y>=0&&Pi.x+Pi.y<=1}static getInterpolation(t,e,n,s,r,a,o,l){return this.getBarycoord(t,e,n,s,Pi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Pi.x),l.addScaledVector(a,Pi.y),l.addScaledVector(o,Pi.z),l)}static getInterpolatedAttribute(t,e,n,s,r,a){return tl.setScalar(0),el.setScalar(0),nl.setScalar(0),tl.fromBufferAttribute(t,e),el.fromBufferAttribute(t,n),nl.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(tl,r.x),a.addScaledVector(el,r.y),a.addScaledVector(nl,r.z),a}static isFrontFacing(t,e,n,s){return li.subVectors(n,e),ki.subVectors(t,e),li.cross(ki).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return li.subVectors(this.c,this.b),ki.subVectors(this.a,this.b),li.cross(ki).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return ii.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return ii.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return ii.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return ii.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return ii.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,s=this.b,r=this.c;let a,o;$s.subVectors(s,n),Xs.subVectors(r,n),Jo.subVectors(t,n);const l=$s.dot(Jo),c=Xs.dot(Jo);if(l<=0&&c<=0)return e.copy(n);jo.subVectors(t,s);const h=$s.dot(jo),d=Xs.dot(jo);if(h>=0&&d<=h)return e.copy(s);const u=l*d-h*c;if(u<=0&&l>=0&&h<=0)return a=l/(l-h),e.copy(n).addScaledVector($s,a);Qo.subVectors(t,r);const f=$s.dot(Qo),g=Xs.dot(Qo);if(g>=0&&f<=g)return e.copy(r);const y=f*c-l*g;if(y<=0&&c>=0&&g<=0)return o=c/(c-g),e.copy(n).addScaledVector(Xs,o);const m=h*g-f*d;if(m<=0&&d-h>=0&&f-g>=0)return Gh.subVectors(r,s),o=(d-h)/(d-h+(f-g)),e.copy(s).addScaledVector(Gh,o);const p=1/(m+y+u);return a=y*p,o=u*p,e.copy(n).addScaledVector($s,a).addScaledVector(Xs,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const Uu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ji={h:0,s:0,l:0},Sa={h:0,s:0,l:0};function il(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}class Tt{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Xe){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,De.toWorkingColorSpace(this,e),this}setRGB(t,e,n,s=De.workingColorSpace){return this.r=t,this.g=e,this.b=n,De.toWorkingColorSpace(this,s),this}setHSL(t,e,n,s=De.workingColorSpace){if(t=$c(t,1),e=pe(e,0,1),n=pe(n,0,1),e===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=il(a,r,t+1/3),this.g=il(a,r,t),this.b=il(a,r,t-1/3)}return De.toWorkingColorSpace(this,s),this}setStyle(t,e=Xe){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r;const a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){const r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Xe){const n=Uu[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Bi(t.r),this.g=Bi(t.g),this.b=Bi(t.b),this}copyLinearToSRGB(t){return this.r=ur(t.r),this.g=ur(t.g),this.b=ur(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Xe){return De.fromWorkingColorSpace(Sn.copy(this),t),Math.round(pe(Sn.r*255,0,255))*65536+Math.round(pe(Sn.g*255,0,255))*256+Math.round(pe(Sn.b*255,0,255))}getHexString(t=Xe){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=De.workingColorSpace){De.fromWorkingColorSpace(Sn.copy(this),e);const n=Sn.r,s=Sn.g,r=Sn.b,a=Math.max(n,s,r),o=Math.min(n,s,r);let l,c;const h=(o+a)/2;if(o===a)l=0,c=0;else{const d=a-o;switch(c=h<=.5?d/(a+o):d/(2-a-o),a){case n:l=(s-r)/d+(s<r?6:0);break;case s:l=(r-n)/d+2;break;case r:l=(n-s)/d+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=De.workingColorSpace){return De.fromWorkingColorSpace(Sn.copy(this),e),t.r=Sn.r,t.g=Sn.g,t.b=Sn.b,t}getStyle(t=Xe){De.fromWorkingColorSpace(Sn.copy(this),t);const e=Sn.r,n=Sn.g,s=Sn.b;return t!==Xe?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(ji),this.setHSL(ji.h+t,ji.s+e,ji.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(ji),t.getHSL(Sa);const n=Jr(ji.h,Sa.h,e),s=Jr(ji.s,Sa.s,e),r=Jr(ji.l,Sa.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Sn=new Tt;Tt.NAMES=Uu;let g0=0;class ls extends Er{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:g0++}),this.uuid=yi(),this.name="",this.type="Material",this.blending=hr,this.side=as,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Cl,this.blendDst=kl,this.blendEquation=Es,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Tt(0,0,0),this.blendAlpha=0,this.depthFunc=gr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Ah,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Os,this.stencilZFail=Os,this.stencilZPass=Os,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==hr&&(n.blending=this.blending),this.side!==as&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Cl&&(n.blendSrc=this.blendSrc),this.blendDst!==kl&&(n.blendDst=this.blendDst),this.blendEquation!==Es&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==gr&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Ah&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Os&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Os&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Os&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){const a=[];for(const o in r){const l=r[o];delete l.metadata,a.push(l)}return a}if(e){const r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class ti extends ls{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Tt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new xi,this.combine=Mu,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const ln=new L,Ma=new Pt;let _0=0;class Fn{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:_0++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=uc,this.updateRanges=[],this.gpuType=vi,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Ma.fromBufferAttribute(this,e),Ma.applyMatrix3(t),this.setXY(e,Ma.x,Ma.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)ln.fromBufferAttribute(this,e),ln.applyMatrix3(t),this.setXYZ(e,ln.x,ln.y,ln.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)ln.fromBufferAttribute(this,e),ln.applyMatrix4(t),this.setXYZ(e,ln.x,ln.y,ln.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)ln.fromBufferAttribute(this,e),ln.applyNormalMatrix(t),this.setXYZ(e,ln.x,ln.y,ln.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)ln.fromBufferAttribute(this,e),ln.transformDirection(t),this.setXYZ(e,ln.x,ln.y,ln.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=di(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Be(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=di(e,this.array)),e}setX(t,e){return this.normalized&&(e=Be(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=di(e,this.array)),e}setY(t,e){return this.normalized&&(e=Be(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=di(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Be(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=di(e,this.array)),e}setW(t,e){return this.normalized&&(e=Be(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=Be(e,this.array),n=Be(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=Be(e,this.array),n=Be(n,this.array),s=Be(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=Be(e,this.array),n=Be(n,this.array),s=Be(s,this.array),r=Be(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==uc&&(t.usage=this.usage),t}}class zu extends Fn{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class Gu extends Fn{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class Ne extends Fn{constructor(t,e,n){super(new Float32Array(t),e,n)}}let v0=0;const Qn=new Le,sl=new Ke,qs=new L,$n=new Ds,Or=new Ds,gn=new L;class fn extends Er{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:v0++}),this.uuid=yi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Ou(t)?Gu:zu)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new he().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Qn.makeRotationFromQuaternion(t),this.applyMatrix4(Qn),this}rotateX(t){return Qn.makeRotationX(t),this.applyMatrix4(Qn),this}rotateY(t){return Qn.makeRotationY(t),this.applyMatrix4(Qn),this}rotateZ(t){return Qn.makeRotationZ(t),this.applyMatrix4(Qn),this}translate(t,e,n){return Qn.makeTranslation(t,e,n),this.applyMatrix4(Qn),this}scale(t,e,n){return Qn.makeScale(t,e,n),this.applyMatrix4(Qn),this}lookAt(t){return sl.lookAt(t),sl.updateMatrix(),this.applyMatrix4(sl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(qs).negate(),this.translate(qs.x,qs.y,qs.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const n=[];for(let s=0,r=t.length;s<r;s++){const a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Ne(n,3))}else{const n=Math.min(t.length,e.count);for(let s=0;s<n;s++){const r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ds);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new L(-1/0,-1/0,-1/0),new L(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){const r=e[n];$n.setFromBufferAttribute(r),this.morphTargetsRelative?(gn.addVectors(this.boundingBox.min,$n.min),this.boundingBox.expandByPoint(gn),gn.addVectors(this.boundingBox.max,$n.max),this.boundingBox.expandByPoint(gn)):(this.boundingBox.expandByPoint($n.min),this.boundingBox.expandByPoint($n.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ls);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new L,1/0);return}if(t){const n=this.boundingSphere.center;if($n.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){const o=e[r];Or.setFromBufferAttribute(o),this.morphTargetsRelative?(gn.addVectors($n.min,Or.min),$n.expandByPoint(gn),gn.addVectors($n.max,Or.max),$n.expandByPoint(gn)):($n.expandByPoint(Or.min),$n.expandByPoint(Or.max))}$n.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)gn.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(gn));if(e)for(let r=0,a=e.length;r<a;r++){const o=e[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)gn.fromBufferAttribute(o,c),l&&(qs.fromBufferAttribute(t,c),gn.add(qs)),s=Math.max(s,n.distanceToSquared(gn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Fn(new Float32Array(4*n.count),4));const a=this.getAttribute("tangent"),o=[],l=[];for(let k=0;k<n.count;k++)o[k]=new L,l[k]=new L;const c=new L,h=new L,d=new L,u=new Pt,f=new Pt,g=new Pt,y=new L,m=new L;function p(k,x,M){c.fromBufferAttribute(n,k),h.fromBufferAttribute(n,x),d.fromBufferAttribute(n,M),u.fromBufferAttribute(r,k),f.fromBufferAttribute(r,x),g.fromBufferAttribute(r,M),h.sub(c),d.sub(c),f.sub(u),g.sub(u);const P=1/(f.x*g.y-g.x*f.y);isFinite(P)&&(y.copy(h).multiplyScalar(g.y).addScaledVector(d,-f.y).multiplyScalar(P),m.copy(d).multiplyScalar(f.x).addScaledVector(h,-g.x).multiplyScalar(P),o[k].add(y),o[x].add(y),o[M].add(y),l[k].add(m),l[x].add(m),l[M].add(m))}let b=this.groups;b.length===0&&(b=[{start:0,count:t.count}]);for(let k=0,x=b.length;k<x;++k){const M=b[k],P=M.start,R=M.count;for(let I=P,U=P+R;I<U;I+=3)p(t.getX(I+0),t.getX(I+1),t.getX(I+2))}const _=new L,v=new L,S=new L,w=new L;function E(k){S.fromBufferAttribute(s,k),w.copy(S);const x=o[k];_.copy(x),_.sub(S.multiplyScalar(S.dot(x))).normalize(),v.crossVectors(w,x);const P=v.dot(l[k])<0?-1:1;a.setXYZW(k,_.x,_.y,_.z,P)}for(let k=0,x=b.length;k<x;++k){const M=b[k],P=M.start,R=M.count;for(let I=P,U=P+R;I<U;I+=3)E(t.getX(I+0)),E(t.getX(I+1)),E(t.getX(I+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Fn(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let u=0,f=n.count;u<f;u++)n.setXYZ(u,0,0,0);const s=new L,r=new L,a=new L,o=new L,l=new L,c=new L,h=new L,d=new L;if(t)for(let u=0,f=t.count;u<f;u+=3){const g=t.getX(u+0),y=t.getX(u+1),m=t.getX(u+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,y),a.fromBufferAttribute(e,m),h.subVectors(a,r),d.subVectors(s,r),h.cross(d),o.fromBufferAttribute(n,g),l.fromBufferAttribute(n,y),c.fromBufferAttribute(n,m),o.add(h),l.add(h),c.add(h),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(y,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let u=0,f=e.count;u<f;u+=3)s.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),a.fromBufferAttribute(e,u+2),h.subVectors(a,r),d.subVectors(s,r),h.cross(d),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)gn.fromBufferAttribute(t,e),gn.normalize(),t.setXYZ(e,gn.x,gn.y,gn.z)}toNonIndexed(){function t(o,l){const c=o.array,h=o.itemSize,d=o.normalized,u=new c.constructor(l.length*h);let f=0,g=0;for(let y=0,m=l.length;y<m;y++){o.isInterleavedBufferAttribute?f=l[y]*o.data.stride+o.offset:f=l[y]*h;for(let p=0;p<h;p++)u[g++]=c[f++]}return new Fn(u,h,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new fn,n=this.index.array,s=this.attributes;for(const o in s){const l=s[o],c=t(l,n);e.setAttribute(o,c)}const r=this.morphAttributes;for(const o in r){const l=[],c=r[o];for(let h=0,d=c.length;h<d;h++){const u=c[h],f=t(u,n);l.push(f)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,l=a.length;o<l;o++){const c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){const t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const l in n){const c=n[l];t.data.attributes[l]=c.toJSON(t.data)}const s={};let r=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],h=[];for(let d=0,u=c.length;d<u;d++){const f=c[d];h.push(f.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(t.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone(e));const s=t.attributes;for(const c in s){const h=s[c];this.setAttribute(c,h.clone(e))}const r=t.morphAttributes;for(const c in r){const h=[],d=r[c];for(let u=0,f=d.length;u<f;u++)h.push(d[u].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;const a=t.groups;for(let c=0,h=a.length;c<h;c++){const d=a[c];this.addGroup(d.start,d.count,d.materialIndex)}const o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());const l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Hh=new Le,gs=new Co,wa=new Ls,Vh=new L,Ta=new L,Ea=new L,Aa=new L,rl=new L,Ra=new L,Wh=new L,Ca=new L;class B extends Ke{constructor(t=new fn,e=new ti){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){const n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(s,t);const o=this.morphTargetInfluences;if(r&&o){Ra.set(0,0,0);for(let l=0,c=r.length;l<c;l++){const h=o[l],d=r[l];h!==0&&(rl.fromBufferAttribute(d,t),a?Ra.addScaledVector(rl,h):Ra.addScaledVector(rl.sub(e),h))}e.add(Ra)}return e}raycast(t,e){const n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),wa.copy(n.boundingSphere),wa.applyMatrix4(r),gs.copy(t.ray).recast(t.near),!(wa.containsPoint(gs.origin)===!1&&(gs.intersectSphere(wa,Vh)===null||gs.origin.distanceToSquared(Vh)>(t.far-t.near)**2))&&(Hh.copy(r).invert(),gs.copy(t.ray).applyMatrix4(Hh),!(n.boundingBox!==null&&gs.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,gs)))}_computeIntersections(t,e,n){let s;const r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,d=r.attributes.normal,u=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,y=u.length;g<y;g++){const m=u[g],p=a[m.materialIndex],b=Math.max(m.start,f.start),_=Math.min(o.count,Math.min(m.start+m.count,f.start+f.count));for(let v=b,S=_;v<S;v+=3){const w=o.getX(v),E=o.getX(v+1),k=o.getX(v+2);s=ka(this,p,t,n,c,h,d,w,E,k),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{const g=Math.max(0,f.start),y=Math.min(o.count,f.start+f.count);for(let m=g,p=y;m<p;m+=3){const b=o.getX(m),_=o.getX(m+1),v=o.getX(m+2);s=ka(this,a,t,n,c,h,d,b,_,v),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,y=u.length;g<y;g++){const m=u[g],p=a[m.materialIndex],b=Math.max(m.start,f.start),_=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let v=b,S=_;v<S;v+=3){const w=v,E=v+1,k=v+2;s=ka(this,p,t,n,c,h,d,w,E,k),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{const g=Math.max(0,f.start),y=Math.min(l.count,f.start+f.count);for(let m=g,p=y;m<p;m+=3){const b=m,_=m+1,v=m+2;s=ka(this,a,t,n,c,h,d,b,_,v),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}}function y0(i,t,e,n,s,r,a,o){let l;if(t.side===Dn?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,t.side===as,o),l===null)return null;Ca.copy(o),Ca.applyMatrix4(i.matrixWorld);const c=e.ray.origin.distanceTo(Ca);return c<e.near||c>e.far?null:{distance:c,point:Ca.clone(),object:i}}function ka(i,t,e,n,s,r,a,o,l,c){i.getVertexPosition(o,Ta),i.getVertexPosition(l,Ea),i.getVertexPosition(c,Aa);const h=y0(i,t,e,n,Ta,Ea,Aa,Wh);if(h){const d=new L;ii.getBarycoord(Wh,Ta,Ea,Aa,d),s&&(h.uv=ii.getInterpolatedAttribute(s,o,l,c,d,new Pt)),r&&(h.uv1=ii.getInterpolatedAttribute(r,o,l,c,d,new Pt)),a&&(h.normal=ii.getInterpolatedAttribute(a,o,l,c,d,new L),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));const u={a:o,b:l,c,normal:new L,materialIndex:0};ii.getNormal(Ta,Ea,Aa,u.normal),h.face=u,h.barycoord=d}return h}class rt extends fn{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};const o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);const l=[],c=[],h=[],d=[];let u=0,f=0;g("z","y","x",-1,-1,n,e,t,a,r,0),g("z","y","x",1,-1,n,e,-t,a,r,1),g("x","z","y",1,1,t,n,e,s,a,2),g("x","z","y",1,-1,t,n,-e,s,a,3),g("x","y","z",1,-1,t,e,n,s,r,4),g("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new Ne(c,3)),this.setAttribute("normal",new Ne(h,3)),this.setAttribute("uv",new Ne(d,2));function g(y,m,p,b,_,v,S,w,E,k,x){const M=v/E,P=S/k,R=v/2,I=S/2,U=w/2,q=E+1,V=k+1;let X=0,W=0;const it=new L;for(let bt=0;bt<V;bt++){const Z=bt*P-I;for(let pt=0;pt<q;pt++){const Ot=pt*M-R;it[y]=Ot*b,it[m]=Z*_,it[p]=U,c.push(it.x,it.y,it.z),it[y]=0,it[m]=0,it[p]=w>0?1:-1,h.push(it.x,it.y,it.z),d.push(pt/E),d.push(1-bt/k),X+=1}}for(let bt=0;bt<k;bt++)for(let Z=0;Z<E;Z++){const pt=u+Z+q*bt,Ot=u+Z+q*(bt+1),K=u+(Z+1)+q*(bt+1),Q=u+(Z+1)+q*bt;l.push(pt,Ot,Q),l.push(Ot,K,Q),W+=6}o.addGroup(f,W,x),f+=W,u+=X}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new rt(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function Mr(i){const t={};for(const e in i){t[e]={};for(const n in i[e]){const s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function An(i){const t={};for(let e=0;e<i.length;e++){const n=Mr(i[e]);for(const s in n)t[s]=n[s]}return t}function b0(i){const t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Hu(i){const t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:De.workingColorSpace}const x0={clone:Mr,merge:An};var S0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,M0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Gi extends ls{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=S0,this.fragmentShader=M0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Mr(t.uniforms),this.uniformsGroups=b0(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const s in this.uniforms){const a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}}class Vu extends Ke{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Le,this.projectionMatrix=new Le,this.projectionMatrixInverse=new Le,this.coordinateSystem=Ni}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Qi=new L,$h=new Pt,Xh=new Pt;class kn extends Vu{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=Sr*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(Zr*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Sr*2*Math.atan(Math.tan(Zr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Qi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Qi.x,Qi.y).multiplyScalar(-t/Qi.z),Qi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Qi.x,Qi.y).multiplyScalar(-t/Qi.z)}getViewSize(t,e){return this.getViewBounds(t,$h,Xh),e.subVectors(Xh,$h)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(Zr*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s;const a=this.view;if(this.view!==null&&this.view.enabled){const l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}const o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const Ks=-90,Ys=1;class w0 extends Ke{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new kn(Ks,Ys,t,e);s.layers=this.layers,this.add(s);const r=new kn(Ks,Ys,t,e);r.layers=this.layers,this.add(r);const a=new kn(Ks,Ys,t,e);a.layers=this.layers,this.add(a);const o=new kn(Ks,Ys,t,e);o.layers=this.layers,this.add(o);const l=new kn(Ks,Ys,t,e);l.layers=this.layers,this.add(l);const c=new kn(Ks,Ys,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,l]=e;for(const c of e)this.remove(c);if(t===Ni)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===vo)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[r,a,o,l,c,h]=this.children,d=t.getRenderTarget(),u=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;const y=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,a),t.setRenderTarget(n,2,s),t.render(e,o),t.setRenderTarget(n,3,s),t.render(e,l),t.setRenderTarget(n,4,s),t.render(e,c),n.texture.generateMipmaps=y,t.setRenderTarget(n,5,s),t.render(e,h),t.setRenderTarget(d,u,f),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}}class Wu extends wn{constructor(t,e,n,s,r,a,o,l,c,h){t=t!==void 0?t:[],e=e!==void 0?e:_r,super(t,e,n,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class T0 extends os{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Wu(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:On}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},s=new rt(5,5,5),r=new Gi({name:"CubemapFromEquirect",uniforms:Mr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Dn,blending:ns});r.uniforms.tEquirect.value=e;const a=new B(s,r),o=e.minFilter;return e.minFilter===Cs&&(e.minFilter=On),new w0(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e,n,s){const r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}}class Ae extends Ke{constructor(){super(),this.isGroup=!0,this.type="Group"}}const E0={type:"move"};class al{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ae,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ae,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new L,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new L),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ae,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new L,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new L),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null;const o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(const y of t.hand.values()){const m=e.getJointPose(y,n),p=this._getHandJoint(c,y);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}const h=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],u=h.position.distanceTo(d.position),f=.02,g=.005;c.inputState.pinching&&u>f+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&u<=f-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(E0)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new Ae;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}class Kc{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new Tt(t),this.density=e}clone(){return new Kc(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class A0 extends Ke{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new xi,this.environmentIntensity=1,this.environmentRotation=new xi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class R0{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=uc,this.updateRanges=[],this.version=0,this.uuid=yi()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=yi()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=yi()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const En=new L;class bo{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)En.fromBufferAttribute(this,e),En.applyMatrix4(t),this.setXYZ(e,En.x,En.y,En.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)En.fromBufferAttribute(this,e),En.applyNormalMatrix(t),this.setXYZ(e,En.x,En.y,En.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)En.fromBufferAttribute(this,e),En.transformDirection(t),this.setXYZ(e,En.x,En.y,En.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=di(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Be(n,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=Be(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=Be(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=Be(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=Be(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=di(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=di(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=di(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=di(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=Be(e,this.array),n=Be(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=Be(e,this.array),n=Be(n,this.array),s=Be(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=Be(e,this.array),n=Be(n,this.array),s=Be(s,this.array),r=Be(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new Fn(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new bo(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class $u extends ls{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Tt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}let Zs;const Fr=new L,Js=new L,js=new L,Qs=new Pt,Ur=new Pt,Xu=new Le,Pa=new L,zr=new L,Da=new L,qh=new Pt,ol=new Pt,Kh=new Pt;class C0 extends Ke{constructor(t=new $u){if(super(),this.isSprite=!0,this.type="Sprite",Zs===void 0){Zs=new fn;const e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new R0(e,5);Zs.setIndex([0,1,2,0,2,3]),Zs.setAttribute("position",new bo(n,3,0,!1)),Zs.setAttribute("uv",new bo(n,2,3,!1))}this.geometry=Zs,this.material=t,this.center=new Pt(.5,.5)}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Js.setFromMatrixScale(this.matrixWorld),Xu.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),js.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Js.multiplyScalar(-js.z);const n=this.material.rotation;let s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));const a=this.center;La(Pa.set(-.5,-.5,0),js,a,Js,s,r),La(zr.set(.5,-.5,0),js,a,Js,s,r),La(Da.set(.5,.5,0),js,a,Js,s,r),qh.set(0,0),ol.set(1,0),Kh.set(1,1);let o=t.ray.intersectTriangle(Pa,zr,Da,!1,Fr);if(o===null&&(La(zr.set(-.5,.5,0),js,a,Js,s,r),ol.set(0,1),o=t.ray.intersectTriangle(Pa,Da,zr,!1,Fr),o===null))return;const l=t.ray.origin.distanceTo(Fr);l<t.near||l>t.far||e.push({distance:l,point:Fr.clone(),uv:ii.getInterpolation(Fr,Pa,zr,Da,qh,ol,Kh,new Pt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}}function La(i,t,e,n,s,r){Qs.subVectors(i,e).addScalar(.5).multiply(n),s!==void 0?(Ur.x=r*Qs.x-s*Qs.y,Ur.y=s*Qs.x+r*Qs.y):Ur.copy(Qs),i.copy(t),i.x+=Ur.x,i.y+=Ur.y,i.applyMatrix4(Xu)}class k0 extends wn{constructor(t=null,e=1,n=1,s,r,a,o,l,c=Yn,h=Yn,d,u){super(null,a,o,l,c,h,s,r,d,u),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Yh extends Fn{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const tr=new Le,Zh=new Le,Ia=[],Jh=new Ds,P0=new Le,Gr=new B,Hr=new Ls;class ci extends B{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Yh(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,P0)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Ds),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,tr),Jh.copy(t.boundingBox).applyMatrix4(tr),this.boundingBox.union(Jh)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Ls),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,tr),Hr.copy(t.boundingSphere).applyMatrix4(tr),this.boundingSphere.union(Hr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=t*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(t,e){const n=this.matrixWorld,s=this.count;if(Gr.geometry=this.geometry,Gr.material=this.material,Gr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Hr.copy(this.boundingSphere),Hr.applyMatrix4(n),t.ray.intersectsSphere(Hr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,tr),Zh.multiplyMatrices(n,tr),Gr.matrixWorld=Zh,Gr.raycast(t,Ia);for(let a=0,o=Ia.length;a<o;a++){const l=Ia[a];l.instanceId=r,l.object=this,e.push(l)}Ia.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new Yh(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){const n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new k0(new Float32Array(s*this.count),s,this.count,Gc,vi));const r=this.morphTexture.source.data.data;let a=0;for(let c=0;c<n.length;c++)a+=n[c];const o=this.geometry.morphTargetsRelative?1:1-a,l=s*t;r[l]=o,r.set(n,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const ll=new L,D0=new L,L0=new he;class ws{constructor(t=new L(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const s=ll.subVectors(n,e).cross(D0.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const n=t.delta(ll),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||L0.getNormalMatrix(t),s=this.coplanarPoint(ll).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const _s=new Ls,Na=new L;class Yc{constructor(t=new ws,e=new ws,n=new ws,s=new ws,r=new ws,a=new ws){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){const o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Ni){const n=this.planes,s=t.elements,r=s[0],a=s[1],o=s[2],l=s[3],c=s[4],h=s[5],d=s[6],u=s[7],f=s[8],g=s[9],y=s[10],m=s[11],p=s[12],b=s[13],_=s[14],v=s[15];if(n[0].setComponents(l-r,u-c,m-f,v-p).normalize(),n[1].setComponents(l+r,u+c,m+f,v+p).normalize(),n[2].setComponents(l+a,u+h,m+g,v+b).normalize(),n[3].setComponents(l-a,u-h,m-g,v-b).normalize(),n[4].setComponents(l-o,u-d,m-y,v-_).normalize(),e===Ni)n[5].setComponents(l+o,u+d,m+y,v+_).normalize();else if(e===vo)n[5].setComponents(o,d,y,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),_s.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),_s.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(_s)}intersectsSprite(t){return _s.center.set(0,0,0),_s.radius=.7071067811865476,_s.applyMatrix4(t.matrixWorld),this.intersectsSphere(_s)}intersectsSphere(t){const e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const s=e[n];if(Na.x=s.normal.x>0?t.max.x:t.min.x,Na.y=s.normal.y>0?t.max.y:t.min.y,Na.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Na)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class qu extends ls{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Tt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}}const xo=new L,So=new L,jh=new Le,Vr=new Co,Ba=new Ls,cl=new L,Qh=new L;class I0 extends Ke{constructor(t=new fn,e=new qu){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[0];for(let s=1,r=e.count;s<r;s++)xo.fromBufferAttribute(e,s-1),So.fromBufferAttribute(e,s),n[s]=n[s-1],n[s]+=xo.distanceTo(So);t.setAttribute("lineDistance",new Ne(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){const n=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ba.copy(n.boundingSphere),Ba.applyMatrix4(s),Ba.radius+=r,t.ray.intersectsSphere(Ba)===!1)return;jh.copy(s).invert(),Vr.copy(t.ray).applyMatrix4(jh);const o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=this.isLineSegments?2:1,h=n.index,u=n.attributes.position;if(h!==null){const f=Math.max(0,a.start),g=Math.min(h.count,a.start+a.count);for(let y=f,m=g-1;y<m;y+=c){const p=h.getX(y),b=h.getX(y+1),_=Oa(this,t,Vr,l,p,b,y);_&&e.push(_)}if(this.isLineLoop){const y=h.getX(g-1),m=h.getX(f),p=Oa(this,t,Vr,l,y,m,g-1);p&&e.push(p)}}else{const f=Math.max(0,a.start),g=Math.min(u.count,a.start+a.count);for(let y=f,m=g-1;y<m;y+=c){const p=Oa(this,t,Vr,l,y,y+1,y);p&&e.push(p)}if(this.isLineLoop){const y=Oa(this,t,Vr,l,g-1,f,g-1);y&&e.push(y)}}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}}function Oa(i,t,e,n,s,r,a){const o=i.geometry.attributes.position;if(xo.fromBufferAttribute(o,s),So.fromBufferAttribute(o,r),e.distanceSqToSegment(xo,So,cl,Qh)>n)return;cl.applyMatrix4(i.matrixWorld);const c=t.ray.origin.distanceTo(cl);if(!(c<t.near||c>t.far))return{distance:c,point:Qh.clone().applyMatrix4(i.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:i}}const td=new L,ed=new L;class N0 extends I0{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[];for(let s=0,r=e.count;s<r;s+=2)td.fromBufferAttribute(e,s),ed.fromBufferAttribute(e,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+td.distanceTo(ed);t.setAttribute("lineDistance",new Ne(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class Ku extends ls{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Tt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const nd=new Le,fc=new Co,Fa=new Ls,Ua=new L;class B0 extends Ke{constructor(t=new fn,e=new Ku){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){const n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Fa.copy(n.boundingSphere),Fa.applyMatrix4(s),Fa.radius+=r,t.ray.intersectsSphere(Fa)===!1)return;nd.copy(s).invert(),fc.copy(t.ray).applyMatrix4(nd);const o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=n.index,d=n.attributes.position;if(c!==null){const u=Math.max(0,a.start),f=Math.min(c.count,a.start+a.count);for(let g=u,y=f;g<y;g++){const m=c.getX(g);Ua.fromBufferAttribute(d,m),id(Ua,m,l,s,t,e,this)}}else{const u=Math.max(0,a.start),f=Math.min(d.count,a.start+a.count);for(let g=u,y=f;g<y;g++)Ua.fromBufferAttribute(d,g),id(Ua,g,l,s,t,e,this)}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}}function id(i,t,e,n,s,r,a){const o=fc.distanceSqToPoint(i);if(o<e){const l=new L;fc.closestPointToPoint(i,l),l.applyMatrix4(n);const c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}class me extends wn{constructor(t,e,n,s,r,a,o,l,c){super(t,e,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Yu extends wn{constructor(t,e,n,s,r,a,o,l,c,h=dr){if(h!==dr&&h!==br)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===dr&&(n=ks),n===void 0&&h===br&&(n=yr),super(null,s,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=o!==void 0?o:Yn,this.minFilter=l!==void 0?l:Yn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Xc(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}class Mi{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(t,e){const n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let n,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){const n=this.getLengths();let s=0;const r=n.length;let a;e?a=e:a=t*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=n[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===a)return s/(r-1);const h=n[s],u=n[s+1]-h,f=(a-h)/u;return(s+f)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);const a=this.getPoint(s),o=this.getPoint(r),l=e||(a.isVector2?new Pt:new L);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){const n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){const n=new L,s=[],r=[],a=[],o=new L,l=new Le;for(let f=0;f<=t;f++){const g=f/t;s[f]=this.getTangentAt(g,new L)}r[0]=new L,a[0]=new L;let c=Number.MAX_VALUE;const h=Math.abs(s[0].x),d=Math.abs(s[0].y),u=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),d<=c&&(c=d,n.set(0,1,0)),u<=c&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let f=1;f<=t;f++){if(r[f]=r[f-1].clone(),a[f]=a[f-1].clone(),o.crossVectors(s[f-1],s[f]),o.length()>Number.EPSILON){o.normalize();const g=Math.acos(pe(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(o,g))}a[f].crossVectors(s[f],r[f])}if(e===!0){let f=Math.acos(pe(r[0].dot(r[t]),-1,1));f/=t,s[0].dot(o.crossVectors(r[0],r[t]))>0&&(f=-f);for(let g=1;g<=t;g++)r[g].applyMatrix4(l.makeRotationAxis(s[g],f*g)),a[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}class Zc extends Mi{constructor(t=0,e=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(t,e=new Pt){const n=e,s=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);const o=this.aStartAngle+t*r;let l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){const h=Math.cos(this.aRotation),d=Math.sin(this.aRotation),u=l-this.aX,f=c-this.aY;l=u*h-f*d+this.aX,c=u*d+f*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class O0 extends Zc{constructor(t,e,n,s,r,a){super(t,e,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}}function Jc(){let i=0,t=0,e=0,n=0;function s(r,a,o,l){i=r,t=o,e=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,d){let u=(a-r)/c-(o-r)/(c+h)+(o-a)/h,f=(o-a)/h-(l-a)/(h+d)+(l-o)/d;u*=h,f*=h,s(a,o,u,f)},calc:function(r){const a=r*r,o=a*r;return i+t*r+e*a+n*o}}}const za=new L,hl=new Jc,dl=new Jc,ul=new Jc;class F0 extends Mi{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new L){const n=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t;let o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=s[(o-1)%r]:(za.subVectors(s[0],s[1]).add(s[0]),c=za);const d=s[o%r],u=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(za.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=za),this.curveType==="centripetal"||this.curveType==="chordal"){const f=this.curveType==="chordal"?.5:.25;let g=Math.pow(c.distanceToSquared(d),f),y=Math.pow(d.distanceToSquared(u),f),m=Math.pow(u.distanceToSquared(h),f);y<1e-4&&(y=1),g<1e-4&&(g=y),m<1e-4&&(m=y),hl.initNonuniformCatmullRom(c.x,d.x,u.x,h.x,g,y,m),dl.initNonuniformCatmullRom(c.y,d.y,u.y,h.y,g,y,m),ul.initNonuniformCatmullRom(c.z,d.z,u.z,h.z,g,y,m)}else this.curveType==="catmullrom"&&(hl.initCatmullRom(c.x,d.x,u.x,h.x,this.tension),dl.initCatmullRom(c.y,d.y,u.y,h.y,this.tension),ul.initCatmullRom(c.z,d.z,u.z,h.z,this.tension));return n.set(hl.calc(l),dl.calc(l),ul.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(new L().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function sd(i,t,e,n,s){const r=(n-t)*.5,a=(s-e)*.5,o=i*i,l=i*o;return(2*e-2*n+r+a)*l+(-3*e+3*n-2*r-a)*o+r*i+e}function U0(i,t){const e=1-i;return e*e*t}function z0(i,t){return 2*(1-i)*i*t}function G0(i,t){return i*i*t}function jr(i,t,e,n){return U0(i,t)+z0(i,e)+G0(i,n)}function H0(i,t){const e=1-i;return e*e*e*t}function V0(i,t){const e=1-i;return 3*e*e*i*t}function W0(i,t){return 3*(1-i)*i*i*t}function $0(i,t){return i*i*i*t}function Qr(i,t,e,n,s){return H0(i,t)+V0(i,e)+W0(i,n)+$0(i,s)}class Zu extends Mi{constructor(t=new Pt,e=new Pt,n=new Pt,s=new Pt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new Pt){const n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Qr(t,s.x,r.x,a.x,o.x),Qr(t,s.y,r.y,a.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class X0 extends Mi{constructor(t=new L,e=new L,n=new L,s=new L){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new L){const n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Qr(t,s.x,r.x,a.x,o.x),Qr(t,s.y,r.y,a.y,o.y),Qr(t,s.z,r.z,a.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class Ju extends Mi{constructor(t=new Pt,e=new Pt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new Pt){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new Pt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class q0 extends Mi{constructor(t=new L,e=new L){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new L){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new L){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class ju extends Mi{constructor(t=new Pt,e=new Pt,n=new Pt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new Pt){const n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(jr(t,s.x,r.x,a.x),jr(t,s.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class K0 extends Mi{constructor(t=new L,e=new L,n=new L){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new L){const n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(jr(t,s.x,r.x,a.x),jr(t,s.y,r.y,a.y),jr(t,s.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Qu extends Mi{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new Pt){const n=e,s=this.points,r=(s.length-1)*t,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],h=s[a>s.length-2?s.length-1:a+1],d=s[a>s.length-3?s.length-1:a+2];return n.set(sd(o,l.x,c.x,h.x,d.x),sd(o,l.y,c.y,h.y,d.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(new Pt().fromArray(s))}return this}}var rd=Object.freeze({__proto__:null,ArcCurve:O0,CatmullRomCurve3:F0,CubicBezierCurve:Zu,CubicBezierCurve3:X0,EllipseCurve:Zc,LineCurve:Ju,LineCurve3:q0,QuadraticBezierCurve:ju,QuadraticBezierCurve3:K0,SplineCurve:Qu});class Y0 extends Mi{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){const t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){const n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new rd[n](e,t))}return this}getPoint(t,e){const n=t*this.getLength(),s=this.getCurveLengths();let r=0;for(;r<s.length;){if(s[r]>=n){const a=s[r]-n,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,e)}r++}return null}getLength(){const t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const t=[];let e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){const e=[];let n;for(let s=0,r=this.curves;s<r.length;s++){const a=r[s],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,l=a.getPoints(o);for(let c=0;c<l.length;c++){const h=l[c];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){const t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){const s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const s=t.curves[e];this.curves.push(new rd[s.type]().fromJSON(s))}return this}}class ad extends Y0{constructor(t){super(),this.type="Path",this.currentPoint=new Pt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){const n=new Ju(this.currentPoint.clone(),new Pt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){const r=new ju(this.currentPoint.clone(),new Pt(t,e),new Pt(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,a){const o=new Zu(this.currentPoint.clone(),new Pt(t,e),new Pt(n,s),new Pt(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(t){const e=[this.currentPoint.clone()].concat(t),n=new Qu(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,a){const o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+o,e+l,n,s,r,a),this}absarc(t,e,n,s,r,a){return this.absellipse(t,e,n,n,s,r,a),this}ellipse(t,e,n,s,r,a,o,l){const c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,n,s,r,a,o,l),this}absellipse(t,e,n,s,r,a,o,l){const c=new Zc(t,e,n,s,r,a,o,l);if(this.curves.length>0){const d=c.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(c);const h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){const t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}}class Mo extends fn{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);const r=[],a=[],o=[],l=[],c=new L,h=new Pt;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let d=0,u=3;d<=e;d++,u+=3){const f=n+d/e*s;c.x=t*Math.cos(f),c.y=t*Math.sin(f),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[u]/t+1)/2,h.y=(a[u+1]/t+1)/2,l.push(h.x,h.y)}for(let d=1;d<=e;d++)r.push(d,d+1,0);this.setIndex(r),this.setAttribute("position",new Ne(a,3)),this.setAttribute("normal",new Ne(o,3)),this.setAttribute("uv",new Ne(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Mo(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class Re extends fn{constructor(t=1,e=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};const c=this;s=Math.floor(s),r=Math.floor(r);const h=[],d=[],u=[],f=[];let g=0;const y=[],m=n/2;let p=0;b(),a===!1&&(t>0&&_(!0),e>0&&_(!1)),this.setIndex(h),this.setAttribute("position",new Ne(d,3)),this.setAttribute("normal",new Ne(u,3)),this.setAttribute("uv",new Ne(f,2));function b(){const v=new L,S=new L;let w=0;const E=(e-t)/n;for(let k=0;k<=r;k++){const x=[],M=k/r,P=M*(e-t)+t;for(let R=0;R<=s;R++){const I=R/s,U=I*l+o,q=Math.sin(U),V=Math.cos(U);S.x=P*q,S.y=-M*n+m,S.z=P*V,d.push(S.x,S.y,S.z),v.set(q,E,V).normalize(),u.push(v.x,v.y,v.z),f.push(I,1-M),x.push(g++)}y.push(x)}for(let k=0;k<s;k++)for(let x=0;x<r;x++){const M=y[x][k],P=y[x+1][k],R=y[x+1][k+1],I=y[x][k+1];(t>0||x!==0)&&(h.push(M,P,I),w+=3),(e>0||x!==r-1)&&(h.push(P,R,I),w+=3)}c.addGroup(p,w,0),p+=w}function _(v){const S=g,w=new Pt,E=new L;let k=0;const x=v===!0?t:e,M=v===!0?1:-1;for(let R=1;R<=s;R++)d.push(0,m*M,0),u.push(0,M,0),f.push(.5,.5),g++;const P=g;for(let R=0;R<=s;R++){const U=R/s*l+o,q=Math.cos(U),V=Math.sin(U);E.x=x*V,E.y=m*M,E.z=x*q,d.push(E.x,E.y,E.z),u.push(0,M,0),w.x=q*.5+.5,w.y=V*.5*M+.5,f.push(w.x,w.y),g++}for(let R=0;R<s;R++){const I=S+R,U=P+R;v===!0?h.push(U,U+1,I):h.push(U+1,U,I),k+=3}c.addGroup(p,k,v===!0?1:2),p+=k}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Re(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class mi extends Re{constructor(t=1,e=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new mi(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class jc extends fn{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};const r=[],a=[];o(s),c(n),h(),this.setAttribute("position",new Ne(r,3)),this.setAttribute("normal",new Ne(r.slice(),3)),this.setAttribute("uv",new Ne(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(b){const _=new L,v=new L,S=new L;for(let w=0;w<e.length;w+=3)f(e[w+0],_),f(e[w+1],v),f(e[w+2],S),l(_,v,S,b)}function l(b,_,v,S){const w=S+1,E=[];for(let k=0;k<=w;k++){E[k]=[];const x=b.clone().lerp(v,k/w),M=_.clone().lerp(v,k/w),P=w-k;for(let R=0;R<=P;R++)R===0&&k===w?E[k][R]=x:E[k][R]=x.clone().lerp(M,R/P)}for(let k=0;k<w;k++)for(let x=0;x<2*(w-k)-1;x++){const M=Math.floor(x/2);x%2===0?(u(E[k][M+1]),u(E[k+1][M]),u(E[k][M])):(u(E[k][M+1]),u(E[k+1][M+1]),u(E[k+1][M]))}}function c(b){const _=new L;for(let v=0;v<r.length;v+=3)_.x=r[v+0],_.y=r[v+1],_.z=r[v+2],_.normalize().multiplyScalar(b),r[v+0]=_.x,r[v+1]=_.y,r[v+2]=_.z}function h(){const b=new L;for(let _=0;_<r.length;_+=3){b.x=r[_+0],b.y=r[_+1],b.z=r[_+2];const v=m(b)/2/Math.PI+.5,S=p(b)/Math.PI+.5;a.push(v,1-S)}g(),d()}function d(){for(let b=0;b<a.length;b+=6){const _=a[b+0],v=a[b+2],S=a[b+4],w=Math.max(_,v,S),E=Math.min(_,v,S);w>.9&&E<.1&&(_<.2&&(a[b+0]+=1),v<.2&&(a[b+2]+=1),S<.2&&(a[b+4]+=1))}}function u(b){r.push(b.x,b.y,b.z)}function f(b,_){const v=b*3;_.x=t[v+0],_.y=t[v+1],_.z=t[v+2]}function g(){const b=new L,_=new L,v=new L,S=new L,w=new Pt,E=new Pt,k=new Pt;for(let x=0,M=0;x<r.length;x+=9,M+=6){b.set(r[x+0],r[x+1],r[x+2]),_.set(r[x+3],r[x+4],r[x+5]),v.set(r[x+6],r[x+7],r[x+8]),w.set(a[M+0],a[M+1]),E.set(a[M+2],a[M+3]),k.set(a[M+4],a[M+5]),S.copy(b).add(_).add(v).divideScalar(3);const P=m(S);y(w,M+0,b,P),y(E,M+2,_,P),y(k,M+4,v,P)}}function y(b,_,v,S){S<0&&b.x===1&&(a[_]=b.x-1),v.x===0&&v.z===0&&(a[_]=S/2/Math.PI+.5)}function m(b){return Math.atan2(b.z,-b.x)}function p(b){return Math.atan2(-b.y,Math.sqrt(b.x*b.x+b.z*b.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new jc(t.vertices,t.indices,t.radius,t.details)}}class Qc extends jc{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,s=1/n,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-n,0,-s,n,0,s,-n,0,s,n,-s,-n,0,-s,n,0,s,-n,0,s,n,0,-n,0,-s,n,0,-s,-n,0,s,n,0,s],a=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,a,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new Qc(t.radius,t.detail)}}class tf extends ad{constructor(t){super(t),this.uuid=yi(),this.type="Shape",this.holes=[]}getPointsHoles(t){const e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){const s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const s=t.holes[e];this.holes.push(new ad().fromJSON(s))}return this}}class Z0{static triangulate(t,e,n=2){const s=e&&e.length,r=s?e[0]*n:t.length;let a=ef(t,0,r,n,!0);const o=[];if(!a||a.next===a.prev)return o;let l,c,h,d,u,f,g;if(s&&(a=em(t,e,a,n)),t.length>80*n){l=h=t[0],c=d=t[1];for(let y=n;y<r;y+=n)u=t[y],f=t[y+1],u<l&&(l=u),f<c&&(c=f),u>h&&(h=u),f>d&&(d=f);g=Math.max(h-l,d-c),g=g!==0?32767/g:0}return ra(a,o,n,l,c,g,0),o}}function ef(i,t,e,n,s){let r,a;if(s===um(i,t,e,n)>0)for(r=t;r<e;r+=n)a=od(r,i[r],i[r+1],a);else for(r=e-n;r>=t;r-=n)a=od(r,i[r],i[r+1],a);return a&&ko(a,a.next)&&(oa(a),a=a.next),a}function Ps(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(ko(e,e.next)||tn(e.prev,e,e.next)===0)){if(oa(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function ra(i,t,e,n,s,r,a){if(!i)return;!a&&r&&am(i,n,s,r);let o=i,l,c;for(;i.prev!==i.next;){if(l=i.prev,c=i.next,r?j0(i,n,s,r):J0(i)){t.push(l.i/e|0),t.push(i.i/e|0),t.push(c.i/e|0),oa(i),i=c.next,o=c.next;continue}if(i=c,i===o){a?a===1?(i=Q0(Ps(i),t,e),ra(i,t,e,n,s,r,2)):a===2&&tm(i,t,e,n,s,r):ra(Ps(i),t,e,n,s,r,1);break}}}function J0(i){const t=i.prev,e=i,n=i.next;if(tn(t,e,n)>=0)return!1;const s=t.x,r=e.x,a=n.x,o=t.y,l=e.y,c=n.y,h=s<r?s<a?s:a:r<a?r:a,d=o<l?o<c?o:c:l<c?l:c,u=s>r?s>a?s:a:r>a?r:a,f=o>l?o>c?o:c:l>c?l:c;let g=n.next;for(;g!==t;){if(g.x>=h&&g.x<=u&&g.y>=d&&g.y<=f&&lr(s,o,r,l,a,c,g.x,g.y)&&tn(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function j0(i,t,e,n){const s=i.prev,r=i,a=i.next;if(tn(s,r,a)>=0)return!1;const o=s.x,l=r.x,c=a.x,h=s.y,d=r.y,u=a.y,f=o<l?o<c?o:c:l<c?l:c,g=h<d?h<u?h:u:d<u?d:u,y=o>l?o>c?o:c:l>c?l:c,m=h>d?h>u?h:u:d>u?d:u,p=pc(f,g,t,e,n),b=pc(y,m,t,e,n);let _=i.prevZ,v=i.nextZ;for(;_&&_.z>=p&&v&&v.z<=b;){if(_.x>=f&&_.x<=y&&_.y>=g&&_.y<=m&&_!==s&&_!==a&&lr(o,h,l,d,c,u,_.x,_.y)&&tn(_.prev,_,_.next)>=0||(_=_.prevZ,v.x>=f&&v.x<=y&&v.y>=g&&v.y<=m&&v!==s&&v!==a&&lr(o,h,l,d,c,u,v.x,v.y)&&tn(v.prev,v,v.next)>=0))return!1;v=v.nextZ}for(;_&&_.z>=p;){if(_.x>=f&&_.x<=y&&_.y>=g&&_.y<=m&&_!==s&&_!==a&&lr(o,h,l,d,c,u,_.x,_.y)&&tn(_.prev,_,_.next)>=0)return!1;_=_.prevZ}for(;v&&v.z<=b;){if(v.x>=f&&v.x<=y&&v.y>=g&&v.y<=m&&v!==s&&v!==a&&lr(o,h,l,d,c,u,v.x,v.y)&&tn(v.prev,v,v.next)>=0)return!1;v=v.nextZ}return!0}function Q0(i,t,e){let n=i;do{const s=n.prev,r=n.next.next;!ko(s,r)&&nf(s,n,n.next,r)&&aa(s,r)&&aa(r,s)&&(t.push(s.i/e|0),t.push(n.i/e|0),t.push(r.i/e|0),oa(n),oa(n.next),n=i=r),n=n.next}while(n!==i);return Ps(n)}function tm(i,t,e,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&cm(a,o)){let l=sf(a,o);a=Ps(a,a.next),l=Ps(l,l.next),ra(a,t,e,n,s,r,0),ra(l,t,e,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function em(i,t,e,n){const s=[];let r,a,o,l,c;for(r=0,a=t.length;r<a;r++)o=t[r]*n,l=r<a-1?t[r+1]*n:i.length,c=ef(i,o,l,n,!1),c===c.next&&(c.steiner=!0),s.push(lm(c));for(s.sort(nm),r=0;r<s.length;r++)e=im(s[r],e);return e}function nm(i,t){return i.x-t.x}function im(i,t){const e=sm(i,t);if(!e)return t;const n=sf(e,i);return Ps(n,n.next),Ps(e,e.next)}function sm(i,t){let e=t,n=-1/0,s;const r=i.x,a=i.y;do{if(a<=e.y&&a>=e.next.y&&e.next.y!==e.y){const u=e.x+(a-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(u<=r&&u>n&&(n=u,s=e.x<e.next.x?e:e.next,u===r))return s}e=e.next}while(e!==t);if(!s)return null;const o=s,l=s.x,c=s.y;let h=1/0,d;e=s;do r>=e.x&&e.x>=l&&r!==e.x&&lr(a<c?r:n,a,l,c,a<c?n:r,a,e.x,e.y)&&(d=Math.abs(a-e.y)/(r-e.x),aa(e,i)&&(d<h||d===h&&(e.x>s.x||e.x===s.x&&rm(s,e)))&&(s=e,h=d)),e=e.next;while(e!==o);return s}function rm(i,t){return tn(i.prev,i,t.prev)<0&&tn(t.next,i,i.next)<0}function am(i,t,e,n){let s=i;do s.z===0&&(s.z=pc(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,om(s)}function om(i){let t,e,n,s,r,a,o,l,c=1;do{for(e=i,i=null,r=null,a=0;e;){for(a++,n=e,o=0,t=0;t<c&&(o++,n=n.nextZ,!!n);t++);for(l=c;o>0||l>0&&n;)o!==0&&(l===0||!n||e.z<=n.z)?(s=e,e=e.nextZ,o--):(s=n,n=n.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;e=n}r.nextZ=null,c*=2}while(a>1);return i}function pc(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function lm(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function lr(i,t,e,n,s,r,a,o){return(s-a)*(t-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(e-a)*(t-o)&&(e-a)*(r-o)>=(s-a)*(n-o)}function cm(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!hm(i,t)&&(aa(i,t)&&aa(t,i)&&dm(i,t)&&(tn(i.prev,i,t.prev)||tn(i,t.prev,t))||ko(i,t)&&tn(i.prev,i,i.next)>0&&tn(t.prev,t,t.next)>0)}function tn(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function ko(i,t){return i.x===t.x&&i.y===t.y}function nf(i,t,e,n){const s=Ha(tn(i,t,e)),r=Ha(tn(i,t,n)),a=Ha(tn(e,n,i)),o=Ha(tn(e,n,t));return!!(s!==r&&a!==o||s===0&&Ga(i,e,t)||r===0&&Ga(i,n,t)||a===0&&Ga(e,i,n)||o===0&&Ga(e,t,n))}function Ga(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function Ha(i){return i>0?1:i<0?-1:0}function hm(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&nf(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function aa(i,t){return tn(i.prev,i,i.next)<0?tn(i,t,i.next)>=0&&tn(i,i.prev,t)>=0:tn(i,t,i.prev)<0||tn(i,i.next,t)<0}function dm(i,t){let e=i,n=!1;const s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function sf(i,t){const e=new mc(i.i,i.x,i.y),n=new mc(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function od(i,t,e,n){const s=new mc(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function oa(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function mc(i,t,e){this.i=i,this.x=t,this.y=e,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function um(i,t,e,n){let s=0;for(let r=t,a=e-n;r<e;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}class ta{static area(t){const e=t.length;let n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return ta.area(t)<0}static triangulateShape(t,e){const n=[],s=[],r=[];ld(t),cd(n,t);let a=t.length;e.forEach(ld);for(let l=0;l<e.length;l++)s.push(a),a+=e[l].length,cd(n,e[l]);const o=Z0.triangulate(n,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}}function ld(i){const t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function cd(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}class Rn extends fn{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};const r=t/2,a=e/2,o=Math.floor(n),l=Math.floor(s),c=o+1,h=l+1,d=t/o,u=e/l,f=[],g=[],y=[],m=[];for(let p=0;p<h;p++){const b=p*u-a;for(let _=0;_<c;_++){const v=_*d-r;g.push(v,-b,0),y.push(0,0,1),m.push(_/o),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let b=0;b<o;b++){const _=b+c*p,v=b+c*(p+1),S=b+1+c*(p+1),w=b+1+c*p;f.push(_,v,w),f.push(v,S,w)}this.setIndex(f),this.setAttribute("position",new Ne(g,3)),this.setAttribute("normal",new Ne(y,3)),this.setAttribute("uv",new Ne(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Rn(t.width,t.height,t.widthSegments,t.heightSegments)}}class th extends fn{constructor(t=new tf([new Pt(0,.5),new Pt(-.5,-.5),new Pt(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};const n=[],s=[],r=[],a=[];let o=0,l=0;if(Array.isArray(t)===!1)c(t);else for(let h=0;h<t.length;h++)c(t[h]),this.addGroup(o,l,h),o+=l,l=0;this.setIndex(n),this.setAttribute("position",new Ne(s,3)),this.setAttribute("normal",new Ne(r,3)),this.setAttribute("uv",new Ne(a,2));function c(h){const d=s.length/3,u=h.extractPoints(e);let f=u.shape;const g=u.holes;ta.isClockWise(f)===!1&&(f=f.reverse());for(let m=0,p=g.length;m<p;m++){const b=g[m];ta.isClockWise(b)===!0&&(g[m]=b.reverse())}const y=ta.triangulateShape(f,g);for(let m=0,p=g.length;m<p;m++){const b=g[m];f=f.concat(b)}for(let m=0,p=f.length;m<p;m++){const b=f[m];s.push(b.x,b.y,0),r.push(0,0,1),a.push(b.x,b.y)}for(let m=0,p=y.length;m<p;m++){const b=y[m],_=b[0]+d,v=b[1]+d,S=b[2]+d;n.push(_,v,S),l+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes;return fm(e,t)}static fromJSON(t,e){const n=[];for(let s=0,r=t.shapes.length;s<r;s++){const a=e[t.shapes[s]];n.push(a)}return new th(n,t.curveSegments)}}function fm(i,t){if(t.shapes=[],Array.isArray(i))for(let e=0,n=i.length;e<n;e++){const s=i[e];t.shapes.push(s.uuid)}else t.shapes.push(i.uuid);return t}class qn extends fn{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));const l=Math.min(a+o,Math.PI);let c=0;const h=[],d=new L,u=new L,f=[],g=[],y=[],m=[];for(let p=0;p<=n;p++){const b=[],_=p/n;let v=0;p===0&&a===0?v=.5/e:p===n&&l===Math.PI&&(v=-.5/e);for(let S=0;S<=e;S++){const w=S/e;d.x=-t*Math.cos(s+w*r)*Math.sin(a+_*o),d.y=t*Math.cos(a+_*o),d.z=t*Math.sin(s+w*r)*Math.sin(a+_*o),g.push(d.x,d.y,d.z),u.copy(d).normalize(),y.push(u.x,u.y,u.z),m.push(w+v,1-_),b.push(c++)}h.push(b)}for(let p=0;p<n;p++)for(let b=0;b<e;b++){const _=h[p][b+1],v=h[p][b],S=h[p+1][b],w=h[p+1][b+1];(p!==0||a>0)&&f.push(_,v,w),(p!==n-1||l<Math.PI)&&f.push(v,S,w)}this.setIndex(f),this.setAttribute("position",new Ne(g,3)),this.setAttribute("normal",new Ne(y,3)),this.setAttribute("uv",new Ne(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new qn(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class wo extends fn{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);const a=[],o=[],l=[],c=[],h=new L,d=new L,u=new L;for(let f=0;f<=n;f++)for(let g=0;g<=s;g++){const y=g/s*r,m=f/n*Math.PI*2;d.x=(t+e*Math.cos(m))*Math.cos(y),d.y=(t+e*Math.cos(m))*Math.sin(y),d.z=e*Math.sin(m),o.push(d.x,d.y,d.z),h.x=t*Math.cos(y),h.y=t*Math.sin(y),u.subVectors(d,h).normalize(),l.push(u.x,u.y,u.z),c.push(g/s),c.push(f/n)}for(let f=1;f<=n;f++)for(let g=1;g<=s;g++){const y=(s+1)*f+g-1,m=(s+1)*(f-1)+g-1,p=(s+1)*(f-1)+g,b=(s+1)*f+g;a.push(y,m,b),a.push(m,p,b)}this.setIndex(a),this.setAttribute("position",new Ne(o,3)),this.setAttribute("normal",new Ne(l,3)),this.setAttribute("uv",new Ne(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new wo(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}}class st extends ls{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Tt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Tt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Nu,this.normalScale=new Pt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new xi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class Mn extends st{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Pt(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return pe(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Tt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Tt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Tt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessRange=[...t.iridescenceThicknessRange],this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}}class pm extends ls{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Ap,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class mm extends ls{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}class da extends Ke{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Tt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class gm extends da{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ke.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Tt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const fl=new Le,hd=new L,dd=new L;class eh{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Pt(512,512),this.map=null,this.mapPass=null,this.matrix=new Le,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Yc,this._frameExtents=new Pt(1,1),this._viewportCount=1,this._viewports=[new Ue(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,n=this.matrix;hd.setFromMatrixPosition(t.matrixWorld),e.position.copy(hd),dd.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(dd),e.updateMatrixWorld(),fl.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(fl),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(fl)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}class _m extends eh{constructor(){super(new kn(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(t){const e=this.camera,n=Sr*2*t.angle*this.focus,s=this.mapSize.width/this.mapSize.height,r=t.distance||e.far;(n!==e.fov||s!==e.aspect||r!==e.far)&&(e.fov=n,e.aspect=s,e.far=r,e.updateProjectionMatrix()),super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this}}class ud extends da{constructor(t,e,n=0,s=Math.PI/3,r=0,a=2){super(t,e),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Ke.DEFAULT_UP),this.updateMatrix(),this.target=new Ke,this.distance=n,this.angle=s,this.penumbra=r,this.decay=a,this.map=null,this.shadow=new _m}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}const fd=new Le,Wr=new L,pl=new L;class vm extends eh{constructor(){super(new kn(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Pt(4,2),this._viewportCount=6,this._viewports=[new Ue(2,1,1,1),new Ue(0,1,1,1),new Ue(3,1,1,1),new Ue(1,1,1,1),new Ue(3,0,1,1),new Ue(1,0,1,1)],this._cubeDirections=[new L(1,0,0),new L(-1,0,0),new L(0,0,1),new L(0,0,-1),new L(0,1,0),new L(0,-1,0)],this._cubeUps=[new L(0,1,0),new L(0,1,0),new L(0,1,0),new L(0,1,0),new L(0,0,1),new L(0,0,-1)]}updateMatrices(t,e=0){const n=this.camera,s=this.matrix,r=t.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),Wr.setFromMatrixPosition(t.matrixWorld),n.position.copy(Wr),pl.copy(n.position),pl.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(pl),n.updateMatrixWorld(),s.makeTranslation(-Wr.x,-Wr.y,-Wr.z),fd.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(fd)}}class $r extends da{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new vm}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}}class rf extends Vu{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=n-t,a=n+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}class ym extends eh{constructor(){super(new rf(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class pd extends da{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ke.DEFAULT_UP),this.updateMatrix(),this.target=new Ke,this.shadow=new ym}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class bm extends da{constructor(t,e){super(t,e),this.isAmbientLight=!0,this.type="AmbientLight"}}class xm extends kn{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t,this.index=0}}const md=new Le;class Sm{constructor(t,e,n=0,s=1/0){this.ray=new Co(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new qc,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return md.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(md),this}intersectObject(t,e=!0,n=[]){return gc(t,this,n,e),n.sort(gd),n}intersectObjects(t,e=!0,n=[]){for(let s=0,r=t.length;s<r;s++)gc(t[s],this,n,e);return n.sort(gd),n}}function gd(i,t){return i.distance-t.distance}function gc(i,t,e,n){let s=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(s=!1),s===!0&&n===!0){const r=i.children;for(let a=0,o=r.length;a<o;a++)gc(r[a],t,e,!0)}}function _d(i,t,e,n){const s=Mm(n);switch(e){case Cu:return i*t;case Pu:return i*t;case Du:return i*t*2;case Gc:return i*t/s.components*s.byteLength;case Hc:return i*t/s.components*s.byteLength;case Lu:return i*t*2/s.components*s.byteLength;case Vc:return i*t*2/s.components*s.byteLength;case ku:return i*t*3/s.components*s.byteLength;case si:return i*t*4/s.components*s.byteLength;case Wc:return i*t*4/s.components*s.byteLength;case no:case io:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case so:case ro:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Gl:case Vl:return Math.max(i,16)*Math.max(t,8)/4;case zl:case Hl:return Math.max(i,8)*Math.max(t,8)/2;case Wl:case $l:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Xl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case ql:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Kl:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Yl:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Zl:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Jl:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case jl:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Ql:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case tc:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case ec:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case nc:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case ic:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case sc:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case rc:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case ac:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case ao:case oc:case lc:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Iu:case cc:return Math.ceil(i/4)*Math.ceil(t/4)*8;case hc:case dc:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Mm(i){switch(i){case zi:case Eu:return{byteLength:1,components:1};case sa:case Au:case ca:return{byteLength:2,components:1};case Uc:case zc:return{byteLength:2,components:4};case ks:case Fc:case vi:return{byteLength:4,components:1};case Ru:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Oc}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Oc);/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function af(){let i=null,t=!1,e=null,n=null;function s(r,a){e(r,a),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function wm(i){const t=new WeakMap;function e(o,l){const c=o.array,h=o.usage,d=c.byteLength,u=i.createBuffer();i.bindBuffer(l,u),i.bufferData(l,c,h),o.onUploadCallback();let f;if(c instanceof Float32Array)f=i.FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=i.SHORT;else if(c instanceof Uint32Array)f=i.UNSIGNED_INT;else if(c instanceof Int32Array)f=i.INT;else if(c instanceof Int8Array)f=i.BYTE;else if(c instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:u,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:d}}function n(o,l,c){const h=l.array,d=l.updateRanges;if(i.bindBuffer(c,o),d.length===0)i.bufferSubData(c,0,h);else{d.sort((f,g)=>f.start-g.start);let u=0;for(let f=1;f<d.length;f++){const g=d[u],y=d[f];y.start<=g.start+g.count+1?g.count=Math.max(g.count,y.start+y.count-g.start):(++u,d[u]=y)}d.length=u+1;for(let f=0,g=d.length;f<g;f++){const y=d[f];i.bufferSubData(c,y.start*h.BYTES_PER_ELEMENT,h,y.start,y.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);const l=t.get(o);l&&(i.deleteBuffer(l.buffer),t.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const h=t.get(o);(!h||h.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const c=t.get(o);if(c===void 0)t.set(o,e(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}var Tm=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Em=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,Am=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Rm=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Cm=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,km=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Pm=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,Dm=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Lm=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,Im=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Nm=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Bm=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Om=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,Fm=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,Um=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,zm=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,Gm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Hm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Vm=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Wm=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,$m=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Xm=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,qm=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,Km=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,Ym=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,Zm=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,Jm=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,jm=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Qm=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,tg=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,eg="gl_FragColor = linearToOutputTexel( gl_FragColor );",ng=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,ig=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,sg=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,rg=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,ag=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,og=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,lg=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,cg=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,hg=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,dg=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,ug=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,fg=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,pg=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,mg=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,gg=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif`,_g=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,vg=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,yg=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,bg=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,xg=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Sg=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,Mg=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		float v = 0.5 / ( gv + gl );
		return saturate(v);
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,wg=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,Tg=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Eg=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Ag=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Rg=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Cg=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,kg=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Pg=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Dg=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Lg=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,Ig=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Ng=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Bg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Og=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Fg=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Ug=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,zg=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,Gg=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Hg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,Vg=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,Wg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,$g=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Xg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,qg=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,Kg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Yg=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Zg=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Jg=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,jg=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Qg=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,t_=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,e_=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,n_=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,i_=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,s_=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,r_=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,a_=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,o_=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,l_=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,c_=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,h_=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,d_=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,u_=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,f_=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,p_=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,m_=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,g_=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,__=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,v_=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,y_=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,b_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,x_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,S_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,M_=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const w_=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,T_=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,E_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,A_=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,R_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,C_=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,k_=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,P_=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,D_=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,L_=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,I_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,N_=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,B_=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,O_=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,F_=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,U_=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,z_=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,G_=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,H_=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,V_=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,W_=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,$_=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,X_=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,q_=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,K_=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,Y_=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Z_=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,J_=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,j_=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,Q_=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,tv=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,ev=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,nv=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,iv=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,ue={alphahash_fragment:Tm,alphahash_pars_fragment:Em,alphamap_fragment:Am,alphamap_pars_fragment:Rm,alphatest_fragment:Cm,alphatest_pars_fragment:km,aomap_fragment:Pm,aomap_pars_fragment:Dm,batching_pars_vertex:Lm,batching_vertex:Im,begin_vertex:Nm,beginnormal_vertex:Bm,bsdfs:Om,iridescence_fragment:Fm,bumpmap_pars_fragment:Um,clipping_planes_fragment:zm,clipping_planes_pars_fragment:Gm,clipping_planes_pars_vertex:Hm,clipping_planes_vertex:Vm,color_fragment:Wm,color_pars_fragment:$m,color_pars_vertex:Xm,color_vertex:qm,common:Km,cube_uv_reflection_fragment:Ym,defaultnormal_vertex:Zm,displacementmap_pars_vertex:Jm,displacementmap_vertex:jm,emissivemap_fragment:Qm,emissivemap_pars_fragment:tg,colorspace_fragment:eg,colorspace_pars_fragment:ng,envmap_fragment:ig,envmap_common_pars_fragment:sg,envmap_pars_fragment:rg,envmap_pars_vertex:ag,envmap_physical_pars_fragment:_g,envmap_vertex:og,fog_vertex:lg,fog_pars_vertex:cg,fog_fragment:hg,fog_pars_fragment:dg,gradientmap_pars_fragment:ug,lightmap_pars_fragment:fg,lights_lambert_fragment:pg,lights_lambert_pars_fragment:mg,lights_pars_begin:gg,lights_toon_fragment:vg,lights_toon_pars_fragment:yg,lights_phong_fragment:bg,lights_phong_pars_fragment:xg,lights_physical_fragment:Sg,lights_physical_pars_fragment:Mg,lights_fragment_begin:wg,lights_fragment_maps:Tg,lights_fragment_end:Eg,logdepthbuf_fragment:Ag,logdepthbuf_pars_fragment:Rg,logdepthbuf_pars_vertex:Cg,logdepthbuf_vertex:kg,map_fragment:Pg,map_pars_fragment:Dg,map_particle_fragment:Lg,map_particle_pars_fragment:Ig,metalnessmap_fragment:Ng,metalnessmap_pars_fragment:Bg,morphinstance_vertex:Og,morphcolor_vertex:Fg,morphnormal_vertex:Ug,morphtarget_pars_vertex:zg,morphtarget_vertex:Gg,normal_fragment_begin:Hg,normal_fragment_maps:Vg,normal_pars_fragment:Wg,normal_pars_vertex:$g,normal_vertex:Xg,normalmap_pars_fragment:qg,clearcoat_normal_fragment_begin:Kg,clearcoat_normal_fragment_maps:Yg,clearcoat_pars_fragment:Zg,iridescence_pars_fragment:Jg,opaque_fragment:jg,packing:Qg,premultiplied_alpha_fragment:t_,project_vertex:e_,dithering_fragment:n_,dithering_pars_fragment:i_,roughnessmap_fragment:s_,roughnessmap_pars_fragment:r_,shadowmap_pars_fragment:a_,shadowmap_pars_vertex:o_,shadowmap_vertex:l_,shadowmask_pars_fragment:c_,skinbase_vertex:h_,skinning_pars_vertex:d_,skinning_vertex:u_,skinnormal_vertex:f_,specularmap_fragment:p_,specularmap_pars_fragment:m_,tonemapping_fragment:g_,tonemapping_pars_fragment:__,transmission_fragment:v_,transmission_pars_fragment:y_,uv_pars_fragment:b_,uv_pars_vertex:x_,uv_vertex:S_,worldpos_vertex:M_,background_vert:w_,background_frag:T_,backgroundCube_vert:E_,backgroundCube_frag:A_,cube_vert:R_,cube_frag:C_,depth_vert:k_,depth_frag:P_,distanceRGBA_vert:D_,distanceRGBA_frag:L_,equirect_vert:I_,equirect_frag:N_,linedashed_vert:B_,linedashed_frag:O_,meshbasic_vert:F_,meshbasic_frag:U_,meshlambert_vert:z_,meshlambert_frag:G_,meshmatcap_vert:H_,meshmatcap_frag:V_,meshnormal_vert:W_,meshnormal_frag:$_,meshphong_vert:X_,meshphong_frag:q_,meshphysical_vert:K_,meshphysical_frag:Y_,meshtoon_vert:Z_,meshtoon_frag:J_,points_vert:j_,points_frag:Q_,shadow_vert:tv,shadow_frag:ev,sprite_vert:nv,sprite_frag:iv},Ct={common:{diffuse:{value:new Tt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new he},alphaMap:{value:null},alphaMapTransform:{value:new he},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new he}},envmap:{envMap:{value:null},envMapRotation:{value:new he},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new he}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new he}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new he},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new he},normalScale:{value:new Pt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new he},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new he}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new he}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new he}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Tt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Tt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new he},alphaTest:{value:0},uvTransform:{value:new he}},sprite:{diffuse:{value:new Tt(16777215)},opacity:{value:1},center:{value:new Pt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new he},alphaMap:{value:null},alphaMapTransform:{value:new he},alphaTest:{value:0}}},gi={basic:{uniforms:An([Ct.common,Ct.specularmap,Ct.envmap,Ct.aomap,Ct.lightmap,Ct.fog]),vertexShader:ue.meshbasic_vert,fragmentShader:ue.meshbasic_frag},lambert:{uniforms:An([Ct.common,Ct.specularmap,Ct.envmap,Ct.aomap,Ct.lightmap,Ct.emissivemap,Ct.bumpmap,Ct.normalmap,Ct.displacementmap,Ct.fog,Ct.lights,{emissive:{value:new Tt(0)}}]),vertexShader:ue.meshlambert_vert,fragmentShader:ue.meshlambert_frag},phong:{uniforms:An([Ct.common,Ct.specularmap,Ct.envmap,Ct.aomap,Ct.lightmap,Ct.emissivemap,Ct.bumpmap,Ct.normalmap,Ct.displacementmap,Ct.fog,Ct.lights,{emissive:{value:new Tt(0)},specular:{value:new Tt(1118481)},shininess:{value:30}}]),vertexShader:ue.meshphong_vert,fragmentShader:ue.meshphong_frag},standard:{uniforms:An([Ct.common,Ct.envmap,Ct.aomap,Ct.lightmap,Ct.emissivemap,Ct.bumpmap,Ct.normalmap,Ct.displacementmap,Ct.roughnessmap,Ct.metalnessmap,Ct.fog,Ct.lights,{emissive:{value:new Tt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ue.meshphysical_vert,fragmentShader:ue.meshphysical_frag},toon:{uniforms:An([Ct.common,Ct.aomap,Ct.lightmap,Ct.emissivemap,Ct.bumpmap,Ct.normalmap,Ct.displacementmap,Ct.gradientmap,Ct.fog,Ct.lights,{emissive:{value:new Tt(0)}}]),vertexShader:ue.meshtoon_vert,fragmentShader:ue.meshtoon_frag},matcap:{uniforms:An([Ct.common,Ct.bumpmap,Ct.normalmap,Ct.displacementmap,Ct.fog,{matcap:{value:null}}]),vertexShader:ue.meshmatcap_vert,fragmentShader:ue.meshmatcap_frag},points:{uniforms:An([Ct.points,Ct.fog]),vertexShader:ue.points_vert,fragmentShader:ue.points_frag},dashed:{uniforms:An([Ct.common,Ct.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ue.linedashed_vert,fragmentShader:ue.linedashed_frag},depth:{uniforms:An([Ct.common,Ct.displacementmap]),vertexShader:ue.depth_vert,fragmentShader:ue.depth_frag},normal:{uniforms:An([Ct.common,Ct.bumpmap,Ct.normalmap,Ct.displacementmap,{opacity:{value:1}}]),vertexShader:ue.meshnormal_vert,fragmentShader:ue.meshnormal_frag},sprite:{uniforms:An([Ct.sprite,Ct.fog]),vertexShader:ue.sprite_vert,fragmentShader:ue.sprite_frag},background:{uniforms:{uvTransform:{value:new he},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ue.background_vert,fragmentShader:ue.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new he}},vertexShader:ue.backgroundCube_vert,fragmentShader:ue.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ue.cube_vert,fragmentShader:ue.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ue.equirect_vert,fragmentShader:ue.equirect_frag},distanceRGBA:{uniforms:An([Ct.common,Ct.displacementmap,{referencePosition:{value:new L},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ue.distanceRGBA_vert,fragmentShader:ue.distanceRGBA_frag},shadow:{uniforms:An([Ct.lights,Ct.fog,{color:{value:new Tt(0)},opacity:{value:1}}]),vertexShader:ue.shadow_vert,fragmentShader:ue.shadow_frag}};gi.physical={uniforms:An([gi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new he},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new he},clearcoatNormalScale:{value:new Pt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new he},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new he},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new he},sheen:{value:0},sheenColor:{value:new Tt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new he},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new he},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new he},transmissionSamplerSize:{value:new Pt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new he},attenuationDistance:{value:0},attenuationColor:{value:new Tt(0)},specularColor:{value:new Tt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new he},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new he},anisotropyVector:{value:new Pt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new he}}]),vertexShader:ue.meshphysical_vert,fragmentShader:ue.meshphysical_frag};const Va={r:0,b:0,g:0},vs=new xi,sv=new Le;function rv(i,t,e,n,s,r,a){const o=new Tt(0);let l=r===!0?0:1,c,h,d=null,u=0,f=null;function g(_){let v=_.isScene===!0?_.background:null;return v&&v.isTexture&&(v=(_.backgroundBlurriness>0?e:t).get(v)),v}function y(_){let v=!1;const S=g(_);S===null?p(o,l):S&&S.isColor&&(p(S,1),v=!0);const w=i.xr.getEnvironmentBlendMode();w==="additive"?n.buffers.color.setClear(0,0,0,1,a):w==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(i.autoClear||v)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(_,v){const S=g(v);S&&(S.isCubeTexture||S.mapping===Ro)?(h===void 0&&(h=new B(new rt(1,1,1),new Gi({name:"BackgroundCubeMaterial",uniforms:Mr(gi.backgroundCube.uniforms),vertexShader:gi.backgroundCube.vertexShader,fragmentShader:gi.backgroundCube.fragmentShader,side:Dn,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(w,E,k){this.matrixWorld.copyPosition(k.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),vs.copy(v.backgroundRotation),vs.x*=-1,vs.y*=-1,vs.z*=-1,S.isCubeTexture&&S.isRenderTargetTexture===!1&&(vs.y*=-1,vs.z*=-1),h.material.uniforms.envMap.value=S,h.material.uniforms.flipEnvMap.value=S.isCubeTexture&&S.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(sv.makeRotationFromEuler(vs)),h.material.toneMapped=De.getTransfer(S.colorSpace)!==Fe,(d!==S||u!==S.version||f!==i.toneMapping)&&(h.material.needsUpdate=!0,d=S,u=S.version,f=i.toneMapping),h.layers.enableAll(),_.unshift(h,h.geometry,h.material,0,0,null)):S&&S.isTexture&&(c===void 0&&(c=new B(new Rn(2,2),new Gi({name:"BackgroundMaterial",uniforms:Mr(gi.background.uniforms),vertexShader:gi.background.vertexShader,fragmentShader:gi.background.fragmentShader,side:as,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=S,c.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,c.material.toneMapped=De.getTransfer(S.colorSpace)!==Fe,S.matrixAutoUpdate===!0&&S.updateMatrix(),c.material.uniforms.uvTransform.value.copy(S.matrix),(d!==S||u!==S.version||f!==i.toneMapping)&&(c.material.needsUpdate=!0,d=S,u=S.version,f=i.toneMapping),c.layers.enableAll(),_.unshift(c,c.geometry,c.material,0,0,null))}function p(_,v){_.getRGB(Va,Hu(i)),n.buffers.color.setClear(Va.r,Va.g,Va.b,v,a)}function b(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(_,v=1){o.set(_),l=v,p(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(_){l=_,p(o,l)},render:y,addToRenderList:m,dispose:b}}function av(i,t){const e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null);let r=s,a=!1;function o(M,P,R,I,U){let q=!1;const V=d(I,R,P);r!==V&&(r=V,c(r.object)),q=f(M,I,R,U),q&&g(M,I,R,U),U!==null&&t.update(U,i.ELEMENT_ARRAY_BUFFER),(q||a)&&(a=!1,v(M,P,R,I),U!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(U).buffer))}function l(){return i.createVertexArray()}function c(M){return i.bindVertexArray(M)}function h(M){return i.deleteVertexArray(M)}function d(M,P,R){const I=R.wireframe===!0;let U=n[M.id];U===void 0&&(U={},n[M.id]=U);let q=U[P.id];q===void 0&&(q={},U[P.id]=q);let V=q[I];return V===void 0&&(V=u(l()),q[I]=V),V}function u(M){const P=[],R=[],I=[];for(let U=0;U<e;U++)P[U]=0,R[U]=0,I[U]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:P,enabledAttributes:R,attributeDivisors:I,object:M,attributes:{},index:null}}function f(M,P,R,I){const U=r.attributes,q=P.attributes;let V=0;const X=R.getAttributes();for(const W in X)if(X[W].location>=0){const bt=U[W];let Z=q[W];if(Z===void 0&&(W==="instanceMatrix"&&M.instanceMatrix&&(Z=M.instanceMatrix),W==="instanceColor"&&M.instanceColor&&(Z=M.instanceColor)),bt===void 0||bt.attribute!==Z||Z&&bt.data!==Z.data)return!0;V++}return r.attributesNum!==V||r.index!==I}function g(M,P,R,I){const U={},q=P.attributes;let V=0;const X=R.getAttributes();for(const W in X)if(X[W].location>=0){let bt=q[W];bt===void 0&&(W==="instanceMatrix"&&M.instanceMatrix&&(bt=M.instanceMatrix),W==="instanceColor"&&M.instanceColor&&(bt=M.instanceColor));const Z={};Z.attribute=bt,bt&&bt.data&&(Z.data=bt.data),U[W]=Z,V++}r.attributes=U,r.attributesNum=V,r.index=I}function y(){const M=r.newAttributes;for(let P=0,R=M.length;P<R;P++)M[P]=0}function m(M){p(M,0)}function p(M,P){const R=r.newAttributes,I=r.enabledAttributes,U=r.attributeDivisors;R[M]=1,I[M]===0&&(i.enableVertexAttribArray(M),I[M]=1),U[M]!==P&&(i.vertexAttribDivisor(M,P),U[M]=P)}function b(){const M=r.newAttributes,P=r.enabledAttributes;for(let R=0,I=P.length;R<I;R++)P[R]!==M[R]&&(i.disableVertexAttribArray(R),P[R]=0)}function _(M,P,R,I,U,q,V){V===!0?i.vertexAttribIPointer(M,P,R,U,q):i.vertexAttribPointer(M,P,R,I,U,q)}function v(M,P,R,I){y();const U=I.attributes,q=R.getAttributes(),V=P.defaultAttributeValues;for(const X in q){const W=q[X];if(W.location>=0){let it=U[X];if(it===void 0&&(X==="instanceMatrix"&&M.instanceMatrix&&(it=M.instanceMatrix),X==="instanceColor"&&M.instanceColor&&(it=M.instanceColor)),it!==void 0){const bt=it.normalized,Z=it.itemSize,pt=t.get(it);if(pt===void 0)continue;const Ot=pt.buffer,K=pt.type,Q=pt.bytesPerElement,ht=K===i.INT||K===i.UNSIGNED_INT||it.gpuType===Fc;if(it.isInterleavedBufferAttribute){const et=it.data,It=et.stride,mt=it.offset;if(et.isInstancedInterleavedBuffer){for(let ut=0;ut<W.locationSize;ut++)p(W.location+ut,et.meshPerAttribute);M.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=et.meshPerAttribute*et.count)}else for(let ut=0;ut<W.locationSize;ut++)m(W.location+ut);i.bindBuffer(i.ARRAY_BUFFER,Ot);for(let ut=0;ut<W.locationSize;ut++)_(W.location+ut,Z/W.locationSize,K,bt,It*Q,(mt+Z/W.locationSize*ut)*Q,ht)}else{if(it.isInstancedBufferAttribute){for(let et=0;et<W.locationSize;et++)p(W.location+et,it.meshPerAttribute);M.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=it.meshPerAttribute*it.count)}else for(let et=0;et<W.locationSize;et++)m(W.location+et);i.bindBuffer(i.ARRAY_BUFFER,Ot);for(let et=0;et<W.locationSize;et++)_(W.location+et,Z/W.locationSize,K,bt,Z*Q,Z/W.locationSize*et*Q,ht)}}else if(V!==void 0){const bt=V[X];if(bt!==void 0)switch(bt.length){case 2:i.vertexAttrib2fv(W.location,bt);break;case 3:i.vertexAttrib3fv(W.location,bt);break;case 4:i.vertexAttrib4fv(W.location,bt);break;default:i.vertexAttrib1fv(W.location,bt)}}}}b()}function S(){k();for(const M in n){const P=n[M];for(const R in P){const I=P[R];for(const U in I)h(I[U].object),delete I[U];delete P[R]}delete n[M]}}function w(M){if(n[M.id]===void 0)return;const P=n[M.id];for(const R in P){const I=P[R];for(const U in I)h(I[U].object),delete I[U];delete P[R]}delete n[M.id]}function E(M){for(const P in n){const R=n[P];if(R[M.id]===void 0)continue;const I=R[M.id];for(const U in I)h(I[U].object),delete I[U];delete R[M.id]}}function k(){x(),a=!0,r!==s&&(r=s,c(r.object))}function x(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:k,resetDefaultState:x,dispose:S,releaseStatesOfGeometry:w,releaseStatesOfProgram:E,initAttributes:y,enableAttribute:m,disableUnusedAttributes:b}}function ov(i,t,e){let n;function s(c){n=c}function r(c,h){i.drawArrays(n,c,h),e.update(h,n,1)}function a(c,h,d){d!==0&&(i.drawArraysInstanced(n,c,h,d),e.update(h,n,d))}function o(c,h,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,d);let f=0;for(let g=0;g<d;g++)f+=h[g];e.update(f,n,1)}function l(c,h,d,u){if(d===0)return;const f=t.get("WEBGL_multi_draw");if(f===null)for(let g=0;g<c.length;g++)a(c[g],h[g],u[g]);else{f.multiDrawArraysInstancedWEBGL(n,c,0,h,0,u,0,d);let g=0;for(let y=0;y<d;y++)g+=h[y]*u[y];e.update(g,n,1)}}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function lv(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){const E=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(E.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(E){return!(E!==si&&n.convert(E)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(E){const k=E===ca&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(E!==zi&&n.convert(E)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&E!==vi&&!k)}function l(E){if(E==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";E="mediump"}return E==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp";const h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);const d=e.logarithmicDepthBuffer===!0,u=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),b=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),_=i.getParameter(i.MAX_VARYING_VECTORS),v=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),S=g>0,w=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:d,reverseDepthBuffer:u,maxTextures:f,maxVertexTextures:g,maxTextureSize:y,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:b,maxVaryings:_,maxFragmentUniforms:v,vertexTextures:S,maxSamples:w}}function cv(i){const t=this;let e=null,n=0,s=!1,r=!1;const a=new ws,o=new he,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){const f=d.length!==0||u||n!==0||s;return s=u,n=d.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,u){e=h(d,u,0)},this.setState=function(d,u,f){const g=d.clippingPlanes,y=d.clipIntersection,m=d.clipShadows,p=i.get(d);if(!s||g===null||g.length===0||r&&!m)r?h(null):c();else{const b=r?0:n,_=b*4;let v=p.clippingState||null;l.value=v,v=h(g,u,_,f);for(let S=0;S!==_;++S)v[S]=e[S];p.clippingState=v,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=b}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(d,u,f,g){const y=d!==null?d.length:0;let m=null;if(y!==0){if(m=l.value,g!==!0||m===null){const p=f+y*4,b=u.matrixWorldInverse;o.getNormalMatrix(b),(m===null||m.length<p)&&(m=new Float32Array(p));for(let _=0,v=f;_!==y;++_,v+=4)a.copy(d[_]).applyMatrix4(b,o),a.normal.toArray(m,v),m[v+3]=a.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=y,t.numIntersection=0,m}}function hv(i){let t=new WeakMap;function e(a,o){return o===go?a.mapping=_r:o===Fl&&(a.mapping=vr),a}function n(a){if(a&&a.isTexture){const o=a.mapping;if(o===go||o===Fl)if(t.has(a)){const l=t.get(a).texture;return e(l,a.mapping)}else{const l=a.image;if(l&&l.height>0){const c=new T0(l.height);return c.fromEquirectangularTexture(i,a),t.set(a,c),a.addEventListener("dispose",s),e(c.texture,a.mapping)}else return null}}return a}function s(a){const o=a.target;o.removeEventListener("dispose",s);const l=t.get(o);l!==void 0&&(t.delete(o),l.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}const cr=4,vd=[.125,.215,.35,.446,.526,.582],As=20,ml=new rf,yd=new Tt;let gl=null,_l=0,vl=0,yl=!1;const Ts=(1+Math.sqrt(5))/2,er=1/Ts,bd=[new L(-Ts,er,0),new L(Ts,er,0),new L(-er,0,Ts),new L(er,0,Ts),new L(0,Ts,-er),new L(0,Ts,er),new L(-1,1,-1),new L(1,1,-1),new L(-1,1,1),new L(1,1,1)],dv=new L;class _c{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100,r={}){const{size:a=256,position:o=dv}=r;gl=this._renderer.getRenderTarget(),_l=this._renderer.getActiveCubeFace(),vl=this._renderer.getActiveMipmapLevel(),yl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);const l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(t,n,s,l,o),e>0&&this._blur(l,0,0,e),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Md(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Sd(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(gl,_l,vl),this._renderer.xr.enabled=yl,t.scissorTest=!1,Wa(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===_r||t.mapping===vr?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),gl=this._renderer.getRenderTarget(),_l=this._renderer.getActiveCubeFace(),vl=this._renderer.getActiveMipmapLevel(),yl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:On,minFilter:On,generateMipmaps:!1,type:ca,format:si,colorSpace:xr,depthBuffer:!1},s=xd(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=xd(t,e,n);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=uv(r)),this._blurMaterial=fv(r,t,e)}return s}_compileMaterial(t){const e=new B(this._lodPlanes[0],t);this._renderer.compile(e,ml)}_sceneToCubeUV(t,e,n,s,r){const l=new kn(90,1,e,n),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],d=this._renderer,u=d.autoClear,f=d.toneMapping;d.getClearColor(yd),d.toneMapping=is,d.autoClear=!1;const g=new ti({name:"PMREM.Background",side:Dn,depthWrite:!1,depthTest:!1}),y=new B(new rt,g);let m=!1;const p=t.background;p?p.isColor&&(g.color.copy(p),t.background=null,m=!0):(g.color.copy(yd),m=!0);for(let b=0;b<6;b++){const _=b%3;_===0?(l.up.set(0,c[b],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+h[b],r.y,r.z)):_===1?(l.up.set(0,0,c[b]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+h[b],r.z)):(l.up.set(0,c[b],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+h[b]));const v=this._cubeSize;Wa(s,_*v,b>2?v:0,v,v),d.setRenderTarget(s),m&&d.render(y,l),d.render(t,l)}y.geometry.dispose(),y.material.dispose(),d.toneMapping=f,d.autoClear=u,t.background=p}_textureToCubeUV(t,e){const n=this._renderer,s=t.mapping===_r||t.mapping===vr;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Md()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Sd());const r=s?this._cubemapMaterial:this._equirectMaterial,a=new B(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=t;const l=this._cubeSize;Wa(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(a,ml)}_applyPMREM(t){const e=this._renderer,n=e.autoClear;e.autoClear=!1;const s=this._lodPlanes.length;for(let r=1;r<s;r++){const a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=bd[(s-r-1)%bd.length];this._blur(t,r-1,r,a,o)}e.autoClear=n}_blur(t,e,n,s,r){const a=this._pingPongRenderTarget;this._halfBlur(t,a,e,n,s,"latitudinal",r),this._halfBlur(a,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,a,o){const l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,d=new B(this._lodPlanes[s],c),u=c.uniforms,f=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*As-1),y=r/g,m=isFinite(r)?1+Math.floor(h*y):As;m>As&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${As}`);const p=[];let b=0;for(let E=0;E<As;++E){const k=E/y,x=Math.exp(-k*k/2);p.push(x),E===0?b+=x:E<m&&(b+=2*x)}for(let E=0;E<p.length;E++)p[E]=p[E]/b;u.envMap.value=t.texture,u.samples.value=m,u.weights.value=p,u.latitudinal.value=a==="latitudinal",o&&(u.poleAxis.value=o);const{_lodMax:_}=this;u.dTheta.value=g,u.mipInt.value=_-n;const v=this._sizeLods[s],S=3*v*(s>_-cr?s-_+cr:0),w=4*(this._cubeSize-v);Wa(e,S,w,3*v,2*v),l.setRenderTarget(e),l.render(d,ml)}}function uv(i){const t=[],e=[],n=[];let s=i;const r=i-cr+1+vd.length;for(let a=0;a<r;a++){const o=Math.pow(2,s);e.push(o);let l=1/o;a>i-cr?l=vd[a-i+cr-1]:a===0&&(l=0),n.push(l);const c=1/(o-2),h=-c,d=1+c,u=[h,h,d,h,d,d,h,h,d,d,h,d],f=6,g=6,y=3,m=2,p=1,b=new Float32Array(y*g*f),_=new Float32Array(m*g*f),v=new Float32Array(p*g*f);for(let w=0;w<f;w++){const E=w%3*2/3-1,k=w>2?0:-1,x=[E,k,0,E+2/3,k,0,E+2/3,k+1,0,E,k,0,E+2/3,k+1,0,E,k+1,0];b.set(x,y*g*w),_.set(u,m*g*w);const M=[w,w,w,w,w,w];v.set(M,p*g*w)}const S=new fn;S.setAttribute("position",new Fn(b,y)),S.setAttribute("uv",new Fn(_,m)),S.setAttribute("faceIndex",new Fn(v,p)),t.push(S),s>cr&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function xd(i,t,e){const n=new os(i,t,e);return n.texture.mapping=Ro,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Wa(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function fv(i,t,e){const n=new Float32Array(As),s=new L(0,1,0);return new Gi({name:"SphericalGaussianBlur",defines:{n:As,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:nh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:ns,depthTest:!1,depthWrite:!1})}function Sd(){return new Gi({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:nh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:ns,depthTest:!1,depthWrite:!1})}function Md(){return new Gi({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:nh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:ns,depthTest:!1,depthWrite:!1})}function nh(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function pv(i){let t=new WeakMap,e=null;function n(o){if(o&&o.isTexture){const l=o.mapping,c=l===go||l===Fl,h=l===_r||l===vr;if(c||h){let d=t.get(o);const u=d!==void 0?d.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==u)return e===null&&(e=new _c(i)),d=c?e.fromEquirectangular(o,d):e.fromCubemap(o,d),d.texture.pmremVersion=o.pmremVersion,t.set(o,d),d.texture;if(d!==void 0)return d.texture;{const f=o.image;return c&&f&&f.height>0||h&&f&&s(f)?(e===null&&(e=new _c(i)),d=c?e.fromEquirectangular(o):e.fromCubemap(o),d.texture.pmremVersion=o.pmremVersion,t.set(o,d),o.addEventListener("dispose",r),d.texture):null}}}return o}function s(o){let l=0;const c=6;for(let h=0;h<c;h++)o[h]!==void 0&&l++;return l===c}function r(o){const l=o.target;l.removeEventListener("dispose",r);const c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function a(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:a}}function mv(i){const t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const s=e(n);return s===null&&Ms("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function gv(i,t,e,n){const s={},r=new WeakMap;function a(d){const u=d.target;u.index!==null&&t.remove(u.index);for(const g in u.attributes)t.remove(u.attributes[g]);u.removeEventListener("dispose",a),delete s[u.id];const f=r.get(u);f&&(t.remove(f),r.delete(u)),n.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,e.memory.geometries--}function o(d,u){return s[u.id]===!0||(u.addEventListener("dispose",a),s[u.id]=!0,e.memory.geometries++),u}function l(d){const u=d.attributes;for(const f in u)t.update(u[f],i.ARRAY_BUFFER)}function c(d){const u=[],f=d.index,g=d.attributes.position;let y=0;if(f!==null){const b=f.array;y=f.version;for(let _=0,v=b.length;_<v;_+=3){const S=b[_+0],w=b[_+1],E=b[_+2];u.push(S,w,w,E,E,S)}}else if(g!==void 0){const b=g.array;y=g.version;for(let _=0,v=b.length/3-1;_<v;_+=3){const S=_+0,w=_+1,E=_+2;u.push(S,w,w,E,E,S)}}else return;const m=new(Ou(u)?Gu:zu)(u,1);m.version=y;const p=r.get(d);p&&t.remove(p),r.set(d,m)}function h(d){const u=r.get(d);if(u){const f=d.index;f!==null&&u.version<f.version&&c(d)}else c(d);return r.get(d)}return{get:o,update:l,getWireframeAttribute:h}}function _v(i,t,e){let n;function s(u){n=u}let r,a;function o(u){r=u.type,a=u.bytesPerElement}function l(u,f){i.drawElements(n,f,r,u*a),e.update(f,n,1)}function c(u,f,g){g!==0&&(i.drawElementsInstanced(n,f,r,u*a,g),e.update(f,n,g))}function h(u,f,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,u,0,g);let m=0;for(let p=0;p<g;p++)m+=f[p];e.update(m,n,1)}function d(u,f,g,y){if(g===0)return;const m=t.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<u.length;p++)c(u[p]/a,f[p],y[p]);else{m.multiDrawElementsInstancedWEBGL(n,f,0,r,u,0,y,0,g);let p=0;for(let b=0;b<g;b++)p+=f[b]*y[b];e.update(p,n,1)}}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=d}function vv(i){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function yv(i,t,e){const n=new WeakMap,s=new Ue;function r(a,o,l){const c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=h!==void 0?h.length:0;let u=n.get(o);if(u===void 0||u.count!==d){let M=function(){k.dispose(),n.delete(o),o.removeEventListener("dispose",M)};var f=M;u!==void 0&&u.texture.dispose();const g=o.morphAttributes.position!==void 0,y=o.morphAttributes.normal!==void 0,m=o.morphAttributes.color!==void 0,p=o.morphAttributes.position||[],b=o.morphAttributes.normal||[],_=o.morphAttributes.color||[];let v=0;g===!0&&(v=1),y===!0&&(v=2),m===!0&&(v=3);let S=o.attributes.position.count*v,w=1;S>t.maxTextureSize&&(w=Math.ceil(S/t.maxTextureSize),S=t.maxTextureSize);const E=new Float32Array(S*w*4*d),k=new Fu(E,S,w,d);k.type=vi,k.needsUpdate=!0;const x=v*4;for(let P=0;P<d;P++){const R=p[P],I=b[P],U=_[P],q=S*w*4*P;for(let V=0;V<R.count;V++){const X=V*x;g===!0&&(s.fromBufferAttribute(R,V),E[q+X+0]=s.x,E[q+X+1]=s.y,E[q+X+2]=s.z,E[q+X+3]=0),y===!0&&(s.fromBufferAttribute(I,V),E[q+X+4]=s.x,E[q+X+5]=s.y,E[q+X+6]=s.z,E[q+X+7]=0),m===!0&&(s.fromBufferAttribute(U,V),E[q+X+8]=s.x,E[q+X+9]=s.y,E[q+X+10]=s.z,E[q+X+11]=U.itemSize===4?s.w:1)}}u={count:d,texture:k,size:new Pt(S,w)},n.set(o,u),o.addEventListener("dispose",M)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let g=0;for(let m=0;m<c.length;m++)g+=c[m];const y=o.morphTargetsRelative?1:1-g;l.getUniforms().setValue(i,"morphTargetBaseInfluence",y),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",u.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:r}}function bv(i,t,e,n){let s=new WeakMap;function r(l){const c=n.render.frame,h=l.geometry,d=t.get(l,h);if(s.get(d)!==c&&(t.update(d),s.set(d,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),s.get(l)!==c&&(e.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){const u=l.skeleton;s.get(u)!==c&&(u.update(),s.set(u,c))}return d}function a(){s=new WeakMap}function o(l){const c=l.target;c.removeEventListener("dispose",o),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:a}}const of=new wn,wd=new Yu(1,1),lf=new Fu,cf=new l0,hf=new Wu,Td=[],Ed=[],Ad=new Float32Array(16),Rd=new Float32Array(9),Cd=new Float32Array(4);function Ar(i,t,e){const n=i[0];if(n<=0||n>0)return i;const s=t*e;let r=Td[s];if(r===void 0&&(r=new Float32Array(s),Td[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function pn(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function mn(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Po(i,t){let e=Ed[t];e===void 0&&(e=new Int32Array(t),Ed[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function xv(i,t){const e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function Sv(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(pn(e,t))return;i.uniform2fv(this.addr,t),mn(e,t)}}function Mv(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(pn(e,t))return;i.uniform3fv(this.addr,t),mn(e,t)}}function wv(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(pn(e,t))return;i.uniform4fv(this.addr,t),mn(e,t)}}function Tv(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(pn(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),mn(e,t)}else{if(pn(e,n))return;Cd.set(n),i.uniformMatrix2fv(this.addr,!1,Cd),mn(e,n)}}function Ev(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(pn(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),mn(e,t)}else{if(pn(e,n))return;Rd.set(n),i.uniformMatrix3fv(this.addr,!1,Rd),mn(e,n)}}function Av(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(pn(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),mn(e,t)}else{if(pn(e,n))return;Ad.set(n),i.uniformMatrix4fv(this.addr,!1,Ad),mn(e,n)}}function Rv(i,t){const e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function Cv(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(pn(e,t))return;i.uniform2iv(this.addr,t),mn(e,t)}}function kv(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(pn(e,t))return;i.uniform3iv(this.addr,t),mn(e,t)}}function Pv(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(pn(e,t))return;i.uniform4iv(this.addr,t),mn(e,t)}}function Dv(i,t){const e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function Lv(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(pn(e,t))return;i.uniform2uiv(this.addr,t),mn(e,t)}}function Iv(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(pn(e,t))return;i.uniform3uiv(this.addr,t),mn(e,t)}}function Nv(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(pn(e,t))return;i.uniform4uiv(this.addr,t),mn(e,t)}}function Bv(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(wd.compareFunction=Bu,r=wd):r=of,e.setTexture2D(t||r,s)}function Ov(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||cf,s)}function Fv(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||hf,s)}function Uv(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||lf,s)}function zv(i){switch(i){case 5126:return xv;case 35664:return Sv;case 35665:return Mv;case 35666:return wv;case 35674:return Tv;case 35675:return Ev;case 35676:return Av;case 5124:case 35670:return Rv;case 35667:case 35671:return Cv;case 35668:case 35672:return kv;case 35669:case 35673:return Pv;case 5125:return Dv;case 36294:return Lv;case 36295:return Iv;case 36296:return Nv;case 35678:case 36198:case 36298:case 36306:case 35682:return Bv;case 35679:case 36299:case 36307:return Ov;case 35680:case 36300:case 36308:case 36293:return Fv;case 36289:case 36303:case 36311:case 36292:return Uv}}function Gv(i,t){i.uniform1fv(this.addr,t)}function Hv(i,t){const e=Ar(t,this.size,2);i.uniform2fv(this.addr,e)}function Vv(i,t){const e=Ar(t,this.size,3);i.uniform3fv(this.addr,e)}function Wv(i,t){const e=Ar(t,this.size,4);i.uniform4fv(this.addr,e)}function $v(i,t){const e=Ar(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function Xv(i,t){const e=Ar(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function qv(i,t){const e=Ar(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function Kv(i,t){i.uniform1iv(this.addr,t)}function Yv(i,t){i.uniform2iv(this.addr,t)}function Zv(i,t){i.uniform3iv(this.addr,t)}function Jv(i,t){i.uniform4iv(this.addr,t)}function jv(i,t){i.uniform1uiv(this.addr,t)}function Qv(i,t){i.uniform2uiv(this.addr,t)}function ty(i,t){i.uniform3uiv(this.addr,t)}function ey(i,t){i.uniform4uiv(this.addr,t)}function ny(i,t,e){const n=this.cache,s=t.length,r=Po(e,s);pn(n,r)||(i.uniform1iv(this.addr,r),mn(n,r));for(let a=0;a!==s;++a)e.setTexture2D(t[a]||of,r[a])}function iy(i,t,e){const n=this.cache,s=t.length,r=Po(e,s);pn(n,r)||(i.uniform1iv(this.addr,r),mn(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||cf,r[a])}function sy(i,t,e){const n=this.cache,s=t.length,r=Po(e,s);pn(n,r)||(i.uniform1iv(this.addr,r),mn(n,r));for(let a=0;a!==s;++a)e.setTextureCube(t[a]||hf,r[a])}function ry(i,t,e){const n=this.cache,s=t.length,r=Po(e,s);pn(n,r)||(i.uniform1iv(this.addr,r),mn(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||lf,r[a])}function ay(i){switch(i){case 5126:return Gv;case 35664:return Hv;case 35665:return Vv;case 35666:return Wv;case 35674:return $v;case 35675:return Xv;case 35676:return qv;case 5124:case 35670:return Kv;case 35667:case 35671:return Yv;case 35668:case 35672:return Zv;case 35669:case 35673:return Jv;case 5125:return jv;case 36294:return Qv;case 36295:return ty;case 36296:return ey;case 35678:case 36198:case 36298:case 36306:case 35682:return ny;case 35679:case 36299:case 36307:return iy;case 35680:case 36300:case 36308:case 36293:return sy;case 36289:case 36303:case 36311:case 36292:return ry}}class oy{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=zv(e.type)}}class ly{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=ay(e.type)}}class cy{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const s=this.seq;for(let r=0,a=s.length;r!==a;++r){const o=s[r];o.setValue(t,e[o.id],n)}}}const bl=/(\w+)(\])?(\[|\.)?/g;function kd(i,t){i.seq.push(t),i.map[t.id]=t}function hy(i,t,e){const n=i.name,s=n.length;for(bl.lastIndex=0;;){const r=bl.exec(n),a=bl.lastIndex;let o=r[1];const l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){kd(e,c===void 0?new oy(o,i,t):new ly(o,i,t));break}else{let d=e.map[o];d===void 0&&(d=new cy(o),kd(e,d)),e=d}}}class oo{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){const r=t.getActiveUniform(e,s),a=t.getUniformLocation(e,r.name);hy(r,a,this)}}setValue(t,e,n,s){const r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){const s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){const o=e[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){const n=[];for(let s=0,r=t.length;s!==r;++s){const a=t[s];a.id in e&&n.push(a)}return n}}function Pd(i,t,e){const n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}const dy=37297;let uy=0;function fy(i,t){const e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){const o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}const Dd=new he;function py(i){De._getMatrix(Dd,De.workingColorSpace,i);const t=`mat3( ${Dd.elements.map(e=>e.toFixed(4))} )`;switch(De.getTransfer(i)){case _o:return[t,"LinearTransferOETF"];case Fe:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Ld(i,t,e){const n=i.getShaderParameter(t,i.COMPILE_STATUS),s=i.getShaderInfoLog(t).trim();if(n&&s==="")return"";const r=/ERROR: 0:(\d+)/.exec(s);if(r){const a=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+fy(i.getShaderSource(t),a)}else return s}function my(i,t){const e=py(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function gy(i,t){let e;switch(t){case bp:e="Linear";break;case xp:e="Reinhard";break;case Sp:e="Cineon";break;case wu:e="ACESFilmic";break;case wp:e="AgX";break;case Tp:e="Neutral";break;case Mp:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const $a=new L;function _y(){De.getLuminanceCoefficients($a);const i=$a.x.toFixed(4),t=$a.y.toFixed(4),e=$a.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function vy(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(qr).join(`
`)}function yy(i){const t=[];for(const e in i){const n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function by(i,t){const e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){const r=i.getActiveAttrib(t,s),a=r.name;let o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function qr(i){return i!==""}function Id(i,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Nd(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const xy=/^[ \t]*#include +<([\w\d./]+)>/gm;function vc(i){return i.replace(xy,My)}const Sy=new Map;function My(i,t){let e=ue[t];if(e===void 0){const n=Sy.get(t);if(n!==void 0)e=ue[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return vc(e)}const wy=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Bd(i){return i.replace(wy,Ty)}function Ty(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Od(i){let t=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?t+=`
#define HIGH_PRECISION`:i.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function Ey(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===xu?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===Su?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Li&&(t="SHADOWMAP_TYPE_VSM"),t}function Ay(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case _r:case vr:t="ENVMAP_TYPE_CUBE";break;case Ro:t="ENVMAP_TYPE_CUBE_UV";break}return t}function Ry(i){let t="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case vr:t="ENVMAP_MODE_REFRACTION";break}return t}function Cy(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Mu:t="ENVMAP_BLENDING_MULTIPLY";break;case vp:t="ENVMAP_BLENDING_MIX";break;case yp:t="ENVMAP_BLENDING_ADD";break}return t}function ky(i){const t=i.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function Py(i,t,e,n){const s=i.getContext(),r=e.defines;let a=e.vertexShader,o=e.fragmentShader;const l=Ey(e),c=Ay(e),h=Ry(e),d=Cy(e),u=ky(e),f=vy(e),g=yy(r),y=s.createProgram();let m,p,b=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(qr).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(qr).join(`
`),p.length>0&&(p+=`
`)):(m=[Od(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(qr).join(`
`),p=[Od(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+d:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==is?"#define TONE_MAPPING":"",e.toneMapping!==is?ue.tonemapping_pars_fragment:"",e.toneMapping!==is?gy("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",ue.colorspace_pars_fragment,my("linearToOutputTexel",e.outputColorSpace),_y(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(qr).join(`
`)),a=vc(a),a=Id(a,e),a=Nd(a,e),o=vc(o),o=Id(o,e),o=Nd(o,e),a=Bd(a),o=Bd(o),e.isRawShaderMaterial!==!0&&(b=`#version 300 es
`,m=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",e.glslVersion===Rh?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Rh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const _=b+m+a,v=b+p+o,S=Pd(s,s.VERTEX_SHADER,_),w=Pd(s,s.FRAGMENT_SHADER,v);s.attachShader(y,S),s.attachShader(y,w),e.index0AttributeName!==void 0?s.bindAttribLocation(y,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(y,0,"position"),s.linkProgram(y);function E(P){if(i.debug.checkShaderErrors){const R=s.getProgramInfoLog(y).trim(),I=s.getShaderInfoLog(S).trim(),U=s.getShaderInfoLog(w).trim();let q=!0,V=!0;if(s.getProgramParameter(y,s.LINK_STATUS)===!1)if(q=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,y,S,w);else{const X=Ld(s,S,"vertex"),W=Ld(s,w,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(y,s.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+R+`
`+X+`
`+W)}else R!==""?console.warn("THREE.WebGLProgram: Program Info Log:",R):(I===""||U==="")&&(V=!1);V&&(P.diagnostics={runnable:q,programLog:R,vertexShader:{log:I,prefix:m},fragmentShader:{log:U,prefix:p}})}s.deleteShader(S),s.deleteShader(w),k=new oo(s,y),x=by(s,y)}let k;this.getUniforms=function(){return k===void 0&&E(this),k};let x;this.getAttributes=function(){return x===void 0&&E(this),x};let M=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return M===!1&&(M=s.getProgramParameter(y,dy)),M},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(y),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=uy++,this.cacheKey=t,this.usedTimes=1,this.program=y,this.vertexShader=S,this.fragmentShader=w,this}let Dy=0;class Ly{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(t);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new Iy(t),e.set(t,n)),n}}class Iy{constructor(t){this.id=Dy++,this.code=t,this.usedTimes=0}}function Ny(i,t,e,n,s,r,a){const o=new qc,l=new Ly,c=new Set,h=[],d=s.logarithmicDepthBuffer,u=s.vertexTextures;let f=s.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function y(x){return c.add(x),x===0?"uv":`uv${x}`}function m(x,M,P,R,I){const U=R.fog,q=I.geometry,V=x.isMeshStandardMaterial?R.environment:null,X=(x.isMeshStandardMaterial?e:t).get(x.envMap||V),W=X&&X.mapping===Ro?X.image.height:null,it=g[x.type];x.precision!==null&&(f=s.getMaxPrecision(x.precision),f!==x.precision&&console.warn("THREE.WebGLProgram.getParameters:",x.precision,"not supported, using",f,"instead."));const bt=q.morphAttributes.position||q.morphAttributes.normal||q.morphAttributes.color,Z=bt!==void 0?bt.length:0;let pt=0;q.morphAttributes.position!==void 0&&(pt=1),q.morphAttributes.normal!==void 0&&(pt=2),q.morphAttributes.color!==void 0&&(pt=3);let Ot,K,Q,ht;if(it){const Ce=gi[it];Ot=Ce.vertexShader,K=Ce.fragmentShader}else Ot=x.vertexShader,K=x.fragmentShader,l.update(x),Q=l.getVertexShaderID(x),ht=l.getFragmentShaderID(x);const et=i.getRenderTarget(),It=i.state.buffers.depth.getReversed(),mt=I.isInstancedMesh===!0,ut=I.isBatchedMesh===!0,Et=!!x.map,_t=!!x.matcap,ne=!!X,D=!!x.aoMap,se=!!x.lightMap,re=!!x.bumpMap,jt=!!x.normalMap,Nt=!!x.displacementMap,Wt=!!x.emissiveMap,Bt=!!x.metalnessMap,C=!!x.roughnessMap,T=x.anisotropy>0,$=x.clearcoat>0,nt=x.dispersion>0,dt=x.iridescence>0,at=x.sheen>0,kt=x.transmission>0,vt=T&&!!x.anisotropyMap,yt=$&&!!x.clearcoatMap,Ht=$&&!!x.clearcoatNormalMap,lt=$&&!!x.clearcoatRoughnessMap,xt=dt&&!!x.iridescenceMap,At=dt&&!!x.iridescenceThicknessMap,Dt=at&&!!x.sheenColorMap,St=at&&!!x.sheenRoughnessMap,zt=!!x.specularMap,qt=!!x.specularColorMap,de=!!x.specularIntensityMap,N=kt&&!!x.transmissionMap,Mt=kt&&!!x.thicknessMap,j=!!x.gradientMap,ct=!!x.alphaMap,wt=x.alphaTest>0,H=!!x.alphaHash,ie=!!x.extensions;let We=is;x.toneMapped&&(et===null||et.isXRRenderTarget===!0)&&(We=i.toneMapping);const rn={shaderID:it,shaderType:x.type,shaderName:x.name,vertexShader:Ot,fragmentShader:K,defines:x.defines,customVertexShaderID:Q,customFragmentShaderID:ht,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:f,batching:ut,batchingColor:ut&&I._colorsTexture!==null,instancing:mt,instancingColor:mt&&I.instanceColor!==null,instancingMorph:mt&&I.morphTexture!==null,supportsVertexTextures:u,outputColorSpace:et===null?i.outputColorSpace:et.isXRRenderTarget===!0?et.texture.colorSpace:xr,alphaToCoverage:!!x.alphaToCoverage,map:Et,matcap:_t,envMap:ne,envMapMode:ne&&X.mapping,envMapCubeUVHeight:W,aoMap:D,lightMap:se,bumpMap:re,normalMap:jt,displacementMap:u&&Nt,emissiveMap:Wt,normalMapObjectSpace:jt&&x.normalMapType===Cp,normalMapTangentSpace:jt&&x.normalMapType===Nu,metalnessMap:Bt,roughnessMap:C,anisotropy:T,anisotropyMap:vt,clearcoat:$,clearcoatMap:yt,clearcoatNormalMap:Ht,clearcoatRoughnessMap:lt,dispersion:nt,iridescence:dt,iridescenceMap:xt,iridescenceThicknessMap:At,sheen:at,sheenColorMap:Dt,sheenRoughnessMap:St,specularMap:zt,specularColorMap:qt,specularIntensityMap:de,transmission:kt,transmissionMap:N,thicknessMap:Mt,gradientMap:j,opaque:x.transparent===!1&&x.blending===hr&&x.alphaToCoverage===!1,alphaMap:ct,alphaTest:wt,alphaHash:H,combine:x.combine,mapUv:Et&&y(x.map.channel),aoMapUv:D&&y(x.aoMap.channel),lightMapUv:se&&y(x.lightMap.channel),bumpMapUv:re&&y(x.bumpMap.channel),normalMapUv:jt&&y(x.normalMap.channel),displacementMapUv:Nt&&y(x.displacementMap.channel),emissiveMapUv:Wt&&y(x.emissiveMap.channel),metalnessMapUv:Bt&&y(x.metalnessMap.channel),roughnessMapUv:C&&y(x.roughnessMap.channel),anisotropyMapUv:vt&&y(x.anisotropyMap.channel),clearcoatMapUv:yt&&y(x.clearcoatMap.channel),clearcoatNormalMapUv:Ht&&y(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:lt&&y(x.clearcoatRoughnessMap.channel),iridescenceMapUv:xt&&y(x.iridescenceMap.channel),iridescenceThicknessMapUv:At&&y(x.iridescenceThicknessMap.channel),sheenColorMapUv:Dt&&y(x.sheenColorMap.channel),sheenRoughnessMapUv:St&&y(x.sheenRoughnessMap.channel),specularMapUv:zt&&y(x.specularMap.channel),specularColorMapUv:qt&&y(x.specularColorMap.channel),specularIntensityMapUv:de&&y(x.specularIntensityMap.channel),transmissionMapUv:N&&y(x.transmissionMap.channel),thicknessMapUv:Mt&&y(x.thicknessMap.channel),alphaMapUv:ct&&y(x.alphaMap.channel),vertexTangents:!!q.attributes.tangent&&(jt||T),vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!q.attributes.color&&q.attributes.color.itemSize===4,pointsUvs:I.isPoints===!0&&!!q.attributes.uv&&(Et||ct),fog:!!U,useFog:x.fog===!0,fogExp2:!!U&&U.isFogExp2,flatShading:x.flatShading===!0,sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:d,reverseDepthBuffer:It,skinning:I.isSkinnedMesh===!0,morphTargets:q.morphAttributes.position!==void 0,morphNormals:q.morphAttributes.normal!==void 0,morphColors:q.morphAttributes.color!==void 0,morphTargetsCount:Z,morphTextureStride:pt,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:x.dithering,shadowMapEnabled:i.shadowMap.enabled&&P.length>0,shadowMapType:i.shadowMap.type,toneMapping:We,decodeVideoTexture:Et&&x.map.isVideoTexture===!0&&De.getTransfer(x.map.colorSpace)===Fe,decodeVideoTextureEmissive:Wt&&x.emissiveMap.isVideoTexture===!0&&De.getTransfer(x.emissiveMap.colorSpace)===Fe,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===Pn,flipSided:x.side===Dn,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:ie&&x.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ie&&x.extensions.multiDraw===!0||ut)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return rn.vertexUv1s=c.has(1),rn.vertexUv2s=c.has(2),rn.vertexUv3s=c.has(3),c.clear(),rn}function p(x){const M=[];if(x.shaderID?M.push(x.shaderID):(M.push(x.customVertexShaderID),M.push(x.customFragmentShaderID)),x.defines!==void 0)for(const P in x.defines)M.push(P),M.push(x.defines[P]);return x.isRawShaderMaterial===!1&&(b(M,x),_(M,x),M.push(i.outputColorSpace)),M.push(x.customProgramCacheKey),M.join()}function b(x,M){x.push(M.precision),x.push(M.outputColorSpace),x.push(M.envMapMode),x.push(M.envMapCubeUVHeight),x.push(M.mapUv),x.push(M.alphaMapUv),x.push(M.lightMapUv),x.push(M.aoMapUv),x.push(M.bumpMapUv),x.push(M.normalMapUv),x.push(M.displacementMapUv),x.push(M.emissiveMapUv),x.push(M.metalnessMapUv),x.push(M.roughnessMapUv),x.push(M.anisotropyMapUv),x.push(M.clearcoatMapUv),x.push(M.clearcoatNormalMapUv),x.push(M.clearcoatRoughnessMapUv),x.push(M.iridescenceMapUv),x.push(M.iridescenceThicknessMapUv),x.push(M.sheenColorMapUv),x.push(M.sheenRoughnessMapUv),x.push(M.specularMapUv),x.push(M.specularColorMapUv),x.push(M.specularIntensityMapUv),x.push(M.transmissionMapUv),x.push(M.thicknessMapUv),x.push(M.combine),x.push(M.fogExp2),x.push(M.sizeAttenuation),x.push(M.morphTargetsCount),x.push(M.morphAttributeCount),x.push(M.numDirLights),x.push(M.numPointLights),x.push(M.numSpotLights),x.push(M.numSpotLightMaps),x.push(M.numHemiLights),x.push(M.numRectAreaLights),x.push(M.numDirLightShadows),x.push(M.numPointLightShadows),x.push(M.numSpotLightShadows),x.push(M.numSpotLightShadowsWithMaps),x.push(M.numLightProbes),x.push(M.shadowMapType),x.push(M.toneMapping),x.push(M.numClippingPlanes),x.push(M.numClipIntersection),x.push(M.depthPacking)}function _(x,M){o.disableAll(),M.supportsVertexTextures&&o.enable(0),M.instancing&&o.enable(1),M.instancingColor&&o.enable(2),M.instancingMorph&&o.enable(3),M.matcap&&o.enable(4),M.envMap&&o.enable(5),M.normalMapObjectSpace&&o.enable(6),M.normalMapTangentSpace&&o.enable(7),M.clearcoat&&o.enable(8),M.iridescence&&o.enable(9),M.alphaTest&&o.enable(10),M.vertexColors&&o.enable(11),M.vertexAlphas&&o.enable(12),M.vertexUv1s&&o.enable(13),M.vertexUv2s&&o.enable(14),M.vertexUv3s&&o.enable(15),M.vertexTangents&&o.enable(16),M.anisotropy&&o.enable(17),M.alphaHash&&o.enable(18),M.batching&&o.enable(19),M.dispersion&&o.enable(20),M.batchingColor&&o.enable(21),x.push(o.mask),o.disableAll(),M.fog&&o.enable(0),M.useFog&&o.enable(1),M.flatShading&&o.enable(2),M.logarithmicDepthBuffer&&o.enable(3),M.reverseDepthBuffer&&o.enable(4),M.skinning&&o.enable(5),M.morphTargets&&o.enable(6),M.morphNormals&&o.enable(7),M.morphColors&&o.enable(8),M.premultipliedAlpha&&o.enable(9),M.shadowMapEnabled&&o.enable(10),M.doubleSided&&o.enable(11),M.flipSided&&o.enable(12),M.useDepthPacking&&o.enable(13),M.dithering&&o.enable(14),M.transmission&&o.enable(15),M.sheen&&o.enable(16),M.opaque&&o.enable(17),M.pointsUvs&&o.enable(18),M.decodeVideoTexture&&o.enable(19),M.decodeVideoTextureEmissive&&o.enable(20),M.alphaToCoverage&&o.enable(21),x.push(o.mask)}function v(x){const M=g[x.type];let P;if(M){const R=gi[M];P=x0.clone(R.uniforms)}else P=x.uniforms;return P}function S(x,M){let P;for(let R=0,I=h.length;R<I;R++){const U=h[R];if(U.cacheKey===M){P=U,++P.usedTimes;break}}return P===void 0&&(P=new Py(i,M,x,r),h.push(P)),P}function w(x){if(--x.usedTimes===0){const M=h.indexOf(x);h[M]=h[h.length-1],h.pop(),x.destroy()}}function E(x){l.remove(x)}function k(){l.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:v,acquireProgram:S,releaseProgram:w,releaseShaderCache:E,programs:h,dispose:k}}function By(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function Oy(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function Fd(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Ud(){const i=[];let t=0;const e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(d,u,f,g,y,m){let p=i[t];return p===void 0?(p={id:d.id,object:d,geometry:u,material:f,groupOrder:g,renderOrder:d.renderOrder,z:y,group:m},i[t]=p):(p.id=d.id,p.object=d,p.geometry=u,p.material=f,p.groupOrder=g,p.renderOrder=d.renderOrder,p.z=y,p.group=m),t++,p}function o(d,u,f,g,y,m){const p=a(d,u,f,g,y,m);f.transmission>0?n.push(p):f.transparent===!0?s.push(p):e.push(p)}function l(d,u,f,g,y,m){const p=a(d,u,f,g,y,m);f.transmission>0?n.unshift(p):f.transparent===!0?s.unshift(p):e.unshift(p)}function c(d,u){e.length>1&&e.sort(d||Oy),n.length>1&&n.sort(u||Fd),s.length>1&&s.sort(u||Fd)}function h(){for(let d=t,u=i.length;d<u;d++){const f=i[d];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:o,unshift:l,finish:h,sort:c}}function Fy(){let i=new WeakMap;function t(n,s){const r=i.get(n);let a;return r===void 0?(a=new Ud,i.set(n,[a])):s>=r.length?(a=new Ud,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function Uy(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new L,color:new Tt};break;case"SpotLight":e={position:new L,direction:new L,color:new Tt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new L,color:new Tt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new L,skyColor:new Tt,groundColor:new Tt};break;case"RectAreaLight":e={color:new Tt,position:new L,halfWidth:new L,halfHeight:new L};break}return i[t.id]=e,e}}}function zy(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Pt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Pt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Pt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}let Gy=0;function Hy(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function Vy(i){const t=new Uy,e=zy(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new L);const s=new L,r=new Le,a=new Le;function o(c){let h=0,d=0,u=0;for(let x=0;x<9;x++)n.probe[x].set(0,0,0);let f=0,g=0,y=0,m=0,p=0,b=0,_=0,v=0,S=0,w=0,E=0;c.sort(Hy);for(let x=0,M=c.length;x<M;x++){const P=c[x],R=P.color,I=P.intensity,U=P.distance,q=P.shadow&&P.shadow.map?P.shadow.map.texture:null;if(P.isAmbientLight)h+=R.r*I,d+=R.g*I,u+=R.b*I;else if(P.isLightProbe){for(let V=0;V<9;V++)n.probe[V].addScaledVector(P.sh.coefficients[V],I);E++}else if(P.isDirectionalLight){const V=t.get(P);if(V.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){const X=P.shadow,W=e.get(P);W.shadowIntensity=X.intensity,W.shadowBias=X.bias,W.shadowNormalBias=X.normalBias,W.shadowRadius=X.radius,W.shadowMapSize=X.mapSize,n.directionalShadow[f]=W,n.directionalShadowMap[f]=q,n.directionalShadowMatrix[f]=P.shadow.matrix,b++}n.directional[f]=V,f++}else if(P.isSpotLight){const V=t.get(P);V.position.setFromMatrixPosition(P.matrixWorld),V.color.copy(R).multiplyScalar(I),V.distance=U,V.coneCos=Math.cos(P.angle),V.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),V.decay=P.decay,n.spot[y]=V;const X=P.shadow;if(P.map&&(n.spotLightMap[S]=P.map,S++,X.updateMatrices(P),P.castShadow&&w++),n.spotLightMatrix[y]=X.matrix,P.castShadow){const W=e.get(P);W.shadowIntensity=X.intensity,W.shadowBias=X.bias,W.shadowNormalBias=X.normalBias,W.shadowRadius=X.radius,W.shadowMapSize=X.mapSize,n.spotShadow[y]=W,n.spotShadowMap[y]=q,v++}y++}else if(P.isRectAreaLight){const V=t.get(P);V.color.copy(R).multiplyScalar(I),V.halfWidth.set(P.width*.5,0,0),V.halfHeight.set(0,P.height*.5,0),n.rectArea[m]=V,m++}else if(P.isPointLight){const V=t.get(P);if(V.color.copy(P.color).multiplyScalar(P.intensity),V.distance=P.distance,V.decay=P.decay,P.castShadow){const X=P.shadow,W=e.get(P);W.shadowIntensity=X.intensity,W.shadowBias=X.bias,W.shadowNormalBias=X.normalBias,W.shadowRadius=X.radius,W.shadowMapSize=X.mapSize,W.shadowCameraNear=X.camera.near,W.shadowCameraFar=X.camera.far,n.pointShadow[g]=W,n.pointShadowMap[g]=q,n.pointShadowMatrix[g]=P.shadow.matrix,_++}n.point[g]=V,g++}else if(P.isHemisphereLight){const V=t.get(P);V.skyColor.copy(P.color).multiplyScalar(I),V.groundColor.copy(P.groundColor).multiplyScalar(I),n.hemi[p]=V,p++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ct.LTC_FLOAT_1,n.rectAreaLTC2=Ct.LTC_FLOAT_2):(n.rectAreaLTC1=Ct.LTC_HALF_1,n.rectAreaLTC2=Ct.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=d,n.ambient[2]=u;const k=n.hash;(k.directionalLength!==f||k.pointLength!==g||k.spotLength!==y||k.rectAreaLength!==m||k.hemiLength!==p||k.numDirectionalShadows!==b||k.numPointShadows!==_||k.numSpotShadows!==v||k.numSpotMaps!==S||k.numLightProbes!==E)&&(n.directional.length=f,n.spot.length=y,n.rectArea.length=m,n.point.length=g,n.hemi.length=p,n.directionalShadow.length=b,n.directionalShadowMap.length=b,n.pointShadow.length=_,n.pointShadowMap.length=_,n.spotShadow.length=v,n.spotShadowMap.length=v,n.directionalShadowMatrix.length=b,n.pointShadowMatrix.length=_,n.spotLightMatrix.length=v+S-w,n.spotLightMap.length=S,n.numSpotLightShadowsWithMaps=w,n.numLightProbes=E,k.directionalLength=f,k.pointLength=g,k.spotLength=y,k.rectAreaLength=m,k.hemiLength=p,k.numDirectionalShadows=b,k.numPointShadows=_,k.numSpotShadows=v,k.numSpotMaps=S,k.numLightProbes=E,n.version=Gy++)}function l(c,h){let d=0,u=0,f=0,g=0,y=0;const m=h.matrixWorldInverse;for(let p=0,b=c.length;p<b;p++){const _=c[p];if(_.isDirectionalLight){const v=n.directional[d];v.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(m),d++}else if(_.isSpotLight){const v=n.spot[f];v.position.setFromMatrixPosition(_.matrixWorld),v.position.applyMatrix4(m),v.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(m),f++}else if(_.isRectAreaLight){const v=n.rectArea[g];v.position.setFromMatrixPosition(_.matrixWorld),v.position.applyMatrix4(m),a.identity(),r.copy(_.matrixWorld),r.premultiply(m),a.extractRotation(r),v.halfWidth.set(_.width*.5,0,0),v.halfHeight.set(0,_.height*.5,0),v.halfWidth.applyMatrix4(a),v.halfHeight.applyMatrix4(a),g++}else if(_.isPointLight){const v=n.point[u];v.position.setFromMatrixPosition(_.matrixWorld),v.position.applyMatrix4(m),u++}else if(_.isHemisphereLight){const v=n.hemi[y];v.direction.setFromMatrixPosition(_.matrixWorld),v.direction.transformDirection(m),y++}}}return{setup:o,setupView:l,state:n}}function zd(i){const t=new Vy(i),e=[],n=[];function s(h){c.camera=h,e.length=0,n.length=0}function r(h){e.push(h)}function a(h){n.push(h)}function o(){t.setup(e)}function l(h){t.setupView(e,h)}const c={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:o,setupLightsView:l,pushLight:r,pushShadow:a}}function Wy(i){let t=new WeakMap;function e(s,r=0){const a=t.get(s);let o;return a===void 0?(o=new zd(i),t.set(s,[o])):r>=a.length?(o=new zd(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}const $y=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Xy=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function qy(i,t,e){let n=new Yc;const s=new Pt,r=new Pt,a=new Ue,o=new pm({depthPacking:Rp}),l=new mm,c={},h=e.maxTextureSize,d={[as]:Dn,[Dn]:as,[Pn]:Pn},u=new Gi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Pt},radius:{value:4}},vertexShader:$y,fragmentShader:Xy}),f=u.clone();f.defines.HORIZONTAL_PASS=1;const g=new fn;g.setAttribute("position",new Fn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const y=new B(g,u),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=xu;let p=this.type;this.render=function(w,E,k){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||w.length===0)return;const x=i.getRenderTarget(),M=i.getActiveCubeFace(),P=i.getActiveMipmapLevel(),R=i.state;R.setBlending(ns),R.buffers.color.setClear(1,1,1,1),R.buffers.depth.setTest(!0),R.setScissorTest(!1);const I=p!==Li&&this.type===Li,U=p===Li&&this.type!==Li;for(let q=0,V=w.length;q<V;q++){const X=w[q],W=X.shadow;if(W===void 0){console.warn("THREE.WebGLShadowMap:",X,"has no shadow.");continue}if(W.autoUpdate===!1&&W.needsUpdate===!1)continue;s.copy(W.mapSize);const it=W.getFrameExtents();if(s.multiply(it),r.copy(W.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/it.x),s.x=r.x*it.x,W.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/it.y),s.y=r.y*it.y,W.mapSize.y=r.y)),W.map===null||I===!0||U===!0){const Z=this.type!==Li?{minFilter:Yn,magFilter:Yn}:{};W.map!==null&&W.map.dispose(),W.map=new os(s.x,s.y,Z),W.map.texture.name=X.name+".shadowMap",W.camera.updateProjectionMatrix()}i.setRenderTarget(W.map),i.clear();const bt=W.getViewportCount();for(let Z=0;Z<bt;Z++){const pt=W.getViewport(Z);a.set(r.x*pt.x,r.y*pt.y,r.x*pt.z,r.y*pt.w),R.viewport(a),W.updateMatrices(X,Z),n=W.getFrustum(),v(E,k,W.camera,X,this.type)}W.isPointLightShadow!==!0&&this.type===Li&&b(W,k),W.needsUpdate=!1}p=this.type,m.needsUpdate=!1,i.setRenderTarget(x,M,P)};function b(w,E){const k=t.update(y);u.defines.VSM_SAMPLES!==w.blurSamples&&(u.defines.VSM_SAMPLES=w.blurSamples,f.defines.VSM_SAMPLES=w.blurSamples,u.needsUpdate=!0,f.needsUpdate=!0),w.mapPass===null&&(w.mapPass=new os(s.x,s.y)),u.uniforms.shadow_pass.value=w.map.texture,u.uniforms.resolution.value=w.mapSize,u.uniforms.radius.value=w.radius,i.setRenderTarget(w.mapPass),i.clear(),i.renderBufferDirect(E,null,k,u,y,null),f.uniforms.shadow_pass.value=w.mapPass.texture,f.uniforms.resolution.value=w.mapSize,f.uniforms.radius.value=w.radius,i.setRenderTarget(w.map),i.clear(),i.renderBufferDirect(E,null,k,f,y,null)}function _(w,E,k,x){let M=null;const P=k.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(P!==void 0)M=P;else if(M=k.isPointLight===!0?l:o,i.localClippingEnabled&&E.clipShadows===!0&&Array.isArray(E.clippingPlanes)&&E.clippingPlanes.length!==0||E.displacementMap&&E.displacementScale!==0||E.alphaMap&&E.alphaTest>0||E.map&&E.alphaTest>0){const R=M.uuid,I=E.uuid;let U=c[R];U===void 0&&(U={},c[R]=U);let q=U[I];q===void 0&&(q=M.clone(),U[I]=q,E.addEventListener("dispose",S)),M=q}if(M.visible=E.visible,M.wireframe=E.wireframe,x===Li?M.side=E.shadowSide!==null?E.shadowSide:E.side:M.side=E.shadowSide!==null?E.shadowSide:d[E.side],M.alphaMap=E.alphaMap,M.alphaTest=E.alphaTest,M.map=E.map,M.clipShadows=E.clipShadows,M.clippingPlanes=E.clippingPlanes,M.clipIntersection=E.clipIntersection,M.displacementMap=E.displacementMap,M.displacementScale=E.displacementScale,M.displacementBias=E.displacementBias,M.wireframeLinewidth=E.wireframeLinewidth,M.linewidth=E.linewidth,k.isPointLight===!0&&M.isMeshDistanceMaterial===!0){const R=i.properties.get(M);R.light=k}return M}function v(w,E,k,x,M){if(w.visible===!1)return;if(w.layers.test(E.layers)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&M===Li)&&(!w.frustumCulled||n.intersectsObject(w))){w.modelViewMatrix.multiplyMatrices(k.matrixWorldInverse,w.matrixWorld);const I=t.update(w),U=w.material;if(Array.isArray(U)){const q=I.groups;for(let V=0,X=q.length;V<X;V++){const W=q[V],it=U[W.materialIndex];if(it&&it.visible){const bt=_(w,it,x,M);w.onBeforeShadow(i,w,E,k,I,bt,W),i.renderBufferDirect(k,null,I,bt,w,W),w.onAfterShadow(i,w,E,k,I,bt,W)}}}else if(U.visible){const q=_(w,U,x,M);w.onBeforeShadow(i,w,E,k,I,q,null),i.renderBufferDirect(k,null,I,q,w,null),w.onAfterShadow(i,w,E,k,I,q,null)}}const R=w.children;for(let I=0,U=R.length;I<U;I++)v(R[I],E,k,x,M)}function S(w){w.target.removeEventListener("dispose",S);for(const k in c){const x=c[k],M=w.target.uuid;M in x&&(x[M].dispose(),delete x[M])}}}const Ky={[Pl]:Dl,[Ll]:Bl,[Il]:Ol,[gr]:Nl,[Dl]:Pl,[Bl]:Ll,[Ol]:Il,[Nl]:gr};function Yy(i,t){function e(){let N=!1;const Mt=new Ue;let j=null;const ct=new Ue(0,0,0,0);return{setMask:function(wt){j!==wt&&!N&&(i.colorMask(wt,wt,wt,wt),j=wt)},setLocked:function(wt){N=wt},setClear:function(wt,H,ie,We,rn){rn===!0&&(wt*=We,H*=We,ie*=We),Mt.set(wt,H,ie,We),ct.equals(Mt)===!1&&(i.clearColor(wt,H,ie,We),ct.copy(Mt))},reset:function(){N=!1,j=null,ct.set(-1,0,0,0)}}}function n(){let N=!1,Mt=!1,j=null,ct=null,wt=null;return{setReversed:function(H){if(Mt!==H){const ie=t.get("EXT_clip_control");Mt?ie.clipControlEXT(ie.LOWER_LEFT_EXT,ie.ZERO_TO_ONE_EXT):ie.clipControlEXT(ie.LOWER_LEFT_EXT,ie.NEGATIVE_ONE_TO_ONE_EXT);const We=wt;wt=null,this.setClear(We)}Mt=H},getReversed:function(){return Mt},setTest:function(H){H?et(i.DEPTH_TEST):It(i.DEPTH_TEST)},setMask:function(H){j!==H&&!N&&(i.depthMask(H),j=H)},setFunc:function(H){if(Mt&&(H=Ky[H]),ct!==H){switch(H){case Pl:i.depthFunc(i.NEVER);break;case Dl:i.depthFunc(i.ALWAYS);break;case Ll:i.depthFunc(i.LESS);break;case gr:i.depthFunc(i.LEQUAL);break;case Il:i.depthFunc(i.EQUAL);break;case Nl:i.depthFunc(i.GEQUAL);break;case Bl:i.depthFunc(i.GREATER);break;case Ol:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}ct=H}},setLocked:function(H){N=H},setClear:function(H){wt!==H&&(Mt&&(H=1-H),i.clearDepth(H),wt=H)},reset:function(){N=!1,j=null,ct=null,wt=null,Mt=!1}}}function s(){let N=!1,Mt=null,j=null,ct=null,wt=null,H=null,ie=null,We=null,rn=null;return{setTest:function(Ce){N||(Ce?et(i.STENCIL_TEST):It(i.STENCIL_TEST))},setMask:function(Ce){Mt!==Ce&&!N&&(i.stencilMask(Ce),Mt=Ce)},setFunc:function(Ce,Tn,zn){(j!==Ce||ct!==Tn||wt!==zn)&&(i.stencilFunc(Ce,Tn,zn),j=Ce,ct=Tn,wt=zn)},setOp:function(Ce,Tn,zn){(H!==Ce||ie!==Tn||We!==zn)&&(i.stencilOp(Ce,Tn,zn),H=Ce,ie=Tn,We=zn)},setLocked:function(Ce){N=Ce},setClear:function(Ce){rn!==Ce&&(i.clearStencil(Ce),rn=Ce)},reset:function(){N=!1,Mt=null,j=null,ct=null,wt=null,H=null,ie=null,We=null,rn=null}}}const r=new e,a=new n,o=new s,l=new WeakMap,c=new WeakMap;let h={},d={},u=new WeakMap,f=[],g=null,y=!1,m=null,p=null,b=null,_=null,v=null,S=null,w=null,E=new Tt(0,0,0),k=0,x=!1,M=null,P=null,R=null,I=null,U=null;const q=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let V=!1,X=0;const W=i.getParameter(i.VERSION);W.indexOf("WebGL")!==-1?(X=parseFloat(/^WebGL (\d)/.exec(W)[1]),V=X>=1):W.indexOf("OpenGL ES")!==-1&&(X=parseFloat(/^OpenGL ES (\d)/.exec(W)[1]),V=X>=2);let it=null,bt={};const Z=i.getParameter(i.SCISSOR_BOX),pt=i.getParameter(i.VIEWPORT),Ot=new Ue().fromArray(Z),K=new Ue().fromArray(pt);function Q(N,Mt,j,ct){const wt=new Uint8Array(4),H=i.createTexture();i.bindTexture(N,H),i.texParameteri(N,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(N,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let ie=0;ie<j;ie++)N===i.TEXTURE_3D||N===i.TEXTURE_2D_ARRAY?i.texImage3D(Mt,0,i.RGBA,1,1,ct,0,i.RGBA,i.UNSIGNED_BYTE,wt):i.texImage2D(Mt+ie,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,wt);return H}const ht={};ht[i.TEXTURE_2D]=Q(i.TEXTURE_2D,i.TEXTURE_2D,1),ht[i.TEXTURE_CUBE_MAP]=Q(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),ht[i.TEXTURE_2D_ARRAY]=Q(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),ht[i.TEXTURE_3D]=Q(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),et(i.DEPTH_TEST),a.setFunc(gr),re(!1),jt(wh),et(i.CULL_FACE),D(ns);function et(N){h[N]!==!0&&(i.enable(N),h[N]=!0)}function It(N){h[N]!==!1&&(i.disable(N),h[N]=!1)}function mt(N,Mt){return d[N]!==Mt?(i.bindFramebuffer(N,Mt),d[N]=Mt,N===i.DRAW_FRAMEBUFFER&&(d[i.FRAMEBUFFER]=Mt),N===i.FRAMEBUFFER&&(d[i.DRAW_FRAMEBUFFER]=Mt),!0):!1}function ut(N,Mt){let j=f,ct=!1;if(N){j=u.get(Mt),j===void 0&&(j=[],u.set(Mt,j));const wt=N.textures;if(j.length!==wt.length||j[0]!==i.COLOR_ATTACHMENT0){for(let H=0,ie=wt.length;H<ie;H++)j[H]=i.COLOR_ATTACHMENT0+H;j.length=wt.length,ct=!0}}else j[0]!==i.BACK&&(j[0]=i.BACK,ct=!0);ct&&i.drawBuffers(j)}function Et(N){return g!==N?(i.useProgram(N),g=N,!0):!1}const _t={[Es]:i.FUNC_ADD,[ep]:i.FUNC_SUBTRACT,[np]:i.FUNC_REVERSE_SUBTRACT};_t[ip]=i.MIN,_t[sp]=i.MAX;const ne={[rp]:i.ZERO,[ap]:i.ONE,[op]:i.SRC_COLOR,[Cl]:i.SRC_ALPHA,[fp]:i.SRC_ALPHA_SATURATE,[dp]:i.DST_COLOR,[cp]:i.DST_ALPHA,[lp]:i.ONE_MINUS_SRC_COLOR,[kl]:i.ONE_MINUS_SRC_ALPHA,[up]:i.ONE_MINUS_DST_COLOR,[hp]:i.ONE_MINUS_DST_ALPHA,[pp]:i.CONSTANT_COLOR,[mp]:i.ONE_MINUS_CONSTANT_COLOR,[gp]:i.CONSTANT_ALPHA,[_p]:i.ONE_MINUS_CONSTANT_ALPHA};function D(N,Mt,j,ct,wt,H,ie,We,rn,Ce){if(N===ns){y===!0&&(It(i.BLEND),y=!1);return}if(y===!1&&(et(i.BLEND),y=!0),N!==tp){if(N!==m||Ce!==x){if((p!==Es||v!==Es)&&(i.blendEquation(i.FUNC_ADD),p=Es,v=Es),Ce)switch(N){case hr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ia:i.blendFunc(i.ONE,i.ONE);break;case Th:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Eh:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",N);break}else switch(N){case hr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ia:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case Th:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Eh:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",N);break}b=null,_=null,S=null,w=null,E.set(0,0,0),k=0,m=N,x=Ce}return}wt=wt||Mt,H=H||j,ie=ie||ct,(Mt!==p||wt!==v)&&(i.blendEquationSeparate(_t[Mt],_t[wt]),p=Mt,v=wt),(j!==b||ct!==_||H!==S||ie!==w)&&(i.blendFuncSeparate(ne[j],ne[ct],ne[H],ne[ie]),b=j,_=ct,S=H,w=ie),(We.equals(E)===!1||rn!==k)&&(i.blendColor(We.r,We.g,We.b,rn),E.copy(We),k=rn),m=N,x=!1}function se(N,Mt){N.side===Pn?It(i.CULL_FACE):et(i.CULL_FACE);let j=N.side===Dn;Mt&&(j=!j),re(j),N.blending===hr&&N.transparent===!1?D(ns):D(N.blending,N.blendEquation,N.blendSrc,N.blendDst,N.blendEquationAlpha,N.blendSrcAlpha,N.blendDstAlpha,N.blendColor,N.blendAlpha,N.premultipliedAlpha),a.setFunc(N.depthFunc),a.setTest(N.depthTest),a.setMask(N.depthWrite),r.setMask(N.colorWrite);const ct=N.stencilWrite;o.setTest(ct),ct&&(o.setMask(N.stencilWriteMask),o.setFunc(N.stencilFunc,N.stencilRef,N.stencilFuncMask),o.setOp(N.stencilFail,N.stencilZFail,N.stencilZPass)),Wt(N.polygonOffset,N.polygonOffsetFactor,N.polygonOffsetUnits),N.alphaToCoverage===!0?et(i.SAMPLE_ALPHA_TO_COVERAGE):It(i.SAMPLE_ALPHA_TO_COVERAGE)}function re(N){M!==N&&(N?i.frontFace(i.CW):i.frontFace(i.CCW),M=N)}function jt(N){N!==jf?(et(i.CULL_FACE),N!==P&&(N===wh?i.cullFace(i.BACK):N===Qf?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):It(i.CULL_FACE),P=N}function Nt(N){N!==R&&(V&&i.lineWidth(N),R=N)}function Wt(N,Mt,j){N?(et(i.POLYGON_OFFSET_FILL),(I!==Mt||U!==j)&&(i.polygonOffset(Mt,j),I=Mt,U=j)):It(i.POLYGON_OFFSET_FILL)}function Bt(N){N?et(i.SCISSOR_TEST):It(i.SCISSOR_TEST)}function C(N){N===void 0&&(N=i.TEXTURE0+q-1),it!==N&&(i.activeTexture(N),it=N)}function T(N,Mt,j){j===void 0&&(it===null?j=i.TEXTURE0+q-1:j=it);let ct=bt[j];ct===void 0&&(ct={type:void 0,texture:void 0},bt[j]=ct),(ct.type!==N||ct.texture!==Mt)&&(it!==j&&(i.activeTexture(j),it=j),i.bindTexture(N,Mt||ht[N]),ct.type=N,ct.texture=Mt)}function $(){const N=bt[it];N!==void 0&&N.type!==void 0&&(i.bindTexture(N.type,null),N.type=void 0,N.texture=void 0)}function nt(){try{i.compressedTexImage2D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function dt(){try{i.compressedTexImage3D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function at(){try{i.texSubImage2D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function kt(){try{i.texSubImage3D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function vt(){try{i.compressedTexSubImage2D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function yt(){try{i.compressedTexSubImage3D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Ht(){try{i.texStorage2D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function lt(){try{i.texStorage3D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function xt(){try{i.texImage2D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function At(){try{i.texImage3D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Dt(N){Ot.equals(N)===!1&&(i.scissor(N.x,N.y,N.z,N.w),Ot.copy(N))}function St(N){K.equals(N)===!1&&(i.viewport(N.x,N.y,N.z,N.w),K.copy(N))}function zt(N,Mt){let j=c.get(Mt);j===void 0&&(j=new WeakMap,c.set(Mt,j));let ct=j.get(N);ct===void 0&&(ct=i.getUniformBlockIndex(Mt,N.name),j.set(N,ct))}function qt(N,Mt){const ct=c.get(Mt).get(N);l.get(Mt)!==ct&&(i.uniformBlockBinding(Mt,ct,N.__bindingPointIndex),l.set(Mt,ct))}function de(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},it=null,bt={},d={},u=new WeakMap,f=[],g=null,y=!1,m=null,p=null,b=null,_=null,v=null,S=null,w=null,E=new Tt(0,0,0),k=0,x=!1,M=null,P=null,R=null,I=null,U=null,Ot.set(0,0,i.canvas.width,i.canvas.height),K.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:et,disable:It,bindFramebuffer:mt,drawBuffers:ut,useProgram:Et,setBlending:D,setMaterial:se,setFlipSided:re,setCullFace:jt,setLineWidth:Nt,setPolygonOffset:Wt,setScissorTest:Bt,activeTexture:C,bindTexture:T,unbindTexture:$,compressedTexImage2D:nt,compressedTexImage3D:dt,texImage2D:xt,texImage3D:At,updateUBOMapping:zt,uniformBlockBinding:qt,texStorage2D:Ht,texStorage3D:lt,texSubImage2D:at,texSubImage3D:kt,compressedTexSubImage2D:vt,compressedTexSubImage3D:yt,scissor:Dt,viewport:St,reset:de}}function Zy(i,t,e,n,s,r,a){const o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Pt,h=new WeakMap;let d;const u=new WeakMap;let f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(C,T){return f?new OffscreenCanvas(C,T):yo("canvas")}function y(C,T,$){let nt=1;const dt=Bt(C);if((dt.width>$||dt.height>$)&&(nt=$/Math.max(dt.width,dt.height)),nt<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){const at=Math.floor(nt*dt.width),kt=Math.floor(nt*dt.height);d===void 0&&(d=g(at,kt));const vt=T?g(at,kt):d;return vt.width=at,vt.height=kt,vt.getContext("2d").drawImage(C,0,0,at,kt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+dt.width+"x"+dt.height+") to ("+at+"x"+kt+")."),vt}else return"data"in C&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+dt.width+"x"+dt.height+")."),C;return C}function m(C){return C.generateMipmaps}function p(C){i.generateMipmap(C)}function b(C){return C.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?i.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function _(C,T,$,nt,dt=!1){if(C!==null){if(i[C]!==void 0)return i[C];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let at=T;if(T===i.RED&&($===i.FLOAT&&(at=i.R32F),$===i.HALF_FLOAT&&(at=i.R16F),$===i.UNSIGNED_BYTE&&(at=i.R8)),T===i.RED_INTEGER&&($===i.UNSIGNED_BYTE&&(at=i.R8UI),$===i.UNSIGNED_SHORT&&(at=i.R16UI),$===i.UNSIGNED_INT&&(at=i.R32UI),$===i.BYTE&&(at=i.R8I),$===i.SHORT&&(at=i.R16I),$===i.INT&&(at=i.R32I)),T===i.RG&&($===i.FLOAT&&(at=i.RG32F),$===i.HALF_FLOAT&&(at=i.RG16F),$===i.UNSIGNED_BYTE&&(at=i.RG8)),T===i.RG_INTEGER&&($===i.UNSIGNED_BYTE&&(at=i.RG8UI),$===i.UNSIGNED_SHORT&&(at=i.RG16UI),$===i.UNSIGNED_INT&&(at=i.RG32UI),$===i.BYTE&&(at=i.RG8I),$===i.SHORT&&(at=i.RG16I),$===i.INT&&(at=i.RG32I)),T===i.RGB_INTEGER&&($===i.UNSIGNED_BYTE&&(at=i.RGB8UI),$===i.UNSIGNED_SHORT&&(at=i.RGB16UI),$===i.UNSIGNED_INT&&(at=i.RGB32UI),$===i.BYTE&&(at=i.RGB8I),$===i.SHORT&&(at=i.RGB16I),$===i.INT&&(at=i.RGB32I)),T===i.RGBA_INTEGER&&($===i.UNSIGNED_BYTE&&(at=i.RGBA8UI),$===i.UNSIGNED_SHORT&&(at=i.RGBA16UI),$===i.UNSIGNED_INT&&(at=i.RGBA32UI),$===i.BYTE&&(at=i.RGBA8I),$===i.SHORT&&(at=i.RGBA16I),$===i.INT&&(at=i.RGBA32I)),T===i.RGB&&$===i.UNSIGNED_INT_5_9_9_9_REV&&(at=i.RGB9_E5),T===i.RGBA){const kt=dt?_o:De.getTransfer(nt);$===i.FLOAT&&(at=i.RGBA32F),$===i.HALF_FLOAT&&(at=i.RGBA16F),$===i.UNSIGNED_BYTE&&(at=kt===Fe?i.SRGB8_ALPHA8:i.RGBA8),$===i.UNSIGNED_SHORT_4_4_4_4&&(at=i.RGBA4),$===i.UNSIGNED_SHORT_5_5_5_1&&(at=i.RGB5_A1)}return(at===i.R16F||at===i.R32F||at===i.RG16F||at===i.RG32F||at===i.RGBA16F||at===i.RGBA32F)&&t.get("EXT_color_buffer_float"),at}function v(C,T){let $;return C?T===null||T===ks||T===yr?$=i.DEPTH24_STENCIL8:T===vi?$=i.DEPTH32F_STENCIL8:T===sa&&($=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===ks||T===yr?$=i.DEPTH_COMPONENT24:T===vi?$=i.DEPTH_COMPONENT32F:T===sa&&($=i.DEPTH_COMPONENT16),$}function S(C,T){return m(C)===!0||C.isFramebufferTexture&&C.minFilter!==Yn&&C.minFilter!==On?Math.log2(Math.max(T.width,T.height))+1:C.mipmaps!==void 0&&C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?T.mipmaps.length:1}function w(C){const T=C.target;T.removeEventListener("dispose",w),k(T),T.isVideoTexture&&h.delete(T)}function E(C){const T=C.target;T.removeEventListener("dispose",E),M(T)}function k(C){const T=n.get(C);if(T.__webglInit===void 0)return;const $=C.source,nt=u.get($);if(nt){const dt=nt[T.__cacheKey];dt.usedTimes--,dt.usedTimes===0&&x(C),Object.keys(nt).length===0&&u.delete($)}n.remove(C)}function x(C){const T=n.get(C);i.deleteTexture(T.__webglTexture);const $=C.source,nt=u.get($);delete nt[T.__cacheKey],a.memory.textures--}function M(C){const T=n.get(C);if(C.depthTexture&&(C.depthTexture.dispose(),n.remove(C.depthTexture)),C.isWebGLCubeRenderTarget)for(let nt=0;nt<6;nt++){if(Array.isArray(T.__webglFramebuffer[nt]))for(let dt=0;dt<T.__webglFramebuffer[nt].length;dt++)i.deleteFramebuffer(T.__webglFramebuffer[nt][dt]);else i.deleteFramebuffer(T.__webglFramebuffer[nt]);T.__webglDepthbuffer&&i.deleteRenderbuffer(T.__webglDepthbuffer[nt])}else{if(Array.isArray(T.__webglFramebuffer))for(let nt=0;nt<T.__webglFramebuffer.length;nt++)i.deleteFramebuffer(T.__webglFramebuffer[nt]);else i.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&i.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&i.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let nt=0;nt<T.__webglColorRenderbuffer.length;nt++)T.__webglColorRenderbuffer[nt]&&i.deleteRenderbuffer(T.__webglColorRenderbuffer[nt]);T.__webglDepthRenderbuffer&&i.deleteRenderbuffer(T.__webglDepthRenderbuffer)}const $=C.textures;for(let nt=0,dt=$.length;nt<dt;nt++){const at=n.get($[nt]);at.__webglTexture&&(i.deleteTexture(at.__webglTexture),a.memory.textures--),n.remove($[nt])}n.remove(C)}let P=0;function R(){P=0}function I(){const C=P;return C>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+C+" texture units while this GPU supports only "+s.maxTextures),P+=1,C}function U(C){const T=[];return T.push(C.wrapS),T.push(C.wrapT),T.push(C.wrapR||0),T.push(C.magFilter),T.push(C.minFilter),T.push(C.anisotropy),T.push(C.internalFormat),T.push(C.format),T.push(C.type),T.push(C.generateMipmaps),T.push(C.premultiplyAlpha),T.push(C.flipY),T.push(C.unpackAlignment),T.push(C.colorSpace),T.join()}function q(C,T){const $=n.get(C);if(C.isVideoTexture&&Nt(C),C.isRenderTargetTexture===!1&&C.version>0&&$.__version!==C.version){const nt=C.image;if(nt===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(nt.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{K($,C,T);return}}e.bindTexture(i.TEXTURE_2D,$.__webglTexture,i.TEXTURE0+T)}function V(C,T){const $=n.get(C);if(C.version>0&&$.__version!==C.version){K($,C,T);return}e.bindTexture(i.TEXTURE_2D_ARRAY,$.__webglTexture,i.TEXTURE0+T)}function X(C,T){const $=n.get(C);if(C.version>0&&$.__version!==C.version){K($,C,T);return}e.bindTexture(i.TEXTURE_3D,$.__webglTexture,i.TEXTURE0+T)}function W(C,T){const $=n.get(C);if(C.version>0&&$.__version!==C.version){Q($,C,T);return}e.bindTexture(i.TEXTURE_CUBE_MAP,$.__webglTexture,i.TEXTURE0+T)}const it={[fi]:i.REPEAT,[Rs]:i.CLAMP_TO_EDGE,[Ul]:i.MIRRORED_REPEAT},bt={[Yn]:i.NEAREST,[Ep]:i.NEAREST_MIPMAP_NEAREST,[pa]:i.NEAREST_MIPMAP_LINEAR,[On]:i.LINEAR,[zo]:i.LINEAR_MIPMAP_NEAREST,[Cs]:i.LINEAR_MIPMAP_LINEAR},Z={[kp]:i.NEVER,[Bp]:i.ALWAYS,[Pp]:i.LESS,[Bu]:i.LEQUAL,[Dp]:i.EQUAL,[Np]:i.GEQUAL,[Lp]:i.GREATER,[Ip]:i.NOTEQUAL};function pt(C,T){if(T.type===vi&&t.has("OES_texture_float_linear")===!1&&(T.magFilter===On||T.magFilter===zo||T.magFilter===pa||T.magFilter===Cs||T.minFilter===On||T.minFilter===zo||T.minFilter===pa||T.minFilter===Cs)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(C,i.TEXTURE_WRAP_S,it[T.wrapS]),i.texParameteri(C,i.TEXTURE_WRAP_T,it[T.wrapT]),(C===i.TEXTURE_3D||C===i.TEXTURE_2D_ARRAY)&&i.texParameteri(C,i.TEXTURE_WRAP_R,it[T.wrapR]),i.texParameteri(C,i.TEXTURE_MAG_FILTER,bt[T.magFilter]),i.texParameteri(C,i.TEXTURE_MIN_FILTER,bt[T.minFilter]),T.compareFunction&&(i.texParameteri(C,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(C,i.TEXTURE_COMPARE_FUNC,Z[T.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===Yn||T.minFilter!==pa&&T.minFilter!==Cs||T.type===vi&&t.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||n.get(T).__currentAnisotropy){const $=t.get("EXT_texture_filter_anisotropic");i.texParameterf(C,$.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,s.getMaxAnisotropy())),n.get(T).__currentAnisotropy=T.anisotropy}}}function Ot(C,T){let $=!1;C.__webglInit===void 0&&(C.__webglInit=!0,T.addEventListener("dispose",w));const nt=T.source;let dt=u.get(nt);dt===void 0&&(dt={},u.set(nt,dt));const at=U(T);if(at!==C.__cacheKey){dt[at]===void 0&&(dt[at]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,$=!0),dt[at].usedTimes++;const kt=dt[C.__cacheKey];kt!==void 0&&(dt[C.__cacheKey].usedTimes--,kt.usedTimes===0&&x(T)),C.__cacheKey=at,C.__webglTexture=dt[at].texture}return $}function K(C,T,$){let nt=i.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(nt=i.TEXTURE_2D_ARRAY),T.isData3DTexture&&(nt=i.TEXTURE_3D);const dt=Ot(C,T),at=T.source;e.bindTexture(nt,C.__webglTexture,i.TEXTURE0+$);const kt=n.get(at);if(at.version!==kt.__version||dt===!0){e.activeTexture(i.TEXTURE0+$);const vt=De.getPrimaries(De.workingColorSpace),yt=T.colorSpace===Ii?null:De.getPrimaries(T.colorSpace),Ht=T.colorSpace===Ii||vt===yt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,T.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,T.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ht);let lt=y(T.image,!1,s.maxTextureSize);lt=Wt(T,lt);const xt=r.convert(T.format,T.colorSpace),At=r.convert(T.type);let Dt=_(T.internalFormat,xt,At,T.colorSpace,T.isVideoTexture);pt(nt,T);let St;const zt=T.mipmaps,qt=T.isVideoTexture!==!0,de=kt.__version===void 0||dt===!0,N=at.dataReady,Mt=S(T,lt);if(T.isDepthTexture)Dt=v(T.format===br,T.type),de&&(qt?e.texStorage2D(i.TEXTURE_2D,1,Dt,lt.width,lt.height):e.texImage2D(i.TEXTURE_2D,0,Dt,lt.width,lt.height,0,xt,At,null));else if(T.isDataTexture)if(zt.length>0){qt&&de&&e.texStorage2D(i.TEXTURE_2D,Mt,Dt,zt[0].width,zt[0].height);for(let j=0,ct=zt.length;j<ct;j++)St=zt[j],qt?N&&e.texSubImage2D(i.TEXTURE_2D,j,0,0,St.width,St.height,xt,At,St.data):e.texImage2D(i.TEXTURE_2D,j,Dt,St.width,St.height,0,xt,At,St.data);T.generateMipmaps=!1}else qt?(de&&e.texStorage2D(i.TEXTURE_2D,Mt,Dt,lt.width,lt.height),N&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,lt.width,lt.height,xt,At,lt.data)):e.texImage2D(i.TEXTURE_2D,0,Dt,lt.width,lt.height,0,xt,At,lt.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){qt&&de&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Mt,Dt,zt[0].width,zt[0].height,lt.depth);for(let j=0,ct=zt.length;j<ct;j++)if(St=zt[j],T.format!==si)if(xt!==null)if(qt){if(N)if(T.layerUpdates.size>0){const wt=_d(St.width,St.height,T.format,T.type);for(const H of T.layerUpdates){const ie=St.data.subarray(H*wt/St.data.BYTES_PER_ELEMENT,(H+1)*wt/St.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,j,0,0,H,St.width,St.height,1,xt,ie)}T.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,j,0,0,0,St.width,St.height,lt.depth,xt,St.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,j,Dt,St.width,St.height,lt.depth,0,St.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else qt?N&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,j,0,0,0,St.width,St.height,lt.depth,xt,At,St.data):e.texImage3D(i.TEXTURE_2D_ARRAY,j,Dt,St.width,St.height,lt.depth,0,xt,At,St.data)}else{qt&&de&&e.texStorage2D(i.TEXTURE_2D,Mt,Dt,zt[0].width,zt[0].height);for(let j=0,ct=zt.length;j<ct;j++)St=zt[j],T.format!==si?xt!==null?qt?N&&e.compressedTexSubImage2D(i.TEXTURE_2D,j,0,0,St.width,St.height,xt,St.data):e.compressedTexImage2D(i.TEXTURE_2D,j,Dt,St.width,St.height,0,St.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):qt?N&&e.texSubImage2D(i.TEXTURE_2D,j,0,0,St.width,St.height,xt,At,St.data):e.texImage2D(i.TEXTURE_2D,j,Dt,St.width,St.height,0,xt,At,St.data)}else if(T.isDataArrayTexture)if(qt){if(de&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Mt,Dt,lt.width,lt.height,lt.depth),N)if(T.layerUpdates.size>0){const j=_d(lt.width,lt.height,T.format,T.type);for(const ct of T.layerUpdates){const wt=lt.data.subarray(ct*j/lt.data.BYTES_PER_ELEMENT,(ct+1)*j/lt.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,ct,lt.width,lt.height,1,xt,At,wt)}T.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,lt.width,lt.height,lt.depth,xt,At,lt.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,Dt,lt.width,lt.height,lt.depth,0,xt,At,lt.data);else if(T.isData3DTexture)qt?(de&&e.texStorage3D(i.TEXTURE_3D,Mt,Dt,lt.width,lt.height,lt.depth),N&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,lt.width,lt.height,lt.depth,xt,At,lt.data)):e.texImage3D(i.TEXTURE_3D,0,Dt,lt.width,lt.height,lt.depth,0,xt,At,lt.data);else if(T.isFramebufferTexture){if(de)if(qt)e.texStorage2D(i.TEXTURE_2D,Mt,Dt,lt.width,lt.height);else{let j=lt.width,ct=lt.height;for(let wt=0;wt<Mt;wt++)e.texImage2D(i.TEXTURE_2D,wt,Dt,j,ct,0,xt,At,null),j>>=1,ct>>=1}}else if(zt.length>0){if(qt&&de){const j=Bt(zt[0]);e.texStorage2D(i.TEXTURE_2D,Mt,Dt,j.width,j.height)}for(let j=0,ct=zt.length;j<ct;j++)St=zt[j],qt?N&&e.texSubImage2D(i.TEXTURE_2D,j,0,0,xt,At,St):e.texImage2D(i.TEXTURE_2D,j,Dt,xt,At,St);T.generateMipmaps=!1}else if(qt){if(de){const j=Bt(lt);e.texStorage2D(i.TEXTURE_2D,Mt,Dt,j.width,j.height)}N&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,xt,At,lt)}else e.texImage2D(i.TEXTURE_2D,0,Dt,xt,At,lt);m(T)&&p(nt),kt.__version=at.version,T.onUpdate&&T.onUpdate(T)}C.__version=T.version}function Q(C,T,$){if(T.image.length!==6)return;const nt=Ot(C,T),dt=T.source;e.bindTexture(i.TEXTURE_CUBE_MAP,C.__webglTexture,i.TEXTURE0+$);const at=n.get(dt);if(dt.version!==at.__version||nt===!0){e.activeTexture(i.TEXTURE0+$);const kt=De.getPrimaries(De.workingColorSpace),vt=T.colorSpace===Ii?null:De.getPrimaries(T.colorSpace),yt=T.colorSpace===Ii||kt===vt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,T.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,T.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,yt);const Ht=T.isCompressedTexture||T.image[0].isCompressedTexture,lt=T.image[0]&&T.image[0].isDataTexture,xt=[];for(let ct=0;ct<6;ct++)!Ht&&!lt?xt[ct]=y(T.image[ct],!0,s.maxCubemapSize):xt[ct]=lt?T.image[ct].image:T.image[ct],xt[ct]=Wt(T,xt[ct]);const At=xt[0],Dt=r.convert(T.format,T.colorSpace),St=r.convert(T.type),zt=_(T.internalFormat,Dt,St,T.colorSpace),qt=T.isVideoTexture!==!0,de=at.__version===void 0||nt===!0,N=dt.dataReady;let Mt=S(T,At);pt(i.TEXTURE_CUBE_MAP,T);let j;if(Ht){qt&&de&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Mt,zt,At.width,At.height);for(let ct=0;ct<6;ct++){j=xt[ct].mipmaps;for(let wt=0;wt<j.length;wt++){const H=j[wt];T.format!==si?Dt!==null?qt?N&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ct,wt,0,0,H.width,H.height,Dt,H.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ct,wt,zt,H.width,H.height,0,H.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):qt?N&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ct,wt,0,0,H.width,H.height,Dt,St,H.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ct,wt,zt,H.width,H.height,0,Dt,St,H.data)}}}else{if(j=T.mipmaps,qt&&de){j.length>0&&Mt++;const ct=Bt(xt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Mt,zt,ct.width,ct.height)}for(let ct=0;ct<6;ct++)if(lt){qt?N&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ct,0,0,0,xt[ct].width,xt[ct].height,Dt,St,xt[ct].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ct,0,zt,xt[ct].width,xt[ct].height,0,Dt,St,xt[ct].data);for(let wt=0;wt<j.length;wt++){const ie=j[wt].image[ct].image;qt?N&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ct,wt+1,0,0,ie.width,ie.height,Dt,St,ie.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ct,wt+1,zt,ie.width,ie.height,0,Dt,St,ie.data)}}else{qt?N&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ct,0,0,0,Dt,St,xt[ct]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ct,0,zt,Dt,St,xt[ct]);for(let wt=0;wt<j.length;wt++){const H=j[wt];qt?N&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ct,wt+1,0,0,Dt,St,H.image[ct]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ct,wt+1,zt,Dt,St,H.image[ct])}}}m(T)&&p(i.TEXTURE_CUBE_MAP),at.__version=dt.version,T.onUpdate&&T.onUpdate(T)}C.__version=T.version}function ht(C,T,$,nt,dt,at){const kt=r.convert($.format,$.colorSpace),vt=r.convert($.type),yt=_($.internalFormat,kt,vt,$.colorSpace),Ht=n.get(T),lt=n.get($);if(lt.__renderTarget=T,!Ht.__hasExternalTextures){const xt=Math.max(1,T.width>>at),At=Math.max(1,T.height>>at);dt===i.TEXTURE_3D||dt===i.TEXTURE_2D_ARRAY?e.texImage3D(dt,at,yt,xt,At,T.depth,0,kt,vt,null):e.texImage2D(dt,at,yt,xt,At,0,kt,vt,null)}e.bindFramebuffer(i.FRAMEBUFFER,C),jt(T)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,nt,dt,lt.__webglTexture,0,re(T)):(dt===i.TEXTURE_2D||dt>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&dt<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,nt,dt,lt.__webglTexture,at),e.bindFramebuffer(i.FRAMEBUFFER,null)}function et(C,T,$){if(i.bindRenderbuffer(i.RENDERBUFFER,C),T.depthBuffer){const nt=T.depthTexture,dt=nt&&nt.isDepthTexture?nt.type:null,at=v(T.stencilBuffer,dt),kt=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,vt=re(T);jt(T)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,vt,at,T.width,T.height):$?i.renderbufferStorageMultisample(i.RENDERBUFFER,vt,at,T.width,T.height):i.renderbufferStorage(i.RENDERBUFFER,at,T.width,T.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,kt,i.RENDERBUFFER,C)}else{const nt=T.textures;for(let dt=0;dt<nt.length;dt++){const at=nt[dt],kt=r.convert(at.format,at.colorSpace),vt=r.convert(at.type),yt=_(at.internalFormat,kt,vt,at.colorSpace),Ht=re(T);$&&jt(T)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ht,yt,T.width,T.height):jt(T)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ht,yt,T.width,T.height):i.renderbufferStorage(i.RENDERBUFFER,yt,T.width,T.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function It(C,T){if(T&&T.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,C),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const nt=n.get(T.depthTexture);nt.__renderTarget=T,(!nt.__webglTexture||T.depthTexture.image.width!==T.width||T.depthTexture.image.height!==T.height)&&(T.depthTexture.image.width=T.width,T.depthTexture.image.height=T.height,T.depthTexture.needsUpdate=!0),q(T.depthTexture,0);const dt=nt.__webglTexture,at=re(T);if(T.depthTexture.format===dr)jt(T)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,dt,0,at):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,dt,0);else if(T.depthTexture.format===br)jt(T)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,dt,0,at):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,dt,0);else throw new Error("Unknown depthTexture format")}function mt(C){const T=n.get(C),$=C.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==C.depthTexture){const nt=C.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),nt){const dt=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,nt.removeEventListener("dispose",dt)};nt.addEventListener("dispose",dt),T.__depthDisposeCallback=dt}T.__boundDepthTexture=nt}if(C.depthTexture&&!T.__autoAllocateDepthBuffer){if($)throw new Error("target.depthTexture not supported in Cube render targets");It(T.__webglFramebuffer,C)}else if($){T.__webglDepthbuffer=[];for(let nt=0;nt<6;nt++)if(e.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer[nt]),T.__webglDepthbuffer[nt]===void 0)T.__webglDepthbuffer[nt]=i.createRenderbuffer(),et(T.__webglDepthbuffer[nt],C,!1);else{const dt=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,at=T.__webglDepthbuffer[nt];i.bindRenderbuffer(i.RENDERBUFFER,at),i.framebufferRenderbuffer(i.FRAMEBUFFER,dt,i.RENDERBUFFER,at)}}else if(e.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=i.createRenderbuffer(),et(T.__webglDepthbuffer,C,!1);else{const nt=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,dt=T.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,dt),i.framebufferRenderbuffer(i.FRAMEBUFFER,nt,i.RENDERBUFFER,dt)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function ut(C,T,$){const nt=n.get(C);T!==void 0&&ht(nt.__webglFramebuffer,C,C.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),$!==void 0&&mt(C)}function Et(C){const T=C.texture,$=n.get(C),nt=n.get(T);C.addEventListener("dispose",E);const dt=C.textures,at=C.isWebGLCubeRenderTarget===!0,kt=dt.length>1;if(kt||(nt.__webglTexture===void 0&&(nt.__webglTexture=i.createTexture()),nt.__version=T.version,a.memory.textures++),at){$.__webglFramebuffer=[];for(let vt=0;vt<6;vt++)if(T.mipmaps&&T.mipmaps.length>0){$.__webglFramebuffer[vt]=[];for(let yt=0;yt<T.mipmaps.length;yt++)$.__webglFramebuffer[vt][yt]=i.createFramebuffer()}else $.__webglFramebuffer[vt]=i.createFramebuffer()}else{if(T.mipmaps&&T.mipmaps.length>0){$.__webglFramebuffer=[];for(let vt=0;vt<T.mipmaps.length;vt++)$.__webglFramebuffer[vt]=i.createFramebuffer()}else $.__webglFramebuffer=i.createFramebuffer();if(kt)for(let vt=0,yt=dt.length;vt<yt;vt++){const Ht=n.get(dt[vt]);Ht.__webglTexture===void 0&&(Ht.__webglTexture=i.createTexture(),a.memory.textures++)}if(C.samples>0&&jt(C)===!1){$.__webglMultisampledFramebuffer=i.createFramebuffer(),$.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,$.__webglMultisampledFramebuffer);for(let vt=0;vt<dt.length;vt++){const yt=dt[vt];$.__webglColorRenderbuffer[vt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,$.__webglColorRenderbuffer[vt]);const Ht=r.convert(yt.format,yt.colorSpace),lt=r.convert(yt.type),xt=_(yt.internalFormat,Ht,lt,yt.colorSpace,C.isXRRenderTarget===!0),At=re(C);i.renderbufferStorageMultisample(i.RENDERBUFFER,At,xt,C.width,C.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+vt,i.RENDERBUFFER,$.__webglColorRenderbuffer[vt])}i.bindRenderbuffer(i.RENDERBUFFER,null),C.depthBuffer&&($.__webglDepthRenderbuffer=i.createRenderbuffer(),et($.__webglDepthRenderbuffer,C,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(at){e.bindTexture(i.TEXTURE_CUBE_MAP,nt.__webglTexture),pt(i.TEXTURE_CUBE_MAP,T);for(let vt=0;vt<6;vt++)if(T.mipmaps&&T.mipmaps.length>0)for(let yt=0;yt<T.mipmaps.length;yt++)ht($.__webglFramebuffer[vt][yt],C,T,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,yt);else ht($.__webglFramebuffer[vt],C,T,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,0);m(T)&&p(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(kt){for(let vt=0,yt=dt.length;vt<yt;vt++){const Ht=dt[vt],lt=n.get(Ht);e.bindTexture(i.TEXTURE_2D,lt.__webglTexture),pt(i.TEXTURE_2D,Ht),ht($.__webglFramebuffer,C,Ht,i.COLOR_ATTACHMENT0+vt,i.TEXTURE_2D,0),m(Ht)&&p(i.TEXTURE_2D)}e.unbindTexture()}else{let vt=i.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(vt=C.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(vt,nt.__webglTexture),pt(vt,T),T.mipmaps&&T.mipmaps.length>0)for(let yt=0;yt<T.mipmaps.length;yt++)ht($.__webglFramebuffer[yt],C,T,i.COLOR_ATTACHMENT0,vt,yt);else ht($.__webglFramebuffer,C,T,i.COLOR_ATTACHMENT0,vt,0);m(T)&&p(vt),e.unbindTexture()}C.depthBuffer&&mt(C)}function _t(C){const T=C.textures;for(let $=0,nt=T.length;$<nt;$++){const dt=T[$];if(m(dt)){const at=b(C),kt=n.get(dt).__webglTexture;e.bindTexture(at,kt),p(at),e.unbindTexture()}}}const ne=[],D=[];function se(C){if(C.samples>0){if(jt(C)===!1){const T=C.textures,$=C.width,nt=C.height;let dt=i.COLOR_BUFFER_BIT;const at=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,kt=n.get(C),vt=T.length>1;if(vt)for(let yt=0;yt<T.length;yt++)e.bindFramebuffer(i.FRAMEBUFFER,kt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+yt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,kt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+yt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,kt.__webglMultisampledFramebuffer),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,kt.__webglFramebuffer);for(let yt=0;yt<T.length;yt++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(dt|=i.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(dt|=i.STENCIL_BUFFER_BIT)),vt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,kt.__webglColorRenderbuffer[yt]);const Ht=n.get(T[yt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Ht,0)}i.blitFramebuffer(0,0,$,nt,0,0,$,nt,dt,i.NEAREST),l===!0&&(ne.length=0,D.length=0,ne.push(i.COLOR_ATTACHMENT0+yt),C.depthBuffer&&C.resolveDepthBuffer===!1&&(ne.push(at),D.push(at),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,D)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,ne))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),vt)for(let yt=0;yt<T.length;yt++){e.bindFramebuffer(i.FRAMEBUFFER,kt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+yt,i.RENDERBUFFER,kt.__webglColorRenderbuffer[yt]);const Ht=n.get(T[yt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,kt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+yt,i.TEXTURE_2D,Ht,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,kt.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.resolveDepthBuffer===!1&&l){const T=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[T])}}}function re(C){return Math.min(s.maxSamples,C.samples)}function jt(C){const T=n.get(C);return C.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function Nt(C){const T=a.render.frame;h.get(C)!==T&&(h.set(C,T),C.update())}function Wt(C,T){const $=C.colorSpace,nt=C.format,dt=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||$!==xr&&$!==Ii&&(De.getTransfer($)===Fe?(nt!==si||dt!==zi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",$)),T}function Bt(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(c.width=C.naturalWidth||C.width,c.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(c.width=C.displayWidth,c.height=C.displayHeight):(c.width=C.width,c.height=C.height),c}this.allocateTextureUnit=I,this.resetTextureUnits=R,this.setTexture2D=q,this.setTexture2DArray=V,this.setTexture3D=X,this.setTextureCube=W,this.rebindTextures=ut,this.setupRenderTarget=Et,this.updateRenderTargetMipmap=_t,this.updateMultisampleRenderTarget=se,this.setupDepthRenderbuffer=mt,this.setupFrameBufferTexture=ht,this.useMultisampledRTT=jt}function Jy(i,t){function e(n,s=Ii){let r;const a=De.getTransfer(s);if(n===zi)return i.UNSIGNED_BYTE;if(n===Uc)return i.UNSIGNED_SHORT_4_4_4_4;if(n===zc)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Ru)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Eu)return i.BYTE;if(n===Au)return i.SHORT;if(n===sa)return i.UNSIGNED_SHORT;if(n===Fc)return i.INT;if(n===ks)return i.UNSIGNED_INT;if(n===vi)return i.FLOAT;if(n===ca)return i.HALF_FLOAT;if(n===Cu)return i.ALPHA;if(n===ku)return i.RGB;if(n===si)return i.RGBA;if(n===Pu)return i.LUMINANCE;if(n===Du)return i.LUMINANCE_ALPHA;if(n===dr)return i.DEPTH_COMPONENT;if(n===br)return i.DEPTH_STENCIL;if(n===Gc)return i.RED;if(n===Hc)return i.RED_INTEGER;if(n===Lu)return i.RG;if(n===Vc)return i.RG_INTEGER;if(n===Wc)return i.RGBA_INTEGER;if(n===no||n===io||n===so||n===ro)if(a===Fe)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===no)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===io)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===so)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===ro)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===no)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===io)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===so)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===ro)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===zl||n===Gl||n===Hl||n===Vl)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===zl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Gl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Hl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Vl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Wl||n===$l||n===Xl)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Wl||n===$l)return a===Fe?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Xl)return a===Fe?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===ql||n===Kl||n===Yl||n===Zl||n===Jl||n===jl||n===Ql||n===tc||n===ec||n===nc||n===ic||n===sc||n===rc||n===ac)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===ql)return a===Fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Kl)return a===Fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Yl)return a===Fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Zl)return a===Fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Jl)return a===Fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===jl)return a===Fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Ql)return a===Fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===tc)return a===Fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===ec)return a===Fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===nc)return a===Fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===ic)return a===Fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===sc)return a===Fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===rc)return a===Fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===ac)return a===Fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===ao||n===oc||n===lc)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===ao)return a===Fe?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===oc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===lc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Iu||n===cc||n===hc||n===dc)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===ao)return r.COMPRESSED_RED_RGTC1_EXT;if(n===cc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===hc)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===dc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===yr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}const jy=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Qy=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`;class tb{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){const s=new wn,r=t.properties.get(s);r.__webglTexture=e.texture,(e.depthNear!==n.depthNear||e.depthFar!==n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new Gi({vertexShader:jy,fragmentShader:Qy,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new B(new Rn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class eb extends Er{constructor(t,e){super();const n=this;let s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,d=null,u=null,f=null,g=null;const y=new tb,m=e.getContextAttributes();let p=null,b=null;const _=[],v=[],S=new Pt;let w=null;const E=new kn;E.viewport=new Ue;const k=new kn;k.viewport=new Ue;const x=[E,k],M=new xm;let P=null,R=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(K){let Q=_[K];return Q===void 0&&(Q=new al,_[K]=Q),Q.getTargetRaySpace()},this.getControllerGrip=function(K){let Q=_[K];return Q===void 0&&(Q=new al,_[K]=Q),Q.getGripSpace()},this.getHand=function(K){let Q=_[K];return Q===void 0&&(Q=new al,_[K]=Q),Q.getHandSpace()};function I(K){const Q=v.indexOf(K.inputSource);if(Q===-1)return;const ht=_[Q];ht!==void 0&&(ht.update(K.inputSource,K.frame,c||a),ht.dispatchEvent({type:K.type,data:K.inputSource}))}function U(){s.removeEventListener("select",I),s.removeEventListener("selectstart",I),s.removeEventListener("selectend",I),s.removeEventListener("squeeze",I),s.removeEventListener("squeezestart",I),s.removeEventListener("squeezeend",I),s.removeEventListener("end",U),s.removeEventListener("inputsourceschange",q);for(let K=0;K<_.length;K++){const Q=v[K];Q!==null&&(v[K]=null,_[K].disconnect(Q))}P=null,R=null,y.reset(),t.setRenderTarget(p),f=null,u=null,d=null,s=null,b=null,Ot.stop(),n.isPresenting=!1,t.setPixelRatio(w),t.setSize(S.width,S.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(K){r=K,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(K){o=K,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(K){c=K},this.getBaseLayer=function(){return u!==null?u:f},this.getBinding=function(){return d},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(K){if(s=K,s!==null){if(p=t.getRenderTarget(),s.addEventListener("select",I),s.addEventListener("selectstart",I),s.addEventListener("selectend",I),s.addEventListener("squeeze",I),s.addEventListener("squeezestart",I),s.addEventListener("squeezeend",I),s.addEventListener("end",U),s.addEventListener("inputsourceschange",q),m.xrCompatible!==!0&&await e.makeXRCompatible(),w=t.getPixelRatio(),t.getSize(S),typeof XRWebGLBinding<"u"&&"createProjectionLayer"in XRWebGLBinding.prototype){let ht=null,et=null,It=null;m.depth&&(It=m.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,ht=m.stencil?br:dr,et=m.stencil?yr:ks);const mt={colorFormat:e.RGBA8,depthFormat:It,scaleFactor:r};d=new XRWebGLBinding(s,e),u=d.createProjectionLayer(mt),s.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),b=new os(u.textureWidth,u.textureHeight,{format:si,type:zi,depthTexture:new Yu(u.textureWidth,u.textureHeight,et,void 0,void 0,void 0,void 0,void 0,void 0,ht),stencilBuffer:m.stencil,colorSpace:t.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1})}else{const ht={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,e,ht),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),b=new os(f.framebufferWidth,f.framebufferHeight,{format:si,type:zi,colorSpace:t.outputColorSpace,stencilBuffer:m.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),Ot.setContext(s),Ot.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return y.getDepthTexture()};function q(K){for(let Q=0;Q<K.removed.length;Q++){const ht=K.removed[Q],et=v.indexOf(ht);et>=0&&(v[et]=null,_[et].disconnect(ht))}for(let Q=0;Q<K.added.length;Q++){const ht=K.added[Q];let et=v.indexOf(ht);if(et===-1){for(let mt=0;mt<_.length;mt++)if(mt>=v.length){v.push(ht),et=mt;break}else if(v[mt]===null){v[mt]=ht,et=mt;break}if(et===-1)break}const It=_[et];It&&It.connect(ht)}}const V=new L,X=new L;function W(K,Q,ht){V.setFromMatrixPosition(Q.matrixWorld),X.setFromMatrixPosition(ht.matrixWorld);const et=V.distanceTo(X),It=Q.projectionMatrix.elements,mt=ht.projectionMatrix.elements,ut=It[14]/(It[10]-1),Et=It[14]/(It[10]+1),_t=(It[9]+1)/It[5],ne=(It[9]-1)/It[5],D=(It[8]-1)/It[0],se=(mt[8]+1)/mt[0],re=ut*D,jt=ut*se,Nt=et/(-D+se),Wt=Nt*-D;if(Q.matrixWorld.decompose(K.position,K.quaternion,K.scale),K.translateX(Wt),K.translateZ(Nt),K.matrixWorld.compose(K.position,K.quaternion,K.scale),K.matrixWorldInverse.copy(K.matrixWorld).invert(),It[10]===-1)K.projectionMatrix.copy(Q.projectionMatrix),K.projectionMatrixInverse.copy(Q.projectionMatrixInverse);else{const Bt=ut+Nt,C=Et+Nt,T=re-Wt,$=jt+(et-Wt),nt=_t*Et/C*Bt,dt=ne*Et/C*Bt;K.projectionMatrix.makePerspective(T,$,nt,dt,Bt,C),K.projectionMatrixInverse.copy(K.projectionMatrix).invert()}}function it(K,Q){Q===null?K.matrixWorld.copy(K.matrix):K.matrixWorld.multiplyMatrices(Q.matrixWorld,K.matrix),K.matrixWorldInverse.copy(K.matrixWorld).invert()}this.updateCamera=function(K){if(s===null)return;let Q=K.near,ht=K.far;y.texture!==null&&(y.depthNear>0&&(Q=y.depthNear),y.depthFar>0&&(ht=y.depthFar)),M.near=k.near=E.near=Q,M.far=k.far=E.far=ht,(P!==M.near||R!==M.far)&&(s.updateRenderState({depthNear:M.near,depthFar:M.far}),P=M.near,R=M.far),E.layers.mask=K.layers.mask|2,k.layers.mask=K.layers.mask|4,M.layers.mask=E.layers.mask|k.layers.mask;const et=K.parent,It=M.cameras;it(M,et);for(let mt=0;mt<It.length;mt++)it(It[mt],et);It.length===2?W(M,E,k):M.projectionMatrix.copy(E.projectionMatrix),bt(K,M,et)};function bt(K,Q,ht){ht===null?K.matrix.copy(Q.matrixWorld):(K.matrix.copy(ht.matrixWorld),K.matrix.invert(),K.matrix.multiply(Q.matrixWorld)),K.matrix.decompose(K.position,K.quaternion,K.scale),K.updateMatrixWorld(!0),K.projectionMatrix.copy(Q.projectionMatrix),K.projectionMatrixInverse.copy(Q.projectionMatrixInverse),K.isPerspectiveCamera&&(K.fov=Sr*2*Math.atan(1/K.projectionMatrix.elements[5]),K.zoom=1)}this.getCamera=function(){return M},this.getFoveation=function(){if(!(u===null&&f===null))return l},this.setFoveation=function(K){l=K,u!==null&&(u.fixedFoveation=K),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=K)},this.hasDepthSensing=function(){return y.texture!==null},this.getDepthSensingMesh=function(){return y.getMesh(M)};let Z=null;function pt(K,Q){if(h=Q.getViewerPose(c||a),g=Q,h!==null){const ht=h.views;f!==null&&(t.setRenderTargetFramebuffer(b,f.framebuffer),t.setRenderTarget(b));let et=!1;ht.length!==M.cameras.length&&(M.cameras.length=0,et=!0);for(let ut=0;ut<ht.length;ut++){const Et=ht[ut];let _t=null;if(f!==null)_t=f.getViewport(Et);else{const D=d.getViewSubImage(u,Et);_t=D.viewport,ut===0&&(t.setRenderTargetTextures(b,D.colorTexture,u.ignoreDepthValues?void 0:D.depthStencilTexture),t.setRenderTarget(b))}let ne=x[ut];ne===void 0&&(ne=new kn,ne.layers.enable(ut),ne.viewport=new Ue,x[ut]=ne),ne.matrix.fromArray(Et.transform.matrix),ne.matrix.decompose(ne.position,ne.quaternion,ne.scale),ne.projectionMatrix.fromArray(Et.projectionMatrix),ne.projectionMatrixInverse.copy(ne.projectionMatrix).invert(),ne.viewport.set(_t.x,_t.y,_t.width,_t.height),ut===0&&(M.matrix.copy(ne.matrix),M.matrix.decompose(M.position,M.quaternion,M.scale)),et===!0&&M.cameras.push(ne)}const It=s.enabledFeatures;if(It&&It.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&d){const ut=d.getDepthInformation(ht[0]);ut&&ut.isValid&&ut.texture&&y.init(t,ut,s.renderState)}}for(let ht=0;ht<_.length;ht++){const et=v[ht],It=_[ht];et!==null&&It!==void 0&&It.update(et,Q,c||a)}Z&&Z(K,Q),Q.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:Q}),g=null}const Ot=new af;Ot.setAnimationLoop(pt),this.setAnimationLoop=function(K){Z=K},this.dispose=function(){}}}const ys=new xi,nb=new Le;function ib(i,t){function e(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,Hu(i)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,b,_,v){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(m,p):p.isMeshToonMaterial?(r(m,p),d(m,p)):p.isMeshPhongMaterial?(r(m,p),h(m,p)):p.isMeshStandardMaterial?(r(m,p),u(m,p),p.isMeshPhysicalMaterial&&f(m,p,v)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),y(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(a(m,p),p.isLineDashedMaterial&&o(m,p)):p.isPointsMaterial?l(m,p,b,_):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,e(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===Dn&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,e(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===Dn&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,e(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,e(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);const b=t.get(p),_=b.envMap,v=b.envMapRotation;_&&(m.envMap.value=_,ys.copy(v),ys.x*=-1,ys.y*=-1,ys.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(ys.y*=-1,ys.z*=-1),m.envMapRotation.value.setFromMatrix4(nb.makeRotationFromEuler(ys)),m.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,m.aoMapTransform))}function a(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform))}function o(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,b,_){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*b,m.scale.value=_*.5,p.map&&(m.map.value=p.map,e(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function d(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function u(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function f(m,p,b){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Dn&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=b.texture,m.transmissionSamplerSize.value.set(b.width,b.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function y(m,p){const b=t.get(p).light;m.referencePosition.value.setFromMatrixPosition(b.matrixWorld),m.nearDistance.value=b.shadow.camera.near,m.farDistance.value=b.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function sb(i,t,e,n){let s={},r={},a=[];const o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(b,_){const v=_.program;n.uniformBlockBinding(b,v)}function c(b,_){let v=s[b.id];v===void 0&&(g(b),v=h(b),s[b.id]=v,b.addEventListener("dispose",m));const S=_.program;n.updateUBOMapping(b,S);const w=t.render.frame;r[b.id]!==w&&(u(b),r[b.id]=w)}function h(b){const _=d();b.__bindingPointIndex=_;const v=i.createBuffer(),S=b.__size,w=b.usage;return i.bindBuffer(i.UNIFORM_BUFFER,v),i.bufferData(i.UNIFORM_BUFFER,S,w),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,_,v),v}function d(){for(let b=0;b<o;b++)if(a.indexOf(b)===-1)return a.push(b),b;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(b){const _=s[b.id],v=b.uniforms,S=b.__cache;i.bindBuffer(i.UNIFORM_BUFFER,_);for(let w=0,E=v.length;w<E;w++){const k=Array.isArray(v[w])?v[w]:[v[w]];for(let x=0,M=k.length;x<M;x++){const P=k[x];if(f(P,w,x,S)===!0){const R=P.__offset,I=Array.isArray(P.value)?P.value:[P.value];let U=0;for(let q=0;q<I.length;q++){const V=I[q],X=y(V);typeof V=="number"||typeof V=="boolean"?(P.__data[0]=V,i.bufferSubData(i.UNIFORM_BUFFER,R+U,P.__data)):V.isMatrix3?(P.__data[0]=V.elements[0],P.__data[1]=V.elements[1],P.__data[2]=V.elements[2],P.__data[3]=0,P.__data[4]=V.elements[3],P.__data[5]=V.elements[4],P.__data[6]=V.elements[5],P.__data[7]=0,P.__data[8]=V.elements[6],P.__data[9]=V.elements[7],P.__data[10]=V.elements[8],P.__data[11]=0):(V.toArray(P.__data,U),U+=X.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,R,P.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function f(b,_,v,S){const w=b.value,E=_+"_"+v;if(S[E]===void 0)return typeof w=="number"||typeof w=="boolean"?S[E]=w:S[E]=w.clone(),!0;{const k=S[E];if(typeof w=="number"||typeof w=="boolean"){if(k!==w)return S[E]=w,!0}else if(k.equals(w)===!1)return k.copy(w),!0}return!1}function g(b){const _=b.uniforms;let v=0;const S=16;for(let E=0,k=_.length;E<k;E++){const x=Array.isArray(_[E])?_[E]:[_[E]];for(let M=0,P=x.length;M<P;M++){const R=x[M],I=Array.isArray(R.value)?R.value:[R.value];for(let U=0,q=I.length;U<q;U++){const V=I[U],X=y(V),W=v%S,it=W%X.boundary,bt=W+it;v+=it,bt!==0&&S-bt<X.storage&&(v+=S-bt),R.__data=new Float32Array(X.storage/Float32Array.BYTES_PER_ELEMENT),R.__offset=v,v+=X.storage}}}const w=v%S;return w>0&&(v+=S-w),b.__size=v,b.__cache={},this}function y(b){const _={boundary:0,storage:0};return typeof b=="number"||typeof b=="boolean"?(_.boundary=4,_.storage=4):b.isVector2?(_.boundary=8,_.storage=8):b.isVector3||b.isColor?(_.boundary=16,_.storage=12):b.isVector4?(_.boundary=16,_.storage=16):b.isMatrix3?(_.boundary=48,_.storage=48):b.isMatrix4?(_.boundary=64,_.storage=64):b.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",b),_}function m(b){const _=b.target;_.removeEventListener("dispose",m);const v=a.indexOf(_.__bindingPointIndex);a.splice(v,1),i.deleteBuffer(s[_.id]),delete s[_.id],delete r[_.id]}function p(){for(const b in s)i.deleteBuffer(s[b]);a=[],s={},r={}}return{bind:l,update:c,dispose:p}}class rb{constructor(t={}){const{canvas:e=Qp(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reverseDepthBuffer:u=!1}=t;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=a;const g=new Uint32Array(4),y=new Int32Array(4);let m=null,p=null;const b=[],_=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Xe,this.toneMapping=is,this.toneMappingExposure=1;const v=this;let S=!1,w=0,E=0,k=null,x=-1,M=null;const P=new Ue,R=new Ue;let I=null;const U=new Tt(0);let q=0,V=e.width,X=e.height,W=1,it=null,bt=null;const Z=new Ue(0,0,V,X),pt=new Ue(0,0,V,X);let Ot=!1;const K=new Yc;let Q=!1,ht=!1;this.transmissionResolutionScale=1;const et=new Le,It=new Le,mt=new L,ut=new Ue,Et={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let _t=!1;function ne(){return k===null?W:1}let D=n;function se(A,z){return e.getContext(A,z)}try{const A={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${Oc}`),e.addEventListener("webglcontextlost",ct,!1),e.addEventListener("webglcontextrestored",wt,!1),e.addEventListener("webglcontextcreationerror",H,!1),D===null){const z="webgl2";if(D=se(z,A),D===null)throw se(z)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(A){throw console.error("THREE.WebGLRenderer: "+A.message),A}let re,jt,Nt,Wt,Bt,C,T,$,nt,dt,at,kt,vt,yt,Ht,lt,xt,At,Dt,St,zt,qt,de,N;function Mt(){re=new mv(D),re.init(),qt=new Jy(D,re),jt=new lv(D,re,t,qt),Nt=new Yy(D,re),jt.reverseDepthBuffer&&u&&Nt.buffers.depth.setReversed(!0),Wt=new vv(D),Bt=new By,C=new Zy(D,re,Nt,Bt,jt,qt,Wt),T=new hv(v),$=new pv(v),nt=new wm(D),de=new av(D,nt),dt=new gv(D,nt,Wt,de),at=new bv(D,dt,nt,Wt),Dt=new yv(D,jt,C),lt=new cv(Bt),kt=new Ny(v,T,$,re,jt,de,lt),vt=new ib(v,Bt),yt=new Fy,Ht=new Wy(re),At=new rv(v,T,$,Nt,at,f,l),xt=new qy(v,at,jt),N=new sb(D,Wt,jt,Nt),St=new ov(D,re,Wt),zt=new _v(D,re,Wt),Wt.programs=kt.programs,v.capabilities=jt,v.extensions=re,v.properties=Bt,v.renderLists=yt,v.shadowMap=xt,v.state=Nt,v.info=Wt}Mt();const j=new eb(v,D);this.xr=j,this.getContext=function(){return D},this.getContextAttributes=function(){return D.getContextAttributes()},this.forceContextLoss=function(){const A=re.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){const A=re.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return W},this.setPixelRatio=function(A){A!==void 0&&(W=A,this.setSize(V,X,!1))},this.getSize=function(A){return A.set(V,X)},this.setSize=function(A,z,Y=!0){if(j.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}V=A,X=z,e.width=Math.floor(A*W),e.height=Math.floor(z*W),Y===!0&&(e.style.width=A+"px",e.style.height=z+"px"),this.setViewport(0,0,A,z)},this.getDrawingBufferSize=function(A){return A.set(V*W,X*W).floor()},this.setDrawingBufferSize=function(A,z,Y){V=A,X=z,W=Y,e.width=Math.floor(A*Y),e.height=Math.floor(z*Y),this.setViewport(0,0,A,z)},this.getCurrentViewport=function(A){return A.copy(P)},this.getViewport=function(A){return A.copy(Z)},this.setViewport=function(A,z,Y,J){A.isVector4?Z.set(A.x,A.y,A.z,A.w):Z.set(A,z,Y,J),Nt.viewport(P.copy(Z).multiplyScalar(W).round())},this.getScissor=function(A){return A.copy(pt)},this.setScissor=function(A,z,Y,J){A.isVector4?pt.set(A.x,A.y,A.z,A.w):pt.set(A,z,Y,J),Nt.scissor(R.copy(pt).multiplyScalar(W).round())},this.getScissorTest=function(){return Ot},this.setScissorTest=function(A){Nt.setScissorTest(Ot=A)},this.setOpaqueSort=function(A){it=A},this.setTransparentSort=function(A){bt=A},this.getClearColor=function(A){return A.copy(At.getClearColor())},this.setClearColor=function(){At.setClearColor(...arguments)},this.getClearAlpha=function(){return At.getClearAlpha()},this.setClearAlpha=function(){At.setClearAlpha(...arguments)},this.clear=function(A=!0,z=!0,Y=!0){let J=0;if(A){let O=!1;if(k!==null){const gt=k.texture.format;O=gt===Wc||gt===Vc||gt===Hc}if(O){const gt=k.texture.type,Rt=gt===zi||gt===ks||gt===sa||gt===yr||gt===Uc||gt===zc,Ft=At.getClearColor(),Ut=At.getClearAlpha(),Yt=Ft.r,Qt=Ft.g,$t=Ft.b;Rt?(g[0]=Yt,g[1]=Qt,g[2]=$t,g[3]=Ut,D.clearBufferuiv(D.COLOR,0,g)):(y[0]=Yt,y[1]=Qt,y[2]=$t,y[3]=Ut,D.clearBufferiv(D.COLOR,0,y))}else J|=D.COLOR_BUFFER_BIT}z&&(J|=D.DEPTH_BUFFER_BIT),Y&&(J|=D.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),D.clear(J)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",ct,!1),e.removeEventListener("webglcontextrestored",wt,!1),e.removeEventListener("webglcontextcreationerror",H,!1),At.dispose(),yt.dispose(),Ht.dispose(),Bt.dispose(),T.dispose(),$.dispose(),at.dispose(),de.dispose(),N.dispose(),kt.dispose(),j.dispose(),j.removeEventListener("sessionstart",Cr),j.removeEventListener("sessionend",kr),Jn.stop()};function ct(A){A.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),S=!0}function wt(){console.log("THREE.WebGLRenderer: Context Restored."),S=!1;const A=Wt.autoReset,z=xt.enabled,Y=xt.autoUpdate,J=xt.needsUpdate,O=xt.type;Mt(),Wt.autoReset=A,xt.enabled=z,xt.autoUpdate=Y,xt.needsUpdate=J,xt.type=O}function H(A){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function ie(A){const z=A.target;z.removeEventListener("dispose",ie),We(z)}function We(A){rn(A),Bt.remove(A)}function rn(A){const z=Bt.get(A).programs;z!==void 0&&(z.forEach(function(Y){kt.releaseProgram(Y)}),A.isShaderMaterial&&kt.releaseShaderCache(A))}this.renderBufferDirect=function(A,z,Y,J,O,gt){z===null&&(z=Et);const Rt=O.isMesh&&O.matrixWorld.determinant()<0,Ft=ri(A,z,Y,J,O);Nt.setMaterial(J,Rt);let Ut=Y.index,Yt=1;if(J.wireframe===!0){if(Ut=dt.getWireframeAttribute(Y),Ut===void 0)return;Yt=2}const Qt=Y.drawRange,$t=Y.attributes.position;let _e=Qt.start*Yt,ke=(Qt.start+Qt.count)*Yt;gt!==null&&(_e=Math.max(_e,gt.start*Yt),ke=Math.min(ke,(gt.start+gt.count)*Yt)),Ut!==null?(_e=Math.max(_e,0),ke=Math.min(ke,Ut.count)):$t!=null&&(_e=Math.max(_e,0),ke=Math.min(ke,$t.count));const nn=ke-_e;if(nn<0||nn===1/0)return;de.setup(O,J,Ft,Y,Ut);let Ye,we=St;if(Ut!==null&&(Ye=nt.get(Ut),we=zt,we.setIndex(Ye)),O.isMesh)J.wireframe===!0?(Nt.setLineWidth(J.wireframeLinewidth*ne()),we.setMode(D.LINES)):we.setMode(D.TRIANGLES);else if(O.isLine){let Xt=J.linewidth;Xt===void 0&&(Xt=1),Nt.setLineWidth(Xt*ne()),O.isLineSegments?we.setMode(D.LINES):O.isLineLoop?we.setMode(D.LINE_LOOP):we.setMode(D.LINE_STRIP)}else O.isPoints?we.setMode(D.POINTS):O.isSprite&&we.setMode(D.TRIANGLES);if(O.isBatchedMesh)if(O._multiDrawInstances!==null)Ms("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),we.renderMultiDrawInstances(O._multiDrawStarts,O._multiDrawCounts,O._multiDrawCount,O._multiDrawInstances);else if(re.get("WEBGL_multi_draw"))we.renderMultiDraw(O._multiDrawStarts,O._multiDrawCounts,O._multiDrawCount);else{const Xt=O._multiDrawStarts,qe=O._multiDrawCounts,ve=O._multiDrawCount,yn=Ut?nt.get(Ut).bytesPerElement:1,pi=Bt.get(J).currentProgram.getUniforms();for(let bn=0;bn<ve;bn++)pi.setValue(D,"_gl_DrawID",bn),we.render(Xt[bn]/yn,qe[bn])}else if(O.isInstancedMesh)we.renderInstances(_e,nn,O.count);else if(Y.isInstancedBufferGeometry){const Xt=Y._maxInstanceCount!==void 0?Y._maxInstanceCount:1/0,qe=Math.min(Y.instanceCount,Xt);we.renderInstances(_e,nn,qe)}else we.render(_e,nn)};function Ce(A,z,Y){A.transparent===!0&&A.side===Pn&&A.forceSinglePass===!1?(A.side=Dn,A.needsUpdate=!0,us(A,z,Y),A.side=as,A.needsUpdate=!0,us(A,z,Y),A.side=Pn):us(A,z,Y)}this.compile=function(A,z,Y=null){Y===null&&(Y=A),p=Ht.get(Y),p.init(z),_.push(p),Y.traverseVisible(function(O){O.isLight&&O.layers.test(z.layers)&&(p.pushLight(O),O.castShadow&&p.pushShadow(O))}),A!==Y&&A.traverseVisible(function(O){O.isLight&&O.layers.test(z.layers)&&(p.pushLight(O),O.castShadow&&p.pushShadow(O))}),p.setupLights();const J=new Set;return A.traverse(function(O){if(!(O.isMesh||O.isPoints||O.isLine||O.isSprite))return;const gt=O.material;if(gt)if(Array.isArray(gt))for(let Rt=0;Rt<gt.length;Rt++){const Ft=gt[Rt];Ce(Ft,Y,O),J.add(Ft)}else Ce(gt,Y,O),J.add(gt)}),p=_.pop(),J},this.compileAsync=function(A,z,Y=null){const J=this.compile(A,z,Y);return new Promise(O=>{function gt(){if(J.forEach(function(Rt){Bt.get(Rt).currentProgram.isReady()&&J.delete(Rt)}),J.size===0){O(A);return}setTimeout(gt,10)}re.get("KHR_parallel_shader_compile")!==null?gt():setTimeout(gt,10)})};let Tn=null;function zn(A){Tn&&Tn(A)}function Cr(){Jn.stop()}function kr(){Jn.start()}const Jn=new af;Jn.setAnimationLoop(zn),typeof self<"u"&&Jn.setContext(self),this.setAnimationLoop=function(A){Tn=A,j.setAnimationLoop(A),A===null?Jn.stop():Jn.start()},j.addEventListener("sessionstart",Cr),j.addEventListener("sessionend",kr),this.render=function(A,z){if(z!==void 0&&z.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(S===!0)return;if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),z.parent===null&&z.matrixWorldAutoUpdate===!0&&z.updateMatrixWorld(),j.enabled===!0&&j.isPresenting===!0&&(j.cameraAutoUpdate===!0&&j.updateCamera(z),z=j.getCamera()),A.isScene===!0&&A.onBeforeRender(v,A,z,k),p=Ht.get(A,_.length),p.init(z),_.push(p),It.multiplyMatrices(z.projectionMatrix,z.matrixWorldInverse),K.setFromProjectionMatrix(It),ht=this.localClippingEnabled,Q=lt.init(this.clippingPlanes,ht),m=yt.get(A,b.length),m.init(),b.push(m),j.enabled===!0&&j.isPresenting===!0){const gt=v.xr.getDepthSensingMesh();gt!==null&&Hi(gt,z,-1/0,v.sortObjects)}Hi(A,z,0,v.sortObjects),m.finish(),v.sortObjects===!0&&m.sort(it,bt),_t=j.enabled===!1||j.isPresenting===!1||j.hasDepthSensing()===!1,_t&&At.addToRenderList(m,A),this.info.render.frame++,Q===!0&&lt.beginShadows();const Y=p.state.shadowsArray;xt.render(Y,A,z),Q===!0&&lt.endShadows(),this.info.autoReset===!0&&this.info.reset();const J=m.opaque,O=m.transmissive;if(p.setupLights(),z.isArrayCamera){const gt=z.cameras;if(O.length>0)for(let Rt=0,Ft=gt.length;Rt<Ft;Rt++){const Ut=gt[Rt];wi(J,O,A,Ut)}_t&&At.render(A);for(let Rt=0,Ft=gt.length;Rt<Ft;Rt++){const Ut=gt[Rt];cs(m,A,Ut,Ut.viewport)}}else O.length>0&&wi(J,O,A,z),_t&&At.render(A),cs(m,A,z);k!==null&&E===0&&(C.updateMultisampleRenderTarget(k),C.updateRenderTargetMipmap(k)),A.isScene===!0&&A.onAfterRender(v,A,z),de.resetDefaultState(),x=-1,M=null,_.pop(),_.length>0?(p=_[_.length-1],Q===!0&&lt.setGlobalState(v.clippingPlanes,p.state.camera)):p=null,b.pop(),b.length>0?m=b[b.length-1]:m=null};function Hi(A,z,Y,J){if(A.visible===!1)return;if(A.layers.test(z.layers)){if(A.isGroup)Y=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(z);else if(A.isLight)p.pushLight(A),A.castShadow&&p.pushShadow(A);else if(A.isSprite){if(!A.frustumCulled||K.intersectsSprite(A)){J&&ut.setFromMatrixPosition(A.matrixWorld).applyMatrix4(It);const Rt=at.update(A),Ft=A.material;Ft.visible&&m.push(A,Rt,Ft,Y,ut.z,null)}}else if((A.isMesh||A.isLine||A.isPoints)&&(!A.frustumCulled||K.intersectsObject(A))){const Rt=at.update(A),Ft=A.material;if(J&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),ut.copy(A.boundingSphere.center)):(Rt.boundingSphere===null&&Rt.computeBoundingSphere(),ut.copy(Rt.boundingSphere.center)),ut.applyMatrix4(A.matrixWorld).applyMatrix4(It)),Array.isArray(Ft)){const Ut=Rt.groups;for(let Yt=0,Qt=Ut.length;Yt<Qt;Yt++){const $t=Ut[Yt],_e=Ft[$t.materialIndex];_e&&_e.visible&&m.push(A,Rt,_e,Y,ut.z,$t)}}else Ft.visible&&m.push(A,Rt,Ft,Y,ut.z,null)}}const gt=A.children;for(let Rt=0,Ft=gt.length;Rt<Ft;Rt++)Hi(gt[Rt],z,Y,J)}function cs(A,z,Y,J){const O=A.opaque,gt=A.transmissive,Rt=A.transparent;p.setupLightsView(Y),Q===!0&&lt.setGlobalState(v.clippingPlanes,Y),J&&Nt.viewport(P.copy(J)),O.length>0&&hs(O,z,Y),gt.length>0&&hs(gt,z,Y),Rt.length>0&&hs(Rt,z,Y),Nt.buffers.depth.setTest(!0),Nt.buffers.depth.setMask(!0),Nt.buffers.color.setMask(!0),Nt.setPolygonOffset(!1)}function wi(A,z,Y,J){if((Y.isScene===!0?Y.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[J.id]===void 0&&(p.state.transmissionRenderTarget[J.id]=new os(1,1,{generateMipmaps:!0,type:re.has("EXT_color_buffer_half_float")||re.has("EXT_color_buffer_float")?ca:zi,minFilter:Cs,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:De.workingColorSpace}));const gt=p.state.transmissionRenderTarget[J.id],Rt=J.viewport||P;gt.setSize(Rt.z*v.transmissionResolutionScale,Rt.w*v.transmissionResolutionScale);const Ft=v.getRenderTarget();v.setRenderTarget(gt),v.getClearColor(U),q=v.getClearAlpha(),q<1&&v.setClearColor(16777215,.5),v.clear(),_t&&At.render(Y);const Ut=v.toneMapping;v.toneMapping=is;const Yt=J.viewport;if(J.viewport!==void 0&&(J.viewport=void 0),p.setupLightsView(J),Q===!0&&lt.setGlobalState(v.clippingPlanes,J),hs(A,Y,J),C.updateMultisampleRenderTarget(gt),C.updateRenderTargetMipmap(gt),re.has("WEBGL_multisampled_render_to_texture")===!1){let Qt=!1;for(let $t=0,_e=z.length;$t<_e;$t++){const ke=z[$t],nn=ke.object,Ye=ke.geometry,we=ke.material,Xt=ke.group;if(we.side===Pn&&nn.layers.test(J.layers)){const qe=we.side;we.side=Dn,we.needsUpdate=!0,ds(nn,Y,J,Ye,we,Xt),we.side=qe,we.needsUpdate=!0,Qt=!0}}Qt===!0&&(C.updateMultisampleRenderTarget(gt),C.updateRenderTargetMipmap(gt))}v.setRenderTarget(Ft),v.setClearColor(U,q),Yt!==void 0&&(J.viewport=Yt),v.toneMapping=Ut}function hs(A,z,Y){const J=z.isScene===!0?z.overrideMaterial:null;for(let O=0,gt=A.length;O<gt;O++){const Rt=A[O],Ft=Rt.object,Ut=Rt.geometry,Yt=J===null?Rt.material:J,Qt=Rt.group;Ft.layers.test(Y.layers)&&ds(Ft,z,Y,Ut,Yt,Qt)}}function ds(A,z,Y,J,O,gt){A.onBeforeRender(v,z,Y,J,O,gt),A.modelViewMatrix.multiplyMatrices(Y.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),O.onBeforeRender(v,z,Y,J,A,gt),O.transparent===!0&&O.side===Pn&&O.forceSinglePass===!1?(O.side=Dn,O.needsUpdate=!0,v.renderBufferDirect(Y,z,J,O,A,gt),O.side=as,O.needsUpdate=!0,v.renderBufferDirect(Y,z,J,O,A,gt),O.side=Pn):v.renderBufferDirect(Y,z,J,O,A,gt),A.onAfterRender(v,z,Y,J,O,gt)}function us(A,z,Y){z.isScene!==!0&&(z=Et);const J=Bt.get(A),O=p.state.lights,gt=p.state.shadowsArray,Rt=O.state.version,Ft=kt.getParameters(A,O.state,gt,z,Y),Ut=kt.getProgramCacheKey(Ft);let Yt=J.programs;J.environment=A.isMeshStandardMaterial?z.environment:null,J.fog=z.fog,J.envMap=(A.isMeshStandardMaterial?$:T).get(A.envMap||J.environment),J.envMapRotation=J.environment!==null&&A.envMap===null?z.environmentRotation:A.envMapRotation,Yt===void 0&&(A.addEventListener("dispose",ie),Yt=new Map,J.programs=Yt);let Qt=Yt.get(Ut);if(Qt!==void 0){if(J.currentProgram===Qt&&J.lightsStateVersion===Rt)return tt(A,Ft),Qt}else Ft.uniforms=kt.getUniforms(A),A.onBeforeCompile(Ft,v),Qt=kt.acquireProgram(Ft,Ut),Yt.set(Ut,Qt),J.uniforms=Ft.uniforms;const $t=J.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&($t.clippingPlanes=lt.uniform),tt(A,Ft),J.needsLights=ua(A),J.lightsStateVersion=Rt,J.needsLights&&($t.ambientLightColor.value=O.state.ambient,$t.lightProbe.value=O.state.probe,$t.directionalLights.value=O.state.directional,$t.directionalLightShadows.value=O.state.directionalShadow,$t.spotLights.value=O.state.spot,$t.spotLightShadows.value=O.state.spotShadow,$t.rectAreaLights.value=O.state.rectArea,$t.ltc_1.value=O.state.rectAreaLTC1,$t.ltc_2.value=O.state.rectAreaLTC2,$t.pointLights.value=O.state.point,$t.pointLightShadows.value=O.state.pointShadow,$t.hemisphereLights.value=O.state.hemi,$t.directionalShadowMap.value=O.state.directionalShadowMap,$t.directionalShadowMatrix.value=O.state.directionalShadowMatrix,$t.spotShadowMap.value=O.state.spotShadowMap,$t.spotLightMatrix.value=O.state.spotLightMatrix,$t.spotLightMap.value=O.state.spotLightMap,$t.pointShadowMap.value=O.state.pointShadowMap,$t.pointShadowMatrix.value=O.state.pointShadowMatrix),J.currentProgram=Qt,J.uniformsList=null,Qt}function Is(A){if(A.uniformsList===null){const z=A.currentProgram.getUniforms();A.uniformsList=oo.seqWithValue(z.seq,A.uniforms)}return A.uniformsList}function tt(A,z){const Y=Bt.get(A);Y.outputColorSpace=z.outputColorSpace,Y.batching=z.batching,Y.batchingColor=z.batchingColor,Y.instancing=z.instancing,Y.instancingColor=z.instancingColor,Y.instancingMorph=z.instancingMorph,Y.skinning=z.skinning,Y.morphTargets=z.morphTargets,Y.morphNormals=z.morphNormals,Y.morphColors=z.morphColors,Y.morphTargetsCount=z.morphTargetsCount,Y.numClippingPlanes=z.numClippingPlanes,Y.numIntersection=z.numClipIntersection,Y.vertexAlphas=z.vertexAlphas,Y.vertexTangents=z.vertexTangents,Y.toneMapping=z.toneMapping}function ri(A,z,Y,J,O){z.isScene!==!0&&(z=Et),C.resetTextureUnits();const gt=z.fog,Rt=J.isMeshStandardMaterial?z.environment:null,Ft=k===null?v.outputColorSpace:k.isXRRenderTarget===!0?k.texture.colorSpace:xr,Ut=(J.isMeshStandardMaterial?$:T).get(J.envMap||Rt),Yt=J.vertexColors===!0&&!!Y.attributes.color&&Y.attributes.color.itemSize===4,Qt=!!Y.attributes.tangent&&(!!J.normalMap||J.anisotropy>0),$t=!!Y.morphAttributes.position,_e=!!Y.morphAttributes.normal,ke=!!Y.morphAttributes.color;let nn=is;J.toneMapped&&(k===null||k.isXRRenderTarget===!0)&&(nn=v.toneMapping);const Ye=Y.morphAttributes.position||Y.morphAttributes.normal||Y.morphAttributes.color,we=Ye!==void 0?Ye.length:0,Xt=Bt.get(J),qe=p.state.lights;if(Q===!0&&(ht===!0||A!==M)){const ye=A===M&&J.id===x;lt.setState(J,A,ye)}let ve=!1;J.version===Xt.__version?(Xt.needsLights&&Xt.lightsStateVersion!==qe.state.version||Xt.outputColorSpace!==Ft||O.isBatchedMesh&&Xt.batching===!1||!O.isBatchedMesh&&Xt.batching===!0||O.isBatchedMesh&&Xt.batchingColor===!0&&O.colorTexture===null||O.isBatchedMesh&&Xt.batchingColor===!1&&O.colorTexture!==null||O.isInstancedMesh&&Xt.instancing===!1||!O.isInstancedMesh&&Xt.instancing===!0||O.isSkinnedMesh&&Xt.skinning===!1||!O.isSkinnedMesh&&Xt.skinning===!0||O.isInstancedMesh&&Xt.instancingColor===!0&&O.instanceColor===null||O.isInstancedMesh&&Xt.instancingColor===!1&&O.instanceColor!==null||O.isInstancedMesh&&Xt.instancingMorph===!0&&O.morphTexture===null||O.isInstancedMesh&&Xt.instancingMorph===!1&&O.morphTexture!==null||Xt.envMap!==Ut||J.fog===!0&&Xt.fog!==gt||Xt.numClippingPlanes!==void 0&&(Xt.numClippingPlanes!==lt.numPlanes||Xt.numIntersection!==lt.numIntersection)||Xt.vertexAlphas!==Yt||Xt.vertexTangents!==Qt||Xt.morphTargets!==$t||Xt.morphNormals!==_e||Xt.morphColors!==ke||Xt.toneMapping!==nn||Xt.morphTargetsCount!==we)&&(ve=!0):(ve=!0,Xt.__version=J.version);let yn=Xt.currentProgram;ve===!0&&(yn=us(J,z,O));let pi=!1,bn=!1,$i=!1;const ze=yn.getUniforms(),Nn=Xt.uniforms;if(Nt.useProgram(yn.program)&&(pi=!0,bn=!0,$i=!0),J.id!==x&&(x=J.id,bn=!0),pi||M!==A){Nt.buffers.depth.getReversed()?(et.copy(A.projectionMatrix),e0(et),n0(et),ze.setValue(D,"projectionMatrix",et)):ze.setValue(D,"projectionMatrix",A.projectionMatrix),ze.setValue(D,"viewMatrix",A.matrixWorldInverse);const fe=ze.map.cameraPosition;fe!==void 0&&fe.setValue(D,mt.setFromMatrixPosition(A.matrixWorld)),jt.logarithmicDepthBuffer&&ze.setValue(D,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(J.isMeshPhongMaterial||J.isMeshToonMaterial||J.isMeshLambertMaterial||J.isMeshBasicMaterial||J.isMeshStandardMaterial||J.isShaderMaterial)&&ze.setValue(D,"isOrthographic",A.isOrthographicCamera===!0),M!==A&&(M=A,bn=!0,$i=!0)}if(O.isSkinnedMesh){ze.setOptional(D,O,"bindMatrix"),ze.setOptional(D,O,"bindMatrixInverse");const ye=O.skeleton;ye&&(ye.boneTexture===null&&ye.computeBoneTexture(),ze.setValue(D,"boneTexture",ye.boneTexture,C))}O.isBatchedMesh&&(ze.setOptional(D,O,"batchingTexture"),ze.setValue(D,"batchingTexture",O._matricesTexture,C),ze.setOptional(D,O,"batchingIdTexture"),ze.setValue(D,"batchingIdTexture",O._indirectTexture,C),ze.setOptional(D,O,"batchingColorTexture"),O._colorsTexture!==null&&ze.setValue(D,"batchingColorTexture",O._colorsTexture,C));const Bn=Y.morphAttributes;if((Bn.position!==void 0||Bn.normal!==void 0||Bn.color!==void 0)&&Dt.update(O,Y,yn),(bn||Xt.receiveShadow!==O.receiveShadow)&&(Xt.receiveShadow=O.receiveShadow,ze.setValue(D,"receiveShadow",O.receiveShadow)),J.isMeshGouraudMaterial&&J.envMap!==null&&(Nn.envMap.value=Ut,Nn.flipEnvMap.value=Ut.isCubeTexture&&Ut.isRenderTargetTexture===!1?-1:1),J.isMeshStandardMaterial&&J.envMap===null&&z.environment!==null&&(Nn.envMapIntensity.value=z.environmentIntensity),bn&&(ze.setValue(D,"toneMappingExposure",v.toneMappingExposure),Xt.needsLights&&fs(Nn,$i),gt&&J.fog===!0&&vt.refreshFogUniforms(Nn,gt),vt.refreshMaterialUniforms(Nn,J,W,X,p.state.transmissionRenderTarget[A.id]),oo.upload(D,Is(Xt),Nn,C)),J.isShaderMaterial&&J.uniformsNeedUpdate===!0&&(oo.upload(D,Is(Xt),Nn,C),J.uniformsNeedUpdate=!1),J.isSpriteMaterial&&ze.setValue(D,"center",O.center),ze.setValue(D,"modelViewMatrix",O.modelViewMatrix),ze.setValue(D,"normalMatrix",O.normalMatrix),ze.setValue(D,"modelMatrix",O.matrixWorld),J.isShaderMaterial||J.isRawShaderMaterial){const ye=J.uniformsGroups;for(let fe=0,sn=ye.length;fe<sn;fe++){const jn=ye[fe];N.update(jn,yn),N.bind(jn,yn)}}return yn}function fs(A,z){A.ambientLightColor.needsUpdate=z,A.lightProbe.needsUpdate=z,A.directionalLights.needsUpdate=z,A.directionalLightShadows.needsUpdate=z,A.pointLights.needsUpdate=z,A.pointLightShadows.needsUpdate=z,A.spotLights.needsUpdate=z,A.spotLightShadows.needsUpdate=z,A.rectAreaLights.needsUpdate=z,A.hemisphereLights.needsUpdate=z}function ua(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return w},this.getActiveMipmapLevel=function(){return E},this.getRenderTarget=function(){return k},this.setRenderTargetTextures=function(A,z,Y){Bt.get(A.texture).__webglTexture=z,Bt.get(A.depthTexture).__webglTexture=Y;const J=Bt.get(A);J.__hasExternalTextures=!0,J.__autoAllocateDepthBuffer=Y===void 0,J.__autoAllocateDepthBuffer||re.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),J.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(A,z){const Y=Bt.get(A);Y.__webglFramebuffer=z,Y.__useDefaultFramebuffer=z===void 0};const Vi=D.createFramebuffer();this.setRenderTarget=function(A,z=0,Y=0){k=A,w=z,E=Y;let J=!0,O=null,gt=!1,Rt=!1;if(A){const Ut=Bt.get(A);if(Ut.__useDefaultFramebuffer!==void 0)Nt.bindFramebuffer(D.FRAMEBUFFER,null),J=!1;else if(Ut.__webglFramebuffer===void 0)C.setupRenderTarget(A);else if(Ut.__hasExternalTextures)C.rebindTextures(A,Bt.get(A.texture).__webglTexture,Bt.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){const $t=A.depthTexture;if(Ut.__boundDepthTexture!==$t){if($t!==null&&Bt.has($t)&&(A.width!==$t.image.width||A.height!==$t.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");C.setupDepthRenderbuffer(A)}}const Yt=A.texture;(Yt.isData3DTexture||Yt.isDataArrayTexture||Yt.isCompressedArrayTexture)&&(Rt=!0);const Qt=Bt.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(Qt[z])?O=Qt[z][Y]:O=Qt[z],gt=!0):A.samples>0&&C.useMultisampledRTT(A)===!1?O=Bt.get(A).__webglMultisampledFramebuffer:Array.isArray(Qt)?O=Qt[Y]:O=Qt,P.copy(A.viewport),R.copy(A.scissor),I=A.scissorTest}else P.copy(Z).multiplyScalar(W).floor(),R.copy(pt).multiplyScalar(W).floor(),I=Ot;if(Y!==0&&(O=Vi),Nt.bindFramebuffer(D.FRAMEBUFFER,O)&&J&&Nt.drawBuffers(A,O),Nt.viewport(P),Nt.scissor(R),Nt.setScissorTest(I),gt){const Ut=Bt.get(A.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_CUBE_MAP_POSITIVE_X+z,Ut.__webglTexture,Y)}else if(Rt){const Ut=Bt.get(A.texture),Yt=z;D.framebufferTextureLayer(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,Ut.__webglTexture,Y,Yt)}else if(A!==null&&Y!==0){const Ut=Bt.get(A.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,Ut.__webglTexture,Y)}x=-1},this.readRenderTargetPixels=function(A,z,Y,J,O,gt,Rt){if(!(A&&A.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ft=Bt.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Rt!==void 0&&(Ft=Ft[Rt]),Ft){Nt.bindFramebuffer(D.FRAMEBUFFER,Ft);try{const Ut=A.texture,Yt=Ut.format,Qt=Ut.type;if(!jt.textureFormatReadable(Yt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!jt.textureTypeReadable(Qt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}z>=0&&z<=A.width-J&&Y>=0&&Y<=A.height-O&&D.readPixels(z,Y,J,O,qt.convert(Yt),qt.convert(Qt),gt)}finally{const Ut=k!==null?Bt.get(k).__webglFramebuffer:null;Nt.bindFramebuffer(D.FRAMEBUFFER,Ut)}}},this.readRenderTargetPixelsAsync=async function(A,z,Y,J,O,gt,Rt){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ft=Bt.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Rt!==void 0&&(Ft=Ft[Rt]),Ft){const Ut=A.texture,Yt=Ut.format,Qt=Ut.type;if(!jt.textureFormatReadable(Yt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!jt.textureTypeReadable(Qt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(z>=0&&z<=A.width-J&&Y>=0&&Y<=A.height-O){Nt.bindFramebuffer(D.FRAMEBUFFER,Ft);const $t=D.createBuffer();D.bindBuffer(D.PIXEL_PACK_BUFFER,$t),D.bufferData(D.PIXEL_PACK_BUFFER,gt.byteLength,D.STREAM_READ),D.readPixels(z,Y,J,O,qt.convert(Yt),qt.convert(Qt),0);const _e=k!==null?Bt.get(k).__webglFramebuffer:null;Nt.bindFramebuffer(D.FRAMEBUFFER,_e);const ke=D.fenceSync(D.SYNC_GPU_COMMANDS_COMPLETE,0);return D.flush(),await t0(D,ke,4),D.bindBuffer(D.PIXEL_PACK_BUFFER,$t),D.getBufferSubData(D.PIXEL_PACK_BUFFER,0,gt),D.deleteBuffer($t),D.deleteSync(ke),gt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(A,z=null,Y=0){A.isTexture!==!0&&(Ms("WebGLRenderer: copyFramebufferToTexture function signature has changed."),z=arguments[0]||null,A=arguments[1]);const J=Math.pow(2,-Y),O=Math.floor(A.image.width*J),gt=Math.floor(A.image.height*J),Rt=z!==null?z.x:0,Ft=z!==null?z.y:0;C.setTexture2D(A,0),D.copyTexSubImage2D(D.TEXTURE_2D,Y,0,0,Rt,Ft,O,gt),Nt.unbindTexture()};const Pr=D.createFramebuffer(),Wi=D.createFramebuffer();this.copyTextureToTexture=function(A,z,Y=null,J=null,O=0,gt=null){A.isTexture!==!0&&(Ms("WebGLRenderer: copyTextureToTexture function signature has changed."),J=arguments[0]||null,A=arguments[1],z=arguments[2],gt=arguments[3]||0,Y=null),gt===null&&(O!==0?(Ms("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),gt=O,O=0):gt=0);let Rt,Ft,Ut,Yt,Qt,$t,_e,ke,nn;const Ye=A.isCompressedTexture?A.mipmaps[gt]:A.image;if(Y!==null)Rt=Y.max.x-Y.min.x,Ft=Y.max.y-Y.min.y,Ut=Y.isBox3?Y.max.z-Y.min.z:1,Yt=Y.min.x,Qt=Y.min.y,$t=Y.isBox3?Y.min.z:0;else{const Bn=Math.pow(2,-O);Rt=Math.floor(Ye.width*Bn),Ft=Math.floor(Ye.height*Bn),A.isDataArrayTexture?Ut=Ye.depth:A.isData3DTexture?Ut=Math.floor(Ye.depth*Bn):Ut=1,Yt=0,Qt=0,$t=0}J!==null?(_e=J.x,ke=J.y,nn=J.z):(_e=0,ke=0,nn=0);const we=qt.convert(z.format),Xt=qt.convert(z.type);let qe;z.isData3DTexture?(C.setTexture3D(z,0),qe=D.TEXTURE_3D):z.isDataArrayTexture||z.isCompressedArrayTexture?(C.setTexture2DArray(z,0),qe=D.TEXTURE_2D_ARRAY):(C.setTexture2D(z,0),qe=D.TEXTURE_2D),D.pixelStorei(D.UNPACK_FLIP_Y_WEBGL,z.flipY),D.pixelStorei(D.UNPACK_PREMULTIPLY_ALPHA_WEBGL,z.premultiplyAlpha),D.pixelStorei(D.UNPACK_ALIGNMENT,z.unpackAlignment);const ve=D.getParameter(D.UNPACK_ROW_LENGTH),yn=D.getParameter(D.UNPACK_IMAGE_HEIGHT),pi=D.getParameter(D.UNPACK_SKIP_PIXELS),bn=D.getParameter(D.UNPACK_SKIP_ROWS),$i=D.getParameter(D.UNPACK_SKIP_IMAGES);D.pixelStorei(D.UNPACK_ROW_LENGTH,Ye.width),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,Ye.height),D.pixelStorei(D.UNPACK_SKIP_PIXELS,Yt),D.pixelStorei(D.UNPACK_SKIP_ROWS,Qt),D.pixelStorei(D.UNPACK_SKIP_IMAGES,$t);const ze=A.isDataArrayTexture||A.isData3DTexture,Nn=z.isDataArrayTexture||z.isData3DTexture;if(A.isDepthTexture){const Bn=Bt.get(A),ye=Bt.get(z),fe=Bt.get(Bn.__renderTarget),sn=Bt.get(ye.__renderTarget);Nt.bindFramebuffer(D.READ_FRAMEBUFFER,fe.__webglFramebuffer),Nt.bindFramebuffer(D.DRAW_FRAMEBUFFER,sn.__webglFramebuffer);for(let jn=0;jn<Ut;jn++)ze&&(D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Bt.get(A).__webglTexture,O,$t+jn),D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Bt.get(z).__webglTexture,gt,nn+jn)),D.blitFramebuffer(Yt,Qt,Rt,Ft,_e,ke,Rt,Ft,D.DEPTH_BUFFER_BIT,D.NEAREST);Nt.bindFramebuffer(D.READ_FRAMEBUFFER,null),Nt.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else if(O!==0||A.isRenderTargetTexture||Bt.has(A)){const Bn=Bt.get(A),ye=Bt.get(z);Nt.bindFramebuffer(D.READ_FRAMEBUFFER,Pr),Nt.bindFramebuffer(D.DRAW_FRAMEBUFFER,Wi);for(let fe=0;fe<Ut;fe++)ze?D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Bn.__webglTexture,O,$t+fe):D.framebufferTexture2D(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,Bn.__webglTexture,O),Nn?D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,ye.__webglTexture,gt,nn+fe):D.framebufferTexture2D(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,ye.__webglTexture,gt),O!==0?D.blitFramebuffer(Yt,Qt,Rt,Ft,_e,ke,Rt,Ft,D.COLOR_BUFFER_BIT,D.NEAREST):Nn?D.copyTexSubImage3D(qe,gt,_e,ke,nn+fe,Yt,Qt,Rt,Ft):D.copyTexSubImage2D(qe,gt,_e,ke,Yt,Qt,Rt,Ft);Nt.bindFramebuffer(D.READ_FRAMEBUFFER,null),Nt.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else Nn?A.isDataTexture||A.isData3DTexture?D.texSubImage3D(qe,gt,_e,ke,nn,Rt,Ft,Ut,we,Xt,Ye.data):z.isCompressedArrayTexture?D.compressedTexSubImage3D(qe,gt,_e,ke,nn,Rt,Ft,Ut,we,Ye.data):D.texSubImage3D(qe,gt,_e,ke,nn,Rt,Ft,Ut,we,Xt,Ye):A.isDataTexture?D.texSubImage2D(D.TEXTURE_2D,gt,_e,ke,Rt,Ft,we,Xt,Ye.data):A.isCompressedTexture?D.compressedTexSubImage2D(D.TEXTURE_2D,gt,_e,ke,Ye.width,Ye.height,we,Ye.data):D.texSubImage2D(D.TEXTURE_2D,gt,_e,ke,Rt,Ft,we,Xt,Ye);D.pixelStorei(D.UNPACK_ROW_LENGTH,ve),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,yn),D.pixelStorei(D.UNPACK_SKIP_PIXELS,pi),D.pixelStorei(D.UNPACK_SKIP_ROWS,bn),D.pixelStorei(D.UNPACK_SKIP_IMAGES,$i),gt===0&&z.generateMipmaps&&D.generateMipmap(qe),Nt.unbindTexture()},this.copyTextureToTexture3D=function(A,z,Y=null,J=null,O=0){return A.isTexture!==!0&&(Ms("WebGLRenderer: copyTextureToTexture3D function signature has changed."),Y=arguments[0]||null,J=arguments[1]||null,A=arguments[2],z=arguments[3],O=arguments[4]||0),Ms('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(A,z,Y,J,O)},this.initRenderTarget=function(A){Bt.get(A).__webglFramebuffer===void 0&&C.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?C.setTextureCube(A,0):A.isData3DTexture?C.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?C.setTexture2DArray(A,0):C.setTexture2D(A,0),Nt.unbindTexture()},this.resetState=function(){w=0,E=0,k=null,Nt.reset(),de.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ni}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorspace=De._getDrawingBufferColorSpace(t),e.unpackColorSpace=De._getUnpackColorSpace()}}const yc={bvg1989:{id:"bvg1989",name:{tr:"BVG 1989 Sandgelb (Klasik)",de:"BVG 1989 Sandgelb",en:"BVG 1989 Sand Yellow"},primary:"#d8b44e",secondary:"#d8b44e",stripe:"#3b3528",roof:"#e7dfc7",bumper:"#252629",skirt:"#2f2d28",interiorWall:"#d6cdb4",seatColor:"#6f4e37",seatPattern:"brown-velour",logoText:"BVG"},bvg1994:{id:"bvg1994",name:{tr:"BVG 1994 Verkehrsgelb",de:"BVG 1994 Verkehrsgelb",en:"BVG 1994 Traffic Yellow"},primary:"#f2c200",secondary:"#e8e8e4",stripe:"#1f2328",roof:"#f1f1ed",bumper:"#1c1f24",skirt:"#25282e",interiorWall:"#dcdcd6",seatColor:"#254a78",seatPattern:"blue-grid",logoText:"BVG"},berlinTradition:{id:"berlinTradition",name:{tr:"Berlin Gelenek (Elfenbein)",de:"Berlin Tradition (Elfenbein)",en:"Berlin Tradition (Ivory)"},primary:"#e5d4a1",secondary:"#b83c2a",stripe:"#f4ecd4",roof:"#f0e6c8",bumper:"#2e2a26",skirt:"#8f2e20",interiorWall:"#dfd6be",seatColor:"#7a2c24",seatPattern:"burgundy",logoText:"BVG"},iettBonus:{id:"iettBonus",name:{tr:"İETT İstanbul (Bonus)",de:"IETT Istanbul (Bonus)",en:"IETT Istanbul (Bonus)"},primary:"#d99a1e",secondary:"#d99a1e",stripe:"#1f2937",roof:"#ece8dc",bumper:"#1a1e24",skirt:"#b87f12",interiorWall:"#dcd8ce",seatColor:"#1d4f8a",seatPattern:"istanbul-blue",logoText:"İETT"}},bc={ng272:{id:"ng272",name:"MAN NG272 (1992)",shortName:"MAN NG272",category:{tr:"18m Körüklü (Gelenkbus)",de:"18m Gelenkbus",en:"18m Articulated"},year:1992,length:17.94,frontLength:10.65,rearLength:6.45,bellowsLength:1.05,width:2.5,height:3.05,floorHeight:.34,wheelRadius:.5,wheelBase:5.58,trailerAxleOffset:4.15,hitchOffset:-4.4,articulated:!0,maxArticulationDeg:52,jackknifeWarningDeg:44,doubleDecker:!1,decks:1,doors:3,doorPositions:[{id:0,label:"D1",body:"front",z:4.15,side:1,width:1.25,role:"entry"},{id:1,label:"D2",body:"front",z:-.95,side:1,width:1.25,role:"exit"},{id:2,label:"D3",body:"rear",z:-1.65,side:1,width:1.25,role:"exit"}],kneelingDrop:.085,hasKneeling:!0,displayType:"annax",gearboxDefault:"auto",hasManualOption:!1,enginePowerHp:270,maxTorqueNm:1100,maxRpm:2350,idleRpm:580,maxSpeedKmh:76,massKg:17200,dragCoeff:.72,capacitySeated:42,capacityStanding:118,maxSteerDeg:43,fuelTankLiters:310,cameraDriver:{x:-.78,y:1.82,z:4.45},cameraTicket:{x:-.45,y:1.56,z:4.78,targetX:-.05,targetY:1.26,targetZ:4.95},cameraIbis:{x:-.72,y:1.52,z:4.85,targetX:-.35,targetY:1.32,targetZ:5.15},cameraCabin:{x:0,y:1.78,z:-2,targetX:0,targetY:1.4,targetZ:3.5},cockpitStyle:"modern92",defaultLivery:"bvg1989",description:{tr:"OMSI 2’nin efsane 18 metrelik körüklü BVG otobüsü. Gerçekçi körük mafsal fiziği, kuyruk savurma, 3 kapı, çömelme (kneeling) ve Voith otomatik şanzıman.",de:"Der legendäre 18m-Gelenkbus von OMSI 2 mit echter Knickphysik, Ausschwenken, 3 Türen, Kneeling und Voith-Automatik.",en:"OMSI 2’s iconic 18m articulated BVG bus with realistic bellows hitch physics, tail swing, 3 doors, kneeling and Voith automatic."}},nl202:{id:"nl202",name:"MAN NL202 (1992)",shortName:"MAN NL202",category:{tr:"12m Alçak Taban (Solo)",de:"12m Niederflur-Solo",en:"12m Low-Floor Solo"},year:1992,length:11.95,frontLength:11.95,rearLength:0,bellowsLength:0,width:2.5,height:2.98,floorHeight:.34,wheelRadius:.49,wheelBase:5.875,articulated:!1,maxArticulationDeg:0,jackknifeWarningDeg:90,doubleDecker:!1,decks:1,doors:2,doorPositions:[{id:0,label:"D1",body:"front",z:4.55,side:1,width:1.25,role:"entry"},{id:1,label:"D2",body:"front",z:-.95,side:1,width:1.25,role:"exit"}],kneelingDrop:.085,hasKneeling:!0,displayType:"annax",gearboxDefault:"auto",hasManualOption:!1,enginePowerHp:204,maxTorqueNm:820,maxRpm:2300,idleRpm:580,maxSpeedKmh:78,massKg:11400,dragCoeff:.68,capacitySeated:34,capacityStanding:68,maxSteerDeg:44,fuelTankLiters:250,cameraDriver:{x:-.78,y:1.8,z:4.82},cameraTicket:{x:-.45,y:1.54,z:5.15,targetX:-.05,targetY:1.25,targetZ:5.35},cameraIbis:{x:-.72,y:1.5,z:5.2,targetX:-.35,targetY:1.3,targetZ:5.52},cameraCabin:{x:0,y:1.75,z:-4.2,targetX:0,targetY:1.35,targetZ:4},cockpitStyle:"modern92",defaultLivery:"bvg1994",description:{tr:"Çevik ve modern 12 metrelik alçak taban şehir içi otobüsü. Dar sokaklar, hızlı hızlanma ve Voith DIWA otomatik vites.",de:"Wendiger 12m-Niederflurbus für dichten Stadtverkehr mit Kneeling und Voith-DIWA-Automatik.",en:"Agile 12m low-floor city bus built for tight urban turns with kneeling suspension and Voith DIWA automatic."}},sd202:{id:"sd202",name:"MAN SD202 D92 (1992)",shortName:"MAN D92",category:{tr:"Çift Katlı (Doppeldecker)",de:"Doppeldecker (D92)",en:"Double-Decker (D92)"},year:1992,length:11.4,frontLength:11.4,rearLength:0,bellowsLength:0,width:2.5,height:4.06,floorHeight:.48,wheelRadius:.5,wheelBase:5.5,articulated:!1,maxArticulationDeg:0,jackknifeWarningDeg:90,doubleDecker:!0,decks:2,doors:2,doorPositions:[{id:0,label:"D1",body:"front",z:4.25,side:1,width:1.25,role:"entry"},{id:1,label:"D2",body:"front",z:-.65,side:1,width:1.25,role:"exit"}],kneelingDrop:.04,hasKneeling:!1,displayType:"annax",gearboxDefault:"auto",hasManualOption:!1,enginePowerHp:215,maxTorqueNm:860,maxRpm:2250,idleRpm:560,maxSpeedKmh:72,massKg:13200,dragCoeff:.85,capacitySeated:78,capacityStanding:32,maxSteerDeg:42,fuelTankLiters:280,cameraDriver:{x:-.78,y:1.85,z:4.55},cameraTicket:{x:-.45,y:1.6,z:4.88,targetX:-.05,targetY:1.32,targetZ:5.05},cameraIbis:{x:-.72,y:1.56,z:4.92,targetX:-.35,targetY:1.35,targetZ:5.25},cameraCabin:{x:0,y:3.35,z:-2.8,targetX:0,targetY:2.95,targetZ:4.8},cockpitStyle:"modern92",defaultLivery:"bvg1989",description:{tr:"Berlin’in simgesi çift katlı SD202 D92! Yüksek ağırlık merkezi (daha fazla gövde yatması), iç merdiven, üst kat kamerası ve ANNAX matris tabela.",de:"Das Berliner Wahrzeichen als Doppeldecker! Höherer Schwerpunkt, Innentreppe, Oberdeck-Kamera und ANNAX-Matrix.",en:"Berlin’s iconic double-decker D92! Higher center of gravity with realistic body roll, interior stairs, upper-deck camera and ANNAX matrix."}},sd200:{id:"sd200",name:"MAN SD200 SD85 (1985)",shortName:"MAN SD85",category:{tr:"Klasik Çift Katlı (Rollband)",de:"Oldtimer Doppeldecker (Rollband)",en:"Vintage Double-Decker"},year:1985,length:11.4,frontLength:11.4,rearLength:0,bellowsLength:0,width:2.5,height:4.08,floorHeight:.56,wheelRadius:.5,wheelBase:5.5,articulated:!1,maxArticulationDeg:0,jackknifeWarningDeg:90,doubleDecker:!0,decks:2,doors:2,doorPositions:[{id:0,label:"D1",body:"front",z:4.2,side:1,width:1.22,role:"entry"},{id:1,label:"D2",body:"front",z:-.75,side:1,width:1.22,role:"exit"}],kneelingDrop:0,hasKneeling:!1,displayType:"rollband",gearboxDefault:"manual",hasManualOption:!0,enginePowerHp:192,maxTorqueNm:760,maxRpm:2200,idleRpm:540,maxSpeedKmh:68,massKg:13450,dragCoeff:.88,capacitySeated:76,capacityStanding:30,maxSteerDeg:41,fuelTankLiters:260,cameraDriver:{x:-.78,y:1.92,z:4.5},cameraTicket:{x:-.45,y:1.65,z:4.82,targetX:-.05,targetY:1.38,targetZ:5.02},cameraIbis:{x:-.72,y:1.62,z:4.88,targetX:-.35,targetY:1.4,targetZ:5.2},cameraCabin:{x:0,y:3.38,z:-2.8,targetX:0,targetY:2.98,targetZ:4.8},cockpitStyle:"vintage85",defaultLivery:"bvg1989",description:{tr:"1985 nostaljisi! Mekanik döner bez tabela (Rollband), seçilebilir 5 ileri manuel vites + debriyaj ve klasik VDO analog göstergeler.",de:"Nostalgie pur von 1985! Mechanisches Rollband, wahlweise 5-Gang-Schaltgetriebe mit Kupplung und klassische VDO-Rundinstrumente.",en:"Pure 1985 nostalgia! Mechanical scrolling Rollband destination sign, selectable 5-speed manual gearbox with clutch, and vintage VDO gauges."}}},df=Object.values(bc),uf=Object.values(yc);function Oi(i){return bc[i]||bc.ng272}function To(i){return yc[i]||yc.bvg1989}function wr(i,t=6){return i<1989||i===1989&&t<11?"preWall":i===1989&&t===11||i===1990?"mauerfall":"unified"}function Fi(i,t=6){return i<1989||i===1989&&t<11}function ab(i,t=6){return i>1991||i===1991&&t>=2}function ih(i,t=1989,e=10){if(!i)return"";if(i.namesByEra){if(t>=1994&&i.namesByEra.y1994)return i.namesByEra.y1994;if((t>1990||t===1990&&e>=9)&&i.namesByEra.y1991)return i.namesByEra.y1991;if(i.namesByEra.y1986)return i.namesByEra.y1986}return t>=1994&&i.name1994?i.name1994:t>=1991&&i.name1991?i.name1991:i.name||""}function dn(i,t,e=12,n=2,s={}){return{id:i,points:t,width:e,lanes:n,oneWay:!!s.oneWay,cobble:!!s.cobble,bridge:!!s.bridge,hasFence:!!s.hasFence,hasParking:!!s.hasParking,sidewalkWidth:s.sidewalkWidth??4.2,treeSpacing:s.treeSpacing??26,lampSpacing:s.lampSpacing??32,hasBuildings:s.hasBuildings??!0,buildingStyle:s.buildingStyle||"spandau",chronoMinYear:s.chronoMinYear??1900,chronoMaxYear:s.chronoMaxYear??2100}}const ob=[dn("ruhleben-chaussee",[[1160,0],[980,0],[820,0],[660,0],[500,0],[340,0]],14,4,{buildingStyle:"urban",lampSpacing:30,hasFence:!0,hasParking:!0}),dn("charlottenbruecke",[[340,0],[230,0]],13.5,4,{hasBuildings:!1,treeSpacing:999,lampSpacing:26,bridge:!0,sidewalkWidth:3.2}),dn("rathaus-breite",[[230,0],[110,0],[0,0]],13.5,2,{buildingStyle:"altstadt",cobble:!0,lampSpacing:26}),dn("ruhleben-turn",[[1160,0],[1235,0],[1235,-80],[1160,-80],[1160,0]],12,2,{hasBuildings:!1,hasFence:!0,hasParking:!0,treeSpacing:28}),dn("galen-staakener",[[0,0],[0,-140],[0,-290],[-70,-390],[-140,-490]],13,2,{buildingStyle:"spandau",lampSpacing:28,treeSpacing:24}),dn("falkenseer-chaussee",[[-140,-490],[-200,-590],[-200,-720],[-200,-860],[-200,-960]],13,2,{buildingStyle:"suburban",treeSpacing:22,lampSpacing:30}),dn("spektefeld-north",[[-200,-960],[-120,-1010],[-40,-1040],[0,-1060]],12,2,{buildingStyle:"suburban",treeSpacing:20}),dn("nervenklinik-turn",[[0,-1060],[72,-1060],[72,-1125],[0,-1125],[0,-1060]],11,2,{hasBuildings:!1,treeSpacing:22}),dn("altstadt-north",[[0,0],[50,-90],[60,-200],[20,-310],[-40,-390],[-140,-490]],11.5,2,{buildingStyle:"altstadt",cobble:!0,lampSpacing:26}),dn("freudstrasse-west",[[-200,-960],[-320,-990],[-430,-1020],[-510,-1040]],12,2,{buildingStyle:"suburban",treeSpacing:20}),dn("falkensee-extension",[[-510,-1040],[-650,-1060],[-790,-1060],[-930,-1060],[-1040,-1060]],11.5,2,{buildingStyle:"suburban",treeSpacing:22,chronoMinYear:1990}),dn("falkensee-turn",[[-1040,-1060],[-1105,-1060],[-1105,-1125],[-1040,-1125],[-1040,-1060]],10.5,2,{hasBuildings:!1,treeSpacing:20,chronoMinYear:1990}),dn("seeburger-corridor",[[0,0],[-120,60],[-250,120],[-390,170],[-530,220]],13,2,{buildingStyle:"spandau",lampSpacing:28,treeSpacing:24}),dn("heerstrasse-west",[[-530,220],[-680,280],[-820,330],[-960,360]],14,4,{buildingStyle:"urban",lampSpacing:30,treeSpacing:26}),dn("stadtgrenze-turn",[[-960,360],[-1030,360],[-1030,425],[-960,425],[-960,360]],11.5,2,{hasBuildings:!1,treeSpacing:24}),dn("south-altstadt-loop",[[1160,0],[1160,190],[920,260],[520,260],[180,220],[0,140],[0,0]],12,2,{buildingStyle:"altstadt",cobble:!0,lampSpacing:28})],lb=[{id:"havel-river",name:"Havel",points:[[275,-1350],[290,-850],[285,-350],[285,0],[295,340],[320,760],[310,1250]],width:92}];function Ui(i,t,e,n,s,r,a={}){return{id:i,name:t,x:e,z:n,side:s,dir:r,shelter:a.shelter??!0,timingPoint:!!a.timingPoint,name1991:a.name1991,name1994:a.name1994,chronoMinYear:a.chronoMinYear,chronoMaxYear:a.chronoMaxYear}}const xc=[{key:"ruhleben",name:"U Ruhleben",x:1145,z:0,dir:[-1,0],tp:!0,sh:!0},{key:"machadel",name:"Machadelweg",x:1055,z:0,dir:[-1,0],sh:!1},{key:"krematorium",name:"Krematorium Ruhleben",x:965,z:0,dir:[-1,0],sh:!0},{key:"polizei",name:"Polizei-Direktion West 2",x:875,z:0,dir:[-1,0],sh:!1},{key:"gueterbahn",name:"Güterbahn Ruhleben",x:785,z:0,dir:[-1,0],sh:!1},{key:"teltower",name:"Teltower Str.",x:695,z:0,dir:[-1,0],sh:!0},{key:"heidereuter",name:"Heidereuterstr. / Tiefwerderweg",x:605,z:0,dir:[-1,0],sh:!1},{key:"grenadier",name:"Grenadierstr.",x:505,z:0,dir:[-1,0],sh:!0},{key:"stresow",name:"Stresowplatz",x:380,z:0,dir:[-1,0],tp:!0,sh:!0},{key:"breite",name:"Breite Str. / Markt",x:150,z:0,dir:[-1,0],sh:!0},{key:"rathaus5",name:"S+U Rathaus Spandau",x:35,z:0,dir:[-1,0],tp:!0,sh:!0},{key:"galen",name:"Galenstr. (S Spandau West)",x:0,z:-82,dir:[0,-1],sh:!0},{key:"staakener",name:"Staakener Str.",x:0,z:-158,dir:[0,-1],sh:!1},{key:"dallgower",name:"Dallgower Str. / Petzoldweg",x:0,z:-230,dir:[0,-1],sh:!0},{key:"seegefelder_z",name:"Seegefelder Str. / Zeppelinstraße",x:-12,z:-305,dir:[-.55,-.83],sh:!0},{key:"spekteweg",name:"Spekteweg",x:-55,z:-368,dir:[-.58,-.81],sh:!1},{key:"merziger",name:"Merziger Str.",x:-95,z:-425,dir:[-.58,-.81],sh:!1},{key:"fc_zeppelin",name:"Falkenseer Chaussee / Zeppelinstraße",x:-138,z:-486,dir:[-.52,-.85],tp:!0,sh:!0},{key:"westerwald",name:"Westerwaldstr.",name1994:"Siegener Str. / Westerwaldstr.",x:-168,z:-536,dir:[-.51,-.86],sh:!0},{key:"muelheimer",name:"Mülheimer Str. / Frankenwaldstr.",x:-195,z:-582,dir:[-.25,-.97],sh:!1},{key:"kiesteich",name:"Am Kiesteich",name1994:"Wasserwerkstr. / Am Kiesteich",x:-200,z:-635,dir:[0,-1],sh:!0},{key:"spektefeld",name:"Spektefeld",x:-200,z:-685,dir:[0,-1],sh:!1},{key:"paul_gerhardt",name:"Paul-Gerhardt-Ring",x:-200,z:-732,dir:[0,-1],sh:!0},{key:"schulzentrum",name:"Im Spektefeld / Schulzentrum",x:-200,z:-782,dir:[0,-1],sh:!1},{key:"hochhausweg",name:"Hochhausweg",x:-200,z:-835,dir:[0,-1],sh:!1},{key:"fc_stadtrand",name:"Falkenseer Chaussee / Stadtrandstr.",x:-200,z:-892,dir:[0,-1],tp:!0,sh:!0},{key:"gluehwuermchen",name:"Glühwürmchenweg",x:-192,z:-956,dir:[.6,-.8],sh:!1},{key:"waldkh",name:"Griesingerstr. / Waldkrankenhaus",x:-120,z:-1010,dir:[.85,-.53],tp:!0,sh:!0},{key:"griesinger",name:"Griesingerstr.",x:-55,z:-1036,dir:[.92,-.39],sh:!1},{key:"nervenklinik",name:"Nervenklinik",x:-5,z:-1058,dir:[.92,-.39],tp:!0,sh:!0}],ff=[{key:"fk_bhf",name:"Falkensee Bahnhof",x:-1025,z:-1060,dir:[1,0],tp:!0,sh:!0,minY:1990},{key:"fk_seege",name:"Falkensee, Seegefelder Str.",x:-935,z:-1060,dir:[1,0],sh:!0,minY:1990},{key:"fk_rathaus",name:"Falkensee, Rathaus",x:-855,z:-1060,dir:[1,0],tp:!0,sh:!0,minY:1990},{key:"fk_koelner",name:"Falkensee, Kölner Str.",x:-780,z:-1060,dir:[1,0],sh:!1,minY:1990},{key:"fk_humboldt",name:"Falkensee, Humboldtallee",x:-705,z:-1060,dir:[1,0],sh:!0,minY:1990},{key:"fk_hamburger",name:"Falkensee, Hamburger Str.",x:-630,z:-1056,dir:[1,.1],sh:!1,minY:1990},{key:"fk_siedler",name:"Falkensee, Siedlereck",x:-555,z:-1046,dir:[1,.14],sh:!1,minY:1990}],lo=[{key:"freudstr",name:"Freudstraße",x:-455,z:-1026,dir:[.96,.25],tp:!0,sh:!0},{key:"l92_stadtrand",name:"Falkenseer Chaussee / Stadtrandstr.",x:-335,z:-992,dir:[.96,.25],sh:!0},{key:"am_bogen",name:"Am Bogen",x:-245,z:-970,dir:[.95,.25],sh:!1},{key:"beerwinkel",name:"Beerwinkel",x:-200,z:-870,dir:[0,1],sh:!1},{key:"l92_kiesteich",name:"Am Kiesteich",name1994:"Wasserwerkstraße",x:-200,z:-690,dir:[0,1],sh:!0},{key:"l92_muelheim",name:"Mülheimer Str.",x:-182,z:-560,dir:[.5,.86],sh:!1},{key:"l92_westerwald",name:"Westerwaldstraße",name1994:"Siegener Straße",x:-145,z:-498,dir:[.55,.83],tp:!0,sh:!0},{key:"l92_zeppelin",name:"Falkenseer Chaussee / Zeppelinstr.",x:-85,z:-435,dir:[.7,.71],sh:!0},{key:"zweibruecker",name:"Zweibrücker Str.",x:-42,z:-388,dir:[.65,.76],sh:!1},{key:"hohenzollern",name:"Hohenzollernring",x:5,z:-332,dir:[.45,.89],sh:!0},{key:"askanierring",name:"Askanierring",x:36,z:-270,dir:[.35,.93],sh:!1},{key:"flankenschanze",name:"Flankenschanze",x:55,z:-215,dir:[.1,.99],sh:!1},{key:"falkenseer_pl",name:"Falkenseer Platz",x:58,z:-158,dir:[-.08,.99],sh:!0},{key:"altstadt_u",name:"U Altstadt Spandau",x:52,z:-102,dir:[-.15,.98],sh:!0},{key:"hoher_steinweg",name:"Hoher Steinweg",x:36,z:-64,dir:[-.45,.89],sh:!1},{key:"moritzstr",name:"Moritzstr.",x:18,z:-32,dir:[-.48,.88],sh:!1},{key:"rathaus92",name:"S+U Rathaus Spandau",x:-15,z:8,dir:[-.89,.45],tp:!0,sh:!0},{key:"brunsb_ruhl",name:"Brunsbütteler Damm / Ruhlebener Str.",x:-95,z:48,dir:[-.89,.45],sh:!0},{key:"ziegelhof",name:"Seeburger Str. / Ziegelhof",x:-175,z:86,dir:[-.9,.44],sh:!1},{key:"seecktstr",name:"Seecktstraße",x:-245,z:118,dir:[-.91,.41],sh:!0},{key:"paewesiner",name:"Seeburger Str. / Päwesiner Weg",x:-315,z:144,dir:[-.93,.36],sh:!1},{key:"lutoner",name:"Lutoner Str.",x:-385,z:168,dir:[-.94,.34],sh:!1},{key:"blasewitzer",name:"Blasewitzer Ring",x:-455,z:193,dir:[-.94,.34],sh:!0},{key:"obstallee",name:"Obstallee",x:-525,z:218,dir:[-.94,.35],sh:!1},{key:"sandstr",name:"Heerstraße / Sandstraße",x:-610,z:252,dir:[-.93,.37],sh:!0},{key:"magistratsweg",name:"Heerstraße / Magistratsweg",x:-700,z:288,dir:[-.93,.37],sh:!0},{key:"heerstr_438",name:"Heerstraße 438–446",x:-790,z:320,dir:[-.94,.34],sh:!1},{key:"pillnitzer",name:"Pillnitzer Weg / Reimerweg",x:-875,z:342,dir:[-.97,.24],sh:!0},{key:"stadtgrenze",name:"Stadtgrenze",name1991:"Bergstraße",name1994:"Hahneberg",x:-950,z:358,dir:[-.98,.21],tp:!0,sh:!0}],Tr=[];for(const i of xc)Tr.push(Ui(`${i.key}_out`,i.name,i.x,i.z,-1,i.dir,{shelter:i.sh,timingPoint:i.tp,name1991:i.name1991,name1994:i.name1994})),Tr.push(Ui(`${i.key}_ret`,i.name,i.x,i.z,1,[-i.dir[0],-i.dir[1]],{shelter:i.sh,timingPoint:i.tp,name1991:i.name1991,name1994:i.name1994}));for(const i of[...ff,...lo])Tr.push(Ui(`${i.key}_out`,i.name,i.x,i.z,-1,i.dir,{shelter:i.sh,timingPoint:i.tp,name1991:i.name1991,name1994:i.name1994,chronoMinYear:i.minY})),Tr.push(Ui(`${i.key}_ret`,i.name,i.x,i.z,1,[-i.dir[0],-i.dir[1]],{shelter:i.sh,timingPoint:i.tp,name1991:i.name1991,name1994:i.name1994,chronoMinYear:i.minY}));Tr.push(Ui("n_brunsb","Brunsbütteler Damm / Klosterstr.",920,260,-1,[-1,0],{shelter:!0}),Ui("n_tiefwerder","Altstadt Spandau / Markt",520,260,-1,[-1,0],{shelter:!0,timingPoint:!0}),Ui("n_kloster","Klosterstraße",180,220,-1,[-1,0],{shelter:!0}));const cb=[{id:"int-rathaus",x:0,z:0,hasTrafficLight:!0,cycleSec:34},{id:"int-stresow",x:340,z:0,hasTrafficLight:!0,cycleSec:30},{id:"int-ruhleben",x:820,z:0,hasTrafficLight:!0,cycleSec:30},{id:"int-zeppelin",x:-140,z:-490,hasTrafficLight:!0,cycleSec:32},{id:"int-stadtrand",x:-200,z:-960,hasTrafficLight:!0,cycleSec:30},{id:"int-heerstr",x:-530,z:220,hasTrafficLight:!0,cycleSec:30}],hb=[{id:"rathaus-spandau",type:"rathaus",name:"S+U Rathaus Spandau",x:-58,z:-56,rotY:0},{id:"ubahn-ruhleben",type:"ubahn",name:"U-Bahnhof Ruhleben",x:1185,z:-42,rotY:Math.PI/2},{id:"ruhleben-tower",type:"brickTower",name:"Ruhleben Depot Turm",x:1095,z:-58,rotY:0},{id:"nervenklinik-gate",type:"hospital",name:"Nervenklinik Spandau",x:-55,z:-1105,rotY:0},{id:"waldkh-bldg",type:"hospital",name:"Waldkrankenhaus",x:-135,z:-1058,rotY:.45},{id:"nikolai-church",type:"church",name:"St. Nikolai Kirche",x:145,z:58,rotY:0},{id:"krematorium",type:"brickTower",name:"Krematorium Ruhleben",x:965,z:-46,rotY:0},{id:"falkensee-bhf",type:"station",name:"Falkensee Bahnhof",x:-1072,z:-1108,rotY:0,chronoMinYear:1990},{id:"berlin-wall-north",type:"berlinWall",name:"Berliner Mauer / Falkensee",x:-510,z:-1040,rotY:.25,chronoMaxYear:1990},{id:"berlin-wall-south",type:"berlinWall",name:"Berliner Mauer / Stadtgrenze",x:-992,z:368,rotY:.2,chronoMaxYear:1990}],db=[dn("grundorf-main",[[-420,0],[-280,0],[-140,0],[0,0],[150,0],[300,0],[450,0]],11.5,2,{buildingStyle:"village",treeSpacing:22,lampSpacing:34}),dn("grundorf-kh-loop",[[450,0],[520,-45],[520,-165],[450,-215],[330,-215],[270,-145],[300,0]],11,2,{buildingStyle:"village",treeSpacing:24}),dn("grundorf-farm-loop",[[-420,0],[-485,0],[-485,-75],[-420,-75],[-420,0]],10.5,2,{hasBuildings:!1,hasFence:!0,treeSpacing:18})],Sc=[{key:"g_bauernhof",name:"Bauernhof",x:-400,z:0,dir:[1,0],tp:!0,sh:!0},{key:"g_nordspitze",name:"Nordspitze",x:-240,z:0,dir:[1,0],sh:!0},{key:"g_elsterplatz",name:"Elsterplatz",x:-85,z:0,dir:[1,0],sh:!0},{key:"g_gaussdorf",name:"Gaußdorf",x:75,z:0,dir:[1,0],tp:!0,sh:!0},{key:"g_ausbau",name:"Einsteindorf Ausbau",x:220,z:0,dir:[1,0],sh:!1},{key:"g_marktpl",name:"Einsteindorf Marktpl.",x:370,z:0,dir:[1,0],tp:!0,sh:!0},{key:"g_krankenhaus",name:"Krankenhaus",x:430,z:-215,dir:[-1,0],tp:!0,sh:!0}],Mc=[];for(const i of Sc)Mc.push(Ui(`${i.key}_out`,i.name,i.x,i.z,-1,i.dir,{shelter:i.sh,timingPoint:i.tp})),Mc.push(Ui(`${i.key}_ret`,i.name,i.x,i.z,1,[-i.dir[0],-i.dir[1]],{shelter:i.sh,timingPoint:i.tp}));const ub=[{id:"int-g-elster",x:-85,z:0,hasTrafficLight:!1,cycleSec:30},{id:"int-g-einstein",x:300,z:0,hasTrafficLight:!0,cycleSec:28}],fb=[{id:"g-farm",type:"barn",name:"Nordspitze Bauernhof",x:-425,z:48,rotY:0},{id:"g-church",type:"church",name:"Gaußdorf Kirche",x:78,z:-48,rotY:0},{id:"g-hospital",type:"hospital",name:"Einsteindorf Krankenhaus",x:430,z:-265,rotY:0},{id:"g-rail",type:"railCrossing",name:"Bahnübergang Nordspitze",x:-165,z:0,rotY:0}],pb=[{id:"grundorf-stream",name:"Grundorfer Bach",points:[[-45,-360],[-30,-140],[-10,0],[18,170],[40,320]],width:18}];function bs(i,t,e=42){return i.map((n,s)=>({id:`${n.key}_${t}`,offsetSec:s*e}))}const wc={spandau:{id:"spandau",name:{tr:"Berlin-Spandau (1986–1994)",de:"Berlin-Spandau (1986–1994)",en:"Berlin-Spandau (1986–1994)"},description:{tr:"OMSI 2 birebir Berlin-Spandau haritası! Hat 5/130 (30 durak), Hat 92/137 (36 durak, Falkensee Chrono), Havel Nehri ve Berlin Duvarı.",de:"Originalgetreues Berlin-Spandau mit Linie 5/130 (30 Haltestellen), 92/137 (bis 36 Haltestellen inkl. Falkensee), Havel & Mauer.",en:"1-to-1 Berlin-Spandau with Line 5/130 (30 stops), Line 92/137 (up to 36 stops w/ Falkensee Chrono), Havel River & Berlin Wall."},hasChrono:!0,defaultYear:1989,defaultMonth:10,bounds:{minX:-1200,maxX:1320,minZ:-1220,maxZ:480},roads:ob,waterways:lb,stops:Tr,intersections:cb,landmarks:hb,routes:[{id:"line5_out",linePre:"5",linePost:"130",ibisPre:"00501",ibisPost:"13001",routeCode:"01",zielCode:"012",destName:"Nervenklinik",destSubtitle:"über S+U Rathaus Spandau",chronoPhase:"all",color:"#2563eb",distanceKm:12,waypoints:[[1145,0],[980,0],[820,0],[660,0],[500,0],[340,0],[230,0],[110,0],[0,0],[0,-140],[0,-290],[-70,-390],[-140,-490],[-200,-590],[-200,-720],[-200,-860],[-200,-960],[-120,-1010],[-40,-1040],[0,-1060]],stops:bs(xc,"out",42)},{id:"line5_ret",linePre:"5",linePost:"130",ibisPre:"00501",ibisPost:"13001",routeCode:"02",zielCode:"001",destName:"U Ruhleben",destSubtitle:"über S+U Rathaus Spandau",chronoPhase:"all",color:"#2563eb",distanceKm:12,waypoints:[[0,-1060],[-40,-1040],[-120,-1010],[-200,-960],[-200,-860],[-200,-720],[-200,-590],[-140,-490],[-70,-390],[0,-290],[0,-140],[0,0],[110,0],[230,0],[340,0],[500,0],[660,0],[820,0],[980,0],[1145,0]],stops:bs([...xc].reverse(),"ret",42)},{id:"line92_west",linePre:"92",linePost:"137",ibisPre:"09201",ibisPost:"13701",routeCode:"01",zielCode:"045",destNamePre:"Stadtgrenze",destNamePost:"Hahneberg",destName:"Stadtgrenze",destSubtitle:"über S+U Rathaus Spandau",chronoPhase:"all",color:"#dc2626",distanceKm:15.8,waypointsPre:[[-455,-1026],[-320,-990],[-200,-960],[-200,-860],[-200,-720],[-200,-590],[-140,-490],[-40,-390],[20,-310],[60,-200],[50,-90],[0,0],[-120,60],[-250,120],[-390,170],[-530,220],[-680,280],[-820,330],[-950,358]],waypointsPost:[[-1025,-1060],[-930,-1060],[-790,-1060],[-650,-1060],[-510,-1040],[-430,-1020],[-320,-990],[-200,-960],[-200,-860],[-200,-720],[-200,-590],[-140,-490],[-40,-390],[20,-310],[60,-200],[50,-90],[0,0],[-120,60],[-250,120],[-390,170],[-530,220],[-680,280],[-820,330],[-950,358]],waypoints:[[-455,-1026],[-320,-990],[-200,-960],[-200,-860],[-200,-720],[-200,-590],[-140,-490],[-40,-390],[20,-310],[60,-200],[50,-90],[0,0],[-120,60],[-250,120],[-390,170],[-530,220],[-680,280],[-820,330],[-950,358]],stopsPre:bs(lo,"out",40),stopsPost:bs([...ff,...lo],"out",38),stops:bs(lo,"out",40)},{id:"line5n_night",linePre:"5N",linePost:"N30",ibisPre:"90501",ibisPost:"93001",routeCode:"01",zielCode:"099",destName:"S+U Rathaus Spandau",destSubtitle:"Nachtlinie / Altstadt",chronoPhase:"all",color:"#6366f1",distanceKm:6.4,waypoints:[[1145,0],[1160,0],[1160,190],[920,260],[520,260],[180,220],[0,140],[0,0]],stops:[{id:"ruhleben_out",offsetSec:0},{id:"n_brunsb",offsetSec:90},{id:"n_tiefwerder",offsetSec:175},{id:"n_kloster",offsetSec:255},{id:"rathaus5_out",offsetSec:325}]}]},grundorf:{id:"grundorf",name:{tr:"Grundorf (Eğitim Haritası)",de:"Grundorf (Übungskarte)",en:"Grundorf (Training Map)"},description:{tr:"OMSI 2 birebir Grundorf haritası: Line 76 (7 durak — Bauernhof ↔ Nordspitze ↔ Elsterplatz ↔ Gaußdorf ↔ Einsteindorf ↔ Krankenhaus).",de:"Originalgetreues Grundorf mit Linie 76 (7 Haltestellen): Bauernhof bis Einsteindorf Krankenhaus.",en:"1-to-1 Grundorf training map featuring Line 76 (exact 7 stops) from Bauernhof to Einsteindorf Krankenhaus."},hasChrono:!1,defaultYear:1989,defaultMonth:6,bounds:{minX:-560,maxX:600,minZ:-320,maxZ:180},roads:db,waterways:pb,stops:Mc,intersections:ub,landmarks:fb,routes:[{id:"line76_out",linePre:"76",linePost:"76",ibisPre:"07601",ibisPost:"07601",routeCode:"01",zielCode:"076",destName:"Krankenhaus",destSubtitle:"Einsteindorf",chronoPhase:"all",color:"#16a34a",distanceKm:3.1,waypoints:[[-400,0],[-280,0],[-140,0],[0,0],[150,0],[300,0],[450,0],[520,-45],[520,-165],[450,-215],[430,-215]],stops:bs(Sc,"out",48)},{id:"line76_ret",linePre:"76",linePost:"76",ibisPre:"07601",ibisPost:"07601",routeCode:"02",zielCode:"075",destName:"Bauernhof",destSubtitle:"Nordspitze",chronoPhase:"all",color:"#16a34a",distanceKm:3,waypoints:[[430,-215],[330,-215],[270,-145],[300,0],[150,0],[0,0],[-140,0],[-280,0],[-400,0]],stops:bs([...Sc].reverse(),"ret",48)}]}},mb=Object.values(wc);function Ln(i){return wc[i]||wc.spandau}function In(i,t,e=1989,n=10){const s=Ln(i),r=s.routes.find(g=>g.id===t)||s.routes[0],a=ab(e,n),o=!Fi(e,n),l=a?r.linePost:r.linePre,c=a?r.ibisPost:r.ibisPre;let h=o&&r.destNamePost?r.destNamePost:r.destNamePre||r.destName;r.id==="line92_west"&&e>=1994?h="Hahneberg":r.id==="line92_west"&&(e>1990||e===1990&&n>=9)&&(h="Bergstraße");const d=o&&r.waypointsPost?r.waypointsPost:r.waypointsPre||r.waypoints,f=(o&&r.stopsPost?r.stopsPost:r.stopsPre||r.stops).map((g,y)=>{const m=s.stops.find(p=>p.id===g.id);return m?{...m,name:ih(m,e,n),offsetSec:g.offsetSec,index:y}:null}).filter(Boolean);return{...r,line:l,ibisCode:c,destName:h,waypoints:d,stops:f,postRenumbering:a,wallStanding:!o}}function Tc(i,t,e=1989,n=10){const s=In(i,t,e,n),r=s.waypoints[0],a=s.waypoints[1]||[r[0]+10,r[1]],o=a[0]-r[0],l=a[1]-r[1],c=Math.hypot(o,l)||1,h=o/c,d=l/c,u=Math.atan2(h,d),f=-d,g=h;return{x:r[0]+f*2.8,z:r[1]+g*2.8,yaw:u}}function Gd(i,t,e,n=1989,s=10){const r=Ln(i),a=String(t||"").slice(0,3),o=String(e||"").padStart(2,"0");for(const l of r.routes){const c=In(i,l.id,n,s),h=l.ibisPre.slice(0,3)===a,d=l.ibisPost.slice(0,3)===a;if((h||d)&&l.routeCode===o)return c}for(const l of r.routes){const c=In(i,l.id,n,s);if(String(c.line)===String(t).replace(/^0+/,"")&&l.routeCode===o)return c}return null}function Ec(i,t,e,n,s,r){const a=s-e,o=r-n,l=a*a+o*o;if(l<1e-6)return{distSq:(i-e)**2+(t-n)**2,t:0,cx:e,cz:n};const c=Math.max(0,Math.min(1,((i-e)*a+(t-n)*o)/l)),h=e+a*c,d=n+o*c;return{distSq:(i-h)**2+(t-d)**2,t:c,cx:h,cz:d}}function pf(i,t,e,n=1989){const s=Ln(i);let r={dist:1/0,halfWidth:6,roadId:null,cx:t,cz:e,onCurb:!1,offRoad:!0};for(const a of s.roads)if(!(n<a.chronoMinYear||n>a.chronoMaxYear))for(let o=0;o<a.points.length-1;o++){const l=a.points[o],c=a.points[o+1],h=Ec(t,e,l[0],l[1],c[0],c[1]),d=Math.sqrt(h.distSq);if(d<r.dist){const u=a.width*.5;r={dist:d,halfWidth:u,roadId:a.id,cx:h.cx,cz:h.cz,onCurb:d>u-.5&&d<u+1.2,offRoad:d>u+a.sidewalkWidth}}}return r}function mf(i,t,e){return i!=="spandau"||!Fi(t,e)?null:{x:-510,zMin:-1120,zMax:-960,thickness:3}}const ss=[{id:"kurz",code:"K",pricePf:170,priceDM:1.7,keyHint:"1",name:{tr:"Kurzstrecke (Kısa Mesafe)",de:"Kurzstrecke",en:"Short Trip"},shortName:{tr:"Kısa",de:"Kurz",en:"Short"},color:"#3b82f6",weight:22},{id:"normal",code:"N",pricePf:270,priceDM:2.7,keyHint:"2",name:{tr:"Normaltarif (Tam Bilet)",de:"Normaltarif",en:"Single Adult"},shortName:{tr:"Tam",de:"Normal",en:"Adult"},color:"#eab308",weight:42},{id:"ermaessigt",code:"E",pricePf:170,priceDM:1.7,keyHint:"3",name:{tr:"Ermäßigt (İndirimli / Öğrenci)",de:"Ermäßigt",en:"Reduced / Child"},shortName:{tr:"İnd.",de:"Erm.",en:"Red."},color:"#22c55e",weight:18},{id:"tageskarte",code:"T",pricePf:900,priceDM:9,keyHint:"4",name:{tr:"Tageskarte (Günlük Kart)",de:"Tageskarte",en:"Day Pass"},shortName:{tr:"Günlük",de:"Tag",en:"Day"},color:"#f97316",weight:10},{id:"sammelkarte",code:"S",pricePf:1e3,priceDM:10,keyHint:"5",name:{tr:"Sammelkarte (4’lü Çoklu Bilet)",de:"Sammelkarte (4er)",en:"4-Trip Strip"},shortName:{tr:"Çoklu",de:"Sammel",en:"Multi"},color:"#a855f7",weight:8}],gb=[{id:"5dm",valuePf:500,label:"5 DM",type:"coin",color:"#d4d8de",size:30},{id:"2dm",valuePf:200,label:"2 DM",type:"coin",color:"#cbd2da",size:27},{id:"1dm",valuePf:100,label:"1 DM",type:"coin",color:"#bfc7d1",size:24},{id:"50pf",valuePf:50,label:"50 Pf",type:"coin",color:"#b4bcc6",size:22},{id:"10pf",valuePf:10,label:"10 Pf",type:"coin",color:"#c49a55",size:20},{id:"5pf",valuePf:5,label:"5 Pf",type:"coin",color:"#b58442",size:18}],_b={kurz:[170,200,500,1e3],normal:[270,300,500,1e3,2e3],ermaessigt:[170,200,500,1e3],tageskarte:[900,1e3,2e3],sammelkarte:[1e3,2e3]};function ar(i){return`${(Math.round(i)/100).toFixed(2).replace(".",",")} DM`}function Hd(i){return ss.find(t=>t.id===i)||ss[1]}function vb(){const i=ss.reduce((r,a)=>r+a.weight,0);let t=Math.random()*i,e=ss[1];for(const r of ss)if(t-=r.weight,t<=0){e=r;break}const n=_b[e.id]||[e.pricePf],s=n[Math.floor(Math.random()*n.length)];return{ticketId:e.id,ticket:e,paidPf:s,changeDuePf:s-e.pricePf}}const yb=[{code:"tr",label:"🇹🇷 Türkçe"},{code:"de",label:"🇩🇪 Deutsch"},{code:"en",label:"🇬🇧 English"}],Xa={tr:{appTitle:"OMSI 2: Modern Edition",appSubtitle:"Berlin-Spandau 1986–1994 • Birebir Harita, Modern Fizik & Çok Oyunculu",tabPlay:"Sefer Başlat",tabMultiplayer:"Çok Oyunculu Lobi",tabControls:"Kontroller (F1)",tabCareer:"Kariyer",selectMap:"Harita Seçimi",chronoYear:"Chrono Yılı (Tarih Evrimi)",chronoPreWall:"Duvar Ayakta • Eski Hatlar (5 / 92 / 5N)",chronoFall:"Duvar Yıkıldı! (Mauerfall) • Trabant Akını",chronoUnified:"Birleşmiş Berlin • Yeni Hatlar (130 / 137 / N30) • Falkensee Açık",selectBus:"Otobüs Seçimi",selectLivery:"Boya / Kaplama",selectRoute:"Hat & Güzergah",selectWeather:"Hava Durumu",selectSeason:"Mevsim",selectTime:"Saat (24s)",realismPreset:"Gerçekçilik Seviyesi",gearbox:"Şanzıman",autoGear:"Otomatik (Voith DIWA)",manualGear:"Manuel (5 İleri + Debriyaj)",autoTicket:"Otomatik Bilet & Para Üstü",randomFailures:"Rastgele Arızalar",helperArrows:"3D Sarı Yol Okları (Hilfspfeile)",startSolo:"Tek Oyunculu Başla",joinOrCreate:"Odaya Katıl / Oluştur",playerName:"Sürücü Adı",roomCode:"Oda Kodu",createRoom:"Yeni Oda Aç",joinRoom:"Odaya Katıl",publicRooms:"Açık Odalar",noRooms:"Şu an açık oda yok — ilk odayı sen aç!",offlineFallback:"Çevrimdışı / Tek oyunculu modda da tüm özellikler çalışır.",speed:"Hız",rpm:"Devir",airBar:"Hava",temp:"Hararet",fuel:"Yakıt",gear:"Vites",cabin:"Kabin",passengers:"Yolcu",delay:"Gecikme",onTime:"Zamanında",early:"Erken",late:"Geç",engineOff:"Motor Kapalı (E: Çalıştır/Kapat)",parkingBrake:"El Freni (Space)",engineBrake:"Motor Freni (B)",cruiseControl:"Hız Sabitleyici (C)",busStopBrake:"Durak Freni (Q)",kneeling:"Çömelme (N)",doors:"Kapılar (Z/X/V)",hazard:"Dörtlü (F)",lights:"Farlar (L)",highBeam:"Uzun Far (K)",beacon:"Çakar (O)",wipers:"Silecek (P)",horn:"Korna (H)",heater:"Kalorifer",defroster:"Cam Çözücü",ibis:"IBIS-2 (F5)",tickets:"Bilet & Para (F8)",timetable:"Tarife (F6)",radio:"Radyo / Müzik (R)",radar:"Radar",worldMap:"Dünya Haritası (M)",garage:"Garaj Yöneticisi (G)",mirrors:"Aynalar (F2)",advisor:"Rota Danışmanı (F3–F9)",diagnostics:"Araç Teşhisi (F7)",dashMode:"Pano Modu (I)",screenshot:"Ekran Görüntüsü (F10)",screenshotSaved:"📸 Ekran görüntüsü kaydedildi!",menu:"Menü",camera:"Kamera (1–9)",autoSetup:"Hızlı Başlat (Motor+IBIS)",issueTicket:"Bilet Kes",clearCoins:"Temizle",wrongTicket:"Yanlış bilet tipi!",wrongChange:"Eksik veya yanlış para üstü!",ticketOk:"Bilet verildi — İyi yolculuklar!",noCustomer:"Bekleyen yolcu yok",customerWants:"İstenen Bilet",customerPaid:"Verilen Para",changeDue:"Para Üstü",givenChange:"Verdiğiniz",auswertungTitle:"Sefer Değerlendirmesi (Auswertung)",punctuality:"Dakiklik",comfort:"Konfor",ticketing:"Bilet Doğruluğu",safety:"Güvenlik",grade:"Not",close:"Kapat",backToLauncher:"Ana Menüye Dön",restartShift:"Seferi Yeniden Başlat",repairBus:"Acil Tamir / Reset",refuelBus:"Yakıt Doldur",washBus:"Otobüsü Yıka",jackknifeWarn:"⚠️ KÖRÜK AÇISI KRİTİK!",lowAirWarn:"⚠️ HAVA BASINCI DÜŞÜK!",doorInterlockWarn:"⚠️ KAPI AÇIK — GAZ KİLİTLİ",overheatWarn:"⚠️ MOTOR HARARETİ YÜKSEK!",redLightWarn:"🚨 KIRMIZI IŞIK İHLALİ!",fogWarn:"Buğu! Kalorifer/Cam çözücüyü aç",weatherClear:"Açık",weatherOvercast:"Bulutlu",weatherRain:"Yağmurlu",weatherStorm:"Fırtınalı",weatherFog:"Sisli",weatherSnow:"Karlı",seasonSpring:"İlkbahar",seasonSummer:"Yaz",seasonAutumn:"Sonbahar",seasonWinter:"Kış",realismArcade:"Rahat (Otomatik Bilet & Kolay)",realismRealistic:"Gerçekçi (OMSI 2 Standart)",realismPro:"Usta (Tam Simülasyon + Arızalar)",nextStop:"Sonraki Durak",terminus:"Son Durak",line:"Hat",route:"Rota",dest:"Hedef",radioPlaceholder:"Sürücü telsiz mesajı...",send:"Gönder",playersOnline:"Çevrimiçi"},de:{appTitle:"OMSI 2: Modern Edition",appSubtitle:"Berlin-Spandau 1986–1994 • Originalgetreue Karte & Multiplayer",tabPlay:"Fahrt starten",tabMultiplayer:"Multiplayer-Lobby",tabControls:"Steuerung (F1)",tabCareer:"Karriere",selectMap:"Karte wählen",chronoYear:"Chrono-Jahr",chronoPreWall:"Mauer steht • Alte Linien (5 / 92 / 5N)",chronoFall:"Mauerfall! • Trabant-Verkehr",chronoUnified:"Wiedervereinigt • Neue Linien (130 / 137 / N30) • Falkensee",selectBus:"Bus wählen",selectLivery:"Lackierung",selectRoute:"Linie & Route",selectWeather:"Wetter",selectSeason:"Jahreszeit",selectTime:"Uhrzeit (24h)",realismPreset:"Realismus",gearbox:"Getriebe",autoGear:"Automatik (Voith DIWA)",manualGear:"Schaltgetriebe (5-Gang)",autoTicket:"Auto-Fahrkartenverkauf",randomFailures:"Zufällige Störungen",helperArrows:"3D-Hilfspfeile",startSolo:"Einzelspieler starten",joinOrCreate:"Beitreten / Erstellen",playerName:"Fahrername",roomCode:"Raumcode",createRoom:"Raum erstellen",joinRoom:"Beitreten",publicRooms:"Öffentliche Räume",noRooms:"Keine Räume offen — erstelle den ersten!",offlineFallback:"Alle Funktionen laufen auch offline im Einzelspieler.",speed:"Tempo",rpm:"U/min",airBar:"Druck",temp:"Temp",fuel:"Tank",gear:"Gang",cabin:"Innen",passengers:"Fahrg.",delay:"Versp.",onTime:"Pünktlich",early:"Verfrüht",late:"Verspätet",engineOff:"Motor aus (E: Start/Stop)",parkingBrake:"Feststellbremse (Space)",engineBrake:"Motorbremse (B)",cruiseControl:"Tempomat (C)",busStopBrake:"Haltestellenbremse (Q)",kneeling:"Kneeling (N)",doors:"Türen (Z/X/V)",hazard:"Warnblinker (F)",lights:"Licht (L)",highBeam:"Fernlicht (K)",beacon:"Rundumleuchte (O)",wipers:"Wischer (P)",horn:"Hupe (H)",heater:"Heizung",defroster:"Entfroster",ibis:"IBIS-2 (F5)",tickets:"Fahrkarten (F8)",timetable:"Fahrplan (F6)",radio:"Radio / Musik (R)",radar:"Radar",worldMap:"Weltkarte (M)",garage:"Garage (G)",mirrors:"Spiegel (F2)",advisor:"Routenberater (F3–F9)",diagnostics:"Diagnose (F7)",dashMode:"Anzeige (I)",screenshot:"Screenshot (F10)",screenshotSaved:"📸 Screenshot gespeichert!",menu:"Menü",camera:"Kamera (1–9)",autoSetup:"Schnellstart (Motor+IBIS)",issueTicket:"Drucken",clearCoins:"Leeren",wrongTicket:"Falsche Fahrkarte!",wrongChange:"Wechselgeld stimmt nicht!",ticketOk:"Danke, gute Fahrt!",noCustomer:"Kein Fahrgast",customerWants:"Wunsch",customerPaid:"Gegeben",changeDue:"Rückgeld",givenChange:"Ausgegeben",auswertungTitle:"Fahrt-Auswertung",punctuality:"Pünktlichkeit",comfort:"Komfort",ticketing:"Fahrkartenverkauf",safety:"Sicherheit",grade:"Note",close:"Schließen",backToLauncher:"Hauptmenü",restartShift:"Neu starten",repairBus:"Reparatur / Reset",refuelBus:"Tanken",washBus:"Waschen",jackknifeWarn:"⚠️ KNICKWINKEL KRITISCH!",lowAirWarn:"⚠️ BREMSDRUCK NIEDRIG!",doorInterlockWarn:"⚠️ TÜR OFFEN — SPERRE",overheatWarn:"⚠️ MOTOR ÜBERHITZT!",redLightWarn:"🚨 ROTLICHTVERSTOSS!",fogWarn:"Scheibe beschlagen! Heizung/Entfroster",weatherClear:"Klar",weatherOvercast:"Bewölkt",weatherRain:"Regen",weatherStorm:"Sturm",weatherFog:"Nebel",weatherSnow:"Schnee",seasonSpring:"Frühling",seasonSummer:"Sommer",seasonAutumn:"Herbst",seasonWinter:"Winter",realismArcade:"Leicht (Auto-Tickets)",realismRealistic:"Realistisch (OMSI 2)",realismPro:"Profi (Vollsimulation + Störungen)",nextStop:"Nächster Halt",terminus:"Endstelle",line:"Linie",route:"Route",dest:"Ziel",radioPlaceholder:"Funkspruch...",send:"Senden",playersOnline:"Online"},en:{appTitle:"OMSI 2: Modern Edition",appSubtitle:"Berlin-Spandau 1986–1994 • 1-to-1 Maps & Multiplayer",tabPlay:"Start Shift",tabMultiplayer:"Multiplayer Lobby",tabControls:"Controls (F1)",tabCareer:"Career",selectMap:"Select Map",chronoYear:"Chrono Year",chronoPreWall:"Wall Standing • Old Lines (5 / 92 / 5N)",chronoFall:"Wall Fell! (Mauerfall) • Trabant Surge",chronoUnified:"Reunified • New Lines (130 / 137 / N30) • Falkensee Open",selectBus:"Select Bus",selectLivery:"Livery",selectRoute:"Line & Route",selectWeather:"Weather",selectSeason:"Season",selectTime:"Time (24h)",realismPreset:"Realism Preset",gearbox:"Transmission",autoGear:"Automatic (Voith DIWA)",manualGear:"Manual (5-Speed + Clutch)",autoTicket:"Auto-Ticketing",randomFailures:"Random Failures",helperArrows:"3D Yellow Helper Arrows",startSolo:"Start Singleplayer",joinOrCreate:"Join / Create Room",playerName:"Driver Name",roomCode:"Room Code",createRoom:"Create Room",joinRoom:"Join Room",publicRooms:"Public Rooms",noRooms:"No public rooms yet — create the first one!",offlineFallback:"All features also work offline in singleplayer.",speed:"Speed",rpm:"RPM",airBar:"Air",temp:"Temp",fuel:"Fuel",gear:"Gear",cabin:"Cabin",passengers:"Pax",delay:"Delay",onTime:"On Time",early:"Early",late:"Late",engineOff:"Engine Off (E: Start/Stop)",parkingBrake:"Park Brake (Space)",engineBrake:"Engine Brake (B)",cruiseControl:"Cruise Control (C)",busStopBrake:"Stop Brake (Q)",kneeling:"Kneeling (N)",doors:"Doors (Z/X/V)",hazard:"Hazards (F)",lights:"Lights (L)",highBeam:"High Beam (K)",beacon:"Beacon (O)",wipers:"Wipers (P)",horn:"Horn (H)",heater:"Heater",defroster:"Defroster",ibis:"IBIS-2 (F5)",tickets:"Tickets (F8)",timetable:"Timetable (F6)",radio:"Radio / Music (R)",radar:"Radar",worldMap:"World Map (M)",garage:"Garage Manager (G)",mirrors:"Mirrors (F2)",advisor:"Route Advisor (F3–F9)",diagnostics:"Diagnostics (F7)",dashMode:"Dash Mode (I)",screenshot:"Screenshot (F10)",screenshotSaved:"📸 Screenshot saved!",menu:"Menu",camera:"Camera (1–9)",autoSetup:"Quick Start (Engine+IBIS)",issueTicket:"Issue Ticket",clearCoins:"Clear",wrongTicket:"Wrong ticket type!",wrongChange:"Incorrect change!",ticketOk:"Ticket issued — safe trip!",noCustomer:"No passenger waiting",customerWants:"Requested",customerPaid:"Paid",changeDue:"Change Due",givenChange:"Dispensed",auswertungTitle:"Shift Evaluation (Auswertung)",punctuality:"Punctuality",comfort:"Comfort",ticketing:"Ticketing",safety:"Safety",grade:"Grade",close:"Close",backToLauncher:"Back to Launcher",restartShift:"Restart Shift",repairBus:"Emergency Repair / Reset",refuelBus:"Refuel",washBus:"Wash Bus",jackknifeWarn:"⚠️ ARTICULATION LIMIT!",lowAirWarn:"⚠️ LOW AIR PRESSURE!",doorInterlockWarn:"⚠️ DOOR OPEN — THROTTLE LOCKED",overheatWarn:"⚠️ ENGINE OVERHEAT!",redLightWarn:"🚨 RED LIGHT VIOLATION!",fogWarn:"Windshield fog! Turn on heater/defroster",weatherClear:"Clear",weatherOvercast:"Overcast",weatherRain:"Rain",weatherStorm:"Storm",weatherFog:"Fog",weatherSnow:"Snow",seasonSpring:"Spring",seasonSummer:"Summer",seasonAutumn:"Autumn",seasonWinter:"Winter",realismArcade:"Casual (Auto-Tickets)",realismRealistic:"Realistic (OMSI 2)",realismPro:"Pro (Full Sim + Failures)",nextStop:"Next Stop",terminus:"Terminus",line:"Line",route:"Route",dest:"Destination",radioPlaceholder:"Driver radio message...",send:"Send",playersOnline:"Online"}};function Vt(i,t="tr"){return Xa[t]&&Xa[t][i]||Xa.tr[i]||Xa.en[i]||i}function _i(i,t="tr"){return i?typeof i=="string"?i:i[t]||i.tr||i.en||i.de||"":""}const ts={clear:{grip:1,wetness:0,snowCover:0,fogDensity:68e-5,sunStrength:1.05,cloudFactor:.24,rainCount:0,snowCount:0,tempMod:2,envIntensity:1},overcast:{grip:.85,wetness:.15,snowCover:0,fogDensity:.00165,sunStrength:.44,cloudFactor:.78,rainCount:0,snowCount:0,tempMod:-1,envIntensity:.65},rain:{grip:.72,wetness:.85,snowCover:0,fogDensity:.0029,sunStrength:.32,cloudFactor:.9,rainCount:2400,snowCount:0,tempMod:-3,envIntensity:.72},storm:{grip:.62,wetness:1,snowCover:0,fogDensity:.0042,sunStrength:.18,cloudFactor:1,rainCount:3800,snowCount:0,tempMod:-4,envIntensity:.5},fog:{grip:.9,wetness:.3,snowCover:0,fogDensity:.0085,sunStrength:.36,cloudFactor:.82,rainCount:0,snowCount:0,tempMod:-2,envIntensity:.55},snow:{grip:.45,wetness:.2,snowCover:1,fogDensity:.0038,sunStrength:.52,cloudFactor:.78,rainCount:0,snowCount:2400,tempMod:-6,envIntensity:.78}},Vd={spring:14,summer:24,autumn:9,winter:-3};function nr(i,t,e){return i.clone().lerp(t,e)}function bb(){const i=document.createElement("canvas");i.width=16,i.height=256;const t=i.getContext("2d"),e=t.createLinearGradient(0,0,0,256);e.addColorStop(0,"#275494"),e.addColorStop(.45,"#6ca0d8"),e.addColorStop(.72,"#bed7ee"),e.addColorStop(1,"#dfe8f0"),t.fillStyle=e,t.fillRect(0,0,16,256);const n=new me(i);return n.colorSpace=Xe,n}function xb(i){const t=document.createElement("canvas");t.width=512,t.height=256;const e=t.getContext("2d"),n=e.createLinearGradient(0,0,0,256);if(i==="golden"?(n.addColorStop(0,"#284573"),n.addColorStop(.28,"#7a6f8c"),n.addColorStop(.45,"#e89d6b"),n.addColorStop(.5,"#ffd6a3"),n.addColorStop(.53,"#725d4c"),n.addColorStop(.72,"#3c3936"),n.addColorStop(1,"#1f2024")):i==="overcast"?(n.addColorStop(0,"#6a7988"),n.addColorStop(.32,"#9aa8b5"),n.addColorStop(.48,"#c6cfd6"),n.addColorStop(.52,"#8b939a"),n.addColorStop(.68,"#4d5256"),n.addColorStop(1,"#2a2d30")):i==="night"?(n.addColorStop(0,"#060c1a"),n.addColorStop(.35,"#10203a"),n.addColorStop(.49,"#22334d"),n.addColorStop(.52,"#1b1d24"),n.addColorStop(1,"#0b0c10")):(n.addColorStop(0,"#245294"),n.addColorStop(.24,"#5a94ce"),n.addColorStop(.43,"#b8d6ed"),n.addColorStop(.5,"#edf2f4"),n.addColorStop(.53,"#727c68"),n.addColorStop(.66,"#484a4c"),n.addColorStop(1,"#242629")),e.fillStyle=n,e.fillRect(0,0,512,256),i==="day"||i==="golden"){const s=i==="golden"?355:310,r=i==="golden"?112:66,a=e.createRadialGradient(s,r,4,s,r,i==="golden"?78:56);a.addColorStop(0,"rgba(255,252,235,0.95)"),a.addColorStop(.25,i==="golden"?"rgba(255,198,125,0.65)":"rgba(255,244,214,0.45)"),a.addColorStop(1,"rgba(255,240,200,0.0)"),e.fillStyle=a,e.fillRect(0,0,512,160),e.fillStyle=i==="golden"?"rgba(255,222,190,0.22)":"rgba(255,255,255,0.28)";for(let o=0;o<14;o++){const l=o*41%512,c=42+o*19%62;e.beginPath(),e.ellipse(l,c,38+o%3*14,7+o%4*3,0,0,Math.PI*2),e.fill()}e.fillStyle=i==="golden"?"rgba(72,56,48,0.55)":"rgba(92,100,108,0.42)";for(let o=0;o<512;o+=14){const l=4+o*29%16;e.fillRect(o,128-l*.55,11,l*.8+10)}}else if(i==="night")for(let s=0;s<20;s++){const r=(s*27+12)%512,a=128+s%3*3,o=e.createRadialGradient(r,a,1,r,a,9);o.addColorStop(0,"rgba(255,212,130,0.9)"),o.addColorStop(1,"rgba(255,180,80,0.0)"),e.fillStyle=o,e.fillRect(r-10,a-10,20,20)}return t}function Sb(){const i=document.createElement("canvas");i.width=32,i.height=32;const t=i.getContext("2d"),e=t.createRadialGradient(16,16,1,16,16,15);return e.addColorStop(0,"rgba(255,255,255,1)"),e.addColorStop(.55,"rgba(240,248,255,0.85)"),e.addColorStop(1,"rgba(240,248,255,0)"),t.fillStyle=e,t.fillRect(0,0,32,32),new me(i)}class Mb{constructor(t){this.containerEl=t,this.width=t&&t.clientWidth||window.innerWidth||1280,this.height=t&&t.clientHeight||window.innerHeight||720,this.renderer=new rb({antialias:!0,preserveDrawingBuffer:!0,powerPreference:"high-performance"}),this.renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),this.renderer.setSize(this.width,this.height),this.renderer.toneMapping=wu,this.renderer.toneMappingExposure=1.05,this.renderer.shadowMap.enabled=!0,this.renderer.shadowMap.type=Su,this.renderer.outputColorSpace=Xe,t&&(t.innerHTML="",t.appendChild(this.renderer.domElement)),this.scene=new A0,this.scene.background=new Tt("#8bb8e0"),this.fog=new Kc("#c2d6e6",68e-5),this.scene.fog=this.fog,this.camera=new kn(58,this.width/this.height,.15,2400),this.camera.position.set(0,6,14),this._envMaps={},this._currentEnvKey=null,this._pmrem=null,this._initEnvMaps(),this.weather="clear",this.season="summer",this.hour=14,this.isNight=!1,this.grip=1,this.wetness=0,this.snowCover=0,this.ambientTempC=24,this._skyUniforms={uTopColor:{value:new Tt("#275ca6")},uMidColor:{value:new Tt("#74aae0")},uHorizonColor:{value:new Tt("#dae7f2")},uSunDir:{value:new L(.4,.65,-.5).normalize()},uSunColor:{value:new Tt("#fff5d6")},uSunGlow:{value:1},uCloudFactor:{value:.24},uStarFactor:{value:0},uTime:{value:0}};const e=new qn(1550,40,24),n=new Gi({uniforms:this._skyUniforms,side:Dn,depthWrite:!1,fog:!1,vertexShader:`
        varying vec3 vWorldDir;
        void main() {
          vec4 wp = modelMatrix * vec4(position, 1.0);
          vWorldDir = normalize(position);
          gl_Position = projectionMatrix * viewMatrix * wp;
        }
      `,fragmentShader:`
        uniform vec3 uTopColor;
        uniform vec3 uMidColor;
        uniform vec3 uHorizonColor;
        uniform vec3 uSunDir;
        uniform vec3 uSunColor;
        uniform float uSunGlow;
        uniform float uCloudFactor;
        uniform float uStarFactor;
        uniform float uTime;
        varying vec3 vWorldDir;

        float hash(vec2 p) {
          return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
        }

        float noise(vec2 p) {
          vec2 i = floor(p);
          vec2 f = fract(p);
          f = f * f * (3.0 - 2.0 * f);
          float a = hash(i);
          float b = hash(i + vec2(1.0, 0.0));
          float c = hash(i + vec2(0.0, 1.0));
          float d = hash(i + vec2(1.0, 1.0));
          return mix(mix(a, b, f.x), mix(c, d, f.x), f.y);
        }

        float fbm(vec2 p) {
          float v = 0.0;
          float amp = 0.5;
          mat2 rot = mat2(0.80, 0.60, -0.60, 0.80);
          for (int i = 0; i < 4; i++) {
            v += amp * noise(p);
            p = rot * p * 2.03 + vec2(1.7, 9.2);
            amp *= 0.5;
          }
          return v;
        }

        void main() {
          vec3 dir = normalize(vWorldDir);
          vec3 sunDir = normalize(uSunDir);
          float h = clamp(dir.y, 0.0, 1.0);

          // Rayleigh vertical scattering gradient
          vec3 col = mix(uHorizonColor, uMidColor, smoothstep(0.0, 0.30, h));
          col = mix(col, uTopColor, smoothstep(0.24, 0.92, h));

          // Mie forward horizon haze & golden scattering
          float sunDot = max(dot(dir, sunDir), 0.0);
          float mieHaze = pow(sunDot, 5.0) * pow(1.0 - h, 2.2) * 0.32 * uSunGlow * (1.0 - uCloudFactor * 0.65);
          col += uSunColor * mieHaze;

          // Sun aureole & crisp solar disc
          col += uSunColor * pow(sunDot, 28.0) * 0.28 * uSunGlow * (1.0 - uCloudFactor * 0.78);
          col += uSunColor * smoothstep(0.9968, 0.9993, sunDot) * 1.55 * uSunGlow * (1.0 - uCloudFactor * 0.88);

          // Soft drifting volumetric-style cumulus clouds
          if (dir.y > 0.015) {
            vec2 drift = vec2(uTime * 0.014, uTime * 0.005);
            vec2 uv = dir.xz / (dir.y + 0.19) * 1.55 + drift;
            float baseNoise = fbm(uv);
            float detail = fbm(uv * 2.4 - drift * 1.3);
            float density = mix(baseNoise, detail, 0.32);

            float cloudThresh = mix(0.64, 0.24, uCloudFactor);
            float cloudMask = smoothstep(cloudThresh, cloudThresh + 0.24, density);

            // Fake directional self-shadowing by sampling offset toward sun
            vec2 sunStep = sunDir.xz * 0.085;
            float litSample = fbm(uv + sunStep);
            float selfShade = clamp(1.0 - (litSample - baseNoise) * 3.1, 0.28, 1.0);

            vec3 sunlit = mix(vec3(0.98, 0.98, 1.0), uSunColor * 1.05, 0.22);
            vec3 shadow = mix(vec3(0.62, 0.69, 0.78), vec3(0.26, 0.30, 0.37), uCloudFactor * 0.85);
            vec3 cloudCol = mix(shadow, sunlit, selfShade * (1.0 - uCloudFactor * 0.48));
            cloudCol *= mix(1.0, 0.22, uStarFactor);

            // Fade smoothly into horizon atmospheric haze
            float horizonFade = smoothstep(0.015, 0.18, dir.y);
            float alpha = cloudMask * horizonFade * (0.42 + 0.50 * uCloudFactor);
            col = mix(col, cloudCol, alpha);
          }

          // Subtle night stars with gentle twinkle
          if (uStarFactor > 0.02 && dir.y > 0.06) {
            vec2 starUv = floor(dir.xz / (dir.y + 0.05) * 175.0);
            float s = hash(starUv);
            float twinkle = 0.72 + 0.28 * sin(uTime * 2.4 + s * 32.0);
            if (s > 0.9964) {
              col += vec3(0.88, 0.93, 1.0) * uStarFactor * twinkle * smoothstep(0.06, 0.40, dir.y) * (1.0 - uCloudFactor * 0.9);
            }
          }

          gl_FragColor = vec4(col, 1.0);
        }
      `});this.skyDome=new B(e,n),this.skyDome.frustumCulled=!1,this.scene.add(this.skyDome),this._fallbackSkyTex=bb(),this.hemiLight=new gm("#a8ccf0","#5a5f46",.85),this.scene.add(this.hemiLight),this.ambientLight=new bm("#dce6f2",.24),this.scene.add(this.ambientLight),this.sunLight=new pd("#fff3d9",2),this.sunLight.position.set(60,90,40),this.sunLight.castShadow=!0,this.sunLight.shadow.mapSize.set(2048,2048),this.sunLight.shadow.camera.near=10,this.sunLight.shadow.camera.far=310;const s=64;this.sunLight.shadow.camera.left=-s,this.sunLight.shadow.camera.right=s,this.sunLight.shadow.camera.top=s,this.sunLight.shadow.camera.bottom=-s,this.sunLight.shadow.bias=-45e-5,this.sunLight.shadow.normalBias=.035,this.scene.add(this.sunLight),this.scene.add(this.sunLight.target),this.moonLight=new pd("#8daee8",0),this.moonLight.position.set(-50,65,-45),this.scene.add(this.moonLight),this._lightningTimer=4,this._lightningFlash=0,this._elapsed=0,this._sunDir=new L(.4,.7,.3).normalize(),this._rainMax=3800,this._snowMax=2400,this._initPrecipitation(),this.setSeason(this.season),this.setWeather(this.weather),this.setTimeOfDay(this.hour),this._onResize=()=>this.resize(),window.addEventListener("resize",this._onResize)}_initEnvMaps(){try{this._pmrem=new _c(this.renderer),this._pmrem.compileEquirectangularShader();for(const t of["day","golden","overcast","night"]){const e=xb(t),n=new me(e);n.mapping=go,n.colorSpace=Xe;const s=this._pmrem.fromEquirectangular(n);this._envMaps[t]=s,n.dispose()}this._applyEnvMap("day",1)}catch{this._pmrem=null}}_applyEnvMap(t,e=1){const n=this._envMaps[t];n&&(this._currentEnvKey!==t&&(this.scene.environment=n.texture,this._currentEnvKey=t),"environmentIntensity"in this.scene&&(this.scene.environmentIntensity=e))}_initPrecipitation(){this._rainBoxW=72,this._rainBoxH=30,this._rainPositions=new Float32Array(this._rainMax*2*3),this._rainSeeds=new Float32Array(this._rainMax);for(let r=0;r<this._rainMax;r++){const a=(Math.random()-.5)*this._rainBoxW,o=Math.random()*this._rainBoxH,l=(Math.random()-.5)*this._rainBoxW,c=r*6;this._rainPositions[c]=a,this._rainPositions[c+1]=o,this._rainPositions[c+2]=l,this._rainPositions[c+3]=a-.08,this._rainPositions[c+4]=o-.85,this._rainPositions[c+5]=l-.04,this._rainSeeds[r]=.8+Math.random()*.45}const t=new fn;t.setAttribute("position",new Fn(this._rainPositions,3)),t.setDrawRange(0,0);const e=new qu({color:"#c8def2",transparent:!0,opacity:.45,depthWrite:!1});this.rainLines=new N0(t,e),this.rainLines.frustumCulled=!1,this.rainLines.visible=!1,this.scene.add(this.rainLines),this._snowPositions=new Float32Array(this._snowMax*3),this._snowSeeds=new Float32Array(this._snowMax*2);for(let r=0;r<this._snowMax;r++)this._snowPositions[r*3]=(Math.random()-.5)*this._rainBoxW,this._snowPositions[r*3+1]=Math.random()*this._rainBoxH,this._snowPositions[r*3+2]=(Math.random()-.5)*this._rainBoxW,this._snowSeeds[r*2]=.6+Math.random()*.8,this._snowSeeds[r*2+1]=Math.random()*Math.PI*2;const n=new fn;n.setAttribute("position",new Fn(this._snowPositions,3)),n.setDrawRange(0,0),this._snowTex=Sb();const s=new Ku({map:this._snowTex,color:"#f4f8ff",size:.34,transparent:!0,opacity:.82,depthWrite:!1,sizeAttenuation:!0});this.snowPoints=new B0(n,s),this.snowPoints.frustumCulled=!1,this.snowPoints.visible=!1,this.scene.add(this.snowPoints)}_recalcAmbientTemp(){const t=Vd[this.season]??14,e=ts[this.weather]||ts.clear,n=Math.sin((this.hour-8)/24*Math.PI*2)*3.5;this.ambientTempC=Math.round((t+e.tempMod+n)*10)/10}setWeather(t){const e=ts[t]?t:"clear";this.weather=e;const n=ts[e];return this.grip=n.grip,this.wetness=n.wetness,this.snowCover=n.snowCover,this.rainLines.visible=n.rainCount>0,this.rainLines.geometry.setDrawRange(0,n.rainCount*2),this.snowPoints.visible=n.snowCount>0,this.snowPoints.geometry.setDrawRange(0,n.snowCount),this.rainLines.material.opacity=e==="storm"?.58:.4,this._recalcAmbientTemp(),this._applyLighting(),{grip:this.grip,wetness:this.wetness,snowCover:this.snowCover}}setSeason(t){return this.season=Vd[t]!==void 0?t:"summer",this._recalcAmbientTemp(),this._applyLighting(),{season:this.season}}setTimeOfDay(t){const e=Number(t);return this.hour=Number.isFinite(e)?(e%24+24)%24:14,this.isNight=this.hour<6.2||this.hour>=19.6,this._recalcAmbientTemp(),this._applyLighting(),{hour:this.hour,isNight:this.isNight}}_applyLighting(){const t=ts[this.weather]||ts.clear,n=(this.hour-6)/14,s=Math.sin(n*Math.PI),r=n*Math.PI*.92-.35;this._sunDir.set(Math.cos(r)*Math.max(.2,Math.abs(Math.cos(s*.5))),Math.max(-.5,s),Math.sin(r)*.72+.25).normalize(),this._skyUniforms.uSunDir.value.copy(this._sunDir),this._skyUniforms.uCloudFactor.value=t.cloudFactor;const a=Lr.clamp(s,-.35,1),o=Lr.smoothstep(a,-.18,.28),l=Math.exp(-Math.pow((a-.09)/.17,2))*(1-t.cloudFactor*.65),c=Lr.clamp(1-Lr.smoothstep(a,-.22,.06),0,1);c>.55?this._applyEnvMap("night",.45):t.cloudFactor>=.7?this._applyEnvMap("overcast",t.envIntensity*(.45+o*.55)):l>.42?this._applyEnvMap("golden",t.envIntensity*.95):this._applyEnvMap("day",t.envIntensity);const h=new Tt("#070d1c"),d=new Tt("#0e1a32"),u=new Tt("#192742"),f=new Tt("#275aa2"),g=new Tt("#74aae0"),y=new Tt("#d7e6f2"),m=new Tt("#c87c5a"),p=new Tt("#f4a96b"),b=this.weather==="storm"?new Tt("#2c3440"):this.weather==="snow"?new Tt("#9eaab6"):this.weather==="fog"?new Tt("#b6c0c9"):new Tt("#6f7e8c"),_=nr(h,f,o),v=nr(d,g,o).lerp(m,l*.65),S=nr(u,y,o).lerp(p,l*.85),w=Math.max(0,t.cloudFactor-.25)*1.15*(.28+.48*o);_.lerp(b,Math.min(.92,w)),v.lerp(b,Math.min(.88,w*.95)),S.lerp(b,Math.min(.8,w*.85)),this._skyUniforms.uTopColor.value.copy(_),this._skyUniforms.uMidColor.value.copy(v),this._skyUniforms.uHorizonColor.value.copy(S),this._skyUniforms.uSunColor.value.copy(new Tt("#fff5d8").lerp(new Tt("#ff9d52"),l)),this._skyUniforms.uSunGlow.value=Lr.clamp(o*1.25,0,1),this._skyUniforms.uStarFactor.value=c,this.scene.background.copy(S),this.fog.color.copy(S),this.fog.density=t.fogDensity*(this.isNight?1.15:1);const E=this._lightningFlash*3.2,k=new Tt("#fff5e0").lerp(new Tt("#ffaa62"),l*.85);this.sunLight.color.copy(k),this.sunLight.intensity=Math.max(0,o*2.15*t.sunStrength)+E,this.moonLight.intensity=(1-o)*(this.weather==="storm"?.26:.65)+E*.6;const x=nr(new Tt("#1d2d4a"),new Tt("#b6d4f0"),o);(this.weather==="storm"||this.weather==="rain")&&x.lerp(new Tt("#5a6778"),.55);const M=this.season==="winter"||this.snowCover>.5?nr(new Tt("#1a2230"),new Tt("#c8d2dc"),o):nr(new Tt("#141712"),new Tt("#5c5c48"),o);this.hemiLight.color.copy(x),this.hemiLight.groundColor.copy(M),this.hemiLight.intensity=.28+o*(.64*(.55+t.sunStrength*.45))+E*.5,this.ambientLight.intensity=.14+o*.19+E*.4,this.renderer.toneMappingExposure=this.isNight?1.16:this.weather==="storm"?.96:1.05}update(t,e){const n=Math.min(Math.max(t||0,0),.1);this._elapsed+=n,this._skyUniforms.uTime.value=this._elapsed;const s=e?e.x:0,r=e?e.y:0,a=e?e.z:0;this.skyDome.position.set(s,r,a);const o=1.5,l=Math.round(s/o)*o,c=Math.round(a/o)*o;this.sunLight.target.position.set(l,0,c),this.sunLight.target.updateMatrixWorld();const h=115;if(this.sunLight.position.set(l+this._sunDir.x*h,Math.max(18,this._sunDir.y*h),c+this._sunDir.z*h),this.weather==="storm"?(this._lightningTimer-=n,this._lightningTimer<=0&&(this._lightningFlash=1,this._lightningTimer=3.5+Math.random()*7.5),this._lightningFlash>0&&(this._lightningFlash=Math.max(0,this._lightningFlash-n*3.8),this._applyLighting())):this._lightningFlash>0&&(this._lightningFlash=0,this._applyLighting()),this.rainLines.visible){const d=ts[this.weather]?.rainCount||0,u=this._rainPositions,f=this._rainBoxW*.5,g=this._rainBoxH,y=this.weather==="storm"?4.8:1.4,m=this.weather==="storm"?2.2:.6,p=this.weather==="storm"?28:21;for(let b=0;b<d;b++){const _=b*6,v=this._rainSeeds[b];let S=u[_]-y*n,w=u[_+1]-p*v*n,E=u[_+2]-m*n;w<r-3&&(w=r+g-Math.random()*4,S=s+(Math.random()-.5)*this._rainBoxW,E=a+(Math.random()-.5)*this._rainBoxW),S-s>f?S-=this._rainBoxW:S-s<-f&&(S+=this._rainBoxW),E-a>f?E-=this._rainBoxW:E-a<-f&&(E+=this._rainBoxW),u[_]=S,u[_+1]=w,u[_+2]=E;const k=this.weather==="storm"?1.15:.78;u[_+3]=S-y*.04,u[_+4]=w-k,u[_+5]=E-m*.04}this.rainLines.geometry.attributes.position.needsUpdate=!0}if(this.snowPoints.visible){const d=ts[this.weather]?.snowCount||0,u=this._snowPositions,f=this._rainBoxW*.5,g=this._rainBoxH;for(let y=0;y<d;y++){const m=y*3,p=this._snowSeeds[y*2],b=this._snowSeeds[y*2+1];let _=u[m]+Math.sin(this._elapsed*1.1+b)*1.3*n,v=u[m+1]-(1.8+p*1.6)*n,S=u[m+2]+Math.cos(this._elapsed*.9+b)*1.1*n;v<r-2&&(v=r+g-Math.random()*5,_=s+(Math.random()-.5)*this._rainBoxW,S=a+(Math.random()-.5)*this._rainBoxW),_-s>f?_-=this._rainBoxW:_-s<-f&&(_+=this._rainBoxW),S-a>f?S-=this._rainBoxW:S-a<-f&&(S+=this._rainBoxW),u[m]=_,u[m+1]=v,u[m+2]=S}this.snowPoints.geometry.attributes.position.needsUpdate=!0}}getWeatherState(){return{weather:this.weather,season:this.season,hour:this.hour,isNight:this.isNight,grip:this.grip,wetness:this.wetness,snowCover:this.snowCover,ambientTempC:this.ambientTempC}}resize(){this.containerEl?(this.width=this.containerEl.clientWidth||window.innerWidth||1280,this.height=this.containerEl.clientHeight||window.innerHeight||720):(this.width=window.innerWidth||1280,this.height=window.innerHeight||720),this.camera.aspect=this.width/Math.max(1,this.height),this.camera.updateProjectionMatrix(),this.renderer.setSize(this.width,this.height)}dispose(){window.removeEventListener("resize",this._onResize),this.skyDome.geometry.dispose(),this.skyDome.material.dispose(),this._fallbackSkyTex.dispose(),this.rainLines.geometry.dispose(),this.rainLines.material.dispose(),this.snowPoints.geometry.dispose(),this.snowPoints.material.dispose(),this._snowTex.dispose();for(const t of Object.keys(this._envMaps))this._envMaps[t]&&this._envMaps[t].dispose();this._envMaps={},this._pmrem&&(this._pmrem.dispose(),this._pmrem=null),this.renderer.dispose(),this.renderer.domElement&&this.renderer.domElement.parentNode&&this.renderer.domElement.parentNode.removeChild(this.renderer.domElement)}}function Zn(i){let t=i>>>0;return function(){t|=0,t=t+1831565813|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}function Je(i,t){const e=document.createElement("canvas");return e.width=i,e.height=t,e}function en(i,t=!1,e=!0){return t&&(i.wrapS=fi,i.wrapT=fi),i.colorSpace=e?Xe:Ii,i.anisotropy=8,i}function Wd(i=!1){const e=Je(512,512),n=Je(512,512),s=Je(512,512),r=e.getContext("2d"),a=n.getContext("2d"),o=s.getContext("2d");if(i){r.fillStyle="#474542",r.fillRect(0,0,512,512),a.fillStyle="#202020",a.fillRect(0,0,512,512),o.fillStyle="#d8d8d8",o.fillRect(0,0,512,512);const l=Zn(101),c=24;for(let h=0;h<512;h+=c){let u=-(Math.floor(h/c)%2)*18;for(;u<552;){const f=28+Math.floor(l()*14),g=Math.floor(78+l()*44),y=Math.floor((l()-.45)*16);r.fillStyle=`rgb(${g+y},${g+Math.floor(y*.4)},${g-Math.floor(y*.3)})`,r.fillRect(u+2,h+2,f-4,c-4),r.fillStyle="rgba(255,255,255,0.09)",r.fillRect(u+2,h+2,f-4,2);const m=Math.floor(175+l()*65);a.fillStyle=`rgb(${m},${m},${m})`,a.fillRect(u+3,h+3,f-6,c-6);const p=Math.floor(155+l()*55);o.fillStyle=`rgb(${p},${p},${p})`,o.fillRect(u+2,h+2,f-4,c-4),u+=f}}for(let h=0;h<4e3;h++){const d=l()*512,u=l()*512,f=.05+l()*.1;r.fillStyle=l()<.5?`rgba(0,0,0,${f})`:`rgba(220,215,205,${f})`,r.fillRect(d,u,2,2)}}else{r.fillStyle="#3c3f44",r.fillRect(0,0,512,512),a.fillStyle="#808080",a.fillRect(0,0,512,512),o.fillStyle="#d4d4d4",o.fillRect(0,0,512,512);const l=Zn(4242);for(let c=0;c<3;c++){const h=l()*340,d=l()*340,u=65+l()*110,f=55+l()*100,g=44+Math.floor(l()*14);r.fillStyle=`rgba(${g},${g+2},${g+4},0.55)`,r.fillRect(h,d,u,f),r.strokeStyle="rgba(22,24,27,0.65)",r.lineWidth=2,r.strokeRect(h,d,u,f),o.fillStyle="rgba(175,175,175,0.45)",o.fillRect(h,d,u,f)}for(const c of[105,195,315,405]){const h=r.createLinearGradient(c-34,0,c+34,0);h.addColorStop(0,"rgba(24,26,30,0)"),h.addColorStop(.5,"rgba(22,24,28,0.28)"),h.addColorStop(1,"rgba(24,26,30,0)"),r.fillStyle=h,r.fillRect(c-34,0,68,512);const d=o.createLinearGradient(c-30,0,c+30,0);d.addColorStop(0,"rgba(155,155,155,0)"),d.addColorStop(.5,"rgba(120,120,120,0.55)"),d.addColorStop(1,"rgba(155,155,155,0)"),o.fillStyle=d,o.fillRect(c-30,0,60,512)}for(let c=0;c<18e3;c++){const h=l()*512,d=l()*512,u=Math.floor(38+l()*52);r.fillStyle=`rgba(${u},${u+1},${u+3},0.42)`,r.fillRect(h,d,2,2);const f=Math.floor(90+l()*80);a.fillStyle=`rgb(${f},${f},${f})`,a.fillRect(h,d,2,2)}r.strokeStyle="rgba(20,21,23,0.58)",a.strokeStyle="#383838";for(let c=0;c<4;c++){let h=l()*512,d=l()*512;r.lineWidth=1.5,a.lineWidth=2,r.beginPath(),r.moveTo(h,d),a.beginPath(),a.moveTo(h,d);for(let u=0;u<8;u++)h+=(l()-.5)*42,d+=l()*34,r.lineTo(h,d),a.lineTo(h,d);r.stroke(),a.stroke()}for(let c=0;c<24;c++){const h=(c%2===0?150:360)+(l()-.5)*40,d=l()*512,u=4+l()*9;r.fillStyle="rgba(18,20,22,0.22)",r.beginPath(),r.arc(h,d,u,0,Math.PI*2),r.fill()}}return{map:en(new me(e),!0,!0),bumpMap:en(new me(n),!0,!1),roughnessMap:en(new me(s),!0,!1)}}function wb(){const t=Je(256,256),e=Je(256,256),n=t.getContext("2d"),s=e.getContext("2d");n.fillStyle="#a3a6a8",n.fillRect(0,0,256,256),s.fillStyle="#c8c8c8",s.fillRect(0,0,256,256);const r=Zn(777),a=64;for(let o=0;o<256;o+=a)for(let l=0;l<256;l+=a){const c=Math.floor(150+r()*28);n.fillStyle=`rgb(${c},${c-1},${c-4})`,n.fillRect(l+2,o+2,a-4,a-4);const h=Math.floor(180+r()*45);s.fillStyle=`rgb(${h},${h},${h})`,s.fillRect(l+3,o+3,a-6,a-6)}n.strokeStyle="rgba(64,66,62,0.55)",n.lineWidth=2,s.strokeStyle="#3c3c3c",s.lineWidth=3;for(let o=0;o<=256;o+=a)n.beginPath(),n.moveTo(o,0),n.lineTo(o,256),n.stroke(),n.beginPath(),n.moveTo(0,o),n.lineTo(256,o),n.stroke(),s.beginPath(),s.moveTo(o,0),s.lineTo(o,256),s.stroke(),s.beginPath(),s.moveTo(0,o),s.lineTo(256,o),s.stroke();for(let o=0;o<3200;o++){const l=Math.floor(110+r()*80);n.fillStyle=`rgba(${l},${l},${l-3},0.18)`,n.fillRect(r()*256,r()*256,2,2)}return{map:en(new me(t),!0,!0),bumpMap:en(new me(e),!0,!1)}}function Tb(i,t){const n=Je(512,512),s=Je(512,512),r=n.getContext("2d"),a=s.getContext("2d"),o=i==="winter"||t>.5,l=Zn(i.length*131+(o?9:1));if(a.fillStyle="#808080",a.fillRect(0,0,512,512),o){r.fillStyle="#dfe6ee",r.fillRect(0,0,512,512);for(let d=0;d<6500;d++){const u=Math.floor(204+l()*44);r.fillStyle=`rgba(${u},${u+4},${Math.min(255,u+12)},0.45)`,r.fillRect(l()*512,l()*512,4,4);const f=Math.floor(100+l()*80);a.fillStyle=`rgb(${f},${f},${f})`,a.fillRect(l()*512,l()*512,4,4)}for(let d=0;d<160;d++)r.fillStyle="rgba(110,104,90,0.22)",r.fillRect(l()*512,l()*512,5,3)}else if(i==="autumn"){r.fillStyle="#62633a",r.fillRect(0,0,512,512);const d=["#7b7236","#69663a","#8e6232","#565931","#a07934","#4e482c"];for(let u=0;u<11e3;u++){r.fillStyle=d[Math.floor(l()*d.length)],r.globalAlpha=.42,r.fillRect(l()*512,l()*512,3+l()*3,2+l()*3);const f=Math.floor(95+l()*75);a.fillStyle=`rgb(${f},${f},${f})`,a.fillRect(l()*512,l()*512,3,3)}r.globalAlpha=1}else{r.fillStyle=i==="spring"?"#58823c":"#497233",r.fillRect(0,0,512,512);for(let d=0;d<42;d++){const u=l()*512,f=l()*512,g=28+l()*58,y=r.createRadialGradient(u,f,2,u,f,g),m=l()<.5;y.addColorStop(0,m?"rgba(112,148,68,0.22)":"rgba(54,82,36,0.22)"),y.addColorStop(1,"rgba(0,0,0,0)"),r.fillStyle=y,r.fillRect(u-g,f-g,g*2,g*2)}for(let d=0;d<14e3;d++){const u=l()*512,f=l()*512,g=Math.floor((i==="spring"?112:96)+l()*50);r.fillStyle=`rgba(${Math.floor(g*.68)},${g},${Math.floor(g*.4)},0.44)`,r.fillRect(u,f,2,4);const y=Math.floor(95+l()*75);a.fillStyle=`rgb(${y},${y},${y})`,a.fillRect(u,f,2,3)}}const c=en(new me(n),!0,!0);c.repeat.set(95,95);const h=en(new me(s),!0,!1);return h.repeat.set(95,95),{map:c,bumpMap:h}}function Eb(){const t=Je(256,256),e=Je(256,256),n=t.getContext("2d"),s=e.getContext("2d");n.fillStyle="#2e616e",n.fillRect(0,0,256,256),s.fillStyle="#808080",s.fillRect(0,0,256,256);const r=Zn(9911);for(let l=0;l<1400;l++){const c=r()*256,h=r()*256,d=12+r()*28,u=2+r()*3;n.fillStyle=r()<.5?"rgba(92,150,162,0.22)":"rgba(26,56,66,0.24)",n.fillRect(c,h,d,u);const f=r()<.5?168:88;s.fillStyle=`rgba(${f},${f},${f},0.45)`,s.fillRect(c,h,d,u)}const a=en(new me(t),!0,!0),o=en(new me(e),!0,!1);return{map:a,bumpMap:o}}function Ab(){const i=Je(128,256),t=i.getContext("2d");t.fillStyle="#4e3c2c",t.fillRect(0,0,128,256);const e=Zn(552);for(let n=0;n<240;n++){const s=e()*128,r=e()*256,a=18+e()*54,o=e()<.6;t.fillStyle=o?"rgba(34,24,16,0.48)":"rgba(112,92,70,0.28)",t.fillRect(s,r,2+e()*4,a)}return en(new me(i),!0,!0)}function $d(i,t=!1){const n=Je(256,256),s=n.getContext("2d");s.clearRect(0,0,256,256);const r=Zn(t?880+i.length*13:440+i.length*29);if(t){s.strokeStyle="#3b2b1e",s.lineWidth=5,s.beginPath(),s.moveTo(128,250),s.lineTo(128,30),s.stroke();const o=i==="winter"?["#2a4633","#36583e","#203828","#c8d6df","#dce6ee"]:["#1f4627","#2b5930","#18361f","#36693a"];for(let l=0;l<11;l++){const c=32+l*19,h=18+l*9.8;for(let d=0;d<28;d++){const u=128+(r()-.5)*h*1.95,f=c+(r()-.5)*20,g=(u<128?-.45:.45)+(r()-.5)*.65;s.save(),s.translate(u,f),s.rotate(g),s.fillStyle=o[Math.floor(r()*o.length)],s.beginPath(),s.ellipse(0,0,14+r()*10,4.5+r()*3.5,0,0,Math.PI*2),s.fill(),s.restore()}}}else{s.strokeStyle="#473626",s.lineCap="round";for(let o=0;o<9;o++){s.lineWidth=3+r()*3;const l=-Math.PI*.85+o/8*Math.PI*.7;s.beginPath(),s.moveTo(128,232),s.quadraticCurveTo(128+Math.cos(l)*48,165,128+Math.cos(l)*(65+r()*42),70+r()*75),s.stroke()}if(i==="winter"){s.strokeStyle="#5c4c3f";for(let o=0;o<32;o++){const l=62+r()*132,c=44+r()*145,h=-Math.PI/2+(r()-.5)*2,d=18+r()*34;s.lineWidth=1.6+r()*1.8,s.beginPath(),s.moveTo(l,c),s.lineTo(l+Math.cos(h)*d,c+Math.sin(h)*d),s.stroke()}for(let o=0;o<65;o++){const l=Math.sqrt(r())*88,c=r()*Math.PI*2;s.fillStyle=r()<.75?"rgba(218,228,238,0.88)":"rgba(130,118,104,0.75)",s.beginPath(),s.arc(128+Math.cos(c)*l,122+Math.sin(c)*l*.88,5+r()*8,0,Math.PI*2),s.fill()}}else{let o;i==="spring"?o=["#4e7c33","#60933b","#74a846","#3d6628","#83b54e","#487630"]:i==="autumn"?o=["#7b6f35","#967c34","#8f5e2c","#646636","#a87d36","#724c28","#565a2e"]:o=["#2d5625","#39682e","#487a36","#25471f","#52873e","#315d28"];const l=340;for(let c=0;c<l;c++){const h=r()*Math.PI*2,d=Math.pow(r(),.58)*102,u=128+Math.cos(h)*d,f=122+Math.sin(h)*d*.86,g=f>142&&r()<.65;s.save(),s.translate(u,f),s.rotate(r()*Math.PI),s.fillStyle=o[Math.floor(r()*o.length)],s.globalAlpha=.96,s.beginPath(),s.ellipse(0,0,9+r()*11,5.5+r()*7.5,0,0,Math.PI*2),s.fill(),g&&(s.fillStyle="rgba(14,22,12,0.22)",s.fill()),s.restore()}s.globalAlpha=1}}return en(new me(n),!1,!0)}function Xd(i=3.2,t=6.2,e=2.6){const n=[],s=[],r=[],a=[];[0,Math.PI/3,Math.PI*2/3].forEach((c,h)=>{const d=Math.cos(c),u=Math.sin(c),f=i,g=e-t*.5,y=e+t*.5,m=h*4;n.push(-f*d,g,-f*u,f*d,g,f*u,-f*d,y,-f*u,f*d,y,f*u),s.push(-u*.3,.92,d*.3,-u*.3,.92,d*.3,0,1,0,0,1,0),r.push(0,0,1,0,0,1,1,1),a.push(m,m+1,m+2,m+1,m+3,m+2)});const l=new fn;return l.setAttribute("position",new Ne(n,3)),l.setAttribute("normal",new Ne(s,3)),l.setAttribute("uv",new Ne(r,2)),l.setIndex(a),l}function qd(i="#8d3f2e"){const t=Je(256,256),e=Je(256,256),n=t.getContext("2d"),s=e.getContext("2d");n.fillStyle="#b6a793",n.fillRect(0,0,256,256),s.fillStyle="#404040",s.fillRect(0,0,256,256);const r=new Tt(i),a=Zn(313);for(let o=0;o<256;o+=16){const l=o/16%2*16;for(let c=-16;c<272;c+=32){const h=.84+a()*.32,d=Math.min(255,Math.floor(r.r*255*h)),u=Math.min(255,Math.floor(r.g*255*h)),f=Math.min(255,Math.floor(r.b*255*h));n.fillStyle=`rgb(${d},${u},${f})`,n.fillRect(c+l+1,o+1,30,14);const g=Math.floor(175+a()*55);s.fillStyle=`rgb(${g},${g},${g})`,s.fillRect(c+l+1,o+1,30,14)}}return{map:en(new me(t),!0,!0),bumpMap:en(new me(e),!0,!1)}}function Rb(){const t=Je(128,128),e=t.getContext("2d");e.clearRect(0,0,128,128),e.strokeStyle="rgba(182,190,198,0.95)",e.lineWidth=3;const n=16;for(let s=-128;s<256;s+=n)e.beginPath(),e.moveTo(s,0),e.lineTo(s+128,128),e.stroke(),e.beginPath(),e.moveTo(s+128,0),e.lineTo(s,128),e.stroke();e.strokeStyle="rgba(235,240,245,0.45)",e.lineWidth=1.1;for(let s=-128;s<256;s+=n)e.beginPath(),e.moveTo(s+1,0),e.lineTo(s+128+1,128),e.stroke();return en(new me(t),!0,!0)}const Kd=[{text:"BÄCKEREI",bg:"#7c2d12",fg:"#fef3c7",aw:"#b45309"},{text:"APOTHEKE",bg:"#14532d",fg:"#f0fdf4",aw:"#15803d"},{text:"SPARKASSE",bg:"#991b1b",fg:"#ffffff",aw:"#dc2626"},{text:"IMBISS",bg:"#1e3a8a",fg:"#fde047",aw:"#1d4ed8"},{text:"DROGERIE",bg:"#0f766e",fg:"#f0fdfa",aw:"#0d9488"},{text:"TABAK · ZEITSCHRIFTEN",bg:"#3f3f46",fg:"#fde68a",aw:"#52525b"}];function _n(i,t=4,e=4,n=1,s=-1){const a=Je(512,512),o=Je(512,512),l=Je(512,512),c=a.getContext("2d"),h=o.getContext("2d"),d=l.getContext("2d"),u=Zn(n);c.fillStyle=i,c.fillRect(0,0,512,512),h.fillStyle="#000000",h.fillRect(0,0,512,512),d.fillStyle="#909090",d.fillRect(0,0,512,512);for(let m=0;m<3600;m++)c.fillStyle=u()<.5?"rgba(0,0,0,0.045)":"rgba(255,255,255,0.045)",c.fillRect(u()*512,u()*512,3+u()*3,2);for(let m=0;m<32;m++){const p=u()*512;c.fillStyle="rgba(42,38,34,0.055)",c.fillRect(p,0,8+u()*14,140+u()*160)}c.fillStyle="rgba(255,255,255,0.28)",c.fillRect(0,14,512,12),c.fillStyle="rgba(0,0,0,0.12)",c.fillRect(0,26,512,4),d.fillStyle="#d0d0d0",d.fillRect(0,14,512,12);const f=392;c.fillStyle="rgba(255,255,255,0.26)",c.fillRect(0,f-12,512,12),c.fillStyle="rgba(0,0,0,0.16)",c.fillRect(0,f,512,5),d.fillStyle="#dcdcdc",d.fillRect(0,f-12,512,12),c.fillStyle="rgba(45,42,38,0.18)",c.fillRect(0,f+5,512,512-f);const g=512/t,y=(f-40)/e;for(let m=0;m<e;m++){if(m>0){const p=28+m*y;c.fillStyle="rgba(255,255,255,0.14)",c.fillRect(0,p-2,512,4)}for(let p=0;p<t;p++){const b=p*g+g*.23,_=34+m*y+y*.16,v=g*.54,S=y*.64;c.fillStyle="rgba(28,26,24,0.34)",c.fillRect(b-4,_-4,v+8,S+8),c.fillStyle="#e5e0d4",c.fillRect(b-7,_+S+2,v+14,7),c.fillStyle="rgba(248,244,235,0.82)",c.fillRect(b-6,_-9,v+12,6),d.fillStyle="#383838",d.fillRect(b,_,v,S),d.fillStyle="#e0e0e0",d.fillRect(b-7,_+S+2,v+14,7),c.fillStyle="#eae6dc",c.fillRect(b-2,_-2,v+4,S+4);const w=c.createLinearGradient(b,_,b,_+S);w.addColorStop(0,"#1e2e40"),w.addColorStop(.45,"#334d68"),w.addColorStop(1,"#1c2630"),c.fillStyle=w,c.fillRect(b,_,v,S),u()<.55?(c.fillStyle="rgba(225,222,212,0.28)",c.fillRect(b+2,_+2,v*.28,S*.85),c.fillRect(b+v*.7,_+2,v*.28,S*.85)):u()<.35&&(c.fillStyle="rgba(218,210,192,0.34)",c.fillRect(b+2,_+2,v-4,S*.35)),c.fillStyle="#dcd7cb",c.fillRect(b+v*.48,_,3,S),c.fillRect(b,_+S*.36,v,3);const E=u();if(E<.44){const k=E<.28?"#ffcf76":E<.38?"#ffe5ad":"#ffb85c";h.fillStyle=k,h.fillRect(b+2,_+2,v-4,S-4),h.fillStyle="#201810",h.fillRect(b+v*.48,_,3,S),h.fillRect(b,_+S*.36,v,3)}}}if(s>=0){const m=Kd[s%Kd.length];c.fillStyle=m.bg,c.fillRect(16,f+10,480,34),c.strokeStyle="rgba(255,255,255,0.28)",c.lineWidth=2,c.strokeRect(18,f+12,476,30),c.fillStyle=m.fg,c.font="bold 21px Arial, sans-serif",c.textAlign="center",c.textBaseline="middle",c.fillText(m.text,512*.5,f+28),h.fillStyle=m.bg,h.globalAlpha=.55,h.fillRect(20,f+14,472,26),h.globalAlpha=1,c.fillStyle=m.aw,c.fillRect(14,f+44,484,12),c.fillStyle="rgba(255,255,255,0.24)";for(let b=18;b<492;b+=26)c.fillRect(b,f+44,12,12);const p=[{x:26,w:170},{x:316,w:170}];for(const b of p)c.fillStyle="#202b36",c.fillRect(b.x,f+60,b.w,54),c.strokeStyle="#d4d0c5",c.lineWidth=3,c.strokeRect(b.x,f+60,b.w,54),h.fillStyle="#ffd994",h.fillRect(b.x+3,f+63,b.w-6,48);c.fillStyle="#4a3525",c.fillRect(222,f+60,68,58),c.fillStyle="#2a3d4c",c.fillRect(232,f+68,48,30),h.fillStyle="#ffdf9e",h.fillRect(234,f+70,44,26)}else{const m=Math.max(2,t-1),p=512/m;for(let b=0;b<m;b++){const _=b*p+22;c.fillStyle="#25323f",c.fillRect(_,f+28,p-44,72),c.strokeStyle="#e0dbd0",c.lineWidth=3,c.strokeRect(_,f+28,p-44,72),u()<.5&&(h.fillStyle="#ffd68c",h.fillRect(_+3,f+31,p-50,66))}}return{map:en(new me(a),!1,!0),emissiveMap:en(new me(o),!1,!0),bumpMap:en(new me(l),!1,!1)}}function Cb(){const i=Je(128,128),t=i.getContext("2d");t.fillStyle="#f6efd6",t.beginPath(),t.arc(64,64,60,0,Math.PI*2),t.fill(),t.strokeStyle="#2c2824",t.lineWidth=6,t.stroke();for(let e=0;e<12;e++){const n=e/12*Math.PI*2-Math.PI/2;t.beginPath(),t.moveTo(64+Math.cos(n)*44,64+Math.sin(n)*44),t.lineTo(64+Math.cos(n)*53,64+Math.sin(n)*53),t.lineWidth=e%3===0?4:2,t.stroke()}return t.lineWidth=4,t.beginPath(),t.moveTo(64,64),t.lineTo(64,32),t.stroke(),t.lineWidth=3,t.beginPath(),t.moveTo(64,64),t.lineTo(90,58),t.stroke(),en(new me(i),!1,!0)}function Yd(i){const t=Je(256,64),e=t.getContext("2d");e.fillStyle="#f0cb24",e.fillRect(0,0,256,64),e.strokeStyle="#1f6a3c",e.lineWidth=5,e.strokeRect(3,3,250,58),e.fillStyle="#162418",e.font="bold 20px Arial, sans-serif",e.textAlign="center",e.textBaseline="middle";const n=i.length>22?i.slice(0,21)+"…":i;return e.fillText(n,128,33),en(new me(t),!1,!0)}function kb(){const i=Je(128,128),t=i.getContext("2d");return t.fillStyle="#1f6a3c",t.beginPath(),t.arc(64,64,60,0,Math.PI*2),t.fill(),t.fillStyle="#f2ce26",t.beginPath(),t.arc(64,64,48,0,Math.PI*2),t.fill(),t.fillStyle="#1f6a3c",t.font="bold 76px Arial, sans-serif",t.textAlign="center",t.textBaseline="middle",t.fillText("H",64,67),en(new me(i),!1,!0)}function Pb(){const i=Je(128,128),t=i.getContext("2d");return t.fillStyle="#1d4ea0",t.fillRect(0,0,128,128),t.strokeStyle="#ffffff",t.lineWidth=6,t.strokeRect(5,5,118,118),t.fillStyle="#ffffff",t.font="bold 88px Arial, sans-serif",t.textAlign="center",t.textBaseline="middle",t.fillText("U",64,68),en(new me(i),!1,!0)}function Zd(i=!1){const t=Je(512,256),e=t.getContext("2d");e.fillStyle="#b1aea6",e.fillRect(0,0,512,256);const n=Zn(i?909:808);for(let r=0;r<3800;r++){const a=Math.floor(132+n()*58);e.fillStyle=`rgba(${a},${a-2},${a-6},0.34)`,e.fillRect(n()*512,n()*256,4,4)}e.strokeStyle="rgba(65,65,60,0.58)",e.lineWidth=4;for(const r of[128,256,384])e.beginPath(),e.moveTo(r,0),e.lineTo(r,256),e.stroke(),e.fillStyle="rgba(110,74,48,0.22)",e.fillRect(r-6,0,12,70+n()*80);const s=["#d64541","#2563eb","#facc15","#16a34a","#ec4899","#f8fafc","#fb923c"];for(let r=0;r<(i?16:11);r++){e.strokeStyle=s[Math.floor(n()*s.length)],e.lineWidth=7+n()*11,e.lineCap="round",e.globalAlpha=.72,e.beginPath();const a=n()*440,o=60+n()*150;e.moveTo(a,o),e.quadraticCurveTo(a+40,o-34+n()*68,a+82,o+(n()-.5)*48),e.stroke()}return e.globalAlpha=.86,e.font="bold 34px Arial, sans-serif",e.fillStyle="#dc2626",e.fillText("FREIHEIT",36,152),e.fillStyle="#facc15",e.fillText("MAUER WEG",252,118),i&&(e.fillStyle="#2563eb",e.font="bold 38px Arial, sans-serif",e.fillText("9.11.89",165,206)),e.globalAlpha=1,en(new me(t),!1,!0)}function Db(i){const t=Je(256,96),e=t.getContext("2d");return e.fillStyle="#f5f2ea",e.fillRect(0,0,256,96),e.strokeStyle="#1f2328",e.lineWidth=6,e.strokeRect(4,4,248,88),e.fillStyle="#b91c1c",e.fillRect(10,10,236,22),e.fillStyle="#ffffff",e.font="bold 14px Arial",e.textAlign="center",e.fillText("ACHTUNG! SEKTORENGRENZE",128,26),e.fillStyle="#111827",e.font="bold 18px Arial",e.fillText(i,128,62),en(new me(t),!1,!0)}class Lb{constructor(t){this.scene=t,this.worldGroup=new Ae,this.worldGroup.name="WorldGroup",this.scene.add(this.worldGroup),this.helperArrowsGroup=new Ae,this.helperArrowsGroup.name="HelperArrows",this.scene.add(this.helperArrowsGroup),this.currentMapId="spandau",this.currentYear=1989,this.currentMonth=10,this.currentSeason="summer",this.currentWeather="clear",this.currentRouteId=null,this.showHelperArrows=!0,this.stopVisuals=[],this.trafficLights=[],this.streetLampBulbs=[],this.streetLampGlows=[],this.buildingMaterials=[],this.clockMaterials=[],this._waterTextures=[],this._railLamps=[],this._nightMode=!1,this._redLightCooldown=new Map,this._disposables=[],this._hSignTex=kb(),this._uSignTex=Pb(),this._clockTex=Cb(),this._asphaltPBR=Wd(!1),this._cobblePBR=Wd(!0),this._sidewalkPBR=wb(),this._brickRedPBR=qd("#8b3f2e"),this._brickLightPBR=qd("#b88966"),this._barkTex=Ab(),this._fenceTex=Rb(),this._wallTex=Zd(!1),this._wallBreachTex=Zd(!0),this._waterPBR=Eb()}_trackDisposable(t){return t&&this._disposables.push(t),t}_clearWorld(){for(;this.worldGroup.children.length>0;)this.worldGroup.remove(this.worldGroup.children[0]);this._clearHelperArrows();for(const t of this._disposables)t&&typeof t.dispose=="function"&&t.dispose();this._disposables=[],this.stopVisuals=[],this.trafficLights=[],this.streetLampBulbs=[],this.streetLampGlows=[],this.buildingMaterials=[],this.clockMaterials=[],this._waterTextures=[],this._railLamps=[],this._redLightCooldown.clear()}_clearHelperArrows(){for(;this.helperArrowsGroup.children.length>0;){const t=this.helperArrowsGroup.children[0];t.geometry&&t.geometry.dispose(),t.material&&t.material.dispose(),this.helperArrowsGroup.remove(t)}}buildMap({mapId:t="spandau",year:e=1989,month:n=10,season:s="summer",weather:r="clear",routeId:a=null,showHelperArrows:o=!0}={}){this._clearWorld(),this.currentMapId=t,this.currentYear=e,this.currentMonth=n,this.currentSeason=s,this.currentWeather=r,this.showHelperArrows=o;const l=Ln(t),c=l.roads.filter(R=>e>=R.chronoMinYear&&e<=R.chronoMaxYear),h=Zn(t==="grundorf"?7676:1989+Math.floor(e/2)),d=r==="snow"?1:0,u=r==="rain"||r==="storm",f=Tb(s,d);this._trackDisposable(f.map),this._trackDisposable(f.bumpMap);const g=this._trackDisposable(new st({map:f.map,bumpMap:f.bumpMap,bumpScale:.14,roughness:.96,metalness:0})),y=this._trackDisposable(new st({map:this._asphaltPBR.map,bumpMap:this._asphaltPBR.bumpMap,bumpScale:.06,roughnessMap:this._asphaltPBR.roughnessMap,color:u?"#7f8994":"#e6e8ea",roughness:u?.3:.88,metalness:u?.14:.02})),m=this._trackDisposable(new st({map:this._cobblePBR.map,bumpMap:this._cobblePBR.bumpMap,bumpScale:.18,roughnessMap:this._cobblePBR.roughnessMap,color:u?"#8c949c":"#f0ece6",roughness:u?.38:.92,metalness:u?.08:0})),p=this._trackDisposable(new st({map:this._sidewalkPBR.map,bumpMap:this._sidewalkPBR.bumpMap,bumpScale:.08,roughness:u?.52:.88,color:d>.5?"#dfe6ee":"#d8dad8"})),b=this._trackDisposable(new st({color:d>.5?"#cbd2d9":"#787b7e",roughness:.86})),_=this._trackDisposable(new ti({color:"#eaeae2"})),v=this._trackDisposable(new ti({color:"#f0c420"})),S=this._trackDisposable(new Rn(4200,4200));S.rotateX(-Math.PI/2);const w=new B(S,g);w.receiveShadow=!0,this.worldGroup.add(w),this._buildHorizonHills(l,s,d);const E=[];for(const R of l.waterways||[])this._buildWaterway(R,E,s,d);const k=[];for(const R of c){const I=R.cobble?m:y;this._buildRoad(R,I,p,b,_,k),R.bridge&&this._buildBridgeStructure(R,b)}for(const R of l.intersections||[]){const I=this._trackDisposable(new rt(19.5,.04,19.5)),U=new B(I,y);U.position.set(R.x,.025,R.z),U.receiveShadow=!0,this.worldGroup.add(U),this._buildCrosswalks(R.x,R.z,_),R.hasTrafficLight&&this._buildTrafficLight(R)}for(const R of l.stops||[]){if(R.chronoMinYear&&e<R.chronoMinYear||R.chronoMaxYear&&e>R.chronoMaxYear||t==="spandau"&&e<1990&&R.x<-500)continue;const I=ih(R,e,n);this._buildBusStop(R,I,v)}for(const R of l.landmarks||[])R.chronoMinYear&&e<R.chronoMinYear||R.chronoMaxYear&&e>R.chronoMaxYear||this._buildLandmark(R,e,n,s,d);if(t==="spandau"&&e>=1991){const R=this._trackDisposable(new rt(.48,.04,22)),I=this._trackDisposable(new ti({color:"#a3a3a3"})),U=new B(R,I);U.position.set(-510,.045,-1040),U.rotation.y=.25,this.worldGroup.add(U);const q=new B(R,I);q.position.set(-992,.045,368),q.rotation.y=.2,this.worldGroup.add(q)}const x={urban:[_n("#cec2ac",5,5,11,0),_n("#b98c72",4,5,12,1),_n("#d6d1c6",5,4,13,2),_n("#b8b0a0",4,5,14,5)],spandau:[_n("#c7b99e",4,4,21,3),_n("#b89275",4,4,22,4),_n("#d4c7af",3,4,23,0),_n("#b4a796",4,4,24,-1)],altstadt:[_n("#dec8a2",3,3,31,0),_n("#c9957d",3,3,32,1),_n("#bcc9bd",3,3,33,5),_n("#d9c2a8",3,3,34,-1)],suburban:[_n("#dfd9ce",3,2,41,-1),_n("#cfb8a0",3,2,42,-1),_n("#c7cbbe",3,2,43,-1)],village:[_n("#e5dcc8",2,2,51,-1),_n("#d4b996",2,2,52,0),_n("#ccb6a6",3,2,53,-1)]},M={};for(const R of Object.keys(x))M[R]=x[R].map(I=>{this._trackDisposable(I.map),this._trackDisposable(I.emissiveMap),this._trackDisposable(I.bumpMap);const U=this._trackDisposable(new st({map:I.map,bumpMap:I.bumpMap,bumpScale:.08,emissive:new Tt("#ffcf78"),emissiveMap:I.emissiveMap,emissiveIntensity:this._nightMode?1.15:0,roughness:.86}));return this.buildingMaterials.push(U),U});this._populateRoads({map:l,activeRoads:c,roadSegs:k,waterSegs:E,facadeMats:M,season:s,snowCover:d,rng:h});const P=a||l.routes[0]&&l.routes[0].id;this.setRoute(P,e,n),this.setHelperArrowsVisible(o),this.setNightMode(this._nightMode)}_buildWaterway(t,e,n,s){const r=t.points;if(!r||r.length<2)return;const a=t.width||60,o=n==="winter"||s>.5,l=this._trackDisposable(this._waterPBR.map.clone()),c=this._trackDisposable(this._waterPBR.bumpMap.clone());l.needsUpdate=!0,c.needsUpdate=!0,l.wrapS=l.wrapT=fi,c.wrapS=c.wrapT=fi,this._waterTextures.push(l,c);const h=this._trackDisposable(new st({map:l,bumpMap:c,bumpScale:.22,color:o?"#7ea0ad":"#4a8594",roughness:o?.34:.14,metalness:.25,envMapIntensity:1.25})),d=this._trackDisposable(new st({color:o?"#c8d0d8":"#7b786d",roughness:.92}));for(let u=0;u<r.length-1;u++){const f=r[u],g=r[u+1],y=g[0]-f[0],m=g[1]-f[1],p=Math.hypot(y,m);if(p<1)continue;const b=y/p,_=m/p,v=-_,S=b,w=(f[0]+g[0])*.5,E=(f[1]+g[1])*.5,k=Math.atan2(b,_);e.push({a:f,b:g,hw:a*.5});const x=this._trackDisposable(new Rn(a,p+8));x.rotateX(-Math.PI/2);const M=x.attributes.uv;for(let I=0;I<M.count;I++)M.setXY(I,M.getX(I)*(a/22),M.getY(I)*(p/22));const P=new B(x,h);P.position.set(w,.012,E),P.rotation.y=k,P.receiveShadow=!0,this.worldGroup.add(P);const R=this._trackDisposable(new rt(2.8,.34,p+6));for(const I of[-1,1]){const U=new B(R,d);U.position.set(w+v*I*(a*.5+1.1),.14,E+S*I*(a*.5+1.1)),U.rotation.y=k,U.receiveShadow=!0,this.worldGroup.add(U)}}}_buildBridgeStructure(t,e){const n=t.points;if(n.length<2)return;const s=t.width*.5,r=t.sidewalkWidth??3.2,a=this._trackDisposable(new st({color:"#4e5d64",roughness:.45,metalness:.68})),o=this._trackDisposable(new st({color:"#9c9e9b",roughness:.85}));for(let l=0;l<n.length-1;l++){const c=n[l],h=n[l+1],d=h[0]-c[0],u=h[1]-c[1],f=Math.hypot(d,u);if(f<1)continue;const g=d/f,y=u/f,m=-y,p=g,b=(c[0]+h[0])*.5,_=(c[1]+h[1])*.5,v=Math.atan2(g,y),S=new B(this._trackDisposable(new rt(t.width+r*2+1.2,.12,f+2)),o);S.position.set(b,.015,_),S.rotation.y=v,this.worldGroup.add(S);const w=s+r-.15,E=this._trackDisposable(new rt(.16,.12,f)),k=this._trackDisposable(new rt(.1,.08,f)),x=this._trackDisposable(new rt(.32,1.25,.32));for(const M of[-1,1]){const P=b+m*M*w,R=_+p*M*w,I=new B(E,a);I.position.set(P,1.22,R),I.rotation.y=v,I.castShadow=!0,this.worldGroup.add(I);const U=new B(k,a);U.position.set(P,.68,R),U.rotation.y=v,this.worldGroup.add(U);const q=Math.max(2,Math.floor(f/9));for(let X=0;X<=q;X++){const W=X/q,it=new B(x,X===0||X===q?e:a);it.position.set(c[0]+d*W+m*M*w,.66,c[1]+u*W+p*M*w),it.rotation.y=v,it.castShadow=!0,this.worldGroup.add(it)}const V=14;for(let X=0;X<V;X++){const W=X/V,it=(X+1)/V,bt=(W+it)*.5,Z=Math.sin(W*Math.PI)*6.8,pt=Math.sin(it*Math.PI)*6.8,Ot=(Z+pt)*.5,K=Math.hypot((it-W)*f,pt-Z),Q=Math.atan2(pt-Z,(it-W)*f),ht=new B(this._trackDisposable(new rt(.45,.45,K+.15)),a);if(ht.position.set(c[0]+d*bt+m*M*(w-.1),1.15+Ot,c[1]+u*bt+p*M*(w-.1)),ht.rotation.y=v,ht.rotation.x=-Q,ht.castShadow=!0,this.worldGroup.add(ht),X>0){const et=new B(this._trackDisposable(new rt(.14,Z,.14)),a);et.position.set(c[0]+d*W+m*M*(w-.1),1.15+Z*.5,c[1]+u*W+p*M*(w-.1)),this.worldGroup.add(et)}}}for(const M of[.3,.5,.7]){const P=Math.sin(M*Math.PI)*6.8,R=new B(this._trackDisposable(new rt(w*2,.32,.32)),a);R.position.set(c[0]+d*M,1.15+P,c[1]+u*M),R.rotation.y=v,R.castShadow=!0,this.worldGroup.add(R)}}}_buildHorizonHills(t,e,n){const r=e==="winter"||n>.5?"#cbd5e1":e==="autumn"?"#5e5f40":"#436438",a=this._trackDisposable(new st({color:r,roughness:1})),o=(t.bounds.minX+t.bounds.maxX)*.5,l=(t.bounds.minZ+t.bounds.maxZ)*.5,c=Zn(445),h=this._trackDisposable(new mi(220,62,9)),d=26,u=new ci(h,a,d),f=new Ke;for(let g=0;g<d;g++){const y=g/d*Math.PI*2,m=1080+c()*260;f.position.set(o+Math.cos(y)*m,18+c()*16,l+Math.sin(y)*m),f.scale.set(1.2+c()*1.4,.7+c()*1.1,1.1+c()*1.1),f.rotation.y=c()*Math.PI,f.updateMatrix(),u.setMatrixAt(g,f.matrix)}this.worldGroup.add(u)}_buildRoad(t,e,n,s,r,a){const o=t.width*.5,l=t.sidewalkWidth??4.2,c=t.points,h=this._trackDisposable(new Rn(.18,3.2));h.rotateX(-Math.PI/2);const d=t.bridge?.068:t.cobble?.036:.032,u=[],f=new Ke;for(let g=0;g<c.length-1;g++){const y=c[g],m=c[g+1],p=m[0]-y[0],b=m[1]-y[1],_=Math.hypot(p,b);if(_<.5)continue;const v=p/_,S=b/_,w=(y[0]+m[0])*.5,E=(y[1]+m[1])*.5,k=Math.atan2(v,S);a.push({a:y,b:m,hw:o,sw:l,road:t});const x=this._trackDisposable(new Rn(t.width,_+.8));x.rotateX(-Math.PI/2);const M=x.attributes.uv;for(let V=0;V<M.count;V++)M.setXY(V,M.getX(V)*(t.width/10),M.getY(V)*(_/10));const P=new B(x,e);if(P.position.set(w,d,E),P.rotation.y=k,P.receiveShadow=!0,this.worldGroup.add(P),g>0){const V=this._trackDisposable(new Mo(o+.15,14));V.rotateX(-Math.PI/2);const X=new B(V,e);X.position.set(y[0],d-.002,y[1]),X.receiveShadow=!0,this.worldGroup.add(X)}if(!t.cobble){const V=Math.floor(_/7.5);for(let X=0;X<V;X++){const W=(X+.5)/Math.max(1,V);f.position.set(y[0]+p*W,d+.012,y[1]+b*W),f.rotation.set(0,k,0),f.updateMatrix(),u.push(f.matrix.clone())}if(t.lanes>=4){const X=this._trackDisposable(new Rn(.14,_));X.rotateX(-Math.PI/2);const W=-S,it=v;for(const bt of[-1,1]){const Z=new B(X,r);Z.position.set(w+W*bt*(o-.55),d+.012,E+it*bt*(o-.55)),Z.rotation.y=k,this.worldGroup.add(Z)}}}const R=-S,I=v,U=this._trackDisposable(new rt(l,.14,_+.2)),q=this._trackDisposable(new rt(.28,.16,_+.2));for(const V of[-1,1]){const X=w+R*V*(o+l*.5),W=E+I*V*(o+l*.5),it=new B(U,n);it.position.set(X,t.bridge?.12:.08,W),it.rotation.y=k,it.receiveShadow=!0,this.worldGroup.add(it);const bt=w+R*V*(o+.14),Z=E+I*V*(o+.14),pt=new B(q,s);pt.position.set(bt,t.bridge?.13:.09,Z),pt.rotation.y=k,pt.receiveShadow=!0,this.worldGroup.add(pt)}}if(u.length>0){const g=new ci(h,r,u.length);u.forEach((y,m)=>g.setMatrixAt(m,y)),this.worldGroup.add(g)}}_buildCrosswalks(t,e,n){const s=this._trackDisposable(new Rn(.58,2.9));s.rotateX(-Math.PI/2);const r=[-4.2,-2.5,-.8,.8,2.5,4.2];for(const a of r)for(const o of[-10.5,10.5]){const l=new B(s,n);l.position.set(t+a,.052,e+o),this.worldGroup.add(l);const c=new B(s,n);c.position.set(t+o,.052,e+a),c.rotation.y=Math.PI/2,this.worldGroup.add(c)}}_buildBusStop(t,e,n){const s=new Ae,r=t.dir?t.dir[0]:1,a=t.dir?t.dir[1]:0,o=Math.hypot(r,a)||1,l=r/o,c=a/o,h=-c,d=l,u=6.5,f=t.x+h*(u+1.5),g=t.z+d*(u+1.5),y=Math.atan2(l,c);s.position.set(f,.15,g),s.rotation.y=y;const m=this._trackDisposable(new Rn(.45,13));m.rotateX(-Math.PI/2);const p=new B(m,n);p.position.set(t.x+h*(u-.35),.052,t.z+d*(u-.35)),p.rotation.y=y,this.worldGroup.add(p);const b=this._trackDisposable(new st({color:"#1f6a3c",roughness:.45,metalness:.5})),_=this._trackDisposable(new Re(.055,.065,3.1,8)),v=new B(_,b);v.position.set(0,1.55,2.2),v.castShadow=!0,s.add(v);const S=this._trackDisposable(new st({map:this._hSignTex,roughness:.35})),w=this._trackDisposable(new Re(.32,.32,.06,16));w.rotateZ(Math.PI/2);const E=new B(w,S);E.position.set(0,3.18,2.2),s.add(E);const k=this._trackDisposable(Yd(e)),x=this._trackDisposable(new st({map:k,roughness:.4,emissive:"#f5d24c",emissiveIntensity:.06})),M=new B(this._trackDisposable(new rt(.08,.38,1.55)),x);if(M.position.set(0,2.65,2.2),s.add(M),t.shelter){const P=this._trackDisposable(new st({color:"#2b3d35",roughness:.4,metalness:.6})),R=this._trackDisposable(new Mn({color:"#a8cbe0",transparent:!0,opacity:.38,roughness:.1,metalness:.1})),I=new B(this._trackDisposable(new rt(2.15,.12,4.4)),P);I.position.set(-.95,2.48,-1),I.castShadow=!0,s.add(I);const U=this._trackDisposable(new rt(.1,2.48,.1));for(const bt of[-3,1])for(const Z of[-1.85,-.15]){const pt=new B(U,P);pt.position.set(Z,1.24,bt),pt.castShadow=!0,s.add(pt)}const q=new B(this._trackDisposable(new rt(.06,2.1,3.85)),R);q.position.set(-1.85,1.2,-1),s.add(q);const V=this._trackDisposable(new st({color:"#8f5d38",roughness:.78})),X=new B(this._trackDisposable(new rt(.45,.08,2.2)),V);X.position.set(-1.45,.48,-1),s.add(X);const W=this._trackDisposable(new st({color:"#f2ead0",emissive:"#ffdf8c",emissiveIntensity:.18})),it=new B(this._trackDisposable(new rt(.12,.9,.65)),W);it.position.set(-1.78,1.35,-2.55),s.add(it)}this.worldGroup.add(s),this.stopVisuals.push({id:t.id,name:e,x:t.x,z:t.z,group:s})}_buildLandmark(t,e,n,s,r){const a=new Ae;if(a.position.set(t.x,0,t.z),a.rotation.y=t.rotY||0,t.type==="rathaus"){const o=this._trackDisposable(new st({map:this._brickRedPBR.map,bumpMap:this._brickRedPBR.bumpMap,bumpScale:.14,roughness:.85})),l=this._trackDisposable(new st({color:"#d8ceb8",roughness:.82})),c=this._trackDisposable(new st({color:r>.5?"#dce3ea":"#5e463a",roughness:.85})),h=this._trackDisposable(new st({color:"#4d7c6f",roughness:.5,metalness:.38})),d=this._trackDisposable(new st({map:this._clockTex,emissive:"#ffe4a8",emissiveMap:this._clockTex,emissiveIntensity:this._nightMode?1.15:.1,roughness:.4}));this.clockMaterials.push(d);const u=new B(this._trackDisposable(new rt(44,16,18)),o);u.position.y=8,u.castShadow=!0,u.receiveShadow=!0,a.add(u);const f=new B(this._trackDisposable(new rt(45,.9,19)),l);f.position.y=16,a.add(f);const g=new B(this._trackDisposable(new mi(31,6.5,4)),c);g.position.y=19.6,g.rotation.y=Math.PI/4,g.scale.set(1.02,1,.44),a.add(g);const y=new B(this._trackDisposable(new rt(9.6,44,9.6)),o);y.position.set(0,22,3),y.castShadow=!0,a.add(y);const m=new B(this._trackDisposable(new rt(10.3,.9,10.3)),l);m.position.set(0,28,3),a.add(m);const p=new B(this._trackDisposable(new mi(6.9,16,4)),h);p.position.set(0,52,3),p.rotation.y=Math.PI/4,a.add(p);const b=this._trackDisposable(new Mo(2.6,20)),_=[{pos:[0,35.5,7.86],ry:0},{pos:[0,35.5,-1.86],ry:Math.PI},{pos:[4.86,35.5,3],ry:Math.PI/2},{pos:[-4.86,35.5,3],ry:-Math.PI/2}];for(const v of _){const S=new B(b,d);S.position.set(v.pos[0],v.pos[1],v.pos[2]),S.rotation.y=v.ry,a.add(S)}}else if(t.type==="brickTower"){const o=this._trackDisposable(new st({map:this._brickRedPBR.map,bumpMap:this._brickRedPBR.bumpMap,bumpScale:.14,roughness:.86})),l=this._trackDisposable(new st({color:"#d4c9b2",roughness:.85})),c=this._trackDisposable(new st({color:"#3f5f57",roughness:.52,metalness:.35})),h=this._trackDisposable(new st({color:"#222b36",roughness:.4})),d=new B(this._trackDisposable(new rt(16,9,14)),o);d.position.y=4.5,d.castShadow=!0,d.receiveShadow=!0,a.add(d);const u=new B(this._trackDisposable(new rt(16.8,.8,14.8)),l);u.position.y=9.2,a.add(u);const f=new B(this._trackDisposable(new rt(7.2,28,7.2)),o);f.position.set(0,14,0),f.castShadow=!0,a.add(f);for(const m of[14,22,28]){const p=new B(this._trackDisposable(new rt(7.8,.75,7.8)),l);p.position.y=m,a.add(p)}const g=this._trackDisposable(new rt(.95,3.8,.2));for(const[m,p,b]of[[0,3.65,0],[0,-3.65,Math.PI],[3.65,0,Math.PI/2],[-3.65,0,-Math.PI/2]]){const _=new B(g,h);_.position.set(m,24.8,p),_.rotation.y=b,a.add(_)}const y=new B(this._trackDisposable(new mi(5.3,8.5,4)),c);y.position.y=32.5,y.rotation.y=Math.PI/4,a.add(y)}else if(t.type==="ubahn"){const o=this._trackDisposable(new st({color:"#c4c7ca",roughness:.78})),l=this._trackDisposable(new st({color:"#2b323a",roughness:.6})),c=this._trackDisposable(new Mn({color:"#8bb4c9",transparent:!0,opacity:.45,roughness:.1})),h=this._trackDisposable(new st({map:this._uSignTex,emissive:"#3b82f6",emissiveMap:this._uSignTex,emissiveIntensity:.72})),d=new B(this._trackDisposable(new rt(24,6.4,13)),o);d.position.y=3.2,d.castShadow=!0,a.add(d);const u=new B(this._trackDisposable(new rt(19,3.2,13.2)),c);u.position.y=2.4,a.add(u);const f=new B(this._trackDisposable(new rt(29,.85,17)),l);f.position.y=6.6,f.castShadow=!0,a.add(f);const g=new B(this._trackDisposable(new rt(.95,9.2,.95)),l);g.position.set(12.2,4.6,7.6),a.add(g);const y=new B(this._trackDisposable(new rt(2,2,.52)),h);y.position.set(12.2,9.4,7.6),a.add(y)}else if(t.type==="hospital"){const o=this._trackDisposable(new st({color:"#dfd9cc",roughness:.85})),l=this._trackDisposable(new st({map:this._brickLightPBR.map,bumpMap:this._brickLightPBR.bumpMap,bumpScale:.12,roughness:.85})),c=this._trackDisposable(new st({color:"#d62828",emissive:"#b91c1c",emissiveIntensity:.42})),h=new B(this._trackDisposable(new rt(34,13,15)),o);h.position.y=6.5,h.castShadow=!0,h.receiveShadow=!0,a.add(h);const d=new B(this._trackDisposable(new rt(14,10,22)),l);d.position.set(-14,5,4),d.castShadow=!0,a.add(d);const u=new B(this._trackDisposable(new rt(3.2,.9,.3)),c);u.position.set(4,9.8,7.65);const f=new B(this._trackDisposable(new rt(.9,3.2,.3)),c);f.position.set(4,9.8,7.65),a.add(u,f)}else if(t.type==="church"){const o=this._trackDisposable(new st({map:this._brickRedPBR.map,bumpMap:this._brickRedPBR.bumpMap,bumpScale:.14,roughness:.9})),l=this._trackDisposable(new st({color:"#477a6e",roughness:.5,metalness:.3})),c=new B(this._trackDisposable(new rt(14,12,26)),o);c.position.y=6,c.castShadow=!0,a.add(c);const h=new B(this._trackDisposable(new rt(7.2,27,7.2)),o);h.position.set(0,13.5,13),h.castShadow=!0,a.add(h);const d=new B(this._trackDisposable(new mi(4.9,17,6)),l);d.position.set(0,35.5,13),a.add(d)}else if(t.type==="station"){const o=this._trackDisposable(new st({map:this._brickRedPBR.map,bumpMap:this._brickRedPBR.bumpMap,bumpScale:.14,roughness:.86})),l=this._trackDisposable(new st({color:"#39414a",roughness:.7})),c=new B(this._trackDisposable(new rt(28,9.5,11)),o);c.position.y=4.75,c.castShadow=!0,a.add(c);const h=new B(this._trackDisposable(new rt(34,.65,15)),l);h.position.y=9.7,a.add(h);const d=this._trackDisposable(Yd("Falkensee Bahnhof")),u=this._trackDisposable(new st({map:d})),f=new B(this._trackDisposable(new rt(9,1.35,.25)),u);f.position.set(0,7.8,5.65),a.add(f)}else if(t.type==="barn"){const o=this._trackDisposable(new st({color:"#6b4326",roughness:.9})),l=this._trackDisposable(new st({color:"#dfd6c2",roughness:.9})),c=this._trackDisposable(new st({color:r>.5?"#dfe6ee":"#8a3c2b",roughness:.88})),h=new B(this._trackDisposable(new rt(19,7.8,12.5)),l);h.position.y=3.9,h.castShadow=!0,a.add(h);for(const g of[-9.55,9.55]){const y=new B(this._trackDisposable(new rt(.28,7.8,.28)),o);y.position.set(g,3.9,6.25),a.add(y)}const d=new B(this._trackDisposable(new mi(13.8,6.5,4)),c);d.position.y=11,d.rotation.y=Math.PI/4,d.scale.set(1.06,1,.72),a.add(d);const u=new B(this._trackDisposable(new rt(4.6,4.6,.26)),o);u.position.set(0,2.3,6.32),a.add(u);const f=new B(this._trackDisposable(new Re(2.5,2.5,13.5,12)),this._trackDisposable(new st({color:"#a8b0b8",roughness:.55,metalness:.4})));f.position.set(12.2,6.75,-1),f.castShadow=!0,a.add(f)}else t.type==="railCrossing"?this._buildRailCrossing(a):t.type==="berlinWall"&&this._buildBerlinWall(a,e,n);this.worldGroup.add(a)}_buildRailCrossing(t){const e=this._trackDisposable(new st({color:"#4a3b2c",roughness:.94})),n=this._trackDisposable(new st({color:"#70757a",roughness:.4,metalness:.85})),s=this._trackDisposable(new st({color:"#d62828",roughness:.5})),r=this._trackDisposable(new st({color:"#f5f5f2",roughness:.5})),a=this._trackDisposable(new st({color:"#3b3e42",roughness:.5,metalness:.6})),o=this._trackDisposable(new rt(2.6,.1,.26));for(let c=-34;c<=34;c+=1.25){const h=new B(o,e);h.position.set(0,.03,c),t.add(h)}const l=this._trackDisposable(new rt(.14,.14,70));for(const c of[-.75,.75]){const h=new B(l,n);h.position.set(c,.06,0),t.add(h)}for(const[c,h,d]of[[-4.2,7.6,0],[4.2,-7.6,Math.PI]]){const u=new Ae;u.position.set(c,.15,h),u.rotation.y=d;const f=new B(this._trackDisposable(new Re(.08,.09,3.6,8)),a);f.position.y=1.8,u.add(f);const g=this._trackDisposable(new rt(1.45,.22,.08)),y=new B(g,r);y.position.set(0,3.05,.1),y.rotation.z=Math.PI/4;const m=new B(g,r);m.position.set(0,3.05,.1),m.rotation.z=-Math.PI/4;const p=this._trackDisposable(new rt(.24,.22,.1));for(const S of[Math.PI/4,-Math.PI/4])for(const w of[-1,1]){const E=new B(p,s);E.position.set(Math.cos(S)*w*.6,3.05+Math.sin(S)*w*.6,.1),E.rotation.z=S,u.add(E)}u.add(y,m);const b=this._trackDisposable(new st({color:"#450a0a",emissive:"#ef4444",emissiveIntensity:.4}));this._railLamps.push(b);const _=new B(this._trackDisposable(new qn(.14,8,8)),b);_.position.set(0,2.35,.12),u.add(_);const v=new Ae;v.position.set(.35,1.15,0),v.rotation.z=1.28;for(let S=0;S<6;S++){const w=new B(this._trackDisposable(new rt(.82,.12,.12)),S%2===0?s:r);w.position.set(.45+S*.82,0,0),v.add(w)}u.add(v),t.add(u)}}_buildBerlinWall(t,e,n){const s=Fi(e,n),r=wr(e,n),a=this._trackDisposable(new st({map:s?this._wallTex:this._wallBreachTex,roughness:.9})),o=this._trackDisposable(new st({color:"#6b6f72",roughness:.9})),l=this._trackDisposable(new st({color:"#47574c",roughness:.75})),c=this._trackDisposable(new st({color:"#c92a2a",roughness:.6})),h=this._trackDisposable(new st({color:"#f1f3f5",roughness:.6})),d=this._trackDisposable(new rt(.95,3.65,3.9)),u=this._trackDisposable(new Re(.34,.34,3.9,10));if(u.rotateX(Math.PI/2),s){for(let S=-66;S<=66;S+=3.95){const w=new B(d,a);w.position.set(0,1.82,S),w.castShadow=!0,w.receiveShadow=!0,t.add(w);const E=new B(u,o);E.position.set(0,3.66,S),t.add(E)}const f=new B(this._trackDisposable(new rt(4.2,10.5,4.2)),o);f.position.set(-10,5.25,-16),f.castShadow=!0,t.add(f);const g=new B(this._trackDisposable(new rt(5.2,2.8,5.2)),l);g.position.set(-10,11.4,-16),t.add(g);const y=new B(this._trackDisposable(new qn(.35,8,8)),this._trackDisposable(new ti({color:"#fff3bf"})));y.position.set(-7.5,11.2,-16),t.add(y);const m=new B(this._trackDisposable(new rt(3.2,2.8,2.4)),l);m.position.set(6.5,1.4,-9.2),t.add(m);for(let S=0;S<6;S++){const w=new B(this._trackDisposable(new rt(.18,.18,1.25)),S%2===0?c:h);w.position.set(5,1.15,-6.5+S*1.25),t.add(w)}const p=this._trackDisposable(Db("Sie verlassen West-Berlin")),b=this._trackDisposable(new st({map:p,roughness:.5})),_=new B(this._trackDisposable(new rt(.16,1.5,3.8)),b);_.position.set(5.2,2.6,8.8),t.add(_);const v=new B(this._trackDisposable(new Re(.08,.08,2.6,8)),o);v.position.set(5.2,1.3,8.8),t.add(v)}else if(r==="mauerfall"){for(let S=-66;S<=66;S+=3.95){if(Math.abs(S)<9.8)continue;const w=new B(d,a);w.position.set(0,1.82,S),Math.abs(S)<15&&(w.rotation.z=(S>0?1:-1)*.18,w.rotation.y=S>0?.12:-.14),w.castShadow=!0,w.receiveShadow=!0,t.add(w)}const f=Zn(198911),g=this._trackDisposable(new Qc(.65,0));for(let S=0;S<20;S++){const w=S%2===0?1:-1,E=new B(g,a);E.position.set((f()-.5)*4.5,.35,w*(8.5+f()*5.2)),E.scale.set(.6+f()*1.1,.4+f()*.7,.6+f()*1.1),E.rotation.set(f()*3,f()*3,f()*3),t.add(E)}const y=["#e63946","#457b9d","#f4a261","#2a9d8f","#e9c46a","#a855f7","#ec4899"],m=this._trackDisposable(new Re(.24,.3,1.2,7)),p=this._trackDisposable(new qn(.2,7,7)),b=this._trackDisposable(new rt(.11,.65,.11)),_=this._trackDisposable(new st({color:"#e5b899",roughness:.8}));for(let S=0;S<24;S++){const w=new Ae,E=S%2===0?1:-1,k=S<8,x=E*(9.8+f()*11),M=k?(f()-.5)*.6:(f()-.5)*7.5,P=k?3.65:.15;w.position.set(M,P,x),w.rotation.y=f()*Math.PI*2;const R=this._trackDisposable(new st({color:y[S%y.length],roughness:.85})),I=new B(m,R);I.position.y=.65;const U=new B(p,_);U.position.y=1.48;const q=new B(b,R);q.position.set(-.28,1.42,0),q.rotation.z=.45;const V=new B(b,R);V.position.set(.28,1.42,0),V.rotation.z=-.45,w.add(I,U,q,V),t.add(w)}const v=this._createStaticCar("#8fc7dc","trabant");v.position.set(8.8,.14,12.6),v.rotation.y=-.6,t.add(v)}}_createStaticCar(t,e="golf"){const n=new Ae,s=this._trackDisposable(new Mn({color:t,roughness:.36,metalness:.16,clearcoat:.55,clearcoatRoughness:.22})),r=this._trackDisposable(new st({color:"#1b1d21",roughness:.85})),a=this._trackDisposable(new st({color:"#cbd2d9",roughness:.32,metalness:.72})),o=this._trackDisposable(new Mn({color:"#223344",roughness:.12,metalness:.22})),l=e==="trabant",c=l?3.55:e==="mercedes"?4.65:4.05,h=l?1.5:1.72,d=new B(this._trackDisposable(new rt(h,.56,c)),s);d.position.y=.5,d.castShadow=!0;const u=new B(this._trackDisposable(new rt(h*.96,.12,c*.32)),s);u.position.set(0,.8,c*.3),u.rotation.x=.08;const f=new B(this._trackDisposable(new rt(h*.86,.54,c*.52)),o);f.position.set(0,1.06,-c*.06);const g=new B(this._trackDisposable(new rt(h*.86,.08,c*.48)),s);g.position.set(0,1.35,-c*.06);const y=this._trackDisposable(new rt(h*1.02,.14,.18)),m=new B(y,r);m.position.set(0,.38,c*.5+.02);const p=new B(y,r);p.position.set(0,.38,-c*.5-.02);const b=this._trackDisposable(new Re(.28,.28,.2,10));b.rotateZ(Math.PI/2);const _=this._trackDisposable(new Re(.16,.16,.22,10));_.rotateZ(Math.PI/2);for(const[v,S]of[[-h*.47,c*.3],[h*.47,c*.3],[-h*.47,-c*.3],[h*.47,-c*.3]]){const w=new B(b,r);w.position.set(v,.28,S);const E=new B(_,a);E.position.set(v,.28,S),n.add(w,E)}return n.add(d,u,f,g,m,p),n}_populateRoads({map:t,activeRoads:e,roadSegs:n,waterSegs:s,facadeMats:r,season:a,snowCover:o,rng:l}){const c=(mt,ut,Et=4)=>{for(const _t of s){const ne=Ec(mt,ut,_t.a[0],_t.a[1],_t.b[0],_t.b[1]);if(Math.sqrt(ne.distSq)<_t.hw+Et)return!0}return!1},h=(mt,ut,Et)=>{if(c(mt,ut,Et*.5+4))return!0;for(const _t of n){const ne=Ec(mt,ut,_t.a[0],_t.a[1],_t.b[0],_t.b[1]);if(Math.sqrt(ne.distSq)<_t.hw+_t.sw+Et)return!0}for(const _t of t.intersections||[])if(Math.hypot(mt-_t.x,ut-_t.z)<18+Et)return!0;for(const _t of t.landmarks||[])if(Math.hypot(mt-_t.x,ut-_t.z)<28+Et*.5)return!0;for(const _t of t.stops||[])if(Math.hypot(mt-_t.x,ut-_t.z)<10+Et*.3)return!0;return!1},d=this._trackDisposable(new st({color:"#3b4046",roughness:.5,metalness:.6})),u=this._trackDisposable(new st({color:"#7a848c",roughness:.45,metalness:.72})),f=this._trackDisposable(new st({map:this._fenceTex,transparent:!0,alphaTest:.25,side:Pn,roughness:.5,metalness:.65})),g=this._trackDisposable(new st({color:o>.5?"#d8e0e8":"#4a4e54",roughness:.85})),y=this._trackDisposable(new st({color:o>.5?"#dce4ec":"#8b4735",roughness:.88})),m=this._trackDisposable(new st({color:"#464a50",roughness:.9})),p=this._trackDisposable(new ti({color:"#e2e2da"})),b=this._trackDisposable(new st({color:"#7a4b3a",roughness:.9})),_=this._trackDisposable(this._createGlowTexture()),v=[],S=[],w=[],E=[],k=[],x=new Ke,M=[],P=["#c93f36","#335c85","#dad5c9","#3f6e4b","#7b5f43","#8c929c","#c9a23f","#2b303a"];let R=0;const I=260;for(const mt of e){const ut=mt.width*.5,Et=mt.sidewalkWidth??4.2,_t=mt.buildingStyle||"spandau",ne=r[_t]||r.spandau;for(let D=0;D<mt.points.length-1;D++){const se=mt.points[D],re=mt.points[D+1],jt=re[0]-se[0],Nt=re[1]-se[1],Wt=Math.hypot(jt,Nt);if(Wt<6)continue;const Bt=jt/Wt,C=Nt/Wt,T=-C,$=Bt,nt=Math.atan2(Bt,C),dt=mt.lampSpacing||32,at=Math.floor(Wt/dt);for(let kt=0;kt<at;kt++){const vt=(kt+.5)*dt;if(vt<10||vt>Wt-10)continue;const yt=kt%2===0?1:-1,Ht=se[0]+Bt*vt+T*yt*(ut+1),lt=se[1]+C*vt+$*yt*(ut+1);M.push({x:Ht,z:lt,yaw:yt===1?nt:nt+Math.PI})}if(mt.hasFence&&!mt.bridge){const vt=Math.floor(Wt/12);for(const yt of[-1,1])if(!(mt.id==="ruhleben-chaussee"&&yt===1&&l()<.35))for(let Ht=0;Ht<vt;Ht++){const lt=(Ht+.5)*12,xt=se[0]+Bt*lt+T*yt*(ut+Et+.5),At=se[1]+C*lt+$*yt*(ut+Et+.5);if(c(xt,At,2))continue;let Dt=!1;for(const zt of t.stops||[])if(Math.hypot(xt-zt.x,At-zt.z)<10){Dt=!0;break}if(Dt)continue;let St=!1;for(const zt of t.intersections||[])if(Math.hypot(xt-zt.x,At-zt.z)<17){St=!0;break}St||(x.position.set(xt,1.25,At),x.rotation.set(0,nt,0),x.scale.set(1,1,1),x.updateMatrix(),k.push(x.matrix.clone()),x.position.set(se[0]+Bt*(lt-12*.5)+T*yt*(ut+Et+.5),1.25,se[1]+C*(lt-12*.5)+$*yt*(ut+Et+.5)),x.rotation.set(0,0,0),x.scale.set(1,1,1),x.updateMatrix(),E.push(x.matrix.clone()))}}if(mt.hasParking&&!mt.bridge&&Wt>50){const kt=Math.min(2,Math.floor(Wt/85));for(let vt=0;vt<kt;vt++){const yt=36+vt*78;if(yt+18>Wt)continue;const Ht=(D+vt)%2===0?1:-1,lt=se[0]+Bt*yt+T*Ht*(ut+Et+6.8),xt=se[1]+C*yt+$*Ht*(ut+Et+6.8);if(c(lt,xt,8))continue;const At=this._trackDisposable(new Rn(11.5,22));At.rotateX(-Math.PI/2);const Dt=new B(At,m);Dt.position.set(lt,.04,xt),Dt.rotation.y=nt,Dt.receiveShadow=!0,this.worldGroup.add(Dt);const St=this._trackDisposable(new Rn(4.8,.14));St.rotateX(-Math.PI/2);for(let zt=-2;zt<=2;zt++){const qt=new B(St,p);if(qt.position.set(lt+Bt*(zt*4.2)-T*Ht*1.4,.052,xt+C*(zt*4.2)-$*Ht*1.4),qt.rotation.y=nt,this.worldGroup.add(qt),zt<2&&l()<.72){const de=t.id==="spandau"&&this.currentYear>=1989&&l()<.25,N=de?"trabant":l()<.4?"mercedes":"golf",Mt=de?"#a8d1e7":P[Math.floor(l()*P.length)],j=this._createStaticCar(Mt,N);j.position.set(lt+Bt*(zt*4.2+2.1)-T*Ht*1.4,.04,xt+C*(zt*4.2+2.1)-$*Ht*1.4),j.rotation.y=nt+(Ht===1?-Math.PI/2:Math.PI/2),this.worldGroup.add(j)}}}}if(mt.hasBuildings&&!mt.bridge&&R<I){const kt=_t==="village"?32:_t==="suburban"?29:25,vt=Math.floor(Wt/kt);for(const yt of[-1,1])for(let Ht=0;Ht<vt&&!(R>=I);Ht++){const lt=(Ht+.5)*kt,xt=_t==="urban"?17+l()*6:_t==="village"?11+l()*5:14+l()*6,At=_t==="urban"?13+l()*4:_t==="village"?9+l()*3:11+l()*4,Dt=_t==="urban"?16+l()*11:_t==="spandau"?13+l()*8:_t==="altstadt"?9.5+l()*6:6.5+l()*4.5,St=se[0]+Bt*lt+T*yt*(ut+Et+At*.5+3.6),zt=se[1]+C*lt+$*yt*(ut+Et+At*.5+3.6);if(h(St,zt,At*.44))continue;const qt=ne[Math.floor(l()*ne.length)],de=new B(this._trackDisposable(new rt(At,Dt,xt)),qt);if(de.position.set(St,Dt*.5,zt),de.rotation.y=nt,de.castShadow=!0,de.receiveShadow=!0,this.worldGroup.add(de),R++,_t==="village"||_t==="altstadt"||_t==="suburban"){const N=new B(this._trackDisposable(new mi(Math.max(xt,At)*.72,3.8+l()*2.2,4)),y);N.position.set(St,Dt+1.9,zt),N.rotation.y=nt+Math.PI/4,N.scale.set(At/Math.max(xt,At),1,xt/Math.max(xt,At)),this.worldGroup.add(N)}else{const N=new B(this._trackDisposable(new rt(At+.5,.7,xt+.5)),g);if(N.position.set(St,Dt+.35,zt),N.rotation.y=nt,this.worldGroup.add(N),l()<.7){const Mt=new B(this._trackDisposable(new rt(1.1,2.2,1.1)),b);Mt.position.set(St+(l()-.5)*4,Dt+1.4,zt+(l()-.5)*4),this.worldGroup.add(Mt)}if(l()<.45){const Mt=new B(this._trackDisposable(new Re(.05,.06,4.2,5)),d);Mt.position.set(St-(l()-.5)*3,Dt+2.6,zt+(l()-.5)*3),this.worldGroup.add(Mt)}}}}if(!mt.bridge&&(mt.treeSpacing||26)<200){const kt=mt.treeSpacing||26,vt=Math.floor(Wt/kt);for(const yt of[-1,1])for(let Ht=0;Ht<vt;Ht++){if(l()<.22)continue;const lt=(Ht+.35+l()*.3)*kt,xt=se[0]+Bt*lt+T*yt*(ut+Et-.9),At=se[1]+C*lt+$*yt*(ut+Et-.9);if(c(xt,At,4))continue;let Dt=!1;for(const zt of t.stops||[])if(Math.hypot(xt-zt.x,At-zt.z)<11){Dt=!0;break}if(Dt)continue;const St=.85+l()*.58;x.position.set(xt,1.9*St,At),x.scale.set(St,St,St),x.rotation.set(0,l()*Math.PI,0),x.updateMatrix(),v.push(x.matrix.clone()),x.position.set(xt,3*St,At),x.updateMatrix(),l()<.28?w.push(x.matrix.clone()):S.push(x.matrix.clone())}}if(mt.hasBuildings&&!mt.bridge&&Wt>50){const kt=Math.min(2,Math.floor(Wt/75));for(let vt=0;vt<kt;vt++){if(l()<.45)continue;const yt=l()<.5?1:-1,Ht=22+l()*(Wt-44),lt=se[0]+Bt*Ht+T*yt*(ut+1.45),xt=se[1]+C*Ht+$*yt*(ut+1.45);let At=!1;for(const qt of t.stops||[])if(Math.hypot(lt-qt.x,xt-qt.z)<14){At=!0;break}if(At)continue;const Dt=t.id==="spandau"&&this.currentYear>=1989&&l()<.26,St=Dt?"#a8d1e7":P[Math.floor(l()*P.length)],zt=this._createStaticCar(St,Dt?"trabant":l()<.35?"mercedes":"golf");zt.position.set(lt,.08,xt),zt.rotation.y=nt+(yt===1?0:Math.PI),this.worldGroup.add(zt)}}}}const U=(t.bounds.minX+t.bounds.maxX)*.5,q=(t.bounds.minZ+t.bounds.maxZ)*.5,V=Math.max(1200,t.bounds.maxX-t.bounds.minX+360),X=Math.max(1e3,t.bounds.maxZ-t.bounds.minZ+360);for(let mt=0;mt<240;mt++){const ut=U+(l()-.5)*V,Et=q+(l()-.5)*X;if(h(ut,Et,6))continue;const _t=.95+l()*.95;x.position.set(ut,1.9*_t,Et),x.scale.set(_t,_t,_t),x.rotation.set(0,l()*Math.PI,0),x.updateMatrix(),v.push(x.matrix.clone()),x.position.set(ut,3*_t,Et),x.updateMatrix(),l()<.38?w.push(x.matrix.clone()):S.push(x.matrix.clone())}if(k.length>0){const mt=this._trackDisposable(new Rn(12,2.25));mt.rotateY(Math.PI/2);const ut=new ci(mt,f,k.length);k.forEach((Et,_t)=>ut.setMatrixAt(_t,Et)),this.worldGroup.add(ut)}if(E.length>0){const mt=new ci(this._trackDisposable(new Re(.055,.06,2.4,6)),u,E.length);E.forEach((ut,Et)=>mt.setMatrixAt(Et,ut)),this.worldGroup.add(mt)}const W=this._trackDisposable(new st({map:this._barkTex,roughness:.95}));if(v.length>0){const mt=new ci(this._trackDisposable(new Re(.18,.38,4,7)),W,v.length);v.forEach((ut,Et)=>mt.setMatrixAt(Et,ut)),mt.castShadow=!0,this.worldGroup.add(mt)}const it=this._trackDisposable($d(a,!1)),bt=this._trackDisposable(new st({map:it,alphaTest:.42,side:Pn,roughness:.88}));if(S.length>0){const mt=this._trackDisposable(Xd(3.55,6.2,2.5)),ut=new ci(mt,bt,S.length);S.forEach((Et,_t)=>ut.setMatrixAt(_t,Et)),ut.castShadow=!0,this.worldGroup.add(ut)}const Z=this._trackDisposable($d(a,!0)),pt=this._trackDisposable(new st({map:Z,alphaTest:.4,side:Pn,roughness:.88}));if(w.length>0){const mt=this._trackDisposable(Xd(2.95,7.6,2.8)),ut=new ci(mt,pt,w.length);w.forEach((Et,_t)=>ut.setMatrixAt(_t,Et)),ut.castShadow=!0,this.worldGroup.add(ut)}const Ot=this._trackDisposable(new Re(.08,.13,7.2,6)),K=this._trackDisposable(new rt(1.8,.1,.12)),Q=this._trackDisposable(new qn(.22,8,8)),ht=this._trackDisposable(new Rn(12,12));ht.rotateX(-Math.PI/2);const et=this._trackDisposable(new st({color:"#fff4cf",emissive:"#ffcf70",emissiveIntensity:this._nightMode?2.3:0})),It=this._trackDisposable(new ti({map:_,transparent:!0,opacity:this._nightMode?.36:0,depthWrite:!1,blending:ia}));if(this.streetLampBulbs.push(et),this.streetLampGlows.push(It),M.length>0){const mt=M.length,ut=new ci(Ot,d,mt),Et=new ci(K,d,mt),_t=new ci(Q,et,mt),ne=new ci(ht,It,mt);for(let D=0;D<mt;D++){const se=M[D],re=Math.cos(se.yaw),jt=Math.sin(se.yaw);x.scale.set(1,1,1),x.rotation.set(0,se.yaw,0),x.position.set(se.x,.15+3.6,se.z),x.updateMatrix(),ut.setMatrixAt(D,x.matrix),x.position.set(se.x+re*.85,.15+7.15,se.z-jt*.85),x.updateMatrix(),Et.setMatrixAt(D,x.matrix),x.position.set(se.x+re*1.65,.15+7.05,se.z-jt*1.65),x.updateMatrix(),_t.setMatrixAt(D,x.matrix),x.position.set(se.x+re*2.2,.068,se.z-jt*2.2),x.rotation.set(0,0,0),x.updateMatrix(),ne.setMatrixAt(D,x.matrix)}this.worldGroup.add(ut,Et,_t,ne)}}_createGlowTexture(){const t=Je(64,64),e=t.getContext("2d"),n=e.createRadialGradient(32,32,2,32,32,30);return n.addColorStop(0,"rgba(255, 224, 150, 0.92)"),n.addColorStop(.5,"rgba(255, 198, 102, 0.35)"),n.addColorStop(1,"rgba(255, 190, 90, 0.0)"),e.fillStyle=n,e.fillRect(0,0,64,64),new me(t)}_buildTrafficLight(t){const e=this._trackDisposable(new st({color:"#33373d",roughness:.45,metalness:.6})),n=this._trackDisposable(new st({color:"#1b1d21",roughness:.6})),s=[{ox:8.8,oz:8.8,axis:"EW"},{ox:-8.8,oz:-8.8,axis:"EW"},{ox:-8.8,oz:8.8,axis:"NS"},{ox:8.8,oz:-8.8,axis:"NS"}],r={EW:{r:[],a:[],g:[]},NS:{r:[],a:[],g:[]}},a=this._trackDisposable(new Re(.11,.14,5.2,7)),o=this._trackDisposable(new rt(.45,1.15,.36)),l=this._trackDisposable(new qn(.12,8,8));for(const c of s){const h=this._trackDisposable(new st({color:"#450a0a",emissive:"#ef4444",emissiveIntensity:0})),d=this._trackDisposable(new st({color:"#422006",emissive:"#f59e0b",emissiveIntensity:0})),u=this._trackDisposable(new st({color:"#052e16",emissive:"#22c55e",emissiveIntensity:0}));r[c.axis].r.push(h),r[c.axis].a.push(d),r[c.axis].g.push(u);const f=new Ae;f.position.set(t.x+c.ox,.15,t.z+c.oz);const g=new B(a,e);g.position.y=2.6;const y=new B(o,n);y.position.set(0,4.7,0);const m=new B(l,h);m.position.set(0,5.04,.16);const p=new B(l,d);p.position.set(0,4.7,.16);const b=new B(l,u);b.position.set(0,4.36,.16);const _=new B(l,h);_.position.set(0,5.04,-.16);const v=new B(l,d);v.position.set(0,4.7,-.16);const S=new B(l,u);S.position.set(0,4.36,-.16),c.axis==="EW"&&(y.rotation.y=Math.PI/2,m.position.set(.16,5.04,0),_.position.set(-.16,5.04,0),p.position.set(.16,4.7,0),v.position.set(-.16,4.7,0),b.position.set(.16,4.36,0),S.position.set(-.16,4.36,0)),f.add(g,y,m,p,b,_,v,S),this.worldGroup.add(f)}this.trafficLights.push({id:t.id,x:t.x,z:t.z,cycleSec:t.cycleSec||30,stateEW:"green",stateNS:"red",lamps:r})}setNightMode(t){this._nightMode=!!t;for(const e of this.buildingMaterials)e.emissiveIntensity=this._nightMode?1.15:0;for(const e of this.clockMaterials)e.emissiveIntensity=this._nightMode?1.15:.08;for(const e of this.streetLampBulbs)e.emissiveIntensity=this._nightMode?2.4:0;for(const e of this.streetLampGlows)e.opacity=this._nightMode?.36:0}setHelperArrowsVisible(t){this.showHelperArrows=!!t,this.helperArrowsGroup.visible=this.showHelperArrows}setRoute(t,e=this.currentYear,n=this.currentMonth){this.currentRouteId=t,this._clearHelperArrows();const s=In(this.currentMapId,t,e,n);if(!s||!s.waypoints||s.waypoints.length<2)return;const r=new ti({color:"#ffdd00",side:Pn,transparent:!0,opacity:.9}),a=new tf;a.moveTo(0,1.35),a.lineTo(1.25,-.55),a.lineTo(.55,-.55),a.lineTo(.55,-1.25),a.lineTo(-.55,-1.25),a.lineTo(-.55,-.55),a.lineTo(-1.25,-.55),a.closePath();const o=new th(a);o.rotateX(Math.PI/2);const l=s.waypoints;for(let c=0;c<l.length-1;c++){const h=l[c],d=l[c+1],u=d[0]-h[0],f=d[1]-h[1],g=Math.hypot(u,f);if(g<6)continue;const y=u/g,m=f/g,p=Math.atan2(y,m),_=Math.max(1,Math.floor(g/38));for(let v=0;v<_;v++){const S=(v+.5)/_,w=new B(o.clone(),r.clone());w.position.set(h[0]+u*S,4.45,h[1]+f*S),w.rotation.y=p,this.helperArrowsGroup.add(w)}}o.dispose(),r.dispose(),this.helperArrowsGroup.visible=this.showHelperArrows}updateWater(t=0){for(let e=0;e<this._waterTextures.length;e++){const n=this._waterTextures[e],s=e%2===0?1:-.7;n.offset.x=t*.018*s%1,n.offset.y=t*.032%1}}updateTrafficLights(t=0){this.updateWater(t);for(const e of this.trafficLights){const n=e.cycleSec,s=(t%n+n)%n,r=n*.5,a=r-3.8,o=2.4;s<a?(e.stateEW="green",e.stateNS="red"):s<a+o?(e.stateEW="amber",e.stateNS="red"):s<r?(e.stateEW="red",e.stateNS="red"):s<r+a?(e.stateEW="red",e.stateNS="green"):s<r+a+o?(e.stateEW="red",e.stateNS="amber"):(e.stateEW="red",e.stateNS="red");const l=(c,h)=>{for(const d of c.r)d.emissiveIntensity=h==="red"?2.4:0;for(const d of c.a)d.emissiveIntensity=h==="amber"?2.4:0;for(const d of c.g)d.emissiveIntensity=h==="green"?2.4:0};l(e.lamps.EW,e.stateEW),l(e.lamps.NS,e.stateNS)}if(this.helperArrowsGroup.visible){const e=Math.sin(t*2.8)*.28;for(const n of this.helperArrowsGroup.children)n.position.y=4.45+e}if(this._railLamps.length>0){const e=Math.sin(t*4.5)>0?1:.15;for(const n of this._railLamps)n.emissiveIntensity=e*.45}}getTrafficLightState(t,e=1,n=0){const s=this.trafficLights.find(r=>r.id===t);return s?Math.abs(e)>=Math.abs(n)?s.stateEW:s.stateNS:"green"}checkRedLightViolation(t,e,n,s,r,a){const o=performance.now();for(const l of this.trafficLights){const c=Math.hypot(t-l.x,e-l.z),h=Math.hypot(n-l.x,s-l.z);if(c>=11.5&&h<11.5){const d=this._redLightCooldown.get(l.id)||0;if(o-d<8e3)continue;if((Math.abs(r)>=Math.abs(a)?l.stateEW:l.stateNS)==="red")return this._redLightCooldown.set(l.id,o),{violated:!0,intersectionId:l.id}}}return{violated:!1,intersectionId:null}}getStopVisuals(){return this.stopVisuals}getTrafficLights(){return this.trafficLights}dispose(){this._clearWorld(),this._hSignTex.dispose(),this._uSignTex.dispose(),this._clockTex.dispose(),this._asphaltPBR.map.dispose(),this._asphaltPBR.bumpMap.dispose(),this._asphaltPBR.roughnessMap.dispose(),this._cobblePBR.map.dispose(),this._cobblePBR.bumpMap.dispose(),this._cobblePBR.roughnessMap.dispose(),this._sidewalkPBR.map.dispose(),this._sidewalkPBR.bumpMap.dispose(),this._brickRedPBR.map.dispose(),this._brickRedPBR.bumpMap.dispose(),this._brickLightPBR.map.dispose(),this._brickLightPBR.bumpMap.dispose(),this._barkTex.dispose(),this._fenceTex.dispose(),this._wallTex.dispose(),this._wallBreachTex.dispose(),this._waterPBR.map.dispose(),this._waterPBR.bumpMap.dispose(),this.scene.remove(this.worldGroup),this.scene.remove(this.helperArrowsGroup)}}const Ib=128;function Ac(i,t,e,n,s,r,a="front"){i.fillStyle="#0d100d",i.fillRect(0,0,t,e),i.strokeStyle="#262b26",i.lineWidth=4,i.strokeRect(2,2,t-4,e-4),i.fillStyle="rgba(72, 80, 62, 0.28)";const o=a==="interior"?6:8;for(let h=o;h<t-4;h+=o)for(let d=o;d<e-4;d+=o)i.fillRect(h,d,2,2);const l="#ffc942",c="#ebb12c";if(i.textBaseline="middle",i.save(),i.shadowColor="rgba(255, 200, 56, 0.62)",i.shadowBlur=a==="interior"?4:9,a==="rear")i.fillStyle=l,i.font='bold 78px "Courier New", monospace',i.textAlign="center",i.fillText(String(n||"---"),t/2,e/2+2);else if(a==="interior")i.fillStyle="#ff6f3c",i.font='bold 26px "Courier New", monospace',i.textAlign="left",i.fillText("Nächster Halt:",18,e*.3),i.fillStyle=l,i.font='bold 34px "Courier New", monospace',i.fillText(String(s||"Dienstfahrt").slice(0,26),18,e*.68);else{const h=Math.round(t*.24);i.fillStyle="rgba(255, 201, 66, 0.14)",i.fillRect(8,10,h,e-20),i.strokeStyle="rgba(255, 201, 66, 0.38)",i.lineWidth=2,i.strokeRect(8,10,h,e-20),i.fillStyle=l,i.textAlign="center";const d=String(n||"---");i.font=d.length>3?'bold 48px "Courier New", monospace':'bold 66px "Courier New", monospace',i.fillText(d,8+h/2,e/2+2),i.textAlign="left";const u=h+24,f=t-u-14;r?(i.fillStyle=l,i.font='bold 41px "Courier New", monospace',i.fillText(String(s||"Dienstfahrt"),u,e*.36,f),i.fillStyle=c,i.font='bold 23px "Courier New", monospace',i.fillText(String(r),u,e*.74,f)):(i.fillStyle=l,i.font='bold 48px "Courier New", monospace',i.fillText(String(s||"Dienstfahrt"),u,e/2+2,f))}i.restore(),i.fillStyle="rgba(8, 10, 8, 0.34)";for(let h=0;h<e;h+=4)i.fillRect(0,h,t,1)}function gf(i,t,e,n,s,r,a,o,l,c,h="front"){const d=(u,f,g,y)=>{i.save(),i.translate(0,u),i.fillStyle="#f2ecda",i.fillRect(0,0,t,e),i.fillStyle="rgba(82, 68, 44, 0.055)";for(let p=0;p<e;p+=3)i.fillRect(0,p,t,1);const m=i.createLinearGradient(0,0,0,e);if(m.addColorStop(0,"rgba(26,22,15,0.36)"),m.addColorStop(.14,"rgba(26,22,15,0.0)"),m.addColorStop(.86,"rgba(26,22,15,0.0)"),m.addColorStop(1,"rgba(26,22,15,0.36)"),i.fillStyle=m,i.fillRect(0,0,t,e),i.textBaseline="middle",h==="rear")i.fillStyle="#141412",i.font='bold 82px "Arial Narrow", "Impact", sans-serif',i.textAlign="center",i.fillText(String(f||""),t/2,e/2+2);else{const p=Math.round(t*.23);i.fillStyle="#191815",i.fillRect(10,12,p,e-24),i.fillStyle="#f4edd8",i.textAlign="center";const b=String(f||"");i.font=b.length>3?'bold 48px "Arial Narrow", sans-serif':'bold 68px "Arial Narrow", sans-serif',i.fillText(b,10+p/2,e/2+2);const _=p+24,v=t-_-16;i.textAlign="left",i.fillStyle="#141412",y?(i.font='bold 44px "Arial Narrow", "Helvetica Neue", sans-serif',i.fillText(String(g||"Betriebsfahrt"),_,e*.37,v),i.font='600 24px "Arial Narrow", "Helvetica Neue", sans-serif',i.fillStyle="#2d2922",i.fillText(String(y),_,e*.75,v)):(i.font='bold 50px "Arial Narrow", "Helvetica Neue", sans-serif',i.fillText(String(g||"Betriebsfahrt"),_,e/2+2,v))}i.fillStyle="#221f19",i.fillRect(0,e-3,t,3),i.restore()};i.clearRect(0,0,t,e),c<.999?(d(-c*e,a,o,l),d((1-c)*e,n,s,r)):d(0,n,s,r)}function qa(i="front",t="5",e="Nervenklinik",n=""){const s=i.startsWith("rollband"),r=i.replace("rollband-","");let a=512,o=Ib;r==="rear"?(a=192,o=128):r==="interior"?(a=512,o=96):r==="side"&&(a=448,o=112);const l=document.createElement("canvas");l.width=a,l.height=o;const c=l.getContext("2d");s?gf(c,a,o,t,e,n,t,e,n,1,r):Ac(c,a,o,t,e,n,r);const h=new me(l);return h.colorSpace=Xe,h.minFilter=On,h.magFilter=On,h.needsUpdate=!0,h.userData={canvas:l,ctx:c,type:i,baseMode:r,isRollband:s,w:a,h:o},h}function Nb(){const i=document.createElement("canvas");i.width=512,i.height=96;const t=i.getContext("2d"),e=t.createLinearGradient(0,0,0,96);e.addColorStop(0,"#1e2126"),e.addColorStop(.5,"#121417"),e.addColorStop(1,"#262a30"),t.fillStyle=e,t.fillRect(0,0,512,96);const n=t.createLinearGradient(0,0,0,14);n.addColorStop(0,"#f4f7fa"),n.addColorStop(.5,"#a8b0b8"),n.addColorStop(1,"#585e66"),t.fillStyle=n,t.fillRect(0,0,512,10),t.fillRect(0,86,512,10),t.fillStyle="#eef2f6",t.font='bold 62px "Arial Black", "Helvetica Neue", sans-serif',t.textAlign="center",t.textBaseline="middle",t.shadowColor="rgba(255,255,255,0.22)",t.shadowBlur=4,t.fillText("M  A  N",228,50),t.save(),t.translate(415,48),t.strokeStyle="#dde3e8",t.lineWidth=3,t.beginPath(),t.moveTo(-26,-18),t.lineTo(26,-18),t.lineTo(22,14),t.lineTo(0,26),t.lineTo(-22,14),t.closePath(),t.stroke(),t.fillStyle="#e5ebf0",t.beginPath(),t.arc(0,-4,9,0,Math.PI*2),t.fill(),t.fillRect(-12,4,24,6),t.restore();const s=new me(i);return s.colorSpace=Xe,s}function Jd(i,t){const e=document.createElement("canvas");e.width=256,e.height=96;const n=e.getContext("2d");n.clearRect(0,0,256,96),n.fillStyle=i.stripe||"#2b2822",n.fillRect(6,10,134,76),n.strokeStyle="rgba(255,255,255,0.25)",n.lineWidth=2,n.strokeRect(8,12,130,72),n.fillStyle="#faf6ea",n.font='bold 46px "Arial Black", sans-serif',n.textAlign="center",n.textBaseline="middle",n.fillText(i.logoText||"BVG",73,50),n.fillStyle="rgba(18, 18, 16, 0.90)",n.fillRect(148,20,102,56),n.strokeStyle="rgba(242, 232, 198, 0.45)",n.lineWidth=2,n.strokeRect(150,22,98,52),n.fillStyle="#f5eccb",n.font='bold 29px "Courier New", monospace';const s=t.id==="ng272"?"2588":t.id==="nl202"?"2104":t.id==="sd202"?"4292":"3485";n.fillText(s,199,50);const r=new me(e);return r.colorSpace=Xe,r}function Bb(i){const t=document.createElement("canvas");t.width=288,t.height=68;const e=t.getContext("2d");e.fillStyle="#f3f3ee",e.fillRect(0,0,288,68),e.strokeStyle="#181816",e.lineWidth=5,e.strokeRect(2.5,2.5,283,63),e.fillStyle="#181816",e.font='bold 44px "Arial Narrow", "Impact", sans-serif',e.textAlign="center",e.textBaseline="middle",e.fillText(i,148,36),e.fillStyle="#c83a2b",e.beginPath(),e.arc(92,20,6.5,0,Math.PI*2),e.fill(),e.fillStyle="#2c5ca8",e.beginPath(),e.arc(92,48,6.5,0,Math.PI*2),e.fill();const n=new me(t);return n.colorSpace=Xe,n}function Ob(){const i=document.createElement("canvas");i.width=128,i.height=256;const t=i.getContext("2d");t.fillStyle="#1b1c1f",t.fillRect(0,0,128,256),t.fillStyle="#0d0e10",[26,52,76,102].forEach(n=>t.fillRect(n-3,0,6,256)),t.fillStyle="#101114";for(let n=0;n<256;n+=16)t.fillRect(0,n,128,4),t.fillStyle="#27292e",t.fillRect(4,n+6,18,6),t.fillRect(106,n+6,18,6),t.fillStyle="#101114";const e=new me(i);return e.wrapS=fi,e.wrapT=fi,e.repeat.set(1,3),e}function jd(i){const t=document.createElement("canvas");t.width=128,t.height=128;const e=t.getContext("2d");if(e.fillStyle=i.seatColor||"#6f4e37",e.fillRect(0,0,128,128),i.seatPattern==="blue-grid"){e.strokeStyle="rgba(220, 235, 255, 0.28)",e.lineWidth=2;for(let s=0;s<128;s+=16)e.beginPath(),e.moveTo(s,0),e.lineTo(s,128),e.stroke(),e.beginPath(),e.moveTo(0,s),e.lineTo(128,s),e.stroke();e.fillStyle="rgba(242, 194, 0, 0.28)";for(let s=4;s<128;s+=32)for(let r=4;r<128;r+=32)e.fillRect(s,r,8,8)}else if(i.seatPattern==="istanbul-blue"){e.fillStyle="rgba(255, 210, 100, 0.24)";for(let s=0;s<128;s+=24)for(let r=0;r<128;r+=24)e.fillRect(s+4,r+4,10,10)}else{e.fillStyle="rgba(255, 240, 210, 0.09)";for(let s=0;s<128;s+=8)e.fillRect(0,s,128,2);e.fillStyle="rgba(0, 0, 0, 0.16)";for(let s=0;s<128;s+=12)e.fillRect(s,0,2,128)}const n=new me(t);return n.colorSpace=Xe,n.wrapS=fi,n.wrapT=fi,n}function Fb(i){const t=document.createElement("canvas");t.width=1024,t.height=320;const e=t.getContext("2d");_f(e,1024,320,{speedKmh:0,rpm:600,airBar:8.2,fuelPct:80,engineTempC:72},i,!1);const n=new me(t);return n.colorSpace=Xe,n.userData={canvas:t,ctx:e,isVintage:i},n}function _f(i,t,e,n,s,r){const a=Math.abs(n.speedKmh||0),o=n.rpm||0,l=n.airBar!==void 0?n.airBar:8.2,c=n.fuelPct!==void 0?n.fuelPct:80,h=n.engineTempC!==void 0?n.engineTempC:75,d=n.odometerKm||148320.4;i.fillStyle=s?"#1c1813":"#161a1f",i.fillRect(0,0,t,e),i.fillStyle=s?"#332b22":"#282f38",i.fillRect(0,0,t,10),i.fillStyle="#0c0e11",i.fillRect(0,e-10,t,10);const u=r?"#5aff8f":"#e7e3d6",f=r?"#4dff88":"#e9e4d7",g=r?"#ff7048":"#ff4d2e",y=(p,b,_,v,S,w,E,k,x,M=null,P=10)=>{i.beginPath(),i.arc(p,b,_+9,0,Math.PI*2),i.fillStyle="#0a0c0e",i.fill(),i.beginPath(),i.arc(p,b,_+4,0,Math.PI*2),i.strokeStyle=s?"#7c705c":"#505863",i.lineWidth=6,i.stroke(),i.beginPath(),i.arc(p,b,_,0,Math.PI*2),i.fillStyle=r?"#0c1a12":"#111418",i.fill();const R=Math.PI*.74,U=Math.PI*2.26-R;if(M){const X=R+(M[0]-S)/(w-S)*U,W=R+(M[1]-S)/(w-S)*U;i.beginPath(),i.arc(p,b,_-12,X,W),i.strokeStyle=r?"#26f06e":"#26a653",i.lineWidth=8,i.stroke()}for(let X=0;X<=P*2;X++){const W=X/(P*2),it=R+W*U,bt=S+W*(w-S),Z=X%2===0,pt=bt>=x;i.strokeStyle=pt?"#ff4433":f,i.lineWidth=Z?4:2,i.beginPath(),i.moveTo(p+Math.cos(it)*(_-(Z?22:13)),b+Math.sin(it)*(_-(Z?22:13))),i.lineTo(p+Math.cos(it)*(_-5),b+Math.sin(it)*(_-5)),i.stroke()}if(_>=90){i.fillStyle=u,i.font='bold 17px "Arial Narrow", sans-serif',i.textAlign="center",i.textBaseline="middle";const X=5;for(let W=0;W<=X;W++){const it=W/X,bt=R+it*U,Z=Math.round(S+it*(w-S)),pt=p+Math.cos(bt)*(_-38),Ot=b+Math.sin(bt)*(_-38);i.fillText(w>500?String(Z/100):String(Z),pt,Ot)}}i.fillStyle=u,i.font='bold 18px "Segoe UI", sans-serif',i.textAlign="center",i.fillText(E,p,b+_*.44),i.fillStyle=r?"#9effb8":"#f2c14e",i.font="bold 15px monospace",i.fillText(k,p,b-_*.28),E==="km/h"&&(i.fillStyle="#070908",i.fillRect(p-44,b+16,88,22),i.strokeStyle="#3c4240",i.lineWidth=2,i.strokeRect(p-44,b+16,88,22),i.fillStyle=r?"#66ff9e":"#e5e0d4",i.font='bold 14px "Courier New", monospace',i.fillText(String(Math.floor(d)).padStart(6,"0"),p,b+28));const q=Math.max(0,Math.min(1,(v-S)/(w-S||1))),V=R+q*U;i.save(),r&&(i.shadowColor="#ff6a33",i.shadowBlur=10),i.strokeStyle=g,i.lineWidth=5,i.lineCap="round",i.beginPath(),i.moveTo(p-Math.cos(V)*16,b-Math.sin(V)*16),i.lineTo(p+Math.cos(V)*(_-14),b+Math.sin(V)*(_-14)),i.stroke(),i.restore(),i.beginPath(),i.arc(p,b,11,0,Math.PI*2),i.fillStyle="#202428",i.fill(),i.beginPath(),i.arc(p,b,5,0,Math.PI*2),i.fillStyle="#d4d8dc",i.fill()};y(175,162,116,a,0,100,"km/h","VDO",80,null,10),y(430,162,104,o,0,2600,"RPM","×100",2200,[1e3,1750],10),y(660,152,82,l,0,10,"BAR","AIR",9.2,[6.5,9],5),y(828,104,62,h,40,120,"°C","TEMP",102,null,4),y(936,206,62,c,0,100,"FUEL","%",105,null,4);const m=[{x:560,label:"P",on:!!n.parkingBrake,col:"#ff3b30"},{x:616,label:"H",on:!!n.busStopBrake,col:"#ff9500"},{x:672,label:"HI",on:!!n.highBeamOn,col:"#3b82f6"},{x:728,label:"EB",on:!!n.engineBrakeOn,col:"#f59e0b"},{x:784,label:"CC",on:!!n.cruiseControlOn,col:"#22c55e"},{x:840,label:"B!",on:!!n.beaconOn,col:"#ff9f1a"}];for(const p of m)i.fillStyle=p.on?p.col:"#1d2124",i.fillRect(p.x-20,268,40,28),i.strokeStyle="#383e45",i.lineWidth=2,i.strokeRect(p.x-20,268,40,28),i.fillStyle=p.on?"#111":"#4a525a",i.font="bold 16px sans-serif",i.textAlign="center",i.textBaseline="middle",i.fillText(p.label,p.x,283)}function Ub(i="005",t="01",e="U Ruhleben"){const n=document.createElement("canvas");n.width=256,n.height=96;const s=n.getContext("2d");vf(s,256,96,i,t,!0);const r=new me(n);return r.colorSpace=Xe,r.userData={canvas:n,ctx:s},r}function vf(i,t,e,n,s,r=!0){i.fillStyle=r?"#485219":"#181a14",i.fillRect(0,0,t,e),i.strokeStyle="#1f2410",i.lineWidth=4,i.strokeRect(2,2,t-4,e-4),r&&(i.fillStyle="#cbe854",i.font='bold 24px "Courier New", monospace',i.textAlign="left",i.textBaseline="middle",i.fillText(String(n||"").slice(0,16),12,32),i.font='bold 20px "Courier New", monospace',i.fillText(String(s||"").slice(0,18),12,66))}function zb(i){const t=document.createElement("canvas");t.width=384,t.height=80;const e=t.getContext("2d");e.clearRect(0,0,384,80),e.fillStyle="rgba(18, 22, 28, 0.85)",e.beginPath(),e.roundRect(8,8,368,64,16),e.fill(),e.strokeStyle="#e5bc4e",e.lineWidth=3,e.stroke(),e.fillStyle="#f8f4e8",e.font='bold 28px "Segoe UI", sans-serif',e.textAlign="center",e.textBaseline="middle",e.fillText(String(i||"Driver").slice(0,22),192,42);const n=new me(t);return n.colorSpace=Xe,n}function Qd(i){const t=document.createElement("canvas");t.width=256,t.height=64;const e=t.getContext("2d");e.fillStyle=i?"#e02820":"#3a1412",e.fillRect(0,0,256,64),e.strokeStyle=i?"#ff9485":"#2a0d0b",e.lineWidth=4,e.strokeRect(2,2,252,60),e.fillStyle=i?"#fff8f2":"#6c403c",e.font='bold 34px "Arial Narrow", sans-serif',e.textAlign="center",e.textBaseline="middle",e.fillText("WAGEN HÄLT",128,34);const n=new me(t);return n.colorSpace=Xe,n}function sh(i,t,e={}){const n=[],s=F=>(n.push(F),F),r=F=>s(F),a=F=>s(F),o=F=>s(F),l=!!i.articulated,c=!!i.doubleDecker,h=i.displayType==="rollband",d=i.cockpitStyle==="vintage85",u=i.width||2.5,f=i.height||3.05,g=u/2,y=.08,m=i.floorHeight||.34,p=i.wheelRadius||.5,b=p*.62,_=m+(c?.92:.98),v=c?2.18:f-.14,S=c?2.26:0,w=c?S+.72:0,E=f,k=-1,x=i.frontLength/2,M=l?i.hitchOffset+.06:-i.frontLength/2,P=x-M,R=new Tt(t.primary),I=new Tt(t.secondary||t.primary),U=new Tt(t.skirt||"#2d2b26"),q=new Tt(t.roof||"#e7dfc7"),V=new Tt("#4d4030"),X=a(new Mn({color:R.clone(),roughness:.3,metalness:.14,clearcoat:.65,clearcoatRoughness:.18,envMapIntensity:1.1})),W=a(new Mn({color:I.clone(),roughness:.32,metalness:.12,clearcoat:.65,clearcoatRoughness:.18,envMapIntensity:1.1})),it=a(new Mn({color:new Tt(t.stripe||"#3b3528"),roughness:.38,metalness:.16,clearcoat:.55,clearcoatRoughness:.22,envMapIntensity:1.05})),bt=a(new Mn({color:q.clone(),roughness:.42,metalness:.08,clearcoat:.45,clearcoatRoughness:.26,envMapIntensity:1.05})),Z=a(new Mn({color:new Tt(t.bumper||"#202327"),roughness:.55,metalness:.22,clearcoat:.3,clearcoatRoughness:.35,envMapIntensity:1})),pt=a(new Mn({color:U.clone(),roughness:.48,metalness:.18,clearcoat:.38,clearcoatRoughness:.3,envMapIntensity:1.05})),Ot=a(new st({color:new Tt(t.interiorWall||"#d6cdb4"),roughness:.78,metalness:.05})),K=a(new st({color:3487804,roughness:.88,metalness:.05})),Q=a(new st({color:1842722,roughness:.68,metalness:.22})),ht=a(new st({color:1316119,roughness:.94,metalness:.02})),et=a(new st({color:1974308,roughness:.88,metalness:.08})),It=a(new st({color:1184534,roughness:.96,metalness:.02})),mt=o(Ob()),ut=a(new st({color:1645085,map:mt,roughness:.92,metalness:.04})),Et=a(new st({color:15133680,roughness:.16,metalness:.94,envMapIntensity:1.25})),_t=a(new st({color:12765648,roughness:.26,metalness:.78})),ne=a(new st({color:11910340,roughness:.28,metalness:.82})),D=a(new st({color:15448350,roughness:.34,metalness:.38})),se=a(new Mn({color:2505287,transparent:!0,opacity:.32,roughness:.05,metalness:.24,reflectivity:.92,clearcoat:1,clearcoatRoughness:.05,envMapIntensity:1.3,depthWrite:!1,side:Pn})),re=a(new Mn({color:1450538,transparent:!0,opacity:.62,roughness:.06,metalness:.28,clearcoat:.95,clearcoatRoughness:.06,envMapIntensity:1.2,depthWrite:!1})),jt=a(new st({color:14872052,roughness:.04,metalness:.98})),Nt=a(new st({color:d?2695707:2106410,roughness:.66,metalness:.14})),Wt=o(Nb()),Bt=a(new st({map:Wt,roughness:.28,metalness:.55}));let C=o(jd(t));const T=a(new st({map:C,roughness:.88,metalness:.04})),$=a(new st({color:2632238,roughness:.52,metalness:.48}));let nt=o(Jd(t,i));const dt=a(new st({map:nt,transparent:!0,roughness:.35})),at=i.id==="ng272"?"B-V 2588":i.id==="nl202"?"B-V 2104":i.id==="sd202"?"B-V 4292":"B-V 3485",kt=o(Bb(at)),vt=a(new st({map:kt,roughness:.45})),yt=a(new st({color:15460054,emissive:16773576,emissiveIntensity:.14,roughness:.1,metalness:.12})),Ht=a(new st({color:16051408,emissive:16770208,emissiveIntensity:.08,roughness:.18})),lt=a(new st({color:7017492,emissive:16720408,emissiveIntensity:.08,roughness:.22})),xt=a(new st({color:7803410,emissive:16719378,emissiveIntensity:.08,roughness:.2})),At=a(new st({color:12501186,emissive:16054015,emissiveIntensity:0,roughness:.24})),Dt=a(new st({color:9064716,emissive:16751124,emissiveIntensity:0,roughness:.22})),St=a(new st({color:9064716,emissive:16751124,emissiveIntensity:0,roughness:.22})),zt=a(new st({color:10048768,emissive:16751896,emissiveIntensity:.08,roughness:.2})),qt=a(new st({color:7803153,emissive:16720408,emissiveIntensity:.08,roughness:.2})),de=a(new Mn({color:16750608,emissive:16743168,emissiveIntensity:.12,transparent:!0,opacity:.78,roughness:.08,metalness:.05,clearcoat:1,clearcoatRoughness:.05})),N=a(new st({color:16773312,emissive:16759603,emissiveIntensity:0,roughness:.15,metalness:.85})),Mt=o(Qd(!1)),j=o(Qd(!0)),ct=a(new st({map:Mt,emissive:16726824,emissiveMap:j,emissiveIntensity:0,roughness:.35})),wt=new Ae;wt.name=`bus_${i.id}`;const H=new Ae;H.name="frontGroup",wt.add(H);const ie=new Ae;ie.name="beacons";const We=[],rn=[],Ce=[],Tn=[],zn=[],Cr=[],kr=[],Jn=[],Hi=[],cs=[],wi=[],hs=[],ds=[],us=[],Is=[];function tt(F,ft,Gt,Zt,te,ge,xe,Kt,Ie=!0,ae=!0){const Se=r(new rt(ft,Gt,Zt)),oe=new B(Se,Kt);return oe.position.set(te,ge,xe),oe.castShadow=Ie,oe.receiveShadow=ae,F.add(oe),oe}function ri(F,ft,Gt=ft){return F.userData={...F.userData,action:ft,label:Gt},hs.push(F),F}function fs(F,ft,Gt,Zt){const te=new Ae;te.position.set(ft,Gt,Zt);const ge=r(new Re(.115,.135,.05,16)),xe=new B(ge,ht);xe.position.y=.025,te.add(xe);const Kt=new Ae;Kt.position.y=.105;const Ie=new B(r(new rt(.03,.095,.12)),N);Ie.position.z=.035;const ae=new B(r(new qn(.035,10,8)),N);Kt.add(Ie,ae),te.add(Kt),We.push(Kt);const Se=r(new Re(.088,.106,.14,18)),oe=new B(Se,de);oe.position.y=.115,te.add(oe);const Pe=r(new qn(.088,16,10,0,Math.PI*2,0,Math.PI/2)),Te=new B(Pe,de);Te.position.y=.185,te.add(Te);const an=a(new ti({color:16754204,transparent:!0,opacity:0,depthWrite:!1,blending:ia})),Ge=new B(r(new qn(.28,12,10)),an);Ge.position.y=.14,te.add(Ge),Ce.push(Ge);const le=new $r(16751124,0,12,1.8);return le.position.set(0,.32,0),te.add(le),rn.push(le),F.add(te),te}function ua(F,ft,Gt){const Zt=ft.width||1.24,te=c?v-m-.14:f-m-.42,ge=k*(g-.05),xe=ft.z,Kt=Zt*.48,Ie=new Ae;Ie.position.set(ge,m,xe),F.add(Ie),tt(Ie,.36,.04,Zt,.16,-.02,0,Q,!1,!0),tt(Ie,.05,.03,Zt,-.01,-.01,0,_t,!1,!1);const ae=new Ae;ae.position.set(.02,0,Zt/2-.02);const Se=new Ae;Se.position.set(.02,0,-Zt/2+.02),Ie.add(ae,Se);const oe=(Pe,Te)=>{const an=-Te*(Kt/2),Ge=te*.4,le=tt(Pe,.045,Ge,Kt,0,Ge/2+.02,an,X,!0,!0);tt(Pe,.052,te,.035,0,te/2+.02,-Te*(Kt-.018),ht,!1,!1);const on=te*.56,Ze=tt(Pe,.024,on-.06,Kt-.09,0,Ge+on/2+.02,an,se,!1,!1);tt(Pe,.048,.08,Kt,0,te-.01,an,ht,!1,!1),tt(Pe,.048,on,.035,0,Ge+on/2+.02,-Te*.02,ht,!1,!1),tt(Pe,.025,te*.65,.025,.045,te*.48,an,D,!1,!1),ri(le,`door${ft.id}`,ft.label),ri(Ze,`door${ft.id}`,ft.label)};oe(ae,1),oe(Se,-1),Tn.push({id:ft.id,body:Gt,z:xe,worldSide:k,pivotL:ae,pivotR:Se,openAmount:0})}function Vi(F,ft,Gt,Zt,te,ge,xe=[],Kt=!1){const Ie=ft===k&&!Kt,ae=ft*(g-y/2),Se=ft*(g+.004),oe=Kt?w:_,Pe=ge-oe-.16,Te=Ie?xe.filter(le=>le.z<=Gt&&le.z>=Zt).map(le=>({zMax:le.z+le.width/2,zMin:le.z-le.width/2,def:le})).sort((le,on)=>on.zMax-le.zMax):[],an=(le,on)=>{const Ze=le-on;if(Ze<.08)return;const Oe=(le+on)/2;if(Kt){const Ee=oe-S;tt(F,y,Ee,Ze,ae,S+Ee/2,Oe,W),tt(F,y+.014,.07,Ze,ae,S+.05,Oe,it,!1,!1)}else{const Ee=m-b+.14;tt(F,y,Ee,Ze,ae,b+Ee/2,Oe,pt),tt(F,.025,.045,Ze,Se,b+Ee-.03,Oe,ht,!1,!1);const Vn=oe-(b+Ee);tt(F,y,Math.max(.05,Vn),Ze,ae,b+Ee+Vn/2,Oe,X),tt(F,y+.016,.095,Ze,ae,oe-.11,Oe,it,!1,!1),tt(F,.02,oe-m,Ze-.02,ae-ft*(y/2+.01),m+(oe-m)/2,Oe,Ot,!1,!0)}tt(F,y,.18,Ze,ae,ge-.09,Oe,Kt?W:X),tt(F,.046,.048,Ze,ae+ft*.024,oe+.024,Oe,ht,!1,!1),tt(F,.046,.048,Ze,ae+ft*.024,ge-.18,Oe,ht,!1,!1);const Hn=Math.max(1,Math.round(Ze/1.65)),ce=Ze/Hn;for(let Ee=0;Ee<=Hn;Ee++){const Vn=le-Ee*ce,qi=Ee===0||Ee===Hn?.15:.1;if(tt(F,y*.94,Pe+.04,qi,ae,oe+Pe/2,Vn,ht),Ee<Hn){const Ns=Vn-ce/2;tt(F,.022,Pe-.04,ce-.08,ae,oe+Pe/2,Ns,se,!1,!1);const Bs=oe+Pe*.72;tt(F,.042,.036,ce-.06,ae+ft*.015,Bs,Ns,_t,!1,!1),tt(F,.042,Pe*.26,.028,ae+ft*.015,Bs+Pe*.13,Ns,_t,!1,!1)}}};let Ge=Gt;for(const le of Te){an(Ge,le.zMax);const on=le.zMax-le.zMin;tt(F,y,.24,on,ae,ge-.12,(le.zMax+le.zMin)/2,X),Ge=le.zMin}an(Ge,Zt)}function Pr(F,ft,Gt,Zt,te,ge,xe=[],Kt=!1){const ae=r(new rt(.42,.08,.44)),Se=r(new rt(.42,.48,.07)),oe=r(new rt(.05,.4,.05)),Pe=(Te,an,Ge=!0)=>{[0,-(Te>0?1:-1)*.44].forEach(on=>{const Ze=Te+on,Oe=new Ae;Oe.position.set(Ze,Zt,an),Ge||(Oe.rotation.y=Math.PI);const Hn=new B(ae,T);Hn.position.set(0,.42,0);const ce=new B(Se,T);ce.position.set(0,.66,-.19);const Ee=new B(oe,$);Ee.position.set(0,.2,0),Oe.add(Hn,ce,Ee),F.add(Oe),us.push({body:te,deck:ge,x:Ze,y:Zt+.42,z:an})})};for(let Te=ft;Te>=Gt;Te-=.88)Kt&&Te<2.2&&Te>-.8||Pe(g-.34,Te,!0),xe.some(le=>Math.abs(Te-le.z)<le.width*.85)?Is.push({body:te,deck:ge,x:-.25,y:Zt,z:Te}):Pe(-g+.34,Te,!0),Is.push({body:te,deck:ge,x:.08,y:Zt,z:Te})}function Wi(F,ft,Gt,Zt,te,ge=!1){const xe=new Ae;xe.position.set(ft,p,Gt),F.add(xe);const Kt=ge?.52:.3,Ie=ft>0?1:-1,ae=new Ae;xe.add(ae);const Se=r(new Re(p,p,Kt,24));Se.rotateZ(Math.PI/2);const oe=new B(Se,ut);oe.castShadow=!0,oe.receiveShadow=!0,ae.add(oe);const Pe=r(new wo(p*.78,p*.16,8,24));Pe.rotateY(Math.PI/2);const Te=new B(Pe,ht);Te.position.x=Ie*(Kt*.42),ae.add(Te);const an=r(new Re(p*.57,p*.57,Kt+.015,20));an.rotateZ(Math.PI/2),ae.add(new B(an,ne));const Ge=r(new Re(p*.42,p*.42,Kt+.025,16));Ge.rotateZ(Math.PI/2),ae.add(new B(Ge,Q));const le=r(new Re(p*.21,p*.23,Kt+.06,14));le.rotateZ(Math.PI/2),ae.add(new B(le,_t));const on=r(new Re(.022,.022,.032,6));on.rotateZ(Math.PI/2);const Ze=p*.34;for(let Hn=0;Hn<8;Hn++){const ce=Hn/8*Math.PI*2,Ee=new B(on,Et);Ee.position.set(Ie*(Kt*.5+.022),Math.cos(ce)*Ze,Math.sin(ce)*Ze),ae.add(Ee)}const Oe=Ie*(g-.025);tt(F,.14,.1,p*2.34,Oe,p*2.02,Gt,ht,!1,!1),tt(F,.13,.34,.09,Oe,p*1.84,Gt+p*1.15,ht,!1,!1),tt(F,.13,.34,.09,Oe,p*1.84,Gt-p*1.15,ht,!1,!1),tt(F,.32,.3,.035,Ie*(g-.22),.24,Gt-p*1.18,ht,!0,!1),zn.push({mesh:ae,pivot:xe,isFront:Zt,isTrailer:te})}const A=i.doorPositions.filter(F=>F.body==="front");tt(H,u-.08,.12,P,0,m-.06,(x+M)/2,K,!1,!0),tt(H,u-.06,.16,P+.04,0,E-.08,(x+M)/2,bt,!0,!0),tt(H,.05,.05,P,g-.02,E-.01,(x+M)/2,Q,!1,!1),tt(H,.05,.05,P,-g+.02,E-.01,(x+M)/2,Q,!1,!1);for(let F=0;F<2;F++){const ft=x-2.4-F*3.4;ft>M+.8&&(tt(H,.94,.085,.9,0,E+.04,ft,bt,!0,!1),tt(H,.84,.04,.8,0,E+.085,ft,Q,!1,!1))}if([1,-1].forEach(F=>{tt(H,.1,.045,.06,F*(g-.18),E+.015,x-.08,zt,!1,!1)}),tt(H,u-.45,m-b+.08,P-.5,0,b+(m-b)/2-.04,(x+M)/2,Q,!0,!1),Vi(H,1,x-.16,M,b,v+.16,A,!1),Vi(H,-1,x-.16,M,b,v+.16,A,!1),c){tt(H,u-.1,.1,P-.16,0,S-.05,(x+M)/2,K,!1,!0),Vi(H,1,x-.16,M,S,E-.1,[],!0),Vi(H,-1,x-.16,M,S,E-.1,[],!0),tt(H,u-.16,.62,.14,0,S+.34,x-.07,W),tt(H,u-.24,E-w-.26,.04,0,w+(E-w-.26)/2,x-.05,se,!1,!1),tt(H,.12,E-S,.14,g-.06,(E+S)/2,x-.07,ht),tt(H,.12,E-S,.14,-g+.06,(E+S)/2,x-.07,ht),tt(H,.06,E-w-.24,.08,0,w+(E-w-.24)/2,x-.05,ht);for(let ft=0;ft<8;ft++){const Gt=m+(ft+.5)*((S-m)/8),Zt=-.35+ft*.28;tt(H,.8,.06,.3,g-.5,Gt,Zt,Q,!1,!1)}const F=tt(H,.04,.04,2.5,g-.9,(m+S)/2+.55,.7,D,!1,!1);F.rotation.x=-.58}const z=_-b+.06;tt(H,u,z,.2,0,b+z/2,x-.1,X),tt(H,u+.015,.09,.22,0,_-.11,x-.1,it,!1,!1),tt(H,u+.08,.28,.26,0,b+.11,x+.04,Z),tt(H,.86,.1,.05,0,b+.08,x+.17,ht,!1,!1),[-.78,.78].forEach(F=>{tt(H,.16,.09,.03,F,b+.09,x+.17,Ht,!1,!1)}),tt(H,1.32,.34,.05,0,b+.45,x+.002,Q,!1,!1);for(let F=0;F<4;F++)tt(H,1.24,.024,.045,0,b+.33+F*.075,x+.018,ht,!1,!1);tt(H,1.34,.145,.036,0,b+.62,x+.022,Bt,!1,!1),tt(H,u-.18,.022,.025,0,b+.62,x+.018,Et,!1,!1);const Y=tt(H,.56,.135,.022,0,b+.14,x+.185,vt,!1,!1);Y.name="frontPlate";const J=tt(H,.64,.22,.02,0,_-.26,x+.018,dt,!1,!1);J.name="noseLogo",tt(H,.02,.22,.62,g+.012,_-.3,x-1.35,dt,!1,!1),tt(H,.02,.22,.62,-g-.012,_-.3,x-1.35,dt,!1,!1);const O=c?v-_:f-_-.48;tt(H,u-.2,O,.03,0,_+O/2,x-.08,se,!1,!1),tt(H,u-.16,.055,.08,0,_+.02,x-.06,ht,!1,!1),tt(H,u-.16,.055,.08,0,_+O-.02,x-.06,ht,!1,!1),tt(H,.14,O+.52,.16,g-.07,_+O/2+.15,x-.08,ht),tt(H,.14,O+.52,.16,-g+.07,_+O/2+.15,x-.08,ht),d&&tt(H,.07,O,.08,0,_+O/2,x-.06,ht);const gt=c?v+.02:E-.28;tt(H,u,c?.34:.42,.22,0,gt,x-.11,X),H.add(ie),fs(ie,g-.26,E+.02,x-.48),fs(ie,-g+.26,E+.02,x-.48),l||fs(ie,0,E+.02,M+.55);const Rt=o(qa(h?"rollband-front":"front","5","Nervenklinik","über U Rathaus Spandau")),Ft=o(qa(h?"rollband-side":"side","5","Nervenklinik","")),Ut=o(qa(h?"rollband-rear":"rear","5","","")),Yt=o(qa("interior","5","U Ruhleben","")),Qt=(F,ft)=>a(new st({map:F,emissive:ft?16777215:2236440,emissiveMap:F,emissiveIntensity:ft?.9:.28,roughness:.28})),$t=Qt(Rt,!h),_e=Qt(Ft,!h),ke=Qt(Ut,!h),nn=Qt(Yt,!0),Ye=tt(H,1.56,c?.26:.32,.02,0,gt,x+.015,$t,!1,!1),we=tt(H,.02,.24,1.15,-g-.012,c?v+.01:E-.3,x-2.35,_e,!1,!1),Xt=tt(H,.96,.17,.03,0,v-.14,x-.32,nn,!1,!1);Xt.rotation.y=Math.PI;const qe=new Ae;qe.name="headlights",H.add(qe),[-.86,.86].forEach(F=>{if(tt(H,d?.3:.38,.2,.04,F,b+.44,x+.005,Q,!1,!1),d){const Zt=r(new Re(.088,.088,.045,16));Zt.rotateX(Math.PI/2);const te=r(new Re(.072,.072,.052,16));te.rotateX(Math.PI/2);const ge=new B(Zt,Et);ge.position.set(F,b+.44,x+.018);const xe=new B(te,yt);xe.position.set(F,b+.44,x+.02),H.add(ge,xe)}else tt(H,.34,.16,.028,F,b+.44,x+.018,Et,!1,!1),tt(H,.14,.125,.034,F-.08,b+.44,x+.022,yt,!1,!1),tt(H,.14,.125,.034,F+.08,b+.44,x+.022,Ht,!1,!1);const ft=F>0?Dt:St,Gt=tt(H,.13,.16,.042,F+(F>0?.25:-.25),b+.44,x+.018,ft,!1,!1);F>0?Jn.push(Gt):Hi.push(Gt)}),[1,-1].forEach(F=>{const ft=tt(H,.03,.075,.13,F*(g+.01),m+.26,x-1.65,F>0?Dt:St,!1,!1);F>0?Jn.push(ft):Hi.push(ft)});const ve=new ud(16773577,0,72,Math.PI*.25,.52,1.15);ve.position.set(.84,b+.46,x+.18),ve.target.position.set(.45,0,x+25);const yn=new ud(16773577,0,72,Math.PI*.25,.52,1.15);yn.position.set(-.84,b+.46,x+.18),yn.target.position.set(-.45,0,x+25),qe.add(ve,ve.target,yn,yn.target);const pi=r(new mi(2.35,18,12,1,!0));pi.rotateX(-Math.PI/2);const bn=a(new ti({color:16774091,transparent:!0,opacity:.06,depthWrite:!1,side:Pn,blending:ia})),$i=new B(pi,bn);$i.position.set(.84,b+.34,x+9);const ze=new B(pi,bn);ze.position.set(-.84,b+.34,x+9),qe.add($i,ze),qe.visible=!1,[.52,-.52].forEach(F=>{const ft=new Ae;ft.position.set(F,_+.04,x+.03),tt(ft,.035,.72,.025,0,.36,0,Q,!1,!1),tt(ft,.02,.62,.03,0,.58,.015,ht,!1,!1),H.add(ft),cs.push(ft)}),tt(H,.24,.035,.04,g+.12,_+.52,x-.12,Q,!1,!1),tt(H,.04,.38,.12,g+.24,_+.38,x-.06,Q,!0,!1),tt(H,.02,.34,.1,g+.22,_+.38,x-.12,jt,!1,!1),tt(H,.34,.035,.04,-g-.15,_+.56,x+.2,Q,!1,!1),tt(H,.035,.035,.32,-g-.04,_+.56,x+.04,Q,!1,!1),tt(H,.05,.42,.15,-g-.3,_+.4,x+.24,Q,!0,!1),tt(H,.02,.38,.13,-g-.27,_+.4,x+.17,jt,!1,!1),tt(H,.03,.18,.03,.18,v-.16,x-.55,Q,!1,!1);const Nn=tt(H,.28,.11,.03,.18,v-.26,x-.55,jt,!1,!1);Nn.rotation.y=-.22;const Bn=tt(H,.42,.11,.04,-.32,v-.16,x-.42,ct,!1,!1);Bn.rotation.y=Math.PI;const ye=.78,fe=x-.5,sn=m+.78;tt(H,1.38,.52,.62,ye-.18,sn-.08,fe+.16,Nt,!1,!0);const jn=o(Fb(d)),dh=a(new st({map:jn,emissive:6487958,emissiveMap:jn,emissiveIntensity:.22,roughness:.3})),Gf=tt(H,.68,.21,.03,ye,sn+.2,fe-.1,dh,!1,!1);Gf.rotation.x=-.36;const Hf=tt(H,.1,.36,.1,ye,sn-.02,fe-.18,Q,!1,!1);Hf.rotation.x=.58;const Ti=new Ae;Ti.position.set(ye,sn+.16,fe-.34),Ti.rotation.x=.58,H.add(Ti),Ti.add(new B(r(new wo(.24,.025,10,28)),ht));const uh=r(new Re(.068,.072,.04,16));uh.rotateX(Math.PI/2),Ti.add(new B(uh,Q)),tt(Ti,.44,.032,.025,0,0,0,Q,!1,!1),tt(Ti,.035,.22,.025,0,-.11,0,Q,!1,!1),tt(H,.5,.42,.48,ye,m+.21,fe-.9,$,!1,!1),tt(H,.48,.09,.48,ye,m+.46,fe-.9,T,!1,!1),tt(H,.46,.58,.09,ye,m+.78,fe-1.12,T,!1,!1);const Xi=(F,ft,Gt,Zt,te,ge)=>{const xe=tt(H,.055,.045,.035,F,ft,Gt,a(new st({color:Zt,emissive:Zt,emissiveIntensity:.28,roughness:.35})),!1,!1);return ri(xe,te,ge),xe};Xi(ye+.34,sn+.14,fe-.13,14235689,"hazard","Hazard"),Xi(ye+.26,sn+.14,fe-.13,15909376,"lights","Lights"),Xi(ye+.18,sn+.14,fe-.13,2465882,"engineStart","Engine"),Xi(ye+.1,sn+.14,fe-.13,16752410,"beacon","Beacon"),Xi(ye-.26,sn+.14,fe-.13,3900150,"door0","Door 1"),Xi(ye-.34,sn+.14,fe-.13,3900150,"door1","Door 2"),l&&Xi(ye-.42,sn+.14,fe-.13,3900150,"door2","Door 3"),Xi(ye+.42,sn+.1,fe-.13,15235368,"kneel","Kneel");const Vf=tt(H,.06,.22,.08,ye+.46,sn-.1,fe-.42,a(new st({color:13380386,roughness:.4})),!1,!1);if(ri(Vf,"parkingBrake","Parking Brake"),d){const F=tt(H,.032,.52,.032,ye-.4,m+.42,fe-.48,Et,!1,!1);tt(H,.065,.065,.065,ye-.4,m+.68,fe-.48,ht,!1,!1),F.rotation.x=.08}else["#d93829","#e5e7eb","#22c55e"].forEach((F,ft)=>{tt(H,.045,.038,.045,ye+.34,sn+.04,fe-.22-ft*.06,a(new st({color:F,roughness:.4})),!1,!1)});const Dr=new Ae;Dr.position.set(ye-.46,sn+.18,fe-.2),Dr.rotation.set(-.35,.22,0),H.add(Dr);const Wf=tt(Dr,.26,.16,.09,0,0,0,Q,!1,!1);ri(Wf,"ibis","IBIS-2");const fa=o(Ub("L:005 R:01","Nervenklinik")),fh=a(new st({map:fa,emissive:12443720,emissiveMap:fa,emissiveIntensity:.55,roughness:.28})),ph=tt(Dr,.22,.085,.015,0,.025,-.048,fh,!1,!1);ri(ph,"ibis","IBIS-2");const $f=tt(H,.48,.06,.34,-.06,sn+.05,fe-.34,Q,!1,!1);ri($f,"ticket","Ticket Printer");const Xf=tt(H,.24,.1,.16,-.14,sn+.12,fe-.34,Et,!1,!1);ri(Xf,"ticket","Coin Tray");const qf=tt(H,.15,.12,.18,.06,sn+.13,fe-.36,a(new st({color:3817286,roughness:.5})),!1,!1);ri(qf,"ticket","Ticket Printer"),tt(H,.92,v-m-.4,.05,g-.48,m+(v-m-.4)/2,fe-1.38,Ot,!1,!1),[-.42,.42].forEach(F=>{tt(H,.032,.032,P-1.8,F,v-.24,(x+M)/2-.2,D,!1,!1)});for(let F=x-2;F>M+.8;F-=2.4)tt(H,.035,v-m-.16,.035,-.42,m+(v-m-.16)/2,F,D,!1,!1);A.forEach(F=>ua(H,F,"front")),Pr(H,x-2.15,M+.75,m,"front","lower",A,c),c&&Pr(H,x-1,M+.85,S,"front","upper",[],!1);const Io=new $r(16773324,0,9.5,1.5);if(Io.position.set(0,v-.22,x-2.4),H.add(Io),wi.push(Io),c){const F=new $r(16773324,0,10.5,1.5);F.position.set(0,E-.3,.4),H.add(F),wi.push(F)}else{const F=new $r(16773324,0,9.5,1.5);F.position.set(0,v-.22,-1.6),H.add(F),wi.push(F)}const No=l?2.55:i.wheelBase*.44,mh=No-i.wheelBase;Wi(H,g-.16,No,!0,!1,!1),Wi(H,-g+.16,No,!0,!1,!1),Wi(H,g-.24,mh,!1,!1,!0),Wi(H,-g+.24,mh,!1,!1,!0);let gh=null;function _h(F,ft){tt(F,u,f-b,.2,0,b+(f-b)/2,ft+.1,X),tt(F,u+.015,.09,.22,0,_-.11,ft+.1,it,!1,!1),tt(F,u+.08,.28,.24,0,b+.11,ft-.04,Z);const Gt=c?w:_,Zt=c?.9:.98;tt(F,u-.4,Zt+.04,.04,0,Gt+Zt/2+.06,ft+.015,ht,!1,!1),tt(F,u-.46,Zt-.04,.03,0,Gt+Zt/2+.06,ft+.005,re,!1,!1),c&&tt(F,u-.54,.72,.03,0,_+.42,ft+.01,re,!1,!1),tt(F,1.24,.46,.045,0,m+.38,ft-.01,Q,!1,!1);for(let Kt=0;Kt<4;Kt++)tt(F,1.14,.025,.055,0,m+.25+Kt*.085,ft-.018,ht,!1,!1);const te=new B(r(new Re(.042,.046,.32,10)),Et);te.rotation.x=Math.PI/2,te.position.set(g-.36,b+.08,ft-.12),F.add(te);const ge=r(new Re(.038,.042,1.9,10)),xe=new B(ge,_t);xe.position.set(g-.08,m+1.35,ft-.04),F.add(xe),[1,-1].forEach(Kt=>{tt(F,.1,.045,.05,Kt*(g-.18),E+.015,ft+.06,qt,!1,!1)}),tt(F,.56,.135,.022,0,b+.14,ft-.17,vt,!1,!1),tt(F,.54,.2,.02,-.78,_-.24,ft-.015,dt,!1,!1),gh=tt(F,.56,.28,.02,.72,c?E-.32:E-.28,ft-.015,ke,!1,!1),[1,-1].forEach(Kt=>{const Ie=Kt*(g-.34);tt(F,.16,.14,.04,Ie,b+.46,ft-.02,lt,!1,!1);const ae=tt(F,.18,.14,.04,Ie-Kt*.19,b+.46,ft-.02,xt,!1,!1);Cr.push(ae);const Se=tt(F,.12,.12,.04,Ie-Kt*.36,b+.46,ft-.02,At,!1,!1);kr.push(Se);const oe=tt(F,.14,.14,.04,Ie+Kt*.16,b+.46,ft-.02,Kt>0?Dt:St,!1,!1);Kt>0?Jn.push(oe):Hi.push(oe)})}let $e=null;if(l){$e=new Ae,$e.name="trailerGroup",$e.position.set(0,0,i.hitchOffset),wt.add($e);const F=i.bellowsLength||1.05,ft=-F,Gt=-(F+(i.rearLength||6.45)),Zt=ft-Gt;tt($e,u-.08,.12,Zt,0,m-.06,(ft+Gt)/2,K,!1,!0),tt($e,u-.06,.16,Zt+.04,0,E-.08,(ft+Gt)/2,bt,!0,!0),tt($e,.05,.05,Zt,g-.02,E-.01,(ft+Gt)/2,Q,!1,!1),tt($e,.05,.05,Zt,-g+.02,E-.01,(ft+Gt)/2,Q,!1,!1),tt($e,u-.45,m-b+.08,Zt-.4,0,b+(m-b)/2-.04,(ft+Gt)/2,Q,!0,!1);const te=i.doorPositions.filter(Se=>Se.body==="rear").map(Se=>({...Se,z:ft+Se.z}));Vi($e,1,ft,Gt,b,E-.16,te,!1),Vi($e,-1,ft,Gt,b,E-.16,te,!1),te.forEach(Se=>ua($e,Se,"rear")),_h($e,Gt),fs($e,g-.28,E+.02,Gt+.55),fs($e,-g+.28,E+.02,Gt+.55),tt($e,.92,.085,.88,0,E+.04,(ft+Gt)/2,bt,!0,!1),Pr($e,ft-.65,Gt+.72,m,"rear","lower",te,!1),[-.42,.42].forEach(Se=>{tt($e,.032,.032,Zt-1,Se,E-.34,(ft+Gt)/2,D,!1,!1)});const ge=new $r(16773324,0,9.5,1.5);ge.position.set(0,E-.3,(ft+Gt)/2),$e.add(ge),wi.push(ge);const xe=-(i.trailerAxleOffset||4.15);Wi($e,g-.24,xe,!1,!0,!0),Wi($e,-g+.24,xe,!1,!0,!0);const Kt=new B(r(new Re(1.1,1.1,.08,24)),Q);Kt.position.set(0,m-.02,i.hitchOffset-.48),wt.add(Kt);const Ie=9,ae=F/Ie;for(let Se=0;Se<Ie;Se++){const oe=Se%2===0,Pe=u-(oe?.05:.28),Te=E-m-(oe?.04:.24),an=r(new rt(Pe,Te,ae*.9)),Ge=new B(an,oe?et:It);if(Ge.position.set(0,m+Te/2+(oe?.02:.12),i.hitchOffset-(Se+.5)*ae),Ge.castShadow=!0,Ge.receiveShadow=!0,oe&&(Se===0||Se===Ie-1)){const le=new B(r(new rt(Pe+.02,.05,.03)),_t);le.position.y=Te/2+.01,Ge.add(le)}wt.add(Ge),ds.push(Ge)}}else _h(H,M);let Gn=null,Ei=null;function vh(F){if(!F){Gn&&(wt.remove(Gn),Gn=null),Ei&&(Ei.dispose(),Ei=null);return}Ei&&Ei.dispose(),Ei=zb(F);const ft=new $u({map:Ei,transparent:!0,depthTest:!1});Gn?(Gn.material.dispose(),Gn.material=ft):(Gn=new C0(ft),Gn.position.set(0,E+1.15,.5),Gn.scale.set(3.8,.8,1),wt.add(Gn))}e.playerName&&vh(e.playerName);const be={line:"5",destName:"Nervenklinik",destSubtitle:"über U Rathaus Spandau",nextStop:"U Ruhleben",isRollband:h,prevLine:"5",prevDest:"Nervenklinik",prevSub:"über U Rathaus Spandau",scrollProgress:1};function Bo(){const F=(ft,Gt=!1,Zt=!1)=>{const{ctx:te,w:ge,h:xe,baseMode:Kt}=ft.userData;be.isRollband?gf(te,ge,xe,be.line,Zt?"":be.destName,Gt||Zt?"":be.destSubtitle,be.prevLine,Zt?"":be.prevDest,Gt||Zt?"":be.prevSub,be.scrollProgress,Kt):Ac(te,ge,xe,be.line,Zt?"":be.destName,Gt||Zt?"":be.destSubtitle,Kt),ft.needsUpdate=!0};F(Rt,!1,!1),F(Ft,!0,!1),F(Ut,!1,!0),Ac(Yt.userData.ctx,Yt.userData.w,Yt.userData.h,be.line,be.nextStop||be.destName,"","interior"),Yt.needsUpdate=!0,vf(fa.userData.ctx,256,96,`L:${String(be.line).padEnd(4)}`,be.nextStop||be.destName,!0),fa.needsUpdate=!0}function Kf({line:F,destName:ft,destSubtitle:Gt,nextStop:Zt,isRollband:te}={}){const ge=te!==void 0?!!te:h,xe=F!==void 0&&String(F)!==be.line||ft!==void 0&&String(ft)!==be.destName;xe&&ge?(be.prevLine=be.line,be.prevDest=be.destName,be.prevSub=be.destSubtitle,be.scrollProgress=0):xe&&(be.scrollProgress=1),F!==void 0&&(be.line=String(F)),ft!==void 0&&(be.destName=String(ft)),Gt!==void 0&&(be.destSubtitle=String(Gt)),Zt!==void 0&&(be.nextStop=String(Zt)),be.isRollband=ge;const Kt=ge?.25:.9;$t.emissiveIntensity=Kt,_e.emissiveIntensity=Kt,ke.emissiveIntensity=Kt,Bo()}function Yf(F){if(!F)return;R.set(F.primary),I.set(F.secondary||F.primary),U.set(F.skirt||"#2d2b26"),q.set(F.roof||"#e7dfc7"),X.color.copy(R),W.color.copy(I),it.color.set(F.stripe||"#3b3528"),bt.color.copy(q),Z.color.set(F.bumper||"#222428"),pt.color.copy(U),Ot.color.set(F.interiorWall||"#d6cdb4");const ft=jd(F);T.map=ft,T.needsUpdate=!0,C=o(ft);const Gt=Jd(F,i);dt.map=Gt,dt.needsUpdate=!0,nt=o(Gt)}let Oo=0,yh=0,bh=0,Fo=0,xh=0,Sh=-1;function Zf(F={},ft=.016){const Gt=Math.min(Math.max(ft||.016,0),.1),Zt=F.pitch||0,te=F.roll||0,ge=(F.kneelingAmount||0)*(i.kneelingDrop||0);if(H.position.y=-ge,H.rotation.x=Zt,H.rotation.z=te+(F.kneelingAmount||0)*-.025,l&&$e){const ce=F.articulationAngleRad||0;$e.rotation.y=ce,$e.position.y=-ge*.55,$e.rotation.z=te*.72;const Ee=i.bellowsLength||1.05,Vn=ds.length;for(let qi=0;qi<Vn;qi++){const Ns=(qi+.5)/Vn,Bs=ds[qi],Uo=ce*Ns,Mh=Ee*Ns;Bs.position.z=i.hitchOffset-Math.cos(Uo)*Mh,Bs.position.x=-Math.sin(Uo)*Mh,Bs.rotation.y=Uo}}const xe=F.speedMs!==void 0?F.speedMs:(F.speedKmh||0)/3.6;xh+=xe/p*Gt;const Kt=F.steerAngleRad||0;for(const ce of zn)ce.isFront&&(ce.pivot.rotation.y=Kt),ce.mesh.rotation.x=xh;Ti.rotation.z=-Kt*3.6;const Ie=F.doorStates||F.doors||[];for(const ce of Tn){const Ee=typeof Ie[ce.id]=="number"?Ie[ce.id]:ce.openAmount;ce.openAmount+=(Ee-ce.openAmount)*Math.min(1,Gt*8);const Vn=ce.openAmount*(Math.PI*.48);ce.pivotL.rotation.y=Vn,ce.pivotR.rotation.y=-Vn}const ae=F.wipersLevel||0;if(ae>0){const ce=ae>=3?6.4:ae===2?3.8:2.1;yh+=Gt*ce;const Ee=Math.sin(yh),Vn=ae===1&&Ee<-.25?-.92:Ee*.92;for(const qi of cs)qi.rotation.z=Vn}else for(const ce of cs)ce.rotation.z+=(-.95-ce.rotation.z)*Math.min(1,Gt*5);const Se=F.lightMode!==void 0?F.lightMode:F.lightsOn?2:0,oe=Se>=2,Pe=Se>=1,Te=!!F.highBeamOn;qe.visible=oe||Te,ve.intensity=Te?7:oe?3.4:0,yn.intensity=Te?7:oe?3.4:0,bn.opacity=Te?.11:oe?.055:0,yt.emissiveIntensity=Te?3.2:oe?1.8:.12,Ht.emissiveIntensity=Pe?1.3:.06,lt.emissiveIntensity=Pe?1.35:.08,zt.emissiveIntensity=Pe?1.4:.08,qt.emissiveIntensity=Pe?1.4:.08;const an=(F.brake||0)>.08||!!F.busStopBrake;xt.emissiveIntensity=an?2.8:Pe?.45:.05;const Ge=F.gear===-1||F.gearLabel==="R";At.emissiveIntensity=Ge?2.2:0;const le=F.indicators||0,on=!!F.hazardOn;le!==0||on?Oo+=Gt:Oo=0;const Ze=Math.floor(Oo*2.8)%2===0;if(Dt.emissiveIntensity=Ze&&(on||le===-1)?2.6:0,St.emissiveIntensity=Ze&&(on||le===1)?2.6:0,F.beaconOn){bh+=Gt*11.5;const ce=.55+.45*Math.sin(bh*2);de.emissiveIntensity=1.1+ce*1.4,N.emissiveIntensity=3.2;for(const Ee of We)Ee.rotation.y+=Gt*11.5;for(const Ee of Ce)Ee.material.opacity=.14+ce*.24;for(const Ee of rn)Ee.intensity=2.4+ce*2.8}else{de.emissiveIntensity=.1,N.emissiveIntensity=0;for(const ce of Ce)ce.material.opacity=0;for(const ce of rn)ce.intensity=0}const Oe=Math.max(0,Math.min(1,Number(F.dirtLevel)||0));Math.abs(Oe-Sh)>.015&&(Sh=Oe,pt.color.copy(U).lerp(V,Oe*.55),pt.roughness=.48+Oe*.46,pt.clearcoat=.38*(1-Oe*.8),X.color.copy(R).lerp(V,Oe*.16),X.roughness=.3+Oe*.28,X.clearcoat=.65*(1-Oe*.55));const Hn=F.cabinLightsOn!==void 0?!!F.cabinLightsOn:oe;for(const ce of wi)ce.intensity=Hn?2:0;ct.emissiveIntensity=F.stopRequestActive?1.65:0,be.isRollband&&be.scrollProgress<1&&(be.scrollProgress=Math.min(1,be.scrollProgress+Gt*1.15),Bo()),Fo+=Gt,Fo>=.08&&(Fo=0,_f(jn.userData.ctx,1024,320,F,d,Pe),jn.needsUpdate=!0,dh.emissiveIntensity=Pe?.92:.2,fh.emissiveIntensity=F.batteryOn!==!1?.65:0)}function Jf(){for(const F of n)F&&typeof F.dispose=="function"&&F.dispose();Ei&&Ei.dispose(),Gn&&Gn.material&&Gn.material.dispose(),wt.clear()}return Bo(),{root:wt,frontGroup:H,trailerGroup:$e,bellowsSegments:ds,beacons:ie,beaconRotors:We,doors:Tn,wheels:zn,steeringWheel:Ti,headlights:qe,brakeLights:Cr,reverseLights:kr,blinkersL:Jn,blinkersR:Hi,wipers:cs,cabinLights:wi,ibisScreenMesh:ph,matrixDisplays:{front:Ye,side:we,rear:gh,interior:Xt},doorSide:k,seatAnchors:us,standingAnchors:Is,setDestinationDisplay:Kf,setLivery:Yf,setPlayerNameplate:vh,interactiveMeshes:hs,updateVisuals:Zf,dispose:Jf}}const tu=Math.PI/180,Gb=180/Math.PI;function He(i,t,e){return Math.max(t,Math.min(e,i))}function ir(i){let t=i;for(;t>Math.PI;)t-=Math.PI*2;for(;t<-Math.PI;)t+=Math.PI*2;return t}const Hb=[0,4.2,2.55,1.55,1,.78],Vb=[0,5.2,3.05,1.92,1.28,.92];class yf{constructor(t,e={x:0,z:0,yaw:0},n={}){this.busSpec=t,this.options={gearboxMode:n.gearboxMode||t.gearboxDefault||"auto",realism:n.realism||"realistic",randomFailures:!!n.randomFailures},this.comfortPenaltyEvents=[],this.reset(e)}reset(t={x:0,z:0,yaw:0}){const e=this.busSpec;this.x=Number.isFinite(t.x)?t.x:0,this.y=Number.isFinite(t.y)?t.y:0,this.z=Number.isFinite(t.z)?t.z:0,this.yaw=Number.isFinite(t.yaw)?t.yaw:0,this.speedMs=0,this.speedKmh=0,this.prevSpeedMs=0,this.steerAngleRad=0,this.steerTarget=0,this.yawRate=0,this.articulationAngleRad=0,this.articulationAngleDeg=0,this.trailerYaw=this.yaw,this.trailerX=this.x,this.trailerZ=this.z,this.updateTrailerCoords(),this.pitch=0,this.roll=0,this.kneelingAmount=0,this.kneelingTarget=0,this._bumpOffset=0,this._bumpCooldown=0,this.batteryOn=!1,this.engineRunning=!1,this.starterCranking=!1,this._starterTimer=0,this._starterPulse=0,this.rpm=0,this.gearboxMode=this.options.gearboxMode||e.gearboxDefault||"auto",this.gear=0,this.autoMode="N",this.gearLabel="N",this.clutch=0,this.throttle=0,this.brake=0,this.retarderLevel=0,this.engineBrakeOn=!1,this.cruiseControlOn=!1,this.cruiseSpeedKmh=0,this.parkingBrake=!0,this.busStopBrake=!1,this._reverseHoldTimer=0,this._forwardHoldTimer=0,this._smartReverseActive=!1,this._shiftGraceTimer=0;const n=e.doors||2;this.doorOpenTargets=new Array(n).fill(0),this.doorStates=new Array(n).fill(0),this.doorInterlockActive=!1,this._interlockTimer=0,this.airBar=7.8,this.brakeTempC=32,this.engineTempC=48,this.fuelPct=88,this.dirtLevel=0,this.odometerKm=148320,this.engineHealthPct=100,this.brakeHealthPct=100,this.tireHealthPct=100,this.gearboxHealthPct=100,this.indicators=0,this.hazardOn=!1,this.lightMode=0,this.lightsOn=!1,this.highBeamOn=!1,this._highBeamLatched=!1,this._highBeamFlash=!1,this.beaconOn=!1,this.wipersLevel=0,this.cabinLightsOn=!1,this.heaterOn=!1,this.defrosterOn=!1,this.failures={doorJam:!1,brakeFade:!1,overheat:!1,wiperFault:!1},this.jackknifeWarn=!1,this.lowAirWarn=!1,this.comfortPenaltyEvents=[],this._failureCheckTimer=25,this._harshCooldown=0,this._turnCooldown=0,this._input={throttle:0,brake:0,steer:0,clutch:0,retarder:null,gearUp:!1,gearDown:!1}}repair(){this.failures={doorJam:!1,brakeFade:!1,overheat:!1,wiperFault:!1},this.engineHealthPct=100,this.brakeHealthPct=100,this.tireHealthPct=100,this.gearboxHealthPct=100,this.airBar=Math.max(this.airBar,8.6),this.brakeTempC=35,this.engineTempC=Math.min(this.engineTempC,86),this.fuelPct=Math.max(this.fuelPct,50),this.lowAirWarn=!1}wash(){return this.dirtLevel=0,0}refuel(){return this.fuelPct=100,100}quickStart(){this.batteryOn=!0,this.engineRunning=!0,this.starterCranking=!1,this._starterPulse=.25,this.rpm=this.busSpec.idleRpm||580,this.airBar=Math.max(this.airBar,8.6),this.engineTempC=Math.max(this.engineTempC,65),this.parkingBrake=!1,this.busStopBrake=!1,this._smartReverseActive=!1;for(let t=0;t<this.doorOpenTargets.length;t++)this.doorOpenTargets[t]=0;this.gearboxMode==="auto"?(this.autoMode="D",this.gear=1,this.gearLabel="D1"):(this.gear=1,this.gearLabel="1")}setInputs(t={}){this._input.throttle=He(Number(t.throttle)||0,0,1),this._input.brake=He(Number(t.brake)||0,0,1),this._input.steer=He(Number(t.steer)||0,-1,1),this._input.clutch=He(Number(t.clutch)||0,0,1),t.retarder!==void 0&&(this.retarderLevel=He(Math.round(t.retarder),0,3)),t.gearUp&&this.shiftGearUp(),t.gearDown&&this.shiftGearDown()}shiftGearUp(){return this._shiftGraceTimer=.75,this._smartReverseActive=!1,this._shiftGear(1),this.gearLabel}shiftGearDown(){return this._shiftGraceTimer=.75,this._smartReverseActive=!1,this._shiftGear(-1),this.gearLabel}_shiftGear(t){if(this.gearboxMode==="auto"){const e=["R","N","D"],n=e.indexOf(this.autoMode),s=e[He(n+t,0,2)];this.setGear(s)}else{if(Math.abs(this.speedKmh)>6&&this.gear+t===-1)return;this.gear=He(this.gear+t,-1,5),this._updateGearLabel()}}setGear(t){if(this._smartReverseActive=!1,t==="D"||t==="d")this.autoMode="D",this.gear=Math.max(1,this.gear>0?this.gear:1);else if(t==="N"||t==="n"||t===0)this.autoMode="N",this.gear=0,this.cruiseControlOn=!1;else if(t==="R"||t==="r"||t===-1){if(this.speedKmh>6)return!1;this.autoMode="R",this.gear=-1,this.cruiseControlOn=!1}else typeof t=="number"&&Number.isFinite(t)&&(this.gear=He(Math.round(t),-1,5),this.autoMode=this.gear===-1?"R":this.gear===0?"N":"D",this.gear<=0&&(this.cruiseControlOn=!1));return this._updateGearLabel(),!0}_updateGearLabel(){this.gearboxMode==="auto"?this.autoMode==="N"?this.gearLabel="N":this.autoMode==="R"?this.gearLabel="R":this.gearLabel=`D${He(this.gear,1,4)}`:this.gear===-1?this.gearLabel="R":this.gear===0?this.gearLabel="N":this.gearLabel=String(this.gear)}toggleDoor(t){return t<0||t>=this.doorOpenTargets.length?!1:this.doorOpenTargets[t]<.5?Math.abs(this.speedKmh)>1.5?(this.doorInterlockActive=!0,this._interlockTimer=1.6,!1):this.failures.doorJam&&t===1||!this.batteryOn?!1:(this.doorOpenTargets[t]=1,this.airBar=Math.max(0,this.airBar-.16),!0):(this.doorOpenTargets[t]=0,this.airBar=Math.max(0,this.airBar-.12),!0)}toggleBattery(){return this.batteryOn=!this.batteryOn,this.batteryOn||(this.engineRunning=!1,this.starterCranking=!1,this.lightMode=0,this.lightsOn=!1,this.highBeamOn=!1,this._highBeamLatched=!1,this._highBeamFlash=!1,this.cabinLightsOn=!1,this.beaconOn=!1,this.cruiseControlOn=!1),this.batteryOn}toggleEngine(){return this.engineRunning||this.starterCranking?(this.engineRunning=!1,this.starterCranking=!1,this.cruiseControlOn=!1,!1):this.fuelPct<=.1?!1:(this.batteryOn=!0,this.engineRunning=!0,this.starterCranking=!1,this._starterPulse=.45,this.rpm=this.busSpec.idleRpm||580,this.airBar=Math.max(this.airBar,6.2),!0)}toggleParkingBrake(){return this.parkingBrake=!this.parkingBrake,this.parkingBrake&&(this.cruiseControlOn=!1),this.parkingBrake}toggleBusStopBrake(){return Math.abs(this.speedKmh)>25&&!this.busStopBrake?this.busStopBrake:(this.busStopBrake=!this.busStopBrake,this.busStopBrake&&(this.cruiseControlOn=!1),this.busStopBrake)}toggleEngineBrake(){return this.engineBrakeOn=!this.engineBrakeOn,this.engineBrakeOn}toggleCruiseControl(){return this.cruiseControlOn?(this.cruiseControlOn=!1,!1):!this.engineRunning||this.parkingBrake||this.busStopBrake||this.gear<=0||this.speedKmh<15?!1:(this.cruiseControlOn=!0,this.cruiseSpeedKmh=He(this.speedKmh,15,this.busSpec.maxSpeedKmh||75),!0)}toggleBeacon(){return this.batteryOn||(this.batteryOn=!0),this.beaconOn=!this.beaconOn,this.beaconOn}toggleKneeling(){return!this.busSpec.hasKneeling||Math.abs(this.speedKmh)>2&&this.kneelingTarget<.5?!1:(this.kneelingTarget=this.kneelingTarget>.5?0:1,this.airBar=Math.max(0,this.airBar-.22),this.kneelingTarget>.5)}toggleLights(){return this.batteryOn||(this.batteryOn=!0),this.lightMode=(this.lightMode+1)%3,this.lightsOn=this.lightMode>0,this.lightMode===0&&(this._highBeamLatched=!1,this.highBeamOn=this._highBeamFlash),this.lightsOn}toggleHighBeam(){return this.batteryOn||(this.batteryOn=!0),this._highBeamLatched=!this._highBeamLatched,this.highBeamOn=this._highBeamLatched||this._highBeamFlash,this._highBeamLatched&&this.lightMode<2&&(this.lightMode=2,this.lightsOn=!0),this.highBeamOn}flashHighBeam(t){return this._highBeamFlash=!!t,this._highBeamFlash&&!this.batteryOn&&(this.batteryOn=!0),this.highBeamOn=this._highBeamFlash||this._highBeamLatched,this.highBeamOn}setIndicator(t){const e=t<0?-1:t>0?1:0;return this.indicators=this.indicators===e?0:e,this.indicators}toggleHazard(){return this.hazardOn=!this.hazardOn,this.hazardOn}cycleWipers(){return this.failures.wiperFault?(this.wipersLevel=0,0):(this.wipersLevel=(this.wipersLevel+1)%4,this.wipersLevel)}cycleRetarder(){return this.retarderLevel=(this.retarderLevel+1)%4,this.retarderLevel}toggleHeater(){return this.heaterOn=!this.heaterOn,this.heaterOn}toggleDefroster(){return this.defrosterOn=!this.defrosterOn,this.defrosterOn}toggleCabinLights(){return this.batteryOn?(this.cabinLightsOn=!this.cabinLightsOn,this.cabinLightsOn):!1}updateTrailerCoords(){if(!this.busSpec.articulated){this.trailerX=this.x,this.trailerZ=this.z,this.trailerYaw=this.yaw,this.articulationAngleRad=0,this.articulationAngleDeg=0;return}const t=this.busSpec.hitchOffset||-4.4,e=this.busSpec.trailerAxleOffset||4.15,n=this.x+t*Math.sin(this.yaw),s=this.z+t*Math.cos(this.yaw);this.trailerX=n-e*Math.sin(this.trailerYaw),this.trailerZ=s-e*Math.cos(this.trailerYaw),this.articulationAngleRad=ir(this.trailerYaw-this.yaw),this.articulationAngleDeg=this.articulationAngleRad*Gb}_pushComfortEvent(t,e){this.comfortPenaltyEvents.length>24&&this.comfortPenaltyEvents.shift(),this.comfortPenaltyEvents.push({type:t,amount:e,t:Date.now()})}step(t,e={}){const n=Math.min(Math.max(Number(t)||0,0),.05);if(n<=0)return;const s=this.busSpec,r=He(e.grip!==void 0?e.grip:1,.25,1.15),a=!!e.onCurb,o=!!e.offRoad,l=He(e.wetness||0,0,1),c=e.wallBarrier||null;if(this._harshCooldown=Math.max(0,this._harshCooldown-n),this._turnCooldown=Math.max(0,this._turnCooldown-n),this._bumpCooldown=Math.max(0,this._bumpCooldown-n),this._starterPulse=Math.max(0,this._starterPulse-n),this._shiftGraceTimer=Math.max(0,this._shiftGraceTimer-n),this._interlockTimer>0&&(this._interlockTimer-=n,this._interlockTimer<=0&&(this.doorInterlockActive=!1)),this.options.randomFailures&&this.engineRunning&&(this._failureCheckTimer-=n,this._failureCheckTimer<=0&&(this._failureCheckTimer=35+Math.random()*25,Math.random()<.09))){const et=["doorJam","brakeFade","overheat","wiperFault"];this.failures[et[Math.floor(Math.random()*et.length)]]=!0}let h=!1;for(let et=0;et<this.doorStates.length;et++){const It=this.doorOpenTargets[et],mt=.72;this.doorStates[et]<It?this.doorStates[et]=Math.min(It,this.doorStates[et]+mt*n):this.doorStates[et]>It&&(this.doorStates[et]=Math.max(It,this.doorStates[et]-mt*n)),this.doorStates[et]>.08&&(h=!0)}Math.abs(this.speedKmh)>3&&this.kneelingTarget>0&&(this.kneelingTarget=0),this.kneelingAmount+=(this.kneelingTarget-this.kneelingAmount)*Math.min(1,n*2.2);let d=this._input.throttle,u=this._input.brake;const f=h||this.parkingBrake||this.busStopBrake||this.kneelingAmount>.25;if(this.gearboxMode==="auto"&&this.engineRunning&&!f?this.autoMode==="N"&&this._input.throttle>.15?(this.autoMode="D",this.gear=1,this._smartReverseActive=!1,this._updateGearLabel()):this.autoMode==="D"?(this._forwardHoldTimer=0,Math.abs(this.speedKmh)<1.2&&this._input.brake>.15&&this._input.throttle<.05?(this._reverseHoldTimer+=n,this._reverseHoldTimer>=.35&&(this.autoMode="R",this.gear=-1,this._smartReverseActive=!0,this.cruiseControlOn=!1,this._updateGearLabel())):this._reverseHoldTimer=0):this.autoMode==="R"&&(this._reverseHoldTimer=0,this._smartReverseActive?this._input.throttle>.1?(d=0,u=this._input.throttle,Math.abs(this.speedKmh)<1.2&&(this._forwardHoldTimer+=n,this._forwardHoldTimer>=.15&&(this.autoMode="D",this.gear=1,this._smartReverseActive=!1,this._updateGearLabel()))):(d=this._input.brake,u=0,this._forwardHoldTimer=0):this.speedKmh<-.5&&this._input.throttle>.15&&this._input.brake<.05&&(d=0,u=this._input.throttle)):(this._reverseHoldTimer=0,this._forwardHoldTimer=0),this.cruiseControlOn){if(u>.08||this.parkingBrake||this.busStopBrake||!this.engineRunning||this.gear<=0||this.speedKmh<10)this.cruiseControlOn=!1;else if(d<.05){const et=this.cruiseSpeedKmh-this.speedKmh;d=He(.18+et*.14,0,.92)}}this.clutch=this._input.clutch,this.brake=u,this.throttle=this.engineRunning&&!f?d:0;const g=(s.maxSteerDeg||42)*tu,y=He(1-Math.abs(this.speedKmh)/130,.48,1),m=this._input.steer*g*y,p=Math.abs(this._input.steer)>.05?2.6:3.4;this.steerAngleRad+=(m-this.steerAngleRad)*Math.min(1,n*p);const b=s.massKg||12500,_=s.idleRpm||580,v=s.maxRpm||2300;let S=0;if(this.engineRunning){if(this.fuelPct=Math.max(0,this.fuelPct-(8e-4+this.throttle*.0065)*n),this.fuelPct<=.05&&(this.engineRunning=!1,this.cruiseControlOn=!1),this.gearboxMode==="auto"){if(this.autoMode==="D"){const Nt=this.throttle>.85?6:0,Wt=Math.abs(this.speedKmh);this.gear<1&&(this.gear=1),this.gear===1&&Wt>17+Nt?this.gear=2:this.gear===2&&Wt>33+Nt?this.gear=3:this.gear===3&&Wt>52+Nt?this.gear=4:this.gear===4&&Wt<45?this.gear=3:this.gear===3&&Wt<27?this.gear=2:this.gear===2&&Wt<12&&(this.gear=1)}else this.autoMode==="R"?this.gear=-1:this.gear=0;this._updateGearLabel()}const et=this.gearboxMode==="auto"?Hb:Vb,It=Math.abs(this.gear),mt=this.gear===-1?4.8:et[It]||0,Et=Math.abs(this.speedMs)/(2*Math.PI*(s.wheelRadius||.5))*60*mt*4.4;if(this.gear===0||this.gearboxMode==="manual"&&this.clutch>.7){const Nt=_+d*(v-_)*.9;this.rpm+=(Nt-this.rpm)*Math.min(1,n*6)}else{const Nt=this.gearboxMode==="auto"?320*this.throttle:0,Wt=He(Math.max(_,Et+Nt),_,v+80);this.rpm+=(Wt-this.rpm)*Math.min(1,n*7),this.gearboxMode==="manual"&&this._shiftGraceTimer<=0&&this.gear>2&&Math.abs(this.speedKmh)<3&&this.clutch<.25&&u>.65&&(this.engineRunning=!1)}const _t=He((this.rpm-_)/(v-_),0,1),ne=.72+.34*Math.sin(_t*Math.PI),D=.8+.2*(this.engineHealthPct/100),re=(s.maxTorqueNm||900)*ne*D*mt*(this.gear===0?0:1),jt=(s.maxSpeedKmh||75)/3.6;if(this.throttle>0&&this.gear!==0){const Nt=this.gearboxMode==="manual"?He(1-this.clutch,0,1):1,Wt=this.gear===-1?-1:1,Bt=this.gearboxMode==="manual"&&this.gear>0?jt*(this.gear===1?.3:this.gear===2?.48:this.gear===3?.68:this.gear===4?.88:1):jt,C=Wt>0&&this.speedMs>Bt||Wt<0&&this.speedMs<-jt*.34?0:1;S=Wt*(re/(s.wheelRadius||.5))*this.throttle*2.85*Nt*r*C}else if(this.gearboxMode==="auto"&&this.gear!==0&&!f&&u<.05&&!this._smartReverseActive){const Nt=this.gear===-1?-1:1;Math.abs(this.speedKmh)<5&&(S=Nt*b*.36*r)}}else this.rpm+=(0-this.rpm)*Math.min(1,n*4);this.engineRunning?this.airBar=Math.min(9.5,this.airBar+(.14+this.rpm/v*.24)*n):this.airBar=Math.max(0,this.airBar-.008*n),u>.15&&(this.airBar=Math.max(0,this.airBar-u*.14*n)),this.lowAirWarn=this.airBar<5.5,this.airBar<2.2&&!this.parkingBrake&&(this.parkingBrake=!0);const w=Math.abs(this.speedMs)*u*.11;this.brakeTempC=He(this.brakeTempC+(w-(this.brakeTempC-28)*.028*(1+Math.abs(this.speedMs)*.08))*n,22,420);const E=this.failures.brakeFade||this.brakeTempC>270?.58:.75+.25*(this.brakeHealthPct/100),k=this.airBar<4.5?He(this.airBar/4.5,.25,1):1;if(this.engineRunning){const et=this.failures.overheat?114:84+this.throttle*10;this.engineTempC+=(et-this.engineTempC)*Math.min(1,n*.035)}else this.engineTempC+=(24-this.engineTempC)*Math.min(1,n*.015);const x=.5*1.225*(s.dragCoeff||.72)*7.2*this.speedMs*Math.abs(this.speedMs),M=o?.055:a?.032:.014,P=Math.sign(this.speedMs)*b*9.81*M;let R=u*b*6.4*r*E*k;this.retarderLevel>0&&Math.abs(this.speedKmh)>6&&(R+=this.retarderLevel*b*.68),this.engineBrakeOn&&this.throttle<.05&&Math.abs(this.speedKmh)>5&&(R+=b*He(.85+Math.abs(this.speedKmh)*.032,.85,2.65)),(this.parkingBrake||this.busStopBrake)&&(R=Math.max(R,b*7.2));const I=(S-x-P)/b;let U=this.speedMs+I*n;const q=R/b*n;if(Math.abs(U)<=q?U=0:U-=Math.sign(U)*q,this.engineRunning&&this.throttle===0&&u<.05&&this.gear!==0&&Math.abs(U)>.2){const et=.35*n;U=Math.abs(U)<=et?0:U-Math.sign(U)*et}this.prevSpeedMs=this.speedMs,this.speedMs=Number.isFinite(U)?U:0,this.speedKmh=this.speedMs*3.6;const V=Math.abs(this.speedMs)*n/1e3;if(this.odometerKm+=V,Math.abs(this.speedKmh)>5){const et=5e-4+(o?.012:0)+l*.0065;this.dirtLevel=He(this.dirtLevel+et*n,0,1),this.tireHealthPct=Math.max(15,this.tireHealthPct-V*(o?.45:.08)),this.engineHealthPct=Math.max(20,this.engineHealthPct-(this.failures.overheat?.18*n:V*.03)),u>.3&&(this.brakeHealthPct=Math.max(20,this.brakeHealthPct-n*(this.brakeTempC>220?.08:.012)))}const X=(this.speedMs-this.prevSpeedMs)/n,W=He(-X*.011,-.055,.042);this.pitch+=(W-this.pitch)*Math.min(1,n*6),X<-4.2&&this._harshCooldown<=0&&Math.abs(this.prevSpeedMs)>2.5&&(this._pushComfortEvent("harshBrake",Math.min(10,Math.abs(X))),this._harshCooldown=2);const it=Math.max(s.wheelBase||5.5,2.5),bt=5.5*r;let Z=this.speedMs/it*Math.tan(this.steerAngleRad);if(Math.abs(this.speedMs)>1){const et=bt/Math.max(Math.abs(this.speedMs),1);Z=He(Z,-et,et)}this.yawRate=Z,this.yaw=ir(this.yaw+this.yawRate*n);const pt=this.x,Ot=this.z;if(this.x+=this.speedMs*Math.sin(this.yaw)*n,this.z+=this.speedMs*Math.cos(this.yaw)*n,s.articulated){const et=s.hitchOffset||-4.4,It=s.trailerAxleOffset||4.15,mt=ir(this.trailerYaw-this.yaw);let ut=(-this.speedMs*Math.sin(mt)+et*this.yawRate*Math.cos(mt))/It;ut=He(ut,-2,2),this.trailerYaw=ir(this.trailerYaw+ut*n);const Et=(s.maxArticulationDeg||52)*tu,_t=ir(this.trailerYaw-this.yaw);Math.abs(_t)>Et&&(this.trailerYaw=ir(this.yaw+Math.sign(_t)*Et),this.speedMs*=.9),this.updateTrailerCoords(),this.jackknifeWarn=Math.abs(this.articulationAngleDeg)>=(s.jackknifeWarningDeg||44)}else this.jackknifeWarn=!1,this.articulationAngleRad=0,this.articulationAngleDeg=0;if(c&&Number.isFinite(c.x)){const et=(c.thickness||3)*.5+1.8;this.z>=(c.zMin??-120)&&this.z<=(c.zMax??120)&&(pt>=c.x+et&&this.x<c.x+et||pt<=c.x-et&&this.x>c.x-et||Math.abs(this.x-c.x)<et)&&(this.x=pt>=c.x?c.x+et:c.x-et,Math.abs(this.speedKmh)>5&&(this._pushComfortEvent("collision",Math.abs(this.speedKmh)),this.engineHealthPct=Math.max(15,this.engineHealthPct-Math.min(18,Math.abs(this.speedKmh)*.3)),this.gearboxHealthPct=Math.max(20,this.gearboxHealthPct-Math.min(12,Math.abs(this.speedKmh)*.2))),this.speedMs=0,this.speedKmh=0,this.cruiseControlOn=!1,this.updateTrailerCoords())}const K=this.speedMs*this.yawRate,Q=s.doubleDecker?.02:.011;let ht=He(K*Q,-.095,.095);a&&Math.abs(this.speedKmh)>4&&(ht+=Math.sin(Date.now()*.03)*.018,this._bumpCooldown<=0&&(this._bumpOffset=.05,this._pushComfortEvent("curb",2.5),this.tireHealthPct=Math.max(15,this.tireHealthPct-.35),this._bumpCooldown=1.4)),this._bumpOffset*=Math.max(0,1-n*10),this.roll+=(ht-this.roll)*Math.min(1,n*6.5),this.y=this._bumpOffset,Math.abs(K)>3.8&&this._turnCooldown<=0&&(this._pushComfortEvent("sharpTurn",Math.abs(K)),this._turnCooldown=2.4),(!Number.isFinite(this.x)||!Number.isFinite(this.z)||!Number.isFinite(this.yaw))&&(this.x=pt,this.z=Ot,this.speedMs=0,this.speedKmh=0)}getDiagnostics(){const t=this.batteryOn?this.engineRunning?Number((24.6+He(this.rpm/2200,0,1)*3.1).toFixed(1)):23.4:0,e=this.engineRunning?Number(He(1.9+this.rpm/2200*3.1,1.8,5.2).toFixed(1)):0;return{engineHealthPct:Math.round(this.engineHealthPct),brakeHealthPct:Math.round(this.brakeHealthPct),tireHealthPct:Math.round(this.tireHealthPct),gearboxHealthPct:Math.round(this.gearboxHealthPct),batteryVoltage:t,oilPressureBar:e,brakeTempC:Math.round(this.brakeTempC),engineTempC:Math.round(this.engineTempC),airBar:Number(this.airBar.toFixed(1)),fuelPct:Math.round(this.fuelPct),dirtPct:Math.round(this.dirtLevel*100),odometerKm:Number(this.odometerKm.toFixed(1)),failures:{...this.failures}}}getSnapshot(){return{x:this.x,y:this.y,z:this.z,yaw:this.yaw,speedMs:this.speedMs,speedKmh:this.speedKmh,articulationAngleRad:this.articulationAngleRad,articulationAngleDeg:this.articulationAngleDeg,trailerX:this.trailerX,trailerZ:this.trailerZ,trailerYaw:this.trailerYaw,steerAngleRad:this.steerAngleRad,pitch:this.pitch,roll:this.roll,kneelingAmount:this.kneelingAmount,batteryOn:this.batteryOn,engineRunning:this.engineRunning,starterCranking:this.starterCranking,starterJustFired:this._starterPulse>0,rpm:this.rpm,gear:this.gear,gearLabel:this.gearLabel,gearboxMode:this.gearboxMode,throttle:this.throttle,brake:this.brake,retarderLevel:this.retarderLevel,engineBrakeOn:this.engineBrakeOn,cruiseControlOn:this.cruiseControlOn,cruiseSpeedKmh:Math.round(this.cruiseSpeedKmh),parkingBrake:this.parkingBrake,busStopBrake:this.busStopBrake,doors:[...this.doorStates],doorStates:[...this.doorStates],doorOpenTargets:[...this.doorOpenTargets],airBar:this.airBar,brakeTempC:this.brakeTempC,engineTempC:this.engineTempC,fuelPct:this.fuelPct,dirtLevel:this.dirtLevel,odometerKm:this.odometerKm,indicators:this.indicators,hazardOn:this.hazardOn,lightMode:this.lightMode,lightsOn:this.lightsOn,highBeamOn:this.highBeamOn,beaconOn:this.beaconOn,wipersLevel:this.wipersLevel,cabinLightsOn:this.cabinLightsOn,heaterOn:this.heaterOn,defrosterOn:this.defrosterOn,failures:{...this.failures},jackknifeWarn:this.jackknifeWarn,lowAirWarn:this.lowAirWarn,doorInterlockActive:this.doorInterlockActive}}}const bf=[{num:1,id:"driver",label:"Kabin İçi"},{num:2,id:"chase",label:"Takip"},{num:3,id:"topdown",label:"Üstten"},{num:4,id:"roof",label:"Tavan"},{num:5,id:"side",label:"Sol Yan"},{num:6,id:"bumper",label:"Ön Tampon"},{num:7,id:"cabin",label:"Yolcu"},{num:8,id:"orbit",label:"Serbest 360°"},{num:9,id:"ticket",label:"Bilet & IBIS"}],co=bf.map(i=>i.id),Wb=[...co,"ibis","mirrors"];function xs(i,t,e){return Math.max(t,Math.min(e,i))}class $b{constructor(t,e){this.camera=t,this.domElement=e,this.mode="driver",this.lookYaw=0,this.lookPitch=0,this.orbitYaw=.65,this.orbitPitch=.28,this.chaseDist=14.2,this.orbitDist=12,this._curPos=new L(0,3,-10),this._curTarget=new L(0,1.5,0),this._initialized=!1,this._desiredPos=new L,this._desiredTarget=new L,this._forward=new L,this._dragging=!1,this._lastX=0,this._lastY=0,this._mirrorCam=new kn(56,192/120,.2,240),this._mirrorRT=null,this._mirrorPixels=null,this._mirrorTimer=0,this._mirrorW=192,this._mirrorH=120,this._mirrorOffscreen=null,this._mirrorOffCtx=null,this._mirrorImgData=null,this._onPointerDown=n=>{n.button!==0&&n.button!==2||(this._dragging=!0,this._lastX=n.clientX,this._lastY=n.clientY)},this._onPointerMove=n=>{if(!this._dragging)return;const s=n.clientX-this._lastX,r=n.clientY-this._lastY;this._lastX=n.clientX,this._lastY=n.clientY;const a=.0045;this.mode==="orbit"?(this.orbitYaw-=s*a*1.4,this.orbitPitch=xs(this.orbitPitch+r*a,.06,1.28)):this.mode==="chase"||this.mode==="roof"||this.mode==="side"?(this.lookYaw=xs(this.lookYaw-s*a*1.2,-1.65,1.65),this.lookPitch=xs(this.lookPitch+r*a,-.35,.9)):(this.lookYaw=xs(this.lookYaw-s*a,-1.35,1.35),this.lookPitch=xs(this.lookPitch-r*a,-.65,.55))},this._onPointerUp=()=>{this._dragging=!1},this._onWheel=n=>{this.mode==="chase"?this.chaseDist=xs(this.chaseDist+n.deltaY*.01,7.5,32):this.mode==="orbit"&&(this.orbitDist=xs(this.orbitDist+n.deltaY*.012,5.5,34))},this._onDblClick=()=>{this.lookYaw=0,this.lookPitch=0,this.orbitYaw=.65,this.orbitPitch=.28},e&&(e.addEventListener("pointerdown",this._onPointerDown),window.addEventListener("pointermove",this._onPointerMove),window.addEventListener("pointerup",this._onPointerUp),e.addEventListener("wheel",this._onWheel,{passive:!0}),e.addEventListener("dblclick",this._onDblClick))}getMode(){return this.mode}setMode(t){return Wb.includes(t)?(this.mode=t,t!=="orbit"&&(this.lookYaw=0,this.lookPitch=0),this.mode):this.mode}setCameraByNumber(t){const e=Number(t),n=bf.find(s=>s.num===e);return n?this.setMode(n.id):this.mode}cycleMode(){const t=co.indexOf(this.mode),e=t<0?0:(t+1)%co.length;return this.setMode(co[e])}_localToWorldFront(t,e,n,s,r,a){if(t&&t.frontGroup)return t.frontGroup.updateWorldMatrix(!0,!1),a.set(n,s,r).applyMatrix4(t.frontGroup.matrixWorld),a;const o=e.yaw||0,l=Math.sin(o),c=Math.cos(o);return a.set((e.x||0)+n*c+r*l,(e.y||0)+s,(e.z||0)-n*l+r*c),a}update(t,e,n,s){const r=Math.min(Math.max(t||.016,0),.05);if(!n||!s)return;const a=(s.frontLength||11.4)/2,o=s.floorHeight||.34,l=a-.5,c=o+.78,h=s.height||3.05,d=!!s.articulated,u=!!s.doubleDecker,f=n.yaw||0,g=Math.sin(f),y=Math.cos(f);this._forward.set(g,0,y);let m=!1;if(this.mode==="driver"){const b=s.cameraDriver?s.cameraDriver.y:1.82,_=l-.92;this._localToWorldFront(e,n,.78,b,_,this._desiredPos);const v=14,S=this.lookYaw,w=this.lookPitch;this._localToWorldFront(e,n,.78+Math.sin(S)*Math.cos(w)*v,b-.08+Math.sin(w)*v,_+Math.cos(S)*Math.cos(w)*v,this._desiredTarget),this.camera.fov=66,m=!0}else if(this.mode==="chase"){const p=d?this.chaseDist+7.2:this.chaseDist+2.2,b=u?6.8:5.6,_=f+this.lookYaw,v=-Math.sin(_),S=-Math.cos(_),w=d?-3:0,E=(n.x||0)+w*g,k=(n.z||0)+w*y;this._desiredPos.set(E+v*p,(n.y||0)+b+this.lookPitch*4.5,k+S*p),this._desiredTarget.set(E+g*3.8,(n.y||0)+(u?2.1:1.35),k+y*3.8),this.camera.fov=58}else if(this.mode==="topdown"){const p=d?-3:0,b=(n.x||0)+p*g,_=(n.z||0)+p*y,v=d?32:24;this._desiredPos.set(b-g*4.5,(n.y||0)+v,_-y*4.5),this._desiredTarget.set(b+g*2.5,(n.y||0)+.5,_+y*2.5),this.camera.fov=56}else if(this.mode==="roof"){const p=h+1.15;this._localToWorldFront(e,n,0,p,-.5,this._desiredPos),this._localToWorldFront(e,n,Math.sin(this.lookYaw)*14,p-.55+Math.sin(this.lookPitch)*6,a+12*Math.cos(this.lookYaw),this._desiredTarget),this.camera.fov=72,m=!0}else if(this.mode==="side")this._localToWorldFront(e,n,3.6,1.55,.8,this._desiredPos),this._localToWorldFront(e,n,.2,1.35,2.2+this.lookYaw*3,this._desiredTarget),this.camera.fov=60,m=!0;else if(this.mode==="bumper")this._localToWorldFront(e,n,0,.82,a+.35,this._desiredPos),this._localToWorldFront(e,n,Math.sin(this.lookYaw)*12,.78+Math.sin(this.lookPitch)*5,a+16,this._desiredTarget),this.camera.fov=74,m=!0;else if(this.mode==="cabin"){const p=u?3.35:1.78,b=u?-2.4:d?-1.8:-3.4;this._localToWorldFront(e,n,0,p,b,this._desiredPos),this._localToWorldFront(e,n,8*Math.sin(this.lookYaw),p-.25+Math.sin(this.lookPitch)*4,b+8*Math.cos(this.lookYaw),this._desiredTarget),this.camera.fov=68}else if(this.mode==="ticket")this._localToWorldFront(e,n,.42,c+.42,l-.85,this._desiredPos),this._localToWorldFront(e,n,-.06,c+.08,l-.32,this._desiredTarget),this.camera.fov=52;else if(this.mode==="ibis")this._localToWorldFront(e,n,.56,c+.36,l-.74,this._desiredPos),this._localToWorldFront(e,n,.3,c+.16,l-.2,this._desiredTarget),this.camera.fov=44;else if(this.mode==="mirrors")this._localToWorldFront(e,n,.22,1.92,l-1.38,this._desiredPos),this._localToWorldFront(e,n,Math.sin(this.lookYaw)*6,1.72+Math.sin(this.lookPitch)*4,l+5,this._desiredTarget),this.camera.fov=82;else{const p=d?-2.8:0,b=(n.x||0)+p*g,_=(n.z||0)+p*y,v=(n.y||0)+(u?2.1:1.55),S=Math.cos(this.orbitPitch)*this.orbitDist;this._desiredPos.set(b+Math.sin(this.orbitYaw)*S,v+Math.sin(this.orbitPitch)*this.orbitDist,_+Math.cos(this.orbitYaw)*S),this._desiredTarget.set(b,v,_),this.camera.fov=56}if(this.camera.updateProjectionMatrix(),!this._initialized||m){const p=this._initialized?Math.min(1,r*24):1;this._curPos.lerp(this._desiredPos,p),this._curTarget.lerp(this._desiredTarget,p),this._initialized=!0}else{const p=Math.min(1,r*8.5);this._curPos.lerp(this._desiredPos,p),this._curTarget.lerp(this._desiredTarget,p)}this.camera.position.copy(this._curPos),this.camera.lookAt(this._curTarget)}getMirrorTargets(t,e){const n=e?.yaw||0,s=Math.sin(n),r=Math.cos(n),a=1.25,o=(l,c,h,d,u,f,g=56)=>{const y=new L,m=new L;return this._localToWorldFront(t,e||{},l,c,h,y),this._localToWorldFront(t,e||{},d,u,f,m),{pos:y,target:m,fov:g,yaw:n,sinY:s,cosY:r}};return{left:o(a+.28,1.85,4.9,a+.85,1.45,-16,50),right:o(-a-.34,1.92,5.1,-a-.75,1.35,-14,56),inner:o(.18,2.02,4.4,0,1.55,-8,68)}}renderMirrors(t,e,n,s,r,a,o,l=.016){if(!(!t||!e||!s)&&!(!r&&!a&&!o)&&(this._mirrorTimer+=l,!(this._mirrorTimer<.09))){this._mirrorTimer=0;try{const c=this._mirrorW,h=this._mirrorH;this._mirrorRT||(this._mirrorRT=new os(c,h,{minFilter:On,magFilter:On,format:si}),this._mirrorPixels=new Uint8Array(c*h*4),this._mirrorOffscreen=document.createElement("canvas"),this._mirrorOffscreen.width=c,this._mirrorOffscreen.height=h,this._mirrorOffCtx=this._mirrorOffscreen.getContext("2d"),this._mirrorImgData=this._mirrorOffCtx.createImageData(c,h));const d=t.getRenderTarget(),u=this.getMirrorTargets(n,s),f=(g,y)=>{if(!g||!y)return;const m=g.getContext("2d");if(!m)return;this._mirrorCam.fov=y.fov,this._mirrorCam.aspect=c/h,this._mirrorCam.updateProjectionMatrix(),this._mirrorCam.position.copy(y.pos),this._mirrorCam.lookAt(y.target),t.setRenderTarget(this._mirrorRT),t.render(e,this._mirrorCam),t.readRenderTargetPixels(this._mirrorRT,0,0,c,h,this._mirrorPixels);const p=this._mirrorImgData.data,b=this._mirrorPixels;for(let _=0;_<h;_++){const v=h-1-_;for(let S=0;S<c;S++){const w=c-1-S,E=(v*c+w)*4,k=(_*c+S)*4;p[k]=b[E],p[k+1]=b[E+1],p[k+2]=b[E+2],p[k+3]=255}}this._mirrorOffCtx.putImageData(this._mirrorImgData,0,0),m.drawImage(this._mirrorOffscreen,0,0,g.width,g.height)};f(r,u.left),f(a,u.right),f(o,u.inner),t.setRenderTarget(d)}catch{}}}dispose(){this.domElement&&(this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("wheel",this._onWheel),this.domElement.removeEventListener("dblclick",this._onDblClick)),window.removeEventListener("pointermove",this._onPointerMove),window.removeEventListener("pointerup",this._onPointerUp),this._mirrorRT&&(this._mirrorRT.dispose(),this._mirrorRT=null)}}const sr=[{id:0,freq:"OFF",name:"Kapalı",genre:"Sessiz"},{id:1,freq:"88.8",name:"SFB Berlin 88.8",genre:"80s Synthpop"},{id:2,freq:"94.3",name:"RIAS 2",genre:"Lo-Fi Nostalgia"},{id:3,freq:"99.1",name:"BVG Klasik Jazz",genre:"Warm Jazz"},{id:4,freq:"101.6",name:"Türk FM",genre:"Akustik Motif"},{id:5,freq:"WEB",name:"Özel Stream URL",genre:"Canlı Yayın"}],Xb={1:[[220,261.63,329.63,392],[174.61,220,261.63,349.23],[261.63,329.63,392,493.88],[196,246.94,293.66,392]],2:[[146.83,220,261.63,329.63],[196,246.94,293.66,349.23],[130.81,196,246.94,329.63],[110,196,261.63,329.63]],3:[[174.61,220,261.63,329.63],[164.81,196,246.94,293.66],[146.83,174.61,220,261.63],[130.81,164.81,196,246.94]],4:[[220,233.08,277.18,329.63],[196,233.08,293.66,349.23],[220,277.18,329.63,440],[174.61,220,261.63,329.63]]};class qb{constructor(){this.ctx=null,this.masterGain=null,this.muted=!1,this.volume=.72,this.unlocked=!1,this._engineOsc1=null,this._engineOsc2=null,this._engineSub=null,this._engineFilter=null,this._engineGain=null,this._retarderOsc=null,this._retarderGain=null,this._ebOsc=null,this._ebFilter=null,this._ebGain=null,this._roadGain=null,this._roadFilter=null,this._rainGain=null,this._hornOsc1=null,this._hornOsc2=null,this._hornGain=null,this._radioGain=null,this._radioStation=0,this._radioVolume=.35,this._radioUrl="",this._radioStep=0,this._radioTimer=0,this._streamAudio=null,this._streamStatus="idle",this._noiseBuffer=null,this._prevBlinkOn=!1,this._blinkTimer=0,this._prevDoors=[],this._prevEngineRunning=!1,this._wiperTimer=0,this._alarmTimer=0,this._brakeWasPressed=!1}unlock(){if(this.unlocked&&this.ctx){this.ctx.state==="suspended"&&this.ctx.resume().catch(()=>{});return}try{const t=window.AudioContext||window.webkitAudioContext;if(!t)return;this.ctx=new t,this.masterGain=this.ctx.createGain(),this.masterGain.gain.value=this.muted?0:this.volume,this.masterGain.connect(this.ctx.destination),this._createNoiseBuffer(),this._initContinuousLayers(),this.unlocked=!0}catch{}}_createNoiseBuffer(){const t=this.ctx.sampleRate,e=t*2,n=this.ctx.createBuffer(1,e,t),s=n.getChannelData(0);let r=0;for(let a=0;a<e;a++){const o=Math.random()*2-1;s[a]=(r+.08*o)/1.08,r=s[a],s[a]*=2.4}this._noiseBuffer=n}_initContinuousLayers(){const t=this.ctx.currentTime;this._engineFilter=this.ctx.createBiquadFilter(),this._engineFilter.type="lowpass",this._engineFilter.frequency.value=180,this._engineFilter.Q.value=2.1,this._engineGain=this.ctx.createGain(),this._engineGain.gain.value=0,this._engineOsc1=this.ctx.createOscillator(),this._engineOsc1.type="sawtooth",this._engineOsc1.frequency.setValueAtTime(42,t),this._engineOsc2=this.ctx.createOscillator(),this._engineOsc2.type="triangle",this._engineOsc2.frequency.setValueAtTime(84,t),this._engineSub=this.ctx.createOscillator(),this._engineSub.type="sine",this._engineSub.frequency.setValueAtTime(28,t);const e=this.ctx.createGain();e.gain.value=.22;const n=this.ctx.createGain();n.gain.value=.16;const s=this.ctx.createGain();if(s.gain.value=.32,this._engineOsc1.connect(e).connect(this._engineFilter),this._engineOsc2.connect(n).connect(this._engineFilter),this._engineSub.connect(s).connect(this._engineFilter),this._engineFilter.connect(this._engineGain).connect(this.masterGain),this._engineOsc1.start(t),this._engineOsc2.start(t),this._engineSub.start(t),this._retarderOsc=this.ctx.createOscillator(),this._retarderOsc.type="triangle",this._retarderOsc.frequency.value=240,this._retarderGain=this.ctx.createGain(),this._retarderGain.gain.value=0,this._retarderOsc.connect(this._retarderGain).connect(this.masterGain),this._retarderOsc.start(t),this._ebOsc=this.ctx.createOscillator(),this._ebOsc.type="sawtooth",this._ebOsc.frequency.value=68,this._ebFilter=this.ctx.createBiquadFilter(),this._ebFilter.type="bandpass",this._ebFilter.frequency.value=145,this._ebFilter.Q.value=3.2,this._ebGain=this.ctx.createGain(),this._ebGain.gain.value=0,this._ebOsc.connect(this._ebFilter).connect(this._ebGain).connect(this.masterGain),this._ebOsc.start(t),this._noiseBuffer){const a=this.ctx.createBufferSource();a.buffer=this._noiseBuffer,a.loop=!0,this._roadFilter=this.ctx.createBiquadFilter(),this._roadFilter.type="bandpass",this._roadFilter.frequency.value=260,this._roadFilter.Q.value=.8,this._roadGain=this.ctx.createGain(),this._roadGain.gain.value=0,a.connect(this._roadFilter).connect(this._roadGain).connect(this.masterGain),a.start(t);const o=this.ctx.createBufferSource();o.buffer=this._noiseBuffer,o.loop=!0;const l=this.ctx.createBiquadFilter();l.type="highpass",l.frequency.value=1400,this._rainGain=this.ctx.createGain(),this._rainGain.gain.value=0,o.connect(l).connect(this._rainGain).connect(this.masterGain),o.start(t)}this._hornOsc1=this.ctx.createOscillator(),this._hornOsc2=this.ctx.createOscillator(),this._hornOsc1.type="sawtooth",this._hornOsc2.type="sawtooth",this._hornOsc1.frequency.value=310,this._hornOsc2.frequency.value=388;const r=this.ctx.createBiquadFilter();r.type="lowpass",r.frequency.value=1200,this._hornGain=this.ctx.createGain(),this._hornGain.gain.value=0,this._hornOsc1.connect(r),this._hornOsc2.connect(r),r.connect(this._hornGain).connect(this.masterGain),this._hornOsc1.start(t),this._hornOsc2.start(t),this._radioGain=this.ctx.createGain(),this._radioGain.gain.value=this._radioVolume,this._radioGain.connect(this.masterGain)}_playNoiseBurst(t,e,n,s,r="bandpass",a=null){if(!this.ctx||!this._noiseBuffer||this.muted)return;const o=this.ctx.currentTime,l=this.ctx.createBufferSource();l.buffer=this._noiseBuffer;const c=this.ctx.createBiquadFilter();c.type=r,c.frequency.setValueAtTime(e,o),c.Q.value=n;const h=this.ctx.createGain();h.gain.setValueAtTime(.001,o),h.gain.linearRampToValueAtTime(s,o+.02),h.gain.exponentialRampToValueAtTime(.001,o+t),l.connect(c).connect(h).connect(a||this.masterGain),l.start(o),l.stop(o+t+.05)}_playTone(t,e,n="sine",s=.14,r=null,a=0,o=null){if(!this.ctx||this.muted)return;const l=this.ctx.currentTime+a,c=this.ctx.createOscillator();c.type=n,c.frequency.setValueAtTime(t,l),r!==null&&c.frequency.exponentialRampToValueAtTime(Math.max(20,r),l+e);const h=this.ctx.createGain();h.gain.setValueAtTime(.001,l),h.gain.linearRampToValueAtTime(s,l+.014),h.gain.exponentialRampToValueAtTime(.001,l+e),c.connect(h).connect(o||this.masterGain),c.start(l),c.stop(l+e+.04)}playStarter(){if(this.ctx){for(let t=0;t<4;t++)this._playTone(58+t*4,.12,"sawtooth",.11,42,t*.11);this._playNoiseBurst(.42,220,1.2,.08)}}playShutter(){this.unlock(),!(!this.ctx||this.muted)&&(this._playNoiseBurst(.045,3600,1.4,.18,"highpass"),this._playTone(185,.04,"triangle",.14,72),this._playNoiseBurst(.055,2200,1.8,.12,"bandpass"))}playDoorAir(t=!0){this.ctx&&(this._playNoiseBurst(t?.55:.65,t?2400:1850,2.2,.16,"bandpass"),this._playTone(t?130:105,.12,"triangle",.06,70,t?.42:.52))}playBrakeHiss(){this.ctx&&this._playNoiseBurst(.32,3200,1.5,.12,"highpass")}playIndicatorTick(){this.ctx&&this._playTone(950,.025,"square",.045,520)}playWiper(){this.ctx&&this._playNoiseBurst(.22,650,2.5,.04,"bandpass")}playHorn(t){if(!this.ctx||!this._hornGain)return;const e=this.ctx.currentTime;this._hornGain.gain.cancelScheduledValues(e),this._hornGain.gain.setTargetAtTime(t&&!this.muted?.18:0,e,.02)}playStopBell(){this.ctx&&(this._playTone(880,.35,"sine",.16),this._playTone(1320,.45,"triangle",.08,null,.02))}playCoin(){this.ctx&&(this._playTone(2400,.09,"sine",.1),this._playTone(3600,.12,"sine",.06,null,.035))}playTicketPrint(){if(this.ctx)for(let t=0;t<4;t++)this._playNoiseBurst(.04,1600,1.5,.08),this._playTone(420+t%2*80,.04,"square",.03,null,t*.06)}playGong(){this.ctx&&(this._playTone(659.25,.45,"sine",.15),this._playTone(523.25,.65,"sine",.14,null,.28))}playBeep(){this.ctx&&this._playTone(1180,.06,"sine",.08)}playBump(){this.ctx&&(this._playTone(95,.16,"triangle",.22,38),this._playNoiseBurst(.14,180,.9,.14,"lowpass"))}playWarningAlarm(){this.ctx&&(this._playTone(760,.14,"square",.09),this._playTone(520,.14,"square",.09,null,.16))}_stopStreamAudio(){if(this._streamAudio){try{this._streamAudio.pause(),this._streamAudio.src=""}catch{}this._streamAudio=null}this._streamStatus="idle"}_startStreamAudio(t){this._stopStreamAudio();const e=String(t||"").trim();if(!e){this._streamStatus="empty";return}try{const n=new Audio;n.crossOrigin="anonymous",n.src=e,n.volume=this.muted?0:Math.max(0,Math.min(1,this._radioVolume*this.volume)),this._streamAudio=n,this._streamStatus="loading",n.play().then(()=>{this._streamStatus="playing"}).catch(()=>{this._streamStatus="error"})}catch{this._streamStatus="error"}}setRadioStation(t){this.unlock();const e=(Math.round(Number(t)||0)%sr.length+sr.length)%sr.length;return this._radioStation=e,this._radioStep=0,this._radioTimer=0,e===5?this._startStreamAudio(this._radioUrl):this._stopStreamAudio(),this.getRadioState()}setRadioUrl(t){return this._radioUrl=String(t||"").trim(),this._radioStation===5&&this._radioUrl&&this._startStreamAudio(this._radioUrl),this.getRadioState()}setRadioVolume(t){if(this._radioVolume=Math.max(0,Math.min(1,Number(t)||0)),this._radioGain&&this.ctx&&this._radioGain.gain.setTargetAtTime(this._radioVolume,this.ctx.currentTime,.04),this._streamAudio)try{this._streamAudio.volume=this.muted?0:this._radioVolume*this.volume}catch{}return this.getRadioState()}playRadioNext(){return this.setRadioStation(this._radioStation+1)}playRadioPrev(){return this.setRadioStation(this._radioStation-1)}getRadioState(){const t=sr[this._radioStation]||sr[0];return{stationIdx:this._radioStation,station:t,stations:sr,volume:this._radioVolume,url:this._radioUrl,streamStatus:this._streamStatus,playing:this._radioStation>0&&!this.muted}}_tickRadioMusic(t){if(!this.ctx||!this._radioGain||this.muted)return;const e=this._radioStation;if(e<1||e>4)return;const n=e===1?.3:e===2?.42:e===3?.38:.34;if(this._radioTimer+=t,this._radioTimer<n)return;this._radioTimer-=n;const s=Xb[e],r=Math.floor(this._radioStep/8)%s.length,a=this._radioStep%8,o=s[r],l=this._radioGain;if(a===0&&o.forEach((c,h)=>{this._playTone(c,n*(e===1?6.5:7.2),e===1?"triangle":"sine",e===3?.048:.042,null,h*.02,l)}),a===0||a===4||e===3&&(a===2||a===6)){const c=o[0]*.5;this._playTone(c,n*1.9,"sine",.085,null,0,l)}if(e===1&&a%2===0){const c=o[a/2%o.length]*2;this._playTone(c,.24,"triangle",.045,null,0,l)}else if(e===2&&(a===2||a===5||a===7)){const c=o[(a+1)%o.length]*2;this._playTone(c,.36,"sine",.04,null,0,l)}else if(e===3&&(a===3||a===6)){const c=o[(a+2)%o.length]*2;this._playTone(c,.3,"triangle",.036,null,0,l)}else if(e===4){const h=o[[0,2,1,3,2,1,0,2][a]]*(a%4===3?2:1);this._playTone(h,.28,"triangle",.055,h*.996,0,l),(a===0||a===3||a===6)&&this._playTone(a===0?115:195,.09,"sine",.05,58,0,l)}this._radioStep=(this._radioStep+1)%32}speakAnnouncement(t,e="de-DE"){if(!(this.muted||!t))try{if(typeof window>"u"||!("speechSynthesis"in window))return;window.speechSynthesis.cancel();const n=new SpeechSynthesisUtterance(String(t));n.lang=e,n.rate=.96,n.volume=Math.min(1,this.volume*.75),window.speechSynthesis.speak(n)}catch{}}setMuted(t){if(this.muted=!!t,this.masterGain&&this.ctx&&this.masterGain.gain.setTargetAtTime(this.muted?0:this.volume,this.ctx.currentTime,.04),this._streamAudio)try{this._streamAudio.volume=this.muted?0:this._radioVolume*this.volume}catch{}}setVolume(t){if(this.volume=Math.max(0,Math.min(1,Number(t)||0)),this.masterGain&&this.ctx&&!this.muted&&this.masterGain.gain.setTargetAtTime(this.volume,this.ctx.currentTime,.04),this._streamAudio&&!this.muted)try{this._streamAudio.volume=this._radioVolume*this.volume}catch{}}update(t,e,n={}){if(!this.unlocked||!this.ctx||!e)return;const s=this.ctx.currentTime,r=Math.min(Math.max(t||.016,0),.1),a=!!e.engineRunning;if(a&&!this._prevEngineRunning&&this.playStarter(),this._prevEngineRunning=a,a||e.starterCranking){const u=Math.max(200,e.rpm||550),f=24+u/2200*62,g=e.throttle||0;this._engineOsc1.frequency.setTargetAtTime(f,s,.05),this._engineOsc2.frequency.setTargetAtTime(f*1.98,s,.05),this._engineSub.frequency.setTargetAtTime(f*.5,s,.05),this._engineFilter.frequency.setTargetAtTime(140+u*.19+g*260,s,.06),this._engineGain.gain.setTargetAtTime(.16+g*.14,s,.06)}else this._engineGain.gain.setTargetAtTime(0,s,.08);const o=Math.abs(e.speedKmh||0),l=e.retarderLevel||0;if(o>6){const u=(l>0?.036*l:.008)*Math.min(1,o/35);this._retarderOsc.frequency.setTargetAtTime(220+o*14,s,.06),this._retarderGain.gain.setTargetAtTime(u,s,.06)}else this._retarderGain.gain.setTargetAtTime(0,s,.08);if(this._ebGain&&this._ebOsc&&this._ebFilter)if(!!e.engineBrakeOn&&o>10&&(e.throttle||0)<.08){const f=Math.min(1,(o-8)/48);this._ebOsc.frequency.setTargetAtTime(52+o*1.15,s,.05),this._ebFilter.frequency.setTargetAtTime(120+o*4.2,s,.06),this._ebGain.gain.setTargetAtTime(.08+f*.1,s,.06)}else this._ebGain.gain.setTargetAtTime(0,s,.08);if(this._roadGain&&this._roadFilter){const u=(n.wetness||0)*.04,f=Math.min(.16,o/75*(.09+u));this._roadFilter.frequency.setTargetAtTime(220+o*8+(n.wetness||0)*350,s,.08),this._roadGain.gain.setTargetAtTime(f,s,.08)}if(this._rainGain){const u=n.weather||"clear",f=u==="storm"?.12:u==="rain"?.07:0;this._rainGain.gain.setTargetAtTime(f,s,.25)}const c=(e.brake||0)>.2;if(this._brakeWasPressed&&!c&&o<12&&this.playBrakeHiss(),this._brakeWasPressed=c,e.indicators!==0||e.hazardOn){this._blinkTimer+=r;const u=Math.floor(this._blinkTimer*2.8)%2===0;u!==this._prevBlinkOn&&(this._prevBlinkOn=u,this.playIndicatorTick())}else this._blinkTimer=0,this._prevBlinkOn=!1;const h=e.wipersLevel||0;if(h>0){const u=h>=3?.48:h===2?.82:1.45;this._wiperTimer+=r,this._wiperTimer>=u&&(this._wiperTimer=0,this.playWiper())}else this._wiperTimer=0;const d=e.doorOpenTargets||[];for(let u=0;u<d.length;u++)this._prevDoors[u]!==void 0&&d[u]!==this._prevDoors[u]&&this.playDoorAir(d[u]>this._prevDoors[u]),this._prevDoors[u]=d[u];e.lowAirWarn||e.jackknifeWarn||e.doorInterlockActive?(this._alarmTimer+=r,this._alarmTimer>=1.4&&(this._alarmTimer=0,this.playWarningAlarm())):this._alarmTimer=0,this._tickRadioMusic(r)}dispose(){this.playHorn(!1),this._stopStreamAudio(),this.ctx&&(this.ctx.close().catch(()=>{}),this.ctx=null),this.unlocked=!1}}const eu=["#b83730","#2b5075","#d9d3c7","#356041","#6e523a","#848b94","#262b33","#bf9737","#612b38","#4e6f82"],nu=["#9ad0e6","#bfe0c8","#e8e2cc","#f0dca0","#b4c7dc"],Kb="#e6d6a2";function Yb(){const i=document.createElement("canvas");i.width=128,i.height=48;const t=i.getContext("2d");t.fillStyle="#facc15",t.fillRect(0,0,128,48),t.strokeStyle="#1f2328",t.lineWidth=4,t.strokeRect(2,2,124,44),t.fillStyle="#111827",t.font="bold 28px Arial, sans-serif",t.textAlign="center",t.textBaseline="middle",t.fillText("TAXI",64,25);const e=new me(i);return e.colorSpace=Xe,e}class Zb{constructor(t,e){this.scene=t,this.worldBuilder=e,this.group=new Ae,this.group.name="TrafficGroup",this.scene.add(this.group),this.vehicles=[],this.edges=[],this.mapId="spandau",this.year=1989,this.month=10,this.wallStanding=!0,this._wheelGeo=new Re(.3,.3,.22,12),this._wheelGeo.rotateZ(Math.PI/2),this._rimGeo=new Re(.17,.17,.24,10),this._rimGeo.rotateZ(Math.PI/2),this._busWheelGeo=new Re(.48,.48,.28,12),this._busWheelGeo.rotateZ(Math.PI/2),this._busRimGeo=new Re(.28,.28,.3,10),this._busRimGeo.rotateZ(Math.PI/2),this._wheelMat=new st({color:"#191b1e",roughness:.92}),this._rimMat=new st({color:"#cfd6dc",roughness:.28,metalness:.78}),this._trimDarkMat=new st({color:"#1f2328",roughness:.78,metalness:.15}),this._chromeMat=new st({color:"#dce2e8",roughness:.18,metalness:.92}),this._glassMat=new Mn({color:"#1f3042",roughness:.1,metalness:.2,clearcoat:.6,envMapIntensity:1.2}),this._headLightMat=new st({color:"#fff8d6",emissive:"#ffea99",emissiveIntensity:0}),this._tailLightMat=new st({color:"#7a1212",emissive:"#ef4444",emissiveIntensity:.35}),this._taxiSignTex=Yb(),this._taxiSignMat=new st({map:this._taxiSignTex,emissive:"#facc15",emissiveMap:this._taxiSignTex,emissiveIntensity:.45,roughness:.35}),this._destMat=new ti({color:"#f5b025"}),this._disposables=[]}_track(t){return t&&this._disposables.push(t),t}_clear(){for(;this.group.children.length>0;)this.group.remove(this.group.children[0]);for(const t of this._disposables)t&&typeof t.dispose=="function"&&t.dispose();this._disposables=[],this.vehicles=[],this.edges=[]}_buildRoadGraph(t,e,n){const s=t.id==="spandau"&&Fi(e,n);this.wallStanding=s;const r=mf(t.id,e,n),a=[];for(const o of t.roads){if(e<o.chronoMinYear||e>o.chronoMaxYear||s&&(o.id==="falkensee-extension"||o.id==="falkensee-turn"||o.id==="stadtgrenze-turn"))continue;const l=o.points,c=o.lanes>=4?3.2:2.85;for(let h=0;h<l.length-1;h++){let d=[l[h][0],l[h][1]],u=[l[h+1][0],l[h+1][1]];if(r&&d[1]>=r.zMin&&d[1]<=r.zMax&&u[1]>=r.zMin&&u[1]<=r.zMax){const g=r.x+14;if(d[0]<g&&u[0]<g)continue;Math.min(d[0],u[0])<g&&Math.max(d[0],u[0])>g&&(d[0]<u[0]?d[0]=g:u[0]=g)}if(s&&Math.abs(d[1]-360)<40&&(d[0]<-975||u[0]<-975))continue;const f=Math.hypot(u[0]-d[0],u[1]-d[1]);f<12||(a.push({a:d,b:u,len:f,laneOff:c,roadId:o.id}),o.oneWay||a.push({a:[u[0],u[1]],b:[d[0],d[1]],len:f,laneOff:c,roadId:o.id}))}}for(let o=0;o<a.length;o++){const l=a[o],c=(l.b[0]-l.a[0])/l.len,h=(l.b[1]-l.a[1])/l.len;l.dx=c,l.dz=h,l.next=[],l.reverse=-1;for(let d=0;d<a.length;d++){if(o===d)continue;const u=a[d];if(Math.hypot(u.a[0]-l.b[0],u.a[1]-l.b[1])<10.5){const g=(u.b[0]-u.a[0])/u.len,y=(u.b[1]-u.a[1])/u.len;c*g+h*y<-.92?l.reverse=d:l.next.push(d)}}}this.edges=a}_addWheel(t,e,n,s,r,a){const o=new Ae;o.position.set(e,n,s);const l=new B(r?this._busWheelGeo:this._wheelGeo,this._wheelMat),c=new B(r?this._busRimGeo:this._rimGeo,this._rimMat);o.add(l,c),t.add(o),a.push(o)}_addCarLightsAndBumpers(t,e,n,s=.36,r=.6,a=!1){const o=this._track(new rt(e*1.03,.14,.18)),l=new B(o,a?this._chromeMat:this._trimDarkMat);l.position.set(0,s,n*.5+.02);const c=new B(o,a?this._chromeMat:this._trimDarkMat);c.position.set(0,s,-n*.5-.02),t.add(l,c);const h=new B(this._track(new rt(e*.52,.22,.06)),a?this._chromeMat:this._trimDarkMat);h.position.set(0,r,n*.5+.02),t.add(h);const d=this._track(new rt(.24,.15,.08)),u=this._track(new rt(.26,.15,.08));for(const g of[-e*.35,e*.35]){const y=new B(d,this._headLightMat);y.position.set(g,r,n*.5+.025);const m=new B(u,this._tailLightMat);m.position.set(g,r+.02,-n*.5-.025),t.add(y,m)}const f=this._track(new rt(.16,.1,.1));for(const g of[-e*.54,e*.54]){const y=new B(f,this._trimDarkMat);y.position.set(g,.96,n*.12),t.add(y)}}_createCarMesh(t,e){const n=new Ae,s=this._track(new Mn({color:e,roughness:.34,metalness:.16,clearcoat:.62,clearcoatRoughness:.2,envMapIntensity:1.1})),r=[];if(t==="trabant"){const g=new B(this._track(new rt(1.5,.54,3.55)),s);g.position.y=.5,g.castShadow=!0;const y=new B(this._track(new rt(1.5*.94,.12,1)),s);y.position.set(0,.78,3.55*.32),y.rotation.x=.08;const m=new B(this._track(new rt(1.5*.92,.1,.62)),s);m.position.set(0,.76,-3.55*.38),m.rotation.x=-.06;const p=new B(this._track(new rt(1.5*.86,.52,1.72)),this._glassMat);p.position.set(0,1.04,-.1);const b=this._track(new Mn({color:"#ebe6d8",roughness:.38,clearcoat:.45})),_=new B(this._track(new rt(1.5*.87,.08,1.66)),b);_.position.set(0,1.34,-.1),n.add(g,y,m,p,_),this._addCarLightsAndBumpers(n,1.5,3.55,.36,.58,!1);for(const[v,S]of[[-1.5*.46,1.08],[1.5*.46,1.08],[-1.5*.46,-1.04],[1.5*.46,-1.04]])this._addWheel(n,v,.3,S,!1,r);return{root:n,wheels:r,len:3.55,width:1.5}}if(t==="van"){const g=new B(this._track(new rt(1.98,1.88,4.223)),s);g.position.set(0,1.32,-5.15*.09),g.castShadow=!0;const y=new B(this._track(new rt(1.98*.96,.88,5.15*.22)),s);y.position.set(0,.82,5.15*.39),y.castShadow=!0;const m=new B(this._track(new rt(1.98*.88,.72,.14)),this._glassMat);m.position.set(0,1.62,5.15*.32),m.rotation.x=-.18;const p=new B(this._track(new rt(1.98+.03,.62,1)),this._glassMat);p.position.set(0,1.6,5.15*.14),n.add(g,y,m,p),this._addCarLightsAndBumpers(n,1.98,5.15,.4,.72,!1);for(const[b,_]of[[-1.98*.46,1.65],[1.98*.46,1.65],[-1.98*.46,-1.55],[1.98*.46,-1.55]])this._addWheel(n,b,.3,_,!1,r);return{root:n,wheels:r,len:5.15,width:1.98}}if(t==="aiBus"||t==="aiBusDD"){const u=t==="aiBusDD",f=u?11.2:11.6,g=2.48,y=u?3.85:2.85,m=new B(this._track(new rt(g,y,f)),s);m.position.set(0,y*.5+.36,0),m.castShadow=!0,n.add(m);const p=new B(this._track(new rt(g+.04,.42,f+.04)),this._trimDarkMat);p.position.set(0,.55,0),n.add(p);const b=new B(this._track(new rt(g+.05,1.05,f-.5)),this._glassMat);if(b.position.set(0,1.95,0),n.add(b),u){const v=new B(this._track(new rt(g+.05,.9,f-.6)),this._glassMat);v.position.set(0,3.35,0),n.add(v)}for(const v of[-2.8,.4,3.2]){const S=new B(this._track(new rt(.75,.14,.85)),this._trimDarkMat);S.position.set(0,y+.42,v),n.add(S)}const _=new B(this._track(new rt(1.62,.36,.08)),this._destMat);_.position.set(0,u?2.66:2.75,f*.5+.04),n.add(_);for(const[v,S]of[[-1.18,3.25],[1.18,3.25],[-1.18,-2.55],[1.18,-2.55]])this._addWheel(n,v,.48,S,!0,r);for(const v of[-.9,.9]){const S=new B(this._track(new rt(.34,.2,.08)),this._headLightMat);S.position.set(v,.82,f*.5+.03);const w=new B(this._track(new rt(.34,.22,.08)),this._tailLightMat);w.position.set(v,.96,-f*.5-.03),n.add(S,w)}return{root:n,wheels:r,len:f,width:g}}if(t==="mercedes"||t==="taxi"){const g=new B(this._track(new rt(1.78,.58,4.72)),s);g.position.y=.54,g.castShadow=!0;const y=new B(this._track(new rt(1.78*.95,.14,1.48)),s);y.position.set(0,.86,1.46),y.rotation.x=.05;const m=new B(this._track(new rt(1.78*.94,.12,1.02)),s);m.position.set(0,.84,-1.72),m.rotation.x=-.05;const p=new B(this._track(new rt(1.78*.86,.54,2.02)),this._glassMat);p.position.set(0,1.12,-.22);const b=new B(this._track(new rt(1.78*.85,.08,1.76)),s);if(b.position.set(0,1.42,-.22),n.add(g,y,m,p,b),t==="taxi"){const _=new B(this._track(new rt(.58,.22,.2)),this._taxiSignMat);_.position.set(0,1.56,.08),n.add(_)}this._addCarLightsAndBumpers(n,1.78,4.72,.38,.64,!0);for(const[_,v]of[[-1.78*.46,1.42],[1.78*.46,1.42],[-1.78*.46,-1.36],[1.78*.46,-1.36]])this._addWheel(n,_,.3,v,!1,r);return{root:n,wheels:r,len:4.72,width:1.78}}if(t==="kadett"){const g=new B(this._track(new rt(1.68,.54,4.18)),s);g.position.y=.5,g.castShadow=!0;const y=new B(this._track(new rt(1.68*.94,.14,1.24)),s);y.position.set(0,.78,1.32),y.rotation.x=.11;const m=new B(this._track(new rt(1.68*.86,.54,2.08)),this._glassMat);m.position.set(0,1.04,-.26);const p=new B(this._track(new rt(1.68*.85,.08,1.62)),s);p.position.set(0,1.34,-.18),n.add(g,y,m,p),this._addCarLightsAndBumpers(n,1.68,4.18,.36,.58,!1);for(const[b,_]of[[-1.68*.46,1.24],[1.68*.46,1.24],[-1.68*.46,-1.24],[1.68*.46,-1.24]])this._addWheel(n,b,.3,_,!1,r);return{root:n,wheels:r,len:4.18,width:1.68}}const a=3.98,o=1.68,l=new B(this._track(new rt(o,.56,a)),s);l.position.y=.52,l.castShadow=!0;const c=new B(this._track(new rt(o*.94,.12,1.12)),s);c.position.set(0,.82,1.32),c.rotation.x=.09;const h=new B(this._track(new rt(o*.88,.56,2.18)),this._glassMat);h.position.set(0,1.08,-.46);const d=new B(this._track(new rt(o*.87,.08,1.98)),s);d.position.set(0,1.4,-.48),n.add(l,c,h,d),this._addCarLightsAndBumpers(n,o,a,.36,.6,!1);for(const[u,f]of[[-o*.46,1.18],[o*.46,1.18],[-o*.46,-1.22],[o*.46,-1.22]])this._addWheel(n,u,.3,f,!1,r);return{root:n,wheels:r,len:a,width:o}}init({mapId:t="spandau",year:e=1989,month:n=10,maxCars:s=24,maxAiBuses:r=4}={}){this._clear(),this.mapId=t,this.year=e,this.month=n;const a=Ln(t);if(this._buildRoadGraph(a,e,n),this.edges.length===0)return;const o=wr(e,n),l=t!=="spandau"?0:o==="mauerfall"?.44:o==="unified"?.22:.04,c=s+r;for(let d=0;d<s;d++){const u=Math.random();let f="golf";u<l?f="trabant":u<l+.14?f="van":u<l+.24?f="taxi":u<l+.48?f="mercedes":u<l+.72?f="kadett":f="golf";const g=f==="trabant"?nu[Math.floor(Math.random()*nu.length)]:f==="taxi"?Kb:eu[Math.floor(Math.random()*eu.length)];this._spawnVehicle(f,g,d,c,!1)}const h=e>=1994?"#f2c200":"#d8b44e";for(let d=0;d<r;d++){const u=d%2===0?"aiBusDD":"aiBus";this._spawnVehicle(u,h,s+d,c,!0)}}_spawnVehicle(t,e,n,s,r){const a=Math.floor(n/Math.max(1,s)*this.edges.length)%this.edges.length,o=this.edges[a],l=.18+Math.random()*.64,c=this._createCarMesh(t,e),h=-o.dz,d=o.dx,u=o.a[0]+(o.b[0]-o.a[0])*l+h*o.laneOff,f=o.a[1]+(o.b[1]-o.a[1])*l+d*o.laneOff,g=Math.atan2(o.dx,o.dz);c.root.position.set(u,0,f),c.root.rotation.y=g,this.group.add(c.root),this.vehicles.push({type:t,isBus:r,root:c.root,wheels:c.wheels,len:c.len,width:c.width,edgeIndex:a,progress:l*o.len,x:u,z:f,yaw:g,cruiseSpeed:r?9.5+Math.random()*2:t==="trabant"?8.6+Math.random()*2.4:10.6+Math.random()*3.8,speed:7})}update(t,e=null,n=!1,s=0){const r=Math.min(Math.max(t||0,0),.05);this._headLightMat.emissiveIntensity=n?2.6:0,this._tailLightMat.emissiveIntensity=n?1.9:.35,this._taxiSignMat.emissiveIntensity=n?1.8:.45;const a=this.worldBuilder?this.worldBuilder.getTrafficLights():[];for(let o=0;o<this.vehicles.length;o++){const l=this.vehicles[o],c=this.edges[l.edgeIndex];if(!c)continue;let h=l.cruiseSpeed;for(const _ of a){const v=_.x-l.x,S=_.z-l.z,w=v*c.dx+S*c.dz,E=Math.abs(-v*c.dz+S*c.dx);if(w>10.5&&w<24&&E<7){const k=this.worldBuilder.getTrafficLightState(_.id,c.dx,c.dz);if(k==="red"||k==="amber"){h=0;break}}}if(e&&Number.isFinite(e.x)){const _=e.x-l.x,v=e.z-l.z,S=_*c.dx+v*c.dz,w=Math.abs(-_*c.dz+v*c.dx),E=l.len*.5+12.8;S>0&&S<E+14&&w<3.8&&(S<E+1.5?h=0:h=Math.min(h,4))}for(let _=0;_<this.vehicles.length;_++){if(o===_)continue;const v=this.vehicles[_],S=v.x-l.x,w=v.z-l.z,E=S*c.dx+w*c.dz;if(E<=0||E>24)continue;if(Math.abs(-S*c.dz+w*c.dx)<2.8){const x=(l.len+v.len)*.5+4.8;if(E<x){h=0;break}else h=Math.min(h,v.speed*.85)}}const d=h>l.speed?4.5:8.5;if(l.speed<h?l.speed=Math.min(h,l.speed+d*r):l.speed=Math.max(h,l.speed-d*r),l.progress+=l.speed*r,l.progress>=c.len){const _=l.progress-c.len;c.next.length>0?l.edgeIndex=c.next[Math.floor(Math.random()*c.next.length)]:c.reverse>=0?l.edgeIndex=c.reverse:l.edgeIndex=Math.floor(Math.random()*this.edges.length),l.progress=Math.min(_,1)}const u=this.edges[l.edgeIndex],f=Math.max(0,Math.min(1,l.progress/u.len)),g=-u.dz,y=u.dx;l.x=u.a[0]+(u.b[0]-u.a[0])*f+g*u.laneOff,l.z=u.a[1]+(u.b[1]-u.a[1])*f+y*u.laneOff;let p=Math.atan2(u.dx,u.dz)-l.yaw;for(;p>Math.PI;)p-=Math.PI*2;for(;p<-Math.PI;)p+=Math.PI*2;l.yaw+=p*Math.min(1,r*6.5),l.root.position.set(l.x,0,l.z),l.root.rotation.y=l.yaw;const b=l.speed*r/(l.isBus?.48:.3);for(const _ of l.wheels)_.rotation.x+=b}}checkCollisionWithPlayer(t,e){if(!t||!Number.isFinite(t.x)||!Number.isFinite(t.z))return{hit:!1,impulseX:0,impulseZ:0,speedDiff:0};const n=Math.sin(t.yaw||0),s=Math.cos(t.yaw||0),r=(e?e.width:2.5)*.55,a=[];if(e&&e.articulated)if(a.push([t.x+n*3.6,t.z+s*3.6]),a.push([t.x,t.z]),Number.isFinite(t.trailerX)&&Number.isFinite(t.trailerZ)){const o=Number.isFinite(t.trailerYaw)?t.trailerYaw:t.yaw||0;a.push([t.trailerX,t.trailerZ]),a.push([t.trailerX-Math.sin(o)*2.2,t.trailerZ-Math.cos(o)*2.2])}else{const o=(t.yaw||0)-(t.articulationAngleRad||0);a.push([t.x-n*3.5,t.z-s*3.5]),a.push([t.x-n*4.4-Math.sin(o)*3,t.z-s*4.4-Math.cos(o)*3])}else a.push([t.x+n*3.2,t.z+s*3.2]),a.push([t.x,t.z]),a.push([t.x-n*3.2,t.z-s*3.2]);for(const o of this.vehicles){const l=Math.max(o.width*.55,o.len*.34),c=r+l;for(const[h,d]of a){const u=h-o.x,f=d-o.z,g=Math.hypot(u,f);if(g<c&&g>1e-4){const y=u/g,m=f/g,p=Math.abs((t.speedMs||0)-o.speed*.5);return{hit:!0,impulseX:y*1.4,impulseZ:m*1.4,speedDiff:p}}}}return{hit:!1,impulseX:0,impulseZ:0,speedDiff:0}}dispose(){this._clear(),this._wheelGeo.dispose(),this._rimGeo.dispose(),this._busWheelGeo.dispose(),this._busRimGeo.dispose(),this._wheelMat.dispose(),this._rimMat.dispose(),this._trimDarkMat.dispose(),this._chromeMat.dispose(),this._glassMat.dispose(),this._headLightMat.dispose(),this._tailLightMat.dispose(),this._taxiSignTex.dispose(),this._taxiSignMat.dispose(),this._destMat.dispose(),this.scene.remove(this.group)}}const Jb={idle:5,linie:5,route:2,ziel:3};function iu(i){const t=String(i??"").replace(/\s+/g," ");return t.length>=16?t.slice(0,16):t.padEnd(16," ")}class jb{constructor(){this.mapId="spandau",this.year=1989,this.month=10,this.onDisplayChange=null,this.onAnnouncement=null,this.powered=!0,this.buffer="",this.mode="idle",this.linieKurs="",this.routeCode="",this.zielCode="",this.lineText="",this.destName="",this.destSubtitle="",this.stops=[],this.currentStopIndex=0,this.activeRoute=null,this.displayDirty=!1,this.lastGongText="",this.statusMessage="",this.statusTimer=null}configure({mapId:t="spandau",year:e=1989,month:n=10,routeId:s=null,onDisplayChange:r=null,onAnnouncement:a=null}={}){if(this.mapId=t,this.year=e,this.month=n,this.onDisplayChange=typeof r=="function"?r:null,this.onAnnouncement=typeof a=="function"?a:null,this.powered=!0,this.buffer="",this.mode="idle",this.linieKurs="",this.routeCode="",this.zielCode="",this.lineText="",this.destName="BETRIEBSFAHRT",this.destSubtitle="",this.stops=[],this.currentStopIndex=0,this.activeRoute=null,this.displayDirty=!0,this.lastGongText="",this.statusMessage="",s){const o=In(this.mapId,s,this.year,this.month);o&&(this.activeRoute=o,this.stops=o.stops||[])}this._emitDisplay()}setPowered(t){this.powered=!!t,this.powered||(this.mode="idle",this.buffer=""),this._emitDisplay()}pressKey(t){if(!this.powered)return this.getState();const e=String(t??"").toUpperCase().trim();if(/^[0-9]$/.test(e)){const n=Jb[this.mode]||5;return this.buffer.length<n&&(this.buffer+=e),this.statusMessage="",this.getState()}switch(e){case"LINIE":this.mode="linie",this.buffer="",this.statusMessage="";break;case"ROUTE":this.mode="route",this.buffer="",this.statusMessage="";break;case"ZIEL":this.mode="ziel",this.buffer="",this.statusMessage="";break;case"CLR":this.buffer.length>0?this.buffer="":this.mode="idle",this.statusMessage="";break;case"ENTER":this._commitBuffer();break;case"NEXT":this.advanceStop();break;case"PREV":this.prevStop();break;case"ANSA":this._triggerStopAnnouncement();break}return this.getState()}_commitBuffer(){if(this.mode==="linie"){if(!this.buffer){this.mode="idle";return}this.buffer.length<=3?this.linieKurs=`${this.buffer.padStart(3,"0")}01`:this.linieKurs=this.buffer.padStart(5,"0").slice(-5),this.buffer="",this.mode="idle",this.displayDirty=!0;const t=Gd(this.mapId,this.linieKurs,this.routeCode||"01",this.year,this.month);t?(this.lineText=t.line,this.routeCode?this._applyResolvedRoute(t,!0):(this.statusMessage="ROUTE EINGEBEN",this._emitDisplay())):(this.lineText=this.linieKurs.slice(0,3).replace(/^0+/,"")||"0",this.statusMessage="UNBEK. LINIE",this._emitDisplay());return}if(this.mode==="route"){if(!this.buffer){this.mode="idle";return}this.routeCode=this.buffer.padStart(2,"0").slice(-2),this.buffer="",this.mode="idle";const t=Gd(this.mapId,this.linieKurs,this.routeCode,this.year,this.month);t?this._applyResolvedRoute(t,!0):this.statusMessage="FALSCHE ROUTE";return}if(this.mode==="ziel"){if(!this.buffer){this.mode="idle";return}const t=this.buffer.padStart(3,"0").slice(-3);this.zielCode=t,this.buffer="",this.mode="idle";const n=Ln(this.mapId).routes.find(s=>String(s.zielCode).padStart(3,"0")===t);if(n){const s=In(this.mapId,n.id,this.year,this.month);this.destName=s.destName,this.destSubtitle=s.destSubtitle||"",this.lineText||(this.lineText=s.line),this.displayDirty=!1,this._emitDisplay(),this._emitAnnouncement(`Ziel eingestellt: ${this.destName}`)}else t==="000"?(this.destName="BETRIEBSFAHRT",this.destSubtitle="",this.lineText="",this.displayDirty=!1,this._emitDisplay()):this.statusMessage="FALSCHES ZIEL";return}this.displayDirty&&(this.displayDirty=!1,this._emitDisplay())}autoProgram(t){this.powered||(this.powered=!0);const e=Ln(this.mapId),n=t||this.activeRoute?.id||e.routes[0]?.id,s=In(this.mapId,n,this.year,this.month);return s?(this.mode="idle",this.buffer="",this.statusMessage="",this._applyResolvedRoute(s,!0),this.getState()):this.getState()}_applyResolvedRoute(t,e=!1){this.activeRoute=t,this.linieKurs=t.ibisCode||`${String(t.line).padStart(3,"0")}01`,this.routeCode=String(t.routeCode||"01").padStart(2,"0"),this.zielCode=String(t.zielCode||"001").padStart(3,"0"),this.lineText=String(t.line||""),this.destName=t.destName||"",this.destSubtitle=t.destSubtitle||"",this.stops=Array.isArray(t.stops)?t.stops:[],this.currentStopIndex=0,this.displayDirty=!1,this.statusMessage="",this._emitDisplay(),e&&this._triggerStopAnnouncement()}advanceStop(){return this.stops.length?(this.currentStopIndex<this.stops.length-1?(this.currentStopIndex+=1,this._emitDisplay(),this._triggerStopAnnouncement()):this._triggerStopAnnouncement(),this.getState()):this.getState()}prevStop(){return this.stops.length?(this.currentStopIndex>0&&(this.currentStopIndex-=1,this._emitDisplay(),this._triggerStopAnnouncement()),this.getState()):this.getState()}setStopIndex(t){if(!this.stops.length)return;const e=Math.max(0,Math.min(this.stops.length-1,Math.floor(t)));e!==this.currentStopIndex&&(this.currentStopIndex=e,this._emitDisplay())}_triggerStopAnnouncement(){const t=this.stops[this.currentStopIndex];if(!t){this.lastGongText=this.destName?`Ziel: ${this.destName}`:"Gong",this._emitAnnouncement(this.lastGongText);return}const n=this.currentStopIndex===this.stops.length-1?`Nächster Halt: ${t.name}. Endstelle, bitte alle aussteigen.`:`Nächster Halt: ${t.name}`;this.lastGongText=n,this._emitAnnouncement(n)}_emitDisplay(){if(!this.onDisplayChange)return;const t=this.stops[this.currentStopIndex];try{this.onDisplayChange({line:this.powered&&this.lineText||"",destName:this.powered&&this.destName||"",destSubtitle:this.powered&&this.destSubtitle||"",nextStop:this.powered&&(t?.name||this.destName)||"",routeCode:this.routeCode,zielCode:this.zielCode})}catch(e){console.warn("IBISSystem onDisplayChange error:",e)}}_emitAnnouncement(t){if(!(!this.onAnnouncement||!t))try{this.onAnnouncement(t)}catch(e){console.warn("IBISSystem onAnnouncement error:",e)}}getState(){const t=this.stops[this.currentStopIndex]||null,e=t?.name||"",n=this.stops[this.stops.length-1]?.name||this.destName||"";let s="",r="";if(!this.powered)s="",r="";else if(this.mode==="linie")s="LINIE/KURS:",r=`> ${this.buffer}_`;else if(this.mode==="route")s="ROUTE:",r=`> ${this.buffer}_`;else if(this.mode==="ziel")s="ZIEL:",r=`> ${this.buffer}_`;else{const a=this.linieKurs||"-----",o=this.routeCode||"--",l=this.lineText||"";s=`L:${a} R:${o} ${l}`.trim(),this.statusMessage?r=this.statusMessage:t?r=`${String(this.currentStopIndex+1).padStart(2,"0")} ${t.name}`:this.destName?r=this.destName:r="BEREIT"}return{powered:this.powered,buffer:this.buffer,mode:this.mode,linieKurs:this.linieKurs,routeCode:this.routeCode,zielCode:this.zielCode,lineText:this.lineText,destName:this.destName,destSubtitle:this.destSubtitle,stops:this.stops,currentStopIndex:this.currentStopIndex,activeRoute:this.activeRoute,displayDirty:this.displayDirty,lastGongText:this.lastGongText,nextStopName:e,terminusName:n,screenLine1:iu(s),screenLine2:iu(r)}}}let Qb=1;class t1{constructor({autoMode:t=!1,onEvent:e=null}={}){this.autoMode=!!t,this.onEvent=typeof e=="function"?e:null,this.queue=[],this.selectedTicketId=null,this.givenCoinsPf=0,this.coinCounts={},this.autoTimer=0,this.lastResult=null,this.stats={issuedCount:0,correctCount:0,errorCount:0,revenuePf:0}}setAutoMode(t){this.autoMode=!!t,this.autoTimer=0}enqueueCustomer(t="Fahrgast"){const e=vb(),n={id:Qb++,passengerName:t,ticketId:e.ticketId,ticket:e.ticket,paidPf:e.paidPf,changeDuePf:e.changeDuePf,createdAt:Date.now()};return this.queue.push(n),this.queue.length===1&&(this.autoTimer=0,this.selectedTicketId=null,this.clearCoins()),this._emit("customerEnqueued",{customer:n,queueLength:this.queue.length}),n}selectTicket(t){const e=Hd(t);return e?(this.selectedTicketId=e.id,this._emit("ticketSelected",{ticket:e}),e):null}addCoin(t){const e=Math.round(Number(t)||0);return e<=0?this.givenCoinsPf:(this.givenCoinsPf+=e,this.coinCounts[e]=(this.coinCounts[e]||0)+1,this._emit("coinAdded",{valuePf:e,givenCoinsPf:this.givenCoinsPf}),this.givenCoinsPf)}removeCoin(t){const e=Math.round(Number(t)||0);if(e<=0)return this.givenCoinsPf;const n=this.coinCounts[e]||0;return n>0&&(this.coinCounts[e]=n-1,this.coinCounts[e]===0&&delete this.coinCounts[e],this.givenCoinsPf=Math.max(0,this.givenCoinsPf-e),this._emit("coinRemoved",{valuePf:e,givenCoinsPf:this.givenCoinsPf})),this.givenCoinsPf}clearCoins(){this.givenCoinsPf=0,this.coinCounts={},this._emit("coinsCleared",{givenCoinsPf:0})}issueTicket(){const t=this.getCurrentCustomer();if(!t)return{ok:!1,messageKey:"noCustomer",penalty:0,changeDiffPf:0};const n=this.selectedTicketId===t.ticketId,s=this.givenCoinsPf-t.changeDuePf,r=s===0;this.stats.issuedCount+=1;let a;if(n&&r)this.stats.correctCount+=1,this.stats.revenuePf+=t.ticket.pricePf,a={ok:!0,messageKey:"ticketOk",penalty:0,changeDiffPf:0,revenuePf:t.ticket.pricePf,customer:t};else if(!n)this.stats.errorCount+=1,this.stats.revenuePf+=Math.max(0,t.ticket.pricePf-Math.max(0,s)),a={ok:!1,messageKey:"wrongTicket",penalty:r?10:15,changeDiffPf:s,revenuePf:t.ticket.pricePf,customer:t};else{this.stats.errorCount+=1;const o=Math.max(0,s);this.stats.revenuePf+=Math.max(0,t.ticket.pricePf-o),a={ok:!1,messageKey:"wrongChange",penalty:8,changeDiffPf:s,revenuePf:t.ticket.pricePf,customer:t}}return this.queue.shift(),this.selectedTicketId=null,this.givenCoinsPf=0,this.coinCounts={},this.autoTimer=0,this.lastResult=a,this._emit("ticketIssued",a),a}autoServe(t){if(!this.autoMode)return null;const e=this.getCurrentCustomer();if(!e)return this.autoTimer=0,null;if(typeof t=="number"&&t>0&&(this.autoTimer+=t,this.autoTimer<1.1))return null;this.selectedTicketId=e.ticketId,this.givenCoinsPf=e.changeDuePf,this.coinCounts={};let n=e.changeDuePf;for(const s of[500,200,100,50,10,5]){const r=Math.floor(n/s);r>0&&(this.coinCounts[s]=r,n-=r*s)}return this.issueTicket()}getCurrentCustomer(){return this.queue[0]||null}getSelectedTicket(){return this.selectedTicketId?Hd(this.selectedTicketId):null}getGivenCoinsPf(){return this.givenCoinsPf}getCoinCounts(){return{...this.coinCounts}}getQueueLength(){return this.queue.length}getStats(){const{issuedCount:t,correctCount:e,errorCount:n,revenuePf:s}=this.stats,r=t>0?Math.round(e/t*100):100;return{issuedCount:t,correctCount:e,errorCount:n,revenuePf:s,revenueDM:Math.round(s)/100,revenueFormatted:ar(s),queueLength:this.queue.length,accuracyPct:r}}reset(){this.queue=[],this.selectedTicketId=null,this.givenCoinsPf=0,this.coinCounts={},this.autoTimer=0,this.lastResult=null,this.stats={issuedCount:0,correctCount:0,errorCount:0,revenuePf:0},this._emit("reset",{})}_emit(t,e){if(this.onEvent)try{this.onEvent(t,e)}catch(n){console.warn("TicketSystem onEvent error:",n)}}}const xf="omsi2_career_v1",su=18,e1=2.8;function ru(){try{if(typeof localStorage>"u")return[];const i=localStorage.getItem(xf);if(!i)return[];const t=JSON.parse(i);return Array.isArray(t)?t:[]}catch{return[]}}function n1(i){try{if(typeof localStorage>"u")return;const t=i.slice(0,50);localStorage.setItem(xf,JSON.stringify(t))}catch{}}function i1(i){return i>=95?"A+":i>=88?"A":i>=76?"B":i>=62?"C":i>=48?"D":"F"}class s1{constructor(){this.mapId="spandau",this.routeId="line5_out",this.year=1989,this.month=10,this.line="",this.destName="",this.startClockSec=8*3600,this.clockSec=this.startClockSec,this.elapsedSec=0,this.stops=[],this.currentStopIndex=0,this.stopsServed=0,this.delaySec=0,this.maxDelaySec=0,this.delaySamples=[],this.comfortEvents={harshBrake:0,sharpTurn:0,curb:0,collision:0,complaint:0},this.comfortPenalty=0,this.redLights=0,this.ticketsIssued=0,this.ticketErrors=0,this.revenuePf=0,this.shiftFinished=!1,this.shiftSaved=!1,this.cachedAuswertung=null,this.onStopServed=null}configure({mapId:t="spandau",routeId:e=null,year:n=1989,month:s=10,startClockSec:r=8*3600,onStopServed:a=null}={}){this.mapId=t,this.year=n,this.month=s,this.startClockSec=Number.isFinite(r)?r:8*3600,this.onStopServed=typeof a=="function"?a:null;const o=In(t,e,n,s);this.routeId=o.id,this.line=o.line,this.destName=o.destName,this.stops=(o.stops||[]).map((l,c)=>({...l,index:c,scheduledSec:this.startClockSec+(l.offsetSec||0),arrived:!1,served:!1,actualArrivalSec:null,delaySec:0,distanceM:0})),this.reset()}reset(){this.clockSec=this.startClockSec,this.elapsedSec=0,this.currentStopIndex=0,this.stopsServed=0,this.delaySec=0,this.maxDelaySec=0,this.delaySamples=[];for(const t of this.stops)t.arrived=!1,t.served=!1,t.actualArrivalSec=null,t.delaySec=0,t.distanceM=0;this.comfortEvents={harshBrake:0,sharpTurn:0,curb:0,collision:0,complaint:0},this.comfortPenalty=0,this.redLights=0,this.ticketsIssued=0,this.ticketErrors=0,this.revenuePf=0,this.shiftFinished=!1,this.shiftSaved=!1,this.cachedAuswertung=null}update(t,e,n=!1,s=0){const r=Math.min(Math.max(Number(t)||0,0),.1);if(this.shiftFinished)return this.getNextStop();this.elapsedSec+=r,this.clockSec=this.startClockSec+this.elapsedSec;const a=this.stops[this.currentStopIndex];if(!a||!e)return a||null;const o=e.x-a.x,l=e.z-a.z,c=Math.hypot(o,l);if(a.distanceM=c,this.currentStopIndex===0||c<=su)this.delaySec=Math.round(this.clockSec-a.scheduledSec);else{const h=this.stops[this.currentStopIndex-1],d=Math.max(10,Math.hypot(a.x-h.x,a.z-h.z)),u=Math.max(0,Math.min(1,1-c/d)),f=h.scheduledSec+(a.scheduledSec-h.scheduledSec)*u;this.delaySec=Math.round(this.clockSec-f)}return c<=su&&(a.arrived=!0,Math.abs(s)<=e1&&n&&!a.served&&this._markStopServed(a)),this.getNextStop()}_markStopServed(t){t.served=!0,t.actualArrivalSec=this.clockSec,t.delaySec=Math.round(this.clockSec-t.scheduledSec),this.delaySec=t.delaySec,this.stopsServed+=1;const e=Math.abs(t.delaySec);if(e>this.maxDelaySec&&(this.maxDelaySec=e),this.delaySamples.push(t.delaySec),this.onStopServed)try{this.onStopServed(t,this.currentStopIndex)}catch(n){console.warn("TimetableSystem onStopServed error:",n)}this.currentStopIndex<this.stops.length-1?this.currentStopIndex+=1:this.finishShift()}recordComfortEvent(t,e=1){const n=Math.max(.1,Number(e)||1);switch(t){case"harshBrake":this.comfortEvents.harshBrake+=1,this.comfortPenalty+=4*n;break;case"sharpTurn":this.comfortEvents.sharpTurn+=1,this.comfortPenalty+=3.5*n;break;case"curb":this.comfortEvents.curb+=1,this.comfortPenalty+=5*n;break;case"collision":this.comfortEvents.collision+=1,this.comfortPenalty+=12*n;break;case"complaint":this.comfortEvents.complaint+=1,this.comfortPenalty+=3*n;break;default:this.comfortPenalty+=2*n;break}}recordRedLightViolation(){this.redLights+=1}recordTicketResult(t,e=0){this.ticketsIssued+=1,t||(this.ticketErrors+=1),Number.isFinite(e)&&e>0&&(this.revenuePf+=Math.round(e))}setRevenueDM(t){const e=Number(t);Number.isFinite(e)&&e>=0&&(this.revenuePf=Math.round(e*100))}finishShift(){this.shiftFinished=!0;const t=this.getAuswertung();if(this.cachedAuswertung=t,!this.shiftSaved){this.shiftSaved=!0;const e=ru();e.unshift({id:`${Date.now()}-${Math.random().toString(36).slice(2,6)}`,ts:Date.now(),mapId:this.mapId,routeId:this.routeId,line:this.line,destName:this.destName,year:this.year,month:this.month,...t}),n1(e)}return t}getAuswertung(){const t=this.stops.length;let e=100;if(this.delaySamples.length>0){let l=0;for(const c of this.delaySamples)c>=-30&&c<=90?l+=100:c<-30?l+=Math.max(0,100-Math.abs(c+30)*.65):l+=Math.max(0,100-(c-90)*.5);e=Math.round(l/this.delaySamples.length)}else t>0&&this.stopsServed===0&&(e=50);if(t>0){const l=Math.min(1,this.stopsServed/t);e=Math.round(e*(.45+.55*l))}const n=Math.max(0,Math.min(100,Math.round(100-this.comfortPenalty))),s=this.ticketsIssued>0?Math.max(0,Math.min(100,Math.round((this.ticketsIssued-this.ticketErrors)/this.ticketsIssued*100))):100,r=this.redLights*18+this.comfortEvents.collision*15+this.comfortEvents.curb*2,a=Math.max(0,Math.min(100,Math.round(100-r))),o=Math.max(0,Math.min(100,Math.round(e*.35+n*.25+s*.15+a*.25)));return{punctualityPct:e,comfortPct:n,ticketingPct:s,safetyPct:a,totalScore:o,grade:i1(o),stopsServed:this.stopsServed,totalStops:t,maxDelaySec:this.maxDelaySec,harshBrakes:this.comfortEvents.harshBrake,redLights:this.redLights,ticketErrors:this.ticketErrors,ticketsIssued:this.ticketsIssued,collisions:this.comfortEvents.collision,revenueDM:Math.round(this.revenuePf)/100,elapsedSec:Math.round(this.elapsedSec)}}getCareerStats(){const t=ru(),e=t.length,n=t.reduce((o,l)=>Math.max(o,l.totalScore||0),0),s=e>0?Math.round(t.reduce((o,l)=>o+(l.totalScore||0),0)/e):0,r=t.reduce((o,l)=>o+(l.stopsServed||0),0),a=Math.round(t.reduce((o,l)=>o+(l.revenueDM||0),0)*100)/100;return{shifts:t,totalShifts:e,bestScore:n,averageScore:s,totalStopsServed:r,totalRevenueDM:a}}getNextStop(){return this.stops[this.currentStopIndex]||null}getStopsList(){return this.stops}getDelaySec(){return this.delaySec}getDelayStatus(){return this.delaySec<-30?"early":this.delaySec>90?"late":"onTime"}getClockSec(){return this.clockSec}getShiftFinished(){return this.shiftFinished}}const au={winter:-4,autumn:9,spring:14,summer:25},ou={clear:1.5,overcast:-1,rain:-3,storm:-4,fog:-2,snow:-5};function rr(i,t,e){return Math.max(t,Math.min(e,i))}class r1{constructor(){this.ambientTempC=14,this.cabinTempC=17,this.targetTempC=21,this.fogLevel=0,this.frostLevel=0,this.wiperWetness=0,this.passengerComfortMsg=null,this.comfortMood="neutral",this._comfortCooldown=0}reset(t={}){const e=t.season||"spring",n=t.weather||"clear",s=au[e]??14,r=ou[n]??0;this.ambientTempC=s+r,this.cabinTempC=rr(this.ambientTempC+6,8,26),this.fogLevel=n==="rain"||n==="storm"?.12:0,this.frostLevel=this.ambientTempC<=-1?.15:0,this.wiperWetness=n==="rain"?.3:n==="storm"?.55:n==="snow"?.2:0,this.passengerComfortMsg=null,this.comfortMood="neutral",this._comfortCooldown=0}update(t,e={},n={}){const s=Math.min(Math.max(Number(t)||0,0),.1);if(s<=0)return this.getState();const r=n.season||"autumn",a=n.weather||"clear",o=Number.isFinite(n.hour)?n.hour:12,l=Math.sin((o-8)/24*Math.PI*2)*3,c=au[r]??12,h=ou[a]??0,d=Number.isFinite(n.ambientTempC)?n.ambientTempC:c+h+l;this.ambientTempC+=(d-this.ambientTempC)*Math.min(1,s*.4);let u=0;if(Array.isArray(e.doorStates)&&e.doorStates.length>0){const E=e.doorStates.reduce((k,x)=>k+(x>.08?x:0),0);u=rr(E/Math.min(2,e.doorStates.length),0,1)}else e.doorOpenAny&&(u=.6);const f=e.engineRunning!==!1,g=!!e.heaterOn&&f,y=!!e.defrosterOn&&f,m=Number(e.wipersLevel)||0;let p=0;g?p+=(this.targetTempC-this.cabinTempC)*.085:f&&(p+=(16-this.cabinTempC)*.004);const b=.012+u*.16;p+=(this.ambientTempC-this.cabinTempC)*b,this.cabinTempC=rr(this.cabinTempC+p*s,-10,42);const _=a==="rain"||a==="storm"||a==="fog"||a==="snow";let v=0;_&&(v+=a==="storm"?.022:.013),this.ambientTempC<11&&(v+=(11-this.ambientTempC)*.0014),u>.1&&(this.ambientTempC<14||_)&&(v+=u*.028),y?v-=g?.13:.075:g?v-=.028:!_&&this.ambientTempC>=15&&(v-=.015),this.fogLevel=rr(this.fogLevel+v*s,0,1);let S=0;this.ambientTempC<=0&&!y?S+=Math.abs(this.ambientTempC)*.004+(a==="snow"?.012:.002):y?S-=g?.1:.04:this.ambientTempC>2&&(S-=.02),this.frostLevel=rr(this.frostLevel+S*s,0,1);let w=0;return a==="rain"?w+=.14:a==="storm"?w+=.25:a==="snow"?w+=.08:a==="fog"?w+=.02:w-=.05,m===1?w-=.22:m>=2&&(w-=.42),this.wiperWetness=rr(this.wiperWetness+w*s,0,1),this._comfortCooldown>0&&(this._comfortCooldown-=s),this.cabinTempC<10?(this.passengerComfortMsg="So kalt hier! (Heizung / H)",this.comfortMood="angry"):this.cabinTempC>30?(this.passengerComfortMsg="Puh, so heiß hier!",this.comfortMood="angry"):(this.passengerComfortMsg=null,this.comfortMood="neutral"),this.getState()}getState(){return{ambientTempC:Math.round(this.ambientTempC*10)/10,cabinTempC:Math.round(this.cabinTempC*10)/10,targetTempC:this.targetTempC,fogLevel:Math.round(this.fogLevel*1e3)/1e3,frostLevel:Math.round(this.frostLevel*1e3)/1e3,wiperWetness:Math.round(this.wiperWetness*1e3)/1e3,passengerComfortMsg:this.passengerComfortMsg,comfortMood:this.comfortMood}}}const a1=[2902638,8139823,4939581,10189378,5194586,3882822,11704952,2975844,9129528,6384760,10240087,5663292],o1=[2237998,3686738,4932152,1974824,5527903],l1=[15780261,14856585,13210219,16111290,11039826],c1=[2826265,5191202,9069622,1512466,7236197,7157284],h1=["Klaus","Sabine","Mehmet","Ayşe","Dieter","Monika","Can","Elif","Wolfgang","Petra","Hans","Zeynep","Uwe","Katrin","Emre","Brigitte","Thomas","Selin"],d1=[{text:"Guten Tag!",mood:"neutral"},{text:"Hallo!",mood:"neutral"},{text:"Merhaba, iyi sürüşler!",mood:"happy"},{text:"Günaydın!",mood:"happy"},{text:"Moin!",mood:"neutral"}],u1={kurz:["Kurzstrecke, bitte.","Kısa mesafe lütfen."],normal:["Einmal Normaltarif, bitte.","Merhaba, tam bilet lütfen."],ermaessigt:["Ermäßigt, bitte.","İndirimli bilet lütfen."],tageskarte:["Eine Tageskarte, bitte.","Günlük kart lütfen."],sammelkarte:["Eine Sammelkarte, bitte.","4’lü bilet lütfen."]},f1=["Hoppala!","Bitte nicht so schnell!","Yavaş lütfen!","Vorsicht!","Ey, wir sind keine Kartoffeln!"],p1=19,Ka=.55,m1=3;function es(i){return i[Math.floor(Math.random()*i.length)]}function g1(i){const t=[],e=i?.floorHeight??.34,n=!!i?.articulated,s=!!i?.doubleDecker,r=n?[2.8,1.7,.5,-1.9,-2.9,-3.7]:[2.8,1.7,.6,-1.9,-3,-4];for(const a of r)t.push({body:"front",x:.78,y:e,z:a,seated:!0,deck:0}),t.push({body:"front",x:-.78,y:e,z:a,seated:!0,deck:0});for(const a of[2.2,1.2,.2,-.8,-2.4,-3.4])t.push({body:"front",x:.12*1,y:e,z:a,seated:!1,deck:0}),t.push({body:"front",x:-.22*1,y:e,z:a-.3,seated:!1,deck:0});if(n){for(const a of[-1.2,-2.4,-3.6,-4.8])t.push({body:"rear",x:.75,y:e,z:a,seated:!0,deck:0}),t.push({body:"rear",x:-.75,y:e,z:a,seated:!0,deck:0});for(const a of[-1.8,-3,-4.2])t.push({body:"rear",x:0,y:e,z:a,seated:!1,deck:0})}if(s)for(const o of[3.8,2.8,1.8,.8,-.2,-1.2,-2.2,-3.2])t.push({body:"front",x:.76,y:2.26,z:o,seated:!0,deck:1}),t.push({body:"front",x:-.76,y:2.26,z:o,seated:!0,deck:1});return t}class _1{constructor(t,e=null,n=null,s=null){this.scene=t,this.ticketSystem=e,this.onSpeechBubble=typeof n=="function"?n:null,this.onBell=typeof s=="function"?s:null,this.rootGroup=new Ae,this.rootGroup.name="passengers-world-group",this.scene&&this.scene.add(this.rootGroup),this.passengers=[],this.stops=[],this.busSpec=null,this.seatSlots=[],this.usedSlots=new Set,this.stopRequestActive=!1,this._bellPressedForStop=-1,this._lastComfortCount=0,this._barkCooldown=0,this._coldBarkCooldown=0,this._boardDelay=0,this._alightDelay=0,this._nextPaxId=1,this._geo={torso:new rt(.36,.56,.22),legsStand:new rt(.28,.72,.18),legsSit:new rt(.28,.36,.36),head:new qn(.135,10,8),hair:new qn(.142,10,6,0,Math.PI*2,0,Math.PI*.58)},this._matCache=new Map}_getMat(t){return this._matCache.has(t)||this._matCache.set(t,new st({color:t,roughness:.78,metalness:.04})),this._matCache.get(t)}_createPassengerMesh(){const t=new Ae,e=this._getMat(es(a1)),n=this._getMat(es(o1)),s=this._getMat(es(l1)),r=this._getMat(es(c1)),a=new B(this._geo.legsStand,n);a.position.y=.36,a.castShadow=!0,a.name="legs",t.add(a);const o=new B(this._geo.torso,e);o.position.y=1,o.castShadow=!0,o.name="torso",t.add(o);const l=new B(this._geo.head,s);l.position.y=1.43,l.castShadow=!0,l.name="head",t.add(l);const c=new B(this._geo.hair,r);return c.position.y=1.45,c.name="hair",t.add(c),t}_setMeshPose(t,e){const n=t.getObjectByName("legs"),s=t.getObjectByName("torso"),r=t.getObjectByName("head"),a=t.getObjectByName("hair");e?(n&&(n.geometry=this._geo.legsSit,n.position.set(0,.36,.12)),s&&(s.position.y=.78),r&&(r.position.y=1.21),a&&(a.position.y=1.23)):(n&&(n.geometry=this._geo.legsStand,n.position.set(0,.36,0)),s&&(s.position.y=1),r&&(r.position.y=1.43),a&&(a.position.y=1.45))}init({mapId:t="spandau",routeId:e=null,year:n=1989,month:s=10,busSpec:r=null}={}){this.clearPassengers(),this.busSpec=r||{width:2.5,floorHeight:.34,articulated:!1,doubleDecker:!1,doorPositions:[{id:0,z:4.15},{id:1,z:-.95}]},this.seatSlots=g1(this.busSpec),this.usedSlots.clear(),this.stopRequestActive=!1,this._bellPressedForStop=-1,this._lastComfortCount=0,this._barkCooldown=0,this._coldBarkCooldown=12;const a=In(t,e,n,s);this.stops=a?.stops||[];for(let o=0;o<this.stops.length-1;o++){const l=this.stops[o],h=(l.timingPoint?4:2)+Math.floor(Math.random()*3),u=(pf(t,l.x,l.z,n)?.halfWidth||6)+1.5,f=l.dir?.[0]??0,g=l.dir?.[1]??1,y=Math.hypot(f,g)||1,m=f/y,p=g/y,b=-p,_=m;for(let v=0;v<h;v++){const S=(v-(h-1)*.5)*1.15,w=(Math.random()-.5)*.9,E=l.x+b*(u+w)+m*S,k=l.z+_*(u+w)+p*S,x=this._createPassengerMesh();x.position.set(E,.14,k),x.rotation.y=Math.atan2(-b,-_),this.rootGroup.add(x);const M=o+1,P=this.stops.length-1,R=M+Math.floor(Math.random()*(P-M+1));this.passengers.push({id:this._nextPaxId++,name:es(h1),mesh:x,state:"waiting",stopIndex:o,destStopIndex:R,needsTicket:Math.random()<.42,slotIndex:-1,bodyAttach:null,targetX:E,targetZ:k,walkPhase:Math.random()*Math.PI*2,fadeOut:0,greeted:!1})}}}_emitBubble(t,e,n,s,r){if(!(!this.onSpeechBubble||!t))try{this.onSpeechBubble({text:t,mood:e||"neutral",x:n,y:s,z:r})}catch(a){console.warn("PassengerSystem onSpeechBubble error:",a)}}_getDoorWorldPos(t,e,n=-1){const s=this.busSpec?.doorPositions?.[e]||this.busSpec?.doorPositions?.[0],r=(this.busSpec?.width??2.5)*.5,a=n*(r+.35),o=s?s.z:3.5,l=Math.sin(t.yaw||0),c=Math.cos(t.yaw||0);if(s?.body==="rear"&&this.busSpec?.articulated&&t.trailerX!==void 0){const h=Math.sin(t.trailerYaw||t.yaw||0),d=Math.cos(t.trailerYaw||t.yaw||0);return{x:t.trailerX+a*d+o*h,z:t.trailerZ-a*h+o*d}}return{x:t.x+a*c+o*l,z:t.z-a*l+o*c}}_allocateSlot(){for(let t=0;t<this.seatSlots.length;t++)if(!this.usedSlots.has(t))return this.usedSlots.add(t),t;return-1}_attachToBus(t,e){const n=this._allocateSlot();t.slotIndex=n;const s=n>=0?this.seatSlots[n]:{body:"front",x:0,y:.36,z:.2,seated:!1},r=s.body==="rear"&&e?.trailerGroup?e.trailerGroup:e?.frontGroup||e?.root||this.rootGroup;t.mesh.parent&&t.mesh.parent.remove(t.mesh),r.add(t.mesh),t.bodyAttach=r,this._setMeshPose(t.mesh,s.seated),t.mesh.position.set(s.x,s.y,s.z),t.mesh.rotation.set(0,0,0)}_detachToWorld(t,e,n,s){t.slotIndex>=0&&(this.usedSlots.delete(t.slotIndex),t.slotIndex=-1),t.mesh.parent&&t.mesh.parent.remove(t.mesh),this.rootGroup.add(t.mesh),t.bodyAttach=null,this._setMeshPose(t.mesh,!1),t.mesh.position.set(e,.14,n),t.mesh.rotation.set(0,s,0)}update(t,e,n,s,r,a){const o=Math.min(Math.max(Number(t)||0,0),.1);if(!e||!this.stops.length||o<=0)return;this._barkCooldown>0&&(this._barkCooldown-=o),this._coldBarkCooldown>0&&(this._coldBarkCooldown-=o),this._boardDelay>0&&(this._boardDelay-=o),this._alightDelay>0&&(this._alightDelay-=o);const l=Math.abs(s?.speedKmh||0),c=s?.doorStates||[],h=(c[0]||0)>Ka,d=c.slice(1).some(R=>R>Ka),u=c.some(R=>R>Ka),f=n?.doorSide??-1,g=!!(r?.powered&&(r?.lineText||r?.activeRoute));let y=-1,m=1/0;for(let R=0;R<this.stops.length;R++){const I=this.stops[R],U=Math.hypot(e.x-I.x,e.z-I.z);U<m&&(m=U,y=R)}const p=m<=p1?y:-1,b=l<=m1;p>=0&&b&&u&&(this.stopRequestActive=!1);const _=r?.currentStopIndex??(y>=0?y:0);if(this.passengers.some(R=>R.state==="onboard"&&R.destStopIndex<=_)&&!this.stopRequestActive&&this._bellPressedForStop!==_){const R=this.stops[_];if(R){const I=Math.hypot(e.x-R.x,e.z-R.z);if(I<95&&I>16){if(this.stopRequestActive=!0,this._bellPressedForStop=_,this.onBell)try{this.onBell()}catch{}this._emitBubble("Wagen hält!","neutral",e.x,2.3,e.z)}}}const S=Array.isArray(s?.comfortPenaltyEvents)?s.comfortPenaltyEvents.length:Number(s?.comfortPenaltyEvents)||0,w=this.passengers.filter(R=>R.state==="onboard").length;S>this._lastComfortCount&&(this._lastComfortCount=S,w>0&&this._barkCooldown<=0&&(this._barkCooldown=8,this._emitBubble(es(f1),"angry",e.x,2.4,e.z))),w>0&&this._coldBarkCooldown<=0&&a&&(a.cabinTempC<10?(this._coldBarkCooldown=26,this._emitBubble("So kalt hier! (Çok soğuk!)","angry",e.x,2.4,e.z)):a.cabinTempC>30&&(this._coldBarkCooldown=26,this._emitBubble("Puh, so heiß hier!","angry",e.x,2.4,e.z)));const E=this._getDoorWorldPos(e,0,f),k=(c[2]||0)>Ka?2:1,x=d?this._getDoorWorldPos(e,k,f):E,M=-Math.cos(e.yaw||0),P=Math.sin(e.yaw||0);for(const R of this.passengers)if(R.state!=="done"){if(R.state==="waiting"){p===R.stopIndex&&b&&h&&g&&this._boardDelay<=0&&(R.state="walkingToDoor",this._boardDelay=.65);continue}if(R.state==="walkingToDoor"){if(!h||!b){R.state="waiting";continue}const I=E.x-R.mesh.position.x,U=E.z-R.mesh.position.z,q=Math.hypot(I,U);if(q<.85)if(this._attachToBus(R,n),R.state="onboard",R.needsTicket&&this.ticketSystem){const V=this.ticketSystem.enqueueCustomer(R.name),X=u1[V.ticketId]||["Ein Ticket, bitte."];this._emitBubble(es(X),"neutral",E.x,2.2,E.z)}else{const V=es(d1);this._emitBubble(V.text,V.mood,E.x,2.2,E.z)}else{const V=Math.min(q,2.4*o);R.mesh.position.x+=I/q*V,R.mesh.position.z+=U/q*V,R.walkPhase+=o*9,R.mesh.position.y=.14+Math.abs(Math.sin(R.walkPhase))*.05,R.mesh.rotation.y=Math.atan2(I,U)}continue}if(R.state==="onboard"){const I=p>=0&&b&&(p>=R.destStopIndex||p===this.stops.length-1),U=d||p===this.stops.length-1&&h;if(I&&U&&this._alightDelay<=0){this._alightDelay=.55;const q=Math.atan2(M,P);this._detachToWorld(R,x.x,x.z,q),R.targetX=x.x+M*(3.2+Math.random()*1.4)+(Math.random()-.5)*1.5,R.targetZ=x.z+P*(3.2+Math.random()*1.4)+(Math.random()-.5)*1.5,R.state="alighting",Math.random()<.35&&this._emitBubble(Math.random()<.5?"Tschüss!":"Teşekkürler!","happy",x.x,2.1,x.z)}continue}if(R.state==="alighting"){const I=R.targetX-R.mesh.position.x,U=R.targetZ-R.mesh.position.z,q=Math.hypot(I,U);if(q<.45)R.state="done",R.mesh.parent&&R.mesh.parent.remove(R.mesh);else{const V=Math.min(q,2.1*o);R.mesh.position.x+=I/q*V,R.mesh.position.z+=U/q*V,R.walkPhase+=o*8,R.mesh.position.y=.14+Math.abs(Math.sin(R.walkPhase))*.04,R.mesh.rotation.y=Math.atan2(I,U)}}}this.ticketSystem?.autoMode&&this.ticketSystem.autoServe(o)}getCounts(){let t=0,e=0,n=0,s=0,r=0;for(const a of this.passengers)a.state==="waiting"?s+=1:a.state==="walkingToDoor"?(s+=1,r+=1):a.state==="onboard"&&(t+=1,(a.slotIndex>=0?this.seatSlots[a.slotIndex]:null)?.seated?e+=1:n+=1);return{onboard:t,seated:e,standing:n,waitingTotal:s,stopRequestActive:this.stopRequestActive,boardQueue:r}}getStopRequestActive(){return this.stopRequestActive}clearPassengers(){for(const t of this.passengers)t.mesh?.parent&&t.mesh.parent.remove(t.mesh);this.passengers=[],this.usedSlots.clear()}dispose(){this.clearPassengers(),this.rootGroup?.parent&&this.rootGroup.parent.remove(this.rootGroup),Object.values(this._geo).forEach(t=>t.dispose?.()),this._matCache.forEach(t=>t.dispose?.()),this._matCache.clear()}}const Si=Object.create(null);Si.open="0";Si.close="1";Si.ping="2";Si.pong="3";Si.message="4";Si.upgrade="5";Si.noop="6";const ho=Object.create(null);Object.keys(Si).forEach(i=>{ho[Si[i]]=i});const Rc={type:"error",data:"parser error"},Sf=typeof Blob=="function"||typeof Blob<"u"&&Object.prototype.toString.call(Blob)==="[object BlobConstructor]",Mf=typeof ArrayBuffer=="function",wf=i=>typeof ArrayBuffer.isView=="function"?ArrayBuffer.isView(i):i&&i.buffer instanceof ArrayBuffer,rh=({type:i,data:t},e,n)=>Sf&&t instanceof Blob?e?n(t):lu(t,n):Mf&&(t instanceof ArrayBuffer||wf(t))?e?n(t):lu(new Blob([t]),n):n(Si[i]+(t||"")),lu=(i,t)=>{const e=new FileReader;return e.onload=function(){const n=e.result.split(",")[1];t("b"+(n||""))},e.readAsDataURL(i)};function cu(i){return i instanceof Uint8Array?i:i instanceof ArrayBuffer?new Uint8Array(i):new Uint8Array(i.buffer,i.byteOffset,i.byteLength)}let xl;function v1(i,t){if(Sf&&i.data instanceof Blob)return i.data.arrayBuffer().then(cu).then(t);if(Mf&&(i.data instanceof ArrayBuffer||wf(i.data)))return t(cu(i.data));rh(i,!1,e=>{xl||(xl=new TextEncoder),t(xl.encode(e))})}const hu="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/",Kr=typeof Uint8Array>"u"?[]:new Uint8Array(256);for(let i=0;i<hu.length;i++)Kr[hu.charCodeAt(i)]=i;const y1=i=>{let t=i.length*.75,e=i.length,n,s=0,r,a,o,l;i[i.length-1]==="="&&(t--,i[i.length-2]==="="&&t--);const c=new ArrayBuffer(t),h=new Uint8Array(c);for(n=0;n<e;n+=4)r=Kr[i.charCodeAt(n)],a=Kr[i.charCodeAt(n+1)],o=Kr[i.charCodeAt(n+2)],l=Kr[i.charCodeAt(n+3)],h[s++]=r<<2|a>>4,h[s++]=(a&15)<<4|o>>2,h[s++]=(o&3)<<6|l&63;return c},b1=typeof ArrayBuffer=="function",ah=(i,t)=>{if(typeof i!="string")return{type:"message",data:Tf(i,t)};const e=i.charAt(0);return e==="b"?{type:"message",data:x1(i.substring(1),t)}:ho[e]?i.length>1?{type:ho[e],data:i.substring(1)}:{type:ho[e]}:Rc},x1=(i,t)=>{if(b1){const e=y1(i);return Tf(e,t)}else return{base64:!0,data:i}},Tf=(i,t)=>{switch(t){case"blob":return i instanceof Blob?i:new Blob([i]);case"arraybuffer":default:return i instanceof ArrayBuffer?i:i.buffer}},Ef="",S1=(i,t)=>{const e=i.length,n=new Array(e);let s=0;i.forEach((r,a)=>{rh(r,!1,o=>{n[a]=o,++s===e&&t(n.join(Ef))})})},M1=(i,t)=>{const e=i.split(Ef),n=[];for(let s=0;s<e.length;s++){const r=ah(e[s],t);if(n.push(r),r.type==="error")break}return n};function w1(){return new TransformStream({transform(i,t){v1(i,e=>{const n=e.length;let s;if(n<126)s=new Uint8Array(1),new DataView(s.buffer).setUint8(0,n);else if(n<65536){s=new Uint8Array(3);const r=new DataView(s.buffer);r.setUint8(0,126),r.setUint16(1,n)}else{s=new Uint8Array(9);const r=new DataView(s.buffer);r.setUint8(0,127),r.setBigUint64(1,BigInt(n))}i.data&&typeof i.data!="string"&&(s[0]|=128),t.enqueue(s),t.enqueue(e)})}})}let Sl;function Ya(i){return i.reduce((t,e)=>t+e.length,0)}function Za(i,t){if(i[0].length===t)return i.shift();const e=new Uint8Array(t);let n=0;for(let s=0;s<t;s++)e[s]=i[0][n++],n===i[0].length&&(i.shift(),n=0);return i.length&&n<i[0].length&&(i[0]=i[0].slice(n)),e}function T1(i,t){Sl||(Sl=new TextDecoder);const e=[];let n=0,s=-1,r=!1;return new TransformStream({transform(a,o){for(e.push(a);;){if(n===0){if(Ya(e)<1)break;const l=Za(e,1);r=(l[0]&128)===128,s=l[0]&127,s<126?n=3:s===126?n=1:n=2}else if(n===1){if(Ya(e)<2)break;const l=Za(e,2);s=new DataView(l.buffer,l.byteOffset,l.length).getUint16(0),n=3}else if(n===2){if(Ya(e)<8)break;const l=Za(e,8),c=new DataView(l.buffer,l.byteOffset,l.length),h=c.getUint32(0);if(h>Math.pow(2,21)-1){o.enqueue(Rc);break}s=h*Math.pow(2,32)+c.getUint32(4),n=3}else{if(Ya(e)<s)break;const l=Za(e,s);o.enqueue(ah(r?l:Sl.decode(l),t)),n=0}if(s===0||s>i){o.enqueue(Rc);break}}}})}const Af=4;function cn(i){if(i)return E1(i)}function E1(i){for(var t in cn.prototype)i[t]=cn.prototype[t];return i}cn.prototype.on=cn.prototype.addEventListener=function(i,t){return this._callbacks=this._callbacks||{},(this._callbacks["$"+i]=this._callbacks["$"+i]||[]).push(t),this};cn.prototype.once=function(i,t){function e(){this.off(i,e),t.apply(this,arguments)}return e.fn=t,this.on(i,e),this};cn.prototype.off=cn.prototype.removeListener=cn.prototype.removeAllListeners=cn.prototype.removeEventListener=function(i,t){if(this._callbacks=this._callbacks||{},arguments.length==0)return this._callbacks={},this;var e=this._callbacks["$"+i];if(!e)return this;if(arguments.length==1)return delete this._callbacks["$"+i],this;for(var n,s=0;s<e.length;s++)if(n=e[s],n===t||n.fn===t){e.splice(s,1);break}return e.length===0&&delete this._callbacks["$"+i],this};cn.prototype.emit=function(i){this._callbacks=this._callbacks||{};for(var t=new Array(arguments.length-1),e=this._callbacks["$"+i],n=1;n<arguments.length;n++)t[n-1]=arguments[n];if(e){e=e.slice(0);for(var n=0,s=e.length;n<s;++n)e[n].apply(this,t)}return this};cn.prototype.emitReserved=cn.prototype.emit;cn.prototype.listeners=function(i){return this._callbacks=this._callbacks||{},this._callbacks["$"+i]||[]};cn.prototype.hasListeners=function(i){return!!this.listeners(i).length};const Do=typeof Promise=="function"&&typeof Promise.resolve=="function"?t=>Promise.resolve().then(t):(t,e)=>e(t,0),ei=typeof self<"u"?self:typeof window<"u"?window:Function("return this")(),A1="arraybuffer";function Rf(i,...t){return t.reduce((e,n)=>(i.hasOwnProperty(n)&&(e[n]=i[n]),e),{})}const R1=ei.setTimeout,C1=ei.clearTimeout;function Lo(i,t){t.useNativeTimers?(i.setTimeoutFn=R1.bind(ei),i.clearTimeoutFn=C1.bind(ei)):(i.setTimeoutFn=ei.setTimeout.bind(ei),i.clearTimeoutFn=ei.clearTimeout.bind(ei))}function k1(i){var t;return typeof i=="string"?P1(i):Math.ceil(((t=i.byteLength)!==null&&t!==void 0?t:i.size)/3)*4}function P1(i){let t=0,e=0;for(let n=0,s=i.length;n<s;n++)t=i.charCodeAt(n),t<128?e+=1:t<2048?e+=2:t<55296||t>=57344?e+=3:(n++,e+=4);return e}function Cf(){return Date.now().toString(36).substring(3)+Math.random().toString(36).substring(2,5)}function D1(i){let t="";for(let e in i)i.hasOwnProperty(e)&&(t.length&&(t+="&"),t+=encodeURIComponent(e)+"="+encodeURIComponent(i[e]));return t}function L1(i){let t={},e=i.split("&");for(let n=0,s=e.length;n<s;n++){let r=e[n].split("=");t[decodeURIComponent(r[0])]=decodeURIComponent(r.slice(1).join("="))}return t}class I1 extends Error{constructor(t,e,n){super(t),this.description=e,this.context=n,this.type="TransportError"}}class oh extends cn{constructor(t){super(),this.writable=!1,Lo(this,t),this.opts=t,this.query=t.query,this.socket=t.socket,this.supportsBinary=!t.forceBase64}onError(t,e,n){return super.emitReserved("error",new I1(t,e,n)),this}open(){return this.readyState="opening",this.doOpen(),this}close(){return(this.readyState==="opening"||this.readyState==="open")&&(this.doClose(),this.onClose()),this}send(t){this.readyState==="open"&&this.write(t)}onOpen(){this.readyState="open",this.writable=!0,super.emitReserved("open")}onData(t){const e=ah(t,this.socket.binaryType);this.onPacket(e)}onPacket(t){super.emitReserved("packet",t)}onClose(t){this.readyState="closed",super.emitReserved("close",t)}pause(t){}createUri(t,e={}){return t+"://"+this._hostname()+this._port()+this.opts.path+this._query(e)}_hostname(){const t=this.opts.hostname;return t.indexOf(":")===-1?t:"["+t+"]"}_port(){return this.opts.port&&(this.opts.secure&&Number(this.opts.port)!==443||!this.opts.secure&&Number(this.opts.port)!==80)?":"+this.opts.port:""}_query(t){const e=D1(t);return e.length?"?"+e:""}}class N1 extends oh{constructor(){super(...arguments),this._polling=!1}get name(){return"polling"}doOpen(){this._poll()}pause(t){this.readyState="pausing";const e=()=>{this.readyState="paused",t()};if(this._polling||!this.writable){let n=0;this._polling&&(n++,this.once("pollComplete",function(){--n||e()})),this.writable||(n++,this.once("drain",function(){--n||e()}))}else e()}_poll(){this._polling=!0,this.doPoll(),this.emitReserved("poll")}onData(t){const e=n=>{if(this.readyState==="opening"&&n.type==="open"&&this.onOpen(),n.type==="close")return this.onClose({description:"transport closed by the server"}),!1;this.onPacket(n)};M1(t,this.socket.binaryType).forEach(e),this.readyState!=="closed"&&(this._polling=!1,this.emitReserved("pollComplete"),this.readyState==="open"&&this._poll())}doClose(){this.readyState==="open"&&this.write([{type:"close"}])}write(t){this.writable=!1,S1(t,e=>{this.doWrite(e,()=>{this.writable=!0,this.emitReserved("drain")})})}uri(){const t=this.opts.secure?"https":"http",e=this.query||{};return this.opts.timestampRequests!==!1&&(e[this.opts.timestampParam]=Cf()),!this.supportsBinary&&!e.sid&&(e.b64=1),this.createUri(t,e)}}let kf=!1;try{kf=typeof XMLHttpRequest<"u"&&"withCredentials"in new XMLHttpRequest}catch{}const B1=kf;function O1(){}class F1 extends N1{constructor(t){if(super(t),typeof location<"u"){const e=location.protocol==="https:";let n=location.port;n||(n=e?"443":"80"),this.xd=typeof location<"u"&&t.hostname!==location.hostname||n!==t.port}}doWrite(t,e){const n=this.request({method:"POST",data:t});n.on("success",e),n.on("error",(s,r)=>{this.onError("xhr post error",s,r)})}doPoll(){const t=this.request();t.on("data",this.onData.bind(this)),t.on("error",(e,n)=>{this.onError("xhr poll error",e,n)}),this.pollXhr=t}}class bi extends cn{constructor(t,e,n){super(),this.createRequest=t,Lo(this,n),this._opts=n,this._method=n.method||"GET",this._uri=e,this._data=n.data!==void 0?n.data:null,this._create()}_create(){var t;const e=Rf(this._opts,"agent","pfx","key","passphrase","cert","ca","ciphers","rejectUnauthorized","autoUnref");e.xdomain=!!this._opts.xd;const n=this._xhr=this.createRequest(e);try{n.open(this._method,this._uri,!0);try{if(this._opts.extraHeaders){n.setDisableHeaderCheck&&n.setDisableHeaderCheck(!0);for(let s in this._opts.extraHeaders)this._opts.extraHeaders.hasOwnProperty(s)&&n.setRequestHeader(s,this._opts.extraHeaders[s])}}catch{}if(this._method==="POST")try{n.setRequestHeader("Content-type","text/plain;charset=UTF-8")}catch{}try{n.setRequestHeader("Accept","*/*")}catch{}(t=this._opts.cookieJar)===null||t===void 0||t.addCookies(n),"withCredentials"in n&&(n.withCredentials=this._opts.withCredentials),this._opts.requestTimeout&&(n.timeout=this._opts.requestTimeout),n.onreadystatechange=()=>{var s;n.readyState===3&&((s=this._opts.cookieJar)===null||s===void 0||s.parseCookies(n.getResponseHeader("set-cookie"))),n.readyState===4&&(n.status===200||n.status===1223?this._onLoad():this.setTimeoutFn(()=>{this._onError(typeof n.status=="number"?n.status:0)},0))},n.send(this._data)}catch(s){this.setTimeoutFn(()=>{this._onError(s)},0);return}typeof document<"u"&&(this._index=bi.requestsCount++,bi.requests[this._index]=this)}_onError(t){this.emitReserved("error",t,this._xhr),this._cleanup(!0)}_cleanup(t){if(!(typeof this._xhr>"u"||this._xhr===null)){if(this._xhr.onreadystatechange=O1,t)try{this._xhr.abort()}catch{}typeof document<"u"&&delete bi.requests[this._index],this._xhr=null}}_onLoad(){const t=this._xhr.responseText;t!==null&&(this.emitReserved("data",t),this.emitReserved("success"),this._cleanup())}abort(){this._cleanup()}}bi.requestsCount=0;bi.requests={};if(typeof document<"u"){if(typeof attachEvent=="function")attachEvent("onunload",du);else if(typeof addEventListener=="function"){const i="onpagehide"in ei?"pagehide":"unload";addEventListener(i,du,!1)}}function du(){for(let i in bi.requests)bi.requests.hasOwnProperty(i)&&bi.requests[i].abort()}const U1=(function(){const i=Pf({xdomain:!1});return i&&i.responseType!==null})();class z1 extends F1{constructor(t){super(t);const e=t&&t.forceBase64;this.supportsBinary=U1&&!e}request(t={}){return Object.assign(t,{xd:this.xd},this.opts),new bi(Pf,this.uri(),t)}}function Pf(i){const t=i.xdomain;try{if(typeof XMLHttpRequest<"u"&&(!t||B1))return new XMLHttpRequest}catch{}if(!t)try{return new ei[["Active"].concat("Object").join("X")]("Microsoft.XMLHTTP")}catch{}}const Df=typeof navigator<"u"&&typeof navigator.product=="string"&&navigator.product.toLowerCase()==="reactnative";class G1 extends oh{get name(){return"websocket"}doOpen(){const t=this.uri(),e=this.opts.protocols,n=Df?{}:Rf(this.opts,"agent","perMessageDeflate","pfx","key","passphrase","cert","ca","ciphers","rejectUnauthorized","localAddress","protocolVersion","origin","maxPayload","family","checkServerIdentity");this.opts.extraHeaders&&(n.headers=Object.assign({},this.opts.extraHeaders));try{this.ws=this.createSocket(t,e,n)}catch(s){return this.emitReserved("error",s)}this.ws.binaryType=this.socket.binaryType,this.addEventListeners()}addEventListeners(){this.ws.onopen=()=>{this.opts.autoUnref&&this.ws._socket.unref(),this.onOpen()},this.ws.onclose=t=>this.onClose({description:"websocket connection closed",context:t}),this.ws.onmessage=t=>this.onData(t.data),this.ws.onerror=t=>this.onError("websocket error",t)}write(t){this.writable=!1;for(let e=0;e<t.length;e++){const n=t[e],s=e===t.length-1;rh(n,this.supportsBinary,r=>{try{this.doWrite(n,r)}catch{}s&&Do(()=>{this.writable=!0,this.emitReserved("drain")},this.setTimeoutFn)})}}doClose(){typeof this.ws<"u"&&(this.ws.onerror=()=>{},this.ws.close(),this.ws=null)}uri(){const t=this.opts.secure?"wss":"ws",e=this.query||{};return this.opts.timestampRequests&&(e[this.opts.timestampParam]=Cf()),this.supportsBinary||(e.b64=1),this.createUri(t,e)}}const Ml=ei.WebSocket||ei.MozWebSocket;class H1 extends G1{createSocket(t,e,n){return Df?new Ml(t,e,n):e?new Ml(t,e):new Ml(t)}doWrite(t,e){this.ws.send(e)}}class V1 extends oh{get name(){return"webtransport"}doOpen(){try{this._transport=new WebTransport(this.createUri("https"),this.opts.transportOptions[this.name])}catch(t){return this.emitReserved("error",t)}this._transport.closed.then(()=>{this.onClose()}).catch(t=>{this.onError("webtransport error",t)}),this._transport.ready.then(()=>{this._transport.createBidirectionalStream().then(t=>{const e=T1(Number.MAX_SAFE_INTEGER,this.socket.binaryType),n=t.readable.pipeThrough(e).getReader(),s=w1();s.readable.pipeTo(t.writable),this._writer=s.writable.getWriter();const r=()=>{n.read().then(({done:o,value:l})=>{o||(this.onPacket(l),r())}).catch(o=>{})};r();const a={type:"open"};this.query.sid&&(a.data=`{"sid":"${this.query.sid}"}`),this._writer.write(a).then(()=>this.onOpen())})})}write(t){this.writable=!1;for(let e=0;e<t.length;e++){const n=t[e],s=e===t.length-1;this._writer.write(n).then(()=>{s&&Do(()=>{this.writable=!0,this.emitReserved("drain")},this.setTimeoutFn)})}}doClose(){var t;(t=this._transport)===null||t===void 0||t.close()}}const W1={websocket:H1,webtransport:V1,polling:z1},$1=/^(?:(?![^:@\/?#]+:[^:@\/]*@)(http|https|ws|wss):\/\/)?((?:(([^:@\/?#]*)(?::([^:@\/?#]*))?)?@)?((?:[a-f0-9]{0,4}:){2,7}[a-f0-9]{0,4}|[^:\/?#]*)(?::(\d*))?)(((\/(?:[^?#](?![^?#\/]*\.[^?#\/.]+(?:[?#]|$)))*\/?)?([^?#\/]*))(?:\?([^#]*))?(?:#(.*))?)/,X1=["source","protocol","authority","userInfo","user","password","host","port","relative","path","directory","file","query","anchor"];function Cc(i){if(i.length>8e3)throw"URI too long";const t=i,e=i.indexOf("["),n=i.indexOf("]");e!=-1&&n!=-1&&(i=i.substring(0,e)+i.substring(e,n).replace(/:/g,";")+i.substring(n,i.length));let s=$1.exec(i||""),r={},a=14;for(;a--;)r[X1[a]]=s[a]||"";return e!=-1&&n!=-1&&(r.source=t,r.host=r.host.substring(1,r.host.length-1).replace(/;/g,":"),r.authority=r.authority.replace("[","").replace("]","").replace(/;/g,":"),r.ipv6uri=!0),r.pathNames=q1(r,r.path),r.queryKey=K1(r,r.query),r}function q1(i,t){const e=/\/{2,9}/g,n=t.replace(e,"/").split("/");return(t.slice(0,1)=="/"||t.length===0)&&n.splice(0,1),t.slice(-1)=="/"&&n.splice(n.length-1,1),n}function K1(i,t){const e={};return t.replace(/(?:^|&)([^&=]*)=?([^&]*)/g,function(n,s,r){s&&(e[s]=r)}),e}const kc=typeof addEventListener=="function"&&typeof removeEventListener=="function",uo=[],Y1=2147483647;kc&&addEventListener("offline",()=>{uo.forEach(i=>i())},!1);let Lf=class or extends cn{constructor(t,e={}){var n,s;if(super(),this.binaryType=A1,this.writeBuffer=[],this._prevBufferLen=0,this._upgrades=[],this._pingInterval=-1,this._pingTimeout=-1,this._maxPayload=-1,this._pingTimeoutTime=1/0,t&&typeof t=="object"&&(e=t,t=null),t){const r=Cc(t);e.hostname=r.host,e.secure=r.protocol==="https"||r.protocol==="wss",e.port=r.port,r.query&&(e.query=r.query)}else e.host&&(e.hostname=Cc(e.host).host);if(Lo(this,e),this.secure=e.secure!=null?e.secure:typeof location<"u"&&location.protocol==="https:",e.hostname&&!e.port&&(e.port=this.secure?"443":"80"),this.hostname=e.hostname||(typeof location<"u"?location.hostname:"localhost"),this.port=e.port||(typeof location<"u"&&location.port?location.port:this.secure?"443":"80"),e.transportImplementations&&e.transports)throw new Error("specifying both 'transportImplementations' and 'transports' options is not supported");e.transportImplementations||!((n=e.transports)===null||n===void 0)&&n.length&&typeof e.transports[0]=="function"?(this.transports=[],this._transportsByName=Object.create(null),((s=e.transportImplementations)!==null&&s!==void 0?s:e.transports).forEach(r=>{const a=r.prototype.name;this.transports.push(a),this._transportsByName[a]=r})):(this.transports=e.transports?[...e.transports]:["polling","websocket","webtransport"],this._transportsByName=W1),this.opts=Object.assign({path:"/engine.io",agent:!1,withCredentials:!1,upgrade:!0,timestampParam:"t",rememberUpgrade:!1,addTrailingSlash:!0,rejectUnauthorized:!0,perMessageDeflate:{threshold:1024},transportOptions:{},closeOnBeforeunload:!1},e),this.opts.path=this.opts.path.replace(/\/$/,"")+(this.opts.addTrailingSlash?"/":""),typeof this.opts.query=="string"&&(this.opts.query=L1(this.opts.query)),kc&&(this.opts.closeOnBeforeunload&&(this._beforeunloadEventListener=()=>{this.transport&&(this.transport.removeAllListeners(),this.transport.close())},addEventListener("beforeunload",this._beforeunloadEventListener,!1)),this.hostname!=="localhost"&&(this._offlineEventListener=()=>{this._onClose("transport close",{description:"network connection lost"})},uo.push(this._offlineEventListener))),this.opts.withCredentials&&(this._cookieJar=void 0),this._open()}createTransport(t){const e=Object.assign({},this.opts.query);e.EIO=Af,e.transport=t,this.id&&(e.sid=this.id);const n=Object.assign({},this.opts,{query:e,socket:this,hostname:this.hostname,secure:this.secure,port:this.port},this.opts.transportOptions[t]);return new this._transportsByName[t](n)}_open(){if(this.transports.length===0){this.setTimeoutFn(()=>{this.emitReserved("error","No transports available")},0);return}const t=this.opts.rememberUpgrade&&or.priorWebsocketSuccess&&this.transports.indexOf("websocket")!==-1?"websocket":this.transports[0];this.readyState="opening";const e=this.createTransport(t);e.open(),this.setTransport(e)}setTransport(t){this.transport&&this.transport.removeAllListeners(),this.transport=t,t.on("drain",this._onDrain.bind(this)).on("packet",this._onPacket.bind(this)).on("error",this._onError.bind(this)).on("close",e=>this._onClose("transport close",e))}_probe(t){let e=this.createTransport(t),n=!1;or.priorWebsocketSuccess=!1;const s=()=>{n||(e.send([{type:"ping",data:"probe"}]),e.once("packet",d=>{if(!n)if(d.type==="pong"&&d.data==="probe"){if(this.upgrading=!0,this.emitReserved("upgrading",e),!e)return;or.priorWebsocketSuccess=e.name==="websocket",this.transport.pause(()=>{n||this.readyState!=="closed"&&(h(),this.setTransport(e),e.send([{type:"upgrade"}]),this.upgrading=!1,this.emitReserved("upgrade",e),e=null,this.flush())})}else{const u=new Error("probe error");u.transport=e.name,r(),this.emitReserved("upgradeError",u)}}))};function r(){n||(n=!0,h(),e.close(),e=null)}const a=d=>{const u=new Error("probe error: "+d);u.transport=e.name,r(),this.emitReserved("upgradeError",u)};function o(){a("transport closed")}function l(){a("socket closed")}function c(d){e&&d.name!==e.name&&r()}const h=()=>{e.removeListener("open",s),e.removeListener("error",a),e.removeListener("close",o),this.off("close",l),this.off("upgrading",c)};e.once("open",s),e.once("error",a),e.once("close",o),this.once("close",l),this.once("upgrading",c),this._upgrades.indexOf("webtransport")!==-1&&t!=="webtransport"?this.setTimeoutFn(()=>{n||e.open()},200):e.open()}onOpen(){if(this.readyState==="closing"&&this.writeBuffer.length===0)return this._doClose();if(this.readyState="open",or.priorWebsocketSuccess=this.transport.name==="websocket",this.emitReserved("open"),this.flush(),this.readyState==="open"&&this.opts.upgrade)for(let t=0;t<this._upgrades.length;t++)this._probe(this._upgrades[t])}_onPacket(t){if(this.readyState==="opening"||this.readyState==="open"||this.readyState==="closing")switch(this.emitReserved("packet",t),this.emitReserved("heartbeat"),t.type){case"open":this.onHandshake(JSON.parse(t.data));break;case"ping":this._sendPacket("pong"),this.emitReserved("ping"),this.emitReserved("pong"),this._resetPingTimeout();break;case"error":const e=new Error("server error");e.code=t.data,this._onError(e);break;case"message":this.emitReserved("data",t.data),this.emitReserved("message",t.data);break}}onHandshake(t){this.emitReserved("handshake",t),this.id=t.sid,this.transport.query.sid=t.sid,this._upgrades=this._filterUpgrades(t.upgrades),this._pingInterval=t.pingInterval,this._pingTimeout=t.pingTimeout,this._maxPayload=t.maxPayload,this.onOpen(),this.readyState!=="closed"&&this._resetPingTimeout()}_resetPingTimeout(){this.clearTimeoutFn(this._pingTimeoutTimer);const t=Math.min(this._pingInterval+this._pingTimeout,Y1);this._pingTimeoutTime=Date.now()+t,this._pingTimeoutTimer=this.setTimeoutFn(()=>{this._onClose("ping timeout")},t),this.opts.autoUnref&&this._pingTimeoutTimer.unref()}_onDrain(){this.writeBuffer.splice(0,this._prevBufferLen),this._prevBufferLen=0,this.writeBuffer.length===0?this.emitReserved("drain"):this.flush()}flush(){if(this.readyState!=="closed"&&this.transport.writable&&!this.upgrading&&this.writeBuffer.length){const t=this._getWritablePackets();this.transport.send(t),this._prevBufferLen=t.length,this.emitReserved("flush")}}_getWritablePackets(){if(!(this._maxPayload&&this.transport.name==="polling"&&this.writeBuffer.length>1))return this.writeBuffer;let e=1;for(let n=0;n<this.writeBuffer.length;n++){const s=this.writeBuffer[n].data;if(s&&(e+=k1(s)),n>0&&e>this._maxPayload)return this.writeBuffer.slice(0,n);e+=2}return this.writeBuffer}_hasPingExpired(){if(!this._pingTimeoutTime)return!0;const t=Date.now()>this._pingTimeoutTime;return t&&(this._pingTimeoutTime=0,Do(()=>{this._onClose("ping timeout")},this.setTimeoutFn)),t}write(t,e,n){return this._sendPacket("message",t,e,n),this}send(t,e,n){return this._sendPacket("message",t,e,n),this}_sendPacket(t,e,n,s){if(typeof e=="function"&&(s=e,e=void 0),typeof n=="function"&&(s=n,n={}),this.readyState==="closing"||this.readyState==="closed")return;n=n||{},n.compress=n.compress!==!1;const r={type:t,data:e,options:n};this.emitReserved("packetCreate",r),this.writeBuffer.push(r),s&&this.once("flush",s),this.flush()}close(){const t=()=>{this.off("upgrade",t),this.off("upgradeError",t),this._doClose()},e=()=>{this.once("upgrade",t),this.once("upgradeError",t)};if(this.readyState==="opening"||this.readyState==="open"){const n=this.readyState==="opening";this.readyState="closing",this.writeBuffer.length?this.once("drain",()=>{this.upgrading?e():this._doClose()}):this.upgrading?e():n||this._doClose()}return this}_doClose(){this._onClose("forced close")}_onError(t){if(or.priorWebsocketSuccess=!1,this.readyState==="closing")return this._doClose();if(this.opts.tryAllTransports&&this.transports.length>1&&this.readyState==="opening")return this.transports.shift(),this._open();this.emitReserved("error",t),this._onClose("transport error",t)}_onClose(t,e){if(this.readyState==="opening"||this.readyState==="open"||this.readyState==="closing"){if(this.clearTimeoutFn(this._pingTimeoutTimer),this.transport.removeAllListeners("close"),this.transport.close(),this.transport.removeAllListeners(),kc&&(this._beforeunloadEventListener&&removeEventListener("beforeunload",this._beforeunloadEventListener,!1),this._offlineEventListener)){const n=uo.indexOf(this._offlineEventListener);n!==-1&&uo.splice(n,1)}this.readyState="closed",this.id=null,this.emitReserved("close",t,e),this.writeBuffer=[],this._prevBufferLen=0}}_filterUpgrades(t){const e=[];for(let n=0;n<t.length;n++)~this.transports.indexOf(t[n])&&e.push(t[n]);return e}};Lf.protocol=Af;function Z1(i,t="",e){let n=i;e=e||typeof location<"u"&&location,i==null&&(i=e.protocol+"//"+e.host),typeof i=="string"&&(i.charAt(0)==="/"&&(i.charAt(1)==="/"?i=e.protocol+i:i=e.host+i),/^(https?|wss?):\/\//.test(i)||(typeof e<"u"?i=e.protocol+"//"+i:i="https://"+i),n=Cc(i)),n.port||(/^(http|ws)$/.test(n.protocol)?n.port="80":/^(http|ws)s$/.test(n.protocol)&&(n.port="443")),n.path=n.path||"/";const r=n.host.indexOf(":")!==-1?"["+n.host+"]":n.host;return n.id=n.protocol+"://"+r+":"+n.port+t,n.href=n.protocol+"://"+r+(e&&e.port===n.port?"":":"+n.port),n}var Me;(function(i){i[i.CONNECT=0]="CONNECT",i[i.DISCONNECT=1]="DISCONNECT",i[i.EVENT=2]="EVENT",i[i.ACK=3]="ACK",i[i.CONNECT_ERROR=4]="CONNECT_ERROR",i[i.BINARY_EVENT=5]="BINARY_EVENT",i[i.BINARY_ACK=6]="BINARY_ACK"})(Me||(Me={}));const J1=typeof ArrayBuffer=="function",j1=i=>typeof ArrayBuffer.isView=="function"?ArrayBuffer.isView(i):i.buffer instanceof ArrayBuffer,If=Object.prototype.toString,Q1=typeof Blob=="function"||typeof Blob<"u"&&If.call(Blob)==="[object BlobConstructor]",tx=typeof File=="function"||typeof File<"u"&&If.call(File)==="[object FileConstructor]";function lh(i){return J1&&(i instanceof ArrayBuffer||j1(i))||Q1&&i instanceof Blob||tx&&i instanceof File}function fo(i,t){if(!i||typeof i!="object")return!1;if(Array.isArray(i)){for(let e=0,n=i.length;e<n;e++)if(fo(i[e]))return!0;return!1}if(lh(i))return!0;if(i.toJSON&&typeof i.toJSON=="function"&&!t)return fo(i.toJSON(),!0);for(const e in i)if(Object.prototype.hasOwnProperty.call(i,e)&&fo(i[e]))return!0;return!1}function ex(i){const t=[],e=i.data,n=i;return n.data=po(e,t),n.attachments=t.length,{packet:n,buffers:t}}function po(i,t,e){if(!i)return i;if(lh(i)){const n={_placeholder:!0,num:t.length};return t.push(i),n}else if(Array.isArray(i)){const n=new Array(i.length);for(let s=0;s<i.length;s++)n[s]=po(i[s],t);return n}else if(typeof i=="object"&&!(i instanceof Date)){if(i.toJSON&&typeof i.toJSON=="function"&&!e)return po(i.toJSON(),t,!0);const n={};for(const s in i)Object.prototype.hasOwnProperty.call(i,s)&&(n[s]=po(i[s],t));return n}return i}function nx(i,t,e){return i.data=Pc(i.data,t,0,e),delete i.attachments,i}function Pc(i,t,e,n){if(!i)return i;if(e>n)throw new Error("Maximum nesting depth exceeded");if(i&&i._placeholder===!0){if(Number.isInteger(i.num)&&i.num>=0&&i.num<t.length)return t[i.num];throw new Error("illegal attachments")}else if(Array.isArray(i))for(let s=0;s<i.length;s++)i[s]=Pc(i[s],t,e+1,n);else if(typeof i=="object")for(const s in i)Object.prototype.hasOwnProperty.call(i,s)&&(i[s]=Pc(i[s],t,e+1,n));return i}const uu=100,ix=100,sx=["connect","connect_error","disconnect","disconnecting","newListener","removeListener"];class rx{constructor(t){this.replacer=t}encode(t){return(t.type===Me.EVENT||t.type===Me.ACK)&&fo(t)?this.encodeAsBinary({type:t.type===Me.EVENT?Me.BINARY_EVENT:Me.BINARY_ACK,nsp:t.nsp,data:t.data,id:t.id}):[this.encodeAsString(t)]}encodeAsString(t){let e=""+t.type;return(t.type===Me.BINARY_EVENT||t.type===Me.BINARY_ACK)&&(e+=t.attachments+"-"),t.nsp&&t.nsp!=="/"&&(e+=t.nsp+","),t.id!=null&&(e+=t.id),t.data!=null&&(e+=JSON.stringify(t.data,this.replacer)),e}encodeAsBinary(t){const e=ex(t),n=this.encodeAsString(e.packet),s=e.buffers;return s.unshift(n),s}}class ch extends cn{constructor(t){super(),this.reconstructor=null,this.opts=Object.assign({reviver:void 0,maxAttachments:10,maxPayloadElements:uu,maxBinaryDepth:ix},typeof t=="function"?{reviver:t}:t)}add(t){let e;if(typeof t=="string"){if(this.reconstructor)throw new Error("got plaintext data when reconstructing a packet");e=this.decodeString(t);const n=e.type===Me.BINARY_EVENT;n||e.type===Me.BINARY_ACK?(e.type=n?Me.EVENT:Me.ACK,this.reconstructor=new ax(e,this.opts)):super.emitReserved("decoded",e)}else if(lh(t)||t.base64)if(this.reconstructor)e=this.reconstructor.takeBinaryData(t),e&&(this.reconstructor=null,super.emitReserved("decoded",e));else throw new Error("got binary data when not reconstructing a packet");else throw new Error("Unknown type: "+t)}decodeString(t){let e=0;const n={type:Number(t.charAt(0))};if(Me[n.type]===void 0)throw new Error("unknown packet type "+n.type);if(n.type===Me.BINARY_EVENT||n.type===Me.BINARY_ACK){const r=e+1;for(;t.charAt(++e)!=="-"&&e!=t.length;);const a=t.substring(r,e);if(a!=Number(a)||t.charAt(e)!=="-")throw new Error("Illegal attachments");const o=Number(a);if(!ox(o)||o<1)throw new Error("Illegal attachments");if(o>this.opts.maxAttachments)throw new Error("too many attachments");n.attachments=o}if(t.charAt(e+1)==="/"){const r=e+1;for(;++e&&!(t.charAt(e)===","||e===t.length););n.nsp=t.substring(r,e)}else n.nsp="/";const s=t.charAt(e+1);if(s!==""&&Number(s)==s){const r=e+1;for(;++e;){const a=t.charAt(e);if(a==null||Number(a)!=a){--e;break}if(e===t.length)break}n.id=Number(t.substring(r,e+1))}if(++e<t.length&&(n.data=this.tryParse(t.substring(e))),!ch.isPayloadValid(n.type,n.data,this.opts.maxPayloadElements))throw new Error("invalid payload");return n}tryParse(t){try{return JSON.parse(t,this.opts.reviver)}catch{return}}static isPayloadValid(t,e,n=uu){switch(t){case Me.CONNECT:return e===void 0||fu(e);case Me.DISCONNECT:return e===void 0;case Me.CONNECT_ERROR:return typeof e=="string"||fu(e);case Me.EVENT:case Me.BINARY_EVENT:return Array.isArray(e)&&(typeof e[0]=="number"||typeof e[0]=="string"&&sx.indexOf(e[0])===-1)&&e.length<=n;case Me.ACK:case Me.BINARY_ACK:return Array.isArray(e)&&e.length<=n}}destroy(){this.reconstructor&&(this.reconstructor.finishedReconstruction(),this.reconstructor=null)}}class ax{constructor(t,e){this.buffers=[],this.reconPack=t,this.opts=e}takeBinaryData(t){if(this.buffers.push(t),this.buffers.length===this.reconPack.attachments){const e=nx(this.reconPack,this.buffers,this.opts.maxBinaryDepth);return this.finishedReconstruction(),e}return null}finishedReconstruction(){this.reconPack=null,this.buffers=[]}}const ox=Number.isInteger||function(i){return typeof i=="number"&&isFinite(i)&&Math.floor(i)===i};function fu(i){return Object.prototype.toString.call(i)==="[object Object]"}const lx=Object.freeze(Object.defineProperty({__proto__:null,Decoder:ch,Encoder:rx,get PacketType(){return Me}},Symbol.toStringTag,{value:"Module"}));function hi(i,t,e){return i.on(t,e),function(){i.off(t,e)}}const cx=Object.freeze({connect:1,connect_error:1,disconnect:1,disconnecting:1,newListener:1,removeListener:1});class Nf extends cn{constructor(t,e,n){super(),this.connected=!1,this.recovered=!1,this.receiveBuffer=[],this.sendBuffer=[],this._queue=[],this._queueSeq=0,this.ids=0,this.acks={},this.flags={},this.io=t,this.nsp=e,n&&n.auth&&(this.auth=n.auth),this._opts=Object.assign({},n),this.io._autoConnect&&this.open()}get disconnected(){return!this.connected}subEvents(){if(this.subs)return;const t=this.io;this.subs=[hi(t,"open",this.onopen.bind(this)),hi(t,"packet",this.onpacket.bind(this)),hi(t,"error",this.onerror.bind(this)),hi(t,"close",this.onclose.bind(this))]}get active(){return!!this.subs}connect(){return this.connected?this:(this.subEvents(),this.io._reconnecting||this.io.open(),this.io._readyState==="open"&&this.onopen(),this)}open(){return this.connect()}send(...t){return t.unshift("message"),this.emit.apply(this,t),this}emit(t,...e){var n,s,r;if(cx.hasOwnProperty(t))throw new Error('"'+t.toString()+'" is a reserved event name');if(e.unshift(t),this._opts.retries&&!this.flags.fromQueue&&!this.flags.volatile)return this._addToQueue(e),this;const a={type:Me.EVENT,data:e};if(a.options={},a.options.compress=this.flags.compress!==!1,typeof e[e.length-1]=="function"){const h=this.ids++,d=e.pop();this._registerAckCallback(h,d),a.id=h}const o=(s=(n=this.io.engine)===null||n===void 0?void 0:n.transport)===null||s===void 0?void 0:s.writable,l=this.connected&&!(!((r=this.io.engine)===null||r===void 0)&&r._hasPingExpired());return this.flags.volatile&&!o||(l?(this.notifyOutgoingListeners(a),this.packet(a)):this.sendBuffer.push(a)),this.flags={},this}_registerAckCallback(t,e){var n;const s=(n=this.flags.timeout)!==null&&n!==void 0?n:this._opts.ackTimeout;if(s===void 0){this.acks[t]=e;return}const r=this.io.setTimeoutFn(()=>{delete this.acks[t];for(let o=0;o<this.sendBuffer.length;o++)this.sendBuffer[o].id===t&&this.sendBuffer.splice(o,1);e.call(this,new Error("operation has timed out"))},s),a=(...o)=>{this.io.clearTimeoutFn(r),e.apply(this,o)};a.withError=!0,this.acks[t]=a}emitWithAck(t,...e){return new Promise((n,s)=>{const r=(a,o)=>a?s(a):n(o);r.withError=!0,e.push(r),this.emit(t,...e)})}_addToQueue(t){let e;typeof t[t.length-1]=="function"&&(e=t.pop());const n={id:this._queueSeq++,tryCount:0,pending:!1,args:t,flags:Object.assign({fromQueue:!0},this.flags)};t.push((s,...r)=>(this._queue[0],s!==null?n.tryCount>this._opts.retries&&(this._queue.shift(),e&&e(s)):(this._queue.shift(),e&&e(null,...r)),n.pending=!1,this._drainQueue())),this._queue.push(n),this._drainQueue()}_drainQueue(t=!1){if(!this.connected||this._queue.length===0)return;const e=this._queue[0];e.pending&&!t||(e.pending=!0,e.tryCount++,this.flags=e.flags,this.emit.apply(this,e.args))}packet(t){t.nsp=this.nsp,this.io._packet(t)}onopen(){typeof this.auth=="function"?this.auth(t=>{this._sendConnectPacket(t)}):this._sendConnectPacket(this.auth)}_sendConnectPacket(t){this.packet({type:Me.CONNECT,data:this._pid?Object.assign({pid:this._pid,offset:this._lastOffset},t):t})}onerror(t){this.connected||this.emitReserved("connect_error",t)}onclose(t,e){this.connected=!1,delete this.id,this.emitReserved("disconnect",t,e),this._clearAcks()}_clearAcks(){Object.keys(this.acks).forEach(t=>{if(!this.sendBuffer.some(n=>String(n.id)===t)){const n=this.acks[t];delete this.acks[t],n.withError&&n.call(this,new Error("socket has been disconnected"))}})}onpacket(t){if(t.nsp===this.nsp)switch(t.type){case Me.CONNECT:t.data&&t.data.sid?this.onconnect(t.data.sid,t.data.pid):this.emitReserved("connect_error",new Error("It seems you are trying to reach a Socket.IO server in v2.x with a v3.x client, but they are not compatible (more information here: https://socket.io/docs/v3/migrating-from-2-x-to-3-0/)"));break;case Me.EVENT:case Me.BINARY_EVENT:this.onevent(t);break;case Me.ACK:case Me.BINARY_ACK:this.onack(t);break;case Me.DISCONNECT:this.ondisconnect();break;case Me.CONNECT_ERROR:this.destroy();const n=new Error(t.data.message);n.data=t.data.data,this.emitReserved("connect_error",n);break}}onevent(t){const e=t.data||[];t.id!=null&&e.push(this.ack(t.id)),this.connected?this.emitEvent(e):this.receiveBuffer.push(Object.freeze(e))}emitEvent(t){if(this._anyListeners&&this._anyListeners.length){const e=this._anyListeners.slice();for(const n of e)n.apply(this,t)}super.emit.apply(this,t),this._pid&&t.length&&typeof t[t.length-1]=="string"&&(this._lastOffset=t[t.length-1])}ack(t){const e=this;let n=!1;return function(...s){n||(n=!0,e.packet({type:Me.ACK,id:t,data:s}))}}onack(t){const e=this.acks[t.id];typeof e=="function"&&(delete this.acks[t.id],e.withError&&t.data.unshift(null),e.apply(this,t.data))}onconnect(t,e){this.id=t,this.recovered=e&&this._pid===e,this._pid=e,this.connected=!0,this.emitBuffered(),this._drainQueue(!0),this.emitReserved("connect")}emitBuffered(){this.receiveBuffer.forEach(t=>this.emitEvent(t)),this.receiveBuffer=[],this.sendBuffer.forEach(t=>{this.notifyOutgoingListeners(t),this.packet(t)}),this.sendBuffer=[]}ondisconnect(){this.destroy(),this.onclose("io server disconnect")}destroy(){this.subs&&(this.subs.forEach(t=>t()),this.subs=void 0),this.io._destroy(this)}disconnect(){return this.connected&&this.packet({type:Me.DISCONNECT}),this.destroy(),this.connected&&this.onclose("io client disconnect"),this}close(){return this.disconnect()}compress(t){return this.flags.compress=t,this}get volatile(){return this.flags.volatile=!0,this}timeout(t){return this.flags.timeout=t,this}onAny(t){return this._anyListeners=this._anyListeners||[],this._anyListeners.push(t),this}prependAny(t){return this._anyListeners=this._anyListeners||[],this._anyListeners.unshift(t),this}offAny(t){if(!this._anyListeners)return this;if(t){const e=this._anyListeners;for(let n=0;n<e.length;n++)if(t===e[n])return e.splice(n,1),this}else this._anyListeners=[];return this}listenersAny(){return this._anyListeners||[]}onAnyOutgoing(t){return this._anyOutgoingListeners=this._anyOutgoingListeners||[],this._anyOutgoingListeners.push(t),this}prependAnyOutgoing(t){return this._anyOutgoingListeners=this._anyOutgoingListeners||[],this._anyOutgoingListeners.unshift(t),this}offAnyOutgoing(t){if(!this._anyOutgoingListeners)return this;if(t){const e=this._anyOutgoingListeners;for(let n=0;n<e.length;n++)if(t===e[n])return e.splice(n,1),this}else this._anyOutgoingListeners=[];return this}listenersAnyOutgoing(){return this._anyOutgoingListeners||[]}notifyOutgoingListeners(t){if(this._anyOutgoingListeners&&this._anyOutgoingListeners.length){const e=this._anyOutgoingListeners.slice();for(const n of e)n.apply(this,t.data)}}}function Rr(i){i=i||{},this.ms=i.min||100,this.max=i.max||1e4,this.factor=i.factor||2,this.jitter=i.jitter>0&&i.jitter<=1?i.jitter:0,this.attempts=0}Rr.prototype.duration=function(){var i=this.ms*Math.pow(this.factor,this.attempts++);if(this.jitter){var t=Math.random(),e=Math.floor(t*this.jitter*i);i=(Math.floor(t*10)&1)==0?i-e:i+e}return Math.min(i,this.max)|0};Rr.prototype.reset=function(){this.attempts=0};Rr.prototype.setMin=function(i){this.ms=i};Rr.prototype.setMax=function(i){this.max=i};Rr.prototype.setJitter=function(i){this.jitter=i};class Dc extends cn{constructor(t,e){var n;super(),this.nsps={},this.subs=[],t&&typeof t=="object"&&(e=t,t=void 0),e=e||{},e.path=e.path||"/socket.io",this.opts=e,Lo(this,e),this.reconnection(e.reconnection!==!1),this.reconnectionAttempts(e.reconnectionAttempts||1/0),this.reconnectionDelay(e.reconnectionDelay||1e3),this.reconnectionDelayMax(e.reconnectionDelayMax||5e3),this.randomizationFactor((n=e.randomizationFactor)!==null&&n!==void 0?n:.5),this.backoff=new Rr({min:this.reconnectionDelay(),max:this.reconnectionDelayMax(),jitter:this.randomizationFactor()}),this.timeout(e.timeout==null?2e4:e.timeout),this._readyState="closed",this.uri=t;const s=e.parser||lx;this.encoder=new s.Encoder,this.decoder=new s.Decoder,this._autoConnect=e.autoConnect!==!1,this._autoConnect&&this.open()}reconnection(t){return arguments.length?(this._reconnection=!!t,t||(this.skipReconnect=!0),this):this._reconnection}reconnectionAttempts(t){return t===void 0?this._reconnectionAttempts:(this._reconnectionAttempts=t,this)}reconnectionDelay(t){var e;return t===void 0?this._reconnectionDelay:(this._reconnectionDelay=t,(e=this.backoff)===null||e===void 0||e.setMin(t),this)}randomizationFactor(t){var e;return t===void 0?this._randomizationFactor:(this._randomizationFactor=t,(e=this.backoff)===null||e===void 0||e.setJitter(t),this)}reconnectionDelayMax(t){var e;return t===void 0?this._reconnectionDelayMax:(this._reconnectionDelayMax=t,(e=this.backoff)===null||e===void 0||e.setMax(t),this)}timeout(t){return arguments.length?(this._timeout=t,this):this._timeout}maybeReconnectOnOpen(){!this._reconnecting&&this._reconnection&&this.backoff.attempts===0&&this.reconnect()}open(t){if(~this._readyState.indexOf("open"))return this;this.engine=new Lf(this.uri,this.opts);const e=this.engine,n=this;this._readyState="opening",this.skipReconnect=!1;const s=hi(e,"open",function(){n.onopen(),t&&t()}),r=o=>{this.cleanup(),this._readyState="closed",this.emitReserved("error",o),t?t(o):this.maybeReconnectOnOpen()},a=hi(e,"error",r);if(this._timeout!==!1){const o=this._timeout,l=this.setTimeoutFn(()=>{s(),r(new Error("timeout")),e.close()},o);this.opts.autoUnref&&l.unref(),this.subs.push(()=>{this.clearTimeoutFn(l)})}return this.subs.push(s),this.subs.push(a),this}connect(t){return this.open(t)}onopen(){this.cleanup(),this._readyState="open",this.emitReserved("open");const t=this.engine;this.subs.push(hi(t,"ping",this.onping.bind(this)),hi(t,"data",this.ondata.bind(this)),hi(t,"error",this.onerror.bind(this)),hi(t,"close",this.onclose.bind(this)),hi(this.decoder,"decoded",this.ondecoded.bind(this)))}onping(){this.emitReserved("ping")}ondata(t){try{this.decoder.add(t)}catch(e){this.onclose("parse error",e)}}ondecoded(t){Do(()=>{this.emitReserved("packet",t)},this.setTimeoutFn)}onerror(t){this.emitReserved("error",t)}socket(t,e){let n=this.nsps[t];return n?this._autoConnect&&!n.active&&n.connect():(n=new Nf(this,t,e),this.nsps[t]=n),n}_destroy(t){const e=Object.keys(this.nsps);for(const n of e)if(this.nsps[n].active)return;this._close()}_packet(t){const e=this.encoder.encode(t);for(let n=0;n<e.length;n++)this.engine.write(e[n],t.options)}cleanup(){this.subs.forEach(t=>t()),this.subs.length=0,this.decoder.destroy()}_close(){this.skipReconnect=!0,this._reconnecting=!1,this.onclose("forced close")}disconnect(){return this._close()}onclose(t,e){var n;this.cleanup(),(n=this.engine)===null||n===void 0||n.close(),this.backoff.reset(),this._readyState="closed",this.emitReserved("close",t,e),this._reconnection&&!this.skipReconnect&&this.reconnect()}reconnect(){if(this._reconnecting||this.skipReconnect)return this;const t=this;if(this.backoff.attempts>=this._reconnectionAttempts)this.backoff.reset(),this.emitReserved("reconnect_failed"),this._reconnecting=!1;else{const e=this.backoff.duration();this._reconnecting=!0;const n=this.setTimeoutFn(()=>{t.skipReconnect||(this.emitReserved("reconnect_attempt",t.backoff.attempts),!t.skipReconnect&&t.open(s=>{s?(t._reconnecting=!1,t.reconnect(),this.emitReserved("reconnect_error",s)):t.onreconnect()}))},e);this.opts.autoUnref&&n.unref(),this.subs.push(()=>{this.clearTimeoutFn(n)})}}onreconnect(){const t=this.backoff.attempts;this._reconnecting=!1,this.backoff.reset(),this.emitReserved("reconnect",t)}}const Xr={};function mo(i,t){typeof i=="object"&&(t=i,i=void 0),t=t||{};const e=Z1(i,t.path||"/socket.io"),n=e.source,s=e.id,r=e.path,a=Xr[s]&&r in Xr[s].nsps,o=t.forceNew||t["force new connection"]||t.multiplex===!1||a;let l;return o?l=new Dc(n,t):(Xr[s]||(Xr[s]=new Dc(n,t)),l=Xr[s]),e.query&&!t.query&&(t.query=e.queryKey),l.socket(e.path,t)}Object.assign(mo,{Manager:Dc,Socket:Nf,io:mo,connect:mo});function Ss(i,t,e){return i+(t-i)*e}function hx(i,t,e){let n=t-i;for(;n>Math.PI;)n-=Math.PI*2;for(;n<-Math.PI;)n+=Math.PI*2;return i+n*e}class dx{constructor(t,e={}){this.scene=t,this.socket=null,this.connected=!1,this.connecting=!1,this.playerId=null,this.roomCode=null,this.roomInfo=null,this.isHost=!1,this.rooms=[],this.leaderboard=[],this.radioHistory=[],this.remoteBuses=new Map,this.sendAccum=0,this.sendInterval=1/18,this.callbacks={onRooms:e.onRooms||(()=>{}),onRadio:e.onRadio||(()=>{}),onWorldSync:e.onWorldSync||(()=>{}),onConnectionChange:e.onConnectionChange||(()=>{}),onPlayersChange:e.onPlayersChange||(()=>{}),onLeaderboard:e.onLeaderboard||(()=>{})}}connect(){if(!(this.socket&&(this.connected||this.connecting))){this.connecting=!0;try{this.socket=mo("/omsi-mp",{path:"/socket.io",transports:["websocket","polling"],reconnection:!0,reconnectionAttempts:6,reconnectionDelay:1800,timeout:4500})}catch{this.connecting=!1,this.connected=!1,this.callbacks.onConnectionChange(this.getStatus());return}this.socket.on("connect",()=>{this.connected=!0,this.connecting=!1,this.playerId=this.socket.id,this.callbacks.onConnectionChange(this.getStatus()),this.listRooms()}),this.socket.on("disconnect",()=>{this.connected=!1,this.connecting=!1,this.callbacks.onConnectionChange(this.getStatus())}),this.socket.on("connect_error",()=>{this.connected=!1,this.connecting=!1,this.callbacks.onConnectionChange(this.getStatus())}),this.socket.on("rooms:list",t=>{this.rooms=Array.isArray(t)?t:[],this.callbacks.onRooms(this.rooms)}),this.socket.on("room:players",t=>{t&&(this.isHost=t.hostId===this.playerId,this.roomInfo&&t.hostId&&(this.roomInfo.hostId=t.hostId,this.roomInfo.playerCount=(t.players||[]).length),this._reconcilePlayers(t.players||[]),this.callbacks.onPlayersChange(this.getRemotePlayers(),this.getStatus()))}),this.socket.on("player:joined",t=>{!t||t.id===this.playerId||(this._upsertRemoteState(t),this.callbacks.onPlayersChange(this.getRemotePlayers(),this.getStatus()))}),this.socket.on("player:left",t=>{t&&(this._removeRemoteBus(t.id),this.callbacks.onPlayersChange(this.getRemotePlayers(),this.getStatus()))}),this.socket.on("bus:update",t=>{!t||t.id===this.playerId||this._upsertRemoteState(t)}),this.socket.on("bus:states",t=>{if(!(!t||!Array.isArray(t.states)))for(const e of t.states)e.id!==this.playerId&&this._upsertRemoteState(e)}),this.socket.on("radio:message",t=>{t&&(this.radioHistory.push(t),this.radioHistory.length>50&&this.radioHistory.shift(),this.callbacks.onRadio(t,this.radioHistory))}),this.socket.on("world:state",t=>{t&&(this.roomInfo&&Object.assign(this.roomInfo,t),this.isHost=t.hostId===this.playerId,this.callbacks.onWorldSync(t),this.callbacks.onConnectionChange(this.getStatus()))}),this.socket.on("leaderboard:update",t=>{this.leaderboard=Array.isArray(t?.entries)?t.entries:[],this.callbacks.onLeaderboard(this.leaderboard)})}}disconnect(){this.clearRemoteBuses(),this.roomCode=null,this.roomInfo=null,this.isHost=!1,this.socket&&(this.socket.removeAllListeners(),this.socket.disconnect(),this.socket=null),this.connected=!1,this.connecting=!1,this.callbacks.onConnectionChange(this.getStatus())}leaveRoom(){this.clearRemoteBuses(),this.roomCode=null,this.roomInfo=null,this.isHost=!1,this.leaderboard=[],this.radioHistory=[],this.socket&&this.connected&&this.socket.emit("room:leave"),this.callbacks.onConnectionChange(this.getStatus()),this.callbacks.onPlayersChange([],this.getStatus())}listRooms(){return!this.socket||!this.connected?Promise.resolve([]):new Promise(t=>{this.socket.timeout(3e3).emit("rooms:list",(e,n)=>{!e&&n&&Array.isArray(n.rooms)?(this.rooms=n.rooms,this.callbacks.onRooms(this.rooms),t(this.rooms)):t(this.rooms)})})}createRoom(t={}){return!this.socket||!this.connected?Promise.resolve({ok:!1,error:"Sunucu bağlantısı yok (Çevrimdışı)"}):new Promise(e=>{this.socket.timeout(4500).emit("room:create",t,(n,s)=>{if(n||!s?.ok){e({ok:!1,error:s?.error||"Oda oluşturulamadı"});return}this.roomCode=s.roomCode,this.roomInfo=s.room,this.playerId=s.playerId||this.socket.id,this.isHost=!0,this.radioHistory=Array.isArray(s.radioHistory)?s.radioHistory:[],this._reconcilePlayers(s.players||[]),this.callbacks.onConnectionChange(this.getStatus()),this.callbacks.onPlayersChange(this.getRemotePlayers(),this.getStatus()),e(s)})})}joinRoom(t={}){return!this.socket||!this.connected?Promise.resolve({ok:!1,error:"Sunucu bağlantısı yok (Çevrimdışı)"}):new Promise(e=>{this.socket.timeout(4500).emit("room:join",t,(n,s)=>{if(n||!s?.ok){e({ok:!1,error:s?.error||"Odaya katılınamadı"});return}this.roomCode=s.roomCode,this.roomInfo=s.room,this.playerId=s.playerId||this.socket.id,this.isHost=s.room?.hostId===this.playerId,this.radioHistory=Array.isArray(s.radioHistory)?s.radioHistory:[],this._reconcilePlayers(s.players||[]),this.callbacks.onConnectionChange(this.getStatus()),this.callbacks.onPlayersChange(this.getRemotePlayers(),this.getStatus()),e(s)})})}sendRadio(t){if(!this.socket||!this.connected||!this.roomCode)return!1;const e=String(t||"").trim();return e?(this.socket.emit("radio:send",{text:e}),!0):!1}updateWorld(t={}){return!this.socket||!this.connected||!this.roomCode?!1:(this.socket.emit("world:update",t),!0)}syncLocalState(t,e){!this.socket||!this.connected||!this.roomCode||!t||(this.sendAccum+=e,!(this.sendAccum<this.sendInterval)&&(this.sendAccum=0,this.socket.emit("bus:state",{x:Number(t.x)||0,y:Number(t.y)||0,z:Number(t.z)||0,yaw:Number(t.yaw)||0,articulationAngleRad:Number(t.articulationAngleRad)||0,speedKmh:Number(t.speedKmh)||0,steerAngleRad:Number(t.steerAngleRad)||0,doors:Array.isArray(t.doorStates)?t.doorStates:Array.isArray(t.doors)?t.doors:[0,0,0],lightsOn:!!t.lightsOn,indicators:Number(t.indicators)||0,hazardOn:!!t.hazardOn,ibisLine:String(t.ibisLine||""),ibisDest:String(t.ibisDest||""),busId:t.busId||"ng272",liveryId:t.liveryId||"bvg1989",routeId:t.routeId||"line5_out",delaySec:Number(t.delaySec)||0,score:Number(t.score)||0,passengers:Number(t.passengers)||0})))}updateRemoteBuses(t){const e=Math.min(Math.max(t||.016,0),.1),n=1-Math.exp(-10*e);for(const s of this.remoteBuses.values()){const{smooth:r,target:a,model:o}=s;r.x=Ss(r.x,a.x,n),r.y=Ss(r.y,a.y,n),r.z=Ss(r.z,a.z,n),r.yaw=hx(r.yaw,a.yaw,n),r.articulationAngleRad=Ss(r.articulationAngleRad,a.articulationAngleRad,n),r.speedKmh=Ss(r.speedKmh,a.speedKmh,n),r.steerAngleRad=Ss(r.steerAngleRad,a.steerAngleRad,n);for(let l=0;l<3;l++)r.doors[l]=Ss(r.doors[l]||0,a.doors[l]||0,n);if(o){o.root.position.set(r.x,r.y,r.z),o.root.rotation.set(0,r.yaw,0),typeof o.updateVisuals=="function"&&o.updateVisuals({x:r.x,y:r.y,z:r.z,yaw:r.yaw,speedMs:r.speedKmh/3.6,speedKmh:r.speedKmh,articulationAngleRad:r.articulationAngleRad,steerAngleRad:r.steerAngleRad,doorStates:r.doors,lightsOn:a.lightsOn,indicators:a.indicators,hazardOn:a.hazardOn,pitch:0,roll:0,kneelingAmount:0,wipersLevel:0,brake:a.speedKmh<.2?.2:0,gear:a.speedKmh<-.5?"R":"D"},e);const l=`${a.ibisLine}|${a.ibisDest}`;l!==s.lastDisplayKey&&typeof o.setDestinationDisplay=="function"&&(s.lastDisplayKey=l,o.setDestinationDisplay({line:a.ibisLine||"",destName:a.ibisDest||"BVG",destSubtitle:"",nextStop:"",isRollband:s.busId==="sd200"}))}}}_reconcilePlayers(t){const e=new Set;for(const n of t)n.id!==this.playerId&&(e.add(n.id),this._upsertRemoteState(n));for(const n of Array.from(this.remoteBuses.keys()))e.has(n)||this._removeRemoteBus(n)}_upsertRemoteState(t){if(!t||!t.id||t.id===this.playerId)return;const e=Array.isArray(t.doors)?t.doors:[0,0,0];let n=this.remoteBuses.get(t.id);const s=n&&n.busId!==(t.busId||n.busId);if(!n||s){n&&this._removeRemoteBus(t.id);const r=Oi(t.busId||"ng272"),a=To(t.liveryId||r.defaultLivery);let o=null;if(this.scene)try{o=sh(r,a,{isRemote:!0}),typeof o.setPlayerNameplate=="function"&&o.setPlayerNameplate(t.name||"Sürücü"),o.root.position.set(Number(t.x)||0,Number(t.y)||0,Number(t.z)||0),o.root.rotation.set(0,Number(t.yaw)||0,0),this.scene.add(o.root)}catch(l){console.warn("[MP] Remote bus creation skipped:",l)}n={id:t.id,name:t.name||"BVG Sürücü",busId:t.busId||"ng272",liveryId:t.liveryId||a.id,routeId:t.routeId||"",model:o,lastDisplayKey:"",smooth:{x:Number(t.x)||0,y:Number(t.y)||0,z:Number(t.z)||0,yaw:Number(t.yaw)||0,articulationAngleRad:Number(t.articulationAngleRad)||0,speedKmh:Number(t.speedKmh)||0,steerAngleRad:Number(t.steerAngleRad)||0,doors:[...e]},target:{x:Number(t.x)||0,y:Number(t.y)||0,z:Number(t.z)||0,yaw:Number(t.yaw)||0,articulationAngleRad:Number(t.articulationAngleRad)||0,speedKmh:Number(t.speedKmh)||0,steerAngleRad:Number(t.steerAngleRad)||0,doors:[...e],lightsOn:!!t.lightsOn,indicators:Number(t.indicators)||0,hazardOn:!!t.hazardOn,ibisLine:String(t.ibisLine||""),ibisDest:String(t.ibisDest||""),delaySec:Number(t.delaySec)||0,score:Number(t.score)||0,passengers:Number(t.passengers)||0}},this.remoteBuses.set(t.id,n);return}t.liveryId&&t.liveryId!==n.liveryId&&n.model?.setLivery&&(n.liveryId=t.liveryId,n.model.setLivery(To(t.liveryId))),n.name=t.name||n.name,n.routeId=t.routeId||n.routeId,n.target.x=Number(t.x)??n.target.x,n.target.y=Number(t.y)??n.target.y,n.target.z=Number(t.z)??n.target.z,n.target.yaw=Number(t.yaw)??n.target.yaw,n.target.articulationAngleRad=Number(t.articulationAngleRad)||0,n.target.speedKmh=Number(t.speedKmh)||0,n.target.steerAngleRad=Number(t.steerAngleRad)||0,n.target.doors=[...e],n.target.lightsOn=!!t.lightsOn,n.target.indicators=Number(t.indicators)||0,n.target.hazardOn=!!t.hazardOn,n.target.ibisLine=String(t.ibisLine||""),n.target.ibisDest=String(t.ibisDest||""),n.target.delaySec=Number(t.delaySec)||0,n.target.score=Number(t.score)||0,n.target.passengers=Number(t.passengers)||0}_removeRemoteBus(t){const e=this.remoteBuses.get(t);e&&(e.model&&this.scene&&(this.scene.remove(e.model.root),typeof e.model.dispose=="function"&&e.model.dispose()),this.remoteBuses.delete(t))}clearRemoteBuses(){for(const t of Array.from(this.remoteBuses.keys()))this._removeRemoteBus(t)}getStatus(){return{connected:this.connected,connecting:this.connecting,playerId:this.playerId,roomCode:this.roomCode,roomInfo:this.roomInfo,isHost:this.isHost,onlineCount:this.roomCode?1+this.remoteBuses.size:0}}getRemotePlayers(){return Array.from(this.remoteBuses.values()).map(t=>({id:t.id,name:t.name,busId:t.busId,liveryId:t.liveryId,routeId:t.routeId,x:t.smooth.x,z:t.smooth.z,yaw:t.smooth.yaw,speedKmh:t.target.speedKmh,ibisLine:t.target.ibisLine,ibisDest:t.target.ibisDest,delaySec:t.target.delaySec,score:t.target.score,passengers:t.target.passengers}))}getLeaderboard(){return this.leaderboard}dispose(){this.disconnect()}}const ux=[{id:"clear",icon:"☀️",key:"weatherClear"},{id:"overcast",icon:"☁️",key:"weatherOvercast"},{id:"rain",icon:"🌧️",key:"weatherRain"},{id:"storm",icon:"⛈️",key:"weatherStorm"},{id:"fog",icon:"🌫️",key:"weatherFog"},{id:"snow",icon:"❄️",key:"weatherSnow"}],fx=[{id:"spring",icon:"🌸",key:"seasonSpring"},{id:"summer",icon:"☀️",key:"seasonSummer"},{id:"autumn",icon:"🍂",key:"seasonAutumn"},{id:"winter",icon:"❄️",key:"seasonWinter"}],px=[{id:"arcade",key:"realismArcade"},{id:"realistic",key:"realismRealistic"},{id:"pro",key:"realismPro"}],Bf=[{keys:"W / S  or  ↑ / ↓",tr:"Gaz / Fren ve Otomatik Geri Vites",de:"Gas / Bremse & Auto-Rückwärts",en:"Throttle / Brake & Auto-Reverse"},{keys:"A / D  or  ← / →",tr:"Sola / Sağa Direksiyon",de:"Lenkung (Links / Rechts)",en:"Steering (Left / Right)"},{keys:"E",tr:"Motoru Çalıştır / Kapat (+ Akü)",de:"Motor Start / Stop (+ Batterie)",en:"Engine Start / Stop (+ Battery)"},{keys:"Space",tr:"El Freni (Park Freni)",de:"Feststellbremse",en:"Parking Brake"},{keys:"B",tr:"Motor Freni / Retarder",de:"Motorbremse / Retarder",en:"Engine Brake / Retarder"},{keys:"Shift / Ctrl",tr:"Vites Yükselt / Düşür (Kısa Basış)",de:"Gang hoch / runter (Tippen)",en:"Shift Up / Down (Tap)"},{keys:"C",tr:"Hız Sabitleyici (Cruise Control)",de:"Tempomat (Cruise Control)",en:"Cruise Control"},{keys:"Q",tr:"Durak Freni (Haltestellenbremse)",de:"Haltestellenbremse",en:"Bus Stop Brake"},{keys:"L",tr:"Far Modları (Kapalı / Park / Kısa)",de:"Licht (Aus / Stand / Abblend)",en:"Lights (Off / Park / Low)"},{keys:"K",tr:"Uzun Farlar / Sellektör",de:"Fernlicht / Lichthupe",en:"High Beam / Flash"},{keys:"F",tr:"Dörtlü İkaz Işıkları",de:"Warnblinker",en:"Hazard Lights"},{keys:"H",tr:"Korna (Basılı Tut)",de:"Hupe (Halten)",en:"Horn (Hold)"},{keys:"P",tr:"Ön Cam Silecekleri (0–3)",de:"Scheibenwischer (0–3)",en:"Windshield Wipers (0–3)"},{keys:"O",tr:"Çakar / Tepe Uyarı Lambaları",de:"Rundumleuchte / Warnlicht",en:"Beacon / Roof Warning Lights"},{keys:"Ğ / Ü  (or  [ / ])",tr:"Sol / Sağ Sinyal (TR & EN Klavye)",de:"Blinker Links / Rechts",en:"Left / Right Indicator"},{keys:"Z / X / V",tr:"Kapı D1 / D2 / D3 Aç-Kapat",de:"Tür D1 / D2 / D3",en:"Door D1 / D2 / D3 Toggle"},{keys:"N",tr:"Çömelme Süspansiyon (Kneeling)",de:"Kneeling (Absenken)",en:"Kneeling Suspension"},{keys:"1 – 9",tr:"9 Kamera Açısı (Kabin, Takip, Üst...)",de:"9 Kamerawinkel (1–9)",en:"9 Camera Angles (1–9)"},{keys:"I",tr:"Pano Modu (Tam → Kompakt → Minimal)",de:"HUD-Modus wechseln",en:"Cycle Dashboard Mode"},{keys:"M",tr:"İnteraktif Dünya Haritası",de:"Interaktive Weltkarte",en:"Interactive World Map"},{keys:"G",tr:"Garaj Yöneticisi (Otobüs/Boya/Tamir)",de:"Garage (Bus/Lack/Service)",en:"Garage Manager (Bus/Service)"},{keys:"R",tr:"FM Radyo / Müzikçalar",de:"FM-Radio / Musikplayer",en:"FM Radio / Music Player"},{keys:"F2",tr:"Sanal Aynaları Göster / Gizle",de:"Virtuelle Spiegel ein/aus",en:"Toggle Virtual Mirrors"},{keys:"F3",tr:"Rota Danışmanı Göster / Gizle / Mod",de:"Routenberater ein/aus/Modus",en:"Toggle / Cycle Route Advisor"},{keys:"F4",tr:"Danışman: GPS Navigasyon & Mesafe",de:"Berater: Navigation & Distanz",en:"Advisor: GPS Navigation"},{keys:"F5  (or  Tab)",tr:"Danışman: IBIS-2 Bilgisayarı",de:"Berater: IBIS-2 Bordcomputer",en:"Advisor: IBIS-2 Computer"},{keys:"F6",tr:"Danışman: Sefer Tarifesi (Fahrplan)",de:"Berater: Fahrplan",en:"Advisor: Timetable"},{keys:"F7",tr:"Danışman: Araç Teşhisi & Tamir",de:"Berater: Fahrzeugdiagnose",en:"Advisor: Diagnostics & Repair"},{keys:"F8  (or  T)",tr:"Danışman: 1989 DM Bilet Makinesi",de:"Berater: Fahrkartendrucker",en:"Advisor: 1989 DM Tickets"},{keys:"F9  (or  U)",tr:"Danışman: MP Filo / Telsiz / Özet",de:"Berater: MP-Flotte & Auswertung",en:"Advisor: MP Fleet / Summary"},{keys:"F10",tr:"Ekran Görüntüsü Kaydet (PNG)",de:"Screenshot speichern (PNG)",en:"Save Screenshot (PNG)"},{keys:"Shift + 1..5",tr:"Hızlı Bilet Tipi Seçimi",de:"Schnellwahl Fahrkarte",en:"Quick Ticket Select"},{keys:"F1 / Esc",tr:"Yardım / Kapat veya Ana Menü",de:"Hilfe / Schließen & Menü",en:"Help / Close or Menu"}];function Ja(i){const t=Math.floor((i%24+24)%24),e=Math.round((i-Math.floor(i))*60)%60;return`${String(t).padStart(2,"0")}:${String(e).padStart(2,"0")}`}function mx(){try{const i=localStorage.getItem("omsi2_career_v1"),t=i?JSON.parse(i):[];return Array.isArray(t)?t:[]}catch{return[]}}class gx{constructor(t,e,n={}){this.rootEl=t,this.state={lang:e.lang||"tr",tab:"play",mapId:e.mapId||"spandau",year:e.year||1989,month:e.month||10,busId:e.busId||"ng272",liveryId:e.liveryId||"bvg1989",routeId:e.routeId||"line5_out",weather:e.weather||"clear",season:e.season||"autumn",hour:e.hour??10.5,realism:e.realism||"realistic",gearboxMode:e.gearboxMode||"auto",autoTicket:!!e.autoTicket,randomFailures:!!e.randomFailures,helperArrows:e.helperArrows!==!1,playerName:e.playerName||localStorage.getItem("omsi2_driver_name")||"Kaptan",roomName:"Spandau Akşam Seferi",roomPrivate:!1,joinCode:"SPANDAU-1",mpMessage:""},this.mpStatus={connected:!1,roomCode:null,onlineCount:0},this.rooms=[],this.visible=!0,this.callbacks={onLangChange:n.onLangChange||(()=>{}),onStartSolo:n.onStartSolo||(()=>{}),onCreateRoom:n.onCreateRoom||(async()=>({ok:!1})),onJoinRoom:n.onJoinRoom||(async()=>({ok:!1})),onRefreshRooms:n.onRefreshRooms||(()=>{}),onConfigChange:n.onConfigChange||(()=>{})},this.el=document.createElement("div"),this.el.className="omsi-launcher-overlay",this.rootEl.appendChild(this.el),this.render()}getConfig(){return{lang:this.state.lang,mapId:this.state.mapId,year:this.state.year,month:this.state.month,busId:this.state.busId,liveryId:this.state.liveryId,routeId:this.state.routeId,weather:this.state.weather,season:this.state.season,hour:this.state.hour,realism:this.state.realism,gearboxMode:this.state.gearboxMode,autoTicket:this.state.autoTicket,randomFailures:this.state.randomFailures,helperArrows:this.state.helperArrows,playerName:this.state.playerName}}setMpStatus(t,e){t&&(this.mpStatus=t),Array.isArray(e)&&(this.rooms=e),this.visible&&(this.state.tab==="mp"||this.el.querySelector("[data-mp-badge]"))&&(this._updateMpBadge(),this.state.tab==="mp"&&this.render())}setRooms(t){this.rooms=Array.isArray(t)?t:[],this.visible&&this.state.tab==="mp"&&this.render()}show(t){t&&(this.state.tab=t),this.visible=!0,this.el.classList.remove("hidden"),this.render()}hide(){this.visible=!1,this.el.classList.add("hidden")}_updateMpBadge(){const t=this.el.querySelector("[data-mp-badge]");t&&(this.mpStatus.connected?(t.className="launcher-status online",t.innerHTML=`<span class="dot"></span> Sunucu Çevrimiçi${this.mpStatus.roomCode?` • ${this.mpStatus.roomCode}`:""}`):(t.className="launcher-status offline",t.innerHTML='<span class="dot"></span> Çevrimdışı / Solo Hazır'))}_chronoBadgeInfo(){const t=wr(this.state.year,this.state.month),e=this.state.lang;return t==="preWall"?{cls:"prewall",text:Vt("chronoPreWall",e),dateLabel:`${String(this.state.month).padStart(2,"0")}/${this.state.year}`}:t==="mauerfall"?{cls:"mauerfall",text:Vt("chronoFall",e),dateLabel:`${String(this.state.month).padStart(2,"0")}/${this.state.year}`}:{cls:"unified",text:Vt("chronoUnified",e),dateLabel:`${String(this.state.month).padStart(2,"0")}/${this.state.year}`}}_ensureValidRoute(){const t=Ln(this.state.mapId);t.routes.some(e=>e.id===this.state.routeId)||(this.state.routeId=t.routes[0].id)}_renderPlayTab(){const t=this.state.lang,e=Ln(this.state.mapId),n=Oi(this.state.busId),s=this._chronoBadgeInfo(),r=mb.map(d=>`
      <button type="button" class="sel-card ${d.id===this.state.mapId?"active":""}" data-map="${d.id}">
        <div class="sel-card-title">${_i(d.name,t)}</div>
        <div class="sel-card-sub">${_i(d.description,t)}</div>
        <div class="sel-card-meta">
          <span>${d.routes.length} ${Vt("route",t)}</span>
          ${d.hasChrono?'<span class="pill-mini amber">CHRONO 1986–1994</span>':'<span class="pill-mini green">KLASİK</span>'}
        </div>
      </button>
    `).join(""),a=(this.state.year-1986)*12+(this.state.month-1),o=e.hasChrono?`
      <div class="launcher-panel chrono-panel ${s.cls}">
        <div class="panel-head-row">
          <span class="section-label">${Vt("chronoYear",t)}</span>
          <span class="chrono-date-pill ${s.cls}">${s.dateLabel}</span>
        </div>
        <input type="range" id="chrono-slider" min="0" max="107" step="1" value="${a}" class="omsi-range chrono-range" />
        <div class="chrono-ticks">
          <span>1986</span>
          <span class="mauerfall-mark">11/1989 ★ Mauerfall</span>
          <span>1991 (130/137)</span>
          <span>1994</span>
        </div>
        <div class="chrono-status-text">${s.text}</div>
        <div class="chrono-line-badges">
          ${e.routes.map(d=>{const u=In(e.id,d.id,this.state.year,this.state.month);return`<span class="line-chip" style="border-color:${u.color};background:${u.color}22">${u.line} → ${u.destName}</span>`}).join("")}
        </div>
      </div>
    `:"",l=df.map(d=>`
      <button type="button" class="sel-card bus-card ${d.id===this.state.busId?"active":""}" data-bus="${d.id}">
        <div class="sel-card-top">
          <span class="sel-card-title">${d.shortName}</span>
          <span class="pill-mini">${d.year}</span>
        </div>
        <div class="sel-card-cat">${_i(d.category,t)}</div>
        <div class="sel-card-specs">
          <span>${d.length.toFixed(1)}m</span>
          <span>${d.doors} kapı</span>
          <span>${d.displayType==="rollband"?"Rollband":"ANNAX LED"}</span>
          ${d.articulated?'<span class="pill-mini amber">Körüklü</span>':""}
          ${d.doubleDecker?'<span class="pill-mini blue">2 Kat</span>':""}
        </div>
        <div class="sel-card-sub">${_i(d.description,t)}</div>
      </button>
    `).join(""),c=uf.map(d=>`
      <button type="button" class="livery-swatch ${d.id===this.state.liveryId?"active":""}" data-livery="${d.id}" title="${_i(d.name,t)}">
        <span class="swatch-colors">
          <span style="background:${d.primary}"></span>
          <span style="background:${d.stripe}"></span>
          <span style="background:${d.secondary}"></span>
        </span>
        <span class="swatch-name">${_i(d.name,t)}</span>
      </button>
    `).join(""),h=e.routes.map(d=>{const u=In(e.id,d.id,this.state.year,this.state.month);return`
        <button type="button" class="route-card ${d.id===this.state.routeId?"active":""}" data-route="${d.id}">
          <span class="route-num" style="background:${u.color}">${u.line}</span>
          <div class="route-info">
            <div class="route-dest">${u.destName}</div>
            <div class="route-sub">${u.destSubtitle||""} • ${u.stops.length} durak • ${u.distanceKm} km</div>
          </div>
          <span class="route-ibis">IBIS ${u.ibisCode}</span>
        </button>
      `}).join("");return`
      <div class="launcher-grid">
        <div class="launcher-col">
          <div class="launcher-panel">
            <div class="section-label">${Vt("selectMap",t)}</div>
            <div class="cards-2">${r}</div>
          </div>
          ${o}
          <div class="launcher-panel">
            <div class="section-label">${Vt("selectRoute",t)}</div>
            <div class="route-list">${h}</div>
          </div>
        </div>

        <div class="launcher-col">
          <div class="launcher-panel">
            <div class="section-label">${Vt("selectBus",t)}</div>
            <div class="cards-2">${l}</div>
          </div>

          <div class="launcher-panel">
            <div class="section-label">${Vt("selectLivery",t)}</div>
            <div class="livery-grid">${c}</div>
          </div>

          <div class="launcher-panel env-panel">
            <div class="env-row">
              <div>
                <div class="section-label">${Vt("selectWeather",t)}</div>
                <div class="chip-group">
                  ${ux.map(d=>`
                    <button type="button" class="chip-btn ${d.id===this.state.weather?"active":""}" data-weather="${d.id}">
                      ${d.icon} ${Vt(d.key,t)}
                    </button>
                  `).join("")}
                </div>
              </div>
              <div>
                <div class="section-label">${Vt("selectSeason",t)}</div>
                <div class="chip-group">
                  ${fx.map(d=>`
                    <button type="button" class="chip-btn ${d.id===this.state.season?"active":""}" data-season="${d.id}">
                      ${d.icon} ${Vt(d.key,t)}
                    </button>
                  `).join("")}
                </div>
              </div>
            </div>

            <div class="time-row">
              <div class="panel-head-row">
                <span class="section-label">${Vt("selectTime",t)}</span>
                <span class="clock-preview">${Ja(this.state.hour)}</span>
              </div>
              <input type="range" id="hour-slider" min="0" max="23.75" step="0.25" value="${this.state.hour}" class="omsi-range" />
              <div class="quick-hours">
                <button type="button" class="mini-btn" data-hour="6.5">06:30</button>
                <button type="button" class="mini-btn" data-hour="10.5">10:30</button>
                <button type="button" class="mini-btn" data-hour="17.75">17:45</button>
                <button type="button" class="mini-btn" data-hour="21.5">21:30</button>
                <button type="button" class="mini-btn" data-hour="1.5">01:30</button>
              </div>
            </div>

            <div class="options-row">
              <div class="realism-col">
                <div class="section-label">${Vt("realismPreset",t)}</div>
                <select id="realism-select" class="omsi-select">
                  ${px.map(d=>`<option value="${d.id}" ${d.id===this.state.realism?"selected":""}>${Vt(d.key,t)}</option>`).join("")}
                </select>
              </div>
              ${n.hasManualOption?`
              <div class="realism-col">
                <div class="section-label">${Vt("gearbox",t)}</div>
                <select id="gearbox-select" class="omsi-select">
                  <option value="auto" ${this.state.gearboxMode==="auto"?"selected":""}>${Vt("autoGear",t)}</option>
                  <option value="manual" ${this.state.gearboxMode==="manual"?"selected":""}>${Vt("manualGear",t)}</option>
                </select>
              </div>`:""}
            </div>

            <div class="toggle-grid">
              <label class="omsi-toggle">
                <input type="checkbox" id="chk-auto-ticket" ${this.state.autoTicket?"checked":""} />
                <span>${Vt("autoTicket",t)}</span>
              </label>
              <label class="omsi-toggle">
                <input type="checkbox" id="chk-failures" ${this.state.randomFailures?"checked":""} />
                <span>${Vt("randomFailures",t)}</span>
              </label>
              <label class="omsi-toggle">
                <input type="checkbox" id="chk-arrows" ${this.state.helperArrows?"checked":""} />
                <span>${Vt("helperArrows",t)}</span>
              </label>
            </div>
          </div>
        </div>
      </div>

      <div class="launcher-footer">
        <button type="button" class="btn-secondary" id="btn-goto-mp">🌐 ${Vt("joinOrCreate",t)}</button>
        <button type="button" class="btn-primary-launch" id="btn-start-solo">▶ ${Vt("startSolo",t)}</button>
      </div>
    `}_renderMpTab(){const t=this.state.lang,e=this.rooms.length?this.rooms.map(n=>`
        <div class="mp-room-row">
          <div>
            <div class="mp-room-name">${n.name} <span class="pill-mini amber">${n.code}</span></div>
            <div class="mp-room-meta">${n.mapId==="grundorf"?"Grundorf":"Berlin-Spandau"} • ${n.month}/${n.year} • ${n.weather} • ${Ja(n.hour)}</div>
          </div>
          <div class="mp-room-actions">
            <span class="mp-count">${n.playerCount}/${n.maxPlayers}</span>
            <button type="button" class="btn-small-primary" data-join-code="${n.code}">${Vt("joinRoom",t)}</button>
          </div>
        </div>
      `).join(""):`<div class="mp-empty">${this.mpStatus.connected?Vt("noRooms",t):Vt("offlineFallback",t)}</div>`;return`
      <div class="mp-lobby-wrap">
        <div class="launcher-panel">
          <div class="panel-head-row">
            <span class="section-label">${Vt("playerName",t)}</span>
            <button type="button" class="mini-btn" id="btn-refresh-rooms">↻ Yenile</button>
          </div>
          <div class="mp-inline-row">
            <input type="text" id="mp-player-name" class="omsi-input" maxlength="24" value="${this.state.playerName}" placeholder="BVG Kaptan" />
            <input type="text" id="mp-join-code" class="omsi-input code-input" maxlength="12" value="${this.state.joinCode}" placeholder="SPANDAU-1" />
            <button type="button" class="btn-secondary" id="btn-join-code">${Vt("joinRoom",t)}</button>
          </div>
          ${this.state.mpMessage?`<div class="mp-msg">${this.state.mpMessage}</div>`:""}
        </div>

        <div class="launcher-grid mp-grid">
          <div class="launcher-panel">
            <div class="section-label">${Vt("publicRooms",t)}</div>
            <div class="mp-rooms-list">${e}</div>
          </div>

          <div class="launcher-panel">
            <div class="section-label">${Vt("createRoom",t)}</div>
            <div class="mp-form">
              <label>
                <span>Oda Adı</span>
                <input type="text" id="mp-room-name" class="omsi-input" maxlength="36" value="${this.state.roomName}" />
              </label>
              <label class="omsi-toggle">
                <input type="checkbox" id="mp-room-private" ${this.state.roomPrivate?"checked":""} />
                <span>Özel Oda (5 haneli kod ile giriş)</span>
              </label>
              <div class="mp-form-summary">
                Harita: <b>${this.state.mapId==="grundorf"?"Grundorf":"Spandau"}</b> • Chrono: <b>${this.state.month}/${this.state.year}</b><br/>
                Otobüs: <b>${Oi(this.state.busId).shortName}</b> • Hava: <b>${this.state.weather}</b> • Saat: <b>${Ja(this.state.hour)}</b>
              </div>
              <button type="button" class="btn-primary-launch full" id="btn-create-room">+ ${Vt("createRoom",t)}</button>
            </div>
          </div>
        </div>
      </div>
    `}_renderControlsTab(){const t=this.state.lang;return`
      <div class="launcher-panel controls-panel">
        <div class="section-label">${Vt("tabControls",t)}</div>
        <table class="controls-table">
          <thead>
            <tr>
              <th>Tuş / Key</th>
              <th>Açıklama / Description</th>
            </tr>
          </thead>
          <tbody>
            ${Bf.map(e=>`
              <tr>
                <td><kbd>${e.keys}</kbd></td>
                <td>${e[t]||e.tr}</td>
              </tr>
            `).join("")}
          </tbody>
        </table>
      </div>
    `}_renderCareerTab(){const t=this.state.lang,e=mx();if(!e.length)return`
        <div class="launcher-panel career-empty">
          <h3>🏁 ${Vt("tabCareer",t)}</h3>
          <p>Henüz tamamlanmış sefer kaydınız yok. Bir sefer bitirdiğinizde Auswertung notlarınız burada saklanır.</p>
        </div>
      `;const n=e.slice(0,20).map(s=>`
      <tr>
        <td><b>${s.grade||"-"}</b></td>
        <td>${s.line||"-"} ${s.destName||""}</td>
        <td>${s.punctualityPct??0}%</td>
        <td>${s.comfortPct??0}%</td>
        <td>${s.ticketingPct??0}%</td>
        <td>${s.safetyPct??0}%</td>
        <td>${s.stopsServed??0}/${s.totalStops??0}</td>
        <td>${Number(s.revenueDM||0).toFixed(2)} DM</td>
      </tr>
    `).join("");return`
      <div class="launcher-panel">
        <div class="section-label">${Vt("auswertungTitle",t)}</div>
        <table class="controls-table">
          <thead>
            <tr>
              <th>Not</th>
              <th>Hat</th>
              <th>Dakiklik</th>
              <th>Konfor</th>
              <th>Bilet</th>
              <th>Güvenlik</th>
              <th>Durak</th>
              <th>Hasılat</th>
            </tr>
          </thead>
          <tbody>${n}</tbody>
        </table>
      </div>
    `}render(){const t=this.state.lang;let e="";this.state.tab==="play"?e=this._renderPlayTab():this.state.tab==="mp"?e=this._renderMpTab():this.state.tab==="controls"?e=this._renderControlsTab():e=this._renderCareerTab(),this.el.innerHTML=`
      <div class="launcher-shell">
        <header class="launcher-header">
          <div class="brand-block">
            <div class="brand-logo">BVG</div>
            <div>
              <h1 class="brand-title">${Vt("appTitle",t)}</h1>
              <div class="brand-sub">${Vt("appSubtitle",t)}</div>
            </div>
          </div>

          <div class="header-right">
            <div data-mp-badge class="launcher-status ${this.mpStatus.connected?"online":"offline"}">
              <span class="dot"></span> ${this.mpStatus.connected?"Sunucu Çevrimiçi":"Çevrimdışı / Solo Hazır"}
            </div>
            <div class="lang-switch">
              ${yb.map(n=>`
                <button type="button" class="lang-btn ${n.code===t?"active":""}" data-lang="${n.code}">${n.code.toUpperCase()}</button>
              `).join("")}
            </div>
          </div>
        </header>

        <nav class="launcher-tabs">
          <button type="button" class="tab-btn ${this.state.tab==="play"?"active":""}" data-tab="play">🚌 ${Vt("tabPlay",t)}</button>
          <button type="button" class="tab-btn ${this.state.tab==="mp"?"active":""}" data-tab="mp">🌐 ${Vt("tabMultiplayer",t)}</button>
          <button type="button" class="tab-btn ${this.state.tab==="controls"?"active":""}" data-tab="controls">⌨️ ${Vt("tabControls",t)}</button>
          <button type="button" class="tab-btn ${this.state.tab==="career"?"active":""}" data-tab="career">🏆 ${Vt("tabCareer",t)}</button>
        </nav>

        <div class="launcher-body">${e}</div>
      </div>
    `,this._bindEvents()}_bindEvents(){this.el.querySelectorAll("[data-lang]").forEach(b=>{b.addEventListener("click",()=>{this.state.lang=b.dataset.lang,this.callbacks.onLangChange(this.state.lang),this.render()})}),this.el.querySelectorAll("[data-tab]").forEach(b=>{b.addEventListener("click",()=>{this.state.tab=b.dataset.tab,this.state.tab==="mp"&&this.callbacks.onRefreshRooms(),this.render()})}),this.el.querySelectorAll("[data-map]").forEach(b=>{b.addEventListener("click",()=>{this.state.mapId=b.dataset.map;const _=Ln(this.state.mapId);this.state.year=_.defaultYear,this.state.month=_.defaultMonth,this._ensureValidRoute(),this.callbacks.onConfigChange(this.getConfig()),this.render()})});const t=this.el.querySelector("#chrono-slider");t&&(t.addEventListener("input",()=>{const b=Number(t.value);this.state.year=1986+Math.floor(b/12),this.state.month=b%12+1,this.render()}),t.addEventListener("change",()=>{this.callbacks.onConfigChange(this.getConfig())})),this.el.querySelectorAll("[data-bus]").forEach(b=>{b.addEventListener("click",()=>{this.state.busId=b.dataset.bus;const _=Oi(this.state.busId);this.state.liveryId=_.defaultLivery||this.state.liveryId,_.hasManualOption||(this.state.gearboxMode="auto"),this.callbacks.onConfigChange(this.getConfig()),this.render()})}),this.el.querySelectorAll("[data-livery]").forEach(b=>{b.addEventListener("click",()=>{this.state.liveryId=b.dataset.livery,this.callbacks.onConfigChange(this.getConfig()),this.render()})}),this.el.querySelectorAll("[data-route]").forEach(b=>{b.addEventListener("click",()=>{this.state.routeId=b.dataset.route,this.callbacks.onConfigChange(this.getConfig()),this.render()})}),this.el.querySelectorAll("[data-weather]").forEach(b=>{b.addEventListener("click",()=>{this.state.weather=b.dataset.weather,this.callbacks.onConfigChange(this.getConfig()),this.render()})}),this.el.querySelectorAll("[data-season]").forEach(b=>{b.addEventListener("click",()=>{this.state.season=b.dataset.season,this.callbacks.onConfigChange(this.getConfig()),this.render()})});const e=this.el.querySelector("#hour-slider");e&&e.addEventListener("input",()=>{this.state.hour=Number(e.value);const b=this.el.querySelector(".clock-preview");b&&(b.textContent=Ja(this.state.hour))}),this.el.querySelectorAll("[data-hour]").forEach(b=>{b.addEventListener("click",()=>{this.state.hour=Number(b.dataset.hour),this.render()})});const n=this.el.querySelector("#realism-select");n&&n.addEventListener("change",()=>{this.state.realism=n.value,this.state.realism==="arcade"?(this.state.autoTicket=!0,this.state.randomFailures=!1,this.state.helperArrows=!0):this.state.realism==="pro"?(this.state.autoTicket=!1,this.state.randomFailures=!0,this.state.helperArrows=!1):(this.state.autoTicket=!1,this.state.randomFailures=!1,this.state.helperArrows=!0),this.render()});const s=this.el.querySelector("#gearbox-select");s&&s.addEventListener("change",()=>{this.state.gearboxMode=s.value});const r=this.el.querySelector("#chk-auto-ticket");r&&r.addEventListener("change",()=>{this.state.autoTicket=r.checked});const a=this.el.querySelector("#chk-failures");a&&a.addEventListener("change",()=>{this.state.randomFailures=a.checked});const o=this.el.querySelector("#chk-arrows");o&&o.addEventListener("change",()=>{this.state.helperArrows=o.checked});const l=this.el.querySelector("#btn-start-solo");l&&l.addEventListener("click",()=>this.callbacks.onStartSolo(this.getConfig()));const c=this.el.querySelector("#btn-goto-mp");c&&c.addEventListener("click",()=>{this.state.tab="mp",this.callbacks.onRefreshRooms(),this.render()});const h=this.el.querySelector("#mp-player-name");h&&h.addEventListener("input",()=>{this.state.playerName=h.value;try{localStorage.setItem("omsi2_driver_name",this.state.playerName)}catch{}});const d=this.el.querySelector("#mp-join-code");d&&d.addEventListener("input",()=>{this.state.joinCode=d.value.toUpperCase()});const u=this.el.querySelector("#mp-room-name");u&&u.addEventListener("input",()=>{this.state.roomName=u.value});const f=this.el.querySelector("#mp-room-private");f&&f.addEventListener("change",()=>{this.state.roomPrivate=f.checked});const g=this.el.querySelector("#btn-refresh-rooms");g&&g.addEventListener("click",()=>this.callbacks.onRefreshRooms());const y=this.el.querySelector("#btn-create-room");y&&y.addEventListener("click",async()=>{this.state.mpMessage="Oda oluşturuluyor...",this.render();const b=await this.callbacks.onCreateRoom({...this.getConfig(),name:this.state.roomName,isPrivate:this.state.roomPrivate});b?.ok||(this.state.mpMessage=b?.error||"Oda oluşturulamadı",this.render())});const m=async b=>{this.state.mpMessage=`${b} odasına bağlanılıyor...`,this.render();const _=await this.callbacks.onJoinRoom({...this.getConfig(),roomCode:b});_?.ok||(this.state.mpMessage=_?.error||"Odaya katılınamadı",this.render())},p=this.el.querySelector("#btn-join-code");p&&p.addEventListener("click",()=>m(this.state.joinCode||"SPANDAU-1")),this.el.querySelectorAll("[data-join-code]").forEach(b=>{b.addEventListener("click",()=>m(b.dataset.joinCode))})}}const wl=["full","compact","minimal"],ja=["nav","ibis","timetable","diag","ticket","mp"],Tl=[{idx:0,freq:"OFF",name:"Kapalı"},{idx:1,freq:"88.8",name:"SFB Berlin 88.8"},{idx:2,freq:"94.3",name:"RIAS 2"},{idx:3,freq:"98.2",name:"BVG Klasik Jazz"},{idx:4,freq:"101.6",name:"Türk FM"},{idx:5,freq:"URL",name:"Özel Stream"}];function Qa(i){const t=(Math.floor(i)%86400+86400)%86400,e=Math.floor(t/3600),n=Math.floor(t%3600/60),s=t%60;return`${String(e).padStart(2,"0")}:${String(n).padStart(2,"0")}:${String(s).padStart(2,"0")}`}function to(i){return Number.isFinite(i)?i>=1e3?`${(i/1e3).toFixed(2)} km`:`${Math.round(i)} m`:"-"}class _x{constructor(t,e={}){this.rootEl=t,this.lang="tr",this.visible=!1,this.dashMode="full",this.mirrorsVisible=!0,this.advisorOpen=!1,this.advisorPage="nav",this.worldMapOpen=!1,this.garageOpen=!1,this.radioOpen=!1,this.helpVisible=!1,this.drawers={ibis:!1,ticket:!1,timetable:!1},this.ticketMsgTimer=0,this.ticketFeedback="",this._lastTimetableKey="",this._lastTicketKey="",this._lastDiagKey="",this._lastMpKey="",this._lastGarageKey="",this._lastRadioKey="",this._lastRoutesKey="",this.mapView={zoom:1,panX:0,panY:0,dragging:!1,lastX:0,lastY:0,moved:!1,selectedStop:null,screenStops:[]},this.garageDraft={busId:"ng272",liveryId:"bvg1989",gearboxMode:"auto"},this._lastState=null,this.callbacks={onQuickStart:e.onQuickStart||(()=>{}),onCycleCamera:e.onCycleCamera||(()=>{}),onToggleArrows:e.onToggleArrows||(()=>{}),onRepair:e.onRepair||(()=>{}),onRefuel:e.onRefuel||(()=>{}),onWash:e.onWash||(()=>{}),onScreenshot:e.onScreenshot||(()=>{}),onFinishShift:e.onFinishShift||(()=>{}),onOpenMenu:e.onOpenMenu||(()=>{}),onToggleMirrors:e.onToggleMirrors||(()=>{}),onToggleMp:e.onToggleMp||(()=>{}),onSwitchAction:e.onSwitchAction||(()=>{}),onIbisKey:e.onIbisKey||(()=>{}),onIbisAuto:e.onIbisAuto||(()=>{}),onSelectRoute:e.onSelectRoute||(()=>{}),onTicketSelect:e.onTicketSelect||(()=>{}),onCoinAdd:e.onCoinAdd||(()=>{}),onCoinClear:e.onCoinClear||(()=>{}),onTicketIssue:e.onTicketIssue||(()=>{}),onToggleAutoTicket:e.onToggleAutoTicket||(()=>{}),onRestartShift:e.onRestartShift||(()=>{}),onGarageApply:e.onGarageApply||(()=>{}),onRadioStation:e.onRadioStation||(()=>{}),onRadioNext:e.onRadioNext||(()=>{}),onRadioPrev:e.onRadioPrev||(()=>{}),onRadioVolume:e.onRadioVolume||(()=>{}),onRadioUrl:e.onRadioUrl||(()=>{}),onSendRadio:e.onSendRadio||(()=>{})},this.el=document.createElement("div"),this.el.className="omsi-hud hidden",this.el.dataset.dashMode=this.dashMode,this.el.innerHTML=this._buildMarkup(),this.rootEl.appendChild(this.el),this.fogEl=this.el.querySelector("[data-fog-overlay]"),this.frostEl=this.el.querySelector("[data-frost-overlay]"),this.flashEl=this.el.querySelector("[data-shutter-flash]"),this.toastLayer=this.el.querySelector("[data-toasts]"),this.speedCanvas=this.el.querySelector("[data-gauge-speed]"),this.rpmCanvas=this.el.querySelector("[data-gauge-rpm]"),this.mirrorLeft=this.el.querySelector("[data-mirror-left]"),this.mirrorRight=this.el.querySelector("[data-mirror-right]"),this.mirrorInner=this.el.querySelector("[data-mirror-inner]"),this.navCanvas=this.el.querySelector("[data-nav-canvas]"),this.worldMapCanvas=this.el.querySelector("[data-world-map-canvas]"),this._bindEvents()}_buildMarkup(){return`
      <!-- Windshield Fog / Frost / Screenshot Flash -->
      <div class="windshield-fog" data-fog-overlay></div>
      <div class="windshield-frost" data-frost-overlay></div>
      <div class="shutter-flash" data-shutter-flash></div>

      <!-- F2 VIRTUAL MIRRORS (corner mounted, realistic bezel frames) -->
      <div class="mirrors-overlay" data-mirrors-strip>
        <div class="mirror-frame mirror-left">
          <div class="mirror-cap">Sol Ayna (F2)</div>
          <canvas data-mirror-left width="192" height="112"></canvas>
        </div>
        <div class="mirror-frame mirror-inner">
          <div class="mirror-cap">İç Ayna</div>
          <canvas data-mirror-inner width="168" height="64"></canvas>
        </div>
        <div class="mirror-frame mirror-right">
          <div class="mirror-cap">Sağ Ayna (F2)</div>
          <canvas data-mirror-right width="192" height="112"></canvas>
        </div>
      </div>

      <!-- TOP BAR -->
      <header class="hud-top">
        <div class="hud-top-left">
          <div class="hud-line-pill">
            <span class="hud-line-num" data-line>--</span>
            <span class="hud-dest" data-dest>IBIS Hazır</span>
          </div>
          <div class="hud-stop-pill">
            <span class="hud-stop-label">Sonraki:</span>
            <span class="hud-stop-name" data-next-stop>-</span>
            <span class="hud-stop-dist" data-next-dist></span>
            <span class="wagen-haelt-lamp" data-wagen-haelt>WAGEN HÄLT</span>
          </div>
          <div class="hud-delay-badge ontime" data-delay>±0s</div>
        </div>

        <div class="hud-top-center">
          <div class="hud-meta-pill">
            <span data-clock>10:30:00</span>
            <span class="sep">•</span>
            <span data-chrono>10/1989</span>
            <span class="sep">•</span>
            <span data-weather>☀️ 14°C</span>
          </div>
          <div class="hud-meta-pill small">
            <span data-pax>👥 0</span>
            <span class="sep">•</span>
            <span data-fps>60 FPS</span>
            <span class="sep">•</span>
            <span data-mp-pill class="mp-inline-pill">SOLO</span>
          </div>
        </div>

        <div class="hud-top-right">
          <button type="button" class="hud-btn accent" data-act="quickStart" title="Motor + IBIS Hızlı Başlat">⚡ Hızlı</button>
          <button type="button" class="hud-btn" data-act="worldMap" title="Dünya Haritası (M)">🗺️ <span class="btn-k">M</span></button>
          <button type="button" class="hud-btn" data-act="garage" title="Garaj Yöneticisi (G)">🛠️ <span class="btn-k">G</span></button>
          <button type="button" class="hud-btn" data-act="radio" title="FM Radyo (R)">📻 <span class="btn-k">R</span></button>
          <button type="button" class="hud-btn" data-act="mirrors" title="Sanal Aynalar (F2)">🪞</button>
          <button type="button" class="hud-btn" data-act="dashMode" title="Pano Modu (I)">🎛️</button>
          <button type="button" class="hud-btn" data-act="arrows" title="3D Yol Okları">➤</button>
          <button type="button" class="hud-btn" data-act="screenshot" title="Ekran Görüntüsü (F10)">📷</button>
          <button type="button" class="hud-btn warn" data-act="finish" title="Seferi Bitir">🏁</button>
          <button type="button" class="hud-btn" data-act="menu" title="Ana Menü (Esc)">☰</button>
        </div>
      </header>

      <!-- Warning Banner -->
      <div class="hud-warning-banner hidden" data-warn-banner></div>

      <!-- Speech Bubble / Event Toasts -->
      <div class="hud-toast-layer" data-toasts></div>

      <!-- MINIMAL MODE CORNER PILL (shown only when dashMode === 'minimal') -->
      <div class="minimal-pill" data-minimal-pill>
        <span class="min-speed" data-min-speed>0</span>
        <span class="min-unit">km/h</span>
        <span class="min-sep">|</span>
        <span class="min-gear" data-min-gear>N</span>
        <span class="min-sep">|</span>
        <span class="min-stop" data-min-stop>-</span>
        <span class="min-delay" data-min-delay>±0s</span>
      </div>

      <!-- FM RADIO MINI-BAR (R key) -->
      <div class="radio-widget hidden" data-radio-widget>
        <div class="radio-head">
          <div class="radio-title">
            <span class="radio-led" data-radio-led></span>
            <span>FM RADYO <kbd>R</kbd></span>
          </div>
          <button type="button" class="drawer-close" data-close-radio>✕</button>
        </div>
        <div class="radio-lcd">
          <span class="radio-freq" data-radio-freq>OFF</span>
          <span class="radio-name" data-radio-name>Kapalı</span>
          <span class="radio-eq" data-radio-eq><i></i><i></i><i></i><i></i></span>
        </div>
        <div class="radio-controls-row">
          <button type="button" class="mini-btn" data-radio-prev title="Önceki İstasyon">⏮</button>
          <button type="button" class="mini-btn" data-radio-next title="Sonraki İstasyon">⏭</button>
          <div class="radio-vol-wrap">
            <span>🔊</span>
            <input type="range" min="0" max="1" step="0.05" value="0.55" class="omsi-range" data-radio-vol />
          </div>
        </div>
        <div class="radio-stations-grid">
          ${Tl.map(t=>`
            <button type="button" class="radio-st-btn" data-radio-st="${t.idx}">${t.idx===0?"OFF":t.freq}</button>
          `).join("")}
        </div>
        <form class="radio-url-form" data-radio-url-form>
          <input type="url" class="omsi-input radio-url-input" data-radio-url-input placeholder="https://... stream URL" />
          <button type="submit" class="mini-btn accent">Play</button>
        </form>
      </div>

      <!-- F3–F9 ROUTE ADVISOR DOCK (bottom-right) -->
      <aside class="advisor-dock hidden" data-advisor-dock>
        <div class="advisor-tabs">
          <button type="button" class="adv-tab" data-adv-tab="nav">F4 GPS</button>
          <button type="button" class="adv-tab" data-adv-tab="ibis">F5 IBIS</button>
          <button type="button" class="adv-tab" data-adv-tab="timetable">F6 Tarife</button>
          <button type="button" class="adv-tab" data-adv-tab="diag">F7 Teşhis</button>
          <button type="button" class="adv-tab" data-adv-tab="ticket">F8 Bilet</button>
          <button type="button" class="adv-tab" data-adv-tab="mp">F9 Filo</button>
          <button type="button" class="adv-close" data-adv-close title="Gizle (F3)">✕</button>
        </div>

        <!-- F4: Navigation / GPS -->
        <div class="adv-page" data-adv-page="nav">
          <div class="nav-map-wrap">
            <canvas data-nav-canvas width="320" height="190"></canvas>
            <div class="nav-overlay-badge">
              <span data-nav-line>--</span>
              <span data-nav-dist>0 m</span>
            </div>
          </div>
          <div class="nav-info-box">
            <div class="nav-next-row">
              <span class="nav-lbl">Sonraki Durak</span>
              <span class="nav-prog" data-nav-prog>0/0</span>
            </div>
            <div class="nav-stop-name" data-nav-stop>-</div>
            <div class="nav-bar-track"><div class="nav-bar-fill" data-nav-bar></div></div>
            <div class="nav-sub-row">
              <span>Hedef: <b data-nav-dest>-</b></span>
              <span>Süre: <b data-nav-eta>-</b></span>
            </div>
          </div>
        </div>

        <!-- F5: IBIS-2 & Route Orders -->
        <div class="adv-page hidden" data-adv-page="ibis">
          <div class="adv-subhead">
            <span>📟 BVG IBIS-2</span>
            <button type="button" class="mini-btn accent" data-ibis-auto>Otomatik Programla</button>
          </div>
          <div class="ibis-lcd">
            <div class="ibis-line" data-ibis-l1>BVG IBIS-2</div>
            <div class="ibis-line" data-ibis-l2>LINIE/ROUTE/ZIEL</div>
          </div>
          <div class="ibis-keypad">
            <button type="button" data-ibis-key="7">7</button>
            <button type="button" data-ibis-key="8">8</button>
            <button type="button" data-ibis-key="9">9</button>
            <button type="button" class="fn" data-ibis-key="LINIE">LINIE</button>

            <button type="button" data-ibis-key="4">4</button>
            <button type="button" data-ibis-key="5">5</button>
            <button type="button" data-ibis-key="6">6</button>
            <button type="button" class="fn" data-ibis-key="ROUTE">ROUTE</button>

            <button type="button" data-ibis-key="1">1</button>
            <button type="button" data-ibis-key="2">2</button>
            <button type="button" data-ibis-key="3">3</button>
            <button type="button" class="fn" data-ibis-key="ZIEL">ZIEL</button>

            <button type="button" class="warn" data-ibis-key="CLR">CLR</button>
            <button type="button" data-ibis-key="0">0</button>
            <button type="button" class="ok" data-ibis-key="ENTER">ENT</button>
            <button type="button" class="fn" data-ibis-key="ANSA">ANSA</button>

            <button type="button" class="span-2" data-ibis-key="PREV">◀ Önceki</button>
            <button type="button" class="span-2" data-ibis-key="NEXT">Sonraki ▶</button>
          </div>
          <div class="adv-subhead" style="margin-top:8px"><span>Hızlı Hat Seçimi</span></div>
          <div class="ibis-route-chips" data-ibis-routes></div>
        </div>

        <!-- F6: Timetable (Fahrplan — all 30/36/7 stops scrollable) -->
        <div class="adv-page hidden" data-adv-page="timetable">
          <div class="adv-subhead">
            <span data-tt-header>📋 Sefer Tarifesi</span>
            <button type="button" class="mini-btn" data-tt-scroll-next>Sonraki Durağa Git</button>
          </div>
          <div class="timetable-list" data-timetable-list></div>
        </div>

        <!-- F7: Vehicle Diagnostics & Quick Maintenance -->
        <div class="adv-page hidden" data-adv-page="diag">
          <div class="adv-subhead">
            <span>🔧 Araç Teşhisi</span>
            <span class="diag-odo" data-diag-odo>0.0 km</span>
          </div>
          <div class="diag-grid" data-diag-grid></div>
          <div class="diag-actions">
            <button type="button" class="mini-btn accent" data-act="repair">🔧 Tamir</button>
            <button type="button" class="mini-btn" data-act="refuel">⛽ Yakıt %100</button>
            <button type="button" class="mini-btn" data-act="wash">🧼 Yıka</button>
          </div>
        </div>

        <!-- F8: 1989 DM Ticket Printer & Coin Dispenser -->
        <div class="adv-page hidden" data-adv-page="ticket">
          <div class="adv-subhead">
            <span>🎫 Bilet & Para (1989 DM)</span>
            <label class="mini-toggle"><input type="checkbox" data-auto-ticket-chk /> Oto</label>
          </div>
          <div class="ticket-customer-card" data-customer-card>
            <div class="cust-empty">Bekleyen yolcu yok</div>
          </div>
          <div class="ticket-fares">
            ${ss.map(t=>`
              <button type="button" class="fare-btn" data-ticket-id="${t.id}" style="--fare-color:${t.color}">
                <span class="fare-key">${t.keyHint}</span>
                <span class="fare-name">${t.shortName.tr}</span>
                <span class="fare-price">${ar(t.pricePf)}</span>
              </button>
            `).join("")}
          </div>
          <div class="coin-tubes">
            ${gb.map(t=>`
              <button type="button" class="coin-btn" data-coin-pf="${t.valuePf}">
                <span class="coin-disc" style="background:${t.color};width:${t.size}px;height:${t.size}px">${t.label.replace(" ","")}</span>
                <span class="coin-lbl">${t.label}</span>
              </button>
            `).join("")}
          </div>
          <div class="ticket-dispense-row">
            <div>Para Üstü: <b data-given-change>0,00 DM</b></div>
            <div class="ticket-feedback" data-ticket-feedback></div>
          </div>
          <div class="ticket-actions">
            <button type="button" class="btn-secondary" data-coin-clear>Temizle</button>
            <button type="button" class="btn-primary-launch small" data-ticket-issue>Bilet Kes</button>
          </div>
        </div>

        <!-- F9: MP Fleet / Radio / Summary -->
        <div class="adv-page hidden" data-adv-page="mp">
          <div class="adv-subhead">
            <span>🌐 Filo / Telsiz & Özet</span>
            <button type="button" class="mini-btn" data-act="mpPanel">Büyük Panel</button>
          </div>
          <div class="adv-mp-summary" data-adv-mp-summary></div>
          <form class="mp-radio-form" data-adv-radio-form>
            <input type="text" class="omsi-input" data-adv-radio-input maxlength="160" placeholder="Telsiz mesajı..." />
            <button type="submit" class="btn-small-primary">Gönder</button>
          </form>
          <div class="adv-mp-actions">
            <button type="button" class="btn-secondary full" data-act="finish">🏁 Seferi Bitir (Auswertung)</button>
          </div>
        </div>
      </aside>

      <!-- BOTTOM VDO DASHBOARD & SINGLE-ROW TOOLBAR -->
      <div class="hud-bottom">
        <div class="drawer-toggle-strip">
          <button type="button" class="hud-chip" data-open-adv="nav">F4 GPS</button>
          <button type="button" class="hud-chip" data-open-adv="ibis">F5 IBIS</button>
          <button type="button" class="hud-chip" data-open-adv="timetable">F6 Tarife</button>
          <button type="button" class="hud-chip" data-open-adv="diag">F7 Teşhis</button>
          <button type="button" class="hud-chip" data-open-adv="ticket">F8 Bilet</button>
          <button type="button" class="hud-chip" data-open-adv="mp">F9 Filo</button>
        </div>

        <div class="vdo-cluster">
          <div class="vdo-dial">
            <canvas data-gauge-speed width="110" height="110"></canvas>
            <div class="vdo-digital" data-speed-dig>0</div>
            <div class="vdo-unit">km/h</div>
          </div>

          <div class="vdo-center-block">
            <div class="gear-row">
              <div class="gear-indicator" data-gear>N</div>
              <div class="status-badges">
                <span class="st-pill" data-st="cc">CC</span>
                <span class="st-pill" data-st="ret">RET</span>
                <span class="st-pill" data-st="hi">HI</span>
                <span class="st-pill" data-st="bcn">BCN</span>
              </div>
            </div>
            <div class="vdo-bars">
              <div class="bar-row"><span>AIR</span><div class="bar-track"><div class="bar-fill air" data-bar-air></div></div><span data-txt-air>8.0</span></div>
              <div class="bar-row"><span>TMP</span><div class="bar-track"><div class="bar-fill temp" data-bar-temp></div></div><span data-txt-temp>82°</span></div>
              <div class="bar-row"><span>FUL</span><div class="bar-track"><div class="bar-fill fuel" data-bar-fuel></div></div><span data-txt-fuel>95%</span></div>
              <div class="bar-row"><span>CAB</span><div class="bar-track"><div class="bar-fill cab" data-bar-cab></div></div><span data-txt-cab>19°</span></div>
            </div>
            <div class="vdo-leds">
              <span class="led" data-led="bat" title="Akü">BAT</span>
              <span class="led" data-led="eng" title="Motor (E)">ENG</span>
              <span class="led" data-led="air" title="Düşük Hava">AIR</span>
              <span class="led" data-led="door" title="Kapı Açık">DOOR</span>
              <span class="led" data-led="stop" title="İnecek Var">HÄLT</span>
              <span class="led" data-led="jack" title="Körük Açısı">JACK</span>
              <span class="led" data-led="heat" title="Hararet">HOT</span>
              <span class="led" data-led="fail" title="Arıza">FAIL</span>
            </div>
          </div>

          <div class="vdo-dial">
            <canvas data-gauge-rpm width="110" height="110"></canvas>
            <div class="vdo-digital small" data-rpm-dig>0</div>
            <div class="vdo-unit">RPM</div>
          </div>
        </div>

        <div class="switch-toolbar">
          <button type="button" class="sw-btn" data-sw="battery" title="Akü">BAT</button>
          <button type="button" class="sw-btn" data-sw="engine" title="Motor (E)">ENG <kbd>E</kbd></button>
          <button type="button" class="sw-btn" data-sw="parkingBrake" title="El Freni (Space)">P <kbd>SPC</kbd></button>
          <button type="button" class="sw-btn" data-sw="busStopBrake" title="Durak Freni (Q)">HST <kbd>Q</kbd></button>
          <button type="button" class="sw-btn" data-sw="engineBrake" title="Motor Freni (B)">RET <kbd>B</kbd></button>
          <button type="button" class="sw-btn" data-sw="cruise" title="Hız Sabitleyici (C)">CC <kbd>C</kbd></button>
          <button type="button" class="sw-btn" data-sw="door0" title="Kapı 1 (Z)">D1 <kbd>Z</kbd></button>
          <button type="button" class="sw-btn" data-sw="door1" title="Kapı 2 (X)">D2 <kbd>X</kbd></button>
          <button type="button" class="sw-btn" data-sw="door2" title="Kapı 3 (V)">D3 <kbd>V</kbd></button>
          <button type="button" class="sw-btn" data-sw="kneeling" title="Çömelme (N)">KNL <kbd>N</kbd></button>
          <button type="button" class="sw-btn" data-sw="lights" title="Far Modları (L)">💡 <kbd>L</kbd></button>
          <button type="button" class="sw-btn" data-sw="highBeam" title="Uzun Far (K)">HI <kbd>K</kbd></button>
          <button type="button" class="sw-btn" data-sw="hazard" title="Dörtlü (F)">▲ <kbd>F</kbd></button>
          <button type="button" class="sw-btn" data-sw="beacon" title="Çakar / Tepe Lambası (O)">🚨 <kbd>O</kbd></button>
          <button type="button" class="sw-btn" data-sw="wiper" title="Silecek (P)">WIP <kbd>P</kbd></button>
          <button type="button" class="sw-btn" data-sw="indL" title="Sol Sinyal (Ğ / [)">◀ <kbd>Ğ</kbd></button>
          <button type="button" class="sw-btn" data-sw="indR" title="Sağ Sinyal (Ü / ])">▶ <kbd>Ü</kbd></button>
          <button type="button" class="sw-btn" data-sw="horn" title="Korna (H)">📯 <kbd>H</kbd></button>
        </div>
      </div>

      <!-- INTERACTIVE WORLD MAP MODAL (M) -->
      <div class="hud-modal hidden" data-world-map-modal>
        <div class="hud-modal-card world-map-card">
          <div class="drawer-header">
            <span>🗺️ Dünya Haritası (<span data-wm-title>Berlin-Spandau</span>) <kbd>M</kbd></span>
            <div class="drawer-head-actions">
              <button type="button" class="mini-btn" data-wm-zoom="in">+</button>
              <button type="button" class="mini-btn" data-wm-zoom="out">−</button>
              <button type="button" class="mini-btn" data-wm-zoom="center">🎯 Otobüsü Bul</button>
              <button type="button" class="mini-btn" data-wm-zoom="reset">Tüm Harita</button>
              <button type="button" class="drawer-close" data-close-wm>✕</button>
            </div>
          </div>
          <div class="wm-canvas-wrap">
            <canvas data-world-map-canvas width="960" height="540"></canvas>
            <div class="wm-stop-popup hidden" data-wm-popup></div>
          </div>
          <div class="wm-legend">
            <span><i style="background:#facc15"></i> Otobüsün</span>
            <span><i style="background:#38bdf8"></i> MP Filo</span>
            <span><i style="background:#0ea5e9"></i> Havel Nehri</span>
            <span><i style="background:#ef4444"></i> Berlin Duvarı</span>
            <span><i style="background:#2563eb"></i> Aktif Hat</span>
            <span><i style="background:#d8b44e"></i> Durak (tıkla!)</span>
            <span class="wm-hint">Sürükle: Kaydır • Tekerlek: Yakınlaştır</span>
          </div>
        </div>
      </div>

      <!-- GARAGE MANAGER MODAL (G) -->
      <div class="hud-modal hidden" data-garage-modal>
        <div class="hud-modal-card garage-card">
          <div class="drawer-header">
            <span>🛠️ Garaj Yöneticisi & Bakım <kbd>G</kbd></span>
            <button type="button" class="drawer-close" data-close-garage>✕</button>
          </div>
          <div class="garage-layout">
            <div class="garage-left">
              <div class="section-label">Otobüs Modeli</div>
              <div class="garage-bus-grid" data-garage-buses>
                ${df.map(t=>`
                  <button type="button" class="garage-bus-card" data-g-bus="${t.id}">
                    <div class="gbc-top"><b>${t.shortName}</b><span>${t.year}</span></div>
                    <div class="gbc-sub">${_i(t.category,"tr")} • ${t.doors} kapı</div>
                  </button>
                `).join("")}
              </div>

              <div class="section-label" style="margin-top:10px">Kaplama / Livery</div>
              <div class="livery-grid">
                ${uf.map(t=>`
                  <button type="button" class="livery-swatch" data-g-livery="${t.id}">
                    <span class="swatch-colors">
                      <span style="background:${t.primary}"></span>
                      <span style="background:${t.stripe}"></span>
                      <span style="background:${t.secondary}"></span>
                    </span>
                    <span class="swatch-name">${_i(t.name,"tr")}</span>
                  </button>
                `).join("")}
              </div>

              <div class="garage-gearbox-row">
                <span class="section-label" style="margin:0">Şanzıman</span>
                <select class="omsi-select" data-g-gearbox style="max-width:220px">
                  <option value="auto">Otomatik (Voith DIWA)</option>
                  <option value="manual">Manuel (5 İleri)</option>
                </select>
              </div>
            </div>

            <div class="garage-right">
              <div class="section-label">Araç Sağlık & Bakım Durumu</div>
              <div class="diag-grid" data-garage-health></div>
              <div class="garage-service-btns">
                <button type="button" class="btn-secondary" data-act="repair">🔧 Tamir Et</button>
                <button type="button" class="btn-secondary" data-act="refuel">⛽ Yakıt Doldur (100%)</button>
                <button type="button" class="btn-secondary" data-act="wash">🧼 Otobüsü Yıka</button>
              </div>
            </div>
          </div>
          <div class="garage-footer">
            <button type="button" class="btn-secondary" data-close-garage>Kapat</button>
            <button type="button" class="btn-primary-launch small" data-garage-apply>✓ Değişiklikleri Uygula</button>
          </div>
        </div>
      </div>

      <!-- HELP / F1 OVERLAY -->
      <div class="hud-modal hidden" data-help-modal>
        <div class="hud-modal-card help-card">
          <div class="drawer-header">
            <span>⌨️ Kontroller & Kısayollar (F1)</span>
            <button type="button" class="drawer-close" data-close-help>✕</button>
          </div>
          <div class="help-scroll">
            <table class="controls-table">
              <tbody>
                ${Bf.map(t=>`<tr><td><kbd>${t.keys}</kbd></td><td>${t[this.lang]||t.tr}</td></tr>`).join("")}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      <!-- AUSWERTUNG MODAL -->
      <div class="hud-modal hidden" data-auswertung-modal>
        <div class="hud-modal-card auswertung-card" data-auswertung-body></div>
      </div>
    `}_bindEvents(){if(this.el.querySelectorAll("[data-act]").forEach(t=>{t.addEventListener("click",()=>{const e=t.dataset.act;e==="quickStart"?this.callbacks.onQuickStart():e==="camera"?this.callbacks.onCycleCamera():e==="worldMap"?this.toggleWorldMap():e==="garage"?this.toggleGarage():e==="radio"?this.toggleRadio():e==="dashMode"?this.cycleDashMode():e==="screenshot"?this.callbacks.onScreenshot():e==="arrows"?this.callbacks.onToggleArrows():e==="repair"?this.callbacks.onRepair():e==="refuel"?this.callbacks.onRefuel():e==="wash"?this.callbacks.onWash():e==="finish"?this.callbacks.onFinishShift():e==="menu"?this.callbacks.onOpenMenu():e==="mirrors"?this.toggleMirrors():e==="mpPanel"&&this.callbacks.onToggleMp()})}),this.el.querySelectorAll("[data-sw]").forEach(t=>{const e=t.dataset.sw;e==="horn"?(t.addEventListener("pointerdown",()=>this.callbacks.onSwitchAction("horn",!0)),t.addEventListener("pointerup",()=>this.callbacks.onSwitchAction("horn",!1)),t.addEventListener("pointerleave",()=>this.callbacks.onSwitchAction("horn",!1))):t.addEventListener("click",()=>this.callbacks.onSwitchAction(e))}),this.el.querySelectorAll("[data-open-adv]").forEach(t=>{t.addEventListener("click",()=>this.showAdvisorPage(t.dataset.openAdv,!0))}),this.el.querySelectorAll("[data-adv-tab]").forEach(t=>{t.addEventListener("click",()=>this.showAdvisorPage(t.dataset.advTab,!1))}),this.el.querySelector("[data-adv-close]").addEventListener("click",()=>this.setAdvisorOpen(!1)),this.el.querySelectorAll("[data-ibis-key]").forEach(t=>{t.addEventListener("click",()=>this.callbacks.onIbisKey(t.dataset.ibisKey))}),this.el.querySelector("[data-ibis-auto]").addEventListener("click",()=>this.callbacks.onIbisAuto()),this.el.querySelector("[data-tt-scroll-next]").addEventListener("click",()=>{const t=this.el.querySelector(".timetable-list .tt-row.next");t&&t.scrollIntoView({behavior:"smooth",block:"center"})}),this.el.querySelectorAll("[data-ticket-id]").forEach(t=>{t.addEventListener("click",()=>this.callbacks.onTicketSelect(t.dataset.ticketId))}),this.el.querySelectorAll("[data-coin-pf]").forEach(t=>{t.addEventListener("click",()=>this.callbacks.onCoinAdd(Number(t.dataset.coinPf)))}),this.el.querySelector("[data-coin-clear]").addEventListener("click",()=>this.callbacks.onCoinClear()),this.el.querySelector("[data-ticket-issue]").addEventListener("click",()=>this.callbacks.onTicketIssue()),this.el.querySelector("[data-auto-ticket-chk]").addEventListener("change",t=>{this.callbacks.onToggleAutoTicket(t.target.checked)}),this.el.querySelector("[data-adv-radio-form]").addEventListener("submit",t=>{t.preventDefault();const e=this.el.querySelector("[data-adv-radio-input]"),n=e.value.trim();n&&(this.callbacks.onSendRadio(n),e.value="")}),this.el.querySelector("[data-close-radio]").addEventListener("click",()=>this.toggleRadio(!1)),this.el.querySelector("[data-radio-prev]").addEventListener("click",()=>this.callbacks.onRadioPrev()),this.el.querySelector("[data-radio-next]").addEventListener("click",()=>this.callbacks.onRadioNext()),this.el.querySelector("[data-radio-vol]").addEventListener("input",t=>{this.callbacks.onRadioVolume(Number(t.target.value))}),this.el.querySelectorAll("[data-radio-st]").forEach(t=>{t.addEventListener("click",()=>this.callbacks.onRadioStation(Number(t.dataset.radioSt)))}),this.el.querySelector("[data-radio-url-form]").addEventListener("submit",t=>{t.preventDefault();const n=this.el.querySelector("[data-radio-url-input]").value.trim();n&&this.callbacks.onRadioUrl(n)}),this.el.querySelector("[data-close-help]").addEventListener("click",()=>this.toggleHelp(!1)),this.el.querySelector("[data-close-wm]").addEventListener("click",()=>this.toggleWorldMap(!1)),this.el.querySelectorAll("[data-wm-zoom]").forEach(t=>{t.addEventListener("click",()=>{const e=t.dataset.wmZoom;e==="in"?this.mapView.zoom=Math.min(5,this.mapView.zoom*1.35):e==="out"?this.mapView.zoom=Math.max(.75,this.mapView.zoom/1.35):e==="reset"?(this.mapView.zoom=1,this.mapView.panX=0,this.mapView.panY=0):e==="center"&&this._centerWorldMapOnPlayer(),this._drawWorldMap()})}),this.worldMapCanvas){this.worldMapCanvas.addEventListener("pointerdown",e=>{this.mapView.dragging=!0,this.mapView.moved=!1,this.mapView.lastX=e.clientX,this.mapView.lastY=e.clientY,this.worldMapCanvas.setPointerCapture?.(e.pointerId)}),this.worldMapCanvas.addEventListener("pointermove",e=>{if(!this.mapView.dragging)return;const n=e.clientX-this.mapView.lastX,s=e.clientY-this.mapView.lastY;Math.hypot(n,s)>2&&(this.mapView.moved=!0),this.mapView.lastX=e.clientX,this.mapView.lastY=e.clientY;const r=this.worldMapCanvas.getBoundingClientRect(),a=this.worldMapCanvas.width/Math.max(r.width,1),o=this.worldMapCanvas.height/Math.max(r.height,1);this.mapView.panX+=n*a,this.mapView.panY+=s*o,this._drawWorldMap()});const t=e=>{this.mapView.dragging&&(this.mapView.dragging=!1,this.mapView.moved||this._handleWorldMapClick(e))};this.worldMapCanvas.addEventListener("pointerup",t),this.worldMapCanvas.addEventListener("pointercancel",t),this.worldMapCanvas.addEventListener("wheel",e=>{e.preventDefault();const n=e.deltaY<0?1.18:1/1.18;this.mapView.zoom=Math.max(.75,Math.min(5,this.mapView.zoom*n)),this._drawWorldMap()},{passive:!1})}this.el.querySelectorAll("[data-close-garage]").forEach(t=>{t.addEventListener("click",()=>this.toggleGarage(!1))}),this.el.querySelectorAll("[data-g-bus]").forEach(t=>{t.addEventListener("click",()=>{this.garageDraft.busId=t.dataset.gBus,Oi(this.garageDraft.busId).hasManualOption||(this.garageDraft.gearboxMode="auto"),this._syncGarageSelectionUI()})}),this.el.querySelectorAll("[data-g-livery]").forEach(t=>{t.addEventListener("click",()=>{this.garageDraft.liveryId=t.dataset.gLivery,this._syncGarageSelectionUI()})}),this.el.querySelector("[data-g-gearbox]").addEventListener("change",t=>{this.garageDraft.gearboxMode=t.target.value}),this.el.querySelector("[data-garage-apply]").addEventListener("click",()=>{this.callbacks.onGarageApply({...this.garageDraft}),this.toggleGarage(!1)})}setLang(t){this.lang=t}show(){this.visible=!0,this.el.classList.remove("hidden")}hide(){this.visible=!1,this.el.classList.add("hidden")}hasOpenModal(){return this.worldMapOpen||this.garageOpen||this.helpVisible||!this.el.querySelector("[data-auswertung-modal]")?.classList.contains("hidden")}closeTopModal(){const t=this.el.querySelector("[data-auswertung-modal]");return t&&!t.classList.contains("hidden")?(t.classList.add("hidden"),!0):this.helpVisible?(this.toggleHelp(!1),!0):this.garageOpen?(this.toggleGarage(!1),!0):this.worldMapOpen?(this.toggleWorldMap(!1),!0):!1}cycleDashMode(){const t=wl.indexOf(this.dashMode);this.dashMode=wl[(t+1)%wl.length],this.el.dataset.dashMode=this.dashMode;const e={full:"Tam Pano",compact:"Kompakt Pano",minimal:"Minimal Pano"};return this.pushToast({text:`🎛️ Pano Modu: ${e[this.dashMode]}`,mood:"neutral"}),this.dashMode}toggleMirrors(t){return this.mirrorsVisible=typeof t=="boolean"?t:!this.mirrorsVisible,this.el.querySelector("[data-mirrors-strip]").classList.toggle("hidden",!this.mirrorsVisible),this.callbacks.onToggleMirrors(this.mirrorsVisible),this.mirrorsVisible}getMirrorCanvases(){return!this.mirrorsVisible||!this.visible?null:{left:this.mirrorLeft,right:this.mirrorRight,inner:this.mirrorInner}}setAdvisorOpen(t){this.advisorOpen=!!t,this.el.querySelector("[data-advisor-dock]").classList.toggle("hidden",!this.advisorOpen),this._syncAdvisorTabs()}toggleAdvisor(){if(!this.advisorOpen)this.setAdvisorOpen(!0),this.showAdvisorPage(this.advisorPage||"nav",!1);else{const t=ja.indexOf(this.advisorPage);t>=ja.length-1?this.setAdvisorOpen(!1):this.showAdvisorPage(ja[t+1],!1)}return this.advisorOpen}showAdvisorPage(t,e=!0){if(ja.includes(t)){if(e&&this.advisorOpen&&this.advisorPage===t){this.setAdvisorOpen(!1);return}this.advisorPage=t,this.setAdvisorOpen(!0),this.el.querySelectorAll("[data-adv-page]").forEach(n=>{n.classList.toggle("hidden",n.dataset.advPage!==t)}),this._syncAdvisorTabs(),this.drawers.ibis=this.advisorOpen&&t==="ibis",this.drawers.timetable=this.advisorOpen&&t==="timetable",this.drawers.ticket=this.advisorOpen&&t==="ticket",t==="timetable"&&(this._lastTimetableKey="",setTimeout(()=>{const n=this.el.querySelector(".timetable-list .tt-row.next");n&&n.scrollIntoView({block:"center"})},30)),t==="diag"&&(this._lastDiagKey=""),t==="ticket"&&(this._lastTicketKey=""),t==="mp"&&(this._lastMpKey="")}}_syncAdvisorTabs(){this.el.querySelectorAll("[data-adv-tab]").forEach(t=>{t.classList.toggle("active",t.dataset.advTab===this.advisorPage)}),this.el.querySelectorAll("[data-open-adv]").forEach(t=>{t.classList.toggle("active",this.advisorOpen&&t.dataset.openAdv===this.advisorPage)})}toggleDrawer(t,e){if(!["ibis","ticket","timetable"].includes(t))return!1;const n=this.advisorOpen&&this.advisorPage===t,s=typeof e=="boolean"?e:!n;return s?this.showAdvisorPage(t,!1):n&&this.setAdvisorOpen(!1),s}toggleWorldMap(t){return this.worldMapOpen=typeof t=="boolean"?t:!this.worldMapOpen,this.el.querySelector("[data-world-map-modal]").classList.toggle("hidden",!this.worldMapOpen),this.worldMapOpen&&(this.mapView.selectedStop=null,this.el.querySelector("[data-wm-popup]").classList.add("hidden"),this._drawWorldMap()),this.worldMapOpen}toggleGarage(t){return this.garageOpen=typeof t=="boolean"?t:!this.garageOpen,this.el.querySelector("[data-garage-modal]").classList.toggle("hidden",!this.garageOpen),this.garageOpen&&this._lastState&&(this.garageDraft.busId=this._lastState.busSpec?.id||this.garageDraft.busId,this.garageDraft.liveryId=this._lastState.liveryId||this.garageDraft.liveryId,this.garageDraft.gearboxMode=this._lastState.physics?.gearboxMode||"auto",this._lastGarageKey="",this._syncGarageSelectionUI()),this.garageOpen}_syncGarageSelectionUI(){this.el.querySelectorAll("[data-g-bus]").forEach(e=>{e.classList.toggle("active",e.dataset.gBus===this.garageDraft.busId)}),this.el.querySelectorAll("[data-g-livery]").forEach(e=>{e.classList.toggle("active",e.dataset.gLivery===this.garageDraft.liveryId)});const t=this.el.querySelector("[data-g-gearbox]");if(t){t.value=this.garageDraft.gearboxMode;const e=Oi(this.garageDraft.busId);t.disabled=!e.hasManualOption}}toggleRadio(t){return this.radioOpen=typeof t=="boolean"?t:!this.radioOpen,this.el.querySelector("[data-radio-widget]").classList.toggle("hidden",!this.radioOpen),this.radioOpen}toggleHelp(t){this.helpVisible=typeof t=="boolean"?t:!this.helpVisible,this.el.querySelector("[data-help-modal]").classList.toggle("hidden",!this.helpVisible)}triggerShutterFlash(){this.flashEl&&(this.flashEl.classList.remove("active"),this.flashEl.offsetWidth,this.flashEl.classList.add("active"))}showTicketFeedback(t,e){this.ticketFeedback=t,this.ticketMsgTimer=2.8;const n=this.el.querySelector("[data-ticket-feedback]");n&&(n.textContent=t,n.className=`ticket-feedback ${e?"ok":"err"}`)}pushToast({text:t,mood:e="neutral"}){if(!t)return;const n=document.createElement("div");for(n.className=`speech-toast ${e}`,n.textContent=t,this.toastLayer.appendChild(n);this.toastLayer.children.length>4;)this.toastLayer.removeChild(this.toastLayer.firstChild);setTimeout(()=>{n.classList.add("fade-out"),setTimeout(()=>n.remove(),350)},3200)}showAuswertung(t,e={}){const n=this.el.querySelector("[data-auswertung-modal]"),s=this.el.querySelector("[data-auswertung-body]");if(!t){n.classList.add("hidden");return}s.innerHTML=`
      <div class="drawer-header">
        <span>🏁 ${Vt("auswertungTitle",this.lang)}</span>
        <button type="button" class="drawer-close" data-aus-close>✕</button>
      </div>
      <div class="aus-grade-row">
        <div class="aus-grade">${t.grade||"B"}</div>
        <div>
          <div class="aus-title">${e.line||"-"} ${e.destName||""}</div>
          <div class="aus-sub">Toplam Puan: <b>${t.totalScore??0}</b> • Hasılat: <b>${Number(t.revenueDM||0).toFixed(2)} DM</b></div>
        </div>
      </div>
      <div class="aus-bars">
        ${this._ausBar(Vt("punctuality",this.lang),t.punctualityPct??0,"#22c55e")}
        ${this._ausBar(Vt("comfort",this.lang),t.comfortPct??0,"#38bdf8")}
        ${this._ausBar(Vt("ticketing",this.lang),t.ticketingPct??0,"#eab308")}
        ${this._ausBar(Vt("safety",this.lang),t.safetyPct??0,"#a855f7")}
      </div>
      <div class="aus-stats-grid">
        <div>Durak: <b>${t.stopsServed??0}/${t.totalStops??0}</b></div>
        <div>Maks Gecikme: <b>${Math.round(t.maxDelaySec||0)}s</b></div>
        <div>Sert Fren: <b>${t.harshBrakes??0}</b></div>
        <div>Kırmızı Işık: <b>${t.redLights??0}</b></div>
        <div>Bilet Hatası: <b>${t.ticketErrors??0}</b></div>
        <div>Süre: <b>${Qa(t.elapsedSec||0)}</b></div>
      </div>
      <div class="aus-actions">
        <button type="button" class="btn-secondary" data-aus-menu>${Vt("backToLauncher",this.lang)}</button>
        <button type="button" class="btn-primary-launch small" data-aus-restart>${Vt("restartShift",this.lang)}</button>
      </div>
    `,n.classList.remove("hidden"),s.querySelector("[data-aus-close]").addEventListener("click",()=>n.classList.add("hidden")),s.querySelector("[data-aus-menu]").addEventListener("click",()=>{n.classList.add("hidden"),this.callbacks.onOpenMenu()}),s.querySelector("[data-aus-restart]").addEventListener("click",()=>{n.classList.add("hidden"),this.callbacks.onRestartShift()})}_ausBar(t,e,n){const s=Math.max(0,Math.min(100,Math.round(e)));return`
      <div class="aus-bar-row">
        <span>${t}</span>
        <div class="aus-bar-track"><div style="width:${s}%;background:${n}"></div></div>
        <b>${s}%</b>
      </div>
    `}_computeDiagnostics(t){if(t?.getDiagnostics)return t.getDiagnostics();const e=Object.values(t?.failures||{}).filter(Boolean).length,n=(t?.engineTempC||80)>100?22:0,s=(t?.brakeTempC||35)>220?18:0;return{engineHealthPct:Math.max(10,100-e*15-n),brakeHealthPct:Math.max(10,100-s-(t?.failures?.brakeFade?25:0)),tireHealthPct:96,gearboxHealthPct:98,batteryVoltage:t?.engineRunning?27.6:t?.batteryOn?24.2:24,oilPressureBar:t?.engineRunning?4.2:0,brakeTempC:t?.brakeTempC??35,engineTempC:t?.engineTempC??80,airBar:t?.airBar??8,fuelPct:t?.fuelPct??100,dirtPct:Math.round((t?.dirtLevel||0)*100),odometerKm:t?.odometerKm??0,failures:t?.failures||{}}}_renderDiagHtml(t){const e=(s,r,a)=>{const o=Math.max(0,Math.min(100,Math.round(r)));return`
        <div class="diag-bar-item">
          <div class="diag-bar-top"><span>${s}</span><b>${o}%</b></div>
          <div class="diag-bar-track"><div style="width:${o}%;background:${a}"></div></div>
        </div>
      `},n=Object.entries(t.failures||{}).filter(([,s])=>s).map(([s])=>s);return`
      ${e("Motor Sağlığı",t.engineHealthPct,t.engineHealthPct<50?"#ef4444":"#22c55e")}
      ${e("Fren Sistemi",t.brakeHealthPct,t.brakeHealthPct<50?"#ef4444":"#38bdf8")}
      ${e("Lastikler",t.tireHealthPct,"#eab308")}
      ${e("Şanzıman",t.gearboxHealthPct,"#a855f7")}
      ${e("Yakıt",t.fuelPct,t.fuelPct<20?"#ef4444":"#f59e0b")}
      ${e("Temizlik",100-(t.dirtPct||0),"#14b8a6")}
      <div class="diag-metrics">
        <div>Akü: <b>${Number(t.batteryVoltage||24).toFixed(1)}V</b></div>
        <div>Yağ: <b>${Number(t.oilPressureBar||0).toFixed(1)} bar</b></div>
        <div>Hava: <b>${Number(t.airBar||0).toFixed(1)} bar</b></div>
        <div>Motor: <b>${Math.round(t.engineTempC||0)}°C</b></div>
        <div>Fren: <b>${Math.round(t.brakeTempC||0)}°C</b></div>
        <div>KM: <b>${Number(t.odometerKm||0).toFixed(2)}</b></div>
      </div>
      ${n.length?`<div class="diag-fails">⚠️ Arıza: ${n.join(", ")}</div>`:""}
    `}_drawDial(t,e,n,s,r){if(!t)return;const a=t.getContext("2d"),o=t.width,l=t.height,c=o/2,h=l/2+4,d=43;a.clearRect(0,0,o,l),a.beginPath(),a.arc(c,h,d+4,0,Math.PI*2),a.fillStyle="#0c1016",a.fill(),a.strokeStyle="#333c48",a.lineWidth=2,a.stroke();const u=Math.PI*.75,f=Math.PI*1.5;s<n&&(a.beginPath(),a.arc(c,h,d-4,u+s/n*f,u+f),a.strokeStyle="#ef4444",a.lineWidth=4,a.stroke());for(let m=0;m<=r;m++){const p=m/r,b=u+p*f;a.beginPath(),a.moveTo(c+Math.cos(b)*(d-9),h+Math.sin(b)*(d-9)),a.lineTo(c+Math.cos(b)*(d-1),h+Math.sin(b)*(d-1)),a.strokeStyle=p*n>=s?"#fca5a5":"#e2e8f0",a.lineWidth=m%2===0?2:1,a.stroke()}const g=Math.max(0,Math.min(1,e/n)),y=u+g*f;a.beginPath(),a.moveTo(c,h),a.lineTo(c+Math.cos(y)*(d-10),h+Math.sin(y)*(d-10)),a.strokeStyle="#f97316",a.lineWidth=2.5,a.lineCap="round",a.stroke(),a.beginPath(),a.arc(c,h,4.5,0,Math.PI*2),a.fillStyle="#d8b44e",a.fill()}_drawNavMiniMap(t){if(!this.navCanvas)return;const e=this.navCanvas.getContext("2d"),n=this.navCanvas.width,s=this.navCanvas.height,{physics:r,mapId:a,year:o,month:l,activeRoute:c,timetable:h}=t,d=Ln(a||"spandau");e.clearRect(0,0,n,s),e.fillStyle="#0c131d",e.fillRect(0,0,n,s);const u=r?.x||0,f=r?.z||0,g=.24,y=v=>n*.5+(v-u)*g,m=v=>s*.55+(v-f)*g;e.strokeStyle="rgba(216,180,78,0.06)",e.lineWidth=1;for(let v=0;v<n;v+=40)e.beginPath(),e.moveTo(v,0),e.lineTo(v,s),e.stroke();for(let v=0;v<s;v+=40)e.beginPath(),e.moveTo(0,v),e.lineTo(n,v),e.stroke();if(Array.isArray(d.waterways)){e.strokeStyle="rgba(14,165,233,0.45)",e.lineCap="round",e.lineJoin="round";for(const v of d.waterways)e.lineWidth=Math.max(8,(v.width||60)*g),e.beginPath(),v.points.forEach((S,w)=>w===0?e.moveTo(y(S[0]),m(S[1])):e.lineTo(y(S[0]),m(S[1]))),e.stroke()}e.strokeStyle="#334155",e.lineWidth=5,e.lineCap="round",e.lineJoin="round";for(const v of d.roads)(o||1989)<v.chronoMinYear||(o||1989)>v.chronoMaxYear||(e.beginPath(),v.points.forEach((S,w)=>w===0?e.moveTo(y(S[0]),m(S[1])):e.lineTo(y(S[0]),m(S[1]))),e.stroke());c?.waypoints?.length&&(e.strokeStyle=c.color||"#2563eb",e.lineWidth=3.5,e.beginPath(),c.waypoints.forEach((v,S)=>S===0?e.moveTo(y(v[0]),m(v[1])):e.lineTo(y(v[0]),m(v[1]))),e.stroke()),d.id==="spandau"&&(Fi(o,l)||wr(o,l)==="mauerfall")&&(e.save(),e.strokeStyle=Fi(o,l)?"#ef4444":"#f59e0b",e.lineWidth=3,e.setLineDash([6,4]),e.beginPath(),e.moveTo(y(-510),m(-1160)),e.lineTo(y(-510),m(-920)),e.stroke(),e.restore());const p=h?.nextStop?.index??-1;for(const v of h?.stops||[]){const S=y(v.x),w=m(v.z);S<-20||S>n+20||w<-20||w>s+20||(e.beginPath(),e.arc(S,w,v.index===p?5.5:3,0,Math.PI*2),e.fillStyle=v.served?"#22c55e":v.index===p?"#facc15":"#94a3b8",e.fill())}const b=n*.5,_=s*.55;e.save(),e.translate(b,_),e.rotate(-(r?.yaw||0)+Math.PI),e.fillStyle="#facc15",e.strokeStyle="#0b1017",e.lineWidth=1.5,e.beginPath(),e.moveTo(0,-10),e.lineTo(7,8),e.lineTo(0,4),e.lineTo(-7,8),e.closePath(),e.fill(),e.stroke(),e.restore()}_getWorldMapTransform(t){const e=this.worldMapCanvas.width,n=this.worldMapCanvas.height,s=t.bounds,r=42,o=Math.min((e-r*2)/(s.maxX-s.minX),(n-r*2)/(s.maxZ-s.minZ))*this.mapView.zoom,l=(s.minX+s.maxX)*.5,c=(s.minZ+s.maxZ)*.5;return{toSX:h=>e*.5+(h-l)*o+this.mapView.panX,toSY:h=>n*.5+(h-c)*o+this.mapView.panY,scale:o,w:e,h:n}}_centerWorldMapOnPlayer(){if(!this._lastState?.physics)return;const e=Ln(this._lastState.mapId||"spandau").bounds,n=this.worldMapCanvas.width,s=this.worldMapCanvas.height,r=42,a=Math.min((n-r*2)/(e.maxX-e.minX),(s-r*2)/(e.maxZ-e.minZ));this.mapView.zoom=Math.max(this.mapView.zoom,2.2);const o=a*this.mapView.zoom,l=(e.minX+e.maxX)*.5,c=(e.minZ+e.maxZ)*.5;this.mapView.panX=-(this._lastState.physics.x-l)*o,this.mapView.panY=-(this._lastState.physics.z-c)*o}_handleWorldMapClick(t){if(!this.worldMapCanvas||!this._lastState)return;const e=this.worldMapCanvas.getBoundingClientRect(),n=(t.clientX-e.left)*(this.worldMapCanvas.width/Math.max(e.width,1)),s=(t.clientY-e.top)*(this.worldMapCanvas.height/Math.max(e.height,1));let r=null,a=18;for(const u of this.mapView.screenStops){const f=Math.hypot(n-u.sx,s-u.sy);f<a&&(a=f,r=u)}const o=this.el.querySelector("[data-wm-popup]");if(!r){this.mapView.selectedStop=null,o.classList.add("hidden"),this._drawWorldMap();return}this.mapView.selectedStop=r.stop;const l=this._lastState.physics?.x||0,c=this._lastState.physics?.z||0,h=Math.hypot(r.stop.x-l,r.stop.z-c),d=r.schedSec!=null?Qa(r.schedSec):null;o.innerHTML=`
      <div class="wm-pop-title">${r.label}</div>
      <div class="wm-pop-meta">
        ${r.stop.timingPoint?'<span class="pill-mini amber">Zaman Noktası (TP)</span>':'<span class="pill-mini">Durak</span>'}
        <span>Mesafe: <b>${to(h)}</b></span>
        ${d?`<span>Tarife: <b>${d}</b></span>`:""}
      </div>
    `,o.classList.remove("hidden"),this._drawWorldMap()}_drawWorldMap(){if(!this.worldMapOpen||!this.worldMapCanvas||!this._lastState)return;const{mapId:t,year:e,month:n,activeRoute:s,timetable:r,physics:a,remotePlayers:o}=this._lastState,l=Ln(t||"spandau");this.el.querySelector("[data-wm-title]").textContent=`${_i(l.name,this.lang)} • ${String(n||10).padStart(2,"0")}/${e||1989}`;const c=this.worldMapCanvas.getContext("2d"),{toSX:h,toSY:d,scale:u,w:f,h:g}=this._getWorldMapTransform(l);c.clearRect(0,0,f,g),c.fillStyle="#0d1520",c.fillRect(0,0,f,g),c.strokeStyle="rgba(148,163,184,0.07)",c.lineWidth=1;const y=200;for(let _=Math.floor(l.bounds.minX/y)*y;_<=l.bounds.maxX;_+=y){const v=h(_);c.beginPath(),c.moveTo(v,0),c.lineTo(v,g),c.stroke()}for(let _=Math.floor(l.bounds.minZ/y)*y;_<=l.bounds.maxZ;_+=y){const v=d(_);c.beginPath(),c.moveTo(0,v),c.lineTo(f,v),c.stroke()}if(Array.isArray(l.waterways)){c.strokeStyle="rgba(14, 165, 233, 0.55)",c.lineCap="round",c.lineJoin="round";for(const v of l.waterways)c.lineWidth=Math.max(8,(v.width||60)*u),c.beginPath(),v.points.forEach((S,w)=>w===0?c.moveTo(h(S[0]),d(S[1])):c.lineTo(h(S[0]),d(S[1]))),c.stroke();c.fillStyle="#7dd3fc",c.font="bold 12px sans-serif";const _=l.waterways[0]?.points?.[Math.floor(l.waterways[0].points.length/2)];_&&c.fillText(l.waterways[0].name||"Havel",h(_[0])+14,d(_[1])+28)}c.lineCap="round",c.lineJoin="round";for(const _ of l.roads)(e||1989)<_.chronoMinYear||(e||1989)>_.chronoMaxYear||(c.strokeStyle=_.bridge?"#64748b":"#334155",c.lineWidth=Math.max(3.5,_.width*u*.9),c.beginPath(),_.points.forEach((v,S)=>S===0?c.moveTo(h(v[0]),d(v[1])):c.lineTo(h(v[0]),d(v[1]))),c.stroke());if(s?.waypoints?.length&&(c.strokeStyle=s.color||"#2563eb",c.lineWidth=Math.max(3,5.5*Math.sqrt(this.mapView.zoom)),c.beginPath(),s.waypoints.forEach((_,v)=>v===0?c.moveTo(h(_[0]),d(_[1])):c.lineTo(h(_[0]),d(_[1]))),c.stroke()),l.id==="spandau"){const _=Fi(e,n),v=wr(e,n)==="mauerfall";(_||v)&&(c.save(),c.strokeStyle=_?"#ef4444":"#f59e0b",c.lineWidth=4,c.setLineDash(_?[10,6]:[5,9]),c.beginPath(),c.moveTo(h(-510),d(-1180)),c.lineTo(h(-510),d(-910)),c.stroke(),c.fillStyle=_?"#fca5a5":"#fde68a",c.font="bold 11px monospace",c.fillText(_?"BERLINER MAUER":"MAUERFALL 1989",h(-510)-42,d(-1190)),c.restore())}const m=new Map,p=r?.nextStop?.id;for(const _ of r?.stops||[])m.set(_.id,_);const b=new Set;this.mapView.screenStops=[];for(const _ of l.stops){if(_.chronoMinYear&&(e||1989)<_.chronoMinYear||_.chronoMaxYear&&(e||1989)>_.chronoMaxYear)continue;const v=_.id.replace(/_(out|ret)$/,"");if(this.mapView.zoom<1.8&&b.has(v))continue;b.add(v);const S=h(_.x),w=d(_.z),E=m.has(_.id)||m.has(`${v}_out`)||m.has(`${v}_ret`),k=m.get(_.id)||m.get(`${v}_out`)||m.get(`${v}_ret`),x=_.id===p||k&&k.id===p,M=this.mapView.selectedStop?.id===_.id,P=ih(_,e,n);this.mapView.screenStops.push({stop:_,sx:S,sy:w,label:P,schedSec:k?.scheduledSec??null}),c.beginPath(),c.arc(S,w,M?7.5:x?6.5:_.timingPoint?4.8:3.4,0,Math.PI*2),c.fillStyle=x?"#facc15":k?.served?"#22c55e":E?"#fde68a":"rgba(216,180,78,0.5)",c.fill(),(M||x||_.timingPoint)&&(c.strokeStyle=M?"#fff":"#0f172a",c.lineWidth=1.5,c.stroke()),(this.mapView.zoom>=1.7||_.timingPoint||x||M)&&(c.fillStyle=x?"#fef08a":E?"#f1f5f9":"#94a3b8",c.font=x?"bold 11px sans-serif":"10px sans-serif",c.fillText(P,S+7,w+3))}for(const _ of o||[]){const v=h(_.x),S=d(_.z);c.save(),c.translate(v,S),c.rotate(-(_.yaw||0)+Math.PI),c.fillStyle="#38bdf8",c.strokeStyle="#082f49",c.lineWidth=1.5,c.beginPath(),c.moveTo(0,-9),c.lineTo(6,7),c.lineTo(-6,7),c.closePath(),c.fill(),c.stroke(),c.restore(),c.fillStyle="#bae6fd",c.font="bold 10px monospace",c.fillText(`${_.name} (${_.ibisLine||"-"})`,v+9,S-6)}if(a){const _=h(a.x),v=d(a.z);c.beginPath(),c.arc(_,v,15,0,Math.PI*2),c.fillStyle="rgba(250, 204, 21, 0.22)",c.fill(),c.save(),c.translate(_,v),c.rotate(-(a.yaw||0)+Math.PI),c.fillStyle="#facc15",c.strokeStyle="#000",c.lineWidth=2,c.beginPath(),c.moveTo(0,-12),c.lineTo(8,9),c.lineTo(0,5),c.lineTo(-8,9),c.closePath(),c.fill(),c.stroke(),c.restore()}}update(t,e){if(!this.visible)return;this._lastState=e;const{physics:n,ibisState:s,timetable:r,climate:a,ticket:o,passengers:l,weatherState:c,mpStatus:h,clockSec:d,year:u,month:f,fps:g,busSpec:y,redLightFlash:m,activeRoute:p,mapRoutes:b,radioState:_,leaderboard:v}=e;if(this.ticketMsgTimer>0&&(this.ticketMsgTimer-=t,this.ticketMsgTimer<=0)){const Z=this.el.querySelector("[data-ticket-feedback]");Z&&(Z.textContent="")}const S=r?.nextStop||null,w=S&&n?Math.hypot(S.x-n.x,S.z-n.z):null;this.el.querySelector("[data-line]").textContent=s?.lineText||"--",this.el.querySelector("[data-dest]").textContent=s?.destName||"IBIS Boş",this.el.querySelector("[data-next-stop]").textContent=S?.name||"-",this.el.querySelector("[data-next-dist]").textContent=w!=null?to(w):"",this.el.querySelector("[data-wagen-haelt]").classList.toggle("active",!!l?.stopRequestActive);const E=Math.round(r?.delaySec||0),k=E===0?"±0s":`${E>0?"+":""}${E}s`,x=E<-30?"early":E>90?"late":"ontime",M=this.el.querySelector("[data-delay]");M.textContent=k,M.className=`hud-delay-badge ${x}`,this.el.querySelector("[data-clock]").textContent=Qa(d||0),this.el.querySelector("[data-chrono]").textContent=`${String(f||10).padStart(2,"0")}/${u||1989}`;const P=`${Math.round(a?.ambientTempC??c?.ambientTempC??14)}°C`,R={clear:"☀️",overcast:"☁️",rain:"🌧️",storm:"⛈️",fog:"🌫️",snow:"❄️"}[c?.weather]||"☀️";this.el.querySelector("[data-weather]").textContent=`${R} ${P}`,this.el.querySelector("[data-pax]").textContent=`👥 ${l?.onboard||0}`,this.el.querySelector("[data-fps]").textContent=`${Math.round(g||60)} FPS`;const I=this.el.querySelector("[data-mp-pill]");h?.roomCode?(I.textContent=`${h.roomCode} (${h.onlineCount})`,I.classList.add("online")):(I.textContent="SOLO",I.classList.remove("online"));const U=Math.abs(n.speedKmh||0);this.el.querySelector("[data-min-speed]").textContent=String(Math.round(U)),this.el.querySelector("[data-min-gear]").textContent=n.gearLabel||String(n.gear||"N"),this.el.querySelector("[data-min-stop]").textContent=S?`${S.name} (${to(w)})`:"-";const q=this.el.querySelector("[data-min-delay]");q.textContent=k,q.className=`min-delay ${x}`;const V=Math.max(0,Math.min(1,a?.fogLevel||0)),X=Math.max(0,Math.min(1,a?.frostLevel||0));this.fogEl.style.opacity=String(V*.54),this.frostEl.style.opacity=String(X*.46);const W=this.el.querySelector("[data-warn-banner]");let it="";if(m?it=Vt("redLightWarn",this.lang):n.jackknifeWarn?it=Vt("jackknifeWarn",this.lang):n.lowAirWarn?it=Vt("lowAirWarn",this.lang):n.engineTempC>102||n.failures?.overheat?it=Vt("overheatWarn",this.lang):n.doorInterlockActive&&n.throttle>.1?it=Vt("doorInterlockWarn",this.lang):V>.45&&(it=Vt("fogWarn",this.lang)),W.textContent=it,W.classList.toggle("hidden",!it),this.dashMode!=="minimal"){this._drawDial(this.speedCanvas,U,100,80,10),this._drawDial(this.rpmCanvas,n.rpm||0,2600,2150,13),this.el.querySelector("[data-speed-dig]").textContent=String(Math.round(U)),this.el.querySelector("[data-rpm-dig]").textContent=String(Math.round(n.rpm||0)),this.el.querySelector("[data-gear]").textContent=n.gearLabel||String(n.gear||"N");const Z={cc:{on:!!n.cruiseControlOn,txt:n.cruiseControlOn?`CC ${Math.round(n.cruiseSpeedKmh||0)}`:"CC",cls:"on-green"},ret:{on:!!(n.engineBrakeOn||(n.retarderLevel||0)>0),txt:"RET",cls:"on-amber"},hi:{on:!!n.highBeamOn,txt:"HI",cls:"on-blue"},bcn:{on:!!n.beaconOn,txt:"BCN",cls:"on-amber"}};for(const[ut,Et]of Object.entries(Z)){const _t=this.el.querySelector(`[data-st="${ut}"]`);_t&&(_t.textContent=Et.txt,_t.className=`st-pill ${Et.on?Et.cls:""}`)}const pt=Math.max(0,Math.min(100,(n.airBar||0)/10*100)),Ot=Math.max(0,Math.min(100,((n.engineTempC||20)-20)/100*100)),K=Math.max(0,Math.min(100,n.fuelPct??100)),Q=a?.cabinTempC??19,ht=Math.max(0,Math.min(100,(Q+5)/35*100));this.el.querySelector("[data-bar-air]").style.width=`${pt}%`,this.el.querySelector("[data-txt-air]").textContent=(n.airBar||0).toFixed(1),this.el.querySelector("[data-bar-temp]").style.width=`${Ot}%`,this.el.querySelector("[data-txt-temp]").textContent=`${Math.round(n.engineTempC||0)}°`,this.el.querySelector("[data-bar-fuel]").style.width=`${K}%`,this.el.querySelector("[data-txt-fuel]").textContent=`${Math.round(K)}%`,this.el.querySelector("[data-bar-cab]").style.width=`${ht}%`,this.el.querySelector("[data-txt-cab]").textContent=`${Math.round(Q)}°`;const et=(n.doorStates||[]).some(ut=>ut>.08),It=Object.values(n.failures||{}).some(Boolean),mt={bat:n.batteryOn?"on-amber":"",eng:n.engineRunning?"on-green":n.batteryOn?"on-red":"",air:n.lowAirWarn?"on-red blink":"",door:et?"on-amber":"",stop:l?.stopRequestActive?"on-red":"",jack:n.jackknifeWarn?"on-red blink":"",heat:n.engineTempC>100?"on-red blink":"",fail:It?"on-red blink":""};for(const[ut,Et]of Object.entries(mt)){const _t=this.el.querySelector(`[data-led="${ut}"]`);_t&&(_t.className=`led ${Et}`)}}const bt={battery:n.batteryOn,engine:n.engineRunning,parkingBrake:n.parkingBrake,busStopBrake:n.busStopBrake,engineBrake:!!(n.engineBrakeOn||(n.retarderLevel||0)>0),cruise:!!n.cruiseControlOn,door0:(n.doorStates?.[0]||0)>.08,door1:(n.doorStates?.[1]||0)>.08,door2:(n.doorStates?.[2]||0)>.08,kneeling:(n.kneelingTarget||0)>.2,lights:n.lightsOn||(n.lightMode||0)>0,highBeam:!!n.highBeamOn,hazard:n.hazardOn,beacon:!!n.beaconOn,wiper:(n.wipersLevel||0)>0,indL:n.indicators===-1,indR:n.indicators===1};for(const[Z,pt]of Object.entries(bt)){const Ot=this.el.querySelector(`[data-sw="${Z}"]`);Ot&&(Ot.classList.toggle("active",!!pt),Z==="door2"&&(Ot.style.display=(y?.doors||2)>=3?"":"none"),Z==="kneeling"&&(Ot.style.display=y?.hasKneeling?"":"none"))}if(this.radioOpen&&_){const Z=_.stationIdx??_.stationIndex??0,pt=_.stationName??_.name??"",Ot=!!(_.playing??_.isPlaying??Z>0),K=_.volume??.55,Q=`${Z}|${Ot}|${pt}|${Math.round(K*100)}`;if(Q!==this._lastRadioKey){this._lastRadioKey=Q;const ht=Tl[Z]||Tl[0];this.el.querySelector("[data-radio-freq]").textContent=ht.freq,this.el.querySelector("[data-radio-name]").textContent=pt||ht.name,this.el.querySelector("[data-radio-led]").classList.toggle("on",Ot),this.el.querySelector("[data-radio-eq]").classList.toggle("playing",Ot),this.el.querySelectorAll("[data-radio-st]").forEach(It=>{It.classList.toggle("active",Number(It.dataset.radioSt)===Z)});const et=this.el.querySelector("[data-radio-vol]");et&&document.activeElement!==et&&(et.value=String(K))}}if(this.advisorOpen){if(this.advisorPage==="nav"){this._drawNavMiniMap(e);const Z=r?.stops||[],pt=Z.filter(Q=>Q.served).length,Ot=Z.length?Math.round(pt/Z.length*100):0;this.el.querySelector("[data-nav-line]").textContent=s?.lineText||"--",this.el.querySelector("[data-nav-dist]").textContent=w!=null?to(w):"-",this.el.querySelector("[data-nav-prog]").textContent=`${pt}/${Z.length}`,this.el.querySelector("[data-nav-stop]").textContent=S?.name||"-",this.el.querySelector("[data-nav-bar]").style.width=`${Ot}%`,this.el.querySelector("[data-nav-dest]").textContent=s?.destName||"-";const K=w!=null?Math.round(w/Math.max(4,Math.abs(n.speedMs||8))):null;this.el.querySelector("[data-nav-eta]").textContent=K!=null?`${K}s`:"-"}else if(this.advisorPage==="ibis"&&s){this.el.querySelector("[data-ibis-l1]").textContent=s.screenLine1||"                ",this.el.querySelector("[data-ibis-l2]").textContent=s.screenLine2||"                ";const Z=`${(b||[]).map(pt=>`${pt.id}:${pt.line}`).join(",")}|${p?.id||""}`;if(Z!==this._lastRoutesKey){this._lastRoutesKey=Z;const pt=this.el.querySelector("[data-ibis-routes]");pt.innerHTML=(b||[]).map(Ot=>`
            <button type="button" class="mini-btn ${Ot.id===p?.id?"accent":""}" data-pick-route="${Ot.id}">${Ot.line} → ${Ot.destName}</button>
          `).join(""),pt.querySelectorAll("[data-pick-route]").forEach(Ot=>{Ot.addEventListener("click",()=>this.callbacks.onSelectRoute(Ot.dataset.pickRoute))})}}else if(this.advisorPage==="timetable"&&r?.stops){const Z=r.nextStop?.index??-1,pt=r.stops.filter(K=>K.served).length,Ot=`${r.stops.length}|${Z}|${pt}|${r.stops[0]?.id||""}`;if(Ot!==this._lastTimetableKey){this._lastTimetableKey=Ot,this.el.querySelector("[data-tt-header]").textContent=`📋 Tarife (${pt}/${r.stops.length} Durak)`;const K=this.el.querySelector("[data-timetable-list]");K.innerHTML=r.stops.map((Q,ht)=>{const et=Q.isNext??ht===Z,It=Q.scheduledSec??Q.scheduledClockSec??0;return`
              <div class="tt-row ${Q.served?"served":""} ${et?"next":""}">
                <span class="tt-idx">${ht+1}.</span>
                <span class="tt-name">${Q.name}${Q.timingPoint?' <em class="tp-tag">TP</em>':""}</span>
                <span class="tt-time">${Qa(It)}</span>
                <span class="tt-status">${Q.served?"✓":et?"▶":""}</span>
              </div>
            `}).join("")}}else if(this.advisorPage==="diag"){const Z=this._computeDiagnostics(n),pt=`${Math.round(Z.engineHealthPct)}|${Math.round(Z.brakeHealthPct)}|${Math.round(Z.fuelPct)}|${Z.dirtPct}|${Math.round(Z.airBar*10)}|${Math.round(Z.engineTempC)}|${Math.round(Z.brakeTempC)}|${Math.round(Z.odometerKm*10)}|${JSON.stringify(Z.failures)}`;pt!==this._lastDiagKey&&(this._lastDiagKey=pt,this.el.querySelector("[data-diag-odo]").textContent=`${Number(Z.odometerKm||0).toFixed(2)} km`,this.el.querySelector("[data-diag-grid]").innerHTML=this._renderDiagHtml(Z))}else if(this.advisorPage==="ticket"&&o){const Z=o.customer,pt=`${Z?`${Z.passengerName}|${Z.ticket.id}|${Z.paidPf}`:"none"}|${o.givenPf}|${o.selectedTicketId}|${o.autoMode}`;if(pt!==this._lastTicketKey){this._lastTicketKey=pt;const Ot=this.el.querySelector("[data-customer-card]");Z?Ot.innerHTML=`
              <div class="cust-row"><span>Yolcu:</span><b>${Z.passengerName||"Yolcu"}</b></div>
              <div class="cust-row"><span>İstenen:</span><b style="color:${Z.ticket.color}">${_i(Z.ticket.name,this.lang)}</b></div>
              <div class="cust-row"><span>Fiyat:</span><b>${ar(Z.ticket.pricePf)}</b></div>
              <div class="cust-row"><span>Verilen:</span><b>${ar(Z.paidPf)}</b></div>
              <div class="cust-row highlight"><span>Para Üstü:</span><b>${ar(Z.changeDuePf)}</b></div>
            `:Ot.innerHTML=`<div class="cust-empty">${Vt("noCustomer",this.lang)}</div>`,this.el.querySelector("[data-given-change]").textContent=ar(o.givenPf||0),this.el.querySelector("[data-auto-ticket-chk]").checked=!!o.autoMode,this.el.querySelectorAll("[data-ticket-id]").forEach(K=>{K.classList.toggle("active",K.dataset.ticketId===o.selectedTicketId)})}}else if(this.advisorPage==="mp"){const Z=`${h?.roomCode||"SOLO"}|${h?.onlineCount||0}|${(v||[]).length}|${E}`;if(Z!==this._lastMpKey){this._lastMpKey=Z;const pt=this.el.querySelector("[data-adv-mp-summary]"),Ot=(v||[]).slice(0,5).map((K,Q)=>`
            <div class="lb-row">
              <span class="lb-rank">${Q+1}</span>
              <span class="lb-name">${K.name}</span>
              <span class="lb-line">${K.line||"-"}</span>
              <span class="lb-delay ${(K.delaySec||0)<-30?"early":(K.delaySec||0)>90?"late":"ontime"}">${(K.delaySec||0)>=0?"+":""}${K.delaySec||0}s</span>
              <span class="lb-score">${K.score}</span>
            </div>
          `).join("");pt.innerHTML=`
            <div class="adv-mp-status">${h?.roomCode?`Oda: <b>${h.roomCode}</b> • ${h.onlineCount} Sürücü`:"Tek Oyunculu Mod (SOLO)"}</div>
            ${Ot||'<div class="mp-empty-mini">Çevrimiçi filo bağlantısı yok.</div>'}
          `}}}if(this.garageOpen){const Z=this._computeDiagnostics(n),pt=`${Math.round(Z.engineHealthPct)}|${Math.round(Z.brakeHealthPct)}|${Math.round(Z.fuelPct)}|${Z.dirtPct}|${Math.round(Z.odometerKm*10)}|${JSON.stringify(Z.failures)}`;pt!==this._lastGarageKey&&(this._lastGarageKey=pt,this.el.querySelector("[data-garage-health]").innerHTML=this._renderDiagHtml(Z))}this.worldMapOpen&&this._drawWorldMap()}}const vx=["Merhaba!","Rathaus'ta yoğunluk var","Kaza / Trafik","Harika sefer!","Teşekkürler"];class yx{constructor(t,e={}){this.rootEl=t,this.open=!1,this.lang="tr",this.mapId="spandau",this.roomCode=null,this.onlineCount=0,this.connected=!1,this.leaderboard=[],this.radioMessages=[],this.callbacks={onSendRadio:e.onSendRadio||(()=>{}),onLeaveRoom:e.onLeaveRoom||(()=>{})},this.el=document.createElement("aside"),this.el.className="omsi-mp-panel hidden",this.el.innerHTML=`
      <div class="drawer-header">
        <div class="mp-head-left">
          <span class="mp-dot" data-dot></span>
          <span data-title>Çok Oyunculu</span>
        </div>
        <div class="mp-head-right">
          <button type="button" class="mini-btn" data-copy-code title="Oda kodunu kopyala">📋 <span data-code>SOLO</span></button>
          <button type="button" class="drawer-close" data-close>✕</button>
        </div>
      </div>

      <div class="mp-section">
        <div class="mp-subhead">
          <span>Canlı Filo Radarı</span>
          <span data-online>0 Çevrimiçi</span>
        </div>
        <canvas class="mp-radar-canvas" width="286" height="190"></canvas>
      </div>

      <div class="mp-section">
        <div class="mp-subhead">Canlı Sıralama</div>
        <div class="mp-leaderboard" data-leaderboard></div>
      </div>

      <div class="mp-section mp-radio-section">
        <div class="mp-subhead">Sürücü Telsizi</div>
        <div class="mp-radio-log" data-radio-log></div>
        <div class="mp-preset-row">
          ${vx.map(n=>`<button type="button" class="preset-btn" data-preset="${n}">${n}</button>`).join("")}
        </div>
        <form class="mp-radio-form" data-radio-form>
          <input type="text" class="omsi-input" data-radio-input maxlength="160" placeholder="Sürücü telsiz mesajı..." />
          <button type="submit" class="btn-small-primary" data-send-btn>Gönder</button>
        </form>
      </div>
    `,this.rootEl.appendChild(this.el),this.radarCanvas=this.el.querySelector(".mp-radar-canvas"),this.radarCtx=this.radarCanvas.getContext("2d"),this.radioLogEl=this.el.querySelector("[data-radio-log]"),this.lbEl=this.el.querySelector("[data-leaderboard]"),this.el.querySelector("[data-close]").addEventListener("click",()=>this.toggle(!1)),this.el.querySelector("[data-copy-code]").addEventListener("click",()=>{if(!this.roomCode)return;navigator.clipboard?.writeText&&navigator.clipboard.writeText(this.roomCode).catch(()=>{});const n=this.el.querySelector("[data-code]"),s=n.textContent;n.textContent="KOPYALANDI",setTimeout(()=>{n.textContent=this.roomCode||s},1200)}),this.el.querySelectorAll("[data-preset]").forEach(n=>{n.addEventListener("click",()=>this.callbacks.onSendRadio(n.dataset.preset))}),this.el.querySelector("[data-radio-form]").addEventListener("submit",n=>{n.preventDefault();const s=this.el.querySelector("[data-radio-input]"),r=s.value.trim();r&&(this.callbacks.onSendRadio(r),s.value="")})}setLang(t){this.lang=t,this.el.querySelector("[data-radio-input]").placeholder=Vt("radioPlaceholder",t),this.el.querySelector("[data-send-btn]").textContent=Vt("send",t)}setMap(t){this.mapId=t}toggle(t){return this.open=typeof t=="boolean"?t:!this.open,this.el.classList.toggle("hidden",!this.open),this.open}updateStatus(t){this.connected=!!t.connected,this.roomCode=t.roomCode||null,this.onlineCount=t.onlineCount||0,this.el.querySelector("[data-dot]").className=`mp-dot ${this.roomCode?"online":""}`,this.el.querySelector("[data-code]").textContent=this.roomCode||"SOLO",this.el.querySelector("[data-online]").textContent=`${this.onlineCount} ${Vt("playersOnline",this.lang)}`}updateLeaderboard(t){if(this.leaderboard=Array.isArray(t)?t:[],!this.leaderboard.length){this.lbEl.innerHTML='<div class="mp-empty-mini">Tek oyunculu moddasınız</div>';return}this.lbEl.innerHTML=this.leaderboard.slice(0,8).map((e,n)=>{const s=e.delaySec||0,r=s<-30?"early":s>90?"late":"ontime";return`
        <div class="lb-row">
          <span class="lb-rank">${n+1}</span>
          <span class="lb-name">${e.name}</span>
          <span class="lb-line">${e.line||"-"}</span>
          <span class="lb-delay ${r}">${s>=0?"+":""}${s}s</span>
          <span class="lb-score">${e.score}</span>
        </div>
      `}).join("")}addRadioMessage(t){t&&(this.radioMessages.push(t),this.radioMessages.length>40&&this.radioMessages.shift(),this._renderRadio())}setRadioHistory(t){this.radioMessages=Array.isArray(t)?t.slice(-40):[],this._renderRadio()}_renderRadio(){if(!this.radioMessages.length){this.radioLogEl.innerHTML='<div class="mp-empty-mini">Telsiz sessiz...</div>';return}this.radioLogEl.innerHTML=this.radioMessages.map(t=>`
      <div class="radio-msg">
        <span class="radio-sender">${t.senderName}${t.line?` [${t.line}]`:""}:</span>
        <span class="radio-text">${t.text}</span>
      </div>
    `).join(""),this.radioLogEl.scrollTop=this.radioLogEl.scrollHeight}drawRadar(t,e,n,s=1989){if(!this.open)return;const r=this.radarCtx,a=this.radarCanvas.width,o=this.radarCanvas.height,l=Ln(this.mapId),c=l.bounds,h=16,d=f=>h+(f-c.minX)/(c.maxX-c.minX)*(a-h*2),u=f=>h+(f-c.minZ)/(c.maxZ-c.minZ)*(o-h*2);r.clearRect(0,0,a,o),r.fillStyle="#0d141d",r.fillRect(0,0,a,o),r.strokeStyle="rgba(216, 180, 78, 0.08)",r.lineWidth=1;for(let f=0;f<a;f+=32)r.beginPath(),r.moveTo(f,0),r.lineTo(f,o),r.stroke();for(let f=0;f<o;f+=32)r.beginPath(),r.moveTo(0,f),r.lineTo(a,f),r.stroke();if(Array.isArray(l.waterways)){r.strokeStyle="rgba(14, 116, 174, 0.65)",r.lineCap="round",r.lineJoin="round";for(const f of l.waterways)r.lineWidth=Math.max(4,(f.width||40)*.14),r.beginPath(),f.points.forEach((g,y)=>{const m=d(g[0]),p=u(g[1]);y===0?r.moveTo(m,p):r.lineTo(m,p)}),r.stroke()}r.strokeStyle="#3b4a5e",r.lineWidth=3,r.lineCap="round",r.lineJoin="round";for(const f of l.roads)s<f.chronoMinYear||s>f.chronoMaxYear||(r.beginPath(),f.points.forEach((g,y)=>{const m=d(g[0]),p=u(g[1]);y===0?r.moveTo(m,p):r.lineTo(m,p)}),r.stroke());if(l.id==="spandau"){const f=wr(s,10);(Fi(s,10)||f==="mauerfall")&&(r.save(),r.strokeStyle=Fi(s,10)?"#ef4444":"#f59e0b",r.lineWidth=2,r.setLineDash([4,3]),r.beginPath(),r.moveTo(d(-510),u(-1160)),r.lineTo(d(-510),u(-920)),r.stroke(),r.restore())}r.fillStyle="rgba(216, 180, 78, 0.55)";for(const f of l.stops)f.chronoMinYear&&s<f.chronoMinYear||(r.beginPath(),r.arc(d(f.x),u(f.z),1.8,0,Math.PI*2),r.fill());for(const f of n||[]){const g=d(f.x),y=u(f.z);r.save(),r.translate(g,y),r.rotate(-f.yaw+Math.PI),r.fillStyle="#38bdf8",r.beginPath(),r.moveTo(0,-6),r.lineTo(4,5),r.lineTo(-4,5),r.closePath(),r.fill(),r.restore(),r.fillStyle="#bae6fd",r.font="bold 9px monospace",r.fillText(f.ibisLine||f.name.slice(0,5),g+6,y-4)}if(t){const f=d(t.x),g=u(t.z);r.save(),r.translate(f,g),r.rotate(-t.yaw+Math.PI),r.fillStyle="#facc15",r.strokeStyle="#000",r.lineWidth=1,r.beginPath(),r.moveTo(0,-8),r.lineTo(5.5,6),r.lineTo(-5.5,6),r.closePath(),r.fill(),r.stroke(),r.restore(),e&&(r.fillStyle="#fde047",r.font="bold 9px monospace",r.fillText(e,f+7,g-5))}}}const bx=document.getElementById("canvas-root"),hh=document.getElementById("ui-root"),ee=new Mb(bx),ni=new Lb(ee.scene),ea=new Zb(ee.scene,ni),rs=new $b(ee.camera,ee.renderer.domElement),Lt=new qb,Un=new jb,Cn=new s1,Lc=new r1,Kn=new t1({autoMode:!1,onEvent:(i,t)=>{if(i==="ticketIssued"&&t){const e=t.ok?Vt("ticketOk",G.lang):Vt(t.messageKey||"wrongTicket",G.lang);Jt.showTicketFeedback(e,!!t.ok),Cn.recordTicketResult(!!t.ok,t.revenuePf||0),t.ok?Lt.playTicketPrint():Lt.playBeep()}else i==="coinAdded"&&Lt.playCoin()}}),Eo=new _1(ee.scene,Kn,i=>Jt.pushToast(i),()=>Lt.playStopBell());let G={lang:"tr",mapId:"spandau",year:1989,month:10,busId:"ng272",liveryId:"bvg1989",routeId:"line5_out",weather:"clear",season:"autumn",hour:10.5,realism:"realistic",gearboxMode:"auto",autoTicket:!1,randomFailures:!1,helperArrows:!0,playerName:localStorage.getItem("omsi2_driver_name")||"Kaptan"},ui=!1,Ve=null,vn=Oi(G.busId),ot=null,Di=0,pu=performance.now(),El=60,eo=0,Yr=0,mu=0,Ic=0,Nc=0,gu=!1,la=!1,Ao=!1,fr=!1,pr=!1;const Al=["Kapalı","SFB Berlin 88.8","RIAS 2","BVG Klasik Jazz","Türk FM","Özel Stream"];let hn={stationIdx:0,stationName:"Kapalı",volume:.55,playing:!1,url:""},Bc=[],_u="",vu=[],yu=null;function xx(){const i=`${G.mapId}|${G.routeId}|${G.year}|${G.month}`;return i!==_u&&(_u=i,vu=Ln(G.mapId).routes.map(e=>In(G.mapId,e.id,G.year,G.month)),yu=In(G.mapId,G.routeId,G.year,G.month)),{mapRoutes:vu,activeRoute:yu}}const bu=new Sm,Rl=new Pt,Xn=new Set,un=new dx(ee.scene,{onRooms:i=>mr.setRooms(i),onConnectionChange:i=>{mr.setMpStatus(i,un.rooms),Qe.updateStatus(i)},onPlayersChange:(i,t)=>{Qe.updateStatus(t),mr.setMpStatus(t)},onLeaderboard:i=>{Bc=Array.isArray(i)?i:[],Qe.updateLeaderboard(Bc)},onRadio:i=>{Qe.addRadioMessage(i),ui&&i.senderId!==un.playerId&&(Jt.pushToast({text:`📻 ${i.senderName}: ${i.text}`,mood:"neutral"}),Lt.playBeep())},onWorldSync:i=>{if(!i)return;const t=G.mapId;G.year=i.year??G.year,G.month=i.month??G.month,G.weather=i.weather??G.weather,G.season=i.season??G.season,G.hour=i.hour??G.hour,ee.setWeather(G.weather),ee.setSeason(G.season),ee.setTimeOfDay(G.hour),ui&&i.mapId&&i.mapId!==t&&(G.mapId=i.mapId,na(G,!0))}}),Qe=new yx(hh,{onSendRadio:i=>{un.sendRadio(i)||Qe.addRadioMessage({senderName:G.playerName||"Kaptan",line:Un.getState().lineText||"",text:i,ts:Date.now()})},onLeaveRoom:()=>un.leaveRoom()}),Jt=new _x(hh,{onQuickStart:()=>Tx(),onCycleCamera:()=>rs.cycleMode(),onToggleArrows:()=>{G.helperArrows=!G.helperArrows,ni.setHelperArrowsVisible(G.helperArrows)},onRepair:()=>{ot&&(ot.repair(),Jt.pushToast({text:"🔧 Araç tamir edildi ve resetlendi.",mood:"happy"}),Lt.playGong())},onRefuel:()=>{ot&&(typeof ot.refuel=="function"?ot.refuel():ot.fuelPct=100,Jt.pushToast({text:"⛽ Yakıt deposu %100 dolduruldu.",mood:"happy"}),Lt.playBeep())},onWash:()=>{ot&&(typeof ot.wash=="function"?ot.wash():ot.dirtLevel=0,Jt.pushToast({text:"🧼 Otobüs tertemiz yıkandı!",mood:"happy"}),Lt.playGong())},onScreenshot:()=>Ff(),onFinishShift:()=>Uf(),onOpenMenu:()=>{ui=!1,Jt.hide(),Qe.toggle(!1),mr.show("play")},onToggleMirrors:()=>{},onToggleMp:()=>Qe.toggle(),onSwitchAction:(i,t)=>je(i,t),onIbisKey:i=>{Lt.unlock(),Lt.playBeep(),Un.pressKey(i)},onIbisAuto:()=>{Lt.unlock(),Un.autoProgram(G.routeId),Lt.playGong()},onSelectRoute:i=>Mx(i),onTicketSelect:i=>{Lt.unlock(),Lt.playBeep(),Kn.selectTicket(i)},onCoinAdd:i=>{Lt.unlock(),Kn.addCoin(i)},onCoinClear:()=>{Lt.unlock(),Kn.clearCoins()},onTicketIssue:()=>{Lt.unlock(),Kn.issueTicket()},onToggleAutoTicket:i=>{G.autoTicket=i,Kn.setAutoMode(i)},onRestartShift:()=>na(G,!0),onGarageApply:i=>wx(i),onRadioStation:i=>{Lt.unlock(),hn.stationIdx=i,hn.stationName=Al[i]||"Kapalı",hn.playing=i>0,Lt.setRadioStation?.(i),Lt.playBeep()},onRadioNext:()=>{if(Lt.unlock(),typeof Lt.playRadioNext=="function"){Lt.playRadioNext();const i=Lt.getRadioState?.();i&&(hn={...hn,...i})}else{const i=(hn.stationIdx+1)%5;hn.stationIdx=i,hn.stationName=Al[i],hn.playing=i>0}Lt.playBeep()},onRadioPrev:()=>{Lt.unlock();const i=(hn.stationIdx+4)%5;hn.stationIdx=i,hn.stationName=Al[i],hn.playing=i>0,Lt.setRadioStation?.(i),Lt.playBeep()},onRadioVolume:i=>{Lt.unlock(),hn.volume=i,Lt.setRadioVolume?.(i)},onRadioUrl:i=>{Lt.unlock(),hn.stationIdx=5,hn.stationName="Özel Stream",hn.url=i,hn.playing=!0,Lt.setRadioUrl?.(i),Jt.pushToast({text:"📻 Özel yayın başlatılıyor...",mood:"neutral"})},onSendRadio:i=>{un.sendRadio(i)||Qe.addRadioMessage({senderName:G.playerName||"Kaptan",line:Un.getState().lineText||"",text:i,ts:Date.now()}),Jt.pushToast({text:`📻 ${G.playerName||"Kaptan"}: ${i}`,mood:"neutral"})}}),mr=new gx(hh,G,{onLangChange:i=>{G.lang=i,Jt.setLang(i),Qe.setLang(i)},onConfigChange:i=>{G={...G,...i},ee.setSeason(G.season),ee.setWeather(G.weather),ee.setTimeOfDay(G.hour)},onStartSolo:i=>{G={...G,...i},un.roomCode&&un.leaveRoom(),na(G,!1)},onCreateRoom:async i=>{G={...G,...i};const t=Tc(G.mapId,G.routeId,G.year,G.month),e=await un.createRoom({...i,x:t.x,y:0,z:t.z,yaw:t.yaw});return e.ok&&(Qe.setRadioHistory(e.radioHistory||[]),Qe.updateStatus(un.getStatus()),na(G,!0),Qe.toggle(!0)),e},onJoinRoom:async i=>{G={...G,...i};const t=Tc(G.mapId,G.routeId,G.year,G.month),e=await un.joinRoom({...i,x:t.x,y:0,z:t.z,yaw:t.yaw});return e.ok&&(e.room&&(G.mapId=e.room.mapId||G.mapId,G.year=e.room.year||G.year,G.month=e.room.month||G.month,G.weather=e.room.weather||G.weather,G.season=e.room.season||G.season,G.hour=e.room.hour??G.hour),Qe.setRadioHistory(e.radioHistory||[]),Qe.updateStatus(un.getStatus()),na(G,!0),Qe.toggle(!0)),e},onRefreshRooms:()=>un.listRooms()});function Of(){Ve&&(ee.scene.remove(Ve.root),typeof Ve.dispose=="function"&&Ve.dispose(),Ve=null)}function Sx(){ee.setSeason(G.season),ee.setWeather(G.weather),ee.setTimeOfDay(G.hour),ni.buildMap({mapId:G.mapId,year:G.year,month:G.month,season:G.season,weather:G.weather,routeId:G.routeId,showHelperArrows:!1}),ea.init({mapId:G.mapId,year:G.year,month:G.month,maxCars:10,maxAiBuses:2}),ee.camera.position.set(110,48,120),ee.camera.lookAt(0,4,0)}function na(i,t=!1){Lt.unlock(),G={...G,...i},!t&&un.roomCode&&un.leaveRoom(),Ao=!1,Yr=0,Jt.setLang(G.lang),Qe.setLang(G.lang),Qe.setMap(G.mapId),ee.setSeason(G.season);const e=ee.setWeather(G.weather);ee.setTimeOfDay(G.hour),Lc.reset(ee.getWeatherState()),ni.buildMap({mapId:G.mapId,year:G.year,month:G.month,season:G.season,weather:G.weather,routeId:G.routeId,showHelperArrows:G.helperArrows}),ni.setNightMode(ee.getWeatherState().isNight),ea.init({mapId:G.mapId,year:G.year,month:G.month,maxCars:18,maxAiBuses:3}),Of(),vn=Oi(G.busId);const n=To(G.liveryId),s=Tc(G.mapId,G.routeId,G.year,G.month);Ic=s.x,Nc=s.z,Ve=sh(vn,n,{}),Ve.root.position.set(s.x,0,s.z),Ve.root.rotation.set(0,s.yaw,0),ee.scene.add(Ve.root),ot=new yf(vn,s,{gearboxMode:vn.hasManualOption?G.gearboxMode:"auto",realism:G.realism,randomFailures:G.randomFailures}),e&&typeof e.grip=="number"&&(ot.grip=e.grip);const r=In(G.mapId,G.routeId,G.year,G.month);Un.configure({mapId:G.mapId,year:G.year,month:G.month,routeId:G.routeId,onDisplayChange:a=>{Ve?.setDestinationDisplay&&Ve.setDestinationDisplay({line:a.line??a.lineText??"",destName:a.destName||"BVG",destSubtitle:a.destSubtitle||"",nextStop:a.nextStop??a.nextStopName??"",isRollband:vn.displayType==="rollband"})},onAnnouncement:a=>{Lt.playGong(),a&&Lt.speakAnnouncement(a,"de")}}),Un.autoProgram(r.id),Cn.configure({mapId:G.mapId,routeId:G.routeId,year:G.year,month:G.month,startClockSec:G.hour*3600,onStopServed:a=>{Jt.pushToast({text:`✓ Durak: ${a?.name||""}`,mood:"happy"}),Un.advanceStop()}}),Kn.reset(),Kn.setAutoMode(G.autoTicket),Eo.init({mapId:G.mapId,routeId:G.routeId,year:G.year,month:G.month,busSpec:vn}),rs.setMode("driver"),mr.hide(),Jt.show(),Jt.showAuswertung(null),ui=!0,Jt.pushToast({text:"💡 Hızlı başlatmak için E (Motor), Space (El Freni), M (Harita), G (Garaj), F3–F9 (Danışman)!",mood:"neutral"})}function Mx(i){if(!i)return;G.routeId=i,ni.setRoute(i,G.year,G.month),Un.autoProgram(i),Cn.configure({mapId:G.mapId,routeId:i,year:G.year,month:G.month,startClockSec:Cn.getClockSec(),onStopServed:e=>{Jt.pushToast({text:`✓ Durak: ${e?.name||""}`,mood:"happy"}),Un.advanceStop()}}),Eo.init({mapId:G.mapId,routeId:i,year:G.year,month:G.month,busSpec:vn}),Lt.playGong();const t=In(G.mapId,i,G.year,G.month);Jt.pushToast({text:`📍 Hat güncellendi: ${t.line} → ${t.destName}`,mood:"happy"})}function wx({busId:i,liveryId:t,gearboxMode:e}){if(!ot)return;Lt.unlock();const n=G.busId,s=G.liveryId,r=G.gearboxMode;G.busId=i||G.busId,G.liveryId=t||G.liveryId,G.gearboxMode=e||G.gearboxMode;const a=To(G.liveryId);if(G.busId===n&&G.gearboxMode===r){G.liveryId!==s&&Ve?.setLivery&&(Ve.setLivery(a),Jt.pushToast({text:"🎨 Otobüs boyası güncellendi!",mood:"happy"}),Lt.playGong());return}const o={x:ot.x,y:ot.y,z:ot.z,yaw:ot.yaw},l=ot.fuelPct,c=ot.batteryOn,h=ot.engineRunning,d=ot.lightsOn,u=!!ot.beaconOn;Of(),vn=Oi(G.busId),Ve=sh(vn,a,{}),Ve.root.position.set(o.x,o.y,o.z),Ve.root.rotation.set(0,o.yaw,0),ee.scene.add(Ve.root),ot=new yf(vn,o,{gearboxMode:vn.hasManualOption?G.gearboxMode:"auto",realism:G.realism,randomFailures:G.randomFailures}),ot.fuelPct=l,ot.batteryOn=c,ot.engineRunning=h,ot.lightsOn=d,"beaconOn"in ot&&(ot.beaconOn=u),h&&(ot.rpm=vn.idleRpm||580);const f=Un.getState();Ve?.setDestinationDisplay&&Ve.setDestinationDisplay({line:f.lineText||"",destName:f.destName||"BVG",destSubtitle:f.destSubtitle||"",nextStop:f.nextStopName||"",isRollband:vn.displayType==="rollband"}),Lt.playGong(),Jt.pushToast({text:`🚌 Garajdan çıkarıldı: ${vn.name}`,mood:"happy"})}function Ff(){Lt.unlock();try{ee.renderer.render(ee.scene,ee.camera);const i=ee.renderer.domElement.toDataURL("image/png"),t=new Date,e=r=>String(r).padStart(2,"0"),n=`${t.getFullYear()}${e(t.getMonth()+1)}${e(t.getDate())}-${e(t.getHours())}${e(t.getMinutes())}${e(t.getSeconds())}`,s=document.createElement("a");s.href=i,s.download=`omsi2-screenshot-${n}.png`,document.body.appendChild(s),s.click(),s.remove(),Jt.triggerShutterFlash(),Lt.playShutter?.(),Jt.pushToast({text:Vt("screenshotSaved",G.lang),mood:"happy"})}catch(i){console.warn("Screenshot failed:",i),Jt.pushToast({text:"⚠️ Ekran görüntüsü alınamadı.",mood:"angry"})}}function Tx(){Lt.unlock(),ot&&(ot.quickStart(),Un.autoProgram(G.routeId),ee.getWeatherState().isNight&&!ot.lightsOn&&ot.toggleLights(),Lt.playStarter(),Jt.pushToast({text:"⚡ Motor çalıştırıldı ve IBIS programlandı!",mood:"happy"}))}function Uf(){if(Ao)return;Ao=!0;const i=Cn.finishShift(),t=Un.getState();Jt.showAuswertung(i,{line:t.lineText,destName:t.destName}),Lt.playGong()}function je(i,t){if(Lt.unlock(),!!ot)switch(i){case"battery":ot.toggleBattery(),Un.setPowered(ot.batteryOn),Lt.playBeep();break;case"engine":ot.engineRunning||Lt.playStarter(),ot.toggleEngine();break;case"parkingBrake":ot.toggleParkingBrake(),Lt.playBrakeHiss();break;case"busStopBrake":ot.toggleBusStopBrake(),Lt.playBrakeHiss();break;case"engineBrake":typeof ot.toggleEngineBrake=="function"?ot.toggleEngineBrake():ot.cycleRetarder(),Lt.playBeep();break;case"cruise":if(typeof ot.toggleCruiseControl=="function"){const e=ot.toggleCruiseControl();Jt.pushToast({text:e?`⏱️ Hız Sabitleyici: ${Math.round(ot.cruiseSpeedKmh||0)} km/h`:"⏱️ Hız Sabitleyici Kapalı",mood:"neutral"})}Lt.playBeep();break;case"door0":ot.toggleDoor(0),Lt.playDoorAir(!!ot.doorOpenTargets?.[0]);break;case"door1":ot.toggleDoor(1),Lt.playDoorAir(!!ot.doorOpenTargets?.[1]);break;case"door2":vn.doors>=3&&(ot.toggleDoor(2),Lt.playDoorAir(!!ot.doorOpenTargets?.[2]));break;case"kneeling":ot.toggleKneeling(),Lt.playBrakeHiss();break;case"lights":ot.toggleLights(),Lt.playBeep();break;case"highBeam":typeof ot.toggleHighBeam=="function"?ot.toggleHighBeam():ot.highBeamOn=!ot.highBeamOn,Lt.playBeep();break;case"beacon":typeof ot.toggleBeacon=="function"?ot.toggleBeacon():ot.beaconOn=!ot.beaconOn,Lt.playBeep();break;case"indL":ot.setIndicator(ot.indicators===-1?0:-1);break;case"indR":ot.setIndicator(ot.indicators===1?0:1);break;case"hazard":ot.toggleHazard();break;case"wiper":ot.cycleWipers();break;case"heater":ot.toggleHeater(),Lt.playBeep();break;case"defroster":ot.toggleDefroster(),Lt.playBeep();break;case"cabinLights":ot.toggleCabinLights(),Lt.playBeep();break;case"horn":la=!!t,Lt.playHorn(la);break}}ee.renderer.domElement.addEventListener("pointerdown",i=>{if(!ui||!Ve?.interactiveMeshes?.length)return;Lt.unlock();const t=ee.renderer.domElement.getBoundingClientRect();Rl.x=(i.clientX-t.left)/t.width*2-1,Rl.y=-((i.clientY-t.top)/t.height)*2+1,bu.setFromCamera(Rl,ee.camera);const e=bu.intersectObjects(Ve.interactiveMeshes,!0);if(!e.length)return;let n=e[0].object;for(;n&&!n.userData?.action;)n=n.parent;const s=n?.userData?.action;s&&(s==="ibis"?Jt.toggleDrawer("ibis",!0):s==="ticket"?Jt.toggleDrawer("ticket",!0):je(s==="engineStart"?"engine":s==="kneel"?"kneeling":s))});window.addEventListener("keydown",i=>{const t=i.target?.tagName;if(!(t==="INPUT"||t==="TEXTAREA"||t==="SELECT")){if(i.code==="F1"){i.preventDefault(),ui&&Jt.toggleHelp();return}if(i.code==="Escape"){if(ui){if(Jt.closeTopModal())return;if(Qe.open){Qe.toggle(!1);return}ui=!1,Jt.hide(),Qe.toggle(!1),mr.show("play")}return}if(ui){if(i.code==="ShiftLeft"||i.code==="ShiftRight"){!i.repeat&&!i.ctrlKey&&!i.altKey&&(fr=!0),Xn.add(i.code);return}if(i.code==="ControlLeft"||i.code==="ControlRight"){!i.repeat&&!i.shiftKey&&!i.altKey&&(pr=!0),Xn.add(i.code);return}if(i.shiftKey&&(fr=!1),i.ctrlKey&&(pr=!1),!(i.ctrlKey&&(i.code==="KeyR"||i.code==="KeyC"||i.code==="KeyV"||i.code==="F5"||i.shiftKey&&i.code==="KeyI"))){if(Lt.unlock(),Xn.add(i.code),i.shiftKey&&["Digit1","Digit2","Digit3","Digit4","Digit5"].includes(i.code)){if(!i.repeat){const e=Number(i.code.replace("Digit",""))-1;ss[e]&&(Kn.selectTicket(ss[e].id),Jt.showAdvisorPage("ticket",!1))}return}if(i.ctrlKey&&["Digit1","Digit2","Digit3"].includes(i.code)){i.preventDefault(),!i.repeat&&ot&&ot.cycleRetarder();return}if(i.code==="KeyH"){la||je("horn",!0);return}if(!i.repeat){switch(i.code){case"F2":i.preventDefault(),Jt.toggleMirrors();return;case"F3":i.preventDefault(),Jt.toggleAdvisor();return;case"F4":i.preventDefault(),Jt.showAdvisorPage("nav",!0);return;case"F5":i.preventDefault(),Jt.showAdvisorPage("ibis",!0);return;case"F6":i.preventDefault(),Jt.showAdvisorPage("timetable",!0);return;case"F7":i.preventDefault(),Jt.showAdvisorPage("diag",!0);return;case"F8":i.preventDefault(),Jt.showAdvisorPage("ticket",!0);return;case"F9":i.preventDefault(),Jt.showAdvisorPage("mp",!0);return;case"F10":i.preventDefault(),Ff();return}if(i.code==="BracketLeft"||i.key==="["||i.key==="ğ"||i.key==="Ğ"){je("indL");return}if(i.code==="BracketRight"||i.key==="]"||i.key==="ü"||i.key==="Ü"){je("indR");return}if(/^Digit[1-9]$/.test(i.code)&&!i.shiftKey&&!i.ctrlKey&&!i.altKey){const e=Number(i.key)||Number(i.code.replace("Digit","")),n=["driver","chase","orbit","cabin","mirrors","ticket","ibis","orbit","ticket"];typeof rs.setCameraByNumber=="function"?rs.setCameraByNumber(e):rs.setMode(n[e-1]||"driver"),Jt.pushToast({text:`🎥 Kamera ${e}`,mood:"neutral"});return}switch(i.code){case"KeyE":je("engine");break;case"Space":i.preventDefault(),je("parkingBrake");break;case"KeyB":je("engineBrake");break;case"KeyC":je("cruise");break;case"KeyL":je("lights");break;case"KeyK":je("highBeam");break;case"KeyF":je("hazard");break;case"KeyP":je("wiper");break;case"KeyO":je("beacon");break;case"KeyI":Jt.cycleDashMode();break;case"KeyM":Jt.toggleWorldMap();break;case"KeyG":Jt.toggleGarage();break;case"KeyR":Jt.toggleRadio();break;case"KeyZ":je("door0");break;case"KeyX":je("door1");break;case"KeyV":je("door2");break;case"KeyQ":je("busStopBrake");break;case"KeyN":je("kneeling");break;case"KeyT":Jt.showAdvisorPage("ticket",!0);break;case"Tab":i.preventDefault(),Jt.showAdvisorPage("ibis",!0);break;case"KeyU":Qe.toggle();break}}}}}});window.addEventListener("keyup",i=>{Xn.delete(i.code);const t=i.target?.tagName;ui&&t!=="INPUT"&&t!=="TEXTAREA"&&t!=="SELECT"?((i.code==="ShiftLeft"||i.code==="ShiftRight")&&fr&&(fr=!1,ot&&(typeof ot.shiftGearUp=="function"?ot.shiftGearUp():ot.setInputs({gearUp:!0}),Lt.playBeep())),(i.code==="ControlLeft"||i.code==="ControlRight")&&pr&&(pr=!1,ot&&(typeof ot.shiftGearDown=="function"?ot.shiftGearDown():ot.setInputs({gearDown:!0}),Lt.playBeep()))):((i.code==="ShiftLeft"||i.code==="ShiftRight")&&(fr=!1),(i.code==="ControlLeft"||i.code==="ControlRight")&&(pr=!1)),i.code==="KeyH"&&la&&je("horn",!1)});window.addEventListener("blur",()=>{Xn.clear(),fr=!1,pr=!1,la&&je("horn",!1)});Sx();un.connect();function zf(i){requestAnimationFrame(zf);const t=(i-pu)/1e3;pu=i;const e=Math.min(Math.max(t,.001),.05);if(Di+=e,El=El*.92+1/Math.max(t,.001)*.08,!ui){const x=Di*.06;ee.camera.position.set(Math.cos(x)*140,44,Math.sin(x)*140),ee.camera.lookAt(0,4,0),ni.updateTrafficLights(Di),ni.updateWater?.(Di),ea.update(e,{x:9999,z:9999,yaw:0},ee.getWeatherState().isNight,Di),ee.update(e,ee.camera.position),ee.renderer.render(ee.scene,ee.camera);return}const n=Xn.has("KeyW")||Xn.has("ArrowUp")?1:0,s=Xn.has("KeyS")||Xn.has("ArrowDown")?1:0;let r=0;(Xn.has("KeyA")||Xn.has("ArrowLeft"))&&(r+=1),(Xn.has("KeyD")||Xn.has("ArrowRight"))&&(r-=1),ot.setInputs({throttle:n,brake:s,steer:r});const a=ee.getWeatherState(),o=pf(G.mapId,ot.x,ot.z,G.year),l=mf(G.mapId,G.year,G.month);ot.step(e,{grip:a.grip,onCurb:o.onCurb,offRoad:o.offRoad,wallBarrier:l}),Ve.root.position.set(ot.x,ot.y,ot.z),Ve.root.rotation.set(0,ot.yaw,0),Ve.updateVisuals(ot,e),rs.update(e,Ve,ot,vn),ni.updateTrafficLights(Di),ni.updateWater?.(Di),ni.setNightMode(a.isNight);const c=Math.sin(ot.yaw),h=Math.cos(ot.yaw);ni.checkRedLightViolation(Ic,Nc,ot.x,ot.z,c,h)?.violated&&(Cn.recordRedLightViolation(),Yr=2.8,Lt.playWarningAlarm(),Jt.pushToast({text:Vt("redLightWarn",G.lang),mood:"angry"})),Yr>0&&(Yr-=e),Ic=ot.x,Nc=ot.z;const u={x:ot.x,y:ot.y,z:ot.z,yaw:ot.yaw};if(ea.update(e,u,a.isNight,Di),ea.checkCollisionWithPlayer(u,vn)?.hit){const x=performance.now();x-mu>2500&&(mu=x,Cn.recordComfortEvent("collision",12),Lt.playBump(),Jt.pushToast({text:"💥 Trafik teması!",mood:"angry"}))}Lc.update(e,ot,a),G.autoTicket&&Kn.autoServe(e);const g=(ot.doorStates||[]).some(x=>x>.12);Cn.update(e,u,g,ot.speedKmh);const y=Un.getState(),m=Lc.getState();if(Eo.update(e,u,Ve,ot,y,m),Cn.getShiftFinished()&&!Ao&&Uf(),Lt.update(e,ot,a),ot.indicators!==0||ot.hazardOn){const x=Math.floor(Di*2)%2===0;x!==gu&&(gu=x,Lt.playIndicatorTick())}ee.update(e,ee.camera.position);const p=Eo.getCounts(),b=ot.getSnapshot();un.syncLocalState({...b,busId:G.busId,liveryId:G.liveryId,routeId:G.routeId,ibisLine:y.lineText||"",ibisDest:y.destName||"",delaySec:Cn.getDelaySec(),score:Math.max(0,100-Math.abs(Math.round(Cn.getDelaySec()/5))),passengers:p.onboard},e),un.updateRemoteBuses(e),ee.renderer.render(ee.scene,ee.camera);const _=Jt.getMirrorCanvases();if(_&&rs.renderMirrors&&(eo+=e,eo>=1/12)){const x=eo;eo=0,rs.renderMirrors(ee.renderer,ee.scene,Ve,ot,_.left,_.right,_.inner,x)}const{mapRoutes:v,activeRoute:S}=xx(),w=un.getRemotePlayers(),E=Lt.getRadioState?.()||hn,k=Cn.getClockSec();Jt.update(e,{physics:ot,ibisState:y,timetable:{nextStop:Cn.getNextStop(),delaySec:Cn.getDelaySec(),stops:Cn.getStopsList()},climate:m,ticket:{customer:Kn.getCurrentCustomer(),selectedTicketId:Kn.getSelectedTicket()?.id||null,givenPf:Kn.getGivenCoinsPf(),autoMode:G.autoTicket},passengers:p,weatherState:a,mpStatus:un.getStatus(),leaderboard:Bc,remotePlayers:w,clockSec:k,mapId:G.mapId,liveryId:G.liveryId,year:G.year,month:G.month,activeRoute:S,mapRoutes:v,radioState:E,fps:El,busSpec:vn,redLightFlash:Yr>0}),Qe.open&&Qe.drawRadar(u,y.lineText,w,G.year)}requestAnimationFrame(zf);
