(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))n(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const a of r.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&n(a)}).observe(document,{childList:!0,subtree:!0});function e(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerPolicy&&(r.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?r.credentials="include":s.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function n(s){if(s.ep)return;s.ep=!0;const r=e(s);fetch(s.href,r)}})();/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const ac="174",qd=0,Bc=1,$d=2,Ru=1,Pu=2,bi=3,Vi=0,yn=1,Bn=2,zi=0,qs=1,Va=2,Fc=3,zc=4,Yd=5,cs=100,Kd=101,Zd=102,Jd=103,jd=104,Qd=200,tf=201,ef=202,nf=203,el=204,nl=205,sf=206,rf=207,af=208,of=209,lf=210,cf=211,hf=212,uf=213,df=214,il=0,sl=1,rl=2,js=3,al=4,ol=5,ll=6,cl=7,Du=0,ff=1,pf=2,Gi=0,mf=1,gf=2,_f=3,Lu=4,vf=5,yf=6,xf=7,ku=300,Qs=301,tr=302,hl=303,ul=304,Qa=306,In=1e3,us=1001,dl=1002,kn=1003,bf=1004,Xr=1005,Mn=1006,fo=1007,ds=1008,Ai=1009,Iu=1010,Nu=1011,Ur=1012,oc=1013,fs=1014,ii=1015,Gr=1016,lc=1017,cc=1018,er=1020,Ou=35902,Uu=1021,Bu=1022,zn=1023,Fu=1024,zu=1025,$s=1026,nr=1027,hc=1028,uc=1029,Gu=1030,dc=1031,fc=1033,La=33776,ka=33777,Ia=33778,Na=33779,fl=35840,pl=35841,ml=35842,gl=35843,_l=36196,vl=37492,yl=37496,xl=37808,bl=37809,Sl=37810,Ml=37811,wl=37812,Tl=37813,El=37814,Al=37815,Cl=37816,Rl=37817,Pl=37818,Dl=37819,Ll=37820,kl=37821,Oa=36492,Il=36494,Nl=36495,Hu=36283,Ol=36284,Ul=36285,Bl=36286,Sf=3200,Mf=3201,Vu=0,wf=1,Fi="",fe="srgb",ir="srgb-linear",Wa="linear",Ae="srgb",xs=7680,Gc=519,Tf=512,Ef=513,Af=514,Wu=515,Cf=516,Rf=517,Pf=518,Df=519,Fl=35044,Hc="300 es",Mi=2e3,Xa=2001;class ar{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){const n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){const n=this._listeners;if(n===void 0)return;const s=n[t];if(s!==void 0){const r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){const e=this._listeners;if(e===void 0)return;const n=e[t.type];if(n!==void 0){t.target=this;const s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}}const fn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let Vc=1234567;const Pr=Math.PI/180,sr=180/Math.PI;function ri(){const i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(fn[i&255]+fn[i>>8&255]+fn[i>>16&255]+fn[i>>24&255]+"-"+fn[t&255]+fn[t>>8&255]+"-"+fn[t>>16&15|64]+fn[t>>24&255]+"-"+fn[e&63|128]+fn[e>>8&255]+"-"+fn[e>>16&255]+fn[e>>24&255]+fn[n&255]+fn[n>>8&255]+fn[n>>16&255]+fn[n>>24&255]).toLowerCase()}function ie(i,t,e){return Math.max(t,Math.min(e,i))}function pc(i,t){return(i%t+t)%t}function Lf(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function kf(i,t,e){return i!==t?(e-i)/(t-i):0}function Dr(i,t,e){return(1-e)*i+e*t}function If(i,t,e,n){return Dr(i,t,1-Math.exp(-e*n))}function Nf(i,t=1){return t-Math.abs(pc(i,t*2)-t)}function Of(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function Uf(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function Bf(i,t){return i+Math.floor(Math.random()*(t-i+1))}function Ff(i,t){return i+Math.random()*(t-i)}function zf(i){return i*(.5-Math.random())}function Gf(i){i!==void 0&&(Vc=i);let t=Vc+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Hf(i){return i*Pr}function Vf(i){return i*sr}function Wf(i){return(i&i-1)===0&&i!==0}function Xf(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function qf(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function $f(i,t,e,n,s){const r=Math.cos,a=Math.sin,o=r(e/2),l=a(e/2),c=r((t+n)/2),h=a((t+n)/2),u=r((t-n)/2),d=a((t-n)/2),f=r((n-t)/2),g=a((n-t)/2);switch(s){case"XYX":i.set(o*h,l*u,l*d,o*c);break;case"YZY":i.set(l*d,o*h,l*u,o*c);break;case"ZXZ":i.set(l*u,l*d,o*h,o*c);break;case"XZX":i.set(o*h,l*g,l*f,o*c);break;case"YXY":i.set(l*f,o*h,l*g,o*c);break;case"ZYZ":i.set(l*g,l*f,o*h,o*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Zn(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function we(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}const pr={DEG2RAD:Pr,RAD2DEG:sr,generateUUID:ri,clamp:ie,euclideanModulo:pc,mapLinear:Lf,inverseLerp:kf,lerp:Dr,damp:If,pingpong:Nf,smoothstep:Of,smootherstep:Uf,randInt:Bf,randFloat:Ff,randFloatSpread:zf,seededRandom:Gf,degToRad:Hf,radToDeg:Vf,isPowerOfTwo:Wf,ceilPowerOfTwo:Xf,floorPowerOfTwo:qf,setQuaternionFromProperEuler:$f,normalize:we,denormalize:Zn};class Tt{constructor(t=0,e=0){Tt.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=ie(this.x,t.x,e.x),this.y=ie(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=ie(this.x,t,e),this.y=ie(this.y,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(ie(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(ie(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Kt{constructor(t,e,n,s,r,a,o,l,c){Kt.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c)}set(t,e,n,s,r,a,o,l,c){const h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],u=n[7],d=n[2],f=n[5],g=n[8],_=s[0],m=s[3],p=s[6],v=s[1],y=s[4],x=s[7],w=s[2],A=s[5],E=s[8];return r[0]=a*_+o*v+l*w,r[3]=a*m+o*y+l*A,r[6]=a*p+o*x+l*E,r[1]=c*_+h*v+u*w,r[4]=c*m+h*y+u*A,r[7]=c*p+h*x+u*E,r[2]=d*_+f*v+g*w,r[5]=d*m+f*y+g*A,r[8]=d*p+f*x+g*E,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-n*r*h+n*o*l+s*r*c-s*a*l}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=h*a-o*c,d=o*l-h*r,f=c*r-a*l,g=e*u+n*d+s*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const _=1/g;return t[0]=u*_,t[1]=(s*c-h*n)*_,t[2]=(o*n-s*a)*_,t[3]=d*_,t[4]=(h*e-s*l)*_,t[5]=(s*r-o*e)*_,t[6]=f*_,t[7]=(n*l-c*e)*_,t[8]=(a*e-n*r)*_,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){const l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(po.makeScale(t,e)),this}rotate(t){return this.premultiply(po.makeRotation(-t)),this}translate(t,e){return this.premultiply(po.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const po=new Kt;function Xu(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function qa(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Yf(){const i=qa("canvas");return i.style.display="block",i}const Wc={};function rs(i){i in Wc||(Wc[i]=!0,console.warn(i))}function Kf(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}function Zf(i){const t=i.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function Jf(i){const t=i.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}const Xc=new Kt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),qc=new Kt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function jf(){const i={enabled:!0,workingColorSpace:ir,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Ae&&(s.r=Ei(s.r),s.g=Ei(s.g),s.b=Ei(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Ae&&(s.r=Ys(s.r),s.g=Ys(s.g),s.b=Ys(s.b))),s},fromWorkingColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},toWorkingColorSpace:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Fi?Wa:this.spaces[s].transfer},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[ir]:{primaries:t,whitePoint:n,transfer:Wa,toXYZ:Xc,fromXYZ:qc,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:fe},outputColorSpaceConfig:{drawingBufferColorSpace:fe}},[fe]:{primaries:t,whitePoint:n,transfer:Ae,toXYZ:Xc,fromXYZ:qc,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:fe}}}),i}const ve=jf();function Ei(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Ys(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}let bs;class Qf{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{bs===void 0&&(bs=qa("canvas")),bs.width=t.width,bs.height=t.height;const n=bs.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=bs}return e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=qa("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Ei(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Ei(e[n]/255)*255):e[n]=Ei(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let tp=0;class mc{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:tp++}),this.uuid=ri(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(mo(s[a].image)):r.push(mo(s[a]))}else r=mo(s);n.url=r}return e||(t.images[this.uuid]=n),n}}function mo(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Qf.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let ep=0;class mn extends ar{constructor(t=mn.DEFAULT_IMAGE,e=mn.DEFAULT_MAPPING,n=us,s=us,r=Mn,a=ds,o=zn,l=Ai,c=mn.DEFAULT_ANISOTROPY,h=Fi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:ep++}),this.uuid=ri(),this.name="",this.source=new mc(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Tt(0,0),this.repeat=new Tt(1,1),this.center=new Tt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Kt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==ku)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case In:t.x=t.x-Math.floor(t.x);break;case us:t.x=t.x<0?0:1;break;case dl:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case In:t.y=t.y-Math.floor(t.y);break;case us:t.y=t.y<0?0:1;break;case dl:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}mn.DEFAULT_IMAGE=null;mn.DEFAULT_MAPPING=ku;mn.DEFAULT_ANISOTROPY=1;class Ce{constructor(t=0,e=0,n=0,s=1){Ce.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r;const l=t.elements,c=l[0],h=l[4],u=l[8],d=l[1],f=l[5],g=l[9],_=l[2],m=l[6],p=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-_)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+_)<.1&&Math.abs(g+m)<.1&&Math.abs(c+f+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const y=(c+1)/2,x=(f+1)/2,w=(p+1)/2,A=(h+d)/4,E=(u+_)/4,P=(g+m)/4;return y>x&&y>w?y<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(y),s=A/n,r=E/n):x>w?x<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(x),n=A/s,r=P/s):w<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(w),n=E/r,s=P/r),this.set(n,s,r,e),this}let v=Math.sqrt((m-g)*(m-g)+(u-_)*(u-_)+(d-h)*(d-h));return Math.abs(v)<.001&&(v=1),this.x=(m-g)/v,this.y=(u-_)/v,this.z=(d-h)/v,this.w=Math.acos((c+f+p-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=ie(this.x,t.x,e.x),this.y=ie(this.y,t.y,e.y),this.z=ie(this.z,t.z,e.z),this.w=ie(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=ie(this.x,t,e),this.y=ie(this.y,t,e),this.z=ie(this.z,t,e),this.w=ie(this.w,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(ie(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class np extends ar{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new Ce(0,0,t,e),this.scissorTest=!1,this.viewport=new Ce(0,0,t,e);const s={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Mn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);const r=new mn(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];const a=n.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;const s=Object.assign({},t.textures[e].image);this.textures[e].source=new mc(s)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Wi extends np{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class qu extends mn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=kn,this.minFilter=kn,this.wrapR=us,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class ip extends mn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=kn,this.minFilter=kn,this.wrapR=us,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class or{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let l=n[s+0],c=n[s+1],h=n[s+2],u=n[s+3];const d=r[a+0],f=r[a+1],g=r[a+2],_=r[a+3];if(o===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u;return}if(o===1){t[e+0]=d,t[e+1]=f,t[e+2]=g,t[e+3]=_;return}if(u!==_||l!==d||c!==f||h!==g){let m=1-o;const p=l*d+c*f+h*g+u*_,v=p>=0?1:-1,y=1-p*p;if(y>Number.EPSILON){const w=Math.sqrt(y),A=Math.atan2(w,p*v);m=Math.sin(m*A)/w,o=Math.sin(o*A)/w}const x=o*v;if(l=l*m+d*x,c=c*m+f*x,h=h*m+g*x,u=u*m+_*x,m===1-o){const w=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=w,c*=w,h*=w,u*=w}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,s,r,a){const o=n[s],l=n[s+1],c=n[s+2],h=n[s+3],u=r[a],d=r[a+1],f=r[a+2],g=r[a+3];return t[e]=o*g+h*u+l*f-c*d,t[e+1]=l*g+h*d+c*u-o*f,t[e+2]=c*g+h*f+o*d-l*u,t[e+3]=h*g-o*u-l*d-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(s/2),u=o(r/2),d=l(n/2),f=l(s/2),g=l(r/2);switch(a){case"XYZ":this._x=d*h*u+c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u-d*f*g;break;case"YXZ":this._x=d*h*u+c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u+d*f*g;break;case"ZXY":this._x=d*h*u-c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u-d*f*g;break;case"ZYX":this._x=d*h*u-c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u+d*f*g;break;case"YZX":this._x=d*h*u+c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u-d*f*g;break;case"XZY":this._x=d*h*u-c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u+d*f*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],u=e[10],d=n+o+u;if(d>0){const f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(a-s)*f}else if(n>o&&n>u){const f=2*Math.sqrt(1+n-o-u);this._w=(h-l)/f,this._x=.25*f,this._y=(s+a)/f,this._z=(r+c)/f}else if(o>u){const f=2*Math.sqrt(1+o-n-u);this._w=(r-c)/f,this._x=(s+a)/f,this._y=.25*f,this._z=(l+h)/f}else{const f=2*Math.sqrt(1+u-n-o);this._w=(a-s)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ie(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-s*o,this._w=a*h-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const n=this._x,s=this._y,r=this._z,a=this._w;let o=a*t._w+n*t._x+s*t._y+r*t._z;if(o<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,o=-o):this.copy(t),o>=1)return this._w=a,this._x=n,this._y=s,this._z=r,this;const l=1-o*o;if(l<=Number.EPSILON){const f=1-e;return this._w=f*a+e*this._w,this._x=f*n+e*this._x,this._y=f*s+e*this._y,this._z=f*r+e*this._z,this.normalize(),this}const c=Math.sqrt(l),h=Math.atan2(c,o),u=Math.sin((1-e)*h)/c,d=Math.sin(e*h)/c;return this._w=a*u+this._w*d,this._x=n*u+this._x*d,this._y=s*u+this._y*d,this._z=r*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class L{constructor(t=0,e=0,n=0){L.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion($c.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion($c.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){const e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*n),h=2*(o*e-r*s),u=2*(r*n-a*e);return this.x=e+l*c+a*u-o*h,this.y=n+l*h+o*c-r*u,this.z=s+l*u+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=ie(this.x,t.x,e.x),this.y=ie(this.y,t.y,e.y),this.z=ie(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=ie(this.x,t,e),this.y=ie(this.y,t,e),this.z=ie(this.z,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(ie(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return go.copy(this).projectOnVector(t),this.sub(go)}reflect(t){return this.sub(go.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(ie(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const go=new L,$c=new or;class ms{constructor(t=new L(1/0,1/0,1/0),e=new L(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Xn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Xn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=Xn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,Xn):Xn.fromBufferAttribute(r,a),Xn.applyMatrix4(t.matrixWorld),this.expandByPoint(Xn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),qr.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),qr.copy(n.boundingBox)),qr.applyMatrix4(t.matrixWorld),this.union(qr)}const s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Xn),Xn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(mr),$r.subVectors(this.max,mr),Ss.subVectors(t.a,mr),Ms.subVectors(t.b,mr),ws.subVectors(t.c,mr),Di.subVectors(Ms,Ss),Li.subVectors(ws,Ms),Zi.subVectors(Ss,ws);let e=[0,-Di.z,Di.y,0,-Li.z,Li.y,0,-Zi.z,Zi.y,Di.z,0,-Di.x,Li.z,0,-Li.x,Zi.z,0,-Zi.x,-Di.y,Di.x,0,-Li.y,Li.x,0,-Zi.y,Zi.x,0];return!_o(e,Ss,Ms,ws,$r)||(e=[1,0,0,0,1,0,0,0,1],!_o(e,Ss,Ms,ws,$r))?!1:(Yr.crossVectors(Di,Li),e=[Yr.x,Yr.y,Yr.z],_o(e,Ss,Ms,ws,$r))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Xn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Xn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(gi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),gi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),gi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),gi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),gi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),gi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),gi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),gi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(gi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}}const gi=[new L,new L,new L,new L,new L,new L,new L,new L],Xn=new L,qr=new ms,Ss=new L,Ms=new L,ws=new L,Di=new L,Li=new L,Zi=new L,mr=new L,$r=new L,Yr=new L,Ji=new L;function _o(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Ji.fromArray(i,r);const o=s.x*Math.abs(Ji.x)+s.y*Math.abs(Ji.y)+s.z*Math.abs(Ji.z),l=t.dot(Ji),c=e.dot(Ji),h=n.dot(Ji);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}const sp=new ms,gr=new L,vo=new L;class gs{constructor(t=new L,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):sp.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;gr.subVectors(t,this.center);const e=gr.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(gr,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(vo.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(gr.copy(t.center).add(vo)),this.expandByPoint(gr.copy(t.center).sub(vo))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}}const _i=new L,yo=new L,Kr=new L,ki=new L,xo=new L,Zr=new L,bo=new L;class to{constructor(t=new L,e=new L(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,_i)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=_i.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(_i.copy(this.origin).addScaledVector(this.direction,e),_i.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){yo.copy(t).add(e).multiplyScalar(.5),Kr.copy(e).sub(t).normalize(),ki.copy(this.origin).sub(yo);const r=t.distanceTo(e)*.5,a=-this.direction.dot(Kr),o=ki.dot(this.direction),l=-ki.dot(Kr),c=ki.lengthSq(),h=Math.abs(1-a*a);let u,d,f,g;if(h>0)if(u=a*l-o,d=a*o-l,g=r*h,u>=0)if(d>=-g)if(d<=g){const _=1/h;u*=_,d*=_,f=u*(u+a*d+2*o)+d*(a*u+d+2*l)+c}else d=r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;else d=-r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;else d<=-g?(u=Math.max(0,-(-a*r+o)),d=u>0?-r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c):d<=g?(u=0,d=Math.min(Math.max(-r,-l),r),f=d*(d+2*l)+c):(u=Math.max(0,-(a*r+o)),d=u>0?r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c);else d=a>0?-r:r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(yo).addScaledVector(Kr,d),f}intersectSphere(t,e){_i.subVectors(t.center,this.origin);const n=_i.dot(this.direction),s=_i.dot(_i)-n*n,r=t.radius*t.radius;if(s>r)return null;const a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,l;const c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(t.min.x-d.x)*c,s=(t.max.x-d.x)*c):(n=(t.max.x-d.x)*c,s=(t.min.x-d.x)*c),h>=0?(r=(t.min.y-d.y)*h,a=(t.max.y-d.y)*h):(r=(t.max.y-d.y)*h,a=(t.min.y-d.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),u>=0?(o=(t.min.z-d.z)*u,l=(t.max.z-d.z)*u):(o=(t.max.z-d.z)*u,l=(t.min.z-d.z)*u),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,_i)!==null}intersectTriangle(t,e,n,s,r){xo.subVectors(e,t),Zr.subVectors(n,t),bo.crossVectors(xo,Zr);let a=this.direction.dot(bo),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;ki.subVectors(this.origin,t);const l=o*this.direction.dot(Zr.crossVectors(ki,Zr));if(l<0)return null;const c=o*this.direction.dot(xo.cross(ki));if(c<0||l+c>a)return null;const h=-o*ki.dot(bo);return h<0?null:this.at(h/a,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class ye{constructor(t,e,n,s,r,a,o,l,c,h,u,d,f,g,_,m){ye.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c,h,u,d,f,g,_,m)}set(t,e,n,s,r,a,o,l,c,h,u,d,f,g,_,m){const p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=s,p[1]=r,p[5]=a,p[9]=o,p[13]=l,p[2]=c,p[6]=h,p[10]=u,p[14]=d,p[3]=f,p[7]=g,p[11]=_,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new ye().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,n=t.elements,s=1/Ts.setFromMatrixColumn(t,0).length(),r=1/Ts.setFromMatrixColumn(t,1).length(),a=1/Ts.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){const d=a*h,f=a*u,g=o*h,_=o*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=f+g*c,e[5]=d-_*c,e[9]=-o*l,e[2]=_-d*c,e[6]=g+f*c,e[10]=a*l}else if(t.order==="YXZ"){const d=l*h,f=l*u,g=c*h,_=c*u;e[0]=d+_*o,e[4]=g*o-f,e[8]=a*c,e[1]=a*u,e[5]=a*h,e[9]=-o,e[2]=f*o-g,e[6]=_+d*o,e[10]=a*l}else if(t.order==="ZXY"){const d=l*h,f=l*u,g=c*h,_=c*u;e[0]=d-_*o,e[4]=-a*u,e[8]=g+f*o,e[1]=f+g*o,e[5]=a*h,e[9]=_-d*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){const d=a*h,f=a*u,g=o*h,_=o*u;e[0]=l*h,e[4]=g*c-f,e[8]=d*c+_,e[1]=l*u,e[5]=_*c+d,e[9]=f*c-g,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){const d=a*l,f=a*c,g=o*l,_=o*c;e[0]=l*h,e[4]=_-d*u,e[8]=g*u+f,e[1]=u,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=f*u+g,e[10]=d-_*u}else if(t.order==="XZY"){const d=a*l,f=a*c,g=o*l,_=o*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=d*u+_,e[5]=a*h,e[9]=f*u-g,e[2]=g*u-f,e[6]=o*h,e[10]=_*u+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(rp,t,ap)}lookAt(t,e,n){const s=this.elements;return An.subVectors(t,e),An.lengthSq()===0&&(An.z=1),An.normalize(),Ii.crossVectors(n,An),Ii.lengthSq()===0&&(Math.abs(n.z)===1?An.x+=1e-4:An.z+=1e-4,An.normalize(),Ii.crossVectors(n,An)),Ii.normalize(),Jr.crossVectors(An,Ii),s[0]=Ii.x,s[4]=Jr.x,s[8]=An.x,s[1]=Ii.y,s[5]=Jr.y,s[9]=An.y,s[2]=Ii.z,s[6]=Jr.z,s[10]=An.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],u=n[5],d=n[9],f=n[13],g=n[2],_=n[6],m=n[10],p=n[14],v=n[3],y=n[7],x=n[11],w=n[15],A=s[0],E=s[4],P=s[8],b=s[12],S=s[1],R=s[5],D=s[9],I=s[13],V=s[2],q=s[6],N=s[10],$=s[14],z=s[3],Q=s[7],J=s[11],ut=s[15];return r[0]=a*A+o*S+l*V+c*z,r[4]=a*E+o*R+l*q+c*Q,r[8]=a*P+o*D+l*N+c*J,r[12]=a*b+o*I+l*$+c*ut,r[1]=h*A+u*S+d*V+f*z,r[5]=h*E+u*R+d*q+f*Q,r[9]=h*P+u*D+d*N+f*J,r[13]=h*b+u*I+d*$+f*ut,r[2]=g*A+_*S+m*V+p*z,r[6]=g*E+_*R+m*q+p*Q,r[10]=g*P+_*D+m*N+p*J,r[14]=g*b+_*I+m*$+p*ut,r[3]=v*A+y*S+x*V+w*z,r[7]=v*E+y*R+x*q+w*Q,r[11]=v*P+y*D+x*N+w*J,r[15]=v*b+y*I+x*$+w*ut,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],u=t[6],d=t[10],f=t[14],g=t[3],_=t[7],m=t[11],p=t[15];return g*(+r*l*u-s*c*u-r*o*d+n*c*d+s*o*f-n*l*f)+_*(+e*l*f-e*c*d+r*a*d-s*a*f+s*c*h-r*l*h)+m*(+e*c*u-e*o*f-r*a*u+n*a*f+r*o*h-n*c*h)+p*(-s*o*h-e*l*u+e*o*d+s*a*u-n*a*d+n*l*h)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=t[9],d=t[10],f=t[11],g=t[12],_=t[13],m=t[14],p=t[15],v=u*m*c-_*d*c+_*l*f-o*m*f-u*l*p+o*d*p,y=g*d*c-h*m*c-g*l*f+a*m*f+h*l*p-a*d*p,x=h*_*c-g*u*c+g*o*f-a*_*f-h*o*p+a*u*p,w=g*u*l-h*_*l-g*o*d+a*_*d+h*o*m-a*u*m,A=e*v+n*y+s*x+r*w;if(A===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const E=1/A;return t[0]=v*E,t[1]=(_*d*r-u*m*r-_*s*f+n*m*f+u*s*p-n*d*p)*E,t[2]=(o*m*r-_*l*r+_*s*c-n*m*c-o*s*p+n*l*p)*E,t[3]=(u*l*r-o*d*r-u*s*c+n*d*c+o*s*f-n*l*f)*E,t[4]=y*E,t[5]=(h*m*r-g*d*r+g*s*f-e*m*f-h*s*p+e*d*p)*E,t[6]=(g*l*r-a*m*r-g*s*c+e*m*c+a*s*p-e*l*p)*E,t[7]=(a*d*r-h*l*r+h*s*c-e*d*c-a*s*f+e*l*f)*E,t[8]=x*E,t[9]=(g*u*r-h*_*r-g*n*f+e*_*f+h*n*p-e*u*p)*E,t[10]=(a*_*r-g*o*r+g*n*c-e*_*c-a*n*p+e*o*p)*E,t[11]=(h*o*r-a*u*r-h*n*c+e*u*c+a*n*f-e*o*f)*E,t[12]=w*E,t[13]=(h*_*s-g*u*s+g*n*d-e*_*d-h*n*m+e*u*m)*E,t[14]=(g*o*s-a*_*s-g*n*l+e*_*l+a*n*m-e*o*m)*E,t[15]=(a*u*s-h*o*s+h*n*l-e*u*l-a*n*d+e*o*d)*E,this}scale(t){const e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,l=t.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+n,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){const s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,h=a+a,u=o+o,d=r*c,f=r*h,g=r*u,_=a*h,m=a*u,p=o*u,v=l*c,y=l*h,x=l*u,w=n.x,A=n.y,E=n.z;return s[0]=(1-(_+p))*w,s[1]=(f+x)*w,s[2]=(g-y)*w,s[3]=0,s[4]=(f-x)*A,s[5]=(1-(d+p))*A,s[6]=(m+v)*A,s[7]=0,s[8]=(g+y)*E,s[9]=(m-v)*E,s[10]=(1-(d+_))*E,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){const s=this.elements;let r=Ts.set(s[0],s[1],s[2]).length();const a=Ts.set(s[4],s[5],s[6]).length(),o=Ts.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],qn.copy(this);const c=1/r,h=1/a,u=1/o;return qn.elements[0]*=c,qn.elements[1]*=c,qn.elements[2]*=c,qn.elements[4]*=h,qn.elements[5]*=h,qn.elements[6]*=h,qn.elements[8]*=u,qn.elements[9]*=u,qn.elements[10]*=u,e.setFromRotationMatrix(qn),n.x=r,n.y=a,n.z=o,this}makePerspective(t,e,n,s,r,a,o=Mi){const l=this.elements,c=2*r/(e-t),h=2*r/(n-s),u=(e+t)/(e-t),d=(n+s)/(n-s);let f,g;if(o===Mi)f=-(a+r)/(a-r),g=-2*a*r/(a-r);else if(o===Xa)f=-a/(a-r),g=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=c,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=h,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=f,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=Mi){const l=this.elements,c=1/(e-t),h=1/(n-s),u=1/(a-r),d=(e+t)*c,f=(n+s)*h;let g,_;if(o===Mi)g=(a+r)*u,_=-2*u;else if(o===Xa)g=r*u,_=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-d,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-f,l[2]=0,l[6]=0,l[10]=_,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}const Ts=new L,qn=new ye,rp=new L(0,0,0),ap=new L(1,1,1),Ii=new L,Jr=new L,An=new L,Yc=new ye,Kc=new or;class ci{constructor(t=0,e=0,n=0,s=ci.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],u=s[2],d=s[6],f=s[10];switch(e){case"XYZ":this._y=Math.asin(ie(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ie(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(ie(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-ie(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(ie(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-ie(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Yc.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Yc,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Kc.setFromEuler(this),this.setFromQuaternion(Kc,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}ci.DEFAULT_ORDER="XYZ";class gc{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let op=0;const Zc=new L,Es=new or,vi=new ye,jr=new L,_r=new L,lp=new L,cp=new or,Jc=new L(1,0,0),jc=new L(0,1,0),Qc=new L(0,0,1),th={type:"added"},hp={type:"removed"},As={type:"childadded",child:null},So={type:"childremoved",child:null};class Ue extends ar{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:op++}),this.uuid=ri(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Ue.DEFAULT_UP.clone();const t=new L,e=new ci,n=new or,s=new L(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ye},normalMatrix:{value:new Kt}}),this.matrix=new ye,this.matrixWorld=new ye,this.matrixAutoUpdate=Ue.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Ue.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new gc,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Es.setFromAxisAngle(t,e),this.quaternion.multiply(Es),this}rotateOnWorldAxis(t,e){return Es.setFromAxisAngle(t,e),this.quaternion.premultiply(Es),this}rotateX(t){return this.rotateOnAxis(Jc,t)}rotateY(t){return this.rotateOnAxis(jc,t)}rotateZ(t){return this.rotateOnAxis(Qc,t)}translateOnAxis(t,e){return Zc.copy(t).applyQuaternion(this.quaternion),this.position.add(Zc.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Jc,t)}translateY(t){return this.translateOnAxis(jc,t)}translateZ(t){return this.translateOnAxis(Qc,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(vi.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?jr.copy(t):jr.set(t,e,n);const s=this.parent;this.updateWorldMatrix(!0,!1),_r.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?vi.lookAt(_r,jr,this.up):vi.lookAt(jr,_r,this.up),this.quaternion.setFromRotationMatrix(vi),s&&(vi.extractRotation(s.matrixWorld),Es.setFromRotationMatrix(vi),this.quaternion.premultiply(Es.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(th),As.child=t,this.dispatchEvent(As),As.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(hp),So.child=t,this.dispatchEvent(So),So.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),vi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),vi.multiply(t.parent.matrixWorld)),t.applyMatrix4(vi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(th),As.child=t,this.dispatchEvent(As),As.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){const a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(_r,t,lp),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(_r,cp,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){const n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){const u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){const l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){const o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),u=a(t.shapes),d=a(t.skeletons),f=a(t.animations),g=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),g.length>0&&(n.nodes=g)}return n.object=s,n;function a(o){const l=[];for(const c in o){const h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const s=t.children[n];this.add(s.clone())}return this}}Ue.DEFAULT_UP=new L(0,1,0);Ue.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ue.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const $n=new L,yi=new L,Mo=new L,xi=new L,Cs=new L,Rs=new L,eh=new L,wo=new L,To=new L,Eo=new L,Ao=new Ce,Co=new Ce,Ro=new Ce;class Fn{constructor(t=new L,e=new L,n=new L){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),$n.subVectors(t,e),s.cross($n);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){$n.subVectors(s,e),yi.subVectors(n,e),Mo.subVectors(t,e);const a=$n.dot($n),o=$n.dot(yi),l=$n.dot(Mo),c=yi.dot(yi),h=yi.dot(Mo),u=a*c-o*o;if(u===0)return r.set(0,0,0),null;const d=1/u,f=(c*l-o*h)*d,g=(a*h-o*l)*d;return r.set(1-f-g,g,f)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,xi)===null?!1:xi.x>=0&&xi.y>=0&&xi.x+xi.y<=1}static getInterpolation(t,e,n,s,r,a,o,l){return this.getBarycoord(t,e,n,s,xi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,xi.x),l.addScaledVector(a,xi.y),l.addScaledVector(o,xi.z),l)}static getInterpolatedAttribute(t,e,n,s,r,a){return Ao.setScalar(0),Co.setScalar(0),Ro.setScalar(0),Ao.fromBufferAttribute(t,e),Co.fromBufferAttribute(t,n),Ro.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(Ao,r.x),a.addScaledVector(Co,r.y),a.addScaledVector(Ro,r.z),a}static isFrontFacing(t,e,n,s){return $n.subVectors(n,e),yi.subVectors(t,e),$n.cross(yi).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return $n.subVectors(this.c,this.b),yi.subVectors(this.a,this.b),$n.cross(yi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return Fn.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return Fn.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return Fn.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return Fn.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return Fn.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,s=this.b,r=this.c;let a,o;Cs.subVectors(s,n),Rs.subVectors(r,n),wo.subVectors(t,n);const l=Cs.dot(wo),c=Rs.dot(wo);if(l<=0&&c<=0)return e.copy(n);To.subVectors(t,s);const h=Cs.dot(To),u=Rs.dot(To);if(h>=0&&u<=h)return e.copy(s);const d=l*u-h*c;if(d<=0&&l>=0&&h<=0)return a=l/(l-h),e.copy(n).addScaledVector(Cs,a);Eo.subVectors(t,r);const f=Cs.dot(Eo),g=Rs.dot(Eo);if(g>=0&&f<=g)return e.copy(r);const _=f*c-l*g;if(_<=0&&c>=0&&g<=0)return o=c/(c-g),e.copy(n).addScaledVector(Rs,o);const m=h*g-f*u;if(m<=0&&u-h>=0&&f-g>=0)return eh.subVectors(r,s),o=(u-h)/(u-h+(f-g)),e.copy(s).addScaledVector(eh,o);const p=1/(m+_+d);return a=_*p,o=d*p,e.copy(n).addScaledVector(Cs,a).addScaledVector(Rs,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const $u={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ni={h:0,s:0,l:0},Qr={h:0,s:0,l:0};function Po(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}class bt{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=fe){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ve.toWorkingColorSpace(this,e),this}setRGB(t,e,n,s=ve.workingColorSpace){return this.r=t,this.g=e,this.b=n,ve.toWorkingColorSpace(this,s),this}setHSL(t,e,n,s=ve.workingColorSpace){if(t=pc(t,1),e=ie(e,0,1),n=ie(n,0,1),e===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=Po(a,r,t+1/3),this.g=Po(a,r,t),this.b=Po(a,r,t-1/3)}return ve.toWorkingColorSpace(this,s),this}setStyle(t,e=fe){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r;const a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){const r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=fe){const n=$u[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Ei(t.r),this.g=Ei(t.g),this.b=Ei(t.b),this}copyLinearToSRGB(t){return this.r=Ys(t.r),this.g=Ys(t.g),this.b=Ys(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=fe){return ve.fromWorkingColorSpace(pn.copy(this),t),Math.round(ie(pn.r*255,0,255))*65536+Math.round(ie(pn.g*255,0,255))*256+Math.round(ie(pn.b*255,0,255))}getHexString(t=fe){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ve.workingColorSpace){ve.fromWorkingColorSpace(pn.copy(this),e);const n=pn.r,s=pn.g,r=pn.b,a=Math.max(n,s,r),o=Math.min(n,s,r);let l,c;const h=(o+a)/2;if(o===a)l=0,c=0;else{const u=a-o;switch(c=h<=.5?u/(a+o):u/(2-a-o),a){case n:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-n)/u+2;break;case r:l=(n-s)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=ve.workingColorSpace){return ve.fromWorkingColorSpace(pn.copy(this),e),t.r=pn.r,t.g=pn.g,t.b=pn.b,t}getStyle(t=fe){ve.fromWorkingColorSpace(pn.copy(this),t);const e=pn.r,n=pn.g,s=pn.b;return t!==fe?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Ni),this.setHSL(Ni.h+t,Ni.s+e,Ni.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Ni),t.getHSL(Qr);const n=Dr(Ni.h,Qr.h,e),s=Dr(Ni.s,Qr.s,e),r=Dr(Ni.l,Qr.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const pn=new bt;bt.NAMES=$u;let up=0;class Xi extends ar{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:up++}),this.uuid=ri(),this.name="",this.type="Material",this.blending=qs,this.side=Vi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=el,this.blendDst=nl,this.blendEquation=cs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new bt(0,0,0),this.blendAlpha=0,this.depthFunc=js,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Gc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=xs,this.stencilZFail=xs,this.stencilZPass=xs,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==qs&&(n.blending=this.blending),this.side!==Vi&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==el&&(n.blendSrc=this.blendSrc),this.blendDst!==nl&&(n.blendDst=this.blendDst),this.blendEquation!==cs&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==js&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Gc&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==xs&&(n.stencilFail=this.stencilFail),this.stencilZFail!==xs&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==xs&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){const a=[];for(const o in r){const l=r[o];delete l.metadata,a.push(l)}return a}if(e){const r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class ti extends Xi{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new bt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ci,this.combine=Du,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const Xe=new L,ta=new Tt;let dp=0;class wn{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:dp++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Fl,this.updateRanges=[],this.gpuType=ii,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)ta.fromBufferAttribute(this,e),ta.applyMatrix3(t),this.setXY(e,ta.x,ta.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Xe.fromBufferAttribute(this,e),Xe.applyMatrix3(t),this.setXYZ(e,Xe.x,Xe.y,Xe.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Xe.fromBufferAttribute(this,e),Xe.applyMatrix4(t),this.setXYZ(e,Xe.x,Xe.y,Xe.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Xe.fromBufferAttribute(this,e),Xe.applyNormalMatrix(t),this.setXYZ(e,Xe.x,Xe.y,Xe.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Xe.fromBufferAttribute(this,e),Xe.transformDirection(t),this.setXYZ(e,Xe.x,Xe.y,Xe.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=Zn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=we(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Zn(e,this.array)),e}setX(t,e){return this.normalized&&(e=we(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Zn(e,this.array)),e}setY(t,e){return this.normalized&&(e=we(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Zn(e,this.array)),e}setZ(t,e){return this.normalized&&(e=we(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Zn(e,this.array)),e}setW(t,e){return this.normalized&&(e=we(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=we(e,this.array),n=we(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=we(e,this.array),n=we(n,this.array),s=we(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=we(e,this.array),n=we(n,this.array),s=we(s,this.array),r=we(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Fl&&(t.usage=this.usage),t}}class Yu extends wn{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class Ku extends wn{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class Pe extends wn{constructor(t,e,n){super(new Float32Array(t),e,n)}}let fp=0;const On=new ye,Do=new Ue,Ps=new L,Cn=new ms,vr=new ms,sn=new L;class an extends ar{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:fp++}),this.uuid=ri(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Xu(t)?Ku:Yu)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new Kt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return On.makeRotationFromQuaternion(t),this.applyMatrix4(On),this}rotateX(t){return On.makeRotationX(t),this.applyMatrix4(On),this}rotateY(t){return On.makeRotationY(t),this.applyMatrix4(On),this}rotateZ(t){return On.makeRotationZ(t),this.applyMatrix4(On),this}translate(t,e,n){return On.makeTranslation(t,e,n),this.applyMatrix4(On),this}scale(t,e,n){return On.makeScale(t,e,n),this.applyMatrix4(On),this}lookAt(t){return Do.lookAt(t),Do.updateMatrix(),this.applyMatrix4(Do.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ps).negate(),this.translate(Ps.x,Ps.y,Ps.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const n=[];for(let s=0,r=t.length;s<r;s++){const a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Pe(n,3))}else{const n=Math.min(t.length,e.count);for(let s=0;s<n;s++){const r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ms);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new L(-1/0,-1/0,-1/0),new L(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){const r=e[n];Cn.setFromBufferAttribute(r),this.morphTargetsRelative?(sn.addVectors(this.boundingBox.min,Cn.min),this.boundingBox.expandByPoint(sn),sn.addVectors(this.boundingBox.max,Cn.max),this.boundingBox.expandByPoint(sn)):(this.boundingBox.expandByPoint(Cn.min),this.boundingBox.expandByPoint(Cn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new gs);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new L,1/0);return}if(t){const n=this.boundingSphere.center;if(Cn.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){const o=e[r];vr.setFromBufferAttribute(o),this.morphTargetsRelative?(sn.addVectors(Cn.min,vr.min),Cn.expandByPoint(sn),sn.addVectors(Cn.max,vr.max),Cn.expandByPoint(sn)):(Cn.expandByPoint(vr.min),Cn.expandByPoint(vr.max))}Cn.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)sn.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(sn));if(e)for(let r=0,a=e.length;r<a;r++){const o=e[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)sn.fromBufferAttribute(o,c),l&&(Ps.fromBufferAttribute(t,c),sn.add(Ps)),s=Math.max(s,n.distanceToSquared(sn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new wn(new Float32Array(4*n.count),4));const a=this.getAttribute("tangent"),o=[],l=[];for(let P=0;P<n.count;P++)o[P]=new L,l[P]=new L;const c=new L,h=new L,u=new L,d=new Tt,f=new Tt,g=new Tt,_=new L,m=new L;function p(P,b,S){c.fromBufferAttribute(n,P),h.fromBufferAttribute(n,b),u.fromBufferAttribute(n,S),d.fromBufferAttribute(r,P),f.fromBufferAttribute(r,b),g.fromBufferAttribute(r,S),h.sub(c),u.sub(c),f.sub(d),g.sub(d);const R=1/(f.x*g.y-g.x*f.y);isFinite(R)&&(_.copy(h).multiplyScalar(g.y).addScaledVector(u,-f.y).multiplyScalar(R),m.copy(u).multiplyScalar(f.x).addScaledVector(h,-g.x).multiplyScalar(R),o[P].add(_),o[b].add(_),o[S].add(_),l[P].add(m),l[b].add(m),l[S].add(m))}let v=this.groups;v.length===0&&(v=[{start:0,count:t.count}]);for(let P=0,b=v.length;P<b;++P){const S=v[P],R=S.start,D=S.count;for(let I=R,V=R+D;I<V;I+=3)p(t.getX(I+0),t.getX(I+1),t.getX(I+2))}const y=new L,x=new L,w=new L,A=new L;function E(P){w.fromBufferAttribute(s,P),A.copy(w);const b=o[P];y.copy(b),y.sub(w.multiplyScalar(w.dot(b))).normalize(),x.crossVectors(A,b);const R=x.dot(l[P])<0?-1:1;a.setXYZW(P,y.x,y.y,y.z,R)}for(let P=0,b=v.length;P<b;++P){const S=v[P],R=S.start,D=S.count;for(let I=R,V=R+D;I<V;I+=3)E(t.getX(I+0)),E(t.getX(I+1)),E(t.getX(I+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new wn(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);const s=new L,r=new L,a=new L,o=new L,l=new L,c=new L,h=new L,u=new L;if(t)for(let d=0,f=t.count;d<f;d+=3){const g=t.getX(d+0),_=t.getX(d+1),m=t.getX(d+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,_),a.fromBufferAttribute(e,m),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),o.fromBufferAttribute(n,g),l.fromBufferAttribute(n,_),c.fromBufferAttribute(n,m),o.add(h),l.add(h),c.add(h),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(_,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let d=0,f=e.count;d<f;d+=3)s.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),a.fromBufferAttribute(e,d+2),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)sn.fromBufferAttribute(t,e),sn.normalize(),t.setXYZ(e,sn.x,sn.y,sn.z)}toNonIndexed(){function t(o,l){const c=o.array,h=o.itemSize,u=o.normalized,d=new c.constructor(l.length*h);let f=0,g=0;for(let _=0,m=l.length;_<m;_++){o.isInterleavedBufferAttribute?f=l[_]*o.data.stride+o.offset:f=l[_]*h;for(let p=0;p<h;p++)d[g++]=c[f++]}return new wn(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new an,n=this.index.array,s=this.attributes;for(const o in s){const l=s[o],c=t(l,n);e.setAttribute(o,c)}const r=this.morphAttributes;for(const o in r){const l=[],c=r[o];for(let h=0,u=c.length;h<u;h++){const d=c[h],f=t(d,n);l.push(f)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,l=a.length;o<l;o++){const c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){const t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const l in n){const c=n[l];t.data.attributes[l]=c.toJSON(t.data)}const s={};let r=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){const f=c[u];h.push(f.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(t.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone(e));const s=t.attributes;for(const c in s){const h=s[c];this.setAttribute(c,h.clone(e))}const r=t.morphAttributes;for(const c in r){const h=[],u=r[c];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;const a=t.groups;for(let c=0,h=a.length;c<h;c++){const u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}const o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());const l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const nh=new ye,ji=new to,ea=new gs,ih=new L,na=new L,ia=new L,sa=new L,Lo=new L,ra=new L,sh=new L,aa=new L;class nt extends Ue{constructor(t=new an,e=new ti){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){const n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(s,t);const o=this.morphTargetInfluences;if(r&&o){ra.set(0,0,0);for(let l=0,c=r.length;l<c;l++){const h=o[l],u=r[l];h!==0&&(Lo.fromBufferAttribute(u,t),a?ra.addScaledVector(Lo,h):ra.addScaledVector(Lo.sub(e),h))}e.add(ra)}return e}raycast(t,e){const n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ea.copy(n.boundingSphere),ea.applyMatrix4(r),ji.copy(t.ray).recast(t.near),!(ea.containsPoint(ji.origin)===!1&&(ji.intersectSphere(ea,ih)===null||ji.origin.distanceToSquared(ih)>(t.far-t.near)**2))&&(nh.copy(r).invert(),ji.copy(t.ray).applyMatrix4(nh),!(n.boundingBox!==null&&ji.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,ji)))}_computeIntersections(t,e,n){let s;const r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,_=d.length;g<_;g++){const m=d[g],p=a[m.materialIndex],v=Math.max(m.start,f.start),y=Math.min(o.count,Math.min(m.start+m.count,f.start+f.count));for(let x=v,w=y;x<w;x+=3){const A=o.getX(x),E=o.getX(x+1),P=o.getX(x+2);s=oa(this,p,t,n,c,h,u,A,E,P),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{const g=Math.max(0,f.start),_=Math.min(o.count,f.start+f.count);for(let m=g,p=_;m<p;m+=3){const v=o.getX(m),y=o.getX(m+1),x=o.getX(m+2);s=oa(this,a,t,n,c,h,u,v,y,x),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,_=d.length;g<_;g++){const m=d[g],p=a[m.materialIndex],v=Math.max(m.start,f.start),y=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let x=v,w=y;x<w;x+=3){const A=x,E=x+1,P=x+2;s=oa(this,p,t,n,c,h,u,A,E,P),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{const g=Math.max(0,f.start),_=Math.min(l.count,f.start+f.count);for(let m=g,p=_;m<p;m+=3){const v=m,y=m+1,x=m+2;s=oa(this,a,t,n,c,h,u,v,y,x),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}}function pp(i,t,e,n,s,r,a,o){let l;if(t.side===yn?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,t.side===Vi,o),l===null)return null;aa.copy(o),aa.applyMatrix4(i.matrixWorld);const c=e.ray.origin.distanceTo(aa);return c<e.near||c>e.far?null:{distance:c,point:aa.clone(),object:i}}function oa(i,t,e,n,s,r,a,o,l,c){i.getVertexPosition(o,na),i.getVertexPosition(l,ia),i.getVertexPosition(c,sa);const h=pp(i,t,e,n,na,ia,sa,sh);if(h){const u=new L;Fn.getBarycoord(sh,na,ia,sa,u),s&&(h.uv=Fn.getInterpolatedAttribute(s,o,l,c,u,new Tt)),r&&(h.uv1=Fn.getInterpolatedAttribute(r,o,l,c,u,new Tt)),a&&(h.normal=Fn.getInterpolatedAttribute(a,o,l,c,u,new L),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));const d={a:o,b:l,c,normal:new L,materialIndex:0};Fn.getNormal(na,ia,sa,d.normal),h.face=d,h.barycoord=u}return h}class wt extends an{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};const o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);const l=[],c=[],h=[],u=[];let d=0,f=0;g("z","y","x",-1,-1,n,e,t,a,r,0),g("z","y","x",1,-1,n,e,-t,a,r,1),g("x","z","y",1,1,t,n,e,s,a,2),g("x","z","y",1,-1,t,n,-e,s,a,3),g("x","y","z",1,-1,t,e,n,s,r,4),g("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new Pe(c,3)),this.setAttribute("normal",new Pe(h,3)),this.setAttribute("uv",new Pe(u,2));function g(_,m,p,v,y,x,w,A,E,P,b){const S=x/E,R=w/P,D=x/2,I=w/2,V=A/2,q=E+1,N=P+1;let $=0,z=0;const Q=new L;for(let J=0;J<N;J++){const ut=J*R-I;for(let xt=0;xt<q;xt++){const te=xt*S-D;Q[_]=te*v,Q[m]=ut*y,Q[p]=V,c.push(Q.x,Q.y,Q.z),Q[_]=0,Q[m]=0,Q[p]=A>0?1:-1,h.push(Q.x,Q.y,Q.z),u.push(xt/E),u.push(1-J/P),$+=1}}for(let J=0;J<P;J++)for(let ut=0;ut<E;ut++){const xt=d+ut+q*J,te=d+ut+q*(J+1),tt=d+(ut+1)+q*(J+1),et=d+(ut+1)+q*J;l.push(xt,te,et),l.push(te,tt,et),z+=6}o.addGroup(f,z,b),f+=z,d+=$}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new wt(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function rr(i){const t={};for(const e in i){t[e]={};for(const n in i[e]){const s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function _n(i){const t={};for(let e=0;e<i.length;e++){const n=rr(i[e]);for(const s in n)t[s]=n[s]}return t}function mp(i){const t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Zu(i){const t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ve.workingColorSpace}const gp={clone:rr,merge:_n};var _p=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,vp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Ci extends Xi{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=_p,this.fragmentShader=vp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=rr(t.uniforms),this.uniformsGroups=mp(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const s in this.uniforms){const a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}}class Ju extends Ue{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ye,this.projectionMatrix=new ye,this.projectionMatrixInverse=new ye,this.coordinateSystem=Mi}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Oi=new L,rh=new Tt,ah=new Tt;class vn extends Ju{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=sr*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(Pr*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return sr*2*Math.atan(Math.tan(Pr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Oi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Oi.x,Oi.y).multiplyScalar(-t/Oi.z),Oi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Oi.x,Oi.y).multiplyScalar(-t/Oi.z)}getViewSize(t,e){return this.getViewBounds(t,rh,ah),e.subVectors(ah,rh)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(Pr*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s;const a=this.view;if(this.view!==null&&this.view.enabled){const l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}const o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const Ds=-90,Ls=1;class yp extends Ue{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new vn(Ds,Ls,t,e);s.layers=this.layers,this.add(s);const r=new vn(Ds,Ls,t,e);r.layers=this.layers,this.add(r);const a=new vn(Ds,Ls,t,e);a.layers=this.layers,this.add(a);const o=new vn(Ds,Ls,t,e);o.layers=this.layers,this.add(o);const l=new vn(Ds,Ls,t,e);l.layers=this.layers,this.add(l);const c=new vn(Ds,Ls,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,l]=e;for(const c of e)this.remove(c);if(t===Mi)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Xa)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[r,a,o,l,c,h]=this.children,u=t.getRenderTarget(),d=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;const _=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,a),t.setRenderTarget(n,2,s),t.render(e,o),t.setRenderTarget(n,3,s),t.render(e,l),t.setRenderTarget(n,4,s),t.render(e,c),n.texture.generateMipmaps=_,t.setRenderTarget(n,5,s),t.render(e,h),t.setRenderTarget(u,d,f),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}}class ju extends mn{constructor(t,e,n,s,r,a,o,l,c,h){t=t!==void 0?t:[],e=e!==void 0?e:Qs,super(t,e,n,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class xp extends Wi{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new ju(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:Mn}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new wt(5,5,5),r=new Ci({name:"CubemapFromEquirect",uniforms:rr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:yn,blending:zi});r.uniforms.tEquirect.value=e;const a=new nt(s,r),o=e.minFilter;return e.minFilter===ds&&(e.minFilter=Mn),new yp(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e,n,s){const r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}}class Te extends Ue{constructor(){super(),this.isGroup=!0,this.type="Group"}}const bp={type:"move"};class ko{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Te,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Te,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new L,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new L),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Te,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new L,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new L),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null;const o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(const _ of t.hand.values()){const m=e.getJointPose(_,n),p=this._getHandJoint(c,_);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}const h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,g=.005;c.inputState.pinching&&d>f+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&d<=f-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(bp)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new Te;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}class _c{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new bt(t),this.density=e}clone(){return new _c(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class Sp extends Ue{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ci,this.environmentIntensity=1,this.environmentRotation=new ci,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class Mp{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Fl,this.updateRanges=[],this.version=0,this.uuid=ri()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ri()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ri()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const gn=new L;class $a{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)gn.fromBufferAttribute(this,e),gn.applyMatrix4(t),this.setXYZ(e,gn.x,gn.y,gn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)gn.fromBufferAttribute(this,e),gn.applyNormalMatrix(t),this.setXYZ(e,gn.x,gn.y,gn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)gn.fromBufferAttribute(this,e),gn.transformDirection(t),this.setXYZ(e,gn.x,gn.y,gn.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=Zn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=we(n,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=we(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=we(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=we(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=we(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=Zn(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=Zn(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=Zn(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=Zn(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=we(e,this.array),n=we(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=we(e,this.array),n=we(n,this.array),s=we(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=we(e,this.array),n=we(n,this.array),s=we(s,this.array),r=we(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new wn(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new $a(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class Qu extends Xi{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new bt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}let ks;const yr=new L,Is=new L,Ns=new L,Os=new Tt,xr=new Tt,td=new ye,la=new L,br=new L,ca=new L,oh=new Tt,Io=new Tt,lh=new Tt;class wp extends Ue{constructor(t=new Qu){if(super(),this.isSprite=!0,this.type="Sprite",ks===void 0){ks=new an;const e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Mp(e,5);ks.setIndex([0,1,2,0,2,3]),ks.setAttribute("position",new $a(n,3,0,!1)),ks.setAttribute("uv",new $a(n,2,3,!1))}this.geometry=ks,this.material=t,this.center=new Tt(.5,.5)}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Is.setFromMatrixScale(this.matrixWorld),td.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Ns.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Is.multiplyScalar(-Ns.z);const n=this.material.rotation;let s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));const a=this.center;ha(la.set(-.5,-.5,0),Ns,a,Is,s,r),ha(br.set(.5,-.5,0),Ns,a,Is,s,r),ha(ca.set(.5,.5,0),Ns,a,Is,s,r),oh.set(0,0),Io.set(1,0),lh.set(1,1);let o=t.ray.intersectTriangle(la,br,ca,!1,yr);if(o===null&&(ha(br.set(-.5,.5,0),Ns,a,Is,s,r),Io.set(0,1),o=t.ray.intersectTriangle(la,ca,br,!1,yr),o===null))return;const l=t.ray.origin.distanceTo(yr);l<t.near||l>t.far||e.push({distance:l,point:yr.clone(),uv:Fn.getInterpolation(yr,la,br,ca,oh,Io,lh,new Tt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}}function ha(i,t,e,n,s,r){Os.subVectors(i,e).addScalar(.5).multiply(n),s!==void 0?(xr.x=r*Os.x-s*Os.y,xr.y=s*Os.x+r*Os.y):xr.copy(Os),i.copy(t),i.x+=xr.x,i.y+=xr.y,i.applyMatrix4(td)}class Tp extends mn{constructor(t=null,e=1,n=1,s,r,a,o,l,c=kn,h=kn,u,d){super(null,a,o,l,c,h,s,r,u,d),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class ch extends wn{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const Us=new ye,hh=new ye,ua=[],uh=new ms,Ep=new ye,Sr=new nt,Mr=new gs;class da extends nt{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new ch(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Ep)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new ms),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Us),uh.copy(t.boundingBox).applyMatrix4(Us),this.boundingBox.union(uh)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new gs),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Us),Mr.copy(t.boundingSphere).applyMatrix4(Us),this.boundingSphere.union(Mr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=t*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(t,e){const n=this.matrixWorld,s=this.count;if(Sr.geometry=this.geometry,Sr.material=this.material,Sr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Mr.copy(this.boundingSphere),Mr.applyMatrix4(n),t.ray.intersectsSphere(Mr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Us),hh.multiplyMatrices(n,Us),Sr.matrixWorld=hh,Sr.raycast(t,ua);for(let a=0,o=ua.length;a<o;a++){const l=ua[a];l.instanceId=r,l.object=this,e.push(l)}ua.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new ch(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){const n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Tp(new Float32Array(s*this.count),s,this.count,hc,ii));const r=this.morphTexture.source.data.data;let a=0;for(let c=0;c<n.length;c++)a+=n[c];const o=this.geometry.morphTargetsRelative?1:1-a,l=s*t;r[l]=o,r.set(n,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const No=new L,Ap=new L,Cp=new Kt;class as{constructor(t=new L(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const s=No.subVectors(n,e).cross(Ap.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const n=t.delta(No),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||Cp.getNormalMatrix(t),s=this.coplanarPoint(No).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Qi=new gs,fa=new L;class vc{constructor(t=new as,e=new as,n=new as,s=new as,r=new as,a=new as){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){const o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Mi){const n=this.planes,s=t.elements,r=s[0],a=s[1],o=s[2],l=s[3],c=s[4],h=s[5],u=s[6],d=s[7],f=s[8],g=s[9],_=s[10],m=s[11],p=s[12],v=s[13],y=s[14],x=s[15];if(n[0].setComponents(l-r,d-c,m-f,x-p).normalize(),n[1].setComponents(l+r,d+c,m+f,x+p).normalize(),n[2].setComponents(l+a,d+h,m+g,x+v).normalize(),n[3].setComponents(l-a,d-h,m-g,x-v).normalize(),n[4].setComponents(l-o,d-u,m-_,x-y).normalize(),e===Mi)n[5].setComponents(l+o,d+u,m+_,x+y).normalize();else if(e===Xa)n[5].setComponents(o,u,_,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Qi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Qi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Qi)}intersectsSprite(t){return Qi.center.set(0,0,0),Qi.radius=.7071067811865476,Qi.applyMatrix4(t.matrixWorld),this.intersectsSphere(Qi)}intersectsSphere(t){const e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const s=e[n];if(fa.x=s.normal.x>0?t.max.x:t.min.x,fa.y=s.normal.y>0?t.max.y:t.min.y,fa.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(fa)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class ed extends Xi{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new bt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}}const Ya=new L,Ka=new L,dh=new ye,wr=new to,pa=new gs,Oo=new L,fh=new L;class Rp extends Ue{constructor(t=new an,e=new ed){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[0];for(let s=1,r=e.count;s<r;s++)Ya.fromBufferAttribute(e,s-1),Ka.fromBufferAttribute(e,s),n[s]=n[s-1],n[s]+=Ya.distanceTo(Ka);t.setAttribute("lineDistance",new Pe(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){const n=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),pa.copy(n.boundingSphere),pa.applyMatrix4(s),pa.radius+=r,t.ray.intersectsSphere(pa)===!1)return;dh.copy(s).invert(),wr.copy(t.ray).applyMatrix4(dh);const o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=this.isLineSegments?2:1,h=n.index,d=n.attributes.position;if(h!==null){const f=Math.max(0,a.start),g=Math.min(h.count,a.start+a.count);for(let _=f,m=g-1;_<m;_+=c){const p=h.getX(_),v=h.getX(_+1),y=ma(this,t,wr,l,p,v,_);y&&e.push(y)}if(this.isLineLoop){const _=h.getX(g-1),m=h.getX(f),p=ma(this,t,wr,l,_,m,g-1);p&&e.push(p)}}else{const f=Math.max(0,a.start),g=Math.min(d.count,a.start+a.count);for(let _=f,m=g-1;_<m;_+=c){const p=ma(this,t,wr,l,_,_+1,_);p&&e.push(p)}if(this.isLineLoop){const _=ma(this,t,wr,l,g-1,f,g-1);_&&e.push(_)}}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}}function ma(i,t,e,n,s,r,a){const o=i.geometry.attributes.position;if(Ya.fromBufferAttribute(o,s),Ka.fromBufferAttribute(o,r),e.distanceSqToSegment(Ya,Ka,Oo,fh)>n)return;Oo.applyMatrix4(i.matrixWorld);const c=t.ray.origin.distanceTo(Oo);if(!(c<t.near||c>t.far))return{distance:c,point:fh.clone().applyMatrix4(i.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:i}}const ph=new L,mh=new L;class Pp extends Rp{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[];for(let s=0,r=e.count;s<r;s+=2)ph.fromBufferAttribute(e,s),mh.fromBufferAttribute(e,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+ph.distanceTo(mh);t.setAttribute("lineDistance",new Pe(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class nd extends Xi{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new bt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const gh=new ye,zl=new to,ga=new gs,_a=new L;class Dp extends Ue{constructor(t=new an,e=new nd){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){const n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ga.copy(n.boundingSphere),ga.applyMatrix4(s),ga.radius+=r,t.ray.intersectsSphere(ga)===!1)return;gh.copy(s).invert(),zl.copy(t.ray).applyMatrix4(gh);const o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=n.index,u=n.attributes.position;if(c!==null){const d=Math.max(0,a.start),f=Math.min(c.count,a.start+a.count);for(let g=d,_=f;g<_;g++){const m=c.getX(g);_a.fromBufferAttribute(u,m),_h(_a,m,l,s,t,e,this)}}else{const d=Math.max(0,a.start),f=Math.min(u.count,a.start+a.count);for(let g=d,_=f;g<_;g++)_a.fromBufferAttribute(u,g),_h(_a,g,l,s,t,e,this)}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}}function _h(i,t,e,n,s,r,a){const o=zl.distanceSqToPoint(i);if(o<e){const l=new L;zl.closestPointToPoint(i,l),l.applyMatrix4(n);const c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}class Ge extends mn{constructor(t,e,n,s,r,a,o,l,c){super(t,e,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class id extends mn{constructor(t,e,n,s,r,a,o,l,c,h=$s){if(h!==$s&&h!==nr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===$s&&(n=fs),n===void 0&&h===nr&&(n=er),super(null,s,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=o!==void 0?o:kn,this.minFilter=l!==void 0?l:kn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new mc(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}class ui{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(t,e){const n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let n,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){const n=this.getLengths();let s=0;const r=n.length;let a;e?a=e:a=t*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=n[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===a)return s/(r-1);const h=n[s],d=n[s+1]-h,f=(a-h)/d;return(s+f)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);const a=this.getPoint(s),o=this.getPoint(r),l=e||(a.isVector2?new Tt:new L);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){const n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){const n=new L,s=[],r=[],a=[],o=new L,l=new ye;for(let f=0;f<=t;f++){const g=f/t;s[f]=this.getTangentAt(g,new L)}r[0]=new L,a[0]=new L;let c=Number.MAX_VALUE;const h=Math.abs(s[0].x),u=Math.abs(s[0].y),d=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let f=1;f<=t;f++){if(r[f]=r[f-1].clone(),a[f]=a[f-1].clone(),o.crossVectors(s[f-1],s[f]),o.length()>Number.EPSILON){o.normalize();const g=Math.acos(ie(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(o,g))}a[f].crossVectors(s[f],r[f])}if(e===!0){let f=Math.acos(ie(r[0].dot(r[t]),-1,1));f/=t,s[0].dot(o.crossVectors(r[0],r[t]))>0&&(f=-f);for(let g=1;g<=t;g++)r[g].applyMatrix4(l.makeRotationAxis(s[g],f*g)),a[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}class yc extends ui{constructor(t=0,e=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(t,e=new Tt){const n=e,s=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);const o=this.aStartAngle+t*r;let l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){const h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=l-this.aX,f=c-this.aY;l=d*h-f*u+this.aX,c=d*u+f*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class Lp extends yc{constructor(t,e,n,s,r,a){super(t,e,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}}function xc(){let i=0,t=0,e=0,n=0;function s(r,a,o,l){i=r,t=o,e=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,u){let d=(a-r)/c-(o-r)/(c+h)+(o-a)/h,f=(o-a)/h-(l-a)/(h+u)+(l-o)/u;d*=h,f*=h,s(a,o,d,f)},calc:function(r){const a=r*r,o=a*r;return i+t*r+e*a+n*o}}}const va=new L,Uo=new xc,Bo=new xc,Fo=new xc;class kp extends ui{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new L){const n=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t;let o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=s[(o-1)%r]:(va.subVectors(s[0],s[1]).add(s[0]),c=va);const u=s[o%r],d=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(va.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=va),this.curveType==="centripetal"||this.curveType==="chordal"){const f=this.curveType==="chordal"?.5:.25;let g=Math.pow(c.distanceToSquared(u),f),_=Math.pow(u.distanceToSquared(d),f),m=Math.pow(d.distanceToSquared(h),f);_<1e-4&&(_=1),g<1e-4&&(g=_),m<1e-4&&(m=_),Uo.initNonuniformCatmullRom(c.x,u.x,d.x,h.x,g,_,m),Bo.initNonuniformCatmullRom(c.y,u.y,d.y,h.y,g,_,m),Fo.initNonuniformCatmullRom(c.z,u.z,d.z,h.z,g,_,m)}else this.curveType==="catmullrom"&&(Uo.initCatmullRom(c.x,u.x,d.x,h.x,this.tension),Bo.initCatmullRom(c.y,u.y,d.y,h.y,this.tension),Fo.initCatmullRom(c.z,u.z,d.z,h.z,this.tension));return n.set(Uo.calc(l),Bo.calc(l),Fo.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(new L().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function vh(i,t,e,n,s){const r=(n-t)*.5,a=(s-e)*.5,o=i*i,l=i*o;return(2*e-2*n+r+a)*l+(-3*e+3*n-2*r-a)*o+r*i+e}function Ip(i,t){const e=1-i;return e*e*t}function Np(i,t){return 2*(1-i)*i*t}function Op(i,t){return i*i*t}function Lr(i,t,e,n){return Ip(i,t)+Np(i,e)+Op(i,n)}function Up(i,t){const e=1-i;return e*e*e*t}function Bp(i,t){const e=1-i;return 3*e*e*i*t}function Fp(i,t){return 3*(1-i)*i*i*t}function zp(i,t){return i*i*i*t}function kr(i,t,e,n,s){return Up(i,t)+Bp(i,e)+Fp(i,n)+zp(i,s)}class sd extends ui{constructor(t=new Tt,e=new Tt,n=new Tt,s=new Tt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new Tt){const n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(kr(t,s.x,r.x,a.x,o.x),kr(t,s.y,r.y,a.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class Gp extends ui{constructor(t=new L,e=new L,n=new L,s=new L){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new L){const n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(kr(t,s.x,r.x,a.x,o.x),kr(t,s.y,r.y,a.y,o.y),kr(t,s.z,r.z,a.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class rd extends ui{constructor(t=new Tt,e=new Tt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new Tt){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new Tt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Hp extends ui{constructor(t=new L,e=new L){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new L){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new L){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class ad extends ui{constructor(t=new Tt,e=new Tt,n=new Tt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new Tt){const n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(Lr(t,s.x,r.x,a.x),Lr(t,s.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Vp extends ui{constructor(t=new L,e=new L,n=new L){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new L){const n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(Lr(t,s.x,r.x,a.x),Lr(t,s.y,r.y,a.y),Lr(t,s.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class od extends ui{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new Tt){const n=e,s=this.points,r=(s.length-1)*t,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],h=s[a>s.length-2?s.length-1:a+1],u=s[a>s.length-3?s.length-1:a+2];return n.set(vh(o,l.x,c.x,h.x,u.x),vh(o,l.y,c.y,h.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(new Tt().fromArray(s))}return this}}var yh=Object.freeze({__proto__:null,ArcCurve:Lp,CatmullRomCurve3:kp,CubicBezierCurve:sd,CubicBezierCurve3:Gp,EllipseCurve:yc,LineCurve:rd,LineCurve3:Hp,QuadraticBezierCurve:ad,QuadraticBezierCurve3:Vp,SplineCurve:od});class Wp extends ui{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){const t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){const n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new yh[n](e,t))}return this}getPoint(t,e){const n=t*this.getLength(),s=this.getCurveLengths();let r=0;for(;r<s.length;){if(s[r]>=n){const a=s[r]-n,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,e)}r++}return null}getLength(){const t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const t=[];let e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){const e=[];let n;for(let s=0,r=this.curves;s<r.length;s++){const a=r[s],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,l=a.getPoints(o);for(let c=0;c<l.length;c++){const h=l[c];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){const t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){const s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const s=t.curves[e];this.curves.push(new yh[s.type]().fromJSON(s))}return this}}class xh extends Wp{constructor(t){super(),this.type="Path",this.currentPoint=new Tt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){const n=new rd(this.currentPoint.clone(),new Tt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){const r=new ad(this.currentPoint.clone(),new Tt(t,e),new Tt(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,a){const o=new sd(this.currentPoint.clone(),new Tt(t,e),new Tt(n,s),new Tt(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(t){const e=[this.currentPoint.clone()].concat(t),n=new od(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,a){const o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+o,e+l,n,s,r,a),this}absarc(t,e,n,s,r,a){return this.absellipse(t,e,n,n,s,r,a),this}ellipse(t,e,n,s,r,a,o,l){const c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,n,s,r,a,o,l),this}absellipse(t,e,n,s,r,a,o,l){const c=new yc(t,e,n,s,r,a,o,l);if(this.curves.length>0){const u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);const h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){const t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}}class Za extends an{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);const r=[],a=[],o=[],l=[],c=new L,h=new Tt;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let u=0,d=3;u<=e;u++,d+=3){const f=n+u/e*s;c.x=t*Math.cos(f),c.y=t*Math.sin(f),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[d]/t+1)/2,h.y=(a[d+1]/t+1)/2,l.push(h.x,h.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new Pe(a,3)),this.setAttribute("normal",new Pe(o,3)),this.setAttribute("uv",new Pe(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Za(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class $e extends an{constructor(t=1,e=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};const c=this;s=Math.floor(s),r=Math.floor(r);const h=[],u=[],d=[],f=[];let g=0;const _=[],m=n/2;let p=0;v(),a===!1&&(t>0&&y(!0),e>0&&y(!1)),this.setIndex(h),this.setAttribute("position",new Pe(u,3)),this.setAttribute("normal",new Pe(d,3)),this.setAttribute("uv",new Pe(f,2));function v(){const x=new L,w=new L;let A=0;const E=(e-t)/n;for(let P=0;P<=r;P++){const b=[],S=P/r,R=S*(e-t)+t;for(let D=0;D<=s;D++){const I=D/s,V=I*l+o,q=Math.sin(V),N=Math.cos(V);w.x=R*q,w.y=-S*n+m,w.z=R*N,u.push(w.x,w.y,w.z),x.set(q,E,N).normalize(),d.push(x.x,x.y,x.z),f.push(I,1-S),b.push(g++)}_.push(b)}for(let P=0;P<s;P++)for(let b=0;b<r;b++){const S=_[b][P],R=_[b+1][P],D=_[b+1][P+1],I=_[b][P+1];(t>0||b!==0)&&(h.push(S,R,I),A+=3),(e>0||b!==r-1)&&(h.push(R,D,I),A+=3)}c.addGroup(p,A,0),p+=A}function y(x){const w=g,A=new Tt,E=new L;let P=0;const b=x===!0?t:e,S=x===!0?1:-1;for(let D=1;D<=s;D++)u.push(0,m*S,0),d.push(0,S,0),f.push(.5,.5),g++;const R=g;for(let D=0;D<=s;D++){const V=D/s*l+o,q=Math.cos(V),N=Math.sin(V);E.x=b*N,E.y=m*S,E.z=b*q,u.push(E.x,E.y,E.z),d.push(0,S,0),A.x=q*.5+.5,A.y=N*.5*S+.5,f.push(A.x,A.y),g++}for(let D=0;D<s;D++){const I=w+D,V=R+D;x===!0?h.push(V,V+1,I):h.push(V+1,V,I),P+=3}c.addGroup(p,P,x===!0?1:2),p+=P}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new $e(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Si extends $e{constructor(t=1,e=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new Si(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class eo extends an{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};const r=[],a=[];o(s),c(n),h(),this.setAttribute("position",new Pe(r,3)),this.setAttribute("normal",new Pe(r.slice(),3)),this.setAttribute("uv",new Pe(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(v){const y=new L,x=new L,w=new L;for(let A=0;A<e.length;A+=3)f(e[A+0],y),f(e[A+1],x),f(e[A+2],w),l(y,x,w,v)}function l(v,y,x,w){const A=w+1,E=[];for(let P=0;P<=A;P++){E[P]=[];const b=v.clone().lerp(x,P/A),S=y.clone().lerp(x,P/A),R=A-P;for(let D=0;D<=R;D++)D===0&&P===A?E[P][D]=b:E[P][D]=b.clone().lerp(S,D/R)}for(let P=0;P<A;P++)for(let b=0;b<2*(A-P)-1;b++){const S=Math.floor(b/2);b%2===0?(d(E[P][S+1]),d(E[P+1][S]),d(E[P][S])):(d(E[P][S+1]),d(E[P+1][S+1]),d(E[P+1][S]))}}function c(v){const y=new L;for(let x=0;x<r.length;x+=3)y.x=r[x+0],y.y=r[x+1],y.z=r[x+2],y.normalize().multiplyScalar(v),r[x+0]=y.x,r[x+1]=y.y,r[x+2]=y.z}function h(){const v=new L;for(let y=0;y<r.length;y+=3){v.x=r[y+0],v.y=r[y+1],v.z=r[y+2];const x=m(v)/2/Math.PI+.5,w=p(v)/Math.PI+.5;a.push(x,1-w)}g(),u()}function u(){for(let v=0;v<a.length;v+=6){const y=a[v+0],x=a[v+2],w=a[v+4],A=Math.max(y,x,w),E=Math.min(y,x,w);A>.9&&E<.1&&(y<.2&&(a[v+0]+=1),x<.2&&(a[v+2]+=1),w<.2&&(a[v+4]+=1))}}function d(v){r.push(v.x,v.y,v.z)}function f(v,y){const x=v*3;y.x=t[x+0],y.y=t[x+1],y.z=t[x+2]}function g(){const v=new L,y=new L,x=new L,w=new L,A=new Tt,E=new Tt,P=new Tt;for(let b=0,S=0;b<r.length;b+=9,S+=6){v.set(r[b+0],r[b+1],r[b+2]),y.set(r[b+3],r[b+4],r[b+5]),x.set(r[b+6],r[b+7],r[b+8]),A.set(a[S+0],a[S+1]),E.set(a[S+2],a[S+3]),P.set(a[S+4],a[S+5]),w.copy(v).add(y).add(x).divideScalar(3);const R=m(w);_(A,S+0,v,R),_(E,S+2,y,R),_(P,S+4,x,R)}}function _(v,y,x,w){w<0&&v.x===1&&(a[y]=v.x-1),x.x===0&&x.z===0&&(a[y]=w/2/Math.PI+.5)}function m(v){return Math.atan2(v.z,-v.x)}function p(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new eo(t.vertices,t.indices,t.radius,t.details)}}class bc extends eo{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,s=1/n,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-n,0,-s,n,0,s,-n,0,s,n,-s,-n,0,-s,n,0,s,-n,0,s,n,0,-n,0,-s,n,0,-s,-n,0,s,n,0,s],a=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,a,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new bc(t.radius,t.detail)}}class ld extends xh{constructor(t){super(t),this.uuid=ri(),this.type="Shape",this.holes=[]}getPointsHoles(t){const e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){const s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const s=t.holes[e];this.holes.push(new xh().fromJSON(s))}return this}}class Xp{static triangulate(t,e,n=2){const s=e&&e.length,r=s?e[0]*n:t.length;let a=cd(t,0,r,n,!0);const o=[];if(!a||a.next===a.prev)return o;let l,c,h,u,d,f,g;if(s&&(a=Zp(t,e,a,n)),t.length>80*n){l=h=t[0],c=u=t[1];for(let _=n;_<r;_+=n)d=t[_],f=t[_+1],d<l&&(l=d),f<c&&(c=f),d>h&&(h=d),f>u&&(u=f);g=Math.max(h-l,u-c),g=g!==0?32767/g:0}return Br(a,o,n,l,c,g,0),o}}function cd(i,t,e,n,s){let r,a;if(s===om(i,t,e,n)>0)for(r=t;r<e;r+=n)a=bh(r,i[r],i[r+1],a);else for(r=e-n;r>=t;r-=n)a=bh(r,i[r],i[r+1],a);return a&&no(a,a.next)&&(zr(a),a=a.next),a}function ps(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(no(e,e.next)||ze(e.prev,e,e.next)===0)){if(zr(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function Br(i,t,e,n,s,r,a){if(!i)return;!a&&r&&em(i,n,s,r);let o=i,l,c;for(;i.prev!==i.next;){if(l=i.prev,c=i.next,r?$p(i,n,s,r):qp(i)){t.push(l.i/e|0),t.push(i.i/e|0),t.push(c.i/e|0),zr(i),i=c.next,o=c.next;continue}if(i=c,i===o){a?a===1?(i=Yp(ps(i),t,e),Br(i,t,e,n,s,r,2)):a===2&&Kp(i,t,e,n,s,r):Br(ps(i),t,e,n,s,r,1);break}}}function qp(i){const t=i.prev,e=i,n=i.next;if(ze(t,e,n)>=0)return!1;const s=t.x,r=e.x,a=n.x,o=t.y,l=e.y,c=n.y,h=s<r?s<a?s:a:r<a?r:a,u=o<l?o<c?o:c:l<c?l:c,d=s>r?s>a?s:a:r>a?r:a,f=o>l?o>c?o:c:l>c?l:c;let g=n.next;for(;g!==t;){if(g.x>=h&&g.x<=d&&g.y>=u&&g.y<=f&&Ws(s,o,r,l,a,c,g.x,g.y)&&ze(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function $p(i,t,e,n){const s=i.prev,r=i,a=i.next;if(ze(s,r,a)>=0)return!1;const o=s.x,l=r.x,c=a.x,h=s.y,u=r.y,d=a.y,f=o<l?o<c?o:c:l<c?l:c,g=h<u?h<d?h:d:u<d?u:d,_=o>l?o>c?o:c:l>c?l:c,m=h>u?h>d?h:d:u>d?u:d,p=Gl(f,g,t,e,n),v=Gl(_,m,t,e,n);let y=i.prevZ,x=i.nextZ;for(;y&&y.z>=p&&x&&x.z<=v;){if(y.x>=f&&y.x<=_&&y.y>=g&&y.y<=m&&y!==s&&y!==a&&Ws(o,h,l,u,c,d,y.x,y.y)&&ze(y.prev,y,y.next)>=0||(y=y.prevZ,x.x>=f&&x.x<=_&&x.y>=g&&x.y<=m&&x!==s&&x!==a&&Ws(o,h,l,u,c,d,x.x,x.y)&&ze(x.prev,x,x.next)>=0))return!1;x=x.nextZ}for(;y&&y.z>=p;){if(y.x>=f&&y.x<=_&&y.y>=g&&y.y<=m&&y!==s&&y!==a&&Ws(o,h,l,u,c,d,y.x,y.y)&&ze(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;x&&x.z<=v;){if(x.x>=f&&x.x<=_&&x.y>=g&&x.y<=m&&x!==s&&x!==a&&Ws(o,h,l,u,c,d,x.x,x.y)&&ze(x.prev,x,x.next)>=0)return!1;x=x.nextZ}return!0}function Yp(i,t,e){let n=i;do{const s=n.prev,r=n.next.next;!no(s,r)&&hd(s,n,n.next,r)&&Fr(s,r)&&Fr(r,s)&&(t.push(s.i/e|0),t.push(n.i/e|0),t.push(r.i/e|0),zr(n),zr(n.next),n=i=r),n=n.next}while(n!==i);return ps(n)}function Kp(i,t,e,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&sm(a,o)){let l=ud(a,o);a=ps(a,a.next),l=ps(l,l.next),Br(a,t,e,n,s,r,0),Br(l,t,e,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function Zp(i,t,e,n){const s=[];let r,a,o,l,c;for(r=0,a=t.length;r<a;r++)o=t[r]*n,l=r<a-1?t[r+1]*n:i.length,c=cd(i,o,l,n,!1),c===c.next&&(c.steiner=!0),s.push(im(c));for(s.sort(Jp),r=0;r<s.length;r++)e=jp(s[r],e);return e}function Jp(i,t){return i.x-t.x}function jp(i,t){const e=Qp(i,t);if(!e)return t;const n=ud(e,i);return ps(n,n.next),ps(e,e.next)}function Qp(i,t){let e=t,n=-1/0,s;const r=i.x,a=i.y;do{if(a<=e.y&&a>=e.next.y&&e.next.y!==e.y){const d=e.x+(a-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(d<=r&&d>n&&(n=d,s=e.x<e.next.x?e:e.next,d===r))return s}e=e.next}while(e!==t);if(!s)return null;const o=s,l=s.x,c=s.y;let h=1/0,u;e=s;do r>=e.x&&e.x>=l&&r!==e.x&&Ws(a<c?r:n,a,l,c,a<c?n:r,a,e.x,e.y)&&(u=Math.abs(a-e.y)/(r-e.x),Fr(e,i)&&(u<h||u===h&&(e.x>s.x||e.x===s.x&&tm(s,e)))&&(s=e,h=u)),e=e.next;while(e!==o);return s}function tm(i,t){return ze(i.prev,i,t.prev)<0&&ze(t.next,i,i.next)<0}function em(i,t,e,n){let s=i;do s.z===0&&(s.z=Gl(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,nm(s)}function nm(i){let t,e,n,s,r,a,o,l,c=1;do{for(e=i,i=null,r=null,a=0;e;){for(a++,n=e,o=0,t=0;t<c&&(o++,n=n.nextZ,!!n);t++);for(l=c;o>0||l>0&&n;)o!==0&&(l===0||!n||e.z<=n.z)?(s=e,e=e.nextZ,o--):(s=n,n=n.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;e=n}r.nextZ=null,c*=2}while(a>1);return i}function Gl(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function im(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function Ws(i,t,e,n,s,r,a,o){return(s-a)*(t-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(e-a)*(t-o)&&(e-a)*(r-o)>=(s-a)*(n-o)}function sm(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!rm(i,t)&&(Fr(i,t)&&Fr(t,i)&&am(i,t)&&(ze(i.prev,i,t.prev)||ze(i,t.prev,t))||no(i,t)&&ze(i.prev,i,i.next)>0&&ze(t.prev,t,t.next)>0)}function ze(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function no(i,t){return i.x===t.x&&i.y===t.y}function hd(i,t,e,n){const s=xa(ze(i,t,e)),r=xa(ze(i,t,n)),a=xa(ze(e,n,i)),o=xa(ze(e,n,t));return!!(s!==r&&a!==o||s===0&&ya(i,e,t)||r===0&&ya(i,n,t)||a===0&&ya(e,i,n)||o===0&&ya(e,t,n))}function ya(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function xa(i){return i>0?1:i<0?-1:0}function rm(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&hd(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function Fr(i,t){return ze(i.prev,i,i.next)<0?ze(i,t,i.next)>=0&&ze(i,i.prev,t)>=0:ze(i,t,i.prev)<0||ze(i,i.next,t)<0}function am(i,t){let e=i,n=!1;const s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function ud(i,t){const e=new Hl(i.i,i.x,i.y),n=new Hl(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function bh(i,t,e,n){const s=new Hl(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function zr(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Hl(i,t,e){this.i=i,this.x=t,this.y=e,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function om(i,t,e,n){let s=0;for(let r=t,a=e-n;r<e;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}class Ir{static area(t){const e=t.length;let n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return Ir.area(t)<0}static triangulateShape(t,e){const n=[],s=[],r=[];Sh(t),Mh(n,t);let a=t.length;e.forEach(Sh);for(let l=0;l<e.length;l++)s.push(a),a+=e[l].length,Mh(n,e[l]);const o=Xp.triangulate(n,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}}function Sh(i){const t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function Mh(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}class Sc extends eo{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new Sc(t.radius,t.detail)}}class Yn extends an{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};const r=t/2,a=e/2,o=Math.floor(n),l=Math.floor(s),c=o+1,h=l+1,u=t/o,d=e/l,f=[],g=[],_=[],m=[];for(let p=0;p<h;p++){const v=p*d-a;for(let y=0;y<c;y++){const x=y*u-r;g.push(x,-v,0),_.push(0,0,1),m.push(y/o),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let v=0;v<o;v++){const y=v+c*p,x=v+c*(p+1),w=v+1+c*(p+1),A=v+1+c*p;f.push(y,x,A),f.push(x,w,A)}this.setIndex(f),this.setAttribute("position",new Pe(g,3)),this.setAttribute("normal",new Pe(_,3)),this.setAttribute("uv",new Pe(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Yn(t.width,t.height,t.widthSegments,t.heightSegments)}}class Mc extends an{constructor(t=new ld([new Tt(0,.5),new Tt(-.5,-.5),new Tt(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};const n=[],s=[],r=[],a=[];let o=0,l=0;if(Array.isArray(t)===!1)c(t);else for(let h=0;h<t.length;h++)c(t[h]),this.addGroup(o,l,h),o+=l,l=0;this.setIndex(n),this.setAttribute("position",new Pe(s,3)),this.setAttribute("normal",new Pe(r,3)),this.setAttribute("uv",new Pe(a,2));function c(h){const u=s.length/3,d=h.extractPoints(e);let f=d.shape;const g=d.holes;Ir.isClockWise(f)===!1&&(f=f.reverse());for(let m=0,p=g.length;m<p;m++){const v=g[m];Ir.isClockWise(v)===!0&&(g[m]=v.reverse())}const _=Ir.triangulateShape(f,g);for(let m=0,p=g.length;m<p;m++){const v=g[m];f=f.concat(v)}for(let m=0,p=f.length;m<p;m++){const v=f[m];s.push(v.x,v.y,0),r.push(0,0,1),a.push(v.x,v.y)}for(let m=0,p=_.length;m<p;m++){const v=_[m],y=v[0]+u,x=v[1]+u,w=v[2]+u;n.push(y,x,w),l+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes;return lm(e,t)}static fromJSON(t,e){const n=[];for(let s=0,r=t.shapes.length;s<r;s++){const a=e[t.shapes[s]];n.push(a)}return new Mc(n,t.curveSegments)}}function lm(i,t){if(t.shapes=[],Array.isArray(i))for(let e=0,n=i.length;e<n;e++){const s=i[e];t.shapes.push(s.uuid)}else t.shapes.push(i.uuid);return t}class wi extends an{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));const l=Math.min(a+o,Math.PI);let c=0;const h=[],u=new L,d=new L,f=[],g=[],_=[],m=[];for(let p=0;p<=n;p++){const v=[],y=p/n;let x=0;p===0&&a===0?x=.5/e:p===n&&l===Math.PI&&(x=-.5/e);for(let w=0;w<=e;w++){const A=w/e;u.x=-t*Math.cos(s+A*r)*Math.sin(a+y*o),u.y=t*Math.cos(a+y*o),u.z=t*Math.sin(s+A*r)*Math.sin(a+y*o),g.push(u.x,u.y,u.z),d.copy(u).normalize(),_.push(d.x,d.y,d.z),m.push(A+x,1-y),v.push(c++)}h.push(v)}for(let p=0;p<n;p++)for(let v=0;v<e;v++){const y=h[p][v+1],x=h[p][v],w=h[p+1][v],A=h[p+1][v+1];(p!==0||a>0)&&f.push(y,x,A),(p!==n-1||l<Math.PI)&&f.push(x,w,A)}this.setIndex(f),this.setAttribute("position",new Pe(g,3)),this.setAttribute("normal",new Pe(_,3)),this.setAttribute("uv",new Pe(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new wi(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class wc extends an{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);const a=[],o=[],l=[],c=[],h=new L,u=new L,d=new L;for(let f=0;f<=n;f++)for(let g=0;g<=s;g++){const _=g/s*r,m=f/n*Math.PI*2;u.x=(t+e*Math.cos(m))*Math.cos(_),u.y=(t+e*Math.cos(m))*Math.sin(_),u.z=e*Math.sin(m),o.push(u.x,u.y,u.z),h.x=t*Math.cos(_),h.y=t*Math.sin(_),d.subVectors(u,h).normalize(),l.push(d.x,d.y,d.z),c.push(g/s),c.push(f/n)}for(let f=1;f<=n;f++)for(let g=1;g<=s;g++){const _=(s+1)*f+g-1,m=(s+1)*(f-1)+g-1,p=(s+1)*(f-1)+g,v=(s+1)*f+g;a.push(_,m,v),a.push(m,p,v)}this.setIndex(a),this.setAttribute("position",new Pe(o,3)),this.setAttribute("normal",new Pe(l,3)),this.setAttribute("uv",new Pe(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new wc(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}}class at extends Xi{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new bt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new bt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Vu,this.normalScale=new Tt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ci,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class cm extends Xi{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Sf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class hm extends Xi{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}class Hr extends Ue{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new bt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class um extends Hr{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ue.DEFAULT_UP),this.updateMatrix(),this.groundColor=new bt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const zo=new ye,wh=new L,Th=new L;class Tc{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Tt(512,512),this.map=null,this.mapPass=null,this.matrix=new ye,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new vc,this._frameExtents=new Tt(1,1),this._viewportCount=1,this._viewports=[new Ce(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,n=this.matrix;wh.setFromMatrixPosition(t.matrixWorld),e.position.copy(wh),Th.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Th),e.updateMatrixWorld(),zo.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(zo),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(zo)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}class dm extends Tc{constructor(){super(new vn(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(t){const e=this.camera,n=sr*2*t.angle*this.focus,s=this.mapSize.width/this.mapSize.height,r=t.distance||e.far;(n!==e.fov||s!==e.aspect||r!==e.far)&&(e.fov=n,e.aspect=s,e.far=r,e.updateProjectionMatrix()),super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this}}class Eh extends Hr{constructor(t,e,n=0,s=Math.PI/3,r=0,a=2){super(t,e),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Ue.DEFAULT_UP),this.updateMatrix(),this.target=new Ue,this.distance=n,this.angle=s,this.penumbra=r,this.decay=a,this.map=null,this.shadow=new dm}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}const Ah=new ye,Tr=new L,Go=new L;class fm extends Tc{constructor(){super(new vn(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Tt(4,2),this._viewportCount=6,this._viewports=[new Ce(2,1,1,1),new Ce(0,1,1,1),new Ce(3,1,1,1),new Ce(1,1,1,1),new Ce(3,0,1,1),new Ce(1,0,1,1)],this._cubeDirections=[new L(1,0,0),new L(-1,0,0),new L(0,0,1),new L(0,0,-1),new L(0,1,0),new L(0,-1,0)],this._cubeUps=[new L(0,1,0),new L(0,1,0),new L(0,1,0),new L(0,1,0),new L(0,0,1),new L(0,0,-1)]}updateMatrices(t,e=0){const n=this.camera,s=this.matrix,r=t.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),Tr.setFromMatrixPosition(t.matrixWorld),n.position.copy(Tr),Go.copy(n.position),Go.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(Go),n.updateMatrixWorld(),s.makeTranslation(-Tr.x,-Tr.y,-Tr.z),Ah.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Ah)}}class ba extends Hr{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new fm}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}}class dd extends Ju{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=n-t,a=n+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}class pm extends Tc{constructor(){super(new dd(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Ch extends Hr{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ue.DEFAULT_UP),this.updateMatrix(),this.target=new Ue,this.shadow=new pm}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class mm extends Hr{constructor(t,e){super(t,e),this.isAmbientLight=!0,this.type="AmbientLight"}}class gm extends vn{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t,this.index=0}}const Rh=new ye;class _m{constructor(t,e,n=0,s=1/0){this.ray=new to(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new gc,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return Rh.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Rh),this}intersectObject(t,e=!0,n=[]){return Vl(t,this,n,e),n.sort(Ph),n}intersectObjects(t,e=!0,n=[]){for(let s=0,r=t.length;s<r;s++)Vl(t[s],this,n,e);return n.sort(Ph),n}}function Ph(i,t){return i.distance-t.distance}function Vl(i,t,e,n){let s=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(s=!1),s===!0&&n===!0){const r=i.children;for(let a=0,o=r.length;a<o;a++)Vl(r[a],t,e,!0)}}function Dh(i,t,e,n){const s=vm(n);switch(e){case Uu:return i*t;case Fu:return i*t;case zu:return i*t*2;case hc:return i*t/s.components*s.byteLength;case uc:return i*t/s.components*s.byteLength;case Gu:return i*t*2/s.components*s.byteLength;case dc:return i*t*2/s.components*s.byteLength;case Bu:return i*t*3/s.components*s.byteLength;case zn:return i*t*4/s.components*s.byteLength;case fc:return i*t*4/s.components*s.byteLength;case La:case ka:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Ia:case Na:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case pl:case gl:return Math.max(i,16)*Math.max(t,8)/4;case fl:case ml:return Math.max(i,8)*Math.max(t,8)/2;case _l:case vl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case yl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case xl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case bl:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Sl:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Ml:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case wl:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Tl:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case El:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Al:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Cl:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Rl:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Pl:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Dl:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Ll:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case kl:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Oa:case Il:case Nl:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Hu:case Ol:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Ul:case Bl:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function vm(i){switch(i){case Ai:case Iu:return{byteLength:1,components:1};case Ur:case Nu:case Gr:return{byteLength:2,components:1};case lc:case cc:return{byteLength:2,components:4};case fs:case oc:case ii:return{byteLength:4,components:1};case Ou:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:ac}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=ac);/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function fd(){let i=null,t=!1,e=null,n=null;function s(r,a){e(r,a),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function ym(i){const t=new WeakMap;function e(o,l){const c=o.array,h=o.usage,u=c.byteLength,d=i.createBuffer();i.bindBuffer(l,d),i.bufferData(l,c,h),o.onUploadCallback();let f;if(c instanceof Float32Array)f=i.FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=i.SHORT;else if(c instanceof Uint32Array)f=i.UNSIGNED_INT;else if(c instanceof Int32Array)f=i.INT;else if(c instanceof Int8Array)f=i.BYTE;else if(c instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:u}}function n(o,l,c){const h=l.array,u=l.updateRanges;if(i.bindBuffer(c,o),u.length===0)i.bufferSubData(c,0,h);else{u.sort((f,g)=>f.start-g.start);let d=0;for(let f=1;f<u.length;f++){const g=u[d],_=u[f];_.start<=g.start+g.count+1?g.count=Math.max(g.count,_.start+_.count-g.start):(++d,u[d]=_)}u.length=d+1;for(let f=0,g=u.length;f<g;f++){const _=u[f];i.bufferSubData(c,_.start*h.BYTES_PER_ELEMENT,h,_.start,_.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);const l=t.get(o);l&&(i.deleteBuffer(l.buffer),t.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const h=t.get(o);(!h||h.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const c=t.get(o);if(c===void 0)t.set(o,e(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}var xm=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,bm=`#ifdef USE_ALPHAHASH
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
#endif`,Sm=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Mm=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,wm=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Tm=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Em=`#ifdef USE_AOMAP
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
#endif`,Am=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Cm=`#ifdef USE_BATCHING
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
#endif`,Rm=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Pm=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Dm=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Lm=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,km=`#ifdef USE_IRIDESCENCE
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
#endif`,Im=`#ifdef USE_BUMPMAP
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
#endif`,Nm=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Om=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Um=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Bm=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Fm=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,zm=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Gm=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Hm=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Vm=`#define PI 3.141592653589793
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
} // validated`,Wm=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Xm=`vec3 transformedNormal = objectNormal;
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
#endif`,qm=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,$m=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Ym=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Km=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Zm="gl_FragColor = linearToOutputTexel( gl_FragColor );",Jm=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,jm=`#ifdef USE_ENVMAP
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
#endif`,Qm=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,t0=`#ifdef USE_ENVMAP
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
#endif`,e0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,n0=`#ifdef USE_ENVMAP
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
#endif`,i0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,s0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,r0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,a0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,o0=`#ifdef USE_GRADIENTMAP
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
}`,l0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,c0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,h0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,u0=`uniform bool receiveShadow;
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
#endif`,d0=`#ifdef USE_ENVMAP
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
#endif`,f0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,p0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,m0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,g0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,_0=`PhysicalMaterial material;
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
#endif`,v0=`struct PhysicalMaterial {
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
}`,y0=`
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
#endif`,x0=`#if defined( RE_IndirectDiffuse )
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
#endif`,b0=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,S0=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,M0=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,w0=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,T0=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,E0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,A0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,C0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,R0=`#if defined( USE_POINTS_UV )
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
#endif`,P0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,D0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,L0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,k0=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,I0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,N0=`#ifdef USE_MORPHTARGETS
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
#endif`,O0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,U0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,B0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,F0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,z0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,G0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,H0=`#ifdef USE_NORMALMAP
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
#endif`,V0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,W0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,X0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,q0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,$0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Y0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,K0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Z0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,J0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,j0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Q0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,tg=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,eg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,ng=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,ig=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,sg=`float getShadowMask() {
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
}`,rg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,ag=`#ifdef USE_SKINNING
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
#endif`,og=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,lg=`#ifdef USE_SKINNING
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
#endif`,cg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,hg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,ug=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,dg=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,fg=`#ifdef USE_TRANSMISSION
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
#endif`,pg=`#ifdef USE_TRANSMISSION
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
#endif`,mg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,gg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,_g=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,vg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const yg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,xg=`uniform sampler2D t2D;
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
}`,bg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Sg=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Mg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,wg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Tg=`#include <common>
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
}`,Eg=`#if DEPTH_PACKING == 3200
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
}`,Ag=`#define DISTANCE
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
}`,Cg=`#define DISTANCE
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
}`,Rg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Pg=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Dg=`uniform float scale;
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
}`,Lg=`uniform vec3 diffuse;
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
}`,kg=`#include <common>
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
}`,Ig=`uniform vec3 diffuse;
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
}`,Ng=`#define LAMBERT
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
}`,Og=`#define LAMBERT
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
}`,Ug=`#define MATCAP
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
}`,Bg=`#define MATCAP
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
}`,Fg=`#define NORMAL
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
}`,zg=`#define NORMAL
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
}`,Gg=`#define PHONG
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
}`,Hg=`#define PHONG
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
}`,Vg=`#define STANDARD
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
}`,Wg=`#define STANDARD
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
}`,Xg=`#define TOON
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
}`,qg=`#define TOON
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
}`,$g=`uniform float size;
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
}`,Yg=`uniform vec3 diffuse;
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
}`,Kg=`#include <common>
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
}`,Zg=`uniform vec3 color;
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
}`,Jg=`uniform float rotation;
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
}`,jg=`uniform vec3 diffuse;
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
}`,Qt={alphahash_fragment:xm,alphahash_pars_fragment:bm,alphamap_fragment:Sm,alphamap_pars_fragment:Mm,alphatest_fragment:wm,alphatest_pars_fragment:Tm,aomap_fragment:Em,aomap_pars_fragment:Am,batching_pars_vertex:Cm,batching_vertex:Rm,begin_vertex:Pm,beginnormal_vertex:Dm,bsdfs:Lm,iridescence_fragment:km,bumpmap_pars_fragment:Im,clipping_planes_fragment:Nm,clipping_planes_pars_fragment:Om,clipping_planes_pars_vertex:Um,clipping_planes_vertex:Bm,color_fragment:Fm,color_pars_fragment:zm,color_pars_vertex:Gm,color_vertex:Hm,common:Vm,cube_uv_reflection_fragment:Wm,defaultnormal_vertex:Xm,displacementmap_pars_vertex:qm,displacementmap_vertex:$m,emissivemap_fragment:Ym,emissivemap_pars_fragment:Km,colorspace_fragment:Zm,colorspace_pars_fragment:Jm,envmap_fragment:jm,envmap_common_pars_fragment:Qm,envmap_pars_fragment:t0,envmap_pars_vertex:e0,envmap_physical_pars_fragment:d0,envmap_vertex:n0,fog_vertex:i0,fog_pars_vertex:s0,fog_fragment:r0,fog_pars_fragment:a0,gradientmap_pars_fragment:o0,lightmap_pars_fragment:l0,lights_lambert_fragment:c0,lights_lambert_pars_fragment:h0,lights_pars_begin:u0,lights_toon_fragment:f0,lights_toon_pars_fragment:p0,lights_phong_fragment:m0,lights_phong_pars_fragment:g0,lights_physical_fragment:_0,lights_physical_pars_fragment:v0,lights_fragment_begin:y0,lights_fragment_maps:x0,lights_fragment_end:b0,logdepthbuf_fragment:S0,logdepthbuf_pars_fragment:M0,logdepthbuf_pars_vertex:w0,logdepthbuf_vertex:T0,map_fragment:E0,map_pars_fragment:A0,map_particle_fragment:C0,map_particle_pars_fragment:R0,metalnessmap_fragment:P0,metalnessmap_pars_fragment:D0,morphinstance_vertex:L0,morphcolor_vertex:k0,morphnormal_vertex:I0,morphtarget_pars_vertex:N0,morphtarget_vertex:O0,normal_fragment_begin:U0,normal_fragment_maps:B0,normal_pars_fragment:F0,normal_pars_vertex:z0,normal_vertex:G0,normalmap_pars_fragment:H0,clearcoat_normal_fragment_begin:V0,clearcoat_normal_fragment_maps:W0,clearcoat_pars_fragment:X0,iridescence_pars_fragment:q0,opaque_fragment:$0,packing:Y0,premultiplied_alpha_fragment:K0,project_vertex:Z0,dithering_fragment:J0,dithering_pars_fragment:j0,roughnessmap_fragment:Q0,roughnessmap_pars_fragment:tg,shadowmap_pars_fragment:eg,shadowmap_pars_vertex:ng,shadowmap_vertex:ig,shadowmask_pars_fragment:sg,skinbase_vertex:rg,skinning_pars_vertex:ag,skinning_vertex:og,skinnormal_vertex:lg,specularmap_fragment:cg,specularmap_pars_fragment:hg,tonemapping_fragment:ug,tonemapping_pars_fragment:dg,transmission_fragment:fg,transmission_pars_fragment:pg,uv_pars_fragment:mg,uv_pars_vertex:gg,uv_vertex:_g,worldpos_vertex:vg,background_vert:yg,background_frag:xg,backgroundCube_vert:bg,backgroundCube_frag:Sg,cube_vert:Mg,cube_frag:wg,depth_vert:Tg,depth_frag:Eg,distanceRGBA_vert:Ag,distanceRGBA_frag:Cg,equirect_vert:Rg,equirect_frag:Pg,linedashed_vert:Dg,linedashed_frag:Lg,meshbasic_vert:kg,meshbasic_frag:Ig,meshlambert_vert:Ng,meshlambert_frag:Og,meshmatcap_vert:Ug,meshmatcap_frag:Bg,meshnormal_vert:Fg,meshnormal_frag:zg,meshphong_vert:Gg,meshphong_frag:Hg,meshphysical_vert:Vg,meshphysical_frag:Wg,meshtoon_vert:Xg,meshtoon_frag:qg,points_vert:$g,points_frag:Yg,shadow_vert:Kg,shadow_frag:Zg,sprite_vert:Jg,sprite_frag:jg},vt={common:{diffuse:{value:new bt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Kt},alphaMap:{value:null},alphaMapTransform:{value:new Kt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Kt}},envmap:{envMap:{value:null},envMapRotation:{value:new Kt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Kt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Kt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Kt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Kt},normalScale:{value:new Tt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Kt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Kt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Kt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Kt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new bt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new bt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Kt},alphaTest:{value:0},uvTransform:{value:new Kt}},sprite:{diffuse:{value:new bt(16777215)},opacity:{value:1},center:{value:new Tt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Kt},alphaMap:{value:null},alphaMapTransform:{value:new Kt},alphaTest:{value:0}}},ei={basic:{uniforms:_n([vt.common,vt.specularmap,vt.envmap,vt.aomap,vt.lightmap,vt.fog]),vertexShader:Qt.meshbasic_vert,fragmentShader:Qt.meshbasic_frag},lambert:{uniforms:_n([vt.common,vt.specularmap,vt.envmap,vt.aomap,vt.lightmap,vt.emissivemap,vt.bumpmap,vt.normalmap,vt.displacementmap,vt.fog,vt.lights,{emissive:{value:new bt(0)}}]),vertexShader:Qt.meshlambert_vert,fragmentShader:Qt.meshlambert_frag},phong:{uniforms:_n([vt.common,vt.specularmap,vt.envmap,vt.aomap,vt.lightmap,vt.emissivemap,vt.bumpmap,vt.normalmap,vt.displacementmap,vt.fog,vt.lights,{emissive:{value:new bt(0)},specular:{value:new bt(1118481)},shininess:{value:30}}]),vertexShader:Qt.meshphong_vert,fragmentShader:Qt.meshphong_frag},standard:{uniforms:_n([vt.common,vt.envmap,vt.aomap,vt.lightmap,vt.emissivemap,vt.bumpmap,vt.normalmap,vt.displacementmap,vt.roughnessmap,vt.metalnessmap,vt.fog,vt.lights,{emissive:{value:new bt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Qt.meshphysical_vert,fragmentShader:Qt.meshphysical_frag},toon:{uniforms:_n([vt.common,vt.aomap,vt.lightmap,vt.emissivemap,vt.bumpmap,vt.normalmap,vt.displacementmap,vt.gradientmap,vt.fog,vt.lights,{emissive:{value:new bt(0)}}]),vertexShader:Qt.meshtoon_vert,fragmentShader:Qt.meshtoon_frag},matcap:{uniforms:_n([vt.common,vt.bumpmap,vt.normalmap,vt.displacementmap,vt.fog,{matcap:{value:null}}]),vertexShader:Qt.meshmatcap_vert,fragmentShader:Qt.meshmatcap_frag},points:{uniforms:_n([vt.points,vt.fog]),vertexShader:Qt.points_vert,fragmentShader:Qt.points_frag},dashed:{uniforms:_n([vt.common,vt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Qt.linedashed_vert,fragmentShader:Qt.linedashed_frag},depth:{uniforms:_n([vt.common,vt.displacementmap]),vertexShader:Qt.depth_vert,fragmentShader:Qt.depth_frag},normal:{uniforms:_n([vt.common,vt.bumpmap,vt.normalmap,vt.displacementmap,{opacity:{value:1}}]),vertexShader:Qt.meshnormal_vert,fragmentShader:Qt.meshnormal_frag},sprite:{uniforms:_n([vt.sprite,vt.fog]),vertexShader:Qt.sprite_vert,fragmentShader:Qt.sprite_frag},background:{uniforms:{uvTransform:{value:new Kt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Qt.background_vert,fragmentShader:Qt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Kt}},vertexShader:Qt.backgroundCube_vert,fragmentShader:Qt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Qt.cube_vert,fragmentShader:Qt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Qt.equirect_vert,fragmentShader:Qt.equirect_frag},distanceRGBA:{uniforms:_n([vt.common,vt.displacementmap,{referencePosition:{value:new L},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Qt.distanceRGBA_vert,fragmentShader:Qt.distanceRGBA_frag},shadow:{uniforms:_n([vt.lights,vt.fog,{color:{value:new bt(0)},opacity:{value:1}}]),vertexShader:Qt.shadow_vert,fragmentShader:Qt.shadow_frag}};ei.physical={uniforms:_n([ei.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Kt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Kt},clearcoatNormalScale:{value:new Tt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Kt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Kt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Kt},sheen:{value:0},sheenColor:{value:new bt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Kt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Kt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Kt},transmissionSamplerSize:{value:new Tt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Kt},attenuationDistance:{value:0},attenuationColor:{value:new bt(0)},specularColor:{value:new bt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Kt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Kt},anisotropyVector:{value:new Tt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Kt}}]),vertexShader:Qt.meshphysical_vert,fragmentShader:Qt.meshphysical_frag};const Sa={r:0,b:0,g:0},ts=new ci,Qg=new ye;function t_(i,t,e,n,s,r,a){const o=new bt(0);let l=r===!0?0:1,c,h,u=null,d=0,f=null;function g(y){let x=y.isScene===!0?y.background:null;return x&&x.isTexture&&(x=(y.backgroundBlurriness>0?e:t).get(x)),x}function _(y){let x=!1;const w=g(y);w===null?p(o,l):w&&w.isColor&&(p(w,1),x=!0);const A=i.xr.getEnvironmentBlendMode();A==="additive"?n.buffers.color.setClear(0,0,0,1,a):A==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(i.autoClear||x)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(y,x){const w=g(x);w&&(w.isCubeTexture||w.mapping===Qa)?(h===void 0&&(h=new nt(new wt(1,1,1),new Ci({name:"BackgroundCubeMaterial",uniforms:rr(ei.backgroundCube.uniforms),vertexShader:ei.backgroundCube.vertexShader,fragmentShader:ei.backgroundCube.fragmentShader,side:yn,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(A,E,P){this.matrixWorld.copyPosition(P.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),ts.copy(x.backgroundRotation),ts.x*=-1,ts.y*=-1,ts.z*=-1,w.isCubeTexture&&w.isRenderTargetTexture===!1&&(ts.y*=-1,ts.z*=-1),h.material.uniforms.envMap.value=w,h.material.uniforms.flipEnvMap.value=w.isCubeTexture&&w.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=x.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Qg.makeRotationFromEuler(ts)),h.material.toneMapped=ve.getTransfer(w.colorSpace)!==Ae,(u!==w||d!==w.version||f!==i.toneMapping)&&(h.material.needsUpdate=!0,u=w,d=w.version,f=i.toneMapping),h.layers.enableAll(),y.unshift(h,h.geometry,h.material,0,0,null)):w&&w.isTexture&&(c===void 0&&(c=new nt(new Yn(2,2),new Ci({name:"BackgroundMaterial",uniforms:rr(ei.background.uniforms),vertexShader:ei.background.vertexShader,fragmentShader:ei.background.fragmentShader,side:Vi,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=w,c.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,c.material.toneMapped=ve.getTransfer(w.colorSpace)!==Ae,w.matrixAutoUpdate===!0&&w.updateMatrix(),c.material.uniforms.uvTransform.value.copy(w.matrix),(u!==w||d!==w.version||f!==i.toneMapping)&&(c.material.needsUpdate=!0,u=w,d=w.version,f=i.toneMapping),c.layers.enableAll(),y.unshift(c,c.geometry,c.material,0,0,null))}function p(y,x){y.getRGB(Sa,Zu(i)),n.buffers.color.setClear(Sa.r,Sa.g,Sa.b,x,a)}function v(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(y,x=1){o.set(y),l=x,p(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(y){l=y,p(o,l)},render:_,addToRenderList:m,dispose:v}}function e_(i,t){const e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null);let r=s,a=!1;function o(S,R,D,I,V){let q=!1;const N=u(I,D,R);r!==N&&(r=N,c(r.object)),q=f(S,I,D,V),q&&g(S,I,D,V),V!==null&&t.update(V,i.ELEMENT_ARRAY_BUFFER),(q||a)&&(a=!1,x(S,R,D,I),V!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(V).buffer))}function l(){return i.createVertexArray()}function c(S){return i.bindVertexArray(S)}function h(S){return i.deleteVertexArray(S)}function u(S,R,D){const I=D.wireframe===!0;let V=n[S.id];V===void 0&&(V={},n[S.id]=V);let q=V[R.id];q===void 0&&(q={},V[R.id]=q);let N=q[I];return N===void 0&&(N=d(l()),q[I]=N),N}function d(S){const R=[],D=[],I=[];for(let V=0;V<e;V++)R[V]=0,D[V]=0,I[V]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:R,enabledAttributes:D,attributeDivisors:I,object:S,attributes:{},index:null}}function f(S,R,D,I){const V=r.attributes,q=R.attributes;let N=0;const $=D.getAttributes();for(const z in $)if($[z].location>=0){const J=V[z];let ut=q[z];if(ut===void 0&&(z==="instanceMatrix"&&S.instanceMatrix&&(ut=S.instanceMatrix),z==="instanceColor"&&S.instanceColor&&(ut=S.instanceColor)),J===void 0||J.attribute!==ut||ut&&J.data!==ut.data)return!0;N++}return r.attributesNum!==N||r.index!==I}function g(S,R,D,I){const V={},q=R.attributes;let N=0;const $=D.getAttributes();for(const z in $)if($[z].location>=0){let J=q[z];J===void 0&&(z==="instanceMatrix"&&S.instanceMatrix&&(J=S.instanceMatrix),z==="instanceColor"&&S.instanceColor&&(J=S.instanceColor));const ut={};ut.attribute=J,J&&J.data&&(ut.data=J.data),V[z]=ut,N++}r.attributes=V,r.attributesNum=N,r.index=I}function _(){const S=r.newAttributes;for(let R=0,D=S.length;R<D;R++)S[R]=0}function m(S){p(S,0)}function p(S,R){const D=r.newAttributes,I=r.enabledAttributes,V=r.attributeDivisors;D[S]=1,I[S]===0&&(i.enableVertexAttribArray(S),I[S]=1),V[S]!==R&&(i.vertexAttribDivisor(S,R),V[S]=R)}function v(){const S=r.newAttributes,R=r.enabledAttributes;for(let D=0,I=R.length;D<I;D++)R[D]!==S[D]&&(i.disableVertexAttribArray(D),R[D]=0)}function y(S,R,D,I,V,q,N){N===!0?i.vertexAttribIPointer(S,R,D,V,q):i.vertexAttribPointer(S,R,D,I,V,q)}function x(S,R,D,I){_();const V=I.attributes,q=D.getAttributes(),N=R.defaultAttributeValues;for(const $ in q){const z=q[$];if(z.location>=0){let Q=V[$];if(Q===void 0&&($==="instanceMatrix"&&S.instanceMatrix&&(Q=S.instanceMatrix),$==="instanceColor"&&S.instanceColor&&(Q=S.instanceColor)),Q!==void 0){const J=Q.normalized,ut=Q.itemSize,xt=t.get(Q);if(xt===void 0)continue;const te=xt.buffer,tt=xt.type,et=xt.bytesPerElement,pt=tt===i.INT||tt===i.UNSIGNED_INT||Q.gpuType===oc;if(Q.isInterleavedBufferAttribute){const ht=Q.data,Lt=ht.stride,Xt=Q.offset;if(ht.isInstancedInterleavedBuffer){for(let Pt=0;Pt<z.locationSize;Pt++)p(z.location+Pt,ht.meshPerAttribute);S.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=ht.meshPerAttribute*ht.count)}else for(let Pt=0;Pt<z.locationSize;Pt++)m(z.location+Pt);i.bindBuffer(i.ARRAY_BUFFER,te);for(let Pt=0;Pt<z.locationSize;Pt++)y(z.location+Pt,ut/z.locationSize,tt,J,Lt*et,(Xt+ut/z.locationSize*Pt)*et,pt)}else{if(Q.isInstancedBufferAttribute){for(let ht=0;ht<z.locationSize;ht++)p(z.location+ht,Q.meshPerAttribute);S.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=Q.meshPerAttribute*Q.count)}else for(let ht=0;ht<z.locationSize;ht++)m(z.location+ht);i.bindBuffer(i.ARRAY_BUFFER,te);for(let ht=0;ht<z.locationSize;ht++)y(z.location+ht,ut/z.locationSize,tt,J,ut*et,ut/z.locationSize*ht*et,pt)}}else if(N!==void 0){const J=N[$];if(J!==void 0)switch(J.length){case 2:i.vertexAttrib2fv(z.location,J);break;case 3:i.vertexAttrib3fv(z.location,J);break;case 4:i.vertexAttrib4fv(z.location,J);break;default:i.vertexAttrib1fv(z.location,J)}}}}v()}function w(){P();for(const S in n){const R=n[S];for(const D in R){const I=R[D];for(const V in I)h(I[V].object),delete I[V];delete R[D]}delete n[S]}}function A(S){if(n[S.id]===void 0)return;const R=n[S.id];for(const D in R){const I=R[D];for(const V in I)h(I[V].object),delete I[V];delete R[D]}delete n[S.id]}function E(S){for(const R in n){const D=n[R];if(D[S.id]===void 0)continue;const I=D[S.id];for(const V in I)h(I[V].object),delete I[V];delete D[S.id]}}function P(){b(),a=!0,r!==s&&(r=s,c(r.object))}function b(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:P,resetDefaultState:b,dispose:w,releaseStatesOfGeometry:A,releaseStatesOfProgram:E,initAttributes:_,enableAttribute:m,disableUnusedAttributes:v}}function n_(i,t,e){let n;function s(c){n=c}function r(c,h){i.drawArrays(n,c,h),e.update(h,n,1)}function a(c,h,u){u!==0&&(i.drawArraysInstanced(n,c,h,u),e.update(h,n,u))}function o(c,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,u);let f=0;for(let g=0;g<u;g++)f+=h[g];e.update(f,n,1)}function l(c,h,u,d){if(u===0)return;const f=t.get("WEBGL_multi_draw");if(f===null)for(let g=0;g<c.length;g++)a(c[g],h[g],d[g]);else{f.multiDrawArraysInstancedWEBGL(n,c,0,h,0,d,0,u);let g=0;for(let _=0;_<u;_++)g+=h[_]*d[_];e.update(g,n,1)}}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function i_(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){const E=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(E.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(E){return!(E!==zn&&n.convert(E)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(E){const P=E===Gr&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(E!==Ai&&n.convert(E)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&E!==ii&&!P)}function l(E){if(E==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";E="mediump"}return E==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp";const h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);const u=e.logarithmicDepthBuffer===!0,d=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),v=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),y=i.getParameter(i.MAX_VARYING_VECTORS),x=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),w=g>0,A=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reverseDepthBuffer:d,maxTextures:f,maxVertexTextures:g,maxTextureSize:_,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:v,maxVaryings:y,maxFragmentUniforms:x,vertexTextures:w,maxSamples:A}}function s_(i){const t=this;let e=null,n=0,s=!1,r=!1;const a=new as,o=new Kt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){const f=u.length!==0||d||n!==0||s;return s=d,n=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){e=h(u,d,0)},this.setState=function(u,d,f){const g=u.clippingPlanes,_=u.clipIntersection,m=u.clipShadows,p=i.get(u);if(!s||g===null||g.length===0||r&&!m)r?h(null):c();else{const v=r?0:n,y=v*4;let x=p.clippingState||null;l.value=x,x=h(g,d,y,f);for(let w=0;w!==y;++w)x[w]=e[w];p.clippingState=x,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=v}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,d,f,g){const _=u!==null?u.length:0;let m=null;if(_!==0){if(m=l.value,g!==!0||m===null){const p=f+_*4,v=d.matrixWorldInverse;o.getNormalMatrix(v),(m===null||m.length<p)&&(m=new Float32Array(p));for(let y=0,x=f;y!==_;++y,x+=4)a.copy(u[y]).applyMatrix4(v,o),a.normal.toArray(m,x),m[x+3]=a.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,m}}function r_(i){let t=new WeakMap;function e(a,o){return o===hl?a.mapping=Qs:o===ul&&(a.mapping=tr),a}function n(a){if(a&&a.isTexture){const o=a.mapping;if(o===hl||o===ul)if(t.has(a)){const l=t.get(a).texture;return e(l,a.mapping)}else{const l=a.image;if(l&&l.height>0){const c=new xp(l.height);return c.fromEquirectangularTexture(i,a),t.set(a,c),a.addEventListener("dispose",s),e(c.texture,a.mapping)}else return null}}return a}function s(a){const o=a.target;o.removeEventListener("dispose",s);const l=t.get(o);l!==void 0&&(t.delete(o),l.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}const Xs=4,Lh=[.125,.215,.35,.446,.526,.582],hs=20,Ho=new dd,kh=new bt;let Vo=null,Wo=0,Xo=0,qo=!1;const os=(1+Math.sqrt(5))/2,Bs=1/os,Ih=[new L(-os,Bs,0),new L(os,Bs,0),new L(-Bs,0,os),new L(Bs,0,os),new L(0,os,-Bs),new L(0,os,Bs),new L(-1,1,-1),new L(1,1,-1),new L(-1,1,1),new L(1,1,1)],a_=new L;class Nh{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100,r={}){const{size:a=256,position:o=a_}=r;Vo=this._renderer.getRenderTarget(),Wo=this._renderer.getActiveCubeFace(),Xo=this._renderer.getActiveMipmapLevel(),qo=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);const l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(t,n,s,l,o),e>0&&this._blur(l,0,0,e),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Bh(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Uh(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Vo,Wo,Xo),this._renderer.xr.enabled=qo,t.scissorTest=!1,Ma(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Qs||t.mapping===tr?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Vo=this._renderer.getRenderTarget(),Wo=this._renderer.getActiveCubeFace(),Xo=this._renderer.getActiveMipmapLevel(),qo=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:Mn,minFilter:Mn,generateMipmaps:!1,type:Gr,format:zn,colorSpace:ir,depthBuffer:!1},s=Oh(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Oh(t,e,n);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=o_(r)),this._blurMaterial=l_(r,t,e)}return s}_compileMaterial(t){const e=new nt(this._lodPlanes[0],t);this._renderer.compile(e,Ho)}_sceneToCubeUV(t,e,n,s,r){const l=new vn(90,1,e,n),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,d=u.autoClear,f=u.toneMapping;u.getClearColor(kh),u.toneMapping=Gi,u.autoClear=!1;const g=new ti({name:"PMREM.Background",side:yn,depthWrite:!1,depthTest:!1}),_=new nt(new wt,g);let m=!1;const p=t.background;p?p.isColor&&(g.color.copy(p),t.background=null,m=!0):(g.color.copy(kh),m=!0);for(let v=0;v<6;v++){const y=v%3;y===0?(l.up.set(0,c[v],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+h[v],r.y,r.z)):y===1?(l.up.set(0,0,c[v]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+h[v],r.z)):(l.up.set(0,c[v],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+h[v]));const x=this._cubeSize;Ma(s,y*x,v>2?x:0,x,x),u.setRenderTarget(s),m&&u.render(_,l),u.render(t,l)}_.geometry.dispose(),_.material.dispose(),u.toneMapping=f,u.autoClear=d,t.background=p}_textureToCubeUV(t,e){const n=this._renderer,s=t.mapping===Qs||t.mapping===tr;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Bh()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Uh());const r=s?this._cubemapMaterial:this._equirectMaterial,a=new nt(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=t;const l=this._cubeSize;Ma(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(a,Ho)}_applyPMREM(t){const e=this._renderer,n=e.autoClear;e.autoClear=!1;const s=this._lodPlanes.length;for(let r=1;r<s;r++){const a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=Ih[(s-r-1)%Ih.length];this._blur(t,r-1,r,a,o)}e.autoClear=n}_blur(t,e,n,s,r){const a=this._pingPongRenderTarget;this._halfBlur(t,a,e,n,s,"latitudinal",r),this._halfBlur(a,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,a,o){const l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,u=new nt(this._lodPlanes[s],c),d=c.uniforms,f=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*hs-1),_=r/g,m=isFinite(r)?1+Math.floor(h*_):hs;m>hs&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${hs}`);const p=[];let v=0;for(let E=0;E<hs;++E){const P=E/_,b=Math.exp(-P*P/2);p.push(b),E===0?v+=b:E<m&&(v+=2*b)}for(let E=0;E<p.length;E++)p[E]=p[E]/v;d.envMap.value=t.texture,d.samples.value=m,d.weights.value=p,d.latitudinal.value=a==="latitudinal",o&&(d.poleAxis.value=o);const{_lodMax:y}=this;d.dTheta.value=g,d.mipInt.value=y-n;const x=this._sizeLods[s],w=3*x*(s>y-Xs?s-y+Xs:0),A=4*(this._cubeSize-x);Ma(e,w,A,3*x,2*x),l.setRenderTarget(e),l.render(u,Ho)}}function o_(i){const t=[],e=[],n=[];let s=i;const r=i-Xs+1+Lh.length;for(let a=0;a<r;a++){const o=Math.pow(2,s);e.push(o);let l=1/o;a>i-Xs?l=Lh[a-i+Xs-1]:a===0&&(l=0),n.push(l);const c=1/(o-2),h=-c,u=1+c,d=[h,h,u,h,u,u,h,h,u,u,h,u],f=6,g=6,_=3,m=2,p=1,v=new Float32Array(_*g*f),y=new Float32Array(m*g*f),x=new Float32Array(p*g*f);for(let A=0;A<f;A++){const E=A%3*2/3-1,P=A>2?0:-1,b=[E,P,0,E+2/3,P,0,E+2/3,P+1,0,E,P,0,E+2/3,P+1,0,E,P+1,0];v.set(b,_*g*A),y.set(d,m*g*A);const S=[A,A,A,A,A,A];x.set(S,p*g*A)}const w=new an;w.setAttribute("position",new wn(v,_)),w.setAttribute("uv",new wn(y,m)),w.setAttribute("faceIndex",new wn(x,p)),t.push(w),s>Xs&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function Oh(i,t,e){const n=new Wi(i,t,e);return n.texture.mapping=Qa,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Ma(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function l_(i,t,e){const n=new Float32Array(hs),s=new L(0,1,0);return new Ci({name:"SphericalGaussianBlur",defines:{n:hs,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Ec(),fragmentShader:`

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
		`,blending:zi,depthTest:!1,depthWrite:!1})}function Uh(){return new Ci({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Ec(),fragmentShader:`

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
		`,blending:zi,depthTest:!1,depthWrite:!1})}function Bh(){return new Ci({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Ec(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:zi,depthTest:!1,depthWrite:!1})}function Ec(){return`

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
	`}function c_(i){let t=new WeakMap,e=null;function n(o){if(o&&o.isTexture){const l=o.mapping,c=l===hl||l===ul,h=l===Qs||l===tr;if(c||h){let u=t.get(o);const d=u!==void 0?u.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==d)return e===null&&(e=new Nh(i)),u=c?e.fromEquirectangular(o,u):e.fromCubemap(o,u),u.texture.pmremVersion=o.pmremVersion,t.set(o,u),u.texture;if(u!==void 0)return u.texture;{const f=o.image;return c&&f&&f.height>0||h&&f&&s(f)?(e===null&&(e=new Nh(i)),u=c?e.fromEquirectangular(o):e.fromCubemap(o),u.texture.pmremVersion=o.pmremVersion,t.set(o,u),o.addEventListener("dispose",r),u.texture):null}}}return o}function s(o){let l=0;const c=6;for(let h=0;h<c;h++)o[h]!==void 0&&l++;return l===c}function r(o){const l=o.target;l.removeEventListener("dispose",r);const c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function a(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:a}}function h_(i){const t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const s=e(n);return s===null&&rs("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function u_(i,t,e,n){const s={},r=new WeakMap;function a(u){const d=u.target;d.index!==null&&t.remove(d.index);for(const g in d.attributes)t.remove(d.attributes[g]);d.removeEventListener("dispose",a),delete s[d.id];const f=r.get(d);f&&(t.remove(f),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function o(u,d){return s[d.id]===!0||(d.addEventListener("dispose",a),s[d.id]=!0,e.memory.geometries++),d}function l(u){const d=u.attributes;for(const f in d)t.update(d[f],i.ARRAY_BUFFER)}function c(u){const d=[],f=u.index,g=u.attributes.position;let _=0;if(f!==null){const v=f.array;_=f.version;for(let y=0,x=v.length;y<x;y+=3){const w=v[y+0],A=v[y+1],E=v[y+2];d.push(w,A,A,E,E,w)}}else if(g!==void 0){const v=g.array;_=g.version;for(let y=0,x=v.length/3-1;y<x;y+=3){const w=y+0,A=y+1,E=y+2;d.push(w,A,A,E,E,w)}}else return;const m=new(Xu(d)?Ku:Yu)(d,1);m.version=_;const p=r.get(u);p&&t.remove(p),r.set(u,m)}function h(u){const d=r.get(u);if(d){const f=u.index;f!==null&&d.version<f.version&&c(u)}else c(u);return r.get(u)}return{get:o,update:l,getWireframeAttribute:h}}function d_(i,t,e){let n;function s(d){n=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function l(d,f){i.drawElements(n,f,r,d*a),e.update(f,n,1)}function c(d,f,g){g!==0&&(i.drawElementsInstanced(n,f,r,d*a,g),e.update(f,n,g))}function h(d,f,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,d,0,g);let m=0;for(let p=0;p<g;p++)m+=f[p];e.update(m,n,1)}function u(d,f,g,_){if(g===0)return;const m=t.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<d.length;p++)c(d[p]/a,f[p],_[p]);else{m.multiDrawElementsInstancedWEBGL(n,f,0,r,d,0,_,0,g);let p=0;for(let v=0;v<g;v++)p+=f[v]*_[v];e.update(p,n,1)}}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function f_(i){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function p_(i,t,e){const n=new WeakMap,s=new Ce;function r(a,o,l){const c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0;let d=n.get(o);if(d===void 0||d.count!==u){let S=function(){P.dispose(),n.delete(o),o.removeEventListener("dispose",S)};var f=S;d!==void 0&&d.texture.dispose();const g=o.morphAttributes.position!==void 0,_=o.morphAttributes.normal!==void 0,m=o.morphAttributes.color!==void 0,p=o.morphAttributes.position||[],v=o.morphAttributes.normal||[],y=o.morphAttributes.color||[];let x=0;g===!0&&(x=1),_===!0&&(x=2),m===!0&&(x=3);let w=o.attributes.position.count*x,A=1;w>t.maxTextureSize&&(A=Math.ceil(w/t.maxTextureSize),w=t.maxTextureSize);const E=new Float32Array(w*A*4*u),P=new qu(E,w,A,u);P.type=ii,P.needsUpdate=!0;const b=x*4;for(let R=0;R<u;R++){const D=p[R],I=v[R],V=y[R],q=w*A*4*R;for(let N=0;N<D.count;N++){const $=N*b;g===!0&&(s.fromBufferAttribute(D,N),E[q+$+0]=s.x,E[q+$+1]=s.y,E[q+$+2]=s.z,E[q+$+3]=0),_===!0&&(s.fromBufferAttribute(I,N),E[q+$+4]=s.x,E[q+$+5]=s.y,E[q+$+6]=s.z,E[q+$+7]=0),m===!0&&(s.fromBufferAttribute(V,N),E[q+$+8]=s.x,E[q+$+9]=s.y,E[q+$+10]=s.z,E[q+$+11]=V.itemSize===4?s.w:1)}}d={count:u,texture:P,size:new Tt(w,A)},n.set(o,d),o.addEventListener("dispose",S)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let g=0;for(let m=0;m<c.length;m++)g+=c[m];const _=o.morphTargetsRelative?1:1-g;l.getUniforms().setValue(i,"morphTargetBaseInfluence",_),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",d.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function m_(i,t,e,n){let s=new WeakMap;function r(l){const c=n.render.frame,h=l.geometry,u=t.get(l,h);if(s.get(u)!==c&&(t.update(u),s.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),s.get(l)!==c&&(e.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){const d=l.skeleton;s.get(d)!==c&&(d.update(),s.set(d,c))}return u}function a(){s=new WeakMap}function o(l){const c=l.target;c.removeEventListener("dispose",o),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:a}}const pd=new mn,Fh=new id(1,1),md=new qu,gd=new ip,_d=new ju,zh=[],Gh=[],Hh=new Float32Array(16),Vh=new Float32Array(9),Wh=new Float32Array(4);function lr(i,t,e){const n=i[0];if(n<=0||n>0)return i;const s=t*e;let r=zh[s];if(r===void 0&&(r=new Float32Array(s),zh[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function tn(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function en(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function io(i,t){let e=Gh[t];e===void 0&&(e=new Int32Array(t),Gh[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function g_(i,t){const e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function __(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(tn(e,t))return;i.uniform2fv(this.addr,t),en(e,t)}}function v_(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(tn(e,t))return;i.uniform3fv(this.addr,t),en(e,t)}}function y_(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(tn(e,t))return;i.uniform4fv(this.addr,t),en(e,t)}}function x_(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(tn(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),en(e,t)}else{if(tn(e,n))return;Wh.set(n),i.uniformMatrix2fv(this.addr,!1,Wh),en(e,n)}}function b_(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(tn(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),en(e,t)}else{if(tn(e,n))return;Vh.set(n),i.uniformMatrix3fv(this.addr,!1,Vh),en(e,n)}}function S_(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(tn(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),en(e,t)}else{if(tn(e,n))return;Hh.set(n),i.uniformMatrix4fv(this.addr,!1,Hh),en(e,n)}}function M_(i,t){const e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function w_(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(tn(e,t))return;i.uniform2iv(this.addr,t),en(e,t)}}function T_(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(tn(e,t))return;i.uniform3iv(this.addr,t),en(e,t)}}function E_(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(tn(e,t))return;i.uniform4iv(this.addr,t),en(e,t)}}function A_(i,t){const e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function C_(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(tn(e,t))return;i.uniform2uiv(this.addr,t),en(e,t)}}function R_(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(tn(e,t))return;i.uniform3uiv(this.addr,t),en(e,t)}}function P_(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(tn(e,t))return;i.uniform4uiv(this.addr,t),en(e,t)}}function D_(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(Fh.compareFunction=Wu,r=Fh):r=pd,e.setTexture2D(t||r,s)}function L_(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||gd,s)}function k_(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||_d,s)}function I_(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||md,s)}function N_(i){switch(i){case 5126:return g_;case 35664:return __;case 35665:return v_;case 35666:return y_;case 35674:return x_;case 35675:return b_;case 35676:return S_;case 5124:case 35670:return M_;case 35667:case 35671:return w_;case 35668:case 35672:return T_;case 35669:case 35673:return E_;case 5125:return A_;case 36294:return C_;case 36295:return R_;case 36296:return P_;case 35678:case 36198:case 36298:case 36306:case 35682:return D_;case 35679:case 36299:case 36307:return L_;case 35680:case 36300:case 36308:case 36293:return k_;case 36289:case 36303:case 36311:case 36292:return I_}}function O_(i,t){i.uniform1fv(this.addr,t)}function U_(i,t){const e=lr(t,this.size,2);i.uniform2fv(this.addr,e)}function B_(i,t){const e=lr(t,this.size,3);i.uniform3fv(this.addr,e)}function F_(i,t){const e=lr(t,this.size,4);i.uniform4fv(this.addr,e)}function z_(i,t){const e=lr(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function G_(i,t){const e=lr(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function H_(i,t){const e=lr(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function V_(i,t){i.uniform1iv(this.addr,t)}function W_(i,t){i.uniform2iv(this.addr,t)}function X_(i,t){i.uniform3iv(this.addr,t)}function q_(i,t){i.uniform4iv(this.addr,t)}function $_(i,t){i.uniform1uiv(this.addr,t)}function Y_(i,t){i.uniform2uiv(this.addr,t)}function K_(i,t){i.uniform3uiv(this.addr,t)}function Z_(i,t){i.uniform4uiv(this.addr,t)}function J_(i,t,e){const n=this.cache,s=t.length,r=io(e,s);tn(n,r)||(i.uniform1iv(this.addr,r),en(n,r));for(let a=0;a!==s;++a)e.setTexture2D(t[a]||pd,r[a])}function j_(i,t,e){const n=this.cache,s=t.length,r=io(e,s);tn(n,r)||(i.uniform1iv(this.addr,r),en(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||gd,r[a])}function Q_(i,t,e){const n=this.cache,s=t.length,r=io(e,s);tn(n,r)||(i.uniform1iv(this.addr,r),en(n,r));for(let a=0;a!==s;++a)e.setTextureCube(t[a]||_d,r[a])}function tv(i,t,e){const n=this.cache,s=t.length,r=io(e,s);tn(n,r)||(i.uniform1iv(this.addr,r),en(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||md,r[a])}function ev(i){switch(i){case 5126:return O_;case 35664:return U_;case 35665:return B_;case 35666:return F_;case 35674:return z_;case 35675:return G_;case 35676:return H_;case 5124:case 35670:return V_;case 35667:case 35671:return W_;case 35668:case 35672:return X_;case 35669:case 35673:return q_;case 5125:return $_;case 36294:return Y_;case 36295:return K_;case 36296:return Z_;case 35678:case 36198:case 36298:case 36306:case 35682:return J_;case 35679:case 36299:case 36307:return j_;case 35680:case 36300:case 36308:case 36293:return Q_;case 36289:case 36303:case 36311:case 36292:return tv}}class nv{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=N_(e.type)}}class iv{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=ev(e.type)}}class sv{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const s=this.seq;for(let r=0,a=s.length;r!==a;++r){const o=s[r];o.setValue(t,e[o.id],n)}}}const $o=/(\w+)(\])?(\[|\.)?/g;function Xh(i,t){i.seq.push(t),i.map[t.id]=t}function rv(i,t,e){const n=i.name,s=n.length;for($o.lastIndex=0;;){const r=$o.exec(n),a=$o.lastIndex;let o=r[1];const l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){Xh(e,c===void 0?new nv(o,i,t):new iv(o,i,t));break}else{let u=e.map[o];u===void 0&&(u=new sv(o),Xh(e,u)),e=u}}}class Ua{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){const r=t.getActiveUniform(e,s),a=t.getUniformLocation(e,r.name);rv(r,a,this)}}setValue(t,e,n,s){const r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){const s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){const o=e[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){const n=[];for(let s=0,r=t.length;s!==r;++s){const a=t[s];a.id in e&&n.push(a)}return n}}function qh(i,t,e){const n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}const av=37297;let ov=0;function lv(i,t){const e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){const o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}const $h=new Kt;function cv(i){ve._getMatrix($h,ve.workingColorSpace,i);const t=`mat3( ${$h.elements.map(e=>e.toFixed(4))} )`;switch(ve.getTransfer(i)){case Wa:return[t,"LinearTransferOETF"];case Ae:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Yh(i,t,e){const n=i.getShaderParameter(t,i.COMPILE_STATUS),s=i.getShaderInfoLog(t).trim();if(n&&s==="")return"";const r=/ERROR: 0:(\d+)/.exec(s);if(r){const a=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+lv(i.getShaderSource(t),a)}else return s}function hv(i,t){const e=cv(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function uv(i,t){let e;switch(t){case mf:e="Linear";break;case gf:e="Reinhard";break;case _f:e="Cineon";break;case Lu:e="ACESFilmic";break;case yf:e="AgX";break;case xf:e="Neutral";break;case vf:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const wa=new L;function dv(){ve.getLuminanceCoefficients(wa);const i=wa.x.toFixed(4),t=wa.y.toFixed(4),e=wa.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function fv(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ar).join(`
`)}function pv(i){const t=[];for(const e in i){const n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function mv(i,t){const e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){const r=i.getActiveAttrib(t,s),a=r.name;let o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function Ar(i){return i!==""}function Kh(i,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Zh(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const gv=/^[ \t]*#include +<([\w\d./]+)>/gm;function Wl(i){return i.replace(gv,vv)}const _v=new Map;function vv(i,t){let e=Qt[t];if(e===void 0){const n=_v.get(t);if(n!==void 0)e=Qt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return Wl(e)}const yv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Jh(i){return i.replace(yv,xv)}function xv(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function jh(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}function bv(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Ru?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===Pu?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===bi&&(t="SHADOWMAP_TYPE_VSM"),t}function Sv(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Qs:case tr:t="ENVMAP_TYPE_CUBE";break;case Qa:t="ENVMAP_TYPE_CUBE_UV";break}return t}function Mv(i){let t="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case tr:t="ENVMAP_MODE_REFRACTION";break}return t}function wv(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Du:t="ENVMAP_BLENDING_MULTIPLY";break;case ff:t="ENVMAP_BLENDING_MIX";break;case pf:t="ENVMAP_BLENDING_ADD";break}return t}function Tv(i){const t=i.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function Ev(i,t,e,n){const s=i.getContext(),r=e.defines;let a=e.vertexShader,o=e.fragmentShader;const l=bv(e),c=Sv(e),h=Mv(e),u=wv(e),d=Tv(e),f=fv(e),g=pv(r),_=s.createProgram();let m,p,v=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Ar).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Ar).join(`
`),p.length>0&&(p+=`
`)):(m=[jh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ar).join(`
`),p=[jh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Gi?"#define TONE_MAPPING":"",e.toneMapping!==Gi?Qt.tonemapping_pars_fragment:"",e.toneMapping!==Gi?uv("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Qt.colorspace_pars_fragment,hv("linearToOutputTexel",e.outputColorSpace),dv(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Ar).join(`
`)),a=Wl(a),a=Kh(a,e),a=Zh(a,e),o=Wl(o),o=Kh(o,e),o=Zh(o,e),a=Jh(a),o=Jh(o),e.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,m=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",e.glslVersion===Hc?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Hc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const y=v+m+a,x=v+p+o,w=qh(s,s.VERTEX_SHADER,y),A=qh(s,s.FRAGMENT_SHADER,x);s.attachShader(_,w),s.attachShader(_,A),e.index0AttributeName!==void 0?s.bindAttribLocation(_,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(_,0,"position"),s.linkProgram(_);function E(R){if(i.debug.checkShaderErrors){const D=s.getProgramInfoLog(_).trim(),I=s.getShaderInfoLog(w).trim(),V=s.getShaderInfoLog(A).trim();let q=!0,N=!0;if(s.getProgramParameter(_,s.LINK_STATUS)===!1)if(q=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,_,w,A);else{const $=Yh(s,w,"vertex"),z=Yh(s,A,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(_,s.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+D+`
`+$+`
`+z)}else D!==""?console.warn("THREE.WebGLProgram: Program Info Log:",D):(I===""||V==="")&&(N=!1);N&&(R.diagnostics={runnable:q,programLog:D,vertexShader:{log:I,prefix:m},fragmentShader:{log:V,prefix:p}})}s.deleteShader(w),s.deleteShader(A),P=new Ua(s,_),b=mv(s,_)}let P;this.getUniforms=function(){return P===void 0&&E(this),P};let b;this.getAttributes=function(){return b===void 0&&E(this),b};let S=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return S===!1&&(S=s.getProgramParameter(_,av)),S},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(_),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=ov++,this.cacheKey=t,this.usedTimes=1,this.program=_,this.vertexShader=w,this.fragmentShader=A,this}let Av=0;class Cv{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(t);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new Rv(t),e.set(t,n)),n}}class Rv{constructor(t){this.id=Av++,this.code=t,this.usedTimes=0}}function Pv(i,t,e,n,s,r,a){const o=new gc,l=new Cv,c=new Set,h=[],u=s.logarithmicDepthBuffer,d=s.vertexTextures;let f=s.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(b){return c.add(b),b===0?"uv":`uv${b}`}function m(b,S,R,D,I){const V=D.fog,q=I.geometry,N=b.isMeshStandardMaterial?D.environment:null,$=(b.isMeshStandardMaterial?e:t).get(b.envMap||N),z=$&&$.mapping===Qa?$.image.height:null,Q=g[b.type];b.precision!==null&&(f=s.getMaxPrecision(b.precision),f!==b.precision&&console.warn("THREE.WebGLProgram.getParameters:",b.precision,"not supported, using",f,"instead."));const J=q.morphAttributes.position||q.morphAttributes.normal||q.morphAttributes.color,ut=J!==void 0?J.length:0;let xt=0;q.morphAttributes.position!==void 0&&(xt=1),q.morphAttributes.normal!==void 0&&(xt=2),q.morphAttributes.color!==void 0&&(xt=3);let te,tt,et,pt;if(Q){const me=ei[Q];te=me.vertexShader,tt=me.fragmentShader}else te=b.vertexShader,tt=b.fragmentShader,l.update(b),et=l.getVertexShaderID(b),pt=l.getFragmentShaderID(b);const ht=i.getRenderTarget(),Lt=i.state.buffers.depth.getReversed(),Xt=I.isInstancedMesh===!0,Pt=I.isBatchedMesh===!0,pe=!!b.map,xe=!!b.matcap,Vt=!!$,k=!!b.aoMap,Ee=!!b.lightMap,Dt=!!b.bumpMap,Nt=!!b.normalMap,St=!!b.displacementMap,Yt=!!b.emissiveMap,Et=!!b.metalnessMap,C=!!b.roughnessMap,M=b.anisotropy>0,G=b.clearcoat>0,it=b.dispersion>0,st=b.iridescence>0,j=b.sheen>0,X=b.transmission>0,mt=M&&!!b.anisotropyMap,Ct=G&&!!b.clearcoatMap,re=G&&!!b.clearcoatNormalMap,dt=G&&!!b.clearcoatRoughnessMap,Rt=st&&!!b.iridescenceMap,Ut=st&&!!b.iridescenceThicknessMap,Ft=j&&!!b.sheenColorMap,At=j&&!!b.sheenRoughnessMap,se=!!b.specularMap,Wt=!!b.specularColorMap,Se=!!b.specularIntensityMap,O=X&&!!b.transmissionMap,B=X&&!!b.thicknessMap,K=!!b.gradientMap,rt=!!b.alphaMap,_t=b.alphaTest>0,yt=!!b.alphaHash,Gt=!!b.extensions;let Re=Gi;b.toneMapped&&(ht===null||ht.isXRRenderTarget===!0)&&(Re=i.toneMapping);const nn={shaderID:Q,shaderType:b.type,shaderName:b.name,vertexShader:te,fragmentShader:tt,defines:b.defines,customVertexShaderID:et,customFragmentShaderID:pt,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:f,batching:Pt,batchingColor:Pt&&I._colorsTexture!==null,instancing:Xt,instancingColor:Xt&&I.instanceColor!==null,instancingMorph:Xt&&I.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:ht===null?i.outputColorSpace:ht.isXRRenderTarget===!0?ht.texture.colorSpace:ir,alphaToCoverage:!!b.alphaToCoverage,map:pe,matcap:xe,envMap:Vt,envMapMode:Vt&&$.mapping,envMapCubeUVHeight:z,aoMap:k,lightMap:Ee,bumpMap:Dt,normalMap:Nt,displacementMap:d&&St,emissiveMap:Yt,normalMapObjectSpace:Nt&&b.normalMapType===wf,normalMapTangentSpace:Nt&&b.normalMapType===Vu,metalnessMap:Et,roughnessMap:C,anisotropy:M,anisotropyMap:mt,clearcoat:G,clearcoatMap:Ct,clearcoatNormalMap:re,clearcoatRoughnessMap:dt,dispersion:it,iridescence:st,iridescenceMap:Rt,iridescenceThicknessMap:Ut,sheen:j,sheenColorMap:Ft,sheenRoughnessMap:At,specularMap:se,specularColorMap:Wt,specularIntensityMap:Se,transmission:X,transmissionMap:O,thicknessMap:B,gradientMap:K,opaque:b.transparent===!1&&b.blending===qs&&b.alphaToCoverage===!1,alphaMap:rt,alphaTest:_t,alphaHash:yt,combine:b.combine,mapUv:pe&&_(b.map.channel),aoMapUv:k&&_(b.aoMap.channel),lightMapUv:Ee&&_(b.lightMap.channel),bumpMapUv:Dt&&_(b.bumpMap.channel),normalMapUv:Nt&&_(b.normalMap.channel),displacementMapUv:St&&_(b.displacementMap.channel),emissiveMapUv:Yt&&_(b.emissiveMap.channel),metalnessMapUv:Et&&_(b.metalnessMap.channel),roughnessMapUv:C&&_(b.roughnessMap.channel),anisotropyMapUv:mt&&_(b.anisotropyMap.channel),clearcoatMapUv:Ct&&_(b.clearcoatMap.channel),clearcoatNormalMapUv:re&&_(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:dt&&_(b.clearcoatRoughnessMap.channel),iridescenceMapUv:Rt&&_(b.iridescenceMap.channel),iridescenceThicknessMapUv:Ut&&_(b.iridescenceThicknessMap.channel),sheenColorMapUv:Ft&&_(b.sheenColorMap.channel),sheenRoughnessMapUv:At&&_(b.sheenRoughnessMap.channel),specularMapUv:se&&_(b.specularMap.channel),specularColorMapUv:Wt&&_(b.specularColorMap.channel),specularIntensityMapUv:Se&&_(b.specularIntensityMap.channel),transmissionMapUv:O&&_(b.transmissionMap.channel),thicknessMapUv:B&&_(b.thicknessMap.channel),alphaMapUv:rt&&_(b.alphaMap.channel),vertexTangents:!!q.attributes.tangent&&(Nt||M),vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!q.attributes.color&&q.attributes.color.itemSize===4,pointsUvs:I.isPoints===!0&&!!q.attributes.uv&&(pe||rt),fog:!!V,useFog:b.fog===!0,fogExp2:!!V&&V.isFogExp2,flatShading:b.flatShading===!0,sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:Lt,skinning:I.isSkinnedMesh===!0,morphTargets:q.morphAttributes.position!==void 0,morphNormals:q.morphAttributes.normal!==void 0,morphColors:q.morphAttributes.color!==void 0,morphTargetsCount:ut,morphTextureStride:xt,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:b.dithering,shadowMapEnabled:i.shadowMap.enabled&&R.length>0,shadowMapType:i.shadowMap.type,toneMapping:Re,decodeVideoTexture:pe&&b.map.isVideoTexture===!0&&ve.getTransfer(b.map.colorSpace)===Ae,decodeVideoTextureEmissive:Yt&&b.emissiveMap.isVideoTexture===!0&&ve.getTransfer(b.emissiveMap.colorSpace)===Ae,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===Bn,flipSided:b.side===yn,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:Gt&&b.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Gt&&b.extensions.multiDraw===!0||Pt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return nn.vertexUv1s=c.has(1),nn.vertexUv2s=c.has(2),nn.vertexUv3s=c.has(3),c.clear(),nn}function p(b){const S=[];if(b.shaderID?S.push(b.shaderID):(S.push(b.customVertexShaderID),S.push(b.customFragmentShaderID)),b.defines!==void 0)for(const R in b.defines)S.push(R),S.push(b.defines[R]);return b.isRawShaderMaterial===!1&&(v(S,b),y(S,b),S.push(i.outputColorSpace)),S.push(b.customProgramCacheKey),S.join()}function v(b,S){b.push(S.precision),b.push(S.outputColorSpace),b.push(S.envMapMode),b.push(S.envMapCubeUVHeight),b.push(S.mapUv),b.push(S.alphaMapUv),b.push(S.lightMapUv),b.push(S.aoMapUv),b.push(S.bumpMapUv),b.push(S.normalMapUv),b.push(S.displacementMapUv),b.push(S.emissiveMapUv),b.push(S.metalnessMapUv),b.push(S.roughnessMapUv),b.push(S.anisotropyMapUv),b.push(S.clearcoatMapUv),b.push(S.clearcoatNormalMapUv),b.push(S.clearcoatRoughnessMapUv),b.push(S.iridescenceMapUv),b.push(S.iridescenceThicknessMapUv),b.push(S.sheenColorMapUv),b.push(S.sheenRoughnessMapUv),b.push(S.specularMapUv),b.push(S.specularColorMapUv),b.push(S.specularIntensityMapUv),b.push(S.transmissionMapUv),b.push(S.thicknessMapUv),b.push(S.combine),b.push(S.fogExp2),b.push(S.sizeAttenuation),b.push(S.morphTargetsCount),b.push(S.morphAttributeCount),b.push(S.numDirLights),b.push(S.numPointLights),b.push(S.numSpotLights),b.push(S.numSpotLightMaps),b.push(S.numHemiLights),b.push(S.numRectAreaLights),b.push(S.numDirLightShadows),b.push(S.numPointLightShadows),b.push(S.numSpotLightShadows),b.push(S.numSpotLightShadowsWithMaps),b.push(S.numLightProbes),b.push(S.shadowMapType),b.push(S.toneMapping),b.push(S.numClippingPlanes),b.push(S.numClipIntersection),b.push(S.depthPacking)}function y(b,S){o.disableAll(),S.supportsVertexTextures&&o.enable(0),S.instancing&&o.enable(1),S.instancingColor&&o.enable(2),S.instancingMorph&&o.enable(3),S.matcap&&o.enable(4),S.envMap&&o.enable(5),S.normalMapObjectSpace&&o.enable(6),S.normalMapTangentSpace&&o.enable(7),S.clearcoat&&o.enable(8),S.iridescence&&o.enable(9),S.alphaTest&&o.enable(10),S.vertexColors&&o.enable(11),S.vertexAlphas&&o.enable(12),S.vertexUv1s&&o.enable(13),S.vertexUv2s&&o.enable(14),S.vertexUv3s&&o.enable(15),S.vertexTangents&&o.enable(16),S.anisotropy&&o.enable(17),S.alphaHash&&o.enable(18),S.batching&&o.enable(19),S.dispersion&&o.enable(20),S.batchingColor&&o.enable(21),b.push(o.mask),o.disableAll(),S.fog&&o.enable(0),S.useFog&&o.enable(1),S.flatShading&&o.enable(2),S.logarithmicDepthBuffer&&o.enable(3),S.reverseDepthBuffer&&o.enable(4),S.skinning&&o.enable(5),S.morphTargets&&o.enable(6),S.morphNormals&&o.enable(7),S.morphColors&&o.enable(8),S.premultipliedAlpha&&o.enable(9),S.shadowMapEnabled&&o.enable(10),S.doubleSided&&o.enable(11),S.flipSided&&o.enable(12),S.useDepthPacking&&o.enable(13),S.dithering&&o.enable(14),S.transmission&&o.enable(15),S.sheen&&o.enable(16),S.opaque&&o.enable(17),S.pointsUvs&&o.enable(18),S.decodeVideoTexture&&o.enable(19),S.decodeVideoTextureEmissive&&o.enable(20),S.alphaToCoverage&&o.enable(21),b.push(o.mask)}function x(b){const S=g[b.type];let R;if(S){const D=ei[S];R=gp.clone(D.uniforms)}else R=b.uniforms;return R}function w(b,S){let R;for(let D=0,I=h.length;D<I;D++){const V=h[D];if(V.cacheKey===S){R=V,++R.usedTimes;break}}return R===void 0&&(R=new Ev(i,S,b,r),h.push(R)),R}function A(b){if(--b.usedTimes===0){const S=h.indexOf(b);h[S]=h[h.length-1],h.pop(),b.destroy()}}function E(b){l.remove(b)}function P(){l.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:x,acquireProgram:w,releaseProgram:A,releaseShaderCache:E,programs:h,dispose:P}}function Dv(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function Lv(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function Qh(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function tu(){const i=[];let t=0;const e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(u,d,f,g,_,m){let p=i[t];return p===void 0?(p={id:u.id,object:u,geometry:d,material:f,groupOrder:g,renderOrder:u.renderOrder,z:_,group:m},i[t]=p):(p.id=u.id,p.object=u,p.geometry=d,p.material=f,p.groupOrder=g,p.renderOrder=u.renderOrder,p.z=_,p.group=m),t++,p}function o(u,d,f,g,_,m){const p=a(u,d,f,g,_,m);f.transmission>0?n.push(p):f.transparent===!0?s.push(p):e.push(p)}function l(u,d,f,g,_,m){const p=a(u,d,f,g,_,m);f.transmission>0?n.unshift(p):f.transparent===!0?s.unshift(p):e.unshift(p)}function c(u,d){e.length>1&&e.sort(u||Lv),n.length>1&&n.sort(d||Qh),s.length>1&&s.sort(d||Qh)}function h(){for(let u=t,d=i.length;u<d;u++){const f=i[u];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:o,unshift:l,finish:h,sort:c}}function kv(){let i=new WeakMap;function t(n,s){const r=i.get(n);let a;return r===void 0?(a=new tu,i.set(n,[a])):s>=r.length?(a=new tu,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function Iv(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new L,color:new bt};break;case"SpotLight":e={position:new L,direction:new L,color:new bt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new L,color:new bt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new L,skyColor:new bt,groundColor:new bt};break;case"RectAreaLight":e={color:new bt,position:new L,halfWidth:new L,halfHeight:new L};break}return i[t.id]=e,e}}}function Nv(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Tt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Tt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Tt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}let Ov=0;function Uv(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function Bv(i){const t=new Iv,e=Nv(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new L);const s=new L,r=new ye,a=new ye;function o(c){let h=0,u=0,d=0;for(let b=0;b<9;b++)n.probe[b].set(0,0,0);let f=0,g=0,_=0,m=0,p=0,v=0,y=0,x=0,w=0,A=0,E=0;c.sort(Uv);for(let b=0,S=c.length;b<S;b++){const R=c[b],D=R.color,I=R.intensity,V=R.distance,q=R.shadow&&R.shadow.map?R.shadow.map.texture:null;if(R.isAmbientLight)h+=D.r*I,u+=D.g*I,d+=D.b*I;else if(R.isLightProbe){for(let N=0;N<9;N++)n.probe[N].addScaledVector(R.sh.coefficients[N],I);E++}else if(R.isDirectionalLight){const N=t.get(R);if(N.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){const $=R.shadow,z=e.get(R);z.shadowIntensity=$.intensity,z.shadowBias=$.bias,z.shadowNormalBias=$.normalBias,z.shadowRadius=$.radius,z.shadowMapSize=$.mapSize,n.directionalShadow[f]=z,n.directionalShadowMap[f]=q,n.directionalShadowMatrix[f]=R.shadow.matrix,v++}n.directional[f]=N,f++}else if(R.isSpotLight){const N=t.get(R);N.position.setFromMatrixPosition(R.matrixWorld),N.color.copy(D).multiplyScalar(I),N.distance=V,N.coneCos=Math.cos(R.angle),N.penumbraCos=Math.cos(R.angle*(1-R.penumbra)),N.decay=R.decay,n.spot[_]=N;const $=R.shadow;if(R.map&&(n.spotLightMap[w]=R.map,w++,$.updateMatrices(R),R.castShadow&&A++),n.spotLightMatrix[_]=$.matrix,R.castShadow){const z=e.get(R);z.shadowIntensity=$.intensity,z.shadowBias=$.bias,z.shadowNormalBias=$.normalBias,z.shadowRadius=$.radius,z.shadowMapSize=$.mapSize,n.spotShadow[_]=z,n.spotShadowMap[_]=q,x++}_++}else if(R.isRectAreaLight){const N=t.get(R);N.color.copy(D).multiplyScalar(I),N.halfWidth.set(R.width*.5,0,0),N.halfHeight.set(0,R.height*.5,0),n.rectArea[m]=N,m++}else if(R.isPointLight){const N=t.get(R);if(N.color.copy(R.color).multiplyScalar(R.intensity),N.distance=R.distance,N.decay=R.decay,R.castShadow){const $=R.shadow,z=e.get(R);z.shadowIntensity=$.intensity,z.shadowBias=$.bias,z.shadowNormalBias=$.normalBias,z.shadowRadius=$.radius,z.shadowMapSize=$.mapSize,z.shadowCameraNear=$.camera.near,z.shadowCameraFar=$.camera.far,n.pointShadow[g]=z,n.pointShadowMap[g]=q,n.pointShadowMatrix[g]=R.shadow.matrix,y++}n.point[g]=N,g++}else if(R.isHemisphereLight){const N=t.get(R);N.skyColor.copy(R.color).multiplyScalar(I),N.groundColor.copy(R.groundColor).multiplyScalar(I),n.hemi[p]=N,p++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=vt.LTC_FLOAT_1,n.rectAreaLTC2=vt.LTC_FLOAT_2):(n.rectAreaLTC1=vt.LTC_HALF_1,n.rectAreaLTC2=vt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;const P=n.hash;(P.directionalLength!==f||P.pointLength!==g||P.spotLength!==_||P.rectAreaLength!==m||P.hemiLength!==p||P.numDirectionalShadows!==v||P.numPointShadows!==y||P.numSpotShadows!==x||P.numSpotMaps!==w||P.numLightProbes!==E)&&(n.directional.length=f,n.spot.length=_,n.rectArea.length=m,n.point.length=g,n.hemi.length=p,n.directionalShadow.length=v,n.directionalShadowMap.length=v,n.pointShadow.length=y,n.pointShadowMap.length=y,n.spotShadow.length=x,n.spotShadowMap.length=x,n.directionalShadowMatrix.length=v,n.pointShadowMatrix.length=y,n.spotLightMatrix.length=x+w-A,n.spotLightMap.length=w,n.numSpotLightShadowsWithMaps=A,n.numLightProbes=E,P.directionalLength=f,P.pointLength=g,P.spotLength=_,P.rectAreaLength=m,P.hemiLength=p,P.numDirectionalShadows=v,P.numPointShadows=y,P.numSpotShadows=x,P.numSpotMaps=w,P.numLightProbes=E,n.version=Ov++)}function l(c,h){let u=0,d=0,f=0,g=0,_=0;const m=h.matrixWorldInverse;for(let p=0,v=c.length;p<v;p++){const y=c[p];if(y.isDirectionalLight){const x=n.directional[u];x.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),x.direction.sub(s),x.direction.transformDirection(m),u++}else if(y.isSpotLight){const x=n.spot[f];x.position.setFromMatrixPosition(y.matrixWorld),x.position.applyMatrix4(m),x.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),x.direction.sub(s),x.direction.transformDirection(m),f++}else if(y.isRectAreaLight){const x=n.rectArea[g];x.position.setFromMatrixPosition(y.matrixWorld),x.position.applyMatrix4(m),a.identity(),r.copy(y.matrixWorld),r.premultiply(m),a.extractRotation(r),x.halfWidth.set(y.width*.5,0,0),x.halfHeight.set(0,y.height*.5,0),x.halfWidth.applyMatrix4(a),x.halfHeight.applyMatrix4(a),g++}else if(y.isPointLight){const x=n.point[d];x.position.setFromMatrixPosition(y.matrixWorld),x.position.applyMatrix4(m),d++}else if(y.isHemisphereLight){const x=n.hemi[_];x.direction.setFromMatrixPosition(y.matrixWorld),x.direction.transformDirection(m),_++}}}return{setup:o,setupView:l,state:n}}function eu(i){const t=new Bv(i),e=[],n=[];function s(h){c.camera=h,e.length=0,n.length=0}function r(h){e.push(h)}function a(h){n.push(h)}function o(){t.setup(e)}function l(h){t.setupView(e,h)}const c={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:o,setupLightsView:l,pushLight:r,pushShadow:a}}function Fv(i){let t=new WeakMap;function e(s,r=0){const a=t.get(s);let o;return a===void 0?(o=new eu(i),t.set(s,[o])):r>=a.length?(o=new eu(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}const zv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Gv=`uniform sampler2D shadow_pass;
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
}`;function Hv(i,t,e){let n=new vc;const s=new Tt,r=new Tt,a=new Ce,o=new cm({depthPacking:Mf}),l=new hm,c={},h=e.maxTextureSize,u={[Vi]:yn,[yn]:Vi,[Bn]:Bn},d=new Ci({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Tt},radius:{value:4}},vertexShader:zv,fragmentShader:Gv}),f=d.clone();f.defines.HORIZONTAL_PASS=1;const g=new an;g.setAttribute("position",new wn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const _=new nt(g,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ru;let p=this.type;this.render=function(A,E,P){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||A.length===0)return;const b=i.getRenderTarget(),S=i.getActiveCubeFace(),R=i.getActiveMipmapLevel(),D=i.state;D.setBlending(zi),D.buffers.color.setClear(1,1,1,1),D.buffers.depth.setTest(!0),D.setScissorTest(!1);const I=p!==bi&&this.type===bi,V=p===bi&&this.type!==bi;for(let q=0,N=A.length;q<N;q++){const $=A[q],z=$.shadow;if(z===void 0){console.warn("THREE.WebGLShadowMap:",$,"has no shadow.");continue}if(z.autoUpdate===!1&&z.needsUpdate===!1)continue;s.copy(z.mapSize);const Q=z.getFrameExtents();if(s.multiply(Q),r.copy(z.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/Q.x),s.x=r.x*Q.x,z.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/Q.y),s.y=r.y*Q.y,z.mapSize.y=r.y)),z.map===null||I===!0||V===!0){const ut=this.type!==bi?{minFilter:kn,magFilter:kn}:{};z.map!==null&&z.map.dispose(),z.map=new Wi(s.x,s.y,ut),z.map.texture.name=$.name+".shadowMap",z.camera.updateProjectionMatrix()}i.setRenderTarget(z.map),i.clear();const J=z.getViewportCount();for(let ut=0;ut<J;ut++){const xt=z.getViewport(ut);a.set(r.x*xt.x,r.y*xt.y,r.x*xt.z,r.y*xt.w),D.viewport(a),z.updateMatrices($,ut),n=z.getFrustum(),x(E,P,z.camera,$,this.type)}z.isPointLightShadow!==!0&&this.type===bi&&v(z,P),z.needsUpdate=!1}p=this.type,m.needsUpdate=!1,i.setRenderTarget(b,S,R)};function v(A,E){const P=t.update(_);d.defines.VSM_SAMPLES!==A.blurSamples&&(d.defines.VSM_SAMPLES=A.blurSamples,f.defines.VSM_SAMPLES=A.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),A.mapPass===null&&(A.mapPass=new Wi(s.x,s.y)),d.uniforms.shadow_pass.value=A.map.texture,d.uniforms.resolution.value=A.mapSize,d.uniforms.radius.value=A.radius,i.setRenderTarget(A.mapPass),i.clear(),i.renderBufferDirect(E,null,P,d,_,null),f.uniforms.shadow_pass.value=A.mapPass.texture,f.uniforms.resolution.value=A.mapSize,f.uniforms.radius.value=A.radius,i.setRenderTarget(A.map),i.clear(),i.renderBufferDirect(E,null,P,f,_,null)}function y(A,E,P,b){let S=null;const R=P.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(R!==void 0)S=R;else if(S=P.isPointLight===!0?l:o,i.localClippingEnabled&&E.clipShadows===!0&&Array.isArray(E.clippingPlanes)&&E.clippingPlanes.length!==0||E.displacementMap&&E.displacementScale!==0||E.alphaMap&&E.alphaTest>0||E.map&&E.alphaTest>0){const D=S.uuid,I=E.uuid;let V=c[D];V===void 0&&(V={},c[D]=V);let q=V[I];q===void 0&&(q=S.clone(),V[I]=q,E.addEventListener("dispose",w)),S=q}if(S.visible=E.visible,S.wireframe=E.wireframe,b===bi?S.side=E.shadowSide!==null?E.shadowSide:E.side:S.side=E.shadowSide!==null?E.shadowSide:u[E.side],S.alphaMap=E.alphaMap,S.alphaTest=E.alphaTest,S.map=E.map,S.clipShadows=E.clipShadows,S.clippingPlanes=E.clippingPlanes,S.clipIntersection=E.clipIntersection,S.displacementMap=E.displacementMap,S.displacementScale=E.displacementScale,S.displacementBias=E.displacementBias,S.wireframeLinewidth=E.wireframeLinewidth,S.linewidth=E.linewidth,P.isPointLight===!0&&S.isMeshDistanceMaterial===!0){const D=i.properties.get(S);D.light=P}return S}function x(A,E,P,b,S){if(A.visible===!1)return;if(A.layers.test(E.layers)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&S===bi)&&(!A.frustumCulled||n.intersectsObject(A))){A.modelViewMatrix.multiplyMatrices(P.matrixWorldInverse,A.matrixWorld);const I=t.update(A),V=A.material;if(Array.isArray(V)){const q=I.groups;for(let N=0,$=q.length;N<$;N++){const z=q[N],Q=V[z.materialIndex];if(Q&&Q.visible){const J=y(A,Q,b,S);A.onBeforeShadow(i,A,E,P,I,J,z),i.renderBufferDirect(P,null,I,J,A,z),A.onAfterShadow(i,A,E,P,I,J,z)}}}else if(V.visible){const q=y(A,V,b,S);A.onBeforeShadow(i,A,E,P,I,q,null),i.renderBufferDirect(P,null,I,q,A,null),A.onAfterShadow(i,A,E,P,I,q,null)}}const D=A.children;for(let I=0,V=D.length;I<V;I++)x(D[I],E,P,b,S)}function w(A){A.target.removeEventListener("dispose",w);for(const P in c){const b=c[P],S=A.target.uuid;S in b&&(b[S].dispose(),delete b[S])}}}const Vv={[il]:sl,[rl]:ll,[al]:cl,[js]:ol,[sl]:il,[ll]:rl,[cl]:al,[ol]:js};function Wv(i,t){function e(){let O=!1;const B=new Ce;let K=null;const rt=new Ce(0,0,0,0);return{setMask:function(_t){K!==_t&&!O&&(i.colorMask(_t,_t,_t,_t),K=_t)},setLocked:function(_t){O=_t},setClear:function(_t,yt,Gt,Re,nn){nn===!0&&(_t*=Re,yt*=Re,Gt*=Re),B.set(_t,yt,Gt,Re),rt.equals(B)===!1&&(i.clearColor(_t,yt,Gt,Re),rt.copy(B))},reset:function(){O=!1,K=null,rt.set(-1,0,0,0)}}}function n(){let O=!1,B=!1,K=null,rt=null,_t=null;return{setReversed:function(yt){if(B!==yt){const Gt=t.get("EXT_clip_control");B?Gt.clipControlEXT(Gt.LOWER_LEFT_EXT,Gt.ZERO_TO_ONE_EXT):Gt.clipControlEXT(Gt.LOWER_LEFT_EXT,Gt.NEGATIVE_ONE_TO_ONE_EXT);const Re=_t;_t=null,this.setClear(Re)}B=yt},getReversed:function(){return B},setTest:function(yt){yt?ht(i.DEPTH_TEST):Lt(i.DEPTH_TEST)},setMask:function(yt){K!==yt&&!O&&(i.depthMask(yt),K=yt)},setFunc:function(yt){if(B&&(yt=Vv[yt]),rt!==yt){switch(yt){case il:i.depthFunc(i.NEVER);break;case sl:i.depthFunc(i.ALWAYS);break;case rl:i.depthFunc(i.LESS);break;case js:i.depthFunc(i.LEQUAL);break;case al:i.depthFunc(i.EQUAL);break;case ol:i.depthFunc(i.GEQUAL);break;case ll:i.depthFunc(i.GREATER);break;case cl:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}rt=yt}},setLocked:function(yt){O=yt},setClear:function(yt){_t!==yt&&(B&&(yt=1-yt),i.clearDepth(yt),_t=yt)},reset:function(){O=!1,K=null,rt=null,_t=null,B=!1}}}function s(){let O=!1,B=null,K=null,rt=null,_t=null,yt=null,Gt=null,Re=null,nn=null;return{setTest:function(me){O||(me?ht(i.STENCIL_TEST):Lt(i.STENCIL_TEST))},setMask:function(me){B!==me&&!O&&(i.stencilMask(me),B=me)},setFunc:function(me,Tn,Hn){(K!==me||rt!==Tn||_t!==Hn)&&(i.stencilFunc(me,Tn,Hn),K=me,rt=Tn,_t=Hn)},setOp:function(me,Tn,Hn){(yt!==me||Gt!==Tn||Re!==Hn)&&(i.stencilOp(me,Tn,Hn),yt=me,Gt=Tn,Re=Hn)},setLocked:function(me){O=me},setClear:function(me){nn!==me&&(i.clearStencil(me),nn=me)},reset:function(){O=!1,B=null,K=null,rt=null,_t=null,yt=null,Gt=null,Re=null,nn=null}}}const r=new e,a=new n,o=new s,l=new WeakMap,c=new WeakMap;let h={},u={},d=new WeakMap,f=[],g=null,_=!1,m=null,p=null,v=null,y=null,x=null,w=null,A=null,E=new bt(0,0,0),P=0,b=!1,S=null,R=null,D=null,I=null,V=null;const q=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let N=!1,$=0;const z=i.getParameter(i.VERSION);z.indexOf("WebGL")!==-1?($=parseFloat(/^WebGL (\d)/.exec(z)[1]),N=$>=1):z.indexOf("OpenGL ES")!==-1&&($=parseFloat(/^OpenGL ES (\d)/.exec(z)[1]),N=$>=2);let Q=null,J={};const ut=i.getParameter(i.SCISSOR_BOX),xt=i.getParameter(i.VIEWPORT),te=new Ce().fromArray(ut),tt=new Ce().fromArray(xt);function et(O,B,K,rt){const _t=new Uint8Array(4),yt=i.createTexture();i.bindTexture(O,yt),i.texParameteri(O,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(O,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Gt=0;Gt<K;Gt++)O===i.TEXTURE_3D||O===i.TEXTURE_2D_ARRAY?i.texImage3D(B,0,i.RGBA,1,1,rt,0,i.RGBA,i.UNSIGNED_BYTE,_t):i.texImage2D(B+Gt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,_t);return yt}const pt={};pt[i.TEXTURE_2D]=et(i.TEXTURE_2D,i.TEXTURE_2D,1),pt[i.TEXTURE_CUBE_MAP]=et(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),pt[i.TEXTURE_2D_ARRAY]=et(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),pt[i.TEXTURE_3D]=et(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),ht(i.DEPTH_TEST),a.setFunc(js),Dt(!1),Nt(Bc),ht(i.CULL_FACE),k(zi);function ht(O){h[O]!==!0&&(i.enable(O),h[O]=!0)}function Lt(O){h[O]!==!1&&(i.disable(O),h[O]=!1)}function Xt(O,B){return u[O]!==B?(i.bindFramebuffer(O,B),u[O]=B,O===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=B),O===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=B),!0):!1}function Pt(O,B){let K=f,rt=!1;if(O){K=d.get(B),K===void 0&&(K=[],d.set(B,K));const _t=O.textures;if(K.length!==_t.length||K[0]!==i.COLOR_ATTACHMENT0){for(let yt=0,Gt=_t.length;yt<Gt;yt++)K[yt]=i.COLOR_ATTACHMENT0+yt;K.length=_t.length,rt=!0}}else K[0]!==i.BACK&&(K[0]=i.BACK,rt=!0);rt&&i.drawBuffers(K)}function pe(O){return g!==O?(i.useProgram(O),g=O,!0):!1}const xe={[cs]:i.FUNC_ADD,[Kd]:i.FUNC_SUBTRACT,[Zd]:i.FUNC_REVERSE_SUBTRACT};xe[Jd]=i.MIN,xe[jd]=i.MAX;const Vt={[Qd]:i.ZERO,[tf]:i.ONE,[ef]:i.SRC_COLOR,[el]:i.SRC_ALPHA,[lf]:i.SRC_ALPHA_SATURATE,[af]:i.DST_COLOR,[sf]:i.DST_ALPHA,[nf]:i.ONE_MINUS_SRC_COLOR,[nl]:i.ONE_MINUS_SRC_ALPHA,[of]:i.ONE_MINUS_DST_COLOR,[rf]:i.ONE_MINUS_DST_ALPHA,[cf]:i.CONSTANT_COLOR,[hf]:i.ONE_MINUS_CONSTANT_COLOR,[uf]:i.CONSTANT_ALPHA,[df]:i.ONE_MINUS_CONSTANT_ALPHA};function k(O,B,K,rt,_t,yt,Gt,Re,nn,me){if(O===zi){_===!0&&(Lt(i.BLEND),_=!1);return}if(_===!1&&(ht(i.BLEND),_=!0),O!==Yd){if(O!==m||me!==b){if((p!==cs||x!==cs)&&(i.blendEquation(i.FUNC_ADD),p=cs,x=cs),me)switch(O){case qs:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Va:i.blendFunc(i.ONE,i.ONE);break;case Fc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case zc:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",O);break}else switch(O){case qs:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Va:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case Fc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case zc:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",O);break}v=null,y=null,w=null,A=null,E.set(0,0,0),P=0,m=O,b=me}return}_t=_t||B,yt=yt||K,Gt=Gt||rt,(B!==p||_t!==x)&&(i.blendEquationSeparate(xe[B],xe[_t]),p=B,x=_t),(K!==v||rt!==y||yt!==w||Gt!==A)&&(i.blendFuncSeparate(Vt[K],Vt[rt],Vt[yt],Vt[Gt]),v=K,y=rt,w=yt,A=Gt),(Re.equals(E)===!1||nn!==P)&&(i.blendColor(Re.r,Re.g,Re.b,nn),E.copy(Re),P=nn),m=O,b=!1}function Ee(O,B){O.side===Bn?Lt(i.CULL_FACE):ht(i.CULL_FACE);let K=O.side===yn;B&&(K=!K),Dt(K),O.blending===qs&&O.transparent===!1?k(zi):k(O.blending,O.blendEquation,O.blendSrc,O.blendDst,O.blendEquationAlpha,O.blendSrcAlpha,O.blendDstAlpha,O.blendColor,O.blendAlpha,O.premultipliedAlpha),a.setFunc(O.depthFunc),a.setTest(O.depthTest),a.setMask(O.depthWrite),r.setMask(O.colorWrite);const rt=O.stencilWrite;o.setTest(rt),rt&&(o.setMask(O.stencilWriteMask),o.setFunc(O.stencilFunc,O.stencilRef,O.stencilFuncMask),o.setOp(O.stencilFail,O.stencilZFail,O.stencilZPass)),Yt(O.polygonOffset,O.polygonOffsetFactor,O.polygonOffsetUnits),O.alphaToCoverage===!0?ht(i.SAMPLE_ALPHA_TO_COVERAGE):Lt(i.SAMPLE_ALPHA_TO_COVERAGE)}function Dt(O){S!==O&&(O?i.frontFace(i.CW):i.frontFace(i.CCW),S=O)}function Nt(O){O!==qd?(ht(i.CULL_FACE),O!==R&&(O===Bc?i.cullFace(i.BACK):O===$d?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Lt(i.CULL_FACE),R=O}function St(O){O!==D&&(N&&i.lineWidth(O),D=O)}function Yt(O,B,K){O?(ht(i.POLYGON_OFFSET_FILL),(I!==B||V!==K)&&(i.polygonOffset(B,K),I=B,V=K)):Lt(i.POLYGON_OFFSET_FILL)}function Et(O){O?ht(i.SCISSOR_TEST):Lt(i.SCISSOR_TEST)}function C(O){O===void 0&&(O=i.TEXTURE0+q-1),Q!==O&&(i.activeTexture(O),Q=O)}function M(O,B,K){K===void 0&&(Q===null?K=i.TEXTURE0+q-1:K=Q);let rt=J[K];rt===void 0&&(rt={type:void 0,texture:void 0},J[K]=rt),(rt.type!==O||rt.texture!==B)&&(Q!==K&&(i.activeTexture(K),Q=K),i.bindTexture(O,B||pt[O]),rt.type=O,rt.texture=B)}function G(){const O=J[Q];O!==void 0&&O.type!==void 0&&(i.bindTexture(O.type,null),O.type=void 0,O.texture=void 0)}function it(){try{i.compressedTexImage2D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function st(){try{i.compressedTexImage3D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function j(){try{i.texSubImage2D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function X(){try{i.texSubImage3D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function mt(){try{i.compressedTexSubImage2D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Ct(){try{i.compressedTexSubImage3D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function re(){try{i.texStorage2D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function dt(){try{i.texStorage3D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Rt(){try{i.texImage2D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Ut(){try{i.texImage3D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Ft(O){te.equals(O)===!1&&(i.scissor(O.x,O.y,O.z,O.w),te.copy(O))}function At(O){tt.equals(O)===!1&&(i.viewport(O.x,O.y,O.z,O.w),tt.copy(O))}function se(O,B){let K=c.get(B);K===void 0&&(K=new WeakMap,c.set(B,K));let rt=K.get(O);rt===void 0&&(rt=i.getUniformBlockIndex(B,O.name),K.set(O,rt))}function Wt(O,B){const rt=c.get(B).get(O);l.get(B)!==rt&&(i.uniformBlockBinding(B,rt,O.__bindingPointIndex),l.set(B,rt))}function Se(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},Q=null,J={},u={},d=new WeakMap,f=[],g=null,_=!1,m=null,p=null,v=null,y=null,x=null,w=null,A=null,E=new bt(0,0,0),P=0,b=!1,S=null,R=null,D=null,I=null,V=null,te.set(0,0,i.canvas.width,i.canvas.height),tt.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:ht,disable:Lt,bindFramebuffer:Xt,drawBuffers:Pt,useProgram:pe,setBlending:k,setMaterial:Ee,setFlipSided:Dt,setCullFace:Nt,setLineWidth:St,setPolygonOffset:Yt,setScissorTest:Et,activeTexture:C,bindTexture:M,unbindTexture:G,compressedTexImage2D:it,compressedTexImage3D:st,texImage2D:Rt,texImage3D:Ut,updateUBOMapping:se,uniformBlockBinding:Wt,texStorage2D:re,texStorage3D:dt,texSubImage2D:j,texSubImage3D:X,compressedTexSubImage2D:mt,compressedTexSubImage3D:Ct,scissor:Ft,viewport:At,reset:Se}}function Xv(i,t,e,n,s,r,a){const o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Tt,h=new WeakMap;let u;const d=new WeakMap;let f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(C,M){return f?new OffscreenCanvas(C,M):qa("canvas")}function _(C,M,G){let it=1;const st=Et(C);if((st.width>G||st.height>G)&&(it=G/Math.max(st.width,st.height)),it<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){const j=Math.floor(it*st.width),X=Math.floor(it*st.height);u===void 0&&(u=g(j,X));const mt=M?g(j,X):u;return mt.width=j,mt.height=X,mt.getContext("2d").drawImage(C,0,0,j,X),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+st.width+"x"+st.height+") to ("+j+"x"+X+")."),mt}else return"data"in C&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+st.width+"x"+st.height+")."),C;return C}function m(C){return C.generateMipmaps}function p(C){i.generateMipmap(C)}function v(C){return C.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?i.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function y(C,M,G,it,st=!1){if(C!==null){if(i[C]!==void 0)return i[C];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let j=M;if(M===i.RED&&(G===i.FLOAT&&(j=i.R32F),G===i.HALF_FLOAT&&(j=i.R16F),G===i.UNSIGNED_BYTE&&(j=i.R8)),M===i.RED_INTEGER&&(G===i.UNSIGNED_BYTE&&(j=i.R8UI),G===i.UNSIGNED_SHORT&&(j=i.R16UI),G===i.UNSIGNED_INT&&(j=i.R32UI),G===i.BYTE&&(j=i.R8I),G===i.SHORT&&(j=i.R16I),G===i.INT&&(j=i.R32I)),M===i.RG&&(G===i.FLOAT&&(j=i.RG32F),G===i.HALF_FLOAT&&(j=i.RG16F),G===i.UNSIGNED_BYTE&&(j=i.RG8)),M===i.RG_INTEGER&&(G===i.UNSIGNED_BYTE&&(j=i.RG8UI),G===i.UNSIGNED_SHORT&&(j=i.RG16UI),G===i.UNSIGNED_INT&&(j=i.RG32UI),G===i.BYTE&&(j=i.RG8I),G===i.SHORT&&(j=i.RG16I),G===i.INT&&(j=i.RG32I)),M===i.RGB_INTEGER&&(G===i.UNSIGNED_BYTE&&(j=i.RGB8UI),G===i.UNSIGNED_SHORT&&(j=i.RGB16UI),G===i.UNSIGNED_INT&&(j=i.RGB32UI),G===i.BYTE&&(j=i.RGB8I),G===i.SHORT&&(j=i.RGB16I),G===i.INT&&(j=i.RGB32I)),M===i.RGBA_INTEGER&&(G===i.UNSIGNED_BYTE&&(j=i.RGBA8UI),G===i.UNSIGNED_SHORT&&(j=i.RGBA16UI),G===i.UNSIGNED_INT&&(j=i.RGBA32UI),G===i.BYTE&&(j=i.RGBA8I),G===i.SHORT&&(j=i.RGBA16I),G===i.INT&&(j=i.RGBA32I)),M===i.RGB&&G===i.UNSIGNED_INT_5_9_9_9_REV&&(j=i.RGB9_E5),M===i.RGBA){const X=st?Wa:ve.getTransfer(it);G===i.FLOAT&&(j=i.RGBA32F),G===i.HALF_FLOAT&&(j=i.RGBA16F),G===i.UNSIGNED_BYTE&&(j=X===Ae?i.SRGB8_ALPHA8:i.RGBA8),G===i.UNSIGNED_SHORT_4_4_4_4&&(j=i.RGBA4),G===i.UNSIGNED_SHORT_5_5_5_1&&(j=i.RGB5_A1)}return(j===i.R16F||j===i.R32F||j===i.RG16F||j===i.RG32F||j===i.RGBA16F||j===i.RGBA32F)&&t.get("EXT_color_buffer_float"),j}function x(C,M){let G;return C?M===null||M===fs||M===er?G=i.DEPTH24_STENCIL8:M===ii?G=i.DEPTH32F_STENCIL8:M===Ur&&(G=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):M===null||M===fs||M===er?G=i.DEPTH_COMPONENT24:M===ii?G=i.DEPTH_COMPONENT32F:M===Ur&&(G=i.DEPTH_COMPONENT16),G}function w(C,M){return m(C)===!0||C.isFramebufferTexture&&C.minFilter!==kn&&C.minFilter!==Mn?Math.log2(Math.max(M.width,M.height))+1:C.mipmaps!==void 0&&C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?M.mipmaps.length:1}function A(C){const M=C.target;M.removeEventListener("dispose",A),P(M),M.isVideoTexture&&h.delete(M)}function E(C){const M=C.target;M.removeEventListener("dispose",E),S(M)}function P(C){const M=n.get(C);if(M.__webglInit===void 0)return;const G=C.source,it=d.get(G);if(it){const st=it[M.__cacheKey];st.usedTimes--,st.usedTimes===0&&b(C),Object.keys(it).length===0&&d.delete(G)}n.remove(C)}function b(C){const M=n.get(C);i.deleteTexture(M.__webglTexture);const G=C.source,it=d.get(G);delete it[M.__cacheKey],a.memory.textures--}function S(C){const M=n.get(C);if(C.depthTexture&&(C.depthTexture.dispose(),n.remove(C.depthTexture)),C.isWebGLCubeRenderTarget)for(let it=0;it<6;it++){if(Array.isArray(M.__webglFramebuffer[it]))for(let st=0;st<M.__webglFramebuffer[it].length;st++)i.deleteFramebuffer(M.__webglFramebuffer[it][st]);else i.deleteFramebuffer(M.__webglFramebuffer[it]);M.__webglDepthbuffer&&i.deleteRenderbuffer(M.__webglDepthbuffer[it])}else{if(Array.isArray(M.__webglFramebuffer))for(let it=0;it<M.__webglFramebuffer.length;it++)i.deleteFramebuffer(M.__webglFramebuffer[it]);else i.deleteFramebuffer(M.__webglFramebuffer);if(M.__webglDepthbuffer&&i.deleteRenderbuffer(M.__webglDepthbuffer),M.__webglMultisampledFramebuffer&&i.deleteFramebuffer(M.__webglMultisampledFramebuffer),M.__webglColorRenderbuffer)for(let it=0;it<M.__webglColorRenderbuffer.length;it++)M.__webglColorRenderbuffer[it]&&i.deleteRenderbuffer(M.__webglColorRenderbuffer[it]);M.__webglDepthRenderbuffer&&i.deleteRenderbuffer(M.__webglDepthRenderbuffer)}const G=C.textures;for(let it=0,st=G.length;it<st;it++){const j=n.get(G[it]);j.__webglTexture&&(i.deleteTexture(j.__webglTexture),a.memory.textures--),n.remove(G[it])}n.remove(C)}let R=0;function D(){R=0}function I(){const C=R;return C>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+C+" texture units while this GPU supports only "+s.maxTextures),R+=1,C}function V(C){const M=[];return M.push(C.wrapS),M.push(C.wrapT),M.push(C.wrapR||0),M.push(C.magFilter),M.push(C.minFilter),M.push(C.anisotropy),M.push(C.internalFormat),M.push(C.format),M.push(C.type),M.push(C.generateMipmaps),M.push(C.premultiplyAlpha),M.push(C.flipY),M.push(C.unpackAlignment),M.push(C.colorSpace),M.join()}function q(C,M){const G=n.get(C);if(C.isVideoTexture&&St(C),C.isRenderTargetTexture===!1&&C.version>0&&G.__version!==C.version){const it=C.image;if(it===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(it.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{tt(G,C,M);return}}e.bindTexture(i.TEXTURE_2D,G.__webglTexture,i.TEXTURE0+M)}function N(C,M){const G=n.get(C);if(C.version>0&&G.__version!==C.version){tt(G,C,M);return}e.bindTexture(i.TEXTURE_2D_ARRAY,G.__webglTexture,i.TEXTURE0+M)}function $(C,M){const G=n.get(C);if(C.version>0&&G.__version!==C.version){tt(G,C,M);return}e.bindTexture(i.TEXTURE_3D,G.__webglTexture,i.TEXTURE0+M)}function z(C,M){const G=n.get(C);if(C.version>0&&G.__version!==C.version){et(G,C,M);return}e.bindTexture(i.TEXTURE_CUBE_MAP,G.__webglTexture,i.TEXTURE0+M)}const Q={[In]:i.REPEAT,[us]:i.CLAMP_TO_EDGE,[dl]:i.MIRRORED_REPEAT},J={[kn]:i.NEAREST,[bf]:i.NEAREST_MIPMAP_NEAREST,[Xr]:i.NEAREST_MIPMAP_LINEAR,[Mn]:i.LINEAR,[fo]:i.LINEAR_MIPMAP_NEAREST,[ds]:i.LINEAR_MIPMAP_LINEAR},ut={[Tf]:i.NEVER,[Df]:i.ALWAYS,[Ef]:i.LESS,[Wu]:i.LEQUAL,[Af]:i.EQUAL,[Pf]:i.GEQUAL,[Cf]:i.GREATER,[Rf]:i.NOTEQUAL};function xt(C,M){if(M.type===ii&&t.has("OES_texture_float_linear")===!1&&(M.magFilter===Mn||M.magFilter===fo||M.magFilter===Xr||M.magFilter===ds||M.minFilter===Mn||M.minFilter===fo||M.minFilter===Xr||M.minFilter===ds)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(C,i.TEXTURE_WRAP_S,Q[M.wrapS]),i.texParameteri(C,i.TEXTURE_WRAP_T,Q[M.wrapT]),(C===i.TEXTURE_3D||C===i.TEXTURE_2D_ARRAY)&&i.texParameteri(C,i.TEXTURE_WRAP_R,Q[M.wrapR]),i.texParameteri(C,i.TEXTURE_MAG_FILTER,J[M.magFilter]),i.texParameteri(C,i.TEXTURE_MIN_FILTER,J[M.minFilter]),M.compareFunction&&(i.texParameteri(C,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(C,i.TEXTURE_COMPARE_FUNC,ut[M.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(M.magFilter===kn||M.minFilter!==Xr&&M.minFilter!==ds||M.type===ii&&t.has("OES_texture_float_linear")===!1)return;if(M.anisotropy>1||n.get(M).__currentAnisotropy){const G=t.get("EXT_texture_filter_anisotropic");i.texParameterf(C,G.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(M.anisotropy,s.getMaxAnisotropy())),n.get(M).__currentAnisotropy=M.anisotropy}}}function te(C,M){let G=!1;C.__webglInit===void 0&&(C.__webglInit=!0,M.addEventListener("dispose",A));const it=M.source;let st=d.get(it);st===void 0&&(st={},d.set(it,st));const j=V(M);if(j!==C.__cacheKey){st[j]===void 0&&(st[j]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,G=!0),st[j].usedTimes++;const X=st[C.__cacheKey];X!==void 0&&(st[C.__cacheKey].usedTimes--,X.usedTimes===0&&b(M)),C.__cacheKey=j,C.__webglTexture=st[j].texture}return G}function tt(C,M,G){let it=i.TEXTURE_2D;(M.isDataArrayTexture||M.isCompressedArrayTexture)&&(it=i.TEXTURE_2D_ARRAY),M.isData3DTexture&&(it=i.TEXTURE_3D);const st=te(C,M),j=M.source;e.bindTexture(it,C.__webglTexture,i.TEXTURE0+G);const X=n.get(j);if(j.version!==X.__version||st===!0){e.activeTexture(i.TEXTURE0+G);const mt=ve.getPrimaries(ve.workingColorSpace),Ct=M.colorSpace===Fi?null:ve.getPrimaries(M.colorSpace),re=M.colorSpace===Fi||mt===Ct?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,M.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,M.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,re);let dt=_(M.image,!1,s.maxTextureSize);dt=Yt(M,dt);const Rt=r.convert(M.format,M.colorSpace),Ut=r.convert(M.type);let Ft=y(M.internalFormat,Rt,Ut,M.colorSpace,M.isVideoTexture);xt(it,M);let At;const se=M.mipmaps,Wt=M.isVideoTexture!==!0,Se=X.__version===void 0||st===!0,O=j.dataReady,B=w(M,dt);if(M.isDepthTexture)Ft=x(M.format===nr,M.type),Se&&(Wt?e.texStorage2D(i.TEXTURE_2D,1,Ft,dt.width,dt.height):e.texImage2D(i.TEXTURE_2D,0,Ft,dt.width,dt.height,0,Rt,Ut,null));else if(M.isDataTexture)if(se.length>0){Wt&&Se&&e.texStorage2D(i.TEXTURE_2D,B,Ft,se[0].width,se[0].height);for(let K=0,rt=se.length;K<rt;K++)At=se[K],Wt?O&&e.texSubImage2D(i.TEXTURE_2D,K,0,0,At.width,At.height,Rt,Ut,At.data):e.texImage2D(i.TEXTURE_2D,K,Ft,At.width,At.height,0,Rt,Ut,At.data);M.generateMipmaps=!1}else Wt?(Se&&e.texStorage2D(i.TEXTURE_2D,B,Ft,dt.width,dt.height),O&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,dt.width,dt.height,Rt,Ut,dt.data)):e.texImage2D(i.TEXTURE_2D,0,Ft,dt.width,dt.height,0,Rt,Ut,dt.data);else if(M.isCompressedTexture)if(M.isCompressedArrayTexture){Wt&&Se&&e.texStorage3D(i.TEXTURE_2D_ARRAY,B,Ft,se[0].width,se[0].height,dt.depth);for(let K=0,rt=se.length;K<rt;K++)if(At=se[K],M.format!==zn)if(Rt!==null)if(Wt){if(O)if(M.layerUpdates.size>0){const _t=Dh(At.width,At.height,M.format,M.type);for(const yt of M.layerUpdates){const Gt=At.data.subarray(yt*_t/At.data.BYTES_PER_ELEMENT,(yt+1)*_t/At.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,K,0,0,yt,At.width,At.height,1,Rt,Gt)}M.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,K,0,0,0,At.width,At.height,dt.depth,Rt,At.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,K,Ft,At.width,At.height,dt.depth,0,At.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Wt?O&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,K,0,0,0,At.width,At.height,dt.depth,Rt,Ut,At.data):e.texImage3D(i.TEXTURE_2D_ARRAY,K,Ft,At.width,At.height,dt.depth,0,Rt,Ut,At.data)}else{Wt&&Se&&e.texStorage2D(i.TEXTURE_2D,B,Ft,se[0].width,se[0].height);for(let K=0,rt=se.length;K<rt;K++)At=se[K],M.format!==zn?Rt!==null?Wt?O&&e.compressedTexSubImage2D(i.TEXTURE_2D,K,0,0,At.width,At.height,Rt,At.data):e.compressedTexImage2D(i.TEXTURE_2D,K,Ft,At.width,At.height,0,At.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Wt?O&&e.texSubImage2D(i.TEXTURE_2D,K,0,0,At.width,At.height,Rt,Ut,At.data):e.texImage2D(i.TEXTURE_2D,K,Ft,At.width,At.height,0,Rt,Ut,At.data)}else if(M.isDataArrayTexture)if(Wt){if(Se&&e.texStorage3D(i.TEXTURE_2D_ARRAY,B,Ft,dt.width,dt.height,dt.depth),O)if(M.layerUpdates.size>0){const K=Dh(dt.width,dt.height,M.format,M.type);for(const rt of M.layerUpdates){const _t=dt.data.subarray(rt*K/dt.data.BYTES_PER_ELEMENT,(rt+1)*K/dt.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,rt,dt.width,dt.height,1,Rt,Ut,_t)}M.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,dt.width,dt.height,dt.depth,Rt,Ut,dt.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,Ft,dt.width,dt.height,dt.depth,0,Rt,Ut,dt.data);else if(M.isData3DTexture)Wt?(Se&&e.texStorage3D(i.TEXTURE_3D,B,Ft,dt.width,dt.height,dt.depth),O&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,dt.width,dt.height,dt.depth,Rt,Ut,dt.data)):e.texImage3D(i.TEXTURE_3D,0,Ft,dt.width,dt.height,dt.depth,0,Rt,Ut,dt.data);else if(M.isFramebufferTexture){if(Se)if(Wt)e.texStorage2D(i.TEXTURE_2D,B,Ft,dt.width,dt.height);else{let K=dt.width,rt=dt.height;for(let _t=0;_t<B;_t++)e.texImage2D(i.TEXTURE_2D,_t,Ft,K,rt,0,Rt,Ut,null),K>>=1,rt>>=1}}else if(se.length>0){if(Wt&&Se){const K=Et(se[0]);e.texStorage2D(i.TEXTURE_2D,B,Ft,K.width,K.height)}for(let K=0,rt=se.length;K<rt;K++)At=se[K],Wt?O&&e.texSubImage2D(i.TEXTURE_2D,K,0,0,Rt,Ut,At):e.texImage2D(i.TEXTURE_2D,K,Ft,Rt,Ut,At);M.generateMipmaps=!1}else if(Wt){if(Se){const K=Et(dt);e.texStorage2D(i.TEXTURE_2D,B,Ft,K.width,K.height)}O&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,Rt,Ut,dt)}else e.texImage2D(i.TEXTURE_2D,0,Ft,Rt,Ut,dt);m(M)&&p(it),X.__version=j.version,M.onUpdate&&M.onUpdate(M)}C.__version=M.version}function et(C,M,G){if(M.image.length!==6)return;const it=te(C,M),st=M.source;e.bindTexture(i.TEXTURE_CUBE_MAP,C.__webglTexture,i.TEXTURE0+G);const j=n.get(st);if(st.version!==j.__version||it===!0){e.activeTexture(i.TEXTURE0+G);const X=ve.getPrimaries(ve.workingColorSpace),mt=M.colorSpace===Fi?null:ve.getPrimaries(M.colorSpace),Ct=M.colorSpace===Fi||X===mt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,M.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,M.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ct);const re=M.isCompressedTexture||M.image[0].isCompressedTexture,dt=M.image[0]&&M.image[0].isDataTexture,Rt=[];for(let rt=0;rt<6;rt++)!re&&!dt?Rt[rt]=_(M.image[rt],!0,s.maxCubemapSize):Rt[rt]=dt?M.image[rt].image:M.image[rt],Rt[rt]=Yt(M,Rt[rt]);const Ut=Rt[0],Ft=r.convert(M.format,M.colorSpace),At=r.convert(M.type),se=y(M.internalFormat,Ft,At,M.colorSpace),Wt=M.isVideoTexture!==!0,Se=j.__version===void 0||it===!0,O=st.dataReady;let B=w(M,Ut);xt(i.TEXTURE_CUBE_MAP,M);let K;if(re){Wt&&Se&&e.texStorage2D(i.TEXTURE_CUBE_MAP,B,se,Ut.width,Ut.height);for(let rt=0;rt<6;rt++){K=Rt[rt].mipmaps;for(let _t=0;_t<K.length;_t++){const yt=K[_t];M.format!==zn?Ft!==null?Wt?O&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,_t,0,0,yt.width,yt.height,Ft,yt.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,_t,se,yt.width,yt.height,0,yt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Wt?O&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,_t,0,0,yt.width,yt.height,Ft,At,yt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,_t,se,yt.width,yt.height,0,Ft,At,yt.data)}}}else{if(K=M.mipmaps,Wt&&Se){K.length>0&&B++;const rt=Et(Rt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,B,se,rt.width,rt.height)}for(let rt=0;rt<6;rt++)if(dt){Wt?O&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,0,0,0,Rt[rt].width,Rt[rt].height,Ft,At,Rt[rt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,0,se,Rt[rt].width,Rt[rt].height,0,Ft,At,Rt[rt].data);for(let _t=0;_t<K.length;_t++){const Gt=K[_t].image[rt].image;Wt?O&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,_t+1,0,0,Gt.width,Gt.height,Ft,At,Gt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,_t+1,se,Gt.width,Gt.height,0,Ft,At,Gt.data)}}else{Wt?O&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,0,0,0,Ft,At,Rt[rt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,0,se,Ft,At,Rt[rt]);for(let _t=0;_t<K.length;_t++){const yt=K[_t];Wt?O&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,_t+1,0,0,Ft,At,yt.image[rt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,_t+1,se,Ft,At,yt.image[rt])}}}m(M)&&p(i.TEXTURE_CUBE_MAP),j.__version=st.version,M.onUpdate&&M.onUpdate(M)}C.__version=M.version}function pt(C,M,G,it,st,j){const X=r.convert(G.format,G.colorSpace),mt=r.convert(G.type),Ct=y(G.internalFormat,X,mt,G.colorSpace),re=n.get(M),dt=n.get(G);if(dt.__renderTarget=M,!re.__hasExternalTextures){const Rt=Math.max(1,M.width>>j),Ut=Math.max(1,M.height>>j);st===i.TEXTURE_3D||st===i.TEXTURE_2D_ARRAY?e.texImage3D(st,j,Ct,Rt,Ut,M.depth,0,X,mt,null):e.texImage2D(st,j,Ct,Rt,Ut,0,X,mt,null)}e.bindFramebuffer(i.FRAMEBUFFER,C),Nt(M)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,it,st,dt.__webglTexture,0,Dt(M)):(st===i.TEXTURE_2D||st>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&st<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,it,st,dt.__webglTexture,j),e.bindFramebuffer(i.FRAMEBUFFER,null)}function ht(C,M,G){if(i.bindRenderbuffer(i.RENDERBUFFER,C),M.depthBuffer){const it=M.depthTexture,st=it&&it.isDepthTexture?it.type:null,j=x(M.stencilBuffer,st),X=M.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,mt=Dt(M);Nt(M)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,mt,j,M.width,M.height):G?i.renderbufferStorageMultisample(i.RENDERBUFFER,mt,j,M.width,M.height):i.renderbufferStorage(i.RENDERBUFFER,j,M.width,M.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,X,i.RENDERBUFFER,C)}else{const it=M.textures;for(let st=0;st<it.length;st++){const j=it[st],X=r.convert(j.format,j.colorSpace),mt=r.convert(j.type),Ct=y(j.internalFormat,X,mt,j.colorSpace),re=Dt(M);G&&Nt(M)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,re,Ct,M.width,M.height):Nt(M)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,re,Ct,M.width,M.height):i.renderbufferStorage(i.RENDERBUFFER,Ct,M.width,M.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Lt(C,M){if(M&&M.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,C),!(M.depthTexture&&M.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const it=n.get(M.depthTexture);it.__renderTarget=M,(!it.__webglTexture||M.depthTexture.image.width!==M.width||M.depthTexture.image.height!==M.height)&&(M.depthTexture.image.width=M.width,M.depthTexture.image.height=M.height,M.depthTexture.needsUpdate=!0),q(M.depthTexture,0);const st=it.__webglTexture,j=Dt(M);if(M.depthTexture.format===$s)Nt(M)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,st,0,j):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,st,0);else if(M.depthTexture.format===nr)Nt(M)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,st,0,j):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,st,0);else throw new Error("Unknown depthTexture format")}function Xt(C){const M=n.get(C),G=C.isWebGLCubeRenderTarget===!0;if(M.__boundDepthTexture!==C.depthTexture){const it=C.depthTexture;if(M.__depthDisposeCallback&&M.__depthDisposeCallback(),it){const st=()=>{delete M.__boundDepthTexture,delete M.__depthDisposeCallback,it.removeEventListener("dispose",st)};it.addEventListener("dispose",st),M.__depthDisposeCallback=st}M.__boundDepthTexture=it}if(C.depthTexture&&!M.__autoAllocateDepthBuffer){if(G)throw new Error("target.depthTexture not supported in Cube render targets");Lt(M.__webglFramebuffer,C)}else if(G){M.__webglDepthbuffer=[];for(let it=0;it<6;it++)if(e.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer[it]),M.__webglDepthbuffer[it]===void 0)M.__webglDepthbuffer[it]=i.createRenderbuffer(),ht(M.__webglDepthbuffer[it],C,!1);else{const st=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,j=M.__webglDepthbuffer[it];i.bindRenderbuffer(i.RENDERBUFFER,j),i.framebufferRenderbuffer(i.FRAMEBUFFER,st,i.RENDERBUFFER,j)}}else if(e.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer),M.__webglDepthbuffer===void 0)M.__webglDepthbuffer=i.createRenderbuffer(),ht(M.__webglDepthbuffer,C,!1);else{const it=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,st=M.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,st),i.framebufferRenderbuffer(i.FRAMEBUFFER,it,i.RENDERBUFFER,st)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Pt(C,M,G){const it=n.get(C);M!==void 0&&pt(it.__webglFramebuffer,C,C.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),G!==void 0&&Xt(C)}function pe(C){const M=C.texture,G=n.get(C),it=n.get(M);C.addEventListener("dispose",E);const st=C.textures,j=C.isWebGLCubeRenderTarget===!0,X=st.length>1;if(X||(it.__webglTexture===void 0&&(it.__webglTexture=i.createTexture()),it.__version=M.version,a.memory.textures++),j){G.__webglFramebuffer=[];for(let mt=0;mt<6;mt++)if(M.mipmaps&&M.mipmaps.length>0){G.__webglFramebuffer[mt]=[];for(let Ct=0;Ct<M.mipmaps.length;Ct++)G.__webglFramebuffer[mt][Ct]=i.createFramebuffer()}else G.__webglFramebuffer[mt]=i.createFramebuffer()}else{if(M.mipmaps&&M.mipmaps.length>0){G.__webglFramebuffer=[];for(let mt=0;mt<M.mipmaps.length;mt++)G.__webglFramebuffer[mt]=i.createFramebuffer()}else G.__webglFramebuffer=i.createFramebuffer();if(X)for(let mt=0,Ct=st.length;mt<Ct;mt++){const re=n.get(st[mt]);re.__webglTexture===void 0&&(re.__webglTexture=i.createTexture(),a.memory.textures++)}if(C.samples>0&&Nt(C)===!1){G.__webglMultisampledFramebuffer=i.createFramebuffer(),G.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,G.__webglMultisampledFramebuffer);for(let mt=0;mt<st.length;mt++){const Ct=st[mt];G.__webglColorRenderbuffer[mt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,G.__webglColorRenderbuffer[mt]);const re=r.convert(Ct.format,Ct.colorSpace),dt=r.convert(Ct.type),Rt=y(Ct.internalFormat,re,dt,Ct.colorSpace,C.isXRRenderTarget===!0),Ut=Dt(C);i.renderbufferStorageMultisample(i.RENDERBUFFER,Ut,Rt,C.width,C.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+mt,i.RENDERBUFFER,G.__webglColorRenderbuffer[mt])}i.bindRenderbuffer(i.RENDERBUFFER,null),C.depthBuffer&&(G.__webglDepthRenderbuffer=i.createRenderbuffer(),ht(G.__webglDepthRenderbuffer,C,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(j){e.bindTexture(i.TEXTURE_CUBE_MAP,it.__webglTexture),xt(i.TEXTURE_CUBE_MAP,M);for(let mt=0;mt<6;mt++)if(M.mipmaps&&M.mipmaps.length>0)for(let Ct=0;Ct<M.mipmaps.length;Ct++)pt(G.__webglFramebuffer[mt][Ct],C,M,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+mt,Ct);else pt(G.__webglFramebuffer[mt],C,M,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+mt,0);m(M)&&p(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(X){for(let mt=0,Ct=st.length;mt<Ct;mt++){const re=st[mt],dt=n.get(re);e.bindTexture(i.TEXTURE_2D,dt.__webglTexture),xt(i.TEXTURE_2D,re),pt(G.__webglFramebuffer,C,re,i.COLOR_ATTACHMENT0+mt,i.TEXTURE_2D,0),m(re)&&p(i.TEXTURE_2D)}e.unbindTexture()}else{let mt=i.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(mt=C.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(mt,it.__webglTexture),xt(mt,M),M.mipmaps&&M.mipmaps.length>0)for(let Ct=0;Ct<M.mipmaps.length;Ct++)pt(G.__webglFramebuffer[Ct],C,M,i.COLOR_ATTACHMENT0,mt,Ct);else pt(G.__webglFramebuffer,C,M,i.COLOR_ATTACHMENT0,mt,0);m(M)&&p(mt),e.unbindTexture()}C.depthBuffer&&Xt(C)}function xe(C){const M=C.textures;for(let G=0,it=M.length;G<it;G++){const st=M[G];if(m(st)){const j=v(C),X=n.get(st).__webglTexture;e.bindTexture(j,X),p(j),e.unbindTexture()}}}const Vt=[],k=[];function Ee(C){if(C.samples>0){if(Nt(C)===!1){const M=C.textures,G=C.width,it=C.height;let st=i.COLOR_BUFFER_BIT;const j=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,X=n.get(C),mt=M.length>1;if(mt)for(let Ct=0;Ct<M.length;Ct++)e.bindFramebuffer(i.FRAMEBUFFER,X.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ct,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,X.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ct,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,X.__webglMultisampledFramebuffer),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,X.__webglFramebuffer);for(let Ct=0;Ct<M.length;Ct++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(st|=i.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(st|=i.STENCIL_BUFFER_BIT)),mt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,X.__webglColorRenderbuffer[Ct]);const re=n.get(M[Ct]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,re,0)}i.blitFramebuffer(0,0,G,it,0,0,G,it,st,i.NEAREST),l===!0&&(Vt.length=0,k.length=0,Vt.push(i.COLOR_ATTACHMENT0+Ct),C.depthBuffer&&C.resolveDepthBuffer===!1&&(Vt.push(j),k.push(j),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,k)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Vt))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),mt)for(let Ct=0;Ct<M.length;Ct++){e.bindFramebuffer(i.FRAMEBUFFER,X.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ct,i.RENDERBUFFER,X.__webglColorRenderbuffer[Ct]);const re=n.get(M[Ct]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,X.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ct,i.TEXTURE_2D,re,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,X.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.resolveDepthBuffer===!1&&l){const M=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[M])}}}function Dt(C){return Math.min(s.maxSamples,C.samples)}function Nt(C){const M=n.get(C);return C.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&M.__useRenderToTexture!==!1}function St(C){const M=a.render.frame;h.get(C)!==M&&(h.set(C,M),C.update())}function Yt(C,M){const G=C.colorSpace,it=C.format,st=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||G!==ir&&G!==Fi&&(ve.getTransfer(G)===Ae?(it!==zn||st!==Ai)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",G)),M}function Et(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(c.width=C.naturalWidth||C.width,c.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(c.width=C.displayWidth,c.height=C.displayHeight):(c.width=C.width,c.height=C.height),c}this.allocateTextureUnit=I,this.resetTextureUnits=D,this.setTexture2D=q,this.setTexture2DArray=N,this.setTexture3D=$,this.setTextureCube=z,this.rebindTextures=Pt,this.setupRenderTarget=pe,this.updateRenderTargetMipmap=xe,this.updateMultisampleRenderTarget=Ee,this.setupDepthRenderbuffer=Xt,this.setupFrameBufferTexture=pt,this.useMultisampledRTT=Nt}function qv(i,t){function e(n,s=Fi){let r;const a=ve.getTransfer(s);if(n===Ai)return i.UNSIGNED_BYTE;if(n===lc)return i.UNSIGNED_SHORT_4_4_4_4;if(n===cc)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Ou)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Iu)return i.BYTE;if(n===Nu)return i.SHORT;if(n===Ur)return i.UNSIGNED_SHORT;if(n===oc)return i.INT;if(n===fs)return i.UNSIGNED_INT;if(n===ii)return i.FLOAT;if(n===Gr)return i.HALF_FLOAT;if(n===Uu)return i.ALPHA;if(n===Bu)return i.RGB;if(n===zn)return i.RGBA;if(n===Fu)return i.LUMINANCE;if(n===zu)return i.LUMINANCE_ALPHA;if(n===$s)return i.DEPTH_COMPONENT;if(n===nr)return i.DEPTH_STENCIL;if(n===hc)return i.RED;if(n===uc)return i.RED_INTEGER;if(n===Gu)return i.RG;if(n===dc)return i.RG_INTEGER;if(n===fc)return i.RGBA_INTEGER;if(n===La||n===ka||n===Ia||n===Na)if(a===Ae)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===La)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===ka)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Ia)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Na)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===La)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===ka)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Ia)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Na)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===fl||n===pl||n===ml||n===gl)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===fl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===pl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===ml)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===gl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===_l||n===vl||n===yl)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===_l||n===vl)return a===Ae?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===yl)return a===Ae?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===xl||n===bl||n===Sl||n===Ml||n===wl||n===Tl||n===El||n===Al||n===Cl||n===Rl||n===Pl||n===Dl||n===Ll||n===kl)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===xl)return a===Ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===bl)return a===Ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Sl)return a===Ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Ml)return a===Ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===wl)return a===Ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Tl)return a===Ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===El)return a===Ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Al)return a===Ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Cl)return a===Ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Rl)return a===Ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Pl)return a===Ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Dl)return a===Ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Ll)return a===Ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===kl)return a===Ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Oa||n===Il||n===Nl)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Oa)return a===Ae?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Il)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Nl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Hu||n===Ol||n===Ul||n===Bl)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Oa)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Ol)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Ul)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Bl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===er?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}const $v=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Yv=`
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

}`;class Kv{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){const s=new mn,r=t.properties.get(s);r.__webglTexture=e.texture,(e.depthNear!==n.depthNear||e.depthFar!==n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new Ci({vertexShader:$v,fragmentShader:Yv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new nt(new Yn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Zv extends ar{constructor(t,e){super();const n=this;let s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,u=null,d=null,f=null,g=null;const _=new Kv,m=e.getContextAttributes();let p=null,v=null;const y=[],x=[],w=new Tt;let A=null;const E=new vn;E.viewport=new Ce;const P=new vn;P.viewport=new Ce;const b=[E,P],S=new gm;let R=null,D=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(tt){let et=y[tt];return et===void 0&&(et=new ko,y[tt]=et),et.getTargetRaySpace()},this.getControllerGrip=function(tt){let et=y[tt];return et===void 0&&(et=new ko,y[tt]=et),et.getGripSpace()},this.getHand=function(tt){let et=y[tt];return et===void 0&&(et=new ko,y[tt]=et),et.getHandSpace()};function I(tt){const et=x.indexOf(tt.inputSource);if(et===-1)return;const pt=y[et];pt!==void 0&&(pt.update(tt.inputSource,tt.frame,c||a),pt.dispatchEvent({type:tt.type,data:tt.inputSource}))}function V(){s.removeEventListener("select",I),s.removeEventListener("selectstart",I),s.removeEventListener("selectend",I),s.removeEventListener("squeeze",I),s.removeEventListener("squeezestart",I),s.removeEventListener("squeezeend",I),s.removeEventListener("end",V),s.removeEventListener("inputsourceschange",q);for(let tt=0;tt<y.length;tt++){const et=x[tt];et!==null&&(x[tt]=null,y[tt].disconnect(et))}R=null,D=null,_.reset(),t.setRenderTarget(p),f=null,d=null,u=null,s=null,v=null,te.stop(),n.isPresenting=!1,t.setPixelRatio(A),t.setSize(w.width,w.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(tt){r=tt,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(tt){o=tt,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(tt){c=tt},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(tt){if(s=tt,s!==null){if(p=t.getRenderTarget(),s.addEventListener("select",I),s.addEventListener("selectstart",I),s.addEventListener("selectend",I),s.addEventListener("squeeze",I),s.addEventListener("squeezestart",I),s.addEventListener("squeezeend",I),s.addEventListener("end",V),s.addEventListener("inputsourceschange",q),m.xrCompatible!==!0&&await e.makeXRCompatible(),A=t.getPixelRatio(),t.getSize(w),typeof XRWebGLBinding<"u"&&"createProjectionLayer"in XRWebGLBinding.prototype){let pt=null,ht=null,Lt=null;m.depth&&(Lt=m.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,pt=m.stencil?nr:$s,ht=m.stencil?er:fs);const Xt={colorFormat:e.RGBA8,depthFormat:Lt,scaleFactor:r};u=new XRWebGLBinding(s,e),d=u.createProjectionLayer(Xt),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),v=new Wi(d.textureWidth,d.textureHeight,{format:zn,type:Ai,depthTexture:new id(d.textureWidth,d.textureHeight,ht,void 0,void 0,void 0,void 0,void 0,void 0,pt),stencilBuffer:m.stencil,colorSpace:t.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{const pt={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,e,pt),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),v=new Wi(f.framebufferWidth,f.framebufferHeight,{format:zn,type:Ai,colorSpace:t.outputColorSpace,stencilBuffer:m.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),te.setContext(s),te.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function q(tt){for(let et=0;et<tt.removed.length;et++){const pt=tt.removed[et],ht=x.indexOf(pt);ht>=0&&(x[ht]=null,y[ht].disconnect(pt))}for(let et=0;et<tt.added.length;et++){const pt=tt.added[et];let ht=x.indexOf(pt);if(ht===-1){for(let Xt=0;Xt<y.length;Xt++)if(Xt>=x.length){x.push(pt),ht=Xt;break}else if(x[Xt]===null){x[Xt]=pt,ht=Xt;break}if(ht===-1)break}const Lt=y[ht];Lt&&Lt.connect(pt)}}const N=new L,$=new L;function z(tt,et,pt){N.setFromMatrixPosition(et.matrixWorld),$.setFromMatrixPosition(pt.matrixWorld);const ht=N.distanceTo($),Lt=et.projectionMatrix.elements,Xt=pt.projectionMatrix.elements,Pt=Lt[14]/(Lt[10]-1),pe=Lt[14]/(Lt[10]+1),xe=(Lt[9]+1)/Lt[5],Vt=(Lt[9]-1)/Lt[5],k=(Lt[8]-1)/Lt[0],Ee=(Xt[8]+1)/Xt[0],Dt=Pt*k,Nt=Pt*Ee,St=ht/(-k+Ee),Yt=St*-k;if(et.matrixWorld.decompose(tt.position,tt.quaternion,tt.scale),tt.translateX(Yt),tt.translateZ(St),tt.matrixWorld.compose(tt.position,tt.quaternion,tt.scale),tt.matrixWorldInverse.copy(tt.matrixWorld).invert(),Lt[10]===-1)tt.projectionMatrix.copy(et.projectionMatrix),tt.projectionMatrixInverse.copy(et.projectionMatrixInverse);else{const Et=Pt+St,C=pe+St,M=Dt-Yt,G=Nt+(ht-Yt),it=xe*pe/C*Et,st=Vt*pe/C*Et;tt.projectionMatrix.makePerspective(M,G,it,st,Et,C),tt.projectionMatrixInverse.copy(tt.projectionMatrix).invert()}}function Q(tt,et){et===null?tt.matrixWorld.copy(tt.matrix):tt.matrixWorld.multiplyMatrices(et.matrixWorld,tt.matrix),tt.matrixWorldInverse.copy(tt.matrixWorld).invert()}this.updateCamera=function(tt){if(s===null)return;let et=tt.near,pt=tt.far;_.texture!==null&&(_.depthNear>0&&(et=_.depthNear),_.depthFar>0&&(pt=_.depthFar)),S.near=P.near=E.near=et,S.far=P.far=E.far=pt,(R!==S.near||D!==S.far)&&(s.updateRenderState({depthNear:S.near,depthFar:S.far}),R=S.near,D=S.far),E.layers.mask=tt.layers.mask|2,P.layers.mask=tt.layers.mask|4,S.layers.mask=E.layers.mask|P.layers.mask;const ht=tt.parent,Lt=S.cameras;Q(S,ht);for(let Xt=0;Xt<Lt.length;Xt++)Q(Lt[Xt],ht);Lt.length===2?z(S,E,P):S.projectionMatrix.copy(E.projectionMatrix),J(tt,S,ht)};function J(tt,et,pt){pt===null?tt.matrix.copy(et.matrixWorld):(tt.matrix.copy(pt.matrixWorld),tt.matrix.invert(),tt.matrix.multiply(et.matrixWorld)),tt.matrix.decompose(tt.position,tt.quaternion,tt.scale),tt.updateMatrixWorld(!0),tt.projectionMatrix.copy(et.projectionMatrix),tt.projectionMatrixInverse.copy(et.projectionMatrixInverse),tt.isPerspectiveCamera&&(tt.fov=sr*2*Math.atan(1/tt.projectionMatrix.elements[5]),tt.zoom=1)}this.getCamera=function(){return S},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(tt){l=tt,d!==null&&(d.fixedFoveation=tt),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=tt)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(S)};let ut=null;function xt(tt,et){if(h=et.getViewerPose(c||a),g=et,h!==null){const pt=h.views;f!==null&&(t.setRenderTargetFramebuffer(v,f.framebuffer),t.setRenderTarget(v));let ht=!1;pt.length!==S.cameras.length&&(S.cameras.length=0,ht=!0);for(let Pt=0;Pt<pt.length;Pt++){const pe=pt[Pt];let xe=null;if(f!==null)xe=f.getViewport(pe);else{const k=u.getViewSubImage(d,pe);xe=k.viewport,Pt===0&&(t.setRenderTargetTextures(v,k.colorTexture,d.ignoreDepthValues?void 0:k.depthStencilTexture),t.setRenderTarget(v))}let Vt=b[Pt];Vt===void 0&&(Vt=new vn,Vt.layers.enable(Pt),Vt.viewport=new Ce,b[Pt]=Vt),Vt.matrix.fromArray(pe.transform.matrix),Vt.matrix.decompose(Vt.position,Vt.quaternion,Vt.scale),Vt.projectionMatrix.fromArray(pe.projectionMatrix),Vt.projectionMatrixInverse.copy(Vt.projectionMatrix).invert(),Vt.viewport.set(xe.x,xe.y,xe.width,xe.height),Pt===0&&(S.matrix.copy(Vt.matrix),S.matrix.decompose(S.position,S.quaternion,S.scale)),ht===!0&&S.cameras.push(Vt)}const Lt=s.enabledFeatures;if(Lt&&Lt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&u){const Pt=u.getDepthInformation(pt[0]);Pt&&Pt.isValid&&Pt.texture&&_.init(t,Pt,s.renderState)}}for(let pt=0;pt<y.length;pt++){const ht=x[pt],Lt=y[pt];ht!==null&&Lt!==void 0&&Lt.update(ht,et,c||a)}ut&&ut(tt,et),et.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:et}),g=null}const te=new fd;te.setAnimationLoop(xt),this.setAnimationLoop=function(tt){ut=tt},this.dispose=function(){}}}const es=new ci,Jv=new ye;function jv(i,t){function e(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,Zu(i)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,v,y,x){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(m,p):p.isMeshToonMaterial?(r(m,p),u(m,p)):p.isMeshPhongMaterial?(r(m,p),h(m,p)):p.isMeshStandardMaterial?(r(m,p),d(m,p),p.isMeshPhysicalMaterial&&f(m,p,x)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),_(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(a(m,p),p.isLineDashedMaterial&&o(m,p)):p.isPointsMaterial?l(m,p,v,y):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,e(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===yn&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,e(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===yn&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,e(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,e(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);const v=t.get(p),y=v.envMap,x=v.envMapRotation;y&&(m.envMap.value=y,es.copy(x),es.x*=-1,es.y*=-1,es.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(es.y*=-1,es.z*=-1),m.envMapRotation.value.setFromMatrix4(Jv.makeRotationFromEuler(es)),m.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,m.aoMapTransform))}function a(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform))}function o(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,v,y){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*v,m.scale.value=y*.5,p.map&&(m.map.value=p.map,e(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function u(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function d(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function f(m,p,v){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===yn&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=v.texture,m.transmissionSamplerSize.value.set(v.width,v.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function _(m,p){const v=t.get(p).light;m.referencePosition.value.setFromMatrixPosition(v.matrixWorld),m.nearDistance.value=v.shadow.camera.near,m.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Qv(i,t,e,n){let s={},r={},a=[];const o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(v,y){const x=y.program;n.uniformBlockBinding(v,x)}function c(v,y){let x=s[v.id];x===void 0&&(g(v),x=h(v),s[v.id]=x,v.addEventListener("dispose",m));const w=y.program;n.updateUBOMapping(v,w);const A=t.render.frame;r[v.id]!==A&&(d(v),r[v.id]=A)}function h(v){const y=u();v.__bindingPointIndex=y;const x=i.createBuffer(),w=v.__size,A=v.usage;return i.bindBuffer(i.UNIFORM_BUFFER,x),i.bufferData(i.UNIFORM_BUFFER,w,A),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,y,x),x}function u(){for(let v=0;v<o;v++)if(a.indexOf(v)===-1)return a.push(v),v;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(v){const y=s[v.id],x=v.uniforms,w=v.__cache;i.bindBuffer(i.UNIFORM_BUFFER,y);for(let A=0,E=x.length;A<E;A++){const P=Array.isArray(x[A])?x[A]:[x[A]];for(let b=0,S=P.length;b<S;b++){const R=P[b];if(f(R,A,b,w)===!0){const D=R.__offset,I=Array.isArray(R.value)?R.value:[R.value];let V=0;for(let q=0;q<I.length;q++){const N=I[q],$=_(N);typeof N=="number"||typeof N=="boolean"?(R.__data[0]=N,i.bufferSubData(i.UNIFORM_BUFFER,D+V,R.__data)):N.isMatrix3?(R.__data[0]=N.elements[0],R.__data[1]=N.elements[1],R.__data[2]=N.elements[2],R.__data[3]=0,R.__data[4]=N.elements[3],R.__data[5]=N.elements[4],R.__data[6]=N.elements[5],R.__data[7]=0,R.__data[8]=N.elements[6],R.__data[9]=N.elements[7],R.__data[10]=N.elements[8],R.__data[11]=0):(N.toArray(R.__data,V),V+=$.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,D,R.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function f(v,y,x,w){const A=v.value,E=y+"_"+x;if(w[E]===void 0)return typeof A=="number"||typeof A=="boolean"?w[E]=A:w[E]=A.clone(),!0;{const P=w[E];if(typeof A=="number"||typeof A=="boolean"){if(P!==A)return w[E]=A,!0}else if(P.equals(A)===!1)return P.copy(A),!0}return!1}function g(v){const y=v.uniforms;let x=0;const w=16;for(let E=0,P=y.length;E<P;E++){const b=Array.isArray(y[E])?y[E]:[y[E]];for(let S=0,R=b.length;S<R;S++){const D=b[S],I=Array.isArray(D.value)?D.value:[D.value];for(let V=0,q=I.length;V<q;V++){const N=I[V],$=_(N),z=x%w,Q=z%$.boundary,J=z+Q;x+=Q,J!==0&&w-J<$.storage&&(x+=w-J),D.__data=new Float32Array($.storage/Float32Array.BYTES_PER_ELEMENT),D.__offset=x,x+=$.storage}}}const A=x%w;return A>0&&(x+=w-A),v.__size=x,v.__cache={},this}function _(v){const y={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(y.boundary=4,y.storage=4):v.isVector2?(y.boundary=8,y.storage=8):v.isVector3||v.isColor?(y.boundary=16,y.storage=12):v.isVector4?(y.boundary=16,y.storage=16):v.isMatrix3?(y.boundary=48,y.storage=48):v.isMatrix4?(y.boundary=64,y.storage=64):v.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",v),y}function m(v){const y=v.target;y.removeEventListener("dispose",m);const x=a.indexOf(y.__bindingPointIndex);a.splice(x,1),i.deleteBuffer(s[y.id]),delete s[y.id],delete r[y.id]}function p(){for(const v in s)i.deleteBuffer(s[v]);a=[],s={},r={}}return{bind:l,update:c,dispose:p}}class ty{constructor(t={}){const{canvas:e=Yf(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:d=!1}=t;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=a;const g=new Uint32Array(4),_=new Int32Array(4);let m=null,p=null;const v=[],y=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=fe,this.toneMapping=Gi,this.toneMappingExposure=1;const x=this;let w=!1,A=0,E=0,P=null,b=-1,S=null;const R=new Ce,D=new Ce;let I=null;const V=new bt(0);let q=0,N=e.width,$=e.height,z=1,Q=null,J=null;const ut=new Ce(0,0,N,$),xt=new Ce(0,0,N,$);let te=!1;const tt=new vc;let et=!1,pt=!1;this.transmissionResolutionScale=1;const ht=new ye,Lt=new ye,Xt=new L,Pt=new Ce,pe={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let xe=!1;function Vt(){return P===null?z:1}let k=n;function Ee(T,U){return e.getContext(T,U)}try{const T={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${ac}`),e.addEventListener("webglcontextlost",rt,!1),e.addEventListener("webglcontextrestored",_t,!1),e.addEventListener("webglcontextcreationerror",yt,!1),k===null){const U="webgl2";if(k=Ee(U,T),k===null)throw Ee(U)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(T){throw console.error("THREE.WebGLRenderer: "+T.message),T}let Dt,Nt,St,Yt,Et,C,M,G,it,st,j,X,mt,Ct,re,dt,Rt,Ut,Ft,At,se,Wt,Se,O;function B(){Dt=new h_(k),Dt.init(),Wt=new qv(k,Dt),Nt=new i_(k,Dt,t,Wt),St=new Wv(k,Dt),Nt.reverseDepthBuffer&&d&&St.buffers.depth.setReversed(!0),Yt=new f_(k),Et=new Dv,C=new Xv(k,Dt,St,Et,Nt,Wt,Yt),M=new r_(x),G=new c_(x),it=new ym(k),Se=new e_(k,it),st=new u_(k,it,Yt,Se),j=new m_(k,st,it,Yt),Ft=new p_(k,Nt,C),dt=new s_(Et),X=new Pv(x,M,G,Dt,Nt,Se,dt),mt=new jv(x,Et),Ct=new kv,re=new Fv(Dt),Ut=new t_(x,M,G,St,j,f,l),Rt=new Hv(x,j,Nt),O=new Qv(k,Yt,Nt,St),At=new n_(k,Dt,Yt),se=new d_(k,Dt,Yt),Yt.programs=X.programs,x.capabilities=Nt,x.extensions=Dt,x.properties=Et,x.renderLists=Ct,x.shadowMap=Rt,x.state=St,x.info=Yt}B();const K=new Zv(x,k);this.xr=K,this.getContext=function(){return k},this.getContextAttributes=function(){return k.getContextAttributes()},this.forceContextLoss=function(){const T=Dt.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){const T=Dt.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return z},this.setPixelRatio=function(T){T!==void 0&&(z=T,this.setSize(N,$,!1))},this.getSize=function(T){return T.set(N,$)},this.setSize=function(T,U,W=!0){if(K.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}N=T,$=U,e.width=Math.floor(T*z),e.height=Math.floor(U*z),W===!0&&(e.style.width=T+"px",e.style.height=U+"px"),this.setViewport(0,0,T,U)},this.getDrawingBufferSize=function(T){return T.set(N*z,$*z).floor()},this.setDrawingBufferSize=function(T,U,W){N=T,$=U,z=W,e.width=Math.floor(T*W),e.height=Math.floor(U*W),this.setViewport(0,0,T,U)},this.getCurrentViewport=function(T){return T.copy(R)},this.getViewport=function(T){return T.copy(ut)},this.setViewport=function(T,U,W,Y){T.isVector4?ut.set(T.x,T.y,T.z,T.w):ut.set(T,U,W,Y),St.viewport(R.copy(ut).multiplyScalar(z).round())},this.getScissor=function(T){return T.copy(xt)},this.setScissor=function(T,U,W,Y){T.isVector4?xt.set(T.x,T.y,T.z,T.w):xt.set(T,U,W,Y),St.scissor(D.copy(xt).multiplyScalar(z).round())},this.getScissorTest=function(){return te},this.setScissorTest=function(T){St.setScissorTest(te=T)},this.setOpaqueSort=function(T){Q=T},this.setTransparentSort=function(T){J=T},this.getClearColor=function(T){return T.copy(Ut.getClearColor())},this.setClearColor=function(){Ut.setClearColor(...arguments)},this.getClearAlpha=function(){return Ut.getClearAlpha()},this.setClearAlpha=function(){Ut.setClearAlpha(...arguments)},this.clear=function(T=!0,U=!0,W=!0){let Y=0;if(T){let F=!1;if(P!==null){const ot=P.texture.format;F=ot===fc||ot===dc||ot===uc}if(F){const ot=P.texture.type,ct=ot===Ai||ot===fs||ot===Ur||ot===er||ot===lc||ot===cc,ft=Ut.getClearColor(),gt=Ut.getClearAlpha(),zt=ft.r,Ht=ft.g,It=ft.b;ct?(g[0]=zt,g[1]=Ht,g[2]=It,g[3]=gt,k.clearBufferuiv(k.COLOR,0,g)):(_[0]=zt,_[1]=Ht,_[2]=It,_[3]=gt,k.clearBufferiv(k.COLOR,0,_))}else Y|=k.COLOR_BUFFER_BIT}U&&(Y|=k.DEPTH_BUFFER_BIT),W&&(Y|=k.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),k.clear(Y)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",rt,!1),e.removeEventListener("webglcontextrestored",_t,!1),e.removeEventListener("webglcontextcreationerror",yt,!1),Ut.dispose(),Ct.dispose(),re.dispose(),Et.dispose(),M.dispose(),G.dispose(),j.dispose(),Se.dispose(),O.dispose(),X.dispose(),K.dispose(),K.removeEventListener("sessionstart",Vn),K.removeEventListener("sessionend",hr),jn.stop()};function rt(T){T.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),w=!0}function _t(){console.log("THREE.WebGLRenderer: Context Restored."),w=!1;const T=Yt.autoReset,U=Rt.enabled,W=Rt.autoUpdate,Y=Rt.needsUpdate,F=Rt.type;B(),Yt.autoReset=T,Rt.enabled=U,Rt.autoUpdate=W,Rt.needsUpdate=Y,Rt.type=F}function yt(T){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function Gt(T){const U=T.target;U.removeEventListener("dispose",Gt),Re(U)}function Re(T){nn(T),Et.remove(T)}function nn(T){const U=Et.get(T).programs;U!==void 0&&(U.forEach(function(W){X.releaseProgram(W)}),T.isShaderMaterial&&X.releaseShaderCache(T))}this.renderBufferDirect=function(T,U,W,Y,F,ot){U===null&&(U=pe);const ct=F.isMesh&&F.matrixWorld.determinant()<0,ft=oo(T,U,W,Y,F);St.setMaterial(Y,ct);let gt=W.index,zt=1;if(Y.wireframe===!0){if(gt=st.getWireframeAttribute(W),gt===void 0)return;zt=2}const Ht=W.drawRange,It=W.attributes.position;let oe=Ht.start*zt,Jt=(Ht.start+Ht.count)*zt;ot!==null&&(oe=Math.max(oe,ot.start*zt),Jt=Math.min(Jt,(ot.start+ot.count)*zt)),gt!==null?(oe=Math.max(oe,0),Jt=Math.min(Jt,gt.count)):It!=null&&(oe=Math.max(oe,0),Jt=Math.min(Jt,It.count));const He=Jt-oe;if(He<0||He===1/0)return;Se.setup(F,Y,ft,W,gt);let Le,jt=At;if(gt!==null&&(Le=it.get(gt),jt=se,jt.setIndex(Le)),F.isMesh)Y.wireframe===!0?(St.setLineWidth(Y.wireframeLinewidth*Vt()),jt.setMode(k.LINES)):jt.setMode(k.TRIANGLES);else if(F.isLine){let Ot=Y.linewidth;Ot===void 0&&(Ot=1),St.setLineWidth(Ot*Vt()),F.isLineSegments?jt.setMode(k.LINES):F.isLineLoop?jt.setMode(k.LINE_LOOP):jt.setMode(k.LINE_STRIP)}else F.isPoints?jt.setMode(k.POINTS):F.isSprite&&jt.setMode(k.TRIANGLES);if(F.isBatchedMesh)if(F._multiDrawInstances!==null)rs("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),jt.renderMultiDrawInstances(F._multiDrawStarts,F._multiDrawCounts,F._multiDrawCount,F._multiDrawInstances);else if(Dt.get("WEBGL_multi_draw"))jt.renderMultiDraw(F._multiDrawStarts,F._multiDrawCounts,F._multiDrawCount);else{const Ot=F._multiDrawStarts,Be=F._multiDrawCounts,ge=F._multiDrawCount,cn=gt?it.get(gt).bytesPerElement:1,pi=Et.get(Y).currentProgram.getUniforms();for(let hn=0;hn<ge;hn++)pi.setValue(k,"_gl_DrawID",hn),jt.render(Ot[hn]/cn,Be[hn])}else if(F.isInstancedMesh)jt.renderInstances(oe,He,F.count);else if(W.isInstancedBufferGeometry){const Ot=W._maxInstanceCount!==void 0?W._maxInstanceCount:1/0,Be=Math.min(W.instanceCount,Ot);jt.renderInstances(oe,He,Be)}else jt.render(oe,He)};function me(T,U,W){T.transparent===!0&&T.side===Bn&&T.forceSinglePass===!1?(T.side=yn,T.needsUpdate=!0,qi(T,U,W),T.side=Vi,T.needsUpdate=!0,qi(T,U,W),T.side=Bn):qi(T,U,W)}this.compile=function(T,U,W=null){W===null&&(W=T),p=re.get(W),p.init(U),y.push(p),W.traverseVisible(function(F){F.isLight&&F.layers.test(U.layers)&&(p.pushLight(F),F.castShadow&&p.pushShadow(F))}),T!==W&&T.traverseVisible(function(F){F.isLight&&F.layers.test(U.layers)&&(p.pushLight(F),F.castShadow&&p.pushShadow(F))}),p.setupLights();const Y=new Set;return T.traverse(function(F){if(!(F.isMesh||F.isPoints||F.isLine||F.isSprite))return;const ot=F.material;if(ot)if(Array.isArray(ot))for(let ct=0;ct<ot.length;ct++){const ft=ot[ct];me(ft,W,F),Y.add(ft)}else me(ot,W,F),Y.add(ot)}),p=y.pop(),Y},this.compileAsync=function(T,U,W=null){const Y=this.compile(T,U,W);return new Promise(F=>{function ot(){if(Y.forEach(function(ct){Et.get(ct).currentProgram.isReady()&&Y.delete(ct)}),Y.size===0){F(T);return}setTimeout(ot,10)}Dt.get("KHR_parallel_shader_compile")!==null?ot():setTimeout(ot,10)})};let Tn=null;function Hn(T){Tn&&Tn(T)}function Vn(){jn.stop()}function hr(){jn.start()}const jn=new fd;jn.setAnimationLoop(Hn),typeof self<"u"&&jn.setContext(self),this.setAnimationLoop=function(T){Tn=T,K.setAnimationLoop(T),T===null?jn.stop():jn.start()},K.addEventListener("sessionstart",Vn),K.addEventListener("sessionend",hr),this.render=function(T,U){if(U!==void 0&&U.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(w===!0)return;if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),U.parent===null&&U.matrixWorldAutoUpdate===!0&&U.updateMatrixWorld(),K.enabled===!0&&K.isPresenting===!0&&(K.cameraAutoUpdate===!0&&K.updateCamera(U),U=K.getCamera()),T.isScene===!0&&T.onBeforeRender(x,T,U,P),p=re.get(T,y.length),p.init(U),y.push(p),Lt.multiplyMatrices(U.projectionMatrix,U.matrixWorldInverse),tt.setFromProjectionMatrix(Lt),pt=this.localClippingEnabled,et=dt.init(this.clippingPlanes,pt),m=Ct.get(T,v.length),m.init(),v.push(m),K.enabled===!0&&K.isPresenting===!0){const ot=x.xr.getDepthSensingMesh();ot!==null&&_s(ot,U,-1/0,x.sortObjects)}_s(T,U,0,x.sortObjects),m.finish(),x.sortObjects===!0&&m.sort(Q,J),xe=K.enabled===!1||K.isPresenting===!1||K.hasDepthSensing()===!1,xe&&Ut.addToRenderList(m,T),this.info.render.frame++,et===!0&&dt.beginShadows();const W=p.state.shadowsArray;Rt.render(W,T,U),et===!0&&dt.endShadows(),this.info.autoReset===!0&&this.info.reset();const Y=m.opaque,F=m.transmissive;if(p.setupLights(),U.isArrayCamera){const ot=U.cameras;if(F.length>0)for(let ct=0,ft=ot.length;ct<ft;ct++){const gt=ot[ct];Ri(Y,F,T,gt)}xe&&Ut.render(T);for(let ct=0,ft=ot.length;ct<ft;ct++){const gt=ot[ct];ur(m,T,gt,gt.viewport)}}else F.length>0&&Ri(Y,F,T,U),xe&&Ut.render(T),ur(m,T,U);P!==null&&E===0&&(C.updateMultisampleRenderTarget(P),C.updateRenderTargetMipmap(P)),T.isScene===!0&&T.onAfterRender(x,T,U),Se.resetDefaultState(),b=-1,S=null,y.pop(),y.length>0?(p=y[y.length-1],et===!0&&dt.setGlobalState(x.clippingPlanes,p.state.camera)):p=null,v.pop(),v.length>0?m=v[v.length-1]:m=null};function _s(T,U,W,Y){if(T.visible===!1)return;if(T.layers.test(U.layers)){if(T.isGroup)W=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(U);else if(T.isLight)p.pushLight(T),T.castShadow&&p.pushShadow(T);else if(T.isSprite){if(!T.frustumCulled||tt.intersectsSprite(T)){Y&&Pt.setFromMatrixPosition(T.matrixWorld).applyMatrix4(Lt);const ct=j.update(T),ft=T.material;ft.visible&&m.push(T,ct,ft,W,Pt.z,null)}}else if((T.isMesh||T.isLine||T.isPoints)&&(!T.frustumCulled||tt.intersectsObject(T))){const ct=j.update(T),ft=T.material;if(Y&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),Pt.copy(T.boundingSphere.center)):(ct.boundingSphere===null&&ct.computeBoundingSphere(),Pt.copy(ct.boundingSphere.center)),Pt.applyMatrix4(T.matrixWorld).applyMatrix4(Lt)),Array.isArray(ft)){const gt=ct.groups;for(let zt=0,Ht=gt.length;zt<Ht;zt++){const It=gt[zt],oe=ft[It.materialIndex];oe&&oe.visible&&m.push(T,ct,oe,W,Pt.z,It)}}else ft.visible&&m.push(T,ct,ft,W,Pt.z,null)}}const ot=T.children;for(let ct=0,ft=ot.length;ct<ft;ct++)_s(ot[ct],U,W,Y)}function ur(T,U,W,Y){const F=T.opaque,ot=T.transmissive,ct=T.transparent;p.setupLightsView(W),et===!0&&dt.setGlobalState(x.clippingPlanes,W),Y&&St.viewport(R.copy(Y)),F.length>0&&di(F,U,W),ot.length>0&&di(ot,U,W),ct.length>0&&di(ct,U,W),St.buffers.depth.setTest(!0),St.buffers.depth.setMask(!0),St.buffers.color.setMask(!0),St.setPolygonOffset(!1)}function Ri(T,U,W,Y){if((W.isScene===!0?W.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[Y.id]===void 0&&(p.state.transmissionRenderTarget[Y.id]=new Wi(1,1,{generateMipmaps:!0,type:Dt.has("EXT_color_buffer_half_float")||Dt.has("EXT_color_buffer_float")?Gr:Ai,minFilter:ds,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ve.workingColorSpace}));const ot=p.state.transmissionRenderTarget[Y.id],ct=Y.viewport||R;ot.setSize(ct.z*x.transmissionResolutionScale,ct.w*x.transmissionResolutionScale);const ft=x.getRenderTarget();x.setRenderTarget(ot),x.getClearColor(V),q=x.getClearAlpha(),q<1&&x.setClearColor(16777215,.5),x.clear(),xe&&Ut.render(W);const gt=x.toneMapping;x.toneMapping=Gi;const zt=Y.viewport;if(Y.viewport!==void 0&&(Y.viewport=void 0),p.setupLightsView(Y),et===!0&&dt.setGlobalState(x.clippingPlanes,Y),di(T,W,Y),C.updateMultisampleRenderTarget(ot),C.updateRenderTargetMipmap(ot),Dt.has("WEBGL_multisampled_render_to_texture")===!1){let Ht=!1;for(let It=0,oe=U.length;It<oe;It++){const Jt=U[It],He=Jt.object,Le=Jt.geometry,jt=Jt.material,Ot=Jt.group;if(jt.side===Bn&&He.layers.test(Y.layers)){const Be=jt.side;jt.side=yn,jt.needsUpdate=!0,dr(He,W,Y,Le,jt,Ot),jt.side=Be,jt.needsUpdate=!0,Ht=!0}}Ht===!0&&(C.updateMultisampleRenderTarget(ot),C.updateRenderTargetMipmap(ot))}x.setRenderTarget(ft),x.setClearColor(V,q),zt!==void 0&&(Y.viewport=zt),x.toneMapping=gt}function di(T,U,W){const Y=U.isScene===!0?U.overrideMaterial:null;for(let F=0,ot=T.length;F<ot;F++){const ct=T[F],ft=ct.object,gt=ct.geometry,zt=Y===null?ct.material:Y,Ht=ct.group;ft.layers.test(W.layers)&&dr(ft,U,W,gt,zt,Ht)}}function dr(T,U,W,Y,F,ot){T.onBeforeRender(x,U,W,Y,F,ot),T.modelViewMatrix.multiplyMatrices(W.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),F.onBeforeRender(x,U,W,Y,T,ot),F.transparent===!0&&F.side===Bn&&F.forceSinglePass===!1?(F.side=yn,F.needsUpdate=!0,x.renderBufferDirect(W,U,Y,F,T,ot),F.side=Vi,F.needsUpdate=!0,x.renderBufferDirect(W,U,Y,F,T,ot),F.side=Bn):x.renderBufferDirect(W,U,Y,F,T,ot),T.onAfterRender(x,U,W,Y,F,ot)}function qi(T,U,W){U.isScene!==!0&&(U=pe);const Y=Et.get(T),F=p.state.lights,ot=p.state.shadowsArray,ct=F.state.version,ft=X.getParameters(T,F.state,ot,U,W),gt=X.getProgramCacheKey(ft);let zt=Y.programs;Y.environment=T.isMeshStandardMaterial?U.environment:null,Y.fog=U.fog,Y.envMap=(T.isMeshStandardMaterial?G:M).get(T.envMap||Y.environment),Y.envMapRotation=Y.environment!==null&&T.envMap===null?U.environmentRotation:T.envMapRotation,zt===void 0&&(T.addEventListener("dispose",Gt),zt=new Map,Y.programs=zt);let Ht=zt.get(gt);if(Ht!==void 0){if(Y.currentProgram===Ht&&Y.lightsStateVersion===ct)return Vr(T,ft),Ht}else ft.uniforms=X.getUniforms(T),T.onBeforeCompile(ft,x),Ht=X.acquireProgram(ft,gt),zt.set(gt,Ht),Y.uniforms=ft.uniforms;const It=Y.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(It.clippingPlanes=dt.uniform),Vr(T,ft),Y.needsLights=Wr(T),Y.lightsStateVersion=ct,Y.needsLights&&(It.ambientLightColor.value=F.state.ambient,It.lightProbe.value=F.state.probe,It.directionalLights.value=F.state.directional,It.directionalLightShadows.value=F.state.directionalShadow,It.spotLights.value=F.state.spot,It.spotLightShadows.value=F.state.spotShadow,It.rectAreaLights.value=F.state.rectArea,It.ltc_1.value=F.state.rectAreaLTC1,It.ltc_2.value=F.state.rectAreaLTC2,It.pointLights.value=F.state.point,It.pointLightShadows.value=F.state.pointShadow,It.hemisphereLights.value=F.state.hemi,It.directionalShadowMap.value=F.state.directionalShadowMap,It.directionalShadowMatrix.value=F.state.directionalShadowMatrix,It.spotShadowMap.value=F.state.spotShadowMap,It.spotLightMatrix.value=F.state.spotLightMatrix,It.spotLightMap.value=F.state.spotLightMap,It.pointShadowMap.value=F.state.pointShadowMap,It.pointShadowMatrix.value=F.state.pointShadowMatrix),Y.currentProgram=Ht,Y.uniformsList=null,Ht}function fr(T){if(T.uniformsList===null){const U=T.currentProgram.getUniforms();T.uniformsList=Ua.seqWithValue(U.seq,T.uniforms)}return T.uniformsList}function Vr(T,U){const W=Et.get(T);W.outputColorSpace=U.outputColorSpace,W.batching=U.batching,W.batchingColor=U.batchingColor,W.instancing=U.instancing,W.instancingColor=U.instancingColor,W.instancingMorph=U.instancingMorph,W.skinning=U.skinning,W.morphTargets=U.morphTargets,W.morphNormals=U.morphNormals,W.morphColors=U.morphColors,W.morphTargetsCount=U.morphTargetsCount,W.numClippingPlanes=U.numClippingPlanes,W.numIntersection=U.numClipIntersection,W.vertexAlphas=U.vertexAlphas,W.vertexTangents=U.vertexTangents,W.toneMapping=U.toneMapping}function oo(T,U,W,Y,F){U.isScene!==!0&&(U=pe),C.resetTextureUnits();const ot=U.fog,ct=Y.isMeshStandardMaterial?U.environment:null,ft=P===null?x.outputColorSpace:P.isXRRenderTarget===!0?P.texture.colorSpace:ir,gt=(Y.isMeshStandardMaterial?G:M).get(Y.envMap||ct),zt=Y.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,Ht=!!W.attributes.tangent&&(!!Y.normalMap||Y.anisotropy>0),It=!!W.morphAttributes.position,oe=!!W.morphAttributes.normal,Jt=!!W.morphAttributes.color;let He=Gi;Y.toneMapped&&(P===null||P.isXRRenderTarget===!0)&&(He=x.toneMapping);const Le=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,jt=Le!==void 0?Le.length:0,Ot=Et.get(Y),Be=p.state.lights;if(et===!0&&(pt===!0||T!==S)){const Ze=T===S&&Y.id===b;dt.setState(Y,T,Ze)}let ge=!1;Y.version===Ot.__version?(Ot.needsLights&&Ot.lightsStateVersion!==Be.state.version||Ot.outputColorSpace!==ft||F.isBatchedMesh&&Ot.batching===!1||!F.isBatchedMesh&&Ot.batching===!0||F.isBatchedMesh&&Ot.batchingColor===!0&&F.colorTexture===null||F.isBatchedMesh&&Ot.batchingColor===!1&&F.colorTexture!==null||F.isInstancedMesh&&Ot.instancing===!1||!F.isInstancedMesh&&Ot.instancing===!0||F.isSkinnedMesh&&Ot.skinning===!1||!F.isSkinnedMesh&&Ot.skinning===!0||F.isInstancedMesh&&Ot.instancingColor===!0&&F.instanceColor===null||F.isInstancedMesh&&Ot.instancingColor===!1&&F.instanceColor!==null||F.isInstancedMesh&&Ot.instancingMorph===!0&&F.morphTexture===null||F.isInstancedMesh&&Ot.instancingMorph===!1&&F.morphTexture!==null||Ot.envMap!==gt||Y.fog===!0&&Ot.fog!==ot||Ot.numClippingPlanes!==void 0&&(Ot.numClippingPlanes!==dt.numPlanes||Ot.numIntersection!==dt.numIntersection)||Ot.vertexAlphas!==zt||Ot.vertexTangents!==Ht||Ot.morphTargets!==It||Ot.morphNormals!==oe||Ot.morphColors!==Jt||Ot.toneMapping!==He||Ot.morphTargetsCount!==jt)&&(ge=!0):(ge=!0,Ot.__version=Y.version);let cn=Ot.currentProgram;ge===!0&&(cn=qi(Y,U,F));let pi=!1,hn=!1,Ki=!1;const De=cn.getUniforms(),xn=Ot.uniforms;if(St.useProgram(cn.program)&&(pi=!0,hn=!0,Ki=!0),Y.id!==b&&(b=Y.id,hn=!0),pi||S!==T){St.buffers.depth.getReversed()?(ht.copy(T.projectionMatrix),Zf(ht),Jf(ht),De.setValue(k,"projectionMatrix",ht)):De.setValue(k,"projectionMatrix",T.projectionMatrix),De.setValue(k,"viewMatrix",T.matrixWorldInverse);const on=De.map.cameraPosition;on!==void 0&&on.setValue(k,Xt.setFromMatrixPosition(T.matrixWorld)),Nt.logarithmicDepthBuffer&&De.setValue(k,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(Y.isMeshPhongMaterial||Y.isMeshToonMaterial||Y.isMeshLambertMaterial||Y.isMeshBasicMaterial||Y.isMeshStandardMaterial||Y.isShaderMaterial)&&De.setValue(k,"isOrthographic",T.isOrthographicCamera===!0),S!==T&&(S=T,hn=!0,Ki=!0)}if(F.isSkinnedMesh){De.setOptional(k,F,"bindMatrix"),De.setOptional(k,F,"bindMatrixInverse");const Ze=F.skeleton;Ze&&(Ze.boneTexture===null&&Ze.computeBoneTexture(),De.setValue(k,"boneTexture",Ze.boneTexture,C))}F.isBatchedMesh&&(De.setOptional(k,F,"batchingTexture"),De.setValue(k,"batchingTexture",F._matricesTexture,C),De.setOptional(k,F,"batchingIdTexture"),De.setValue(k,"batchingIdTexture",F._indirectTexture,C),De.setOptional(k,F,"batchingColorTexture"),F._colorsTexture!==null&&De.setValue(k,"batchingColorTexture",F._colorsTexture,C));const un=W.morphAttributes;if((un.position!==void 0||un.normal!==void 0||un.color!==void 0)&&Ft.update(F,W,cn),(hn||Ot.receiveShadow!==F.receiveShadow)&&(Ot.receiveShadow=F.receiveShadow,De.setValue(k,"receiveShadow",F.receiveShadow)),Y.isMeshGouraudMaterial&&Y.envMap!==null&&(xn.envMap.value=gt,xn.flipEnvMap.value=gt.isCubeTexture&&gt.isRenderTargetTexture===!1?-1:1),Y.isMeshStandardMaterial&&Y.envMap===null&&U.environment!==null&&(xn.envMapIntensity.value=U.environmentIntensity),hn&&(De.setValue(k,"toneMappingExposure",x.toneMappingExposure),Ot.needsLights&&lo(xn,Ki),ot&&Y.fog===!0&&mt.refreshFogUniforms(xn,ot),mt.refreshMaterialUniforms(xn,Y,z,$,p.state.transmissionRenderTarget[T.id]),Ua.upload(k,fr(Ot),xn,C)),Y.isShaderMaterial&&Y.uniformsNeedUpdate===!0&&(Ua.upload(k,fr(Ot),xn,C),Y.uniformsNeedUpdate=!1),Y.isSpriteMaterial&&De.setValue(k,"center",F.center),De.setValue(k,"modelViewMatrix",F.modelViewMatrix),De.setValue(k,"normalMatrix",F.normalMatrix),De.setValue(k,"modelMatrix",F.matrixWorld),Y.isShaderMaterial||Y.isRawShaderMaterial){const Ze=Y.uniformsGroups;for(let on=0,vs=Ze.length;on<vs;on++){const Qn=Ze[on];O.update(Qn,cn),O.bind(Qn,cn)}}return cn}function lo(T,U){T.ambientLightColor.needsUpdate=U,T.lightProbe.needsUpdate=U,T.directionalLights.needsUpdate=U,T.directionalLightShadows.needsUpdate=U,T.pointLights.needsUpdate=U,T.pointLightShadows.needsUpdate=U,T.spotLights.needsUpdate=U,T.spotLightShadows.needsUpdate=U,T.rectAreaLights.needsUpdate=U,T.hemisphereLights.needsUpdate=U}function Wr(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return A},this.getActiveMipmapLevel=function(){return E},this.getRenderTarget=function(){return P},this.setRenderTargetTextures=function(T,U,W){Et.get(T.texture).__webglTexture=U,Et.get(T.depthTexture).__webglTexture=W;const Y=Et.get(T);Y.__hasExternalTextures=!0,Y.__autoAllocateDepthBuffer=W===void 0,Y.__autoAllocateDepthBuffer||Dt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),Y.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(T,U){const W=Et.get(T);W.__webglFramebuffer=U,W.__useDefaultFramebuffer=U===void 0};const fi=k.createFramebuffer();this.setRenderTarget=function(T,U=0,W=0){P=T,A=U,E=W;let Y=!0,F=null,ot=!1,ct=!1;if(T){const gt=Et.get(T);if(gt.__useDefaultFramebuffer!==void 0)St.bindFramebuffer(k.FRAMEBUFFER,null),Y=!1;else if(gt.__webglFramebuffer===void 0)C.setupRenderTarget(T);else if(gt.__hasExternalTextures)C.rebindTextures(T,Et.get(T.texture).__webglTexture,Et.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){const It=T.depthTexture;if(gt.__boundDepthTexture!==It){if(It!==null&&Et.has(It)&&(T.width!==It.image.width||T.height!==It.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");C.setupDepthRenderbuffer(T)}}const zt=T.texture;(zt.isData3DTexture||zt.isDataArrayTexture||zt.isCompressedArrayTexture)&&(ct=!0);const Ht=Et.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(Ht[U])?F=Ht[U][W]:F=Ht[U],ot=!0):T.samples>0&&C.useMultisampledRTT(T)===!1?F=Et.get(T).__webglMultisampledFramebuffer:Array.isArray(Ht)?F=Ht[W]:F=Ht,R.copy(T.viewport),D.copy(T.scissor),I=T.scissorTest}else R.copy(ut).multiplyScalar(z).floor(),D.copy(xt).multiplyScalar(z).floor(),I=te;if(W!==0&&(F=fi),St.bindFramebuffer(k.FRAMEBUFFER,F)&&Y&&St.drawBuffers(T,F),St.viewport(R),St.scissor(D),St.setScissorTest(I),ot){const gt=Et.get(T.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_CUBE_MAP_POSITIVE_X+U,gt.__webglTexture,W)}else if(ct){const gt=Et.get(T.texture),zt=U;k.framebufferTextureLayer(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,gt.__webglTexture,W,zt)}else if(T!==null&&W!==0){const gt=Et.get(T.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,gt.__webglTexture,W)}b=-1},this.readRenderTargetPixels=function(T,U,W,Y,F,ot,ct){if(!(T&&T.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let ft=Et.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&ct!==void 0&&(ft=ft[ct]),ft){St.bindFramebuffer(k.FRAMEBUFFER,ft);try{const gt=T.texture,zt=gt.format,Ht=gt.type;if(!Nt.textureFormatReadable(zt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Nt.textureTypeReadable(Ht)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}U>=0&&U<=T.width-Y&&W>=0&&W<=T.height-F&&k.readPixels(U,W,Y,F,Wt.convert(zt),Wt.convert(Ht),ot)}finally{const gt=P!==null?Et.get(P).__webglFramebuffer:null;St.bindFramebuffer(k.FRAMEBUFFER,gt)}}},this.readRenderTargetPixelsAsync=async function(T,U,W,Y,F,ot,ct){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ft=Et.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&ct!==void 0&&(ft=ft[ct]),ft){const gt=T.texture,zt=gt.format,Ht=gt.type;if(!Nt.textureFormatReadable(zt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Nt.textureTypeReadable(Ht))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(U>=0&&U<=T.width-Y&&W>=0&&W<=T.height-F){St.bindFramebuffer(k.FRAMEBUFFER,ft);const It=k.createBuffer();k.bindBuffer(k.PIXEL_PACK_BUFFER,It),k.bufferData(k.PIXEL_PACK_BUFFER,ot.byteLength,k.STREAM_READ),k.readPixels(U,W,Y,F,Wt.convert(zt),Wt.convert(Ht),0);const oe=P!==null?Et.get(P).__webglFramebuffer:null;St.bindFramebuffer(k.FRAMEBUFFER,oe);const Jt=k.fenceSync(k.SYNC_GPU_COMMANDS_COMPLETE,0);return k.flush(),await Kf(k,Jt,4),k.bindBuffer(k.PIXEL_PACK_BUFFER,It),k.getBufferSubData(k.PIXEL_PACK_BUFFER,0,ot),k.deleteBuffer(It),k.deleteSync(Jt),ot}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(T,U=null,W=0){T.isTexture!==!0&&(rs("WebGLRenderer: copyFramebufferToTexture function signature has changed."),U=arguments[0]||null,T=arguments[1]);const Y=Math.pow(2,-W),F=Math.floor(T.image.width*Y),ot=Math.floor(T.image.height*Y),ct=U!==null?U.x:0,ft=U!==null?U.y:0;C.setTexture2D(T,0),k.copyTexSubImage2D(k.TEXTURE_2D,W,0,0,ct,ft,F,ot),St.unbindTexture()};const $i=k.createFramebuffer(),Yi=k.createFramebuffer();this.copyTextureToTexture=function(T,U,W=null,Y=null,F=0,ot=null){T.isTexture!==!0&&(rs("WebGLRenderer: copyTextureToTexture function signature has changed."),Y=arguments[0]||null,T=arguments[1],U=arguments[2],ot=arguments[3]||0,W=null),ot===null&&(F!==0?(rs("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),ot=F,F=0):ot=0);let ct,ft,gt,zt,Ht,It,oe,Jt,He;const Le=T.isCompressedTexture?T.mipmaps[ot]:T.image;if(W!==null)ct=W.max.x-W.min.x,ft=W.max.y-W.min.y,gt=W.isBox3?W.max.z-W.min.z:1,zt=W.min.x,Ht=W.min.y,It=W.isBox3?W.min.z:0;else{const un=Math.pow(2,-F);ct=Math.floor(Le.width*un),ft=Math.floor(Le.height*un),T.isDataArrayTexture?gt=Le.depth:T.isData3DTexture?gt=Math.floor(Le.depth*un):gt=1,zt=0,Ht=0,It=0}Y!==null?(oe=Y.x,Jt=Y.y,He=Y.z):(oe=0,Jt=0,He=0);const jt=Wt.convert(U.format),Ot=Wt.convert(U.type);let Be;U.isData3DTexture?(C.setTexture3D(U,0),Be=k.TEXTURE_3D):U.isDataArrayTexture||U.isCompressedArrayTexture?(C.setTexture2DArray(U,0),Be=k.TEXTURE_2D_ARRAY):(C.setTexture2D(U,0),Be=k.TEXTURE_2D),k.pixelStorei(k.UNPACK_FLIP_Y_WEBGL,U.flipY),k.pixelStorei(k.UNPACK_PREMULTIPLY_ALPHA_WEBGL,U.premultiplyAlpha),k.pixelStorei(k.UNPACK_ALIGNMENT,U.unpackAlignment);const ge=k.getParameter(k.UNPACK_ROW_LENGTH),cn=k.getParameter(k.UNPACK_IMAGE_HEIGHT),pi=k.getParameter(k.UNPACK_SKIP_PIXELS),hn=k.getParameter(k.UNPACK_SKIP_ROWS),Ki=k.getParameter(k.UNPACK_SKIP_IMAGES);k.pixelStorei(k.UNPACK_ROW_LENGTH,Le.width),k.pixelStorei(k.UNPACK_IMAGE_HEIGHT,Le.height),k.pixelStorei(k.UNPACK_SKIP_PIXELS,zt),k.pixelStorei(k.UNPACK_SKIP_ROWS,Ht),k.pixelStorei(k.UNPACK_SKIP_IMAGES,It);const De=T.isDataArrayTexture||T.isData3DTexture,xn=U.isDataArrayTexture||U.isData3DTexture;if(T.isDepthTexture){const un=Et.get(T),Ze=Et.get(U),on=Et.get(un.__renderTarget),vs=Et.get(Ze.__renderTarget);St.bindFramebuffer(k.READ_FRAMEBUFFER,on.__webglFramebuffer),St.bindFramebuffer(k.DRAW_FRAMEBUFFER,vs.__webglFramebuffer);for(let Qn=0;Qn<gt;Qn++)De&&(k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,Et.get(T).__webglTexture,F,It+Qn),k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,Et.get(U).__webglTexture,ot,He+Qn)),k.blitFramebuffer(zt,Ht,ct,ft,oe,Jt,ct,ft,k.DEPTH_BUFFER_BIT,k.NEAREST);St.bindFramebuffer(k.READ_FRAMEBUFFER,null),St.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else if(F!==0||T.isRenderTargetTexture||Et.has(T)){const un=Et.get(T),Ze=Et.get(U);St.bindFramebuffer(k.READ_FRAMEBUFFER,$i),St.bindFramebuffer(k.DRAW_FRAMEBUFFER,Yi);for(let on=0;on<gt;on++)De?k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,un.__webglTexture,F,It+on):k.framebufferTexture2D(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,un.__webglTexture,F),xn?k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,Ze.__webglTexture,ot,He+on):k.framebufferTexture2D(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,Ze.__webglTexture,ot),F!==0?k.blitFramebuffer(zt,Ht,ct,ft,oe,Jt,ct,ft,k.COLOR_BUFFER_BIT,k.NEAREST):xn?k.copyTexSubImage3D(Be,ot,oe,Jt,He+on,zt,Ht,ct,ft):k.copyTexSubImage2D(Be,ot,oe,Jt,zt,Ht,ct,ft);St.bindFramebuffer(k.READ_FRAMEBUFFER,null),St.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else xn?T.isDataTexture||T.isData3DTexture?k.texSubImage3D(Be,ot,oe,Jt,He,ct,ft,gt,jt,Ot,Le.data):U.isCompressedArrayTexture?k.compressedTexSubImage3D(Be,ot,oe,Jt,He,ct,ft,gt,jt,Le.data):k.texSubImage3D(Be,ot,oe,Jt,He,ct,ft,gt,jt,Ot,Le):T.isDataTexture?k.texSubImage2D(k.TEXTURE_2D,ot,oe,Jt,ct,ft,jt,Ot,Le.data):T.isCompressedTexture?k.compressedTexSubImage2D(k.TEXTURE_2D,ot,oe,Jt,Le.width,Le.height,jt,Le.data):k.texSubImage2D(k.TEXTURE_2D,ot,oe,Jt,ct,ft,jt,Ot,Le);k.pixelStorei(k.UNPACK_ROW_LENGTH,ge),k.pixelStorei(k.UNPACK_IMAGE_HEIGHT,cn),k.pixelStorei(k.UNPACK_SKIP_PIXELS,pi),k.pixelStorei(k.UNPACK_SKIP_ROWS,hn),k.pixelStorei(k.UNPACK_SKIP_IMAGES,Ki),ot===0&&U.generateMipmaps&&k.generateMipmap(Be),St.unbindTexture()},this.copyTextureToTexture3D=function(T,U,W=null,Y=null,F=0){return T.isTexture!==!0&&(rs("WebGLRenderer: copyTextureToTexture3D function signature has changed."),W=arguments[0]||null,Y=arguments[1]||null,T=arguments[2],U=arguments[3],F=arguments[4]||0),rs('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(T,U,W,Y,F)},this.initRenderTarget=function(T){Et.get(T).__webglFramebuffer===void 0&&C.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?C.setTextureCube(T,0):T.isData3DTexture?C.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?C.setTexture2DArray(T,0):C.setTexture2D(T,0),St.unbindTexture()},this.resetState=function(){A=0,E=0,P=null,St.reset(),Se.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Mi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorspace=ve._getDrawingBufferColorSpace(t),e.unpackColorSpace=ve._getUnpackColorSpace()}}const Xl={bvg1989:{id:"bvg1989",name:{tr:"BVG 1989 Sandgelb (Klasik)",de:"BVG 1989 Sandgelb",en:"BVG 1989 Sand Yellow"},primary:"#d8b44e",secondary:"#d8b44e",stripe:"#3b3528",roof:"#e7dfc7",bumper:"#252629",skirt:"#2f2d28",interiorWall:"#d6cdb4",seatColor:"#6f4e37",seatPattern:"brown-velour",logoText:"BVG"},bvg1994:{id:"bvg1994",name:{tr:"BVG 1994 Verkehrsgelb",de:"BVG 1994 Verkehrsgelb",en:"BVG 1994 Traffic Yellow"},primary:"#f2c200",secondary:"#e8e8e4",stripe:"#1f2328",roof:"#f1f1ed",bumper:"#1c1f24",skirt:"#25282e",interiorWall:"#dcdcd6",seatColor:"#254a78",seatPattern:"blue-grid",logoText:"BVG"},berlinTradition:{id:"berlinTradition",name:{tr:"Berlin Gelenek (Elfenbein)",de:"Berlin Tradition (Elfenbein)",en:"Berlin Tradition (Ivory)"},primary:"#e5d4a1",secondary:"#b83c2a",stripe:"#f4ecd4",roof:"#f0e6c8",bumper:"#2e2a26",skirt:"#8f2e20",interiorWall:"#dfd6be",seatColor:"#7a2c24",seatPattern:"burgundy",logoText:"BVG"},iettBonus:{id:"iettBonus",name:{tr:"İETT İstanbul (Bonus)",de:"IETT Istanbul (Bonus)",en:"IETT Istanbul (Bonus)"},primary:"#d99a1e",secondary:"#d99a1e",stripe:"#1f2937",roof:"#ece8dc",bumper:"#1a1e24",skirt:"#b87f12",interiorWall:"#dcd8ce",seatColor:"#1d4f8a",seatPattern:"istanbul-blue",logoText:"İETT"}},ql={ng272:{id:"ng272",name:"MAN NG272 (1992)",shortName:"MAN NG272",category:{tr:"18m Körüklü (Gelenkbus)",de:"18m Gelenkbus",en:"18m Articulated"},year:1992,length:17.94,frontLength:10.65,rearLength:6.45,bellowsLength:1.05,width:2.5,height:3.05,floorHeight:.34,wheelRadius:.5,wheelBase:5.58,trailerAxleOffset:4.15,hitchOffset:-4.4,articulated:!0,maxArticulationDeg:52,jackknifeWarningDeg:44,doubleDecker:!1,decks:1,doors:3,doorPositions:[{id:0,label:"D1",body:"front",z:4.15,side:1,width:1.25,role:"entry"},{id:1,label:"D2",body:"front",z:-.95,side:1,width:1.25,role:"exit"},{id:2,label:"D3",body:"rear",z:-1.65,side:1,width:1.25,role:"exit"}],kneelingDrop:.085,hasKneeling:!0,displayType:"annax",gearboxDefault:"auto",hasManualOption:!1,enginePowerHp:270,maxTorqueNm:1100,maxRpm:2350,idleRpm:580,maxSpeedKmh:76,massKg:17200,dragCoeff:.72,capacitySeated:42,capacityStanding:118,maxSteerDeg:43,fuelTankLiters:310,cameraDriver:{x:-.78,y:1.82,z:4.45},cameraTicket:{x:-.45,y:1.56,z:4.78,targetX:-.05,targetY:1.26,targetZ:4.95},cameraIbis:{x:-.72,y:1.52,z:4.85,targetX:-.35,targetY:1.32,targetZ:5.15},cameraCabin:{x:0,y:1.78,z:-2,targetX:0,targetY:1.4,targetZ:3.5},cockpitStyle:"modern92",defaultLivery:"bvg1989",description:{tr:"OMSI 2’nin efsane 18 metrelik körüklü BVG otobüsü. Gerçekçi körük mafsal fiziği, kuyruk savurma, 3 kapı, çömelme (kneeling) ve Voith otomatik şanzıman.",de:"Der legendäre 18m-Gelenkbus von OMSI 2 mit echter Knickphysik, Ausschwenken, 3 Türen, Kneeling und Voith-Automatik.",en:"OMSI 2’s iconic 18m articulated BVG bus with realistic bellows hitch physics, tail swing, 3 doors, kneeling and Voith automatic."}},nl202:{id:"nl202",name:"MAN NL202 (1992)",shortName:"MAN NL202",category:{tr:"12m Alçak Taban (Solo)",de:"12m Niederflur-Solo",en:"12m Low-Floor Solo"},year:1992,length:11.95,frontLength:11.95,rearLength:0,bellowsLength:0,width:2.5,height:2.98,floorHeight:.34,wheelRadius:.49,wheelBase:5.875,articulated:!1,maxArticulationDeg:0,jackknifeWarningDeg:90,doubleDecker:!1,decks:1,doors:2,doorPositions:[{id:0,label:"D1",body:"front",z:4.55,side:1,width:1.25,role:"entry"},{id:1,label:"D2",body:"front",z:-.95,side:1,width:1.25,role:"exit"}],kneelingDrop:.085,hasKneeling:!0,displayType:"annax",gearboxDefault:"auto",hasManualOption:!1,enginePowerHp:204,maxTorqueNm:820,maxRpm:2300,idleRpm:580,maxSpeedKmh:78,massKg:11400,dragCoeff:.68,capacitySeated:34,capacityStanding:68,maxSteerDeg:44,fuelTankLiters:250,cameraDriver:{x:-.78,y:1.8,z:4.82},cameraTicket:{x:-.45,y:1.54,z:5.15,targetX:-.05,targetY:1.25,targetZ:5.35},cameraIbis:{x:-.72,y:1.5,z:5.2,targetX:-.35,targetY:1.3,targetZ:5.52},cameraCabin:{x:0,y:1.75,z:-4.2,targetX:0,targetY:1.35,targetZ:4},cockpitStyle:"modern92",defaultLivery:"bvg1994",description:{tr:"Çevik ve modern 12 metrelik alçak taban şehir içi otobüsü. Dar sokaklar, hızlı hızlanma ve Voith DIWA otomatik vites.",de:"Wendiger 12m-Niederflurbus für dichten Stadtverkehr mit Kneeling und Voith-DIWA-Automatik.",en:"Agile 12m low-floor city bus built for tight urban turns with kneeling suspension and Voith DIWA automatic."}},sd202:{id:"sd202",name:"MAN SD202 D92 (1992)",shortName:"MAN D92",category:{tr:"Çift Katlı (Doppeldecker)",de:"Doppeldecker (D92)",en:"Double-Decker (D92)"},year:1992,length:11.4,frontLength:11.4,rearLength:0,bellowsLength:0,width:2.5,height:4.06,floorHeight:.48,wheelRadius:.5,wheelBase:5.5,articulated:!1,maxArticulationDeg:0,jackknifeWarningDeg:90,doubleDecker:!0,decks:2,doors:2,doorPositions:[{id:0,label:"D1",body:"front",z:4.25,side:1,width:1.25,role:"entry"},{id:1,label:"D2",body:"front",z:-.65,side:1,width:1.25,role:"exit"}],kneelingDrop:.04,hasKneeling:!1,displayType:"annax",gearboxDefault:"auto",hasManualOption:!1,enginePowerHp:215,maxTorqueNm:860,maxRpm:2250,idleRpm:560,maxSpeedKmh:72,massKg:13200,dragCoeff:.85,capacitySeated:78,capacityStanding:32,maxSteerDeg:42,fuelTankLiters:280,cameraDriver:{x:-.78,y:1.85,z:4.55},cameraTicket:{x:-.45,y:1.6,z:4.88,targetX:-.05,targetY:1.32,targetZ:5.05},cameraIbis:{x:-.72,y:1.56,z:4.92,targetX:-.35,targetY:1.35,targetZ:5.25},cameraCabin:{x:0,y:3.35,z:-2.8,targetX:0,targetY:2.95,targetZ:4.8},cockpitStyle:"modern92",defaultLivery:"bvg1989",description:{tr:"Berlin’in simgesi çift katlı SD202 D92! Yüksek ağırlık merkezi (daha fazla gövde yatması), iç merdiven, üst kat kamerası ve ANNAX matris tabela.",de:"Das Berliner Wahrzeichen als Doppeldecker! Höherer Schwerpunkt, Innentreppe, Oberdeck-Kamera und ANNAX-Matrix.",en:"Berlin’s iconic double-decker D92! Higher center of gravity with realistic body roll, interior stairs, upper-deck camera and ANNAX matrix."}},sd200:{id:"sd200",name:"MAN SD200 SD85 (1985)",shortName:"MAN SD85",category:{tr:"Klasik Çift Katlı (Rollband)",de:"Oldtimer Doppeldecker (Rollband)",en:"Vintage Double-Decker"},year:1985,length:11.4,frontLength:11.4,rearLength:0,bellowsLength:0,width:2.5,height:4.08,floorHeight:.56,wheelRadius:.5,wheelBase:5.5,articulated:!1,maxArticulationDeg:0,jackknifeWarningDeg:90,doubleDecker:!0,decks:2,doors:2,doorPositions:[{id:0,label:"D1",body:"front",z:4.2,side:1,width:1.22,role:"entry"},{id:1,label:"D2",body:"front",z:-.75,side:1,width:1.22,role:"exit"}],kneelingDrop:0,hasKneeling:!1,displayType:"rollband",gearboxDefault:"manual",hasManualOption:!0,enginePowerHp:192,maxTorqueNm:760,maxRpm:2200,idleRpm:540,maxSpeedKmh:68,massKg:13450,dragCoeff:.88,capacitySeated:76,capacityStanding:30,maxSteerDeg:41,fuelTankLiters:260,cameraDriver:{x:-.78,y:1.92,z:4.5},cameraTicket:{x:-.45,y:1.65,z:4.82,targetX:-.05,targetY:1.38,targetZ:5.02},cameraIbis:{x:-.72,y:1.62,z:4.88,targetX:-.35,targetY:1.4,targetZ:5.2},cameraCabin:{x:0,y:3.38,z:-2.8,targetX:0,targetY:2.98,targetZ:4.8},cockpitStyle:"vintage85",defaultLivery:"bvg1989",description:{tr:"1985 nostaljisi! Mekanik döner bez tabela (Rollband), seçilebilir 5 ileri manuel vites + debriyaj ve klasik VDO analog göstergeler.",de:"Nostalgie pur von 1985! Mechanisches Rollband, wahlweise 5-Gang-Schaltgetriebe mit Kupplung und klassische VDO-Rundinstrumente.",en:"Pure 1985 nostalgia! Mechanical scrolling Rollband destination sign, selectable 5-speed manual gearbox with clutch, and vintage VDO gauges."}}},ey=Object.values(ql),ny=Object.values(Xl);function Ks(i){return ql[i]||ql.ng272}function $l(i){return Xl[i]||Xl.bvg1989}function Ac(i,t=6){return i<1989||i===1989&&t<11?"preWall":i===1989&&t===11||i===1990?"mauerfall":"unified"}function so(i,t=6){return i<1989||i===1989&&t<11}function iy(i,t=6){return i>1991||i===1991&&t>=2}function Rn(i,t,e=12,n=2,s={}){return{id:i,points:t,width:e,lanes:n,oneWay:!!s.oneWay,cobble:!!s.cobble,sidewalkWidth:s.sidewalkWidth??4.2,treeSpacing:s.treeSpacing??28,lampSpacing:s.lampSpacing??32,hasBuildings:s.hasBuildings??!0,buildingStyle:s.buildingStyle||"spandau",chronoMinYear:s.chronoMinYear??1900,chronoMaxYear:s.chronoMaxYear??2100}}const sy=[Rn("ruhleben-west",[[540,0],[320,0],[160,0],[0,0]],14,4,{buildingStyle:"urban",lampSpacing:28}),Rn("stadtgrenze-road",[[0,0],[-180,0],[-360,0],[-480,0]],13,2,{buildingStyle:"spandau",lampSpacing:30}),Rn("falkensee-extension",[[-480,0],[-620,0],[-760,0]],11,2,{buildingStyle:"suburban",treeSpacing:22,chronoMinYear:1990}),Rn("north-spine",[[0,0],[0,-140],[0,-280],[0,-420],[0,-520]],12.5,2,{buildingStyle:"spandau",treeSpacing:24}),Rn("freudstrasse-west",[[0,-520],[-140,-520],[-280,-520],[-360,-460],[-360,-260],[-360,0]],11.5,2,{buildingStyle:"suburban",treeSpacing:20}),Rn("south-loop",[[540,0],[540,120],[480,220],[220,220],[0,220],[0,0]],12,2,{buildingStyle:"altstadt",cobble:!0}),Rn("ruhleben-turn",[[540,0],[610,0],[610,-70],[540,-70],[540,0]],11,2,{hasBuildings:!1,treeSpacing:20}),Rn("nervenklinik-turn",[[0,-520],[60,-520],[60,-580],[0,-580],[0,-520]],10.5,2,{hasBuildings:!1,treeSpacing:18}),Rn("falkensee-turn",[[-760,0],[-820,0],[-820,-60],[-760,-60],[-760,0]],10.5,2,{hasBuildings:!1,treeSpacing:18,chronoMinYear:1990}),Rn("east-parkway",[[320,0],[320,-180],[200,-280],[0,-280]],11,2,{buildingStyle:"suburban",treeSpacing:20})],ry=[{id:"ruhleben",name:"U Ruhleben",x:520,z:0,side:-1,dir:[-1,0],shelter:!0,timingPoint:!0},{id:"ruhleben_e",name:"U Ruhleben",x:500,z:0,side:1,dir:[1,0],shelter:!0,timingPoint:!0},{id:"kaserne",name:"Charlottenburger Chaussee",x:350,z:0,side:-1,dir:[-1,0],shelter:!0},{id:"kaserne_e",name:"Charlottenburger Chaussee",x:350,z:0,side:1,dir:[1,0],shelter:!1},{id:"kloster",name:"Klosterstraße",x:170,z:0,side:-1,dir:[-1,0],shelter:!0},{id:"kloster_e",name:"Klosterstraße",x:170,z:0,side:1,dir:[1,0],shelter:!0},{id:"rathaus_w",name:"U Rathaus Spandau",x:45,z:0,side:-1,dir:[-1,0],shelter:!0,timingPoint:!0},{id:"rathaus_e",name:"U Rathaus Spandau",x:-45,z:0,side:1,dir:[1,0],shelter:!0,timingPoint:!0},{id:"rathaus_n",name:"U Rathaus Spandau",x:0,z:-42,side:1,dir:[0,-1],shelter:!0,timingPoint:!0},{id:"rathaus_s",name:"U Rathaus Spandau",x:0,z:-48,side:-1,dir:[0,1],shelter:!0,timingPoint:!0},{id:"galenstr_n",name:"Galenstraße",x:0,z:-150,side:1,dir:[0,-1],shelter:!0},{id:"galenstr_s",name:"Galenstraße",x:0,z:-150,side:-1,dir:[0,1],shelter:!1},{id:"waldkh_n",name:"Waldkrankenhaus",x:0,z:-290,side:1,dir:[0,-1],shelter:!0,timingPoint:!0},{id:"waldkh_s",name:"Waldkrankenhaus",x:0,z:-290,side:-1,dir:[0,1],shelter:!0,timingPoint:!0},{id:"stadtrand_n",name:"Stadtrandstraße",x:0,z:-420,side:1,dir:[0,-1],shelter:!0},{id:"stadtrand_s",name:"Stadtrandstraße",x:0,z:-420,side:-1,dir:[0,1],shelter:!1},{id:"nervenklinik",name:"Nervenklinik",x:0,z:-505,side:1,dir:[0,-1],shelter:!0,timingPoint:!0},{id:"nervenklinik_out",name:"Nervenklinik",x:0,z:-505,side:-1,dir:[0,1],shelter:!0,timingPoint:!0},{id:"seeburger",name:"Seeburger Straße",x:-175,z:0,side:-1,dir:[-1,0],shelter:!0},{id:"seeburger_e",name:"Seeburger Straße",x:-175,z:0,side:1,dir:[1,0],shelter:!0},{id:"heerstr",name:"Heerstraße / Magistratsweg",x:-330,z:0,side:-1,dir:[-1,0],shelter:!0},{id:"heerstr_e",name:"Heerstraße / Magistratsweg",x:-330,z:0,side:1,dir:[1,0],shelter:!1},{id:"stadtgrenze",name:"Staaken / Stadtgrenze",x:-455,z:0,side:-1,dir:[-1,0],shelter:!0,timingPoint:!0},{id:"stadtgrenze_e",name:"Staaken / Stadtgrenze",x:-455,z:0,side:1,dir:[1,0],shelter:!0,timingPoint:!0},{id:"falkensee_mid",name:"Seegefelder Straße",x:-610,z:0,side:-1,dir:[-1,0],shelter:!1},{id:"falkensee_mid_e",name:"Seegefelder Straße",x:-610,z:0,side:1,dir:[1,0],shelter:!1},{id:"falkensee",name:"Falkensee Bahnhof",x:-740,z:0,side:-1,dir:[-1,0],shelter:!0,timingPoint:!0},{id:"falkensee_e",name:"Falkensee Bahnhof",x:-740,z:0,side:1,dir:[1,0],shelter:!0,timingPoint:!0},{id:"freudstr",name:"Freudstraße",x:-240,z:-520,side:1,dir:[-1,0],shelter:!0,timingPoint:!0},{id:"freudstr_e",name:"Freudstraße",x:-240,z:-520,side:-1,dir:[1,0],shelter:!0,timingPoint:!0},{id:"westerwald",name:"Westerwaldstraße",x:-360,z:-260,side:1,dir:[0,1],shelter:!0},{id:"westerwald_n",name:"Westerwaldstraße",x:-360,z:-260,side:-1,dir:[0,-1],shelter:!1},{id:"altstadt_markt",name:"Altstadt Spandau / Markt",x:220,z:220,side:1,dir:[-1,0],shelter:!0},{id:"brunsbuetteler",name:"Brunsbütteler Damm",x:460,z:220,side:1,dir:[-1,0],shelter:!1}],ay=[{id:"int-rathaus",x:0,z:0,hasTrafficLight:!0,cycleSec:34},{id:"int-ruhleben",x:320,z:0,hasTrafficLight:!0,cycleSec:30},{id:"int-waldkh",x:0,z:-280,hasTrafficLight:!0,cycleSec:30},{id:"int-west",x:-360,z:0,hasTrafficLight:!0,cycleSec:32}],oy=[{id:"rathaus-spandau",type:"rathaus",name:"Rathaus Spandau",x:-48,z:-52,rotY:0},{id:"ubahn-ruhleben",type:"ubahn",name:"U-Bahnhof Ruhleben",x:565,z:-38,rotY:Math.PI/2},{id:"nervenklinik-gate",type:"hospital",name:"Nervenklinik Spandau",x:-42,z:-555,rotY:0},{id:"waldkh-bldg",type:"hospital",name:"Waldkrankenhaus",x:48,z:-285,rotY:-Math.PI/2},{id:"nikolai-church",type:"church",name:"St. Nikolai Kirche",x:185,z:165,rotY:0},{id:"falkensee-bhf",type:"station",name:"Falkensee Bahnhof",x:-790,z:-48,rotY:0,chronoMinYear:1990},{id:"berlin-wall",type:"berlinWall",name:"Berliner Mauer / Grenzübergang Staaken",x:-488,z:0,rotY:0,chronoMaxYear:1990}],ly=[Rn("grundorf-main",[[-280,0],[-120,0],[0,0],[160,0],[320,0]],11.5,2,{buildingStyle:"village",treeSpacing:22}),Rn("grundorf-loop-e",[[320,0],[380,-40],[380,-140],[320,-180],[220,-180],[160,-120],[160,0]],11,2,{buildingStyle:"village",treeSpacing:24}),Rn("grundorf-loop-w",[[-280,0],[-340,0],[-340,-70],[-280,-70],[-280,0]],10.5,2,{hasBuildings:!1,treeSpacing:18})],cy=[{id:"g_bauernhof",name:"Nordspitze Bauernhof",x:-265,z:0,side:1,dir:[1,0],shelter:!0,timingPoint:!0},{id:"g_nordspitze",name:"Nordspitze",x:-120,z:0,side:1,dir:[1,0],shelter:!1},{id:"g_dorf",name:"Grundorf Dorf",x:10,z:0,side:1,dir:[1,0],shelter:!0,timingPoint:!0},{id:"g_einstein",name:"Einsteindorf",x:165,z:0,side:1,dir:[1,0],shelter:!0},{id:"g_kh",name:"Einsteindorf Krankenhaus",x:315,z:-180,side:1,dir:[-1,0],shelter:!0,timingPoint:!0},{id:"g_dorf_ret",name:"Grundorf Dorf",x:10,z:0,side:-1,dir:[-1,0],shelter:!0,timingPoint:!0},{id:"g_nord_ret",name:"Nordspitze",x:-120,z:0,side:-1,dir:[-1,0],shelter:!1},{id:"g_bauernhof_end",name:"Nordspitze Bauernhof",x:-265,z:0,side:-1,dir:[-1,0],shelter:!0,timingPoint:!0}],hy=[{id:"int-g-einstein",x:160,z:0,hasTrafficLight:!0,cycleSec:28}],uy=[{id:"g-farm",type:"barn",name:"Nordspitze Bauernhof",x:-280,z:42,rotY:0},{id:"g-church",type:"church",name:"Grundorf Kirche",x:20,z:-42,rotY:0},{id:"g-hospital",type:"hospital",name:"Einsteindorf Krankenhaus",x:315,z:-225,rotY:0}],Yl={spandau:{id:"spandau",name:{tr:"Berlin-Spandau (1986–1994)",de:"Berlin-Spandau (1986–1994)",en:"Berlin-Spandau (1986–1994)"},description:{tr:"Efsanevi Batı Berlin haritası! Chrono sistemiyle Berlin Duvarı yıkılmadan önce (Hat 5 / 92) veya birleşme sonrası (Hat 130 / 137 Falkensee) sür.",de:"Die legendäre Berlin-Karte mit Chrono-System: vor dem Mauerfall (Linie 5 / 92) oder nach 1991 (Linie 130 / 137 bis Falkensee).",en:"The iconic West Berlin map with Chrono evolution: pre-Wall fall (Lines 5 / 92) or reunified 1991+ (Lines 130 / 137 to Falkensee)."},hasChrono:!0,defaultYear:1989,defaultMonth:10,bounds:{minX:-920,maxX:720,minZ:-680,maxZ:340},roads:sy,stops:ry,intersections:ay,landmarks:oy,routes:[{id:"line5_out",linePre:"5",linePost:"130",ibisPre:"00501",ibisPost:"13001",routeCode:"01",zielCode:"012",destName:"Nervenklinik",destSubtitle:"über U Rathaus Spandau",chronoPhase:"all",color:"#2563eb",distanceKm:4.8,waypoints:[[520,0],[350,0],[170,0],[45,0],[0,0],[0,-42],[0,-150],[0,-290],[0,-420],[0,-505]],stops:[{id:"ruhleben",offsetSec:0},{id:"kaserne",offsetSec:45},{id:"kloster",offsetSec:90},{id:"rathaus_w",offsetSec:130},{id:"galenstr_n",offsetSec:175},{id:"waldkh_n",offsetSec:220},{id:"stadtrand_n",offsetSec:265},{id:"nervenklinik",offsetSec:310}]},{id:"line5_ret",linePre:"5",linePost:"130",ibisPre:"00501",ibisPost:"13001",routeCode:"02",zielCode:"001",destName:"U Ruhleben",destSubtitle:"über U Rathaus Spandau",chronoPhase:"all",color:"#2563eb",distanceKm:4.8,waypoints:[[0,-505],[0,-420],[0,-290],[0,-150],[0,-48],[0,0],[170,0],[350,0],[500,0]],stops:[{id:"nervenklinik_out",offsetSec:0},{id:"stadtrand_s",offsetSec:40},{id:"waldkh_s",offsetSec:85},{id:"galenstr_s",offsetSec:130},{id:"rathaus_s",offsetSec:170},{id:"kloster_e",offsetSec:220},{id:"kaserne_e",offsetSec:265},{id:"ruhleben_e",offsetSec:315}]},{id:"line92_west",linePre:"92",linePost:"137",ibisPre:"09201",ibisPost:"13701",routeCode:"01",zielCode:"045",destNamePre:"Stadtgrenze",destNamePost:"Falkensee Bf",destName:"Stadtgrenze",destSubtitle:"über U Rathaus Spandau",chronoPhase:"all",color:"#dc2626",distanceKm:5.4,waypointsPre:[[-240,-520],[-280,-520],[-360,-460],[-360,-260],[-360,0],[-455,0]],waypointsPost:[[-240,-520],[-280,-520],[-360,-460],[-360,-260],[-360,0],[-455,0],[-480,0],[-610,0],[-740,0]],waypoints:[[-240,-520],[-280,-520],[-360,-460],[-360,-260],[-360,0],[-455,0],[-610,0],[-740,0]],stopsPre:[{id:"freudstr",offsetSec:0},{id:"westerwald",offsetSec:75},{id:"heerstr",offsetSec:145},{id:"stadtgrenze",offsetSec:195}],stopsPost:[{id:"freudstr",offsetSec:0},{id:"westerwald",offsetSec:75},{id:"heerstr",offsetSec:145},{id:"stadtgrenze",offsetSec:195},{id:"falkensee_mid",offsetSec:245},{id:"falkensee",offsetSec:295}],stops:[{id:"freudstr",offsetSec:0},{id:"westerwald",offsetSec:75},{id:"heerstr",offsetSec:145},{id:"stadtgrenze",offsetSec:195}]},{id:"line5n_night",linePre:"5N",linePost:"N30",ibisPre:"90501",ibisPost:"93001",routeCode:"01",zielCode:"099",destName:"U Rathaus Spandau",destSubtitle:"Nachtlinie / Altstadt",chronoPhase:"all",color:"#6366f1",distanceKm:4.1,waypoints:[[520,0],[540,0],[540,120],[480,220],[220,220],[0,220],[0,0],[0,-42]],stops:[{id:"ruhleben",offsetSec:0},{id:"brunsbuetteler",offsetSec:70},{id:"altstadt_markt",offsetSec:140},{id:"rathaus_n",offsetSec:215}]}]},grundorf:{id:"grundorf",name:{tr:"Grundorf (Eğitim Haritası)",de:"Grundorf (Übungskarte)",en:"Grundorf (Training Map)"},description:{tr:"OMSI 2’nin klasik kısa eğitim hattı: Line 76 (Nordspitze Bauernhof ↔ Einsteindorf Krankenhaus). Yeni başlayanlar ve hız testi için ideal.",de:"Die klassische kurze Übungskarte mit Linie 76 zwischen Bauernhof und Krankenhaus.",en:"The classic compact training map featuring Line 76 from Nordspitze Bauernhof to Einsteindorf Krankenhaus."},hasChrono:!1,defaultYear:1989,defaultMonth:6,bounds:{minX:-420,maxX:460,minZ:-290,maxZ:140},roads:ly,stops:cy,intersections:hy,landmarks:uy,routes:[{id:"line76_out",linePre:"76",linePost:"76",ibisPre:"07601",ibisPost:"07601",routeCode:"01",zielCode:"076",destName:"Krankenhaus",destSubtitle:"Einsteindorf",chronoPhase:"all",color:"#16a34a",distanceKm:2.3,waypoints:[[-265,0],[-120,0],[10,0],[165,0],[320,0],[380,-40],[380,-140],[315,-180]],stops:[{id:"g_bauernhof",offsetSec:0},{id:"g_nordspitze",offsetSec:40},{id:"g_dorf",offsetSec:80},{id:"g_einstein",offsetSec:120},{id:"g_kh",offsetSec:175}]},{id:"line76_ret",linePre:"76",linePost:"76",ibisPre:"07601",ibisPost:"07601",routeCode:"02",zielCode:"075",destName:"Bauernhof",destSubtitle:"Nordspitze",chronoPhase:"all",color:"#16a34a",distanceKm:2.2,waypoints:[[315,-180],[220,-180],[160,-120],[160,0],[10,0],[-120,0],[-265,0]],stops:[{id:"g_kh",offsetSec:0},{id:"g_dorf_ret",offsetSec:80},{id:"g_nord_ret",offsetSec:120},{id:"g_bauernhof_end",offsetSec:165}]}]}},dy=Object.values(Yl);function Jn(i){return Yl[i]||Yl.spandau}function Gn(i,t,e=1989,n=10){const s=Jn(i),r=s.routes.find(g=>g.id===t)||s.routes[0],a=iy(e,n),o=!so(e,n),l=a?r.linePost:r.linePre,c=a?r.ibisPost:r.ibisPre,h=o&&r.destNamePost?r.destNamePost:r.destNamePre||r.destName,u=o&&r.waypointsPost?r.waypointsPost:r.waypointsPre||r.waypoints,f=(o&&r.stopsPost?r.stopsPost:r.stopsPre||r.stops).map((g,_)=>{const m=s.stops.find(p=>p.id===g.id);return m?{...m,offsetSec:g.offsetSec,index:_}:null}).filter(Boolean);return{...r,line:l,ibisCode:c,destName:h,waypoints:u,stops:f,postRenumbering:a,wallStanding:!o}}function Kl(i,t,e=1989,n=10){const s=Gn(i,t,e,n),r=s.waypoints[0],a=s.waypoints[1]||[r[0]+10,r[1]],o=a[0]-r[0],l=a[1]-r[1],c=Math.hypot(o,l)||1,h=o/c,u=l/c,d=Math.atan2(h,u),f=-u,g=h;return{x:r[0]+f*2.8,z:r[1]+g*2.8,yaw:d}}function nu(i,t,e,n=1989,s=10){const r=Jn(i),a=String(t||"").slice(0,3),o=String(e||"").padStart(2,"0");for(const l of r.routes){const c=Gn(i,l.id,n,s),h=l.ibisPre.slice(0,3)===a,u=l.ibisPost.slice(0,3)===a;if((h||u)&&l.routeCode===o)return c}for(const l of r.routes){const c=Gn(i,l.id,n,s);if(String(c.line)===String(t).replace(/^0+/,"")&&l.routeCode===o)return c}return null}function vd(i,t,e,n,s,r){const a=s-e,o=r-n,l=a*a+o*o;if(l<1e-6)return{distSq:(i-e)**2+(t-n)**2,t:0,cx:e,cz:n};const c=Math.max(0,Math.min(1,((i-e)*a+(t-n)*o)/l)),h=e+a*c,u=n+o*c;return{distSq:(i-h)**2+(t-u)**2,t:c,cx:h,cz:u}}function yd(i,t,e,n=1989){const s=Jn(i);let r={dist:1/0,halfWidth:6,roadId:null,cx:t,cz:e,onCurb:!1,offRoad:!0};for(const a of s.roads)if(!(n<a.chronoMinYear||n>a.chronoMaxYear))for(let o=0;o<a.points.length-1;o++){const l=a.points[o],c=a.points[o+1],h=vd(t,e,l[0],l[1],c[0],c[1]),u=Math.sqrt(h.distSq);if(u<r.dist){const d=a.width*.5;r={dist:u,halfWidth:d,roadId:a.id,cx:h.cx,cz:h.cz,onCurb:u>d-.5&&u<d+1.2,offRoad:u>d+a.sidewalkWidth}}}return r}function fy(i,t,e){return i!=="spandau"||!so(t,e)?null:{x:-488,zMin:-120,zMax:120,thickness:3}}const Hi=[{id:"kurz",code:"K",pricePf:170,priceDM:1.7,keyHint:"1",name:{tr:"Kurzstrecke (Kısa Mesafe)",de:"Kurzstrecke",en:"Short Trip"},shortName:{tr:"Kısa",de:"Kurz",en:"Short"},color:"#3b82f6",weight:22},{id:"normal",code:"N",pricePf:270,priceDM:2.7,keyHint:"2",name:{tr:"Normaltarif (Tam Bilet)",de:"Normaltarif",en:"Single Adult"},shortName:{tr:"Tam",de:"Normal",en:"Adult"},color:"#eab308",weight:42},{id:"ermaessigt",code:"E",pricePf:170,priceDM:1.7,keyHint:"3",name:{tr:"Ermäßigt (İndirimli / Öğrenci)",de:"Ermäßigt",en:"Reduced / Child"},shortName:{tr:"İnd.",de:"Erm.",en:"Red."},color:"#22c55e",weight:18},{id:"tageskarte",code:"T",pricePf:900,priceDM:9,keyHint:"4",name:{tr:"Tageskarte (Günlük Kart)",de:"Tageskarte",en:"Day Pass"},shortName:{tr:"Günlük",de:"Tag",en:"Day"},color:"#f97316",weight:10},{id:"sammelkarte",code:"S",pricePf:1e3,priceDM:10,keyHint:"5",name:{tr:"Sammelkarte (4’lü Çoklu Bilet)",de:"Sammelkarte (4er)",en:"4-Trip Strip"},shortName:{tr:"Çoklu",de:"Sammel",en:"Multi"},color:"#a855f7",weight:8}],py=[{id:"5dm",valuePf:500,label:"5 DM",type:"coin",color:"#d4d8de",size:30},{id:"2dm",valuePf:200,label:"2 DM",type:"coin",color:"#cbd2da",size:27},{id:"1dm",valuePf:100,label:"1 DM",type:"coin",color:"#bfc7d1",size:24},{id:"50pf",valuePf:50,label:"50 Pf",type:"coin",color:"#b4bcc6",size:22},{id:"10pf",valuePf:10,label:"10 Pf",type:"coin",color:"#c49a55",size:20},{id:"5pf",valuePf:5,label:"5 Pf",type:"coin",color:"#b58442",size:18}],my={kurz:[170,200,500,1e3],normal:[270,300,500,1e3,2e3],ermaessigt:[170,200,500,1e3],tageskarte:[900,1e3,2e3],sammelkarte:[1e3,2e3]};function Hs(i){return`${(Math.round(i)/100).toFixed(2).replace(".",",")} DM`}function iu(i){return Hi.find(t=>t.id===i)||Hi[1]}function gy(){const i=Hi.reduce((r,a)=>r+a.weight,0);let t=Math.random()*i,e=Hi[1];for(const r of Hi)if(t-=r.weight,t<=0){e=r;break}const n=my[e.id]||[e.pricePf],s=n[Math.floor(Math.random()*n.length)];return{ticketId:e.id,ticket:e,paidPf:s,changeDuePf:s-e.pricePf}}const _y=[{code:"tr",label:"🇹🇷 Türkçe"},{code:"de",label:"🇩🇪 Deutsch"},{code:"en",label:"🇬🇧 English"}],Ta={tr:{appTitle:"OMSI 2: Modern Edition",appSubtitle:"Berlin-Spandau 1986–1994 • Gerçekçi Otobüs Fizikleri & Çok Oyunculu",tabPlay:"Sefer Başlat",tabMultiplayer:"Çok Oyunculu Lobi",tabControls:"Kontroller (F1)",tabCareer:"Kariyer",selectMap:"Harita Seçimi",chronoYear:"Chrono Yılı (Tarih Evrimi)",chronoPreWall:"Duvar Ayakta • Eski Hatlar (5 / 92 / 5N)",chronoFall:"Duvar Yıkıldı! (Mauerfall) • Trabant Akını",chronoUnified:"Birleşmiş Berlin • Yeni Hatlar (130 / 137 / N30) • Falkensee Açık",selectBus:"Otobüs Seçimi",selectLivery:"Boya / Kaplama",selectRoute:"Hat & Güzergah",selectWeather:"Hava Durumu",selectSeason:"Mevsim",selectTime:"Saat (24s)",realismPreset:"Gerçekçilik Seviyesi",gearbox:"Şanzıman",autoGear:"Otomatik (Voith DIWA)",manualGear:"Manuel (5 İleri + Debriyaj)",autoTicket:"Otomatik Bilet & Para Üstü",randomFailures:"Rastgele Arızalar",helperArrows:"3D Sarı Yol Okları (Hilfspfeile)",startSolo:"Tek Oyunculu Başla",joinOrCreate:"Odaya Katıl / Oluştur",playerName:"Sürücü Adı",roomCode:"Oda Kodu",createRoom:"Yeni Oda Aç",joinRoom:"Odaya Katıl",publicRooms:"Açık Odalar",noRooms:"Şu an açık oda yok — ilk odayı sen aç!",offlineFallback:"Çevrimdışı / Tek oyunculu modda da tüm özellikler çalışır.",speed:"Hız",rpm:"Devir",airBar:"Hava",temp:"Hararet",fuel:"Yakıt",gear:"Vites",cabin:"Kabin",passengers:"Yolcu",delay:"Gecikme",onTime:"Zamanında",early:"Erken",late:"Geç",engineOff:"Motor Kapalı (E: Elektrik, M: Marş)",parkingBrake:"El Freni",busStopBrake:"Durak Freni",kneeling:"Çömelme",doors:"Kapılar",hazard:"Dörtlü",lights:"Farlar",wipers:"Silecek",heater:"Kalorifer",defroster:"Cam Çözücü",ibis:"IBIS-2",tickets:"Bilet & Para",timetable:"Tarife",radio:"Telsiz",radar:"Radar",menu:"Menü",camera:"Kamera",autoSetup:"Hızlı Başlat (Motor+IBIS)",issueTicket:"Bilet Kes",clearCoins:"Temizle",wrongTicket:"Yanlış bilet tipi!",wrongChange:"Eksik veya yanlış para üstü!",ticketOk:"Bilet verildi — İyi yolculuklar!",noCustomer:"Bekleyen yolcu yok",customerWants:"İstenen Bilet",customerPaid:"Verilen Para",changeDue:"Para Üstü",givenChange:"Verdiğiniz",auswertungTitle:"Sefer Değerlendirmesi (Auswertung)",punctuality:"Dakiklik",comfort:"Konfor",ticketing:"Bilet Doğruluğu",safety:"Güvenlik",grade:"Not",close:"Kapat",backToLauncher:"Ana Menüye Dön",restartShift:"Seferi Yeniden Başlat",repairBus:"Acil Tamir / Reset",jackknifeWarn:"⚠️ KÖRÜK AÇISI KRİTİK!",lowAirWarn:"⚠️ HAVA BASINCI DÜŞÜK!",doorInterlockWarn:"⚠️ KAPI AÇIK — GAZ KİLİTLİ",overheatWarn:"⚠️ MOTOR HARARETİ YÜKSEK!",redLightWarn:"🚨 KIRMIZI IŞIK İHLALİ!",fogWarn:"Buğu! Kalorifer/Cam çözücüyü aç (H/F)",weatherClear:"Açık",weatherOvercast:"Bulutlu",weatherRain:"Yağmurlu",weatherStorm:"Fırtınalı",weatherFog:"Sisli",weatherSnow:"Karlı",seasonSpring:"İlkbahar",seasonSummer:"Yaz",seasonAutumn:"Sonbahar",seasonWinter:"Kış",realismArcade:"Rahat (Otomatik Bilet & Kolay)",realismRealistic:"Gerçekçi (OMSI 2 Standart)",realismPro:"Usta (Tam Simülasyon + Arızalar)",nextStop:"Sonraki Durak",terminus:"Son Durak",line:"Hat",route:"Rota",dest:"Hedef",radioPlaceholder:"Sürücü telsiz mesajı...",send:"Gönder",playersOnline:"Çevrimiçi"},de:{appTitle:"OMSI 2: Modern Edition",appSubtitle:"Berlin-Spandau 1986–1994 • Realistische Busphysik & Multiplayer",tabPlay:"Fahrt starten",tabMultiplayer:"Multiplayer-Lobby",tabControls:"Steuerung (F1)",tabCareer:"Karriere",selectMap:"Karte wählen",chronoYear:"Chrono-Jahr",chronoPreWall:"Mauer steht • Alte Linien (5 / 92 / 5N)",chronoFall:"Mauerfall! • Trabant-Verkehr",chronoUnified:"Wiedervereinigt • Neue Linien (130 / 137 / N30) • Falkensee",selectBus:"Bus wählen",selectLivery:"Lackierung",selectRoute:"Linie & Route",selectWeather:"Wetter",selectSeason:"Jahreszeit",selectTime:"Uhrzeit (24h)",realismPreset:"Realismus",gearbox:"Getriebe",autoGear:"Automatik (Voith DIWA)",manualGear:"Schaltgetriebe (5-Gang)",autoTicket:"Auto-Fahrkartenverkauf",randomFailures:"Zufällige Störungen",helperArrows:"3D-Hilfspfeile",startSolo:"Einzelspieler starten",joinOrCreate:"Beitreten / Erstellen",playerName:"Fahrername",roomCode:"Raumcode",createRoom:"Raum erstellen",joinRoom:"Beitreten",publicRooms:"Öffentliche Räume",noRooms:"Keine Räume offen — erstelle den ersten!",offlineFallback:"Alle Funktionen laufen auch offline im Einzelspieler.",speed:"Tempo",rpm:"U/min",airBar:"Druck",temp:"Temp",fuel:"Tank",gear:"Gang",cabin:"Innen",passengers:"Fahrg.",delay:"Versp.",onTime:"Pünktlich",early:"Verfrüht",late:"Verspätet",engineOff:"Motor aus (E: Elektrik, M: Anlasser)",parkingBrake:"Feststellbremse",busStopBrake:"Haltestellenbremse",kneeling:"Kneeling",doors:"Türen",hazard:"Warnblinker",lights:"Licht",wipers:"Wischer",heater:"Heizung",defroster:"Entfroster",ibis:"IBIS-2",tickets:"Fahrkarten",timetable:"Fahrplan",radio:"Funk",radar:"Radar",menu:"Menü",camera:"Kamera",autoSetup:"Schnellstart (Motor+IBIS)",issueTicket:"Drucken",clearCoins:"Leeren",wrongTicket:"Falsche Fahrkarte!",wrongChange:"Wechselgeld stimmt nicht!",ticketOk:"Danke, gute Fahrt!",noCustomer:"Kein Fahrgast",customerWants:"Wunsch",customerPaid:"Gegeben",changeDue:"Rückgeld",givenChange:"Ausgegeben",auswertungTitle:"Fahrt-Auswertung",punctuality:"Pünktlichkeit",comfort:"Komfort",ticketing:"Fahrkartenverkauf",safety:"Sicherheit",grade:"Note",close:"Schließen",backToLauncher:"Hauptmenü",restartShift:"Neu starten",repairBus:"Reparatur / Reset",jackknifeWarn:"⚠️ KNICKWINKEL KRITISCH!",lowAirWarn:"⚠️ BREMSDRUCK NIEDRIG!",doorInterlockWarn:"⚠️ TÜR OFFEN — SPERRE",overheatWarn:"⚠️ MOTOR ÜBERHITZT!",redLightWarn:"🚨 ROTLICHTVERSTOSS!",fogWarn:"Scheibe beschlagen! Heizung/Entfroster (H/F)",weatherClear:"Klar",weatherOvercast:"Bewölkt",weatherRain:"Regen",weatherStorm:"Sturm",weatherFog:"Nebel",weatherSnow:"Schnee",seasonSpring:"Frühling",seasonSummer:"Sommer",seasonAutumn:"Herbst",seasonWinter:"Winter",realismArcade:"Leicht (Auto-Tickets)",realismRealistic:"Realistisch (OMSI 2)",realismPro:"Profi (Vollsimulation + Störungen)",nextStop:"Nächster Halt",terminus:"Endstelle",line:"Linie",route:"Route",dest:"Ziel",radioPlaceholder:"Funkspruch...",send:"Senden",playersOnline:"Online"},en:{appTitle:"OMSI 2: Modern Edition",appSubtitle:"Berlin-Spandau 1986–1994 • Realistic Bus Physics & Multiplayer",tabPlay:"Start Shift",tabMultiplayer:"Multiplayer Lobby",tabControls:"Controls (F1)",tabCareer:"Career",selectMap:"Select Map",chronoYear:"Chrono Year",chronoPreWall:"Wall Standing • Old Lines (5 / 92 / 5N)",chronoFall:"Wall Fell! (Mauerfall) • Trabant Surge",chronoUnified:"Reunified • New Lines (130 / 137 / N30) • Falkensee Open",selectBus:"Select Bus",selectLivery:"Livery",selectRoute:"Line & Route",selectWeather:"Weather",selectSeason:"Season",selectTime:"Time (24h)",realismPreset:"Realism Preset",gearbox:"Transmission",autoGear:"Automatic (Voith DIWA)",manualGear:"Manual (5-Speed + Clutch)",autoTicket:"Auto-Ticketing",randomFailures:"Random Failures",helperArrows:"3D Yellow Helper Arrows",startSolo:"Start Singleplayer",joinOrCreate:"Join / Create Room",playerName:"Driver Name",roomCode:"Room Code",createRoom:"Create Room",joinRoom:"Join Room",publicRooms:"Public Rooms",noRooms:"No public rooms yet — create the first one!",offlineFallback:"All features also work offline in singleplayer.",speed:"Speed",rpm:"RPM",airBar:"Air",temp:"Temp",fuel:"Fuel",gear:"Gear",cabin:"Cabin",passengers:"Pax",delay:"Delay",onTime:"On Time",early:"Early",late:"Late",engineOff:"Engine Off (E: Electric, M: Starter)",parkingBrake:"Park Brake",busStopBrake:"Stop Brake",kneeling:"Kneeling",doors:"Doors",hazard:"Hazards",lights:"Lights",wipers:"Wipers",heater:"Heater",defroster:"Defroster",ibis:"IBIS-2",tickets:"Tickets",timetable:"Timetable",radio:"Radio",radar:"Radar",menu:"Menu",camera:"Camera",autoSetup:"Quick Start (Engine+IBIS)",issueTicket:"Issue Ticket",clearCoins:"Clear",wrongTicket:"Wrong ticket type!",wrongChange:"Incorrect change!",ticketOk:"Ticket issued — safe trip!",noCustomer:"No passenger waiting",customerWants:"Requested",customerPaid:"Paid",changeDue:"Change Due",givenChange:"Dispensed",auswertungTitle:"Shift Evaluation (Auswertung)",punctuality:"Punctuality",comfort:"Comfort",ticketing:"Ticketing",safety:"Safety",grade:"Grade",close:"Close",backToLauncher:"Back to Launcher",restartShift:"Restart Shift",repairBus:"Emergency Repair / Reset",jackknifeWarn:"⚠️ ARTICULATION LIMIT!",lowAirWarn:"⚠️ LOW AIR PRESSURE!",doorInterlockWarn:"⚠️ DOOR OPEN — THROTTLE LOCKED",overheatWarn:"⚠️ ENGINE OVERHEAT!",redLightWarn:"🚨 RED LIGHT VIOLATION!",fogWarn:"Windshield fog! Turn on heater/defroster (H/F)",weatherClear:"Clear",weatherOvercast:"Overcast",weatherRain:"Rain",weatherStorm:"Storm",weatherFog:"Fog",weatherSnow:"Snow",seasonSpring:"Spring",seasonSummer:"Summer",seasonAutumn:"Autumn",seasonWinter:"Winter",realismArcade:"Casual (Auto-Tickets)",realismRealistic:"Realistic (OMSI 2)",realismPro:"Pro (Full Sim + Failures)",nextStop:"Next Stop",terminus:"Terminus",line:"Line",route:"Route",dest:"Destination",radioPlaceholder:"Driver radio message...",send:"Send",playersOnline:"Online"}};function kt(i,t="tr"){return Ta[t]&&Ta[t][i]||Ta.tr[i]||Ta.en[i]||i}function ls(i,t="tr"){return i?typeof i=="string"?i:i[t]||i.tr||i.en||i.de||"":""}const Ui={clear:{grip:1,wetness:0,snowCover:0,fogDensity:85e-5,sunStrength:1,cloudFactor:.05,rainCount:0,snowCount:0,tempMod:2},overcast:{grip:.85,wetness:.15,snowCover:0,fogDensity:.0018,sunStrength:.42,cloudFactor:.72,rainCount:0,snowCount:0,tempMod:-1},rain:{grip:.72,wetness:.85,snowCover:0,fogDensity:.0032,sunStrength:.3,cloudFactor:.88,rainCount:2200,snowCount:0,tempMod:-3},storm:{grip:.62,wetness:1,snowCover:0,fogDensity:.0044,sunStrength:.18,cloudFactor:1,rainCount:3800,snowCount:0,tempMod:-4},fog:{grip:.9,wetness:.3,snowCover:0,fogDensity:.0095,sunStrength:.35,cloudFactor:.82,rainCount:0,snowCount:0,tempMod:-2},snow:{grip:.45,wetness:.2,snowCover:1,fogDensity:.0042,sunStrength:.5,cloudFactor:.78,rainCount:0,snowCount:2200,tempMod:-6}},su={spring:14,summer:24,autumn:9,winter:-3};function Fs(i,t,e){return i.clone().lerp(t,e)}function vy(){const i=document.createElement("canvas");i.width=16,i.height=256;const t=i.getContext("2d"),e=t.createLinearGradient(0,0,0,256);e.addColorStop(0,"#2a5699"),e.addColorStop(.45,"#6ca0d8"),e.addColorStop(.72,"#bcd6ee"),e.addColorStop(1,"#dce6ef"),t.fillStyle=e,t.fillRect(0,0,16,256);const n=new Ge(i);return n.colorSpace=fe,n}function yy(){const i=document.createElement("canvas");i.width=32,i.height=32;const t=i.getContext("2d"),e=t.createRadialGradient(16,16,1,16,16,15);return e.addColorStop(0,"rgba(255,255,255,1)"),e.addColorStop(.55,"rgba(240,248,255,0.85)"),e.addColorStop(1,"rgba(240,248,255,0)"),t.fillStyle=e,t.fillRect(0,0,32,32),new Ge(i)}class xy{constructor(t){this.containerEl=t,this.width=t&&t.clientWidth||window.innerWidth||1280,this.height=t&&t.clientHeight||window.innerHeight||720,this.renderer=new ty({antialias:!0,powerPreference:"high-performance"}),this.renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),this.renderer.setSize(this.width,this.height),this.renderer.toneMapping=Lu,this.renderer.toneMappingExposure=1.08,this.renderer.shadowMap.enabled=!0,this.renderer.shadowMap.type=Pu,this.renderer.outputColorSpace=fe,t&&(t.innerHTML="",t.appendChild(this.renderer.domElement)),this.scene=new Sp,this.scene.background=new bt("#8bb8e0"),this.fog=new _c("#c2d6e6",85e-5),this.scene.fog=this.fog,this.camera=new vn(58,this.width/this.height,.15,2200),this.camera.position.set(0,6,14),this.weather="clear",this.season="summer",this.hour=14,this.isNight=!1,this.grip=1,this.wetness=0,this.snowCover=0,this.ambientTempC=24,this._skyUniforms={uTopColor:{value:new bt("#2f64ab")},uMidColor:{value:new bt("#7eb0de")},uHorizonColor:{value:new bt("#dce8f2")},uSunDir:{value:new L(.4,.65,-.5).normalize()},uSunColor:{value:new bt("#fff5d6")},uSunGlow:{value:1},uCloudFactor:{value:.05},uStarFactor:{value:0},uTime:{value:0}};const e=new wi(1400,32,20),n=new Ci({uniforms:this._skyUniforms,side:yn,depthWrite:!1,fog:!1,vertexShader:`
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

        void main() {
          vec3 dir = normalize(vWorldDir);
          float h = clamp(dir.y, 0.0, 1.0);
          vec3 col = mix(uHorizonColor, uMidColor, smoothstep(0.0, 0.35, h));
          col = mix(col, uTopColor, smoothstep(0.28, 0.95, h));

          // Sun halo & disc
          float sunDot = max(dot(dir, normalize(uSunDir)), 0.0);
          col += uSunColor * pow(sunDot, 22.0) * 0.28 * uSunGlow * (1.0 - uCloudFactor * 0.75);
          col += uSunColor * smoothstep(0.9965, 0.9992, sunDot) * 1.45 * uSunGlow * (1.0 - uCloudFactor * 0.85);

          // Procedural soft clouds
          if (dir.y > 0.02) {
            vec2 uv = dir.xz / (dir.y + 0.22) * 1.85 + vec2(uTime * 0.012, uTime * 0.004);
            float n = noise(uv) * 0.6 + noise(uv * 2.1 + 3.4) * 0.4;
            float cloudThresh = mix(0.76, 0.25, uCloudFactor);
            float cloudAlpha = smoothstep(cloudThresh, cloudThresh + 0.28, n) * smoothstep(0.02, 0.22, dir.y);
            vec3 cloudCol = mix(vec3(0.95, 0.96, 0.98), vec3(0.32, 0.35, 0.40), uCloudFactor * 0.75);
            cloudCol *= (0.45 + 0.55 * (1.0 - uStarFactor));
            col = mix(col, cloudCol, cloudAlpha * (0.35 + 0.55 * uCloudFactor));
          }

          // Subtle night stars
          if (uStarFactor > 0.02 && dir.y > 0.08) {
            vec2 starUv = floor(dir.xz / (dir.y + 0.05) * 160.0);
            float s = hash(starUv);
            float twinkle = 0.7 + 0.3 * sin(uTime * 2.5 + s * 30.0);
            if (s > 0.9965) {
              col += vec3(0.88, 0.92, 1.0) * uStarFactor * twinkle * smoothstep(0.08, 0.45, dir.y) * (1.0 - uCloudFactor);
            }
          }

          gl_FragColor = vec4(col, 1.0);
        }
      `});this.skyDome=new nt(e,n),this.skyDome.frustumCulled=!1,this.scene.add(this.skyDome),this._fallbackSkyTex=vy(),this.hemiLight=new um("#a8ccf0","#5a5f46",.85),this.scene.add(this.hemiLight),this.ambientLight=new mm("#dce6f2",.28),this.scene.add(this.ambientLight),this.sunLight=new Ch("#fff3d9",1.85),this.sunLight.position.set(60,90,40),this.sunLight.castShadow=!0,this.sunLight.shadow.mapSize.set(2048,2048),this.sunLight.shadow.camera.near=10,this.sunLight.shadow.camera.far=300;const s=58;this.sunLight.shadow.camera.left=-s,this.sunLight.shadow.camera.right=s,this.sunLight.shadow.camera.top=s,this.sunLight.shadow.camera.bottom=-s,this.sunLight.shadow.bias=-5e-4,this.sunLight.shadow.normalBias=.035,this.scene.add(this.sunLight),this.scene.add(this.sunLight.target),this.moonLight=new Ch("#8daee8",0),this.moonLight.position.set(-50,65,-45),this.scene.add(this.moonLight),this._lightningTimer=4,this._lightningFlash=0,this._elapsed=0,this._sunDir=new L(.4,.7,.3).normalize(),this._rainMax=3800,this._snowMax=2200,this._initPrecipitation(),this.setSeason(this.season),this.setWeather(this.weather),this.setTimeOfDay(this.hour),this._onResize=()=>this.resize(),window.addEventListener("resize",this._onResize)}_initPrecipitation(){this._rainBoxW=72,this._rainBoxH=30,this._rainPositions=new Float32Array(this._rainMax*2*3),this._rainSeeds=new Float32Array(this._rainMax);for(let r=0;r<this._rainMax;r++){const a=(Math.random()-.5)*this._rainBoxW,o=Math.random()*this._rainBoxH,l=(Math.random()-.5)*this._rainBoxW,c=r*6;this._rainPositions[c]=a,this._rainPositions[c+1]=o,this._rainPositions[c+2]=l,this._rainPositions[c+3]=a-.08,this._rainPositions[c+4]=o-.85,this._rainPositions[c+5]=l-.04,this._rainSeeds[r]=.8+Math.random()*.45}const t=new an;t.setAttribute("position",new wn(this._rainPositions,3)),t.setDrawRange(0,0);const e=new ed({color:"#c8def2",transparent:!0,opacity:.45,depthWrite:!1});this.rainLines=new Pp(t,e),this.rainLines.frustumCulled=!1,this.rainLines.visible=!1,this.scene.add(this.rainLines),this._snowPositions=new Float32Array(this._snowMax*3),this._snowSeeds=new Float32Array(this._snowMax*2);for(let r=0;r<this._snowMax;r++)this._snowPositions[r*3]=(Math.random()-.5)*this._rainBoxW,this._snowPositions[r*3+1]=Math.random()*this._rainBoxH,this._snowPositions[r*3+2]=(Math.random()-.5)*this._rainBoxW,this._snowSeeds[r*2]=.6+Math.random()*.8,this._snowSeeds[r*2+1]=Math.random()*Math.PI*2;const n=new an;n.setAttribute("position",new wn(this._snowPositions,3)),n.setDrawRange(0,0),this._snowTex=yy();const s=new nd({map:this._snowTex,color:"#f4f8ff",size:.34,transparent:!0,opacity:.82,depthWrite:!1,sizeAttenuation:!0});this.snowPoints=new Dp(n,s),this.snowPoints.frustumCulled=!1,this.snowPoints.visible=!1,this.scene.add(this.snowPoints)}_recalcAmbientTemp(){const t=su[this.season]??14,e=Ui[this.weather]||Ui.clear,n=Math.sin((this.hour-8)/24*Math.PI*2)*3.5;this.ambientTempC=Math.round((t+e.tempMod+n)*10)/10}setWeather(t){const e=Ui[t]?t:"clear";this.weather=e;const n=Ui[e];return this.grip=n.grip,this.wetness=n.wetness,this.snowCover=n.snowCover,this.rainLines.visible=n.rainCount>0,this.rainLines.geometry.setDrawRange(0,n.rainCount*2),this.snowPoints.visible=n.snowCount>0,this.snowPoints.geometry.setDrawRange(0,n.snowCount),this.rainLines.material.opacity=e==="storm"?.58:.4,this._recalcAmbientTemp(),this._applyLighting(),{grip:this.grip,wetness:this.wetness,snowCover:this.snowCover}}setSeason(t){return this.season=su[t]!==void 0?t:"summer",this._recalcAmbientTemp(),this._applyLighting(),{season:this.season}}setTimeOfDay(t){const e=Number(t);return this.hour=Number.isFinite(e)?(e%24+24)%24:14,this.isNight=this.hour<6.2||this.hour>=19.6,this._recalcAmbientTemp(),this._applyLighting(),{hour:this.hour,isNight:this.isNight}}_applyLighting(){const t=Ui[this.weather]||Ui.clear,n=(this.hour-6)/14,s=Math.sin(n*Math.PI),r=n*Math.PI*.92-.35;this._sunDir.set(Math.cos(r)*Math.max(.2,Math.abs(Math.cos(s*.5))),Math.max(-.5,s),Math.sin(r)*.72+.25).normalize(),this._skyUniforms.uSunDir.value.copy(this._sunDir),this._skyUniforms.uCloudFactor.value=t.cloudFactor;const a=pr.clamp(s,-.35,1),o=pr.smoothstep(a,-.18,.28),l=Math.exp(-Math.pow((a-.08)/.16,2))*(1-t.cloudFactor*.75),c=pr.clamp(1-pr.smoothstep(a,-.22,.06),0,1),h=new bt("#070d1c"),u=new bt("#0e1930"),d=new bt("#182640"),f=new bt("#2d62a8"),g=new bt("#7eb0de"),_=new bt("#d6e5f2"),m=new bt("#c87c5a"),p=new bt("#f4a96b"),v=this.weather==="storm"?new bt("#2c333f"):this.weather==="snow"?new bt("#9ea9b5"):this.weather==="fog"?new bt("#b4bec7"):new bt("#6f7d8b"),y=Fs(h,f,o),x=Fs(u,g,o).lerp(m,l*.65),w=Fs(d,_,o).lerp(p,l*.85),A=t.cloudFactor*(.28+.45*o);y.lerp(v,A*.9),x.lerp(v,A*.85),w.lerp(v,A*.75),this._skyUniforms.uTopColor.value.copy(y),this._skyUniforms.uMidColor.value.copy(x),this._skyUniforms.uHorizonColor.value.copy(w),this._skyUniforms.uSunColor.value.copy(new bt("#fff4d4").lerp(new bt("#ff9d52"),l)),this._skyUniforms.uSunGlow.value=pr.clamp(o*1.2,0,1),this._skyUniforms.uStarFactor.value=c,this.scene.background.copy(w),this.fog.color.copy(w),this.fog.density=t.fogDensity*(this.isNight?1.15:1);const E=this._lightningFlash*3.2,P=new bt("#fff5e0").lerp(new bt("#ffaa62"),l*.85);this.sunLight.color.copy(P),this.sunLight.intensity=Math.max(0,o*2.1*t.sunStrength)+E,this.moonLight.intensity=(1-o)*(this.weather==="storm"?.25:.62)+E*.6;const b=Fs(new bt("#1d2d4a"),new bt("#b6d4f0"),o);(this.weather==="storm"||this.weather==="rain")&&b.lerp(new bt("#5a6778"),.55);const S=this.season==="winter"||this.snowCover>.5?Fs(new bt("#1a2230"),new bt("#c8d2dc"),o):Fs(new bt("#141712"),new bt("#5c5c48"),o);this.hemiLight.color.copy(b),this.hemiLight.groundColor.copy(S),this.hemiLight.intensity=.28+o*(.65*(.55+t.sunStrength*.45))+E*.5,this.ambientLight.intensity=.16+o*.22+E*.4,this.renderer.toneMappingExposure=this.isNight?1.18:this.weather==="storm"?.96:1.06}update(t,e){const n=Math.min(Math.max(t||0,0),.1);this._elapsed+=n,this._skyUniforms.uTime.value=this._elapsed;const s=e?e.x:0,r=e?e.y:0,a=e?e.z:0;this.skyDome.position.set(s,r,a);const o=1.5,l=Math.round(s/o)*o,c=Math.round(a/o)*o;this.sunLight.target.position.set(l,0,c),this.sunLight.target.updateMatrixWorld();const h=110;if(this.sunLight.position.set(l+this._sunDir.x*h,Math.max(18,this._sunDir.y*h),c+this._sunDir.z*h),this.weather==="storm"?(this._lightningTimer-=n,this._lightningTimer<=0&&(this._lightningFlash=1,this._lightningTimer=3.5+Math.random()*7.5),this._lightningFlash>0&&(this._lightningFlash=Math.max(0,this._lightningFlash-n*3.8),this._applyLighting())):this._lightningFlash>0&&(this._lightningFlash=0,this._applyLighting()),this.rainLines.visible){const u=Ui[this.weather]?.rainCount||0,d=this._rainPositions,f=this._rainBoxW*.5,g=this._rainBoxH,_=this.weather==="storm"?4.8:1.4,m=this.weather==="storm"?2.2:.6,p=this.weather==="storm"?28:21;for(let v=0;v<u;v++){const y=v*6,x=this._rainSeeds[v];let w=d[y]-_*n,A=d[y+1]-p*x*n,E=d[y+2]-m*n;A<r-3&&(A=r+g-Math.random()*4,w=s+(Math.random()-.5)*this._rainBoxW,E=a+(Math.random()-.5)*this._rainBoxW),w-s>f?w-=this._rainBoxW:w-s<-f&&(w+=this._rainBoxW),E-a>f?E-=this._rainBoxW:E-a<-f&&(E+=this._rainBoxW),d[y]=w,d[y+1]=A,d[y+2]=E;const P=this.weather==="storm"?1.15:.78;d[y+3]=w-_*.04,d[y+4]=A-P,d[y+5]=E-m*.04}this.rainLines.geometry.attributes.position.needsUpdate=!0}if(this.snowPoints.visible){const u=Ui[this.weather]?.snowCount||0,d=this._snowPositions,f=this._rainBoxW*.5,g=this._rainBoxH;for(let _=0;_<u;_++){const m=_*3,p=this._snowSeeds[_*2],v=this._snowSeeds[_*2+1];let y=d[m]+Math.sin(this._elapsed*1.1+v)*1.3*n,x=d[m+1]-(1.8+p*1.6)*n,w=d[m+2]+Math.cos(this._elapsed*.9+v)*1.1*n;x<r-2&&(x=r+g-Math.random()*5,y=s+(Math.random()-.5)*this._rainBoxW,w=a+(Math.random()-.5)*this._rainBoxW),y-s>f?y-=this._rainBoxW:y-s<-f&&(y+=this._rainBoxW),w-a>f?w-=this._rainBoxW:w-a<-f&&(w+=this._rainBoxW),d[m]=y,d[m+1]=x,d[m+2]=w}this.snowPoints.geometry.attributes.position.needsUpdate=!0}}getWeatherState(){return{weather:this.weather,season:this.season,hour:this.hour,isNight:this.isNight,grip:this.grip,wetness:this.wetness,snowCover:this.snowCover,ambientTempC:this.ambientTempC}}resize(){this.containerEl?(this.width=this.containerEl.clientWidth||window.innerWidth||1280,this.height=this.containerEl.clientHeight||window.innerHeight||720):(this.width=window.innerWidth||1280,this.height=window.innerHeight||720),this.camera.aspect=this.width/Math.max(1,this.height),this.camera.updateProjectionMatrix(),this.renderer.setSize(this.width,this.height)}dispose(){window.removeEventListener("resize",this._onResize),this.skyDome.geometry.dispose(),this.skyDome.material.dispose(),this._fallbackSkyTex.dispose(),this.rainLines.geometry.dispose(),this.rainLines.material.dispose(),this.snowPoints.geometry.dispose(),this.snowPoints.material.dispose(),this._snowTex.dispose(),this.renderer.dispose(),this.renderer.domElement&&this.renderer.domElement.parentNode&&this.renderer.domElement.parentNode.removeChild(this.renderer.domElement)}}function ai(i){let t=i>>>0;return function(){t|=0,t=t+1831565813|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}function Nn(i,t){const e=document.createElement("canvas");return e.width=i,e.height=t,e}function ru(i=!1){const t=Nn(256,256),e=t.getContext("2d");if(i){e.fillStyle="#53514e",e.fillRect(0,0,256,256);const s=ai(101),r=32,a=16;for(let o=0;o<256;o+=a){const l=o/a%2*(r*.5);for(let c=-r;c<256+r;c+=r){const h=Math.floor(72+s()*36);e.fillStyle=`rgb(${h+4},${h+2},${h})`,e.fillRect(c+l+1,o+1,r-2,a-2)}}}else{e.fillStyle="#3a3d42",e.fillRect(0,0,256,256);const s=ai(42);for(let r=0;r<6500;r++){const a=s()*256,o=s()*256,l=Math.floor(42+s()*34);e.fillStyle=`rgba(${l},${l+1},${l+3},0.48)`,e.fillRect(a,o,2,2)}e.fillStyle="rgba(28,30,34,0.16)",e.fillRect(46,0,32,256),e.fillRect(178,0,32,256)}const n=new Ge(t);return n.wrapS=In,n.wrapT=In,n.colorSpace=fe,n.anisotropy=4,n}function by(){const i=Nn(128,128),t=i.getContext("2d");t.fillStyle="#9aa0a6",t.fillRect(0,0,128,128);const e=ai(77);for(let s=0;s<128;s+=32)for(let r=0;r<128;r+=32){const a=Math.floor(148+e()*24);t.fillStyle=`rgb(${a},${a-1},${a-4})`,t.fillRect(r+1,s+1,30,30)}t.strokeStyle="rgba(85,88,92,0.45)",t.lineWidth=1.5;for(let s=0;s<=128;s+=32)t.beginPath(),t.moveTo(s,0),t.lineTo(s,128),t.stroke(),t.beginPath(),t.moveTo(0,s),t.lineTo(128,s),t.stroke();const n=new Ge(i);return n.wrapS=In,n.wrapT=In,n.colorSpace=fe,n}function Sy(i,t){const e=Nn(256,256),n=e.getContext("2d"),s=i==="winter"||t>.5,r=ai(i.length*131+(s?9:1));if(s){n.fillStyle="#dce4ec",n.fillRect(0,0,256,256);for(let o=0;o<1800;o++){const l=Math.floor(205+r()*42);n.fillStyle=`rgba(${l},${l+4},${Math.min(255,l+10)},0.45)`,n.fillRect(r()*256,r()*256,4,4)}}else if(i==="autumn"){n.fillStyle="#6c6a3e",n.fillRect(0,0,256,256);for(let o=0;o<2400;o++){const l=["#8f7736","#726d3a","#a8692f","#5a5b32"];n.fillStyle=l[Math.floor(r()*l.length)],n.globalAlpha=.45,n.fillRect(r()*256,r()*256,3,3)}n.globalAlpha=1}else{n.fillStyle=i==="spring"?"#5e8842":"#4f7a38",n.fillRect(0,0,256,256);for(let o=0;o<3e3;o++){const l=Math.floor((i==="spring"?115:98)+r()*48);n.fillStyle=`rgba(${Math.floor(l*.68)},${l},${Math.floor(l*.42)},0.4)`,n.fillRect(r()*256,r()*256,3,3)}}const a=new Ge(e);return a.wrapS=In,a.wrapT=In,a.repeat.set(90,90),a.colorSpace=fe,a}function au(i="#8d3f2e"){const t=Nn(128,128),e=t.getContext("2d");e.fillStyle="#b9a892",e.fillRect(0,0,128,128);const n=new bt(i),s=ai(313);for(let a=0;a<128;a+=16){const o=a/16%2*16;for(let l=-16;l<144;l+=32){const c=.86+s()*.28,h=Math.min(255,Math.floor(n.r*255*c)),u=Math.min(255,Math.floor(n.g*255*c)),d=Math.min(255,Math.floor(n.b*255*c));e.fillStyle=`rgb(${h},${u},${d})`,e.fillRect(l+o+1,a+1,30,14)}}const r=new Ge(t);return r.wrapS=In,r.wrapT=In,r.colorSpace=fe,r}function Sn(i,t=4,e=4,n=1){const s=Nn(256,256),r=Nn(256,256),a=s.getContext("2d"),o=r.getContext("2d"),l=ai(n);a.fillStyle=i,a.fillRect(0,0,256,256),o.fillStyle="#000000",o.fillRect(0,0,256,256),a.fillStyle="rgba(0,0,0,0.06)";for(let f=0;f<600;f++)a.fillRect(l()*256,l()*256,3,2);a.fillStyle="rgba(255,255,255,0.22)",a.fillRect(0,198,256,6),a.fillStyle="rgba(38,34,30,0.18)",a.fillRect(0,204,256,52);const c=256/t,h=200/e;for(let f=0;f<e;f++)for(let g=0;g<t;g++){const _=g*c+c*.24,m=f*h+h*.2,p=c*.52,v=h*.62;if(a.fillStyle="#e8e4da",a.fillRect(_-2,m-2,p+4,v+4),a.fillStyle="#2d4054",a.fillRect(_,m,p,v),a.fillStyle="#dcd7ca",a.fillRect(_+p*.48,m,2,v),a.fillRect(_,m+v*.42,p,2),l()<.44){const y=l()<.72?"#ffcf7a":"#ffe6b3";o.fillStyle=y,o.fillRect(_+1,m+1,p-2,v-2)}}for(let f=0;f<Math.max(2,t-1);f++){const g=256/Math.max(2,t-1),_=f*g+10;a.fillStyle="#2b3844",a.fillRect(_,212,g-20,36),l()<.55&&(o.fillStyle="#ffd996",o.fillRect(_+2,214,g-24,32))}const u=new Ge(s);u.colorSpace=fe;const d=new Ge(r);return d.colorSpace=fe,{map:u,emissiveMap:d}}function My(){const i=Nn(128,128),t=i.getContext("2d");t.fillStyle="#f6efd6",t.beginPath(),t.arc(64,64,60,0,Math.PI*2),t.fill(),t.strokeStyle="#2c2824",t.lineWidth=6,t.stroke();for(let n=0;n<12;n++){const s=n/12*Math.PI*2-Math.PI/2;t.beginPath(),t.moveTo(64+Math.cos(s)*44,64+Math.sin(s)*44),t.lineTo(64+Math.cos(s)*53,64+Math.sin(s)*53),t.lineWidth=n%3===0?4:2,t.stroke()}t.lineWidth=4,t.beginPath(),t.moveTo(64,64),t.lineTo(64,32),t.stroke(),t.lineWidth=3,t.beginPath(),t.moveTo(64,64),t.lineTo(90,58),t.stroke();const e=new Ge(i);return e.colorSpace=fe,e}function ou(i){const t=Nn(256,64),e=t.getContext("2d");e.fillStyle="#f0cb24",e.fillRect(0,0,256,64),e.strokeStyle="#1f6a3c",e.lineWidth=5,e.strokeRect(3,3,250,58),e.fillStyle="#162418",e.font="bold 22px Arial, sans-serif",e.textAlign="center",e.textBaseline="middle";const n=i.length>21?i.slice(0,20)+"…":i;e.fillText(n,128,33);const s=new Ge(t);return s.colorSpace=fe,s}function wy(){const i=Nn(128,128),t=i.getContext("2d");t.fillStyle="#1f6a3c",t.beginPath(),t.arc(64,64,60,0,Math.PI*2),t.fill(),t.fillStyle="#f2ce26",t.beginPath(),t.arc(64,64,48,0,Math.PI*2),t.fill(),t.fillStyle="#1f6a3c",t.font="bold 76px Arial, sans-serif",t.textAlign="center",t.textBaseline="middle",t.fillText("H",64,67);const e=new Ge(i);return e.colorSpace=fe,e}function Ty(){const i=Nn(128,128),t=i.getContext("2d");t.fillStyle="#1d4ea0",t.fillRect(0,0,128,128),t.strokeStyle="#ffffff",t.lineWidth=6,t.strokeRect(5,5,118,118),t.fillStyle="#ffffff",t.font="bold 88px Arial, sans-serif",t.textAlign="center",t.textBaseline="middle",t.fillText("U",64,68);const e=new Ge(i);return e.colorSpace=fe,e}function lu(i=!1){const t=Nn(256,256),e=t.getContext("2d");e.fillStyle="#aba9a1",e.fillRect(0,0,256,256);const n=ai(i?909:808);for(let a=0;a<1600;a++){const o=Math.floor(130+n()*55);e.fillStyle=`rgba(${o},${o-2},${o-6},0.35)`,e.fillRect(n()*256,n()*256,4,4)}e.strokeStyle="rgba(70,70,65,0.5)",e.lineWidth=3,e.beginPath(),e.moveTo(128,0),e.lineTo(128,256),e.stroke();const s=["#d64541","#2b82c9","#f5c242","#2ecc71","#ffffff"];for(let a=0;a<(i?10:5);a++){e.strokeStyle=s[Math.floor(n()*s.length)],e.lineWidth=5+n()*8,e.globalAlpha=.65,e.beginPath();const o=n()*220,l=80+n()*140;e.moveTo(o,l),e.quadraticCurveTo(o+30,l-25+n()*50,o+60,l+(n()-.5)*40),e.stroke()}e.globalAlpha=1;const r=new Ge(t);return r.colorSpace=fe,r}function Ey(i){const t=Nn(256,96),e=t.getContext("2d");e.fillStyle="#f5f2ea",e.fillRect(0,0,256,96),e.strokeStyle="#1f2328",e.lineWidth=6,e.strokeRect(4,4,248,88),e.fillStyle="#b91c1c",e.fillRect(10,10,236,22),e.fillStyle="#ffffff",e.font="bold 14px Arial",e.textAlign="center",e.fillText("ACHTUNG! SEKTORENGRENZE",128,26),e.fillStyle="#111827",e.font="bold 18px Arial",e.fillText(i,128,62);const n=new Ge(t);return n.colorSpace=fe,n}class Ay{constructor(t){this.scene=t,this.worldGroup=new Te,this.worldGroup.name="WorldGroup",this.scene.add(this.worldGroup),this.helperArrowsGroup=new Te,this.helperArrowsGroup.name="HelperArrows",this.scene.add(this.helperArrowsGroup),this.currentMapId="spandau",this.currentYear=1989,this.currentMonth=10,this.currentSeason="summer",this.currentWeather="clear",this.currentRouteId=null,this.showHelperArrows=!0,this.stopVisuals=[],this.trafficLights=[],this.streetLampBulbs=[],this.streetLampGlows=[],this.buildingMaterials=[],this.clockMaterials=[],this._nightMode=!1,this._redLightCooldown=new Map,this._disposables=[],this._hSignTex=wy(),this._uSignTex=Ty(),this._clockTex=My(),this._asphaltTex=ru(!1),this._cobbleTex=ru(!0),this._sidewalkTex=by(),this._brickRedTex=au("#8b3f2e"),this._brickLightTex=au("#b88966"),this._wallTex=lu(!1),this._wallBreachTex=lu(!0)}_trackDisposable(t){return t&&this._disposables.push(t),t}_clearWorld(){for(;this.worldGroup.children.length>0;)this.worldGroup.remove(this.worldGroup.children[0]);this._clearHelperArrows();for(const t of this._disposables)t&&typeof t.dispose=="function"&&t.dispose();this._disposables=[],this.stopVisuals=[],this.trafficLights=[],this.streetLampBulbs=[],this.streetLampGlows=[],this.buildingMaterials=[],this.clockMaterials=[],this._redLightCooldown.clear()}_clearHelperArrows(){for(;this.helperArrowsGroup.children.length>0;){const t=this.helperArrowsGroup.children[0];t.geometry&&t.geometry.dispose(),t.material&&t.material.dispose(),this.helperArrowsGroup.remove(t)}}buildMap({mapId:t="spandau",year:e=1989,month:n=10,season:s="summer",weather:r="clear",routeId:a=null,showHelperArrows:o=!0}={}){this._clearWorld(),this.currentMapId=t,this.currentYear=e,this.currentMonth=n,this.currentSeason=s,this.currentWeather=r,this.showHelperArrows=o;const l=Jn(t),c=l.roads.filter(R=>e>=R.chronoMinYear&&e<=R.chronoMaxYear),h=ai(t==="grundorf"?7676:1989+Math.floor(e/2)),u=r==="snow"?1:0,d=this._trackDisposable(Sy(s,u)),f=this._trackDisposable(new at({map:d,roughness:.96,metalness:0})),g=this._trackDisposable(new at({map:this._asphaltTex,color:r==="rain"||r==="storm"?"#8c949e":"#ffffff",roughness:r==="rain"||r==="storm"?.36:.88,metalness:r==="rain"||r==="storm"?.08:0})),_=this._trackDisposable(new at({map:this._cobbleTex,roughness:r==="rain"||r==="storm"?.42:.9,metalness:0})),m=this._trackDisposable(new at({map:this._sidewalkTex,roughness:.88,color:u>.5?"#dfe6ee":"#d2d4d6"})),p=this._trackDisposable(new at({color:"#7a7e82",roughness:.9})),v=this._trackDisposable(new ti({color:"#e8e8e0"})),y=this._trackDisposable(new ti({color:"#f0c420"})),x=this._trackDisposable(new Yn(3600,3600));x.rotateX(-Math.PI/2);const w=new nt(x,f);w.receiveShadow=!0,this.worldGroup.add(w),this._buildHorizonHills(l,s,u);const A=[];for(const R of c){const D=R.cobble?_:g;this._buildRoad(R,D,m,p,v,A)}const E=new Map;for(const R of l.intersections||[]){const D=this._trackDisposable(new wt(19.5,.028,19.5)),I=new nt(D,g);I.position.set(R.x,.014,R.z),I.receiveShadow=!0,this.worldGroup.add(I),this._buildCrosswalks(R.x,R.z,v),E.set(R.id,R),R.hasTrafficLight&&this._buildTrafficLight(R)}for(const R of l.stops||[])t==="spandau"&&e<1990&&R.x<-500||this._buildBusStop(R,y);for(const R of l.landmarks||[])R.chronoMinYear&&e<R.chronoMinYear||R.chronoMaxYear&&e>R.chronoMaxYear||this._buildLandmark(R,e,n,s,u);if(t==="spandau"&&e>=1991){const R=this._trackDisposable(new wt(.42,.04,18)),D=this._trackDisposable(new ti({color:"#9ca3af"})),I=new nt(R,D);I.position.set(-488,.02,0),this.worldGroup.add(I)}const P={urban:[Sn("#cfc4b0",5,5,11),Sn("#b98c72",4,5,12),Sn("#d9d4c8",5,4,13)],spandau:[Sn("#c7b99e",4,4,21),Sn("#b89275",4,4,22),Sn("#d4c7af",3,4,23)],altstadt:[Sn("#dec8a2",3,3,31),Sn("#c9957d",3,3,32),Sn("#bcc9bd",3,3,33)],suburban:[Sn("#dfd9ce",3,2,41),Sn("#cfb8a0",3,2,42)],village:[Sn("#e5dcc8",2,2,51),Sn("#d4b996",2,2,52),Sn("#ccb6a6",3,2,53)]},b={};for(const R of Object.keys(P))b[R]=P[R].map(D=>{this._trackDisposable(D.map),this._trackDisposable(D.emissiveMap);const I=this._trackDisposable(new at({map:D.map,emissive:new bt("#ffcf78"),emissiveMap:D.emissiveMap,emissiveIntensity:this._nightMode?1.15:0,roughness:.85}));return this.buildingMaterials.push(I),I});this._populateRoads({map:l,activeRoads:c,roadSegs:A,facadeMats:b,season:s,snowCover:u,rng:h});const S=a||l.routes[0]&&l.routes[0].id;this.setRoute(S,e,n),this.setHelperArrowsVisible(o),this.setNightMode(this._nightMode)}_buildHorizonHills(t,e,n){const r=e==="winter"||n>.5?"#cbd5e1":e==="autumn"?"#5e6042":"#4a6b3e",a=this._trackDisposable(new at({color:r,roughness:1})),o=(t.bounds.minX+t.bounds.maxX)*.5,l=(t.bounds.minZ+t.bounds.maxZ)*.5,c=ai(445),h=this._trackDisposable(new Si(160,52,8)),u=24,d=new da(h,a,u),f=new Ue;for(let g=0;g<u;g++){const _=g/u*Math.PI*2,m=920+c()*240;f.position.set(o+Math.cos(_)*m,18+c()*14,l+Math.sin(_)*m),f.scale.set(1.1+c()*1.4,.7+c()*1.1,1+c()*1.1),f.rotation.y=c()*Math.PI,f.updateMatrix(),d.setMatrixAt(g,f.matrix)}this.worldGroup.add(d)}_buildRoad(t,e,n,s,r,a){const o=t.width*.5,l=t.sidewalkWidth??4.2,c=t.points,h=this._trackDisposable(new Yn(.18,3.2));h.rotateX(-Math.PI/2);for(let u=0;u<c.length-1;u++){const d=c[u],f=c[u+1],g=f[0]-d[0],_=f[1]-d[1],m=Math.hypot(g,_);if(m<.5)continue;const p=g/m,v=_/m,y=(d[0]+f[0])*.5,x=(d[1]+f[1])*.5,w=Math.atan2(p,v);a.push({a:d,b:f,hw:o,sw:l,road:t});const A=this._trackDisposable(new Yn(t.width,m+.6));A.rotateX(-Math.PI/2);const E=A.attributes.uv;for(let I=0;I<E.count;I++)E.setXY(I,E.getX(I)*(t.width/8),E.getY(I)*(m/8));const P=new nt(A,e);if(P.position.set(y,t.cobble?.025:.02,x),P.rotation.y=w,P.receiveShadow=!0,this.worldGroup.add(P),u>0){const I=this._trackDisposable(new Za(o+.1,14));I.rotateX(-Math.PI/2);const V=new nt(I,e);V.position.set(d[0],t.cobble?.024:.019,d[1]),V.receiveShadow=!0,this.worldGroup.add(V)}if(!t.cobble){const I=Math.floor(m/7.5);for(let V=0;V<I;V++){const q=(V+.5)/Math.max(1,I),N=d[0]+g*q,$=d[1]+_*q,z=new nt(h,r);z.position.set(N,.036,$),z.rotation.y=w,this.worldGroup.add(z)}if(t.lanes>=4){const V=this._trackDisposable(new Yn(.14,m));V.rotateX(-Math.PI/2);const q=-v,N=p;for(const $ of[-1,1]){const z=new nt(V,r);z.position.set(y+q*$*(o-.55),.035,x+N*$*(o-.55)),z.rotation.y=w,this.worldGroup.add(z)}}}const b=-v,S=p,R=this._trackDisposable(new wt(l,.14,m+.2)),D=this._trackDisposable(new wt(.28,.15,m+.2));for(const I of[-1,1]){const V=y+b*I*(o+l*.5),q=x+S*I*(o+l*.5),N=new nt(R,n);N.position.set(V,.07,q),N.rotation.y=w,N.receiveShadow=!0,this.worldGroup.add(N);const $=y+b*I*(o+.14),z=x+S*I*(o+.14),Q=new nt(D,s);Q.position.set($,.075,z),Q.rotation.y=w,Q.receiveShadow=!0,this.worldGroup.add(Q)}}}_buildCrosswalks(t,e,n){const s=this._trackDisposable(new Yn(.55,2.8));s.rotateX(-Math.PI/2);const r=[-4.2,-2.5,-.8,.8,2.5,4.2];for(const a of r)for(const o of[-10.5,10.5]){const l=new nt(s,n);l.position.set(t+a,.038,e+o),this.worldGroup.add(l);const c=new nt(s,n);c.position.set(t+o,.038,e+a),c.rotation.y=Math.PI/2,this.worldGroup.add(c)}}_buildBusStop(t,e){const n=new Te,s=t.dir?t.dir[0]:1,r=t.dir?t.dir[1]:0,a=Math.hypot(s,r)||1,o=s/a,l=r/a,c=-l,h=o,u=6.5,d=t.x+c*(u+1.5),f=t.z+h*(u+1.5),g=Math.atan2(o,l);n.position.set(d,.14,f),n.rotation.y=g;const _=this._trackDisposable(new Yn(.45,13));_.rotateX(-Math.PI/2);const m=new nt(_,e);m.position.set(t.x+c*(u-.35),.04,t.z+h*(u-.35)),m.rotation.y=g,this.worldGroup.add(m);const p=this._trackDisposable(new at({color:"#1f6a3c",roughness:.45,metalness:.5})),v=this._trackDisposable(new $e(.055,.065,3.1,8)),y=new nt(v,p);y.position.set(0,1.55,2.2),y.castShadow=!0,n.add(y);const x=this._trackDisposable(new at({map:this._hSignTex,roughness:.35})),w=this._trackDisposable(new $e(.32,.32,.06,16));w.rotateZ(Math.PI/2);const A=new nt(w,x);A.position.set(0,3.18,2.2),n.add(A);const E=this._trackDisposable(ou(t.name)),P=this._trackDisposable(new at({map:E,roughness:.4,emissive:"#f5d24c",emissiveIntensity:.06})),b=new nt(this._trackDisposable(new wt(.08,.38,1.45)),P);if(b.position.set(0,2.65,2.2),n.add(b),t.shelter){const S=this._trackDisposable(new at({color:"#2b3d35",roughness:.4,metalness:.6})),R=this._trackDisposable(new at({color:"#a8cbe0",transparent:!0,opacity:.42,roughness:.1})),D=new nt(this._trackDisposable(new wt(2.1,.1,4.4)),S);D.position.set(-.95,2.45,-1),D.castShadow=!0,n.add(D);const I=this._trackDisposable(new wt(.1,2.45,.1));for(const Q of[-3,1])for(const J of[-1.85,-.15]){const ut=new nt(I,S);ut.position.set(J,1.225,Q),ut.castShadow=!0,n.add(ut)}const V=new nt(this._trackDisposable(new wt(.06,2.1,3.85)),R);V.position.set(-1.85,1.2,-1),n.add(V);const q=this._trackDisposable(new at({color:"#8f5d38",roughness:.78})),N=new nt(this._trackDisposable(new wt(.45,.08,2.2)),q);N.position.set(-1.45,.48,-1),n.add(N);const $=this._trackDisposable(new at({color:"#f2ead0",emissive:"#ffdf8c",emissiveIntensity:.18})),z=new nt(this._trackDisposable(new wt(.12,.9,.65)),$);z.position.set(-1.78,1.35,-2.55),n.add(z)}this.worldGroup.add(n),this.stopVisuals.push({id:t.id,name:t.name,x:t.x,z:t.z,group:n})}_buildLandmark(t,e,n,s,r){const a=new Te;if(a.position.set(t.x,0,t.z),a.rotation.y=t.rotY||0,t.type==="rathaus"){const o=this._trackDisposable(new at({map:this._brickRedTex,roughness:.85})),l=this._trackDisposable(new at({color:r>.5?"#dce3ea":"#5e463a",roughness:.85})),c=this._trackDisposable(new at({color:"#4d7c6f",roughness:.55,metalness:.35})),h=this._trackDisposable(new at({map:this._clockTex,emissive:"#ffe4a8",emissiveMap:this._clockTex,emissiveIntensity:this._nightMode?1.1:.1,roughness:.4}));this.clockMaterials.push(h);const u=new nt(this._trackDisposable(new wt(42,16,18)),o);u.position.y=8,u.castShadow=!0,u.receiveShadow=!0,a.add(u);const d=new nt(this._trackDisposable(new wt(43,3.8,19)),l);d.position.y=17.8,a.add(d);const f=new nt(this._trackDisposable(new wt(9.5,42,9.5)),o);f.position.set(0,21,3),f.castShadow=!0,a.add(f);const g=new nt(this._trackDisposable(new Si(6.8,15,4)),c);g.position.set(0,49.5,3),g.rotation.y=Math.PI/4,a.add(g);const _=this._trackDisposable(new Za(2.6,20)),m=[{pos:[0,34,7.82],ry:0},{pos:[0,34,-1.82],ry:Math.PI},{pos:[4.82,34,3],ry:Math.PI/2},{pos:[-4.82,34,3],ry:-Math.PI/2}];for(const p of m){const v=new nt(_,h);v.position.set(p.pos[0],p.pos[1],p.pos[2]),v.rotation.y=p.ry,a.add(v)}}else if(t.type==="ubahn"){const o=this._trackDisposable(new at({color:"#c4c7ca",roughness:.78})),l=this._trackDisposable(new at({color:"#2b323a",roughness:.6})),c=this._trackDisposable(new at({map:this._uSignTex,emissive:"#3b82f6",emissiveMap:this._uSignTex,emissiveIntensity:.65})),h=new nt(this._trackDisposable(new wt(24,6.2,13)),o);h.position.y=3.1,h.castShadow=!0,a.add(h);const u=new nt(this._trackDisposable(new wt(28,.7,17)),l);u.position.y=6.4,u.castShadow=!0,a.add(u);const d=new nt(this._trackDisposable(new wt(.9,8.5,.9)),l);d.position.set(11.5,4.25,7.5),a.add(d);const f=new nt(this._trackDisposable(new wt(1.9,1.9,.5)),c);f.position.set(11.5,8.6,7.5),a.add(f)}else if(t.type==="hospital"){const o=this._trackDisposable(new at({color:"#dfd9cc",roughness:.85})),l=this._trackDisposable(new at({map:this._brickLightTex,roughness:.85})),c=this._trackDisposable(new at({color:"#d62828",emissive:"#b91c1c",emissiveIntensity:.4})),h=new nt(this._trackDisposable(new wt(34,13,15)),o);h.position.y=6.5,h.castShadow=!0,h.receiveShadow=!0,a.add(h);const u=new nt(this._trackDisposable(new wt(14,10,22)),l);u.position.set(-14,5,4),u.castShadow=!0,a.add(u);const d=new nt(this._trackDisposable(new wt(3.2,.9,.3)),c);d.position.set(4,9.8,7.65);const f=new nt(this._trackDisposable(new wt(.9,3.2,.3)),c);f.position.set(4,9.8,7.65),a.add(d,f)}else if(t.type==="church"){const o=this._trackDisposable(new at({map:this._brickRedTex,roughness:.9})),l=this._trackDisposable(new at({color:"#477a6e",roughness:.5})),c=new nt(this._trackDisposable(new wt(14,12,26)),o);c.position.y=6,c.castShadow=!0,a.add(c);const h=new nt(this._trackDisposable(new wt(7.2,26,7.2)),o);h.position.set(0,13,13),h.castShadow=!0,a.add(h);const u=new nt(this._trackDisposable(new Si(4.8,17,6)),l);u.position.set(0,34.5,13),a.add(u)}else if(t.type==="station"){const o=this._trackDisposable(new at({map:this._brickRedTex,roughness:.86})),l=this._trackDisposable(new at({color:"#39414a",roughness:.7})),c=new nt(this._trackDisposable(new wt(28,9.5,11)),o);c.position.y=4.75,c.castShadow=!0,a.add(c);const h=new nt(this._trackDisposable(new wt(34,.6,15)),l);h.position.y=9.7,a.add(h);const u=this._trackDisposable(ou("Falkensee Bf")),d=this._trackDisposable(new at({map:u})),f=new nt(this._trackDisposable(new wt(8,1.3,.25)),d);f.position.set(0,7.8,5.65),a.add(f)}else if(t.type==="barn"){const o=this._trackDisposable(new at({color:"#7a4f30",roughness:.9})),l=this._trackDisposable(new at({color:"#dfd6c2",roughness:.9})),c=this._trackDisposable(new at({color:r>.5?"#dfe6ee":"#8a3c2b",roughness:.88})),h=new nt(this._trackDisposable(new wt(18,7.5,12)),l);h.position.y=3.75,h.castShadow=!0,a.add(h);const u=new nt(this._trackDisposable(new Si(13.2,6.2,4)),c);u.position.y=10.6,u.rotation.y=Math.PI/4,u.scale.set(1.05,1,.72),a.add(u);const d=new nt(this._trackDisposable(new wt(4.2,4.4,.25)),o);d.position.set(0,2.2,6.08),a.add(d);const f=new nt(this._trackDisposable(new $e(2.4,2.4,13,12)),this._trackDisposable(new at({color:"#a8b0b8",roughness:.6,metalness:.3})));f.position.set(11.5,6.5,-1),f.castShadow=!0,a.add(f)}else t.type==="berlinWall"&&this._buildBerlinWall(a,e,n);this.worldGroup.add(a)}_buildBerlinWall(t,e,n){const s=so(e,n),r=Ac(e,n),a=this._trackDisposable(new at({map:s?this._wallTex:this._wallBreachTex,roughness:.92})),o=this._trackDisposable(new at({color:"#6b6f72",roughness:.9})),l=this._trackDisposable(new at({color:"#47574c",roughness:.75})),c=this._trackDisposable(new at({color:"#c92a2a",roughness:.6})),h=this._trackDisposable(new at({color:"#f1f3f5",roughness:.6})),u=this._trackDisposable(new wt(.95,3.6,3.8)),d=this._trackDisposable(new $e(.32,.32,3.8,10));if(d.rotateX(Math.PI/2),s){for(let w=-66;w<=66;w+=3.85){const A=new nt(u,a);A.position.set(0,1.8,w),A.castShadow=!0,A.receiveShadow=!0,t.add(A);const E=new nt(d,o);E.position.set(0,3.62,w),t.add(E)}const f=new nt(this._trackDisposable(new wt(4.2,10.5,4.2)),o);f.position.set(-10,5.25,-16),f.castShadow=!0,t.add(f);const g=new nt(this._trackDisposable(new wt(5.2,2.8,5.2)),l);g.position.set(-10,11.4,-16),t.add(g);const _=new nt(this._trackDisposable(new wi(.35,8,8)),this._trackDisposable(new ti({color:"#fff3bf"})));_.position.set(-7.5,11.2,-16),t.add(_);const m=new nt(this._trackDisposable(new wt(3.2,2.8,2.4)),l);m.position.set(6.5,1.4,-9.2),t.add(m);for(let w=0;w<6;w++){const A=new nt(this._trackDisposable(new wt(.18,.18,1.25)),w%2===0?c:h);A.position.set(5,1.15,-6.5+w*1.25),t.add(A)}const p=this._trackDisposable(Ey("Sie verlassen West-Berlin")),v=this._trackDisposable(new at({map:p,roughness:.5})),y=new nt(this._trackDisposable(new wt(.16,1.5,3.8)),v);y.position.set(5.2,2.6,8.8),t.add(y);const x=new nt(this._trackDisposable(new $e(.08,.08,2.6,8)),o);x.position.set(5.2,1.3,8.8),t.add(x)}else if(r==="mauerfall"){for(let w=-66;w<=66;w+=3.85){if(Math.abs(w)<9.5)continue;const A=new nt(u,a);A.position.set(0,1.8,w),Math.abs(w)<15&&(A.rotation.z=(w>0?1:-1)*.18,A.rotation.y=w>0?.12:-.14),A.castShadow=!0,A.receiveShadow=!0,t.add(A)}const f=ai(198911),g=this._trackDisposable(new bc(.65,0));for(let w=0;w<18;w++){const A=w%2===0?1:-1,E=new nt(g,a);E.position.set((f()-.5)*4.5,.35,A*(8.2+f()*5.2)),E.scale.set(.6+f()*1.1,.4+f()*.7,.6+f()*1.1),E.rotation.set(f()*3,f()*3,f()*3),t.add(E)}const _=["#e63946","#457b9d","#f4a261","#2a9d8f","#e9c46a","#a855f7","#ec4899"],m=this._trackDisposable(new $e(.24,.3,1.2,7)),p=this._trackDisposable(new wi(.2,7,7)),v=this._trackDisposable(new wt(.11,.65,.11)),y=this._trackDisposable(new at({color:"#e5b899",roughness:.8}));for(let w=0;w<22;w++){const A=new Te,E=w%2===0?1:-1,P=w<8,b=E*(9.5+f()*11),S=P?(f()-.5)*.6:(f()-.5)*7.5,R=P?3.6:.14;A.position.set(S,R,b),A.rotation.y=f()*Math.PI*2;const D=this._trackDisposable(new at({color:_[w%_.length],roughness:.85})),I=new nt(m,D);I.position.y=.65;const V=new nt(p,y);V.position.y=1.48;const q=new nt(v,D);q.position.set(-.28,1.42,0),q.rotation.z=.45;const N=new nt(v,D);N.position.set(.28,1.42,0),N.rotation.z=-.45,A.add(I,V,q,N),t.add(A)}const x=this._createStaticCar("#8fc7dc",!0);x.position.set(8.5,.14,12.5),x.rotation.y=-.6,t.add(x)}}_createStaticCar(t,e=!1){const n=new Te,s=this._trackDisposable(new at({color:t,roughness:.45,metalness:.15})),r=this._trackDisposable(new at({color:"#2b3e50",roughness:.2})),a=this._trackDisposable(new at({color:"#1b1d21",roughness:.9})),o=e?3.5:4.2,l=e?1.5:1.72,c=new nt(this._trackDisposable(new wt(l,.68,o)),s);c.position.y=.56,c.castShadow=!0;const h=new nt(this._trackDisposable(new wt(l*.88,.58,o*.56)),r);h.position.set(0,1.12,-.15);const u=new nt(this._trackDisposable(new wt(l*.88,.08,o*.56)),s);u.position.set(0,1.43,-.15);const d=this._trackDisposable(new $e(.28,.28,.2,10));d.rotateZ(Math.PI/2);for(const[f,g]of[[-l*.46,o*.3],[l*.46,o*.3],[-l*.46,-o*.3],[l*.46,-o*.3]]){const _=new nt(d,a);_.position.set(f,.28,g),n.add(_)}return n.add(c,h,u),n}_populateRoads({map:t,activeRoads:e,roadSegs:n,facadeMats:s,season:r,snowCover:a,rng:o}){const l=(N,$,z)=>{for(const Q of n){const J=vd(N,$,Q.a[0],Q.a[1],Q.b[0],Q.b[1]);if(Math.sqrt(J.distSq)<Q.hw+Q.sw+z)return!0}for(const Q of t.intersections||[])if(Math.hypot(N-Q.x,$-Q.z)<18+z)return!0;for(const Q of t.landmarks||[])if(Math.hypot(N-Q.x,$-Q.z)<28+z*.5)return!0;for(const Q of t.stops||[])if(Math.hypot(N-Q.x,$-Q.z)<10+z*.3)return!0;return t.id==="spandau"&&Math.abs(N- -488)<18+z*.5&&Math.abs($)<75},c=this._trackDisposable(new at({color:"#3b4046",roughness:.5,metalness:.6})),h=this._trackDisposable(new at({color:a>.5?"#d8e0e8":"#4a4e54",roughness:.85})),u=this._trackDisposable(new at({color:a>.5?"#dce4ec":"#8b4735",roughness:.88})),d=this._trackDisposable(this._createGlowTexture()),f=[],g=[],_=[],m=new Ue,p=[],v=["#c94038","#466a8f","#d8d4c8","#4f7a54","#7a6850","#b8b8c0"];for(const N of e){const $=N.width*.5,z=N.sidewalkWidth??4.2,Q=N.buildingStyle||"spandau",J=s[Q]||s.spandau;for(let ut=0;ut<N.points.length-1;ut++){const xt=N.points[ut],te=N.points[ut+1],tt=te[0]-xt[0],et=te[1]-xt[1],pt=Math.hypot(tt,et);if(pt<6)continue;const ht=tt/pt,Lt=et/pt,Xt=-Lt,Pt=ht,pe=Math.atan2(ht,Lt),xe=N.lampSpacing||32,Vt=Math.floor(pt/xe);for(let Dt=0;Dt<Vt;Dt++){const Nt=(Dt+.5)*xe;if(Nt<10||Nt>pt-10)continue;const St=Dt%2===0?1:-1,Yt=xt[0]+ht*Nt+Xt*St*($+1),Et=xt[1]+Lt*Nt+Pt*St*($+1);p.push({x:Yt,z:Et,yaw:St===1?pe:pe+Math.PI})}if(N.hasBuildings){const Dt=Q==="village"?28:23,Nt=Math.floor(pt/Dt);for(let St of[-1,1])for(let Yt=0;Yt<Nt;Yt++){const Et=(Yt+.5)*Dt,C=Q==="urban"?16+o()*6:Q==="village"?11+o()*5:13+o()*6,M=Q==="urban"?13+o()*4:Q==="village"?9+o()*3:11+o()*4,G=Q==="urban"?15+o()*11:Q==="spandau"?12+o()*9:Q==="altstadt"?9+o()*6:6.5+o()*4.5,it=xt[0]+ht*Et+Xt*St*($+z+M*.5+3.2),st=xt[1]+Lt*Et+Pt*St*($+z+M*.5+3.2);if(l(it,st,M*.42))continue;const j=J[Math.floor(o()*J.length)],X=new nt(this._trackDisposable(new wt(M,G,C)),j);if(X.position.set(it,G*.5,st),X.rotation.y=pe,X.castShadow=!0,X.receiveShadow=!0,this.worldGroup.add(X),Q==="village"||Q==="altstadt"||Q==="suburban"){const mt=new nt(this._trackDisposable(new Si(Math.max(C,M)*.72,3.8+o()*2,4)),u);mt.position.set(it,G+1.9,st),mt.rotation.y=pe+Math.PI/4,mt.scale.set(M/Math.max(C,M),1,C/Math.max(C,M)),this.worldGroup.add(mt)}else{const mt=new nt(this._trackDisposable(new wt(M+.4,.55,C+.4)),h);mt.position.set(it,G+.25,st),mt.rotation.y=pe,this.worldGroup.add(mt)}}}const k=N.treeSpacing||26,Ee=Math.floor(pt/k);for(const Dt of[-1,1])for(let Nt=0;Nt<Ee;Nt++){if(o()<.25)continue;const St=(Nt+.35+o()*.3)*k,Yt=xt[0]+ht*St+Xt*Dt*($+z-.9),Et=xt[1]+Lt*St+Pt*Dt*($+z-.9);let C=!1;for(const G of t.stops||[])if(Math.hypot(Yt-G.x,Et-G.z)<11){C=!0;break}if(C)continue;const M=.8+o()*.55;m.position.set(Yt,1.8*M,Et),m.scale.set(M,M,M),m.rotation.set(0,o()*Math.PI,0),m.updateMatrix(),f.push(m.matrix.clone()),o()<.32?(m.position.set(Yt,4.9*M,Et),m.updateMatrix(),_.push(m.matrix.clone())):(m.position.set(Yt,4.8*M,Et),m.updateMatrix(),g.push(m.matrix.clone()))}if(N.hasBuildings&&pt>45){const Dt=Math.min(3,Math.floor(pt/55));for(let Nt=0;Nt<Dt;Nt++){if(o()<.45)continue;const St=o()<.5?1:-1,Yt=20+o()*(pt-40),Et=xt[0]+ht*Yt+Xt*St*($+1.45),C=xt[1]+Lt*Yt+Pt*St*($+1.45);let M=!1;for(const j of t.stops||[])if(Math.hypot(Et-j.x,C-j.z)<14){M=!0;break}if(M)continue;const G=t.id==="spandau"&&this.currentYear>=1989&&o()<.28,it=G?"#a8d1e7":v[Math.floor(o()*v.length)],st=this._createStaticCar(it,G);st.position.set(Et,.14,C),st.rotation.y=pe+(St===1?0:Math.PI),this.worldGroup.add(st)}}}}const y=(t.bounds.minX+t.bounds.maxX)*.5,x=(t.bounds.minZ+t.bounds.maxZ)*.5;for(let N=0;N<160;N++){const $=y+(o()-.5)*1450,z=x+(o()-.5)*1150;if(l($,z,6))continue;const Q=.9+o()*.9;m.position.set($,1.8*Q,z),m.scale.set(Q,Q,Q),m.rotation.set(0,o()*Math.PI,0),m.updateMatrix(),f.push(m.matrix.clone()),m.position.set($,4.9*Q,z),m.updateMatrix(),o()<.45?_.push(m.matrix.clone()):g.push(m.matrix.clone())}const w=this._trackDisposable(new at({color:"#5c432c",roughness:.95}));if(f.length>0){const N=new da(this._trackDisposable(new $e(.24,.34,3.6,6)),w,f.length);f.forEach(($,z)=>N.setMatrixAt(z,$)),N.castShadow=!0,this.worldGroup.add(N)}const A=r==="spring"?"#6da844":r==="autumn"?"#c8732a":r==="winter"||a>.5?"#c8d2db":"#3d7032",E=this._trackDisposable(new at({color:A,roughness:.92}));if(g.length>0){const N=new da(this._trackDisposable(new Sc(2.55,1)),E,g.length);g.forEach(($,z)=>N.setMatrixAt(z,$)),N.castShadow=!0,this.worldGroup.add(N)}const P=r==="winter"||a>.5?"#7c9496":"#264d2d",b=this._trackDisposable(new at({color:P,roughness:.92}));if(_.length>0){const N=new da(this._trackDisposable(new Si(2.2,5.8,7)),b,_.length);_.forEach(($,z)=>N.setMatrixAt(z,$)),N.castShadow=!0,this.worldGroup.add(N)}const S=this._trackDisposable(new $e(.08,.13,7.2,6)),R=this._trackDisposable(new wt(1.8,.1,.12)),D=this._trackDisposable(new wi(.22,8,8)),I=this._trackDisposable(new Yn(11.5,11.5));I.rotateX(-Math.PI/2);const V=this._trackDisposable(new at({color:"#fff4cf",emissive:"#ffcf70",emissiveIntensity:this._nightMode?2.2:0})),q=this._trackDisposable(new ti({map:d,transparent:!0,opacity:this._nightMode?.34:0,depthWrite:!1,blending:Va}));this.streetLampBulbs.push(V),this.streetLampGlows.push(q);for(const N of p){const $=new Te;$.position.set(N.x,.14,N.z),$.rotation.y=N.yaw;const z=new nt(S,c);z.position.y=3.6;const Q=new nt(R,c);Q.position.set(.85,7.15,0);const J=new nt(D,V);J.position.set(1.65,7.05,0),$.add(z,Q,J),this.worldGroup.add($);const ut=N.x+Math.cos(N.yaw)*2.2,xt=N.z-Math.sin(N.yaw)*2.2,te=new nt(I,q);te.position.set(ut,.055,xt),this.worldGroup.add(te)}}_createGlowTexture(){const t=Nn(64,64),e=t.getContext("2d"),n=e.createRadialGradient(32,32,2,32,32,30);return n.addColorStop(0,"rgba(255, 224, 150, 0.9)"),n.addColorStop(.5,"rgba(255, 198, 102, 0.35)"),n.addColorStop(1,"rgba(255, 190, 90, 0.0)"),e.fillStyle=n,e.fillRect(0,0,64,64),new Ge(t)}_buildTrafficLight(t){const e=this._trackDisposable(new at({color:"#33373d",roughness:.45,metalness:.6})),n=this._trackDisposable(new at({color:"#1b1d21",roughness:.6})),s=[{ox:8.8,oz:8.8,axis:"EW"},{ox:-8.8,oz:-8.8,axis:"EW"},{ox:-8.8,oz:8.8,axis:"NS"},{ox:8.8,oz:-8.8,axis:"NS"}],r={EW:{r:[],a:[],g:[]},NS:{r:[],a:[],g:[]}},a=this._trackDisposable(new $e(.11,.14,5.2,7)),o=this._trackDisposable(new wt(.45,1.15,.36)),l=this._trackDisposable(new wi(.12,8,8));for(const c of s){const h=this._trackDisposable(new at({color:"#450a0a",emissive:"#ef4444",emissiveIntensity:0})),u=this._trackDisposable(new at({color:"#422006",emissive:"#f59e0b",emissiveIntensity:0})),d=this._trackDisposable(new at({color:"#052e16",emissive:"#22c55e",emissiveIntensity:0}));r[c.axis].r.push(h),r[c.axis].a.push(u),r[c.axis].g.push(d);const f=new Te;f.position.set(t.x+c.ox,.14,t.z+c.oz);const g=new nt(a,e);g.position.y=2.6;const _=new nt(o,n);_.position.set(0,4.7,0);const m=new nt(l,h);m.position.set(0,5.04,.16);const p=new nt(l,u);p.position.set(0,4.7,.16);const v=new nt(l,d);v.position.set(0,4.36,.16);const y=new nt(l,h);y.position.set(0,5.04,-.16);const x=new nt(l,u);x.position.set(0,4.7,-.16);const w=new nt(l,d);w.position.set(0,4.36,-.16),c.axis==="EW"&&(_.rotation.y=Math.PI/2,m.position.set(.16,5.04,0),y.position.set(-.16,5.04,0),p.position.set(.16,4.7,0),x.position.set(-.16,4.7,0),v.position.set(.16,4.36,0),w.position.set(-.16,4.36,0)),f.add(g,_,m,p,v,y,x,w),this.worldGroup.add(f)}this.trafficLights.push({id:t.id,x:t.x,z:t.z,cycleSec:t.cycleSec||30,stateEW:"green",stateNS:"red",lamps:r})}setNightMode(t){this._nightMode=!!t;for(const e of this.buildingMaterials)e.emissiveIntensity=this._nightMode?1.15:0;for(const e of this.clockMaterials)e.emissiveIntensity=this._nightMode?1.15:.08;for(const e of this.streetLampBulbs)e.emissiveIntensity=this._nightMode?2.4:0;for(const e of this.streetLampGlows)e.opacity=this._nightMode?.34:0}setHelperArrowsVisible(t){this.showHelperArrows=!!t,this.helperArrowsGroup.visible=this.showHelperArrows}setRoute(t,e=this.currentYear,n=this.currentMonth){this.currentRouteId=t,this._clearHelperArrows();const s=Gn(this.currentMapId,t,e,n);if(!s||!s.waypoints||s.waypoints.length<2)return;const r=new ti({color:"#ffdd00",side:Bn,transparent:!0,opacity:.92}),a=new ld;a.moveTo(0,1.35),a.lineTo(1.25,-.55),a.lineTo(.55,-.55),a.lineTo(.55,-1.25),a.lineTo(-.55,-1.25),a.lineTo(-.55,-.55),a.lineTo(-1.25,-.55),a.closePath();const o=new Mc(a);o.rotateX(Math.PI/2);const l=s.waypoints;for(let c=0;c<l.length-1;c++){const h=l[c],u=l[c+1],d=u[0]-h[0],f=u[1]-h[1],g=Math.hypot(d,f);if(g<6)continue;const _=d/g,m=f/g,p=Math.atan2(_,m),y=Math.max(1,Math.floor(g/36));for(let x=0;x<y;x++){const w=(x+.5)/y,A=new nt(o.clone(),r.clone());A.position.set(h[0]+d*w,4.35,h[1]+f*w),A.rotation.y=p,this.helperArrowsGroup.add(A)}}o.dispose(),r.dispose(),this.helperArrowsGroup.visible=this.showHelperArrows}updateTrafficLights(t=0){for(const e of this.trafficLights){const n=e.cycleSec,s=(t%n+n)%n,r=n*.5,a=r-3.8,o=2.4;s<a?(e.stateEW="green",e.stateNS="red"):s<a+o?(e.stateEW="amber",e.stateNS="red"):s<r?(e.stateEW="red",e.stateNS="red"):s<r+a?(e.stateEW="red",e.stateNS="green"):s<r+a+o?(e.stateEW="red",e.stateNS="amber"):(e.stateEW="red",e.stateNS="red");const l=(c,h)=>{for(const u of c.r)u.emissiveIntensity=h==="red"?2.4:0;for(const u of c.a)u.emissiveIntensity=h==="amber"?2.4:0;for(const u of c.g)u.emissiveIntensity=h==="green"?2.4:0};l(e.lamps.EW,e.stateEW),l(e.lamps.NS,e.stateNS)}if(this.helperArrowsGroup.visible){const e=Math.sin(t*2.8)*.28;for(const n of this.helperArrowsGroup.children)n.position.y=4.35+e}}getTrafficLightState(t,e=1,n=0){const s=this.trafficLights.find(r=>r.id===t);return s?Math.abs(e)>=Math.abs(n)?s.stateEW:s.stateNS:"green"}checkRedLightViolation(t,e,n,s,r,a){const o=performance.now();for(const l of this.trafficLights){const c=Math.hypot(t-l.x,e-l.z),h=Math.hypot(n-l.x,s-l.z);if(c>=11.5&&h<11.5){const u=this._redLightCooldown.get(l.id)||0;if(o-u<8e3)continue;if((Math.abs(r)>=Math.abs(a)?l.stateEW:l.stateNS)==="red")return this._redLightCooldown.set(l.id,o),{violated:!0,intersectionId:l.id}}}return{violated:!1,intersectionId:null}}getStopVisuals(){return this.stopVisuals}getTrafficLights(){return this.trafficLights}dispose(){this._clearWorld(),this._hSignTex.dispose(),this._uSignTex.dispose(),this._clockTex.dispose(),this._asphaltTex.dispose(),this._cobbleTex.dispose(),this._sidewalkTex.dispose(),this._brickRedTex.dispose(),this._brickLightTex.dispose(),this._wallTex.dispose(),this._wallBreachTex.dispose(),this.scene.remove(this.worldGroup),this.scene.remove(this.helperArrowsGroup)}}const Cy=128;function Zl(i,t,e,n,s,r,a="front"){i.fillStyle="#0f120f",i.fillRect(0,0,t,e),i.strokeStyle="#252925",i.lineWidth=4,i.strokeRect(2,2,t-4,e-4),i.fillStyle="rgba(65, 72, 58, 0.25)";const o=a==="interior"?6:8;for(let h=o;h<t-4;h+=o)for(let u=o;u<e-4;u+=o)i.fillRect(h,u,2,2);const l="#f6c343",c="#e2ae2f";if(i.textBaseline="middle",i.save(),i.shadowColor="rgba(246, 195, 67, 0.55)",i.shadowBlur=a==="interior"?4:8,a==="rear")i.fillStyle=l,i.font='bold 76px "Courier New", monospace',i.textAlign="center",i.fillText(String(n||"---"),t/2,e/2+2);else if(a==="interior")i.fillStyle="#ff6d3b",i.font='bold 26px "Courier New", monospace',i.textAlign="left",i.fillText("Nächster Halt:",18,e*.3),i.fillStyle=l,i.font='bold 34px "Courier New", monospace',i.fillText(String(s||"Dienstfahrt").slice(0,26),18,e*.68);else{const h=Math.round(t*.24);i.fillStyle="rgba(246, 195, 67, 0.14)",i.fillRect(8,10,h,e-20),i.strokeStyle="rgba(246, 195, 67, 0.35)",i.lineWidth=2,i.strokeRect(8,10,h,e-20),i.fillStyle=l,i.textAlign="center";const u=String(n||"---");i.font=u.length>3?'bold 48px "Courier New", monospace':'bold 64px "Courier New", monospace',i.fillText(u,8+h/2,e/2+2),i.textAlign="left";const d=h+24,f=t-d-14;r?(i.fillStyle=l,i.font='bold 40px "Courier New", monospace',i.fillText(String(s||"Dienstfahrt"),d,e*.36,f),i.fillStyle=c,i.font='bold 23px "Courier New", monospace',i.fillText(String(r),d,e*.74,f)):(i.fillStyle=l,i.font='bold 46px "Courier New", monospace',i.fillText(String(s||"Dienstfahrt"),d,e/2+2,f))}i.restore(),i.fillStyle="rgba(10, 12, 10, 0.32)";for(let h=0;h<e;h+=4)i.fillRect(0,h,t,1)}function xd(i,t,e,n,s,r,a,o,l,c,h="front"){const u=(d,f,g,_)=>{i.save(),i.translate(0,d),i.fillStyle="#efe9d5",i.fillRect(0,0,t,e),i.fillStyle="rgba(80, 68, 45, 0.05)";for(let p=0;p<e;p+=3)i.fillRect(0,p,t,1);const m=i.createLinearGradient(0,0,0,e);if(m.addColorStop(0,"rgba(30,25,18,0.34)"),m.addColorStop(.14,"rgba(30,25,18,0.0)"),m.addColorStop(.86,"rgba(30,25,18,0.0)"),m.addColorStop(1,"rgba(30,25,18,0.34)"),i.fillStyle=m,i.fillRect(0,0,t,e),i.textBaseline="middle",h==="rear")i.fillStyle="#181816",i.font='bold 80px "Arial Narrow", "Impact", sans-serif',i.textAlign="center",i.fillText(String(f||""),t/2,e/2+2);else{const p=Math.round(t*.23);i.fillStyle="#1b1a17",i.fillRect(10,12,p,e-24),i.fillStyle="#f2ead4",i.textAlign="center";const v=String(f||"");i.font=v.length>3?'bold 48px "Arial Narrow", sans-serif':'bold 68px "Arial Narrow", sans-serif',i.fillText(v,10+p/2,e/2+2);const y=p+24,x=t-y-16;i.textAlign="left",i.fillStyle="#161614",_?(i.font='bold 44px "Arial Narrow", "Helvetica Neue", sans-serif',i.fillText(String(g||"Betriebsfahrt"),y,e*.37,x),i.font='600 24px "Arial Narrow", "Helvetica Neue", sans-serif',i.fillStyle="#2d2a24",i.fillText(String(_),y,e*.75,x)):(i.font='bold 50px "Arial Narrow", "Helvetica Neue", sans-serif',i.fillText(String(g||"Betriebsfahrt"),y,e/2+2,x))}i.fillStyle="#221f19",i.fillRect(0,e-3,t,3),i.restore()};if(i.clearRect(0,0,t,e),c<.999){const d=c;u(-d*e,a,o,l),u((1-d)*e,n,s,r)}else u(0,n,s,r)}function Ea(i="front",t="5",e="Nervenklinik",n=""){const s=i.startsWith("rollband"),r=i.replace("rollband-","");let a=512,o=Cy;r==="rear"?(a=192,o=128):r==="interior"?(a=512,o=96):r==="side"&&(a=448,o=112);const l=document.createElement("canvas");l.width=a,l.height=o;const c=l.getContext("2d");s?xd(c,a,o,t,e,n,t,e,n,1,r):Zl(c,a,o,t,e,n,r);const h=new Ge(l);return h.colorSpace=fe,h.minFilter=Mn,h.magFilter=Mn,h.needsUpdate=!0,h.userData={canvas:l,ctx:c,type:i,baseMode:r,isRollband:s,w:a,h:o},h}function cu(i,t){const e=document.createElement("canvas");e.width=256,e.height=96;const n=e.getContext("2d");n.clearRect(0,0,256,96),n.fillStyle=i.stripe||"#2b2822",n.fillRect(8,12,130,72),n.fillStyle="#f8f4e8",n.font='bold 46px "Arial Black", sans-serif',n.textAlign="center",n.textBaseline="middle",n.fillText(i.logoText||"BVG",73,49),n.fillStyle="rgba(20, 20, 18, 0.85)",n.fillRect(148,22,98,52),n.fillStyle="#f2e8c6",n.font='bold 28px "Courier New", monospace';const s=t.id==="ng272"?"2589":t.id==="nl202"?"2104":t.id==="sd202"?"4292":"3485";n.fillText(s,197,49);const r=new Ge(e);return r.colorSpace=fe,r}function Ry(i){const t=document.createElement("canvas");t.width=256,t.height=64;const e=t.getContext("2d");e.fillStyle="#f2f2ee",e.fillRect(0,0,256,64),e.strokeStyle="#1d1d1b",e.lineWidth=4,e.strokeRect(2,2,252,60),e.fillStyle="#181816",e.font='bold 40px "Arial Narrow", sans-serif',e.textAlign="center",e.textBaseline="middle",e.fillText(i,128,34);const n=new Ge(t);return n.colorSpace=fe,n}function hu(i){const t=document.createElement("canvas");t.width=128,t.height=128;const e=t.getContext("2d");if(e.fillStyle=i.seatColor||"#6f4e37",e.fillRect(0,0,128,128),i.seatPattern==="blue-grid"){e.strokeStyle="rgba(220, 235, 255, 0.25)",e.lineWidth=2;for(let s=0;s<128;s+=16)e.beginPath(),e.moveTo(s,0),e.lineTo(s,128),e.stroke(),e.beginPath(),e.moveTo(0,s),e.lineTo(128,s),e.stroke();e.fillStyle="rgba(242, 194, 0, 0.25)";for(let s=4;s<128;s+=32)for(let r=4;r<128;r+=32)e.fillRect(s,r,8,8)}else if(i.seatPattern==="istanbul-blue"){e.fillStyle="rgba(255, 210, 100, 0.22)";for(let s=0;s<128;s+=24)for(let r=0;r<128;r+=24)e.fillRect(s+4,r+4,10,10)}else{e.fillStyle="rgba(255, 240, 210, 0.08)";for(let s=0;s<128;s+=8)e.fillRect(0,s,128,2);e.fillStyle="rgba(0, 0, 0, 0.14)";for(let s=0;s<128;s+=12)e.fillRect(s,0,2,128)}const n=new Ge(t);return n.colorSpace=fe,n.wrapS=In,n.wrapT=In,n}function Py(i){const t=document.createElement("canvas");t.width=512,t.height=160;const e=t.getContext("2d");bd(e,512,160,0,600,8.2,80,i);const n=new Ge(t);return n.colorSpace=fe,n.userData={canvas:t,ctx:e,isVintage:i},n}function bd(i,t,e,n,s,r,a,o){i.fillStyle=o?"#201b16":"#1b1f24",i.fillRect(0,0,t,e),i.fillStyle=o?"#332b22":"#2b313a",i.fillRect(0,0,t,6);const l=(c,h,u,d,f,g,_,m,p)=>{i.beginPath(),i.arc(c,h,u,0,Math.PI*2),i.fillStyle=o?"#14110e":"#111418",i.fill(),i.lineWidth=4,i.strokeStyle=o?"#6a6050":"#4a525c",i.stroke();const v=Math.PI*.75,x=Math.PI*2.25-v;for(let E=0;E<=10;E++){const P=E/10,b=v+P*x,S=f+P*(g-f)>=p;i.strokeStyle=S?"#e04f3e":"#e7e2d5",i.lineWidth=E%2===0?3:1.5,i.beginPath(),i.moveTo(c+Math.cos(b)*(u-12),h+Math.sin(b)*(u-12)),i.lineTo(c+Math.cos(b)*(u-4),h+Math.sin(b)*(u-4)),i.stroke()}i.fillStyle="#d4ccb8",i.font="bold 11px sans-serif",i.textAlign="center",i.fillText(_,c,h+u*.44),i.fillStyle="#f2c14e",i.font="bold 10px monospace",i.fillText(m,c,h-u*.28);const w=Math.max(0,Math.min(1,(d-f)/(g-f||1))),A=v+w*x;i.strokeStyle="#ff5b3b",i.lineWidth=3,i.beginPath(),i.moveTo(c,h),i.lineTo(c+Math.cos(A)*(u-10),h+Math.sin(A)*(u-10)),i.stroke(),i.beginPath(),i.arc(c,h,5,0,Math.PI*2),i.fillStyle="#ccc",i.fill()};l(90,82,56,n,0,100,"km/h","VDO",80),l(218,82,50,s,0,2600,"RPM","×100",2200),l(338,82,42,r,0,10,"BAR","AIR",9.5),l(438,82,38,a,0,100,"FUEL","%",105)}function Dy(i="005",t="01",e="U Ruhleben"){const n=document.createElement("canvas");n.width=256,n.height=96;const s=n.getContext("2d");Sd(s,256,96,i,t,e);const r=new Ge(n);return r.colorSpace=fe,r.userData={canvas:n,ctx:s},r}function Sd(i,t,e,n,s,r=!0){i.fillStyle=r?"#485219":"#181a14",i.fillRect(0,0,t,e),i.strokeStyle="#1f2410",i.lineWidth=4,i.strokeRect(2,2,t-4,e-4),r&&(i.fillStyle="#cbe854",i.font='bold 24px "Courier New", monospace',i.textAlign="left",i.textBaseline="middle",i.fillText(String(n||"").slice(0,16),12,32),i.font='bold 20px "Courier New", monospace',i.fillText(String(s||"").slice(0,18),12,66))}function Ly(i){const t=document.createElement("canvas");t.width=384,t.height=80;const e=t.getContext("2d");e.clearRect(0,0,384,80),e.fillStyle="rgba(18, 22, 28, 0.82)",e.beginPath(),e.roundRect(8,8,368,64,16),e.fill(),e.strokeStyle="#d8b44e",e.lineWidth=3,e.stroke(),e.fillStyle="#f8f4e8",e.font='bold 28px "Segoe UI", sans-serif',e.textAlign="center",e.textBaseline="middle",e.fillText(String(i||"Driver").slice(0,22),192,42);const n=new Ge(t);return n.colorSpace=fe,n}function uu(i){const t=document.createElement("canvas");t.width=256,t.height=64;const e=t.getContext("2d");e.fillStyle=i?"#d92821":"#3a1412",e.fillRect(0,0,256,64),e.strokeStyle=i?"#ff8b7b":"#2a0d0b",e.lineWidth=4,e.strokeRect(2,2,252,60),e.fillStyle=i?"#fff5ec":"#6c403c",e.font='bold 34px "Arial Narrow", sans-serif',e.textAlign="center",e.textBaseline="middle",e.fillText("WAGEN HÄLT",128,34);const n=new Ge(t);return n.colorSpace=fe,n}function Md(i,t,e={}){const n=[],s=H=>(n.push(H),H),r=H=>s(H),a=H=>s(H),o=H=>s(H),l=!!i.articulated,c=!!i.doubleDecker,h=i.displayType==="rollband",u=i.cockpitStyle==="vintage85",d=i.width||2.5,f=i.height||3.05,g=d/2,_=.08,m=i.floorHeight||.34,p=i.wheelRadius||.5,v=p*.62,y=m+(c?.92:.98),x=c?2.18:f-.14,w=c?2.26:0,A=c?w+.72:0,E=f,P=-1,b=i.frontLength/2,S=l?i.hitchOffset+.06:-i.frontLength/2,R=b-S,D=a(new at({color:new bt(t.primary),roughness:.42,metalness:.18})),I=a(new at({color:new bt(t.secondary||t.primary),roughness:.44,metalness:.15})),V=a(new at({color:new bt(t.stripe||"#3b3528"),roughness:.5,metalness:.15})),q=a(new at({color:new bt(t.roof||"#e7dfc7"),roughness:.55,metalness:.1})),N=a(new at({color:new bt(t.bumper||"#222428"),roughness:.72,metalness:.25})),$=a(new at({color:new bt(t.skirt||"#2d2b26"),roughness:.62,metalness:.22})),z=a(new at({color:new bt(t.interiorWall||"#d6cdb4"),roughness:.78,metalness:.05})),Q=a(new at({color:3882304,roughness:.9,metalness:.05})),J=a(new at({color:1974308,roughness:.75,metalness:.2})),ut=a(new at({color:1579291,roughness:.94,metalness:.02})),xt=a(new at({color:14212320,roughness:.25,metalness:.85})),te=a(new at({color:10133670,roughness:.35,metalness:.68})),tt=a(new at({color:15120418,roughness:.38,metalness:.35})),et=a(new at({color:10205382,transparent:!0,opacity:.26,roughness:.08,metalness:.35,depthWrite:!1,side:Bn})),pt=a(new at({color:2503226,transparent:!0,opacity:.55,roughness:.1,metalness:.3,depthWrite:!1})),ht=a(new at({color:13951722,roughness:.06,metalness:.95})),Lt=a(new at({color:u?2827293:2369582,roughness:.68,metalness:.12}));let Xt=o(hu(t));const Pt=a(new at({map:Xt,roughness:.88,metalness:.04})),pe=a(new at({color:2829616,roughness:.55,metalness:.45}));let xe=o(cu(t,i));const Vt=a(new at({map:xe,transparent:!0,roughness:.4})),k=i.id==="ng272"?"B-V 2589":i.id==="nl202"?"B-V 2104":i.id==="sd202"?"B-V 4292":"B-V 3485",Ee=o(Ry(k)),Dt=a(new at({map:Ee,roughness:.5})),Nt=a(new at({color:15262928,emissive:16773316,emissiveIntensity:.15,roughness:.15})),St=a(new at({color:7017492,emissive:16720408,emissiveIntensity:.1,roughness:.25})),Yt=a(new at({color:7803410,emissive:16719378,emissiveIntensity:.08,roughness:.22})),Et=a(new at({color:12501186,emissive:16054015,emissiveIntensity:0,roughness:.25})),C=a(new at({color:9064716,emissive:16751124,emissiveIntensity:0,roughness:.25})),M=a(new at({color:9064716,emissive:16751124,emissiveIntensity:0,roughness:.25})),G=o(uu(!1)),it=o(uu(!0)),st=a(new at({map:G,emissive:16726824,emissiveMap:it,emissiveIntensity:0,roughness:.35})),j=new Te;j.name=`bus_${i.id}`;const X=new Te;X.name="frontGroup",j.add(X);const mt=[],Ct=[],re=[],dt=[],Rt=[],Ut=[],Ft=[],At=[],se=[],Wt=[],Se=[],O=[];function B(H,lt,Bt,qt,ee,ce,Me,_e,Ie=!0,be=!0){const he=r(new wt(lt,Bt,qt)),ne=new nt(he,_e);return ne.position.set(ee,ce,Me),ne.castShadow=Ie,ne.receiveShadow=be,H.add(ne),ne}function K(H,lt,Bt=lt){return H.userData={...H.userData,action:lt,label:Bt},se.push(H),H}function rt(H,lt,Bt){const qt=lt.width||1.24,ee=c?x-m-.14:f-m-.42,ce=P*(g-.05),Me=lt.z,_e=qt*.48,Ie=new Te;Ie.position.set(ce,m,Me),H.add(Ie),B(Ie,.36,.04,qt,.16,-.02,0,J,!1,!0);const be=new Te;be.position.set(.02,0,qt/2-.02);const he=new Te;he.position.set(.02,0,-qt/2+.02),Ie.add(be,he);const ne=(Je,Ne)=>{const je=-Ne*(_e/2),ue=ee*.4,We=B(Je,.045,ue,_e,0,ue/2+.02,je,D,!0,!0);B(Je,.05,ee,.03,0,ee/2+.02,-Ne*(_e-.015),ut,!1,!1);const dn=ee*.56,de=B(Je,.025,dn-.06,_e-.08,0,ue+dn/2+.02,je,et,!1,!1);B(Je,.048,.08,_e,0,ee-.01,je,J,!1,!1),B(Je,.025,ee*.65,.025,.045,ee*.48,je,tt,!1,!1),K(We,`door${lt.id}`,lt.label),K(de,`door${lt.id}`,lt.label)};ne(be,1),ne(he,-1),mt.push({id:lt.id,body:Bt,z:Me,worldSide:P,pivotL:be,pivotR:he,openAmount:0})}function _t(H,lt,Bt,qt,ee,ce,Me=[],_e=!1){const Ie=lt===P&&!_e,be=lt*(g-_/2),he=_e?A:y,ne=ce-he-.16,Je=Ie?Me.filter(ue=>ue.z<=Bt&&ue.z>=qt).map(ue=>({zMax:ue.z+ue.width/2,zMin:ue.z-ue.width/2,def:ue})).sort((ue,We)=>We.zMax-ue.zMax):[],Ne=(ue,We)=>{const dn=ue-We;if(dn<.08)return;const de=(ue+We)/2;if(_e){const Oe=he-w;B(H,_,Oe,dn,be,w+Oe/2,de,I),B(H,_+.014,.07,dn,be,w+.05,de,V,!1,!1)}else{const Oe=m-v+.14;B(H,_,Oe,dn,be,v+Oe/2,de,$);const Wn=he-(v+Oe);B(H,_,Math.max(.05,Wn),dn,be,v+Oe+Wn/2,de,D),B(H,_+.014,.09,dn,be,he-.11,de,V,!1,!1),B(H,.02,he-m,dn-.02,be-lt*(_/2+.01),m+(he-m)/2,de,z,!1,!0)}B(H,_,.18,dn,be,ce-.09,de,_e?I:D);const bn=Math.max(1,Math.round(dn/1.65)),ln=dn/bn;for(let Oe=0;Oe<=bn;Oe++){const Wn=ue-Oe*ln,Pi=Oe===0||Oe===bn?.14:.09;if(B(H,_*.9,ne+.02,Pi,be,he+ne/2,Wn,J),Oe<bn){const ys=Wn-ln/2;B(H,.022,ne,ln-.06,be,he+ne/2,ys,et,!1,!1),B(H,.032,.03,ln-.04,be,he+ne*.72,ys,J,!1,!1)}}};let je=Bt;for(const ue of Je){Ne(je,ue.zMax);const We=ue.zMax-ue.zMin;B(H,_,.24,We,be,ce-.12,(ue.zMax+ue.zMin)/2,D),je=ue.zMin}Ne(je,qt)}function yt(H,lt,Bt,qt,ee,ce,Me=[],_e=!1){const be=r(new wt(.42,.08,.44)),he=r(new wt(.42,.48,.07)),ne=r(new wt(.05,.4,.05)),Je=(Ne,je,ue=!0)=>{[0,-(Ne>0?1:-1)*.44].forEach(de=>{const bn=Ne+de,ln=new Te;ln.position.set(bn,qt,je),ue||(ln.rotation.y=Math.PI);const Oe=new nt(be,Pt);Oe.position.set(0,.42,0);const Wn=new nt(he,Pt);Wn.position.set(0,.66,-.19);const Pi=new nt(ne,pe);Pi.position.set(0,.2,0),ln.add(Oe,Wn,Pi),H.add(ln),Se.push({body:ee,deck:ce,x:bn,y:qt+.42,z:je})})};for(let Ne=lt;Ne>=Bt;Ne-=.88)_e&&Ne<2.2&&Ne>-.8||Je(g-.34,Ne,!0),Me.some(We=>Math.abs(Ne-We.z)<We.width*.85)?O.push({body:ee,deck:ce,x:-.25,y:qt,z:Ne}):Je(-g+.34,Ne,!0),O.push({body:ee,deck:ce,x:.08,y:qt,z:Ne})}function Gt(H,lt,Bt,qt,ee,ce=!1){const Me=new Te;Me.position.set(lt,p,Bt),H.add(Me);const _e=ce?.5:.29,Ie=new Te;Me.add(Ie);const be=r(new $e(p,p,_e,20));be.rotateZ(Math.PI/2);const he=new nt(be,ut);he.castShadow=!0,he.receiveShadow=!0,Ie.add(he);const ne=r(new $e(p*.58,p*.58,_e+.018,16));ne.rotateZ(Math.PI/2),Ie.add(new nt(ne,te));const Je=r(new $e(p*.22,p*.22,_e+.04,12));Je.rotateZ(Math.PI/2),Ie.add(new nt(Je,J));const Ne=lt>0?g-.04:-g+.04;B(H,.14,.12,p*2.25,Ne,p*1.98,Bt,ut,!1,!1),Ct.push({mesh:Ie,pivot:Me,isFront:qt,isTrailer:ee})}const Re=i.doorPositions.filter(H=>H.body==="front");B(X,d-.08,.12,R,0,m-.06,(b+S)/2,Q,!1,!0),B(X,d-.06,.16,R+.04,0,E-.08,(b+S)/2,q,!0,!0);const nn=2;for(let H=0;H<nn;H++){const lt=b-2.3-H*3.4;lt>S+.8&&(B(X,.92,.09,.88,0,E+.04,lt,q,!0,!1),B(X,.84,.04,.8,0,E+.09,lt,J,!1,!1))}if(B(X,d-.45,m-v+.08,R-.5,0,v+(m-v)/2-.04,(b+S)/2,J,!0,!1),_t(X,1,b-.16,S,v,x+.16,Re,!1),_t(X,-1,b-.16,S,v,x+.16,Re,!1),c){B(X,d-.1,.1,R-.16,0,w-.05,(b+S)/2,Q,!1,!0),_t(X,1,b-.16,S,w,E-.1,[],!0),_t(X,-1,b-.16,S,w,E-.1,[],!0),B(X,d-.16,.62,.14,0,w+.34,b-.07,I),B(X,d-.24,E-A-.26,.04,0,A+(E-A-.26)/2,b-.05,et,!1,!1),B(X,.12,E-w,.14,g-.06,(E+w)/2,b-.07,J),B(X,.12,E-w,.14,-g+.06,(E+w)/2,b-.07,J),B(X,.06,E-A-.24,.08,0,A+(E-A-.24)/2,b-.05,J);for(let lt=0;lt<8;lt++){const Bt=m+(lt+.5)*((w-m)/8),qt=-.35+lt*.28;B(X,.8,.06,.3,g-.5,Bt,qt,J,!1,!1)}const H=B(X,.04,.04,2.5,g-.9,(m+w)/2+.55,.7,tt,!1,!1);H.rotation.x=-.58}const me=y-v+.06;B(X,d,me,.2,0,v+me/2,b-.1,D),B(X,d+.015,.09,.22,0,y-.11,b-.1,V,!1,!1),B(X,d+.06,.28,.24,0,v+.11,b+.04,N);for(let H=0;H<3;H++)B(X,1.08,.032,.04,0,v+.42+H*.08,b+.01,J,!1,!1);const Tn=B(X,.52,.13,.02,0,v+.13,b+.17,Dt,!1,!1);Tn.name="frontPlate";const Hn=B(X,.62,.22,.02,0,y-.28,b+.015,Vt,!1,!1);Hn.name="noseLogo",B(X,.02,.22,.62,g+.012,y-.3,b-1.35,Vt,!1,!1),B(X,.02,.22,.62,-g-.012,y-.3,b-1.35,Vt,!1,!1);const Vn=c?x-y:f-y-.48;B(X,d-.2,Vn,.03,0,y+Vn/2,b-.08,et,!1,!1),B(X,.14,Vn+.52,.16,g-.07,y+Vn/2+.15,b-.08,J),B(X,.14,Vn+.52,.16,-g+.07,y+Vn/2+.15,b-.08,J),u&&B(X,.07,Vn,.08,0,y+Vn/2,b-.06,J);const hr=c?x+.02:E-.28;B(X,d,c?.34:.42,.22,0,hr,b-.11,D);const jn=o(Ea(h?"rollband-front":"front","5","Nervenklinik","über U Rathaus Spandau")),_s=o(Ea(h?"rollband-side":"side","5","Nervenklinik","")),ur=o(Ea(h?"rollband-rear":"rear","5","","")),Ri=o(Ea("interior","5","U Ruhleben","")),di=(H,lt)=>a(new at({map:H,emissive:lt?16777215:2236440,emissiveMap:H,emissiveIntensity:lt?.85:.28,roughness:.3})),dr=di(jn,!h),qi=di(_s,!h),fr=di(ur,!h),Vr=di(Ri,!0),oo=B(X,1.56,c?.26:.32,.02,0,hr,b+.015,dr,!1,!1),lo=B(X,.02,.24,1.15,-g-.012,c?x+.01:E-.3,b-2.35,qi,!1,!1),Wr=B(X,.96,.17,.03,0,x-.14,b-.32,Vr,!1,!1);Wr.rotation.y=Math.PI;const fi=new Te;fi.name="headlights",X.add(fi),[-.86,.86].forEach(H=>{const lt=B(X,u?.24:.34,.16,.04,H,v+.44,b+.02,Nt,!1,!1);u&&lt.scale.set(.75,1,1);const Bt=H>0?C:M,qt=B(X,.14,.14,.04,H+(H>0?.22:-.22),v+.44,b+.02,Bt,!1,!1);H>0?Rt.push(qt):Ut.push(qt)}),[1,-1].forEach(H=>{const lt=B(X,.03,.07,.12,H*(g+.01),m+.26,b-1.65,H>0?C:M,!1,!1);H>0?Rt.push(lt):Ut.push(lt)});const $i=new Eh(16773577,0,58,Math.PI*.24,.55,1.2);$i.position.set(.84,v+.46,b+.18),$i.target.position.set(.45,0,b+22);const Yi=new Eh(16773577,0,58,Math.PI*.24,.55,1.2);Yi.position.set(-.84,v+.46,b+.18),Yi.target.position.set(-.45,0,b+22),fi.add($i,$i.target,Yi,Yi.target);const T=r(new Si(2.2,16,12,1,!0));T.rotateX(-Math.PI/2);const U=a(new ti({color:16774091,transparent:!0,opacity:.055,depthWrite:!1,side:Bn,blending:Va})),W=new nt(T,U);W.position.set(.84,v+.34,b+8);const Y=new nt(T,U);Y.position.set(-.84,v+.34,b+8),fi.add(W,Y),fi.visible=!1,[.52,-.52].forEach(H=>{const lt=new Te;lt.position.set(H,y+.04,b+.03),B(lt,.035,.72,.025,0,.36,0,J,!1,!1),B(lt,.02,.62,.03,0,.58,.015,ut,!1,!1),X.add(lt),Ft.push(lt)}),B(X,.24,.035,.04,g+.12,y+.52,b-.12,J,!1,!1),B(X,.04,.38,.12,g+.24,y+.38,b-.06,J,!0,!1),B(X,.02,.34,.1,g+.22,y+.38,b-.12,ht,!1,!1),B(X,.34,.035,.04,-g-.15,y+.56,b+.2,J,!1,!1),B(X,.035,.035,.32,-g-.04,y+.56,b+.04,J,!1,!1),B(X,.05,.42,.15,-g-.3,y+.4,b+.24,J,!0,!1),B(X,.02,.38,.13,-g-.27,y+.4,b+.17,ht,!1,!1),B(X,.03,.18,.03,.18,x-.16,b-.55,J,!1,!1);const F=B(X,.28,.11,.03,.18,x-.26,b-.55,ht,!1,!1);F.rotation.y=-.22;const ot=B(X,.42,.11,.04,-.32,x-.16,b-.42,st,!1,!1);ot.rotation.y=Math.PI;const ct=.78,ft=b-.5,gt=m+.78;B(X,1.38,.52,.62,ct-.18,gt-.08,ft+.16,Lt,!1,!0);const zt=o(Py(u)),Ht=a(new at({map:zt,emissive:16770216,emissiveMap:zt,emissiveIntensity:.35,roughness:.35})),It=B(X,.66,.2,.03,ct,gt+.2,ft-.1,Ht,!1,!1);It.rotation.x=-.36;const oe=B(X,.1,.36,.1,ct,gt-.02,ft-.18,J,!1,!1);oe.rotation.x=.58;const Jt=new Te;Jt.position.set(ct,gt+.16,ft-.34),Jt.rotation.x=.58,X.add(Jt);const He=r(new wc(.24,.024,10,28));Jt.add(new nt(He,ut));const Le=r(new $e(.068,.072,.04,16));Le.rotateX(Math.PI/2),Jt.add(new nt(Le,J)),B(Jt,.44,.032,.025,0,0,0,J,!1,!1),B(Jt,.035,.22,.025,0,-.11,0,J,!1,!1),B(X,.5,.42,.48,ct,m+.21,ft-.9,pe,!1,!1),B(X,.48,.09,.48,ct,m+.46,ft-.9,Pt,!1,!1),B(X,.46,.58,.09,ct,m+.78,ft-1.12,Pt,!1,!1);const jt=(H,lt,Bt,qt,ee,ce)=>{const Me=B(X,.055,.045,.035,H,lt,Bt,a(new at({color:qt,emissive:qt,emissiveIntensity:.25,roughness:.35})),!1,!1);return K(Me,ee,ce),Me};jt(ct+.34,gt+.14,ft-.13,14235689,"hazard","Hazard"),jt(ct+.26,gt+.14,ft-.13,15909376,"lights","Lights"),jt(ct+.18,gt+.14,ft-.13,2465882,"engineStart","Engine"),jt(ct-.26,gt+.14,ft-.13,3900150,"door0","Door 1"),jt(ct-.34,gt+.14,ft-.13,3900150,"door1","Door 2"),l&&jt(ct-.42,gt+.14,ft-.13,3900150,"door2","Door 3"),jt(ct+.42,gt+.1,ft-.13,15235368,"kneel","Kneel");const Ot=B(X,.06,.22,.08,ct+.46,gt-.1,ft-.42,a(new at({color:13380386,roughness:.4})),!1,!1);if(K(Ot,"parkingBrake","Parking Brake"),u){const H=B(X,.032,.52,.032,ct-.4,m+.42,ft-.48,xt,!1,!1);B(X,.065,.065,.065,ct-.4,m+.68,ft-.48,ut,!1,!1),H.rotation.x=.08}else["#d93829","#e5e7eb","#22c55e"].forEach((H,lt)=>{B(X,.045,.038,.045,ct+.34,gt+.04,ft-.22-lt*.06,a(new at({color:H,roughness:.4})),!1,!1)});const Be=new Te;Be.position.set(ct-.46,gt+.18,ft-.2),Be.rotation.set(-.35,.22,0),X.add(Be);const ge=B(Be,.26,.16,.09,0,0,0,J,!1,!1);K(ge,"ibis","IBIS-2");const cn=o(Dy("L:005 R:01","Nervenklinik")),pi=a(new at({map:cn,emissive:12443720,emissiveMap:cn,emissiveIntensity:.55,roughness:.28})),hn=B(Be,.22,.085,.015,0,.025,-.048,pi,!1,!1);K(hn,"ibis","IBIS-2");const Ki=B(X,.48,.06,.34,-.06,gt+.05,ft-.34,J,!1,!1);K(Ki,"ticket","Ticket Printer");const De=B(X,.24,.1,.16,-.14,gt+.12,ft-.34,xt,!1,!1);K(De,"ticket","Coin Tray");const xn=B(X,.15,.12,.18,.06,gt+.13,ft-.36,a(new at({color:3817286,roughness:.5})),!1,!1);K(xn,"ticket","Ticket Printer"),B(X,.92,x-m-.4,.05,g-.48,m+(x-m-.4)/2,ft-1.38,z,!1,!1),[-.42,.42].forEach(H=>{const lt=R-1.8;B(X,.032,.032,lt,H,x-.24,(b+S)/2-.2,tt,!1,!1)});for(let H=b-2;H>S+.8;H-=2.4)B(X,.035,x-m-.16,.035,-.42,m+(x-m-.16)/2,H,tt,!1,!1);Re.forEach(H=>rt(X,H,"front")),yt(X,b-2.15,S+.75,m,"front","lower",Re,c),c&&yt(X,b-1,S+.85,w,"front","upper",[],!1);const un=new ba(16773324,0,9.5,1.5);if(un.position.set(0,x-.22,b-2.4),X.add(un),At.push(un),c){const H=new ba(16773324,0,10.5,1.5);H.position.set(0,E-.3,.4),X.add(H),At.push(H)}else{const H=new ba(16773324,0,9.5,1.5);H.position.set(0,x-.22,-1.6),X.add(H),At.push(H)}const Ze=l?2.55:i.wheelBase*.44,on=Ze-i.wheelBase;Gt(X,g-.16,Ze,!0,!1,!1),Gt(X,-g+.16,Ze,!0,!1,!1),Gt(X,g-.24,on,!1,!1,!0),Gt(X,-g+.24,on,!1,!1,!0);let vs=null;function Qn(H,lt){B(H,d,f-v,.2,0,v+(f-v)/2,lt+.1,D),B(H,d+.015,.09,.22,0,y-.11,lt+.1,V,!1,!1),B(H,d+.06,.28,.22,0,v+.11,lt-.04,N);const Bt=c?A:y,qt=c?.9:.98;B(H,d-.42,qt,.03,0,Bt+qt/2+.06,lt+.01,pt,!1,!1),c&&B(H,d-.55,.72,.03,0,y+.42,lt+.01,pt,!1,!1),B(H,1.15,.42,.04,0,m+.38,lt-.01,J,!1,!1),B(H,.1,.1,.28,g-.38,v+.08,lt-.12,xt,!1,!1),B(H,.52,.13,.02,0,v+.14,lt-.16,Dt,!1,!1),B(H,.54,.2,.02,-.78,y-.24,lt-.015,Vt,!1,!1),vs=B(H,.56,.28,.02,.72,c?E-.32:E-.28,lt-.015,fr,!1,!1),[1,-1].forEach(ee=>{const ce=ee*(g-.34);B(H,.16,.14,.04,ce,v+.46,lt-.02,St,!1,!1);const Me=B(H,.18,.14,.04,ce-ee*.19,v+.46,lt-.02,Yt,!1,!1);re.push(Me);const _e=B(H,.12,.12,.04,ce-ee*.36,v+.46,lt-.02,Et,!1,!1);dt.push(_e);const Ie=B(H,.14,.14,.04,ce+ee*.16,v+.46,lt-.02,ee>0?C:M,!1,!1);ee>0?Rt.push(Ie):Ut.push(Ie)})}let Ve=null;if(l){Ve=new Te,Ve.name="trailerGroup",Ve.position.set(0,0,i.hitchOffset),j.add(Ve);const H=i.bellowsLength||1.05,lt=-H,Bt=-(H+(i.rearLength||6.45)),qt=lt-Bt;B(Ve,d-.08,.12,qt,0,m-.06,(lt+Bt)/2,Q,!1,!0),B(Ve,d-.06,.16,qt+.04,0,E-.08,(lt+Bt)/2,q,!0,!0),B(Ve,d-.45,m-v+.08,qt-.4,0,v+(m-v)/2-.04,(lt+Bt)/2,J,!0,!1);const ee=i.doorPositions.filter(ne=>ne.body==="rear").map(ne=>({...ne,z:lt+ne.z}));_t(Ve,1,lt,Bt,v,E-.16,ee,!1),_t(Ve,-1,lt,Bt,v,E-.16,ee,!1),ee.forEach(ne=>rt(Ve,ne,"rear")),Qn(Ve,Bt),B(Ve,.9,.09,.86,0,E+.04,(lt+Bt)/2,q,!0,!1),yt(Ve,lt-.65,Bt+.72,m,"rear","lower",ee,!1),[-.42,.42].forEach(ne=>{B(Ve,.032,.032,qt-1,ne,E-.34,(lt+Bt)/2,tt,!1,!1)});const ce=new ba(16773324,0,9.5,1.5);ce.position.set(0,E-.3,(lt+Bt)/2),Ve.add(ce),At.push(ce);const Me=-(i.trailerAxleOffset||4.15);Gt(Ve,g-.24,Me,!1,!0,!0),Gt(Ve,-g+.24,Me,!1,!0,!0);const _e=r(new $e(1.08,1.08,.08,24)),Ie=new nt(_e,J);Ie.position.set(0,m-.02,i.hitchOffset-.48),j.add(Ie);const be=7,he=H/be;for(let ne=0;ne<be;ne++){const Je=ne%2===0,Ne=d-(Je?.08:.24),je=E-m-(Je?.06:.22),ue=r(new wt(Ne,je,he*.88)),We=new nt(ue,ne%2===0?ut:J);We.position.set(0,m+je/2+(Je?.03:.11),i.hitchOffset-(ne+.5)*he),We.castShadow=!0,We.receiveShadow=!0,j.add(We),Wt.push(We)}}else Qn(X,S);let En=null,mi=null;function Ic(H){if(!H){En&&(j.remove(En),En=null),mi&&(mi.dispose(),mi=null);return}mi&&mi.dispose(),mi=Ly(H);const lt=new Qu({map:mi,transparent:!0,depthTest:!1});En?(En.material.dispose(),En.material=lt):(En=new wp(lt),En.position.set(0,E+1.15,.5),En.scale.set(3.8,.8,1),j.add(En))}e.playerName&&Ic(e.playerName);const ae={line:"5",destName:"Nervenklinik",destSubtitle:"über U Rathaus Spandau",nextStop:"U Ruhleben",isRollband:h,prevLine:"5",prevDest:"Nervenklinik",prevSub:"über U Rathaus Spandau",scrollProgress:1};function co(){const H=(lt,Bt=!1,qt=!1)=>{const{ctx:ee,w:ce,h:Me,baseMode:_e}=lt.userData;ae.isRollband?xd(ee,ce,Me,ae.line,qt?"":ae.destName,Bt||qt?"":ae.destSubtitle,ae.prevLine,qt?"":ae.prevDest,Bt||qt?"":ae.prevSub,ae.scrollProgress,_e):Zl(ee,ce,Me,ae.line,qt?"":ae.destName,Bt||qt?"":ae.destSubtitle,_e),lt.needsUpdate=!0};H(jn,!1,!1),H(_s,!0,!1),H(ur,!1,!0),Zl(Ri.userData.ctx,Ri.userData.w,Ri.userData.h,ae.line,ae.nextStop||ae.destName,"","interior"),Ri.needsUpdate=!0,Sd(cn.userData.ctx,256,96,`L:${String(ae.line).padEnd(4)}`,ae.nextStop||ae.destName,!0),cn.needsUpdate=!0}function Hd({line:H,destName:lt,destSubtitle:Bt,nextStop:qt,isRollband:ee}={}){const ce=ee!==void 0?!!ee:h,Me=H!==void 0&&String(H)!==ae.line||lt!==void 0&&String(lt)!==ae.destName;Me&&ce?(ae.prevLine=ae.line,ae.prevDest=ae.destName,ae.prevSub=ae.destSubtitle,ae.scrollProgress=0):Me&&(ae.scrollProgress=1),H!==void 0&&(ae.line=String(H)),lt!==void 0&&(ae.destName=String(lt)),Bt!==void 0&&(ae.destSubtitle=String(Bt)),qt!==void 0&&(ae.nextStop=String(qt)),ae.isRollband=ce;const _e=ce?.25:.85;dr.emissiveIntensity=_e,qi.emissiveIntensity=_e,fr.emissiveIntensity=_e,co()}function Vd(H){if(!H)return;D.color.set(H.primary),I.color.set(H.secondary||H.primary),V.color.set(H.stripe||"#3b3528"),q.color.set(H.roof||"#e7dfc7"),N.color.set(H.bumper||"#222428"),$.color.set(H.skirt||"#2d2b26"),z.color.set(H.interiorWall||"#d6cdb4");const lt=hu(H);Pt.map=lt,Pt.needsUpdate=!0,Xt=o(lt);const Bt=cu(H,i);Vt.map=Bt,Vt.needsUpdate=!0,xe=o(Bt)}let ho=0,Nc=0,uo=0,Oc=0;function Wd(H={},lt=.016){const Bt=Math.min(Math.max(lt||.016,0),.1),qt=H.pitch||0,ee=H.roll||0,ce=(H.kneelingAmount||0)*(i.kneelingDrop||0);if(X.position.y=-ce,X.rotation.x=qt,X.rotation.z=ee+(H.kneelingAmount||0)*-.025,l&&Ve){const de=H.articulationAngleRad||0;Ve.rotation.y=de,Ve.position.y=-ce*.55,Ve.rotation.z=ee*.72;const bn=i.bellowsLength||1.05,ln=Wt.length;for(let Oe=0;Oe<ln;Oe++){const Wn=(Oe+.5)/ln,Pi=Wt[Oe],ys=de*Wn,Uc=bn*Wn;Pi.position.z=i.hitchOffset-Math.cos(ys)*Uc,Pi.position.x=-Math.sin(ys)*Uc,Pi.rotation.y=ys}}const Me=H.speedMs!==void 0?H.speedMs:(H.speedKmh||0)/3.6;Oc+=Me/p*Bt;const _e=H.steerAngleRad||0;for(const de of Ct)de.isFront&&(de.pivot.rotation.y=_e),de.mesh.rotation.x=Oc;Jt.rotation.z=-_e*3.6;const Ie=H.doorStates||H.doors||[];for(const de of mt){const bn=typeof Ie[de.id]=="number"?Ie[de.id]:de.openAmount;de.openAmount+=(bn-de.openAmount)*Math.min(1,Bt*8);const ln=de.openAmount*(Math.PI*.48);de.pivotL.rotation.y=ln,de.pivotR.rotation.y=-ln}const be=H.wipersLevel||0;if(be>0){const de=be>=2?4.8:2.3;Nc+=Bt*de;const bn=Math.sin(Nc),ln=be===1&&bn<-.25?-.9:bn*.92;for(const Oe of Ft)Oe.rotation.z=ln}else for(const de of Ft)de.rotation.z+=(-.95-de.rotation.z)*Math.min(1,Bt*5);const he=!!H.lightsOn,ne=!!H.highBeamOn;fi.visible=he,$i.intensity=he?ne?5.2:3:0,Yi.intensity=he?ne?5.2:3:0,Nt.emissiveIntensity=he?ne?2.4:1.5:.1,St.emissiveIntensity=he?1.3:.08;const Je=(H.brake||0)>.08||!!H.busStopBrake;Yt.emissiveIntensity=Je?2.6:he?.45:.05;const Ne=H.gear===-1||H.gearLabel==="R";Et.emissiveIntensity=Ne?2.1:0;const je=H.indicators||0,ue=!!H.hazardOn;je!==0||ue?ho+=Bt:ho=0;const We=Math.floor(ho*2.8)%2===0;C.emissiveIntensity=We&&(ue||je===-1)?2.5:0,M.emissiveIntensity=We&&(ue||je===1)?2.5:0;const dn=H.cabinLightsOn!==void 0?!!H.cabinLightsOn:he;for(const de of At)de.intensity=dn?1.9:0;st.emissiveIntensity=H.stopRequestActive?1.6:0,ae.isRollband&&ae.scrollProgress<1&&(ae.scrollProgress=Math.min(1,ae.scrollProgress+Bt*1.15),co()),uo+=Bt,uo>=.08&&(uo=0,bd(zt.userData.ctx,512,160,Math.abs(H.speedKmh||0),H.rpm||0,H.airBar!==void 0?H.airBar:8.2,H.fuelPct!==void 0?H.fuelPct:80,u),zt.needsUpdate=!0,Ht.emissiveIntensity=he?.85:.25,pi.emissiveIntensity=H.batteryOn!==!1?.65:0)}function Xd(){for(const H of n)H&&typeof H.dispose=="function"&&H.dispose();mi&&mi.dispose(),En&&En.material&&En.material.dispose(),j.clear()}return co(),{root:j,frontGroup:X,trailerGroup:Ve,bellowsSegments:Wt,doors:mt,wheels:Ct,steeringWheel:Jt,headlights:fi,brakeLights:re,reverseLights:dt,blinkersL:Rt,blinkersR:Ut,wipers:Ft,cabinLights:At,ibisScreenMesh:hn,matrixDisplays:{front:oo,side:lo,rear:vs,interior:Wr},doorSide:P,seatAnchors:Se,standingAnchors:O,setDestinationDisplay:Hd,setLivery:Vd,setPlayerNameplate:Ic,interactiveMeshes:se,updateVisuals:Wd,dispose:Xd}}const du=Math.PI/180,ky=180/Math.PI;function qe(i,t,e){return Math.max(t,Math.min(e,i))}function zs(i){let t=i;for(;t>Math.PI;)t-=Math.PI*2;for(;t<-Math.PI;)t+=Math.PI*2;return t}const Iy=[0,4.2,2.55,1.55,1,.78],Ny=[0,5.2,3.05,1.92,1.28,.92];class Oy{constructor(t,e={x:0,z:0,yaw:0},n={}){this.busSpec=t,this.options={gearboxMode:n.gearboxMode||t.gearboxDefault||"auto",realism:n.realism||"realistic",randomFailures:!!n.randomFailures},this.comfortPenaltyEvents=[],this.reset(e)}reset(t={x:0,z:0,yaw:0}){const e=this.busSpec;this.x=Number.isFinite(t.x)?t.x:0,this.y=Number.isFinite(t.y)?t.y:0,this.z=Number.isFinite(t.z)?t.z:0,this.yaw=Number.isFinite(t.yaw)?t.yaw:0,this.speedMs=0,this.speedKmh=0,this.prevSpeedMs=0,this.steerAngleRad=0,this.steerTarget=0,this.yawRate=0,this.articulationAngleRad=0,this.articulationAngleDeg=0,this.trailerYaw=this.yaw,this.trailerX=this.x,this.trailerZ=this.z,this.updateTrailerCoords(),this.pitch=0,this.roll=0,this.kneelingAmount=0,this.kneelingTarget=0,this._bumpOffset=0,this._bumpCooldown=0,this.batteryOn=!1,this.engineRunning=!1,this.starterCranking=!1,this._starterTimer=0,this.rpm=0,this.gearboxMode=this.options.gearboxMode||e.gearboxDefault||"auto",this.gear=0,this.autoMode="N",this.gearLabel="N",this.clutch=0,this.throttle=0,this.brake=0,this.retarderLevel=0,this.parkingBrake=!0,this.busStopBrake=!1;const n=e.doors||2;this.doorOpenTargets=new Array(n).fill(0),this.doorStates=new Array(n).fill(0),this.doorInterlockActive=!1,this._interlockTimer=0,this.airBar=7.4,this.brakeTempC=32,this.engineTempC=48,this.fuelPct=88,this.indicators=0,this.hazardOn=!1,this.lightsOn=!1,this.highBeamOn=!1,this.wipersLevel=0,this.cabinLightsOn=!1,this.heaterOn=!1,this.defrosterOn=!1,this.failures={doorJam:!1,brakeFade:!1,overheat:!1,wiperFault:!1},this.jackknifeWarn=!1,this.lowAirWarn=!1,this.comfortPenaltyEvents=[],this._failureCheckTimer=25,this._harshCooldown=0,this._turnCooldown=0,this._input={throttle:0,brake:0,steer:0,clutch:0,retarder:null,gearUp:!1,gearDown:!1}}repair(){this.failures={doorJam:!1,brakeFade:!1,overheat:!1,wiperFault:!1},this.airBar=Math.max(this.airBar,8.6),this.brakeTempC=35,this.engineTempC=Math.min(this.engineTempC,86),this.fuelPct=Math.max(this.fuelPct,50),this.lowAirWarn=!1}quickStart(){this.batteryOn=!0,this.engineRunning=!0,this.starterCranking=!1,this.rpm=this.busSpec.idleRpm||580,this.airBar=Math.max(this.airBar,8.5),this.engineTempC=Math.max(this.engineTempC,65),this.parkingBrake=!1,this.busStopBrake=!1;for(let t=0;t<this.doorOpenTargets.length;t++)this.doorOpenTargets[t]=0;this.gearboxMode==="auto"?(this.autoMode="D",this.gear=1,this.gearLabel="D1"):(this.gear=1,this.gearLabel="1")}setInputs(t={}){this._input.throttle=qe(Number(t.throttle)||0,0,1),this._input.brake=qe(Number(t.brake)||0,0,1),this._input.steer=qe(Number(t.steer)||0,-1,1),this._input.clutch=qe(Number(t.clutch)||0,0,1),t.retarder!==void 0&&(this.retarderLevel=qe(Math.round(t.retarder),0,3)),t.gearUp&&this._shiftGear(1),t.gearDown&&this._shiftGear(-1)}_shiftGear(t){if(this.gearboxMode==="auto"){const e=["R","N","D"],n=e.indexOf(this.autoMode),s=e[qe(n+t,0,2)];this.setGear(s)}else{if(Math.abs(this.speedKmh)>5&&this.gear+t===-1)return;this.gear=qe(this.gear+t,-1,5),this._updateGearLabel()}}setGear(t){if(t==="D"||t==="d")this.autoMode="D",this.gear=Math.max(1,this.gear>0?this.gear:1);else if(t==="N"||t==="n"||t===0)this.autoMode="N",this.gear=0;else if(t==="R"||t==="r"||t===-1){if(this.speedKmh>6)return!1;this.autoMode="R",this.gear=-1}else typeof t=="number"&&Number.isFinite(t)&&(this.gear=qe(Math.round(t),-1,5),this.autoMode=this.gear===-1?"R":this.gear===0?"N":"D");return this._updateGearLabel(),!0}_updateGearLabel(){this.gearboxMode==="auto"?this.autoMode==="N"?this.gearLabel="N":this.autoMode==="R"?this.gearLabel="R":this.gearLabel=`D${qe(this.gear,1,4)}`:this.gear===-1?this.gearLabel="R":this.gear===0?this.gearLabel="N":this.gearLabel=String(this.gear)}toggleDoor(t){return t<0||t>=this.doorOpenTargets.length?!1:this.doorOpenTargets[t]<.5?Math.abs(this.speedKmh)>1.5?(this.doorInterlockActive=!0,this._interlockTimer=1.6,!1):this.failures.doorJam&&t===1||!this.batteryOn?!1:(this.doorOpenTargets[t]=1,this.airBar=Math.max(0,this.airBar-.16),!0):(this.doorOpenTargets[t]=0,this.airBar=Math.max(0,this.airBar-.12),!0)}toggleBattery(){return this.batteryOn=!this.batteryOn,this.batteryOn||(this.engineRunning=!1,this.starterCranking=!1,this.lightsOn=!1,this.cabinLightsOn=!1),this.batteryOn}toggleEngine(){return this.batteryOn||(this.batteryOn=!0),this.engineRunning?(this.engineRunning=!1,this.starterCranking=!1,!1):this.fuelPct<=.1?!1:(this.starterCranking=!0,this._starterTimer=1.15,!0)}toggleParkingBrake(){return this.parkingBrake=!this.parkingBrake,this.parkingBrake}toggleBusStopBrake(){return Math.abs(this.speedKmh)>25&&!this.busStopBrake?this.busStopBrake:(this.busStopBrake=!this.busStopBrake,this.busStopBrake)}toggleKneeling(){return!this.busSpec.hasKneeling||Math.abs(this.speedKmh)>2&&this.kneelingTarget<.5?!1:(this.kneelingTarget=this.kneelingTarget>.5?0:1,this.airBar=Math.max(0,this.airBar-.22),this.kneelingTarget>.5)}toggleLights(){return this.batteryOn?(this.lightsOn?this.highBeamOn?(this.lightsOn=!1,this.highBeamOn=!1):this.highBeamOn=!0:(this.lightsOn=!0,this.highBeamOn=!1),this.lightsOn):!1}setIndicator(t){const e=t<0?-1:t>0?1:0;return this.indicators=this.indicators===e?0:e,this.indicators}toggleHazard(){return this.hazardOn=!this.hazardOn,this.hazardOn}cycleWipers(){return this.failures.wiperFault?(this.wipersLevel=0,0):(this.wipersLevel=(this.wipersLevel+1)%3,this.wipersLevel)}cycleRetarder(){return this.retarderLevel=(this.retarderLevel+1)%4,this.retarderLevel}toggleHeater(){return this.heaterOn=!this.heaterOn,this.heaterOn}toggleDefroster(){return this.defrosterOn=!this.defrosterOn,this.defrosterOn}toggleCabinLights(){return this.batteryOn?(this.cabinLightsOn=!this.cabinLightsOn,this.cabinLightsOn):!1}updateTrailerCoords(){if(!this.busSpec.articulated){this.trailerX=this.x,this.trailerZ=this.z,this.trailerYaw=this.yaw,this.articulationAngleRad=0,this.articulationAngleDeg=0;return}const t=this.busSpec.hitchOffset||-4.4,e=this.busSpec.trailerAxleOffset||4.15,n=this.x+t*Math.sin(this.yaw),s=this.z+t*Math.cos(this.yaw);this.trailerX=n-e*Math.sin(this.trailerYaw),this.trailerZ=s-e*Math.cos(this.trailerYaw),this.articulationAngleRad=zs(this.trailerYaw-this.yaw),this.articulationAngleDeg=this.articulationAngleRad*ky}_pushComfortEvent(t,e){this.comfortPenaltyEvents.length>24&&this.comfortPenaltyEvents.shift(),this.comfortPenaltyEvents.push({type:t,amount:e,t:Date.now()})}step(t,e={}){const n=Math.min(Math.max(Number(t)||0,0),.05);if(n<=0)return;const s=this.busSpec,r=qe(e.grip!==void 0?e.grip:1,.25,1.15),a=!!e.onCurb,o=!!e.offRoad,l=e.wallBarrier||null;if(this._harshCooldown=Math.max(0,this._harshCooldown-n),this._turnCooldown=Math.max(0,this._turnCooldown-n),this._bumpCooldown=Math.max(0,this._bumpCooldown-n),this._interlockTimer>0&&(this._interlockTimer-=n,this._interlockTimer<=0&&(this.doorInterlockActive=!1)),this.options.randomFailures&&this.engineRunning&&(this._failureCheckTimer-=n,this._failureCheckTimer<=0&&(this._failureCheckTimer=35+Math.random()*25,Math.random()<.09))){const et=["doorJam","brakeFade","overheat","wiperFault"],pt=et[Math.floor(Math.random()*et.length)];this.failures[pt]=!0}this.starterCranking&&(this._starterTimer-=n,this.rpm=240+Math.sin(this._starterTimer*35)*40,this._starterTimer<=0&&(this.starterCranking=!1,this.engineRunning=!0,this.rpm=s.idleRpm||580));let c=!1;for(let et=0;et<this.doorStates.length;et++){const pt=this.doorOpenTargets[et],ht=.72;this.doorStates[et]<pt?this.doorStates[et]=Math.min(pt,this.doorStates[et]+ht*n):this.doorStates[et]>pt&&(this.doorStates[et]=Math.max(pt,this.doorStates[et]-ht*n)),this.doorStates[et]>.08&&(c=!0)}Math.abs(this.speedKmh)>3&&this.kneelingTarget>0&&(this.kneelingTarget=0),this.kneelingAmount+=(this.kneelingTarget-this.kneelingAmount)*Math.min(1,n*2.2);const h=this._input.throttle,u=this._input.brake;this.clutch=this._input.clutch,this.brake=u;const d=c||this.parkingBrake||this.busStopBrake||this.kneelingAmount>.25;this.throttle=this.engineRunning&&!d?h:0;const f=(s.maxSteerDeg||42)*du,g=qe(1-Math.abs(this.speedKmh)/130,.48,1),_=this._input.steer*f*g,m=Math.abs(this._input.steer)>.05?2.6:3.4;this.steerAngleRad+=(_-this.steerAngleRad)*Math.min(1,n*m),this.indicators!==0&&Math.abs(this.speedKmh)>8&&this.indicators===-1&&this._input.steer<-.15;const p=s.massKg||12500,v=s.idleRpm||580,y=s.maxRpm||2300;let x=0;if(this.engineRunning){if(this.fuelPct=Math.max(0,this.fuelPct-(8e-4+this.throttle*.0065)*n),this.fuelPct<=.05&&(this.engineRunning=!1),this.gearboxMode==="auto"){if(this.autoMode==="D"){const Ee=h>.85?6:0,Dt=Math.abs(this.speedKmh);this.gear<1&&(this.gear=1),this.gear===1&&Dt>17+Ee?this.gear=2:this.gear===2&&Dt>33+Ee?this.gear=3:this.gear===3&&Dt>52+Ee?this.gear=4:this.gear===4&&Dt<45?this.gear=3:this.gear===3&&Dt<27?this.gear=2:this.gear===2&&Dt<12&&(this.gear=1)}else this.autoMode==="R"?this.gear=-1:this.gear=0;this._updateGearLabel()}const et=this.gearboxMode==="auto"?Iy:Ny,pt=Math.abs(this.gear),ht=this.gear===-1?4.8:et[pt]||0,Xt=Math.abs(this.speedMs)/(2*Math.PI*(s.wheelRadius||.5))*60*ht*4.4;if(this.gear===0||this.gearboxMode==="manual"&&this.clutch>.7){const Ee=v+h*(y-v)*.9;this.rpm+=(Ee-this.rpm)*Math.min(1,n*6)}else{const Ee=this.gearboxMode==="auto"?320*this.throttle:0,Dt=qe(Math.max(v,Xt+Ee),v,y+80);this.rpm+=(Dt-this.rpm)*Math.min(1,n*7),this.gearboxMode==="manual"&&this.gear>1&&Math.abs(this.speedKmh)<4&&this.clutch<.25&&u>.5&&(this.engineRunning=!1)}const Pt=qe((this.rpm-v)/(y-v),0,1),pe=.72+.34*Math.sin(Pt*Math.PI),Vt=(s.maxTorqueNm||900)*pe*ht*(this.gear===0?0:1),k=(s.maxSpeedKmh||75)/3.6;if(this.throttle>0&&this.gear!==0){const Ee=this.gearboxMode==="manual"?qe(1-this.clutch,0,1):1,Dt=this.gear===-1?-1:1,Nt=this.gearboxMode==="manual"&&this.gear>0?k*(this.gear===1?.3:this.gear===2?.48:this.gear===3?.68:this.gear===4?.88:1):k,St=Dt>0&&this.speedMs>Nt||Dt<0&&this.speedMs<-k*.32?0:1;x=Dt*(Vt/(s.wheelRadius||.5))*this.throttle*2.85*Ee*r*St}else if(this.gearboxMode==="auto"&&this.gear!==0&&!d&&u<.05){const Ee=this.gear===-1?-1:1;Math.abs(this.speedKmh)<5&&(x=Ee*p*.38*r)}}else this.rpm+=(0-this.rpm)*Math.min(1,n*4);if(this.engineRunning){const et=(.14+this.rpm/y*.24)*n;this.airBar=Math.min(9.5,this.airBar+et)}else this.airBar=Math.max(0,this.airBar-.008*n);u>.15&&(this.airBar=Math.max(0,this.airBar-u*.14*n)),this.lowAirWarn=this.airBar<5.5,this.airBar<2.2&&!this.parkingBrake&&(this.parkingBrake=!0);const w=Math.abs(this.speedMs)*u*.11;this.brakeTempC=qe(this.brakeTempC+(w-(this.brakeTempC-28)*.028*(1+Math.abs(this.speedMs)*.08))*n,22,420);const A=this.failures.brakeFade||this.brakeTempC>270?.58:1,E=this.airBar<4.5?qe(this.airBar/4.5,.25,1):1;if(this.engineRunning){const et=this.failures.overheat?114:84+this.throttle*10;this.engineTempC+=(et-this.engineTempC)*Math.min(1,n*.035)}else this.engineTempC+=(24-this.engineTempC)*Math.min(1,n*.015);const P=.5*1.225*(s.dragCoeff||.72)*7.2*this.speedMs*Math.abs(this.speedMs),b=o?.055:a?.032:.014,S=Math.sign(this.speedMs)*p*9.81*b;let R=u*p*6.4*r*A*E;this.retarderLevel>0&&Math.abs(this.speedKmh)>6&&(R+=this.retarderLevel*p*.65),(this.parkingBrake||this.busStopBrake)&&(R=Math.max(R,p*7.2));const D=(x-P-S)/p;let I=this.speedMs+D*n;const V=R/p*n;if(Math.abs(I)<=V?I=0:I-=Math.sign(I)*V,this.engineRunning&&this.throttle===0&&u<.05&&this.gear!==0&&Math.abs(I)>.2){const et=.35*n;I=Math.abs(I)<=et?0:I-Math.sign(I)*et}this.prevSpeedMs=this.speedMs,this.speedMs=Number.isFinite(I)?I:0,this.speedKmh=this.speedMs*3.6;const q=(this.speedMs-this.prevSpeedMs)/n,N=qe(-q*.011,-.055,.042);this.pitch+=(N-this.pitch)*Math.min(1,n*6),q<-4.2&&this._harshCooldown<=0&&Math.abs(this.prevSpeedMs)>2.5&&(this._pushComfortEvent("harshBrake",Math.min(10,Math.abs(q))),this._harshCooldown=2);const $=Math.max(s.wheelBase||5.5,2.5),z=5.5*r;let Q=this.speedMs/$*Math.tan(this.steerAngleRad);if(Math.abs(this.speedMs)>1){const et=z/Math.max(Math.abs(this.speedMs),1);Q=qe(Q,-et,et)}this.yawRate=Q,this.yaw=zs(this.yaw+this.yawRate*n);const J=this.x,ut=this.z;if(this.x+=this.speedMs*Math.sin(this.yaw)*n,this.z+=this.speedMs*Math.cos(this.yaw)*n,s.articulated){const et=s.hitchOffset||-4.4,pt=s.trailerAxleOffset||4.15,ht=zs(this.trailerYaw-this.yaw);let Lt=(-this.speedMs*Math.sin(ht)+et*this.yawRate*Math.cos(ht))/pt;Lt=qe(Lt,-2,2),this.trailerYaw=zs(this.trailerYaw+Lt*n);const Xt=(s.maxArticulationDeg||52)*du,Pt=zs(this.trailerYaw-this.yaw);Math.abs(Pt)>Xt&&(this.trailerYaw=zs(this.yaw+Math.sign(Pt)*Xt),this.speedMs*=.9),this.updateTrailerCoords(),this.jackknifeWarn=Math.abs(this.articulationAngleDeg)>=(s.jackknifeWarningDeg||44)}else this.jackknifeWarn=!1,this.articulationAngleRad=0,this.articulationAngleDeg=0;if(l&&Number.isFinite(l.x)){const et=(l.thickness||3)*.5+1.8;this.z>=(l.zMin??-120)&&this.z<=(l.zMax??120)&&(J>=l.x+et&&this.x<l.x+et||J<=l.x-et&&this.x>l.x-et||Math.abs(this.x-l.x)<et)&&(this.x=J>=l.x?l.x+et:l.x-et,Math.abs(this.speedKmh)>5&&this._pushComfortEvent("collision",Math.abs(this.speedKmh)),this.speedMs=0,this.speedKmh=0,this.updateTrailerCoords())}const xt=this.speedMs*this.yawRate,te=s.doubleDecker?.02:.011;let tt=qe(xt*te,-.095,.095);a&&Math.abs(this.speedKmh)>4&&(tt+=Math.sin(Date.now()*.03)*.018,this._bumpCooldown<=0&&(this._bumpOffset=.05,this._pushComfortEvent("curb",2.5),this._bumpCooldown=1.4)),this._bumpOffset*=Math.max(0,1-n*10),this.roll+=(tt-this.roll)*Math.min(1,n*6.5),this.y=this._bumpOffset,Math.abs(xt)>3.8&&this._turnCooldown<=0&&(this._pushComfortEvent("sharpTurn",Math.abs(xt)),this._turnCooldown=2.4),(!Number.isFinite(this.x)||!Number.isFinite(this.z)||!Number.isFinite(this.yaw))&&(this.x=J,this.z=ut,this.speedMs=0,this.speedKmh=0)}getSnapshot(){return{x:this.x,y:this.y,z:this.z,yaw:this.yaw,speedMs:this.speedMs,speedKmh:this.speedKmh,articulationAngleRad:this.articulationAngleRad,articulationAngleDeg:this.articulationAngleDeg,trailerX:this.trailerX,trailerZ:this.trailerZ,trailerYaw:this.trailerYaw,steerAngleRad:this.steerAngleRad,pitch:this.pitch,roll:this.roll,kneelingAmount:this.kneelingAmount,batteryOn:this.batteryOn,engineRunning:this.engineRunning,starterCranking:this.starterCranking,rpm:this.rpm,gear:this.gear,gearLabel:this.gearLabel,gearboxMode:this.gearboxMode,throttle:this.throttle,brake:this.brake,retarderLevel:this.retarderLevel,parkingBrake:this.parkingBrake,busStopBrake:this.busStopBrake,doors:[...this.doorStates],doorStates:[...this.doorStates],doorOpenTargets:[...this.doorOpenTargets],airBar:this.airBar,brakeTempC:this.brakeTempC,engineTempC:this.engineTempC,fuelPct:this.fuelPct,indicators:this.indicators,hazardOn:this.hazardOn,lightsOn:this.lightsOn,highBeamOn:this.highBeamOn,wipersLevel:this.wipersLevel,cabinLightsOn:this.cabinLightsOn,heaterOn:this.heaterOn,defrosterOn:this.defrosterOn,failures:{...this.failures},jackknifeWarn:this.jackknifeWarn,lowAirWarn:this.lowAirWarn,doorInterlockActive:this.doorInterlockActive}}}const Aa=["driver","ticket","ibis","mirrors","chase","orbit","cabin"];function ns(i,t,e){return Math.max(t,Math.min(e,i))}class Uy{constructor(t,e){this.camera=t,this.domElement=e,this.mode="driver",this.lookYaw=0,this.lookPitch=0,this.orbitYaw=.65,this.orbitPitch=.28,this.chaseDist=12.5,this.orbitDist=11.5,this._curPos=new L(0,3,-10),this._curTarget=new L(0,1.5,0),this._initialized=!1,this._desiredPos=new L,this._desiredTarget=new L,this._forward=new L,this._right=new L,this._tmpA=new L,this._tmpB=new L,this._quat=new or,this._up=new L(0,1,0),this._dragging=!1,this._lastX=0,this._lastY=0,this._mirrorCam=new vn(58,160/100,.2,220),this._mirrorRT=null,this._mirrorPixels=null,this._mirrorTimer=0,this._mirrorW=160,this._mirrorH=100,this._mirrorOffscreen=null,this._mirrorOffCtx=null,this._mirrorImgData=null,this._onPointerDown=n=>{n.button!==0&&n.button!==2||(this._dragging=!0,this._lastX=n.clientX,this._lastY=n.clientY)},this._onPointerMove=n=>{if(!this._dragging)return;const s=n.clientX-this._lastX,r=n.clientY-this._lastY;this._lastX=n.clientX,this._lastY=n.clientY;const a=.0045;this.mode==="orbit"?(this.orbitYaw-=s*a*1.4,this.orbitPitch=ns(this.orbitPitch+r*a,.06,1.25)):this.mode==="chase"?(this.lookYaw=ns(this.lookYaw-s*a*1.2,-1.6,1.6),this.lookPitch=ns(this.lookPitch+r*a,-.35,.85)):(this.lookYaw=ns(this.lookYaw-s*a,-1.35,1.35),this.lookPitch=ns(this.lookPitch-r*a,-.65,.55))},this._onPointerUp=()=>{this._dragging=!1},this._onWheel=n=>{this.mode==="chase"?this.chaseDist=ns(this.chaseDist+n.deltaY*.01,6.5,28):this.mode==="orbit"&&(this.orbitDist=ns(this.orbitDist+n.deltaY*.012,5.5,32))},this._onDblClick=()=>{this.lookYaw=0,this.lookPitch=0,this.orbitYaw=.65,this.orbitPitch=.28},e&&(e.addEventListener("pointerdown",this._onPointerDown),window.addEventListener("pointermove",this._onPointerMove),window.addEventListener("pointerup",this._onPointerUp),e.addEventListener("wheel",this._onWheel,{passive:!0}),e.addEventListener("dblclick",this._onDblClick))}getMode(){return this.mode}setMode(t){return Aa.includes(t)?(this.mode=t,(t==="driver"||t==="ticket"||t==="ibis"||t==="mirrors"||t==="cabin")&&(this.lookYaw=0,this.lookPitch=0),this.mode):this.mode}cycleMode(){const t=Aa.indexOf(this.mode);return this.setMode(Aa[(t+1)%Aa.length])}_localToWorldFront(t,e,n,s,r,a){if(t&&t.frontGroup)return t.frontGroup.updateWorldMatrix(!0,!1),a.set(n,s,r).applyMatrix4(t.frontGroup.matrixWorld),a;const o=e.yaw||0,l=Math.sin(o),c=Math.cos(o);return a.set((e.x||0)+n*c+r*l,(e.y||0)+s,(e.z||0)-n*l+r*c),a}update(t,e,n,s){const r=Math.min(Math.max(t||.016,0),.05);if(!n||!s)return;const a=(s.frontLength||11.4)/2,o=s.floorHeight||.34,l=a-.5,c=o+.78,h=!!s.articulated,u=!!s.doubleDecker,d=n.yaw||0,f=Math.sin(d),g=Math.cos(d);this._forward.set(f,0,g);let _=!1;if(this.mode==="driver"){const p=s.cameraDriver?s.cameraDriver.y:1.82,v=l-.92;this._localToWorldFront(e,n,.78,p,v,this._desiredPos);const y=14,x=this.lookYaw,w=this.lookPitch,A=.78+Math.sin(x)*Math.cos(w)*y,E=p-.08+Math.sin(w)*y,P=v+Math.cos(x)*Math.cos(w)*y;this._localToWorldFront(e,n,A,E,P,this._desiredTarget),this.camera.fov=66,_=!0}else if(this.mode==="ticket")this._localToWorldFront(e,n,.42,c+.42,l-.85,this._desiredPos),this._localToWorldFront(e,n,-.06,c+.08,l-.32,this._desiredTarget),this.camera.fov=52;else if(this.mode==="ibis")this._localToWorldFront(e,n,.56,c+.36,l-.74,this._desiredPos),this._localToWorldFront(e,n,.3,c+.16,l-.2,this._desiredTarget),this.camera.fov=44;else if(this.mode==="mirrors")this._localToWorldFront(e,n,.22,1.92,l-1.38,this._desiredPos),this._localToWorldFront(e,n,0+Math.sin(this.lookYaw)*6,1.72+Math.sin(this.lookPitch)*4,l+5,this._desiredTarget),this.camera.fov=82;else if(this.mode==="cabin"){const m=u?3.35:1.78,p=u?-2.4:h?-1.8:-3.4;this._localToWorldFront(e,n,0,m,p,this._desiredPos);const v=p+8*Math.cos(this.lookYaw),y=8*Math.sin(this.lookYaw);this._localToWorldFront(e,n,y,m-.25+Math.sin(this.lookPitch)*4,v,this._desiredTarget),this.camera.fov=68}else if(this.mode==="chase"){const m=h?this.chaseDist+6.5:this.chaseDist+2,p=u?6:5,v=d+this.lookYaw,y=-Math.sin(v),x=-Math.cos(v),w=h?-2.8:0,A=(n.x||0)+w*f,E=(n.z||0)+w*g;this._desiredPos.set(A+y*m,(n.y||0)+p+this.lookPitch*4.5,E+x*m),this._desiredTarget.set(A+f*3,(n.y||0)+(u?1.8:1),E+g*3),this.camera.fov=60}else{const m=h?-2.6:0,p=(n.x||0)+m*f,v=(n.z||0)+m*g,y=(n.y||0)+(u?2.1:1.55),x=Math.cos(this.orbitPitch)*this.orbitDist;this._desiredPos.set(p+Math.sin(this.orbitYaw)*x,y+Math.sin(this.orbitPitch)*this.orbitDist,v+Math.cos(this.orbitYaw)*x),this._desiredTarget.set(p,y,v),this.camera.fov=56}if(this.camera.updateProjectionMatrix(),!this._initialized||_){const m=this._initialized?Math.min(1,r*24):1;this._curPos.lerp(this._desiredPos,m),this._curTarget.lerp(this._desiredTarget,m),this._initialized=!0}else{const m=Math.min(1,r*8.5);this._curPos.lerp(this._desiredPos,m),this._curTarget.lerp(this._desiredTarget,m)}this.camera.position.copy(this._curPos),this.camera.lookAt(this._curTarget)}getMirrorTargets(t,e){const n=e?.yaw||0,s=Math.sin(n),r=Math.cos(n),a=1.25,o=(l,c,h,u,d,f,g=56)=>{const _=new L,m=new L;return this._localToWorldFront(t,e||{},l,c,h,_),this._localToWorldFront(t,e||{},u,d,f,m),{pos:_,target:m,fov:g,yaw:n,sinY:s,cosY:r}};return{left:o(a+.28,1.85,4.9,a+.8,1.45,-14,52),right:o(-a-.34,1.92,5.1,-a-.7,1.35,-12,58),inner:o(.18,2.02,4.4,0,1.55,-8,68)}}renderMirrors(t,e,n,s,r,a,o,l=.016){if(!(!t||!e||!s)&&!(!r&&!a&&!o)&&(this._mirrorTimer+=l,!(this._mirrorTimer<.11))){this._mirrorTimer=0;try{const c=this._mirrorW,h=this._mirrorH;this._mirrorRT||(this._mirrorRT=new Wi(c,h,{minFilter:Mn,magFilter:Mn,format:zn}),this._mirrorPixels=new Uint8Array(c*h*4),this._mirrorOffscreen=document.createElement("canvas"),this._mirrorOffscreen.width=c,this._mirrorOffscreen.height=h,this._mirrorOffCtx=this._mirrorOffscreen.getContext("2d"),this._mirrorImgData=this._mirrorOffCtx.createImageData(c,h));const u=t.getRenderTarget(),d=this.getMirrorTargets(n,s),f=(g,_)=>{if(!g||!_)return;const m=g.getContext("2d");if(!m)return;this._mirrorCam.fov=_.fov,this._mirrorCam.aspect=c/h,this._mirrorCam.updateProjectionMatrix(),this._mirrorCam.position.copy(_.pos),this._mirrorCam.lookAt(_.target),t.setRenderTarget(this._mirrorRT),t.render(e,this._mirrorCam),t.readRenderTargetPixels(this._mirrorRT,0,0,c,h,this._mirrorPixels);const p=this._mirrorImgData.data,v=this._mirrorPixels;for(let y=0;y<h;y++){const x=h-1-y;for(let w=0;w<c;w++){const A=c-1-w,E=(x*c+A)*4,P=(y*c+w)*4;p[P]=v[E],p[P+1]=v[E+1],p[P+2]=v[E+2],p[P+3]=255}}this._mirrorOffCtx.putImageData(this._mirrorImgData,0,0),m.drawImage(this._mirrorOffscreen,0,0,g.width,g.height)};f(r,d.left),f(a,d.right),f(o,d.inner),t.setRenderTarget(u)}catch{}}}dispose(){this.domElement&&(this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("wheel",this._onWheel),this.domElement.removeEventListener("dblclick",this._onDblClick)),window.removeEventListener("pointermove",this._onPointerMove),window.removeEventListener("pointerup",this._onPointerUp),this._mirrorRT&&(this._mirrorRT.dispose(),this._mirrorRT=null)}}class By{constructor(){this.ctx=null,this.masterGain=null,this.muted=!1,this.volume=.72,this.unlocked=!1,this._engineOsc1=null,this._engineOsc2=null,this._engineSub=null,this._engineFilter=null,this._engineGain=null,this._retarderOsc=null,this._retarderGain=null,this._roadGain=null,this._roadFilter=null,this._rainGain=null,this._hornOsc1=null,this._hornOsc2=null,this._hornGain=null,this._noiseBuffer=null,this._prevBlinkOn=!1,this._blinkTimer=0,this._prevDoors=[],this._wiperTimer=0,this._alarmTimer=0,this._brakeWasPressed=!1}unlock(){if(this.unlocked&&this.ctx){this.ctx.state==="suspended"&&this.ctx.resume().catch(()=>{});return}try{const t=window.AudioContext||window.webkitAudioContext;if(!t)return;this.ctx=new t,this.masterGain=this.ctx.createGain(),this.masterGain.gain.value=this.muted?0:this.volume,this.masterGain.connect(this.ctx.destination),this._createNoiseBuffer(),this._initContinuousLayers(),this.unlocked=!0}catch{}}_createNoiseBuffer(){const t=this.ctx.sampleRate,e=t*2,n=this.ctx.createBuffer(1,e,t),s=n.getChannelData(0);let r=0;for(let a=0;a<e;a++){const o=Math.random()*2-1;s[a]=(r+.08*o)/1.08,r=s[a],s[a]*=2.4}this._noiseBuffer=n}_initContinuousLayers(){const t=this.ctx.currentTime;this._engineFilter=this.ctx.createBiquadFilter(),this._engineFilter.type="lowpass",this._engineFilter.frequency.value=180,this._engineFilter.Q.value=2.1,this._engineGain=this.ctx.createGain(),this._engineGain.gain.value=0,this._engineOsc1=this.ctx.createOscillator(),this._engineOsc1.type="sawtooth",this._engineOsc1.frequency.setValueAtTime(42,t),this._engineOsc2=this.ctx.createOscillator(),this._engineOsc2.type="triangle",this._engineOsc2.frequency.setValueAtTime(84,t),this._engineSub=this.ctx.createOscillator(),this._engineSub.type="sine",this._engineSub.frequency.setValueAtTime(28,t);const e=this.ctx.createGain();e.gain.value=.22;const n=this.ctx.createGain();n.gain.value=.16;const s=this.ctx.createGain();if(s.gain.value=.32,this._engineOsc1.connect(e).connect(this._engineFilter),this._engineOsc2.connect(n).connect(this._engineFilter),this._engineSub.connect(s).connect(this._engineFilter),this._engineFilter.connect(this._engineGain).connect(this.masterGain),this._engineOsc1.start(t),this._engineOsc2.start(t),this._engineSub.start(t),this._retarderOsc=this.ctx.createOscillator(),this._retarderOsc.type="triangle",this._retarderOsc.frequency.value=240,this._retarderGain=this.ctx.createGain(),this._retarderGain.gain.value=0,this._retarderOsc.connect(this._retarderGain).connect(this.masterGain),this._retarderOsc.start(t),this._noiseBuffer){const a=this.ctx.createBufferSource();a.buffer=this._noiseBuffer,a.loop=!0,this._roadFilter=this.ctx.createBiquadFilter(),this._roadFilter.type="bandpass",this._roadFilter.frequency.value=260,this._roadFilter.Q.value=.8,this._roadGain=this.ctx.createGain(),this._roadGain.gain.value=0,a.connect(this._roadFilter).connect(this._roadGain).connect(this.masterGain),a.start(t);const o=this.ctx.createBufferSource();o.buffer=this._noiseBuffer,o.loop=!0;const l=this.ctx.createBiquadFilter();l.type="highpass",l.frequency.value=1400,this._rainGain=this.ctx.createGain(),this._rainGain.gain.value=0,o.connect(l).connect(this._rainGain).connect(this.masterGain),o.start(t)}this._hornOsc1=this.ctx.createOscillator(),this._hornOsc2=this.ctx.createOscillator(),this._hornOsc1.type="sawtooth",this._hornOsc2.type="sawtooth",this._hornOsc1.frequency.value=310,this._hornOsc2.frequency.value=388;const r=this.ctx.createBiquadFilter();r.type="lowpass",r.frequency.value=1200,this._hornGain=this.ctx.createGain(),this._hornGain.gain.value=0,this._hornOsc1.connect(r),this._hornOsc2.connect(r),r.connect(this._hornGain).connect(this.masterGain),this._hornOsc1.start(t),this._hornOsc2.start(t)}_playNoiseBurst(t,e,n,s,r="bandpass"){if(!this.ctx||!this._noiseBuffer||this.muted)return;const a=this.ctx.currentTime,o=this.ctx.createBufferSource();o.buffer=this._noiseBuffer;const l=this.ctx.createBiquadFilter();l.type=r,l.frequency.setValueAtTime(e,a),l.Q.value=n;const c=this.ctx.createGain();c.gain.setValueAtTime(.001,a),c.gain.linearRampToValueAtTime(s,a+.03),c.gain.exponentialRampToValueAtTime(.001,a+t),o.connect(l).connect(c).connect(this.masterGain),o.start(a),o.stop(a+t+.05)}_playTone(t,e,n="sine",s=.14,r=null,a=0){if(!this.ctx||this.muted)return;const o=this.ctx.currentTime+a,l=this.ctx.createOscillator();l.type=n,l.frequency.setValueAtTime(t,o),r!==null&&l.frequency.exponentialRampToValueAtTime(Math.max(20,r),o+e);const c=this.ctx.createGain();c.gain.setValueAtTime(.001,o),c.gain.linearRampToValueAtTime(s,o+.012),c.gain.exponentialRampToValueAtTime(.001,o+e),l.connect(c).connect(this.masterGain),l.start(o),l.stop(o+e+.03)}playStarter(){if(this.ctx){for(let t=0;t<6;t++)this._playTone(58+t*3,.14,"sawtooth",.12,42,t*.15);this._playNoiseBurst(.6,220,1.2,.08)}}playDoorAir(t=!0){this.ctx&&(this._playNoiseBurst(t?.55:.65,t?2400:1850,2.2,.16,"bandpass"),this._playTone(t?130:105,.12,"triangle",.06,70,t?.42:.52))}playBrakeHiss(){this.ctx&&this._playNoiseBurst(.32,3200,1.5,.12,"highpass")}playIndicatorTick(){this.ctx&&this._playTone(950,.025,"square",.045,520)}playWiper(){this.ctx&&this._playNoiseBurst(.22,650,2.5,.04,"bandpass")}playHorn(t){if(!this.ctx||!this._hornGain)return;const e=this.ctx.currentTime;this._hornGain.gain.cancelScheduledValues(e),this._hornGain.gain.setTargetAtTime(t&&!this.muted?.18:0,e,.02)}playStopBell(){this.ctx&&(this._playTone(880,.35,"sine",.16),this._playTone(1320,.45,"triangle",.08,null,.02))}playCoin(){this.ctx&&(this._playTone(2400,.09,"sine",.1),this._playTone(3600,.12,"sine",.06,null,.035))}playTicketPrint(){if(this.ctx)for(let t=0;t<4;t++)this._playNoiseBurst(.04,1600,1.5,.08),this._playTone(420+t%2*80,.04,"square",.03,null,t*.06)}playGong(){this.ctx&&(this._playTone(659.25,.45,"sine",.15),this._playTone(523.25,.65,"sine",.14,null,.28))}playBeep(){this.ctx&&this._playTone(1180,.06,"sine",.08)}playBump(){this.ctx&&(this._playTone(95,.16,"triangle",.22,38),this._playNoiseBurst(.14,180,.9,.14,"lowpass"))}playWarningAlarm(){this.ctx&&(this._playTone(760,.14,"square",.09),this._playTone(520,.14,"square",.09,null,.16))}speakAnnouncement(t,e="de-DE"){if(!(this.muted||!t))try{if(typeof window>"u"||!("speechSynthesis"in window))return;window.speechSynthesis.cancel();const n=new SpeechSynthesisUtterance(String(t));n.lang=e,n.rate=.96,n.volume=Math.min(1,this.volume*.75),window.speechSynthesis.speak(n)}catch{}}setMuted(t){this.muted=!!t,this.masterGain&&this.ctx&&this.masterGain.gain.setTargetAtTime(this.muted?0:this.volume,this.ctx.currentTime,.04)}setVolume(t){this.volume=Math.max(0,Math.min(1,Number(t)||0)),this.masterGain&&this.ctx&&!this.muted&&this.masterGain.gain.setTargetAtTime(this.volume,this.ctx.currentTime,.04)}update(t,e,n={}){if(!this.unlocked||!this.ctx||!e)return;const s=this.ctx.currentTime,r=Math.min(Math.max(t||.016,0),.1);if(e.engineRunning||e.starterCranking){const h=Math.max(200,e.rpm||550),u=24+h/2200*62,d=e.throttle||0;this._engineOsc1.frequency.setTargetAtTime(u,s,.05),this._engineOsc2.frequency.setTargetAtTime(u*1.98,s,.05),this._engineSub.frequency.setTargetAtTime(u*.5,s,.05),this._engineFilter.frequency.setTargetAtTime(140+h*.19+d*260,s,.06),this._engineGain.gain.setTargetAtTime(.16+d*.14,s,.06)}else this._engineGain.gain.setTargetAtTime(0,s,.08);const a=Math.abs(e.speedKmh||0),o=e.retarderLevel||0;if(a>6){const h=(o>0?.035*o:.008)*Math.min(1,a/35);this._retarderOsc.frequency.setTargetAtTime(220+a*14,s,.06),this._retarderGain.gain.setTargetAtTime(h,s,.06)}else this._retarderGain.gain.setTargetAtTime(0,s,.08);if(this._roadGain&&this._roadFilter){const h=(n.wetness||0)*.04,u=Math.min(.16,a/75*(.09+h));this._roadFilter.frequency.setTargetAtTime(220+a*8+(n.wetness||0)*350,s,.08),this._roadGain.gain.setTargetAtTime(u,s,.08)}if(this._rainGain){const h=n.weather||"clear",u=h==="storm"?.12:h==="rain"?.07:0;this._rainGain.gain.setTargetAtTime(u,s,.25)}const l=(e.brake||0)>.2;if(this._brakeWasPressed&&!l&&a<12&&this.playBrakeHiss(),this._brakeWasPressed=l,e.indicators!==0||e.hazardOn){this._blinkTimer+=r;const h=Math.floor(this._blinkTimer*2.8)%2===0;h!==this._prevBlinkOn&&(this._prevBlinkOn=h,this.playIndicatorTick())}else this._blinkTimer=0,this._prevBlinkOn=!1;if((e.wipersLevel||0)>0){const h=e.wipersLevel>=2?.65:1.35;this._wiperTimer+=r,this._wiperTimer>=h&&(this._wiperTimer=0,this.playWiper())}else this._wiperTimer=0;const c=e.doorOpenTargets||[];for(let h=0;h<c.length;h++)this._prevDoors[h]!==void 0&&c[h]!==this._prevDoors[h]&&this.playDoorAir(c[h]>this._prevDoors[h]),this._prevDoors[h]=c[h];e.lowAirWarn||e.jackknifeWarn||e.doorInterlockActive?(this._alarmTimer+=r,this._alarmTimer>=1.4&&(this._alarmTimer=0,this.playWarningAlarm())):this._alarmTimer=0}dispose(){this.playHorn(!1),this.ctx&&(this.ctx.close().catch(()=>{}),this.ctx=null),this.unlocked=!1}}const fu=["#c93f36","#335c85","#dad5c9","#3f6e4b","#7b5f43","#8c929c","#2b303a","#c9a23f","#6b2f3f"],pu=["#9ad0e6","#bfe0c8","#e8e2cc","#f0dca0","#b4c7dc"];class Fy{constructor(t,e){this.scene=t,this.worldBuilder=e,this.group=new Te,this.group.name="TrafficGroup",this.scene.add(this.group),this.vehicles=[],this.edges=[],this.mapId="spandau",this.year=1989,this.month=10,this.wallStanding=!0,this._wheelGeo=new $e(.3,.3,.22,10),this._wheelGeo.rotateZ(Math.PI/2),this._busWheelGeo=new $e(.48,.48,.28,12),this._busWheelGeo.rotateZ(Math.PI/2),this._wheelMat=new at({color:"#1b1d20",roughness:.9}),this._glassMat=new at({color:"#26394d",roughness:.2,metalness:.25}),this._headLightMat=new at({color:"#fff8d6",emissive:"#ffea99",emissiveIntensity:0}),this._tailLightMat=new at({color:"#7a1212",emissive:"#ef4444",emissiveIntensity:0})}_clear(){for(;this.group.children.length>0;)this.group.remove(this.group.children[0]);this.vehicles=[],this.edges=[]}_buildRoadGraph(t,e,n){const s=t.id==="spandau"&&so(e,n);this.wallStanding=s;const r=[];for(const a of t.roads){if(e<a.chronoMinYear||e>a.chronoMaxYear)continue;const o=a.points,l=a.lanes>=4?3.2:2.85;for(let c=0;c<o.length-1;c++){let h=[o[c][0],o[c][1]],u=[o[c+1][0],o[c+1][1]];if(s&&Math.abs(h[1])<20&&Math.abs(u[1])<20){if(Math.min(h[0],u[0])<-472&&Math.max(h[0],u[0])>-495)h[0]<u[0]?h[0]=-472:u[0]=-472;else if(h[0]<-472&&u[0]<-472)continue}const d=Math.hypot(u[0]-h[0],u[1]-h[1]);d<12||(r.push({a:h,b:u,len:d,laneOff:l,roadId:a.id}),a.oneWay||r.push({a:[u[0],u[1]],b:[h[0],h[1]],len:d,laneOff:l,roadId:a.id}))}}for(let a=0;a<r.length;a++){const o=r[a],l=(o.b[0]-o.a[0])/o.len,c=(o.b[1]-o.a[1])/o.len;o.dx=l,o.dz=c,o.next=[],o.reverse=-1;for(let h=0;h<r.length;h++){if(a===h)continue;const u=r[h];if(Math.hypot(u.a[0]-o.b[0],u.a[1]-o.b[1])<10){const f=(u.b[0]-u.a[0])/u.len,g=(u.b[1]-u.a[1])/u.len;l*f+c*g<-.92?o.reverse=h:o.next.push(h)}}}this.edges=r}_createCarMesh(t,e){const n=new Te,s=new at({color:e,roughness:.42,metalness:.16}),r=[];let a=4.2,o=1.72;if(t==="trabant"){a=3.55,o=1.5;const c=new nt(new wt(o,.64,a),s);c.position.y=.56,c.castShadow=!0;const h=new nt(new wt(o*.88,.56,a*.58),this._glassMat);h.position.set(0,1.12,-.1);const u=new nt(new wt(o*.89,.08,a*.6),s);u.position.set(0,1.42,-.1),n.add(c,h,u)}else if(t==="van"){a=5.1,o=1.98;const c=new nt(new wt(o,1.95,a),s);c.position.set(0,1.32,0),c.castShadow=!0;const h=new nt(new wt(o*.88,.72,.12),this._glassMat);h.position.set(0,1.62,a*.5-.04),n.add(c,h)}else if(t==="aiBus"||t==="aiBusDD"){const c=t==="aiBusDD";a=c?11.2:11.6,o=2.48;const h=c?3.85:2.85,u=new nt(new wt(o,h,a),s);u.position.set(0,h*.5+.34,0),u.castShadow=!0,n.add(u);const d=new nt(new wt(o+.04,1.05,a-.5),this._glassMat);if(d.position.set(0,1.95,0),n.add(d),c){const _=new nt(new wt(o+.04,.92,a-.6),this._glassMat);_.position.set(0,3.35,0),n.add(_)}const f=new ti({color:"#f5b025"}),g=new nt(new wt(1.5,.34,.08),f);g.position.set(0,c?2.65:2.75,a*.5+.04),n.add(g);for(const[_,m]of[[-1.18,3.2],[1.18,3.2],[-1.18,-2.5],[1.18,-2.5]]){const p=new nt(this._busWheelGeo,this._wheelMat);p.position.set(_,.48,m),n.add(p),r.push(p)}for(const _ of[-.88,.88]){const m=new nt(new wt(.32,.2,.08),this._headLightMat);m.position.set(_,.82,a*.5+.02);const p=new nt(new wt(.32,.22,.08),this._tailLightMat);p.position.set(_,.95,-a*.5-.02),n.add(m,p)}return{root:n,wheels:r,len:a,width:o}}else{const c=new nt(new wt(o,.68,a),s);c.position.y=.58,c.castShadow=!0;const h=new nt(new wt(o*.86,.58,a*.52),this._glassMat);h.position.set(0,1.15,-.18);const u=new nt(new wt(o*.86,.08,a*.52),s);u.position.set(0,1.46,-.18),n.add(c,h,u)}const l=this._wheelGeo;for(const[c,h]of[[-o*.47,a*.3],[o*.47,a*.3],[-o*.47,-a*.3],[o*.47,-a*.3]]){const u=new nt(l,this._wheelMat);u.position.set(c,.3,h),n.add(u),r.push(u)}for(const c of[-o*.33,o*.33]){const h=new nt(new wt(.24,.14,.08),this._headLightMat);h.position.set(c,.62,a*.5+.01);const u=new nt(new wt(.24,.14,.08),this._tailLightMat);u.position.set(c,.64,-a*.5-.01),n.add(h,u)}return{root:n,wheels:r,len:a,width:o}}init({mapId:t="spandau",year:e=1989,month:n=10,maxCars:s=18,maxAiBuses:r=3}={}){this._clear(),this.mapId=t,this.year=e,this.month=n;const a=Jn(t);if(this._buildRoadGraph(a,e,n),this.edges.length===0)return;const o=Ac(e,n),l=t!=="spandau"?0:o==="mauerfall"?.45:o==="unified"?.22:.04;for(let h=0;h<s;h++){const u=Math.random(),d=u<l?"trabant":u<l+.16?"van":"sedan",f=d==="trabant"?pu[Math.floor(Math.random()*pu.length)]:fu[Math.floor(Math.random()*fu.length)];this._spawnVehicle(d,f,h,s+r,!1)}const c=e>=1994?"#f2c200":"#d8b44e";for(let h=0;h<r;h++){const u=h%2===0?"aiBusDD":"aiBus";this._spawnVehicle(u,c,s+h,s+r,!0)}}_spawnVehicle(t,e,n,s,r){const a=Math.floor(n/Math.max(1,s)*this.edges.length)%this.edges.length,o=this.edges[a],l=.2+Math.random()*.6,c=this._createCarMesh(t,e),h=-o.dz,u=o.dx,d=o.a[0]+(o.b[0]-o.a[0])*l+h*o.laneOff,f=o.a[1]+(o.b[1]-o.a[1])*l+u*o.laneOff,g=Math.atan2(o.dx,o.dz);c.root.position.set(d,0,f),c.root.rotation.y=g,this.group.add(c.root),this.vehicles.push({type:t,isBus:r,root:c.root,wheels:c.wheels,len:c.len,width:c.width,edgeIndex:a,progress:l*o.len,x:d,z:f,yaw:g,cruiseSpeed:r?9.5+Math.random()*2:t==="trabant"?8.8+Math.random()*2.5:10.5+Math.random()*3.8,speed:7})}update(t,e=null,n=!1,s=0){const r=Math.min(Math.max(t||0,0),.05);this._headLightMat.emissiveIntensity=n?2.4:0,this._tailLightMat.emissiveIntensity=n?1.8:.35;const a=this.worldBuilder?this.worldBuilder.getTrafficLights():[];for(let o=0;o<this.vehicles.length;o++){const l=this.vehicles[o],c=this.edges[l.edgeIndex];if(!c)continue;let h=l.cruiseSpeed;for(const y of a){const x=y.x-l.x,w=y.z-l.z,A=x*c.dx+w*c.dz,E=Math.abs(-x*c.dz+w*c.dx);if(A>10.5&&A<23&&E<7){const P=this.worldBuilder.getTrafficLightState(y.id,c.dx,c.dz);if(P==="red"||P==="amber"){h=0;break}}}if(e&&Number.isFinite(e.x)){const y=e.x-l.x,x=e.z-l.z,w=y*c.dx+x*c.dz,A=Math.abs(-y*c.dz+x*c.dx),E=l.len*.5+8.5;w>0&&w<E+12&&A<3.6&&(w<E+1.5?h=0:h=Math.min(h,4))}for(let y=0;y<this.vehicles.length;y++){if(o===y)continue;const x=this.vehicles[y],w=x.x-l.x,A=x.z-l.z,E=w*c.dx+A*c.dz;if(E<=0||E>22)continue;if(Math.abs(-w*c.dz+A*c.dx)<2.8){const b=(l.len+x.len)*.5+4.2;if(E<b){h=0;break}else h=Math.min(h,x.speed*.85)}}const u=h>l.speed?4.5:8.5;if(l.speed<h?l.speed=Math.min(h,l.speed+u*r):l.speed=Math.max(h,l.speed-u*r),l.progress+=l.speed*r,l.progress>=c.len){const y=l.progress-c.len;c.next.length>0?l.edgeIndex=c.next[Math.floor(Math.random()*c.next.length)]:c.reverse>=0?l.edgeIndex=c.reverse:l.edgeIndex=Math.floor(Math.random()*this.edges.length),l.progress=Math.min(y,1)}const d=this.edges[l.edgeIndex],f=Math.max(0,Math.min(1,l.progress/d.len)),g=-d.dz,_=d.dx;l.x=d.a[0]+(d.b[0]-d.a[0])*f+g*d.laneOff,l.z=d.a[1]+(d.b[1]-d.a[1])*f+_*d.laneOff;let p=Math.atan2(d.dx,d.dz)-l.yaw;for(;p>Math.PI;)p-=Math.PI*2;for(;p<-Math.PI;)p+=Math.PI*2;l.yaw+=p*Math.min(1,r*6.5),l.root.position.set(l.x,0,l.z),l.root.rotation.y=l.yaw;const v=l.speed*r/(l.isBus?.48:.3);for(const y of l.wheels)y.rotation.x+=v}}checkCollisionWithPlayer(t,e){if(!t||!Number.isFinite(t.x)||!Number.isFinite(t.z))return{hit:!1,impulseX:0,impulseZ:0,speedDiff:0};const n=Math.sin(t.yaw||0),s=Math.cos(t.yaw||0),r=(e?e.width:2.5)*.55,a=[];if(e&&e.articulated)if(a.push([t.x+n*3.6,t.z+s*3.6]),a.push([t.x,t.z]),Number.isFinite(t.trailerX)&&Number.isFinite(t.trailerZ)){const o=Number.isFinite(t.trailerYaw)?t.trailerYaw:t.yaw||0;a.push([t.trailerX,t.trailerZ]),a.push([t.trailerX-Math.sin(o)*2.2,t.trailerZ-Math.cos(o)*2.2])}else{const o=(t.yaw||0)-(t.articulationAngleRad||0);a.push([t.x-n*3.5,t.z-s*3.5]),a.push([t.x-n*4.4-Math.sin(o)*3,t.z-s*4.4-Math.cos(o)*3])}else a.push([t.x+n*3.2,t.z+s*3.2]),a.push([t.x,t.z]),a.push([t.x-n*3.2,t.z-s*3.2]);for(const o of this.vehicles){const l=Math.max(o.width*.55,o.len*.34),c=r+l;for(const[h,u]of a){const d=h-o.x,f=u-o.z,g=Math.hypot(d,f);if(g<c&&g>1e-4){const _=d/g,m=f/g,p=Math.abs((t.speedMs||0)-o.speed*.5);return{hit:!0,impulseX:_*1.4,impulseZ:m*1.4,speedDiff:p}}}}return{hit:!1,impulseX:0,impulseZ:0,speedDiff:0}}dispose(){this._clear(),this._wheelGeo.dispose(),this._busWheelGeo.dispose(),this._wheelMat.dispose(),this._glassMat.dispose(),this._headLightMat.dispose(),this._tailLightMat.dispose(),this.scene.remove(this.group)}}const zy={idle:5,linie:5,route:2,ziel:3};function mu(i){const t=String(i??"").replace(/\s+/g," ");return t.length>=16?t.slice(0,16):t.padEnd(16," ")}class Gy{constructor(){this.mapId="spandau",this.year=1989,this.month=10,this.onDisplayChange=null,this.onAnnouncement=null,this.powered=!0,this.buffer="",this.mode="idle",this.linieKurs="",this.routeCode="",this.zielCode="",this.lineText="",this.destName="",this.destSubtitle="",this.stops=[],this.currentStopIndex=0,this.activeRoute=null,this.displayDirty=!1,this.lastGongText="",this.statusMessage="",this.statusTimer=null}configure({mapId:t="spandau",year:e=1989,month:n=10,routeId:s=null,onDisplayChange:r=null,onAnnouncement:a=null}={}){if(this.mapId=t,this.year=e,this.month=n,this.onDisplayChange=typeof r=="function"?r:null,this.onAnnouncement=typeof a=="function"?a:null,this.powered=!0,this.buffer="",this.mode="idle",this.linieKurs="",this.routeCode="",this.zielCode="",this.lineText="",this.destName="BETRIEBSFAHRT",this.destSubtitle="",this.stops=[],this.currentStopIndex=0,this.activeRoute=null,this.displayDirty=!0,this.lastGongText="",this.statusMessage="",s){const o=Gn(this.mapId,s,this.year,this.month);o&&(this.activeRoute=o,this.stops=o.stops||[])}this._emitDisplay()}setPowered(t){this.powered=!!t,this.powered||(this.mode="idle",this.buffer=""),this._emitDisplay()}pressKey(t){if(!this.powered)return this.getState();const e=String(t??"").toUpperCase().trim();if(/^[0-9]$/.test(e)){const n=zy[this.mode]||5;return this.buffer.length<n&&(this.buffer+=e),this.statusMessage="",this.getState()}switch(e){case"LINIE":this.mode="linie",this.buffer="",this.statusMessage="";break;case"ROUTE":this.mode="route",this.buffer="",this.statusMessage="";break;case"ZIEL":this.mode="ziel",this.buffer="",this.statusMessage="";break;case"CLR":this.buffer.length>0?this.buffer="":this.mode="idle",this.statusMessage="";break;case"ENTER":this._commitBuffer();break;case"NEXT":this.advanceStop();break;case"PREV":this.prevStop();break;case"ANSA":this._triggerStopAnnouncement();break}return this.getState()}_commitBuffer(){if(this.mode==="linie"){if(!this.buffer){this.mode="idle";return}this.buffer.length<=3?this.linieKurs=`${this.buffer.padStart(3,"0")}01`:this.linieKurs=this.buffer.padStart(5,"0").slice(-5),this.buffer="",this.mode="idle",this.displayDirty=!0;const t=nu(this.mapId,this.linieKurs,this.routeCode||"01",this.year,this.month);t?(this.lineText=t.line,this.routeCode?this._applyResolvedRoute(t,!0):(this.statusMessage="ROUTE EINGEBEN",this._emitDisplay())):(this.lineText=this.linieKurs.slice(0,3).replace(/^0+/,"")||"0",this.statusMessage="UNBEK. LINIE",this._emitDisplay());return}if(this.mode==="route"){if(!this.buffer){this.mode="idle";return}this.routeCode=this.buffer.padStart(2,"0").slice(-2),this.buffer="",this.mode="idle";const t=nu(this.mapId,this.linieKurs,this.routeCode,this.year,this.month);t?this._applyResolvedRoute(t,!0):this.statusMessage="FALSCHE ROUTE";return}if(this.mode==="ziel"){if(!this.buffer){this.mode="idle";return}const t=this.buffer.padStart(3,"0").slice(-3);this.zielCode=t,this.buffer="",this.mode="idle";const n=Jn(this.mapId).routes.find(s=>String(s.zielCode).padStart(3,"0")===t);if(n){const s=Gn(this.mapId,n.id,this.year,this.month);this.destName=s.destName,this.destSubtitle=s.destSubtitle||"",this.lineText||(this.lineText=s.line),this.displayDirty=!1,this._emitDisplay(),this._emitAnnouncement(`Ziel eingestellt: ${this.destName}`)}else t==="000"?(this.destName="BETRIEBSFAHRT",this.destSubtitle="",this.lineText="",this.displayDirty=!1,this._emitDisplay()):this.statusMessage="FALSCHES ZIEL";return}this.displayDirty&&(this.displayDirty=!1,this._emitDisplay())}autoProgram(t){this.powered||(this.powered=!0);const e=Jn(this.mapId),n=t||this.activeRoute?.id||e.routes[0]?.id,s=Gn(this.mapId,n,this.year,this.month);return s?(this.mode="idle",this.buffer="",this.statusMessage="",this._applyResolvedRoute(s,!0),this.getState()):this.getState()}_applyResolvedRoute(t,e=!1){this.activeRoute=t,this.linieKurs=t.ibisCode||`${String(t.line).padStart(3,"0")}01`,this.routeCode=String(t.routeCode||"01").padStart(2,"0"),this.zielCode=String(t.zielCode||"001").padStart(3,"0"),this.lineText=String(t.line||""),this.destName=t.destName||"",this.destSubtitle=t.destSubtitle||"",this.stops=Array.isArray(t.stops)?t.stops:[],this.currentStopIndex=0,this.displayDirty=!1,this.statusMessage="",this._emitDisplay(),e&&this._triggerStopAnnouncement()}advanceStop(){return this.stops.length?(this.currentStopIndex<this.stops.length-1?(this.currentStopIndex+=1,this._emitDisplay(),this._triggerStopAnnouncement()):this._triggerStopAnnouncement(),this.getState()):this.getState()}prevStop(){return this.stops.length?(this.currentStopIndex>0&&(this.currentStopIndex-=1,this._emitDisplay(),this._triggerStopAnnouncement()),this.getState()):this.getState()}setStopIndex(t){if(!this.stops.length)return;const e=Math.max(0,Math.min(this.stops.length-1,Math.floor(t)));e!==this.currentStopIndex&&(this.currentStopIndex=e,this._emitDisplay())}_triggerStopAnnouncement(){const t=this.stops[this.currentStopIndex];if(!t){this.lastGongText=this.destName?`Ziel: ${this.destName}`:"Gong",this._emitAnnouncement(this.lastGongText);return}const n=this.currentStopIndex===this.stops.length-1?`Nächster Halt: ${t.name}. Endstelle, bitte alle aussteigen.`:`Nächster Halt: ${t.name}`;this.lastGongText=n,this._emitAnnouncement(n)}_emitDisplay(){if(!this.onDisplayChange)return;const t=this.stops[this.currentStopIndex];try{this.onDisplayChange({line:this.powered&&this.lineText||"",destName:this.powered&&this.destName||"",destSubtitle:this.powered&&this.destSubtitle||"",nextStop:this.powered&&(t?.name||this.destName)||"",routeCode:this.routeCode,zielCode:this.zielCode})}catch(e){console.warn("IBISSystem onDisplayChange error:",e)}}_emitAnnouncement(t){if(!(!this.onAnnouncement||!t))try{this.onAnnouncement(t)}catch(e){console.warn("IBISSystem onAnnouncement error:",e)}}getState(){const t=this.stops[this.currentStopIndex]||null,e=t?.name||"",n=this.stops[this.stops.length-1]?.name||this.destName||"";let s="",r="";if(!this.powered)s="",r="";else if(this.mode==="linie")s="LINIE/KURS:",r=`> ${this.buffer}_`;else if(this.mode==="route")s="ROUTE:",r=`> ${this.buffer}_`;else if(this.mode==="ziel")s="ZIEL:",r=`> ${this.buffer}_`;else{const a=this.linieKurs||"-----",o=this.routeCode||"--",l=this.lineText||"";s=`L:${a} R:${o} ${l}`.trim(),this.statusMessage?r=this.statusMessage:t?r=`${String(this.currentStopIndex+1).padStart(2,"0")} ${t.name}`:this.destName?r=this.destName:r="BEREIT"}return{powered:this.powered,buffer:this.buffer,mode:this.mode,linieKurs:this.linieKurs,routeCode:this.routeCode,zielCode:this.zielCode,lineText:this.lineText,destName:this.destName,destSubtitle:this.destSubtitle,stops:this.stops,currentStopIndex:this.currentStopIndex,activeRoute:this.activeRoute,displayDirty:this.displayDirty,lastGongText:this.lastGongText,nextStopName:e,terminusName:n,screenLine1:mu(s),screenLine2:mu(r)}}}let Hy=1;class Vy{constructor({autoMode:t=!1,onEvent:e=null}={}){this.autoMode=!!t,this.onEvent=typeof e=="function"?e:null,this.queue=[],this.selectedTicketId=null,this.givenCoinsPf=0,this.coinCounts={},this.autoTimer=0,this.lastResult=null,this.stats={issuedCount:0,correctCount:0,errorCount:0,revenuePf:0}}setAutoMode(t){this.autoMode=!!t,this.autoTimer=0}enqueueCustomer(t="Fahrgast"){const e=gy(),n={id:Hy++,passengerName:t,ticketId:e.ticketId,ticket:e.ticket,paidPf:e.paidPf,changeDuePf:e.changeDuePf,createdAt:Date.now()};return this.queue.push(n),this.queue.length===1&&(this.autoTimer=0,this.selectedTicketId=null,this.clearCoins()),this._emit("customerEnqueued",{customer:n,queueLength:this.queue.length}),n}selectTicket(t){const e=iu(t);return e?(this.selectedTicketId=e.id,this._emit("ticketSelected",{ticket:e}),e):null}addCoin(t){const e=Math.round(Number(t)||0);return e<=0?this.givenCoinsPf:(this.givenCoinsPf+=e,this.coinCounts[e]=(this.coinCounts[e]||0)+1,this._emit("coinAdded",{valuePf:e,givenCoinsPf:this.givenCoinsPf}),this.givenCoinsPf)}removeCoin(t){const e=Math.round(Number(t)||0);if(e<=0)return this.givenCoinsPf;const n=this.coinCounts[e]||0;return n>0&&(this.coinCounts[e]=n-1,this.coinCounts[e]===0&&delete this.coinCounts[e],this.givenCoinsPf=Math.max(0,this.givenCoinsPf-e),this._emit("coinRemoved",{valuePf:e,givenCoinsPf:this.givenCoinsPf})),this.givenCoinsPf}clearCoins(){this.givenCoinsPf=0,this.coinCounts={},this._emit("coinsCleared",{givenCoinsPf:0})}issueTicket(){const t=this.getCurrentCustomer();if(!t)return{ok:!1,messageKey:"noCustomer",penalty:0,changeDiffPf:0};const n=this.selectedTicketId===t.ticketId,s=this.givenCoinsPf-t.changeDuePf,r=s===0;this.stats.issuedCount+=1;let a;if(n&&r)this.stats.correctCount+=1,this.stats.revenuePf+=t.ticket.pricePf,a={ok:!0,messageKey:"ticketOk",penalty:0,changeDiffPf:0,revenuePf:t.ticket.pricePf,customer:t};else if(!n)this.stats.errorCount+=1,this.stats.revenuePf+=Math.max(0,t.ticket.pricePf-Math.max(0,s)),a={ok:!1,messageKey:"wrongTicket",penalty:r?10:15,changeDiffPf:s,revenuePf:t.ticket.pricePf,customer:t};else{this.stats.errorCount+=1;const o=Math.max(0,s);this.stats.revenuePf+=Math.max(0,t.ticket.pricePf-o),a={ok:!1,messageKey:"wrongChange",penalty:8,changeDiffPf:s,revenuePf:t.ticket.pricePf,customer:t}}return this.queue.shift(),this.selectedTicketId=null,this.givenCoinsPf=0,this.coinCounts={},this.autoTimer=0,this.lastResult=a,this._emit("ticketIssued",a),a}autoServe(t){if(!this.autoMode)return null;const e=this.getCurrentCustomer();if(!e)return this.autoTimer=0,null;if(typeof t=="number"&&t>0&&(this.autoTimer+=t,this.autoTimer<1.1))return null;this.selectedTicketId=e.ticketId,this.givenCoinsPf=e.changeDuePf,this.coinCounts={};let n=e.changeDuePf;for(const s of[500,200,100,50,10,5]){const r=Math.floor(n/s);r>0&&(this.coinCounts[s]=r,n-=r*s)}return this.issueTicket()}getCurrentCustomer(){return this.queue[0]||null}getSelectedTicket(){return this.selectedTicketId?iu(this.selectedTicketId):null}getGivenCoinsPf(){return this.givenCoinsPf}getCoinCounts(){return{...this.coinCounts}}getQueueLength(){return this.queue.length}getStats(){const{issuedCount:t,correctCount:e,errorCount:n,revenuePf:s}=this.stats,r=t>0?Math.round(e/t*100):100;return{issuedCount:t,correctCount:e,errorCount:n,revenuePf:s,revenueDM:Math.round(s)/100,revenueFormatted:Hs(s),queueLength:this.queue.length,accuracyPct:r}}reset(){this.queue=[],this.selectedTicketId=null,this.givenCoinsPf=0,this.coinCounts={},this.autoTimer=0,this.lastResult=null,this.stats={issuedCount:0,correctCount:0,errorCount:0,revenuePf:0},this._emit("reset",{})}_emit(t,e){if(this.onEvent)try{this.onEvent(t,e)}catch(n){console.warn("TicketSystem onEvent error:",n)}}}const wd="omsi2_career_v1",gu=18,Wy=2.8;function _u(){try{if(typeof localStorage>"u")return[];const i=localStorage.getItem(wd);if(!i)return[];const t=JSON.parse(i);return Array.isArray(t)?t:[]}catch{return[]}}function Xy(i){try{if(typeof localStorage>"u")return;const t=i.slice(0,50);localStorage.setItem(wd,JSON.stringify(t))}catch{}}function qy(i){return i>=95?"A+":i>=88?"A":i>=76?"B":i>=62?"C":i>=48?"D":"F"}class $y{constructor(){this.mapId="spandau",this.routeId="line5_out",this.year=1989,this.month=10,this.line="",this.destName="",this.startClockSec=8*3600,this.clockSec=this.startClockSec,this.elapsedSec=0,this.stops=[],this.currentStopIndex=0,this.stopsServed=0,this.delaySec=0,this.maxDelaySec=0,this.delaySamples=[],this.comfortEvents={harshBrake:0,sharpTurn:0,curb:0,collision:0,complaint:0},this.comfortPenalty=0,this.redLights=0,this.ticketsIssued=0,this.ticketErrors=0,this.revenuePf=0,this.shiftFinished=!1,this.shiftSaved=!1,this.cachedAuswertung=null,this.onStopServed=null}configure({mapId:t="spandau",routeId:e=null,year:n=1989,month:s=10,startClockSec:r=8*3600,onStopServed:a=null}={}){this.mapId=t,this.year=n,this.month=s,this.startClockSec=Number.isFinite(r)?r:8*3600,this.onStopServed=typeof a=="function"?a:null;const o=Gn(t,e,n,s);this.routeId=o.id,this.line=o.line,this.destName=o.destName,this.stops=(o.stops||[]).map((l,c)=>({...l,index:c,scheduledSec:this.startClockSec+(l.offsetSec||0),arrived:!1,served:!1,actualArrivalSec:null,delaySec:0,distanceM:0})),this.reset()}reset(){this.clockSec=this.startClockSec,this.elapsedSec=0,this.currentStopIndex=0,this.stopsServed=0,this.delaySec=0,this.maxDelaySec=0,this.delaySamples=[];for(const t of this.stops)t.arrived=!1,t.served=!1,t.actualArrivalSec=null,t.delaySec=0,t.distanceM=0;this.comfortEvents={harshBrake:0,sharpTurn:0,curb:0,collision:0,complaint:0},this.comfortPenalty=0,this.redLights=0,this.ticketsIssued=0,this.ticketErrors=0,this.revenuePf=0,this.shiftFinished=!1,this.shiftSaved=!1,this.cachedAuswertung=null}update(t,e,n=!1,s=0){const r=Math.min(Math.max(Number(t)||0,0),.1);if(this.shiftFinished)return this.getNextStop();this.elapsedSec+=r,this.clockSec=this.startClockSec+this.elapsedSec;const a=this.stops[this.currentStopIndex];if(!a||!e)return a||null;const o=e.x-a.x,l=e.z-a.z,c=Math.hypot(o,l);if(a.distanceM=c,this.currentStopIndex===0||c<=gu)this.delaySec=Math.round(this.clockSec-a.scheduledSec);else{const h=this.stops[this.currentStopIndex-1],u=Math.max(10,Math.hypot(a.x-h.x,a.z-h.z)),d=Math.max(0,Math.min(1,1-c/u)),f=h.scheduledSec+(a.scheduledSec-h.scheduledSec)*d;this.delaySec=Math.round(this.clockSec-f)}return c<=gu&&(a.arrived=!0,Math.abs(s)<=Wy&&n&&!a.served&&this._markStopServed(a)),this.getNextStop()}_markStopServed(t){t.served=!0,t.actualArrivalSec=this.clockSec,t.delaySec=Math.round(this.clockSec-t.scheduledSec),this.delaySec=t.delaySec,this.stopsServed+=1;const e=Math.abs(t.delaySec);if(e>this.maxDelaySec&&(this.maxDelaySec=e),this.delaySamples.push(t.delaySec),this.onStopServed)try{this.onStopServed(t,this.currentStopIndex)}catch(n){console.warn("TimetableSystem onStopServed error:",n)}this.currentStopIndex<this.stops.length-1?this.currentStopIndex+=1:this.finishShift()}recordComfortEvent(t,e=1){const n=Math.max(.1,Number(e)||1);switch(t){case"harshBrake":this.comfortEvents.harshBrake+=1,this.comfortPenalty+=4*n;break;case"sharpTurn":this.comfortEvents.sharpTurn+=1,this.comfortPenalty+=3.5*n;break;case"curb":this.comfortEvents.curb+=1,this.comfortPenalty+=5*n;break;case"collision":this.comfortEvents.collision+=1,this.comfortPenalty+=12*n;break;case"complaint":this.comfortEvents.complaint+=1,this.comfortPenalty+=3*n;break;default:this.comfortPenalty+=2*n;break}}recordRedLightViolation(){this.redLights+=1}recordTicketResult(t,e=0){this.ticketsIssued+=1,t||(this.ticketErrors+=1),Number.isFinite(e)&&e>0&&(this.revenuePf+=Math.round(e))}setRevenueDM(t){const e=Number(t);Number.isFinite(e)&&e>=0&&(this.revenuePf=Math.round(e*100))}finishShift(){this.shiftFinished=!0;const t=this.getAuswertung();if(this.cachedAuswertung=t,!this.shiftSaved){this.shiftSaved=!0;const e=_u();e.unshift({id:`${Date.now()}-${Math.random().toString(36).slice(2,6)}`,ts:Date.now(),mapId:this.mapId,routeId:this.routeId,line:this.line,destName:this.destName,year:this.year,month:this.month,...t}),Xy(e)}return t}getAuswertung(){const t=this.stops.length;let e=100;if(this.delaySamples.length>0){let l=0;for(const c of this.delaySamples)c>=-30&&c<=90?l+=100:c<-30?l+=Math.max(0,100-Math.abs(c+30)*.65):l+=Math.max(0,100-(c-90)*.5);e=Math.round(l/this.delaySamples.length)}else t>0&&this.stopsServed===0&&(e=50);if(t>0){const l=Math.min(1,this.stopsServed/t);e=Math.round(e*(.45+.55*l))}const n=Math.max(0,Math.min(100,Math.round(100-this.comfortPenalty))),s=this.ticketsIssued>0?Math.max(0,Math.min(100,Math.round((this.ticketsIssued-this.ticketErrors)/this.ticketsIssued*100))):100,r=this.redLights*18+this.comfortEvents.collision*15+this.comfortEvents.curb*2,a=Math.max(0,Math.min(100,Math.round(100-r))),o=Math.max(0,Math.min(100,Math.round(e*.35+n*.25+s*.15+a*.25)));return{punctualityPct:e,comfortPct:n,ticketingPct:s,safetyPct:a,totalScore:o,grade:qy(o),stopsServed:this.stopsServed,totalStops:t,maxDelaySec:this.maxDelaySec,harshBrakes:this.comfortEvents.harshBrake,redLights:this.redLights,ticketErrors:this.ticketErrors,ticketsIssued:this.ticketsIssued,collisions:this.comfortEvents.collision,revenueDM:Math.round(this.revenuePf)/100,elapsedSec:Math.round(this.elapsedSec)}}getCareerStats(){const t=_u(),e=t.length,n=t.reduce((o,l)=>Math.max(o,l.totalScore||0),0),s=e>0?Math.round(t.reduce((o,l)=>o+(l.totalScore||0),0)/e):0,r=t.reduce((o,l)=>o+(l.stopsServed||0),0),a=Math.round(t.reduce((o,l)=>o+(l.revenueDM||0),0)*100)/100;return{shifts:t,totalShifts:e,bestScore:n,averageScore:s,totalStopsServed:r,totalRevenueDM:a}}getNextStop(){return this.stops[this.currentStopIndex]||null}getStopsList(){return this.stops}getDelaySec(){return this.delaySec}getDelayStatus(){return this.delaySec<-30?"early":this.delaySec>90?"late":"onTime"}getClockSec(){return this.clockSec}getShiftFinished(){return this.shiftFinished}}const vu={winter:-4,autumn:9,spring:14,summer:25},yu={clear:1.5,overcast:-1,rain:-3,storm:-4,fog:-2,snow:-5};function Gs(i,t,e){return Math.max(t,Math.min(e,i))}class Yy{constructor(){this.ambientTempC=14,this.cabinTempC=17,this.targetTempC=21,this.fogLevel=0,this.frostLevel=0,this.wiperWetness=0,this.passengerComfortMsg=null,this.comfortMood="neutral",this._comfortCooldown=0}reset(t={}){const e=t.season||"spring",n=t.weather||"clear",s=vu[e]??14,r=yu[n]??0;this.ambientTempC=s+r,this.cabinTempC=Gs(this.ambientTempC+6,8,26),this.fogLevel=n==="rain"||n==="storm"?.12:0,this.frostLevel=this.ambientTempC<=-1?.15:0,this.wiperWetness=n==="rain"?.3:n==="storm"?.55:n==="snow"?.2:0,this.passengerComfortMsg=null,this.comfortMood="neutral",this._comfortCooldown=0}update(t,e={},n={}){const s=Math.min(Math.max(Number(t)||0,0),.1);if(s<=0)return this.getState();const r=n.season||"autumn",a=n.weather||"clear",o=Number.isFinite(n.hour)?n.hour:12,l=Math.sin((o-8)/24*Math.PI*2)*3,c=vu[r]??12,h=yu[a]??0,u=Number.isFinite(n.ambientTempC)?n.ambientTempC:c+h+l;this.ambientTempC+=(u-this.ambientTempC)*Math.min(1,s*.4);let d=0;if(Array.isArray(e.doorStates)&&e.doorStates.length>0){const E=e.doorStates.reduce((P,b)=>P+(b>.08?b:0),0);d=Gs(E/Math.min(2,e.doorStates.length),0,1)}else e.doorOpenAny&&(d=.6);const f=e.engineRunning!==!1,g=!!e.heaterOn&&f,_=!!e.defrosterOn&&f,m=Number(e.wipersLevel)||0;let p=0;g?p+=(this.targetTempC-this.cabinTempC)*.085:f&&(p+=(16-this.cabinTempC)*.004);const v=.012+d*.16;p+=(this.ambientTempC-this.cabinTempC)*v,this.cabinTempC=Gs(this.cabinTempC+p*s,-10,42);const y=a==="rain"||a==="storm"||a==="fog"||a==="snow";let x=0;y&&(x+=a==="storm"?.022:.013),this.ambientTempC<11&&(x+=(11-this.ambientTempC)*.0014),d>.1&&(this.ambientTempC<14||y)&&(x+=d*.028),_?x-=g?.13:.075:g?x-=.028:!y&&this.ambientTempC>=15&&(x-=.015),this.fogLevel=Gs(this.fogLevel+x*s,0,1);let w=0;this.ambientTempC<=0&&!_?w+=Math.abs(this.ambientTempC)*.004+(a==="snow"?.012:.002):_?w-=g?.1:.04:this.ambientTempC>2&&(w-=.02),this.frostLevel=Gs(this.frostLevel+w*s,0,1);let A=0;return a==="rain"?A+=.14:a==="storm"?A+=.25:a==="snow"?A+=.08:a==="fog"?A+=.02:A-=.05,m===1?A-=.22:m>=2&&(A-=.42),this.wiperWetness=Gs(this.wiperWetness+A*s,0,1),this._comfortCooldown>0&&(this._comfortCooldown-=s),this.cabinTempC<10?(this.passengerComfortMsg="So kalt hier! (Heizung / H)",this.comfortMood="angry"):this.cabinTempC>30?(this.passengerComfortMsg="Puh, so heiß hier!",this.comfortMood="angry"):(this.passengerComfortMsg=null,this.comfortMood="neutral"),this.getState()}getState(){return{ambientTempC:Math.round(this.ambientTempC*10)/10,cabinTempC:Math.round(this.cabinTempC*10)/10,targetTempC:this.targetTempC,fogLevel:Math.round(this.fogLevel*1e3)/1e3,frostLevel:Math.round(this.frostLevel*1e3)/1e3,wiperWetness:Math.round(this.wiperWetness*1e3)/1e3,passengerComfortMsg:this.passengerComfortMsg,comfortMood:this.comfortMood}}}const Ky=[2902638,8139823,4939581,10189378,5194586,3882822,11704952,2975844,9129528,6384760,10240087,5663292],Zy=[2237998,3686738,4932152,1974824,5527903],Jy=[15780261,14856585,13210219,16111290,11039826],jy=[2826265,5191202,9069622,1512466,7236197,7157284],Qy=["Klaus","Sabine","Mehmet","Ayşe","Dieter","Monika","Can","Elif","Wolfgang","Petra","Hans","Zeynep","Uwe","Katrin","Emre","Brigitte","Thomas","Selin"],tx=[{text:"Guten Tag!",mood:"neutral"},{text:"Hallo!",mood:"neutral"},{text:"Merhaba, iyi sürüşler!",mood:"happy"},{text:"Günaydın!",mood:"happy"},{text:"Moin!",mood:"neutral"}],ex={kurz:["Kurzstrecke, bitte.","Kısa mesafe lütfen."],normal:["Einmal Normaltarif, bitte.","Merhaba, tam bilet lütfen."],ermaessigt:["Ermäßigt, bitte.","İndirimli bilet lütfen."],tageskarte:["Eine Tageskarte, bitte.","Günlük kart lütfen."],sammelkarte:["Eine Sammelkarte, bitte.","4’lü bilet lütfen."]},nx=["Hoppala!","Bitte nicht so schnell!","Yavaş lütfen!","Vorsicht!","Ey, wir sind keine Kartoffeln!"],ix=19,Ca=.55,sx=3;function Bi(i){return i[Math.floor(Math.random()*i.length)]}function rx(i){const t=[],e=i?.floorHeight??.34,n=!!i?.articulated,s=!!i?.doubleDecker,r=n?[2.8,1.7,.5,-1.9,-2.9,-3.7]:[2.8,1.7,.6,-1.9,-3,-4];for(const a of r)t.push({body:"front",x:.78,y:e,z:a,seated:!0,deck:0}),t.push({body:"front",x:-.78,y:e,z:a,seated:!0,deck:0});for(const a of[2.2,1.2,.2,-.8,-2.4,-3.4])t.push({body:"front",x:.12*1,y:e,z:a,seated:!1,deck:0}),t.push({body:"front",x:-.22*1,y:e,z:a-.3,seated:!1,deck:0});if(n){for(const a of[-1.2,-2.4,-3.6,-4.8])t.push({body:"rear",x:.75,y:e,z:a,seated:!0,deck:0}),t.push({body:"rear",x:-.75,y:e,z:a,seated:!0,deck:0});for(const a of[-1.8,-3,-4.2])t.push({body:"rear",x:0,y:e,z:a,seated:!1,deck:0})}if(s)for(const o of[3.8,2.8,1.8,.8,-.2,-1.2,-2.2,-3.2])t.push({body:"front",x:.76,y:2.26,z:o,seated:!0,deck:1}),t.push({body:"front",x:-.76,y:2.26,z:o,seated:!0,deck:1});return t}class ax{constructor(t,e=null,n=null,s=null){this.scene=t,this.ticketSystem=e,this.onSpeechBubble=typeof n=="function"?n:null,this.onBell=typeof s=="function"?s:null,this.rootGroup=new Te,this.rootGroup.name="passengers-world-group",this.scene&&this.scene.add(this.rootGroup),this.passengers=[],this.stops=[],this.busSpec=null,this.seatSlots=[],this.usedSlots=new Set,this.stopRequestActive=!1,this._bellPressedForStop=-1,this._lastComfortCount=0,this._barkCooldown=0,this._coldBarkCooldown=0,this._boardDelay=0,this._alightDelay=0,this._nextPaxId=1,this._geo={torso:new wt(.36,.56,.22),legsStand:new wt(.28,.72,.18),legsSit:new wt(.28,.36,.36),head:new wi(.135,10,8),hair:new wi(.142,10,6,0,Math.PI*2,0,Math.PI*.58)},this._matCache=new Map}_getMat(t){return this._matCache.has(t)||this._matCache.set(t,new at({color:t,roughness:.78,metalness:.04})),this._matCache.get(t)}_createPassengerMesh(){const t=new Te,e=this._getMat(Bi(Ky)),n=this._getMat(Bi(Zy)),s=this._getMat(Bi(Jy)),r=this._getMat(Bi(jy)),a=new nt(this._geo.legsStand,n);a.position.y=.36,a.castShadow=!0,a.name="legs",t.add(a);const o=new nt(this._geo.torso,e);o.position.y=1,o.castShadow=!0,o.name="torso",t.add(o);const l=new nt(this._geo.head,s);l.position.y=1.43,l.castShadow=!0,l.name="head",t.add(l);const c=new nt(this._geo.hair,r);return c.position.y=1.45,c.name="hair",t.add(c),t}_setMeshPose(t,e){const n=t.getObjectByName("legs"),s=t.getObjectByName("torso"),r=t.getObjectByName("head"),a=t.getObjectByName("hair");e?(n&&(n.geometry=this._geo.legsSit,n.position.set(0,.36,.12)),s&&(s.position.y=.78),r&&(r.position.y=1.21),a&&(a.position.y=1.23)):(n&&(n.geometry=this._geo.legsStand,n.position.set(0,.36,0)),s&&(s.position.y=1),r&&(r.position.y=1.43),a&&(a.position.y=1.45))}init({mapId:t="spandau",routeId:e=null,year:n=1989,month:s=10,busSpec:r=null}={}){this.clearPassengers(),this.busSpec=r||{width:2.5,floorHeight:.34,articulated:!1,doubleDecker:!1,doorPositions:[{id:0,z:4.15},{id:1,z:-.95}]},this.seatSlots=rx(this.busSpec),this.usedSlots.clear(),this.stopRequestActive=!1,this._bellPressedForStop=-1,this._lastComfortCount=0,this._barkCooldown=0,this._coldBarkCooldown=12;const a=Gn(t,e,n,s);this.stops=a?.stops||[];for(let o=0;o<this.stops.length-1;o++){const l=this.stops[o],h=(l.timingPoint?4:2)+Math.floor(Math.random()*3),d=(yd(t,l.x,l.z,n)?.halfWidth||6)+1.5,f=l.dir?.[0]??0,g=l.dir?.[1]??1,_=Math.hypot(f,g)||1,m=f/_,p=g/_,v=-p,y=m;for(let x=0;x<h;x++){const w=(x-(h-1)*.5)*1.15,A=(Math.random()-.5)*.9,E=l.x+v*(d+A)+m*w,P=l.z+y*(d+A)+p*w,b=this._createPassengerMesh();b.position.set(E,.14,P),b.rotation.y=Math.atan2(-v,-y),this.rootGroup.add(b);const S=o+1,R=this.stops.length-1,D=S+Math.floor(Math.random()*(R-S+1));this.passengers.push({id:this._nextPaxId++,name:Bi(Qy),mesh:b,state:"waiting",stopIndex:o,destStopIndex:D,needsTicket:Math.random()<.42,slotIndex:-1,bodyAttach:null,targetX:E,targetZ:P,walkPhase:Math.random()*Math.PI*2,fadeOut:0,greeted:!1})}}}_emitBubble(t,e,n,s,r){if(!(!this.onSpeechBubble||!t))try{this.onSpeechBubble({text:t,mood:e||"neutral",x:n,y:s,z:r})}catch(a){console.warn("PassengerSystem onSpeechBubble error:",a)}}_getDoorWorldPos(t,e,n=-1){const s=this.busSpec?.doorPositions?.[e]||this.busSpec?.doorPositions?.[0],r=(this.busSpec?.width??2.5)*.5,a=n*(r+.35),o=s?s.z:3.5,l=Math.sin(t.yaw||0),c=Math.cos(t.yaw||0);if(s?.body==="rear"&&this.busSpec?.articulated&&t.trailerX!==void 0){const h=Math.sin(t.trailerYaw||t.yaw||0),u=Math.cos(t.trailerYaw||t.yaw||0);return{x:t.trailerX+a*u+o*h,z:t.trailerZ-a*h+o*u}}return{x:t.x+a*c+o*l,z:t.z-a*l+o*c}}_allocateSlot(){for(let t=0;t<this.seatSlots.length;t++)if(!this.usedSlots.has(t))return this.usedSlots.add(t),t;return-1}_attachToBus(t,e){const n=this._allocateSlot();t.slotIndex=n;const s=n>=0?this.seatSlots[n]:{body:"front",x:0,y:.36,z:.2,seated:!1},r=s.body==="rear"&&e?.trailerGroup?e.trailerGroup:e?.frontGroup||e?.root||this.rootGroup;t.mesh.parent&&t.mesh.parent.remove(t.mesh),r.add(t.mesh),t.bodyAttach=r,this._setMeshPose(t.mesh,s.seated),t.mesh.position.set(s.x,s.y,s.z),t.mesh.rotation.set(0,0,0)}_detachToWorld(t,e,n,s){t.slotIndex>=0&&(this.usedSlots.delete(t.slotIndex),t.slotIndex=-1),t.mesh.parent&&t.mesh.parent.remove(t.mesh),this.rootGroup.add(t.mesh),t.bodyAttach=null,this._setMeshPose(t.mesh,!1),t.mesh.position.set(e,.14,n),t.mesh.rotation.set(0,s,0)}update(t,e,n,s,r,a){const o=Math.min(Math.max(Number(t)||0,0),.1);if(!e||!this.stops.length||o<=0)return;this._barkCooldown>0&&(this._barkCooldown-=o),this._coldBarkCooldown>0&&(this._coldBarkCooldown-=o),this._boardDelay>0&&(this._boardDelay-=o),this._alightDelay>0&&(this._alightDelay-=o);const l=Math.abs(s?.speedKmh||0),c=s?.doorStates||[],h=(c[0]||0)>Ca,u=c.slice(1).some(D=>D>Ca),d=c.some(D=>D>Ca),f=n?.doorSide??-1,g=!!(r?.powered&&(r?.lineText||r?.activeRoute));let _=-1,m=1/0;for(let D=0;D<this.stops.length;D++){const I=this.stops[D],V=Math.hypot(e.x-I.x,e.z-I.z);V<m&&(m=V,_=D)}const p=m<=ix?_:-1,v=l<=sx;p>=0&&v&&d&&(this.stopRequestActive=!1);const y=r?.currentStopIndex??(_>=0?_:0);if(this.passengers.some(D=>D.state==="onboard"&&D.destStopIndex<=y)&&!this.stopRequestActive&&this._bellPressedForStop!==y){const D=this.stops[y];if(D){const I=Math.hypot(e.x-D.x,e.z-D.z);if(I<95&&I>16){if(this.stopRequestActive=!0,this._bellPressedForStop=y,this.onBell)try{this.onBell()}catch{}this._emitBubble("Wagen hält!","neutral",e.x,2.3,e.z)}}}const w=Array.isArray(s?.comfortPenaltyEvents)?s.comfortPenaltyEvents.length:Number(s?.comfortPenaltyEvents)||0,A=this.passengers.filter(D=>D.state==="onboard").length;w>this._lastComfortCount&&(this._lastComfortCount=w,A>0&&this._barkCooldown<=0&&(this._barkCooldown=8,this._emitBubble(Bi(nx),"angry",e.x,2.4,e.z))),A>0&&this._coldBarkCooldown<=0&&a&&(a.cabinTempC<10?(this._coldBarkCooldown=26,this._emitBubble("So kalt hier! (Çok soğuk!)","angry",e.x,2.4,e.z)):a.cabinTempC>30&&(this._coldBarkCooldown=26,this._emitBubble("Puh, so heiß hier!","angry",e.x,2.4,e.z)));const E=this._getDoorWorldPos(e,0,f),P=(c[2]||0)>Ca?2:1,b=u?this._getDoorWorldPos(e,P,f):E,S=-Math.cos(e.yaw||0),R=Math.sin(e.yaw||0);for(const D of this.passengers)if(D.state!=="done"){if(D.state==="waiting"){p===D.stopIndex&&v&&h&&g&&this._boardDelay<=0&&(D.state="walkingToDoor",this._boardDelay=.65);continue}if(D.state==="walkingToDoor"){if(!h||!v){D.state="waiting";continue}const I=E.x-D.mesh.position.x,V=E.z-D.mesh.position.z,q=Math.hypot(I,V);if(q<.85)if(this._attachToBus(D,n),D.state="onboard",D.needsTicket&&this.ticketSystem){const N=this.ticketSystem.enqueueCustomer(D.name),$=ex[N.ticketId]||["Ein Ticket, bitte."];this._emitBubble(Bi($),"neutral",E.x,2.2,E.z)}else{const N=Bi(tx);this._emitBubble(N.text,N.mood,E.x,2.2,E.z)}else{const N=Math.min(q,2.4*o);D.mesh.position.x+=I/q*N,D.mesh.position.z+=V/q*N,D.walkPhase+=o*9,D.mesh.position.y=.14+Math.abs(Math.sin(D.walkPhase))*.05,D.mesh.rotation.y=Math.atan2(I,V)}continue}if(D.state==="onboard"){const I=p>=0&&v&&(p>=D.destStopIndex||p===this.stops.length-1),V=u||p===this.stops.length-1&&h;if(I&&V&&this._alightDelay<=0){this._alightDelay=.55;const q=Math.atan2(S,R);this._detachToWorld(D,b.x,b.z,q),D.targetX=b.x+S*(3.2+Math.random()*1.4)+(Math.random()-.5)*1.5,D.targetZ=b.z+R*(3.2+Math.random()*1.4)+(Math.random()-.5)*1.5,D.state="alighting",Math.random()<.35&&this._emitBubble(Math.random()<.5?"Tschüss!":"Teşekkürler!","happy",b.x,2.1,b.z)}continue}if(D.state==="alighting"){const I=D.targetX-D.mesh.position.x,V=D.targetZ-D.mesh.position.z,q=Math.hypot(I,V);if(q<.45)D.state="done",D.mesh.parent&&D.mesh.parent.remove(D.mesh);else{const N=Math.min(q,2.1*o);D.mesh.position.x+=I/q*N,D.mesh.position.z+=V/q*N,D.walkPhase+=o*8,D.mesh.position.y=.14+Math.abs(Math.sin(D.walkPhase))*.04,D.mesh.rotation.y=Math.atan2(I,V)}}}this.ticketSystem?.autoMode&&this.ticketSystem.autoServe(o)}getCounts(){let t=0,e=0,n=0,s=0,r=0;for(const a of this.passengers)a.state==="waiting"?s+=1:a.state==="walkingToDoor"?(s+=1,r+=1):a.state==="onboard"&&(t+=1,(a.slotIndex>=0?this.seatSlots[a.slotIndex]:null)?.seated?e+=1:n+=1);return{onboard:t,seated:e,standing:n,waitingTotal:s,stopRequestActive:this.stopRequestActive,boardQueue:r}}getStopRequestActive(){return this.stopRequestActive}clearPassengers(){for(const t of this.passengers)t.mesh?.parent&&t.mesh.parent.remove(t.mesh);this.passengers=[],this.usedSlots.clear()}dispose(){this.clearPassengers(),this.rootGroup?.parent&&this.rootGroup.parent.remove(this.rootGroup),Object.values(this._geo).forEach(t=>t.dispose?.()),this._matCache.forEach(t=>t.dispose?.()),this._matCache.clear()}}const hi=Object.create(null);hi.open="0";hi.close="1";hi.ping="2";hi.pong="3";hi.message="4";hi.upgrade="5";hi.noop="6";const Ba=Object.create(null);Object.keys(hi).forEach(i=>{Ba[hi[i]]=i});const Jl={type:"error",data:"parser error"},Td=typeof Blob=="function"||typeof Blob<"u"&&Object.prototype.toString.call(Blob)==="[object BlobConstructor]",Ed=typeof ArrayBuffer=="function",Ad=i=>typeof ArrayBuffer.isView=="function"?ArrayBuffer.isView(i):i&&i.buffer instanceof ArrayBuffer,Cc=({type:i,data:t},e,n)=>Td&&t instanceof Blob?e?n(t):xu(t,n):Ed&&(t instanceof ArrayBuffer||Ad(t))?e?n(t):xu(new Blob([t]),n):n(hi[i]+(t||"")),xu=(i,t)=>{const e=new FileReader;return e.onload=function(){const n=e.result.split(",")[1];t("b"+(n||""))},e.readAsDataURL(i)};function bu(i){return i instanceof Uint8Array?i:i instanceof ArrayBuffer?new Uint8Array(i):new Uint8Array(i.buffer,i.byteOffset,i.byteLength)}let Yo;function ox(i,t){if(Td&&i.data instanceof Blob)return i.data.arrayBuffer().then(bu).then(t);if(Ed&&(i.data instanceof ArrayBuffer||Ad(i.data)))return t(bu(i.data));Cc(i,!1,e=>{Yo||(Yo=new TextEncoder),t(Yo.encode(e))})}const Su="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/",Cr=typeof Uint8Array>"u"?[]:new Uint8Array(256);for(let i=0;i<Su.length;i++)Cr[Su.charCodeAt(i)]=i;const lx=i=>{let t=i.length*.75,e=i.length,n,s=0,r,a,o,l;i[i.length-1]==="="&&(t--,i[i.length-2]==="="&&t--);const c=new ArrayBuffer(t),h=new Uint8Array(c);for(n=0;n<e;n+=4)r=Cr[i.charCodeAt(n)],a=Cr[i.charCodeAt(n+1)],o=Cr[i.charCodeAt(n+2)],l=Cr[i.charCodeAt(n+3)],h[s++]=r<<2|a>>4,h[s++]=(a&15)<<4|o>>2,h[s++]=(o&3)<<6|l&63;return c},cx=typeof ArrayBuffer=="function",Rc=(i,t)=>{if(typeof i!="string")return{type:"message",data:Cd(i,t)};const e=i.charAt(0);return e==="b"?{type:"message",data:hx(i.substring(1),t)}:Ba[e]?i.length>1?{type:Ba[e],data:i.substring(1)}:{type:Ba[e]}:Jl},hx=(i,t)=>{if(cx){const e=lx(i);return Cd(e,t)}else return{base64:!0,data:i}},Cd=(i,t)=>{switch(t){case"blob":return i instanceof Blob?i:new Blob([i]);case"arraybuffer":default:return i instanceof ArrayBuffer?i:i.buffer}},Rd="",ux=(i,t)=>{const e=i.length,n=new Array(e);let s=0;i.forEach((r,a)=>{Cc(r,!1,o=>{n[a]=o,++s===e&&t(n.join(Rd))})})},dx=(i,t)=>{const e=i.split(Rd),n=[];for(let s=0;s<e.length;s++){const r=Rc(e[s],t);if(n.push(r),r.type==="error")break}return n};function fx(){return new TransformStream({transform(i,t){ox(i,e=>{const n=e.length;let s;if(n<126)s=new Uint8Array(1),new DataView(s.buffer).setUint8(0,n);else if(n<65536){s=new Uint8Array(3);const r=new DataView(s.buffer);r.setUint8(0,126),r.setUint16(1,n)}else{s=new Uint8Array(9);const r=new DataView(s.buffer);r.setUint8(0,127),r.setBigUint64(1,BigInt(n))}i.data&&typeof i.data!="string"&&(s[0]|=128),t.enqueue(s),t.enqueue(e)})}})}let Ko;function Ra(i){return i.reduce((t,e)=>t+e.length,0)}function Pa(i,t){if(i[0].length===t)return i.shift();const e=new Uint8Array(t);let n=0;for(let s=0;s<t;s++)e[s]=i[0][n++],n===i[0].length&&(i.shift(),n=0);return i.length&&n<i[0].length&&(i[0]=i[0].slice(n)),e}function px(i,t){Ko||(Ko=new TextDecoder);const e=[];let n=0,s=-1,r=!1;return new TransformStream({transform(a,o){for(e.push(a);;){if(n===0){if(Ra(e)<1)break;const l=Pa(e,1);r=(l[0]&128)===128,s=l[0]&127,s<126?n=3:s===126?n=1:n=2}else if(n===1){if(Ra(e)<2)break;const l=Pa(e,2);s=new DataView(l.buffer,l.byteOffset,l.length).getUint16(0),n=3}else if(n===2){if(Ra(e)<8)break;const l=Pa(e,8),c=new DataView(l.buffer,l.byteOffset,l.length),h=c.getUint32(0);if(h>Math.pow(2,21)-1){o.enqueue(Jl);break}s=h*Math.pow(2,32)+c.getUint32(4),n=3}else{if(Ra(e)<s)break;const l=Pa(e,s);o.enqueue(Rc(r?l:Ko.decode(l),t)),n=0}if(s===0||s>i){o.enqueue(Jl);break}}}})}const Pd=4;function Ke(i){if(i)return mx(i)}function mx(i){for(var t in Ke.prototype)i[t]=Ke.prototype[t];return i}Ke.prototype.on=Ke.prototype.addEventListener=function(i,t){return this._callbacks=this._callbacks||{},(this._callbacks["$"+i]=this._callbacks["$"+i]||[]).push(t),this};Ke.prototype.once=function(i,t){function e(){this.off(i,e),t.apply(this,arguments)}return e.fn=t,this.on(i,e),this};Ke.prototype.off=Ke.prototype.removeListener=Ke.prototype.removeAllListeners=Ke.prototype.removeEventListener=function(i,t){if(this._callbacks=this._callbacks||{},arguments.length==0)return this._callbacks={},this;var e=this._callbacks["$"+i];if(!e)return this;if(arguments.length==1)return delete this._callbacks["$"+i],this;for(var n,s=0;s<e.length;s++)if(n=e[s],n===t||n.fn===t){e.splice(s,1);break}return e.length===0&&delete this._callbacks["$"+i],this};Ke.prototype.emit=function(i){this._callbacks=this._callbacks||{};for(var t=new Array(arguments.length-1),e=this._callbacks["$"+i],n=1;n<arguments.length;n++)t[n-1]=arguments[n];if(e){e=e.slice(0);for(var n=0,s=e.length;n<s;++n)e[n].apply(this,t)}return this};Ke.prototype.emitReserved=Ke.prototype.emit;Ke.prototype.listeners=function(i){return this._callbacks=this._callbacks||{},this._callbacks["$"+i]||[]};Ke.prototype.hasListeners=function(i){return!!this.listeners(i).length};const ro=typeof Promise=="function"&&typeof Promise.resolve=="function"?t=>Promise.resolve().then(t):(t,e)=>e(t,0),Un=typeof self<"u"?self:typeof window<"u"?window:Function("return this")(),gx="arraybuffer";function Dd(i,...t){return t.reduce((e,n)=>(i.hasOwnProperty(n)&&(e[n]=i[n]),e),{})}const _x=Un.setTimeout,vx=Un.clearTimeout;function ao(i,t){t.useNativeTimers?(i.setTimeoutFn=_x.bind(Un),i.clearTimeoutFn=vx.bind(Un)):(i.setTimeoutFn=Un.setTimeout.bind(Un),i.clearTimeoutFn=Un.clearTimeout.bind(Un))}function yx(i){var t;return typeof i=="string"?xx(i):Math.ceil(((t=i.byteLength)!==null&&t!==void 0?t:i.size)/3)*4}function xx(i){let t=0,e=0;for(let n=0,s=i.length;n<s;n++)t=i.charCodeAt(n),t<128?e+=1:t<2048?e+=2:t<55296||t>=57344?e+=3:(n++,e+=4);return e}function Ld(){return Date.now().toString(36).substring(3)+Math.random().toString(36).substring(2,5)}function bx(i){let t="";for(let e in i)i.hasOwnProperty(e)&&(t.length&&(t+="&"),t+=encodeURIComponent(e)+"="+encodeURIComponent(i[e]));return t}function Sx(i){let t={},e=i.split("&");for(let n=0,s=e.length;n<s;n++){let r=e[n].split("=");t[decodeURIComponent(r[0])]=decodeURIComponent(r.slice(1).join("="))}return t}class Mx extends Error{constructor(t,e,n){super(t),this.description=e,this.context=n,this.type="TransportError"}}class Pc extends Ke{constructor(t){super(),this.writable=!1,ao(this,t),this.opts=t,this.query=t.query,this.socket=t.socket,this.supportsBinary=!t.forceBase64}onError(t,e,n){return super.emitReserved("error",new Mx(t,e,n)),this}open(){return this.readyState="opening",this.doOpen(),this}close(){return(this.readyState==="opening"||this.readyState==="open")&&(this.doClose(),this.onClose()),this}send(t){this.readyState==="open"&&this.write(t)}onOpen(){this.readyState="open",this.writable=!0,super.emitReserved("open")}onData(t){const e=Rc(t,this.socket.binaryType);this.onPacket(e)}onPacket(t){super.emitReserved("packet",t)}onClose(t){this.readyState="closed",super.emitReserved("close",t)}pause(t){}createUri(t,e={}){return t+"://"+this._hostname()+this._port()+this.opts.path+this._query(e)}_hostname(){const t=this.opts.hostname;return t.indexOf(":")===-1?t:"["+t+"]"}_port(){return this.opts.port&&(this.opts.secure&&Number(this.opts.port)!==443||!this.opts.secure&&Number(this.opts.port)!==80)?":"+this.opts.port:""}_query(t){const e=bx(t);return e.length?"?"+e:""}}class wx extends Pc{constructor(){super(...arguments),this._polling=!1}get name(){return"polling"}doOpen(){this._poll()}pause(t){this.readyState="pausing";const e=()=>{this.readyState="paused",t()};if(this._polling||!this.writable){let n=0;this._polling&&(n++,this.once("pollComplete",function(){--n||e()})),this.writable||(n++,this.once("drain",function(){--n||e()}))}else e()}_poll(){this._polling=!0,this.doPoll(),this.emitReserved("poll")}onData(t){const e=n=>{if(this.readyState==="opening"&&n.type==="open"&&this.onOpen(),n.type==="close")return this.onClose({description:"transport closed by the server"}),!1;this.onPacket(n)};dx(t,this.socket.binaryType).forEach(e),this.readyState!=="closed"&&(this._polling=!1,this.emitReserved("pollComplete"),this.readyState==="open"&&this._poll())}doClose(){this.readyState==="open"&&this.write([{type:"close"}])}write(t){this.writable=!1,ux(t,e=>{this.doWrite(e,()=>{this.writable=!0,this.emitReserved("drain")})})}uri(){const t=this.opts.secure?"https":"http",e=this.query||{};return this.opts.timestampRequests!==!1&&(e[this.opts.timestampParam]=Ld()),!this.supportsBinary&&!e.sid&&(e.b64=1),this.createUri(t,e)}}let kd=!1;try{kd=typeof XMLHttpRequest<"u"&&"withCredentials"in new XMLHttpRequest}catch{}const Tx=kd;function Ex(){}class Ax extends wx{constructor(t){if(super(t),typeof location<"u"){const e=location.protocol==="https:";let n=location.port;n||(n=e?"443":"80"),this.xd=typeof location<"u"&&t.hostname!==location.hostname||n!==t.port}}doWrite(t,e){const n=this.request({method:"POST",data:t});n.on("success",e),n.on("error",(s,r)=>{this.onError("xhr post error",s,r)})}doPoll(){const t=this.request();t.on("data",this.onData.bind(this)),t.on("error",(e,n)=>{this.onError("xhr poll error",e,n)}),this.pollXhr=t}}class oi extends Ke{constructor(t,e,n){super(),this.createRequest=t,ao(this,n),this._opts=n,this._method=n.method||"GET",this._uri=e,this._data=n.data!==void 0?n.data:null,this._create()}_create(){var t;const e=Dd(this._opts,"agent","pfx","key","passphrase","cert","ca","ciphers","rejectUnauthorized","autoUnref");e.xdomain=!!this._opts.xd;const n=this._xhr=this.createRequest(e);try{n.open(this._method,this._uri,!0);try{if(this._opts.extraHeaders){n.setDisableHeaderCheck&&n.setDisableHeaderCheck(!0);for(let s in this._opts.extraHeaders)this._opts.extraHeaders.hasOwnProperty(s)&&n.setRequestHeader(s,this._opts.extraHeaders[s])}}catch{}if(this._method==="POST")try{n.setRequestHeader("Content-type","text/plain;charset=UTF-8")}catch{}try{n.setRequestHeader("Accept","*/*")}catch{}(t=this._opts.cookieJar)===null||t===void 0||t.addCookies(n),"withCredentials"in n&&(n.withCredentials=this._opts.withCredentials),this._opts.requestTimeout&&(n.timeout=this._opts.requestTimeout),n.onreadystatechange=()=>{var s;n.readyState===3&&((s=this._opts.cookieJar)===null||s===void 0||s.parseCookies(n.getResponseHeader("set-cookie"))),n.readyState===4&&(n.status===200||n.status===1223?this._onLoad():this.setTimeoutFn(()=>{this._onError(typeof n.status=="number"?n.status:0)},0))},n.send(this._data)}catch(s){this.setTimeoutFn(()=>{this._onError(s)},0);return}typeof document<"u"&&(this._index=oi.requestsCount++,oi.requests[this._index]=this)}_onError(t){this.emitReserved("error",t,this._xhr),this._cleanup(!0)}_cleanup(t){if(!(typeof this._xhr>"u"||this._xhr===null)){if(this._xhr.onreadystatechange=Ex,t)try{this._xhr.abort()}catch{}typeof document<"u"&&delete oi.requests[this._index],this._xhr=null}}_onLoad(){const t=this._xhr.responseText;t!==null&&(this.emitReserved("data",t),this.emitReserved("success"),this._cleanup())}abort(){this._cleanup()}}oi.requestsCount=0;oi.requests={};if(typeof document<"u"){if(typeof attachEvent=="function")attachEvent("onunload",Mu);else if(typeof addEventListener=="function"){const i="onpagehide"in Un?"pagehide":"unload";addEventListener(i,Mu,!1)}}function Mu(){for(let i in oi.requests)oi.requests.hasOwnProperty(i)&&oi.requests[i].abort()}const Cx=(function(){const i=Id({xdomain:!1});return i&&i.responseType!==null})();class Rx extends Ax{constructor(t){super(t);const e=t&&t.forceBase64;this.supportsBinary=Cx&&!e}request(t={}){return Object.assign(t,{xd:this.xd},this.opts),new oi(Id,this.uri(),t)}}function Id(i){const t=i.xdomain;try{if(typeof XMLHttpRequest<"u"&&(!t||Tx))return new XMLHttpRequest}catch{}if(!t)try{return new Un[["Active"].concat("Object").join("X")]("Microsoft.XMLHTTP")}catch{}}const Nd=typeof navigator<"u"&&typeof navigator.product=="string"&&navigator.product.toLowerCase()==="reactnative";class Px extends Pc{get name(){return"websocket"}doOpen(){const t=this.uri(),e=this.opts.protocols,n=Nd?{}:Dd(this.opts,"agent","perMessageDeflate","pfx","key","passphrase","cert","ca","ciphers","rejectUnauthorized","localAddress","protocolVersion","origin","maxPayload","family","checkServerIdentity");this.opts.extraHeaders&&(n.headers=Object.assign({},this.opts.extraHeaders));try{this.ws=this.createSocket(t,e,n)}catch(s){return this.emitReserved("error",s)}this.ws.binaryType=this.socket.binaryType,this.addEventListeners()}addEventListeners(){this.ws.onopen=()=>{this.opts.autoUnref&&this.ws._socket.unref(),this.onOpen()},this.ws.onclose=t=>this.onClose({description:"websocket connection closed",context:t}),this.ws.onmessage=t=>this.onData(t.data),this.ws.onerror=t=>this.onError("websocket error",t)}write(t){this.writable=!1;for(let e=0;e<t.length;e++){const n=t[e],s=e===t.length-1;Cc(n,this.supportsBinary,r=>{try{this.doWrite(n,r)}catch{}s&&ro(()=>{this.writable=!0,this.emitReserved("drain")},this.setTimeoutFn)})}}doClose(){typeof this.ws<"u"&&(this.ws.onerror=()=>{},this.ws.close(),this.ws=null)}uri(){const t=this.opts.secure?"wss":"ws",e=this.query||{};return this.opts.timestampRequests&&(e[this.opts.timestampParam]=Ld()),this.supportsBinary||(e.b64=1),this.createUri(t,e)}}const Zo=Un.WebSocket||Un.MozWebSocket;class Dx extends Px{createSocket(t,e,n){return Nd?new Zo(t,e,n):e?new Zo(t,e):new Zo(t)}doWrite(t,e){this.ws.send(e)}}class Lx extends Pc{get name(){return"webtransport"}doOpen(){try{this._transport=new WebTransport(this.createUri("https"),this.opts.transportOptions[this.name])}catch(t){return this.emitReserved("error",t)}this._transport.closed.then(()=>{this.onClose()}).catch(t=>{this.onError("webtransport error",t)}),this._transport.ready.then(()=>{this._transport.createBidirectionalStream().then(t=>{const e=px(Number.MAX_SAFE_INTEGER,this.socket.binaryType),n=t.readable.pipeThrough(e).getReader(),s=fx();s.readable.pipeTo(t.writable),this._writer=s.writable.getWriter();const r=()=>{n.read().then(({done:o,value:l})=>{o||(this.onPacket(l),r())}).catch(o=>{})};r();const a={type:"open"};this.query.sid&&(a.data=`{"sid":"${this.query.sid}"}`),this._writer.write(a).then(()=>this.onOpen())})})}write(t){this.writable=!1;for(let e=0;e<t.length;e++){const n=t[e],s=e===t.length-1;this._writer.write(n).then(()=>{s&&ro(()=>{this.writable=!0,this.emitReserved("drain")},this.setTimeoutFn)})}}doClose(){var t;(t=this._transport)===null||t===void 0||t.close()}}const kx={websocket:Dx,webtransport:Lx,polling:Rx},Ix=/^(?:(?![^:@\/?#]+:[^:@\/]*@)(http|https|ws|wss):\/\/)?((?:(([^:@\/?#]*)(?::([^:@\/?#]*))?)?@)?((?:[a-f0-9]{0,4}:){2,7}[a-f0-9]{0,4}|[^:\/?#]*)(?::(\d*))?)(((\/(?:[^?#](?![^?#\/]*\.[^?#\/.]+(?:[?#]|$)))*\/?)?([^?#\/]*))(?:\?([^#]*))?(?:#(.*))?)/,Nx=["source","protocol","authority","userInfo","user","password","host","port","relative","path","directory","file","query","anchor"];function jl(i){if(i.length>8e3)throw"URI too long";const t=i,e=i.indexOf("["),n=i.indexOf("]");e!=-1&&n!=-1&&(i=i.substring(0,e)+i.substring(e,n).replace(/:/g,";")+i.substring(n,i.length));let s=Ix.exec(i||""),r={},a=14;for(;a--;)r[Nx[a]]=s[a]||"";return e!=-1&&n!=-1&&(r.source=t,r.host=r.host.substring(1,r.host.length-1).replace(/;/g,":"),r.authority=r.authority.replace("[","").replace("]","").replace(/;/g,":"),r.ipv6uri=!0),r.pathNames=Ox(r,r.path),r.queryKey=Ux(r,r.query),r}function Ox(i,t){const e=/\/{2,9}/g,n=t.replace(e,"/").split("/");return(t.slice(0,1)=="/"||t.length===0)&&n.splice(0,1),t.slice(-1)=="/"&&n.splice(n.length-1,1),n}function Ux(i,t){const e={};return t.replace(/(?:^|&)([^&=]*)=?([^&]*)/g,function(n,s,r){s&&(e[s]=r)}),e}const Ql=typeof addEventListener=="function"&&typeof removeEventListener=="function",Fa=[],Bx=2147483647;Ql&&addEventListener("offline",()=>{Fa.forEach(i=>i())},!1);let Od=class Vs extends Ke{constructor(t,e={}){var n,s;if(super(),this.binaryType=gx,this.writeBuffer=[],this._prevBufferLen=0,this._upgrades=[],this._pingInterval=-1,this._pingTimeout=-1,this._maxPayload=-1,this._pingTimeoutTime=1/0,t&&typeof t=="object"&&(e=t,t=null),t){const r=jl(t);e.hostname=r.host,e.secure=r.protocol==="https"||r.protocol==="wss",e.port=r.port,r.query&&(e.query=r.query)}else e.host&&(e.hostname=jl(e.host).host);if(ao(this,e),this.secure=e.secure!=null?e.secure:typeof location<"u"&&location.protocol==="https:",e.hostname&&!e.port&&(e.port=this.secure?"443":"80"),this.hostname=e.hostname||(typeof location<"u"?location.hostname:"localhost"),this.port=e.port||(typeof location<"u"&&location.port?location.port:this.secure?"443":"80"),e.transportImplementations&&e.transports)throw new Error("specifying both 'transportImplementations' and 'transports' options is not supported");e.transportImplementations||!((n=e.transports)===null||n===void 0)&&n.length&&typeof e.transports[0]=="function"?(this.transports=[],this._transportsByName=Object.create(null),((s=e.transportImplementations)!==null&&s!==void 0?s:e.transports).forEach(r=>{const a=r.prototype.name;this.transports.push(a),this._transportsByName[a]=r})):(this.transports=e.transports?[...e.transports]:["polling","websocket","webtransport"],this._transportsByName=kx),this.opts=Object.assign({path:"/engine.io",agent:!1,withCredentials:!1,upgrade:!0,timestampParam:"t",rememberUpgrade:!1,addTrailingSlash:!0,rejectUnauthorized:!0,perMessageDeflate:{threshold:1024},transportOptions:{},closeOnBeforeunload:!1},e),this.opts.path=this.opts.path.replace(/\/$/,"")+(this.opts.addTrailingSlash?"/":""),typeof this.opts.query=="string"&&(this.opts.query=Sx(this.opts.query)),Ql&&(this.opts.closeOnBeforeunload&&(this._beforeunloadEventListener=()=>{this.transport&&(this.transport.removeAllListeners(),this.transport.close())},addEventListener("beforeunload",this._beforeunloadEventListener,!1)),this.hostname!=="localhost"&&(this._offlineEventListener=()=>{this._onClose("transport close",{description:"network connection lost"})},Fa.push(this._offlineEventListener))),this.opts.withCredentials&&(this._cookieJar=void 0),this._open()}createTransport(t){const e=Object.assign({},this.opts.query);e.EIO=Pd,e.transport=t,this.id&&(e.sid=this.id);const n=Object.assign({},this.opts,{query:e,socket:this,hostname:this.hostname,secure:this.secure,port:this.port},this.opts.transportOptions[t]);return new this._transportsByName[t](n)}_open(){if(this.transports.length===0){this.setTimeoutFn(()=>{this.emitReserved("error","No transports available")},0);return}const t=this.opts.rememberUpgrade&&Vs.priorWebsocketSuccess&&this.transports.indexOf("websocket")!==-1?"websocket":this.transports[0];this.readyState="opening";const e=this.createTransport(t);e.open(),this.setTransport(e)}setTransport(t){this.transport&&this.transport.removeAllListeners(),this.transport=t,t.on("drain",this._onDrain.bind(this)).on("packet",this._onPacket.bind(this)).on("error",this._onError.bind(this)).on("close",e=>this._onClose("transport close",e))}_probe(t){let e=this.createTransport(t),n=!1;Vs.priorWebsocketSuccess=!1;const s=()=>{n||(e.send([{type:"ping",data:"probe"}]),e.once("packet",u=>{if(!n)if(u.type==="pong"&&u.data==="probe"){if(this.upgrading=!0,this.emitReserved("upgrading",e),!e)return;Vs.priorWebsocketSuccess=e.name==="websocket",this.transport.pause(()=>{n||this.readyState!=="closed"&&(h(),this.setTransport(e),e.send([{type:"upgrade"}]),this.upgrading=!1,this.emitReserved("upgrade",e),e=null,this.flush())})}else{const d=new Error("probe error");d.transport=e.name,r(),this.emitReserved("upgradeError",d)}}))};function r(){n||(n=!0,h(),e.close(),e=null)}const a=u=>{const d=new Error("probe error: "+u);d.transport=e.name,r(),this.emitReserved("upgradeError",d)};function o(){a("transport closed")}function l(){a("socket closed")}function c(u){e&&u.name!==e.name&&r()}const h=()=>{e.removeListener("open",s),e.removeListener("error",a),e.removeListener("close",o),this.off("close",l),this.off("upgrading",c)};e.once("open",s),e.once("error",a),e.once("close",o),this.once("close",l),this.once("upgrading",c),this._upgrades.indexOf("webtransport")!==-1&&t!=="webtransport"?this.setTimeoutFn(()=>{n||e.open()},200):e.open()}onOpen(){if(this.readyState==="closing"&&this.writeBuffer.length===0)return this._doClose();if(this.readyState="open",Vs.priorWebsocketSuccess=this.transport.name==="websocket",this.emitReserved("open"),this.flush(),this.readyState==="open"&&this.opts.upgrade)for(let t=0;t<this._upgrades.length;t++)this._probe(this._upgrades[t])}_onPacket(t){if(this.readyState==="opening"||this.readyState==="open"||this.readyState==="closing")switch(this.emitReserved("packet",t),this.emitReserved("heartbeat"),t.type){case"open":this.onHandshake(JSON.parse(t.data));break;case"ping":this._sendPacket("pong"),this.emitReserved("ping"),this.emitReserved("pong"),this._resetPingTimeout();break;case"error":const e=new Error("server error");e.code=t.data,this._onError(e);break;case"message":this.emitReserved("data",t.data),this.emitReserved("message",t.data);break}}onHandshake(t){this.emitReserved("handshake",t),this.id=t.sid,this.transport.query.sid=t.sid,this._upgrades=this._filterUpgrades(t.upgrades),this._pingInterval=t.pingInterval,this._pingTimeout=t.pingTimeout,this._maxPayload=t.maxPayload,this.onOpen(),this.readyState!=="closed"&&this._resetPingTimeout()}_resetPingTimeout(){this.clearTimeoutFn(this._pingTimeoutTimer);const t=Math.min(this._pingInterval+this._pingTimeout,Bx);this._pingTimeoutTime=Date.now()+t,this._pingTimeoutTimer=this.setTimeoutFn(()=>{this._onClose("ping timeout")},t),this.opts.autoUnref&&this._pingTimeoutTimer.unref()}_onDrain(){this.writeBuffer.splice(0,this._prevBufferLen),this._prevBufferLen=0,this.writeBuffer.length===0?this.emitReserved("drain"):this.flush()}flush(){if(this.readyState!=="closed"&&this.transport.writable&&!this.upgrading&&this.writeBuffer.length){const t=this._getWritablePackets();this.transport.send(t),this._prevBufferLen=t.length,this.emitReserved("flush")}}_getWritablePackets(){if(!(this._maxPayload&&this.transport.name==="polling"&&this.writeBuffer.length>1))return this.writeBuffer;let e=1;for(let n=0;n<this.writeBuffer.length;n++){const s=this.writeBuffer[n].data;if(s&&(e+=yx(s)),n>0&&e>this._maxPayload)return this.writeBuffer.slice(0,n);e+=2}return this.writeBuffer}_hasPingExpired(){if(!this._pingTimeoutTime)return!0;const t=Date.now()>this._pingTimeoutTime;return t&&(this._pingTimeoutTime=0,ro(()=>{this._onClose("ping timeout")},this.setTimeoutFn)),t}write(t,e,n){return this._sendPacket("message",t,e,n),this}send(t,e,n){return this._sendPacket("message",t,e,n),this}_sendPacket(t,e,n,s){if(typeof e=="function"&&(s=e,e=void 0),typeof n=="function"&&(s=n,n={}),this.readyState==="closing"||this.readyState==="closed")return;n=n||{},n.compress=n.compress!==!1;const r={type:t,data:e,options:n};this.emitReserved("packetCreate",r),this.writeBuffer.push(r),s&&this.once("flush",s),this.flush()}close(){const t=()=>{this.off("upgrade",t),this.off("upgradeError",t),this._doClose()},e=()=>{this.once("upgrade",t),this.once("upgradeError",t)};if(this.readyState==="opening"||this.readyState==="open"){const n=this.readyState==="opening";this.readyState="closing",this.writeBuffer.length?this.once("drain",()=>{this.upgrading?e():this._doClose()}):this.upgrading?e():n||this._doClose()}return this}_doClose(){this._onClose("forced close")}_onError(t){if(Vs.priorWebsocketSuccess=!1,this.readyState==="closing")return this._doClose();if(this.opts.tryAllTransports&&this.transports.length>1&&this.readyState==="opening")return this.transports.shift(),this._open();this.emitReserved("error",t),this._onClose("transport error",t)}_onClose(t,e){if(this.readyState==="opening"||this.readyState==="open"||this.readyState==="closing"){if(this.clearTimeoutFn(this._pingTimeoutTimer),this.transport.removeAllListeners("close"),this.transport.close(),this.transport.removeAllListeners(),Ql&&(this._beforeunloadEventListener&&removeEventListener("beforeunload",this._beforeunloadEventListener,!1),this._offlineEventListener)){const n=Fa.indexOf(this._offlineEventListener);n!==-1&&Fa.splice(n,1)}this.readyState="closed",this.id=null,this.emitReserved("close",t,e),this.writeBuffer=[],this._prevBufferLen=0}}_filterUpgrades(t){const e=[];for(let n=0;n<t.length;n++)~this.transports.indexOf(t[n])&&e.push(t[n]);return e}};Od.protocol=Pd;function Fx(i,t="",e){let n=i;e=e||typeof location<"u"&&location,i==null&&(i=e.protocol+"//"+e.host),typeof i=="string"&&(i.charAt(0)==="/"&&(i.charAt(1)==="/"?i=e.protocol+i:i=e.host+i),/^(https?|wss?):\/\//.test(i)||(typeof e<"u"?i=e.protocol+"//"+i:i="https://"+i),n=jl(i)),n.port||(/^(http|ws)$/.test(n.protocol)?n.port="80":/^(http|ws)s$/.test(n.protocol)&&(n.port="443")),n.path=n.path||"/";const r=n.host.indexOf(":")!==-1?"["+n.host+"]":n.host;return n.id=n.protocol+"://"+r+":"+n.port+t,n.href=n.protocol+"://"+r+(e&&e.port===n.port?"":":"+n.port),n}var le;(function(i){i[i.CONNECT=0]="CONNECT",i[i.DISCONNECT=1]="DISCONNECT",i[i.EVENT=2]="EVENT",i[i.ACK=3]="ACK",i[i.CONNECT_ERROR=4]="CONNECT_ERROR",i[i.BINARY_EVENT=5]="BINARY_EVENT",i[i.BINARY_ACK=6]="BINARY_ACK"})(le||(le={}));const zx=typeof ArrayBuffer=="function",Gx=i=>typeof ArrayBuffer.isView=="function"?ArrayBuffer.isView(i):i.buffer instanceof ArrayBuffer,Ud=Object.prototype.toString,Hx=typeof Blob=="function"||typeof Blob<"u"&&Ud.call(Blob)==="[object BlobConstructor]",Vx=typeof File=="function"||typeof File<"u"&&Ud.call(File)==="[object FileConstructor]";function Dc(i){return zx&&(i instanceof ArrayBuffer||Gx(i))||Hx&&i instanceof Blob||Vx&&i instanceof File}function za(i,t){if(!i||typeof i!="object")return!1;if(Array.isArray(i)){for(let e=0,n=i.length;e<n;e++)if(za(i[e]))return!0;return!1}if(Dc(i))return!0;if(i.toJSON&&typeof i.toJSON=="function"&&!t)return za(i.toJSON(),!0);for(const e in i)if(Object.prototype.hasOwnProperty.call(i,e)&&za(i[e]))return!0;return!1}function Wx(i){const t=[],e=i.data,n=i;return n.data=Ga(e,t),n.attachments=t.length,{packet:n,buffers:t}}function Ga(i,t,e){if(!i)return i;if(Dc(i)){const n={_placeholder:!0,num:t.length};return t.push(i),n}else if(Array.isArray(i)){const n=new Array(i.length);for(let s=0;s<i.length;s++)n[s]=Ga(i[s],t);return n}else if(typeof i=="object"&&!(i instanceof Date)){if(i.toJSON&&typeof i.toJSON=="function"&&!e)return Ga(i.toJSON(),t,!0);const n={};for(const s in i)Object.prototype.hasOwnProperty.call(i,s)&&(n[s]=Ga(i[s],t));return n}return i}function Xx(i,t,e){return i.data=tc(i.data,t,0,e),delete i.attachments,i}function tc(i,t,e,n){if(!i)return i;if(e>n)throw new Error("Maximum nesting depth exceeded");if(i&&i._placeholder===!0){if(Number.isInteger(i.num)&&i.num>=0&&i.num<t.length)return t[i.num];throw new Error("illegal attachments")}else if(Array.isArray(i))for(let s=0;s<i.length;s++)i[s]=tc(i[s],t,e+1,n);else if(typeof i=="object")for(const s in i)Object.prototype.hasOwnProperty.call(i,s)&&(i[s]=tc(i[s],t,e+1,n));return i}const wu=100,qx=100,$x=["connect","connect_error","disconnect","disconnecting","newListener","removeListener"];class Yx{constructor(t){this.replacer=t}encode(t){return(t.type===le.EVENT||t.type===le.ACK)&&za(t)?this.encodeAsBinary({type:t.type===le.EVENT?le.BINARY_EVENT:le.BINARY_ACK,nsp:t.nsp,data:t.data,id:t.id}):[this.encodeAsString(t)]}encodeAsString(t){let e=""+t.type;return(t.type===le.BINARY_EVENT||t.type===le.BINARY_ACK)&&(e+=t.attachments+"-"),t.nsp&&t.nsp!=="/"&&(e+=t.nsp+","),t.id!=null&&(e+=t.id),t.data!=null&&(e+=JSON.stringify(t.data,this.replacer)),e}encodeAsBinary(t){const e=Wx(t),n=this.encodeAsString(e.packet),s=e.buffers;return s.unshift(n),s}}class Lc extends Ke{constructor(t){super(),this.reconstructor=null,this.opts=Object.assign({reviver:void 0,maxAttachments:10,maxPayloadElements:wu,maxBinaryDepth:qx},typeof t=="function"?{reviver:t}:t)}add(t){let e;if(typeof t=="string"){if(this.reconstructor)throw new Error("got plaintext data when reconstructing a packet");e=this.decodeString(t);const n=e.type===le.BINARY_EVENT;n||e.type===le.BINARY_ACK?(e.type=n?le.EVENT:le.ACK,this.reconstructor=new Kx(e,this.opts)):super.emitReserved("decoded",e)}else if(Dc(t)||t.base64)if(this.reconstructor)e=this.reconstructor.takeBinaryData(t),e&&(this.reconstructor=null,super.emitReserved("decoded",e));else throw new Error("got binary data when not reconstructing a packet");else throw new Error("Unknown type: "+t)}decodeString(t){let e=0;const n={type:Number(t.charAt(0))};if(le[n.type]===void 0)throw new Error("unknown packet type "+n.type);if(n.type===le.BINARY_EVENT||n.type===le.BINARY_ACK){const r=e+1;for(;t.charAt(++e)!=="-"&&e!=t.length;);const a=t.substring(r,e);if(a!=Number(a)||t.charAt(e)!=="-")throw new Error("Illegal attachments");const o=Number(a);if(!Zx(o)||o<1)throw new Error("Illegal attachments");if(o>this.opts.maxAttachments)throw new Error("too many attachments");n.attachments=o}if(t.charAt(e+1)==="/"){const r=e+1;for(;++e&&!(t.charAt(e)===","||e===t.length););n.nsp=t.substring(r,e)}else n.nsp="/";const s=t.charAt(e+1);if(s!==""&&Number(s)==s){const r=e+1;for(;++e;){const a=t.charAt(e);if(a==null||Number(a)!=a){--e;break}if(e===t.length)break}n.id=Number(t.substring(r,e+1))}if(++e<t.length&&(n.data=this.tryParse(t.substring(e))),!Lc.isPayloadValid(n.type,n.data,this.opts.maxPayloadElements))throw new Error("invalid payload");return n}tryParse(t){try{return JSON.parse(t,this.opts.reviver)}catch{return}}static isPayloadValid(t,e,n=wu){switch(t){case le.CONNECT:return e===void 0||Tu(e);case le.DISCONNECT:return e===void 0;case le.CONNECT_ERROR:return typeof e=="string"||Tu(e);case le.EVENT:case le.BINARY_EVENT:return Array.isArray(e)&&(typeof e[0]=="number"||typeof e[0]=="string"&&$x.indexOf(e[0])===-1)&&e.length<=n;case le.ACK:case le.BINARY_ACK:return Array.isArray(e)&&e.length<=n}}destroy(){this.reconstructor&&(this.reconstructor.finishedReconstruction(),this.reconstructor=null)}}class Kx{constructor(t,e){this.buffers=[],this.reconPack=t,this.opts=e}takeBinaryData(t){if(this.buffers.push(t),this.buffers.length===this.reconPack.attachments){const e=Xx(this.reconPack,this.buffers,this.opts.maxBinaryDepth);return this.finishedReconstruction(),e}return null}finishedReconstruction(){this.reconPack=null,this.buffers=[]}}const Zx=Number.isInteger||function(i){return typeof i=="number"&&isFinite(i)&&Math.floor(i)===i};function Tu(i){return Object.prototype.toString.call(i)==="[object Object]"}const Jx=Object.freeze(Object.defineProperty({__proto__:null,Decoder:Lc,Encoder:Yx,get PacketType(){return le}},Symbol.toStringTag,{value:"Module"}));function Kn(i,t,e){return i.on(t,e),function(){i.off(t,e)}}const jx=Object.freeze({connect:1,connect_error:1,disconnect:1,disconnecting:1,newListener:1,removeListener:1});class Bd extends Ke{constructor(t,e,n){super(),this.connected=!1,this.recovered=!1,this.receiveBuffer=[],this.sendBuffer=[],this._queue=[],this._queueSeq=0,this.ids=0,this.acks={},this.flags={},this.io=t,this.nsp=e,n&&n.auth&&(this.auth=n.auth),this._opts=Object.assign({},n),this.io._autoConnect&&this.open()}get disconnected(){return!this.connected}subEvents(){if(this.subs)return;const t=this.io;this.subs=[Kn(t,"open",this.onopen.bind(this)),Kn(t,"packet",this.onpacket.bind(this)),Kn(t,"error",this.onerror.bind(this)),Kn(t,"close",this.onclose.bind(this))]}get active(){return!!this.subs}connect(){return this.connected?this:(this.subEvents(),this.io._reconnecting||this.io.open(),this.io._readyState==="open"&&this.onopen(),this)}open(){return this.connect()}send(...t){return t.unshift("message"),this.emit.apply(this,t),this}emit(t,...e){var n,s,r;if(jx.hasOwnProperty(t))throw new Error('"'+t.toString()+'" is a reserved event name');if(e.unshift(t),this._opts.retries&&!this.flags.fromQueue&&!this.flags.volatile)return this._addToQueue(e),this;const a={type:le.EVENT,data:e};if(a.options={},a.options.compress=this.flags.compress!==!1,typeof e[e.length-1]=="function"){const h=this.ids++,u=e.pop();this._registerAckCallback(h,u),a.id=h}const o=(s=(n=this.io.engine)===null||n===void 0?void 0:n.transport)===null||s===void 0?void 0:s.writable,l=this.connected&&!(!((r=this.io.engine)===null||r===void 0)&&r._hasPingExpired());return this.flags.volatile&&!o||(l?(this.notifyOutgoingListeners(a),this.packet(a)):this.sendBuffer.push(a)),this.flags={},this}_registerAckCallback(t,e){var n;const s=(n=this.flags.timeout)!==null&&n!==void 0?n:this._opts.ackTimeout;if(s===void 0){this.acks[t]=e;return}const r=this.io.setTimeoutFn(()=>{delete this.acks[t];for(let o=0;o<this.sendBuffer.length;o++)this.sendBuffer[o].id===t&&this.sendBuffer.splice(o,1);e.call(this,new Error("operation has timed out"))},s),a=(...o)=>{this.io.clearTimeoutFn(r),e.apply(this,o)};a.withError=!0,this.acks[t]=a}emitWithAck(t,...e){return new Promise((n,s)=>{const r=(a,o)=>a?s(a):n(o);r.withError=!0,e.push(r),this.emit(t,...e)})}_addToQueue(t){let e;typeof t[t.length-1]=="function"&&(e=t.pop());const n={id:this._queueSeq++,tryCount:0,pending:!1,args:t,flags:Object.assign({fromQueue:!0},this.flags)};t.push((s,...r)=>(this._queue[0],s!==null?n.tryCount>this._opts.retries&&(this._queue.shift(),e&&e(s)):(this._queue.shift(),e&&e(null,...r)),n.pending=!1,this._drainQueue())),this._queue.push(n),this._drainQueue()}_drainQueue(t=!1){if(!this.connected||this._queue.length===0)return;const e=this._queue[0];e.pending&&!t||(e.pending=!0,e.tryCount++,this.flags=e.flags,this.emit.apply(this,e.args))}packet(t){t.nsp=this.nsp,this.io._packet(t)}onopen(){typeof this.auth=="function"?this.auth(t=>{this._sendConnectPacket(t)}):this._sendConnectPacket(this.auth)}_sendConnectPacket(t){this.packet({type:le.CONNECT,data:this._pid?Object.assign({pid:this._pid,offset:this._lastOffset},t):t})}onerror(t){this.connected||this.emitReserved("connect_error",t)}onclose(t,e){this.connected=!1,delete this.id,this.emitReserved("disconnect",t,e),this._clearAcks()}_clearAcks(){Object.keys(this.acks).forEach(t=>{if(!this.sendBuffer.some(n=>String(n.id)===t)){const n=this.acks[t];delete this.acks[t],n.withError&&n.call(this,new Error("socket has been disconnected"))}})}onpacket(t){if(t.nsp===this.nsp)switch(t.type){case le.CONNECT:t.data&&t.data.sid?this.onconnect(t.data.sid,t.data.pid):this.emitReserved("connect_error",new Error("It seems you are trying to reach a Socket.IO server in v2.x with a v3.x client, but they are not compatible (more information here: https://socket.io/docs/v3/migrating-from-2-x-to-3-0/)"));break;case le.EVENT:case le.BINARY_EVENT:this.onevent(t);break;case le.ACK:case le.BINARY_ACK:this.onack(t);break;case le.DISCONNECT:this.ondisconnect();break;case le.CONNECT_ERROR:this.destroy();const n=new Error(t.data.message);n.data=t.data.data,this.emitReserved("connect_error",n);break}}onevent(t){const e=t.data||[];t.id!=null&&e.push(this.ack(t.id)),this.connected?this.emitEvent(e):this.receiveBuffer.push(Object.freeze(e))}emitEvent(t){if(this._anyListeners&&this._anyListeners.length){const e=this._anyListeners.slice();for(const n of e)n.apply(this,t)}super.emit.apply(this,t),this._pid&&t.length&&typeof t[t.length-1]=="string"&&(this._lastOffset=t[t.length-1])}ack(t){const e=this;let n=!1;return function(...s){n||(n=!0,e.packet({type:le.ACK,id:t,data:s}))}}onack(t){const e=this.acks[t.id];typeof e=="function"&&(delete this.acks[t.id],e.withError&&t.data.unshift(null),e.apply(this,t.data))}onconnect(t,e){this.id=t,this.recovered=e&&this._pid===e,this._pid=e,this.connected=!0,this.emitBuffered(),this._drainQueue(!0),this.emitReserved("connect")}emitBuffered(){this.receiveBuffer.forEach(t=>this.emitEvent(t)),this.receiveBuffer=[],this.sendBuffer.forEach(t=>{this.notifyOutgoingListeners(t),this.packet(t)}),this.sendBuffer=[]}ondisconnect(){this.destroy(),this.onclose("io server disconnect")}destroy(){this.subs&&(this.subs.forEach(t=>t()),this.subs=void 0),this.io._destroy(this)}disconnect(){return this.connected&&this.packet({type:le.DISCONNECT}),this.destroy(),this.connected&&this.onclose("io client disconnect"),this}close(){return this.disconnect()}compress(t){return this.flags.compress=t,this}get volatile(){return this.flags.volatile=!0,this}timeout(t){return this.flags.timeout=t,this}onAny(t){return this._anyListeners=this._anyListeners||[],this._anyListeners.push(t),this}prependAny(t){return this._anyListeners=this._anyListeners||[],this._anyListeners.unshift(t),this}offAny(t){if(!this._anyListeners)return this;if(t){const e=this._anyListeners;for(let n=0;n<e.length;n++)if(t===e[n])return e.splice(n,1),this}else this._anyListeners=[];return this}listenersAny(){return this._anyListeners||[]}onAnyOutgoing(t){return this._anyOutgoingListeners=this._anyOutgoingListeners||[],this._anyOutgoingListeners.push(t),this}prependAnyOutgoing(t){return this._anyOutgoingListeners=this._anyOutgoingListeners||[],this._anyOutgoingListeners.unshift(t),this}offAnyOutgoing(t){if(!this._anyOutgoingListeners)return this;if(t){const e=this._anyOutgoingListeners;for(let n=0;n<e.length;n++)if(t===e[n])return e.splice(n,1),this}else this._anyOutgoingListeners=[];return this}listenersAnyOutgoing(){return this._anyOutgoingListeners||[]}notifyOutgoingListeners(t){if(this._anyOutgoingListeners&&this._anyOutgoingListeners.length){const e=this._anyOutgoingListeners.slice();for(const n of e)n.apply(this,t.data)}}}function cr(i){i=i||{},this.ms=i.min||100,this.max=i.max||1e4,this.factor=i.factor||2,this.jitter=i.jitter>0&&i.jitter<=1?i.jitter:0,this.attempts=0}cr.prototype.duration=function(){var i=this.ms*Math.pow(this.factor,this.attempts++);if(this.jitter){var t=Math.random(),e=Math.floor(t*this.jitter*i);i=(Math.floor(t*10)&1)==0?i-e:i+e}return Math.min(i,this.max)|0};cr.prototype.reset=function(){this.attempts=0};cr.prototype.setMin=function(i){this.ms=i};cr.prototype.setMax=function(i){this.max=i};cr.prototype.setJitter=function(i){this.jitter=i};class ec extends Ke{constructor(t,e){var n;super(),this.nsps={},this.subs=[],t&&typeof t=="object"&&(e=t,t=void 0),e=e||{},e.path=e.path||"/socket.io",this.opts=e,ao(this,e),this.reconnection(e.reconnection!==!1),this.reconnectionAttempts(e.reconnectionAttempts||1/0),this.reconnectionDelay(e.reconnectionDelay||1e3),this.reconnectionDelayMax(e.reconnectionDelayMax||5e3),this.randomizationFactor((n=e.randomizationFactor)!==null&&n!==void 0?n:.5),this.backoff=new cr({min:this.reconnectionDelay(),max:this.reconnectionDelayMax(),jitter:this.randomizationFactor()}),this.timeout(e.timeout==null?2e4:e.timeout),this._readyState="closed",this.uri=t;const s=e.parser||Jx;this.encoder=new s.Encoder,this.decoder=new s.Decoder,this._autoConnect=e.autoConnect!==!1,this._autoConnect&&this.open()}reconnection(t){return arguments.length?(this._reconnection=!!t,t||(this.skipReconnect=!0),this):this._reconnection}reconnectionAttempts(t){return t===void 0?this._reconnectionAttempts:(this._reconnectionAttempts=t,this)}reconnectionDelay(t){var e;return t===void 0?this._reconnectionDelay:(this._reconnectionDelay=t,(e=this.backoff)===null||e===void 0||e.setMin(t),this)}randomizationFactor(t){var e;return t===void 0?this._randomizationFactor:(this._randomizationFactor=t,(e=this.backoff)===null||e===void 0||e.setJitter(t),this)}reconnectionDelayMax(t){var e;return t===void 0?this._reconnectionDelayMax:(this._reconnectionDelayMax=t,(e=this.backoff)===null||e===void 0||e.setMax(t),this)}timeout(t){return arguments.length?(this._timeout=t,this):this._timeout}maybeReconnectOnOpen(){!this._reconnecting&&this._reconnection&&this.backoff.attempts===0&&this.reconnect()}open(t){if(~this._readyState.indexOf("open"))return this;this.engine=new Od(this.uri,this.opts);const e=this.engine,n=this;this._readyState="opening",this.skipReconnect=!1;const s=Kn(e,"open",function(){n.onopen(),t&&t()}),r=o=>{this.cleanup(),this._readyState="closed",this.emitReserved("error",o),t?t(o):this.maybeReconnectOnOpen()},a=Kn(e,"error",r);if(this._timeout!==!1){const o=this._timeout,l=this.setTimeoutFn(()=>{s(),r(new Error("timeout")),e.close()},o);this.opts.autoUnref&&l.unref(),this.subs.push(()=>{this.clearTimeoutFn(l)})}return this.subs.push(s),this.subs.push(a),this}connect(t){return this.open(t)}onopen(){this.cleanup(),this._readyState="open",this.emitReserved("open");const t=this.engine;this.subs.push(Kn(t,"ping",this.onping.bind(this)),Kn(t,"data",this.ondata.bind(this)),Kn(t,"error",this.onerror.bind(this)),Kn(t,"close",this.onclose.bind(this)),Kn(this.decoder,"decoded",this.ondecoded.bind(this)))}onping(){this.emitReserved("ping")}ondata(t){try{this.decoder.add(t)}catch(e){this.onclose("parse error",e)}}ondecoded(t){ro(()=>{this.emitReserved("packet",t)},this.setTimeoutFn)}onerror(t){this.emitReserved("error",t)}socket(t,e){let n=this.nsps[t];return n?this._autoConnect&&!n.active&&n.connect():(n=new Bd(this,t,e),this.nsps[t]=n),n}_destroy(t){const e=Object.keys(this.nsps);for(const n of e)if(this.nsps[n].active)return;this._close()}_packet(t){const e=this.encoder.encode(t);for(let n=0;n<e.length;n++)this.engine.write(e[n],t.options)}cleanup(){this.subs.forEach(t=>t()),this.subs.length=0,this.decoder.destroy()}_close(){this.skipReconnect=!0,this._reconnecting=!1,this.onclose("forced close")}disconnect(){return this._close()}onclose(t,e){var n;this.cleanup(),(n=this.engine)===null||n===void 0||n.close(),this.backoff.reset(),this._readyState="closed",this.emitReserved("close",t,e),this._reconnection&&!this.skipReconnect&&this.reconnect()}reconnect(){if(this._reconnecting||this.skipReconnect)return this;const t=this;if(this.backoff.attempts>=this._reconnectionAttempts)this.backoff.reset(),this.emitReserved("reconnect_failed"),this._reconnecting=!1;else{const e=this.backoff.duration();this._reconnecting=!0;const n=this.setTimeoutFn(()=>{t.skipReconnect||(this.emitReserved("reconnect_attempt",t.backoff.attempts),!t.skipReconnect&&t.open(s=>{s?(t._reconnecting=!1,t.reconnect(),this.emitReserved("reconnect_error",s)):t.onreconnect()}))},e);this.opts.autoUnref&&n.unref(),this.subs.push(()=>{this.clearTimeoutFn(n)})}}onreconnect(){const t=this.backoff.attempts;this._reconnecting=!1,this.backoff.reset(),this.emitReserved("reconnect",t)}}const Er={};function Ha(i,t){typeof i=="object"&&(t=i,i=void 0),t=t||{};const e=Fx(i,t.path||"/socket.io"),n=e.source,s=e.id,r=e.path,a=Er[s]&&r in Er[s].nsps,o=t.forceNew||t["force new connection"]||t.multiplex===!1||a;let l;return o?l=new ec(n,t):(Er[s]||(Er[s]=new ec(n,t)),l=Er[s]),e.query&&!t.query&&(t.query=e.queryKey),l.socket(e.path,t)}Object.assign(Ha,{Manager:ec,Socket:Bd,io:Ha,connect:Ha});function is(i,t,e){return i+(t-i)*e}function Qx(i,t,e){let n=t-i;for(;n>Math.PI;)n-=Math.PI*2;for(;n<-Math.PI;)n+=Math.PI*2;return i+n*e}class tb{constructor(t,e={}){this.scene=t,this.socket=null,this.connected=!1,this.connecting=!1,this.playerId=null,this.roomCode=null,this.roomInfo=null,this.isHost=!1,this.rooms=[],this.leaderboard=[],this.radioHistory=[],this.remoteBuses=new Map,this.sendAccum=0,this.sendInterval=1/18,this.callbacks={onRooms:e.onRooms||(()=>{}),onRadio:e.onRadio||(()=>{}),onWorldSync:e.onWorldSync||(()=>{}),onConnectionChange:e.onConnectionChange||(()=>{}),onPlayersChange:e.onPlayersChange||(()=>{}),onLeaderboard:e.onLeaderboard||(()=>{})}}connect(){if(!(this.socket&&(this.connected||this.connecting))){this.connecting=!0;try{this.socket=Ha("/omsi-mp",{path:"/socket.io",transports:["websocket","polling"],reconnection:!0,reconnectionAttempts:6,reconnectionDelay:1800,timeout:4500})}catch{this.connecting=!1,this.connected=!1,this.callbacks.onConnectionChange(this.getStatus());return}this.socket.on("connect",()=>{this.connected=!0,this.connecting=!1,this.playerId=this.socket.id,this.callbacks.onConnectionChange(this.getStatus()),this.listRooms()}),this.socket.on("disconnect",()=>{this.connected=!1,this.connecting=!1,this.callbacks.onConnectionChange(this.getStatus())}),this.socket.on("connect_error",()=>{this.connected=!1,this.connecting=!1,this.callbacks.onConnectionChange(this.getStatus())}),this.socket.on("rooms:list",t=>{this.rooms=Array.isArray(t)?t:[],this.callbacks.onRooms(this.rooms)}),this.socket.on("room:players",t=>{t&&(this.isHost=t.hostId===this.playerId,this.roomInfo&&t.hostId&&(this.roomInfo.hostId=t.hostId,this.roomInfo.playerCount=(t.players||[]).length),this._reconcilePlayers(t.players||[]),this.callbacks.onPlayersChange(this.getRemotePlayers(),this.getStatus()))}),this.socket.on("player:joined",t=>{!t||t.id===this.playerId||(this._upsertRemoteState(t),this.callbacks.onPlayersChange(this.getRemotePlayers(),this.getStatus()))}),this.socket.on("player:left",t=>{t&&(this._removeRemoteBus(t.id),this.callbacks.onPlayersChange(this.getRemotePlayers(),this.getStatus()))}),this.socket.on("bus:update",t=>{!t||t.id===this.playerId||this._upsertRemoteState(t)}),this.socket.on("bus:states",t=>{if(!(!t||!Array.isArray(t.states)))for(const e of t.states)e.id!==this.playerId&&this._upsertRemoteState(e)}),this.socket.on("radio:message",t=>{t&&(this.radioHistory.push(t),this.radioHistory.length>50&&this.radioHistory.shift(),this.callbacks.onRadio(t,this.radioHistory))}),this.socket.on("world:state",t=>{t&&(this.roomInfo&&Object.assign(this.roomInfo,t),this.isHost=t.hostId===this.playerId,this.callbacks.onWorldSync(t),this.callbacks.onConnectionChange(this.getStatus()))}),this.socket.on("leaderboard:update",t=>{this.leaderboard=Array.isArray(t?.entries)?t.entries:[],this.callbacks.onLeaderboard(this.leaderboard)})}}disconnect(){this.clearRemoteBuses(),this.roomCode=null,this.roomInfo=null,this.isHost=!1,this.socket&&(this.socket.removeAllListeners(),this.socket.disconnect(),this.socket=null),this.connected=!1,this.connecting=!1,this.callbacks.onConnectionChange(this.getStatus())}leaveRoom(){this.clearRemoteBuses(),this.roomCode=null,this.roomInfo=null,this.isHost=!1,this.leaderboard=[],this.radioHistory=[],this.socket&&this.connected&&this.socket.emit("room:leave"),this.callbacks.onConnectionChange(this.getStatus()),this.callbacks.onPlayersChange([],this.getStatus())}listRooms(){return!this.socket||!this.connected?Promise.resolve([]):new Promise(t=>{this.socket.timeout(3e3).emit("rooms:list",(e,n)=>{!e&&n&&Array.isArray(n.rooms)?(this.rooms=n.rooms,this.callbacks.onRooms(this.rooms),t(this.rooms)):t(this.rooms)})})}createRoom(t={}){return!this.socket||!this.connected?Promise.resolve({ok:!1,error:"Sunucu bağlantısı yok (Çevrimdışı)"}):new Promise(e=>{this.socket.timeout(4500).emit("room:create",t,(n,s)=>{if(n||!s?.ok){e({ok:!1,error:s?.error||"Oda oluşturulamadı"});return}this.roomCode=s.roomCode,this.roomInfo=s.room,this.playerId=s.playerId||this.socket.id,this.isHost=!0,this.radioHistory=Array.isArray(s.radioHistory)?s.radioHistory:[],this._reconcilePlayers(s.players||[]),this.callbacks.onConnectionChange(this.getStatus()),this.callbacks.onPlayersChange(this.getRemotePlayers(),this.getStatus()),e(s)})})}joinRoom(t={}){return!this.socket||!this.connected?Promise.resolve({ok:!1,error:"Sunucu bağlantısı yok (Çevrimdışı)"}):new Promise(e=>{this.socket.timeout(4500).emit("room:join",t,(n,s)=>{if(n||!s?.ok){e({ok:!1,error:s?.error||"Odaya katılınamadı"});return}this.roomCode=s.roomCode,this.roomInfo=s.room,this.playerId=s.playerId||this.socket.id,this.isHost=s.room?.hostId===this.playerId,this.radioHistory=Array.isArray(s.radioHistory)?s.radioHistory:[],this._reconcilePlayers(s.players||[]),this.callbacks.onConnectionChange(this.getStatus()),this.callbacks.onPlayersChange(this.getRemotePlayers(),this.getStatus()),e(s)})})}sendRadio(t){if(!this.socket||!this.connected||!this.roomCode)return!1;const e=String(t||"").trim();return e?(this.socket.emit("radio:send",{text:e}),!0):!1}updateWorld(t={}){return!this.socket||!this.connected||!this.roomCode?!1:(this.socket.emit("world:update",t),!0)}syncLocalState(t,e){!this.socket||!this.connected||!this.roomCode||!t||(this.sendAccum+=e,!(this.sendAccum<this.sendInterval)&&(this.sendAccum=0,this.socket.emit("bus:state",{x:Number(t.x)||0,y:Number(t.y)||0,z:Number(t.z)||0,yaw:Number(t.yaw)||0,articulationAngleRad:Number(t.articulationAngleRad)||0,speedKmh:Number(t.speedKmh)||0,steerAngleRad:Number(t.steerAngleRad)||0,doors:Array.isArray(t.doorStates)?t.doorStates:Array.isArray(t.doors)?t.doors:[0,0,0],lightsOn:!!t.lightsOn,indicators:Number(t.indicators)||0,hazardOn:!!t.hazardOn,ibisLine:String(t.ibisLine||""),ibisDest:String(t.ibisDest||""),busId:t.busId||"ng272",liveryId:t.liveryId||"bvg1989",routeId:t.routeId||"line5_out",delaySec:Number(t.delaySec)||0,score:Number(t.score)||0,passengers:Number(t.passengers)||0})))}updateRemoteBuses(t){const e=Math.min(Math.max(t||.016,0),.1),n=1-Math.exp(-10*e);for(const s of this.remoteBuses.values()){const{smooth:r,target:a,model:o}=s;r.x=is(r.x,a.x,n),r.y=is(r.y,a.y,n),r.z=is(r.z,a.z,n),r.yaw=Qx(r.yaw,a.yaw,n),r.articulationAngleRad=is(r.articulationAngleRad,a.articulationAngleRad,n),r.speedKmh=is(r.speedKmh,a.speedKmh,n),r.steerAngleRad=is(r.steerAngleRad,a.steerAngleRad,n);for(let l=0;l<3;l++)r.doors[l]=is(r.doors[l]||0,a.doors[l]||0,n);if(o){o.root.position.set(r.x,r.y,r.z),o.root.rotation.set(0,r.yaw,0),typeof o.updateVisuals=="function"&&o.updateVisuals({x:r.x,y:r.y,z:r.z,yaw:r.yaw,speedMs:r.speedKmh/3.6,speedKmh:r.speedKmh,articulationAngleRad:r.articulationAngleRad,steerAngleRad:r.steerAngleRad,doorStates:r.doors,lightsOn:a.lightsOn,indicators:a.indicators,hazardOn:a.hazardOn,pitch:0,roll:0,kneelingAmount:0,wipersLevel:0,brake:a.speedKmh<.2?.2:0,gear:a.speedKmh<-.5?"R":"D"},e);const l=`${a.ibisLine}|${a.ibisDest}`;l!==s.lastDisplayKey&&typeof o.setDestinationDisplay=="function"&&(s.lastDisplayKey=l,o.setDestinationDisplay({line:a.ibisLine||"",destName:a.ibisDest||"BVG",destSubtitle:"",nextStop:"",isRollband:s.busId==="sd200"}))}}}_reconcilePlayers(t){const e=new Set;for(const n of t)n.id!==this.playerId&&(e.add(n.id),this._upsertRemoteState(n));for(const n of Array.from(this.remoteBuses.keys()))e.has(n)||this._removeRemoteBus(n)}_upsertRemoteState(t){if(!t||!t.id||t.id===this.playerId)return;const e=Array.isArray(t.doors)?t.doors:[0,0,0];let n=this.remoteBuses.get(t.id);const s=n&&n.busId!==(t.busId||n.busId);if(!n||s){n&&this._removeRemoteBus(t.id);const r=Ks(t.busId||"ng272"),a=$l(t.liveryId||r.defaultLivery);let o=null;if(this.scene)try{o=Md(r,a,{isRemote:!0}),typeof o.setPlayerNameplate=="function"&&o.setPlayerNameplate(t.name||"Sürücü"),o.root.position.set(Number(t.x)||0,Number(t.y)||0,Number(t.z)||0),o.root.rotation.set(0,Number(t.yaw)||0,0),this.scene.add(o.root)}catch(l){console.warn("[MP] Remote bus creation skipped:",l)}n={id:t.id,name:t.name||"BVG Sürücü",busId:t.busId||"ng272",liveryId:t.liveryId||a.id,routeId:t.routeId||"",model:o,lastDisplayKey:"",smooth:{x:Number(t.x)||0,y:Number(t.y)||0,z:Number(t.z)||0,yaw:Number(t.yaw)||0,articulationAngleRad:Number(t.articulationAngleRad)||0,speedKmh:Number(t.speedKmh)||0,steerAngleRad:Number(t.steerAngleRad)||0,doors:[...e]},target:{x:Number(t.x)||0,y:Number(t.y)||0,z:Number(t.z)||0,yaw:Number(t.yaw)||0,articulationAngleRad:Number(t.articulationAngleRad)||0,speedKmh:Number(t.speedKmh)||0,steerAngleRad:Number(t.steerAngleRad)||0,doors:[...e],lightsOn:!!t.lightsOn,indicators:Number(t.indicators)||0,hazardOn:!!t.hazardOn,ibisLine:String(t.ibisLine||""),ibisDest:String(t.ibisDest||""),delaySec:Number(t.delaySec)||0,score:Number(t.score)||0,passengers:Number(t.passengers)||0}},this.remoteBuses.set(t.id,n);return}t.liveryId&&t.liveryId!==n.liveryId&&n.model?.setLivery&&(n.liveryId=t.liveryId,n.model.setLivery($l(t.liveryId))),n.name=t.name||n.name,n.routeId=t.routeId||n.routeId,n.target.x=Number(t.x)??n.target.x,n.target.y=Number(t.y)??n.target.y,n.target.z=Number(t.z)??n.target.z,n.target.yaw=Number(t.yaw)??n.target.yaw,n.target.articulationAngleRad=Number(t.articulationAngleRad)||0,n.target.speedKmh=Number(t.speedKmh)||0,n.target.steerAngleRad=Number(t.steerAngleRad)||0,n.target.doors=[...e],n.target.lightsOn=!!t.lightsOn,n.target.indicators=Number(t.indicators)||0,n.target.hazardOn=!!t.hazardOn,n.target.ibisLine=String(t.ibisLine||""),n.target.ibisDest=String(t.ibisDest||""),n.target.delaySec=Number(t.delaySec)||0,n.target.score=Number(t.score)||0,n.target.passengers=Number(t.passengers)||0}_removeRemoteBus(t){const e=this.remoteBuses.get(t);e&&(e.model&&this.scene&&(this.scene.remove(e.model.root),typeof e.model.dispose=="function"&&e.model.dispose()),this.remoteBuses.delete(t))}clearRemoteBuses(){for(const t of Array.from(this.remoteBuses.keys()))this._removeRemoteBus(t)}getStatus(){return{connected:this.connected,connecting:this.connecting,playerId:this.playerId,roomCode:this.roomCode,roomInfo:this.roomInfo,isHost:this.isHost,onlineCount:this.roomCode?1+this.remoteBuses.size:0}}getRemotePlayers(){return Array.from(this.remoteBuses.values()).map(t=>({id:t.id,name:t.name,busId:t.busId,liveryId:t.liveryId,routeId:t.routeId,x:t.smooth.x,z:t.smooth.z,yaw:t.smooth.yaw,speedKmh:t.target.speedKmh,ibisLine:t.target.ibisLine,ibisDest:t.target.ibisDest,delaySec:t.target.delaySec,score:t.target.score,passengers:t.target.passengers}))}getLeaderboard(){return this.leaderboard}dispose(){this.disconnect()}}const eb=[{id:"clear",icon:"☀️",key:"weatherClear"},{id:"overcast",icon:"☁️",key:"weatherOvercast"},{id:"rain",icon:"🌧️",key:"weatherRain"},{id:"storm",icon:"⛈️",key:"weatherStorm"},{id:"fog",icon:"🌫️",key:"weatherFog"},{id:"snow",icon:"❄️",key:"weatherSnow"}],nb=[{id:"spring",icon:"🌸",key:"seasonSpring"},{id:"summer",icon:"☀️",key:"seasonSummer"},{id:"autumn",icon:"🍂",key:"seasonAutumn"},{id:"winter",icon:"❄️",key:"seasonWinter"}],ib=[{id:"arcade",key:"realismArcade"},{id:"realistic",key:"realismRealistic"},{id:"pro",key:"realismPro"}],Fd=[{keys:"W / S  or  ↑ / ↓",tr:"Gaz / Fren",de:"Gas / Bremse",en:"Throttle / Brake"},{keys:"A / D  or  ← / →",tr:"Direksiyon (Sol / Sağ)",de:"Lenkung (Links / Rechts)",en:"Steering (Left / Right)"},{keys:"E",tr:"Ana Elektrik / Akü Şalteri",de:"Hauptschalter / Elektrik",en:"Master Battery / Electric"},{keys:"M",tr:"Motor Marş / Stop",de:"Motor Anlasser / Aus",en:"Engine Starter / Stop"},{keys:"Space",tr:"El Freni (Park Freni)",de:"Feststellbremse",en:"Parking Brake"},{keys:"B",tr:"Durak Freni (Haltestellenbremse)",de:"Haltestellenbremse",en:"Bus Stop Brake"},{keys:"1 / 2 / 3",tr:"Kapı D1 / D2 / D3 Aç-Kapat",de:"Tür D1 / D2 / D3",en:"Door D1 / D2 / D3 Toggle"},{keys:"N",tr:"Çömelme (Kneeling)",de:"Kneeling (Absenken)",en:"Kneeling Suspension"},{keys:"L",tr:"Farlar (Aç / Kapat)",de:"Scheinwerfer",en:"Headlights"},{keys:"Z / C",tr:"Sol / Sağ Sinyal",de:"Blinker Links / Rechts",en:"Left / Right Indicator"},{keys:"X",tr:"Dörtlü Flaşör",de:"Warnblinker",en:"Hazard Lights"},{keys:"V",tr:"Silecek Hızı (0 / 1 / 2)",de:"Scheibenwischer",en:"Wipers Speed (0 / 1 / 2)"},{keys:"H / G",tr:"Kalorifer / Cam Çözücü",de:"Heizung / Entfroster",en:"Heater / Defroster"},{keys:"F",tr:"Korna (Basılı tut)",de:"Hupe (Halten)",en:"Horn (Hold)"},{keys:"Tab",tr:"Kamera Modu Değiştir",de:"Kamera wechseln",en:"Cycle Camera Mode"},{keys:"I / T / P / U",tr:"IBIS / Bilet / Tarife / Telsiz-Radar",de:"IBIS / Fahrk. / Fahrpl. / Funk",en:"IBIS / Tickets / Timetable / MP"},{keys:"Shift + 1..5",tr:"Hızlı Bilet Seçimi",de:"Schnellwahl Fahrkarte",en:"Quick Ticket Select"},{keys:"Q / R  (or  Shift+↑/↓)",tr:"Vites Düşür / Yükselt (Manuel)",de:"Gang runter / hoch",en:"Shift Down / Up (Manual)"},{keys:"Ctrl + 1 / 2 / 3",tr:"Retarder Kademesi",de:"Retarder-Stufe",en:"Retarder Level"},{keys:"K",tr:"Kabin İç Aydınlatma",de:"Innenbeleuchtung",en:"Cabin Lights"},{keys:"F1 / Esc",tr:"Yardım / Menü",de:"Hilfe / Menü",en:"Help / Menu"}];function Da(i){const t=Math.floor((i%24+24)%24),e=Math.round((i-Math.floor(i))*60)%60;return`${String(t).padStart(2,"0")}:${String(e).padStart(2,"0")}`}function sb(){try{const i=localStorage.getItem("omsi2_career_v1"),t=i?JSON.parse(i):[];return Array.isArray(t)?t:[]}catch{return[]}}class rb{constructor(t,e,n={}){this.rootEl=t,this.state={lang:e.lang||"tr",tab:"play",mapId:e.mapId||"spandau",year:e.year||1989,month:e.month||10,busId:e.busId||"ng272",liveryId:e.liveryId||"bvg1989",routeId:e.routeId||"line5_out",weather:e.weather||"clear",season:e.season||"autumn",hour:e.hour??10.5,realism:e.realism||"realistic",gearboxMode:e.gearboxMode||"auto",autoTicket:!!e.autoTicket,randomFailures:!!e.randomFailures,helperArrows:e.helperArrows!==!1,playerName:e.playerName||localStorage.getItem("omsi2_driver_name")||"Kaptan",roomName:"Spandau Akşam Seferi",roomPrivate:!1,joinCode:"SPANDAU-1",mpMessage:""},this.mpStatus={connected:!1,roomCode:null,onlineCount:0},this.rooms=[],this.visible=!0,this.callbacks={onLangChange:n.onLangChange||(()=>{}),onStartSolo:n.onStartSolo||(()=>{}),onCreateRoom:n.onCreateRoom||(async()=>({ok:!1})),onJoinRoom:n.onJoinRoom||(async()=>({ok:!1})),onRefreshRooms:n.onRefreshRooms||(()=>{}),onConfigChange:n.onConfigChange||(()=>{})},this.el=document.createElement("div"),this.el.className="omsi-launcher-overlay",this.rootEl.appendChild(this.el),this.render()}getConfig(){return{lang:this.state.lang,mapId:this.state.mapId,year:this.state.year,month:this.state.month,busId:this.state.busId,liveryId:this.state.liveryId,routeId:this.state.routeId,weather:this.state.weather,season:this.state.season,hour:this.state.hour,realism:this.state.realism,gearboxMode:this.state.gearboxMode,autoTicket:this.state.autoTicket,randomFailures:this.state.randomFailures,helperArrows:this.state.helperArrows,playerName:this.state.playerName}}setMpStatus(t,e){t&&(this.mpStatus=t),Array.isArray(e)&&(this.rooms=e),this.visible&&(this.state.tab==="mp"||this.el.querySelector("[data-mp-badge]"))&&(this._updateMpBadge(),this.state.tab==="mp"&&this.render())}setRooms(t){this.rooms=Array.isArray(t)?t:[],this.visible&&this.state.tab==="mp"&&this.render()}show(t){t&&(this.state.tab=t),this.visible=!0,this.el.classList.remove("hidden"),this.render()}hide(){this.visible=!1,this.el.classList.add("hidden")}_updateMpBadge(){const t=this.el.querySelector("[data-mp-badge]");t&&(this.mpStatus.connected?(t.className="launcher-status online",t.innerHTML=`<span class="dot"></span> Sunucu Çevrimiçi${this.mpStatus.roomCode?` • ${this.mpStatus.roomCode}`:""}`):(t.className="launcher-status offline",t.innerHTML='<span class="dot"></span> Çevrimdışı / Solo Hazır'))}_chronoBadgeInfo(){const t=Ac(this.state.year,this.state.month),e=this.state.lang;return t==="preWall"?{cls:"prewall",text:kt("chronoPreWall",e),dateLabel:`${String(this.state.month).padStart(2,"0")}/${this.state.year}`}:t==="mauerfall"?{cls:"mauerfall",text:kt("chronoFall",e),dateLabel:`${String(this.state.month).padStart(2,"0")}/${this.state.year}`}:{cls:"unified",text:kt("chronoUnified",e),dateLabel:`${String(this.state.month).padStart(2,"0")}/${this.state.year}`}}_ensureValidRoute(){const t=Jn(this.state.mapId);t.routes.some(e=>e.id===this.state.routeId)||(this.state.routeId=t.routes[0].id)}_renderPlayTab(){const t=this.state.lang,e=Jn(this.state.mapId),n=Ks(this.state.busId),s=this._chronoBadgeInfo(),r=dy.map(u=>`
      <button type="button" class="sel-card ${u.id===this.state.mapId?"active":""}" data-map="${u.id}">
        <div class="sel-card-title">${ls(u.name,t)}</div>
        <div class="sel-card-sub">${ls(u.description,t)}</div>
        <div class="sel-card-meta">
          <span>${u.routes.length} ${kt("route",t)}</span>
          ${u.hasChrono?'<span class="pill-mini amber">CHRONO 1986–1994</span>':'<span class="pill-mini green">KLASİK</span>'}
        </div>
      </button>
    `).join(""),a=(this.state.year-1986)*12+(this.state.month-1),o=e.hasChrono?`
      <div class="launcher-panel chrono-panel ${s.cls}">
        <div class="panel-head-row">
          <span class="section-label">${kt("chronoYear",t)}</span>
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
          ${e.routes.map(u=>{const d=Gn(e.id,u.id,this.state.year,this.state.month);return`<span class="line-chip" style="border-color:${d.color};background:${d.color}22">${d.line} → ${d.destName}</span>`}).join("")}
        </div>
      </div>
    `:"",l=ey.map(u=>`
      <button type="button" class="sel-card bus-card ${u.id===this.state.busId?"active":""}" data-bus="${u.id}">
        <div class="sel-card-top">
          <span class="sel-card-title">${u.shortName}</span>
          <span class="pill-mini">${u.year}</span>
        </div>
        <div class="sel-card-cat">${ls(u.category,t)}</div>
        <div class="sel-card-specs">
          <span>${u.length.toFixed(1)}m</span>
          <span>${u.doors} kapı</span>
          <span>${u.displayType==="rollband"?"Rollband":"ANNAX LED"}</span>
          ${u.articulated?'<span class="pill-mini amber">Körüklü</span>':""}
          ${u.doubleDecker?'<span class="pill-mini blue">2 Kat</span>':""}
        </div>
        <div class="sel-card-sub">${ls(u.description,t)}</div>
      </button>
    `).join(""),c=ny.map(u=>`
      <button type="button" class="livery-swatch ${u.id===this.state.liveryId?"active":""}" data-livery="${u.id}" title="${ls(u.name,t)}">
        <span class="swatch-colors">
          <span style="background:${u.primary}"></span>
          <span style="background:${u.stripe}"></span>
          <span style="background:${u.secondary}"></span>
        </span>
        <span class="swatch-name">${ls(u.name,t)}</span>
      </button>
    `).join(""),h=e.routes.map(u=>{const d=Gn(e.id,u.id,this.state.year,this.state.month);return`
        <button type="button" class="route-card ${u.id===this.state.routeId?"active":""}" data-route="${u.id}">
          <span class="route-num" style="background:${d.color}">${d.line}</span>
          <div class="route-info">
            <div class="route-dest">${d.destName}</div>
            <div class="route-sub">${d.destSubtitle||""} • ${d.stops.length} durak • ${d.distanceKm} km</div>
          </div>
          <span class="route-ibis">IBIS ${d.ibisCode}</span>
        </button>
      `}).join("");return`
      <div class="launcher-grid">
        <div class="launcher-col">
          <div class="launcher-panel">
            <div class="section-label">${kt("selectMap",t)}</div>
            <div class="cards-2">${r}</div>
          </div>
          ${o}
          <div class="launcher-panel">
            <div class="section-label">${kt("selectRoute",t)}</div>
            <div class="route-list">${h}</div>
          </div>
        </div>

        <div class="launcher-col">
          <div class="launcher-panel">
            <div class="section-label">${kt("selectBus",t)}</div>
            <div class="cards-2">${l}</div>
          </div>

          <div class="launcher-panel">
            <div class="section-label">${kt("selectLivery",t)}</div>
            <div class="livery-grid">${c}</div>
          </div>

          <div class="launcher-panel env-panel">
            <div class="env-row">
              <div>
                <div class="section-label">${kt("selectWeather",t)}</div>
                <div class="chip-group">
                  ${eb.map(u=>`
                    <button type="button" class="chip-btn ${u.id===this.state.weather?"active":""}" data-weather="${u.id}">
                      ${u.icon} ${kt(u.key,t)}
                    </button>
                  `).join("")}
                </div>
              </div>
              <div>
                <div class="section-label">${kt("selectSeason",t)}</div>
                <div class="chip-group">
                  ${nb.map(u=>`
                    <button type="button" class="chip-btn ${u.id===this.state.season?"active":""}" data-season="${u.id}">
                      ${u.icon} ${kt(u.key,t)}
                    </button>
                  `).join("")}
                </div>
              </div>
            </div>

            <div class="time-row">
              <div class="panel-head-row">
                <span class="section-label">${kt("selectTime",t)}</span>
                <span class="clock-preview">${Da(this.state.hour)}</span>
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
                <div class="section-label">${kt("realismPreset",t)}</div>
                <select id="realism-select" class="omsi-select">
                  ${ib.map(u=>`<option value="${u.id}" ${u.id===this.state.realism?"selected":""}>${kt(u.key,t)}</option>`).join("")}
                </select>
              </div>
              ${n.hasManualOption?`
              <div class="realism-col">
                <div class="section-label">${kt("gearbox",t)}</div>
                <select id="gearbox-select" class="omsi-select">
                  <option value="auto" ${this.state.gearboxMode==="auto"?"selected":""}>${kt("autoGear",t)}</option>
                  <option value="manual" ${this.state.gearboxMode==="manual"?"selected":""}>${kt("manualGear",t)}</option>
                </select>
              </div>`:""}
            </div>

            <div class="toggle-grid">
              <label class="omsi-toggle">
                <input type="checkbox" id="chk-auto-ticket" ${this.state.autoTicket?"checked":""} />
                <span>${kt("autoTicket",t)}</span>
              </label>
              <label class="omsi-toggle">
                <input type="checkbox" id="chk-failures" ${this.state.randomFailures?"checked":""} />
                <span>${kt("randomFailures",t)}</span>
              </label>
              <label class="omsi-toggle">
                <input type="checkbox" id="chk-arrows" ${this.state.helperArrows?"checked":""} />
                <span>${kt("helperArrows",t)}</span>
              </label>
            </div>
          </div>
        </div>
      </div>

      <div class="launcher-footer">
        <button type="button" class="btn-secondary" id="btn-goto-mp">🌐 ${kt("joinOrCreate",t)}</button>
        <button type="button" class="btn-primary-launch" id="btn-start-solo">▶ ${kt("startSolo",t)}</button>
      </div>
    `}_renderMpTab(){const t=this.state.lang,e=this.rooms.length?this.rooms.map(n=>`
        <div class="mp-room-row">
          <div>
            <div class="mp-room-name">${n.name} <span class="pill-mini amber">${n.code}</span></div>
            <div class="mp-room-meta">${n.mapId==="grundorf"?"Grundorf":"Berlin-Spandau"} • ${n.month}/${n.year} • ${n.weather} • ${Da(n.hour)}</div>
          </div>
          <div class="mp-room-actions">
            <span class="mp-count">${n.playerCount}/${n.maxPlayers}</span>
            <button type="button" class="btn-small-primary" data-join-code="${n.code}">${kt("joinRoom",t)}</button>
          </div>
        </div>
      `).join(""):`<div class="mp-empty">${this.mpStatus.connected?kt("noRooms",t):kt("offlineFallback",t)}</div>`;return`
      <div class="mp-lobby-wrap">
        <div class="launcher-panel">
          <div class="panel-head-row">
            <span class="section-label">${kt("playerName",t)}</span>
            <button type="button" class="mini-btn" id="btn-refresh-rooms">↻ Yenile</button>
          </div>
          <div class="mp-inline-row">
            <input type="text" id="mp-player-name" class="omsi-input" maxlength="24" value="${this.state.playerName}" placeholder="BVG Kaptan" />
            <input type="text" id="mp-join-code" class="omsi-input code-input" maxlength="12" value="${this.state.joinCode}" placeholder="SPANDAU-1" />
            <button type="button" class="btn-secondary" id="btn-join-code">${kt("joinRoom",t)}</button>
          </div>
          ${this.state.mpMessage?`<div class="mp-msg">${this.state.mpMessage}</div>`:""}
        </div>

        <div class="launcher-grid mp-grid">
          <div class="launcher-panel">
            <div class="section-label">${kt("publicRooms",t)}</div>
            <div class="mp-rooms-list">${e}</div>
          </div>

          <div class="launcher-panel">
            <div class="section-label">${kt("createRoom",t)}</div>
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
                Otobüs: <b>${Ks(this.state.busId).shortName}</b> • Hava: <b>${this.state.weather}</b> • Saat: <b>${Da(this.state.hour)}</b>
              </div>
              <button type="button" class="btn-primary-launch full" id="btn-create-room">+ ${kt("createRoom",t)}</button>
            </div>
          </div>
        </div>
      </div>
    `}_renderControlsTab(){const t=this.state.lang;return`
      <div class="launcher-panel controls-panel">
        <div class="section-label">${kt("tabControls",t)}</div>
        <table class="controls-table">
          <thead>
            <tr>
              <th>Tuş / Key</th>
              <th>Açıklama / Description</th>
            </tr>
          </thead>
          <tbody>
            ${Fd.map(e=>`
              <tr>
                <td><kbd>${e.keys}</kbd></td>
                <td>${e[t]||e.tr}</td>
              </tr>
            `).join("")}
          </tbody>
        </table>
      </div>
    `}_renderCareerTab(){const t=this.state.lang,e=sb();if(!e.length)return`
        <div class="launcher-panel career-empty">
          <h3>🏁 ${kt("tabCareer",t)}</h3>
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
        <div class="section-label">${kt("auswertungTitle",t)}</div>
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
              <h1 class="brand-title">${kt("appTitle",t)}</h1>
              <div class="brand-sub">${kt("appSubtitle",t)}</div>
            </div>
          </div>

          <div class="header-right">
            <div data-mp-badge class="launcher-status ${this.mpStatus.connected?"online":"offline"}">
              <span class="dot"></span> ${this.mpStatus.connected?"Sunucu Çevrimiçi":"Çevrimdışı / Solo Hazır"}
            </div>
            <div class="lang-switch">
              ${_y.map(n=>`
                <button type="button" class="lang-btn ${n.code===t?"active":""}" data-lang="${n.code}">${n.code.toUpperCase()}</button>
              `).join("")}
            </div>
          </div>
        </header>

        <nav class="launcher-tabs">
          <button type="button" class="tab-btn ${this.state.tab==="play"?"active":""}" data-tab="play">🚌 ${kt("tabPlay",t)}</button>
          <button type="button" class="tab-btn ${this.state.tab==="mp"?"active":""}" data-tab="mp">🌐 ${kt("tabMultiplayer",t)}</button>
          <button type="button" class="tab-btn ${this.state.tab==="controls"?"active":""}" data-tab="controls">⌨️ ${kt("tabControls",t)}</button>
          <button type="button" class="tab-btn ${this.state.tab==="career"?"active":""}" data-tab="career">🏆 ${kt("tabCareer",t)}</button>
        </nav>

        <div class="launcher-body">${e}</div>
      </div>
    `,this._bindEvents()}_bindEvents(){this.el.querySelectorAll("[data-lang]").forEach(v=>{v.addEventListener("click",()=>{this.state.lang=v.dataset.lang,this.callbacks.onLangChange(this.state.lang),this.render()})}),this.el.querySelectorAll("[data-tab]").forEach(v=>{v.addEventListener("click",()=>{this.state.tab=v.dataset.tab,this.state.tab==="mp"&&this.callbacks.onRefreshRooms(),this.render()})}),this.el.querySelectorAll("[data-map]").forEach(v=>{v.addEventListener("click",()=>{this.state.mapId=v.dataset.map;const y=Jn(this.state.mapId);this.state.year=y.defaultYear,this.state.month=y.defaultMonth,this._ensureValidRoute(),this.callbacks.onConfigChange(this.getConfig()),this.render()})});const t=this.el.querySelector("#chrono-slider");t&&(t.addEventListener("input",()=>{const v=Number(t.value);this.state.year=1986+Math.floor(v/12),this.state.month=v%12+1,this.render()}),t.addEventListener("change",()=>{this.callbacks.onConfigChange(this.getConfig())})),this.el.querySelectorAll("[data-bus]").forEach(v=>{v.addEventListener("click",()=>{this.state.busId=v.dataset.bus;const y=Ks(this.state.busId);this.state.liveryId=y.defaultLivery||this.state.liveryId,y.hasManualOption||(this.state.gearboxMode="auto"),this.callbacks.onConfigChange(this.getConfig()),this.render()})}),this.el.querySelectorAll("[data-livery]").forEach(v=>{v.addEventListener("click",()=>{this.state.liveryId=v.dataset.livery,this.callbacks.onConfigChange(this.getConfig()),this.render()})}),this.el.querySelectorAll("[data-route]").forEach(v=>{v.addEventListener("click",()=>{this.state.routeId=v.dataset.route,this.callbacks.onConfigChange(this.getConfig()),this.render()})}),this.el.querySelectorAll("[data-weather]").forEach(v=>{v.addEventListener("click",()=>{this.state.weather=v.dataset.weather,this.callbacks.onConfigChange(this.getConfig()),this.render()})}),this.el.querySelectorAll("[data-season]").forEach(v=>{v.addEventListener("click",()=>{this.state.season=v.dataset.season,this.callbacks.onConfigChange(this.getConfig()),this.render()})});const e=this.el.querySelector("#hour-slider");e&&e.addEventListener("input",()=>{this.state.hour=Number(e.value);const v=this.el.querySelector(".clock-preview");v&&(v.textContent=Da(this.state.hour))}),this.el.querySelectorAll("[data-hour]").forEach(v=>{v.addEventListener("click",()=>{this.state.hour=Number(v.dataset.hour),this.render()})});const n=this.el.querySelector("#realism-select");n&&n.addEventListener("change",()=>{this.state.realism=n.value,this.state.realism==="arcade"?(this.state.autoTicket=!0,this.state.randomFailures=!1,this.state.helperArrows=!0):this.state.realism==="pro"?(this.state.autoTicket=!1,this.state.randomFailures=!0,this.state.helperArrows=!1):(this.state.autoTicket=!1,this.state.randomFailures=!1,this.state.helperArrows=!0),this.render()});const s=this.el.querySelector("#gearbox-select");s&&s.addEventListener("change",()=>{this.state.gearboxMode=s.value});const r=this.el.querySelector("#chk-auto-ticket");r&&r.addEventListener("change",()=>{this.state.autoTicket=r.checked});const a=this.el.querySelector("#chk-failures");a&&a.addEventListener("change",()=>{this.state.randomFailures=a.checked});const o=this.el.querySelector("#chk-arrows");o&&o.addEventListener("change",()=>{this.state.helperArrows=o.checked});const l=this.el.querySelector("#btn-start-solo");l&&l.addEventListener("click",()=>this.callbacks.onStartSolo(this.getConfig()));const c=this.el.querySelector("#btn-goto-mp");c&&c.addEventListener("click",()=>{this.state.tab="mp",this.callbacks.onRefreshRooms(),this.render()});const h=this.el.querySelector("#mp-player-name");h&&h.addEventListener("input",()=>{this.state.playerName=h.value;try{localStorage.setItem("omsi2_driver_name",this.state.playerName)}catch{}});const u=this.el.querySelector("#mp-join-code");u&&u.addEventListener("input",()=>{this.state.joinCode=u.value.toUpperCase()});const d=this.el.querySelector("#mp-room-name");d&&d.addEventListener("input",()=>{this.state.roomName=d.value});const f=this.el.querySelector("#mp-room-private");f&&f.addEventListener("change",()=>{this.state.roomPrivate=f.checked});const g=this.el.querySelector("#btn-refresh-rooms");g&&g.addEventListener("click",()=>this.callbacks.onRefreshRooms());const _=this.el.querySelector("#btn-create-room");_&&_.addEventListener("click",async()=>{this.state.mpMessage="Oda oluşturuluyor...",this.render();const v=await this.callbacks.onCreateRoom({...this.getConfig(),name:this.state.roomName,isPrivate:this.state.roomPrivate});v?.ok||(this.state.mpMessage=v?.error||"Oda oluşturulamadı",this.render())});const m=async v=>{this.state.mpMessage=`${v} odasına bağlanılıyor...`,this.render();const y=await this.callbacks.onJoinRoom({...this.getConfig(),roomCode:v});y?.ok||(this.state.mpMessage=y?.error||"Odaya katılınamadı",this.render())},p=this.el.querySelector("#btn-join-code");p&&p.addEventListener("click",()=>m(this.state.joinCode||"SPANDAU-1")),this.el.querySelectorAll("[data-join-code]").forEach(v=>{v.addEventListener("click",()=>m(v.dataset.joinCode))})}}function Jo(i){const t=(Math.floor(i)%86400+86400)%86400,e=Math.floor(t/3600),n=Math.floor(t%3600/60),s=t%60;return`${String(e).padStart(2,"0")}:${String(n).padStart(2,"0")}:${String(s).padStart(2,"0")}`}class ab{constructor(t,e={}){this.rootEl=t,this.lang="tr",this.visible=!1,this.drawers={ibis:!1,ticket:!1,timetable:!1},this.mirrorsVisible=!1,this.helpVisible=!1,this.ticketMsgTimer=0,this.ticketFeedback="",this.callbacks={onQuickStart:e.onQuickStart||(()=>{}),onCycleCamera:e.onCycleCamera||(()=>{}),onToggleArrows:e.onToggleArrows||(()=>{}),onRepair:e.onRepair||(()=>{}),onFinishShift:e.onFinishShift||(()=>{}),onOpenMenu:e.onOpenMenu||(()=>{}),onToggleMirrors:e.onToggleMirrors||(()=>{}),onToggleMp:e.onToggleMp||(()=>{}),onSwitchAction:e.onSwitchAction||(()=>{}),onIbisKey:e.onIbisKey||(()=>{}),onIbisAuto:e.onIbisAuto||(()=>{}),onTicketSelect:e.onTicketSelect||(()=>{}),onCoinAdd:e.onCoinAdd||(()=>{}),onCoinClear:e.onCoinClear||(()=>{}),onTicketIssue:e.onTicketIssue||(()=>{}),onToggleAutoTicket:e.onToggleAutoTicket||(()=>{}),onRestartShift:e.onRestartShift||(()=>{})},this.el=document.createElement("div"),this.el.className="omsi-hud hidden",this.el.innerHTML=this._buildMarkup(),this.rootEl.appendChild(this.el),this.fogEl=this.el.querySelector("[data-fog-overlay]"),this.frostEl=this.el.querySelector("[data-frost-overlay]"),this.toastLayer=this.el.querySelector("[data-toasts]"),this.speedCanvas=this.el.querySelector("[data-gauge-speed]"),this.rpmCanvas=this.el.querySelector("[data-gauge-rpm]"),this.mirrorLeft=this.el.querySelector("[data-mirror-left]"),this.mirrorRight=this.el.querySelector("[data-mirror-right]"),this.mirrorInner=this.el.querySelector("[data-mirror-inner]"),this._bindEvents()}_buildMarkup(){return`
      <!-- Windshield Fog / Frost Effect -->
      <div class="windshield-fog" data-fog-overlay></div>
      <div class="windshield-frost" data-frost-overlay></div>

      <!-- Optional Live Mirrors Strip -->
      <div class="mirrors-strip hidden" data-mirrors-strip>
        <div class="mirror-box"><span>Sol Ayna</span><canvas data-mirror-left width="180" height="96"></canvas></div>
        <div class="mirror-box"><span>İç Ayna</span><canvas data-mirror-inner width="160" height="70"></canvas></div>
        <div class="mirror-box"><span>Sağ Ayna</span><canvas data-mirror-right width="180" height="96"></canvas></div>
      </div>

      <!-- TOP STRIP -->
      <header class="hud-top">
        <div class="hud-top-left">
          <div class="hud-line-pill">
            <span class="hud-line-num" data-line>--</span>
            <span class="hud-dest" data-dest>IBIS Hazır</span>
          </div>
          <div class="hud-stop-pill">
            <span class="hud-stop-label">Sonraki:</span>
            <span class="hud-stop-name" data-next-stop>-</span>
            <span class="wagen-haelt-lamp" data-wagen-haelt>WAGEN HÄLT</span>
          </div>
          <div class="hud-delay-badge ontime" data-delay>0s</div>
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
          <button type="button" class="hud-btn accent" data-act="quickStart" title="Motor + IBIS Hızlı Başlat">⚡ Hızlı Başlat</button>
          <button type="button" class="hud-btn" data-act="camera" title="Tab">🎥</button>
          <button type="button" class="hud-btn" data-act="mirrors" title="Aynalar">🪞</button>
          <button type="button" class="hud-btn" data-act="arrows" title="Yol Okları">➤</button>
          <button type="button" class="hud-btn" data-act="repair" title="Tamir / Reset">🔧</button>
          <button type="button" class="hud-btn warn" data-act="finish" title="Seferi Bitir">🏁</button>
          <button type="button" class="hud-btn" data-act="menu" title="Menü (Esc)">☰</button>
        </div>
      </header>

      <!-- Warning Banner -->
      <div class="hud-warning-banner hidden" data-warn-banner></div>

      <!-- Passenger Speech Bubble Toasts -->
      <div class="hud-toast-layer" data-toasts></div>

      <!-- LEFT COLLAPSIBLE DRAWER: IBIS-2 -->
      <aside class="hud-drawer left hidden" data-drawer="ibis">
        <div class="drawer-header">
          <span>📟 IBIS-2 (BVG)</span>
          <div class="drawer-head-actions">
            <button type="button" class="mini-btn accent" data-ibis-auto>Otomatik Programla</button>
            <button type="button" class="drawer-close" data-close-drawer="ibis">✕</button>
          </div>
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
      </aside>

      <!-- LEFT COLLAPSIBLE DRAWER: TIMETABLE CLIPBOARD -->
      <aside class="hud-drawer left timetable-drawer hidden" data-drawer="timetable">
        <div class="drawer-header">
          <span>📋 Sefer Tarifesi (Fahrplan)</span>
          <button type="button" class="drawer-close" data-close-drawer="timetable">✕</button>
        </div>
        <div class="timetable-list" data-timetable-list></div>
      </aside>

      <!-- RIGHT COLLAPSIBLE DRAWER: 1989 TICKET PRINTER & COIN DISPENSER -->
      <aside class="hud-drawer right hidden" data-drawer="ticket">
        <div class="drawer-header">
          <span>🎫 Bilet & Para (1989 DM)</span>
          <div class="drawer-head-actions">
            <label class="mini-toggle"><input type="checkbox" data-auto-ticket-chk /> Oto</label>
            <button type="button" class="drawer-close" data-close-drawer="ticket">✕</button>
          </div>
        </div>

        <div class="ticket-customer-card" data-customer-card>
          <div class="cust-empty">Bekleyen yolcu yok</div>
        </div>

        <div class="ticket-fares">
          ${Hi.map(t=>`
            <button type="button" class="fare-btn" data-ticket-id="${t.id}" style="--fare-color:${t.color}">
              <span class="fare-key">${t.keyHint}</span>
              <span class="fare-name">${t.shortName.tr}</span>
              <span class="fare-price">${Hs(t.pricePf)}</span>
            </button>
          `).join("")}
        </div>

        <div class="coin-tubes">
          ${py.map(t=>`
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
      </aside>

      <!-- BOTTOM DASHBOARD: VDO ANALOG CLUSTER + TOOLBAR -->
      <div class="hud-bottom">
        <div class="drawer-toggle-strip">
          <button type="button" class="hud-chip" data-toggle-drawer="ibis">📟 IBIS (I)</button>
          <button type="button" class="hud-chip" data-toggle-drawer="ticket">🎫 Bilet (T)</button>
          <button type="button" class="hud-chip" data-toggle-drawer="timetable">📋 Tarife (P)</button>
          <button type="button" class="hud-chip" data-act="mp">🌐 Filo/Telsiz (U)</button>
        </div>

        <div class="vdo-cluster">
          <div class="vdo-dial">
            <canvas data-gauge-speed width="112" height="112"></canvas>
            <div class="vdo-digital" data-speed-dig>0</div>
            <div class="vdo-unit">km/h</div>
          </div>

          <div class="vdo-center-block">
            <div class="gear-indicator" data-gear>N</div>
            <div class="vdo-bars">
              <div class="bar-row"><span>AIR</span><div class="bar-track"><div class="bar-fill air" data-bar-air></div></div><span data-txt-air>8.0</span></div>
              <div class="bar-row"><span>TMP</span><div class="bar-track"><div class="bar-fill temp" data-bar-temp></div></div><span data-txt-temp>82°</span></div>
              <div class="bar-row"><span>FUL</span><div class="bar-track"><div class="bar-fill fuel" data-bar-fuel></div></div><span data-txt-fuel>95%</span></div>
              <div class="bar-row"><span>CAB</span><div class="bar-track"><div class="bar-fill cab" data-bar-cab></div></div><span data-txt-cab>19°</span></div>
            </div>
            <div class="vdo-leds">
              <span class="led" data-led="bat" title="Akü">BAT</span>
              <span class="led" data-led="eng" title="Motor">ENG</span>
              <span class="led" data-led="air" title="Düşük Hava">AIR</span>
              <span class="led" data-led="door" title="Kapı Açık">DOOR</span>
              <span class="led" data-led="stop" title="İnecek Var">HÄLT</span>
              <span class="led" data-led="jack" title="Körük Açısı">JACK</span>
              <span class="led" data-led="heat" title="Hararet">HOT</span>
              <span class="led" data-led="fail" title="Arıza">FAIL</span>
            </div>
          </div>

          <div class="vdo-dial">
            <canvas data-gauge-rpm width="112" height="112"></canvas>
            <div class="vdo-digital small" data-rpm-dig>0</div>
            <div class="vdo-unit">RPM</div>
          </div>
        </div>

        <div class="switch-toolbar">
          <button type="button" class="sw-btn" data-sw="battery" title="Akü (E)">BAT</button>
          <button type="button" class="sw-btn" data-sw="engine" title="Motor (M)">ENG</button>
          <button type="button" class="sw-btn" data-sw="parkingBrake" title="El Freni (Space)">P</button>
          <button type="button" class="sw-btn" data-sw="busStopBrake" title="Durak Freni (B)">HST</button>
          <button type="button" class="sw-btn" data-sw="door0" title="Kapı 1 (1)">D1</button>
          <button type="button" class="sw-btn" data-sw="door1" title="Kapı 2 (2)">D2</button>
          <button type="button" class="sw-btn" data-sw="door2" title="Kapı 3 (3)">D3</button>
          <button type="button" class="sw-btn" data-sw="kneeling" title="Çömelme (N)">KNL</button>
          <button type="button" class="sw-btn" data-sw="lights" title="Farlar (L)">💡</button>
          <button type="button" class="sw-btn" data-sw="indL" title="Sol Sinyal (Z)">◀</button>
          <button type="button" class="sw-btn" data-sw="hazard" title="Dörtlü (X)">▲</button>
          <button type="button" class="sw-btn" data-sw="indR" title="Sağ Sinyal (C)">▶</button>
          <button type="button" class="sw-btn" data-sw="wiper" title="Silecek (V)">WIP</button>
          <button type="button" class="sw-btn" data-sw="heater" title="Kalorifer (H)">HTR</button>
          <button type="button" class="sw-btn" data-sw="defroster" title="Cam Çözücü (G)">DEF</button>
          <button type="button" class="sw-btn" data-sw="cabinLights" title="Kabin Işığı (K)">CAB</button>
          <button type="button" class="sw-btn" data-sw="horn" title="Korna (F)">📯</button>
        </div>
      </div>

      <!-- HELP / F1 OVERLAY -->
      <div class="hud-modal hidden" data-help-modal>
        <div class="hud-modal-card">
          <div class="drawer-header">
            <span>⌨️ Kontroller (F1)</span>
            <button type="button" class="drawer-close" data-close-help>✕</button>
          </div>
          <div class="help-scroll">
            <table class="controls-table">
              <tbody>
                ${Fd.map(t=>`<tr><td><kbd>${t.keys}</kbd></td><td>${t.tr}</td></tr>`).join("")}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      <!-- AUSWERTUNG MODAL -->
      <div class="hud-modal hidden" data-auswertung-modal>
        <div class="hud-modal-card auswertung-card" data-auswertung-body></div>
      </div>
    `}_bindEvents(){this.el.querySelectorAll("[data-act]").forEach(t=>{t.addEventListener("click",()=>{const e=t.dataset.act;e==="quickStart"?this.callbacks.onQuickStart():e==="camera"?this.callbacks.onCycleCamera():e==="arrows"?this.callbacks.onToggleArrows():e==="repair"?this.callbacks.onRepair():e==="finish"?this.callbacks.onFinishShift():e==="menu"?this.callbacks.onOpenMenu():e==="mirrors"?this.toggleMirrors():e==="mp"&&this.callbacks.onToggleMp()})}),this.el.querySelectorAll("[data-sw]").forEach(t=>{const e=t.dataset.sw;e==="horn"?(t.addEventListener("pointerdown",()=>this.callbacks.onSwitchAction("horn",!0)),t.addEventListener("pointerup",()=>this.callbacks.onSwitchAction("horn",!1)),t.addEventListener("pointerleave",()=>this.callbacks.onSwitchAction("horn",!1))):t.addEventListener("click",()=>this.callbacks.onSwitchAction(e))}),this.el.querySelectorAll("[data-toggle-drawer]").forEach(t=>{t.addEventListener("click",()=>this.toggleDrawer(t.dataset.toggleDrawer))}),this.el.querySelectorAll("[data-close-drawer]").forEach(t=>{t.addEventListener("click",()=>this.toggleDrawer(t.dataset.closeDrawer,!1))}),this.el.querySelectorAll("[data-ibis-key]").forEach(t=>{t.addEventListener("click",()=>this.callbacks.onIbisKey(t.dataset.ibisKey))}),this.el.querySelector("[data-ibis-auto]").addEventListener("click",()=>this.callbacks.onIbisAuto()),this.el.querySelectorAll("[data-ticket-id]").forEach(t=>{t.addEventListener("click",()=>this.callbacks.onTicketSelect(t.dataset.ticketId))}),this.el.querySelectorAll("[data-coin-pf]").forEach(t=>{t.addEventListener("click",()=>this.callbacks.onCoinAdd(Number(t.dataset.coinPf)))}),this.el.querySelector("[data-coin-clear]").addEventListener("click",()=>this.callbacks.onCoinClear()),this.el.querySelector("[data-ticket-issue]").addEventListener("click",()=>this.callbacks.onTicketIssue()),this.el.querySelector("[data-auto-ticket-chk]").addEventListener("change",t=>{this.callbacks.onToggleAutoTicket(t.target.checked)}),this.el.querySelector("[data-close-help]").addEventListener("click",()=>this.toggleHelp(!1))}setLang(t){this.lang=t}show(){this.visible=!0,this.el.classList.remove("hidden")}hide(){this.visible=!1,this.el.classList.add("hidden")}toggleDrawer(t,e){if(!(t in this.drawers))return!1;const n=typeof e=="boolean"?e:!this.drawers[t];this.drawers[t]=n;const s=this.el.querySelector(`[data-drawer="${t}"]`);s&&s.classList.toggle("hidden",!n);const r=this.el.querySelector(`[data-toggle-drawer="${t}"]`);return r&&r.classList.toggle("active",n),n}toggleMirrors(t){return this.mirrorsVisible=typeof t=="boolean"?t:!this.mirrorsVisible,this.el.querySelector("[data-mirrors-strip]").classList.toggle("hidden",!this.mirrorsVisible),this.callbacks.onToggleMirrors(this.mirrorsVisible),this.mirrorsVisible}getMirrorCanvases(){return this.mirrorsVisible?{left:this.mirrorLeft,right:this.mirrorRight,inner:this.mirrorInner}:null}toggleHelp(t){this.helpVisible=typeof t=="boolean"?t:!this.helpVisible,this.el.querySelector("[data-help-modal]").classList.toggle("hidden",!this.helpVisible)}showTicketFeedback(t,e){this.ticketFeedback=t,this.ticketMsgTimer=2.8;const n=this.el.querySelector("[data-ticket-feedback]");n&&(n.textContent=t,n.className=`ticket-feedback ${e?"ok":"err"}`)}pushToast({text:t,mood:e="neutral"}){if(!t)return;const n=document.createElement("div");for(n.className=`speech-toast ${e}`,n.textContent=t,this.toastLayer.appendChild(n);this.toastLayer.children.length>4;)this.toastLayer.removeChild(this.toastLayer.firstChild);setTimeout(()=>{n.classList.add("fade-out"),setTimeout(()=>n.remove(),350)},3400)}showAuswertung(t,e={}){const n=this.el.querySelector("[data-auswertung-modal]"),s=this.el.querySelector("[data-auswertung-body]");if(!t){n.classList.add("hidden");return}s.innerHTML=`
      <div class="drawer-header">
        <span>🏁 ${kt("auswertungTitle",this.lang)}</span>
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
        ${this._ausBar(kt("punctuality",this.lang),t.punctualityPct??0,"#22c55e")}
        ${this._ausBar(kt("comfort",this.lang),t.comfortPct??0,"#38bdf8")}
        ${this._ausBar(kt("ticketing",this.lang),t.ticketingPct??0,"#eab308")}
        ${this._ausBar(kt("safety",this.lang),t.safetyPct??0,"#a855f7")}
      </div>
      <div class="aus-stats-grid">
        <div>Durak: <b>${t.stopsServed??0}/${t.totalStops??0}</b></div>
        <div>Maks Gecikme: <b>${Math.round(t.maxDelaySec||0)}s</b></div>
        <div>Sert Fren: <b>${t.harshBrakes??0}</b></div>
        <div>Kırmızı Işık: <b>${t.redLights??0}</b></div>
        <div>Bilet Hatası: <b>${t.ticketErrors??0}</b></div>
        <div>Süre: <b>${Jo(t.elapsedSec||0)}</b></div>
      </div>
      <div class="aus-actions">
        <button type="button" class="btn-secondary" data-aus-menu>${kt("backToLauncher",this.lang)}</button>
        <button type="button" class="btn-primary-launch small" data-aus-restart>${kt("restartShift",this.lang)}</button>
      </div>
    `,n.classList.remove("hidden"),s.querySelector("[data-aus-close]").addEventListener("click",()=>n.classList.add("hidden")),s.querySelector("[data-aus-menu]").addEventListener("click",()=>{n.classList.add("hidden"),this.callbacks.onOpenMenu()}),s.querySelector("[data-aus-restart]").addEventListener("click",()=>{n.classList.add("hidden"),this.callbacks.onRestartShift()})}_ausBar(t,e,n){const s=Math.max(0,Math.min(100,Math.round(e)));return`
      <div class="aus-bar-row">
        <span>${t}</span>
        <div class="aus-bar-track"><div style="width:${s}%;background:${n}"></div></div>
        <b>${s}%</b>
      </div>
    `}_drawDial(t,e,n,s,r){if(!t)return;const a=t.getContext("2d"),o=t.width,l=t.height,c=o/2,h=l/2+4,u=44;a.clearRect(0,0,o,l),a.beginPath(),a.arc(c,h,u+4,0,Math.PI*2),a.fillStyle="#0c1016",a.fill(),a.strokeStyle="#333c48",a.lineWidth=2,a.stroke();const d=Math.PI*.75,f=Math.PI*1.5;s<n&&(a.beginPath(),a.arc(c,h,u-4,d+s/n*f,d+f),a.strokeStyle="#ef4444",a.lineWidth=4,a.stroke());for(let m=0;m<=r;m++){const p=m/r,v=d+p*f,y=c+Math.cos(v)*(u-9),x=h+Math.sin(v)*(u-9),w=c+Math.cos(v)*(u-1),A=h+Math.sin(v)*(u-1);a.beginPath(),a.moveTo(y,x),a.lineTo(w,A),a.strokeStyle=p*n>=s?"#fca5a5":"#e2e8f0",a.lineWidth=m%2===0?2:1,a.stroke()}const g=Math.max(0,Math.min(1,e/n)),_=d+g*f;a.beginPath(),a.moveTo(c,h),a.lineTo(c+Math.cos(_)*(u-10),h+Math.sin(_)*(u-10)),a.strokeStyle="#f97316",a.lineWidth=2.5,a.lineCap="round",a.stroke(),a.beginPath(),a.arc(c,h,4.5,0,Math.PI*2),a.fillStyle="#d8b44e",a.fill()}update(t,e){if(!this.visible)return;const{physics:n,ibisState:s,timetable:r,climate:a,ticket:o,passengers:l,weatherState:c,mpStatus:h,clockSec:u,year:d,month:f,fps:g,busSpec:_,redLightFlash:m}=e;if(this.ticketMsgTimer>0&&(this.ticketMsgTimer-=t,this.ticketMsgTimer<=0)){const J=this.el.querySelector("[data-ticket-feedback]");J&&(J.textContent="")}this.el.querySelector("[data-line]").textContent=s?.lineText||"--",this.el.querySelector("[data-dest]").textContent=s?.destName||"IBIS Boş",this.el.querySelector("[data-next-stop]").textContent=r?.nextStop?.name||"-",this.el.querySelector("[data-wagen-haelt]").classList.toggle("active",!!l?.stopRequestActive);const p=Math.round(r?.delaySec||0),v=this.el.querySelector("[data-delay]");v.textContent=p===0?"±0s":`${p>0?"+":""}${p}s`,v.className=`hud-delay-badge ${p<-30?"early":p>90?"late":"ontime"}`,this.el.querySelector("[data-clock]").textContent=Jo(u||0),this.el.querySelector("[data-chrono]").textContent=`${String(f||10).padStart(2,"0")}/${d||1989}`;const y=`${Math.round(a?.ambientTempC??c?.ambientTempC??14)}°C`,x={clear:"☀️",overcast:"☁️",rain:"🌧️",storm:"⛈️",fog:"🌫️",snow:"❄️"}[c?.weather]||"☀️";this.el.querySelector("[data-weather]").textContent=`${x} ${y}`,this.el.querySelector("[data-pax]").textContent=`👥 ${l?.onboard||0}`,this.el.querySelector("[data-fps]").textContent=`${Math.round(g||60)} FPS`;const w=this.el.querySelector("[data-mp-pill]");h?.roomCode?(w.textContent=`${h.roomCode} (${h.onlineCount})`,w.classList.add("online")):(w.textContent="SOLO",w.classList.remove("online"));const A=Math.max(0,Math.min(1,a?.fogLevel||0)),E=Math.max(0,Math.min(1,a?.frostLevel||0));this.fogEl.style.opacity=String(A*.58),this.frostEl.style.opacity=String(E*.5);const P=this.el.querySelector("[data-warn-banner]");let b="";m?b=kt("redLightWarn",this.lang):n.jackknifeWarn?b=kt("jackknifeWarn",this.lang):n.lowAirWarn?b=kt("lowAirWarn",this.lang):n.engineTempC>102||n.failures?.overheat?b=kt("overheatWarn",this.lang):n.doorInterlockActive&&n.throttle>.1?b=kt("doorInterlockWarn",this.lang):A>.45&&(b=kt("fogWarn",this.lang)),P.textContent=b,P.classList.toggle("hidden",!b);const S=Math.abs(n.speedKmh||0);this._drawDial(this.speedCanvas,S,100,80,10),this._drawDial(this.rpmCanvas,n.rpm||0,2600,2150,13),this.el.querySelector("[data-speed-dig]").textContent=String(Math.round(S)),this.el.querySelector("[data-rpm-dig]").textContent=String(Math.round(n.rpm||0)),this.el.querySelector("[data-gear]").textContent=n.gearLabel||String(n.gear||"N");const R=Math.max(0,Math.min(100,(n.airBar||0)/10*100)),D=Math.max(0,Math.min(100,((n.engineTempC||20)-20)/100*100)),I=Math.max(0,Math.min(100,n.fuelPct??100)),V=a?.cabinTempC??19,q=Math.max(0,Math.min(100,(V+5)/35*100));this.el.querySelector("[data-bar-air]").style.width=`${R}%`,this.el.querySelector("[data-txt-air]").textContent=(n.airBar||0).toFixed(1),this.el.querySelector("[data-bar-temp]").style.width=`${D}%`,this.el.querySelector("[data-txt-temp]").textContent=`${Math.round(n.engineTempC||0)}°`,this.el.querySelector("[data-bar-fuel]").style.width=`${I}%`,this.el.querySelector("[data-txt-fuel]").textContent=`${Math.round(I)}%`,this.el.querySelector("[data-bar-cab]").style.width=`${q}%`,this.el.querySelector("[data-txt-cab]").textContent=`${Math.round(V)}°`;const N=(n.doorStates||[]).some(J=>J>.08),$=Object.values(n.failures||{}).some(Boolean),z={bat:n.batteryOn?"on-amber":"",eng:n.engineRunning?"on-green":n.batteryOn?"on-red":"",air:n.lowAirWarn?"on-red blink":"",door:N?"on-amber":"",stop:l?.stopRequestActive?"on-red":"",jack:n.jackknifeWarn?"on-red blink":"",heat:n.engineTempC>100?"on-red blink":"",fail:$?"on-red blink":""};for(const[J,ut]of Object.entries(z)){const xt=this.el.querySelector(`[data-led="${J}"]`);xt&&(xt.className=`led ${ut}`)}const Q={battery:n.batteryOn,engine:n.engineRunning,parkingBrake:n.parkingBrake,busStopBrake:n.busStopBrake,door0:(n.doorStates?.[0]||0)>.08,door1:(n.doorStates?.[1]||0)>.08,door2:(n.doorStates?.[2]||0)>.08,kneeling:(n.kneelingTarget||0)>.2,lights:n.lightsOn,indL:n.indicators===-1,indR:n.indicators===1,hazard:n.hazardOn,wiper:(n.wipersLevel||0)>0,heater:n.heaterOn,defroster:n.defrosterOn,cabinLights:n.cabinLightsOn};for(const[J,ut]of Object.entries(Q)){const xt=this.el.querySelector(`[data-sw="${J}"]`);xt&&(xt.classList.toggle("active",!!ut),J==="door2"&&(xt.style.display=(_?.doors||2)>=3?"":"none"),J==="kneeling"&&(xt.style.display=_?.hasKneeling?"":"none"))}if(this.drawers.ibis&&s&&(this.el.querySelector("[data-ibis-l1]").textContent=s.screenLine1||"                ",this.el.querySelector("[data-ibis-l2]").textContent=s.screenLine2||"                "),this.drawers.ticket&&o){const J=this.el.querySelector("[data-customer-card]");if(o.customer){const ut=o.customer;J.innerHTML=`
          <div class="cust-row"><span>Yolcu:</span><b>${ut.passengerName||"Yolcu"}</b></div>
          <div class="cust-row"><span>İstenen:</span><b style="color:${ut.ticket.color}">${ls(ut.ticket.name,this.lang)}</b></div>
          <div class="cust-row"><span>Fiyat:</span><b>${Hs(ut.ticket.pricePf)}</b></div>
          <div class="cust-row"><span>Verilen:</span><b>${Hs(ut.paidPf)}</b></div>
          <div class="cust-row highlight"><span>Para Üstü:</span><b>${Hs(ut.changeDuePf)}</b></div>
        `}else J.innerHTML=`<div class="cust-empty">${kt("noCustomer",this.lang)}</div>`;this.el.querySelector("[data-given-change]").textContent=Hs(o.givenPf||0),this.el.querySelector("[data-auto-ticket-chk]").checked=!!o.autoMode,this.el.querySelectorAll("[data-ticket-id]").forEach(ut=>{ut.classList.toggle("active",ut.dataset.ticketId===o.selectedTicketId)})}if(this.drawers.timetable&&r?.stops){const J=this.el.querySelector("[data-timetable-list]"),ut=r.nextStop?.index??-1;J.innerHTML=r.stops.map((xt,te)=>{const tt=xt.isNext??te===ut,et=xt.scheduledSec??xt.scheduledClockSec??0;return`
          <div class="tt-row ${xt.served?"served":""} ${tt?"next":""}">
            <span class="tt-name">${xt.name}</span>
            <span class="tt-time">${Jo(et)}</span>
            <span class="tt-status">${xt.served?"✓":tt?"▶":""}</span>
          </div>
        `}).join("")}}}const ob=["Merhaba!","Rathaus'ta yoğunluk var","Kaza / Trafik","Harika sefer!","Teşekkürler"];class lb{constructor(t,e={}){this.rootEl=t,this.open=!1,this.lang="tr",this.mapId="spandau",this.roomCode=null,this.onlineCount=0,this.connected=!1,this.leaderboard=[],this.radioMessages=[],this.callbacks={onSendRadio:e.onSendRadio||(()=>{}),onLeaveRoom:e.onLeaveRoom||(()=>{})},this.el=document.createElement("aside"),this.el.className="omsi-mp-panel hidden",this.el.innerHTML=`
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
          ${ob.map(n=>`<button type="button" class="preset-btn" data-preset="${n}">${n}</button>`).join("")}
        </div>
        <form class="mp-radio-form" data-radio-form>
          <input type="text" class="omsi-input" data-radio-input maxlength="160" placeholder="Sürücü telsiz mesajı..." />
          <button type="submit" class="btn-small-primary" data-send-btn>Gönder</button>
        </form>
      </div>
    `,this.rootEl.appendChild(this.el),this.radarCanvas=this.el.querySelector(".mp-radar-canvas"),this.radarCtx=this.radarCanvas.getContext("2d"),this.radioLogEl=this.el.querySelector("[data-radio-log]"),this.lbEl=this.el.querySelector("[data-leaderboard]"),this.el.querySelector("[data-close]").addEventListener("click",()=>this.toggle(!1)),this.el.querySelector("[data-copy-code]").addEventListener("click",()=>{if(!this.roomCode)return;navigator.clipboard?.writeText&&navigator.clipboard.writeText(this.roomCode).catch(()=>{});const n=this.el.querySelector("[data-code]"),s=n.textContent;n.textContent="KOPYALANDI",setTimeout(()=>{n.textContent=this.roomCode||s},1200)}),this.el.querySelectorAll("[data-preset]").forEach(n=>{n.addEventListener("click",()=>this.callbacks.onSendRadio(n.dataset.preset))}),this.el.querySelector("[data-radio-form]").addEventListener("submit",n=>{n.preventDefault();const s=this.el.querySelector("[data-radio-input]"),r=s.value.trim();r&&(this.callbacks.onSendRadio(r),s.value="")})}setLang(t){this.lang=t,this.el.querySelector("[data-radio-input]").placeholder=kt("radioPlaceholder",t),this.el.querySelector("[data-send-btn]").textContent=kt("send",t)}setMap(t){this.mapId=t}toggle(t){return this.open=typeof t=="boolean"?t:!this.open,this.el.classList.toggle("hidden",!this.open),this.open}updateStatus(t){this.connected=!!t.connected,this.roomCode=t.roomCode||null,this.onlineCount=t.onlineCount||0,this.el.querySelector("[data-dot]").className=`mp-dot ${this.roomCode?"online":""}`,this.el.querySelector("[data-code]").textContent=this.roomCode||"SOLO",this.el.querySelector("[data-online]").textContent=`${this.onlineCount} ${kt("playersOnline",this.lang)}`}updateLeaderboard(t){if(this.leaderboard=Array.isArray(t)?t:[],!this.leaderboard.length){this.lbEl.innerHTML='<div class="mp-empty-mini">Tek oyunculu moddasınız</div>';return}this.lbEl.innerHTML=this.leaderboard.slice(0,8).map((e,n)=>{const s=e.delaySec||0,r=s<-30?"early":s>90?"late":"ontime";return`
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
    `).join(""),this.radioLogEl.scrollTop=this.radioLogEl.scrollHeight}drawRadar(t,e,n,s=1989){if(!this.open)return;const r=this.radarCtx,a=this.radarCanvas.width,o=this.radarCanvas.height,l=Jn(this.mapId),c=l.bounds,h=16,u=f=>h+(f-c.minX)/(c.maxX-c.minX)*(a-h*2),d=f=>h+(f-c.minZ)/(c.maxZ-c.minZ)*(o-h*2);r.clearRect(0,0,a,o),r.fillStyle="#0d141d",r.fillRect(0,0,a,o),r.strokeStyle="rgba(216, 180, 78, 0.08)",r.lineWidth=1;for(let f=0;f<a;f+=32)r.beginPath(),r.moveTo(f,0),r.lineTo(f,o),r.stroke();for(let f=0;f<o;f+=32)r.beginPath(),r.moveTo(0,f),r.lineTo(a,f),r.stroke();r.strokeStyle="#334155",r.lineWidth=3,r.lineCap="round",r.lineJoin="round";for(const f of l.roads)s<f.chronoMinYear||s>f.chronoMaxYear||(r.beginPath(),f.points.forEach((g,_)=>{const m=u(g[0]),p=d(g[1]);_===0?r.moveTo(m,p):r.lineTo(m,p)}),r.stroke());r.fillStyle="rgba(216, 180, 78, 0.55)";for(const f of l.stops)r.beginPath(),r.arc(u(f.x),d(f.z),2.1,0,Math.PI*2),r.fill();for(const f of n||[]){const g=u(f.x),_=d(f.z);r.save(),r.translate(g,_),r.rotate(-f.yaw+Math.PI),r.fillStyle="#38bdf8",r.beginPath(),r.moveTo(0,-6),r.lineTo(4,5),r.lineTo(-4,5),r.closePath(),r.fill(),r.restore(),r.fillStyle="#bae6fd",r.font="bold 9px monospace",r.fillText(f.ibisLine||f.name.slice(0,5),g+6,_-4)}if(t){const f=u(t.x),g=d(t.z);r.save(),r.translate(f,g),r.rotate(-t.yaw+Math.PI),r.fillStyle="#facc15",r.strokeStyle="#000",r.lineWidth=1,r.beginPath(),r.moveTo(0,-8),r.lineTo(5.5,6),r.lineTo(-5.5,6),r.closePath(),r.fill(),r.stroke(),r.restore(),e&&(r.fillStyle="#fde047",r.font="bold 9px monospace",r.fillText(e,f+7,g-5))}}}const cb=document.getElementById("canvas-root"),kc=document.getElementById("ui-root"),$t=new xy(cb),Ti=new Ay($t.scene),Nr=new Fy($t.scene,Ti),Zs=new Uy($t.camera,$t.renderer.domElement),Zt=new By,li=new Gy,Pn=new $y,nc=new Yy,Ln=new Vy({autoMode:!1,onEvent:(i,t)=>{if(i==="ticketIssued"&&t){const e=t.ok?kt("ticketOk",Z.lang):kt(t.messageKey||"wrongTicket",Z.lang);ke.showTicketFeedback(e,!!t.ok),Pn.recordTicketResult(!!t.ok,t.revenuePf||0),t.ok?Zt.playTicketPrint():Zt.playBeep()}else i==="coinAdded"&&Zt.playCoin()}}),ic=new ax($t.scene,Ln,i=>ke.pushToast(i),()=>Zt.playStopBell());let Z={lang:"tr",mapId:"spandau",year:1989,month:10,busId:"ng272",liveryId:"bvg1989",routeId:"line5_out",weather:"clear",season:"autumn",hour:10.5,realism:"realistic",gearboxMode:"auto",autoTicket:!1,randomFailures:!1,helperArrows:!0,playerName:localStorage.getItem("omsi2_driver_name")||"Kaptan"},si=!1,Qe=null,ni=Ks(Z.busId),Mt=null,ss=0,Eu=performance.now(),jo=60,Qo=0,Rr=0,sc=0,rc=0,Au=!1,Ja=!1,ja=!1;const Cu=new _m,tl=new Tt,Dn=new Set,rn=new tb($t.scene,{onRooms:i=>Js.setRooms(i),onConnectionChange:i=>{Js.setMpStatus(i,rn.rooms),Ye.updateStatus(i)},onPlayersChange:(i,t)=>{Ye.updateStatus(t),Js.setMpStatus(t)},onLeaderboard:i=>Ye.updateLeaderboard(i),onRadio:i=>{Ye.addRadioMessage(i),si&&i.senderId!==rn.playerId&&(ke.pushToast({text:`📻 ${i.senderName}: ${i.text}`,mood:"neutral"}),Zt.playBeep())},onWorldSync:i=>{if(!i)return;const t=Z.mapId;Z.year=i.year??Z.year,Z.month=i.month??Z.month,Z.weather=i.weather??Z.weather,Z.season=i.season??Z.season,Z.hour=i.hour??Z.hour,$t.setWeather(Z.weather),$t.setSeason(Z.season),$t.setTimeOfDay(Z.hour),si&&i.mapId&&i.mapId!==t&&(Z.mapId=i.mapId,Or(Z,!0))}}),Ye=new lb(kc,{onSendRadio:i=>{rn.sendRadio(i)||Ye.addRadioMessage({senderName:Z.playerName||"Kaptan",line:li.getState().lineText||"",text:i,ts:Date.now()})},onLeaveRoom:()=>rn.leaveRoom()}),ke=new ab(kc,{onQuickStart:()=>db(),onCycleCamera:()=>Zs.cycleMode(),onToggleArrows:()=>{Z.helperArrows=!Z.helperArrows,Ti.setHelperArrowsVisible(Z.helperArrows)},onRepair:()=>{Mt&&(Mt.repair(),ke.pushToast({text:"🔧 Araç tamir edildi ve resetlendi.",mood:"happy"}),Zt.playGong())},onFinishShift:()=>zd(),onOpenMenu:()=>{si=!1,ke.hide(),Ye.toggle(!1),Js.show("play")},onToggleMirrors:()=>{},onToggleMp:()=>Ye.toggle(),onSwitchAction:(i,t)=>Fe(i,t),onIbisKey:i=>{Zt.unlock(),Zt.playBeep(),li.pressKey(i)},onIbisAuto:()=>{Zt.unlock(),li.autoProgram(Z.routeId),Zt.playGong()},onTicketSelect:i=>{Zt.unlock(),Zt.playBeep(),Ln.selectTicket(i)},onCoinAdd:i=>{Zt.unlock(),Ln.addCoin(i)},onCoinClear:()=>{Zt.unlock(),Ln.clearCoins()},onTicketIssue:()=>{Zt.unlock(),Ln.issueTicket()},onToggleAutoTicket:i=>{Z.autoTicket=i,Ln.setAutoMode(i)},onRestartShift:()=>Or(Z,!0)}),Js=new rb(kc,Z,{onLangChange:i=>{Z.lang=i,ke.setLang(i),Ye.setLang(i)},onConfigChange:i=>{Z={...Z,...i},$t.setSeason(Z.season),$t.setWeather(Z.weather),$t.setTimeOfDay(Z.hour)},onStartSolo:i=>{Z={...Z,...i},rn.roomCode&&rn.leaveRoom(),Or(Z,!1)},onCreateRoom:async i=>{Z={...Z,...i};const t=Kl(Z.mapId,Z.routeId,Z.year,Z.month),e=await rn.createRoom({...i,x:t.x,y:0,z:t.z,yaw:t.yaw});return e.ok&&(Ye.setRadioHistory(e.radioHistory||[]),Ye.updateStatus(rn.getStatus()),Or(Z,!0),Ye.toggle(!0)),e},onJoinRoom:async i=>{Z={...Z,...i};const t=Kl(Z.mapId,Z.routeId,Z.year,Z.month),e=await rn.joinRoom({...i,x:t.x,y:0,z:t.z,yaw:t.yaw});return e.ok&&(e.room&&(Z.mapId=e.room.mapId||Z.mapId,Z.year=e.room.year||Z.year,Z.month=e.room.month||Z.month,Z.weather=e.room.weather||Z.weather,Z.season=e.room.season||Z.season,Z.hour=e.room.hour??Z.hour),Ye.setRadioHistory(e.radioHistory||[]),Ye.updateStatus(rn.getStatus()),Or(Z,!0),Ye.toggle(!0)),e},onRefreshRooms:()=>rn.listRooms()});function hb(){Qe&&($t.scene.remove(Qe.root),typeof Qe.dispose=="function"&&Qe.dispose(),Qe=null)}function ub(){$t.setSeason(Z.season),$t.setWeather(Z.weather),$t.setTimeOfDay(Z.hour),Ti.buildMap({mapId:Z.mapId,year:Z.year,month:Z.month,season:Z.season,weather:Z.weather,routeId:Z.routeId,showHelperArrows:!1}),Nr.init({mapId:Z.mapId,year:Z.year,month:Z.month,maxCars:10,maxAiBuses:2}),$t.camera.position.set(110,48,120),$t.camera.lookAt(0,4,0)}function Or(i,t=!1){Zt.unlock(),Z={...Z,...i},!t&&rn.roomCode&&rn.leaveRoom(),ja=!1,Rr=0,ke.setLang(Z.lang),Ye.setLang(Z.lang),Ye.setMap(Z.mapId),$t.setSeason(Z.season);const e=$t.setWeather(Z.weather);$t.setTimeOfDay(Z.hour),nc.reset($t.getWeatherState()),Ti.buildMap({mapId:Z.mapId,year:Z.year,month:Z.month,season:Z.season,weather:Z.weather,routeId:Z.routeId,showHelperArrows:Z.helperArrows}),Ti.setNightMode($t.getWeatherState().isNight),Nr.init({mapId:Z.mapId,year:Z.year,month:Z.month,maxCars:18,maxAiBuses:3}),hb(),ni=Ks(Z.busId);const n=$l(Z.liveryId),s=Kl(Z.mapId,Z.routeId,Z.year,Z.month);sc=s.x,rc=s.z,Qe=Md(ni,n,{}),Qe.root.position.set(s.x,0,s.z),Qe.root.rotation.set(0,s.yaw,0),$t.scene.add(Qe.root),Mt=new Oy(ni,s,{gearboxMode:ni.hasManualOption?Z.gearboxMode:"auto",realism:Z.realism,randomFailures:Z.randomFailures}),e&&typeof e.grip=="number"&&(Mt.grip=e.grip);const r=Gn(Z.mapId,Z.routeId,Z.year,Z.month);li.configure({mapId:Z.mapId,year:Z.year,month:Z.month,routeId:Z.routeId,onDisplayChange:a=>{Qe?.setDestinationDisplay&&Qe.setDestinationDisplay({line:a.line??a.lineText??"",destName:a.destName||"BVG",destSubtitle:a.destSubtitle||"",nextStop:a.nextStop??a.nextStopName??"",isRollband:ni.displayType==="rollband"})},onAnnouncement:a=>{Zt.playGong(),a&&Zt.speakAnnouncement(a,"de")}}),li.autoProgram(r.id),Pn.configure({mapId:Z.mapId,routeId:Z.routeId,year:Z.year,month:Z.month,startClockSec:Z.hour*3600,onStopServed:a=>{ke.pushToast({text:`✓ Durak: ${a?.name||""}`,mood:"happy"}),li.advanceStop()}}),Ln.reset(),Ln.setAutoMode(Z.autoTicket),ic.init({mapId:Z.mapId,routeId:Z.routeId,year:Z.year,month:Z.month,busSpec:ni}),Zs.setMode("driver"),Js.hide(),ke.show(),ke.showAuswertung(null),si=!0,ke.pushToast({text:'💡 Hızlı başlatmak için "⚡ Hızlı Başlat" veya E + M tuşlarını kullan.',mood:"neutral"})}function db(){Zt.unlock(),Mt&&(Mt.quickStart(),li.autoProgram(Z.routeId),$t.getWeatherState().isNight&&!Mt.lightsOn&&Mt.toggleLights(),Zt.playStarter(),ke.pushToast({text:"⚡ Motor çalıştırıldı ve IBIS programlandı!",mood:"happy"}))}function zd(){if(ja)return;ja=!0;const i=Pn.finishShift(),t=li.getState();ke.showAuswertung(i,{line:t.lineText,destName:t.destName}),Zt.playGong()}function Fe(i,t){if(Zt.unlock(),!!Mt)switch(i){case"battery":Mt.toggleBattery(),li.setPowered(Mt.batteryOn),Zt.playBeep();break;case"engine":Mt.engineRunning||Zt.playStarter(),Mt.toggleEngine();break;case"parkingBrake":Mt.toggleParkingBrake(),Zt.playBrakeHiss();break;case"busStopBrake":Mt.toggleBusStopBrake(),Zt.playBrakeHiss();break;case"door0":Mt.toggleDoor(0),Zt.playDoorAir(!!Mt.doorOpenTargets?.[0]);break;case"door1":Mt.toggleDoor(1),Zt.playDoorAir(!!Mt.doorOpenTargets?.[1]);break;case"door2":ni.doors>=3&&(Mt.toggleDoor(2),Zt.playDoorAir(!!Mt.doorOpenTargets?.[2]));break;case"kneeling":Mt.toggleKneeling(),Zt.playBrakeHiss();break;case"lights":Mt.toggleLights(),Zt.playBeep();break;case"indL":Mt.setIndicator(Mt.indicators===-1?0:-1);break;case"indR":Mt.setIndicator(Mt.indicators===1?0:1);break;case"hazard":Mt.toggleHazard();break;case"wiper":Mt.cycleWipers();break;case"heater":Mt.toggleHeater(),Zt.playBeep();break;case"defroster":Mt.toggleDefroster(),Zt.playBeep();break;case"cabinLights":Mt.toggleCabinLights(),Zt.playBeep();break;case"horn":Ja=!!t,Zt.playHorn(Ja);break}}$t.renderer.domElement.addEventListener("pointerdown",i=>{if(!si||!Qe?.interactiveMeshes?.length)return;Zt.unlock();const t=$t.renderer.domElement.getBoundingClientRect();tl.x=(i.clientX-t.left)/t.width*2-1,tl.y=-((i.clientY-t.top)/t.height)*2+1,Cu.setFromCamera(tl,$t.camera);const e=Cu.intersectObjects(Qe.interactiveMeshes,!0);if(!e.length)return;let n=e[0].object;for(;n&&!n.userData?.action;)n=n.parent;const s=n?.userData?.action;s&&(s==="ibis"?ke.toggleDrawer("ibis",!0):s==="ticket"?ke.toggleDrawer("ticket",!0):Fe(s==="engineStart"?"engine":s==="kneel"?"kneeling":s))});window.addEventListener("keydown",i=>{const t=i.target?.tagName;if(!(t==="INPUT"||t==="TEXTAREA"||t==="SELECT")){if(i.code==="F1"){i.preventDefault(),si&&ke.toggleHelp();return}if(i.code==="Escape"){si&&(si=!1,ke.hide(),Ye.toggle(!1),Js.show("play"));return}if(si&&(Zt.unlock(),Dn.add(i.code),!i.repeat)){if(i.shiftKey&&["Digit1","Digit2","Digit3","Digit4","Digit5"].includes(i.code)){const e=Number(i.code.replace("Digit",""))-1;Hi[e]&&(Ln.selectTicket(Hi[e].id),ke.toggleDrawer("ticket",!0));return}if(i.ctrlKey&&["Digit1","Digit2","Digit3"].includes(i.code)){i.preventDefault(),Mt&&Mt.cycleRetarder();return}switch(i.code){case"KeyE":Fe("battery");break;case"KeyM":Fe("engine");break;case"Space":i.preventDefault(),Fe("parkingBrake");break;case"KeyB":Fe("busStopBrake");break;case"Digit1":Fe("door0");break;case"Digit2":Fe("door1");break;case"Digit3":Fe("door2");break;case"KeyN":Fe("kneeling");break;case"KeyL":Fe("lights");break;case"KeyZ":Fe("indL");break;case"KeyC":Fe("indR");break;case"KeyX":Fe("hazard");break;case"KeyV":Fe("wiper");break;case"KeyH":Fe("heater");break;case"KeyG":Fe("defroster");break;case"KeyK":Fe("cabinLights");break;case"KeyF":Fe("horn",!0);break;case"Tab":i.preventDefault(),Zs.cycleMode();break;case"KeyI":ke.toggleDrawer("ibis");break;case"KeyT":ke.toggleDrawer("ticket");break;case"KeyP":ke.toggleDrawer("timetable");break;case"KeyU":Ye.toggle();break;case"KeyQ":Mt&&Mt.setInputs({gearDown:!0});break;case"KeyR":Mt&&Mt.setInputs({gearUp:!0});break;case"ArrowUp":i.shiftKey&&Mt&&Mt.setInputs({gearUp:!0});break;case"ArrowDown":i.shiftKey&&Mt&&Mt.setInputs({gearDown:!0});break}}}});window.addEventListener("keyup",i=>{Dn.delete(i.code),i.code==="KeyF"&&Ja&&Fe("horn",!1)});window.addEventListener("blur",()=>{Dn.clear(),Ja&&Fe("horn",!1)});ub();rn.connect();function Gd(i){requestAnimationFrame(Gd);const t=(i-Eu)/1e3;Eu=i;const e=Math.min(Math.max(t,.001),.05);if(ss+=e,jo=jo*.92+1/Math.max(t,.001)*.08,!si){const w=ss*.06;$t.camera.position.set(Math.cos(w)*140,44,Math.sin(w)*140),$t.camera.lookAt(0,4,0),Ti.updateTrafficLights(ss),Nr.update(e,{x:9999,z:9999,yaw:0},$t.getWeatherState().isNight,ss),$t.update(e,$t.camera.position),$t.renderer.render($t.scene,$t.camera);return}const n=(Dn.has("KeyW")||Dn.has("ArrowUp"))&&!Dn.has("ShiftLeft")?1:0,s=(Dn.has("KeyS")||Dn.has("ArrowDown"))&&!Dn.has("ShiftLeft")?1:0;let r=0;(Dn.has("KeyA")||Dn.has("ArrowLeft"))&&(r+=1),(Dn.has("KeyD")||Dn.has("ArrowRight"))&&(r-=1),Mt.setInputs({throttle:n,brake:s,steer:r});const a=$t.getWeatherState(),o=yd(Z.mapId,Mt.x,Mt.z,Z.year),l=fy(Z.mapId,Z.year,Z.month);Mt.step(e,{grip:a.grip,onCurb:o.onCurb,offRoad:o.offRoad,wallBarrier:l}),Qe.root.position.set(Mt.x,Mt.y,Mt.z),Qe.root.rotation.set(0,Mt.yaw,0),Qe.updateVisuals(Mt,e),Zs.update(e,Qe,Mt,ni),Ti.updateTrafficLights(ss),Ti.setNightMode(a.isNight);const c=Math.sin(Mt.yaw),h=Math.cos(Mt.yaw);Ti.checkRedLightViolation(sc,rc,Mt.x,Mt.z,c,h)?.violated&&(Pn.recordRedLightViolation(),Rr=2.8,Zt.playWarningAlarm(),ke.pushToast({text:kt("redLightWarn",Z.lang),mood:"angry"})),Rr>0&&(Rr-=e),sc=Mt.x,rc=Mt.z;const d={x:Mt.x,y:Mt.y,z:Mt.z,yaw:Mt.yaw};Nr.update(e,d,a.isNight,ss),Nr.checkCollisionWithPlayer(d,ni)?.hit&&(Pn.recordComfortEvent("collision",12),Zt.playBump(),ke.pushToast({text:"💥 Trafik teması!",mood:"angry"})),nc.update(e,Mt,a),Z.autoTicket&&Ln.autoServe(e);const g=(Mt.doorStates||[]).some(w=>w>.12);Pn.update(e,d,g,Mt.speedKmh);const _=li.getState(),m=nc.getState();if(ic.update(e,d,Qe,Mt,_,m),Pn.getShiftFinished()&&!ja&&zd(),Zt.update(e,Mt,a),Mt.indicators!==0||Mt.hazardOn){const w=Math.floor(ss*2)%2===0;w!==Au&&(Au=w,Zt.playIndicatorTick())}$t.update(e,$t.camera.position);const p=ic.getCounts(),v=Mt.getSnapshot();rn.syncLocalState({...v,busId:Z.busId,liveryId:Z.liveryId,routeId:Z.routeId,ibisLine:_.lineText||"",ibisDest:_.destName||"",delaySec:Pn.getDelaySec(),score:Math.max(0,100-Math.abs(Math.round(Pn.getDelaySec()/5))),passengers:p.onboard},e),rn.updateRemoteBuses(e),$t.renderer.render($t.scene,$t.camera);const y=ke.getMirrorCanvases();y&&Zs.renderMirrors&&(Qo+=e,Qo>=1/12&&(Qo=0,Zs.renderMirrors($t.renderer,$t.scene,Qe,Mt,y.left,y.right,y.inner)));const x=Pn.getClockSec();ke.update(e,{physics:Mt,ibisState:_,timetable:{nextStop:Pn.getNextStop(),delaySec:Pn.getDelaySec(),stops:Pn.getStopsList()},climate:m,ticket:{customer:Ln.getCurrentCustomer(),selectedTicketId:Ln.getSelectedTicket()?.id||null,givenPf:Ln.getGivenCoinsPf(),autoMode:Z.autoTicket},passengers:p,weatherState:a,mpStatus:rn.getStatus(),clockSec:x,year:Z.year,month:Z.month,fps:jo,busSpec:ni,redLightFlash:Rr>0}),Ye.open&&Ye.drawRadar(d,_.lineText,rn.getRemotePlayers(),Z.year)}requestAnimationFrame(Gd);
