import{A as e,B as t,C as n,D as r,E as i,F as a,G as o,H as s,I as c,J as l,K as u,L as d,M as f,N as p,O as m,P as h,R as g,S as _,T as v,U as y,V as b,W as x,_ as S,a as C,b as w,c as T,d as E,f as D,g as O,h as k,i as A,j,k as M,l as N,m as ee,n as te,o as ne,p as re,q as ie,r as ae,s as oe,t as se,u as ce,v as le,w as ue,x as de,y as fe,z as pe}from"./index-BKug58sl.js";var me=`attached`,he=1e3,ge=1001,_e=1002,ve=1003,ye=1004,be=1005,xe=1006,Se=1007,Ce=1008,we=1009,Te=1010,Ee=1011,De=1012,P=1013,Oe=1014,ke=1015,Ae=1016,je=1017,Me=1018,Ne=1020,Pe=35902,Fe=35899,F=1021,Ie=1022,I=1023,L=1026,Le=1027,Re=1028,ze=1029,Be=1030,Ve=1031,He=1033,Ue=33776,We=33777,Ge=33778,Ke=33779,qe=35840,Je=35841,Ye=35842,Xe=35843,Ze=36196,Qe=37492,$e=37496,et=37488,tt=37489,nt=37490,rt=37491,it=37808,at=37809,ot=37810,st=37811,ct=37812,lt=37813,ut=37814,dt=37815,ft=37816,pt=37817,mt=37818,ht=37819,gt=37820,_t=37821,vt=36492,yt=36494,bt=36495,xt=36283,St=36284,Ct=36285,wt=36286,Tt=2300,Et=2301,Dt=2302,Ot=2303,kt=2400,At=2401,jt=2402,Mt=2500,Nt=3200,Pt=`srgb`,Ft=`srgb-linear`,It=`linear`,Lt=`srgb`,Rt=7680,zt=35044,Bt=35048,Vt=2e3;function Ht(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}function Ut(e){return ArrayBuffer.isView(e)&&!(e instanceof DataView)}function Wt(e){return document.createElementNS(`http://www.w3.org/1999/xhtml`,e)}function Gt(){let e=Wt(`canvas`);return e.style.display=`block`,e}var Kt={};function qt(...e){let t=`THREE.`+e.shift();console.log(t,...e)}function Jt(e){let t=e[0];if(typeof t==`string`&&t.startsWith(`TSL:`)){let t=e[1];t&&t.isStackTrace?e[0]+=` `+t.getLocation():e[1]=`Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.`}return e}function R(...e){e=Jt(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.warn(n.getError(t)):console.warn(t,...e)}}function z(...e){e=Jt(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.error(n.getError(t)):console.error(t,...e)}}function Yt(...e){let t=e.join(` `);t in Kt||(Kt[t]=!0,R(...e))}function Xt(e,t,n){return new Promise(function(r,i){function a(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:i();break;case e.TIMEOUT_EXPIRED:setTimeout(a,n);break;default:r()}}setTimeout(a,n)})}var Zt={0:0,2:6,4:4,3:5,1:1,6:2,7:7,5:3},Qt=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n!==void 0&&n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let e=r.indexOf(t);e!==-1&&r.splice(e,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let t=n.slice(0);for(let n=0,r=t.length;n<r;n++)t[n].call(this,e);e.target=null}}},$t=`00.01.02.03.04.05.06.07.08.09.0a.0b.0c.0d.0e.0f.10.11.12.13.14.15.16.17.18.19.1a.1b.1c.1d.1e.1f.20.21.22.23.24.25.26.27.28.29.2a.2b.2c.2d.2e.2f.30.31.32.33.34.35.36.37.38.39.3a.3b.3c.3d.3e.3f.40.41.42.43.44.45.46.47.48.49.4a.4b.4c.4d.4e.4f.50.51.52.53.54.55.56.57.58.59.5a.5b.5c.5d.5e.5f.60.61.62.63.64.65.66.67.68.69.6a.6b.6c.6d.6e.6f.70.71.72.73.74.75.76.77.78.79.7a.7b.7c.7d.7e.7f.80.81.82.83.84.85.86.87.88.89.8a.8b.8c.8d.8e.8f.90.91.92.93.94.95.96.97.98.99.9a.9b.9c.9d.9e.9f.a0.a1.a2.a3.a4.a5.a6.a7.a8.a9.aa.ab.ac.ad.ae.af.b0.b1.b2.b3.b4.b5.b6.b7.b8.b9.ba.bb.bc.bd.be.bf.c0.c1.c2.c3.c4.c5.c6.c7.c8.c9.ca.cb.cc.cd.ce.cf.d0.d1.d2.d3.d4.d5.d6.d7.d8.d9.da.db.dc.dd.de.df.e0.e1.e2.e3.e4.e5.e6.e7.e8.e9.ea.eb.ec.ed.ee.ef.f0.f1.f2.f3.f4.f5.f6.f7.f8.f9.fa.fb.fc.fd.fe.ff`.split(`.`),en=1234567,tn=Math.PI/180,nn=180/Math.PI;function rn(){let e=Math.random()*0xffffffff|0,t=Math.random()*0xffffffff|0,n=Math.random()*0xffffffff|0,r=Math.random()*0xffffffff|0;return($t[e&255]+$t[e>>8&255]+$t[e>>16&255]+$t[e>>24&255]+`-`+$t[t&255]+$t[t>>8&255]+`-`+$t[t>>16&15|64]+$t[t>>24&255]+`-`+$t[n&63|128]+$t[n>>8&255]+`-`+$t[n>>16&255]+$t[n>>24&255]+$t[r&255]+$t[r>>8&255]+$t[r>>16&255]+$t[r>>24&255]).toLowerCase()}function an(e,t,n){return Math.max(t,Math.min(n,e))}function on(e,t){return(e%t+t)%t}function sn(e,t,n,r,i){return r+(e-t)*(i-r)/(n-t)}function cn(e,t,n){return e===t?0:(n-e)/(t-e)}function ln(e,t,n){return(1-n)*e+n*t}function un(e,t,n,r){return ln(e,t,1-Math.exp(-n*r))}function dn(e,t=1){return t-Math.abs(on(e,t*2)-t)}function fn(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t),e*e*(3-2*e))}function pn(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t),e*e*e*(e*(e*6-15)+10))}function mn(e,t){return e+Math.floor(Math.random()*(t-e+1))}function hn(e,t){return e+Math.random()*(t-e)}function gn(e){return e*(.5-Math.random())}function _n(e){e!==void 0&&(en=e);let t=en+=0x6d2b79f5;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function vn(e){return e*tn}function yn(e){return e*nn}function bn(e){return e>0&&Number.isInteger(e)&&2**Math.round(Math.log2(e))===e}function xn(e){return 2**Math.ceil(Math.log(e)/Math.LN2)}function Sn(e){return 2**Math.floor(Math.log(e)/Math.LN2)}function Cn(e,t,n,r,i){let a=Math.cos,o=Math.sin,s=a(n/2),c=o(n/2),l=a((t+r)/2),u=o((t+r)/2),d=a((t-r)/2),f=o((t-r)/2),p=a((r-t)/2),m=o((r-t)/2);switch(i){case`XYX`:e.set(s*u,c*d,c*f,s*l);break;case`YZY`:e.set(c*f,s*u,c*d,s*l);break;case`ZXZ`:e.set(c*d,c*f,s*u,s*l);break;case`XZX`:e.set(s*u,c*m,c*p,s*l);break;case`YXY`:e.set(c*p,s*u,c*m,s*l);break;case`ZYZ`:e.set(c*m,c*p,s*u,s*l);break;default:R(`MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: `+i)}}function wn(e){switch(e.constructor){case Uint32Array:return 0xffffffff;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 0x7fffffff;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Tn(e,t){if(t.constructor===Float32Array)return e;let n=wn(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.max(e/n,-1)}function En(e,t){if(t.constructor===Float32Array)return e;let n=wn(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.round(e*n)}var Dn={DEG2RAD:tn,RAD2DEG:nn,generateUUID:rn,clamp:an,euclideanModulo:on,mapLinear:sn,inverseLerp:cn,lerp:ln,damp:un,pingpong:dn,smoothstep:fn,smootherstep:pn,randInt:mn,randFloat:hn,randFloatSpread:gn,seededRandom:_n,degToRad:vn,radToDeg:yn,isPowerOfTwo:bn,ceilPowerOfTwo:xn,floorPowerOfTwo:Sn,setQuaternionFromProperEuler:Cn,normalize:En,denormalize:Tn},B=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw Error(`THREE.Vector2: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw Error(`THREE.Vector2: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=an(this.x,e.x,t.x),this.y=an(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=an(this.x,e,t),this.y=an(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(an(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(an(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),i=this.x-e.x,a=this.y-e.y;return this.x=i*n-a*r+e.x,this.y=i*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},On=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,i,a,o){let s=n[r+0],c=n[r+1],l=n[r+2],u=n[r+3],d=i[a+0],f=i[a+1],p=i[a+2],m=i[a+3];if(u!==m||s!==d||c!==f||l!==p){let e=s*d+c*f+l*p+u*m;e<0&&(d=-d,f=-f,p=-p,m=-m,e=-e);let t=1-o;if(e<.9995){let n=Math.acos(e),r=Math.sin(n);t=Math.sin(t*n)/r,o=Math.sin(o*n)/r,s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o}else{s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o;let e=1/Math.sqrt(s*s+c*c+l*l+u*u);s*=e,c*=e,l*=e,u*=e}}e[t]=s,e[t+1]=c,e[t+2]=l,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,r,i,a){let o=n[r],s=n[r+1],c=n[r+2],l=n[r+3],u=i[a],d=i[a+1],f=i[a+2],p=i[a+3];return e[t]=o*p+l*u+s*f-c*d,e[t+1]=s*p+l*d+c*u-o*f,e[t+2]=c*p+l*f+o*d-s*u,e[t+3]=l*p-o*u-s*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,i=e._z,a=e._order,o=Math.cos,s=Math.sin,c=o(n/2),l=o(r/2),u=o(i/2),d=s(n/2),f=s(r/2),p=s(i/2);switch(a){case`XYZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`YXZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`ZXY`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`ZYX`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`YZX`:this._x=d*l*u+c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u-d*f*p;break;case`XZY`:this._x=d*l*u-c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u+d*f*p;break;default:R(`Quaternion: .setFromEuler() encountered an unknown order: `+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],i=t[8],a=t[1],o=t[5],s=t[9],c=t[2],l=t[6],u=t[10],d=n+o+u;if(d>0){let e=.5/Math.sqrt(d+1);this._w=.25/e,this._x=(l-s)*e,this._y=(i-c)*e,this._z=(a-r)*e}else if(n>o&&n>u){let e=2*Math.sqrt(1+n-o-u);this._w=(l-s)/e,this._x=.25*e,this._y=(r+a)/e,this._z=(i+c)/e}else if(o>u){let e=2*Math.sqrt(1+o-n-u);this._w=(i-c)/e,this._x=(r+a)/e,this._y=.25*e,this._z=(s+l)/e}else{let e=2*Math.sqrt(1+u-n-o);this._w=(a-r)/e,this._x=(i+c)/e,this._y=(s+l)/e,this._z=.25*e}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(an(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x*=e,this._y*=e,this._z*=e,this._w*=e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=t._x,s=t._y,c=t._z,l=t._w;return this._x=n*l+a*o+r*c-i*s,this._y=r*l+a*s+i*o-n*c,this._z=i*l+a*c+n*s-r*o,this._w=a*l-n*o-r*s-i*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,r=-r,i=-i,a=-a,o=-o);let s=1-t;if(o<.9995){let e=Math.acos(o),c=Math.sin(e);s=Math.sin(s*e)/c,t=Math.sin(t*e)/c,this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this._onChangeCallback()}else this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),i=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),i*Math.sin(t),i*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},V=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw Error(`THREE.Vector3: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error(`THREE.Vector3: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(An.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(An.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6]*r,this.y=i[1]*t+i[4]*n+i[7]*r,this.z=i[2]*t+i[5]*n+i[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=e.elements,a=1/(i[3]*t+i[7]*n+i[11]*r+i[15]);return this.x=(i[0]*t+i[4]*n+i[8]*r+i[12])*a,this.y=(i[1]*t+i[5]*n+i[9]*r+i[13])*a,this.z=(i[2]*t+i[6]*n+i[10]*r+i[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,i=e.x,a=e.y,o=e.z,s=e.w,c=2*(a*r-o*n),l=2*(o*t-i*r),u=2*(i*n-a*t);return this.x=t+s*c+a*u-o*l,this.y=n+s*l+o*c-i*u,this.z=r+s*u+i*l-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[4]*n+i[8]*r,this.y=i[1]*t+i[5]*n+i[9]*r,this.z=i[2]*t+i[6]*n+i[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=an(this.x,e.x,t.x),this.y=an(this.y,e.y,t.y),this.z=an(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=an(this.x,e,t),this.y=an(this.y,e,t),this.z=an(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(an(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,i=e.z,a=t.x,o=t.y,s=t.z;return this.x=r*s-i*o,this.y=i*a-n*s,this.z=n*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return kn.copy(this).projectOnVector(e),this.sub(kn)}reflect(e){return this.sub(kn.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(an(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},kn=new V,An=new On,H=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,r,i,a,o,s,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c)}set(e,t,n,r,i,a,o,s,c){let l=this.elements;return l[0]=e,l[1]=r,l[2]=o,l[3]=t,l[4]=i,l[5]=s,l[6]=n,l[7]=a,l[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[3],s=n[6],c=n[1],l=n[4],u=n[7],d=n[2],f=n[5],p=n[8],m=r[0],h=r[3],g=r[6],_=r[1],v=r[4],y=r[7],b=r[2],x=r[5],S=r[8];return i[0]=a*m+o*_+s*b,i[3]=a*h+o*v+s*x,i[6]=a*g+o*y+s*S,i[1]=c*m+l*_+u*b,i[4]=c*h+l*v+u*x,i[7]=c*g+l*y+u*S,i[2]=d*m+f*_+p*b,i[5]=d*h+f*v+p*x,i[8]=d*g+f*y+p*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8];return t*a*l-t*o*c-n*i*l+n*o*s+r*i*c-r*a*s}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=l*a-o*c,d=o*s-l*i,f=c*i-a*s,p=t*u+n*d+r*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/p;return e[0]=u*m,e[1]=(r*c-l*n)*m,e[2]=(o*n-r*a)*m,e[3]=d*m,e[4]=(l*t-r*s)*m,e[5]=(r*i-o*t)*m,e[6]=f*m,e[7]=(n*s-c*t)*m,e[8]=(a*t-n*i)*m,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,i,a,o){let s=Math.cos(i),c=Math.sin(i);return this.set(n*s,n*c,-n*(s*a+c*o)+a+e,-r*c,r*s,-r*(-c*a+s*o)+o+t,0,0,1),this}scale(e,t){return Yt(`Matrix3: .scale() is deprecated. Use .makeScale() instead.`),this.premultiply(jn.makeScale(e,t)),this}rotate(e){return Yt(`Matrix3: .rotate() is deprecated. Use .makeRotation() instead.`),this.premultiply(jn.makeRotation(-e)),this}translate(e,t){return Yt(`Matrix3: .translate() is deprecated. Use .makeTranslation() instead.`),this.premultiply(jn.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<9;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},jn=new H,Mn=new H().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Nn=new H().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Pn(){let e={enabled:!0,workingColorSpace:Ft,spaces:{},convert:function(e,t,n){return this.enabled===!1||t===n||!t||!n||(this.spaces[t].transfer===`srgb`&&(e.r=In(e.r),e.g=In(e.g),e.b=In(e.b)),this.spaces[t].primaries!==this.spaces[n].primaries&&(e.applyMatrix3(this.spaces[t].toXYZ),e.applyMatrix3(this.spaces[n].fromXYZ)),this.spaces[n].transfer===`srgb`&&(e.r=Ln(e.r),e.g=Ln(e.g),e.b=Ln(e.b))),e},workingToColorSpace:function(e,t){return this.convert(e,this.workingColorSpace,t)},colorSpaceToWorking:function(e,t){return this.convert(e,t,this.workingColorSpace)},getPrimaries:function(e){return this.spaces[e].primaries},getTransfer:function(e){return e===``?It:this.spaces[e].transfer},getToneMappingMode:function(e){return this.spaces[e].outputColorSpaceConfig.toneMappingMode||`standard`},getLuminanceCoefficients:function(e,t=this.workingColorSpace){return e.fromArray(this.spaces[t].luminanceCoefficients)},define:function(e){Object.assign(this.spaces,e)},_getMatrix:function(e,t,n){return e.copy(this.spaces[n].fromXYZ).multiply(this.spaces[t].toXYZ)},_getDrawingBufferColorSpace:function(e){return this.spaces[e].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(e=this.workingColorSpace){return this.spaces[e].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],r=[.3127,.329];return e.define({[Ft]:{primaries:t,whitePoint:r,transfer:It,toXYZ:Mn,fromXYZ:Nn,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:Pt},outputColorSpaceConfig:{drawingBufferColorSpace:Pt}},[Pt]:{primaries:t,whitePoint:r,transfer:Lt,toXYZ:Mn,fromXYZ:Nn,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:Pt}}}),e}var Fn=Pn();function In(e){return e<.04045?e*.0773993808:(e*.9478672986+.0521327014)**2.4}function Ln(e){return e<.0031308?e*12.92:1.055*e**.41666-.055}var Rn,zn=class{static getDataURL(e,t=`image/png`){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>`u`)return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Rn===void 0&&(Rn=Wt(`canvas`)),Rn.width=e.width,Rn.height=e.height;let t=Rn.getContext(`2d`);e instanceof ImageData?t.putImageData(e,0,0):t.drawImage(e,0,0,e.width,e.height),n=Rn}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap){let t=Wt(`canvas`);t.width=e.width,t.height=e.height;let n=t.getContext(`2d`);n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),i=r.data;for(let e=0;e<i.length;e++)i[e]=In(i[e]/255)*255;return n.putImageData(r,0,0),t}if(e.data){let t=e.data.slice(0);for(let e=0;e<t.length;e++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[e]=Math.floor(In(t[e]/255)*255):t[e]=In(t[e]);return{data:t,width:e.width,height:e.height}}return R(`ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied.`),e}},Bn=0,Vn=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Bn++}),this.uuid=rn(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<`u`&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<`u`&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t===null?e.set(0,0,0):e.set(t.width||0,t.height||0,t.depth||0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:``},r=this.data;if(r!==null){let e;if(Array.isArray(r)){e=[];for(let t=0,n=r.length;t<n;t++)r[t].isDataTexture?e.push(Hn(r[t].image)):e.push(Hn(r[t]))}else e=Hn(r);n.url=e}return t||(e.images[this.uuid]=n),n}};function Hn(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap?zn.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(R(`Texture: Unable to serialize Texture.`),{})}var Un=0,Wn=new V,Gn=class e extends Qt{constructor(t=e.DEFAULT_IMAGE,n=e.DEFAULT_MAPPING,r=ge,i=ge,a=xe,o=Ce,s=I,c=we,l=e.DEFAULT_ANISOTROPY,u=``){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Un++}),this.uuid=rn(),this.name=``,this.source=new Vn(t),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=r,this.wrapT=i,this.magFilter=a,this.minFilter=o,this.anisotropy=l,this.format=s,this.internalFormat=null,this.type=c,this.offset=new B(0,0),this.repeat=new B(1,1),this.center=new B(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new H,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Wn).x}get height(){return this.source.getSize(Wn).y}get depth(){return this.source.getSize(Wn).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){R(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?R(`Texture.setValues(): property '${t}' does not exist.`):r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:`Texture`,generator:`Texture.toJSON`},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:`dispose`})}transformUv(e){if(this.mapping!==300)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case he:e.x-=Math.floor(e.x);break;case ge:e.x=e.x<0?0:1;break;case _e:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x-=Math.floor(e.x)}if(e.y<0||e.y>1)switch(this.wrapT){case he:e.y-=Math.floor(e.y);break;case ge:e.y=e.y<0?0:1;break;case _e:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y-=Math.floor(e.y)}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Gn.DEFAULT_IMAGE=null,Gn.DEFAULT_MAPPING=300,Gn.DEFAULT_ANISOTROPY=1;var Kn=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,r=1){this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw Error(`THREE.Vector4: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error(`THREE.Vector4: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w===void 0?1:e.w,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*i,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*i,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*i,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*i,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,r,i,a=.01,o=.1,s=e.elements,c=s[0],l=s[4],u=s[8],d=s[1],f=s[5],p=s[9],m=s[2],h=s[6],g=s[10];if(Math.abs(l-d)<a&&Math.abs(u-m)<a&&Math.abs(p-h)<a){if(Math.abs(l+d)<o&&Math.abs(u+m)<o&&Math.abs(p+h)<o&&Math.abs(c+f+g-3)<o)return this.set(1,0,0,0),this;t=Math.PI;let e=(c+1)/2,s=(f+1)/2,_=(g+1)/2,v=(l+d)/4,y=(u+m)/4,b=(p+h)/4;return e>s&&e>_?e<a?(n=0,r=.707106781,i=.707106781):(n=Math.sqrt(e),r=v/n,i=y/n):s>_?s<a?(n=.707106781,r=0,i=.707106781):(r=Math.sqrt(s),n=v/r,i=b/r):_<a?(n=.707106781,r=.707106781,i=0):(i=Math.sqrt(_),n=y/i,r=b/i),this.set(n,r,i,t),this}let _=Math.sqrt((h-p)*(h-p)+(u-m)*(u-m)+(d-l)*(d-l));return Math.abs(_)<.001&&(_=1),this.x=(h-p)/_,this.y=(u-m)/_,this.z=(d-l)/_,this.w=Math.acos((c+f+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=an(this.x,e.x,t.x),this.y=an(this.y,e.y,t.y),this.z=an(this.z,e.z,t.z),this.w=an(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=an(this.x,e,t),this.y=an(this.y,e,t),this.z=an(this.z,e,t),this.w=an(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(an(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},qn=class extends Qt{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:xe,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Kn(0,0,e,t),this.scissorTest=!1,this.viewport=new Kn(0,0,e,t),this.textures=[];let r=n.count;for(let i=0;i<r;i++)this.textures[i]=new Gn({width:e,height:t,depth:n.depth}),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:xe,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let e=0;e<this.textures.length;e++)this.textures[e].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,i=this.textures.length;r<i;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=n,this.textures[r].isData3DTexture!==!0&&(this.textures[r].isArrayTexture=this.textures[r].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let n=Object.assign({},e.textures[t].image);this.textures[t].source=new Vn(n)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null){if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture}else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:`dispose`})}},Jn=class extends qn{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Yn=class extends Gn{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=ve,this.minFilter=ve,this.wrapR=ge,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},Xn=class extends Gn{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=ve,this.minFilter=ve,this.wrapR=ge,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}},U=class e{static{this.prototype.isMatrix4=!0}constructor(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h)}set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=r,g[1]=i,g[5]=a,g[9]=o,g[13]=s,g[2]=c,g[6]=l,g[10]=u,g[14]=d,g[3]=f,g[7]=p,g[11]=m,g[15]=h,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new e().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,r=1/Zn.setFromMatrixColumn(e,0).length(),i=1/Zn.setFromMatrixColumn(e,1).length(),a=1/Zn.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*i,t[5]=n[5]*i,t[6]=n[6]*i,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,i=e.z,a=Math.cos(n),o=Math.sin(n),s=Math.cos(r),c=Math.sin(r),l=Math.cos(i),u=Math.sin(i);if(e.order===`XYZ`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=-s*u,t[8]=c,t[1]=n+r*c,t[5]=e-i*c,t[9]=-o*s,t[2]=i-e*c,t[6]=r+n*c,t[10]=a*s}else if(e.order===`YXZ`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e+i*o,t[4]=r*o-n,t[8]=a*c,t[1]=a*u,t[5]=a*l,t[9]=-o,t[2]=n*o-r,t[6]=i+e*o,t[10]=a*s}else if(e.order===`ZXY`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e-i*o,t[4]=-a*u,t[8]=r+n*o,t[1]=n+r*o,t[5]=a*l,t[9]=i-e*o,t[2]=-a*c,t[6]=o,t[10]=a*s}else if(e.order===`ZYX`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=r*c-n,t[8]=e*c+i,t[1]=s*u,t[5]=i*c+e,t[9]=n*c-r,t[2]=-c,t[6]=o*s,t[10]=a*s}else if(e.order===`YZX`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=i-e*u,t[8]=r*u+n,t[1]=u,t[5]=a*l,t[9]=-o*l,t[2]=-c*l,t[6]=n*u+r,t[10]=e-i*u}else if(e.order===`XZY`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=-u,t[8]=c*l,t[1]=e*u+i,t[5]=a*l,t[9]=n*u-r,t[2]=r*u-n,t[6]=o*l,t[10]=i*u+e}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose($n,e,er)}lookAt(e,t,n){let r=this.elements;return rr.subVectors(e,t),rr.lengthSq()===0&&(rr.z=1),rr.normalize(),tr.crossVectors(n,rr),tr.lengthSq()===0&&(Math.abs(n.z)===1?rr.x+=1e-4:rr.z+=1e-4,rr.normalize(),tr.crossVectors(n,rr)),tr.normalize(),nr.crossVectors(rr,tr),r[0]=tr.x,r[4]=nr.x,r[8]=rr.x,r[1]=tr.y,r[5]=nr.y,r[9]=rr.y,r[2]=tr.z,r[6]=nr.z,r[10]=rr.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[4],s=n[8],c=n[12],l=n[1],u=n[5],d=n[9],f=n[13],p=n[2],m=n[6],h=n[10],g=n[14],_=n[3],v=n[7],y=n[11],b=n[15],x=r[0],S=r[4],C=r[8],w=r[12],T=r[1],E=r[5],D=r[9],O=r[13],k=r[2],A=r[6],j=r[10],M=r[14],N=r[3],ee=r[7],te=r[11],ne=r[15];return i[0]=a*x+o*T+s*k+c*N,i[4]=a*S+o*E+s*A+c*ee,i[8]=a*C+o*D+s*j+c*te,i[12]=a*w+o*O+s*M+c*ne,i[1]=l*x+u*T+d*k+f*N,i[5]=l*S+u*E+d*A+f*ee,i[9]=l*C+u*D+d*j+f*te,i[13]=l*w+u*O+d*M+f*ne,i[2]=p*x+m*T+h*k+g*N,i[6]=p*S+m*E+h*A+g*ee,i[10]=p*C+m*D+h*j+g*te,i[14]=p*w+m*O+h*M+g*ne,i[3]=_*x+v*T+y*k+b*N,i[7]=_*S+v*E+y*A+b*ee,i[11]=_*C+v*D+y*j+b*te,i[15]=_*w+v*O+y*M+b*ne,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[12],a=e[1],o=e[5],s=e[9],c=e[13],l=e[2],u=e[6],d=e[10],f=e[14],p=e[3],m=e[7],h=e[11],g=e[15],_=s*f-c*d,v=o*f-c*u,y=o*d-s*u,b=a*f-c*l,x=a*d-s*l,S=a*u-o*l;return t*(m*_-h*v+g*y)-n*(p*_-h*b+g*x)+r*(p*v-m*b+g*S)-i*(p*y-m*x+h*S)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[1],a=e[5],o=e[9],s=e[2],c=e[6],l=e[10];return t*(a*l-o*c)-n*(i*l-o*s)+r*(i*c-a*s)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=e[9],d=e[10],f=e[11],p=e[12],m=e[13],h=e[14],g=e[15],_=t*o-n*a,v=t*s-r*a,y=t*c-i*a,b=n*s-r*o,x=n*c-i*o,S=r*c-i*s,C=l*m-u*p,w=l*h-d*p,T=l*g-f*p,E=u*h-d*m,D=u*g-f*m,O=d*g-f*h,k=_*O-v*D+y*E+b*T-x*w+S*C;if(k===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/k;return e[0]=(o*O-s*D+c*E)*A,e[1]=(r*D-n*O-i*E)*A,e[2]=(m*S-h*x+g*b)*A,e[3]=(d*x-u*S-f*b)*A,e[4]=(s*T-a*O-c*w)*A,e[5]=(t*O-r*T+i*w)*A,e[6]=(h*y-p*S-g*v)*A,e[7]=(l*S-d*y+f*v)*A,e[8]=(a*D-o*T+c*C)*A,e[9]=(n*T-t*D-i*C)*A,e[10]=(p*x-m*y+g*_)*A,e[11]=(u*y-l*x-f*_)*A,e[12]=(o*w-a*E-s*C)*A,e[13]=(t*E-n*w+r*C)*A,e[14]=(m*v-p*b-h*_)*A,e[15]=(l*b-u*v+d*_)*A,this}scale(e){let t=this.elements,n=e.x,r=e.y,i=e.z;return t[0]*=n,t[4]*=r,t[8]*=i,t[1]*=n,t[5]*=r,t[9]*=i,t[2]*=n,t[6]*=r,t[10]*=i,t[3]*=n,t[7]*=r,t[11]*=i,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),i=1-n,a=e.x,o=e.y,s=e.z,c=i*a,l=i*o;return this.set(c*a+n,c*o-r*s,c*s+r*o,0,c*o+r*s,l*o+n,l*s-r*a,0,c*s-r*o,l*s+r*a,i*s*s+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,i,a){return this.set(1,n,i,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,i=t._x,a=t._y,o=t._z,s=t._w,c=i+i,l=a+a,u=o+o,d=i*c,f=i*l,p=i*u,m=a*l,h=a*u,g=o*u,_=s*c,v=s*l,y=s*u,b=n.x,x=n.y,S=n.z;return r[0]=(1-(m+g))*b,r[1]=(f+y)*b,r[2]=(p-v)*b,r[3]=0,r[4]=(f-y)*x,r[5]=(1-(d+g))*x,r[6]=(h+_)*x,r[7]=0,r[8]=(p+v)*S,r[9]=(h-_)*S,r[10]=(1-(d+m))*S,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let i=this.determinantAffine();if(i===0)return n.set(1,1,1),t.identity(),this;let a=Zn.set(r[0],r[1],r[2]).length(),o=Zn.set(r[4],r[5],r[6]).length(),s=Zn.set(r[8],r[9],r[10]).length();i<0&&(a=-a),Qn.copy(this);let c=1/a,l=1/o,u=1/s;return Qn.elements[0]*=c,Qn.elements[1]*=c,Qn.elements[2]*=c,Qn.elements[4]*=l,Qn.elements[5]*=l,Qn.elements[6]*=l,Qn.elements[8]*=u,Qn.elements[9]*=u,Qn.elements[10]*=u,t.setFromRotationMatrix(Qn),n.x=a,n.y=o,n.z=s,this}makePerspective(e,t,n,r,i,a,o=Vt,s=!1){let c=this.elements,l=2*i/(t-e),u=2*i/(n-r),d=(t+e)/(t-e),f=(n+r)/(n-r),p,m;if(s)p=i/(a-i),m=a*i/(a-i);else if(o===2e3)p=-(a+i)/(a-i),m=-2*a*i/(a-i);else if(o===2001)p=-a/(a-i),m=-a*i/(a-i);else throw Error(`THREE.Matrix4.makePerspective(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,i,a,o=Vt,s=!1){let c=this.elements,l=2/(t-e),u=2/(n-r),d=-(t+e)/(t-e),f=-(n+r)/(n-r),p,m;if(s)p=1/(a-i),m=a/(a-i);else if(o===2e3)p=-2/(a-i),m=-(a+i)/(a-i);else if(o===2001)p=-1/(a-i),m=-i/(a-i);else throw Error(`THREE.Matrix4.makeOrthographic(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<16;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Zn=new V,Qn=new U,$n=new V(0,0,0),er=new V(1,1,1),tr=new V,nr=new V,rr=new V,ir=new U,ar=new On,or=class e{constructor(t=0,n=0,r=0,i=e.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=r,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,i=r[0],a=r[4],o=r[8],s=r[1],c=r[5],l=r[9],u=r[2],d=r[6],f=r[10];switch(t){case`XYZ`:this._y=Math.asin(an(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-l,f),this._z=Math.atan2(-a,i)):(this._x=Math.atan2(d,c),this._z=0);break;case`YXZ`:this._x=Math.asin(-an(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(s,c)):(this._y=Math.atan2(-u,i),this._z=0);break;case`ZXY`:this._x=Math.asin(an(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(s,i));break;case`ZYX`:this._y=Math.asin(-an(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(s,i)):(this._x=0,this._z=Math.atan2(-a,c));break;case`YZX`:this._z=Math.asin(an(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(-l,c),this._y=Math.atan2(-u,i)):(this._x=0,this._y=Math.atan2(o,f));break;case`XZY`:this._z=Math.asin(-an(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,i)):(this._x=Math.atan2(-l,f),this._y=0);break;default:R(`Euler: .setFromRotationMatrix() encountered an unknown order: `+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return ir.makeRotationFromQuaternion(e),this.setFromRotationMatrix(ir,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return ar.setFromEuler(this),this.setFromQuaternion(ar,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};or.DEFAULT_ORDER=`XYZ`;var sr=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return!!(this.mask&1<<e)}},cr=0,lr=new V,ur=new On,dr=new U,fr=new V,pr=new V,mr=new V,hr=new On,gr=new V(1,0,0),_r=new V(0,1,0),vr=new V(0,0,1),yr={type:`added`},br={type:`removed`},xr={type:`childadded`,child:null},Sr={type:`childremoved`,child:null},Cr=class e extends Qt{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:cr++}),this.uuid=rn(),this.name=``,this.type=`Object3D`,this.parent=null,this.children=[],this.up=e.DEFAULT_UP.clone();let t=new V,n=new or,r=new On,i=new V(1,1,1);function a(){r.setFromEuler(n,!1)}function o(){n.setFromQuaternion(r,void 0,!1)}n._onChange(a),r._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new U},normalMatrix:{value:new H}}),this.matrix=new U,this.matrixWorld=new U,this.matrixAutoUpdate=e.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=e.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new sr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return ur.setFromAxisAngle(e,t),this.quaternion.multiply(ur),this}rotateOnWorldAxis(e,t){return ur.setFromAxisAngle(e,t),this.quaternion.premultiply(ur),this}rotateX(e){return this.rotateOnAxis(gr,e)}rotateY(e){return this.rotateOnAxis(_r,e)}rotateZ(e){return this.rotateOnAxis(vr,e)}translateOnAxis(e,t){return lr.copy(e).applyQuaternion(this.quaternion),this.position.add(lr.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(gr,e)}translateY(e){return this.translateOnAxis(_r,e)}translateZ(e){return this.translateOnAxis(vr,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(dr.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?fr.copy(e):fr.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),pr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?dr.lookAt(pr,fr,this.up):dr.lookAt(fr,pr,this.up),this.quaternion.setFromRotationMatrix(dr),r&&(dr.extractRotation(r.matrixWorld),ur.setFromRotationMatrix(dr),this.quaternion.premultiply(ur.invert()))}add(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return e===this?(z(`Object3D.add: object can't be added as a child of itself.`,e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(yr),xr.child=e,this.dispatchEvent(xr),xr.child=null):z(`Object3D.add: object not an instance of THREE.Object3D.`,e),this)}remove(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.remove(arguments[e]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(br),Sr.child=e,this.dispatchEvent(Sr),Sr.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),dr.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),dr.multiply(e.parent.matrixWorld)),e.applyMatrix4(dr),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(yr),xr.child=e,this.dispatchEvent(xr),xr.child=null,this}getObjectById(e){return this.getObjectByProperty(`id`,e)}getObjectByName(e){return this.getObjectByProperty(`name`,e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let i=0,a=r.length;i<a;i++)r[i].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(pr,e,mr),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(pr,hr,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,r=e.z,i=this.matrix.elements;i[12]+=t-i[0]*t-i[4]*n-i[8]*r,i[13]+=n-i[1]*t-i[5]*n-i[9]*r,i[14]+=r-i[2]*t-i[6]*n-i[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let e=this.children;for(let t=0,r=e.length;t<r;t++)e[t].updateWorldMatrix(!1,!0,n)}}toJSON(e){let t=e===void 0||typeof e==`string`,n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:`Object`,generator:`Object3D.toJSON`});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(r.type=`InstancedMesh`,r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type=`BatchedMesh`,r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(e=>({...e,boundingBox:e.boundingBox?e.boundingBox.toJSON():void 0,boundingSphere:e.boundingSphere?e.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(e=>({...e})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function i(t,n){return t[n.uuid]===void 0&&(t[n.uuid]=n.toJSON(e)),n.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=i(e.geometries,this.geometry);let t=this.geometry.parameters;if(t!==void 0&&t.shapes!==void 0){let n=t.shapes;if(Array.isArray(n))for(let t=0,r=n.length;t<r;t++){let r=n[t];i(e.shapes,r)}else i(e.shapes,n)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(i(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0){if(Array.isArray(this.material)){let t=[];for(let n=0,r=this.material.length;n<r;n++)t.push(i(e.materials,this.material[n]));r.material=t}else r.material=i(e.materials,this.material)}if(this.children.length>0){r.children=[];for(let t=0;t<this.children.length;t++)r.children.push(this.children[t].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let t=0;t<this.animations.length;t++){let n=this.animations[t];r.animations.push(i(e.animations,n))}}if(t){let t=a(e.geometries),r=a(e.materials),i=a(e.textures),o=a(e.images),s=a(e.shapes),c=a(e.skeletons),l=a(e.animations),u=a(e.nodes);t.length>0&&(n.geometries=t),r.length>0&&(n.materials=r),i.length>0&&(n.textures=i),o.length>0&&(n.images=o),s.length>0&&(n.shapes=s),c.length>0&&(n.skeletons=c),l.length>0&&(n.animations=l),u.length>0&&(n.nodes=u)}return n.object=r,n;function a(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot===null?null:e.pivot.clone(),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let t=0;t<e.children.length;t++){let n=e.children[t];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:`dispose`})}};Cr.DEFAULT_UP=new V(0,1,0),Cr.DEFAULT_MATRIX_AUTO_UPDATE=!0,Cr.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var wr=class extends Cr{constructor(){super(),this.isGroup=!0,this.type=`Group`}},Tr={type:`move`},Er=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new wr,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new wr,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new V,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new V),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new wr,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new V,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new V,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:`connected`,data:e}),this}disconnect(e){return this.dispatchEvent({type:`disconnected`,data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,i=null,a=null,o=this._targetRay,s=this._grip,c=this._hand;if(e&&t.session.visibilityState!==`visible-blurred`){if(c&&e.hand){a=!0;for(let r of e.hand.values()){let e=t.getJointPose(r,n),i=this._getHandJoint(c,r);e!==null&&(i.matrix.fromArray(e.transform.matrix),i.matrix.decompose(i.position,i.quaternion,i.scale),i.matrixWorldNeedsUpdate=!0,i.jointRadius=e.radius),i.visible=e!==null}let r=c.joints[`index-finger-tip`],i=c.joints[`thumb-tip`],o=r.position.distanceTo(i.position);c.inputState.pinching&&o>.025?(c.inputState.pinching=!1,this.dispatchEvent({type:`pinchend`,handedness:e.handedness,target:this})):!c.inputState.pinching&&o<=.015&&(c.inputState.pinching=!0,this.dispatchEvent({type:`pinchstart`,handedness:e.handedness,target:this}))}else s!==null&&e.gripSpace&&(i=t.getPose(e.gripSpace,n),i!==null&&(s.matrix.fromArray(i.transform.matrix),s.matrix.decompose(s.position,s.quaternion,s.scale),s.matrixWorldNeedsUpdate=!0,i.linearVelocity?(s.hasLinearVelocity=!0,s.linearVelocity.copy(i.linearVelocity)):s.hasLinearVelocity=!1,i.angularVelocity?(s.hasAngularVelocity=!0,s.angularVelocity.copy(i.angularVelocity)):s.hasAngularVelocity=!1,s.eventsEnabled&&s.dispatchEvent({type:`gripUpdated`,data:e,target:this})));o!==null&&(r=t.getPose(e.targetRaySpace,n),r===null&&i!==null&&(r=i),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Tr)))}return o!==null&&(o.visible=r!==null),s!==null&&(s.visible=i!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new wr;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Dr={aliceblue:0xf0f8ff,antiquewhite:0xfaebd7,aqua:65535,aquamarine:8388564,azure:0xf0ffff,beige:0xf5f5dc,bisque:0xffe4c4,black:0,blanchedalmond:0xffebcd,blue:255,blueviolet:9055202,brown:0xa52a2a,burlywood:0xdeb887,cadetblue:6266528,chartreuse:8388352,chocolate:0xd2691e,coral:0xff7f50,cornflowerblue:6591981,cornsilk:0xfff8dc,crimson:0xdc143c,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:0xb8860b,darkgray:0xa9a9a9,darkgreen:25600,darkgrey:0xa9a9a9,darkkhaki:0xbdb76b,darkmagenta:9109643,darkolivegreen:5597999,darkorange:0xff8c00,darkorchid:0x9932cc,darkred:9109504,darksalmon:0xe9967a,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:0xff1493,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:0xb22222,floralwhite:0xfffaf0,forestgreen:2263842,fuchsia:0xff00ff,gainsboro:0xdcdcdc,ghostwhite:0xf8f8ff,gold:0xffd700,goldenrod:0xdaa520,gray:8421504,green:32768,greenyellow:0xadff2f,grey:8421504,honeydew:0xf0fff0,hotpink:0xff69b4,indianred:0xcd5c5c,indigo:4915330,ivory:0xfffff0,khaki:0xf0e68c,lavender:0xe6e6fa,lavenderblush:0xfff0f5,lawngreen:8190976,lemonchiffon:0xfffacd,lightblue:0xadd8e6,lightcoral:0xf08080,lightcyan:0xe0ffff,lightgoldenrodyellow:0xfafad2,lightgray:0xd3d3d3,lightgreen:9498256,lightgrey:0xd3d3d3,lightpink:0xffb6c1,lightsalmon:0xffa07a,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:0xb0c4de,lightyellow:0xffffe0,lime:65280,limegreen:3329330,linen:0xfaf0e6,magenta:0xff00ff,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:0xba55d3,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:0xc71585,midnightblue:1644912,mintcream:0xf5fffa,mistyrose:0xffe4e1,moccasin:0xffe4b5,navajowhite:0xffdead,navy:128,oldlace:0xfdf5e6,olive:8421376,olivedrab:7048739,orange:0xffa500,orangered:0xff4500,orchid:0xda70d6,palegoldenrod:0xeee8aa,palegreen:0x98fb98,paleturquoise:0xafeeee,palevioletred:0xdb7093,papayawhip:0xffefd5,peachpuff:0xffdab9,peru:0xcd853f,pink:0xffc0cb,plum:0xdda0dd,powderblue:0xb0e0e6,purple:8388736,rebeccapurple:6697881,red:0xff0000,rosybrown:0xbc8f8f,royalblue:4286945,saddlebrown:9127187,salmon:0xfa8072,sandybrown:0xf4a460,seagreen:3050327,seashell:0xfff5ee,sienna:0xa0522d,silver:0xc0c0c0,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:0xfffafa,springgreen:65407,steelblue:4620980,tan:0xd2b48c,teal:32896,thistle:0xd8bfd8,tomato:0xff6347,turquoise:4251856,violet:0xee82ee,wheat:0xf5deb3,white:0xffffff,whitesmoke:0xf5f5f5,yellow:0xffff00,yellowgreen:0x9acd32},Or={h:0,s:0,l:0},kr={h:0,s:0,l:0};function Ar(e,t,n){return n<0&&(n+=1),n>1&&--n,n<1/6?e+(t-e)*6*n:n<.5?t:n<2/3?e+(t-e)*6*(2/3-n):e}var W=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let t=e;t&&t.isColor?this.copy(t):typeof t==`number`?this.setHex(t):typeof t==`string`&&this.setStyle(t)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Pt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Fn.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=Fn.workingColorSpace){return this.r=e,this.g=t,this.b=n,Fn.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=Fn.workingColorSpace){if(e=on(e,1),t=an(t,0,1),n=an(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,i=2*n-r;this.r=Ar(i,r,e+1/3),this.g=Ar(i,r,e),this.b=Ar(i,r,e-1/3)}return Fn.colorSpaceToWorking(this,r),this}setStyle(e,t=Pt){function n(t){t!==void 0&&parseFloat(t)<1&&R(`Color: Alpha component of `+e+` will be ignored.`)}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let i,a=r[1],o=r[2];switch(a){case`rgb`:case`rgba`:if(i=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(255,parseInt(i[1],10))/255,Math.min(255,parseInt(i[2],10))/255,Math.min(255,parseInt(i[3],10))/255,t);if(i=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(100,parseFloat(i[1]))/100,Math.min(100,parseFloat(i[2]))/100,Math.min(100,parseFloat(i[3]))/100,t);break;case`hsl`:case`hsla`:if(i=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setHSL(parseFloat(i[1])/360,parseFloat(i[2])/100,parseFloat(i[3])/100,t);break;default:R(`Color: Unknown color model `+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let n=r[1],i=n.length;if(i===3)return this.setRGB(parseInt(n.charAt(0),16)/15,parseInt(n.charAt(1),16)/15,parseInt(n.charAt(2),16)/15,t);if(i===6)return this.setHex(parseInt(n,16),t);R(`Color: Invalid hex color `+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Pt){let n=Dr[e.toLowerCase()];return n===void 0?R(`Color: Unknown color `+e):this.setHex(n,t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=In(e.r),this.g=In(e.g),this.b=In(e.b),this}copyLinearToSRGB(e){return this.r=Ln(e.r),this.g=Ln(e.g),this.b=Ln(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Pt){return Fn.workingToColorSpace(jr.copy(this),e),Math.round(an(jr.r*255,0,255))*65536+Math.round(an(jr.g*255,0,255))*256+Math.round(an(jr.b*255,0,255))}getHexString(e=Pt){return(`000000`+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Fn.workingColorSpace){Fn.workingToColorSpace(jr.copy(this),t);let n=jr.r,r=jr.g,i=jr.b,a=Math.max(n,r,i),o=Math.min(n,r,i),s,c,l=(o+a)/2;if(o===a)s=0,c=0;else{let e=a-o;switch(c=l<=.5?e/(a+o):e/(2-a-o),a){case n:s=(r-i)/e+(r<i?6:0);break;case r:s=(i-n)/e+2;break;case i:s=(n-r)/e+4}s/=6}return e.h=s,e.s=c,e.l=l,e}getRGB(e,t=Fn.workingColorSpace){return Fn.workingToColorSpace(jr.copy(this),t),e.r=jr.r,e.g=jr.g,e.b=jr.b,e}getStyle(e=Pt){Fn.workingToColorSpace(jr.copy(this),e);let t=jr.r,n=jr.g,r=jr.b;return e===`srgb`?`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`:`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`}offsetHSL(e,t,n){return this.getHSL(Or),this.setHSL(Or.h+e,Or.s+t,Or.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Or),e.getHSL(kr);let n=ln(Or.h,kr.h,t),r=ln(Or.s,kr.s,t),i=ln(Or.l,kr.l,t);return this.setHSL(n,r,i),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,i=e.elements;return this.r=i[0]*t+i[3]*n+i[6]*r,this.g=i[1]*t+i[4]*n+i[7]*r,this.b=i[2]*t+i[5]*n+i[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},jr=new W;W.NAMES=Dr;var Mr=class e{constructor(e,t=25e-5){this.isFogExp2=!0,this.name=``,this.color=new W(e),this.density=t}clone(){return new e(this.color,this.density)}toJSON(){return{type:`FogExp2`,name:this.name,color:this.color.getHex(),density:this.density}}},Nr=class extends Cr{constructor(){super(),this.isScene=!0,this.type=`Scene`,this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new or,this.environmentIntensity=1,this.environmentRotation=new or,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background===null?null:e.background.clone(),this.environment=e.environment===null?null:e.environment.clone(),this.fog=e.fog===null?null:e.fog.clone(),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial===null?null:e.overrideMaterial.clone(),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Pr=new V,Fr=new V,Ir=new V,Lr=new V,Rr=new V,zr=new V,Br=new V,Vr=new V,Hr=new V,Ur=new V,Wr=new Kn,Gr=new Kn,Kr=new Kn,qr=class e{constructor(e=new V,t=new V,n=new V){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),Pr.subVectors(e,t),r.cross(Pr);let i=r.lengthSq();return i>0?r.multiplyScalar(1/Math.sqrt(i)):r.set(0,0,0)}static getBarycoord(e,t,n,r,i){Pr.subVectors(r,t),Fr.subVectors(n,t),Ir.subVectors(e,t);let a=Pr.dot(Pr),o=Pr.dot(Fr),s=Pr.dot(Ir),c=Fr.dot(Fr),l=Fr.dot(Ir),u=a*c-o*o;if(u===0)return i.set(0,0,0),null;let d=1/u,f=(c*s-o*l)*d,p=(a*l-o*s)*d;return i.set(1-f-p,p,f)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,Lr)!==null&&Lr.x>=0&&Lr.y>=0&&Lr.x+Lr.y<=1}static getInterpolation(e,t,n,r,i,a,o,s){return this.getBarycoord(e,t,n,r,Lr)===null?(s.x=0,s.y=0,`z`in s&&(s.z=0),`w`in s&&(s.w=0),null):(s.setScalar(0),s.addScaledVector(i,Lr.x),s.addScaledVector(a,Lr.y),s.addScaledVector(o,Lr.z),s)}static getInterpolatedAttribute(e,t,n,r,i,a){return Wr.setScalar(0),Gr.setScalar(0),Kr.setScalar(0),Wr.fromBufferAttribute(e,t),Gr.fromBufferAttribute(e,n),Kr.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(Wr,i.x),a.addScaledVector(Gr,i.y),a.addScaledVector(Kr,i.z),a}static isFrontFacing(e,t,n,r){return Pr.subVectors(n,t),Fr.subVectors(e,t),Pr.cross(Fr).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Pr.subVectors(this.c,this.b),Fr.subVectors(this.a,this.b),Pr.cross(Fr).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return e.getNormal(this.a,this.b,this.c,t)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,n){return e.getBarycoord(t,this.a,this.b,this.c,n)}getInterpolation(t,n,r,i,a){return e.getInterpolation(t,this.a,this.b,this.c,n,r,i,a)}containsPoint(t){return e.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return e.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,i=this.c,a,o;Rr.subVectors(r,n),zr.subVectors(i,n),Vr.subVectors(e,n);let s=Rr.dot(Vr),c=zr.dot(Vr);if(s<=0&&c<=0)return t.copy(n);Hr.subVectors(e,r);let l=Rr.dot(Hr),u=zr.dot(Hr);if(l>=0&&u<=l)return t.copy(r);let d=s*u-l*c;if(d<=0&&s>=0&&l<=0&&s-l>0)return a=s/(s-l),t.copy(n).addScaledVector(Rr,a);Ur.subVectors(e,i);let f=Rr.dot(Ur),p=zr.dot(Ur);if(p>=0&&f<=p)return t.copy(i);let m=f*c-s*p;if(m<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector(zr,o);let h=l*p-f*u;if(h<=0&&u-l>=0&&f-p>=0)return Br.subVectors(i,r),o=(u-l)/(u-l+(f-p)),t.copy(r).addScaledVector(Br,o);let g=1/(h+m+d);return a=m*g,o=d*g,t.copy(n).addScaledVector(Rr,a).addScaledVector(zr,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Jr=class{constructor(e=new V(1/0,1/0,1/0),t=new V(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Xr.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Xr.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Xr.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute(`position`);if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let t=0,n=r.count;t<n;t++)e.isMesh===!0?e.getVertexPosition(t,Xr):Xr.fromBufferAttribute(r,t),Xr.applyMatrix4(e.matrixWorld),this.expandByPoint(Xr);else e.boundingBox===void 0?(n.boundingBox===null&&n.computeBoundingBox(),Zr.copy(n.boundingBox)):(e.boundingBox===null&&e.computeBoundingBox(),Zr.copy(e.boundingBox)),Zr.applyMatrix4(e.matrixWorld),this.union(Zr)}let r=e.children;for(let e=0,n=r.length;e<n;e++)this.expandByObject(r[e],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Xr),Xr.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(ii),ai.subVectors(this.max,ii),Qr.subVectors(e.a,ii),$r.subVectors(e.b,ii),ei.subVectors(e.c,ii),ti.subVectors($r,Qr),ni.subVectors(ei,$r),ri.subVectors(Qr,ei);let t=[0,-ti.z,ti.y,0,-ni.z,ni.y,0,-ri.z,ri.y,ti.z,0,-ti.x,ni.z,0,-ni.x,ri.z,0,-ri.x,-ti.y,ti.x,0,-ni.y,ni.x,0,-ri.y,ri.x,0];return!ci(t,Qr,$r,ei,ai)||(t=[1,0,0,0,1,0,0,0,1],!ci(t,Qr,$r,ei,ai))?!1:(oi.crossVectors(ti,ni),t=[oi.x,oi.y,oi.z],ci(t,Qr,$r,ei,ai))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Xr).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Xr).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(Yr[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Yr[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Yr[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Yr[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Yr[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Yr[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Yr[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Yr[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Yr)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Yr=[new V,new V,new V,new V,new V,new V,new V,new V],Xr=new V,Zr=new Jr,Qr=new V,$r=new V,ei=new V,ti=new V,ni=new V,ri=new V,ii=new V,ai=new V,oi=new V,si=new V;function ci(e,t,n,r,i){for(let a=0,o=e.length-3;a<=o;a+=3){si.fromArray(e,a);let o=i.x*Math.abs(si.x)+i.y*Math.abs(si.y)+i.z*Math.abs(si.z),s=t.dot(si),c=n.dot(si),l=r.dot(si);if(Math.max(-Math.max(s,c,l),Math.min(s,c,l))>o)return!1}return!0}var li=new V,ui=new B,di=0,fi=class extends Qt{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw TypeError(`THREE.BufferAttribute: array should be a Typed Array.`);this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:di++}),this.name=``,this.array=e,this.itemSize=t,this.count=e===void 0?0:e.length/t,this.normalized=n,this.usage=zt,this.updateRanges=[],this.gpuType=ke,this.version=0,this._normalizationScale=e===void 0?void 0:wn(e)}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,i=this.itemSize;r<i;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)ui.fromBufferAttribute(this,t),ui.applyMatrix3(e),this.setXY(t,ui.x,ui.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)li.fromBufferAttribute(this,t),li.applyMatrix3(e),this.setXYZ(t,li.x,li.y,li.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)li.fromBufferAttribute(this,t),li.applyMatrix4(e),this.setXYZ(t,li.x,li.y,li.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)li.fromBufferAttribute(this,t),li.applyNormalMatrix(e),this.setXYZ(t,li.x,li.y,li.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)li.fromBufferAttribute(this,t),li.transformDirection(e),this.setXYZ(t,li.x,li.y,li.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=i,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:`dispose`})}_denormalize(e){let t=this._normalizationScale;return t===void 0?Tn(e,this.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?En(e,this.array):Math.round(e*t)}},pi=class extends fi{constructor(e,t,n){super(new Uint16Array(e),t,n)}},mi=class extends fi{constructor(e,t,n){super(new Uint32Array(e),t,n)}},G=class extends fi{constructor(e,t,n){super(new Float32Array(e),t,n)}},hi=new Jr,gi=new V,_i=new V,vi=class{constructor(e=new V,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t===void 0?hi.setFromPoints(e).getCenter(n):n.copy(t);let r=0;for(let t=0,i=e.length;t<i;t++)r=Math.max(r,n.distanceToSquared(e[t]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius*=e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;gi.subVectors(e,this.center);let t=gi.lengthSq();if(t>this.radius*this.radius){let e=Math.sqrt(t),n=(e-this.radius)*.5;this.center.addScaledVector(gi,n/e),this.radius+=n}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(_i.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(gi.copy(e.center).add(_i)),this.expandByPoint(gi.copy(e.center).sub(_i))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},yi=0,bi=new U,xi=new Cr,Si=new V,Ci=new Jr,wi=new Jr,Ti=new V,Ei=class e extends Qt{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:yi++}),this.uuid=rn(),this.name=``,this.type=`BufferGeometry`,this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return this.index=Array.isArray(e)?new(Ht(e)?mi:pi)(e,1):e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let t=new H().getNormalMatrix(e);n.applyNormalMatrix(t),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return bi.makeRotationFromQuaternion(e),this.applyMatrix4(bi),this}rotateX(e){return bi.makeRotationX(e),this.applyMatrix4(bi),this}rotateY(e){return bi.makeRotationY(e),this.applyMatrix4(bi),this}rotateZ(e){return bi.makeRotationZ(e),this.applyMatrix4(bi),this}translate(e,t,n){return bi.makeTranslation(e,t,n),this.applyMatrix4(bi),this}scale(e,t,n){return bi.makeScale(e,t,n),this.applyMatrix4(bi),this}lookAt(e){return xi.lookAt(e),xi.updateMatrix(),this.applyMatrix4(xi.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Si).negate(),this.translate(Si.x,Si.y,Si.z),this}setFromPoints(e){let t=this.getAttribute(`position`);if(t===void 0){let t=[];for(let n=0,r=e.length;n<r;n++){let r=e[n];t.push(r.x,r.y,r.z||0)}this.setAttribute(`position`,new G(t,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let n=e[r];t.setXYZ(r,n.x,n.y,n.z||0)}e.length>t.count&&R(`BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.`),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Jr);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)z(`BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.`,this),this.boundingBox.set(new V(-1/0,-1/0,-1/0),new V(1/0,1/0,1/0));else{if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];Ci.setFromBufferAttribute(n),this.morphTargetsRelative?(Ti.addVectors(this.boundingBox.min,Ci.min),this.boundingBox.expandByPoint(Ti),Ti.addVectors(this.boundingBox.max,Ci.max),this.boundingBox.expandByPoint(Ti)):(this.boundingBox.expandByPoint(Ci.min),this.boundingBox.expandByPoint(Ci.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&z(`BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.`,this)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new vi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)z(`BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.`,this),this.boundingSphere.set(new V,1/0);else if(e){let n=this.boundingSphere.center;if(Ci.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];wi.setFromBufferAttribute(n),this.morphTargetsRelative?(Ti.addVectors(Ci.min,wi.min),Ci.expandByPoint(Ti),Ti.addVectors(Ci.max,wi.max),Ci.expandByPoint(Ti)):(Ci.expandByPoint(wi.min),Ci.expandByPoint(wi.max))}Ci.getCenter(n);let r=0;for(let t=0,i=e.count;t<i;t++)Ti.fromBufferAttribute(e,t),r=Math.max(r,n.distanceToSquared(Ti));if(t)for(let i=0,a=t.length;i<a;i++){let a=t[i],o=this.morphTargetsRelative;for(let t=0,i=a.count;t<i;t++)Ti.fromBufferAttribute(a,t),o&&(Si.fromBufferAttribute(e,t),Ti.add(Si)),r=Math.max(r,n.distanceToSquared(Ti))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&z(`BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.`,this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){z(`BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)`);return}let n=t.position,r=t.normal,i=t.uv,a=this.getAttribute(`tangent`);(a===void 0||a.count!==n.count)&&(a=new fi(new Float32Array(4*n.count),4),this.setAttribute(`tangent`,a));let o=[],s=[],c=new Uint8Array(n.count);for(let e=0;e<n.count;e++)o[e]=new V,s[e]=new V;let l=new V,u=new V,d=new V,f=new B,p=new B,m=new B,h=new V,g=new V;function _(e,t,r){c[e]=c[t]=c[r]=1,l.fromBufferAttribute(n,e),u.fromBufferAttribute(n,t),d.fromBufferAttribute(n,r),f.fromBufferAttribute(i,e),p.fromBufferAttribute(i,t),m.fromBufferAttribute(i,r),u.sub(l),d.sub(l),p.sub(f),m.sub(f);let a=1/(p.x*m.y-m.x*p.y);isFinite(a)&&(h.copy(u).multiplyScalar(m.y).addScaledVector(d,-p.y).multiplyScalar(a),g.copy(d).multiplyScalar(p.x).addScaledVector(u,-m.x).multiplyScalar(a),o[e].add(h),o[t].add(h),o[r].add(h),s[e].add(g),s[t].add(g),s[r].add(g))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let t=0,n=v.length;t<n;++t){let n=v[t],r=n.start,i=n.count;for(let t=r,n=r+i;t<n;t+=3)_(e.getX(t+0),e.getX(t+1),e.getX(t+2))}let y=new V,b=new V,x=new V,S=new V;function C(e){x.fromBufferAttribute(r,e),S.copy(x);let t=o[e];y.copy(t),y.sub(x.multiplyScalar(x.dot(t))).normalize(),b.crossVectors(S,t);let n=b.dot(s[e])<0?-1:1;a.setXYZW(e,y.x,y.y,y.z,n)}for(let e=0,t=n.count;e<t;++e)c[e]&&C(e);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute(`position`);if(t!==void 0){let n=this.getAttribute(`normal`);if(n===void 0||n.count!==t.count)n=new fi(new Float32Array(t.count*3),3),this.setAttribute(`normal`,n);else for(let e=0,t=n.count;e<t;e++)n.setXYZ(e,0,0,0);let r=new V,i=new V,a=new V,o=new V,s=new V,c=new V,l=new V,u=new V;if(e)for(let d=0,f=e.count;d<f;d+=3){let f=e.getX(d+0),p=e.getX(d+1),m=e.getX(d+2);r.fromBufferAttribute(t,f),i.fromBufferAttribute(t,p),a.fromBufferAttribute(t,m),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),o.fromBufferAttribute(n,f),s.fromBufferAttribute(n,p),c.fromBufferAttribute(n,m),o.add(l),s.add(l),c.add(l),n.setXYZ(f,o.x,o.y,o.z),n.setXYZ(p,s.x,s.y,s.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let e=0,o=t.count;e<o;e+=3)r.fromBufferAttribute(t,e+0),i.fromBufferAttribute(t,e+1),a.fromBufferAttribute(t,e+2),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),n.setXYZ(e+0,l.x,l.y,l.z),n.setXYZ(e+1,l.x,l.y,l.z),n.setXYZ(e+2,l.x,l.y,l.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Ti.fromBufferAttribute(e,t),Ti.normalize(),e.setXYZ(t,Ti.x,Ti.y,Ti.z)}toNonIndexed(){function t(e,t){let n=e.array,r=e.itemSize,i=e.normalized,a=new n.constructor(t.length*r),o=0,s=0;for(let i=0,c=t.length;i<c;i++){o=e.isInterleavedBufferAttribute?t[i]*e.data.stride+e.offset:t[i]*r;for(let e=0;e<r;e++)a[s++]=n[o++]}return new fi(a,r,i)}if(this.index===null)return R(`BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed.`),this;let n=new e,r=this.index.array,i=this.attributes;for(let e in i){let a=t(i[e],r);n.setAttribute(e,a)}let a=this.morphAttributes;for(let e in a){let i=[],o=a[e];for(let e=0,n=o.length;e<n;e++){let n=t(o[e],r);i.push(n)}n.morphAttributes[e]=i}n.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let e=0,t=o.length;e<t;e++){let t=o[e];n.addGroup(t.start,t.count,t.materialIndex)}return n}toJSON(){let e={metadata:{version:4.7,type:`BufferGeometry`,generator:`BufferGeometry.toJSON`}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?`BufferGeometry`:this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let t=this.parameters;for(let n in t)t[n]!==void 0&&(e[n]=t[n]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let t in n){let r=n[t];e.data.attributes[t]=r.toJSON(e.data)}let r={},i=!1;for(let t in this.morphAttributes){let n=this.morphAttributes[t],a=[];for(let t=0,r=n.length;t<r;t++){let r=n[t];a.push(r.toJSON(e.data))}a.length>0&&(r[t]=a,i=!0)}i&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let e in r){let n=r[e];this.setAttribute(e,n.clone(t))}let i=e.morphAttributes;for(let e in i){let n=[],r=i[e];for(let e=0,i=r.length;e<i;e++)n.push(r[e].clone(t));this.morphAttributes[e]=n}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let e=0,t=a.length;e<t;e++){let t=a[e];this.addGroup(t.start,t.count,t.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let s=e.boundingSphere;return s!==null&&(this.boundingSphere=s.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:`dispose`})}},Di=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e===void 0?0:e.length/t,this.usage=zt,this.updateRanges=[],this.version=0,this.uuid=rn()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let r=0,i=this.stride;r<i;r++)this.array[e+r]=t.array[n+r];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Oi(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),r=new this.constructor(n,this.stride);return r.setUsage(this.usage),r}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Oi(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function Oi(e){return e.buffer._uuid===void 0&&(e.buffer._uuid=rn()),e.byteOffset===0&&e.byteLength===e.buffer.byteLength?e.buffer._uuid:e.buffer._uuid+`:`+e.byteOffset+`:`+e.byteLength}var ki=new V,Ai=class e{constructor(e,t,n,r=!1){this.isInterleavedBufferAttribute=!0,this.name=``,this.data=e,this.itemSize=t,this.offset=n,this.normalized=r,this._normalizationScale=e===void 0?void 0:wn(e.array)}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)ki.fromBufferAttribute(this,t),ki.applyMatrix4(e),this.setXYZ(t,ki.x,ki.y,ki.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)ki.fromBufferAttribute(this,t),ki.applyNormalMatrix(e),this.setXYZ(t,ki.x,ki.y,ki.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)ki.fromBufferAttribute(this,t),ki.transformDirection(e),this.setXYZ(t,ki.x,ki.y,ki.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this.data.array[e+3]=i,this}clone(t){if(t===void 0){qt(`InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.`);let e=[];for(let t=0;t<this.count;t++){let n=t*this.data.stride+this.offset;for(let t=0;t<this.itemSize;t++)e.push(this.data.array[n+t])}return new fi(new this.array.constructor(e),this.itemSize,this.normalized)}return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new e(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){qt(`InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.`);let e=[];for(let t=0;t<this.count;t++){let n=t*this.data.stride+this.offset;for(let t=0;t<this.itemSize;t++)e.push(this.data.array[n+t])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t===void 0?Tn(e,this.data.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?En(e,this.data.array):Math.round(e*t)}},ji=new V,Mi=new V,Ni=new H,Pi=class{constructor(e=new V(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=ji.subVectors(n,t).cross(Mi.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let r=e.delta(ji),i=this.normal.dot(r);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/i;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(r,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Ni.getNormalMatrix(e),r=this.coplanarPoint(ji).applyMatrix4(e),i=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(i),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},Fi=0,Ii=class extends Qt{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Fi++}),this.uuid=rn(),this.name=``,this.type=`Material`,this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new W(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Rt,this.stencilZFail=Rt,this.stencilZPass=Rt,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){R(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?R(`Material: '${t}' is not a property of THREE.${this.type}.`):r&&r.isColor?r.set(n):r&&r.isVector2&&n&&n.isVector2||r&&r.isEuler&&n&&n.isEuler||r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:`Material`,generator:`Material.toJSON`}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(e=>e.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}if(t){let t=r(e.textures),i=r(e.images);t.length>0&&(n.textures=t),i.length>0&&(n.images=i)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new W().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(e=>new Pi().fromJSON(e))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(this.vertexColors=typeof e.vertexColors==`number`?e.vertexColors>0:e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let t=e.normalScale;Array.isArray(t)===!1&&(t=[t,t]),this.normalScale=new B().fromArray(t)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new B().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let e=t.length;n=Array(e);for(let r=0;r!==e;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:`dispose`})}set needsUpdate(e){e===!0&&this.version++}},Li=class extends Ii{constructor(e){super(),this.isSpriteMaterial=!0,this.type=`SpriteMaterial`,this.color=new W(0xffffff),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Ri,zi=new V,Bi=new V,Vi=new V,Hi=new B,Ui=new B,Wi=new U,Gi=new V,Ki=new V,qi=new V,Ji=new B,Yi=new B,Xi=new B,Zi=class extends Cr{constructor(e=new Li){if(super(),this.isSprite=!0,this.type=`Sprite`,Ri===void 0){Ri=new Ei;let e=new Di(new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),5);Ri.setIndex([0,1,2,0,2,3]),Ri.setAttribute(`position`,new Ai(e,3,0,!1)),Ri.setAttribute(`uv`,new Ai(e,2,3,!1))}this.geometry=Ri,this.material=e,this.center=new B(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&z(`Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.`),Bi.setFromMatrixScale(this.matrixWorld),Wi.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Vi.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Bi.multiplyScalar(-Vi.z);let n=this.material.rotation,r,i;n!==0&&(i=Math.cos(n),r=Math.sin(n));let a=this.center;Qi(Gi.set(-.5,-.5,0),Vi,a,Bi,r,i),Qi(Ki.set(.5,-.5,0),Vi,a,Bi,r,i),Qi(qi.set(.5,.5,0),Vi,a,Bi,r,i),Ji.set(0,0),Yi.set(1,0),Xi.set(1,1);let o=e.ray.intersectTriangle(Gi,Ki,qi,!1,zi);if(o===null&&(Qi(Ki.set(-.5,.5,0),Vi,a,Bi,r,i),Yi.set(0,1),o=e.ray.intersectTriangle(Gi,qi,Ki,!1,zi),o===null))return;let s=e.ray.origin.distanceTo(zi);s<e.near||s>e.far||t.push({distance:s,point:zi.clone(),uv:qr.getInterpolation(zi,Gi,Ki,qi,Ji,Yi,Xi,new B),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}toJSON(e){let t=super.toJSON(e);return t.object.center=this.center.toArray(),t}};function Qi(e,t,n,r,i,a){Hi.subVectors(e,n).addScalar(.5).multiply(r),i===void 0?Ui.copy(Hi):(Ui.x=a*Hi.x-i*Hi.y,Ui.y=i*Hi.x+a*Hi.y),e.copy(t),e.x+=Ui.x,e.y+=Ui.y,e.applyMatrix4(Wi)}var $i=new V,ea=new V,ta=new V,na=new V,ra=class{constructor(e=new V,t=new V(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,$i)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=$i.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):($i.copy(this.origin).addScaledVector(this.direction,t),$i.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){ea.copy(e).add(t).multiplyScalar(.5),ta.copy(t).sub(e).normalize(),na.copy(this.origin).sub(ea);let i=e.distanceTo(t)*.5,a=-this.direction.dot(ta),o=na.dot(this.direction),s=-na.dot(ta),c=na.lengthSq(),l=Math.abs(1-a*a),u,d,f,p;if(l>0){if(u=a*s-o,d=a*o-s,p=i*l,u>=0){if(d>=-p){if(d<=p){let e=1/l;u*=e,d*=e,f=u*(u+a*d+2*o)+d*(a*u+d+2*s)+c}else d=i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d=-i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d<=-p?(u=Math.max(0,-(-a*i+o)),d=u>0?-i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c):d<=p?(u=0,d=Math.min(Math.max(-i,-s),i),f=d*(d+2*s)+c):(u=Math.max(0,-(a*i+o)),d=u>0?i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c)}else d=a>0?-i:i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(ea).addScaledVector(ta,d),f}intersectSphere(e,t){if(e.radius<0)return null;$i.subVectors(e.center,this.origin);let n=$i.dot(this.direction),r=$i.dot($i)-n*n,i=e.radius*e.radius;if(r>i)return null;let a=Math.sqrt(i-r),o=n-a,s=n+a;return s<0?null:o<0?this.at(s,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,i,a,o,s,c=1/this.direction.x,l=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),l>=0?(i=(e.min.y-d.y)*l,a=(e.max.y-d.y)*l):(i=(e.max.y-d.y)*l,a=(e.min.y-d.y)*l),n>a||i>r||((i>n||isNaN(n))&&(n=i),(a<r||isNaN(r))&&(r=a),u>=0?(o=(e.min.z-d.z)*u,s=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,s=(e.min.z-d.z)*u),n>s||o>r)||((o>n||n!==n)&&(n=o),(s<r||r!==r)&&(r=s),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,$i)!==null}intersectTriangle(e,t,n,r,i){let a=this.origin,o=this.direction,s=o.x,c=o.y,l=o.z,u=e.x-a.x,d=e.y-a.y,f=e.z-a.z,p=t.x-a.x,m=t.y-a.y,h=t.z-a.z,g=n.x-a.x,_=n.y-a.y,v=n.z-a.z,y=Math.abs(s),b=Math.abs(c),x=Math.abs(l),S,C,w,T,E,D,O,k,A,j,M,N;if(y>=b&&y>=x?(w=s,D=u,A=p,N=g,s>=0?(S=c,C=l,T=d,E=f,O=m,k=h,j=_,M=v):(S=l,C=c,T=f,E=d,O=h,k=m,j=v,M=_)):b>=x?(w=c,D=d,A=m,N=_,c>=0?(S=l,C=s,T=f,E=u,O=h,k=p,j=v,M=g):(S=s,C=l,T=u,E=f,O=p,k=h,j=g,M=v)):(w=l,D=f,A=h,N=v,l>=0?(S=s,C=c,T=u,E=d,O=p,k=m,j=g,M=_):(S=c,C=s,T=d,E=u,O=m,k=p,j=_,M=g)),w===0)return null;let ee=S/w,te=C/w,ne=1/w,re=T-ee*D,ie=E-te*D,ae=O-ee*A,oe=k-te*A,se=j-ee*N,ce=M-te*N,le=se*oe-ce*ae,ue=re*ce-ie*se,de=ae*ie-oe*re;if(r){if(le<0||ue<0||de<0)return null}else if((le<0||ue<0||de<0)&&(le>0||ue>0||de>0))return null;let fe=le+ue+de;if(fe===0)return null;let pe=ne*(le*D+ue*A+de*N);return(fe>0?pe<0:pe>0)?null:this.at(pe/fe,i)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},K=class extends Ii{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type=`MeshBasicMaterial`,this.color=new W(0xffffff),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new or,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},ia=new U,aa=new ra,oa=new vi,sa=new V,ca=new V,la=new V,ua=new V,da=new V,fa=new V,pa=new V,ma=new V,ha=class extends Cr{constructor(e=new Ei,t=new K){super(),this.isMesh=!0,this.type=`Mesh`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}getVertexPosition(e,t){let n=this.geometry,r=n.attributes.position,i=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(r,e);let o=this.morphTargetInfluences;if(i&&o){fa.set(0,0,0);for(let n=0,r=i.length;n<r;n++){let r=o[n],s=i[n];r!==0&&(da.fromBufferAttribute(s,e),a?fa.addScaledVector(da,r):fa.addScaledVector(da.sub(t),r))}t.add(fa)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.material,i=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),oa.copy(n.boundingSphere),oa.applyMatrix4(i),aa.copy(e.ray).recast(e.near),oa.containsPoint(aa.origin)===!1&&(aa.intersectSphere(oa,sa)===null||aa.origin.distanceToSquared(sa)>(e.far-e.near)**2)||(ia.copy(i).invert(),aa.copy(e.ray).applyMatrix4(ia),(n.boundingBox===null||aa.intersectsBox(n.boundingBox)!==!1)&&this._computeIntersections(e,t,aa)))}_computeIntersections(e,t,n){let r,i=this.geometry,a=this.material,o=i.index,s=i.attributes.position,c=i.attributes.uv,l=i.attributes.uv1,u=i.attributes.normal,d=i.groups,f=i.drawRange;if(o!==null){if(Array.isArray(a))for(let i=0,s=d.length;i<s;i++){let s=d[i],p=a[s.materialIndex],m=Math.max(s.start,f.start),h=Math.min(o.count,Math.min(s.start+s.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=o.getX(i),d=o.getX(i+1),f=o.getX(i+2);r=_a(this,p,e,n,c,l,u,a,d,f),r&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=s.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),s=Math.min(o.count,f.start+f.count);for(let d=i,f=s;d<f;d+=3){let i=o.getX(d),s=o.getX(d+1),f=o.getX(d+2);r=_a(this,a,e,n,c,l,u,i,s,f),r&&(r.faceIndex=Math.floor(d/3),t.push(r))}}}else if(s!==void 0){if(Array.isArray(a))for(let i=0,o=d.length;i<o;i++){let o=d[i],p=a[o.materialIndex],m=Math.max(o.start,f.start),h=Math.min(s.count,Math.min(o.start+o.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=i,s=i+1,d=i+2;r=_a(this,p,e,n,c,l,u,a,s,d),r&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=o.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),o=Math.min(s.count,f.start+f.count);for(let s=i,d=o;s<d;s+=3){let i=s,o=s+1,d=s+2;r=_a(this,a,e,n,c,l,u,i,o,d),r&&(r.faceIndex=Math.floor(s/3),t.push(r))}}}}};function ga(e,t,n,r,i,a,o,s){let c;if(c=t.side===1?r.intersectTriangle(o,a,i,!0,s):r.intersectTriangle(i,a,o,t.side===0,s),c===null)return null;ma.copy(s),ma.applyMatrix4(e.matrixWorld);let l=n.ray.origin.distanceTo(ma);return l<n.near||l>n.far?null:{distance:l,point:ma.clone(),object:e}}function _a(e,t,n,r,i,a,o,s,c,l){e.getVertexPosition(s,ca),e.getVertexPosition(c,la),e.getVertexPosition(l,ua);let u=ga(e,t,n,r,ca,la,ua,pa);if(u){let e=new V;qr.getBarycoord(pa,ca,la,ua,e),i&&(u.uv=qr.getInterpolatedAttribute(i,s,c,l,e,new B)),a&&(u.uv1=qr.getInterpolatedAttribute(a,s,c,l,e,new B)),o&&(u.normal=qr.getInterpolatedAttribute(o,s,c,l,e,new V),u.normal.dot(r.direction)>0&&u.normal.multiplyScalar(-1));let t={a:s,b:c,c:l,normal:new V,materialIndex:0};qr.getNormal(ca,la,ua,t.normal),u.face=t,u.barycoord=e}return u}var va=new Kn,ya=new Kn,ba=new Kn,xa=new Kn,Sa=new U,Ca=new V,wa=new vi,Ta=new U,Ea=new ra,Da=class extends ha{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type=`SkinnedMesh`,this.bindMode=me,this.bindMatrix=new U,this.bindMatrixInverse=new U,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new Jr),this.boundingBox.makeEmpty();let t=e.getAttribute(`position`);for(let e=0;e<t.count;e++)this.getVertexPosition(e,Ca),this.boundingBox.expandByPoint(Ca)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new vi),this.boundingSphere.makeEmpty();let t=e.getAttribute(`position`);for(let e=0;e<t.count;e++)this.getVertexPosition(e,Ca),this.boundingSphere.expandByPoint(Ca)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox===null?null:e.boundingBox.clone(),this.boundingSphere=e.boundingSphere===null?null:e.boundingSphere.clone(),this}raycast(e,t){let n=this.material,r=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),wa.copy(this.boundingSphere),wa.applyMatrix4(r),e.ray.intersectsSphere(wa)!==!1&&(Ta.copy(r).invert(),Ea.copy(e.ray).applyMatrix4(Ta),(this.boundingBox===null||Ea.intersectsBox(this.boundingBox)!==!1)&&this._computeIntersections(e,t,Ea)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new Kn,t=this.geometry.attributes.skinWeight;for(let n=0,r=t.count;n<r;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r===1/0?e.set(1,0,0,0):e.multiplyScalar(r),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===`attached`?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===`detached`?this.bindMatrixInverse.copy(this.bindMatrix).invert():R(`SkinnedMesh: Unrecognized bindMode: `+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,r=this.geometry;ya.fromBufferAttribute(r.attributes.skinIndex,e),ba.fromBufferAttribute(r.attributes.skinWeight,e),t.isVector4?(va.copy(t),t.set(0,0,0,0)):(va.set(t.x,t.y,t.z,1),t.set(0,0,0)),va.applyMatrix4(this.bindMatrix);for(let e=0;e<4;e++){let r=ba.getComponent(e);if(r!==0){let i=ya.getComponent(e);Sa.multiplyMatrices(n.bones[i].matrixWorld,n.boneInverses[i]),t.addScaledVector(xa.copy(va).applyMatrix4(Sa),r)}}return t.isVector4&&(t.w=va.w),t.applyMatrix4(this.bindMatrixInverse)}},Oa=class extends Cr{constructor(){super(),this.isBone=!0,this.type=`Bone`}},ka=class extends Gn{constructor(e=null,t=1,n=1,r,i,a,o,s,c=ve,l=ve,u,d){super(null,a,o,s,c,l,r,i,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Aa=new U,ja=new U,Ma=class e{constructor(e=[],t=[]){this.uuid=rn(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){R(`Skeleton: Number of inverse bone matrices does not match amount of bones.`),this.boneInverses=[];for(let e=0,t=this.bones.length;e<t;e++)this.boneInverses.push(new U)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let t=new U;this.bones[e]&&t.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(t)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let t=this.bones[e];t&&t.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let t=this.bones[e];t&&(t.parent&&t.parent.isBone?(t.matrix.copy(t.parent.matrixWorld).invert(),t.matrix.multiply(t.matrixWorld)):t.matrix.copy(t.matrixWorld),t.matrix.decompose(t.position,t.quaternion,t.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,r=this.boneTexture;for(let r=0,i=e.length;r<i;r++){let i=e[r]?e[r].matrixWorld:ja;Aa.multiplyMatrices(i,t[r]),Aa.toArray(n,r*16)}r!==null&&(r.needsUpdate=!0)}clone(){return new e(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new ka(t,e,e,I,ke);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let n=this.bones[t];if(n.name===e)return n}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,r=e.bones.length;n<r;n++){let r=e.bones[n],i=t[r];i===void 0&&(R(`Skeleton: No bone found with UUID:`,r),i=new Oa),this.bones.push(i),this.boneInverses.push(new U().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:`Skeleton`,generator:`Skeleton.toJSON`},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let r=0,i=t.length;r<i;r++){let i=t[r];e.bones.push(i.uuid);let a=n[r];e.boneInverses.push(a.toArray())}return e}},Na=class extends fi{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Pa=new U,Fa=new U,Ia=[],La=new Jr,Ra=new U,za=new ha,Ba=new vi,Va=class extends ha{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Na(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let e=0;e<n;e++)this.setMatrixAt(e,Ra)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Jr),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Pa),La.copy(e.boundingBox).applyMatrix4(Pa),this.boundingBox.union(La)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new vi),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Pa),Ba.copy(e.boundingSphere).applyMatrix4(Pa),this.boundingSphere.union(Ba)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture===null?null:e.morphTexture.clone(),this.instanceColor=e.instanceColor===null?null:e.instanceColor.clone(),this.count=e.count,this.boundingBox=e.boundingBox===null?null:e.boundingBox.clone(),this.boundingSphere=e.boundingSphere===null?null:e.boundingSphere.clone(),this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,r=this.morphTexture.source.data.data,i=e*(n.length+1)+1;for(let e=0;e<n.length;e++)n[e]=r[i+e]}raycast(e,t){let n=this.matrixWorld,r=this.count;if(za.geometry=this.geometry,za.material=this.material,za.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ba.copy(this.boundingSphere),Ba.applyMatrix4(n),e.ray.intersectsSphere(Ba)!==!1))for(let i=0;i<r;i++){this.getMatrixAt(i,Pa),Fa.multiplyMatrices(n,Pa),za.matrixWorld=Fa,za.raycast(e,Ia);for(let e=0,n=Ia.length;e<n;e++){let n=Ia[e];n.instanceId=i,n.object=this,t.push(n)}Ia.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new Na(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new ka(new Float32Array(r*this.count),r,this.count,Re,ke));let i=this.morphTexture.source.data.data,a=0;for(let e=0;e<n.length;e++)a+=n[e];let o=this.geometry.morphTargetsRelative?1:1-a,s=r*e;return i[s]=o,i.set(n,s+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Ha=new vi,Ua=new B(.5,.5),Wa=new V,Ga=class{constructor(e=new Pi,t=new Pi,n=new Pi,r=new Pi,i=new Pi,a=new Pi){this.planes=[e,t,n,r,i,a]}set(e,t,n,r,i,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(i),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Vt,n=!1){let r=this.planes,i=e.elements,a=i[0],o=i[1],s=i[2],c=i[3],l=i[4],u=i[5],d=i[6],f=i[7],p=i[8],m=i[9],h=i[10],g=i[11],_=i[12],v=i[13],y=i[14],b=i[15];if(r[0].setComponents(c-a,f-l,g-p,b-_).normalize(),r[1].setComponents(c+a,f+l,g+p,b+_).normalize(),r[2].setComponents(c+o,f+u,g+m,b+v).normalize(),r[3].setComponents(c-o,f-u,g-m,b-v).normalize(),n)r[4].setComponents(s,d,h,y).normalize(),r[5].setComponents(c-s,f-d,g-h,b-y).normalize();else if(r[4].setComponents(c-s,f-d,g-h,b-y).normalize(),t===2e3)r[5].setComponents(c+s,f+d,g+h,b+y).normalize();else if(t===2001)r[5].setComponents(s,d,h,y).normalize();else throw Error(`THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: `+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Ha.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Ha.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Ha)}intersectsSprite(e){return Ha.center.set(0,0,0),Ha.radius=.7071067811865476+Ua.distanceTo(e.center),Ha.applyMatrix4(e.matrixWorld),this.intersectsSphere(Ha)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let e=0;e<6;e++)if(t[e].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(Wa.x=r.normal.x>0?e.max.x:e.min.x,Wa.y=r.normal.y>0?e.max.y:e.min.y,Wa.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(Wa)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Ka=new U,qa=class e{constructor(){this.coordinateSystem=Vt,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let e=0;e<t.length;e++){let r=t[e];Ka.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[e]===void 0&&(n[e]=new Ga),n[e].setFromProjectionMatrix(Ka,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new Ga),t[r].copy(n[r]);return this._count=e._count,this}clone(){return new e().copy(this)}},Ja=class extends Ii{constructor(e){super(),this.isLineBasicMaterial=!0,this.type=`LineBasicMaterial`,this.color=new W(0xffffff),this.map=null,this.linewidth=1,this.linecap=`round`,this.linejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Ya=new V,Xa=new V,Za=new U,Qa=new ra,$a=new vi,eo=new V,to=new V,no=class extends Cr{constructor(e=new Ei,t=new Ja){super(),this.isLine=!0,this.type=`Line`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let e=1,r=t.count;e<r;e++)Ya.fromBufferAttribute(t,e-1),Xa.fromBufferAttribute(t,e),n[e]=n[e-1],n[e]+=Ya.distanceTo(Xa);e.setAttribute(`lineDistance`,new G(n,1))}else R(`Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.`);return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.matrixWorld,i=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),$a.copy(n.boundingSphere),$a.applyMatrix4(r),$a.radius+=i,e.ray.intersectsSphere($a)===!1)return;Za.copy(r).invert(),Qa.copy(e.ray).applyMatrix4(Za);let o=i/((this.scale.x+this.scale.y+this.scale.z)/3),s=o*o,c=this.isLineSegments?2:1,l=n.index,u=n.attributes.position;if(l!==null){let n=Math.max(0,a.start),r=Math.min(l.count,a.start+a.count);for(let i=n,a=r-1;i<a;i+=c){let n=l.getX(i),r=l.getX(i+1),a=ro(this,e,Qa,s,n,r,i);a&&t.push(a)}if(this.isLineLoop){let i=l.getX(r-1),a=l.getX(n),o=ro(this,e,Qa,s,i,a,r-1);o&&t.push(o)}}else{let n=Math.max(0,a.start),r=Math.min(u.count,a.start+a.count);for(let i=n,a=r-1;i<a;i+=c){let n=ro(this,e,Qa,s,i,i+1,i);n&&t.push(n)}if(this.isLineLoop){let i=ro(this,e,Qa,s,r-1,n,r-1);i&&t.push(i)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}};function ro(e,t,n,r,i,a,o){let s=e.geometry.attributes.position;if(Ya.fromBufferAttribute(s,i),Xa.fromBufferAttribute(s,a),n.distanceSqToSegment(Ya,Xa,eo,to)>r)return;eo.applyMatrix4(e.matrixWorld);let c=t.ray.origin.distanceTo(eo);if(!(c<t.near||c>t.far))return{distance:c,point:to.clone().applyMatrix4(e.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:e}}var io=new V,ao=new V,oo=class extends no{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type=`LineSegments`}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let e=0,r=t.count;e<r;e+=2)io.fromBufferAttribute(t,e),ao.fromBufferAttribute(t,e+1),n[e]=e===0?0:n[e-1],n[e+1]=n[e]+io.distanceTo(ao);e.setAttribute(`lineDistance`,new G(n,1))}else R(`LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.`);return this}},so=class extends no{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type=`LineLoop`}},co=class extends Ii{constructor(e){super(),this.isPointsMaterial=!0,this.type=`PointsMaterial`,this.color=new W(0xffffff),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},lo=new U,uo=new ra,fo=new vi,po=new V,mo=class extends Cr{constructor(e=new Ei,t=new co){super(),this.isPoints=!0,this.type=`Points`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.matrixWorld,i=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),fo.copy(n.boundingSphere),fo.applyMatrix4(r),fo.radius+=i,e.ray.intersectsSphere(fo)===!1)return;lo.copy(r).invert(),uo.copy(e.ray).applyMatrix4(lo);let o=i/((this.scale.x+this.scale.y+this.scale.z)/3),s=o*o,c=n.index,l=n.attributes.position;if(c!==null){let n=Math.max(0,a.start),i=Math.min(c.count,a.start+a.count);for(let a=n,o=i;a<o;a++){let n=c.getX(a);po.fromBufferAttribute(l,n),ho(po,n,s,r,e,t,this)}}else{let n=Math.max(0,a.start),i=Math.min(l.count,a.start+a.count);for(let a=n,o=i;a<o;a++)po.fromBufferAttribute(l,a),ho(po,a,s,r,e,t,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}};function ho(e,t,n,r,i,a,o){let s=uo.distanceSqToPoint(e);if(s<n){let n=new V;uo.closestPointToPoint(e,n),n.applyMatrix4(r);let c=i.ray.origin.distanceTo(n);if(c<i.near||c>i.far)return;a.push({distance:c,distanceToRay:Math.sqrt(s),point:n,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var go=class extends Gn{constructor(e=[],t=301,n,r,i,a,o,s,c,l){super(e,t,n,r,i,a,o,s,c,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},_o=class extends Gn{constructor(e,t,n,r,i,a,o,s,c){super(e,t,n,r,i,a,o,s,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},vo=class extends Gn{constructor(e,t,n=Oe,r,i,a,o=ve,s=ve,c,l=L,u=1){if(l!==1026&&l!==1027)throw Error(`THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat`);super({width:e,height:t,depth:u},r,i,a,o,s,l,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Vn(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},yo=class extends vo{constructor(e,t=Oe,n=301,r,i,a=ve,o=ve,s,c=L){let l={width:e,height:e,depth:1},u=[l,l,l,l,l,l];super(e,e,t,n,r,i,a,o,s,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},bo=class extends Gn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},xo=class e extends Ei{constructor(e=1,t=1,n=1,r=1,i=1,a=1){super(),this.type=`BoxGeometry`,this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:i,depthSegments:a};let o=this;r=Math.floor(r),i=Math.floor(i),a=Math.floor(a);let s=[],c=[],l=[],u=[],d=0,f=0;p(`z`,`y`,`x`,-1,-1,n,t,e,a,i,0),p(`z`,`y`,`x`,1,-1,n,t,-e,a,i,1),p(`x`,`z`,`y`,1,1,e,n,t,r,a,2),p(`x`,`z`,`y`,1,-1,e,n,-t,r,a,3),p(`x`,`y`,`z`,1,-1,e,t,n,r,i,4),p(`x`,`y`,`z`,-1,-1,e,t,-n,r,i,5),this.setIndex(s),this.setAttribute(`position`,new G(c,3)),this.setAttribute(`normal`,new G(l,3)),this.setAttribute(`uv`,new G(u,2));function p(e,t,n,r,i,a,p,m,h,g,_){let v=a/h,y=p/g,b=a/2,x=p/2,S=m/2,C=h+1,w=g+1,T=0,E=0,D=new V;for(let a=0;a<w;a++){let o=a*y-x;for(let s=0;s<C;s++)D[e]=(s*v-b)*r,D[t]=o*i,D[n]=S,c.push(D.x,D.y,D.z),D[e]=0,D[t]=0,D[n]=m>0?1:-1,l.push(D.x,D.y,D.z),u.push(s/h),u.push(1-a/g),T+=1}for(let e=0;e<g;e++)for(let t=0;t<h;t++){let n=d+t+C*e,r=d+t+C*(e+1),i=d+(t+1)+C*(e+1),a=d+(t+1)+C*e;s.push(n,r,a),s.push(r,i,a),E+=6}o.addGroup(f,E,_),f+=E,d+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},So=class e extends Ei{constructor(e=1,t=1,n=4,r=8,i=1){super(),this.type=`CapsuleGeometry`,this.parameters={radius:e,height:t,capSegments:n,radialSegments:r,heightSegments:i},t=Math.max(0,t),n=Math.max(1,Math.floor(n)),r=Math.max(3,Math.floor(r)),i=Math.max(1,Math.floor(i));let a=[],o=[],s=[],c=[],l=t/2,u=Math.PI/2*e,d=t,f=2*u+d,p=n*2+i,m=r+1,h=new V,g=new V;for(let _=0;_<=p;_++){let v=0,y=0,b=0,x=0;if(_<=n){let t=_/n,r=t*Math.PI/2;y=-l-e*Math.cos(r),b=e*Math.sin(r),x=-e*Math.cos(r),v=t*u}else if(_<=n+i){let r=(_-n)/i;y=-l+r*t,b=e,x=0,v=u+r*d}else{let t=(_-n-i)/n,r=t*Math.PI/2;y=l+e*Math.sin(r),b=e*Math.cos(r),x=e*Math.sin(r),v=u+d+t*u}let S=Math.max(0,Math.min(1,v/f)),C=0;_===0?C=.5/r:_===p&&(C=-.5/r);for(let e=0;e<=r;e++){let t=e/r,n=t*Math.PI*2,i=Math.sin(n),a=Math.cos(n);g.x=-b*a,g.y=y,g.z=b*i,o.push(g.x,g.y,g.z),h.set(-b*a,x,b*i),h.normalize(),s.push(h.x,h.y,h.z),c.push(t+C,S)}if(_>0){let e=(_-1)*m;for(let t=0;t<r;t++){let n=e+t,r=e+t+1,i=_*m+t,o=_*m+t+1;a.push(n,r,i),a.push(r,o,i)}}}this.setIndex(a),this.setAttribute(`position`,new G(o,3)),this.setAttribute(`normal`,new G(s,3)),this.setAttribute(`uv`,new G(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}},Co=class e extends Ei{constructor(e=1,t=32,n=0,r=Math.PI*2){super(),this.type=`CircleGeometry`,this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:r},t=Math.max(3,t);let i=[],a=[],o=[],s=[],c=new V,l=new B;a.push(0,0,0),o.push(0,0,1),s.push(.5,.5);for(let i=0,u=3;i<=t;i++,u+=3){let d=n+i/t*r;c.x=e*Math.cos(d),c.y=e*Math.sin(d),a.push(c.x,c.y,c.z),o.push(0,0,1),l.x=(a[u]/e+1)/2,l.y=(a[u+1]/e+1)/2,s.push(l.x,l.y)}for(let e=1;e<=t;e++)i.push(e,e+1,0);this.setIndex(i),this.setAttribute(`position`,new G(a,3)),this.setAttribute(`normal`,new G(o,3)),this.setAttribute(`uv`,new G(s,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.segments,t.thetaStart,t.thetaLength)}},wo=class e extends Ei{constructor(e=1,t=1,n=1,r=32,i=1,a=!1,o=0,s=Math.PI*2){super(),this.type=`CylinderGeometry`,this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:i,openEnded:a,thetaStart:o,thetaLength:s};let c=this;r=Math.floor(r),i=Math.floor(i);let l=[],u=[],d=[],f=[],p=0,m=[],h=n/2,g=0;_(),a===!1&&(e>0&&v(!0),t>0&&v(!1)),this.setIndex(l),this.setAttribute(`position`,new G(u,3)),this.setAttribute(`normal`,new G(d,3)),this.setAttribute(`uv`,new G(f,2));function _(){let a=new V,_=new V,v=0,y=(t-e)/n;for(let c=0;c<=i;c++){let l=[],g=c/i,v=g*(t-e)+e;for(let e=0;e<=r;e++){let t=e/r,i=t*s+o,c=Math.sin(i),m=Math.cos(i);_.x=v*c,_.y=-g*n+h,_.z=v*m,u.push(_.x,_.y,_.z),a.set(c,y,m).normalize(),d.push(a.x,a.y,a.z),f.push(t,1-g),l.push(p++)}m.push(l)}for(let n=0;n<r;n++)for(let r=0;r<i;r++){let a=m[r][n],o=m[r+1][n],s=m[r+1][n+1],c=m[r][n+1];(e>0||r!==0)&&(l.push(a,o,c),v+=3),(t>0||r!==i-1)&&(l.push(o,s,c),v+=3)}c.addGroup(g,v,0),g+=v}function v(n){let i=p,a=new B,m=new V,_=0,v=n===!0?e:t,y=n===!0?1:-1;for(let e=1;e<=r;e++)u.push(0,h*y,0),d.push(0,y,0),f.push(.5,.5),p++;let b=p;for(let e=0;e<=r;e++){let t=e/r*s+o,n=Math.cos(t),i=Math.sin(t);m.x=v*i,m.y=h*y,m.z=v*n,u.push(m.x,m.y,m.z),d.push(0,y,0),a.x=n*.5+.5,a.y=i*.5*y+.5,f.push(a.x,a.y),p++}for(let e=0;e<r;e++){let t=i+e,r=b+e;n===!0?l.push(r,r+1,t):l.push(r+1,r,t),_+=3}c.addGroup(g,_,n===!0?1:2),g+=_}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},To=class e extends wo{constructor(e=1,t=1,n=32,r=1,i=!1,a=0,o=Math.PI*2){super(0,e,t,n,r,i,a,o),this.type=`ConeGeometry`,this.parameters={radius:e,height:t,radialSegments:n,heightSegments:r,openEnded:i,thetaStart:a,thetaLength:o}}static fromJSON(t){return new e(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Eo=class e extends Ei{constructor(e=[],t=[],n=1,r=0){super(),this.type=`PolyhedronGeometry`,this.parameters={vertices:e,indices:t,radius:n,detail:r};let i=[],a=[];o(r),c(n),l(),this.setAttribute(`position`,new G(i,3)),this.setAttribute(`normal`,new G(i.slice(),3)),this.setAttribute(`uv`,new G(a,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function o(e){let n=new V,r=new V,i=new V;for(let a=0;a<t.length;a+=3)f(t[a+0],n),f(t[a+1],r),f(t[a+2],i),s(n,r,i,e)}function s(e,t,n,r){let i=r+1,a=[];for(let r=0;r<=i;r++){a[r]=[];let o=e.clone().lerp(n,r/i),s=t.clone().lerp(n,r/i),c=i-r;for(let e=0;e<=c;e++)e===0&&r===i?a[r][e]=o:a[r][e]=o.clone().lerp(s,e/c)}for(let e=0;e<i;e++)for(let t=0;t<2*(i-e)-1;t++){let n=Math.floor(t/2);t%2==0?(d(a[e][n+1]),d(a[e+1][n]),d(a[e][n])):(d(a[e][n+1]),d(a[e+1][n+1]),d(a[e+1][n]))}}function c(e){let t=new V;for(let n=0;n<i.length;n+=3)t.x=i[n+0],t.y=i[n+1],t.z=i[n+2],t.normalize().multiplyScalar(e),i[n+0]=t.x,i[n+1]=t.y,i[n+2]=t.z}function l(){let e=new V;for(let t=0;t<i.length;t+=3){e.x=i[t+0],e.y=i[t+1],e.z=i[t+2];let n=h(e)/2/Math.PI+.5,r=g(e)/Math.PI+.5;a.push(n,1-r)}p(),u()}function u(){for(let e=0;e<a.length;e+=6){let t=a[e+0],n=a[e+2],r=a[e+4];Math.max(t,n,r)>.9&&Math.min(t,n,r)<.1&&(t<.2&&(a[e+0]+=1),n<.2&&(a[e+2]+=1),r<.2&&(a[e+4]+=1))}}function d(e){i.push(e.x,e.y,e.z)}function f(t,n){let r=t*3;n.x=e[r+0],n.y=e[r+1],n.z=e[r+2]}function p(){let e=new V,t=new V,n=new V,r=new V,o=new B,s=new B,c=new B;for(let l=0,u=0;l<i.length;l+=9,u+=6){e.set(i[l+0],i[l+1],i[l+2]),t.set(i[l+3],i[l+4],i[l+5]),n.set(i[l+6],i[l+7],i[l+8]),o.set(a[u+0],a[u+1]),s.set(a[u+2],a[u+3]),c.set(a[u+4],a[u+5]),r.copy(e).add(t).add(n).divideScalar(3);let d=h(r);m(o,u+0,e,d),m(s,u+2,t,d),m(c,u+4,n,d)}}function m(e,t,n,r){r<0&&e.x===1&&(a[t]=e.x-1),n.x===0&&n.z===0&&(a[t]=r/2/Math.PI+.5)}function h(e){return Math.atan2(e.z,-e.x)}function g(e){return Math.atan2(-e.y,Math.sqrt(e.x*e.x+e.z*e.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.vertices,t.indices,t.radius,t.detail)}},Do=class e extends Eo{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,r=1/n,i=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-r,-n,0,-r,n,0,r,-n,0,r,n,-r,-n,0,-r,n,0,r,-n,0,r,n,0,-n,0,-r,n,0,-r,-n,0,r,n,0,r];super(i,[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9],e,t),this.type=`DodecahedronGeometry`,this.parameters={radius:e,detail:t}}static fromJSON(t){return new e(t.radius,t.detail)}},Oo=class e extends Ei{constructor(e=[new B(0,-.5),new B(.5,0),new B(0,.5)],t=12,n=0,r=Math.PI*2){super(),this.type=`LatheGeometry`,this.parameters={points:e,segments:t,phiStart:n,phiLength:r},t=Math.floor(t),r=an(r,0,Math.PI*2);let i=[],a=[],o=[],s=[],c=[],l=1/t,u=new V,d=new B,f=new V,p=new V,m=new V,h=0,g=0;for(let t=0;t<=e.length-1;t++)switch(t){case 0:h=e[t+1].x-e[t].x,g=e[t+1].y-e[t].y,f.x=+g,f.y=-h,f.z=g*0,m.copy(f),f.normalize(),s.push(f.x,f.y,f.z);break;case e.length-1:m.normalize(),s.push(m.x,m.y,m.z);break;default:h=e[t+1].x-e[t].x,g=e[t+1].y-e[t].y,f.x=+g,f.y=-h,f.z=g*0,p.copy(f),f.x+=m.x,f.y+=m.y,f.z+=m.z,f.normalize(),s.push(f.x,f.y,f.z),m.copy(p)}for(let i=0;i<=t;i++){let f=n+i*l*r,p=Math.sin(f),m=Math.cos(f);for(let n=0;n<=e.length-1;n++){u.x=e[n].x*p,u.y=e[n].y,u.z=e[n].x*m,a.push(u.x,u.y,u.z),d.x=i/t,d.y=n/(e.length-1),o.push(d.x,d.y);let r=s[3*n+0]*p,l=s[3*n+1],f=s[3*n+0]*m;c.push(r,l,f)}}for(let n=0;n<t;n++)for(let t=0;t<e.length-1;t++){let r=t+n*e.length,a=r,o=r+e.length,s=r+e.length+1,c=r+1;i.push(a,o,c),i.push(s,c,o)}this.setIndex(i),this.setAttribute(`position`,new G(a,3)),this.setAttribute(`uv`,new G(o,2)),this.setAttribute(`normal`,new G(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.points,t.segments,t.phiStart,t.phiLength)}},ko=class e extends Eo{constructor(e=1,t=0){super([1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2],e,t),this.type=`OctahedronGeometry`,this.parameters={radius:e,detail:t}}static fromJSON(t){return new e(t.radius,t.detail)}},Ao=class e extends Ei{constructor(e=1,t=1,n=1,r=1){super(),this.type=`PlaneGeometry`,this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let i=e/2,a=t/2,o=Math.floor(n),s=Math.floor(r),c=o+1,l=s+1,u=e/o,d=t/s,f=[],p=[],m=[],h=[];for(let e=0;e<l;e++){let t=e*d-a;for(let n=0;n<c;n++){let r=n*u-i;p.push(r,-t,0),m.push(0,0,1),h.push(n/o),h.push(1-e/s)}}for(let e=0;e<s;e++)for(let t=0;t<o;t++){let n=t+c*e,r=t+c*(e+1),i=t+1+c*(e+1),a=t+1+c*e;f.push(n,r,a),f.push(r,i,a)}this.setIndex(f),this.setAttribute(`position`,new G(p,3)),this.setAttribute(`normal`,new G(m,3)),this.setAttribute(`uv`,new G(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.widthSegments,t.heightSegments)}},jo=class e extends Ei{constructor(e=.5,t=1,n=32,r=1,i=0,a=Math.PI*2){super(),this.type=`RingGeometry`,this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:r,thetaStart:i,thetaLength:a},n=Math.max(3,n),r=Math.max(1,r);let o=[],s=[],c=[],l=[],u=e,d=(t-e)/r,f=new V,p=new B;for(let e=0;e<=r;e++){for(let e=0;e<=n;e++){let r=i+e/n*a;f.x=u*Math.cos(r),f.y=u*Math.sin(r),s.push(f.x,f.y,f.z),c.push(0,0,1),p.x=(f.x/t+1)/2,p.y=(f.y/t+1)/2,l.push(p.x,p.y)}u+=d}for(let e=0;e<r;e++){let t=e*(n+1);for(let e=0;e<n;e++){let r=e+t,i=r,a=r+n+1,s=r+n+2,c=r+1;o.push(i,a,c),o.push(a,s,c)}}this.setIndex(o),this.setAttribute(`position`,new G(s,3)),this.setAttribute(`normal`,new G(c,3)),this.setAttribute(`uv`,new G(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}},Mo=class e extends Ei{constructor(e=1,t=32,n=16,r=0,i=Math.PI*2,a=0,o=Math.PI){super(),this.type=`SphereGeometry`,this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:i,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let s=Math.min(a+o,Math.PI),c=0,l=[],u=new V,d=new V,f=[],p=[],m=[],h=[];for(let f=0;f<=n;f++){let g=[],_=f/n,v=a+_*o,y=e*Math.cos(v),b=Math.sqrt(e*e-y*y),x=0;f===0&&a===0?x=.5/t:f===n&&s===Math.PI&&(x=-.5/t);for(let e=0;e<=t;e++){let n=e/t,a=r+n*i;u.x=-b*Math.cos(a),u.y=y,u.z=b*Math.sin(a),p.push(u.x,u.y,u.z),d.copy(u).normalize(),m.push(d.x,d.y,d.z),h.push(n+x,1-_),g.push(c++)}l.push(g)}for(let e=0;e<n;e++)for(let r=0;r<t;r++){let t=l[e][r+1],i=l[e][r],o=l[e+1][r],c=l[e+1][r+1];(e!==0||a>0)&&f.push(t,i,c),(e!==n-1||s<Math.PI)&&f.push(i,o,c)}this.setIndex(f),this.setAttribute(`position`,new G(p,3)),this.setAttribute(`normal`,new G(m,3)),this.setAttribute(`uv`,new G(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}},No=class e extends Ei{constructor(e=1,t=.4,n=12,r=48,i=Math.PI*2,a=0,o=Math.PI*2){super(),this.type=`TorusGeometry`,this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:r,arc:i,thetaStart:a,thetaLength:o},n=Math.floor(n),r=Math.floor(r);let s=[],c=[],l=[],u=[],d=new V,f=new V,p=new V;for(let s=0;s<=n;s++){let m=a+s/n*o;for(let a=0;a<=r;a++){let o=a/r*i;f.x=(e+t*Math.cos(m))*Math.cos(o),f.y=(e+t*Math.cos(m))*Math.sin(o),f.z=t*Math.sin(m),c.push(f.x,f.y,f.z),d.x=e*Math.cos(o),d.y=e*Math.sin(o),p.subVectors(f,d).normalize(),l.push(p.x,p.y,p.z),u.push(a/r),u.push(s/n)}}for(let e=1;e<=n;e++)for(let t=1;t<=r;t++){let n=(r+1)*e+t-1,i=(r+1)*(e-1)+t-1,a=(r+1)*(e-1)+t,o=(r+1)*e+t;s.push(n,i,o),s.push(i,a,o)}this.setIndex(s),this.setAttribute(`position`,new G(c,3)),this.setAttribute(`normal`,new G(l,3)),this.setAttribute(`uv`,new G(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};function Po(e){let t={};for(let n in e){t[n]={};for(let r in e[n]){let i=e[n][r];if(Io(i))i.isRenderTargetTexture?(R(`UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms().`),t[n][r]=null):t[n][r]=i.clone();else if(Array.isArray(i)){if(Io(i[0])){let e=[];for(let t=0,n=i.length;t<n;t++)e[t]=i[t].clone();t[n][r]=e}else t[n][r]=i.slice()}else t[n][r]=i}}return t}function Fo(e){let t={};for(let n=0;n<e.length;n++){let r=Po(e[n]);for(let e in r)t[e]=r[e]}return t}function Io(e){return e&&(e.isColor||e.isMatrix3||e.isMatrix4||e.isVector2||e.isVector3||e.isVector4||e.isTexture||e.isQuaternion)}function Lo(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}function Ro(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Fn.workingColorSpace}var zo={clone:Po,merge:Fo},Bo=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Vo=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Ho=class extends Ii{constructor(e){super(),this.isShaderMaterial=!0,this.type=`ShaderMaterial`,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Bo,this.fragmentShader=Vo,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Po(e.uniforms),this.uniformsGroups=Lo(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let n in this.uniforms){let r=this.uniforms[n].value;r&&r.isTexture?t.uniforms[n]={type:`t`,value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[n]={type:`c`,value:r.getHex()}:r&&r.isVector2?t.uniforms[n]={type:`v2`,value:r.toArray()}:r&&r.isVector3?t.uniforms[n]={type:`v3`,value:r.toArray()}:r&&r.isVector4?t.uniforms[n]={type:`v4`,value:r.toArray()}:r&&r.isMatrix3?t.uniforms[n]={type:`m3`,value:r.toArray()}:r&&r.isMatrix4?t.uniforms[n]={type:`m4`,value:r.toArray()}:t.uniforms[n]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let e in this.extensions)this.extensions[e]===!0&&(n[e]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let r=e.uniforms[n];switch(this.uniforms[n]={},r.type){case`t`:this.uniforms[n].value=t[r.value]||null;break;case`c`:this.uniforms[n].value=new W().setHex(r.value);break;case`v2`:this.uniforms[n].value=new B().fromArray(r.value);break;case`v3`:this.uniforms[n].value=new V().fromArray(r.value);break;case`v4`:this.uniforms[n].value=new Kn().fromArray(r.value);break;case`m3`:this.uniforms[n].value=new H().fromArray(r.value);break;case`m4`:this.uniforms[n].value=new U().fromArray(r.value);break;default:this.uniforms[n].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let t in e.extensions)this.extensions[t]=e.extensions[t];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Uo=class extends Ho{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type=`RawShaderMaterial`}},Wo=class extends Ii{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type=`MeshStandardMaterial`,this.defines={STANDARD:``},this.color=new W(0xffffff),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new W(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new B(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new or,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:``},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Go=class extends Wo{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:``,PHYSICAL:``},this.type=`MeshPhysicalMaterial`,this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new B(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return an(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new W(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new W(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new W(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return Yt(`MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".`),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){Yt(`MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".`),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:``,PHYSICAL:``},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}},Ko=class extends Ii{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type=`MeshLambertMaterial`,this.color=new W(0xffffff),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new W(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new B(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new or,this.combine=0,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},qo=class extends Ii{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type=`MeshDepthMaterial`,this.depthPacking=Nt,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Jo=class extends Ii{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type=`MeshDistanceMaterial`,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Yo(e,t){return!e||e.constructor===t?e:typeof t.BYTES_PER_ELEMENT==`number`?new t(e):Array.prototype.slice.call(e)}function Xo(e){return e!==void 0&&e.inTangents!==void 0&&e.outTangents!==void 0}function Zo(e){function t(t,n){return e[t]-e[n]}let n=e.length,r=Array(n);for(let e=0;e!==n;++e)r[e]=e;return r.sort(t),r}function Qo(e,t,n){let r=e.length,i=new e.constructor(r);for(let a=0,o=0;o!==r;++a){let r=n[a]*t;for(let n=0;n!==t;++n)i[o++]=e[r+n]}return i}function $o(e,t,n,r){let i=1,a=e[0];for(;a!==void 0&&a[r]===void 0;)a=e[i++];if(a===void 0)return;let o=a[r];if(o!==void 0){if(Array.isArray(o))do o=a[r],o!==void 0&&(t.push(a.time),n.push(...o)),a=e[i++];while(a!==void 0);else if(o.toArray!==void 0)do o=a[r],o!==void 0&&(t.push(a.time),o.toArray(n,n.length)),a=e[i++];while(a!==void 0);else do o=a[r],o!==void 0&&(t.push(a.time),n.push(o)),a=e[i++];while(a!==void 0)}}var es=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r===void 0?new t.constructor(n):r,this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],i=t[n-1];e:{t:{let a;n:{r:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<i)break r;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(i=r,r=t[++n],e<r)break t}a=t.length;break n}if(!(e>=i)){let o=t[1];e<o&&(n=2,i=o);for(let a=n-2;;){if(i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===a)break;if(r=i,i=t[--n-1],e>=i)break t}a=n,n=0;break n}break e}for(;n<a;){let r=n+a>>>1;e<t[r]?a=r:n=r+1}if(r=t[n],i=t[n-1],i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,i,r)}return this.interpolate_(n,i,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=e*r;for(let e=0;e!==r;++e)t[e]=n[i+e];return t}interpolate_(){throw Error(`THREE.Interpolant: Call to abstract method.`)}intervalChanged_(){}},ts=class extends es{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:kt,endingEnd:kt}}intervalChanged_(e,t,n){let r=this.parameterPositions,i=e-2,a=e+1,o=r[i],s=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case At:i=e,o=2*t-n;break;case jt:i=r.length-2,o=t+r[i]-r[i+1];break;default:i=e,o=n}if(s===void 0)switch(this.getSettings_().endingEnd){case At:a=e,s=2*n-t;break;case jt:a=1,s=n+r[1]-r[0];break;default:a=e-1,s=t}let c=(n-t)*.5,l=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(s-n),this._offsetPrev=i*l,this._offsetNext=a*l}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-t)/(r-t),m=p*p,h=m*p,g=-d*h+2*d*m-d*p,_=(1+d)*h+(-1.5-2*d)*m+(-.5+d)*p+1,v=(-1-f)*h+(1.5+f)*m+.5*p,y=f*h-f*m;for(let e=0;e!==o;++e)i[e]=g*a[l+e]+_*a[c+e]+v*a[s+e]+y*a[u+e];return i}},ns=class extends es{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=(n-t)/(r-t),u=1-l;for(let e=0;e!==o;++e)i[e]=a[c+e]*u+a[s+e]*l;return i}},rs=class extends es{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},is=class extends es{interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this.inTangents,u=this.outTangents;if(!l||!u){let e=(n-t)/(r-t),l=1-e;for(let t=0;t!==o;++t)i[t]=a[c+t]*l+a[s+t]*e;return i}let d=o*2,f=e-1;for(let p=0;p!==o;++p){let o=a[c+p],m=a[s+p],h=f*d+p*2,g=u[h],_=u[h+1],v=e*d+p*2,y=l[v],b=l[v+1],x=ss(n,t,g,y,r);i[p]=as(x,o,_,b,m)}return i}};function as(e,t,n,r,i){let a=1-e;return a*a*a*t+3*a*a*e*n+3*a*e*e*r+e*e*e*i}function os(e,t,n,r,i){let a=1-e;return 3*a*a*(n-t)+6*a*e*(r-n)+3*e*e*(i-r)}function ss(e,t,n,r,i){let a=(e-t)/(i-t);for(let o=0;o<8;o++){let o=as(a,t,n,r,i)-e;if(Math.abs(o)<1e-10)break;let s=os(a,t,n,r,i);if(Math.abs(s)<1e-10)break;a=Math.max(0,Math.min(1,a-o/s))}return a}var cs=class{constructor(e,t,n,r){if(e===void 0)throw Error(`THREE.KeyframeTrack: track name is undefined`);if(t===void 0||t.length===0)throw Error(`THREE.KeyframeTrack: no keyframes in track named `+e);this.name=e,this.times=Yo(t,this.TimeBufferType),this.values=Yo(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Yo(e.times,Array),values:Yo(e.values,Array)};let t=e.getInterpolation();t!==e.DefaultInterpolation&&(n.interpolation=t),Xo(e.settings)&&(n.settings={inTangents:Yo(e.settings.inTangents,Array),outTangents:Yo(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new rs(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new ns(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new ts(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new is(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Tt:t=this.InterpolantFactoryMethodDiscrete;break;case Et:t=this.InterpolantFactoryMethodLinear;break;case Dt:t=this.InterpolantFactoryMethodSmooth;break;case Ot:t=this.InterpolantFactoryMethodBezier}if(t===void 0){let t=`unsupported interpolation for `+this.ValueTypeName+` keyframe track named `+this.name;if(this.createInterpolant===void 0){if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(t)}return R(`KeyframeTrack:`,t),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Tt;case this.InterpolantFactoryMethodLinear:return Et;case this.InterpolantFactoryMethodSmooth:return Dt;case this.InterpolantFactoryMethodBezier:return Ot}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e;Xo(this.settings)&&(ls(this.settings.inTangents,e),ls(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e;Xo(this.settings)&&(us(this.settings.inTangents,e),us(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,r=n.length,i=0,a=r-1;for(;i!==r&&n[i]<e;)++i;for(;a!==-1&&n[a]>t;)--a;if(++a,i!==0||a!==r){i>=a&&(a=Math.max(a,1),i=a-1);let e=this.getValueSize();this.times=n.slice(i,a),this.values=this.values.slice(i*e,a*e)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(z(`KeyframeTrack: Invalid value size in track.`,this),e=!1);let n=this.times,r=this.values,i=n.length;i===0&&(z(`KeyframeTrack: Track is empty.`,this),e=!1);let a=null;for(let t=0;t!==i;t++){let r=n[t];if(typeof r==`number`&&isNaN(r)){z(`KeyframeTrack: Time is not a valid number.`,this,t,r),e=!1;break}if(a!==null&&a>r){z(`KeyframeTrack: Out of order keys.`,this,t,r,a),e=!1;break}a=r}if(r!==void 0&&Ut(r))for(let t=0,n=r.length;t!==n;++t){let n=r[t];if(isNaN(n)){z(`KeyframeTrack: Value is not a valid number.`,this,t,n),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===Dt,i=e.length-1,a=1;for(let o=1;o<i;++o){let i=!1,s=e[o];if(s!==e[o+1]&&(o!==1||s!==e[0])){if(r)i=!0;else{let e=o*n,r=e-n,a=e+n;for(let o=0;o!==n;++o){let n=t[e+o];if(n!==t[r+o]||n!==t[a+o]){i=!0;break}}}}if(i){if(o!==a){e[a]=e[o];let r=o*n,i=a*n;for(let e=0;e!==n;++e)t[i+e]=t[r+e]}++a}}if(i>0){e[a]=e[i];for(let e=i*n,r=a*n,o=0;o!==n;++o)t[r+o]=t[e+o];++a}return a===e.length?(this.times=e,this.values=t):(this.times=e.slice(0,a),this.values=t.slice(0,a*n)),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=new this.constructor(this.name,e,t);return n.createInterpolant=this.createInterpolant,Xo(this.settings)&&(n.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),n}};function ls(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]+=t}function us(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]*=t}cs.prototype.ValueTypeName=``,cs.prototype.TimeBufferType=Float32Array,cs.prototype.ValueBufferType=Float32Array,cs.prototype.DefaultInterpolation=Et;var ds=class extends cs{constructor(e,t,n){super(e,t,n)}};ds.prototype.ValueTypeName=`bool`,ds.prototype.ValueBufferType=Array,ds.prototype.DefaultInterpolation=Tt,ds.prototype.InterpolantFactoryMethodLinear=void 0,ds.prototype.InterpolantFactoryMethodSmooth=void 0;var fs=class extends cs{constructor(e,t,n,r){super(e,t,n,r)}};fs.prototype.ValueTypeName=`color`;var ps=class extends cs{constructor(e,t,n,r){super(e,t,n,r)}};ps.prototype.ValueTypeName=`number`;var ms=class extends es{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=(n-t)/(r-t),c=e*o;for(let e=c+o;c!==e;c+=4)On.slerpFlat(i,0,a,c-o,a,c,s);return i}},hs=class extends cs{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new ms(this.times,this.values,this.getValueSize(),e)}};hs.prototype.ValueTypeName=`quaternion`,hs.prototype.InterpolantFactoryMethodSmooth=void 0;var gs=class extends cs{constructor(e,t,n){super(e,t,n)}};gs.prototype.ValueTypeName=`string`,gs.prototype.ValueBufferType=Array,gs.prototype.DefaultInterpolation=Tt,gs.prototype.InterpolantFactoryMethodLinear=void 0,gs.prototype.InterpolantFactoryMethodSmooth=void 0;var _s=class extends cs{constructor(e,t,n,r){super(e,t,n,r)}};_s.prototype.ValueTypeName=`vector`;var vs=class{constructor(e=``,t=-1,n=[],r=Mt){this.name=e,this.tracks=n,this.duration=t,this.blendMode=r,this.uuid=rn(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,r=1/(e.fps||1);for(let e=0,i=n.length;e!==i;++e)t.push(bs(n[e]).scale(r));let i=new this(e.name,e.duration,t,e.blendMode);return i.uuid=e.uuid,i.userData=JSON.parse(e.userData||`{}`),i}static toJSON(e){let t=[],n=e.tracks,r={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let e=0,r=n.length;e!==r;++e)t.push(cs.toJSON(n[e]));return r}static CreateFromMorphTargetSequence(e,t,n,r){let i=t.length,a=[];for(let e=0;e<i;e++){let o=[],s=[];o.push((e+i-1)%i,e,(e+1)%i),s.push(0,1,0);let c=Zo(o);o=Qo(o,1,c),s=Qo(s,1,c),!r&&o[0]===0&&(o.push(i),s.push(s[0])),a.push(new ps(`.morphTargetInfluences[`+t[e].name+`]`,o,s).scale(1/n))}return new this(e,-1,a)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let t=e;n=t.geometry&&t.geometry.animations||t.animations}for(let e=0;e<n.length;e++)if(n[e].name===t)return n[e];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let r={},i=/^([\w-]*?)([\d]+)$/;for(let t=0,n=e.length;t<n;t++){let n=e[t],a=n.name.match(i);if(a&&a.length>1){let e=a[1],t=r[e];t||(r[e]=t=[]),t.push(n)}}let a=[];for(let e in r)a.push(this.CreateFromMorphTargetSequence(e,r[e],t,n));return a}resetDuration(){let e=this.tracks,t=0;for(let n=0,r=e.length;n!==r;++n){let e=this.tracks[n];t=Math.max(t,e.times[e.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e&&=this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let t=0;t<this.tracks.length;t++)e.push(this.tracks[t].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};function ys(e){switch(e.toLowerCase()){case`scalar`:case`double`:case`float`:case`number`:case`integer`:return ps;case`vector`:case`vector2`:case`vector3`:case`vector4`:return _s;case`color`:return fs;case`quaternion`:return hs;case`bool`:case`boolean`:return ds;case`string`:return gs}throw Error(`THREE.KeyframeTrack: Unsupported typeName: `+e)}function bs(e){if(e.type===void 0)throw Error(`THREE.KeyframeTrack: track type undefined, can not parse`);let t=ys(e.type);if(e.times===void 0){let t=[],n=[];$o(e.keys,t,n,`value`),e.times=t,e.values=n}let n;return n=t.parse===void 0?new t(e.name,e.times,e.values,e.interpolation):t.parse(e),Xo(e.settings)&&(n.settings={inTangents:Yo(e.settings.inTangents,Float32Array),outTangents:Yo(e.settings.outTangents,Float32Array)}),n}var xs={enabled:!1,files:{},add:function(e,t){this.enabled!==!1&&(Ss(e)||(this.files[e]=t))},get:function(e){if(this.enabled!==!1&&!Ss(e))return this.files[e]},remove:function(e){delete this.files[e]},clear:function(){this.files={}}};function Ss(e){try{let t=e.slice(e.indexOf(`:`)+1);return new URL(t).protocol===`blob:`}catch{return!1}}var Cs=new class{constructor(e,t,n){let r=this,i=!1,a=0,o=0,s,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(e){o++,i===!1&&r.onStart!==void 0&&r.onStart(e,a,o),i=!0},this.itemEnd=function(e){a++,r.onProgress!==void 0&&r.onProgress(e,a,o),a===o&&(i=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(e){r.onError!==void 0&&r.onError(e)},this.resolveURL=function(e){return e=e.normalize(`NFC`),s?s(e):e},this.setURLModifier=function(e){return s=e,this},this.addHandler=function(e,t){return c.push(e,t),this},this.removeHandler=function(e){let t=c.indexOf(e);return t!==-1&&c.splice(t,2),this},this.getHandler=function(e){for(let t=0,n=c.length;t<n;t+=2){let n=c[t],r=c[t+1];if(n.global&&(n.lastIndex=0),n.test(e))return r}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||=new AbortController,this._abortController}},ws=class{constructor(e){this.manager=e===void 0?Cs:e,this.crossOrigin=`anonymous`,this.withCredentials=!1,this.path=``,this.resourcePath=``,this.requestHeader={},this.priority=`auto`,this.cache=`default`,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(r,i){n.load(e,r,t,i)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};ws.DEFAULT_MATERIAL_NAME=`__DEFAULT`;var Ts={},Es=class extends Error{constructor(e,t){super(e),this.response=t}},Ds=class extends ws{constructor(e){super(e),this.mimeType=``,this.responseType=``,this._abortController=new AbortController}load(e,t,n,r){e===void 0&&(e=``),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let i=xs.get(`file:${e}`);if(i!==void 0){this.manager.itemStart(e),setTimeout(()=>{t&&t(i),this.manager.itemEnd(e)},0);return}if(Ts[e]!==void 0){Ts[e].push({onLoad:t,onProgress:n,onError:r});return}Ts[e]=[],Ts[e].push({onLoad:t,onProgress:n,onError:r});let a=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?`include`:`same-origin`,priority:this.priority,cache:this.cache,signal:typeof AbortSignal.any==`function`?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),o=this.mimeType,s=this.responseType;fetch(a).then(t=>{if(t.status===200||t.status===0){if(t.status===0&&R(`FileLoader: HTTP Status 0 received.`),typeof ReadableStream>`u`||t.body===void 0||t.body.getReader===void 0)return t;let n=Ts[e],r=t.body.getReader(),i=t.headers.get(`X-File-Size`)||t.headers.get(`Content-Length`),a=i?parseInt(i):0,o=a!==0,s=0,c=new ReadableStream({start(e){t();function t(){r.read().then(({done:r,value:i})=>{if(r)e.close();else{s+=i.byteLength;let r=new ProgressEvent(`progress`,{lengthComputable:o,loaded:s,total:a});for(let e=0,t=n.length;e<t;e++){let t=n[e];t.onProgress&&t.onProgress(r)}e.enqueue(i),t()}},t=>{e.error(t)})}}});return new Response(c)}throw new Es(`fetch for "${t.url}" responded with ${t.status}: ${t.statusText}`,t)}).then(e=>{switch(s){case`arraybuffer`:return e.arrayBuffer();case`blob`:return e.blob();case`document`:return e.text().then(e=>new DOMParser().parseFromString(e,o));case`json`:return e.json();default:if(o===``)return e.text();{let t=/charset="?([^;"\s]*)"?/i.exec(o),n=t&&t[1]?t[1].toLowerCase():void 0,r=new TextDecoder(n);return e.arrayBuffer().then(e=>r.decode(e))}}}).then(t=>{xs.add(`file:${e}`,t);let n=Ts[e];delete Ts[e];for(let e=0,r=n.length;e<r;e++){let r=n[e];r.onLoad&&r.onLoad(t)}}).catch(t=>{let n=Ts[e];if(n===void 0)throw this.manager.itemError(e),t;delete Ts[e];for(let e=0,r=n.length;e<r;e++){let r=n[e];r.onError&&r.onError(t)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}},Os=new WeakMap,ks=class extends ws{constructor(e){super(e)}load(e,t,n,r){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let i=this,a=xs.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)i.manager.itemStart(e),setTimeout(function(){t&&t(a),i.manager.itemEnd(e)},0);else{let e=Os.get(a);e===void 0&&(e=[],Os.set(a,e)),e.push({onLoad:t,onError:r})}return a}let o=Wt(`img`);function s(){l(),t&&t(this);let n=Os.get(this)||[];for(let e=0;e<n.length;e++){let t=n[e];t.onLoad&&t.onLoad(this)}Os.delete(this),i.manager.itemEnd(e)}function c(t){l(),r&&r(t),xs.remove(`image:${e}`);let n=Os.get(this)||[];for(let e=0;e<n.length;e++){let r=n[e];r.onError&&r.onError(t)}Os.delete(this),i.manager.itemError(e),i.manager.itemEnd(e)}function l(){o.removeEventListener(`load`,s,!1),o.removeEventListener(`error`,c,!1)}return o.addEventListener(`load`,s,!1),o.addEventListener(`error`,c,!1),e.slice(0,5)!==`data:`&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),xs.add(`image:${e}`,o),i.manager.itemStart(e),o.fetchPriority=this.priority,o.src=e,o}},As=class extends ws{constructor(e){super(e)}load(e,t,n,r){let i=new Gn,a=new ks(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(e){i.image=e,i.needsUpdate=!0,t!==void 0&&t(i)},n,r),i}},js=class extends Cr{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type=`Light`,this.color=new W(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},Ms=class extends js{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type=`HemisphereLight`,this.position.copy(Cr.DEFAULT_UP),this.updateMatrix(),this.groundColor=new W(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},Ns=new U,Ps=new V,Fs=new V,Is=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new B(512,512),this.mapType=we,this.map=null,this.mapPass=null,this.matrix=new U,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ga,this._frameExtents=new B(1,1),this._viewportCount=1,this._viewports=[new Kn(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;Ps.setFromMatrixPosition(e.matrixWorld),t.position.copy(Ps),Fs.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Fs),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,r){Ns.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(Ns,e.coordinateSystem,e.reversedDepth);let i=this._frameExtents,a=r?r.z/i.x:1,o=r?r.w/i.y:1,s=r?r.x/i.x:0,c=r?r.y/i.y:0;e.coordinateSystem===2001||e.reversedDepth?t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(Ns)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Ls=new V,Rs=new On,zs=new V,Bs=class extends Cr{constructor(){super(),this.isCamera=!0,this.type=`Camera`,this.matrixWorldInverse=new U,this.projectionMatrix=new U,this.projectionMatrixInverse=new U,this.coordinateSystem=Vt,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Ls,Rs,zs),zs.x===1&&zs.y===1&&zs.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ls,Rs,zs.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(Ls,Rs,zs),zs.x===1&&zs.y===1&&zs.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ls,Rs,zs.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Vs=new V,Hs=new B,Us=new B,Ws=class extends Bs{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type=`PerspectiveCamera`,this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=nn*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(tn*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return nn*2*Math.atan(Math.tan(tn*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Vs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Vs.x,Vs.y).multiplyScalar(-e/Vs.z),Vs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Vs.x,Vs.y).multiplyScalar(-e/Vs.z)}getViewSize(e,t){return this.getViewBounds(e,Hs,Us),t.subVectors(Us,Hs)}setViewOffset(e,t,n,r,i,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(tn*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,i=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let e=a.fullWidth,o=a.fullHeight;i+=a.offsetX*r/e,t-=a.offsetY*n/o,r*=a.width/e,n*=a.height/o}let o=this.filmOffset;o!==0&&(i+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(i,i+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Gs=class extends Is{constructor(){super(new Ws(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=nn*2*e.angle*this.focus,r=this.mapSize.width/this.mapSize.height*this.aspect,i=e.distance||t.far;(n!==t.fov||r!==t.aspect||i!==t.far)&&(t.fov=n,t.aspect=r,t.far=i,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){let e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}},Ks=class extends js{constructor(e,t,n=0,r=Math.PI/3,i=0,a=2){super(e,t),this.isSpotLight=!0,this.type=`SpotLight`,this.position.copy(Cr.DEFAULT_UP),this.updateMatrix(),this.target=new Cr,this.distance=n,this.angle=r,this.penumbra=i,this.decay=a,this.map=null,this.shadow=new Gs}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}},qs=class extends Is{constructor(){super(new Ws(90,1,.5,500)),this.isPointLightShadow=!0}},Js=class extends js{constructor(e,t,n=0,r=2){super(e,t),this.isPointLight=!0,this.type=`PointLight`,this.distance=n,this.decay=r,this.shadow=new qs}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},Ys=class extends Bs{constructor(e=-1,t=1,n=1,r=-1,i=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type=`OrthographicCamera`,this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=i,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,i,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,i=n-e,a=n+e,o=r+t,s=r-t;if(this.view!==null&&this.view.enabled){let e=(this.right-this.left)/this.view.fullWidth/this.zoom,t=(this.top-this.bottom)/this.view.fullHeight/this.zoom;i+=e*this.view.offsetX,a=i+e*this.view.width,o-=t*this.view.offsetY,s=o-t*this.view.height}this.projectionMatrix.makeOrthographic(i,a,o,s,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Xs=class extends Is{constructor(){super(new Ys(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Zs=class extends js{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type=`DirectionalLight`,this.position.copy(Cr.DEFAULT_UP),this.updateMatrix(),this.target=new Cr,this.shadow=new Xs}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}},Qs=class{static extractUrlBase(e){let t=e.lastIndexOf(`/`);return t===-1?`./`:e.slice(0,t+1)}static resolveURL(e,t){return typeof e!=`string`||e===``?``:(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,`$1`)),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}},$s=new WeakMap,ec=class extends ws{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>`u`&&R(`ImageBitmapLoader: createImageBitmap() not supported.`),typeof fetch>`u`&&R(`ImageBitmapLoader: fetch() not supported.`),this.options={premultiplyAlpha:`none`},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,r){e===void 0&&(e=``),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let i=this,a=xs.get(`image-bitmap:${e}`);if(a!==void 0){if(i.manager.itemStart(e),a.then){a.then(n=>{$s.has(a)===!0?(r&&r($s.get(a)),i.manager.itemError(e),i.manager.itemEnd(e)):(t&&t(n),i.manager.itemEnd(e))});return}setTimeout(function(){t&&t(a),i.manager.itemEnd(e)},0);return}let o={};o.credentials=this.withCredentials||this.crossOrigin!==`anonymous`?`include`:`same-origin`,o.headers=this.requestHeader,o.priority=this.priority,o.cache=this.cache,o.signal=typeof AbortSignal.any==`function`?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let s=fetch(e,o).then(function(e){return e.blob()}).then(function(e){return createImageBitmap(e,Object.assign({},i.options,{colorSpaceConversion:`none`}))}).then(function(n){return xs.add(`image-bitmap:${e}`,n),t&&t(n),i.manager.itemEnd(e),n}).catch(function(t){r&&r(t),$s.set(s,t),xs.remove(`image-bitmap:${e}`),i.manager.itemError(e),i.manager.itemEnd(e)});xs.add(`image-bitmap:${e}`,s),i.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}},tc=-90,nc=1,rc=class extends Cr{constructor(e,t,n){super(),this.type=`CubeCamera`,this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new Ws(tc,nc,e,t);r.layers=this.layers,this.add(r);let i=new Ws(tc,nc,e,t);i.layers=this.layers,this.add(i);let a=new Ws(tc,nc,e,t);a.layers=this.layers,this.add(a);let o=new Ws(tc,nc,e,t);o.layers=this.layers,this.add(o);let s=new Ws(tc,nc,e,t);s.layers=this.layers,this.add(s);let c=new Ws(tc,nc,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,i,a,o,s]=t;for(let e of t)this.remove(e);if(e===2e3)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),i.up.set(0,0,-1),i.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),s.up.set(0,1,0),s.lookAt(0,0,-1);else if(e===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),i.up.set(0,0,1),i.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),s.up.set(0,-1,0),s.lookAt(0,0,-1);else throw Error(`THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: `+e);for(let e of t)this.add(e),e.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[i,a,o,s,c,l]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let m=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let h=!1;h=e.isWebGLRenderer===!0?e.state.buffers.depth.getReversed():e.reversedDepthBuffer,e.setRenderTarget(n,0,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,i),e.setRenderTarget(n,1,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(n,4,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=m,e.setRenderTarget(n,5,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(u,d,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},ic=class extends Ws{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},ac=`\\[\\]\\.:\\/`,oc=RegExp(`[\\[\\]\\.:\\/]`,`g`),sc=`[^\\[\\]\\.:\\/]`,cc=`[^`+ac.replace(`\\.`,``)+`]`,lc=`((?:WC+[\\/:])*)`.replace(`WC`,sc),uc=`(WCOD+)?`.replace(`WCOD`,cc),dc=`(?:\\.(WC+)(?:\\[(.+)\\])?)?`.replace(`WC`,sc),fc=`\\.(WC+)(?:\\[(.+)\\])?`.replace(`WC`,sc),pc=RegExp(`^`+lc+uc+dc+fc+`$`),mc=[`material`,`materials`,`bones`,`map`],hc=class{constructor(e,t,n){let r=n||gc.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,i=n.length;r!==i;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},gc=class e{constructor(t,n,r){this.path=n,this.parsedPath=r||e.parseTrackName(n),this.node=e.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,n,r){return t&&t.isAnimationObjectGroup?new e.Composite(t,n,r):new e(t,n,r)}static sanitizeNodeName(e){return e.replace(/\s/g,`_`).replace(oc,``)}static parseTrackName(e){let t=pc.exec(e);if(t===null)throw Error(`THREE.PropertyBinding: Cannot parse trackName: `+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(`.`);if(r!==void 0&&r!==-1){let e=n.nodeName.substring(r+1);mc.indexOf(e)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=e)}if(n.propertyName===null||n.propertyName.length===0)throw Error(`THREE.PropertyBinding: can not parse propertyName from trackName: `+e);return n}static findNode(e,t){if(t===void 0||t===``||t===`.`||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(e){for(let r=0;r<e.length;r++){let i=e[r];if(i.name===t||i.uuid===t)return i;let a=n(i.children);if(a)return a}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let t=this.node,n=this.parsedPath,r=n.objectName,i=n.propertyName,a=n.propertyIndex;if(t||(t=e.findNode(this.rootNode,n.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){R(`PropertyBinding: No target node found for track: `+this.path+`.`);return}if(r){let e=n.objectIndex;switch(r){case`materials`:if(!t.material){z(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.materials){z(`PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.`,this);return}t=t.material.materials;break;case`bones`:if(!t.skeleton){z(`PropertyBinding: Can not bind to bones as node does not have a skeleton.`,this);return}t=t.skeleton.bones;for(let n=0;n<t.length;n++)if(t[n].name===e){e=n;break}break;case`map`:if(`map`in t){t=t.map;break}if(!t.material){z(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.map){z(`PropertyBinding: Can not bind to material.map as node.material does not have a map.`,this);return}t=t.material.map;break;default:if(t[r]===void 0){z(`PropertyBinding: Can not bind to objectName of node undefined.`,this);return}t=t[r]}if(e!==void 0){if(t[e]===void 0){z(`PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.`,this,t);return}t=t[e]}}let o=t[i];if(o===void 0){z(`PropertyBinding: Trying to update property for track: `+n.nodeName+`.`+i+` but it wasn't found.`,t);return}let s=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?s=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(s=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(a!==void 0){if(i===`morphTargetInfluences`){if(!t.geometry){z(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.`,this);return}if(!t.geometry.morphAttributes){z(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.`,this);return}t.morphTargetDictionary[a]!==void 0&&(a=t.morphTargetDictionary[a])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=a}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][s]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};gc.Composite=hc,gc.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},gc.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},gc.prototype.GetterByBindingType=[gc.prototype._getValue_direct,gc.prototype._getValue_array,gc.prototype._getValue_arrayElement,gc.prototype._getValue_toArray],gc.prototype.SetterByBindingTypeAndVersioning=[[gc.prototype._setValue_direct,gc.prototype._setValue_direct_setNeedsUpdate,gc.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[gc.prototype._setValue_array,gc.prototype._setValue_array_setNeedsUpdate,gc.prototype._setValue_array_setMatrixWorldNeedsUpdate],[gc.prototype._setValue_arrayElement,gc.prototype._setValue_arrayElement_setNeedsUpdate,gc.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[gc.prototype._setValue_fromArray,gc.prototype._setValue_fromArray_setNeedsUpdate,gc.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]],class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,r){let i=this.elements;return i[0]=e,i[2]=t,i[1]=n,i[3]=r,this}};function _c(e,t,n,r){let i=vc(r);switch(n){case F:return e*t;case Re:case ze:return e*t/i.components*i.byteLength;case Be:case Ve:return e*t*2/i.components*i.byteLength;case Ie:return e*t*3/i.components*i.byteLength;case I:case He:return e*t*4/i.components*i.byteLength;case Ue:case We:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case Ge:case Ke:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case Je:case Xe:return Math.max(e,16)*Math.max(t,8)/4;case qe:case Ye:return Math.max(e,8)*Math.max(t,8)/2;case Ze:case Qe:case et:case tt:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case $e:case nt:case rt:case it:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case at:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case ot:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case st:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case ct:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case lt:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case ut:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case dt:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case ft:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case pt:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case mt:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case ht:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case gt:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case _t:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case vt:case yt:case bt:return Math.ceil(e/4)*Math.ceil(t/4)*16;case xt:case St:return Math.ceil(e/4)*Math.ceil(t/4)*8;case Ct:case wt:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw Error(`Unable to determine texture byte length for ${n} format.`)}function vc(e){switch(e){case we:case Te:return{byteLength:1,components:1};case De:case Ee:case Ae:return{byteLength:2,components:1};case je:case Me:return{byteLength:2,components:4};case Oe:case P:case ke:return{byteLength:4,components:1};case Pe:case Fe:return{byteLength:4,components:3}}throw Error(`THREE.TextureUtils: Unknown texture type ${e}.`)}typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`register`,{detail:{revision:`187`}})),typeof window<`u`&&(window.__THREE__?R(`WARNING: Multiple instances of Three.js being imported.`):window.__THREE__=`187`);function yc(){let e=null,t=!1,n=null,r=null;function i(t,a){r=e.requestAnimationFrame(i),n(t,a)}return{start:function(){t!==!0&&n!==null&&e!==null&&(r=e.requestAnimationFrame(i),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(e){n=e},setContext:function(t){e=t}}}function bc(e){let t=new WeakMap;function n(t,n){let r=t.array,i=t.usage,a=r.byteLength,o=e.createBuffer();e.bindBuffer(n,o),e.bufferData(n,r,i),t.onUploadCallback();let s;if(r instanceof Float32Array)s=e.FLOAT;else if(typeof Float16Array<`u`&&r instanceof Float16Array)s=e.HALF_FLOAT;else if(r instanceof Uint16Array)s=t.isFloat16BufferAttribute?e.HALF_FLOAT:e.UNSIGNED_SHORT;else if(r instanceof Int16Array)s=e.SHORT;else if(r instanceof Uint32Array)s=e.UNSIGNED_INT;else if(r instanceof Int32Array)s=e.INT;else if(r instanceof Int8Array)s=e.BYTE;else if(r instanceof Uint8Array)s=e.UNSIGNED_BYTE;else if(r instanceof Uint8ClampedArray)s=e.UNSIGNED_BYTE;else throw Error(`THREE.WebGLAttributes: Unsupported buffer data format: `+r);return{buffer:o,type:s,bytesPerElement:r.BYTES_PER_ELEMENT,version:t.version,size:a}}function r(t,n,r){let i=n.array,a=n.updateRanges;if(e.bindBuffer(r,t),a.length===0)e.bufferSubData(r,0,i);else{a.sort((e,t)=>e.start-t.start);let t=0;for(let e=1;e<a.length;e++){let n=a[t],r=a[e];r.start<=n.start+n.count+1?n.count=Math.max(n.count,r.start+r.count-n.start):(++t,a[t]=r)}a.length=t+1;for(let t=0,n=a.length;t<n;t++){let n=a[t];e.bufferSubData(r,n.start*i.BYTES_PER_ELEMENT,i,n.start,n.count)}n.clearUpdateRanges()}n.onUploadCallback()}function i(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)}function a(n){n.isInterleavedBufferAttribute&&(n=n.data);let r=t.get(n);r&&(e.deleteBuffer(r.buffer),t.delete(n))}function o(e,i){if(e.isInterleavedBufferAttribute&&(e=e.data),e.isGLBufferAttribute){let n=t.get(e);(!n||n.version<e.version)&&t.set(e,{buffer:e.buffer,type:e.type,bytesPerElement:e.elementSize,version:e.version});return}let a=t.get(e);if(a===void 0)t.set(e,n(e,i));else if(a.version<e.version){if(a.size!==e.array.byteLength)throw Error(`THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.`);r(a.buffer,e,i),a.version=e.version}}return{get:i,remove:a,update:o}}var xc={alphahash_fragment:`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,alphahash_pars_fragment:`#ifdef USE_ALPHAHASH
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
#endif`,alphamap_fragment:`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,alphamap_pars_fragment:`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,alphatest_fragment:`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,alphatest_pars_fragment:`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,aomap_fragment:`#ifdef USE_AOMAP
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
#endif`,aomap_pars_fragment:`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,batching_pars_vertex:`#ifdef USE_BATCHING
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
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,batching_vertex:`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,begin_vertex:`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,beginnormal_vertex:`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,bsdfs:`float G_BlinnPhong_Implicit( ) {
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
} // validated`,iridescence_fragment:`#ifdef USE_IRIDESCENCE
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
#endif`,bumpmap_pars_fragment:`#ifdef USE_BUMPMAP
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
#endif`,clipping_planes_fragment:`#if NUM_CLIPPING_PLANES > 0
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
#endif`,clipping_planes_pars_fragment:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,clipping_planes_pars_vertex:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,clipping_planes_vertex:`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,color_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,color_pars_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,color_pars_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,color_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,common:`#define PI 3.141592653589793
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
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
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
} // validated`,defaultnormal_vertex:`vec3 transformedNormal = objectNormal;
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
#endif`,displacementmap_pars_vertex:`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,displacementmap_vertex:`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,emissivemap_fragment:`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,emissivemap_pars_fragment:`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,colorspace_fragment:`gl_FragColor = linearToOutputTexel( gl_FragColor );`,colorspace_pars_fragment:`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,envmap_fragment:`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,envmap_common_pars_fragment:`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,envmap_pars_fragment:`#ifdef USE_ENVMAP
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
#endif`,envmap_pars_vertex:`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,envmap_physical_pars_fragment:`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					vec3 bentNormal = cross( bitangent, viewDir );
					bentNormal = normalize( cross( bentNormal, bitangent ) );
					bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
					return getIBLRetroRadiance( viewDir, bentNormal, roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,envmap_vertex:`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,fog_vertex:`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,fog_pars_vertex:`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,fog_fragment:`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,fog_pars_fragment:`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,gradientmap_pars_fragment:`#ifdef USE_GRADIENTMAP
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
}`,lightmap_pars_fragment:`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,lights_lambert_fragment:`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,lights_lambert_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,lights_pars_begin:`uniform bool receiveShadow;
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
	vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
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
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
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
#endif
#include <lightprobes_pars_fragment>`,lights_toon_fragment:`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,lights_toon_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,lights_phong_fragment:`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,lights_phong_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,lights_physical_fragment:`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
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
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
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
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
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
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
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
#endif`,lights_physical_pars_fragment:`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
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
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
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
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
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
		return 0.5 / max( gv + gl, EPSILON );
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
		float roughness = max( material.clearcoatRoughness, 0.045 );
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
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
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
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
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
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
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
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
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
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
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
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
 	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuse = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness ) * ( 1.0 - totalScatteringDielectric );
	#else
		vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	#endif
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,lights_fragment_begin:`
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
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = texture2D( dfgLUT, vec2( material.roughness, dotNVms ) ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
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
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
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
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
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
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,lights_fragment_maps:`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,lights_fragment_end:`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,lightprobes_pars_fragment:`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5;
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,logdepthbuf_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,logdepthbuf_pars_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_pars_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,map_fragment:`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,map_pars_fragment:`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,map_particle_fragment:`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,map_particle_pars_fragment:`#if defined( USE_POINTS_UV )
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
#endif`,metalnessmap_fragment:`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,metalnessmap_pars_fragment:`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,morphinstance_vertex:`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,morphcolor_vertex:`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,morphnormal_vertex:`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,morphtarget_pars_vertex:`#ifdef USE_MORPHTARGETS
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
#endif`,morphtarget_vertex:`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,normal_fragment_begin:`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
	#ifdef DOUBLE_SIDED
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
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,normal_fragment_maps:`#ifdef USE_NORMALMAP_OBJECTSPACE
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
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,normal_pars_fragment:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_pars_vertex:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_vertex:`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,normalmap_pars_fragment:`#ifdef USE_NORMALMAP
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
#endif`,clearcoat_normal_fragment_begin:`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,clearcoat_normal_fragment_maps:`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,clearcoat_pars_fragment:`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,iridescence_pars_fragment:`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,opaque_fragment:`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,packing:`vec3 packNormalToRGB( const in vec3 normal ) {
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
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,premultiplied_alpha_fragment:`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,project_vertex:`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,dithering_fragment:`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,dithering_pars_fragment:`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,roughnessmap_fragment:`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,roughnessmap_pars_fragment:`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,shadowmap_pars_fragment:`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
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
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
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
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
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
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,shadowmap_pars_vertex:`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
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
#endif`,shadowmap_vertex:`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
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
#endif`,shadowmask_pars_fragment:`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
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
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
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
}`,skinbase_vertex:`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,skinning_pars_vertex:`#ifdef USE_SKINNING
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
#endif`,skinning_vertex:`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,skinnormal_vertex:`#ifdef USE_SKINNING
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
#endif`,specularmap_fragment:`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,specularmap_pars_fragment:`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,tonemapping_fragment:`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,tonemapping_pars_fragment:`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,transmission_fragment:`#ifdef USE_TRANSMISSION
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
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,transmission_pars_fragment:`#ifdef USE_TRANSMISSION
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
#endif`,uv_pars_fragment:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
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
#endif`,uv_pars_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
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
#endif`,uv_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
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
#endif`,worldpos_vertex:`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,background_vert:`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,background_frag:`uniform sampler2D t2D;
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
}`,backgroundCube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,backgroundCube_frag:`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,cube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cube_frag:`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,depth_vert:`#include <common>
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
}`,depth_frag:`#if DEPTH_PACKING == 3200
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
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,distance_vert:`#define DISTANCE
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
}`,distance_frag:`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,equirect_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,equirect_frag:`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,linedashed_vert:`uniform float scale;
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
}`,linedashed_frag:`uniform vec3 diffuse;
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
}`,meshbasic_vert:`#include <common>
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
}`,meshbasic_frag:`uniform vec3 diffuse;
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
}`,meshlambert_vert:`#define LAMBERT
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
}`,meshlambert_frag:`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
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
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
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
}`,meshmatcap_vert:`#define MATCAP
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
}`,meshmatcap_frag:`#define MATCAP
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
}`,meshnormal_vert:`#define NORMAL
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
}`,meshnormal_frag:`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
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
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,meshphong_vert:`#define PHONG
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
}`,meshphong_frag:`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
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
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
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
}`,meshphysical_vert:`#define STANDARD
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
}`,meshphysical_frag:`#define STANDARD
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
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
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
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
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
}`,meshtoon_vert:`#define TOON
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
}`,meshtoon_frag:`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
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
}`,points_vert:`uniform float size;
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
}`,points_frag:`uniform vec3 diffuse;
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
}`,shadow_vert:`#include <common>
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
}`,shadow_frag:`uniform vec3 color;
uniform float opacity;
#include <common>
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
	#include <premultiplied_alpha_fragment>
}`,sprite_vert:`uniform float rotation;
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
}`,sprite_frag:`uniform vec3 diffuse;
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
}`},q={common:{diffuse:{value:new W(0xffffff)},opacity:{value:1},map:{value:null},mapTransform:{value:new H},alphaMap:{value:null},alphaMapTransform:{value:new H},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new H}},envmap:{envMap:{value:null},envMapRotation:{value:new H},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new H}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new H}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new H},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new H},normalScale:{value:new B(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new H},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new H}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new H}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new H}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new W(0xffffff)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new W(0xffffff)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new H},alphaTest:{value:0},uvTransform:{value:new H}},sprite:{diffuse:{value:new W(0xffffff)},opacity:{value:1},center:{value:new B(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new H},alphaMap:{value:null},alphaMapTransform:{value:new H},alphaTest:{value:0}}},Sc={basic:{uniforms:Fo([q.common,q.specularmap,q.envmap,q.aomap,q.lightmap,q.fog]),vertexShader:xc.meshbasic_vert,fragmentShader:xc.meshbasic_frag},lambert:{uniforms:Fo([q.common,q.specularmap,q.envmap,q.aomap,q.lightmap,q.emissivemap,q.bumpmap,q.normalmap,q.displacementmap,q.fog,q.lights,{emissive:{value:new W(0)},envMapIntensity:{value:1}}]),vertexShader:xc.meshlambert_vert,fragmentShader:xc.meshlambert_frag},phong:{uniforms:Fo([q.common,q.specularmap,q.envmap,q.aomap,q.lightmap,q.emissivemap,q.bumpmap,q.normalmap,q.displacementmap,q.fog,q.lights,{emissive:{value:new W(0)},specular:{value:new W(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:xc.meshphong_vert,fragmentShader:xc.meshphong_frag},standard:{uniforms:Fo([q.common,q.envmap,q.aomap,q.lightmap,q.emissivemap,q.bumpmap,q.normalmap,q.displacementmap,q.roughnessmap,q.metalnessmap,q.fog,q.lights,{emissive:{value:new W(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:xc.meshphysical_vert,fragmentShader:xc.meshphysical_frag},toon:{uniforms:Fo([q.common,q.aomap,q.lightmap,q.emissivemap,q.bumpmap,q.normalmap,q.displacementmap,q.gradientmap,q.fog,q.lights,{emissive:{value:new W(0)}}]),vertexShader:xc.meshtoon_vert,fragmentShader:xc.meshtoon_frag},matcap:{uniforms:Fo([q.common,q.bumpmap,q.normalmap,q.displacementmap,q.fog,{matcap:{value:null}}]),vertexShader:xc.meshmatcap_vert,fragmentShader:xc.meshmatcap_frag},points:{uniforms:Fo([q.points,q.fog]),vertexShader:xc.points_vert,fragmentShader:xc.points_frag},dashed:{uniforms:Fo([q.common,q.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:xc.linedashed_vert,fragmentShader:xc.linedashed_frag},depth:{uniforms:Fo([q.common,q.displacementmap]),vertexShader:xc.depth_vert,fragmentShader:xc.depth_frag},normal:{uniforms:Fo([q.common,q.bumpmap,q.normalmap,q.displacementmap,{opacity:{value:1}}]),vertexShader:xc.meshnormal_vert,fragmentShader:xc.meshnormal_frag},sprite:{uniforms:Fo([q.sprite,q.fog]),vertexShader:xc.sprite_vert,fragmentShader:xc.sprite_frag},background:{uniforms:{uvTransform:{value:new H},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:xc.background_vert,fragmentShader:xc.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new H}},vertexShader:xc.backgroundCube_vert,fragmentShader:xc.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:xc.cube_vert,fragmentShader:xc.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:xc.equirect_vert,fragmentShader:xc.equirect_frag},distance:{uniforms:Fo([q.common,q.displacementmap,{referencePosition:{value:new V},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:xc.distance_vert,fragmentShader:xc.distance_frag},shadow:{uniforms:Fo([q.lights,q.fog,{color:{value:new W(0)},opacity:{value:1}}]),vertexShader:xc.shadow_vert,fragmentShader:xc.shadow_frag}};Sc.physical={uniforms:Fo([Sc.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new H},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new H},clearcoatNormalScale:{value:new B(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new H},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new H},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new H},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new H},sheen:{value:0},sheenColor:{value:new W(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new H},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new H},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new H},transmissionSamplerSize:{value:new B},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new H},attenuationDistance:{value:0},attenuationColor:{value:new W(0)},specularColor:{value:new W(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new H},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new H},anisotropyVector:{value:new B},anisotropyMap:{value:null},anisotropyMapTransform:{value:new H}}]),vertexShader:xc.meshphysical_vert,fragmentShader:xc.meshphysical_frag};var Cc={r:0,b:0,g:0},wc=new U,Tc=new H;Tc.set(-1,0,0,0,1,0,0,0,1);function Ec(e,t,n,r,i,a){let o=new W(0),s=i===!0?0:1,c,l,u=null,d=0,f=null;function p(e){let n=e.isScene===!0?e.background:null;if(n&&n.isTexture){let r=e.backgroundBlurriness>0;n=t.get(n,r)}return n}function m(t){let r=!1,i=p(t);i===null?g(o,s):i&&i.isColor&&(g(i,1),r=!0);let c=e.xr.getEnvironmentBlendMode();c===`additive`?n.buffers.color.setClear(0,0,0,1,a):c===`alpha-blend`&&n.buffers.color.setClear(0,0,0,0,a),(e.autoClear||r)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))}function h(t,n){let i=p(n);i&&i.isCubeTexture?(l===void 0&&(l=new ha(new xo(1,1,1),new Ho({name:`BackgroundCubeMaterial`,uniforms:Po(Sc.backgroundCube.uniforms),vertexShader:Sc.backgroundCube.vertexShader,fragmentShader:Sc.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute(`normal`),l.geometry.deleteAttribute(`uv`),l.onBeforeRender=function(e,t,n){this.matrixWorld.copyPosition(n.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(l)),l.material.uniforms.envMap.value=i,l.material.uniforms.backgroundBlurriness.value=n.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(wc.makeRotationFromEuler(n.backgroundRotation)).transpose(),i.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(Tc),l.material.toneMapped=Fn.getTransfer(i.colorSpace)!==Lt,(u!==i||d!==i.version||f!==e.toneMapping)&&(l.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),l.layers.enableAll(),t.unshift(l,l.geometry,l.material,0,0,null)):i&&i.isTexture&&(c===void 0&&(c=new ha(new Ao(2,2),new Ho({name:`BackgroundMaterial`,uniforms:Po(Sc.background.uniforms),vertexShader:Sc.background.vertexShader,fragmentShader:Sc.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute(`normal`),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=i,c.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,c.material.toneMapped=Fn.getTransfer(i.colorSpace)!==Lt,i.matrixAutoUpdate===!0&&i.updateMatrix(),c.material.uniforms.uvTransform.value.copy(i.matrix),(u!==i||d!==i.version||f!==e.toneMapping)&&(c.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),c.layers.enableAll(),t.unshift(c,c.geometry,c.material,0,0,null))}function g(t,r){t.getRGB(Cc,Ro(e)),n.buffers.color.setClear(Cc.r,Cc.g,Cc.b,r,a)}function _(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(e,t=1){o.set(e),s=t,g(o,s)},getClearAlpha:function(){return s},setClearAlpha:function(e){s=e,g(o,s)},render:m,addToRenderList:h,dispose:_}}function Dc(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},i=f(null),a=i,o=!1;function s(n,r,i,s,c){let u=!1,f=d(n,s,i,r);a!==f&&(a=f,l(a.object)),u=p(n,s,i,c),u&&m(n,s,i,c),c!==null&&t.update(c,e.ELEMENT_ARRAY_BUFFER),(u||o)&&(o=!1,b(n,r,i,s),c!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(c).buffer))}function c(){return e.createVertexArray()}function l(t){return e.bindVertexArray(t)}function u(t){return e.deleteVertexArray(t)}function d(e,t,n,i){let a=i.wireframe===!0,o=r[t.id];o===void 0&&(o={},r[t.id]=o);let s=e.isInstancedMesh===!0?e.id:0,l=o[s];l===void 0&&(l={},o[s]=l);let u=l[n.id];u===void 0&&(u={},l[n.id]=u);let d=u[a];return d===void 0&&(d=f(c()),u[a]=d),d}function f(e){let t=[],r=[],i=[];for(let e=0;e<n;e++)t[e]=0,r[e]=0,i[e]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:t,enabledAttributes:r,attributeDivisors:i,object:e,attributes:{},index:null}}function p(e,t,n,r){let i=a.attributes,o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=i[t],r=o[t];if(r===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(r=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(r=e.instanceColor)),n===void 0||n.attribute!==r||r&&n.data!==r.data)return!0;s++}return a.attributesNum!==s||a.index!==r}function m(e,t,n,r){let i={},o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=o[t];n===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(n=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(n=e.instanceColor));let r={};r.attribute=n,n&&n.data&&(r.data=n.data),i[t]=r,s++}a.attributes=i,a.attributesNum=s,a.index=r}function h(){let e=a.newAttributes;for(let t=0,n=e.length;t<n;t++)e[t]=0}function g(e){_(e,0)}function _(t,n){let r=a.newAttributes,i=a.enabledAttributes,o=a.attributeDivisors;r[t]=1,i[t]===0&&(e.enableVertexAttribArray(t),i[t]=1),o[t]!==n&&(e.vertexAttribDivisor(t,n),o[t]=n)}function v(){let t=a.newAttributes,n=a.enabledAttributes;for(let r=0,i=n.length;r<i;r++)n[r]!==t[r]&&(e.disableVertexAttribArray(r),n[r]=0)}function y(t,n,r,i,a,o,s){s===!0?e.vertexAttribIPointer(t,n,r,a,o):e.vertexAttribPointer(t,n,r,i,a,o)}function b(n,r,i,a){h();let o=a.attributes,s=i.getAttributes(),c=r.defaultAttributeValues;for(let r in s){let i=s[r];if(i.location>=0){let s=o[r];if(s===void 0&&(r===`instanceMatrix`&&n.instanceMatrix&&(s=n.instanceMatrix),r===`instanceColor`&&n.instanceColor&&(s=n.instanceColor)),s!==void 0){let r=s.normalized,o=s.itemSize,c=t.get(s);if(c===void 0)continue;let l=c.buffer,u=c.type,d=c.bytesPerElement,f=u===e.INT||u===e.UNSIGNED_INT||s.gpuType===1013;if(s.isInterleavedBufferAttribute){let t=s.data,c=t.isInterleavedBuffer===!0?t.stride:t.itemSize,p=s.offset;if(t.isInstancedInterleavedBuffer||t.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)_(i.location+e,t.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=t.meshPerAttribute*t.count)}else for(let e=0;e<i.locationSize;e++)g(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)y(i.location+e,o/i.locationSize,u,r,c*d,(p+o/i.locationSize*e)*d,f)}else{if(s.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)_(i.location+e,s.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=s.meshPerAttribute*s.count)}else for(let e=0;e<i.locationSize;e++)g(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)y(i.location+e,o/i.locationSize,u,r,o*d,o/i.locationSize*e*d,f)}}else if(c!==void 0){let t=c[r];if(t!==void 0)switch(t.length){case 2:e.vertexAttrib2fv(i.location,t);break;case 3:e.vertexAttrib3fv(i.location,t);break;case 4:e.vertexAttrib4fv(i.location,t);break;default:e.vertexAttrib1fv(i.location,t)}}}}v()}function x(){T();for(let e in r){let t=r[e];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)u(t[e].object),delete t[e];delete n[e]}}delete r[e]}}function S(e){if(r[e.id]===void 0)return;let t=r[e.id];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)u(t[e].object),delete t[e];delete n[e]}}delete r[e.id]}function C(e){for(let t in r){let n=r[t];for(let t in n){let r=n[t];if(r[e.id]===void 0)continue;let i=r[e.id];for(let e in i)u(i[e].object),delete i[e];delete r[e.id]}}}function w(e){for(let t in r){let n=r[t],i=e.isInstancedMesh===!0?e.id:0,a=n[i];if(a!==void 0){for(let e in a){let t=a[e];for(let e in t)u(t[e].object),delete t[e];delete a[e]}delete n[i],Object.keys(n).length===0&&delete r[t]}}}function T(){E(),o=!0,a!==i&&(a=i,l(a.object))}function E(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:s,reset:T,resetDefaultState:E,dispose:x,releaseStatesOfGeometry:S,releaseStatesOfObject:w,releaseStatesOfProgram:C,initAttributes:h,enableAttribute:g,disableUnusedAttributes:v}}function Oc(e,t,n){let r;this.setMode=function(e){r=e},this.render=function(t,i){e.drawArrays(r,t,i),n.update(i,r,1)},this.renderInstances=function(t,i,a){a!==0&&(e.drawArraysInstanced(r,t,i,a),n.update(i,r,a))},this.renderMultiDraw=function(e,i,a){if(a===0)return;t.get(`WEBGL_multi_draw`).multiDrawArraysWEBGL(r,e,0,i,0,a);let o=0;for(let e=0;e<a;e++)o+=i[e];n.update(o,r,1)}}function kc(e,t,n,r){let i;function a(){if(i!==void 0)return i;if(t.has(`EXT_texture_filter_anisotropic`)===!0){let n=t.get(`EXT_texture_filter_anisotropic`);i=e.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(t){return t===1023||r.convert(t)===e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT)}function s(n){let i=n===1016&&(t.has(`EXT_color_buffer_half_float`)||t.has(`EXT_color_buffer_float`));return!(n!==1009&&n!==1015&&!i&&r.convert(n)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))}function c(t){if(t===`highp`){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return`highp`;t=`mediump`}return t===`mediump`&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?`mediump`:`lowp`}let l=n.precision===void 0?`highp`:n.precision,u=c(l);u!==l&&(R(`WebGLRenderer:`,l,`not supported, using`,u,`instead.`),l=u);let d=n.reversedDepthBuffer===!0&&t.has(`EXT_clip_control`),f=n.logarithmicDepthBuffer===!0&&d===!1;n.reversedDepthBuffer===!0&&d===!1&&R(`WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.`),n.logarithmicDepthBuffer===!0&&d===!0&&R(`WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.`);let p=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),m=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),h=e.getParameter(e.MAX_TEXTURE_SIZE),g=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),_=e.getParameter(e.MAX_VERTEX_ATTRIBS),v=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),y=e.getParameter(e.MAX_VARYING_VECTORS),b=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),x=e.getParameter(e.MAX_SAMPLES),S=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:a,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:s,precision:l,logarithmicDepthBuffer:f,reversedDepthBuffer:d,maxTextures:p,maxVertexTextures:m,maxTextureSize:h,maxCubemapSize:g,maxAttributes:_,maxVertexUniforms:v,maxVaryings:y,maxFragmentUniforms:b,maxSamples:x,samples:S}}function Ac(e){let t=this,n=null,r=0,i=!1,a=!1,o=new Pi,s=new H,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(e,t){let n=e.length!==0||t||r!==0||i;return i=t,r=e.length,n},this.beginShadows=function(){a=!0,u(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(e,t){n=u(e,t,0)},this.setState=function(t,o,s){let d=t.clippingPlanes,f=t.clipIntersection,p=t.clipShadows,m=e.get(t);if(!i||d===null||d.length===0||a&&!p)a?u(null):l();else{let e=a?0:r,t=e*4,i=m.clippingState||null;c.value=i,i=u(d,o,t,s);for(let e=0;e!==t;++e)i[e]=n[e];m.clippingState=i,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=e}};function l(){c.value!==n&&(c.value=n,c.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0}function u(e,n,r,i){let a=e===null?0:e.length,l=null;if(a!==0){if(l=c.value,i!==!0||l===null){let t=r+a*4,i=n.matrixWorldInverse;s.getNormalMatrix(i),(l===null||l.length<t)&&(l=new Float32Array(t));for(let t=0,n=r;t!==a;++t,n+=4)o.copy(e[t]).applyMatrix4(i,s),o.normal.toArray(l,n),l[n+3]=o.constant}c.value=l,c.needsUpdate=!0}return t.numPlanes=a,t.numIntersection=0,l}}var jc=class extends Jn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new go(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new xo(5,5,5),i=new Ho({name:`CubemapFromEquirect`,uniforms:Po(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});i.uniforms.tEquirect.value=t;let a=new ha(r,i),o=t.minFilter;return t.minFilter===1008&&(t.minFilter=xe),new rc(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let i=e.getRenderTarget();for(let i=0;i<6;i++)e.setRenderTarget(this,i),e.clear(t,n,r);e.setRenderTarget(i)}},Mc=256,Nc=3,Pc=20,Fc=256,Ic=16,Lc=3,Rc=new V,zc=new W,Bc=class e{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new rc(1,10,null),this._boxMesh=new ha(new xo(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,r=100,i={}){let{size:a=256,position:o=Rc}=i,s=this._renderer;this._setSize(a);let c=this._allocateTarget(),l=this._getSourceTarget(!0);t>0&&(l.texture.mipmapsAutoUpdate=!1);let u=s.autoClear,d=s.autoClearColor,f=s.autoClearDepth,p=s.autoClearStencil,m=e.background;s.autoClear=!0,s.autoClearColor=!0,s.autoClearDepth=!0,s.autoClearStencil=!0,m===null&&(e.background=s.getClearColor(zc));let h=new rc(n,r,l);return h.position.copy(o),h.update(s,e),s.autoClear=u,s.autoClearColor=d,s.autoClearDepth=f,s.autoClearStencil=p,e.background=m,t>0&&(l.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=qc(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Kc(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Mc,Sn(e))}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?Mc:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=Vc(e,!1,!1),n=Math.log2(e)-Nc;for(let r=0;r<=n;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name=`PMREM`,t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Vc(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){let r=this._boxMesh,i=this._cubeCamera;r.material=n,i.renderTarget=e,i.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),i.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===301||e.mapping===302?(this._cubemapMaterial===null&&(this._cubemapMaterial=qc()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Kc()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=Uc(),this._integrationMaterial=Wc());let n=this._cubeSize,r=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(n/Ic);for(let o=0;o<=r;o++){let s=e.lodToRoughness(o,r);if(o>r-Lc)a.roughness.value=s,this._renderCube(t,o,this._integrationMaterial);else{let e=s>0?Math.log2(n)+.5*Math.log2(6/(Fc*s**4))+.5:0;i.roughness.value=s,i.lodBias.value=e,this._renderCube(t,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=Gc());let n=this._blurMaterial,r=n.uniforms,i=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=i.texture,this._renderCube(e,0,n),r.envMap.value=e.texture,this._renderCube(i,0,n)}};function Vc(e,t,n){return new jc(e,{minFilter:Ce,generateMipmaps:t,type:Ae,colorSpace:Ft,depthBuffer:n})}function Hc(e,t,n){return new Ho({name:e,uniforms:t,vertexShader:xc.cube_vert,fragmentShader:n,side:1,blending:0,depthTest:!1,depthWrite:!1})}function Uc(){return Hc(`PMREMGGXConvolution`,{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Fc}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function Wc(){return Hc(`PMREMGGXIntegration`,{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Ic}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function Gc(){return Hc(`PMREMSphericalGaussianBlur`,{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Pc}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function Kc(){return Hc(`PMREMEquirectangularToCubemap`,{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function qc(){return Hc(`PMREMCubemapToCubemap`,{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function Jc(e){let t=new WeakMap,n=new WeakMap,r=null;function i(e,t=!1){return e==null?null:t?o(e):a(e)}function a(n){if(n&&n.isTexture){let r=n.mapping;if(r===303||r===304){if(t.has(n))return s(t.get(n).texture,n.mapping);{let r=n.image;if(r&&r.height>0){let i=new jc(r.height);return i.fromEquirectangularTexture(e,n),t.set(n,i),n.addEventListener(`dispose`,l),s(i.texture,n.mapping)}return null}}}return n}function o(t){if(t&&t.isTexture&&t.isPMREMTexture!==!0){let i=t.mapping,a=i===303||i===304,o=i===301||i===302;if(a||o){let i=n.get(t),s=i===void 0?0:i.texture.pmremVersion;if(t.isRenderTargetTexture&&t.pmremVersion!==s)return r===null&&(r=new Bc(e)),i=a?r.fromEquirectangular(t,i):r.fromCubemap(t,i),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),i.texture;if(i!==void 0)return i.texture;{let s=t.image;return a&&s&&s.height>0||o&&s&&c(s)?(r===null&&(r=new Bc(e)),i=a?r.fromEquirectangular(t):r.fromCubemap(t),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),t.addEventListener(`dispose`,u),i.texture):null}}}return t}function s(e,t){return t===303?e.mapping=301:t===304&&(e.mapping=302),e}function c(e){let t=0;for(let n=0;n<6;n++)e[n]!==void 0&&t++;return t===6}function l(e){let n=e.target;n.removeEventListener(`dispose`,l);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}function u(e){let t=e.target;t.removeEventListener(`dispose`,u);let r=n.get(t);r!==void 0&&(n.delete(t),r.dispose())}function d(){t=new WeakMap,n=new WeakMap,r!==null&&(r.dispose(),r=null)}return{get:i,dispose:d}}function Yc(e){let t={};function n(n){if(t[n]!==void 0)return t[n];let r=e.getExtension(n);return t[n]=r,r}return{has:function(e){return n(e)!==null},init:function(){n(`EXT_color_buffer_float`),n(`WEBGL_clip_cull_distance`),n(`OES_texture_float_linear`),n(`EXT_color_buffer_half_float`),n(`WEBGL_multisampled_render_to_texture`),n(`WEBGL_render_shared_exponent`)},get:function(e){let t=n(e);return t===null&&Yt(`WebGLRenderer: `+e+` extension not supported.`),t}}}function Xc(e,t,n,r){let i={},a=new WeakMap,o=new FinalizationRegistry(e=>delete i[e]);function s(e){c(e.target)}function c(e){e.index!==null&&t.remove(e.index);for(let n in e.attributes)t.remove(e.attributes[n]);e.removeEventListener(`dispose`,s),delete i[e.id],o.unregister(e);let c=a.get(e);c&&(t.remove(c),a.delete(e)),r.releaseStatesOfGeometry(e),e.isInstancedBufferGeometry===!0&&delete e._maxInstanceCount,n.memory.geometries--}function l(e,t){return i[t.id]===void 0&&(t.addEventListener(`dispose`,s),i[t.id]=new WeakRef(t),o.register(t,t.id,t),n.memory.geometries++),t}function u(n){let r=n.attributes;for(let n in r)t.update(r[n],e.ARRAY_BUFFER)}function d(e){let n=e.index,r=e.attributes.position,i=0;if(r===void 0)return;let o=n===null?r.array.length/3-1:n.array.length,s=new(r.count>=65535?mi:pi)(Math.ceil(o/3)*6,1),c=s.array;if(n!==null){let e=n.array;i=n.version;for(let t=0,n=0;t<o;t+=3){let r=e[t+0],i=e[t+1],a=e[t+2];c[n++]=r,c[n++]=i,c[n++]=i,c[n++]=a,c[n++]=a,c[n++]=r}}else{i=r.version;for(let e=0,t=0;e<o;e+=3){let n=e+0,r=e+1,i=e+2;c[t++]=n,c[t++]=r,c[t++]=r,c[t++]=i,c[t++]=i,c[t++]=n}}s.version=i;let l=a.get(e);l&&t.remove(l),a.set(e,s)}function f(e){let t=a.get(e);if(t){let n=e.index;n!==null&&t.version<n.version&&d(e)}else d(e);return a.get(e)}function p(){for(let e in i){let t=i[e].deref();t!==void 0&&c(t)}}return{get:l,update:u,getWireframeAttribute:f,dispose:p}}function Zc(e,t,n){let r,i,a;this.setMode=function(e){r=e},this.setIndex=function(e){i=e.type,a=e.bytesPerElement},this.render=function(t,o){e.drawElements(r,o,i,t*a),n.update(o,r,1)},this.renderInstances=function(t,o,s){s!==0&&(e.drawElementsInstanced(r,o,i,t*a,s),n.update(o,r,s))},this.renderMultiDraw=function(e,a,o){if(o===0)return;t.get(`WEBGL_multi_draw`).multiDrawElementsWEBGL(r,a,0,i,e,0,o);let s=0;for(let e=0;e<o;e++)s+=a[e];n.update(s,r,1)}}function Qc(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function r(t,r,i){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=t/3*i;break;case e.LINES:n.lines+=t/2*i;break;case e.LINE_STRIP:n.lines+=i*(t-1);break;case e.LINE_LOOP:n.lines+=i*t;break;case e.POINTS:n.points+=i*t;break;default:z(`WebGLInfo: Unknown draw mode:`,r)}}function i(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:t,render:n,programs:null,autoReset:!0,reset:i,update:r}}function $c(e,t,n){let r=new WeakMap,i=new Kn;function a(a,o,s){let c=a.morphTargetInfluences,l=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=l===void 0?0:l.length,d=r.get(o);if(d===void 0||d.count!==u){d!==void 0&&d.texture.dispose();let e=o.morphAttributes.position!==void 0,n=o.morphAttributes.normal!==void 0,a=o.morphAttributes.color!==void 0,s=o.morphAttributes.position||[],c=o.morphAttributes.normal||[],l=o.morphAttributes.color||[],f=0;e===!0&&(f=1),n===!0&&(f=2),a===!0&&(f=3);let p=o.attributes.position.count*f,m=1;p>t.maxTextureSize&&(m=Math.ceil(p/t.maxTextureSize),p=t.maxTextureSize);let h=new Float32Array(p*m*4*u),g=new Yn(h,p,m,u);g.type=ke,g.needsUpdate=!0;let _=f*4;for(let t=0;t<u;t++){let r=s[t],o=c[t],u=l[t],d=p*m*4*t;for(let t=0;t<r.count;t++){let s=t*_;e===!0&&(i.fromBufferAttribute(r,t),h[d+s+0]=i.x,h[d+s+1]=i.y,h[d+s+2]=i.z,h[d+s+3]=0),n===!0&&(i.fromBufferAttribute(o,t),h[d+s+4]=i.x,h[d+s+5]=i.y,h[d+s+6]=i.z,h[d+s+7]=0),a===!0&&(i.fromBufferAttribute(u,t),h[d+s+8]=i.x,h[d+s+9]=i.y,h[d+s+10]=i.z,h[d+s+11]=u.itemSize===4?i.w:1)}}d={count:u,texture:g,size:new B(p,m)},r.set(o,d);function v(){g.dispose(),r.delete(o),o.removeEventListener(`dispose`,v)}o.addEventListener(`dispose`,v)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)s.getUniforms().setValue(e,`morphTexture`,a.morphTexture,n);else{let t=0;for(let e=0;e<c.length;e++)t+=c[e];let n=o.morphTargetsRelative?1:1-t;s.getUniforms().setValue(e,`morphTargetBaseInfluence`,n),s.getUniforms().setValue(e,`morphTargetInfluences`,c)}s.getUniforms().setValue(e,`morphTargetsTexture`,d.texture,n),s.getUniforms().setValue(e,`morphTargetsTextureSize`,d.size)}return{update:a}}function el(e,t,n,r,i){let a=new WeakMap;function o(r){let o=i.render.frame,s=r.geometry,l=t.get(r,s);if(a.get(l)!==o&&(t.update(l),a.set(l,o)),r.isInstancedMesh&&(r.hasEventListener(`dispose`,c)===!1&&r.addEventListener(`dispose`,c),a.get(r)!==o&&(n.update(r.instanceMatrix,e.ARRAY_BUFFER),r.instanceColor!==null&&n.update(r.instanceColor,e.ARRAY_BUFFER),a.set(r,o))),r.isSkinnedMesh){let e=r.skeleton;a.get(e)!==o&&(e.update(),a.set(e,o))}return l}function s(){a=new WeakMap}function c(e){let t=e.target;t.removeEventListener(`dispose`,c),r.releaseStatesOfObject(t),n.remove(t.instanceMatrix),t.instanceColor!==null&&n.remove(t.instanceColor)}return{update:o,dispose:s}}var tl={1:`LINEAR_TONE_MAPPING`,2:`REINHARD_TONE_MAPPING`,3:`CINEON_TONE_MAPPING`,4:`ACES_FILMIC_TONE_MAPPING`,6:`AGX_TONE_MAPPING`,7:`NEUTRAL_TONE_MAPPING`,5:`CUSTOM_TONE_MAPPING`};function nl(e,t,n,r,i,a){let o=new Jn(t,n,{type:e,depthBuffer:i,stencilBuffer:a,samples:r?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),s=null,c=null,l=null,u=new Ei;u.setAttribute(`position`,new G([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute(`uv`,new G([0,2,0,0,2,0],2));let d=new Uo({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),f=new ha(u,d),p=new Ys(-1,1,1,-1,0,1),m=null,h=null,g=!1,_,v=null,y=[],b=!1;this.setSize=function(e,t){o.setSize(e,t),s!==null&&s.setSize(e,t),c!==null&&c.setSize(e,t);for(let n=0;n<y.length;n++){let r=y[n];r.setSize&&r.setSize(e,t)}},this.setEffects=function(e){y=e,b=y.length>0&&y[0].isRenderPass===!0;let t=o.width,n=o.height;y.length>0&&s===null&&(s=new Jn(t,n,{type:Ae,depthBuffer:!1,stencilBuffer:!1}),c=new Jn(t,n,{type:Ae,depthBuffer:!1,stencilBuffer:!1}));let r=i===!0&&y.some(e=>e.needsDepthTexture===!0);r!==(o.depthTexture!==null)&&(r===!0&&l===null&&(l=new vo(t,n),a===!0&&(l.format=Le,l.type=Ne)),o.dispose(),o.depthTexture=r?l:null,o.resolveDepthBuffer=r,o.storeMultisampledDepthBuffer=r);for(let e=0;e<y.length;e++){let i=y[e];i.setSize&&i.setSize(t,n),r&&i.needsDepthTexture===!0&&i.setDepthTexture&&i.setDepthTexture(l)}},this.begin=function(e,t){if(g||e.toneMapping===0&&y.length===0)return!1;if(v=t,t!==null){let e=t.width,n=t.height;(o.width!==e||o.height!==n)&&this.setSize(e,n)}return b===!1&&e.setRenderTarget(o),_=e.toneMapping,e.toneMapping=0,!0},this.hasRenderPass=function(){return b},this.end=function(e,t){e.toneMapping=_,g=!0;let n=o,r=s;for(let i=0;i<y.length;i++){let a=y[i];a.enabled!==!1&&(a.render(e,r,n,t),a.needsSwap!==!1&&(n=r,r=r===s?c:s))}if(m!==e.outputColorSpace||h!==e.toneMapping){m=e.outputColorSpace,h=e.toneMapping,d.defines={},Fn.getTransfer(m)===`srgb`&&(d.defines.SRGB_TRANSFER=``);let t=tl[h];t&&(d.defines[t]=``),d.needsUpdate=!0}d.uniforms.tDiffuse.value=n.texture,e.setRenderTarget(v),e.render(f,p),v=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){o.dispose(),s!==null&&s.dispose(),c!==null&&c.dispose(),u.dispose(),d.dispose()}}var rl=new Gn,il=new vo(1,1),al=new yo(1),ol=new Yn,sl=new Xn,cl=new go,ll=[],ul=[],dl=new Float32Array(16),fl=new Float32Array(9),pl=new Float32Array(4);function ml(e,t,n){let r=e[0];if(r<=0||r>0)return e;let i=t*n,a=ll[i];if(a===void 0&&(a=new Float32Array(i),ll[i]=a),t!==0){r.toArray(a,0);for(let r=1,i=0;r!==t;++r)i+=n,e[r].toArray(a,i)}return a}function hl(e,t){if(e.length!==t.length)return!1;for(let n=0,r=e.length;n<r;n++)if(e[n]!==t[n])return!1;return!0}function gl(e,t){for(let n=0,r=t.length;n<r;n++)e[n]=t[n]}function _l(e,t){let n=ul[t];n===void 0&&(n=new Int32Array(t),ul[t]=n);for(let r=0;r!==t;++r)n[r]=e.allocateTextureUnit();return n}function vl(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function yl(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(hl(n,t))return;e.uniform2fv(this.addr,t),gl(n,t)}}function bl(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(hl(n,t))return;e.uniform3fv(this.addr,t),gl(n,t)}}function xl(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(hl(n,t))return;e.uniform4fv(this.addr,t),gl(n,t)}}function Sl(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(hl(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),gl(n,t)}else{if(hl(n,r))return;pl.set(r),e.uniformMatrix2fv(this.addr,!1,pl),gl(n,r)}}function Cl(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(hl(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),gl(n,t)}else{if(hl(n,r))return;fl.set(r),e.uniformMatrix3fv(this.addr,!1,fl),gl(n,r)}}function wl(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(hl(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),gl(n,t)}else{if(hl(n,r))return;dl.set(r),e.uniformMatrix4fv(this.addr,!1,dl),gl(n,r)}}function Tl(e,t){let n=this.cache;n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function El(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(hl(n,t))return;e.uniform2iv(this.addr,t),gl(n,t)}}function Dl(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(hl(n,t))return;e.uniform3iv(this.addr,t),gl(n,t)}}function Ol(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(hl(n,t))return;e.uniform4iv(this.addr,t),gl(n,t)}}function kl(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function Al(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(hl(n,t))return;e.uniform2uiv(this.addr,t),gl(n,t)}}function jl(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(hl(n,t))return;e.uniform3uiv(this.addr,t),gl(n,t)}}function Ml(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(hl(n,t))return;e.uniform4uiv(this.addr,t),gl(n,t)}}function Nl(e){return e.version===0&&(e.compareFunction=519,e.needsUpdate=!0),e}function Pl(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i);let a;a=this.type===e.SAMPLER_2D_SHADOW?Nl(il):rl,n.setTexture2D(t||a,i)}function Fl(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture3D(t||sl,i)}function Il(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i);let a;a=this.type===e.SAMPLER_CUBE_SHADOW?Nl(al):cl,n.setTextureCube(t||a,i)}function Ll(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture2DArray(t||ol,i)}function Rl(e){switch(e){case 5126:return vl;case 35664:return yl;case 35665:return bl;case 35666:return xl;case 35674:return Sl;case 35675:return Cl;case 35676:return wl;case 5124:case 35670:return Tl;case 35667:case 35671:return El;case 35668:case 35672:return Dl;case 35669:case 35673:return Ol;case 5125:return kl;case 36294:return Al;case 36295:return jl;case 36296:return Ml;case 35678:case 36198:case 36298:case 36306:case 35682:return Pl;case 35679:case 36299:case 36307:return Fl;case 35680:case 36300:case 36308:case 36293:return Il;case 36289:case 36303:case 36311:case 36292:return Ll}}function zl(e,t){e.uniform1fv(this.addr,t)}function Bl(e,t){let n=ml(t,this.size,2);e.uniform2fv(this.addr,n)}function Vl(e,t){let n=ml(t,this.size,3);e.uniform3fv(this.addr,n)}function Hl(e,t){let n=ml(t,this.size,4);e.uniform4fv(this.addr,n)}function Ul(e,t){let n=ml(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function Wl(e,t){let n=ml(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function Gl(e,t){let n=ml(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function Kl(e,t){e.uniform1iv(this.addr,t)}function ql(e,t){e.uniform2iv(this.addr,t)}function Jl(e,t){e.uniform3iv(this.addr,t)}function Yl(e,t){e.uniform4iv(this.addr,t)}function Xl(e,t){e.uniform1uiv(this.addr,t)}function Zl(e,t){e.uniform2uiv(this.addr,t)}function Ql(e,t){e.uniform3uiv(this.addr,t)}function $l(e,t){e.uniform4uiv(this.addr,t)}function eu(e,t,n){let r=this.cache,i=t.length,a=_l(n,i);hl(r,a)||(e.uniform1iv(this.addr,a),gl(r,a));let o;o=this.type===e.SAMPLER_2D_SHADOW?Nl(il):rl;for(let e=0;e!==i;++e)n.setTexture2D(t[e]||o,a[e])}function tu(e,t,n){let r=this.cache,i=t.length,a=_l(n,i);hl(r,a)||(e.uniform1iv(this.addr,a),gl(r,a));for(let e=0;e!==i;++e)n.setTexture3D(t[e]||sl,a[e])}function nu(e,t,n){let r=this.cache,i=t.length,a=_l(n,i);hl(r,a)||(e.uniform1iv(this.addr,a),gl(r,a));let o;o=this.type===e.SAMPLER_CUBE_SHADOW?Nl(al):cl;for(let e=0;e!==i;++e)n.setTextureCube(t[e]||o,a[e])}function ru(e,t,n){let r=this.cache,i=t.length,a=_l(n,i);hl(r,a)||(e.uniform1iv(this.addr,a),gl(r,a));for(let e=0;e!==i;++e)n.setTexture2DArray(t[e]||ol,a[e])}function iu(e){switch(e){case 5126:return zl;case 35664:return Bl;case 35665:return Vl;case 35666:return Hl;case 35674:return Ul;case 35675:return Wl;case 35676:return Gl;case 5124:case 35670:return Kl;case 35667:case 35671:return ql;case 35668:case 35672:return Jl;case 35669:case 35673:return Yl;case 5125:return Xl;case 36294:return Zl;case 36295:return Ql;case 36296:return $l;case 35678:case 36198:case 36298:case 36306:case 35682:return eu;case 35679:case 36299:case 36307:return tu;case 35680:case 36300:case 36308:case 36293:return nu;case 36289:case 36303:case 36311:case 36292:return ru}}var au=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Rl(t.type)}},ou=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=iu(t.type)}},su=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let i=0,a=r.length;i!==a;++i){let a=r[i];a.setValue(e,t[a.id],n)}}},cu=/(\w+)(\])?(\[|\.)?/g;function lu(e,t){e.seq.push(t),e.map[t.id]=t}function uu(e,t,n){let r=e.name,i=r.length;for(cu.lastIndex=0;;){let a=cu.exec(r),o=cu.lastIndex,s=a[1],c=a[2]===`]`,l=a[3];if(c&&(s|=0),l===void 0||l===`[`&&o+2===i){lu(n,l===void 0?new au(s,e,t):new ou(s,e,t));break}{let e=n.map[s];e===void 0&&(e=new su(s),lu(n,e)),n=e}}}var du=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let n=e.getActiveUniform(t,r);uu(n,e.getUniformLocation(t,n.name),this)}let r=[],i=[];for(let t of this.seq)t.type===e.SAMPLER_2D_SHADOW||t.type===e.SAMPLER_CUBE_SHADOW||t.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(t):i.push(t);r.length>0&&(this.seq=r.concat(i))}setValue(e,t,n,r){let i=this.map[t];i!==void 0&&i.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let i=0,a=t.length;i!==a;++i){let a=t[i],o=n[a.id];o.needsUpdate!==!1&&a.setValue(e,o.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,i=e.length;r!==i;++r){let i=e[r];i.id in t&&n.push(i)}return n}};function fu(e,t,n){let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r}var pu=37297,mu=0;function hu(e,t){let n=e.split(`
`),r=[],i=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let e=i;e<a;e++){let i=e+1;r.push(`${i===t?`>`:` `} ${i}: ${n[e]}`)}return r.join(`
`)}var gu=new H;function _u(e){Fn._getMatrix(gu,Fn.workingColorSpace,e);let t=`mat3( ${gu.elements.map(e=>e.toFixed(4))} )`;switch(Fn.getTransfer(e)){case It:return[t,`LinearTransferOETF`];case Lt:return[t,`sRGBTransferOETF`];default:return R(`WebGLProgram: Unsupported color space: `,e),[t,`LinearTransferOETF`]}}function vu(e,t,n){let r=e.getShaderParameter(t,e.COMPILE_STATUS),i=(e.getShaderInfoLog(t)||``).trim();if(r&&i===``)return``;let a=/ERROR: 0:(\d+)/.exec(i);if(a){let r=parseInt(a[1]);return n.toUpperCase()+`

`+i+`

`+hu(e.getShaderSource(t),r)}return i}function yu(e,t){let n=_u(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,`}`].join(`
`)}var bu={1:`Linear`,2:`Reinhard`,3:`Cineon`,4:`ACESFilmic`,6:`AgX`,7:`Neutral`,5:`Custom`};function xu(e,t){let n=bu[t];return n===void 0?(R(`WebGLProgram: Unsupported toneMapping:`,t),`vec3 `+e+`( vec3 color ) { return LinearToneMapping( color ); }`):`vec3 `+e+`( vec3 color ) { return `+n+`ToneMapping( color ); }`}var Su=new V;function Cu(){return Fn.getLuminanceCoefficients(Su),[`float luminance( const in vec3 rgb ) {`,`	const vec3 weights = vec3( ${Su.x.toFixed(4)}, ${Su.y.toFixed(4)}, ${Su.z.toFixed(4)} );`,`	return dot( weights, rgb );`,`}`].join(`
`)}function wu(e){return[e.extensionClipCullDistance?`#extension GL_ANGLE_clip_cull_distance : require`:``,e.extensionMultiDraw?`#extension GL_ANGLE_multi_draw : require`:``].filter(Du).join(`
`)}function Tu(e){let t=[];for(let n in e){let r=e[n];r!==!1&&t.push(`#define `+n+` `+r)}return t.join(`
`)}function Eu(e,t){let n={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let i=0;i<r;i++){let r=e.getActiveAttrib(t,i),a=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}function Du(e){return e!==``}function Ou(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function ku(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Au=/^[ \t]*#include +<([\w\d./]+)>/gm;function ju(e){return e.replace(Au,Mu)}function Mu(e,t){let n=xc[t];if(n===void 0)throw Error(`THREE.WebGLProgram: Can not resolve #include <`+t+`>`);return ju(n)}var Nu=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Pu(e){return e.replace(Nu,Fu)}function Fu(e,t,n,r){let i=``;for(let e=parseInt(t);e<parseInt(n);e++)i+=r.replace(/\[\s*i\s*\]/g,`[ `+e+` ]`).replace(/UNROLLED_LOOP_INDEX/g,e);return i}function Iu(e){let t=`precision ${e.precision} float;
	precision ${e.precision} int;
	precision ${e.precision} sampler2D;
	precision ${e.precision} samplerCube;
	precision ${e.precision} sampler3D;
	precision ${e.precision} sampler2DArray;
	precision ${e.precision} sampler2DShadow;
	precision ${e.precision} samplerCubeShadow;
	precision ${e.precision} sampler2DArrayShadow;
	precision ${e.precision} isampler2D;
	precision ${e.precision} isampler3D;
	precision ${e.precision} isamplerCube;
	precision ${e.precision} isampler2DArray;
	precision ${e.precision} usampler2D;
	precision ${e.precision} usampler3D;
	precision ${e.precision} usamplerCube;
	precision ${e.precision} usampler2DArray;
	`;return e.precision===`highp`?t+=`
#define HIGH_PRECISION`:e.precision===`mediump`?t+=`
#define MEDIUM_PRECISION`:e.precision===`lowp`&&(t+=`
#define LOW_PRECISION`),t}var Lu={1:`SHADOWMAP_TYPE_PCF`,3:`SHADOWMAP_TYPE_VSM`};function Ru(e){return Lu[e.shadowMapType]||`SHADOWMAP_TYPE_BASIC`}var zu={302:`ENVMAP_MODE_REFRACTION`};function Bu(e){return e.envMap===!1?`ENVMAP_MODE_REFLECTION`:zu[e.envMapMode]||`ENVMAP_MODE_REFLECTION`}var Vu={0:`ENVMAP_BLENDING_MULTIPLY`,1:`ENVMAP_BLENDING_MIX`,2:`ENVMAP_BLENDING_ADD`};function Hu(e){return e.envMap===!1?`ENVMAP_BLENDING_NONE`:Vu[e.combine]||`ENVMAP_BLENDING_NONE`}function Uu(e,t,n,r){let i=e.getContext(),a=n.defines,o=n.vertexShader,s=n.fragmentShader,c=Ru(n),l=n.envMapPMREM===!0?`ENVMAP_TYPE_PMREM`:`ENVMAP_TYPE_CUBE`,u=Bu(n),d=Hu(n),f=wu(n),p=Tu(a),m=i.createProgram(),h,g,_=n.glslVersion?`#version `+n.glslVersion+`
`:``;n.isRawShaderMaterial?(h=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(Du).join(`
`),h.length>0&&(h+=`
`),g=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(Du).join(`
`),g.length>0&&(g+=`
`)):(h=[Iu(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.extensionClipCullDistance?`#define USE_CLIP_DISTANCE`:``,n.batching?`#define USE_BATCHING`:``,n.batchingColor?`#define USE_BATCHING_COLOR`:``,n.instancing?`#define USE_INSTANCING`:``,n.instancingColor?`#define USE_INSTANCING_COLOR`:``,n.instancingMorph?`#define USE_INSTANCING_MORPH`:``,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.map?`#define USE_MAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+u:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.displacementMap?`#define USE_DISPLACEMENTMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.mapUv?`#define MAP_UV `+n.mapUv:``,n.alphaMapUv?`#define ALPHAMAP_UV `+n.alphaMapUv:``,n.lightMapUv?`#define LIGHTMAP_UV `+n.lightMapUv:``,n.aoMapUv?`#define AOMAP_UV `+n.aoMapUv:``,n.emissiveMapUv?`#define EMISSIVEMAP_UV `+n.emissiveMapUv:``,n.bumpMapUv?`#define BUMPMAP_UV `+n.bumpMapUv:``,n.normalMapUv?`#define NORMALMAP_UV `+n.normalMapUv:``,n.displacementMapUv?`#define DISPLACEMENTMAP_UV `+n.displacementMapUv:``,n.metalnessMapUv?`#define METALNESSMAP_UV `+n.metalnessMapUv:``,n.roughnessMapUv?`#define ROUGHNESSMAP_UV `+n.roughnessMapUv:``,n.anisotropyMapUv?`#define ANISOTROPYMAP_UV `+n.anisotropyMapUv:``,n.clearcoatMapUv?`#define CLEARCOATMAP_UV `+n.clearcoatMapUv:``,n.clearcoatNormalMapUv?`#define CLEARCOAT_NORMALMAP_UV `+n.clearcoatNormalMapUv:``,n.clearcoatRoughnessMapUv?`#define CLEARCOAT_ROUGHNESSMAP_UV `+n.clearcoatRoughnessMapUv:``,n.diffuseRoughnessMapUv?`#define DIFFUSE_ROUGHNESSMAP_UV `+n.diffuseRoughnessMapUv:``,n.iridescenceMapUv?`#define IRIDESCENCEMAP_UV `+n.iridescenceMapUv:``,n.iridescenceThicknessMapUv?`#define IRIDESCENCE_THICKNESSMAP_UV `+n.iridescenceThicknessMapUv:``,n.sheenColorMapUv?`#define SHEEN_COLORMAP_UV `+n.sheenColorMapUv:``,n.sheenRoughnessMapUv?`#define SHEEN_ROUGHNESSMAP_UV `+n.sheenRoughnessMapUv:``,n.specularMapUv?`#define SPECULARMAP_UV `+n.specularMapUv:``,n.specularColorMapUv?`#define SPECULAR_COLORMAP_UV `+n.specularColorMapUv:``,n.specularIntensityMapUv?`#define SPECULAR_INTENSITYMAP_UV `+n.specularIntensityMapUv:``,n.transmissionMapUv?`#define TRANSMISSIONMAP_UV `+n.transmissionMapUv:``,n.thicknessMapUv?`#define THICKNESSMAP_UV `+n.thicknessMapUv:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexNormals?`#define HAS_NORMAL`:``,n.vertexColors?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.flatShading?`#define FLAT_SHADED`:``,n.skinning?`#define USE_SKINNING`:``,n.morphTargets?`#define USE_MORPHTARGETS`:``,n.morphNormals&&n.flatShading===!1?`#define USE_MORPHNORMALS`:``,n.morphColors?`#define USE_MORPHCOLORS`:``,n.morphTargetsCount>0?`#define MORPHTARGETS_TEXTURE_STRIDE `+n.morphTextureStride:``,n.morphTargetsCount>0?`#define MORPHTARGETS_COUNT `+n.morphTargetsCount:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.sizeAttenuation?`#define USE_SIZEATTENUATION`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 modelMatrix;`,`uniform mat4 modelViewMatrix;`,`uniform mat4 projectionMatrix;`,`uniform mat4 viewMatrix;`,`uniform mat3 normalMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,`#ifdef USE_INSTANCING`,`	attribute mat4 instanceMatrix;`,`#endif`,`#ifdef USE_INSTANCING_COLOR`,`	attribute vec3 instanceColor;`,`#endif`,`#ifdef USE_INSTANCING_MORPH`,`	uniform sampler2D morphTexture;`,`#endif`,`attribute vec3 position;`,`attribute vec3 normal;`,`attribute vec2 uv;`,`#ifdef USE_UV1`,`	attribute vec2 uv1;`,`#endif`,`#ifdef USE_UV2`,`	attribute vec2 uv2;`,`#endif`,`#ifdef USE_UV3`,`	attribute vec2 uv3;`,`#endif`,`#ifdef USE_TANGENT`,`	attribute vec4 tangent;`,`#endif`,`#if defined( USE_COLOR_ALPHA )`,`	attribute vec4 color;`,`#elif defined( USE_COLOR )`,`	attribute vec3 color;`,`#endif`,`#ifdef USE_SKINNING`,`	attribute vec4 skinIndex;`,`	attribute vec4 skinWeight;`,`#endif`,`
`].filter(Du).join(`
`),g=[Iu(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.alphaToCoverage?`#define ALPHA_TO_COVERAGE`:``,n.map?`#define USE_MAP`:``,n.matcap?`#define USE_MATCAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+l:``,n.envMap?`#define `+u:``,n.envMap?`#define `+d:``,n.envMapPMREM?`#define ENVMAP_MAX_LOD `+n.envMapMaxLod+`.0`:``,n.envMapPMREM?`#define ENVMAP_SIZE `+n.envMapSize+`.0`:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.packedNormalMap?`#define USE_PACKED_NORMALMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoat?`#define USE_CLEARCOAT`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughness?`#define USE_DIFFUSE_ROUGHNESS`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.dispersion?`#define USE_DISPERSION`:``,n.retroreflection?`#define USE_RETROREFLECTION`:``,n.iridescence?`#define USE_IRIDESCENCE`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaTest?`#define USE_ALPHATEST`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.sheen?`#define USE_SHEEN`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors||n.instancingColor?`#define USE_COLOR`:``,n.vertexAlphas||n.batchingColor?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.gradientMap?`#define USE_GRADIENTMAP`:``,n.flatShading?`#define FLAT_SHADED`:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.premultipliedAlpha?`#define PREMULTIPLIED_ALPHA`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.decodeVideoTexture?`#define DECODE_VIDEO_TEXTURE`:``,n.decodeVideoTextureEmissive?`#define DECODE_VIDEO_TEXTURE_EMISSIVE`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 viewMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,n.toneMapping===0?``:`#define TONE_MAPPING`,n.toneMapping===0?``:xc.tonemapping_pars_fragment,n.toneMapping===0?``:xu(`toneMapping`,n.toneMapping),n.dithering?`#define DITHERING`:``,n.opaque?`#define OPAQUE`:``,xc.colorspace_pars_fragment,yu(`linearToOutputTexel`,n.outputColorSpace),Cu(),n.useDepthPacking?`#define DEPTH_PACKING `+n.depthPacking:``,`
`].filter(Du).join(`
`)),o=ju(o),o=Ou(o,n),o=ku(o,n),s=ju(s),s=Ou(s,n),s=ku(s,n),o=Pu(o),s=Pu(s),n.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,h=[f,`#define attribute in`,`#define varying out`,`#define texture2D texture`].join(`
`)+`
`+h,g=[`#define varying in`,n.glslVersion===`300 es`?``:`layout(location = 0) out highp vec4 pc_fragColor;`,n.glslVersion===`300 es`?``:`#define gl_FragColor pc_fragColor`,`#define gl_FragDepthEXT gl_FragDepth`,`#define texture2D texture`,`#define textureCube texture`,`#define texture2DProj textureProj`,`#define texture2DLodEXT textureLod`,`#define texture2DProjLodEXT textureProjLod`,`#define textureCubeLodEXT textureLod`,`#define texture2DGradEXT textureGrad`,`#define texture2DProjGradEXT textureProjGrad`,`#define textureCubeGradEXT textureGrad`].join(`
`)+`
`+g);let v=_+h+o,y=_+g+s,b=fu(i,i.VERTEX_SHADER,v),x=fu(i,i.FRAGMENT_SHADER,y);i.attachShader(m,b),i.attachShader(m,x),n.index0AttributeName===void 0?n.hasPositionAttribute===!0&&i.bindAttribLocation(m,0,`position`):i.bindAttribLocation(m,0,n.index0AttributeName),i.linkProgram(m);function S(t){if(e.debug.checkShaderErrors){let n=i.getProgramInfoLog(m)||``,r=i.getShaderInfoLog(b)||``,a=i.getShaderInfoLog(x)||``,o=n.trim(),s=r.trim(),c=a.trim(),l=!0,u=!0;if(i.getProgramParameter(m,i.LINK_STATUS)===!1){if(l=!1,typeof e.debug.onShaderError==`function`)e.debug.onShaderError(i,m,b,x);else{let e=vu(i,b,`vertex`),n=vu(i,x,`fragment`);z(`WebGLProgram: Shader Error `+i.getError()+` - VALIDATE_STATUS `+i.getProgramParameter(m,i.VALIDATE_STATUS)+`

Material Name: `+t.name+`
Material Type: `+t.type+`

Program Info Log: `+o+`
`+e+`
`+n)}}else o===``?(s===``||c===``)&&(u=!1):R(`WebGLProgram: Program Info Log:`,o);u&&(t.diagnostics={runnable:l,programLog:o,vertexShader:{log:s,prefix:h},fragmentShader:{log:c,prefix:g}})}i.deleteShader(b),i.deleteShader(x),C=new du(i,m),w=Eu(i,m)}let C;this.getUniforms=function(){return C===void 0&&S(this),C};let w;this.getAttributes=function(){return w===void 0&&S(this),w};let T=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=i.getProgramParameter(m,pu)),T},this.destroy=function(){r.releaseStatesOfProgram(this),i.deleteProgram(m),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=mu++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=b,this.fragmentShader=x,this}var Wu=0,Gu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let e of t)e.usedTimes--,e.usedTimes===0&&this.shaderCache.delete(e.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Ku(e),t.set(e,n)),n}},Ku=class{constructor(e){this.id=Wu++,this.code=e,this.usedTimes=0}};function qu(e){return e===1030||e===37490||e===36285}function Ju(e,t,n,r,i,a){let o=new sr,s=new Gu,c=new Set,l=[],u=new Map,d=r.logarithmicDepthBuffer,f={MeshDepthMaterial:`depth`,MeshDistanceMaterial:`distance`,MeshNormalMaterial:`normal`,MeshBasicMaterial:`basic`,MeshLambertMaterial:`lambert`,MeshPhongMaterial:`phong`,MeshToonMaterial:`toon`,MeshStandardMaterial:`physical`,MeshPhysicalMaterial:`physical`,MeshMatcapMaterial:`matcap`,LineBasicMaterial:`basic`,LineDashedMaterial:`dashed`,PointsMaterial:`points`,ShadowMaterial:`shadow`,SpriteMaterial:`sprite`};function p(e){return c.add(e),e===0?`uv`:`uv${e}`}function m(i,o,l,u,m,h){let g=u.fog,_=m.geometry,v=i.isMeshStandardMaterial||i.isMeshLambertMaterial||i.isMeshPhongMaterial?u.environment:null,y=i.isMeshStandardMaterial||i.isMeshLambertMaterial&&!i.envMap||i.isMeshPhongMaterial&&!i.envMap,b=t.get(i.envMap||v,y),x=f[i.type],S=r.precision;i.precision!==null&&(S=r.getMaxPrecision(i.precision),S!==i.precision&&R(`WebGLProgram.getParameters:`,i.precision,`not supported, using`,S,`instead.`));let C=_.morphAttributes.position||_.morphAttributes.normal||_.morphAttributes.color,w=C===void 0?0:C.length,T=0;_.morphAttributes.position!==void 0&&(T=1),_.morphAttributes.normal!==void 0&&(T=2),_.morphAttributes.color!==void 0&&(T=3);let E,D,O,k;if(x){let e=Sc[x];E=e.vertexShader,D=e.fragmentShader}else{E=i.vertexShader,D=i.fragmentShader;let e=s.getVertexShaderStage(i),t=s.getFragmentShaderStage(i);s.update(i,e,t),O=e.id,k=t.id}let A=e.getRenderTarget(),j=e.state.buffers.depth.getReversed(),M=m.isInstancedMesh===!0,N=m.isBatchedMesh===!0,ee=!!i.map,te=!!i.matcap,ne=!!b,re=ne&&b.isPMREMTexture===!0,ie=!!i.aoMap,ae=!!i.lightMap,oe=!!i.bumpMap&&i.wireframe===!1,se=!!i.normalMap,ce=!!i.displacementMap,le=!!i.emissiveMap,ue=!!i.metalnessMap,de=!!i.roughnessMap,fe=i.anisotropy>0,pe=i.clearcoat>0,me=i.diffuseRoughness>0,he=i.dispersion>0,ge=i.retroreflectivity>0,_e=i.iridescence>0,ve=i.sheen>0,ye=i.transmission>0,be=fe&&!!i.anisotropyMap,xe=pe&&!!i.clearcoatMap,Se=pe&&!!i.clearcoatNormalMap,Ce=pe&&!!i.clearcoatRoughnessMap,we=me&&!!i.diffuseRoughnessMap,Te=_e&&!!i.iridescenceMap,Ee=_e&&!!i.iridescenceThicknessMap,De=ve&&!!i.sheenColorMap,P=ve&&!!i.sheenRoughnessMap,Oe=!!i.specularMap,ke=!!i.specularColorMap,Ae=!!i.specularIntensityMap,je=ye&&!!i.transmissionMap,Me=ye&&!!i.thicknessMap,Ne=!!i.gradientMap,Pe=!!i.alphaMap,Fe=i.alphaTest>0,F=!!i.alphaHash,Ie=!!i.extensions,I=0;i.toneMapped&&(A===null||A.isXRRenderTarget===!0)&&(I=e.toneMapping);let L=re?b.isCompressedCubeTexture?b.image[0].mipmaps:b.mipmaps:null,Le={shaderID:x,shaderType:i.type,shaderName:i.name,vertexShader:E,fragmentShader:D,defines:i.defines,customVertexShaderID:O,customFragmentShaderID:k,isRawShaderMaterial:i.isRawShaderMaterial===!0,glslVersion:i.glslVersion,precision:S,batching:N,batchingColor:N&&m._colorsTexture!==null,instancing:M,instancingColor:M&&m.instanceColor!==null,instancingMorph:M&&m.morphTexture!==null,outputColorSpace:A===null?e.outputColorSpace:A.isXRRenderTarget===!0?A.texture.colorSpace:Fn.workingColorSpace,alphaToCoverage:!!i.alphaToCoverage,map:ee,matcap:te,envMap:ne,envMapMode:ne&&b.mapping,envMapPMREM:re,envMapMaxLod:re?L.length-1:null,envMapSize:re?L[0].width:null,aoMap:ie,lightMap:ae,bumpMap:oe,normalMap:se,displacementMap:ce,emissiveMap:le,normalMapObjectSpace:se&&i.normalMapType===1,normalMapTangentSpace:se&&i.normalMapType===0,packedNormalMap:se&&i.normalMapType===0&&qu(i.normalMap.format),metalnessMap:ue,roughnessMap:de,anisotropy:fe,anisotropyMap:be,clearcoat:pe,clearcoatMap:xe,clearcoatNormalMap:Se,clearcoatRoughnessMap:Ce,diffuseRoughness:me,diffuseRoughnessMap:we,dispersion:he,retroreflection:ge,iridescence:_e,iridescenceMap:Te,iridescenceThicknessMap:Ee,sheen:ve,sheenColorMap:De,sheenRoughnessMap:P,specularMap:Oe,specularColorMap:ke,specularIntensityMap:Ae,transmission:ye,transmissionMap:je,thicknessMap:Me,gradientMap:Ne,opaque:i.transparent===!1&&i.blending===1&&i.alphaToCoverage===!1,alphaMap:Pe,alphaTest:Fe,alphaHash:F,combine:i.combine,mapUv:ee&&p(i.map.channel),aoMapUv:ie&&p(i.aoMap.channel),lightMapUv:ae&&p(i.lightMap.channel),bumpMapUv:oe&&p(i.bumpMap.channel),normalMapUv:se&&p(i.normalMap.channel),displacementMapUv:ce&&p(i.displacementMap.channel),emissiveMapUv:le&&p(i.emissiveMap.channel),metalnessMapUv:ue&&p(i.metalnessMap.channel),roughnessMapUv:de&&p(i.roughnessMap.channel),anisotropyMapUv:be&&p(i.anisotropyMap.channel),clearcoatMapUv:xe&&p(i.clearcoatMap.channel),clearcoatNormalMapUv:Se&&p(i.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Ce&&p(i.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:we&&p(i.diffuseRoughnessMap.channel),iridescenceMapUv:Te&&p(i.iridescenceMap.channel),iridescenceThicknessMapUv:Ee&&p(i.iridescenceThicknessMap.channel),sheenColorMapUv:De&&p(i.sheenColorMap.channel),sheenRoughnessMapUv:P&&p(i.sheenRoughnessMap.channel),specularMapUv:Oe&&p(i.specularMap.channel),specularColorMapUv:ke&&p(i.specularColorMap.channel),specularIntensityMapUv:Ae&&p(i.specularIntensityMap.channel),transmissionMapUv:je&&p(i.transmissionMap.channel),thicknessMapUv:Me&&p(i.thicknessMap.channel),alphaMapUv:Pe&&p(i.alphaMap.channel),vertexTangents:!!_.attributes.tangent&&(se||fe),vertexNormals:!!_.attributes.normal,vertexColors:i.vertexColors,vertexAlphas:i.vertexColors===!0&&!!_.attributes.color&&_.attributes.color.itemSize===4,pointsUvs:m.isPoints===!0&&!!_.attributes.uv&&(ee||Pe),fog:!!g,useFog:i.fog===!0,fogExp2:!!g&&g.isFogExp2,flatShading:i.wireframe===!1&&(i.flatShading===!0||_.attributes.normal===void 0&&se===!1&&(i.isMeshLambertMaterial||i.isMeshPhongMaterial||i.isMeshStandardMaterial||i.isMeshPhysicalMaterial)),sizeAttenuation:i.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:j,skinning:m.isSkinnedMesh===!0,hasPositionAttribute:_.attributes.position!==void 0,morphTargets:_.morphAttributes.position!==void 0,morphNormals:_.morphAttributes.normal!==void 0,morphColors:_.morphAttributes.color!==void 0,morphTargetsCount:w,morphTextureStride:T,numSunLights:o.sun.length,numDirLights:o.directional.length,numPointLights:o.point.length,numSpotLights:o.spot.length,numSpotLightMaps:o.spotLightMap.length,numRectAreaLights:o.rectArea.length,numHemiLights:o.hemi.length,numSunLightShadows:o.sunShadowMap.length,numDirLightShadows:o.directionalShadowMap.length,numPointLightShadows:o.pointShadowMap.length,numSpotLightShadows:o.spotShadowMap.length,numSpotLightShadowsWithMaps:o.numSpotLightShadowsWithMaps,numLightProbes:o.numLightProbes,numLightProbeGrids:h.filter(e=>e.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:i.dithering,shadowMapEnabled:e.shadowMap.enabled&&l.length>0,shadowMapType:e.shadowMap.type,toneMapping:I,decodeVideoTexture:ee&&i.map.isVideoTexture===!0&&Fn.getTransfer(i.map.colorSpace)===`srgb`,decodeVideoTextureEmissive:le&&i.emissiveMap.isVideoTexture===!0&&Fn.getTransfer(i.emissiveMap.colorSpace)===`srgb`,premultipliedAlpha:i.premultipliedAlpha,doubleSided:i.side===2,flipSided:i.side===1,useDepthPacking:i.depthPacking>=0,depthPacking:i.depthPacking||0,index0AttributeName:i.index0AttributeName,extensionClipCullDistance:Ie&&i.extensions.clipCullDistance===!0&&n.has(`WEBGL_clip_cull_distance`),extensionMultiDraw:(Ie&&i.extensions.multiDraw===!0||N)&&n.has(`WEBGL_multi_draw`),rendererExtensionParallelShaderCompile:n.has(`KHR_parallel_shader_compile`),customProgramCacheKey:i.customProgramCacheKey()};return Le.vertexUv1s=c.has(1),Le.vertexUv2s=c.has(2),Le.vertexUv3s=c.has(3),c.clear(),Le}function h(t){let n=[];if(t.shaderID?n.push(t.shaderID):(n.push(t.customVertexShaderID),n.push(t.customFragmentShaderID)),t.defines!==void 0)for(let e in t.defines)n.push(e),n.push(t.defines[e]);return t.isRawShaderMaterial===!1&&(g(n,t),_(n,t),n.push(e.outputColorSpace)),n.push(t.customProgramCacheKey),n.join()}function g(e,t){e.push(t.precision),e.push(t.outputColorSpace),e.push(t.envMapMode),e.push(t.envMapPMREM),e.push(t.envMapMaxLod),e.push(t.envMapSize),e.push(t.mapUv),e.push(t.alphaMapUv),e.push(t.lightMapUv),e.push(t.aoMapUv),e.push(t.bumpMapUv),e.push(t.normalMapUv),e.push(t.displacementMapUv),e.push(t.emissiveMapUv),e.push(t.metalnessMapUv),e.push(t.roughnessMapUv),e.push(t.anisotropyMapUv),e.push(t.clearcoatMapUv),e.push(t.clearcoatNormalMapUv),e.push(t.clearcoatRoughnessMapUv),e.push(t.diffuseRoughnessMapUv),e.push(t.iridescenceMapUv),e.push(t.iridescenceThicknessMapUv),e.push(t.sheenColorMapUv),e.push(t.sheenRoughnessMapUv),e.push(t.specularMapUv),e.push(t.specularColorMapUv),e.push(t.specularIntensityMapUv),e.push(t.transmissionMapUv),e.push(t.thicknessMapUv),e.push(t.combine),e.push(t.fogExp2),e.push(t.sizeAttenuation),e.push(t.morphTargetsCount),e.push(t.numSunLights),e.push(t.numDirLights),e.push(t.numPointLights),e.push(t.numSpotLights),e.push(t.numSpotLightMaps),e.push(t.numHemiLights),e.push(t.numRectAreaLights),e.push(t.numSunLightShadows),e.push(t.numDirLightShadows),e.push(t.numPointLightShadows),e.push(t.numSpotLightShadows),e.push(t.numSpotLightShadowsWithMaps),e.push(t.numLightProbes),e.push(t.numLightProbeGrids),e.push(t.shadowMapType),e.push(t.toneMapping),e.push(t.numClippingPlanes),e.push(t.numClipIntersection),e.push(t.depthPacking)}function _(e,t){o.disableAll(),t.instancing&&o.enable(0),t.instancingColor&&o.enable(1),t.instancingMorph&&o.enable(2),t.matcap&&o.enable(3),t.envMap&&o.enable(4),t.normalMapObjectSpace&&o.enable(5),t.normalMapTangentSpace&&o.enable(6),t.clearcoat&&o.enable(7),t.iridescence&&o.enable(8),t.alphaTest&&o.enable(9),t.vertexColors&&o.enable(10),t.vertexAlphas&&o.enable(11),t.vertexUv1s&&o.enable(12),t.vertexUv2s&&o.enable(13),t.vertexUv3s&&o.enable(14),t.vertexTangents&&o.enable(15),t.anisotropy&&o.enable(16),t.alphaHash&&o.enable(17),t.batching&&o.enable(18),t.dispersion&&o.enable(19),t.retroreflection&&o.enable(24),t.diffuseRoughness&&o.enable(25),t.batchingColor&&o.enable(20),t.gradientMap&&o.enable(21),t.packedNormalMap&&o.enable(22),t.vertexNormals&&o.enable(23),e.push(o.mask),o.disableAll(),t.fog&&o.enable(0),t.useFog&&o.enable(1),t.flatShading&&o.enable(2),t.logarithmicDepthBuffer&&o.enable(3),t.reversedDepthBuffer&&o.enable(4),t.skinning&&o.enable(5),t.morphTargets&&o.enable(6),t.morphNormals&&o.enable(7),t.morphColors&&o.enable(8),t.premultipliedAlpha&&o.enable(9),t.shadowMapEnabled&&o.enable(10),t.doubleSided&&o.enable(11),t.flipSided&&o.enable(12),t.useDepthPacking&&o.enable(13),t.dithering&&o.enable(14),t.transmission&&o.enable(15),t.sheen&&o.enable(16),t.opaque&&o.enable(17),t.pointsUvs&&o.enable(18),t.decodeVideoTexture&&o.enable(19),t.decodeVideoTextureEmissive&&o.enable(20),t.alphaToCoverage&&o.enable(21),t.numLightProbeGrids>0&&o.enable(22),t.hasPositionAttribute&&o.enable(23),e.push(o.mask)}function v(e){let t=f[e.type],n;if(t){let e=Sc[t];n=zo.clone(e.uniforms)}else n=e.uniforms;return n}function y(t,n){let r=u.get(n);return r===void 0?(r=new Uu(e,n,t,i),l.push(r),u.set(n,r)):++r.usedTimes,r}function b(e){if(--e.usedTimes===0){let t=l.indexOf(e);l[t]=l[l.length-1],l.pop(),u.delete(e.cacheKey),e.destroy()}}function x(e){s.remove(e)}function S(){s.dispose()}return{getParameters:m,getProgramCacheKey:h,getUniforms:v,acquireProgram:y,releaseProgram:b,releaseShaderCache:x,programs:l,dispose:S}}function Yu(){let e=new WeakMap;function t(t){return e.has(t)}function n(t){let n=e.get(t);return n===void 0&&(n={},e.set(t,n)),n}function r(t){e.delete(t)}function i(t,n,r){e.get(t)[n]=r}function a(){e=new WeakMap}return{has:t,get:n,remove:r,update:i,dispose:a}}function Xu(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.material.id===t.material.id?e.materialVariant===t.materialVariant?e.z===t.z?e.id-t.id:e.z-t.z:e.materialVariant-t.materialVariant:e.material.id-t.material.id:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function Zu(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.z===t.z?e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function Qu(){let e=[],t=0,n=[],r=[],i=[];function a(){t=0,n.length=0,r.length=0,i.length=0}function o(e){let t=0;return e.isInstancedMesh&&(t+=2),e.isSkinnedMesh&&(t+=1),t}function s(n,r,i,a,s,c){let l=e[t];return l===void 0?(l={id:n.id,object:n,geometry:r,material:i,materialVariant:o(n),groupOrder:a,renderOrder:n.renderOrder,z:s,group:c},e[t]=l):(l.id=n.id,l.object=n,l.geometry=r,l.material=i,l.materialVariant=o(n),l.groupOrder=a,l.renderOrder=n.renderOrder,l.z=s,l.group=c),t++,l}function c(e,t,a,o,c,l,u){u.reversedDepth===!0&&(c=-c);let d=s(e,t,a,o,c,l);a.transmission>0?r.push(d):a.transparent===!0?i.push(d):n.push(d)}function l(e,t,a,o,c,l){let u=s(e,t,a,o,c,l);a.transmission>0?r.unshift(u):a.transparent===!0?i.unshift(u):n.unshift(u)}function u(e,t){n.length>1&&n.sort(e||Xu),r.length>1&&r.sort(t||Zu),i.length>1&&i.sort(t||Zu)}function d(){for(let n=t,r=e.length;n<r;n++){let t=e[n];if(t.id===null)break;t.id=null,t.object=null,t.geometry=null,t.material=null,t.group=null}}return{opaque:n,transmissive:r,transparent:i,init:a,push:c,unshift:l,finish:d,sort:u}}function $u(){let e=new WeakMap;function t(t,n){let r=e.get(t),i;return r===void 0?(i=new Qu,e.set(t,[i])):n>=r.length?(i=new Qu,r.push(i)):i=r[n],i}function n(){e=new WeakMap}return{get:t,dispose:n}}function ed(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:n={direction:new V,color:new W};break;case`SpotLight`:n={position:new V,direction:new V,color:new W,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case`PointLight`:n={position:new V,color:new W,distance:0,decay:0};break;case`HemisphereLight`:n={direction:new V,skyColor:new W,groundColor:new W};break;case`RectAreaLight`:n={color:new W,position:new V,halfWidth:new V,halfHeight:new V}}return e[t.id]=n,n}}}function td(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:case`SpotLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new B};break;case`PointLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new B,shadowCameraNear:1,shadowCameraFar:1e3}}return e[t.id]=n,n}}}var nd=0;function rd(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+ +!!t.map-!!e.map}function id(e){let t=new ed,n=td(),r={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let e=0;e<9;e++)r.probe.push(new V);let i=new V,a=new U,o=new U;function s(i){let a=0,o=0,s=0;for(let e=0;e<9;e++)r.probe[e].set(0,0,0);let c=0,l=0,u=0,d=0,f=0,p=0,m=0,h=0,g=0,_=0,v=0,y=0,b=0,x=0;i.sort(rd);for(let e=0,S=i.length;e<S;e++){let S=i[e],C=S.color,w=S.intensity,T=S.distance,E=null;if(S.shadow&&S.shadow.map&&(E=S.shadow.map.texture.format===1030?S.shadow.map.texture:S.shadow.map.depthTexture||S.shadow.map.texture),S.isAmbientLight)a+=C.r*w,o+=C.g*w,s+=C.b*w;else if(S.isLightProbe){for(let e=0;e<9;e++)r.probe[e].addScaledVector(S.sh.coefficients[e],w);x++}else if(S.isSunLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize.copy(e.mapSize).multiply(e.getFrameExtents()),r.sunShadow[l]=t,r.sunShadowMap[l]=E;let i=e.getViewportCount();for(let t=0;t<i;t++)r.sunShadowMatrix[u+t]=e.getMatrix(t),r.sunShadowCascade[u+t]=e._cascadeData[t];u+=i,l++}r.sun[c]=e,c++}else if(S.isDirectionalLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,r.directionalShadow[d]=t,r.directionalShadowMap[d]=E,r.directionalShadowMatrix[d]=S.shadow.matrix,g++}r.directional[d]=e,d++}else if(S.isSpotLight){let e=t.get(S);e.position.setFromMatrixPosition(S.matrixWorld),e.color.copy(C).multiplyScalar(w),e.distance=T,e.coneCos=Math.cos(S.angle),e.penumbraCos=Math.cos(S.angle*(1-S.penumbra)),e.decay=S.decay,r.spot[p]=e;let i=S.shadow;if(S.map&&(r.spotLightMap[y]=S.map,y++,i.updateMatrices(S),S.castShadow&&b++),r.spotLightMatrix[p]=i.matrix,S.castShadow){let e=n.get(S);e.shadowIntensity=i.intensity,e.shadowBias=i.bias,e.shadowNormalBias=i.normalBias,e.shadowRadius=i.radius,e.shadowMapSize=i.mapSize,r.spotShadow[p]=e,r.spotShadowMap[p]=E,v++}p++}else if(S.isRectAreaLight){let e=t.get(S);e.color.copy(C).multiplyScalar(w),e.halfWidth.set(S.width*.5,0,0),e.halfHeight.set(0,S.height*.5,0),r.rectArea[m]=e,m++}else if(S.isPointLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),e.distance=S.distance,e.decay=S.decay,S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,t.shadowCameraNear=e.camera.near,t.shadowCameraFar=e.camera.far,r.pointShadow[f]=t,r.pointShadowMap[f]=E,r.pointShadowMatrix[f]=S.shadow.matrix,_++}r.point[f]=e,f++}else if(S.isHemisphereLight){let e=t.get(S);e.skyColor.copy(S.color).multiplyScalar(w),e.groundColor.copy(S.groundColor).multiplyScalar(w),r.hemi[h]=e,h++}}m>0&&(e.has(`OES_texture_float_linear`)===!0?(r.rectAreaLTC1=q.LTC_FLOAT_1,r.rectAreaLTC2=q.LTC_FLOAT_2):(r.rectAreaLTC1=q.LTC_HALF_1,r.rectAreaLTC2=q.LTC_HALF_2)),r.ambient[0]=a,r.ambient[1]=o,r.ambient[2]=s;let S=r.hash;(S.sunLength!==c||S.directionalLength!==d||S.pointLength!==f||S.spotLength!==p||S.rectAreaLength!==m||S.hemiLength!==h||S.numSunShadows!==l||S.numDirectionalShadows!==g||S.numPointShadows!==_||S.numSpotShadows!==v||S.numSpotMaps!==y||S.numLightProbes!==x)&&(r.sun.length=c,r.directional.length=d,r.spot.length=p,r.rectArea.length=m,r.point.length=f,r.hemi.length=h,r.sunShadow.length=l,r.sunShadowMap.length=l,r.sunShadowMatrix.length=u,r.sunShadowCascade.length=u,r.directionalShadow.length=g,r.directionalShadowMap.length=g,r.directionalShadowMatrix.length=g,r.pointShadow.length=_,r.pointShadowMap.length=_,r.pointShadowMatrix.length=_,r.spotShadow.length=v,r.spotShadowMap.length=v,r.spotLightMatrix.length=v+y-b,r.spotLightMap.length=y,r.numSpotLightShadowsWithMaps=b,r.numLightProbes=x,S.sunLength=c,S.directionalLength=d,S.pointLength=f,S.spotLength=p,S.rectAreaLength=m,S.hemiLength=h,S.numSunShadows=l,S.numDirectionalShadows=g,S.numPointShadows=_,S.numSpotShadows=v,S.numSpotMaps=y,S.numLightProbes=x,r.version=nd++)}function c(e,t){let n=0,s=0,c=0,l=0,u=0,d=0,f=t.matrixWorldInverse;for(let t=0,p=e.length;t<p;t++){let p=e[t];if(p.isSunLight){let e=r.sun[n];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),n++}else if(p.isDirectionalLight){let e=r.directional[s];e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),s++}else if(p.isSpotLight){let e=r.spot[l];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),l++}else if(p.isRectAreaLight){let e=r.rectArea[u];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),o.identity(),a.copy(p.matrixWorld),a.premultiply(f),o.extractRotation(a),e.halfWidth.set(p.width*.5,0,0),e.halfHeight.set(0,p.height*.5,0),e.halfWidth.applyMatrix4(o),e.halfHeight.applyMatrix4(o),u++}else if(p.isPointLight){let e=r.point[c];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),c++}else if(p.isHemisphereLight){let e=r.hemi[d];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),d++}}}return{setup:s,setupView:c,state:r}}function ad(e){let t=new id(e),n=[],r=[],i=[];function a(e){u.camera=e,n.length=0,r.length=0,i.length=0}function o(e){e.isLightProbeGrid?i.push(e):n.push(e)}function s(e){r.push(e)}function c(){t.setup(n),i.sort((e,t)=>e.priority-t.priority||e.id-t.id)}function l(e){t.setupView(n,e)}let u={lightsArray:n,shadowsArray:r,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:a,state:u,setupLights:c,setupLightsView:l,pushLight:o,pushShadow:s}}function od(e){let t=new WeakMap;function n(n,r=0){let i=t.get(n),a;return i===void 0?(a=new ad(e),t.set(n,[a])):r>=i.length?(a=new ad(e),i.push(a)):a=i[r],a}function r(){t=new WeakMap}return{get:n,dispose:r}}var sd=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,cd=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,ld=[new V(1,0,0),new V(-1,0,0),new V(0,1,0),new V(0,-1,0),new V(0,0,1),new V(0,0,-1)],ud=[new V(0,-1,0),new V(0,-1,0),new V(0,0,1),new V(0,0,-1),new V(0,-1,0),new V(0,-1,0)],dd=new U,fd=new V,pd=new V;function md(e,t,n){let r=new Ga,i=new B,a=new B,o=new Kn,s=new qo,c=new Jo,l={},u=n.maxTextureSize,d={0:1,1:0,2:2},f=new Ho({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new B},radius:{value:4}},vertexShader:sd,fragmentShader:cd}),p=f.clone();p.defines.HORIZONTAL_PASS=1;let m=new Ei;m.setAttribute(`position`,new fi(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let h=new ha(m,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let _=this.type;this.render=function(t,n,s){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||t.length===0)return;this.type===2&&(R(`WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead.`),this.type=1);let c=e.getRenderTarget(),l=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),f=e.state;f.setBlending(0),f.buffers.depth.getReversed()===!0?f.buffers.color.setClear(0,0,0,0):f.buffers.color.setClear(1,1,1,1),f.buffers.depth.setTest(!0),f.setScissorTest(!1);let p=_!==this.type;p&&n.traverse(function(e){e.material&&(Array.isArray(e.material)?e.material.forEach(e=>e.needsUpdate=!0):e.material.needsUpdate=!0)});for(let c=0,l=t.length;c<l;c++){let l=t[c],d=l.shadow;if(d===void 0){R(`WebGLShadowMap:`,l,`has no shadow.`);continue}if(d.autoUpdate===!1&&d.needsUpdate===!1)continue;i.copy(d.mapSize);let m=d.getFrameExtents();i.multiply(m),a.copy(d.mapSize),(i.x>u||i.y>u)&&(i.x>u&&(a.x=Math.floor(u/m.x),i.x=a.x*m.x,d.mapSize.x=a.x),i.y>u&&(a.y=Math.floor(u/m.y),i.y=a.y*m.y,d.mapSize.y=a.y));let h=e.state.buffers.depth.getReversed();if(d.camera._reversedDepth=h,d.map===null||p===!0){if(d.map!==null&&(d.map.depthTexture!==null&&(d.map.depthTexture.dispose(),d.map.depthTexture=null),d.map.dispose()),this.type===3){if(l.isPointLight){R(`WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.`);continue}d.map=new Jn(i.x,i.y,{format:Be,type:Ae,minFilter:xe,magFilter:xe,generateMipmaps:!1}),d.map.texture.name=l.name+`.shadowMap`,d.map.depthTexture=new vo(i.x,i.y,ke),d.map.depthTexture.name=l.name+`.shadowMapDepth`,d.map.depthTexture.format=L,d.map.depthTexture.compareFunction=null,d.map.depthTexture.minFilter=ve,d.map.depthTexture.magFilter=ve}else l.isPointLight?(d.map=new jc(i.x),d.map.depthTexture=new yo(i.x,Oe)):(d.map=new Jn(i.x,i.y),d.map.depthTexture=new vo(i.x,i.y,Oe)),d.map.depthTexture.name=l.name+`.shadowMap`,d.map.depthTexture.format=L,this.type===1?(d.map.depthTexture.compareFunction=h?518:515,d.map.depthTexture.minFilter=xe,d.map.depthTexture.magFilter=xe):(d.map.depthTexture.compareFunction=null,d.map.depthTexture.minFilter=ve,d.map.depthTexture.magFilter=ve);d.camera.updateProjectionMatrix()}d.map.isWebGLCubeRenderTarget!==!0&&(d.map.width!==i.x||d.map.height!==i.y)&&d.map.setSize(i.x,i.y);let g=d.map.isWebGLCubeRenderTarget?6:d.getViewportCount();l.isPointLight!==!0&&d.updateMatrices(l,s);let _=d.camera.layers.mask&0xfffffffe?d.camera.layers:s.layers;for(let t=0;t<g;t++){let i=d.getCamera(t);if(l.isPointLight){let e=d.camera,n=d.matrix,r=l.distance||e.far;r!==e.far&&(e.far=r,e.updateProjectionMatrix()),fd.setFromMatrixPosition(l.matrixWorld),e.position.copy(fd),pd.copy(e.position),pd.add(ld[t]),e.up.copy(ud[t]),e.lookAt(pd),e.updateMatrixWorld(),n.makeTranslation(-fd.x,-fd.y,-fd.z),dd.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),d._frustum.setFromProjectionMatrix(dd,e.coordinateSystem,e.reversedDepth)}if(d.map.isWebGLCubeRenderTarget)e.setRenderTarget(d.map,t),e.clear();else{t===0&&(e.setRenderTarget(d.map),e.clear());let n=d.getViewport(t);o.set(a.x*n.x,a.y*n.y,a.x*n.z,a.y*n.w),f.viewport(o)}r=d.getFrustum(t),b(n,s,i,l,_,this.type)}d.isPointLightShadow!==!0&&this.type===3&&v(d,s),d.needsUpdate=!1}_=this.type,g.needsUpdate=!1,e.setRenderTarget(c,l,d)};function v(n,r){let a=t.update(h);f.defines.VSM_SAMPLES!==n.blurSamples&&(f.defines.VSM_SAMPLES=n.blurSamples,p.defines.VSM_SAMPLES=n.blurSamples,f.needsUpdate=!0,p.needsUpdate=!0),n.mapPass===null?n.mapPass=new Jn(i.x,i.y,{format:Be,type:Ae}):(n.mapPass.width!==n.map.width||n.mapPass.height!==n.map.height)&&n.mapPass.setSize(n.map.width,n.map.height),f.uniforms.shadow_pass.value=n.map.depthTexture,f.uniforms.resolution.value.set(n.map.width,n.map.height),f.uniforms.radius.value=n.radius,e.setRenderTarget(n.mapPass),e.clear(),e.renderBufferDirect(r,null,a,f,h,null),p.uniforms.shadow_pass.value=n.mapPass.texture,p.uniforms.resolution.value.set(n.map.width,n.map.height),p.uniforms.radius.value=n.radius,e.setRenderTarget(n.map),e.clear(),e.renderBufferDirect(r,null,a,p,h,null)}function y(t,n,r,i){let a=null,o=r.isPointLight===!0?t.customDistanceMaterial:t.customDepthMaterial;if(o!==void 0)a=o;else if(a=r.isPointLight===!0?c:s,e.localClippingEnabled&&n.clipShadows===!0&&Array.isArray(n.clippingPlanes)&&n.clippingPlanes.length!==0||n.displacementMap&&n.displacementScale!==0||n.alphaMap&&n.alphaTest>0||n.map&&n.alphaTest>0||n.alphaToCoverage===!0){let e=a.uuid,t=n.uuid,r=l[e];r===void 0&&(r={},l[e]=r);let i=r[t];i===void 0&&(i=a.clone(),r[t]=i,n.addEventListener(`dispose`,x)),a=i}if(a.visible=n.visible,a.wireframe=n.wireframe,i===3?a.side=n.shadowSide===null?n.side:n.shadowSide:a.side=n.shadowSide===null?d[n.side]:n.shadowSide,a.alphaMap=n.alphaMap,a.alphaTest=n.alphaToCoverage===!0?.5:n.alphaTest,a.map=n.map,a.clipShadows=n.clipShadows,a.clippingPlanes=n.clippingPlanes,a.clipIntersection=n.clipIntersection,a.displacementMap=n.displacementMap,a.displacementScale=n.displacementScale,a.displacementBias=n.displacementBias,a.wireframeLinewidth=n.wireframeLinewidth,a.linewidth=n.linewidth,r.isPointLight===!0&&a.isMeshDistanceMaterial===!0){let t=e.properties.get(a);t.light=r}return a}function b(n,i,a,o,s,c){if(n.visible===!1)return;if(n.layers.test(s)&&(n.isMesh||n.isLine||n.isPoints)&&(n.castShadow||n.receiveShadow&&c===3)&&(!n.frustumCulled||n.intersectsFrustum(r))){n.modelViewMatrix.multiplyMatrices(a.matrixWorldInverse,n.matrixWorld);let r=t.update(n),s=n.material;if(Array.isArray(s)){let t=r.groups;for(let l=0,u=t.length;l<u;l++){let u=t[l],d=s[u.materialIndex];if(d&&d.visible){let t=y(n,d,o,c);n.onBeforeShadow(e,n,i,a,r,t,u),e.renderBufferDirect(a,null,r,t,n,u),n.onAfterShadow(e,n,i,a,r,t,u)}}}else if(s.visible){let t=y(n,s,o,c);n.onBeforeShadow(e,n,i,a,r,t,null),e.renderBufferDirect(a,null,r,t,n,null),n.onAfterShadow(e,n,i,a,r,t,null)}}let l=n.children;for(let e=0,t=l.length;e<t;e++)b(l[e],i,a,o,s,c)}function x(e){e.target.removeEventListener(`dispose`,x);for(let t in l){let n=l[t],r=e.target.uuid;r in n&&(n[r].dispose(),delete n[r])}}}function hd(e,t){function n(){let t=!1,n=new Kn,r=null,i=new Kn(0,0,0,0);return{setMask:function(n){r!==n&&!t&&(e.colorMask(n,n,n,n),r=n)},setLocked:function(e){t=e},setClear:function(t,r,a,o,s){s===!0&&(t*=o,r*=o,a*=o),n.set(t,r,a,o),i.equals(n)===!1&&(e.clearColor(t,r,a,o),i.copy(n))},reset:function(){t=!1,r=null,i.set(-1,0,0,0)}}}function r(){let n=!1,r=!1,i=null,a=null,o=null;return{setReversed:function(e){if(r!==e){let n=t.get(`EXT_clip_control`);e?n.clipControlEXT(n.LOWER_LEFT_EXT,n.ZERO_TO_ONE_EXT):n.clipControlEXT(n.LOWER_LEFT_EXT,n.NEGATIVE_ONE_TO_ONE_EXT),r=e;let i=o;o=null,this.setClear(i)}},getReversed:function(){return r},setTest:function(t){t?ue(e.DEPTH_TEST):de(e.DEPTH_TEST)},setMask:function(t){i!==t&&!n&&(e.depthMask(t),i=t)},setFunc:function(t){if(r&&(t=Zt[t]),a!==t){switch(t){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}a=t}},setLocked:function(e){n=e},setClear:function(t){o!==t&&(o=t,r&&(t=1-t),e.clearDepth(t))},reset:function(){n=!1,i=null,a=null,o=null,r=!1}}}function i(){let t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null;return{setTest:function(n){t||(n?ue(e.STENCIL_TEST):de(e.STENCIL_TEST))},setMask:function(r){n!==r&&!t&&(e.stencilMask(r),n=r)},setFunc:function(t,n,o){(r!==t||i!==n||a!==o)&&(e.stencilFunc(t,n,o),r=t,i=n,a=o)},setOp:function(t,n,r){(o!==t||s!==n||c!==r)&&(e.stencilOp(t,n,r),o=t,s=n,c=r)},setLocked:function(e){t=e},setClear:function(t){l!==t&&(e.clearStencil(t),l=t)},reset:function(){t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null}}}let a=new n,o=new r,s=new i,c={},l=new WeakMap,u={},d={},f={},p=new WeakMap,m=[],h=null,g=!1,_=null,v=null,y=null,b=null,x=null,S=null,C=null,w=new W(0,0,0),T=0,E=!1,D=null,O=null,k=null,A=null,j=null,M=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),N=!1,ee=0,te=e.getParameter(e.VERSION);te.indexOf(`WebGL`)===-1?te.indexOf(`OpenGL ES`)!==-1&&(ee=parseFloat(/^OpenGL ES (\d)/.exec(te)[1]),N=ee>=2):(ee=parseFloat(/^WebGL (\d)/.exec(te)[1]),N=ee>=1);let ne=null,re={},ie=e.getParameter(e.SCISSOR_BOX),ae=e.getParameter(e.VIEWPORT),oe=new Kn().fromArray(ie),se=new Kn().fromArray(ae);function ce(t,n,r,i){let a=new Uint8Array(4),o=e.createTexture();e.bindTexture(t,o),e.texParameteri(t,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(t,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let o=0;o<r;o++)t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY?e.texImage3D(n,0,e.RGBA,1,1,i,0,e.RGBA,e.UNSIGNED_BYTE,a):e.texImage2D(n+o,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,a);return o}let le={};le[e.TEXTURE_2D]=ce(e.TEXTURE_2D,e.TEXTURE_2D,1),le[e.TEXTURE_CUBE_MAP]=ce(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),le[e.TEXTURE_2D_ARRAY]=ce(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),le[e.TEXTURE_3D]=ce(e.TEXTURE_3D,e.TEXTURE_3D,1,1),a.setClear(0,0,0,1),o.setClear(1),s.setClear(0),ue(e.DEPTH_TEST),o.setFunc(3),ye(!1),be(1),ue(e.CULL_FACE),_e(0);function ue(t){u[t]!==!0&&(e.enable(t),u[t]=!0)}function de(t){u[t]!==!1&&(e.disable(t),u[t]=!1)}function fe(t,n){return f[t]!==n&&(e.bindFramebuffer(t,n),f[t]=n,t===e.DRAW_FRAMEBUFFER&&(f[e.FRAMEBUFFER]=n),t===e.FRAMEBUFFER&&(f[e.DRAW_FRAMEBUFFER]=n),!0)}function pe(t,n){let r=m,i=!1;if(t){r=p.get(n),r===void 0&&(r=[],p.set(n,r));let a=t.textures;if(r.length!==a.length||r[0]!==e.COLOR_ATTACHMENT0){for(let t=0,n=a.length;t<n;t++)r[t]=e.COLOR_ATTACHMENT0+t;r.length=a.length,i=!0}}else r[0]!==e.BACK&&(r[0]=e.BACK,i=!0);i&&e.drawBuffers(r)}function me(t){return h!==t&&(e.useProgram(t),h=t,!0)}let he={100:e.FUNC_ADD,101:e.FUNC_SUBTRACT,102:e.FUNC_REVERSE_SUBTRACT};he[103]=e.MIN,he[104]=e.MAX;let ge={200:e.ZERO,201:e.ONE,202:e.SRC_COLOR,204:e.SRC_ALPHA,210:e.SRC_ALPHA_SATURATE,208:e.DST_COLOR,206:e.DST_ALPHA,203:e.ONE_MINUS_SRC_COLOR,205:e.ONE_MINUS_SRC_ALPHA,209:e.ONE_MINUS_DST_COLOR,207:e.ONE_MINUS_DST_ALPHA,211:e.CONSTANT_COLOR,212:e.ONE_MINUS_CONSTANT_COLOR,213:e.CONSTANT_ALPHA,214:e.ONE_MINUS_CONSTANT_ALPHA};function _e(t,n,r,i,a,o,s,c,l,u){if(t===0)g===!0&&(de(e.BLEND),g=!1);else if(g===!1&&(ue(e.BLEND),g=!0),t!==5){if(t!==_||u!==E){if((v!==100||x!==100)&&(e.blendEquation(e.FUNC_ADD),v=100,x=100),u)switch(t){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:z(`WebGLState: Invalid blending: `,t)}else switch(t){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case 3:z(`WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true`);break;case 4:z(`WebGLState: MultiplyBlending requires material.premultipliedAlpha = true`);break;default:z(`WebGLState: Invalid blending: `,t)}y=null,b=null,S=null,C=null,w.set(0,0,0),T=0,_=t,E=u}}else a||=n,o||=r,s||=i,(n!==v||a!==x)&&(e.blendEquationSeparate(he[n],he[a]),v=n,x=a),(r!==y||i!==b||o!==S||s!==C)&&(e.blendFuncSeparate(ge[r],ge[i],ge[o],ge[s]),y=r,b=i,S=o,C=s),(c.equals(w)===!1||l!==T)&&(e.blendColor(c.r,c.g,c.b,l),w.copy(c),T=l),_=t,E=!1}function ve(t,n){t.side===2?de(e.CULL_FACE):ue(e.CULL_FACE);let r=t.side===1;n&&(r=!r),ye(r),t.blending===1&&t.transparent===!1?_e(0):_e(t.blending,t.blendEquation,t.blendSrc,t.blendDst,t.blendEquationAlpha,t.blendSrcAlpha,t.blendDstAlpha,t.blendColor,t.blendAlpha,t.premultipliedAlpha),o.setFunc(t.depthFunc),o.setTest(t.depthTest),o.setMask(t.depthWrite),a.setMask(t.colorWrite);let i=t.stencilWrite;s.setTest(i),i&&(s.setMask(t.stencilWriteMask),s.setFunc(t.stencilFunc,t.stencilRef,t.stencilFuncMask),s.setOp(t.stencilFail,t.stencilZFail,t.stencilZPass)),Se(t.polygonOffset,t.polygonOffsetFactor,t.polygonOffsetUnits),t.alphaToCoverage===!0?ue(e.SAMPLE_ALPHA_TO_COVERAGE):de(e.SAMPLE_ALPHA_TO_COVERAGE)}function ye(t){D!==t&&(t?e.frontFace(e.CW):e.frontFace(e.CCW),D=t)}function be(t){t===0?de(e.CULL_FACE):(ue(e.CULL_FACE),t!==O&&(t===1?e.cullFace(e.BACK):t===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))),O=t}function xe(t){t!==k&&(N&&e.lineWidth(t),k=t)}function Se(t,n,r){t?(ue(e.POLYGON_OFFSET_FILL),(A!==n||j!==r)&&(A=n,j=r,o.getReversed()&&(n=-n,r=-r),e.polygonOffset(n,r))):de(e.POLYGON_OFFSET_FILL)}function Ce(t){t?ue(e.SCISSOR_TEST):de(e.SCISSOR_TEST)}function we(t){t===void 0&&(t=e.TEXTURE0+M-1),ne!==t&&(e.activeTexture(t),ne=t)}function Te(t,n,r){r===void 0&&(r=ne===null?e.TEXTURE0+M-1:ne);let i=re[r];i===void 0&&(i={type:void 0,texture:void 0},re[r]=i),(i.type!==t||i.texture!==n)&&(ne!==r&&(e.activeTexture(r),ne=r),e.bindTexture(t,n||le[t]),i.type=t,i.texture=n)}function Ee(){let t=re[ne];t!==void 0&&t.type!==void 0&&(e.bindTexture(t.type,null),t.type=void 0,t.texture=void 0)}function De(){try{e.compressedTexImage2D(...arguments)}catch(e){z(`WebGLState:`,e)}}function P(){try{e.compressedTexImage3D(...arguments)}catch(e){z(`WebGLState:`,e)}}function Oe(){try{e.texSubImage2D(...arguments)}catch(e){z(`WebGLState:`,e)}}function ke(){try{e.texSubImage3D(...arguments)}catch(e){z(`WebGLState:`,e)}}function Ae(){try{e.compressedTexSubImage2D(...arguments)}catch(e){z(`WebGLState:`,e)}}function je(){try{e.compressedTexSubImage3D(...arguments)}catch(e){z(`WebGLState:`,e)}}function Me(){try{e.texStorage2D(...arguments)}catch(e){z(`WebGLState:`,e)}}function Ne(){try{e.texStorage3D(...arguments)}catch(e){z(`WebGLState:`,e)}}function Pe(){try{e.texImage2D(...arguments)}catch(e){z(`WebGLState:`,e)}}function Fe(){try{e.texImage3D(...arguments)}catch(e){z(`WebGLState:`,e)}}function F(t){return d[t]===void 0?e.getParameter(t):d[t]}function Ie(t,n){d[t]!==n&&(e.pixelStorei(t,n),d[t]=n)}function I(t){oe.equals(t)===!1&&(e.scissor(t.x,t.y,t.z,t.w),oe.copy(t))}function L(t){se.equals(t)===!1&&(e.viewport(t.x,t.y,t.z,t.w),se.copy(t))}function Le(t,n){let r=l.get(n);r===void 0&&(r=new WeakMap,l.set(n,r));let i=r.get(t);i===void 0&&(i=e.getUniformBlockIndex(n,t.name),e.uniformBlockBinding(n,i,i),r.set(t,i))}function Re(t,n,r){let i=l.get(n).get(t);c[i]!==r&&(e.bindBufferBase(e.UNIFORM_BUFFER,i,r),c[i]=r)}function ze(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),o.setReversed(!1),e.clearDepth(1),e.stencilMask(0xffffffff),e.stencilFunc(e.ALWAYS,0,0xffffffff),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),u={},d={},ne=null,re={},f={},c={},p=new WeakMap,m=[],h=null,g=!1,_=null,v=null,y=null,b=null,x=null,S=null,C=null,w=new W(0,0,0),T=0,E=!1,D=null,O=null,k=null,A=null,j=null,oe.set(0,0,e.canvas.width,e.canvas.height),se.set(0,0,e.canvas.width,e.canvas.height),a.reset(),o.reset(),s.reset()}return{buffers:{color:a,depth:o,stencil:s},enable:ue,disable:de,bindFramebuffer:fe,drawBuffers:pe,useProgram:me,setBlending:_e,setMaterial:ve,setFlipSided:ye,setCullFace:be,setLineWidth:xe,setPolygonOffset:Se,setScissorTest:Ce,activeTexture:we,bindTexture:Te,unbindTexture:Ee,compressedTexImage2D:De,compressedTexImage3D:P,texImage2D:Pe,texImage3D:Fe,pixelStorei:Ie,getParameter:F,updateUBOMapping:Le,uniformBlockBinding:Re,texStorage2D:Me,texStorage3D:Ne,texSubImage2D:Oe,texSubImage3D:ke,compressedTexSubImage2D:Ae,compressedTexSubImage3D:je,scissor:I,viewport:L,reset:ze}}function gd(e,t,n,r,i,a,o){let s=t.has(`WEBGL_multisampled_render_to_texture`)?t.get(`WEBGL_multisampled_render_to_texture`):null,c=typeof navigator>`u`?!1:/OculusBrowser/g.test(navigator.userAgent),l=new B,u=new WeakMap,d=new Set,f,p=new WeakMap,m=new Set,h=new FinalizationRegistry(e=>m.delete(e)),g=!1;try{g=typeof OffscreenCanvas<`u`&&new OffscreenCanvas(1,1).getContext(`2d`)!==null}catch{}function _(e,t){return g?new OffscreenCanvas(e,t):Wt(`canvas`)}function v(e,t,n){let r=1,i=Ae(e);if((i.width>n||i.height>n)&&(r=n/Math.max(i.width,i.height)),r<1){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap||typeof VideoFrame<`u`&&e instanceof VideoFrame){let n=Math.floor(r*i.width),a=Math.floor(r*i.height);f===void 0&&(f=_(n,a));let o=t?_(n,a):f;return o.width=n,o.height=a,o.getContext(`2d`).drawImage(e,0,0,n,a),R(`WebGLRenderer: Texture has been resized from (`+i.width+`x`+i.height+`) to (`+n+`x`+a+`).`),o}return`data`in e&&R(`WebGLRenderer: Image in DataTexture is too big (`+i.width+`x`+i.height+`).`),e}return e}function y(e){return e.generateMipmaps}function b(t){e.generateMipmap(t)}function x(t){return t.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:t.isWebGL3DRenderTarget?e.TEXTURE_3D:t.isWebGLArrayRenderTarget||t.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function S(n,r,i,a,o,s=!1){if(n!==null){if(e[n]!==void 0)return e[n];R(`WebGLRenderer: Attempt to use non-existing WebGL internal format '`+n+`'`)}let c;a&&(c=t.get(`EXT_texture_norm16`),c||R(`WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension`));let l=r;if(r===e.RED&&(i===e.FLOAT&&(l=e.R32F),i===e.HALF_FLOAT&&(l=e.R16F),i===e.UNSIGNED_BYTE&&(l=e.R8),i===e.UNSIGNED_SHORT&&c&&(l=c.R16_EXT),i===e.SHORT&&c&&(l=c.R16_SNORM_EXT)),r===e.RED_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.R8UI),i===e.UNSIGNED_SHORT&&(l=e.R16UI),i===e.UNSIGNED_INT&&(l=e.R32UI),i===e.BYTE&&(l=e.R8I),i===e.SHORT&&(l=e.R16I),i===e.INT&&(l=e.R32I)),r===e.RG&&(i===e.FLOAT&&(l=e.RG32F),i===e.HALF_FLOAT&&(l=e.RG16F),i===e.UNSIGNED_BYTE&&(l=e.RG8),i===e.UNSIGNED_SHORT&&c&&(l=c.RG16_EXT),i===e.SHORT&&c&&(l=c.RG16_SNORM_EXT)),r===e.RG_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RG8UI),i===e.UNSIGNED_SHORT&&(l=e.RG16UI),i===e.UNSIGNED_INT&&(l=e.RG32UI),i===e.BYTE&&(l=e.RG8I),i===e.SHORT&&(l=e.RG16I),i===e.INT&&(l=e.RG32I)),r===e.RGB_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGB8UI),i===e.UNSIGNED_SHORT&&(l=e.RGB16UI),i===e.UNSIGNED_INT&&(l=e.RGB32UI),i===e.BYTE&&(l=e.RGB8I),i===e.SHORT&&(l=e.RGB16I),i===e.INT&&(l=e.RGB32I)),r===e.RGBA_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGBA8UI),i===e.UNSIGNED_SHORT&&(l=e.RGBA16UI),i===e.UNSIGNED_INT&&(l=e.RGBA32UI),i===e.BYTE&&(l=e.RGBA8I),i===e.SHORT&&(l=e.RGBA16I),i===e.INT&&(l=e.RGBA32I)),r===e.RGB&&(i===e.UNSIGNED_SHORT&&c&&(l=c.RGB16_EXT),i===e.SHORT&&c&&(l=c.RGB16_SNORM_EXT),i===e.UNSIGNED_INT_5_9_9_9_REV&&(l=e.RGB9_E5),i===e.UNSIGNED_INT_10F_11F_11F_REV&&(l=e.R11F_G11F_B10F)),r===e.RGBA){let t=s?It:Fn.getTransfer(o);i===e.FLOAT&&(l=e.RGBA32F),i===e.HALF_FLOAT&&(l=e.RGBA16F),i===e.UNSIGNED_BYTE&&(l=t===`srgb`?e.SRGB8_ALPHA8:e.RGBA8),i===e.UNSIGNED_SHORT&&c&&(l=c.RGBA16_EXT),i===e.SHORT&&c&&(l=c.RGBA16_SNORM_EXT),i===e.UNSIGNED_SHORT_4_4_4_4&&(l=e.RGBA4),i===e.UNSIGNED_SHORT_5_5_5_1&&(l=e.RGB5_A1)}return(l===e.R16F||l===e.R32F||l===e.RG16F||l===e.RG32F||l===e.RGBA16F||l===e.RGBA32F)&&t.get(`EXT_color_buffer_float`),l}function C(t,n){let r;return t?n===null||n===1014||n===1020?r=e.DEPTH24_STENCIL8:n===1015?r=e.DEPTH32F_STENCIL8:n===1012&&(r=e.DEPTH24_STENCIL8,R(`DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.`)):n===null||n===1014||n===1020?r=e.DEPTH_COMPONENT24:n===1015?r=e.DEPTH_COMPONENT32F:n===1012&&(r=e.DEPTH_COMPONENT16),r}function w(e,t){return y(e)===!0||e.isFramebufferTexture&&e.minFilter!==1003&&e.minFilter!==1006?Math.log2(Math.max(t.width,t.height))+1:e.mipmaps.length>0?e.mipmaps.length:e.isCompressedTexture&&Array.isArray(e.image)?t.mipmaps.length:1}function T(e){let t=new WeakRef(e);r.get(e).__ref=t,m.add(t),h.register(e,t,t)}function E(e){let t=r.get(e).__ref;t!==void 0&&(m.delete(t),h.unregister(t))}function D(e){k(e.target)}function O(e){A(e.target)}function k(e){e.removeEventListener(`dispose`,D),E(e),j(e),e.isVideoTexture&&u.delete(e),e.isHTMLTexture&&d.delete(e)}function A(e){e.removeEventListener(`dispose`,O),E(e),N(e)}function j(e){let t=r.get(e);if(t.__webglInit===void 0)return;let n=e.source,i=p.get(n);if(i){let r=i[t.__cacheKey];r.usedTimes--,r.usedTimes===0&&M(e),Object.keys(i).length===0&&p.delete(n)}r.remove(e)}function M(t){let n=r.get(t);e.deleteTexture(n.__webglTexture);let i=t.source,a=p.get(i);delete a[n.__cacheKey],o.memory.textures--}function N(t){let n=r.get(t);n.__depthDisposeCallback&&n.__depthDisposeCallback();let i=t.depthTexture;if(i&&i.renderTarget===t&&k(i),t.isWebGLCubeRenderTarget)for(let t=0;t<6;t++){if(Array.isArray(n.__webglFramebuffer[t]))for(let r=0;r<n.__webglFramebuffer[t].length;r++)e.deleteFramebuffer(n.__webglFramebuffer[t][r]);else e.deleteFramebuffer(n.__webglFramebuffer[t]);n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer[t])}else{if(Array.isArray(n.__webglFramebuffer))for(let t=0;t<n.__webglFramebuffer.length;t++)e.deleteFramebuffer(n.__webglFramebuffer[t]);else e.deleteFramebuffer(n.__webglFramebuffer);if(n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer),n.__webglMultisampledFramebuffer&&e.deleteFramebuffer(n.__webglMultisampledFramebuffer),n.__webglColorRenderbuffer)for(let t=0;t<n.__webglColorRenderbuffer.length;t++)n.__webglColorRenderbuffer[t]&&e.deleteRenderbuffer(n.__webglColorRenderbuffer[t]);n.__webglDepthRenderbuffer&&e.deleteRenderbuffer(n.__webglDepthRenderbuffer)}let a=t.textures;for(let t=0,n=a.length;t<n;t++){let n=r.get(a[t]);n.__webglTexture&&(e.deleteTexture(n.__webglTexture),o.memory.textures--),r.remove(a[t])}r.remove(t)}let ee=0;function te(e){let t=[];return t.push(e.wrapS),t.push(e.wrapT),t.push(e.wrapR||0),t.push(e.magFilter),t.push(e.minFilter),t.push(e.anisotropy),t.push(e.internalFormat),t.push(e.format),t.push(e.type),t.push(e.generateMipmaps),t.push(e.mipmapsAutoUpdate),t.push(e.premultiplyAlpha),t.push(e.flipY),t.push(e.unpackAlignment),t.push(e.colorSpace),t.join()}function ne(t,i){let a=r.get(t);if(t.isVideoTexture&&Oe(t),t.isRenderTargetTexture===!1&&t.isExternalTexture!==!0&&t.version>0&&a.__version!==t.version){let e=t.image;if(e===null)R(`WebGLRenderer: Texture marked for update but no image data found.`);else if(e.complete===!1)R(`WebGLRenderer: Texture marked for update but image is incomplete`);else{de(a,t,i);return}}else t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null);n.bindTexture(e.TEXTURE_2D,a.__webglTexture,e.TEXTURE0+i)}function re(t,i){let a=r.get(t);t.version>0&&a.__version!==t.version?fe(a,t,i):n.bindTexture(e.TEXTURE_CUBE_MAP,a.__webglTexture,e.TEXTURE0+i)}let ie={[he]:e.REPEAT,[ge]:e.CLAMP_TO_EDGE,[_e]:e.MIRRORED_REPEAT},ae={[ve]:e.NEAREST,[ye]:e.NEAREST_MIPMAP_NEAREST,[be]:e.NEAREST_MIPMAP_LINEAR,[xe]:e.LINEAR,[Se]:e.LINEAR_MIPMAP_NEAREST,[Ce]:e.LINEAR_MIPMAP_LINEAR},oe={512:e.NEVER,519:e.ALWAYS,513:e.LESS,515:e.LEQUAL,514:e.EQUAL,518:e.GEQUAL,516:e.GREATER,517:e.NOTEQUAL};function se(n,a){if(a.type===1015&&t.has(`OES_texture_float_linear`)===!1&&(a.magFilter===1006||a.magFilter===1007||a.magFilter===1005||a.magFilter===1008||a.minFilter===1006||a.minFilter===1007||a.minFilter===1005||a.minFilter===1008)&&R(`WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device.`),e.texParameteri(n,e.TEXTURE_WRAP_S,ie[a.wrapS]),e.texParameteri(n,e.TEXTURE_WRAP_T,ie[a.wrapT]),(n===e.TEXTURE_3D||n===e.TEXTURE_2D_ARRAY)&&e.texParameteri(n,e.TEXTURE_WRAP_R,ie[a.wrapR]),e.texParameteri(n,e.TEXTURE_MAG_FILTER,ae[a.magFilter]),e.texParameteri(n,e.TEXTURE_MIN_FILTER,ae[a.minFilter]),a.compareFunction&&(e.texParameteri(n,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(n,e.TEXTURE_COMPARE_FUNC,oe[a.compareFunction])),t.has(`EXT_texture_filter_anisotropic`)===!0){if(a.magFilter===1003||a.minFilter!==1005&&a.minFilter!==1008||a.type===1015&&t.has(`OES_texture_float_linear`)===!1)return;if(a.anisotropy>1||r.get(a).__currentAnisotropy){let o=t.get(`EXT_texture_filter_anisotropic`);e.texParameterf(n,o.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(a.anisotropy,i.getMaxAnisotropy())),r.get(a).__currentAnisotropy=a.anisotropy}}}function ce(t,n){let r=!1;t.__webglInit===void 0&&(t.__webglInit=!0,n.addEventListener(`dispose`,D),T(n));let i=n.source,a=p.get(i);a===void 0&&(a={},p.set(i,a));let s=te(n);if(s!==t.__cacheKey){a[s]===void 0&&(a[s]={texture:e.createTexture(),usedTimes:0},o.memory.textures++,r=!0),a[s].usedTimes++;let i=a[t.__cacheKey];i!==void 0&&(a[t.__cacheKey].usedTimes--,i.usedTimes===0&&M(n)),t.__cacheKey=s,t.__webglTexture=a[s].texture}return r}function le(e,t,n){return Math.floor(Math.floor(e/n)/t)}function ue(t,r,i,a){let o=t.updateRanges;if(o.length===0)n.texSubImage2D(e.TEXTURE_2D,0,0,0,r.width,r.height,i,a,r.data);else{o.sort((e,t)=>e.start-t.start);let s=0;for(let e=1;e<o.length;e++){let t=o[s],n=o[e],i=t.start+t.count,a=le(n.start,r.width,4),c=le(t.start,r.width,4);n.start<=i+1&&a===c&&le(n.start+n.count-1,r.width,4)===a?t.count=Math.max(t.count,n.start+n.count-t.start):(++s,o[s]=n)}o.length=s+1;let c=n.getParameter(e.UNPACK_ROW_LENGTH),l=n.getParameter(e.UNPACK_SKIP_PIXELS),u=n.getParameter(e.UNPACK_SKIP_ROWS);n.pixelStorei(e.UNPACK_ROW_LENGTH,r.width);for(let t=0,s=o.length;t<s;t++){let s=o[t],c=Math.floor(s.start/4),l=Math.ceil(s.count/4),u=c%r.width,d=Math.floor(c/r.width),f=l;n.pixelStorei(e.UNPACK_SKIP_PIXELS,u),n.pixelStorei(e.UNPACK_SKIP_ROWS,d),n.texSubImage2D(e.TEXTURE_2D,0,u,d,f,1,i,a,r.data)}t.clearUpdateRanges(),n.pixelStorei(e.UNPACK_ROW_LENGTH,c),n.pixelStorei(e.UNPACK_SKIP_PIXELS,l),n.pixelStorei(e.UNPACK_SKIP_ROWS,u)}}function de(t,o,s){let c=e.TEXTURE_2D;(o.isDataArrayTexture||o.isCompressedArrayTexture)&&(c=e.TEXTURE_2D_ARRAY),o.isData3DTexture&&(c=e.TEXTURE_3D);let l=ce(t,o),u=o.source;n.bindTexture(c,t.__webglTexture,e.TEXTURE0+s);let f=r.get(u);if(u.version!==f.__version||l===!0){if(n.activeTexture(e.TEXTURE0+s),!(typeof ImageBitmap<`u`&&o.image instanceof ImageBitmap)){let t=Fn.getPrimaries(Fn.workingColorSpace),r=o.colorSpace===``?null:Fn.getPrimaries(o.colorSpace),i=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,i)}n.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment);let t=v(o.image,!1,i.maxTextureSize);t=ke(o,t);let r=a.convert(o.format,o.colorSpace),p=a.convert(o.type),m=S(o.internalFormat,r,p,o.normalized,o.colorSpace,o.isVideoTexture);se(c,o);let h,g=o.mipmaps,_=o.isVideoTexture!==!0,x=f.__version===void 0||l===!0,T=u.dataReady,E=w(o,t);if(o.isDepthTexture)m=C(o.format===Le,o.type),x&&(_?n.texStorage2D(e.TEXTURE_2D,1,m,t.width,t.height):n.texImage2D(e.TEXTURE_2D,0,m,t.width,t.height,0,r,p,null));else if(o.isDataTexture){if(g.length>0){_&&x&&n.texStorage2D(e.TEXTURE_2D,E,m,g[0].width,g[0].height);for(let t=0,i=g.length;t<i;t++)h=g[t],_?T&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,r,p,h.data):n.texImage2D(e.TEXTURE_2D,t,m,h.width,h.height,0,r,p,h.data);o.generateMipmaps=!1}else _?(x&&n.texStorage2D(e.TEXTURE_2D,E,m,t.width,t.height),T&&ue(o,t,r,p)):n.texImage2D(e.TEXTURE_2D,0,m,t.width,t.height,0,r,p,t.data)}else if(o.isCompressedTexture){if(o.isCompressedArrayTexture){_&&x&&n.texStorage3D(e.TEXTURE_2D_ARRAY,E,m,g[0].width,g[0].height,t.depth);for(let i=0,a=g.length;i<a;i++)if(h=g[i],o.format!==1023){if(r!==null){if(_){if(T){if(o.layerUpdates.size>0){let t=_c(h.width,h.height,o.format,o.type);for(let a of o.layerUpdates){let o=h.data.subarray(a*t/h.data.BYTES_PER_ELEMENT,(a+1)*t/h.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,i,0,0,a,h.width,h.height,1,r,o)}}else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,i,0,0,0,h.width,h.height,t.depth,r,h.data)}}else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,i,m,h.width,h.height,t.depth,0,h.data,0,0)}else R(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`)}else _?T&&n.texSubImage3D(e.TEXTURE_2D_ARRAY,i,0,0,0,h.width,h.height,t.depth,r,p,h.data):n.texImage3D(e.TEXTURE_2D_ARRAY,i,m,h.width,h.height,t.depth,0,r,p,h.data);o.layerUpdates.size>0&&o.clearLayerUpdates()}else{_&&x&&n.texStorage2D(e.TEXTURE_2D,E,m,g[0].width,g[0].height);for(let t=0,i=g.length;t<i;t++)h=g[t],o.format===1023?_?T&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,r,p,h.data):n.texImage2D(e.TEXTURE_2D,t,m,h.width,h.height,0,r,p,h.data):r===null?R(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`):_?T&&n.compressedTexSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,r,h.data):n.compressedTexImage2D(e.TEXTURE_2D,t,m,h.width,h.height,0,h.data)}}else if(o.isDataArrayTexture){if(_){if(x&&n.texStorage3D(e.TEXTURE_2D_ARRAY,E,m,t.width,t.height,t.depth),T){if(o.layerUpdates.size>0){let i=_c(t.width,t.height,o.format,o.type);for(let a of o.layerUpdates){let o=t.data.subarray(a*i/t.data.BYTES_PER_ELEMENT,(a+1)*i/t.data.BYTES_PER_ELEMENT);n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,a,t.width,t.height,1,r,p,o)}o.clearLayerUpdates()}else n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,t.width,t.height,t.depth,r,p,t.data)}}else n.texImage3D(e.TEXTURE_2D_ARRAY,0,m,t.width,t.height,t.depth,0,r,p,t.data)}else if(o.isData3DTexture)_?(x&&n.texStorage3D(e.TEXTURE_3D,E,m,t.width,t.height,t.depth),T&&n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,t.width,t.height,t.depth,r,p,t.data)):n.texImage3D(e.TEXTURE_3D,0,m,t.width,t.height,t.depth,0,r,p,t.data);else if(o.isFramebufferTexture){if(x){if(_)n.texStorage2D(e.TEXTURE_2D,E,m,t.width,t.height);else{let i=t.width,a=t.height;for(let t=0;t<E;t++)n.texImage2D(e.TEXTURE_2D,t,m,i,a,0,r,p,null),i>>=1,a>>=1}}}else if(o.isHTMLTexture){if(`texElementImage2D`in e){let n=e.canvas;if(n.hasAttribute(`layoutsubtree`)||n.setAttribute(`layoutsubtree`,`true`),t.parentNode!==n){n.appendChild(t),d.add(o),n.onpaint=e=>{let t=e.changedElements;for(let e of d)t.includes(e.image)&&(e.needsUpdate=!0)},n.requestPaint();return}if(e.texElementImage2D.length===3)e.texElementImage2D(e.TEXTURE_2D,e.RGBA8,t);else{let n=e.RGBA,r=e.RGBA,i=e.UNSIGNED_BYTE;e.texElementImage2D(e.TEXTURE_2D,0,n,r,i,t)}e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(g.length>0){if(_&&x){let t=Ae(g[0]);n.texStorage2D(e.TEXTURE_2D,E,m,t.width,t.height)}for(let t=0,i=g.length;t<i;t++)h=g[t],_?T&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,r,p,h):n.texImage2D(e.TEXTURE_2D,t,m,r,p,h);o.generateMipmaps=!1}else if(_){if(x){let r=Ae(t);n.texStorage2D(e.TEXTURE_2D,E,m,r.width,r.height)}T&&n.texSubImage2D(e.TEXTURE_2D,0,0,0,r,p,t)}else n.texImage2D(e.TEXTURE_2D,0,m,r,p,t);y(o)&&o.mipmapsAutoUpdate===!0&&b(c),f.__version=u.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}function fe(t,o,s){if(o.image.length!==6)return;let c=ce(t,o),l=o.source;n.bindTexture(e.TEXTURE_CUBE_MAP,t.__webglTexture,e.TEXTURE0+s);let u=r.get(l);if(l.version!==u.__version||c===!0){n.activeTexture(e.TEXTURE0+s);let t=Fn.getPrimaries(Fn.workingColorSpace),r=o.colorSpace===``?null:Fn.getPrimaries(o.colorSpace),d=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),n.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,d);let f=o.isCompressedTexture||o.image[0].isCompressedTexture,p=o.image[0]&&o.image[0].isDataTexture,m=[];for(let e=0;e<6;e++)!f&&!p?m[e]=v(o.image[e],!0,i.maxCubemapSize):m[e]=p?o.image[e].image:o.image[e],m[e]=ke(o,m[e]);let h=m[0],g=a.convert(o.format,o.colorSpace),_=a.convert(o.type),x=S(o.internalFormat,g,_,o.normalized,o.colorSpace),T=o.isVideoTexture!==!0,E=u.__version===void 0||c===!0,D=l.dataReady,O=w(o,h);se(e.TEXTURE_CUBE_MAP,o);let k;if(o.isDepthTexture){if(x=C(o.format===Le,o.type),E){if(T)n.texStorage2D(e.TEXTURE_CUBE_MAP,1,x,h.width,h.height);else for(let t=0;t<6;t++)n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,x,h.width,h.height,0,g,_,null)}}else if(f){T&&E&&n.texStorage2D(e.TEXTURE_CUBE_MAP,O,x,h.width,h.height);for(let t=0;t<6;t++){k=m[t].mipmaps;for(let r=0;r<k.length;r++){let i=k[r];o.format===1023?T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,x,i.width,i.height,0,g,_,i.data):g===null?R(`WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()`):T?D&&n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,i.data):n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,x,i.width,i.height,0,i.data)}}}else{if(k=o.mipmaps,T&&E){k.length>0&&O++;let t=Ae(m[0]);n.texStorage2D(e.TEXTURE_CUBE_MAP,O,x,t.width,t.height)}for(let t=0;t<6;t++)if(p){T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,m[t].width,m[t].height,g,_,m[t].data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,x,m[t].width,m[t].height,0,g,_,m[t].data);for(let r=0;r<k.length;r++){let i=k[r].image[t].image;T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,x,i.width,i.height,0,g,_,i.data)}}else{T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,g,_,m[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,x,g,_,m[t]);for(let r=0;r<k.length;r++){let i=k[r];T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,g,_,i.image[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,x,g,_,i.image[t])}}}y(o)&&o.mipmapsAutoUpdate===!0&&b(e.TEXTURE_CUBE_MAP),u.__version=l.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}function pe(t,i,o,c,l,u){let d=a.convert(o.format,o.colorSpace),f=a.convert(o.type),p=S(o.internalFormat,d,f,o.normalized,o.colorSpace),m=r.get(i),h=r.get(o);if(h.__renderTarget=i,!m.__hasExternalTextures){let t=Math.max(1,i.width>>u),r=Math.max(1,i.height>>u);l===e.TEXTURE_3D||l===e.TEXTURE_2D_ARRAY?n.texImage3D(l,u,p,t,r,i.depth,0,d,f,null):n.texImage2D(l,u,p,t,r,0,d,f,null)}n.bindFramebuffer(e.FRAMEBUFFER,t),P(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,c,l,h.__webglTexture,0,De(i)):(l===e.TEXTURE_2D||l>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&l<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,c,l,h.__webglTexture,u),n.bindFramebuffer(e.FRAMEBUFFER,null)}function me(t,n,r){if(e.bindRenderbuffer(e.RENDERBUFFER,t),n.depthBuffer){let i=n.depthTexture,a=i&&i.isDepthTexture?i.type:null,o=C(n.stencilBuffer,a),c=n.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;P(n)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,De(n),o,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,De(n),o,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,o,n.width,n.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,c,e.RENDERBUFFER,t)}else{let t=n.textures;for(let i=0;i<t.length;i++){let o=t[i],c=a.convert(o.format,o.colorSpace),l=a.convert(o.type),u=S(o.internalFormat,c,l,o.normalized,o.colorSpace);P(n)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,De(n),u,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,De(n),u,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,u,n.width,n.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function we(t,i,a){let o=i.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(e.FRAMEBUFFER,t),!(i.depthTexture&&i.depthTexture.isDepthTexture))throw Error(`THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.`);let c=r.get(i.depthTexture);c.__renderTarget=i;let l=o?i.depthTexture.image[0]:i.depthTexture.image;c.__webglTexture&&l.width===i.width&&l.height===i.height||(l.width=i.width,l.height=i.height,i.depthTexture.needsUpdate=!0),o?re(i.depthTexture,0):ne(i.depthTexture,0);let u=c.__webglTexture,d=De(i),f=o?e.TEXTURE_CUBE_MAP_POSITIVE_X+a:e.TEXTURE_2D,p=i.depthTexture.format===1027?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(i.depthTexture.format===1026)P(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else if(i.depthTexture.format===1027)P(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else throw Error(`THREE.WebGLTextures: Unknown depthTexture format.`)}function Te(t){let i=r.get(t),a=t.isWebGLCubeRenderTarget===!0;if(i.__boundDepthTexture!==t.depthTexture){let e=t.depthTexture;if(i.__depthDisposeCallback&&i.__depthDisposeCallback(),e){let t=()=>{delete i.__boundDepthTexture,delete i.__depthDisposeCallback,e.removeEventListener(`dispose`,t)};e.addEventListener(`dispose`,t),i.__depthDisposeCallback=t}i.__boundDepthTexture=e}if(t.depthTexture&&!i.__autoAllocateDepthBuffer){if(a)for(let e=0;e<6;e++)we(i.__webglFramebuffer[e],t,e);else t.texture.mipmaps.length>0?we(i.__webglFramebuffer[0],t,0):we(i.__webglFramebuffer,t,0)}else if(a){i.__webglDepthbuffer=[];for(let r=0;r<6;r++)if(n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[r]),i.__webglDepthbuffer[r]===void 0)i.__webglDepthbuffer[r]=e.createRenderbuffer(),me(i.__webglDepthbuffer[r],t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,a=i.__webglDepthbuffer[r];e.bindRenderbuffer(e.RENDERBUFFER,a),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,a)}}else if(t.texture.mipmaps.length>0?n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[0]):n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer),i.__webglDepthbuffer===void 0)i.__webglDepthbuffer=e.createRenderbuffer(),me(i.__webglDepthbuffer,t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,r=i.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,r),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,r)}n.bindFramebuffer(e.FRAMEBUFFER,null)}let Ee=[];function De(e){return Math.min(i.maxSamples,e.samples)}function P(e){let n=r.get(e);return e.samples>0&&t.has(`WEBGL_multisampled_render_to_texture`)===!0&&n.__useRenderToTexture!==!1}function Oe(e){let t=o.render.frame;u.get(e)!==t&&(u.set(e,t),e.update())}function ke(e,t){let n=e.colorSpace,r=e.format,i=e.type;return e.isCompressedTexture===!0||e.isVideoTexture===!0||n!==`srgb-linear`&&n!==``&&(Fn.getTransfer(n)===`srgb`?(r!==1023||i!==1009)&&R(`WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.`):z(`WebGLTextures: Unsupported texture color space:`,n)),t}function Ae(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement?(l.width=e.naturalWidth||e.width,l.height=e.naturalHeight||e.height):typeof VideoFrame<`u`&&e instanceof VideoFrame?(l.width=e.displayWidth,l.height=e.displayHeight):(l.width=e.width,l.height=e.height),l}this.allocateTextureUnit=function(){let e=ee;return e>=i.maxTextures&&R(`WebGLTextures: Trying to use `+(e+1)+` texture units while this GPU supports only `+i.maxTextures),ee+=1,e},this.resetTextureUnits=function(){ee=0},this.getTextureUnits=function(){return ee},this.setTextureUnits=function(e){ee=e},this.setTexture2D=ne,this.setTexture2DArray=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?de(a,t,i):(t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null),n.bindTexture(e.TEXTURE_2D_ARRAY,a.__webglTexture,e.TEXTURE0+i))},this.setTexture3D=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?de(a,t,i):n.bindTexture(e.TEXTURE_3D,a.__webglTexture,e.TEXTURE0+i)},this.setTextureCube=re,this.rebindTextures=function(t,n,i){let a=r.get(t);n!==void 0&&pe(a.__webglFramebuffer,t,t.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),i!==void 0&&Te(t)},this.setupRenderTarget=function(t){let i=t.texture,s=r.get(t),c=r.get(i);t.addEventListener(`dispose`,O),T(t);let l=t.textures,u=t.isWebGLCubeRenderTarget===!0,d=l.length>1;if(d||(c.__webglTexture===void 0&&(c.__webglTexture=e.createTexture()),c.__version=i.version,o.memory.textures++),u){s.__webglFramebuffer=[];for(let t=0;t<6;t++)if(i.mipmaps.length>0){s.__webglFramebuffer[t]=[];for(let n=0;n<i.mipmaps.length;n++)s.__webglFramebuffer[t][n]=e.createFramebuffer()}else s.__webglFramebuffer[t]=e.createFramebuffer()}else{if(i.mipmaps.length>0){s.__webglFramebuffer=[];for(let t=0;t<i.mipmaps.length;t++)s.__webglFramebuffer[t]=e.createFramebuffer()}else s.__webglFramebuffer=e.createFramebuffer();if(d)for(let t=0,n=l.length;t<n;t++){let n=r.get(l[t]);n.__webglTexture===void 0&&(n.__webglTexture=e.createTexture(),o.memory.textures++)}if(t.samples>0&&P(t)===!1){s.__webglMultisampledFramebuffer=e.createFramebuffer(),s.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,s.__webglMultisampledFramebuffer);for(let n=0;n<l.length;n++){let r=l[n];s.__webglColorRenderbuffer[n]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,s.__webglColorRenderbuffer[n]);let i=a.convert(r.format,r.colorSpace),o=a.convert(r.type),c=S(r.internalFormat,i,o,r.normalized,r.colorSpace,t.isXRRenderTarget===!0),u=De(t);e.renderbufferStorageMultisample(e.RENDERBUFFER,u,c,t.width,t.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+n,e.RENDERBUFFER,s.__webglColorRenderbuffer[n])}e.bindRenderbuffer(e.RENDERBUFFER,null),t.depthBuffer&&(s.__webglDepthRenderbuffer=e.createRenderbuffer(),me(s.__webglDepthRenderbuffer,t,!0)),n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(u){n.bindTexture(e.TEXTURE_CUBE_MAP,c.__webglTexture),se(e.TEXTURE_CUBE_MAP,i);for(let n=0;n<6;n++)if(i.mipmaps.length>0)for(let r=0;r<i.mipmaps.length;r++)pe(s.__webglFramebuffer[n][r],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,r);else pe(s.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,0);y(i)?b(e.TEXTURE_CUBE_MAP):i.mipmaps.length>0&&e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}else if(d){for(let i=0,a=l.length;i<a;i++){let a=l[i],o=r.get(a),c=e.TEXTURE_2D;(t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(c=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(c,o.__webglTexture),se(c,a),pe(s.__webglFramebuffer,t,a,e.COLOR_ATTACHMENT0+i,c,0),y(a)&&b(c)}n.unbindTexture()}else{let r=e.TEXTURE_2D;if((t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(r=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(r,c.__webglTexture),se(r,i),i.mipmaps.length>0)for(let n=0;n<i.mipmaps.length;n++)pe(s.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,r,n);else pe(s.__webglFramebuffer,t,i,e.COLOR_ATTACHMENT0,r,0);y(i)?b(r):i.mipmaps.length>0&&e.texParameteri(r,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}t.depthBuffer&&Te(t)},this.updateRenderTargetMipmap=function(e){let t=e.textures;for(let i=0,a=t.length;i<a;i++){let a=t[i];if(y(a)&&a.mipmapsAutoUpdate===!0){let t=x(e),i=r.get(a).__webglTexture;n.bindTexture(t,i),b(t),n.unbindTexture()}}},this.updateMultisampleRenderTarget=function(t){if(t.samples>0){if(P(t)===!1){let i=t.textures,a=t.width,o=t.height,s=e.COLOR_BUFFER_BIT,l=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,u=r.get(t),d=i.length>1;if(d)for(let t=0;t<i.length;t++)n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,null,0);n.bindFramebuffer(e.READ_FRAMEBUFFER,u.__webglMultisampledFramebuffer),t.texture.mipmaps.length>0?n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer[0]):n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer);for(let n=0;n<i.length;n++){if(t.resolveDepthBuffer&&(t.depthBuffer&&(s|=e.DEPTH_BUFFER_BIT),t.stencilBuffer&&t.resolveStencilBuffer&&(s|=e.STENCIL_BUFFER_BIT)),d){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,u.__webglColorRenderbuffer[n]);let t=r.get(i[n]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,t,0)}e.blitFramebuffer(0,0,a,o,0,0,a,o,s,e.NEAREST),c===!0&&(Ee.length=0,Ee.push(e.COLOR_ATTACHMENT0+n),t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&Ee.push(l),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,Ee))}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),d)for(let t=0;t<i.length;t++){n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,u.__webglColorRenderbuffer[t]);let a=r.get(i[t]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,a,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglMultisampledFramebuffer)}else if(t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&c){let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[n])}}},this.setupDepthRenderbuffer=Te,this.setupFrameBufferTexture=pe,this.useMultisampledRTT=P,this.dispose=function(){for(let e of m){let t=e.deref();t!==void 0&&(t.isRenderTarget===!0?A(t):k(t))}m.clear(),d.clear()}}function _d(e,t){function n(n,r=``){let i,a=Fn.getTransfer(r);if(n===1009)return e.UNSIGNED_BYTE;if(n===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return e.UNSIGNED_INT_5_9_9_9_REV;if(n===35899)return e.UNSIGNED_INT_10F_11F_11F_REV;if(n===1010)return e.BYTE;if(n===1011)return e.SHORT;if(n===1012)return e.UNSIGNED_SHORT;if(n===1013)return e.INT;if(n===1014)return e.UNSIGNED_INT;if(n===1015)return e.FLOAT;if(n===1016)return e.HALF_FLOAT;if(n===1021)return e.ALPHA;if(n===1022)return e.RGB;if(n===1023)return e.RGBA;if(n===1026)return e.DEPTH_COMPONENT;if(n===1027)return e.DEPTH_STENCIL;if(n===1028)return e.RED;if(n===1029)return e.RED_INTEGER;if(n===1030)return e.RG;if(n===1031)return e.RG_INTEGER;if(n===1033)return e.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779){if(a===`srgb`){if(i=t.get(`WEBGL_compressed_texture_s3tc_srgb`),i!==null){if(n===33776)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null}else if(i=t.get(`WEBGL_compressed_texture_s3tc`),i!==null){if(n===33776)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null}if(n===35840||n===35841||n===35842||n===35843){if(i=t.get(`WEBGL_compressed_texture_pvrtc`),i!==null){if(n===35840)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null}if(n===36196||n===37492||n===37496||n===37488||n===37489||n===37490||n===37491){if(i=t.get(`WEBGL_compressed_texture_etc`),i!==null){if(n===36196||n===37492)return a===`srgb`?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(n===37496)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC;if(n===37488)return i.COMPRESSED_R11_EAC;if(n===37489)return i.COMPRESSED_SIGNED_R11_EAC;if(n===37490)return i.COMPRESSED_RG11_EAC;if(n===37491)return i.COMPRESSED_SIGNED_RG11_EAC}else return null}if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821){if(i=t.get(`WEBGL_compressed_texture_astc`),i!==null){if(n===37808)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null}if(n===36492||n===36494||n===36495){if(i=t.get(`EXT_texture_compression_bptc`),i!==null){if(n===36492)return a===`srgb`?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null}if(n===36283||n===36284||n===36285||n===36286){if(i=t.get(`EXT_texture_compression_rgtc`),i!==null){if(n===36283)return i.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null}return n===1020?e.UNSIGNED_INT_24_8:e[n]===void 0?null:e[n]}return{convert:n}}var vd=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,yd=`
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

}`,bd=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new bo(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Ho({vertexShader:vd,fragmentShader:yd,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new ha(new Ao(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},xd=class extends Qt{constructor(e,t){super();let n=this,r=null,i=1,a=null,o=`local-floor`,s=1,c=null,l=null,u=null,d=null,f=null,p=null,m=typeof XRWebGLBinding<`u`,h=new bd,g={},_=t.getContextAttributes(),v=null,y=null,b=[],x=[],S=new B,C=null,w=null,T=new Ws;T.viewport=new Kn;let E=new Ws;E.viewport=new Kn;let D=[T,E],O=new ic,k=null,A=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(e){let t=b[e];return t===void 0&&(t=new Er,b[e]=t),t.getTargetRaySpace()},this.getControllerGrip=function(e){let t=b[e];return t===void 0&&(t=new Er,b[e]=t),t.getGripSpace()},this.getHand=function(e){let t=b[e];return t===void 0&&(t=new Er,b[e]=t),t.getHandSpace()};function j(e){let t=x.indexOf(e.inputSource);if(t===-1)return;let n=b[t];n!==void 0&&(n.update(e.inputSource,e.frame,c||a),n.dispatchEvent({type:e.type,data:e.inputSource}))}function M(){r.removeEventListener(`select`,j),r.removeEventListener(`selectstart`,j),r.removeEventListener(`selectend`,j),r.removeEventListener(`squeeze`,j),r.removeEventListener(`squeezestart`,j),r.removeEventListener(`squeezeend`,j),r.removeEventListener(`end`,M),r.removeEventListener(`inputsourceschange`,N);for(let e=0;e<b.length;e++){let t=x[e];t!==null&&(x[e]=null,b[e].disconnect(t))}k=null,A=null,h.reset();for(let e in g)delete g[e];if(e.setRenderTarget(v),f=null,d=null,u=null,r=null,y=null,ie.stop(),n.isPresenting=!1,e.setPixelRatio(C),e.setSize(S.width,S.height,!1),w!==null){let e=w.camera;e.fov=w.fov,e.zoom=w.zoom,e.updateProjectionMatrix(),w=null}n.dispatchEvent({type:`sessionend`})}this.setFramebufferScaleFactor=function(e){i=e,n.isPresenting===!0&&R(`WebXRManager: Cannot change framebuffer scale while presenting.`)},this.setReferenceSpaceType=function(e){o=e,n.isPresenting===!0&&R(`WebXRManager: Cannot change reference space type while presenting.`)},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(e){c=e},this.getBaseLayer=function(){return d===null?f:d},this.getBinding=function(){return u===null&&m&&(u=new XRWebGLBinding(r,t)),u},this.getFrame=function(){return p},this.getSession=function(){return r},this.setSession=async function(l){if(r=l,r!==null){if(v=e.getRenderTarget(),r.addEventListener(`select`,j),r.addEventListener(`selectstart`,j),r.addEventListener(`selectend`,j),r.addEventListener(`squeeze`,j),r.addEventListener(`squeezestart`,j),r.addEventListener(`squeezeend`,j),r.addEventListener(`end`,M),r.addEventListener(`inputsourceschange`,N),_.xrCompatible!==!0&&await t.makeXRCompatible(),C=e.getPixelRatio(),e.getSize(S),m&&`createProjectionLayer`in XRWebGLBinding.prototype){let n=null,a=null,o=null;_.depth&&(o=_.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,n=_.stencil?Le:L,a=_.stencil?Ne:Oe);let s={colorFormat:t.RGBA8,depthFormat:o,scaleFactor:i};u=this.getBinding(),d=u.createProjectionLayer(s),r.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),y=new Jn(d.textureWidth,d.textureHeight,{format:I,type:we,depthTexture:new vo(d.textureWidth,d.textureHeight,a,void 0,void 0,void 0,void 0,void 0,void 0,n),stencilBuffer:_.stencil,colorSpace:e.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let n={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:i};f=new XRWebGLLayer(r,t,n),r.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),y=new Jn(f.framebufferWidth,f.framebufferHeight,{format:I,type:we,colorSpace:e.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(s),c=null,a=await r.requestReferenceSpace(o),ie.setContext(r),ie.start(),n.isPresenting=!0,n.dispatchEvent({type:`sessionstart`})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return h.getDepthTexture()};function N(e){for(let t=0;t<e.removed.length;t++){let n=e.removed[t],r=x.indexOf(n);r>=0&&(x[r]=null,b[r].disconnect(n))}for(let t=0;t<e.added.length;t++){let n=e.added[t],r=x.indexOf(n);if(r===-1){for(let e=0;e<b.length;e++)if(e>=x.length){x.push(n),r=e;break}else if(x[e]===null){x[e]=n,r=e;break}if(r===-1)break}let i=b[r];i&&i.connect(n)}}function ee(e,t){t===null?e.matrixWorld.copy(e.matrix):e.matrixWorld.multiplyMatrices(t.matrixWorld,e.matrix),e.matrixWorldInverse.copy(e.matrixWorld).invert()}this.updateCamera=function(e){if(r===null)return;let t=e.near,n=e.far;h.texture!==null&&(h.depthNear>0&&(t=h.depthNear),h.depthFar>0&&(n=h.depthFar)),O.near=E.near=T.near=t,O.far=E.far=T.far=n,(k!==O.near||A!==O.far)&&(r.updateRenderState({depthNear:O.near,depthFar:O.far}),k=O.near,A=O.far),O.layers.mask=e.layers.mask|6,T.layers.mask=O.layers.mask&-5,E.layers.mask=O.layers.mask&-3;let i=e.parent,a=O.cameras;ee(O,i);for(let e=0;e<a.length;e++)ee(a[e],i);O.projectionMatrix.copy(T.projectionMatrix),O.projectionMatrixInverse.copy(T.projectionMatrixInverse),w===null&&e.isPerspectiveCamera&&(w={camera:e,fov:e.fov,zoom:e.zoom}),te(e,O,i)};function te(e,t,n){n===null?e.matrix.copy(t.matrixWorld):(e.matrix.copy(n.matrixWorld),e.matrix.invert(),e.matrix.multiply(t.matrixWorld)),e.matrix.decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse),e.isPerspectiveCamera&&(e.fov=nn*2*Math.atan(1/e.projectionMatrix.elements[5]),e.zoom=1)}this.getCamera=function(){return O},this.getFoveation=function(){if(d!==null||f!==null)return s},this.setFoveation=function(e){s=e,d!==null&&(d.fixedFoveation=e),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=e)},this.hasDepthSensing=function(){return h.texture!==null},this.getDepthSensingMesh=function(){return h.getMesh(O)},this.getCameraTexture=function(e){return g[e]};let ne=null;function re(t,i){if(l=i.getViewerPose(c||a),p=i,l!==null){let t=l.views;f!==null&&(e.setRenderTargetFramebuffer(y,f.framebuffer),e.setRenderTarget(y));let i=!1;t.length!==O.cameras.length&&(O.cameras.length=0,i=!0);for(let n=0;n<t.length;n++){let r=t[n],a=null;if(f!==null)a=f.getViewport(r);else{let t=u.getViewSubImage(d,r);a=t.viewport,n===0&&(e.setRenderTargetTextures(y,t.colorTexture,t.depthStencilTexture),e.setRenderTarget(y))}let o=D[n];o===void 0&&(o=new Ws,o.layers.enable(n),o.viewport=new Kn,D[n]=o),o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.projectionMatrix.fromArray(r.projectionMatrix),o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),o.viewport.set(a.x,a.y,a.width,a.height),n===0&&(O.matrix.copy(o.matrix),O.matrix.decompose(O.position,O.quaternion,O.scale)),i===!0&&O.cameras.push(o)}let a=r.enabledFeatures;if(a&&a.includes(`depth-sensing`)&&r.depthUsage==`gpu-optimized`&&m){u=n.getBinding();let e=u.getDepthInformation(t[0]);e&&e.isValid&&e.texture&&h.init(e,r.renderState)}if(a&&a.includes(`camera-access`)&&m){e.state.unbindTexture(),u=n.getBinding();for(let e=0;e<t.length;e++){let n=t[e].camera;if(n){let e=g[n];e||(e=new bo,g[n]=e);let t=u.getCameraImage(n);e.sourceTexture=t}}}}for(let e=0;e<b.length;e++){let t=x[e],n=b[e];t!==null&&n!==void 0&&n.update(t,i,c||a)}ne&&ne(t,i),i.detectedPlanes&&n.dispatchEvent({type:`planesdetected`,data:i}),p=null}let ie=new yc;ie.setAnimationLoop(re),this.setAnimationLoop=function(e){ne=e},this.dispose=function(){}}},Sd=new U,Cd=new H;Cd.set(-1,0,0,0,1,0,0,0,1);function wd(e,t){function n(e,t){e.matrixAutoUpdate===!0&&e.updateMatrix(),t.value.copy(e.matrix)}function r(t,n){n.color.getRGB(t.fogColor.value,Ro(e)),n.isFog?(t.fogNear.value=n.near,t.fogFar.value=n.far):n.isFogExp2&&(t.fogDensity.value=n.density)}function i(e,t,n,r,i){t.isNodeMaterial?t.uniformsNeedUpdate=!1:t.isMeshBasicMaterial?a(e,t):t.isMeshLambertMaterial?(a(e,t),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)):t.isMeshToonMaterial?(a(e,t),d(e,t)):t.isMeshPhongMaterial?(a(e,t),u(e,t),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)):t.isMeshStandardMaterial?(a(e,t),f(e,t),t.isMeshPhysicalMaterial&&p(e,t,i)):t.isMeshMatcapMaterial?(a(e,t),m(e,t)):t.isMeshDepthMaterial?a(e,t):t.isMeshDistanceMaterial?(a(e,t),h(e,t)):t.isMeshNormalMaterial?a(e,t):t.isLineBasicMaterial?(o(e,t),t.isLineDashedMaterial&&s(e,t)):t.isPointsMaterial?c(e,t,n,r):t.isSpriteMaterial?l(e,t):t.isShadowMaterial?(e.color.value.copy(t.color),e.opacity.value=t.opacity):t.isShaderMaterial&&(t.uniformsNeedUpdate=!1)}function a(e,r){e.opacity.value=r.opacity,r.color&&e.diffuse.value.copy(r.color),r.emissive&&e.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(e.map.value=r.map,n(r.map,e.mapTransform)),r.alphaMap&&(e.alphaMap.value=r.alphaMap,n(r.alphaMap,e.alphaMapTransform)),r.bumpMap&&(e.bumpMap.value=r.bumpMap,n(r.bumpMap,e.bumpMapTransform),e.bumpScale.value=r.bumpScale,r.side===1&&(e.bumpScale.value*=-1)),r.normalMap&&(e.normalMap.value=r.normalMap,n(r.normalMap,e.normalMapTransform),e.normalScale.value.copy(r.normalScale),r.side===1&&e.normalScale.value.negate()),r.displacementMap&&(e.displacementMap.value=r.displacementMap,n(r.displacementMap,e.displacementMapTransform),e.displacementScale.value=r.displacementScale,e.displacementBias.value=r.displacementBias),r.emissiveMap&&(e.emissiveMap.value=r.emissiveMap,n(r.emissiveMap,e.emissiveMapTransform)),r.specularMap&&(e.specularMap.value=r.specularMap,n(r.specularMap,e.specularMapTransform)),r.alphaTest>0&&(e.alphaTest.value=r.alphaTest);let i=t.get(r),a=i.envMap,o=i.envMapRotation;a&&(e.envMap.value=a,e.envMapRotation.value.setFromMatrix4(Sd.makeRotationFromEuler(o)).transpose(),a.isCubeTexture&&a.isRenderTargetTexture===!1&&e.envMapRotation.value.premultiply(Cd),e.reflectivity.value=r.reflectivity,e.ior.value=r.ior,e.refractionRatio.value=r.refractionRatio),r.lightMap&&(e.lightMap.value=r.lightMap,e.lightMapIntensity.value=r.lightMapIntensity,n(r.lightMap,e.lightMapTransform)),r.aoMap&&(e.aoMap.value=r.aoMap,e.aoMapIntensity.value=r.aoMapIntensity,n(r.aoMap,e.aoMapTransform))}function o(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform))}function s(e,t){e.dashSize.value=t.dashSize,e.totalSize.value=t.dashSize+t.gapSize,e.scale.value=t.scale}function c(e,t,r,i){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.size.value=t.size*r,e.scale.value=i*.5,t.map&&(e.map.value=t.map,n(t.map,e.uvTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function l(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.rotation.value=t.rotation,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function u(e,t){e.specular.value.copy(t.specular),e.shininess.value=Math.max(t.shininess,1e-4)}function d(e,t){t.gradientMap&&(e.gradientMap.value=t.gradientMap)}function f(e,t){e.metalness.value=t.metalness,t.metalnessMap&&(e.metalnessMap.value=t.metalnessMap,n(t.metalnessMap,e.metalnessMapTransform)),e.roughness.value=t.roughness,t.roughnessMap&&(e.roughnessMap.value=t.roughnessMap,n(t.roughnessMap,e.roughnessMapTransform)),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)}function p(e,t,r){e.ior.value=t.ior,t.diffuseRoughness>0&&(e.diffuseRoughness.value=t.diffuseRoughness,t.diffuseRoughnessMap&&(e.diffuseRoughnessMap.value=t.diffuseRoughnessMap,n(t.diffuseRoughnessMap,e.diffuseRoughnessMapTransform))),t.sheen>0&&(e.sheenColor.value.copy(t.sheenColor).multiplyScalar(t.sheen),e.sheenRoughness.value=t.sheenRoughness,t.sheenColorMap&&(e.sheenColorMap.value=t.sheenColorMap,n(t.sheenColorMap,e.sheenColorMapTransform)),t.sheenRoughnessMap&&(e.sheenRoughnessMap.value=t.sheenRoughnessMap,n(t.sheenRoughnessMap,e.sheenRoughnessMapTransform))),t.clearcoat>0&&(e.clearcoat.value=t.clearcoat,e.clearcoatRoughness.value=t.clearcoatRoughness,t.clearcoatMap&&(e.clearcoatMap.value=t.clearcoatMap,n(t.clearcoatMap,e.clearcoatMapTransform)),t.clearcoatRoughnessMap&&(e.clearcoatRoughnessMap.value=t.clearcoatRoughnessMap,n(t.clearcoatRoughnessMap,e.clearcoatRoughnessMapTransform)),t.clearcoatNormalMap&&(e.clearcoatNormalMap.value=t.clearcoatNormalMap,n(t.clearcoatNormalMap,e.clearcoatNormalMapTransform),e.clearcoatNormalScale.value.copy(t.clearcoatNormalScale),t.side===1&&e.clearcoatNormalScale.value.negate())),t.dispersion>0&&(e.dispersion.value=t.dispersion),t.retroreflectivity>0&&(e.retroreflectivity.value=t.retroreflectivity),t.iridescence>0&&(e.iridescence.value=t.iridescence,e.iridescenceIOR.value=t.iridescenceIOR,e.iridescenceThicknessMinimum.value=t.iridescenceThicknessMinimum,e.iridescenceThicknessMaximum.value=t.iridescenceThicknessMaximum,t.iridescenceMap&&(e.iridescenceMap.value=t.iridescenceMap,n(t.iridescenceMap,e.iridescenceMapTransform)),t.iridescenceThicknessMap&&(e.iridescenceThicknessMap.value=t.iridescenceThicknessMap,n(t.iridescenceThicknessMap,e.iridescenceThicknessMapTransform))),t.transmission>0&&(e.transmission.value=t.transmission,e.transmissionSamplerMap.value=r.texture,e.transmissionSamplerSize.value.set(r.width,r.height),t.transmissionMap&&(e.transmissionMap.value=t.transmissionMap,n(t.transmissionMap,e.transmissionMapTransform)),e.thickness.value=t.thickness,t.thicknessMap&&(e.thicknessMap.value=t.thicknessMap,n(t.thicknessMap,e.thicknessMapTransform)),e.attenuationDistance.value=t.attenuationDistance,e.attenuationColor.value.copy(t.attenuationColor)),t.anisotropy>0&&(e.anisotropyVector.value.set(t.anisotropy*Math.cos(t.anisotropyRotation),t.anisotropy*Math.sin(t.anisotropyRotation)),t.anisotropyMap&&(e.anisotropyMap.value=t.anisotropyMap,n(t.anisotropyMap,e.anisotropyMapTransform))),e.specularIntensity.value=t.specularIntensity,e.specularColor.value.copy(t.specularColor),t.specularColorMap&&(e.specularColorMap.value=t.specularColorMap,n(t.specularColorMap,e.specularColorMapTransform)),t.specularIntensityMap&&(e.specularIntensityMap.value=t.specularIntensityMap,n(t.specularIntensityMap,e.specularIntensityMapTransform))}function m(e,t){t.matcap&&(e.matcap.value=t.matcap)}function h(e,n){let r=t.get(n).light;e.referencePosition.value.setFromMatrixPosition(r.matrixWorld),e.nearDistance.value=r.shadow.camera.near,e.farDistance.value=r.shadow.camera.far}return{refreshFogUniforms:r,refreshMaterialUniforms:i}}function Td(e,t,n,r){let i={},a={};function o(e,t){let n=t.program;r.uniformBlockBinding(e,n,i[e.id])}function s(e,n){let o=i[e.id];o===void 0&&(m(e),o=c(e),i[e.id]=o,e.addEventListener(`dispose`,g));let s=n.program;r.updateUBOMapping(e,s);let u=t.render.frame;a[e.id]!==u&&(l(e),a[e.id]=u)}function c(t){let n=e.createBuffer(),r=t.__size,i=t.usage;return e.bindBuffer(e.UNIFORM_BUFFER,n),e.bufferData(e.UNIFORM_BUFFER,r,i),e.bindBuffer(e.UNIFORM_BUFFER,null),n}function l(t){let n=i[t.id],r=t.uniforms,a=t.__cache;e.bindBuffer(e.UNIFORM_BUFFER,n);for(let e=0,t=r.length;e<t;e++){let t=r[e];if(Array.isArray(t))for(let n=0,r=t.length;n<r;n++)u(t[n],e,n,a);else u(t,e,0,a)}e.bindBuffer(e.UNIFORM_BUFFER,null)}function u(t,n,r,i){if(f(t,n,r,i)===!0){let n=t.__offset,r=t.value;if(Array.isArray(r)){let e=0;for(let n=0;n<r.length;n++){let i=r[n],a=h(i,!0);d(i,t.__data,e),e+=a.storage/Float32Array.BYTES_PER_ELEMENT}}else d(r,t.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,n,t.__data)}}function d(e,t,n){typeof e==`number`||typeof e==`boolean`?t[n]=e:e.isMatrix3?(t[n]=e.elements[0],t[n+1]=e.elements[1],t[n+2]=e.elements[2],t[n+3]=0,t[n+4]=e.elements[3],t[n+5]=e.elements[4],t[n+6]=e.elements[5],t[n+7]=0,t[n+8]=e.elements[6],t[n+9]=e.elements[7],t[n+10]=e.elements[8],t[n+11]=0):ArrayBuffer.isView(e)?t.set(e.subarray(0,t.length-n),n):e.toArray(t,n)}function f(e,t,n,r){let i=e.value,a=t+`_`+n;if(Array.isArray(i)){r[a]===void 0&&(r[a]=[]);let e=r[a],t=!1;for(let n=0;n<i.length;n++)p(i[n],e,n)===!0&&(t=!0);return t}return p(i,r,a)}function p(e,t,n){if(t[n]===void 0)return t[n]=typeof e==`number`||typeof e==`boolean`?e:ArrayBuffer.isView(e)?e.slice():e.clone(),!0;{let r=t[n];if(typeof e==`number`||typeof e==`boolean`){if(r!==e)return t[n]=e,!0}else if(ArrayBuffer.isView(e))return!0;else if(r.equals(e)===!1)return r.copy(e),!0}return!1}function m(e){let t=e.uniforms,n=0;for(let e=0,r=t.length;e<r;e++){let r=Array.isArray(t[e])?t[e]:[t[e]];for(let i=0,a=r.length;i<a;i++){let a=r[i],o=Array.isArray(a.value)?a.value:[a.value],s=Array.isArray(t[e])||Array.isArray(a.value),c=n;for(let e=0,t=o.length;e<t;e++){let t=h(o[e],s),r=n%16,i=r%t.boundary,a=r+i;n+=i,a!==0&&16-a<t.storage&&(n+=16-a),e===0&&(c=n),n+=t.storage}a.__data=new(a.type===`int`?Int32Array:a.type===`uint`?Uint32Array:Float32Array)((n-c)/Float32Array.BYTES_PER_ELEMENT),a.__offset=c}}let r=n%16;return r>0&&(n+=16-r),e.__size=n,e.__cache={},this}function h(e,t){let n={boundary:0,storage:0};return typeof e==`number`||typeof e==`boolean`?(n.boundary=4,n.storage=4):e.isVector2?(n.boundary=8,n.storage=8):e.isVector3||e.isColor?(n.boundary=16,n.storage=12):e.isVector4?(n.boundary=16,n.storage=16):e.isMatrix3?(n.boundary=16,n.storage=48):e.isMatrix4?(n.boundary=16,n.storage=64):e.isTexture?R(`WebGLRenderer: Texture samplers can not be part of an uniforms group.`):ArrayBuffer.isView(e)?(n.boundary=16,n.storage=e.byteLength):R(`WebGLRenderer: Unsupported uniform value type.`,e),t===!0&&(n.boundary=16,n.storage=Math.ceil(n.storage/16)*16),n}function g(t){let n=t.target;n.removeEventListener(`dispose`,g),e.deleteBuffer(i[n.id]),delete i[n.id],delete a[n.id]}function _(){for(let t in i)e.deleteBuffer(i[t]);i={},a={}}return{bind:o,update:s,dispose:_}}var Ed=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Dd=null;function Od(){return Dd===null&&(Dd=new ka(Ed,16,16,Be,Ae),Dd.name=`DFG_LUT`,Dd.minFilter=xe,Dd.magFilter=xe,Dd.wrapS=ge,Dd.wrapT=ge,Dd.generateMipmaps=!1,Dd.needsUpdate=!0),Dd}var kd=class{constructor(e={}){let{canvas:t=Gt(),context:n=null,depth:r=!0,stencil:i=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:s=!0,preserveDrawingBuffer:c=!1,powerPreference:l=`default`,failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:f=we}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<`u`&&n instanceof WebGLRenderingContext)throw Error(`THREE.WebGLRenderer: WebGL 1 is not supported since r163.`);p=n.getContextAttributes().alpha}else p=a;let m=f,h=new Set([He,Ve,ze]),g=new Set([we,Oe,De,Ne,je,Me]),_=new Uint32Array(4),v=new Int32Array(4),y={textures:[],min:[],max:[],resolution:[]},b=null,x=null,S=[],C=[],w=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let T=this,E=!1,D=null,O=null,k=null,A=null;this._outputColorSpace=Pt;let j=0,M=0,N=null,ee=-1,te=null,ne=new Kn,re=new Kn,ie=null,ae=new W(0),oe=0,se=t.width,ce=t.height,le=1,ue=null,de=null,fe=new Kn(0,0,se,ce),pe=new Kn(0,0,se,ce),me=!1,he=new Ga,ge=new qa,_e=!1,ve=!1,ye=new U,be=new V,xe=new Kn,Se={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Te=!1;function Ee(){return N===null?le:1}let P=n;function ke(e,n){return t.getContext(e,n)}let Pe,Fe,F,Ie,I,L,Le,Re,Be,Ue,We,Ge,Ke,qe,Je,Ye,Xe,Ze,Qe,$e,et,tt,nt;try{let e={alpha:!0,depth:r,stencil:i,antialias:o,premultipliedAlpha:s,preserveDrawingBuffer:c,powerPreference:l,failIfMajorPerformanceCaveat:u};if(`setAttribute`in t&&t.setAttribute(`data-engine`,`three.js r187`),t.addEventListener(`webglcontextlost`,at,!1),t.addEventListener(`webglcontextrestored`,ot,!1),t.addEventListener(`webglcontextcreationerror`,st,!1),P===null){let t=`webgl2`;if(P=ke(t,e),P===null)throw ke(t)?Error(`THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.`):Error(`THREE.WebGLRenderer: Error creating WebGL context.`)}rt()}catch(e){throw t.removeEventListener(`webglcontextlost`,at,!1),t.removeEventListener(`webglcontextrestored`,ot,!1),t.removeEventListener(`webglcontextcreationerror`,st,!1),z(`WebGLRenderer: `+e.message),e}function rt(){Pe=new Yc(P),Pe.init(),et=new _d(P,Pe),Fe=new kc(P,Pe,e,et),F=new hd(P,Pe),Fe.reversedDepthBuffer&&d&&F.buffers.depth.setReversed(!0),O=P.createFramebuffer(),k=P.createFramebuffer(),A=P.createFramebuffer(),Ie=new Qc(P),I=new Yu,L=new gd(P,Pe,F,I,Fe,et,Ie),Le=new Jc(T),Re=new bc(P),tt=new Dc(P,Re),Be=new Xc(P,Re,Ie,tt),Ue=new el(P,Be,Re,tt,Ie),Ze=new $c(P,Fe,L),Je=new Ac(I),We=new Ju(T,Le,Pe,Fe,tt,Je),Ge=new wd(T,I),Ke=new $u,qe=new od(Pe),Xe=new Ec(T,Le,F,Ue,p,s),Ye=new md(T,Ue,Fe),nt=new Td(P,Ie,Fe,F),Qe=new Oc(P,Pe,Ie),$e=new Zc(P,Pe,Ie),Ie.programs=We.programs,T.capabilities=Fe,T.extensions=Pe,T.properties=I,T.renderLists=Ke,T.shadowMap=Ye,T.state=F,T.info=Ie}m!==1009&&(w=new nl(m,t.width,t.height,o,r,i));let it=new xd(T,P);this.xr=it,this.getContext=function(){return P},this.getContextAttributes=function(){return P.getContextAttributes()},this.forceContextLoss=function(){let e=Pe.get(`WEBGL_lose_context`);e&&e.loseContext()},this.forceContextRestore=function(){let e=Pe.get(`WEBGL_lose_context`);e&&e.restoreContext()},this.getPixelRatio=function(){return le},this.setPixelRatio=function(e){e!==void 0&&(le=e,this.setSize(se,ce,!1))},this.getSize=function(e){return e.set(se,ce)},this.setSize=function(e,n,r=!0){it.isPresenting?R(`WebGLRenderer: Can't change size while VR device is presenting.`):(se=e,ce=n,t.width=Math.floor(e*le),t.height=Math.floor(n*le),r===!0&&(t.style.width=e+`px`,t.style.height=n+`px`),w!==null&&w.setSize(t.width,t.height),this.setViewport(0,0,e,n))},this.getDrawingBufferSize=function(e){return e.set(se*le,ce*le).floor()},this.setDrawingBufferSize=function(e,n,r){se=e,ce=n,le=r,t.width=Math.floor(e*r),t.height=Math.floor(n*r),this.setViewport(0,0,e,n)},this.setEffects=function(e){if(m===1009)z(`WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.`);else{if(e){for(let t=0;t<e.length;t++)if(e[t].isOutputPass===!0){R(`WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.`);break}}w.setEffects(e||[])}},this.getCurrentViewport=function(e){return e.copy(ne)},this.getViewport=function(e){return e.copy(fe)},this.setViewport=function(e,t,n,r){e.isVector4?fe.set(e.x,e.y,e.z,e.w):fe.set(e,t,n,r),F.viewport(ne.copy(fe).multiplyScalar(Ee()).round())},this.getScissor=function(e){return e.copy(pe)},this.setScissor=function(e,t,n,r){e.isVector4?pe.set(e.x,e.y,e.z,e.w):pe.set(e,t,n,r),F.scissor(re.copy(pe).multiplyScalar(Ee()).round())},this.getScissorTest=function(){return me},this.setScissorTest=function(e){F.setScissorTest(me=e)},this.setOpaqueSort=function(e){ue=e},this.setTransparentSort=function(e){de=e},this.getClearColor=function(e){return e.copy(Xe.getClearColor())},this.setClearColor=function(){Xe.setClearColor(...arguments)},this.getClearAlpha=function(){return Xe.getClearAlpha()},this.setClearAlpha=function(){Xe.setClearAlpha(...arguments)},this.clear=function(e=!0,t=!0,n=!0){let r=0;if(e){let e=!1;if(N!==null){let t=N.texture.format;e=h.has(t)}if(e){let e=N.texture.type,t=g.has(e),n=Xe.getClearColor(),r=Xe.getClearAlpha(),i=n.r,a=n.g,o=n.b;t?(_[0]=i,_[1]=a,_[2]=o,_[3]=r,P.clearBufferuiv(P.COLOR,0,_)):(v[0]=i,v[1]=a,v[2]=o,v[3]=r,P.clearBufferiv(P.COLOR,0,v))}else r|=P.COLOR_BUFFER_BIT}t&&(r|=P.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),n&&(r|=P.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(0xffffffff)),r!==0&&P.clear(r)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(e){e.setRenderer(this),D=e},this.dispose=function(){t.removeEventListener(`webglcontextlost`,at,!1),t.removeEventListener(`webglcontextrestored`,ot,!1),t.removeEventListener(`webglcontextcreationerror`,st,!1),Xe.dispose(),Ke.dispose(),qe.dispose(),L.dispose(),I.dispose(),Le.dispose(),Ue.dispose(),Be.dispose(),tt.dispose(),nt.dispose(),We.dispose(),it.dispose(),it.removeEventListener(`sessionstart`,mt),it.removeEventListener(`sessionend`,ht),gt.stop()};function at(e){e.preventDefault(),qt(`WebGLRenderer: Context Lost.`),E=!0}function ot(){qt(`WebGLRenderer: Context Restored.`),E=!1;let e=Ie.autoReset,t=Ye.enabled,n=Ye.autoUpdate,r=Ye.needsUpdate,i=Ye.type;rt(),Ie.autoReset=e,Ye.enabled=t,Ye.autoUpdate=n,Ye.needsUpdate=r,Ye.type=i}function st(e){z(`WebGLRenderer: A WebGL context could not be created. Reason: `,e.statusMessage)}function ct(e){let t=e.target;t.removeEventListener(`dispose`,ct),lt(t)}function lt(e){ut(e),I.remove(e)}function ut(e){let t=I.get(e).programs;t!==void 0&&(t.forEach(function(e){We.releaseProgram(e)}),e.isShaderMaterial&&We.releaseShaderCache(e))}this.renderBufferDirect=function(e,t,n,r,i,a){t===null&&(t=Se);let o=i.isMesh&&i.matrixWorld.determinantAffine()<0,s=Dt(e,t,n,r,i);F.setMaterial(r,o);let c=n.index,l=1;if(r.wireframe===!0){if(c=Be.getWireframeAttribute(n),c===void 0)return;l=2}let u=n.drawRange,d=n.attributes.position,f=u.start*l,p=(u.start+u.count)*l;a!==null&&(f=Math.max(f,a.start*l),p=Math.min(p,(a.start+a.count)*l)),c===null?d!=null&&(f=Math.max(f,0),p=Math.min(p,d.count)):(f=Math.max(f,0),p=Math.min(p,c.count));let m=p-f;if(m<0||m===1/0)return;tt.setup(i,r,s,n,c);let h,g=Qe;if(c!==null&&(h=Re.get(c),g=$e,g.setIndex(h)),i.isMesh)r.wireframe===!0?(F.setLineWidth(r.wireframeLinewidth*Ee()),g.setMode(P.LINES)):g.setMode(P.TRIANGLES);else if(i.isLine){let e=r.linewidth;e===void 0&&(e=1),F.setLineWidth(e*Ee()),i.isLineSegments?g.setMode(P.LINES):i.isLineLoop?g.setMode(P.LINE_LOOP):g.setMode(P.LINE_STRIP)}else i.isPoints?g.setMode(P.POINTS):i.isSprite&&g.setMode(P.TRIANGLES);if(i.isBatchedMesh){if(Pe.get(`WEBGL_multi_draw`))g.renderMultiDraw(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount);else{let e=i._multiDrawStarts,t=i._multiDrawCounts,n=i._multiDrawCount,a=c?Re.get(c).bytesPerElement:1,o=I.get(r).currentProgram.getUniforms();for(let r=0;r<n;r++)o.setValue(P,`_gl_DrawID`,r),g.render(e[r]/a,t[r])}}else if(i.isInstancedMesh)g.renderInstances(f,m,i.count);else if(n.isInstancedBufferGeometry){let e=n._maxInstanceCount===void 0?1/0:n._maxInstanceCount,t=Math.min(n.instanceCount,e);g.renderInstances(f,m,t)}else g.render(f,m)};function dt(e,t,n,r){D!==null&&e.isNodeMaterial&&D.setObject(r,e),_e===!0&&Je.setState(e,n,!1),e.transparent===!0&&e.side===2&&e.forceSinglePass===!1?(e.side=1,e.needsUpdate=!0,Ct(e,t,r),e.side=0,e.needsUpdate=!0,Ct(e,t,r),e.side=2):Ct(e,t,r)}this.compile=function(e,t,n=null){n===null&&(n=e),D!==null&&D.renderStart(e,t,n),x=qe.get(n),x.init(t),C.push(x),n.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(x.pushLight(e),e.castShadow&&x.pushShadow(e))}),e!==n&&e.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(x.pushLight(e),e.castShadow&&x.pushShadow(e))}),x.setupLights(),D!==null&&D.updateLights(x.state.lightsArray),ve=this.localClippingEnabled,_e=Je.init(this.clippingPlanes,ve),_e===!0&&Je.setGlobalState(this.clippingPlanes,t),D!==null&&Ye.render(x.state.shadowsArray,n,t);let r=new Set;return e.traverse(function(e){if(!(e.isMesh||e.isPoints||e.isLine||e.isSprite))return;let i=e.material;if(i){if(Array.isArray(i))for(let a=0;a<i.length;a++){let o=i[a];dt(o,n,t,e),r.add(o)}else dt(i,n,t,e),r.add(i)}}),x=C.pop(),D!==null&&D.renderEnd(),r},this.compileAsync=function(e,t,n=null){let r=this.compile(e,t,n);return new Promise(t=>{function n(){r.forEach(function(e){let t=I.get(e).currentProgram;(t===void 0||t.isReady())&&r.delete(e)}),r.size===0?t(e):setTimeout(n,10)}Pe.get(`KHR_parallel_shader_compile`)===null?setTimeout(n,10):n()})};let ft=null;function pt(e){ft&&ft(e)}function mt(){gt.stop()}function ht(){gt.start()}let gt=new yc;gt.setAnimationLoop(pt),typeof self<`u`&&gt.setContext(self),this.setAnimationLoop=function(e){ft=e,it.setAnimationLoop(e),e===null?gt.stop():gt.start()},it.addEventListener(`sessionstart`,mt),it.addEventListener(`sessionend`,ht),this.render=function(e,t){if(t!==void 0&&t.isCamera!==!0){z(`WebGLRenderer.render: camera is not an instance of THREE.Camera.`);return}if(E===!0)return;D!==null&&D.renderStart(e,t);let n=it.enabled===!0&&it.isPresenting===!0,r=w!==null&&(N===null||n)&&w.begin(T,N);if(e.matrixWorldAutoUpdate===!0&&e.updateMatrixWorld(),t.parent===null&&t.matrixWorldAutoUpdate===!0&&t.updateMatrixWorld(),it.enabled===!0&&it.isPresenting===!0&&(w===null||w.isCompositing()===!1)&&(it.cameraAutoUpdate===!0&&it.updateCamera(t),t=it.getCamera()),e.isScene===!0&&e.onBeforeRender(T,e,t,N),x=qe.get(e,C.length),x.init(t),x.state.textureUnits=L.getTextureUnits(),C.push(x),ye.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),t.isArrayCamera?ge.setFromArrayCamera(t):he.setFromProjectionMatrix(ye,Vt,t.reversedDepth),ve=this.localClippingEnabled,_e=Je.init(this.clippingPlanes,ve),b=Ke.get(e,S.length),b.init(),S.push(b),this.info.render.frame++,it.enabled===!0&&it.isPresenting===!0){let e=T.xr.getDepthSensingMesh();e!==null&&_t(e,t,-1/0,T.sortObjects)}_t(e,t,0,T.sortObjects),b.finish(),D!==null&&D.updateLights(x.state.lightsArray),T.sortObjects===!0&&b.sort(ue,de),Te=it.enabled===!1||it.isPresenting===!1||it.hasDepthSensing()===!1,Te&&Xe.addToRenderList(b,e),this.info.autoReset===!0&&this.info.reset(),_e===!0&&Je.beginShadows();let i=x.state.shadowsArray;if(Ye.render(i,e,t),_e===!0&&Je.endShadows(),(r&&w.hasRenderPass())===!1){let n=b.opaque,r=b.transmissive;if(x.setupLights(),t.isArrayCamera){let i=t.cameras;if(r.length>0)for(let t=0,a=i.length;t<a;t++)yt(n,r,e,i[t]);Te&&Xe.render(e);for(let t=0,n=i.length;t<n;t++){let n=i[t];vt(b,e,n,n.viewport)}}else r.length>0&&yt(n,r,e,t),Te&&Xe.render(e),vt(b,e,t)}N!==null&&M===0&&(L.updateMultisampleRenderTarget(N),L.updateRenderTargetMipmap(N)),r&&w.end(T),e.isScene===!0&&e.onAfterRender(T,e,t),tt.resetDefaultState(),ee=-1,te=null,C.pop(),C.length>0?(x=C[C.length-1],L.setTextureUnits(x.state.textureUnits),_e===!0&&Je.setGlobalState(T.clippingPlanes,x.state.camera)):x=null,S.pop(),b=S.length>0?S[S.length-1]:null,D!==null&&D.renderEnd()};function _t(e,t,n,r){if(e.visible===!1)return;if(e.layers.test(t.layers)){if(e.isGroup)n=e.renderOrder;else if(e.isLOD)e.autoUpdate===!0&&e.update(t);else if(e.isLight)x.pushLight(e),e.castShadow&&x.pushShadow(e);else if(e.isSprite){let i=t.isArrayCamera?ge:he;if(!e.frustumCulled||e.intersectsFrustum(i)){r&&xe.setFromMatrixPosition(e.matrixWorld).applyMatrix4(ye);let i=Ue.update(e),a=e.material;a.visible&&b.push(e,i,a,n,xe.z,null,t)}}else if(e.isMesh||e.isLine||e.isPoints){let i=t.isArrayCamera?ge:he;if(!e.frustumCulled||e.intersectsFrustum(i)){let i=Ue.update(e),a=e.material;if(r&&(e.boundingSphere===void 0?(i.boundingSphere===null&&i.computeBoundingSphere(),xe.copy(i.boundingSphere.center)):(e.boundingSphere===null&&e.computeBoundingSphere(),xe.copy(e.boundingSphere.center)),xe.applyMatrix4(e.matrixWorld).applyMatrix4(ye)),Array.isArray(a)){let r=i.groups;for(let o=0,s=r.length;o<s;o++){let s=r[o],c=a[s.materialIndex];c&&c.visible&&b.push(e,i,c,n,xe.z,s,t)}}else a.visible&&b.push(e,i,a,n,xe.z,null,t)}}}let i=e.children;for(let e=0,a=i.length;e<a;e++)_t(i[e],t,n,r)}function vt(e,t,n,r){let{opaque:i,transmissive:a,transparent:o}=e;x.setupLightsView(n),_e===!0&&Je.setGlobalState(T.clippingPlanes,n),r&&F.viewport(ne.copy(r)),i.length>0&&bt(i,t,n),a.length>0&&bt(a,t,n),o.length>0&&bt(o,t,n),F.buffers.depth.setTest(!0),F.buffers.depth.setMask(!0),F.buffers.color.setMask(!0),F.setPolygonOffset(!1)}function yt(e,t,n,r){if((n.isScene===!0?n.overrideMaterial:null)!==null)return;if(x.state.transmissionRenderTarget[r.id]===void 0){let e=Pe.has(`EXT_color_buffer_half_float`)||Pe.has(`EXT_color_buffer_float`);x.state.transmissionRenderTarget[r.id]=new Jn(1,1,{generateMipmaps:!0,type:e?Ae:we,minFilter:Ce,samples:Math.max(4,Fe.samples),stencilBuffer:i,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Fn.workingColorSpace})}let a=x.state.transmissionRenderTarget[r.id],o=r.viewport||ne;a.setSize(o.z*T.transmissionResolutionScale,o.w*T.transmissionResolutionScale);let s=T.getRenderTarget(),c=T.getActiveCubeFace(),l=T.getActiveMipmapLevel();T.setRenderTarget(a),T.getClearColor(ae),oe=T.getClearAlpha(),oe<1&&T.setClearColor(0xffffff,.5),T.clear(),Te&&Xe.render(n);let u=T.toneMapping;T.toneMapping=0;let d=r.viewport;if(r.viewport!==void 0&&(r.viewport=void 0),x.setupLightsView(r),_e===!0&&Je.setGlobalState(T.clippingPlanes,r),bt(e,n,r),L.updateMultisampleRenderTarget(a),L.updateRenderTargetMipmap(a),Pe.has(`WEBGL_multisampled_render_to_texture`)===!1){let e=!1;for(let i=0,a=t.length;i<a;i++){let{object:a,geometry:o,material:s,group:c}=t[i];if(s.side===2&&a.layers.test(r.layers)){let t=s.side;s.side=1,s.needsUpdate=!0,xt(a,n,r,o,s,c),s.side=t,s.needsUpdate=!0,e=!0}}e===!0&&(L.updateMultisampleRenderTarget(a),L.updateRenderTargetMipmap(a))}T.setRenderTarget(s,c,l),T.setClearColor(ae,oe),d!==void 0&&(r.viewport=d),T.toneMapping=u}function bt(e,t,n){let r=t.isScene===!0?t.overrideMaterial:null;for(let i=0,a=e.length;i<a;i++){let a=e[i],{object:o,geometry:s,group:c}=a,l=a.material;l.allowOverride===!0&&r!==null&&(l=r),o.layers.test(n.layers)&&xt(o,t,n,s,l,c)}}function xt(e,t,n,r,i,a){D!==null&&i.isNodeMaterial&&D.setObject(e,i),e.onBeforeRender(T,t,n,r,i,a),e.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,e.matrixWorld),e.normalMatrix.getNormalMatrix(e.modelViewMatrix),i.onBeforeRender(T,t,n,r,e,a),i.transparent===!0&&i.side===2&&i.forceSinglePass===!1?(i.side=1,i.needsUpdate=!0,T.renderBufferDirect(n,t,r,i,e,a),i.side=0,i.needsUpdate=!0,T.renderBufferDirect(n,t,r,i,e,a),i.side=2):T.renderBufferDirect(n,t,r,i,e,a),e.onAfterRender(T,t,n,r,i,a)}function St(e){let t=0;for(let n of e)n.texture!==null&&t++;return t}function Ct(e,t,n){t.isScene!==!0&&(t=Se);let r=I.get(e),i=x.state.lights,a=x.state.shadowsArray,o=i.state.version,s=We.getParameters(e,i.state,a,t,n,x.state.lightProbeGridArray),c=We.getProgramCacheKey(s),l=r.programs;r.environment=e.isMeshStandardMaterial||e.isMeshLambertMaterial||e.isMeshPhongMaterial?t.environment:null,r.fog=t.fog;let u=e.isMeshStandardMaterial||e.isMeshLambertMaterial&&!e.envMap||e.isMeshPhongMaterial&&!e.envMap;r.envMap=Le.get(e.envMap||r.environment,u),r.envMapRotation=r.environment!==null&&e.envMap===null?t.environmentRotation:e.envMapRotation,l===void 0&&(e.addEventListener(`dispose`,ct),l=new Map,r.programs=l,r.programVariants=new Map);let d=l.get(c);if(d!==void 0){if(r.currentProgram===d&&r.lightsStateVersion===o)return Et(e,s),d}else s.uniforms=We.getUniforms(e),D!==null&&e.isNodeMaterial&&D.build(e,n,s),e.onBeforeCompile(s,T),d=We.acquireProgram(s,c),l.set(c,d),r.uniforms=s.uniforms;let f=r.uniforms;return(!e.isShaderMaterial&&!e.isRawShaderMaterial||e.clipping===!0)&&(f.clippingPlanes=Je.uniform),Et(e,s),r.needsLights=kt(e),r.lightsStateVersion=o,r.needsLights&&(f.ambientLightColor.value=i.state.ambient,f.lightProbe.value=i.state.probe,f.sunLights.value=i.state.sun,f.sunLightShadows.value=i.state.sunShadow,f.directionalLights.value=i.state.directional,f.directionalLightShadows.value=i.state.directionalShadow,f.spotLights.value=i.state.spot,f.spotLightShadows.value=i.state.spotShadow,f.rectAreaLights.value=i.state.rectArea,f.ltc_1.value=i.state.rectAreaLTC1,f.ltc_2.value=i.state.rectAreaLTC2,f.pointLights.value=i.state.point,f.pointLightShadows.value=i.state.pointShadow,f.hemisphereLights.value=i.state.hemi,f.sunShadowMatrix.value=i.state.sunShadowMatrix,f.sunShadowCascade.value=i.state.sunShadowCascade,f.directionalShadowMatrix.value=i.state.directionalShadowMatrix,f.spotLightMatrix.value=i.state.spotLightMatrix,f.spotLightMap.value=i.state.spotLightMap,f.pointShadowMatrix.value=i.state.pointShadowMatrix),r.numLightProbeGrids=St(x.state.lightProbeGridArray),r.currentProgram=d,r.uniformsList=null,d}function wt(e,t,n,r,i){let a=I.get(e),o=a.currentProgram.id+`,`+r+`,`+i,s=a.programVariants.get(o);return s===void 0?(s=Ct(e,t,n),a.programVariants.set(o,s)):(a.currentProgram=s,a.uniformsList=null,a.outputColorSpace=r,a.toneMapping=i),s}function Tt(e){if(e.uniformsList===null){let t=e.currentProgram.getUniforms();e.uniformsList=du.seqWithValue(t.seq,e.uniforms)}return e.uniformsList}function Et(e,t){let n=I.get(e);n.outputColorSpace=t.outputColorSpace,n.batching=t.batching,n.batchingColor=t.batchingColor,n.instancing=t.instancing,n.instancingColor=t.instancingColor,n.instancingMorph=t.instancingMorph,n.skinning=t.skinning,n.morphTargets=t.morphTargets,n.morphNormals=t.morphNormals,n.morphColors=t.morphColors,n.morphTargetsCount=t.morphTargetsCount,n.numClippingPlanes=t.numClippingPlanes,n.numIntersection=t.numClipIntersection,n.vertexAlphas=t.vertexAlphas,n.vertexTangents=t.vertexTangents,n.toneMapping=t.toneMapping}function Dt(e,t,n,r,i){t.isScene!==!0&&(t=Se),L.resetTextureUnits();let a=t.fog,o=r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial?t.environment:null,s=N===null?T.outputColorSpace:N.isXRRenderTarget===!0?N.texture.colorSpace:Fn.workingColorSpace,c=r.isMeshStandardMaterial||r.isMeshLambertMaterial&&!r.envMap||r.isMeshPhongMaterial&&!r.envMap,l=Le.get(r.envMap||o,c),u=r.vertexColors===!0&&!!n.attributes.color&&n.attributes.color.itemSize===4,d=!!n.attributes.tangent&&(!!r.normalMap||r.anisotropy>0),f=!!n.morphAttributes.position,p=!!n.morphAttributes.normal,m=!!n.morphAttributes.color,h=0;r.toneMapped&&(N===null||N.isXRRenderTarget===!0)&&(h=T.toneMapping);let g=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,_=g===void 0?0:g.length,v=I.get(r),b=x.state.lights;if(_e===!0&&(ve===!0||e!==te)){let t=e===te&&r.id===ee;Je.setState(r,e,t)}let S=!1,C=!1;r.version===v.__version?v.needsLights&&v.lightsStateVersion!==b.state.version||i.isBatchedMesh&&v.batching===!1||!i.isBatchedMesh&&v.batching===!0||i.isBatchedMesh&&v.batchingColor===!0&&i._colorsTexture===null||i.isBatchedMesh&&v.batchingColor===!1&&i._colorsTexture!==null||i.isInstancedMesh&&v.instancing===!1||!i.isInstancedMesh&&v.instancing===!0||i.isSkinnedMesh&&v.skinning===!1||!i.isSkinnedMesh&&v.skinning===!0||i.isInstancedMesh&&v.instancingColor===!0&&i.instanceColor===null||i.isInstancedMesh&&v.instancingColor===!1&&i.instanceColor!==null||i.isInstancedMesh&&v.instancingMorph===!0&&i.morphTexture===null||i.isInstancedMesh&&v.instancingMorph===!1&&i.morphTexture!==null?S=!0:v.envMap===l?r.fog===!0&&v.fog!==a||v.numClippingPlanes!==void 0&&(v.numClippingPlanes!==Je.numPlanes||v.numIntersection!==Je.numIntersection)?S=!0:v.vertexAlphas===u&&v.vertexTangents===d&&v.morphTargets===f&&v.morphNormals===p&&v.morphColors===m&&v.morphTargetsCount===_&&v.numLightProbeGrids===St(x.state.lightProbeGridArray)?(v.outputColorSpace!==s||v.toneMapping!==h)&&(C=!0):S=!0:S=!0:(S=!0,v.__version=r.version);let w=v.currentProgram;(S===!0||C===!0)&&(w=C===!0?wt(r,t,i,s,h):Ct(r,t,i),D&&r.isNodeMaterial&&D.onUpdateProgram(r,w,v));let E=!1,O=!1,k=!1,A=w.getUniforms(),j=v.uniforms;if(F.useProgram(w.program)&&(E=!0,O=!0,k=!0),r.id!==ee&&(ee=r.id,O=!0),E||te!==e){F.buffers.depth.getReversed()&&e.reversedDepth!==!0&&(e._reversedDepth=!0,e.updateProjectionMatrix()),A.setValue(P,`projectionMatrix`,e.projectionMatrix),A.setValue(P,`viewMatrix`,e.matrixWorldInverse);let t=A.map.cameraPosition;t!==void 0&&t.setValue(P,be.setFromMatrixPosition(e.matrixWorld)),Fe.logarithmicDepthBuffer&&A.setValue(P,`logDepthBufFC`,2/(Math.log(e.far+1)/Math.LN2)),(r.isMeshPhongMaterial||r.isMeshToonMaterial||r.isMeshLambertMaterial||r.isMeshBasicMaterial||r.isMeshStandardMaterial||r.isShaderMaterial)&&A.setValue(P,`isOrthographic`,e.isOrthographicCamera===!0),te!==e&&(te=e,O=!0,k=!0)}if(v.needsLights&&(b.state.sunShadowMap.length>0&&A.setValue(P,`sunShadowMap`,b.state.sunShadowMap,L),b.state.directionalShadowMap.length>0&&A.setValue(P,`directionalShadowMap`,b.state.directionalShadowMap,L),b.state.spotShadowMap.length>0&&A.setValue(P,`spotShadowMap`,b.state.spotShadowMap,L),b.state.pointShadowMap.length>0&&A.setValue(P,`pointShadowMap`,b.state.pointShadowMap,L)),i.isSkinnedMesh){A.setOptional(P,i,`bindMatrix`),A.setOptional(P,i,`bindMatrixInverse`);let e=i.skeleton;e&&(e.boneTexture===null&&e.computeBoneTexture(),A.setValue(P,`boneTexture`,e.boneTexture,L))}i.isBatchedMesh&&(A.setOptional(P,i,`batchingTexture`),A.setValue(P,`batchingTexture`,i._matricesTexture,L),A.setOptional(P,i,`batchingIdTexture`),A.setValue(P,`batchingIdTexture`,i._indirectTexture,L),A.setOptional(P,i,`batchingColorTexture`),i._colorsTexture!==null&&A.setValue(P,`batchingColorTexture`,i._colorsTexture,L));let M=n.morphAttributes;if((M.position!==void 0||M.normal!==void 0||M.color!==void 0)&&Ze.update(i,n,w),(O||v.receiveShadow!==i.receiveShadow)&&(v.receiveShadow=i.receiveShadow,A.setValue(P,`receiveShadow`,i.receiveShadow)),(r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial)&&r.envMap===null&&t.environment!==null&&(j.envMapIntensity.value=t.environmentIntensity),j.dfgLUT!==void 0&&(j.dfgLUT.value=Od()),O){if(A.setValue(P,`toneMappingExposure`,T.toneMappingExposure),v.needsLights&&Ot(j,k),a&&r.fog===!0&&Ge.refreshFogUniforms(j,a),Ge.refreshMaterialUniforms(j,r,le,ce,x.state.transmissionRenderTarget[e.id]),v.needsLights&&v.numLightProbeGrids>0){let e=y,t=0;for(let n of x.state.lightProbeGridArray)n.texture!==null&&(e.textures[t]=n.texture,e.min[t]=n.boundingBox.min,e.max[t]=n.boundingBox.max,e.resolution[t]=n.resolution,t++);for(let n in e)e[n].length=t;j.probesSH.value=e.textures,j.probesMin.value=e.min,j.probesMax.value=e.max,j.probesResolution.value=e.resolution}du.upload(P,Tt(v),j,L)}if(r.isShaderMaterial&&r.uniformsNeedUpdate===!0&&(du.upload(P,Tt(v),j,L),r.uniformsNeedUpdate=!1),r.isSpriteMaterial&&A.setValue(P,`center`,i.center),A.setValue(P,`modelViewMatrix`,i.modelViewMatrix),A.setValue(P,`normalMatrix`,i.normalMatrix),A.setValue(P,`modelMatrix`,i.matrixWorld),r.uniformsGroups!==void 0){let e=r.uniformsGroups;for(let t=0,n=e.length;t<n;t++){let n=e[t];nt.update(n,w),nt.bind(n,w)}}return w}function Ot(e,t){e.ambientLightColor.needsUpdate=t,e.lightProbe.needsUpdate=t,e.sunLights.needsUpdate=t,e.sunLightShadows.needsUpdate=t,e.directionalLights.needsUpdate=t,e.directionalLightShadows.needsUpdate=t,e.pointLights.needsUpdate=t,e.pointLightShadows.needsUpdate=t,e.spotLights.needsUpdate=t,e.spotLightShadows.needsUpdate=t,e.rectAreaLights.needsUpdate=t,e.hemisphereLights.needsUpdate=t}function kt(e){return e.isMeshLambertMaterial||e.isMeshToonMaterial||e.isMeshPhongMaterial||e.isMeshStandardMaterial||e.isShadowMaterial||e.isShaderMaterial&&e.lights===!0}this.getActiveCubeFace=function(){return j},this.getActiveMipmapLevel=function(){return M},this.getRenderTarget=function(){return N},this.setRenderTargetTextures=function(e,t,n){let r=I.get(e);r.__autoAllocateDepthBuffer=e.resolveDepthBuffer===!1,r.__autoAllocateDepthBuffer===!1&&(r.__useRenderToTexture=!1),I.get(e.texture).__webglTexture=t,I.get(e.depthTexture).__webglTexture=r.__autoAllocateDepthBuffer?void 0:n,r.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(e,t){let n=I.get(e);n.__webglFramebuffer=t,n.__useDefaultFramebuffer=t===void 0},this.setRenderTarget=function(e,t=0,n=0){N=e,j=t,M=n;let r=null,i=!1,a=!1;if(e){let o=I.get(e);if(o.__useDefaultFramebuffer!==void 0){F.bindFramebuffer(P.FRAMEBUFFER,o.__webglFramebuffer),ne.copy(e.viewport),re.copy(e.scissor),ie=e.scissorTest,F.viewport(ne),F.scissor(re),F.setScissorTest(ie),ee=-1;return}if(o.__webglFramebuffer===void 0)L.setupRenderTarget(e);else if(o.__hasExternalTextures)L.rebindTextures(e,I.get(e.texture).__webglTexture,I.get(e.depthTexture).__webglTexture);else if(e.depthBuffer){let t=e.depthTexture;if(o.__boundDepthTexture!==t){if(t!==null&&I.has(t)&&(e.width!==t.image.width||e.height!==t.image.height))throw Error(`THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.`);L.setupDepthRenderbuffer(e)}}let s=e.texture;(s.isData3DTexture||s.isDataArrayTexture||s.isCompressedArrayTexture)&&(a=!0);let c=I.get(e).__webglFramebuffer;e.isWebGLCubeRenderTarget?(r=Array.isArray(c[t])?c[t][n]:c[t],i=!0):r=e.samples>0&&L.useMultisampledRTT(e)===!1?I.get(e).__webglMultisampledFramebuffer:Array.isArray(c)?c[n]:c,ne.copy(e.viewport),re.copy(e.scissor),ie=e.scissorTest}else ne.copy(fe).multiplyScalar(le).floor(),re.copy(pe).multiplyScalar(le).floor(),ie=me;if(n!==0&&(r=O),F.bindFramebuffer(P.FRAMEBUFFER,r)&&F.drawBuffers(e,r),F.viewport(ne),F.scissor(re),F.setScissorTest(ie),i){let r=I.get(e.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_CUBE_MAP_POSITIVE_X+t,r.__webglTexture,n)}else if(a){let r=t;for(let t=0;t<e.textures.length;t++){let i=I.get(e.textures[t]);P.framebufferTextureLayer(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0+t,i.__webglTexture,n,r)}}else if(e!==null&&n!==0){let t=I.get(e.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,t.__webglTexture,n)}ee=-1};function At(e){let t=I.get(e);return(t.__readFormat!==e.format||t.__readType!==e.type)&&(t.__readFormat=e.format,t.__readType=e.type,t.__formatReadable=Fe.textureFormatReadable(e.format),t.__typeReadable=Fe.textureTypeReadable(e.type)),t}this.readRenderTargetPixels=function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget)){z(`WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);return}let c=I.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o],Array.isArray(c)&&(c=c[0])),c){F.bindFramebuffer(P.FRAMEBUFFER,c);try{let o=e.textures[s],c=o.format,l=o.type;e.textures.length>1&&P.readBuffer(P.COLOR_ATTACHMENT0+s);let u=At(o);if(u.__formatReadable===!1){z(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.`);return}if(u.__typeReadable===!1){z(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.`);return}t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i&&P.readPixels(t,n,r,i,et.convert(c),et.convert(l),a)}finally{let e=N===null?null:I.get(N).__webglFramebuffer;F.bindFramebuffer(P.FRAMEBUFFER,e)}}},this.readRenderTargetPixelsAsync=async function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget))throw Error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);let c=I.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o],Array.isArray(c)&&(c=c[0])),c){if(t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i){F.bindFramebuffer(P.FRAMEBUFFER,c);let o=e.textures[s],l=o.format,u=o.type;e.textures.length>1&&P.readBuffer(P.COLOR_ATTACHMENT0+s);let d=At(o);if(d.__formatReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.`);if(d.__typeReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.`);let f=P.createBuffer();P.bindBuffer(P.PIXEL_PACK_BUFFER,f),P.bufferData(P.PIXEL_PACK_BUFFER,a.byteLength,P.STREAM_READ),P.readPixels(t,n,r,i,et.convert(l),et.convert(u),0),P.bindBuffer(P.PIXEL_PACK_BUFFER,null);let p=N===null?null:I.get(N).__webglFramebuffer;F.bindFramebuffer(P.FRAMEBUFFER,p);let m=P.fenceSync(P.SYNC_GPU_COMMANDS_COMPLETE,0);return P.flush(),await Xt(P,m,4),P.bindBuffer(P.PIXEL_PACK_BUFFER,f),P.getBufferSubData(P.PIXEL_PACK_BUFFER,0,a),P.bindBuffer(P.PIXEL_PACK_BUFFER,null),P.deleteBuffer(f),P.deleteSync(m),a}throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.`)}},this.copyFramebufferToTexture=function(e,t=null,n=0){let r=2**-n,i=Math.floor(e.image.width*r),a=Math.floor(e.image.height*r),o=t===null?0:t.x,s=t===null?0:t.y;L.setTexture2D(e,0),P.copyTexSubImage2D(P.TEXTURE_2D,n,0,0,o,s,i,a),F.unbindTexture()},this.copyTextureToTexture=function(e,t,n=null,r=null,i=0,a=0){let o,s,c,l,u,d,f,p,m,h=e.isCompressedTexture?e.mipmaps[a]:e.image;if(n!==null)o=n.max.x-n.min.x,s=n.max.y-n.min.y,c=n.isBox3?n.max.z-n.min.z:1,l=n.min.x,u=n.min.y,d=n.isBox3?n.min.z:0;else{let t=2**-i;o=Math.floor(h.width*t),s=Math.floor(h.height*t),c=e.isDataArrayTexture?h.depth:e.isData3DTexture?Math.floor(h.depth*t):1,l=0,u=0,d=0}r===null?(f=0,p=0,m=0):(f=r.x,p=r.y,m=r.z);let g=et.convert(t.format),_=et.convert(t.type),v;t.isData3DTexture?(L.setTexture3D(t,0),v=P.TEXTURE_3D):t.isDataArrayTexture||t.isCompressedArrayTexture?(L.setTexture2DArray(t,0),v=P.TEXTURE_2D_ARRAY):(L.setTexture2D(t,0),v=P.TEXTURE_2D),F.activeTexture(P.TEXTURE0),F.pixelStorei(P.UNPACK_FLIP_Y_WEBGL,t.flipY),F.pixelStorei(P.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),F.pixelStorei(P.UNPACK_ALIGNMENT,t.unpackAlignment);let y=F.getParameter(P.UNPACK_ROW_LENGTH),b=F.getParameter(P.UNPACK_IMAGE_HEIGHT),x=F.getParameter(P.UNPACK_SKIP_PIXELS),S=F.getParameter(P.UNPACK_SKIP_ROWS),C=F.getParameter(P.UNPACK_SKIP_IMAGES);F.pixelStorei(P.UNPACK_ROW_LENGTH,h.width),F.pixelStorei(P.UNPACK_IMAGE_HEIGHT,h.height),F.pixelStorei(P.UNPACK_SKIP_PIXELS,l),F.pixelStorei(P.UNPACK_SKIP_ROWS,u),F.pixelStorei(P.UNPACK_SKIP_IMAGES,d);let w=e.isDataArrayTexture||e.isData3DTexture,T=t.isDataArrayTexture||t.isData3DTexture;if(e.isDepthTexture){let n=I.get(e),r=I.get(t),h=I.get(n.__renderTarget),g=I.get(r.__renderTarget);F.bindFramebuffer(P.READ_FRAMEBUFFER,h.__webglFramebuffer),F.bindFramebuffer(P.DRAW_FRAMEBUFFER,g.__webglFramebuffer);for(let n=0;n<c;n++)w&&(P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,I.get(e).__webglTexture,i,d+n),P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,I.get(t).__webglTexture,a,m+n)),P.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,P.DEPTH_BUFFER_BIT,P.NEAREST);F.bindFramebuffer(P.READ_FRAMEBUFFER,null),F.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else if(i!==0||e.isRenderTargetTexture||I.has(e)){let n=I.get(e),r=I.get(t);F.bindFramebuffer(P.READ_FRAMEBUFFER,k),F.bindFramebuffer(P.DRAW_FRAMEBUFFER,A);for(let e=0;e<c;e++)w?P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,n.__webglTexture,i,d+e):P.framebufferTexture2D(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,n.__webglTexture,i),T?P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,r.__webglTexture,a,m+e):P.framebufferTexture2D(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,r.__webglTexture,a),i===0?T?P.copyTexSubImage3D(v,a,f,p,m+e,l,u,o,s):P.copyTexSubImage2D(v,a,f,p,l,u,o,s):P.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,P.COLOR_BUFFER_BIT,P.NEAREST);F.bindFramebuffer(P.READ_FRAMEBUFFER,null),F.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else T?e.isDataTexture||e.isData3DTexture?P.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h.data):t.isCompressedArrayTexture?P.compressedTexSubImage3D(v,a,f,p,m,o,s,c,g,h.data):P.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h):e.isDataTexture?P.texSubImage2D(P.TEXTURE_2D,a,f,p,o,s,g,_,h.data):e.isCompressedTexture?P.compressedTexSubImage2D(P.TEXTURE_2D,a,f,p,h.width,h.height,g,h.data):P.texSubImage2D(P.TEXTURE_2D,a,f,p,o,s,g,_,h);F.pixelStorei(P.UNPACK_ROW_LENGTH,y),F.pixelStorei(P.UNPACK_IMAGE_HEIGHT,b),F.pixelStorei(P.UNPACK_SKIP_PIXELS,x),F.pixelStorei(P.UNPACK_SKIP_ROWS,S),F.pixelStorei(P.UNPACK_SKIP_IMAGES,C),a===0&&t.generateMipmaps===!0&&t.mipmapsAutoUpdate===!0&&P.generateMipmap(v),F.unbindTexture()},this.initRenderTarget=function(e){I.get(e).__webglFramebuffer===void 0&&L.setupRenderTarget(e)},this.initTexture=function(e){e.isCubeTexture?L.setTextureCube(e,0):e.isData3DTexture?L.setTexture3D(e,0):e.isDataArrayTexture||e.isCompressedArrayTexture?L.setTexture2DArray(e,0):L.setTexture2D(e,0),F.unbindTexture()},this.resetState=function(){j=0,M=0,N=null,F.reset(),tt.reset()},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}get coordinateSystem(){return Vt}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Fn._getDrawingBufferColorSpace(e),t.unpackColorSpace=Fn._getUnpackColorSpace()}},J=Math.PI,Ad=J*2,Y=(e,t=0,n=0,r=0)=>{let i=new wr;return i.position.set(t,n,r),e.add(i),i},X=(e,t,n,r=0,i=0,a=0)=>{let o=new ha(t,n);return e.add(o),o.position.set(r,i,a),o};function jd(e,t,n){let r=document.createElement(`canvas`);r.width=e,r.height=t,n(r.getContext(`2d`),e,t);let i=new _o(r);return i.colorSpace=Pt,i.anisotropy=4,i}async function Md(){let e=[`art/boards`,`art/arcade`,`art/tower`,`art/clouds`,`surfaces/road_diff`,`surfaces/road_nor_gl`,`surfaces/wall_diff`,`surfaces/steel_diff`,`art/dawn`],t=new As,[n,r,i,a,o,c,l,u,d]=await Promise.all(e.map(async(e,n)=>{let r=await t.loadAsync(`./`+e+`.webp`);return n!==5&&(r.colorSpace=Pt),r.wrapT=r.wrapS=he,r.anisotropy=4,r})),f=[`潮汐`,`电台`,`夜航`,`修理`,`花屿`,`義体`,`無眠`,`海風`,`雾港`,`藍調`,`音像`,`渡口`,`茶屋`,`回声`,`鐵砂`,`劇場`],p=jd(2048,1024,(e,t,n)=>{for(let t=0;t<16;t++){e.save(),e.translate(t%8*256,t<8?0:512),e.fillStyle=`#06080e`,e.fillRect(0,0,256,512),e.strokeStyle=`#dddddd`,e.lineWidth=5,e.strokeRect(14,14,228,484),e.textAlign=`center`,e.fillStyle=`white`,e.font=`900 180px PingFang SC, sans-serif`;for(let n=0;n<2;n++)e.fillText(f[t][n],128,220+n*190);e.font=`600 26px monospace`,e.fillText(`TF — `+String(t+1).padStart(2,`0`),128,465),e.restore()}});return{ad:n,shop:r,facade:i,sky:a,sunrise:d,road:o,norm:c,steel:u,wall:l,type:p,glow:jd(128,128,e=>{let t=e.createRadialGradient(64,64,0,64,64,64);for(let[e,n]of[[0,1],[.17,.6],[.54,.17],[1,0]])t.addColorStop(e,`rgba(255,255,255,`+n+`)`);e.fillStyle=t,e.fillRect(0,0,128,128)}),murk:jd(256,256,e=>{let t=s(32);for(let n=0;n<130;n++){let n=128+(t()-.5)*100,r=128+(t()-.5)*110,i=t()*45+20,a=e.createRadialGradient(n,r,0,n,r,i);a.addColorStop(0,`#ffffff22`),a.addColorStop(1,`#ffffff00`),e.fillStyle=a,e.fillRect(0,0,256,256)}}),mat:new Ho({uniforms:{ad:{value:n},shop:{value:r},face:{value:i},signs:{value:p},steel:{value:u},wall:{value:l},clock:{value:0},phases:{value:new V(2,0,0)},dusk:{value:new W(4548217)},lux:{value:1},morning:{value:0}},vertexShader:`
  attribute vec4 sheet;
  varying vec4 spec;
  varying vec3 tint, n, wp;
  varying vec2 st;
  void main(){
    vec4 w=modelMatrix*instanceMatrix*vec4(position,1.);
    wp=w.xyz;spec=sheet;tint=instanceColor;
    n=normalize(mat3(modelMatrix*instanceMatrix)*normal);
    st=sheet.x>44.5&&sheet.x<45.5?position.zy:uv;
    gl_Position=projectionMatrix*viewMatrix*w;
  }`,fragmentShader:`
  varying vec4 spec;
  varying vec3 tint,n,wp;
  varying vec2 st;
  uniform sampler2D ad,shop,face,signs,steel,wall;
  uniform vec3 dusk, phases;
  uniform float clock,lux,morning;
  float rn(vec2 p){return fract(sin(dot(mod(p,876.5),vec2(41.21,27.17)))*18732.73);}
  vec2 tile(float i,vec2 grid){
    vec2 base=vec2(mod(i,grid.x),grid.y-1.-floor(i/grid.x));
    return (base+clamp(st,.008,.992))/grid;
  }
  void main(){
    float k=spec.x;
    float d=length(cameraPosition-wp);
    vec3 N=normalize(n);
    vec2 p=abs(N.y)>.55?wp.xz:vec2(wp.x+wp.z,wp.y);
    vec3 moon=vec3(.26,.49,.68)*(.6+.4*max(0.,dot(N,normalize(vec3(-.6,.7,.3)))));
    vec3 c=tint;
    if(k<.5){
      c*=(moon+vec3(.085,.07,.055))*(.75+.25*max(N.y,0.));
    }else if(k<1.5){
      c*=spec.w*lux;
    }else if(k<2.5){
      vec2 uv=st*vec2(max(1.,round(spec.y/28.)),max(1.,round(spec.z/27.)));
      c*=texture2D(face,uv).rgb*1.44+.004*moon;
      c*=.82+.23*N.z;
    }else if(k<3.5){
      vec2 uv=p/vec2(2.05,3.35);
      float lit=rn(floor(uv));
      vec2 s=fract(uv);
      float glass=smoothstep(.04,.09,s.x)*(1.-smoothstep(.89,.94,s.x))*step(.19,s.y)*step(s.y,.87);
      float frames=step(.965,s.y)+.6*step(.964,s.x);
      float f=1.-smoothstep(125.,380.,d);
      c=tint*(.035+.048*glass+.028*frames*f)*moon+vec3(.001,.004,.006);
      c+=glass*step(.74,lit)*mix(vec3(.09,.38,.48),vec3(.94,.48,.17),step(.9,lit))*(.45+.4*lit)*(.56+.44*step(.67,s.y));
      c+=vec3(.002,.006,.009)*step(.76,s.y);
    }else if(k<7.5){
      c*=texture2D(ad,tile(k-4.,vec2(2.))).rgb*spec.w;
      c*=.93+.066*sin(st.y*880.+clock*3.)*(1.-smoothstep(15.,45.,d));
    }else if(k<11.5){
      c*=texture2D(shop,tile(k-8.,vec2(2.))).rgb*spec.w;
    }else if(k<27.5){
      c*=texture2D(signs,tile(k-12.,vec2(8.,2.))).rgb*spec.w;
    }else if(k>45.5){
      // Satin weave on interior panels. Fade the filaments below pixel size.
      vec2 cell=st*max(vec2(.16),spec.yz)*91.;
      float detail=1.-smoothstep(.25,.81,length(fwidth(cell)));
      float weave=cos(3.14159*(cell.x+cell.y))*.19+sin(6.28318*cell.x)*.107;
      vec3 eye=normalize(cameraPosition-wp);
      float edge=pow(1.-clamp(abs(dot(N,eye)),0.,1.),3.);
      vec3 R=reflect(-eye,N);
      float sheen=pow(max(0.,dot(R,normalize(vec3(.6,.5,-.23)))),10.);
      c=tint*(.51+weave*detail+.32*max(.0,N.y)+.16*morning);
      c+=vec3(.013,.025,.038)*edge+vec3(.02,.026,.033)*sheen;
      c+=vec3(.009,.004,.003)*smoothstep(.22,.55,R.y);
    }else if(k>43.5){
      vec3 v=normalize(cameraPosition-wp);
      float rim=pow(1.-abs(dot(N,v)),2.);
      c=c*(.24+.24*max(.0,N.y)+.18*max(.0,-N.z))+.35*rim*vec3(.41,.78,1.);
      c+=vec3(.67,.31,.087)*(.24+.27*max(.0,-N.y))*smoothstep(.03,.07,abs(N.x));
      if(k>44.5){
        float rib=step(.93,fract(st.x/3.72))+.45*step(.932,fract(st.y/1.338));
        c*=.62+.62*texture2D(steel,st*.14).r-.129*rib;
        float trim=st.y+cos(st.x*.061)*2.39;
        c+=vec3(.68,.56,.29)*(1.-smoothstep(.016,.099,abs(trim-4.37)));
      }
    }else if(k>42.5){
      c*=spec.w*(.28+.72*smoothstep(.36,.97,sin(wp.y*1.33+wp.z*.37+clock*2.8)));
    }else if(k>41.5){
      float leaf=rn(floor(wp.xz*18.)+floor(wp.y*19.));
      float petals=texture2D(wall,vec2(wp.x+wp.z*.78,wp.y)*.55).r;
      float pink=.19+.171*N.y-.108*N.x+.38*leaf+.17*petals;
      if(leaf<.076)discard;
      c*=pink;
      c+=vec3(.22,.031,.012)*(.33+.67*max(.0,-N.y))*(.2+.8*leaf);
      c+=vec3(.49,.36,.24)*step(.9,leaf);
    }else if(k>40.5){
      vec3 R=reflect(normalize(wp-cameraPosition),N);
      vec2 uv=vec2(atan(R.z,R.x)*.31,R.y*.51)+wp.xz*.011;
      c=tint*(vec3(.076,.172,.201)+texture2D(face,fract(uv)).rgb*.55);
      float bars=step(.92,fract(wp.y*.315));
      c+=vec3(.045,.123,.15)*bars+vec3(.25,.55,.74)*pow(max(0.,dot(R,normalize(vec3(-.5,.54,.37)))),12.);
    }else if(k>38.5){
      vec3 view=normalize(cameraPosition-wp);
      vec3 R=reflect(-view,N);
      vec2 uv=fract(vec2(atan(R.z,R.x)*.31,asin(clamp(R.y,-1.,1.))*.55)+wp.xy*.008+wp.z*.002);
      float fres=pow(1.-clamp(dot(view,N),0.,1.),3.);
      vec3 glint=texture2D(face,uv).rgb;
      glint+=vec3(.33,.51,.68)*smoothstep(.07,.6,R.y);
      if(k<39.5){
        c=c*.36+glint*(.26+fres*.89)+vec3(.003,.012,.014);
        c+=vec3(.054,.11,.145)*smoothstep(.84,.96,cos(uv.y*31.));
      }else{
        c=c*(.19+.38*max(0.,N.y)+.11*N.x)+glint*(.18+.57*fres);
        c+=vec3(.42,.62,.79)*pow(max(0.,dot(R,normalize(vec3(.39,.86,.61)))),28.);
      }
    }else if(k>32.5){
      bool closed=phases.z>.5&&max(abs(wp.x-96.),abs(wp.z+96.))<107.;
      float lit=closed?0.:(k>35.5?phases.y:phases.x);
      c*=abs(mod(k-33.,3.)-lit)<.5?3.4:.035;
    }else if(k>31.5){
      float pat=texture2D(steel,st*max(vec2(.3),spec.yz*1.6)).g;
      vec3 V=normalize(cameraPosition-wp);
      float rim=pow(1.-abs(dot(N,V)),2.8);
      c*=vec3(.48,.48,.52)*(.74+1.33*pat)*(.31+.69*smoothstep(-.88,.93,N.y));
      c+=rim*(.029+pat*.35)*(N.x>0.?vec3(.32,.73,.98):vec3(1.,.41,.16));
      c+=vec3(.067,.047,.034)*pow(max(0.,dot(reflect(-V,N),normalize(vec3(.44,.8,.39)))),12.);
    }else if(k>29.5){
      float grain=texture2D(steel,p*vec2(.62,.23)).g;
      float z=wp.z-(wp.z>0.?128.:-329.);
      float y=wp.y-(wp.z>0.?48.:72.);
      vec3 l=vec3(-21.5-wp.x,3.18-y,2.7-z);
      vec3 r=vec3(-28.-wp.x,3.32-y,-3.44-z);
      vec3 a=vec3(-25.-wp.x,4.9-y,-z);
      vec3 v=normalize(cameraPosition-wp);
      vec3 warm=wp.z>0.?vec3(1.,.57,.26):vec3(.39,.78,1.);
      float irradiance=.2+1.8*(.18+max(0.,dot(N,normalize(l))))/(1.+.3*dot(l,l));
      irradiance+=2.1*(.18+max(0.,dot(N,normalize(r))))/(1.+.29*dot(r,r));
      irradiance+=.65*max(0.,dot(N,normalize(a)))/(1.+.04*dot(a,a));
      vec3 R=reflect(-v,N);
      float glint=pow(max(0.,dot(R,normalize(r))),31.)+pow(max(0.,dot(R,normalize(l))),35.);
      float rim=pow(1.-min(1.,abs(dot(N,v))),3.);
      vec2 led=vec2(mod(wp.x+2.,3.)-1.5,z-sign(z)*5.7);
      float edge=exp(-length(led*vec2(.45,1.2)));
      float rough=clamp(.3+grain*2.,.52,1.7);
      if(k>30.5){
        rough*=.74+.5*texture2D(wall,wp.xz*vec2(.1,.8)).r;
        rough*=mix(.2,1.,smoothstep(.0,.009,abs(fract(wp.z*2.9)-.5)));
        float occl=1.-smoothstep(.74,1.33,max(abs((wp.x+21.3)/3.),abs((z-3.53)/1.86)));
        occl+=1.-smoothstep(.78,1.46,max(abs((wp.x+28.)/3.1),abs((z+4.26)/1.22)));
        irradiance*=1.-.8*occl;
        glint+=.23*pow(max(0.,dot(R,normalize(a))),32.);
      }
      c=c*rough*(irradiance*warm+.16*moon+edge*.68*warm);
      c+=rough*(.075*moon*rim+warm*(glint*.16+.006*edge));
    }else{
      float pat=texture2D(steel,p*.39).g;
      if(k>28.5)pat=texture2D(wall,p*.17).r;
      c*=moon*(.38+pat*2.)+vec3(.026,.019,.014);
      c+=pow(1.-abs(dot(N,normalize(cameraPosition-wp))),4.)*.038*moon;
    }
    if(k>1.5&&k<28.){
      c*=smoothstep(0.,.6,wp.y)*.45+.55;
    }
    if(morning>.001&&abs(k-1.)>.4&&k>-.5&&k<45.5){
      vec3 view=normalize(cameraPosition-wp);
      vec3 sun=normalize(vec3(.123,.24,-1.));
      float side=max(0.,dot(N,sun));
      float bounce=smoothstep(7.,93.,wp.y);
      float soft=pow(max(.0,dot(sun,reflect(-view,N))),9.);
      float lit=.2+.8*bounce;
      vec3 shaft=vec3(.96,.39,.201)*side*lit;
      vec3 warm=c*(.945+.39*bounce+shaft)+vec3(.038,.031,.052)*(.41+.66*bounce)+shaft*.24;
      warm+=vec3(1.,.47,.123)*soft*(.061+.42*bounce);
      c=mix(c,warm,morning*.864);
    }
    float altitude=smoothstep(32.,224.,cameraPosition.y);
    float fog=1.-exp(-d*(.0028+.0017*exp(-max(wp.y,0.)*.06))*(1.-.37*altitude));
    fog=clamp(fog*1.13-.023,0.,1.);
    c=mix(c,dusk,fog*fog*(2.-fog));
    gl_FragColor=vec4(c,1.);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
  }`})}}var Nd={box:new xo,drum:new wo(.5,.5,1,12),sphere:new Mo(.5,12,9),panel:new Ao,saucer:new wo(.5,.415,1,48),column:new wo(.5,.5,1,48),taper:new wo(.104,.5,1,20),ring:new No(.5,.011,5,60),crown:new Do(.5,0),gem:new ko(.5,0)},Pd=new Cr,Fd=new W,Z=class{constructor(){this.data=new Map,this.count=0}piece(e,t,n,r,i,a,o,s,c=0,l=0,u=0,d=0,f=1){this.data.has(e)||this.data.set(e,[]),Pd.position.set(t,n,r),Pd.scale.set(i,a,o),Pd.rotation.set(u,l,d,`YXZ`),Pd.updateMatrix(),this.data.get(e).push([Pd.matrix.clone(),s,c,i,a,f]),this.count++}box(...e){this.piece(`box`,...e)}cyl(...e){this.piece(`drum`,...e)}ball(...e){this.piece(`sphere`,...e)}light(e,t,n,r,i,a,o,s=2.5,c=0,l=0,u=0){this.piece(`box`,e,t,n,r,i,a,o,1,c,l,u,s)}card(e,t,n,r,i,a,o,s=0,c=1){this.piece(`panel`,e,t,n,r,i,1,a,o,s,0,0,c)}line(e,t,n,r,i,a,o,s,c=0,l=1){let u=r-e,d=i-t,f=a-n,p=Math.hypot(u,d,f);this.piece(`box`,(e+r)*.5,(t+i)*.5,(n+a)*.5,o,o,p,s,c,Math.atan2(u,f),-Math.asin(d/p),0,l)}cable(e,t,n,r,i,a,o,s,c=1054754){let l=e,u=t,d=n;for(let f=1;f<=14;f++){let p=f/14,m=e+(r-e)*p,h=t+(i-t)*p-4*o*p*(1-p),g=n+(a-n)*p;this.line(l,u,d,m,h,g,s,c,28),l=m,u=h,d=g}}bake(e,t){let n=Y(e);for(let[e,r]of this.data){let i=(Nd[e]??e).clone(),a=new Va(i,t,r.length),o=new Float32Array(r.length*4);r.forEach(([e,t,n,r,i,s],c)=>{a.setMatrixAt(c,e),a.setColorAt(c,Fd.set(t)),o.set([n,r,i,s],c*4)}),i.setAttribute(`sheet`,new Na(o,4)),a.computeBoundingSphere(),n.add(a)}return this.data.clear(),n}};function Q(e,t,n,r,i,a,o,s,c=.5,l=!0){let u=new Zi(new Li({map:t,color:s,transparent:!0,depthWrite:!1,opacity:c,blending:l?2:1}));return u.position.set(n,r,i),u.scale.set(a,o,1),e.add(u),u}function Id(e,t,n,r){let i=[];for(let a of new Set(n.flatMap(e=>[...e.data.keys()]))){let o=n.map(e=>e.data.get(a)??[]),s=r*Math.max(...o.map(e=>e.length)),c=(Nd[a]??a).clone(),l=new Va(c,t,s),u=new Na(new Float32Array(s*4),4);c.setAttribute(`sheet`,u),l.setColorAt(0,Fd);for(let e of[l.instanceMatrix,l.instanceColor,u])e.setUsage(Bt);l.frustumCulled=!1,e.add(l),i.push({variants:o,o:l,sheet:u})}let a=new U,o=0;return{begin(){o=0;for(let{o:e}of i)e.count=0},add(e,t,n){if(!(o>=r)){o++;for(let{o:r,variants:o,sheet:s}of i)for(let[i,c,l,u,d,f]of o[e]){let e=r.count++;r.setMatrixAt(e,a.multiplyMatrices(t,i)),r.setColorAt(e,Fd.set(c<0?n[-c-1]:c)),s.setXYZW(e,l,u,d,f)}}},flush(){for(let{o:e,sheet:t}of i)if(e.visible=e.count!==0,e.visible)for(let n of[e.instanceMatrix,e.instanceColor,t])n.clearUpdateRanges(),n.addUpdateRange(0,e.count*n.itemSize),n.needsUpdate=!0}}}function Ld(e){let t=[],n=[];for(let[n,r,i,a,o]of e){let e=[[-r*.965,i],[-r,i+(a-i)*.68],[-r*.925,a-.048],[-o,a],[o,a],[r*.925,a-.048],[r,i+(a-i)*.68],[r*.965,i]];for(let[r,i]of e)t.push(r,i,n)}for(let t=0;t<e.length-1;t++)for(let e=0;e<8;e++){let r=t*8+e,i=t*8+(e+1)%8;n.push(r,r+8,i,r+8,i+8,i)}for(let t=1,r=(e.length-1)*8;t<7;t++)n.push(0,t,t+1,r,r+t+1,r+t);let r=new Ei;r.setAttribute(`position`,new G(t,3)),r.setIndex(n);let i=r.toNonIndexed();return i.computeVertexNormals(),i}var Rd=790552,zd=2438212,Bd=8491164,Vd=0xd7e1dc,Hd=0xff200b,Ud=5630719,Wd=(e,t=1)=>new K({color:new W(e).multiplyScalar(t)});function Gd(e,t,n,r,i){let a=fe[n],o=Y(e),s=new Z,c=a.trim,l=[1.164,1.238,1.094][n],u=[1.075,1.026,1.121][n],d=n===2,f=n===1,p=(e,t,n)=>s.piece(Ld(e),0,0,0,1,1,1,t,n);p([[-2.49,.739,.158,.345,.4],[-2.35,.977,.131,.493,.572],[-1.82,u,.176,.659,.68],[-1.34,u,.19,.719,.72],[-.815,.977,.158,.664,.75],[.04,.935,.149,.64,.824],[.713,1.029,.13,.681,.73],[1.312,u+.021,.165,.796,.76],[1.81,u,.199,.779,.816],[2.363,1.028,.24,.687,.94]],r,40),p([[-1.315,.608,.617,.676,.469],[-.61,.732,.56,l-.13,.596],[-.23,.812,.582,l-.016,.63],[.364,.809,.551,l,.635],[.89,.803,.588,l-.119,.571],[1.536,.743,.617,.829,.587]],5149621,39),p([[-.407,.625,l-.084,l-.019,.53],[-.037,.653,l-.05,l+.028,.48],[.424,.631,l-.04,l+.021,.47],[.864,.62,l-.174,l-.063,.51],[1.65,.786,.661,.835,.57]],r,40),p([[.432,.496,l-.067,l+.034,.443],[.88,.545,l-.139,l-.042,.49],[1.686,.598,.685,.84,.54]],zd,39),p([[-2.56,.765,.071,.146,.699],[-2.378,1.045,.08,.164,.897],[-1.73,1.083,.092,.171,.934],[1.974,1.106,.091,.179,.901],[2.4,1.024,.12,.19,.863]],Rd,32),s.box(0,.274,-2.411,1.276,.231,.238,Rd,32),s.light(0,.325,-2.541,.217,.026,.023,Ud,3.7);for(let e=0;e<12;e++)s.box((e-5.5)*.088,.206,-2.531,.016,.128,.04,zd,32,0,0,.16);s.box(0,.452,2.363,2.027,.438,.112,Rd,32),s.box(0,.62,2.411,1.97,.152,.061,zd,32),s.box(0,.343,2.418,1.412,.17,.052,Rd,28),s.box(0,.754,1.98,1.602,.077,.736,r,40,0,.082);for(let e=0;e<7;e++)s.box(0,l+.007-(l-.822)*e/6,.67+.162*e,1.057,.044,.092,Rd,32,0,.25);for(let e=-4;e<=4;e++)s.box(e*.158,.183,2.201,.024,.207,.644,zd,32,0,-.179),s.box(e*.111,.481,2.429,.051,.061,.035,Bd,32,0,0,-.39);let m=[],h=[],g=[];for(let e of[-1,1]){s.line(e*.518,.69,-1.17,e*.551,l-.006,-.266,.054,r,40),s.line(e*.634,l-.018,-.256,e*.611,l-.016,.481,.052,c,40),s.line(e*.616,l-.019,.44,e*.841,.724,1.369,.145,r,40),s.line(e*.826,.636,-.86,e*.824,.657,.658,.048,Rd,28),s.line(e*.783,.797,-.661,e*1.063,.838,-.53,.047,zd,32),s.box(e*1.049,.868,-.539,.26,.108,.151,r,40,e*.19),s.light(e*1.072,.866,-.622,.13,.027,.026,0xfff1dc,1.42),s.box(e*1.009,.212,.073,.132,.181,2.323,c,40,e*.035),s.line(e*1.062,.22,.794,e*1.049,.61,1.051,.18,Rd,32),s.line(e*1.056,.278,-.827,e*1.072,.36,.812,.073,r,40),s.box(e*.847,.23,-2.369,.35,.158,.151,Rd,32,e*-.211),s.line(e*.43,.505,-2.36,e*.904,.555,-2.192,.143,Rd,32),s.line(e*.42,.528,-2.412,e*.941,.599,-2.208,.054,0xddfaff,1,5.4),f||s.line(e*.914,.571,-2.221,e*.948,.318,-2.349,.042,Ud,1,3.71);for(let t=0;t<4;t++)s.box(e*.741,.53+t*.007,-2.326+t*.035,.044,.107,.034,0xb8faff,1,-e*.461,0,.26,3);for(let t=0;t<5;t++)s.box(e*.52,.681+t*.005,-1.68+.061*t,.21,.031,.04,Rd,32,0,-.19,e*.08);s.line(e*.14,.518,-2.292,e*.29,.735,-1.151,.052,c,40),d&&s.line(e*.823,.729,-1.92,e*1.007,.739,-1.29,.137,r,40);for(let i of[-1,1]){let a=i*1.51;s.box(e*.949,.699,a,.259,.096,.867,r,40,0,i*.027);for(let t=0;t<9;t++){let n=J*t/9,r=J*(t+1)/9;s.line(e*u,.38+.417*Math.sin(n),a+.414*Math.cos(n),e*u,.38+.417*Math.sin(r),a+.414*Math.cos(r),.051,Rd,32)}let l=Y(o,e*(u-.103),.359,a),d=Y(l),f=new Z;f.piece(`column`,0,0,0,.722,.327,.722,Rd,28,0,0,J/2),f.piece(`column`,e*.172,0,0,.543,.032,.543,zd,32,0,0,J/2),f.piece(`ring`,e*.191,0,0,.497,.497,.89,Vd,32,J/2),f.piece(`ring`,e*.191,0,0,.632,.632,.53,zd,28,J/2),f.cyl(e*.203,0,0,.126,.037,.126,c,40,0,0,J/2);for(let t=0;t<5+n*2;t++){let r=Ad*t/(5+n*2);f.box(e*.198,.14*Math.cos(r),.14*Math.sin(r),.035,.193,.037,Bd,32,0,r+.25)}f.bake(d,t.mat),g.push({wheel:l,spin:d,j:i})}s.line(e*.704,.718,1.193,e*.888,.777,2.22,.085,c,40),s.box(e*.887,.683,2.319,.227,.114,.204,r,40);let i=[1.012,1.193,.948][n];if(s.line(e*.611,.723,1.89,e*.644,i,2.233,.063,zd,32),s.box(e*1.055,i,2.204,.048,.182,.448,c,40,0,.15),s.box(e*.536,i,2.174,1.068,.066,.381,Rd,32,e*-.041,.115),s.light(e*.55,i+.008,2.372,1.029,.023,.029,Hd,1.58,e*-.04),f)for(let t=0;t<2;t++)s.piece(`ring`,e*(.79-t*.291),.549,2.452,.225,.225,.63,Hd,1,0,0,0,5);else s.line(e*.32,.598,2.452,e*.932,.627,2.452,.054,Hd,1,4.31),s.line(e*.933,.627,2.452,e*(d?.662:.851),.419,2.455,.063,Hd,1,4.61),d?s.line(e*.644,.431,2.452,e*.514,.431,2.451,.043,Hd,1,3.4):s.line(e*.851,.43,2.452,e*.698,.431,2.451,.037,Hd,1,3.4);let a=Q(o,t.glow,e*.762,.588,2.481,1.08,.71,Hd,.59);h.push(a),s.cyl(e*.833,.284,2.369,.244,.299,.244,Bd,32,0,J/2),s.cyl(e*.833,.284,2.525,.181,.05,.18,Rd,28,0,J/2),s.piece(`ring`,e*.833,.284,2.555,.178,.178,.31,Ud,1,0,0,0,1.5);let p=Y(o,e*.833,.284,2.556),_=X(p,new To(.094,1.73,12),Wd(5366783,4),0,0,.862);_.rotation.x=J/2,Q(p,t.glow,0,0,.39,.73,.96,Ud,.96),m.push(p)}s.bake(o,t.mat);let _=jd(512,128,(e,t,n)=>{e.fillStyle=`#101c23`,e.fillRect(0,0,t,n),e.fillStyle=`#ff521f`,e.fillRect(0,0,58,n),e.fillStyle=`#f8f0d9`,e.font=`bold 91px monospace`,e.fillText(a.id+`  `+String(i).padStart(2,`0`),95,95)});return X(o,new Ao(.525,.129),new K({map:_}),0,.34,2.462),{body:o,update(e,t){g.forEach(({wheel:t,spin:n,j:r})=>{t.rotation.y=r<0?-e.steer*.19+e.slip*.59:0,n.rotation.x=e.wheels});for(let n of m)n.visible=e.burn,n.scale.z=1.33+.314*Math.sin(t*99);for(let t of h)t.material.opacity=e.brake||e.drifting?.96:.41}}}function Kd(e,t,n){let r=Y(e),i=new Z;r.name=`GP · amber target`;for(let e of[-1,1])i.box(e*1.027,.615,0,.091,1.08,.125,1318701,32),i.light(e*1.027,.636,.071,.038,.856,.03,0xff5709,3.6),i.light(e*.5,.106,.012,.958,.04,.056,0xff571d,3.5),i.light(e*.475,1.147,.013,.866,.048,.065,0xffca38,2.9),i.box(e*1.008,.076,0,.27,.152,.41,3293e3,32),i.light(e*.974,.096,.185,.196,.04,.039,0xffb632,3.3),i.line(e*.98,1.13,0,e*.73,1.426,0,.043,0xffab19,1,2.72),i.light(e*.429,1.425,0,.64,.044,.055,0xffa315,2.2);return i.bake(r,t.mat),X(r,new Ao(2.04,1.04),n,0,.619,.027),{base:r,haze:Q(r,t.glow,0,.63,.19,3.7,2.62,0xff6925,.34)}}function qd(){return jd(512,256,(e,t,n)=>{e.fillStyle=`rgba(45,17,6,.7)`,e.fillRect(0,0,t,n);for(let r=0;r<n;r+=7)e.fillStyle=`#ff6e185e`,e.fillRect(0,r,t,2);e.save();for(let n=0;n<2;n++){e.fillStyle=`#ff9113`;for(let t of[-34,33])e.beginPath(),e.moveTo(t,4),e.lineTo(t+54,4),e.lineTo(t+121,127),e.lineTo(t+54,252),e.lineTo(t,252),e.lineTo(t+65,127),e.fill();e.translate(t,0),e.scale(-1,1)}e.restore(),e.fillStyle=`#fff9ca`,e.font=`italic 900 77px Arial`,e.textAlign=`center`,e.fillText(`+100`,256,157),e.fillStyle=`#ffd06e`;for(let t of[51,188])e.fillRect(188,t,140,9)})}var Jd=5,Yd=34;function Xd(e,t){let n=new K({map:qd(),transparent:!0,depthWrite:!1,color:new W(2.1,1.82,1.51),side:2}),r=Array.from({length:7},()=>Kd(e,t,n)),i=new Va(new xo,new K,170);i.name=`GP · shatter`,i.frustumCulled=!1,e.add(i);let o=Array.from({length:Yd},(e,t)=>{let n=t*2.39996;return{x:Math.cos(n),y:Math.sin(n),w:.057+t*431%91*.0015,depth:t*19%31/31,spark:t%3==1}}),s=[0xff6925,0xffdd73,0xff490c,0xfffbcb,8008983].map((e,t)=>new W(e).multiplyScalar(t===4?.75:3.65));for(let e=0;e<170;e++)i.setColorAt(e,s[e%s.length]);let c=Array.from({length:Jd},()=>Q(e,t.glow,0,0,0,3,3,0xff6233,.5)),l=new Cr;return(e,t,n)=>{let{destruction:s,course:u,me:d}=e,f=0,p=0,m=0;if(t)for(let t of s.targets){let i=a(t.s-d.s+5,u.span)-5;if(i>213||f>=r.length)continue;let o=Math.max(1,Math.round((d.s+i-t.s)/u.span)+1);if(o>u.laps||o<=t.lap)continue;let{base:s,haze:c}=r[f++],l=_(u,t.s,t.x);s.visible=!0,s.position.copy(l),s.rotation.set(Math.atan(l.grade),-l.yaw,Math.atan(l.bank),`YXZ`),c.material.opacity=n?.27+.15*Math.sin(e.age*8+t.s):.32}for(let e=f;e<r.length;e++)r[e].base.visible=!1;if(t)for(let t of s.recent){let r=e.time-t.t;if(r<0||r>.89||m===Jd)continue;let a=t.kind!==`panel`,s=_(u,t.s,t.x,.61),d=c[m++];d.position.copy(s),d.visible=n&&r<.24,d.material.opacity=Math.max(0,.94-r*4),d.scale.set(4+r*14,a?5:2.7,1);for(let[e,s]of o.entries()){if(!n&&e%3)continue;let{x:o,y:c,w:d,depth:f,spark:m}=s,h=r*(a?1.46:1),g=.65+c*.37+(4.3+6.68*c)*h-11.7*h*h;if(g<0)continue;let v=o*(.73+h*(7.5+f*6)),y=t.s+t.speed*r*(.29+f*.67),b=_(u,y,t.x+v,g),x=M((.89-r)*3,0,1)*d;l.position.copy(b),l.rotation.set(e+9*h,(e+17*h)*o,10*h+c),l.scale.set(m?.028:x,m?.024:x*.51,m?x*3.59:.035),l.updateMatrix(),i.setMatrixAt(p++,l.matrix)}}i.count=p,i.instanceMatrix.needsUpdate=p>0;for(let e=m;e<c.length;e++)c[e].visible=!1}}var Zd=1186083,Qd=2371130,$d=9611197,ef=3425107,tf=[0xff681e,5565439,0xfa55aa];function nf(e,t=!0){let n=e.me,r=e.course,i=t?n.rumble*Math.sin(e.age*120):0,a=_(r,n.s+.16,n.x-.19,1.058+n.air+n.roll*.2+.046*i),o=_(r,n.s+14,n.x-.19+M(.51*n.side+n.slip*4,-3.6,3.6),1.085+n.air+n.roll*6),s=_(r,n.s-1.94,n.x,1.16+n.air),c=_(r,n.s-19,n.x,1.017+n.air),l=t?a.bank*.76+n.side*.0032+i*.034:0,u=M(a.curve*51,-1,1);return{head:a,look:o,rear:s,behind:c,roll:l,steering:M(n.steer*.51+u*.336-n.slip*1.12,-.735,.735)}}function rf(e){let t=jd(576,224,()=>{});t.generateMipmaps=!1,t.minFilter=xe;let n=X(e,new Ao(.211,.082),new K({map:t,color:new W(1.65,1.65,1.65)}),0,0,.003);n.name=`GT · dashboard`;let r=t.image.getContext(`2d`),i=``;return e=>{let{rpm:n,gear:a}=S(e),o=fe[e.model],s=Math.round(e.v*3.6),c=Math.round(e.fuel),l=Math.floor(21*n/o.rpm),u=e.brake?`BRAKE`:e.burn?`NITRO`:e.drifting?`DRIFT`:e.draft?`DRAFT`:o.id,d=[s,a,c,u,l,e.model].join(`/`);if(d===i)return;i=d;let f=e.brake?`#ff6230`:e.burn?`#73ffec`:`#a9cde7`;r.fillStyle=`#050d15`,r.fillRect(0,0,576,224),r.fillStyle=`#182835`,r.fillRect(0,48,109,164),r.fillRect(402,48,174,164),r.textAlign=`center`;for(let e=0;e<21;e++)r.fillStyle=e<l?e<11?`#67fad5`:e<17?`#ffb548`:`#ff481b`:`#203345`,r.fillRect(5+e*27,6,23,23);let p=(e,t,n,i,a=`#f6fbff`)=>{r.font=`bold `+i+`px Arial`,r.fillStyle=a,r.fillText(e,t,n)};p(a,54,159,109,`#ffab55`),p(`GEAR`,54,200,26),p(s,254,161,143),p(`KM / H`,254,203,30,`#aad2db`),p(u,488,95,36,f),p(c+`%`,488,158,50);for(let e=0;e<10;e++)r.fillStyle=e*10<c?f:`#2f5260`,r.fillRect(411+16*e,180,13,15);t.needsUpdate=!0}}function af(e,t,n){let r=Y(e,0,-.226,-.505);r.rotation.x=-.365;let i=new Z,a=tf[n];i.box(0,-.006,-.025,.24,.126,.047,Qd,46),i.box(0,0,-.005,.22,.095,.013,Zd,46),i.box(0,-.076,-.03,.176,.029,.044,Qd,46);let o=rf(r);for(let e of[-1,1]){i.line(.091*e,.054,-.027,.159*e,.073,-.021,.033,Qd,46),i.line(.091*e,-.067,-.034,.166*e,-.057,-.021,.037,Qd,46),i.line(.121*e,.058,-.053,.127*e,-.065,-.05,.025,$d,32),i.line(.154*e,-.057,-.016,.157*e,.065,-.016,.047,Zd,46),i.line(.16*e,.063,-.003,.12*e,.069,-.005,.009,a,1,1.75),i.box(.093*e,.066,-.024,.03,.018,.026,Zd,46),i.light(.092*e,.067,-.01,.013,.005,.006,8648447,1.2);for(let t=0;t<3;t++)i.cyl(e*(.071-.021*t),-.067,-.002,.017,.01,.017,$d,32,0,J/2),i.cyl(e*(.071-.021*t),-.067,.005,.013,.009,.013,[a,6286079,0xff4427][t],1,0,J/2,0,1.5);i.ball(.165*e,.002,.007,.093,.119,.089,ef,46),i.ball(.174*e,-.009,.042,.068,.085,.025,Zd,46),i.box(.175*e,-.007,.055,.033,.034,.004,ef,46,0,.12,.27*e);for(let t=0;t<3;t++)i.light(e*(.165+.009*t),-.008,.058,.005,.023,.004,a,1.28,0,0,e*-.23);for(let t=0;t<4;t++){let n=.044-.023*t;i.ball(e*(.182-.002*t),n,-.018,.061,.029,.084,Qd,46),i.ball(.193*e,n,.01,.029,.021,.037,ef,46),i.line(.202*e,n,-.009,.201*e,n,.012,.005,t===0?a:$d,32)}i.ball(e*.135,.031,.026,.038,.066,.042,ef,46,0,-.39,.49*e),i.line(.126*e,.045,.044,.133*e,.027,.046,.008,a,32)}i.bake(r,t.mat);let s=new V(0,1,0),c=new V,l=[-1,1].map(n=>{let i=Y(e),o=new Z;o.cyl(0,0,0,.11,1,.11,Qd,46),o.cyl(0,.34,0,.115,.106,.115,ef,46),o.cyl(0,.39,0,.116,.019,.116,a,1,0,0,0,.91),o.bake(i,t.mat);let l=new V(n*.312,-.446,-.166),u=new V(n*.167,-.026,.024);return()=>{c.copy(u).applyQuaternion(r.quaternion).add(r.position).sub(l),i.position.copy(l).addScaledVector(c,.5),i.scale.y=c.length(),i.quaternion.setFromUnitVectors(s,c.normalize())}});return(e,t)=>{r.rotation.z=-t;for(let e of l)e();o(e)}}function of(e,t,n){let r=new Z,i=tf[n];r.box(0,-.41,-1.01,2.79,.41,.69,Zd,46),r.box(0,-.223,-.925,2.88,.075,.581,Qd,46,0,-.097),r.box(0,-.247,-.674,2.74,.092,.078,Qd,46,0,-.32),r.box(0,-.297,-.643,2.81,.045,.036,Zd,46,0,-.32),r.box(0,-.237,-.877,.689,.136,.419,Zd,46,0,.079),r.box(0,.746,-.866,2.85,.22,.53,Zd,46),r.box(0,.639,-1.119,2.85,.032,.047,ef,46),r.box(0,.625,-1.09,2.44,.007,.03,Qd,46),r.box(0,-.209,-.681,.581,.064,.032,Qd,46,0,-.21),r.light(0,-.202,-.662,.19,.004,.007,i,1.18);for(let e of[-1,1]){let t=.963+.012*n;r.line(e*t,-.235,-.94,e*.439,.537,-.537,.066,Qd,46),r.line(e*(t-.022),-.226,-.963,e*.399,.552,-.55,.014,ef,46),r.line(e*(t+.034),-.235,-.964,e*.481,.543,-.526,.034,Zd,46),r.line(e*.929,-.224,-.907,e*.607,-.217,-.129,.1,Zd,46),r.line(e*.934,-.175,-.908,e*.613,-.168,-.136,.011,i,1,1.1),r.line(e*.265,-.18,-.702,e*.535,-.211,-.678,.012,$d,32),r.line(e*.265,-.201,-.687,e*.544,-.23,-.662,.005,i,1,1.75),r.line(e*.512,-.235,-.662,e*1.24,-.218,-.718,.005,i,1,1.45),r.line(e*.15,-.329,-.644,e*.428,-.367,-.554,.118,Zd,46),r.line(e*.302,-.286,-.59,e*.498,-.311,-.544,.006,$d,32),r.box(e*.619,-.288,-.63,.214,.113,.077,Zd,46,-.23*e);for(let t=0;t<7;t++)r.box(e*.619,-.246-t*.014,-.585,.19,.004,.016,t?ef:$d,32,-.23*e,.16);for(let t=0;t<3;t++)r.cyl(e*(.319+t*.052),-.333,-.536,.041,.03,.041,$d,32,0,J/2),r.cyl(e*(.319+t*.052),-.333,-.513,.034,.03,.034,Qd,46,0,J/2),r.light(e*(.319+t*.052),-.325,-.496,.003,.012,.003,t===0?i:0xa4dfea,1.2,0,0,.3*t);for(let t=0;t<12;t++)r.box(e*(.324+t*.026),-.193,-.867,.013,.009,.171,Zd,46,.13*e);r.line(e*.112,.514,-.87,e*.116,.674,-.862,.026,Zd,46),r.line(e*.314,-.142,-.872,e*.674,-.182,-.883,.016,Qd,46),r.line(e*.314,-.155,-.877,e*.674,-.195,-.884,.0035,i,1,1.34),r.line(e*.18,-.147,-.854,e*.498,-.219,-.643,.048,Zd,46)}return r.bake(e,t.mat),af(e,t,n)}function sf(e,t,n,r){let i=Y(e),a=new Map;i.name=`GT · cockpit`;let o=new Jn(448,112,{type:Ae}),s=new Ws(33,4,.29,650);o.texture.repeat.x=-1,o.texture.offset.x=1;let c=new Z;c.box(0,.51,-.881,.037,.291,.041,Zd,46),c.box(0,.449,-.855,.021,.119,.029,Qd,46),c.cyl(0,.427,-.845,.039,.027,.039,ef,46,0,J/2);let l=c.bake(i,t.mat),u=Y(i,0,.451,-.793);u.rotation.x=.396;let d=new Z;d.box(0,0,-.017,.52,.141,.033,Zd,46),d.box(0,0,-.006,.495,.125,.011,$d,32),d.light(.251,-.043,.001,.006,.016,.006,5636013,1.5),d.bake(u,t.mat);let f=X(u,new Ao(.486,.1215),new K({map:o.texture,color:0xd8f5ff}),0,0,.002);f.name=`GT · rear feed`;let p,m=-1;function h(e,c,d){let f=e.me,h=f.model,{head:g,look:_,rear:v,behind:y,roll:b,steering:x}=nf(e,c.motion);r.position.copy(g),r.lookAt(_.x,_.y,_.z),r.rotateZ(b),r.fov=70+Math.min(f.v/19,5)+(f.burn&&c.motion?3:0);let S=Math.tan(r.fov*J/360)/.7;i.visible=!0,i.position.copy(r.position),i.quaternion.copy(r.quaternion),i.scale.set(S,S,1);let C=r.aspect<1.2;if(l.visible=C,u.position.y=C?.332:.451,u.scale.setScalar(C?Math.min(.82,r.aspect*1.42):1),!a.has(h)){let e=Y(i);a.set(h,{o:e,rotate:of(e,t,h)})}for(let[e,t]of a)t.o.visible=e===h;if(a.get(h).rotate(f,x),p!==e||e.age-m>=(c.quality===`eco`?.143:.061)){p=e,m=e.age,s.position.copy(v),s.lookAt(y.x,y.y,y.z),s.rotateZ(-b);let r=d.getRenderTarget(),a=t.groundCheap.value;i.visible=!1;try{t.groundCheap.value=1,d.setRenderTarget(o),d.render(n,s)}finally{d.setRenderTarget(r),t.groundCheap.value=a,i.visible=!0}}}return{rig:i,update:h}}var cf=5433343,lf=0xff4a18,uf=0xffc565,df=6058369,ff=1517111,pf=(e,t,n=0)=>{e.position.copy(t),e.rotation.set(Math.atan(t.grade),-t.yaw,Math.atan(t.bank)+n,`YXZ`)};function mf(e,t,n){let r=Y(e),i=new Z,a=[];pf(r,_(n,4));for(let e of[-1,1]){i.box(e*8.24,3.64,0,1.14,8.5,2.45,ff,32),i.box(e*8.19,3.64,.34,.99,8.5,2.21,df,28);for(let t=0;t<6;t++)i.light(e*8.21,1.71+t*.71,1.46,.83,.254,.091,t%2?cf:lf,2.27,0,0,e*.4);i.line(e*8.31,3.19,.3,e*6.36,6.38,.3,.57,df,32),i.line(e*8.11,3.02,.62,e*6.05,6.41,.62,.095,cf,1,2.14),i.light(e*7.62,3.51,.11,.132,6.11,.13,lf,3)}i.box(0,7.22,0,17.7,2.06,1.87,ff,28),i.light(0,6.11,.78,16,.122,.19,cf,2.77),i.box(0,5.76,.3,4.22,1.13,1.127,ff,28);for(let e=0;e<5;e++){let t=(e-2)*.763,n=X(r,new Co(.258,25),new K({color:lf}),t,5.68,.906);a.push(n)}let o=jd(2048,256,(e,t,n)=>{e.fillStyle=`#0b1920`,e.fillRect(0,0,t,n),e.fillStyle=`#fcf7e9`,e.textAlign=`center`,e.font=`italic 900 168px Arial`,e.fillText(`BREAKWATER`,t/2,189);for(let n of[-1,1]){e.fillStyle=n>0?`#ff5820`:`#6cfbfe`;for(let r=0;r<5;r++){let i=t/2+n*(681+r*72);e.beginPath(),e.moveTo(i,42),e.lineTo(i+48,42),e.lineTo(i-25,214),e.lineTo(i-73,214),e.fill()}}});X(r,new Ao(15.47,1.93),new K({map:o}),0,7.21,.948),i.bake(r,t.mat);let s=new Z;for(let e=0;e<32;e++)for(let t=0;t<3;t++){let r=(e-15.5)*.424,i=_(n,(t-1)*.424,r,.028);s.box(i.x,i.y,i.z,.424,.021,.424,(t+e)%2?0xe2ecf2:ff,(e+t)%2?1:28,-i.yaw,Math.atan(i.grade),0,.61)}return s.bake(e,t.mat),e=>a.forEach((t,n)=>t.material.color.set(e>=0?5308338:lf).multiplyScalar(e>=0||e+3.13>n*.56?3.71:.11))}function hf(e,t,n,r,i){let a=new Z,o=(e,t,a=0)=>{let o=_(n,e,i+t,(e-r+17)/17*de+.035+a);return[o.x,o.y,o.z]},s=r-17;for(let e=0;e<10;e++){let t=s+(e+.5)*17/10,r=_(n,t,i),c=(t-s)/17*de;a.box(r.x,r.y+c-.137,r.z,5.26,.29,1.83,ff,32,-r.yaw,Math.atan(r.grade+de/17),Math.atan(r.bank)),e>0&&a.box(r.x,r.y+c*.44,r.z,5.06,c*.92,1.84,df,28,-r.yaw,Math.atan(r.grade+de/17*.44),Math.atan(r.bank));for(let n of[-1,1])a.line(...o(t-.85,n*2.58),...o(t+.85,n*2.58),.17,e%2?uf:lf,1,3.2),e%2==1&&a.line(...o(t-1.56,n*1.83,.081),...o(t,0,.081),.31,cf,1,3)}a.bake(e,t.mat)}function gf(e,t,n,r,i){let o=Y(e),s=new Z;for(let e of[-1,1]){s.line(e*2.45,.045,0,e*2.45,2.95,0,.128,cf,1,3.24),s.line(e*2.45,2.95,0,e*1.62,3.91,0,.128,cf,1,3.24),s.line(e*1.62,3.91,0,0,3.91,0,.128,cf,1,3.24);for(let t=0;t<3;t++)s.line(e*.67,2.19+.421*t,0,0,2.62+.421*t,0,.141,cf,1,2.93),s.light(e*2.46,.64+t*.54,.06,.284,.178,.274,0xeaffff,2.62);Q(o,t.glow,e*2.44,1.61,.14,1.28,5.88,cf,.85)}s.bake(o,t.mat);let c=X(o,new Ao(4.71,.126),new K({color:cf,transparent:!0,opacity:.48,depthWrite:!1,blending:2}));return e=>{let t=r+n.span*(e.me.lap-1)-e.me.s;(o.visible=t>-9&&t<240)&&(pf(o,_(n,r,le(i,e.me.lap))),c.position.y=.15+a(e.age*3.6,3.12))}}function _f(e,t,n){let{span:r}=n,i=Y(e),o=mf(i,t,n);for(let[e,r]of n.ramps)hf(i,t,n,e,r);let s=n.gates.map(([e,r])=>gf(i,t,n,e,r)),c=n.cells.map(([e,r])=>{let a=Y(i),o=_(n,e,r,1.13);pf(a,o);let s=new Z;s.cyl(0,0,0,.486,1.14,.486,cf,1,0,0,0,3.1);for(let e of[-1,1])s.cyl(0,e*.613,0,.63,.215,.63,ff,32),s.cyl(0,e*.71,0,.543,.061,.543,uf,1,0,0,0,1.97),s.box(0,0,e*.256,.348,.919,.084,1658217,32),s.box(0,0,e*.33,.131,.589,.077,cf,1,0,0,.39,3);return s.piece(`ring`,0,0,0,2.07,2.07,1.43,cf,1,0,0,0,2.27),Q(a,t.glow,0,0,0,3.4,3.41,cf,.43),{shell:a,spin:s.bake(a,t.mat),s:e,y:o.y}});return{root:i,update(e,t){o(e.time);for(let t of s)t(e);let n=e.me;c.forEach(({s:i,y:o,shell:s,spin:c},l)=>{let u=a(i-n.s+9,r)-9,d=Math.max(1,Math.round((n.s+u-i)/r)+1);(s.visible=!t&&u<251&&e.cells[l]<d&&d<=e.course.laps)&&(s.position.y=o+.14*Math.sin(e.age*4+l),c.rotation.y=.46*Math.sin(e.age*3.27+l))})}}}function vf(e,t){let n=Array.from({length:20},(n,r)=>Q(e,t.glow,0,0,0,1,1,r%3?uf:lf,.84)),r=Array.from({length:14},()=>Q(e,t.murk,0,0,0,1,1,0xc0deff,.29)),i=(e,t,n,r,i,a,o)=>{let s=_(t.course,t.me.s-n,i,.253+a*r);e.position.copy(s),e.material.opacity=(1-a)*o};return(e,t)=>{let o=e.me;r.forEach((n,r)=>{let s=a(e.age*2.4+r/14,1),c=r%2?1:-1;if(!(n.visible=!o.launch&&o.v>18&&(t||o.drifting)))return;let l=.54+s*(o.drifting?3.5:1.7);n.scale.set(l,.72*l,1),i(n,e,1.54+s*6.6,o.drifting?.98:.56,o.x+c*(.957+.91*s)-o.side*.131*s,s,o.drifting?.47:.19)}),n.forEach((t,n)=>{if(!(t.visible=o.hit>.17&&o.rumble>0))return;let r=a(e.age*3+n*.217,1);t.scale.set(.074,.334,1),i(t,e,r*6,n%7*.22,o.x+Math.sign(o.x)*(1-n%6*.136),r,.89)})}}function yf(e,t,n,r){let i,o=new Map,s=new Set,c=Y(e),l=[],d=new Map,f=[`West viaduct`,`East viaduct`].map(t=>e.getObjectByName(t).material.uniforms),p=vf(c,t),m=Xd(c,t);for(let[e,n]of fe.entries())l.push(Gd(c,t,e,n.color,e+7));for(let[e,[,,n,r]]of w.entries())l.push(Gd(c,t,r,n,20+e));function h(){c.visible=!1;for(let e of f)e.direction.value=0}function g(e,n,r){s.has(e)||(s.add(e),se(()=>import(`./motors-CYFEA_cC.js`).then(e=>e.racer(c,t,n,r)),[],import.meta.url).then(t=>o.set(e,t)).catch(e=>console.warn(`GT model unavailable`,e)))}function v(h,v,y,b){c.visible=!0;let x=h.me,S=h.course,C=v===`grid`,T=v===`finish`,E=C||T?b:h.age,D=x.model;g(D,D,fe[D]);let O=y.quality!==`eco`;if(O&&!C&&!T&&o.has(D))for(let e of h.field)e.i&&Math.abs(e.s-x.s)<68&&!s.has(e.i+2)&&g(e.i+2,e.model,{...fe[e.model],color:w[e.i-1][2]});for(let e of o.values())e.body.visible=!1;h.bodyReady=o.has(D);let k=h.camera===2&&!C&&!T&&!x.launch;i&&(i.rig.visible=!1);let A=d.get(S.id)??_f(c,t,S);d.has(S.id)||d.set(S.id,A);for(let e of d.values())e.root.visible=e===A;A.update(h,C||T),m(h,!C&&!T,y.motion);let j=f[h.track];for(let e of f)e.direction.value=e===j?S.dir:0;for(let e of l)e.body.visible=!1;for(let e of h.field){let t=e.i?2+e.i:D,n=(!e.i||O&&Math.abs(e.s-x.s)<(y.quality===`ultra`?90:37))&&o.get(t)||l[t],r=n.body,i=e.wreck>0&&!C&&!T?u(e,y.motion):null,s=C?-6:i?.s??e.s,c=C||T?0:i?.x??e.x,d=T?0:i?.air??e.air,f=e===x||!C&&!e.finish&&Math.abs(e.s-x.s)<328&&!T;j.field.value[e.i].set(S.dir*c,a(S.start+S.dir*s,S.span),f?d:-1,+!!e.burn),!f||k&&e===x||(r.visible=!0,pf(r,_(S,s,c,d+.038),T?0:e.side*.0031),T||(r.rotation.x+=e.roll),T||r.rotateY(-e.spin-e.slip-.012*e.side),i&&(r.rotateY(i.yaw),r.translateY(.57),r.rotateZ(i.roll),r.rotateX(i.pitch),r.translateY(-.57)),n.update(e,E,ie(h.track,a(s,S.span)),h.track))}p(h,y.rain&&!C&&!T&&!h.track);let N=n.aspect<1.01;if(C||T){let e=_(S,C?-6:x.s,C||T?0:x.x),t=C?(h.viewAngle??2.39)+(y.motion?Math.sin(E*.31)*.19:0):-.87,r=N?Math.max(10.8,4.99/n.aspect):n.aspect<1.52?8.46:7.49,i=Math.sin(t)*r,a=-Math.cos(t)*r;n.position.set(e.x-e.tz*i+e.tx*a,e.y+(T?1.98:1.56)+a*e.grade+e.bank*i,e.z+e.tx*i+e.tz*a),n.lookAt(e.x,e.y+.58,e.z),n.rotateZ((T?.82:.71)*Math.atan((e.grade*i-e.bank*a)/r)),N?n.translateY(.65):n.translateX(-(n.aspect<1.47?.87:1.16)-(C?.35*Math.sin(t)**8:0)),n.fov=N?60:C?39+5*Math.sin(t)**8:41}else if(k)i??=sf(c,t,e,n),i.update(h,y,r);else if(h.camera===1&&!x.launch){let e=_(S,x.s+.93,x.x,1.132+x.air+x.roll*.81),t=_(S,x.s+22,x.x+x.side*.53,1.01+x.air*.7+x.roll*9);n.position.copy(e),n.lookAt(t.x,t.y,t.z),y.motion&&n.rotateZ(e.bank*.45+.004*x.side),n.fov=(N?84:74)+x.v*.073+(x.burn&&y.motion?5:0)}else{let e=M(x.x*.86-x.side*.061,-5.67,5.67),t=N?1.23:1,r=x.v/90,i=y.motion?x.rumble*.139*Math.sin(E*133):0,o=_(S,x.s-(6.61+r*.85)*t,e,2.76+.24*r+x.air*.73+i),s=_(S,x.s+9+r*3,x.x*.74,.22+x.air*.53);for(let[t,n]of S.ramps){let r=a(x.s-t+S.span/2,S.span)-S.span/2;if(r>-21&&r<16&&Math.abs(n-e)<3.2){let e=M(1-Math.abs(r-3)/14,0,1);o.y+=Math.max(0,1.48*e-x.air*.53)}}n.position.copy(o),n.lookAt(s.x,s.y,s.z),y.motion&&n.rotateZ(-.046*M(o.curve*70,-1,1)-x.side*.0037+.17*o.bank+i*.41),n.fov=(N?74:60)+r*10+(y.motion?Math.min(6.8,(x.punch||0)*6.8):0)}return n.updateProjectionMatrix(),_(S,C?-6:x.s,C||T?0:x.x)}return{draw:v,hide:h}}var bf=0xff4810,xf=0xff600b,Sf=0xffc058,Cf=9613766,wf=792096,Tf=3229530,Ef=0xffecd0,Df=4904959;function Of(e,t){let n=Y(e),r=new Z,i=[],a=(e,t,n)=>r.piece(Ld(e),0,0,0,1,1,1,t,n);a([[-8.4,.96,-.94,-.16,.88],[-7.2,2,-1.57,.68,1.63],[-4.1,2.36,-1.26,1.8,1.45],[.8,2.07,-.7,1.51,1.73],[5.3,2.09,-.91,1.19,1.52],[7.61,1.34,-.53,.4,1.23]],xf,40),a([[-7.86,1.66,-.12,.32,1.19],[-5.9,2.18,-.39,1.56,1.47],[-4.32,2.42,-.34,1.87,1.6],[-3.45,2.13,-.14,1.83,1.81]],9027071,41),r.line(0,.16,-8.21,0,1.81,-5.78,.125,Tf,28),r.box(0,1.59,.3,2.3,.71,5.62,Tf,28),r.box(0,1.97,.4,1.48,.22,4.27,xf,40);for(let e=0;e<9;e++)r.box(0,2.11,-1.41+.43*e,1.24,.08,.19,wf,28);r.cyl(0,-1.54,-6.47,1.39,.75,1.39,Tf,28),r.ball(0,-1.66,-6.93,.69,.69,.69,Df,1,0,0,0,3.4);for(let e of[-1,1]){r.line(e*1.75,-.13,-7.44,e*1.44,1.68,-5.74,.19,xf,40),r.box(e*1.27,-.56,-7.77,.97,.26,.52,wf,28),r.light(e*1.26,-.55,-7.95,.77,.15,.36,Ef,5),Q(n,t.glow,e*1.28,-.55,-8.24,2.69,2.13,Sf,.67),r.box(e*1.85,.14,1.53,1.43,1.81,8.38,Tf,28);for(let t=0;t<11;t++)r.box(e*2.49,.18,-2.1+t*.727,.31,1.51,.238,Cf,28,0,-.23);r.box(e*2.56,.41,.5,.26,.46,6.13,xf,40),r.box(e*1.55,.55,6.28,.21,3.14,3.29,xf,40,0,.33,-e*.15),r.light(e*1.77,2.33,7.32,.17,.28,.78,e<0?bf:Df,3.6);for(let a of[-1,1]){let o=e*5.38,s=a*4.4+.91;r.box(e*3.08,.1,s,3.96,.89,2.21,Tf,28,e*a*.27),r.line(e*1.7,1.16,a*2.96,o,.24,s,.53,Cf,28),r.piece(`column`,o,.18,s,5.88,1.23,5.88,xf,40),r.piece(`column`,o,.36,s,5.14,.97,5.14,wf,28),r.piece(`ring`,o,.83,s,5.4,5.4,2.1,Ef,1,0,J/2,0,2),r.piece(`ring`,o,-.44,s,5.51,5.51,2.81,Df,1,0,J/2,0,3.4),r.cyl(o,1.06,s,1.43,.69,1.43,Cf,28),r.cyl(o,1.47,s,.85,.21,.85,xf,40);for(let e=0;e<12;e++){let t=Ad*e/12;r.box(o+2.85*Math.sin(t),.16,s+2.85*Math.cos(t),.43,1.12,.42,e%3?Tf:Ef,28,t)}let c=new Z;for(let e=0;e<9;e++){let t=Ad*e/9;c.box(1.5*Math.sin(t),0,1.5*Math.cos(t),.39,.13,2.02,Cf,28,t+.22,0,.25)}let l=c.bake(n,t.mat);l.position.set(o,.978,s),i.push(l),r.box(e*1.54,-1.01,s,.87,.99,1.97,Tf,28),r.cyl(e*1.54,-1.62,s,.546,.74,.546,xf,40),r.light(e*1.54,-1.97,s,.22,.181,.39,Sf)}}r.bake(n,t.mat);let o=Y(n,0,-1.83,0),s=new Z;s.box(0,-6.37,.91,4.16,3.91,10.13,1591412,28);for(let e of[-1,1]){for(let t=0;t<17;t++)s.box(2.13*e,-6.33,-3.8+t*.59,.22,3.77,.26,3696263,28);for(let t of[-4.53,-8.31])s.box(2.16*e,t,.91,.33,.24,10.66,Cf,28);s.box(2.3*e,-6.37,.51,.14,1.11,4.26,Tf,28);for(let t=0;t<4;t++)s.box(2.41*e,-6.37,-.87+t*.84,.13,.81,.55,Ef,1,0,.34,0,.98);for(let t of[-1,1]){let n=e*2.33,r=t*4.4+.91;s.line(e*1.54,0,r,n,-3.33,r,.27,wf,28),s.line(e*1.98,-1.88,r,n,-3.59,r,.34,xf,40),s.box(n,-4.2,r,.57,2.07,.85,xf,40),s.box(e*1.86,-4.12,r,1.43,.62,.87,Tf,28),s.box(n,-6.55,r,.44,3.89,.47,Tf,28),s.box(e*2,-8.43,r,.96,.45,.85,xf,40),s.light(n,-8.02,r,.51,.29,.56,Sf,2.2)}}return s.bake(o,t.mat),(e,t)=>{let r=ee(e);(n.visible=j(t,r)<493)&&(n.position.copy(r),n.rotation.set(r.pitch,r.yaw,r.bank,`YXZ`),o.rotation.set(-r.pitch*.61+.052*Math.sin(e*1.1),0,-r.bank+.063*Math.sin(.96*e)),i.forEach((t,n)=>t.rotation.y=e*(n%2?-1:1)*15.13))}}function kf(e,t,n){let r=Y(e),i=new Z;n===k&&r.scale.setScalar(.69);let a=(e,t,n)=>i.piece(Ld(e),0,0,0,1,1,1,t,n);a([[-12.2,.21,-.39,-.22,.16],[-7,1.68,-1.11,.38,1.1],[-3,2.61,-1.31,.79,1.42],[3,3.63,-1.18,.98,2.13],[7,3.18,-.77,.56,2.4],[8.42,.53,-.33,.19,.49]],Tf,40),a([[-7,.34,.22,.49,.19],[-4.66,1.21,.21,1.43,.65],[-2.42,1.32,.45,1.83,.81],[.23,.78,.61,.99,.57]],6661375,41),a([[-6.54,1.62,-.47,-.19,1.01],[3.84,11.48,-.29,.21,5.1],[5.62,11.14,-.29,.17,4.22],[4.93,3,-.47,.78,2.27]],3952741,40);for(let e of[-1,1]){i.line(e*1.12,-.16,-7,e*11.51,.06,3.82,.225,Cf,28),i.line(e*3.76,.051,-4.23,e*10.76,.16,3.1,.097,Df,1,3.71),i.line(e*7.51,.34,4.56,e*3,.49,-2.58,.62,Tf,28),i.line(e*5.39,.13,4.56,e*2.4,.087,-.58,.37,xf,40),i.box(e*10.98,.61,5.01,.4,2.53,2.6,Tf,40,0,.63,-e*.52),i.light(e*11.49,1.74,5.69,.33,.21,1.31,e>0?Df:bf,4),i.cyl(e*3.08,.094,2.94,2.12,9.39,2.12,Tf,28,0,J/2);for(let t=0;t<6;t++)i.cyl(e*3.08,.094,5.73+.44*t,2.25-.081*t,.29,2.25-.081*t,t%2?wf:Cf,28,0,J/2);i.cyl(e*3.08,.094,8.06,1.47,.31,1.47,Df,1,0,J/2,0,5),i.piece(`taper`,e*3.08,.094,10.42,1.12,4.67,1.12,Df,1,0,J/2,0,4),Q(r,t.glow,e*3.08,.094,8.6,6.33,5.89,Df,.77),i.box(e*3.85,1.93,4.42,.422,4.04,3.66,Tf,40,0,.68,-e*.41),i.light(e*4.43,3.63,5.43,.21,.21,1.71,Df,2.7,0,.49),i.line(.57*e,-.37,-11.28,1.21*e,-.19,-8.03,.097,Ef,1,3.11)}i.ball(0,-1.24,-4.87,1.21,1.16,1.18,Cf,28),i.light(0,-1.76,-4.87,.714,.194,.71,Ef,6),i.bake(r,t.mat);let o=Y(r,0,-1.72,-4.87),s=X(o,new To(7.51,53,24,1,!0),new Ho({transparent:!0,depthWrite:!1,blending:2,side:2,vertexShader:`varying float f;void main(){f=uv.y;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader:`varying float f;void main(){gl_FragColor=vec4(.38,.72,1.,pow(f,3.)*.093);}`}),0,-26.5,0);return Q(r,t.glow,0,-1.81,-4.87,3.6,3.6,Ef,.7),(e,t)=>{let i=n(e);(r.visible=j(t,i)<660)&&(r.position.copy(i),r.rotation.set(i.pitch,i.yaw,i.bank,`YXZ`),o.rotation.set(.43+.39*Math.sin(.44*e),.53*Math.sin(.88*e),-i.bank-.26*Math.sin(e*1.13)),s.visible=j(t,i)<480)}}function Af(e,t){let n=[Of(e,t),kf(e,t,re),kf(e,t,k)];return e=>{for(let t of n)t(e.t,e.p)}}var jf=34,Mf=10,Nf=40.25,Pf=[38.04,38.48,38.92,39.36,39.8,40.24,40.68,41.12,41.56,41.91];function Ff(e,t,n,r){return r===0?{x:e.x+t,z:e.z-n}:r===1?{x:e.x+n,z:e.z+t}:r===2?{x:e.x-t,z:e.z+n}:{x:e.x-n,z:e.z-t}}var If=(e,t=.414)=>!r(e.x,e.z,t,0,2.14);function Lf(e,t){let n=[],r=t===1?38.98:41.39,i=Nf+.52*t*-1;for(let t=0;t<4;t++){let a=[{...Ff(e,-34,i,t),r:i,cost:0}];for(let n=-33;n<=jf;n++){let o=[];for(let s of n===jf?[i]:Pf){let i=Ff(e,n,s,t);if(!If(i))continue;let c=null,l=1/0;for(let e of a){let t=Math.abs(s-e.r);if(t>1.45)continue;let n=e.cost+t*t*7+Math.abs(s-r)*.68;n>=l||If({x:(i.x+e.x)*.5,z:(i.z+e.z)*.5})&&(l=n,c=e)}c&&o.push({...i,r:s,cost:l,from:c})}if(!o.length)return null;a=o}let o=a[0],s=[];for(;o;)s.push({x:o.x,z:o.z}),o=o.from;n.push(...s.reverse());for(let r=1;r<Mf;r++){let a=r*Math.PI/20;n.push(Ff(e,jf+(i-jf)*Math.sin(a),jf+(i-jf)*Math.cos(a),t))}}let a=0;for(let e=0;e<n.length;e++){let t=n[e],r=n[(e+1)%n.length];t.s=a,a+=Math.hypot(r.x-t.x,r.z-t.z)}return{points:n,length:a,dir:t}}function Rf(e,t,n={}){let{points:r,length:i}=e,o=a(t,i),s=0,c=r.length;for(;s+1<c;){let e=s+c>>1;r[e].s<=o?s=e:c=e}let l=r[s],u=r[c%r.length],d=(o-l.s)/((c===r.length?i:u.s)-l.s);return n.x=l.x+(u.x-l.x)*d,n.z=l.z+(u.z-l.z)*d,n}function zf(e,t,n){let r=t%2?-1:1;return{block:e,dir:r,offset:(t>>1)*53+n()*24+(r===1?11:28),gait:.432+n()*.108,coat:t%6,tone:Math.floor(n()*6),size:.93+.137*n(),rain:t%3==1||t===6,phase:n()*Math.PI*2}}function Bf(){let e=s(1574),t=m.map(t=>({b:t,actors:Array.from({length:12},(n,r)=>zf(t,r,e))})),n={},i={};return function(e,a,o){let{p:s,t:c}=e;if(s.y>53)return;let l=a?59:91;for(let a of t){let{b:t}=a;if(!(Math.abs(s.x-t.x)>l+44||Math.abs(s.z-t.z)>l+44)){a.lanes??=[Lf(t,1),Lf(t,-1)];for(let t of a.actors){let u=a.lanes[t.dir===1?0:1];if(!u)continue;let d=(t.dir===1?1.29:1.061)*c+1.65*Math.sin(c*.172+t.phase)+t.offset,f=d*t.dir;Rf(u,f,t);let p=Math.hypot(s.x-t.x,s.z-t.z);if(p>l)continue;Rf(u,f-.96*t.dir,n),Rf(u,f+.96*t.dir,i);let m=Math.atan2(n.x-i.x,n.z-i.z);t.yaw=m;let h=Math.cos(m),g=Math.sin(m),_=(e,n)=>{let i=e.x-t.x,a=e.z-t.z,o=i*g+a*h,s=i*h-a*g;if(Math.abs(o)>n+1.06||Math.abs(s)>n)return;let c=(n-Math.abs(s))*M((n+1.06-Math.abs(o))/1.2,0,1);for(let n of[s>0?-1:1,s>0?1:-1]){let o=t.x+n*h*c,s=t.z-n*g*c;if(!(r(o,s,.34,0,1.91)||Math.hypot(o-e.x,s-e.z)<Math.hypot(i,a))){t.x=o,t.z=s;break}}};s.y<2&&!e.drive&&p<3&&_(s,1.21),Math.abs(e.car.x-t.x)<4&&Math.abs(e.car.z-t.z)<4&&_(e.car,2.71),t.walk=d/t.gait*Math.PI;let v=(s.x-t.x)*h-(s.z-t.z)*g;t.look=!e.drive&&s.y<2?M((4-p)*.45,0,1)*M(v,-1,1):0,t.distance=p,o(t)}}}}}var Vf=2*Math.PI,Hf=Math.PI,Uf=[0xc95a21,1919311,7022420,0xe6dec9,3556707,4408648],Wf=[0xff9a32,5373160,0xff525c,5550079,0xe083ff,9437183],Gf=[0xc79178,9001284,0xf7b69a,7292472,0xd6a889,0xba7c55],Kf=[2497316,1052190,0xc7dde1,0xec6940,1450804,3747123],qf=6912132,Jf=1450283,Yf=658968,Xf=0xc79652;function Zf(){let e=[];for(let[t,n]of[[.011,.23],[.196,.21],[.41,.158],[.604,.072],[.721,-.047]])e.push(new B(t,n));let t=new Oo(e,12),n=Array.from(t.index.array);t.setIndex([...n,...n.slice().reverse()]);let r=t.toNonIndexed();return r.computeVertexNormals(),t.dispose(),r}function Qf(e,t){let n=Bf(),r=new Ko,i=new K({map:t.glow,color:264,transparent:!0,opacity:.973,depthWrite:!1}),o=[];function s(t,n,i=r){let a=new Va(t,i,n);return e.add(a),a.frustumCulled=!1,a.instanceMatrix.setUsage(Bt),a.setColorAt(0,new W),a.instanceColor.setUsage(Bt),o.push(a),a}let c=s(new xo,1960),l=s(new Mo(.5,9,7),720),u=s(new So(.5,1.53,3,7).scale(1,1/2.53,1),765),d=s(new wo(.51,.379,1,10),340),f=s(Zf(),110),p=s(new No(.719,.011,4,12).rotateX(Hf/2),110),m=s(new Ao().rotateX(-Hf/2),110,i),h=new Cr,g=new W,_,v,y,b,x,S,C;function w(e,t,n,r,i,a,o,s,c=0,l=0,u=0,d=1){e.count>=e.instanceMatrix.count||(h.position.set(_+(t*x+r*S)*b,n*b,v+(r*x-t*S)*b),h.scale.set(i*b,a*b,o*b),h.rotation.set(c,y+u,l,`YXZ`),h.updateMatrix(),e.setMatrixAt(e.count,h.matrix),e.setColorAt(e.count++,g.set(s).multiplyScalar(d)))}function T(e,t,n,r,i,a,o,s,c=u){let l=r-e,d=t-i,f=a-n,p=Math.sqrt(d*d+f*f),m=Math.hypot(l,p);w(c,(e+r)*.5,(t+i)*.5,(n+a)*.5,o,m+o*.47,o,s,-Math.atan2(f,d),Math.atan2(l,p))}function E(e){_=e.x,v=e.z,b=e.size,y=e.yaw,x=Math.cos(y),S=Math.sin(y);let t=a(e.walk/Vf,1),n=Math.cos(t*Vf),r=.904-.026*Math.cos(t*Vf*2),i=r-.904,o=.026*Math.sin(t*Vf),s=Uf[e.coat],u=Wf[(e.coat+e.tone)%6],h=Gf[e.tone],g=e.distance<32,E=e.distance<14,D=e.coat===4||e.coat===1,O=e.coat===0||e.coat===5,k=C&&e.rain;g&&w(m,0,.047,0,1.68,1,2.61,0xffffff),w(d,o,1.234+i,0,.464,.528,.318,s,-.065,0,-.061*n),w(d,0,r,.023,.437,.265,.347,Jf,Hf),w(l,o,1.444+i,-.027,.489,.224,.327,s),w(l,o,1.665+i,-.061,.247,.313,.254,h),w(l,o,1.731+i,-.016,D?.324:.275,D?.406:.233,D?.359:.292,D?s:Kf[e.tone]);let A=M(-e.look*.85,-.7,.7);if(g){w(d,o,1.53+i,-.037,.244,.143,.239,D?s:Jf),w(c,o,1.663+i,-.185,.207,.071,.086,Yf,.017,0,A*.06),w(c,o,1.67+i,-.232,.164,.013,.011,u,0,0,0,2.91),w(l,o,1.58+i,-.124,.223,.135,.196,Jf),w(d,o,r+.08,0,.434,.108,.348,Yf),w(c,o,.994+i,-.176,.141,.068,.023,qf),w(c,o,1.23+i,-.158,.023,.43,.023,Xf,-.054),w(c,o+.099,1.373+i,-.15,.091,.021,.029,u,0,0,0,2.4),(e.coat===1||e.coat===2)&&(w(d,0,r-.074,.047,.549,.541,.387,s,Hf+.114),w(d,0,r-.343,.067,.558,.05,.392,Jf));for(let e of[-1,1])E&&(w(l,o+e*.121,1.644+i,-.043,.059,.116,.098,qf),w(c,o+e*.132,1.65+i,-.046,.036,.044,.058,u,0,0,0,1.96),T(o+e*.144,1.467+i,-.138,o+e*.089,1.169+i,-.149,.041,Jf,c),w(c,o+e*.207,1.028+i,0,.072,.148,.169,qf))}if(O){w(c,0,1.241+i,.191,.348,.449,.213,Yf,-.059),w(c,0,1.252+i,.264,.297,.352,.121,s,-.059);for(let e=0;e<3;e++)w(c,0,1.33+i-.051*e,.332,.22,.017,.014,e===0?u:qf,0,0,0,2.17)}else g&&w(c,0,1.378+i,.156,.292,.037,.031,u,0,0,0,2.46);for(let d of[-1,1]){let f=a(t+(d>0?.5:0),1),p=f<.5,m=p?f*2:(f-.5)*2,_=(p?m-.5:.5-m*m*(3-2*m))*e.gait/b,v=.108+(p?0:Math.sin(m*Hf)*.133),y=Math.hypot(r-v,_),x=Math.sqrt(Math.max(1e-4,.443**2-.25*y*y))/y,S=(v+r)*.5-x*_,C=_*.5-x*(r-v),E=.113*d;T(E,r,0,E,S,C,.176,Jf),T(E,S,C,E,v,_,.142,2306364),w(c,E,v-.024,_-.047,.146,.131,.266,Yf,p?0:-.24*Math.sin(Hf*m)),g&&(w(l,E,S,C-.028,.164,.147,.157,qf),w(c,E,v+.018,_+.089,.103,.029,.017,u,0,0,0,1.37),w(c,E,v-.077,_-.047,.15,.046,.28,4806235));let D=k&&d===1,O=D?-.064:-.021+d*n*.108,A=D?-.345:-.093+d*n*.216,j=(D?1.192:.867+.036*n*n)+i;T(o+d*.197,1.448+i,-.034,.277*d,1.146+i,O,.175,s),T(.277*d,1.146+i,O,.258*d,j,A,.132,Jf),w(l,.258*d,j,A,.132,.15,.137,h),g&&(w(l,d*.277,1.133+i,O,.158,.167,.159,qf),w(l,d*.236+o,1.379+i,O*.43,.176,.11,.191,u,0,0,0,1.11))}if(k){let e=2.063+i;if(T(.11,e+.24,-.13,.273,1.051+i,-.38,.028,qf,c),w(f,.11,e,-.13,1,1,1,s,.048,.065,0,.92),w(p,.11,e-.048,-.13,1,1,1,u,.048,.065,0,2.49),w(l,.11,e+.23,-.13,.079,.103,.075,Xf),E)for(let t=0;t<12;t++){let n=Vf*t/12;T(.11,e+.155,-.13,.11+.71*Math.sin(n),e-.047+.046*Math.sin(n)-.034*Math.cos(n),-.13+.71*Math.cos(n),.013,qf,c)}}}return(e,t,r)=>{C=r.rain&&e.sky.garden.light<.68;for(let e of o)e.count=0;n(e,t,E);for(let e of o){e.visible=e.count!==0;for(let t of[e.instanceMatrix,e.instanceColor])t.clearUpdateRanges(),e.visible&&(t.addUpdateRange(0,e.count*t.itemSize),t.needsUpdate=!0)}}}var $f=1120801,ep=3753037,tp=0x98b0b4,np=1189685,rp=-1,ip=-2,ap=0xbdfbff,op=[[0xe3dfd4,9908544,4420234,2699849,3708299],[0xffac24,0xffc44a,0xefd8a8,0xff7d26,2141852],[0xd75c2b,3571857,5662083,3696516,0xb4bbad],[3898774,0xc75851,0xf6e4cf,9018493,0xeaa340]];function sp(e){let t=new Z,[n,r]=C[e],i=e===2,a=e===1,o=e===3,s=i?.412:o?.29:.332,c=i?1.04:a?.82:o?.77:.685,l=i?2.41:a?1.63:o?1.58:1.36,u=i?.17:o?.34:.56,d=i?-2.27:-1.33,f=i?-.79:o?1.78:a?1.74:1.42,p=(f+d)*.5;t.box(0,.3,0,n*1.83,.266,r*1.91,$f);let m=(e,n,r)=>t.piece(Ld(e),0,0,0,1,1,1,n,r),h=i?.26:.197;m([[-r+.036,n*.882,h+.076,c-.096,n*.731],[-r+.267,n*.958,h,c+.015,n*.787],[-r*.65,n*.987,h-.031,c+.041,n*.848],[-.25,n*.963,h,c+.112,n*.81],[r*.66,n*.992,h,c+.118,n*.86],[r-.027,n*.899,h+.069,c,n*.743]],rp,40),t.box(0,c-.086,-r+.094,n*1.793,.214,.207,$f,32),t.box(0,c-.034,r-.094,n*1.832,.24,.204,$f,32),t.box(0,.339,-r+.02,n*1.56,.205,.112,$f),t.box(0,.217,-r+.08,n*1.813,.068,.189,ep,32),t.box(0,.327,r-.032,n*1.82,.138,.127,ep,32);for(let e=0;e<13;e++)t.box((e-6)*n*.101,.354,-r-.04,.022,.13,.031,ep,32);let g=f-d-u*2,_=i?.803:a?.742:.69;m([[d,n*.877,c-.02,c+.143,n*.771],[d+u,n*.894,c-.01,l,n*_],[f-u,n*.894,c-.01,l,n*_],[f,n*.877,c-.02,c+.125,n*.771]],np,39),t.box(0,l,p,n*_*2,.073,g+.034,rp,40);for(let a of[-1,1]){for(let e of[-1,1])t.line(a*n*.848,c+.094,p+e*(f-d)*.5,a*n*_,l+.014,p+e*g*.5,.073,rp,40);t.line(n*a*.89,c+.09,p,n*a*.811,l,p,.092,$f,40),t.box(n*a*.967,c-.026,.01,.032,.039,1.822,ep,32),t.box(n*a*.957,c-.117,.224,.091,.046,.281,tp,32),t.box(n*a*.943,.487,.13,.034,.355,.022,$f),t.box(n*a*.82,.34,-r+.05,.181,.162,.115,ep,32),t.box(n*a*.61,.34,r+.022,.304,.115,.075,$f),t.box(n*a*.88,c-.07,-1.05,.314,.115,.21,ep,32),t.box(n*a*.962,.36,.01,.046,.139,r*1.79,ep,32),t.light(n*a*.95,c-.14,-1.69,.065,.065,.38,0xff8621,2.17),t.light(n*a*.638,c-.076,-r-.02,n*.498,i?.16:.081,.046,ap,3.87),t.light(n*a*.849,c-.139,-r-.022,.058,.19,.033,ap,2.2),t.light(n*a*.73,c-.072,r+.022,n*.31,.105,.058,ip,4.1),e!==0&&t.light(n*a*.83,c+.02,r+.017,.086,.159,.046,ip,3.1);for(let e of[-1,1]){let i=e*r*.656;t.cyl(n*a*.896,s,i,2*s,n*.208,2*s,$f,0,0,0,J/2),t.cyl(n*a,s,i,s*1.44,n*.056,s*1.44,ep,32,0,0,J/2),t.cyl(n*a*1.032,s,i,s*1.22,.029,s*1.22,tp,32,0,0,J/2),t.cyl(n*a*1.048,s,i,s*.935,.034,s*.935,$f,32,0,0,J/2),t.cyl(n*a*1.068,s,i,s*.419,.04,s*.419,tp,40,0,0,J/2)}}t.box(0,.429,r-.01,.51,.173,.059,tp,32);for(let e=0;e<6;e++)t.box((e-2.5)*.074,.427,r+.023,.033,.082,.012,$f);if(i){t.box(0,1.041,-r+.022,1.22,.056,.14,ep,32),t.box(0,.512,-r+.018,1.522,.083,.06,ep,32);for(let e=0;e<4;e++)t.box(0,.927-e*.08,-r-.017,.681,.044,.016,e===1?tp:$f);t.box(0,l+.02,-2.02,1.835,.089,.4,ep,32);for(let e=0;e<5;e++)t.light((e-2)*.311,l+.059,-2.226,.164,.05,.047,0xff9817,1.88);t.box(0,1.724,.849,n*1.94,1.88,3.274,ep,32);for(let e of[-1,1]){t.box(e*n*.484,1.74,2.496,n*.926,1.688,.084,rp,32),t.box(e*n*.34,1.72,2.544,.069,1.42,.046,tp,32),t.light(e*n*.863,2.54,2.502,.16,.082,.108,ip,4.3),t.box(n*e*.98,1.73,.848,.046,1.61,3.04,rp,32);for(let r=0;r<7;r++)t.box(n*e,1.79,-.35+r*.381,.05,1.49,.065,ep,32);t.light(n*e,2.501,.82,.085,.055,3.101,0xff9c17,1.67)}}else if(a){t.box(0,l+.129,p,.814,.305,.41,$f),t.light(0,l+.177,p,.72,.159,.44,6684639,3.08);for(let e of[-1,1])for(let r=0;r<8;r++)t.box(n*.962*e,.625,-.69+r*.196,.037,.106,.137,$f)}else if(o)for(let e of[-1,1])t.box(.65*e,l+.089,p,.094,.101,g,tp,32);else{t.light(0,c+.021,r+.019,1.651,.036,.058,ip,3.47),t.box(0,c+.19,1.861,n*1.95,.064,.292,ep,32);for(let e of[-1,1])t.box(.63*e,c+.081,1.861,.097,.188,.171,$f)}return t}function cp(e,t){let n=new Ao(1,1);n.rotateX(-J/2);let r=new Va(n,new Ho({transparent:!0,depthWrite:!1,vertexShader:`varying vec2 pos;
    varying float brake;
    void main(){
      pos=(uv-.5)*vec2(7.,18.)+vec2(0.,3.2);
      brake=instanceColor.r;
      gl_Position=projectionMatrix*modelViewMatrix*instanceMatrix*vec4(position,1.);
    }`,fragmentShader:`varying vec2 pos;
  varying float brake;
  void main(){
    float x=abs(pos.x),z=pos.y;
    float shadow=.79*(1.-smoothstep(.81,1.25,max(x,abs(z)*.468)));
    float head=.36*smoothstep(1.81,2.42,z)*(1.-smoothstep(2.,11.9,z))*(1.-smoothstep(.05,1.+.16*z,abs(x-.66)));
    float tail=(.17+.47*brake)*smoothstep(1.86,2.36,-z)*(1.-smoothstep(2.,5.73,-z))*(1.-smoothstep(.02,1.16,abs(x-.71)));
    vec3 c=vec3(.32,.61,.95)*step(.01,head)+vec3(.97,.021,.002)*step(.01,tail);
    gl_FragColor=vec4(c,max(max(head,tail),shadow));
    #include <colorspace_fragment>
  }`}),t);return r.frustumCulled=!1,r.renderOrder=5,e.add(r),r}function lp(e,t){let n=Id(e,t.mat,C.map((e,t)=>sp(t)),60),r=cp(e,60),i=new U,a=new U,o=new W,s=new U().makeScale(7,1,18).setPosition(0,.032,-3.2),c=[0,0];return(e,t)=>{let l=0,u=e.p,d=t?106:u.y>22?229:158;n.begin();for(let t of e.traffic.all){let e=(t.x-u.x)**2+(t.z-u.z)**2;t.hidden||e>d*d||Math.abs(t.x)>580||Math.abs(t.z)>484||(i.makeRotationY(-t.yaw).setPosition(t.x,0,t.z),c[0]=op[t.model][t.variant],c[1]=t.brake?0xff2412:9180688,n.add(t.model,i,c),e<6724&&u.y<44&&l<60&&(r.setMatrixAt(l,a.multiplyMatrices(i,s)),r.setColorAt(l++,o.setRGB(+!!t.brake,0,0))))}n.flush(),r.visible=l!==0,l&&(r.count=l,r.instanceColor.needsUpdate=!0,r.instanceMatrix.needsUpdate=!0)}}var up=1055011,dp=6583425,fp=0xff662c,pp=9106943;function mp(e,t,n){return X(e,Ld(t),n)}function hp(e,t){let n=Y(e),r=Y(n),i=jd(1024,512,(e,t,n)=>{let r=s(724);e.fillStyle=`#516578`,e.fillRect(0,0,t,n);for(let n=0;n<110;n++)e.fillStyle=[`#071b24`,`#102a38`,`#ff4b26`,`#143843`,`#51ebef`,`#161c25`,`#e3b07d`][n%7],e.fillRect(r()*t,r()*220+90,r()*64,r()*192);e.fillStyle=`#b7d6ea`,e.fillRect(0,0,t,83),e.fillStyle=`#0b1a25`,e.fillRect(0,351,t,161)});i.mapping=303;let a=new Go({envMap:i,color:0xf5ece0,roughness:.235,metalness:.45,clearcoat:.78,clearcoatRoughness:.21,side:2,envMapIntensity:.97}),o=new Wo({color:1585993,roughness:.19,metalness:.83,envMap:i,envMapIntensity:.74,side:2}),c=new Wo({color:1450798,roughness:.36,metalness:.56,side:2});mp(r,[[-2.4,.83,.19,.36,.61],[-2.15,1.04,.17,.47,.8],[-1.48,1.1,.17,.64,.91],[-.65,.97,.15,.67,.82],[.75,.99,.17,.79,.83],[1.48,1.113,.16,.89,.87],[2.11,1.08,.22,.89,.98],[2.34,.96,.44,.8,.82]],a),mp(r,[[-1.28,.81,.54,.62,.72],[-.33,.851,.675,1.192,.66],[.56,.883,.724,1.243,.66],[1.92,.88,.789,.898,.78]],o),mp(r,[[-.39,.7,1.16,1.216,.59],[.4,.743,1.215,1.26,.61],[.72,.75,1.173,1.21,.61]],a),mp(r,[[-2.39,.89,.128,.194,.85],[-2.18,1.1,.134,.213,.91],[1.9,1.086,.13,.28,.93],[2.27,1,.195,.46,.91]],c);let l=new Z,u=[];for(let e of[-1,1]){l.line(.68*e,1.18,-.38,.844*e,.66,-1.21,.055,0xdee2df),l.line(.73*e,1.22,.59,.886*e,.88,1.92,.115,0xf7f2e5),l.line(.759*e,1.18,.48,.85*e,.712,.36,.064,up),l.box(e*.953,.66,.05,.049,.036,1.61,up),l.box(e*1.015,.207,0,.07,.145,2.35,up,28),l.light(e*1.051,.21,-.1,.033,.021,2.1,pp,1.77),l.box(e*.948,.696,.49,.036,.046,.26,dp,28),l.line(e*.89,.73,-.67,e*1.113,.866,-.69,.04,up),l.box(e*1.107,.87,-.695,.206,.112,.13,dp,28),l.box(e*1.107,.87,-.627,.198,.092,.025,up),l.box(e*.722,.402,-2.225,.51,.126,.14,up),l.light(e*.712,.435,-2.292,.475,.045,.063,0xc6faff,5),l.light(e*.923,.382,-2.244,.063,.109,.09,fp,4),l.box(e*.78,.306,2.232,.39,.266,.11,up,28);for(let t=0;t<4;t++)l.box(e*.78,.214+t*.054,2.297,.34,.018,.08,dp,28);for(let i of[-1,1]){let a=i*1.48,o=Y(n,e*1.022,.375,a),s=Y(o);u.push({steering:o,wheel:s,front:i});let l=new Z;for(let[e,t,n,r]of[[.76,.32,856086,0],[.647,.338,4671050,0],[.614,.348,462357,0],[.527,.354,3226177,0],[.173,.379,dp,0],[.109,.39,up,0]])l.cyl(r,0,0,e,t,e,n,0,0,0,J/2);for(let t=0;t<16;t++){let n=t*Ad/16;l.line(e*.18,Math.cos(n)*.067,Math.sin(n)*.067,e*.18,Math.cos(n+.21)*.299,Math.sin(n+.21)*.299,.045,t%2?0xc4c9c6:4806501,28),l.box(e*.165,Math.cos(n)*.35,Math.sin(n)*.35,.025,.032,.047,2107698,0,0,n,0)}l.light(.197*e,0,0,.02,.04,.04,fp,2),l.bake(s,t.mat);let d=X(r,new No(.409,.044,7,38,J),c,e*1.079,.375,a);d.rotation.y=J/2}}for(let e=0;e<10;e++){let t=.68+.129*e;l.box(0,1.23-.033*e,t,1.554+e*.012,.054,.112,1582897,28,0,.26)}l.box(0,.598,2.307,1.96,.413,.126,725790),l.box(0,.817,2.269,1.964,.065,.19,up,28),l.box(0,.374,2.29,1.85,.134,.113,dp,28),l.light(0,.735,2.38,1.82,.018,.034,0xff1d0b,1.54),l.light(0,.646,2.38,1.82,.036,.034,0xff1805,2.6);for(let e=0;e<16;e++)l.box((e-7.5)*.112,.264,2.31,.032,.158,.185,up);for(let e=0;e<7;e++)l.box((e-3)*.127,.619,-1.409,.053,.044,.45,up,0,0,-.17);l.bake(r,t.mat);let d=new K({color:new W(0xff2c12).multiplyScalar(3.2)});X(r,new xo(1.823,.047,.025),d,0,.698,2.386);let f=Q(r,t.glow,0,.7,2.392,3.78,.52,0xff1b08,.81),p=jd(512,144,e=>{e.fillStyle=`#101923`,e.fillRect(0,0,512,144),e.fillStyle=`#ff714c`,e.fillRect(0,0,44,144),e.fillStyle=`#f5eac1`,e.font=`bold 92px monospace`,e.fillText(`TF  071`,85,106)});return X(r,new Ao(.54,.142),new K({map:p}),0,.488,2.379),{root:n,paint:a,glass:o,carbon:c,env:i,update:e=>{let t=e.car;n.position.set(t.x,.012,t.z),n.rotation.y=-t.yaw,r.rotation.z=-.027*t.turn*M(t.speed/13,-1,1),r.rotation.x=t.brake?.022:Math.sin(e.t*6)*.004;for(let e of u)e.front===-1&&(e.steering.rotation.y=-t.turn*.35),e.wheel.rotation.x=-(t.odometer||0)/.38;d.color.set(t.speed<-.2?0xbfecff:0xff280e).multiplyScalar(t.brake?4.1:1.69),f.material.opacity=t.brake?.84:.29}}}function gp(e,t,n,r){let i=new Z;for(let e=0;e<4;e++){let t=e*12.5;i.box(0,0,t,3.22,2.47,12.18,0xb7c6ca,28),i.box(0,1.28,t,2.71,.37,11.68,_p,28),i.box(0,-1.48,t,2.79,.66,12.3,up,28),i.box(0,.19,t,3.25,1.39,12.2,up);for(let e=0;e<9;e++)i.light(0,.19,t+(e-4)*1.3,3.26,1.04,1.14,e%3==0?9091273:9563647,1.19);i.light(0,-.84,t,3.28,.09,12.22,pp,2.51)}i.light(0,-.51,-6.2,3,.22,.15,pp,3.6),i.light(0,-.51,43.7,3,.22,.15,fp,3.6);let o=i.bake(e,t.mat);return e=>{o.position.set(n,15.086,a(e*24+r,1180)-610)}}var _p=3490641;function vp(e,t){let n=new Z;n.box(0,0,0,1.76,.63,3.74,0xa5bfcb,28),n.box(0,.46,0,1.48,.51,2.1,up);for(let e of[-1,1])n.box(1.62*e,0,.1,1.78,.21,.81,dp),n.box(e*2.3,.1,.2,.72,.62,2.61,_p,28),n.light(e*2.3,.12,1.56,.54,.23,.17,pp,4),n.light(e*2.3,-.22,.13,.36,.11,2,fp,2);let r=n.bake(e,t.mat),i=[];for(let t=0;t<24;t++){let n=t?r.clone():r;e.add(n),i.push(n)}return e=>i.forEach((t,n)=>{let r=n%2==1?1:-1,i=a(e*(10+n*.92)+n*283,1240)-620;t.position.set(r*i,24+n%6*3.5+Math.sin(e*.9+n)*1.31,(n%9-4)*96+r*4),t.rotation.set(0,-r*J/2,.05*Math.sin(e+n))})}function yp(e,t){let n=Qf(e,t),r=lp(e,t),i=vp(e,t),a=Af(e,t),o=[gp(e,t,8.4,564),gp(e,t,-278.4,278),gp(e,t,296.4,924)];return(e,t,s)=>{n(e,t,s),r(e,t),i(e.t),a(e),o.forEach(t=>t(e.t))}}var bp=6452355,xp=0xc97538,Sp=1383462,Cp=725017,wp=0xe3f2ff,Tp=0xff210b,Ep=0xff8133,Dp=0xaeffff,Op=(e,t=1)=>new K({color:new W(e).multiplyScalar(t)}),kp=(e,t,n=.42)=>new Wo({color:e,metalness:t,roughness:n,side:2});function Ap(e,t,n,r,i,a,o,s){return X(e,new xo(a,o,s),t,n,r,i)}function jp(e,t,n,r,i,a){let o=X(e,new No(r,i,10,56,a),t,n,0,0);return o.rotation.y=J/2,o}function Mp(e,t,n,r,i){let a=jd(480,132,(e,t,n)=>{e.fillStyle=`#161e25`,e.fillRect(0,0,t,n),e.fillStyle=`#fa5b32`,e.fillRect(0,0,55,n),e.fillStyle=`#ffefde`,e.font=`bold 88px monospace`,e.fillText(i,81,98)});X(e,new Ao(.514,.138),new K({map:a}),t,n,r)}function Np(e,t,n,r){let i=Y(e),a=new Z,o=kp(2238518,.12),s=kp(8471847,.34),c=(e,t,n,r,a,o,s,c)=>{let l=new V(r-e,a-t,o-n);X(i,new So(s,Math.max(.001,l.length()-.68*s),4,10),c,(r+e)/2,(a+t)/2,(o+n)/2).quaternion.setFromUnitVectors(new V(0,1,0),l.normalize())};c(0,.94,.252,0,1.32,-.176,.208,o),c(0,1.217,-.065,0,1.379,-.18,.196,s),c(0,1.39,-.174,0,1.509,-.283,.102,n);let l=Y(i,0,1.562,-.361);X(l,new Mo(.178,22,18),n).scale.set(1,1.097,1.172),X(l,new Mo(.177,24,14),r,0,-.009,-.052).scale.set(1.046,.666,1.215),Ap(l,Op(Dp,2.6),0,-.009,.212,.19,.011,.01);for(let e of[-1,1])c(.056*e,.914,.219,.226*e,.688,-.183,.097,o),c(.226*e,.683,-.181,.213*e,.381,.126,.083,n),c(.213*e,.368,.139,.218*e,.321,-.067,.071,o),c(.162*e,1.329,-.166,.292*e,1.068,-.208,.082,s),c(.292*e,1.068,-.208,.344*e,1.036,-.545,.066,o),c(.344*e,1.036,-.551,.344*e,1.029,-.63,.054,n),a.ball(.239*e,.69,-.163,.142,.197,.18,bp,32),a.ball(.246*e,1.259,-.183,.192,.198,.187,Sp,32),a.cyl(.331*e,1.039,-.499,.148,.066,.148,bp,32,0,J/2),a.box(.189*e,.673,.351,.091,.045,.083,xp,32),a.light(.227*e,1.295,-.104,.116,.015,.02,Ep,2.14,0,0,-e*.436);a.box(0,1.237,.187,.336,.444,.161,Sp,32,0,-.719);for(let e=0;e<5;e++)a.box(0,1.131+.062*e,.386-.054*e,.233,.044,.032,bp,32,0,-.724);return a.light(0,1.315,.259,.148,.024,.039,Ep,2.14,0,-.724),a.bake(i,t.mat),{actor:i,helmet:l}}function Pp(e,t,n){let r=Y(e),i=Y(r),a=new Z,{glass:o,carbon:s}=n,c=n.paint.clone(),l=[],u=kp(1053728,.04,.68),d=kp(6576205,.62,.3),f=Op(Ep,2.36),p=Op(Tp,3);mp(i,[[-.803,.066,.32,.467,.051],[-.57,.185,.137,.64,.178],[-.21,.241,.115,.78,.184],[.204,.195,.159,.676,.152],[.492,.114,.519,.715,.074]],s),mp(i,[[-.859,.148,.813,.914,.116],[-.644,.239,.609,.961,.214],[-.47,.268,.498,1.001,.237],[-.29,.259,.24,.941,.215],[-.15,.251,.172,.904,.187],[.116,.184,.137,.431,.173]],c),mp(i,[[-.514,.193,.745,.938,.161],[-.301,.241,.857,1.066,.17],[-.101,.221,.791,1.04,.172],[.093,.18,.767,.873,.116]],c),mp(i,[[-.856,.151,.913,.933,.134],[-.765,.189,.937,1.063,.138],[-.544,.197,.972,1.162,.132]],o),mp(i,[[.023,.159,.721,.857,.132],[.193,.158,.764,.821,.128],[.461,.178,.835,.881,.139],[.719,.174,.891,1.01,.152],[.915,.134,.94,1.041,.112]],u),mp(i,[[.293,.133,.732,.764,.113],[.59,.16,.821,.938,.136],[.791,.19,.929,1.078,.122],[1.087,.154,1.026,1.086,.135]],c);for(let e of[-1,1]){a.line(.104*e,.755,.389,.127*e,.954,.938,.063,bp,32),a.line(.097*e,.415,.036,.138*e,.357,.731,.084,Sp,32),a.line(.146*e,.718,.339,.134*e,.366,.681,.043,xp,32),a.line(.246*e,1.038,-.516,.167*e,.441,-.866,.058,bp,32),a.line(.254*e,.941,-.548,.205*e,.667,-.763,.075,xp,32),a.line(.268*e,.952,-.519,.365*e,1.018,-.596,.034,bp,32),a.line(.252*e,.565,-.329,.21*e,.438,-.055,.025,bp,32),a.line(.239*e,.277,.062,.153*e,.506,.349,.061,Fp(e),32),a.light(.106*e,.91,-.856,.14,.021,.028,Dp,4,0,0,.141*e);for(let t=0;t<9;t++)a.cyl(.145*e,.572+t*.025,.42-t*.016,.072,.016,.072,Ep,32,0,-.62);for(let t=0;t<6;t++)a.box(.238*e,.462+t*.031,-.149,.025,.015,.206,Cp,32,0,.13);a.cyl(.208*e,.362,.164,.267,.091,.267,bp,32,0,0,J/2),a.cyl(.251*e,.362,.164,.236,.037,.236,Cp,32,0,0,J/2),a.cyl(.27*e,.362,.164,.061,.018,.061,xp,32,0,0,J/2);for(let t of[-1,1])Ap(i,p,.081*e,1.052+t*.014,1.086,.115,.014,.016).rotation.z=t*e*.244}a.cyl(0,1.041,-.58,.075,.83,.075,Sp,32,0,0,J/2),a.light(0,.273,-.51,.389,.022,.11,Ep,2.26),a.bake(i,t.mat);let m=Q(i,t.glow,0,1.058,1.1,1.27,.63,Tp,.49);Q(i,t.glow,0,.906,-.954,1.07,.59,Dp,.47);for(let e of[-1,1]){let n=e===1?.397:.36,r=Y(i,0,n,e===1?.792:-.844),a=Y(r),o=new Z,c=e===1?.119:.091;l.push({wheel:a,steering:r,radius:n,s:e}),jp(a,u,0,n-c,c).scale.z=1.23;for(let e of[-1,1])jp(a,d,e*c*1.08,n*.637,.026),jp(a,f,e*c*1.132,n*.589,.013),jp(a,s,e*c*.972,n*.523,.019);let p=X(a,new wo(n*.52,n*.52,.239,42,1,!0),d);p.rotation.z=J/2;for(let e=0;e<42;e++){let t=e*Ad/42;if(o.box(0,Math.cos(t)*(n-.008),Math.sin(t)*(n-.008),c*.81,.018,.025,Cp,32,e%2?.285:-.285,t),e%7==0)for(let e of[-1,1])o.box(e*c*1.255,Math.cos(t)*n*.59,Math.sin(t)*n*.59,.023,.037,.032,Sp,32,0,t)}o.bake(a,t.mat)}let{actor:h,helmet:g}=Np(i,t,s,o),_=Ap(i,s,-.223,.19,.197,.041,.417,.037);_.rotation.z=-.417;function v(e){let t=e.car;r.position.set(t.x,.009,t.z),r.rotation.y=-t.yaw;let n=t.turn*M(t.speed/17,-1,1);i.rotation.z=-n*.535+(e.drive?0:.074),i.position.y=-.047*Math.abs(n),h.visible=e.drive,_.visible=!e.drive,g.rotation.y=-t.turn*.244;for(let e of l)e.s<0&&(e.steering.rotation.y=-t.turn*(.366-.173*Math.abs(n))),e.wheel.rotation.x=-(t.odometer||0)/e.radius;p.color.set(t.speed<-.2?wp:Tp).multiplyScalar(t.brake?5.3:2.7),m.material.opacity=t.brake?.95:.49}return{root:r,paint:c,update:v}}function Fp(e){return e===1?xp:bp}function Ip(e,t,n){let r=Y(e),i=Y(r),a=new Z,o=[],{glass:s,carbon:c}=n,l=n.paint.clone();l.roughness=.341,l.metalness=.36;let u=kp(1185314,.031,.82),d=kp(4609119,.37),f=kp(0xb36639,.49),p=Op(Tp,2.87);mp(i,[[-2.51,.783,.482,1.331,.734],[-2.354,1.056,.428,1.433,.912],[-1.67,1.074,.391,1.531,1],[.403,1.049,.378,1.619,.974],[1.98,1.086,.474,1.304,1.013],[2.451,1.009,.524,1.273,.962]],l),mp(i,[[-2.337,.976,1.331,1.438,.916],[-1.913,.982,1.373,2.141,.879],[-1.441,1.012,1.416,2.208,.923],[.126,1.016,1.382,2.162,.917],[.491,.986,1.416,2.026,.871]],s),mp(i,[[-2.018,.935,2.127,2.226,.836],[-1.579,1.016,2.182,2.293,.872],[.427,.998,2.107,2.211,.874],[.711,.91,1.885,1.979,.799]],l),mp(i,[[-2.524,.781,.369,.606,.761],[-2.321,1.031,.328,.64,.986],[2.013,1.068,.344,.64,.989],[2.527,.997,.429,.621,.923]],c),Ap(i,l,0,1.712,.476,1.985,.774,.328),Ap(i,c,0,1.349,1.497,1.941,.12,1.648),Ap(i,c,0,1.028,2.456,1.884,.542,.042),Ap(i,d,0,.554,2.51,2.118,.183,.144),Ap(i,d,0,.591,-2.497,1.947,.188,.153),a.box(0,1,-2.519,1.256,.571,.061,Cp,32);for(let e=0;e<6;e++){a.box(0,.793+.079*e,-2.562,1.17,.025,.055,bp,32);let t=-.665+e*.266;a.box(t,2.335,-1.876,.241,.197,.151,Cp,32),a.light(t,2.333,-1.956,.188,.124,.032,wp,2.39)}for(let e=0;e<2;e++){let t=1.602+e*.419,n=1.489-e*.416,r=X(i,new wo(.242,.242,1.692,28),f,0,t,n);r.rotation.z=J/2;for(let r of[-1,1])a.cyl(r*.763,t,n,.53,.093,.53,e?2106672:Sp,32,0,0,J/2),a.cyl(r*.865,t,n,.261,.118,.261,bp,32,0,0,J/2),a.cyl(r*.6,t,n,.526,.064,.526,Cp,32,0,0,J/2),a.light(r*.541,t,n,.032,.493,.493,Ep,1.26)}for(let e of[-1,1]){Ap(i,l,e*1.029,1.565,-.327,.078,1.129,.823),Ap(i,c,e*.993,1.73,-1.144,.068,.754,.084),a.line(e*.927,2.148,-1.971,e*.976,1.386,-2.367,.086,bp,32),a.line(e*.74,1.462,-2.373,e*.095,1.57,-2.291,.032,Cp,32),a.line(e*.929,1.927,-1.793,e*1.268,1.827,-1.81,.045,bp,32),a.box(e*1.219,1.702,-1.809,.177,.451,.166,Sp,32),a.box(e*1.22,1.716,-1.716,.143,.323,.041,bp,32),a.box(e*1.043,1.542,.231,.062,1.132,.247,bp,32),a.box(e*1.048,.973,-.13,.055,.46,.618,Cp,32),a.box(e*1.033,1.289,-.073,.074,.083,1.946,Ep,32);for(let t=0;t<8;t++)a.box(e*1.102,.8+t*.047,-.135,.028,.022,.569,bp,32);a.box(e*1.108,.496,.046,.216,.109,1.737,Cp,32),a.light(e*1.221,.513,.06,.021,.029,1.42,Ep,1.83),a.line(e*.843,2.438,-1.781,e*.843,2.438,.317,.057,bp,32),a.line(e*.891,2.429,.306,e*1.032,1.342,1.321,.119,xp,32),a.box(e*.903,1.328,1.708,.102,.217,1.298,3495788,32),a.box(e*1.04,1.334,1.68,.056,.312,1.303,bp,32),a.box(e*.827,.981,-2.516,.394,.665,.101,Sp,32);for(let t=0;t<3;t++)a.light(e*.831,1.194-t*.198,-2.581,.308-t*.05,.085,.028,Dp,3.05);a.box(e*.885,1.012,2.476,.256,.667,.091,2106672,32),Ap(i,p,e*.896,1.027,2.539,.079,.551,.042),a.box(e*.33,1.032,2.483,.564,.356,.034,bp,32),a.box(e*.33,1.032,2.509,.479,.268,.035,Sp,32),a.light(e*.513,.678,2.497,.192,.028,.045,Ep,2.34),a.box(e*.553,.462,2.587,.126,.233,.095,xp,32);for(let t=0;t<3;t++)a.box(e*(.707+.075*t),.585,2.588,.063,.122,.026,t%2?Cp:xp,32,0,0,e*.37);a.line(e*.606,.422,-2.642,e*.437,1.094,-2.635,.086,bp,32),a.line(e*.623,.785,-2.661,e*1.02,.907,-2.598,.078,bp,32),a.line(e*1.02,.907,-2.598,e*1.016,.518,-2.469,.081,bp,32);for(let t=0;t<4;t++)a.box(e*.85,2.329,-1.656+t*.641,.062,.213,.064,bp,32),e>0&&a.box(0,2.311,-1.656+t*.641,1.654,.048,.068,bp,32);for(let n of[-1,1]){let s=n*1.523,l=Y(r,e*1.027,.519,s),f=Y(l);o.push({wheel:f,steering:l,f:n});let p=new Z,m=X(f,new wo(.506,.506,.411,36),u);m.rotation.z=J/2,jp(f,c,e*.167,.368,.067),jp(f,d,e*.207,.299,.021),p.cyl(e*.202,0,0,.56,.062,.56,Cp,32,0,0,J/2),p.cyl(e*.236,0,0,.234,.122,.234,bp,32,0,0,J/2);for(let t=0;t<32;t++){let r=t*Ad/32,i=Math.cos(r),a=Math.sin(r);p.box(0,.492*i,.492*a,.434,.062,.071,Sp,32,t%2?.1:-.1,r),t%4==0&&(p.cyl(e*.262,.193*i,.193*a,.046,.086,.046,Fp(n),32,0,0,J/2),p.line(e*.211,.127*i,.127*a,e*.21,.284*i,.284*a,.076,bp,32))}p.bake(f,t.mat),Ap(i,c,e*1.112,1.142,s,.319,.152,.774);for(let t of[-1,1])a.line(e*1.114,1.141,s+t*.381,e*1.119,.804,s+t*.653,.188,bp,32),a.line(e*1.162,.771,s+t*.66,e*1.16,.413,s+t*.677,.104,bp,32)}}a.box(0,1.098,-2.644,.91,.087,.087,bp,32),a.box(0,2.427,.31,1.773,.059,.061,bp,32),a.bake(i,t.mat),Mp(i,0,.797,2.532,`TF  404`);let m=[-1,1].map(e=>Q(i,t.glow,e*.904,1.042,2.59,.891,1.493,Tp,.59));return{root:r,paint:l,update(e){let t=e.car;r.position.set(t.x,.013,t.z),r.rotation.y=-t.yaw,i.rotation.z=.047*t.turn*M(t.speed/14,-1,1),i.rotation.x=t.brake?-.026:.005*Math.cos(e.t*4);for(let e of o)e.f<0&&(e.steering.rotation.y=-t.turn*.386),e.wheel.rotation.x=-(t.odometer||0)/.515;p.color.set(t.speed<-.2?Dp:Tp).multiplyScalar(t.brake?4.78:2.1);for(let e of m)e.material.opacity=t.brake?.952:.441}}}function Lp(e,t,n,r,i){let a=Y(e),o=n===1,s=n===2,c=new Z,l=o?-.22:s?-.298:-.257,u=o?-.63:s?-1.16:-.98,d=jd(768,224,()=>{});d.generateMipmaps=!1,d.minFilter=xe;let f=X(a,new Ao(o?.269:.44,o?.09:.141),new K({map:d,color:new W(1.74,1.74,1.74)}),0,l+(o?.037:.067),u+(o?.053:.258));f.rotation.x=-.289;let p=Y(a,0,l-(o?.108:.126),u*(o?.682:.559)),m=new Z;if(o){c.box(0,l+.012,u,.293,.148,.082,Sp,32,0,-.289),c.box(0,l-.099,u,.58,.142,.127,bp,32),m.box(0,-.049,-.051,.149,.083,.263,Cp,32,0,.419);for(let e of[-1,1]){m.ball(.267*e,.048,-.058,.119,.086,.118,Sp,32),m.light(.267*e,.052,.001,.045,.012,.008,Ep),c.line(.245*e,-.299,-.53,.316*e,-.126,-.589,.026,bp,32),m.line(0,0,0,.258*e,.046,-.086,.044,Fp(e),32),m.box(.263*e,.04,-.084,.143,.056,.074,Cp,32),m.light(e*.196,.052,-.063,.014,.054,.077,Dp,1.29),c.line(.316*e,-.126,-.589,.439*e,-.009,-.673,.019,Sp,32),c.box(.457*e,0,-.685,.208,.088,.037,Cp,32);let t=new Ao(.19,.067),n=t.attributes.uv;for(let t=0;t<n.count;t++)n.setX(t,(e>0?.43:0)+.57*n.getX(t));X(a,t,i,.457*e,0,-.665)}}else{let e=s?1.12:.911;c.box(0,l-.207,u,e*2.68,.428,.76,Cp,32),c.box(0,l-.003,u-.087,e*2.44,.102,.639,Sp,32,0,-.111),c.box(0,l+.044,u+.197,.519,.224,.082,Sp,32,0,-.289),c.box(0,l+.147,u+.178,.529,.029,.15,Cp,32);let t=.211;c.box(t,.417,-.673,.041,.29,.039,Sp,32),c.box(t,.279,-.666,.362,.125,.054,Cp,32),X(a,new Ao(.336,.102),i,t,.278,-.637),c.light(t,.219,-.637,.042,.003,.003,Dp);for(let e of[-1,1]){c.light(e*.274,l+.021,u+.24,.011,.106,.022,s?Ep:Dp,1.84),c.box(e*.406,l-.11,u+.399,.197,.113,.073,Cp,32);for(let t=0;t<4;t++)c.box(e*(.342+.041*t),l-.1,u+.451,.024,.042,.036,bp,32),c.light(e*(.342+.041*t),l-.141,u+.446,.019,.006,.009,t===0?Ep:Dp)}c.light(0,l-.018,u+.384,e*2.37,.012,.017,s?Ep:Dp,1.56);for(let e of[-1,1]){let t=s?.917:.711;c.line(e*t,l-.101,u-.04,e*t*.797,.493,-.332,.072,1581871,32),c.line(e*t*.947,l-.151,u-.072,e*t*.754,.528,-.354,.026,bp,32),c.box(e*.648,l-.122,u+.381,.25,.161,.054,1581871,32);for(let t=0;t<5;t++)c.box(e*.648,l-.167+t*.024,u+.418,.21,.009,.014,bp,32)}let n=s?.202:.168;X(p,new No(n,.028,9,50),kp(1515048,.07),0,0,0),m.cyl(0,0,0,.123,.095,.12,Sp,32,0,J/2),m.light(0,0,.049,.049,.01,.012,s?Ep:Dp,1.74);for(let e of[-1,1]){m.ball(e*n*.955,.002,.034,.101,.136,.115,Sp,32),m.box(e*n,.003,.096,.047,.032,.026,bp,32);for(let t=0;t<4;t++)m.ball(e*n*.851,.046-.022*t,.072,.056,.021,.035,2699586,32);m.line(0,0,0,n*e,0,0,.044,Sp,32),m.line(0,0,0,n*e*.48,-n*.887,0,.022,bp,32)}m.light(0,n,.009,.013,.038,.028,Ep)}c.bake(a,t.mat),m.bake(p,t.mat);let h=new V,g=new V(0,1,0),_=[-1,1].map(e=>{let t=X(a,new wo(.049,.069,1,14),kp(2304820,.22)),n=X(a,new wo(.054,.061,.042,14),kp(s?0xb15c2f:5138289,.33)),r=new V(e*(o?.419:.324),o?-.438:-.535,-.122),i=new V(e*(o?.267:s?.19:.162),o?.048:0,o?-.036:.039);return()=>{h.copy(i).applyQuaternion(p.quaternion).add(p.position).sub(r),t.position.copy(r).addScaledVector(h,.5),n.position.copy(r).addScaledVector(h,.86),t.scale.y=h.length(),t.quaternion.setFromUnitVectors(g,h.normalize()),n.quaternion.copy(t.quaternion)}}),v=``,y=d.image.getContext(`2d`);return{o:a,move(e){let{car:t}=e;a.position.set(t.x,r.eye,t.z),a.rotation.set(0,-t.yaw,o?-t.turn*M(t.speed/85,-.18,.18):0,`YXZ`),p.rotation.z=-t.turn*(o?.232:1.138);for(let e of _)e();let n=Math.round(Math.abs(t.speed)*3.6),i=[n,t.speed<0,t.boost,t.brake,Math.floor(e.energy*20)].join();if(i===v)return;v=i,y.fillStyle=`#08131b`,y.fillRect(0,0,768,224);let s=t.brake?`#ec5230`:t.boost?`#ffad45`:`#78f7ff`;y.fillStyle=s;for(let t=0;t<20;t++)y.fillStyle=t<e.energy*20?s:`#24415a`,y.fillRect(44+t*34,28,28,15);y.fillStyle=`#f4f7ed`,y.font=`bold 117px monospace`,y.fillText(String(n).padStart(3,`0`),273,165),y.font=`bold 40px monospace`,y.fillStyle=s,y.fillText(r.code,47,146),y.fillText(t.speed<-.1?`R`:t.brake?`ABS`:`D`,633,144),y.font=`22px monospace`,y.fillText(`KM / H`,340,204),d.needsUpdate=!0}}}function Rp(e,t){let n=hp(e,t),r=[n,Pp(e,t,n),Ip(e,t,n)],i=new Jn(448,146,{type:Ae,depthBuffer:!0}),a=new Ws(37,448/146,.23,860);i.texture.repeat.x=-1,i.texture.offset.x=1;let o=new K({map:i.texture,color:0xceedfa}),s=N.map((n,r)=>Lp(e,t,r,n,o)),c=-10;function l(n,r,o){if(!r.drive||r.garage.camera!==2){c=-10;return}if(r.t-c<(o?.148:.064))return;c=r.t;let l=r.car,u=s[l.model].o;a.position.set(l.x,r.garage.spec.eye+.2,l.z),a.rotation.set(-.044,-l.yaw+J,0,`YXZ`);let d=n.getRenderTarget(),f=t.groundCheap.value;t.groundCheap.value=1,u.visible=!1,n.setRenderTarget(i),n.render(e,a),n.setRenderTarget(d),t.groundCheap.value=f,u.visible=!0}for(let e of s)e.o.visible=!1;let u=null;function d(t){u&&=(e.add(u),null);let n=t.drive&&t.garage.camera===2;for(let[e,i]of r.entries()){let r=e===t.car.model;i.root.visible=r&&!n&&Math.hypot(t.p.x-t.car.x,t.p.z-t.car.z)<230,i.root.visible&&(i.paint.color.set(ce[t.garage.color][1]),i.update(t));let a=s[e];a.o.visible=r&&n,a.o.visible&&a.move(t)}}function f(t,n,i){let a=r[n.index];u&&u!==a.root&&(e.add(u),u.visible=!1,u=null),u||(t.add(a.root),u=a.root,a.root.visible=!0),a.paint.color.set(ce[n.swatches[n.index]][1]),a.update({t:i,drive:!1,car:{x:0,z:0,speed:0,turn:0,yaw:-n.angle,brake:!1}}),a.root.position.y+=.051}return{draw:d,display:f,mirror:l}}var zp=class e extends ha{constructor(t,n={}){super(t),this.isReflector=!0,this.type=`Reflector`,this.forceUpdate=!1,this._reflectionCameras=new WeakMap;let r=this,i=n.color===void 0?new W(8355711):new W(n.color),a=n.textureWidth||512,o=n.textureHeight||512,s=n.clipBias||0,c=n.shader||e.ReflectorShader,l=n.multisample===void 0?4:n.multisample,u=new Pi,d=new V,f=new V,p=new V,m=new U,h=new V(0,0,-1),g=new Kn,_=new V,v=new V,y=new Kn,b=new U,x=new Jn(a,o,{samples:l,type:Ae}),S=new Ho({name:c.name===void 0?`unspecified`:c.name,uniforms:zo.clone(c.uniforms),fragmentShader:c.fragmentShader,vertexShader:c.vertexShader});S.uniforms.tDiffuse.value=x.texture,S.uniforms.color.value=i,S.uniforms.textureMatrix.value=b,this.material=S,this.onBeforeRender=function(e,t,n){let i=this.getReflectionCamera(n);if(f.setFromMatrixPosition(r.matrixWorld),p.setFromMatrixPosition(n.matrixWorld),m.extractRotation(r.matrixWorld),d.set(0,0,1),d.applyMatrix4(m),_.subVectors(f,p),_.dot(d)>0&&this.forceUpdate===!1)return;_.reflect(d).negate(),_.add(f),m.extractRotation(n.matrixWorld),h.set(0,0,-1),h.applyMatrix4(m),h.add(p),v.subVectors(f,h),v.reflect(d).negate(),v.add(f),i.position.copy(_),i.up.set(0,1,0),i.up.applyMatrix4(m),i.up.reflect(d),i.lookAt(v),i.far=n.far,i.updateMatrixWorld(),i.projectionMatrix.copy(n.projectionMatrix),i.projectionMatrix.elements[8]*=-1,i.projectionMatrix.elements[12]*=-1,b.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),b.multiply(i.projectionMatrix),b.multiply(i.matrixWorldInverse),b.multiply(r.matrixWorld),u.setFromNormalAndCoplanarPoint(d,f),u.applyMatrix4(i.matrixWorldInverse),g.set(u.normal.x,u.normal.y,u.normal.z,u.constant);let a=i.projectionMatrix;i.isOrthographicCamera?(y.x=(Math.sign(g.x)+a.elements[8])/a.elements[0],y.y=(Math.sign(g.y)+a.elements[9])/a.elements[5],y.z=-n.far,y.w=1):(y.x=(Math.sign(g.x)+a.elements[8])/a.elements[0],y.y=(Math.sign(g.y)+a.elements[9])/a.elements[5],y.z=-1,y.w=(1+a.elements[10])/a.elements[14]),g.multiplyScalar(2/g.dot(y)),a.elements[2]=g.x,a.elements[6]=g.y,i.isOrthographicCamera?(a.elements[10]=g.z-s,a.elements[14]=g.w-1):(a.elements[10]=g.z+1-s,a.elements[14]=g.w),r.visible=!1;let o=e.getRenderTarget(),c=e.xr.enabled,l=e.shadowMap.autoUpdate;e.xr.enabled=!1,e.shadowMap.autoUpdate=!1,e.setRenderTarget(x),e.state.buffers.depth.setMask(!0),e.autoClear===!1&&e.clear(),e.render(t,i),e.xr.enabled=c,e.shadowMap.autoUpdate=l,e.setRenderTarget(o);let S=n.viewport;S!==void 0&&e.state.viewport(S),r.visible=!0,this.forceUpdate=!1},this.getRenderTarget=function(){return x},this.dispose=function(){x.dispose(),r.material.dispose()},this.getReflectionCamera=function(e){let t=this._reflectionCameras.get(e);return t===void 0&&(t=e.clone(),this._reflectionCameras.set(e,t)),t}}};zp.ReflectorShader={name:`ReflectorShader`,uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null}},vertexShader:`
		uniform mat4 textureMatrix;
		varying vec4 vUv;

		#include <common>
		#include <logdepthbuf_pars_vertex>

		void main() {

			vUv = textureMatrix * vec4( position, 1.0 );

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

			#include <logdepthbuf_vertex>

		}`,fragmentShader:`
		uniform vec3 color;
		uniform sampler2D tDiffuse;
		varying vec4 vUv;

		#include <logdepthbuf_pars_fragment>

		float blendOverlay( float base, float blend ) {

			return( base < 0.5 ? ( 2.0 * base * blend ) : ( 1.0 - 2.0 * ( 1.0 - base ) * ( 1.0 - blend ) ) );

		}

		vec3 blendOverlay( vec3 base, vec3 blend ) {

			return vec3( blendOverlay( base.r, blend.r ), blendOverlay( base.g, blend.g ), blendOverlay( base.b, blend.b ) );

		}

		void main() {

			#include <logdepthbuf_fragment>

			vec4 base = texture2DProj( tDiffuse, vUv );
			gl_FragColor = vec4( blendOverlay( base.rgb, color ), 1.0 );

			#include <tonemapping_fragment>
			#include <colorspace_fragment>

		}`};function Bp(e,t){let n=new Nr,r=new Ws(38,1,.053,220);n.fog=new Mr(3559780,.025),n.background=new W(1453120);let i=new Ms(0xcceaff,0x9bb2cc,1.54),a=new Zs(0xffdfc2,2.21);a.position.set(-9,11,4);let o=new Zs(7003391,1.54);o.position.set(8,6,-6);let c=new Js(0xff8846,46,11,1.84);c.position.set(-3,4,-2.2),n.add(i,a,o,c);let l=new Z,u=2568767,d=9698303,f=s(27665);for(let e=0;e<63;e++){let t=(f()-.5)*63,n=-16-f()*32,r=7+f()*26;l.box(t,r*.5-10,n,2+f()*4,r,2+f()*5,0xb3c6d7,3),e%3==0&&l.light(t,r-9.9,n,2,.06,2,d,2.44)}let p=X(n,new No(6.3,.19,7,134),new K({color:new W(3.8,.143,.034)}),-3.85,6.27,-18);p.rotation.y=J*.147;for(let e=0;e<48;e++){let t=e*Ad/48;l.light(-3.85+6.82*Math.cos(t),6.24+6.82*Math.sin(t),-18-.667*Math.cos(t),.14,.59,.12,0xff5321,1.53,0,0,t)}for(let e=-6;e<=6;e++){let t=e*2.84;l.box(t,3.14,-7.6,.116,7.6,.196,u,28),e%2==0&&(l.box(t,3.11,-7.27,.24,7.24,.31,4741481,28),l.light(t,2.452,-7.11,.073,3.33,.057,d,2.23)),l.line(t-.37,5.13,-8,t+1.37,6.74,-5.54,.184,u,28),l.box(t,6.27,-.5,.27,.427,18,u,28)}for(let e=-1;e<6;e++)l.box(0,e*1.33,-7.527,36,.059,.144,u,28);for(let e=-3;e<4;e++)l.box(e*4,1.59,-6.83,.14,3.294,.194,u,28),l.box(e*4,.291,-6.8,3.966,.69,.43,u,28),l.light(e*4,.434,-6.569,2.586,.061,.038,0xff9d57,2.72);for(let e=0;e<3;e++)l.box(0,.892+e*.243,-6.87,38,.065,.057,u,28);for(let e of[-1,1]){l.line(6.938*e,5,-5.491,8.663*e,0,-2.64,.384,u,28),l.box(8.133*e,2.35,-.447,.781,5.06,.78,3622995,28);for(let t=0;t<7;t++){let n=(t-3)*2.53;l.box(n,4.896,e*3.322,2.443,.153,.675,u,28),l.light(n,4.806,e*3.32,2.333,.06,.487,0xffe4c8,2.66)}}for(let e=0;e<3;e++)l.cable(-10,5.33+e*.31,-5.221,11,5.627,-4.912,2.747+e*.23,.024,u);for(let e=0;e<80;e++){let t=e*Ad/80,n=Math.cos(t),r=Math.sin(t);l.box(n*3.594,.026,r*3.594,.086,.05,.272,u,28,-t),l.light(n*3.59,.057,r*3.59,.055,.017,e%5==0?.236:.069,e%5?0xabe5df:0xff8a39,1.86,-t),l.box(n*3.74,.007,r*3.74,.013,.012,.292,0xad6231,28,-t)}for(let e=-6;e<=6;e++){let t=e*1.44;l.box(0,.004,t,28,.008,.014,u,28),l.box(t,.004,0,.017,.008,22,u,28)}l.bake(n,e.mat);let m=new zp(new Ao(56,48),{clipBias:74e-5,textureWidth:840,textureHeight:480,multisample:0,shader:{...zp.ReflectorShader,name:`Brushed concrete`,vertexShader:`uniform mat4 textureMatrix;
       varying vec4 uvProj; varying vec3 wp;
       void main(){uvProj=textureMatrix*vec4(position,1.);wp=(modelMatrix*vec4(position,1.)).xyz; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader:`varying vec4 uvProj; varying vec3 wp;
       uniform sampler2D tDiffuse,ground,scratches;uniform vec2 dims;
       void main(){
        vec2 at=wp.xz*.34;
        vec3 rough=texture2D(ground,at).rgb;
        vec2 n=texture2D(scratches,at*1.9).rg-.5;
        vec2 p=uvProj.xy/uvProj.w;
        vec3 mirror=texture2D(tDiffuse,p+n*.028).rgb;
        float radius=length(wp.xz);
        float under=1.-smoothstep(.49,1.15,length(wp.xz/dims));
        vec3 col=vec3(.019,.023,.028)+vec3(.077,.099,.126)*rough.g;
        col*=1.-.46*step(3.613,radius);
        col+=mirror*(.14+rough.r*.53);
        col*=1.-.78*under;
        gl_FragColor=vec4(col,1.);
        #include <colorspace_fragment>
       }`}});Object.assign(m.material.uniforms,{ground:{value:e.steel},scratches:{value:e.norm},dims:{value:new B(2,2)}}),m.rotation.x=-J/2,n.add(m);let h=X(n,new Ao(1,1),new K({color:776,transparent:!0,opacity:.98,map:e.glow,depthWrite:!1}),0,.033,0);h.rotation.x=-J/2;let g=new V,_=0;function v(e,i,a,o){let s=Math.min(.052,i-_);_=i;let c=document.getElementById(`turntable`).getBoundingClientRect(),l=c.left+c.width/2,u=c.top+c.height/2,d=innerWidth,f=innerHeight,p=Math.max(c.width,188),v=e.index,y=v===1,b=v===2,x=Math.max((y?1.49:b?3.2:2.99)*f/p/.344,(y?.99:b?1.83:1.48)*f/Math.max(161,c.height)/.344)+.6;r.aspect=d/f,r.setViewOffset(d,f,d*.5-l,f*.5-u,d,f);let S=y?.596:b?1.16:.74;r.position.set(0,S+.219*x,x),r.lookAt(g.set(0,S,0)),e.spin&&a.motion&&(e.angle+=s*.197),t.display(n,e,i),h.scale.set(y?2.98:5.44,y?4.03:8,1),h.rotation.z=e.angle,m.material.uniforms.dims.value.setScalar(y?1.261:2.373),o(n,r,{scan:0,t:i},a.quality===`eco`)}return v}var Vp=1449258,Hp=5070696,Up=0xc7d3db,Wp=0xc7884c,Gp=0xff582a,Kp=7535090,qp=(e,t=1)=>new K({color:new W(e).multiplyScalar(t)});function Jp(e,t,n,r,i,a){let o=X(e,new Ao(i,a),new K({map:t.glow,color:518,opacity:.98,transparent:!0,depthWrite:!1}),n,.046,r);o.rotation.x=-J/2}var Yp=[[300,251,141,174,1514532,0xa5684f],[793,235,143,167,9145997,0x9d5644],[1325,223,145,179,1712173,0xb16e46],[241,741,158,170,2564138,8276022],[758,757,147,177,0xc2c6cf,0xb1796b],[1272,745,157,159,0xd65e87,0xa5634c]];function Xp(e,t,n){let[r,i,a,o]=Yp[t],s=new Mo(1,36,24),c=s.attributes.position,l=s.attributes.uv;for(let e=0;e<c.count;e++){let t=c.getX(e),n=c.getY(e),s=c.getZ(e),u=n<-.1?1+(n+.1)*.14:1,d=s>0?.028*Math.exp(-t*t*51-(n+.13)**2*17):0,f=s>0?.018*Math.max(0,-n)*s:0;c.setXYZ(e,.115*t*u,.153*n,.121*s+d+f),l.setXY(e,(r+t*a)/1536,1-(i-n*o)/1024)}s.computeVertexNormals(),X(e,s,n,0,0,.024)}function Zp(e,n,r,i){let a=r.i,c=new Z,l=Y(e,0,.918,0),u=Y(l,0,.742,0),[,,,,d,f]=Yp[a],m=o[a].coat,h=p[a][2],g=s(a+1135),_=a===2,v=a===3;Xp(u,a,i),c.ball(0,.078,-.033,.257,.253,.264,_?m:d,32),c.ball(0,-.012,-.078,.251,.315,.198,_?m:d,32);for(let e of[-1,1])c.ball(e*.113,-.023,.013,.047,.078,.05,f,32),c.cyl(e*.138,-.019,.009,.056,.021,.051,Wp,32,0,0,J/2),c.light(e*.149,-.014,.007,.01,.026,.029,h,1.12);if(a===0||a===3){c.box(0,.095,.121,.268,.073,.065,Vp,32,0,-.37);for(let e of[-1,1])c.box(.064*e,.101,.152,.112,.056,.026,Wp,32,.12*e,-.37),c.box(.064*e,.102,.17,.098,.041,.022,a===0?0x9e5929:6300199,32,.12*e,-.37),c.light(.074*e,.127,.168,.072,.005,.004,a===0?0xff9937:0xff4621,1.18)}if(_){c.ball(0,.015,-.064,.347,.427,.319,m,32);for(let e of[-1,1])c.ball(.137*e,-.058,.018,.089,.367,.215,m,32,0,0,-e*.12);c.ball(0,.153,.014,.301,.106,.264,m,32)}else if(a===1)c.ball(0,.173,-.076,.143,.132,.143,d,32),c.ball(.059,.022,.142,.105,.093,.076,Vp,32),c.piece(`drum`,.059,.022,.188,.048,.014,.048,0xff160a,1,0,J/2,0,3.12),c.ball(0,-.136,.074,.146,.142,.124,d,32);else if(a===4){c.ball(0,.123,.031,.257,.094,.248,d,32);for(let e of[-1,1])c.ball(e*.119,-.032,-.036,.061,.324,.196,d,32,0,0,e*.07);c.light(0,.044,.156,.244,.006,.006,8244223,1.87)}else if(a!==3)for(let e=0;e<19;e++){let t=Ad*e/19;c.ball(.097*Math.sin(t),.118+g()*.027,.086*Math.cos(t),.096,.091,.082,d,32,t,g(),.54)}c.bake(u,n.mat),c.cyl(0,.576,0,.164,.196,.16,f,32),c.ball(0,.314,-.017,v?.558:.463,.69,.292,m,32),c.cyl(0,.252,-.012,.423,.44,.288,m,32),c.ball(0,.487,-.029,v?.642:.532,.224,.305,m,32),c.cyl(0,.557,-.027,.367,.146,.359,m,32),c.cyl(0,.629,-.027,.382,.031,.37,a===4?Up:Hp,32),c.box(0,.311,.144,.026,.536,.023,Vp,32),c.light(.009,.387,.161,.009,.227,.006,h,1.163),c.box(.082,.36,.145,.088,.043,.012,Vp,32),c.light(.082,.357,.155,.07,.014,.005,h,1.89),c.box(0,.028,-.009,.434,.085,.326,Vp,32),c.box(0,.029,.164,.089,.059,.021,Hp,32),c.box(0,.333,-.164,.367,.461,.183,Vp,32);for(let e of[-1,1]){c.box(.147*e,.342,.122,.053,.45,.052,a===4?Hp:Vp,32,0,-.008,-.085*e),c.box(.154*e,.233,.151,.076,.067,.046,Wp,32),c.box(.15*e,.095,.145,.135,.116,.053,Vp,32);let t=e*(v?.281:.247),n=(v||a===0)&&e===1;c.ball(t,.354,-.002,.157,.381,.171,m,32,0,.138,e*.152),c.ball(t,.467,-.009,.19,.212,.224,n?Hp:m,32),c.cyl(t,.306,.014,.172,.052,.187,n?Wp:Vp,32,0,.26,e*.135),c.ball(t+.019*e,.187,.044,.144,.161,.16,Vp,32),c.cyl(t+.011*e,.074,.106,.131,.266,.134,n?Hp:m,32,0,-.44,-e*.119),c.cyl(t,-.019,.15,.138,.064,.144,Vp,32,0,-.44,-e*.12),c.light(t,-.018,.221,.048,.018,.012,h,2.24),c.ball(t,-.093,.18,.103,.149,.117,Vp,32,0,-.228,0);for(let r=0;r<4;r++)c.ball(t+e*(.012-r*.015),-.161,.155+r*.022,.03,.079,.033,n?Wp:f,32,0,-.33,e*-.26)}if(a===5)for(let e=0;e<3;e++)c.cyl(-.206+e*.061,.531,.112,.057,.116,.057,0x9cccad,32),c.cyl(-.206+e*.061,.595,.112,.064,.026,.064,Wp,32),c.light(-.206+e*.061,.563,.145,.014,.067,.01,0xaaff3d,1.27);c.bake(l,n.mat),c.ball(0,.869,0,.424,.253,.291,Vp,32);for(let e of[-1,1]){let t=e*.124,n=e*.052;c.ball(t,.683,n,.201,.485,.202,2765374,32,0,-e*.135,-e*.073),c.cyl(t,.682,n,.194,.317,.197,2634561,32,0,-e*.156),c.ball(t,.459,n+.031,.171,.168,.18,Hp,32),c.cyl(t,.311,n,.144,.357,.153,Vp,32,0,.14),c.cyl(t,.21,n,.161,.197,.181,3420985,32),c.cyl(t,.297,n,.166,.036,.185,Hp,32),c.ball(t,.106,n+.056,.177,.173,.315,Vp,32),c.box(t,.041,n+.059,.178,.058,.321,Vp,32,e*.086),c.light(t,.113,n+.209,.07,.018,.019,h,1.12)}return c.bake(e,n.mat),Jp(e,n,0,.035,1.9,1.6),(e,n,i)=>{let o=e.t*1.84+a;l.position.y=.918+.0065*Math.sin(o),l.rotation.z=.012*Math.cos(o*.48);let s=Math.sign(t(r).x-r.x),c=s*n;u.rotation.y=c>0&&Math.hypot(n,i)<7?M(Math.atan2(-s*i,c),-.93,.93):Math.sin(.58*o)*.26,u.rotation.x=(e.drive?.15:-.018)+.035*Math.cos(o*1.26)}}function Qp(e,n,r,i){let a=Y(e,r.x,0,r.z),c=new Z,l=r.i,u=o[l],d=p[l][2],f=Math.sign(t(r).x-r.x),m=s(l*381+77);a.rotation.y=f*J/2;let h=Y(a),g=Zp(h,n,r,i),_=new W(d),v=jd(1024,160,(e,t,n)=>{e.fillStyle=`#0e1b24`,e.fillRect(0,0,t,n),e.fillStyle=`#`+_.getHexString(),e.font=`600 81px "PingFang SC",sans-serif`,e.fillText(u.job,46,110,545),e.textAlign=`right`,e.fillStyle=`#ead6b7`,e.font=`bold 39px "IBM Plex Mono"`,e.fillText(`0`+(l+1)+`  /  `+p[l][1],t-41,99,341),e.fillStyle=`#`+_.getHexString(),e.fillRect(0,1,t,5),e.fillRect(0,154,t,6)});X(a,new Ao(3.1,.493),new K({map:v,color:new W(1.62,1.62,1.62)}),0,2.481,.522),c.box(0,1.18,-.88,3.09,2.36,.255,Vp,28);for(let e=0;e<28;e++)c.box(-1.494+e*.11,1.18,-.746,.033,2.32,.064,Hp,28);c.box(0,2.53,-.355,3.34,.394,1.736,Vp,28),c.box(0,2.768,-.355,3.386,.086,1.808,Hp,28),c.light(0,2.295,.17,2.844,.068,.095,0xffcea6,3.06),c.box(0,.082,-.722,3.32,.16,.619,Hp,28),c.cable(-1.4,2.34,-.446,1.42,2.37,-.49,.417,.022);for(let e of[-1,1]){let t=e*1.069;c.box(1.464*e,1.176,-.447,.137,2.373,.416,$p(l),28),c.light(1.463*e,1.452,-.214,.067,1.723,.061,d,2.65),c.box(t,.438,-.461,.744,.87,.731,Hp,28),c.box(t,.496,-.084,.624,.593,.045,Vp,28),c.light(t,.721,-.043,.531,.056,.032,d);for(let e=0;e<4;e++)c.box(t,.297+e*.08,-.053,.527,.041,.066,$p(l),28);if(c.box(t,.936,-.413,.852,.167,.886,Wp,28),l===5||l===2){c.cyl(t,1.15,-.37,.459,.336,.431,Vp,28);for(let e=0;e<15;e++){let n=e*.98,r=.56+m()*.456,i=t+.284*Math.sin(n),a=-.372+.252*Math.cos(n);c.line(t,1.24,-.372,i,1+r,a,.014,6458182),c.ball(i,1+r,a,.143,.253,.061,9485656,32,n,.643,.322),l===5&&c.ball(i,1.078+r,a,.065,.067,.091,0xff71ba,1,0,0,0,1.785)}}else if(l===0||l===3)for(let e=0;e<4;e++){let n=t-.273+e*.181,r=.316+m()*.431;c.cyl(n,1+r/2,-.273,.126,r,.122,Up,28),c.cyl(n,1+r,-.273,.134,.069,.14,Vp,28),c.light(n,1.086+r*.4,-.207,.039,r*.54,.017,d,1.65),c.cable(n,1+r,-.246,n+.112,2.35,-.713,.331,.019)}else for(let e=0;e<10;e++)c.box(t,1.054+e*.1,-.47,.637,.081,.421,Hp,28),c.box(t,1.054+e*.1,-.24,.576,.065,.051,Vp,28),c.light(t-.184,1.054+e*.1,-.209,.122,.016,.012,e%2?Kp:d,1.63)}c.bake(a,n.mat);let y=[0xff9b4d,5030140].map((e,t)=>{let r=new Z;for(let n of[-1,1])if(r.light(n*1.654,2.534,-.021,.03,.19,1.053,e,1.99),t){r.box(1.71*n,2.016,-.427,.267,1.31,.371,Vp,28);for(let t=0;t<8;t++)r.light(1.71*n,1.53+t*.14,-.232,.197,.051,.037,e,2,0,0,.24)}else for(let t=0;t<4;t++){let i=n*(1.62+t*.411),a=2.557-.385*Math.sin(t*.7);r.line(n*1.57,2.68,-.383,i,a+.131,-.38,.021,Vp),r.ball(i,a,-.382,.201,.249,.201,e,1,0,0,0,2.47)}return r.light(0,2.845,-.096,3.356,.061,.53,e,1.94),r.bake(a,n.mat)});Jp(a,n,0,-.358,5.24,2.43);let b=X(a,new ko(.221),new K({wireframe:!0,color:0xffaf52}),0,3.29,0),x=Q(a,n.glow,0,3.29,0,1.58,1.67,0xff902c,.32);return e=>{let t=j(e.p,r);if(a.visible=t<143&&e.p.y<94,!a.visible)return;h.visible=t<58,h.visible&&g(e,e.p.x-r.x,e.p.z-r.z);let n=e.street.book[r.i];b.visible=x.visible=n===-1,b.rotation.y=e.t*.871,b.position.y=3.26+Math.sin(e.t*1.83)*.082,y.forEach((e,t)=>e.visible=t===n)}}function $p(e){return[8732971,5451320,2702162,8602679,8821683,4810564][e]}function em(e,n,r){let i=Y(e,r.x,0,r.z),a=new Z,o=p[r.i][2];i.rotation.y=Math.sign(t(r).x-r.x)*J/2,a.box(0,.744,0,1.129,1.488,.917,Hp,28),a.box(0,.721,.444,.976,1.273,.06,Vp,28),a.box(0,.115,0,1.222,.23,1.086,Vp,28),a.light(0,.173,.553,1.06,.042,.032,o,1.58),a.box(0,1.35,.486,.88,.086,.055,Up,28);for(let e=0;e<6;e++)a.box(0,.388+e*.067,.484,.821,.044,.048,Hp,28),a.light(-.26+.086*e,.951,.555,.043,.289-e*.026,.064,o,1.44);for(let e of[-1,1])a.light(.455*e,.863,.491,.02,.833,.031,Gp,1.79);if(r.tool===`sync`){a.box(0,1.711,0,.182,.554,.293,Vp,28);for(let e of[.423,.327,.145])a.cyl(0,2,.205+e*.1,e*2,e*.158,e*2,e===.327?Hp:Vp,28,0,J/2);for(let e=0;e<12;e++)a.light(.36*Math.cos(e*J/6),2+.36*Math.sin(e*J/6),.288,.071,.026,.006,o,2,0,0,e*J/6)}else if(r.tool===`pipe`){for(let e=0;e<4;e++){let t=e*.257-.382;a.cyl(t,1.814,0,.144,.828,.144,Wp,28),a.cyl(t,2.112,0,.186,.085,.186,Up,28),a.light(t,1.82,.072,.034,.456,.033,o)}a.box(0,2.236,0,1.056,.132,.362,Vp,28)}else a.box(0,1.623,0,.728,.279,.516,Vp,28),a.light(0,1.642,0,.745,.056,.533,o),a.box(0,1.846,0,.312,.107,.093,Wp,28);a.bake(i,n.mat);let s=X(i,new ko(.187),qp(0xffbc44,2.39),0,2.942,0);return Jp(i,n,0,0,2.38,2.19),e=>{let t=e.street.focus===r;i.visible=e.p.y<60&&j(e.p,r)<(t?226:66),i.visible&&(s.visible=t,s.rotation.y=e.t*1.88,s.position.y=2.92+Math.sin(e.t*2.43)*.077)}}function tm(e,t){let n=Y(e),r=Y(n),i=new Z;i.ball(0,0,0,.974,.72,.984,Vp,32),i.ball(0,.085,0,1.115,.658,.867,Hp,32),i.box(0,.146,.251,.932,.254,.536,Up,32,0,.146),i.cyl(0,0,.472,.439,.194,.439,Vp,32,0,J/2),i.cyl(0,-.382,0,.563,.159,.563,Vp,32),i.piece(`drum`,0,-.479,0,.46,.036,.46,Gp,1,0,0,0,3.1);let a=[];for(let e of[-1,1]){let n=e*.921;i.box(e*.582,.06,0,.53,.138,.257,Vp,32),i.cyl(n,0,0,.244,.482,.244,Vp,32),i.light(n,-.22,0,.182,.068,.186,Kp,2.295),i.box(.45*e,-.226,-.144,.16,.433,.292,Wp,32,0,.14,e*.418),i.light(.46*e,.116,.48,.126,.047,.018,Gp,2.6),i.line(e*.211,.28,0,.313*e,.724,-.316,.033,Vp),i.light(.313*e,.724,-.316,.042,.081,.049,Gp,2.34);let o=X(r,new No(.441,.053,8,28),qp(6387330),n,.094,0);o.rotation.x=J/2;let s=Y(r,n,.081,0),c=new Z;for(let e=0;e<3;e++)c.box(0,0,0,.804,.036,.063,Up,32,e*J/3);c.bake(s,t.mat),a.push(s)}i.bake(r,t.mat);let o=X(r,new Mo(.146,16,12),qp(Gp,2.96),0,0,.557),s=Q(r,t.glow,0,0,.64,1.43,1.35,Gp,.66),c=new To(4.26,1,48,1,!0),l=X(n,c,new K({color:0xff9139,opacity:.084,blending:2,transparent:!0,side:2,depthWrite:!1}));l.frustumCulled=!1;let u=X(n,new jo(4.12,4.225,64),qp(Gp,1.92));u.rotation.x=-J/2;let d=X(n,new Ao(11,11),new K({map:t.glow,color:0xff6039,transparent:!0,opacity:.87,depthWrite:!1,blending:2}));d.rotation.x=-J/2;let f=X(n,new jo(.968,1,84),new K({color:5831679,transparent:!0,depthWrite:!1,opacity:.96,blending:2}));f.rotation.x=-J/2;let p=X(n,new wo(.051,.023,1,6),qp(0xff471a,3.02)),m=new V,h=new V(0,1,0),g=c.attributes.position,_=g.array.slice();return e=>{let t=e.street,i=t.guard,c=e.t;if(n.visible=t.danger,!n.visible)return;let{beam:v}=i;r.position.set(i.x,i.y,i.z),r.rotation.set(t.disabled?.379:.073*Math.sin(c*2.13),Math.atan2(v.x-i.x,v.z-i.z),t.disabled?.392:Math.sin(c*2.26)*.052,`YXZ`),a[0].rotation.y=c*(t.disabled?1.56:18.11),a[1].rotation.y=-a[0].rotation.y;let y=t.disabled?Kp:t.busy||t.detected?0xff2312:0xff9d2e;if(o.material.color.set(y).multiplyScalar(3),s.material.color.set(y),l.visible=u.visible=d.visible=!t.disabled,!t.disabled){for(let e=0;e<g.count;e++){let t=_[e*3+1]>0;g.setXYZ(e,t?i.x:_[e*3]+v.x,t?i.y-.41:.09,t?i.z:_[e*3+2]+v.z)}g.needsUpdate=!0,u.position.set(v.x,.093,v.z),u.material.color.set(y).multiplyScalar(1.98),d.position.set(v.x,.082,v.z),l.material.color.set(y),d.material.color.set(y)}p.visible=t.busy&&t.bolt>1.09,p.visible&&(m.set(e.p.x-i.x,1.06-i.y,e.p.z-i.z),p.position.copy(r.position).addScaledVector(m,.5),p.scale.y=m.length(),p.quaternion.setFromUnitVectors(h,m.normalize())),f.visible=t.burst>0,f.visible&&(f.position.set(t.burstAt.x,.166,t.burstAt.z),f.scale.setScalar(25*(1-t.burst/.7)),f.material.opacity=t.burst*1.39)}}function nm(t,n){let r=new As().load(`./art/cast.webp`);r.colorSpace=Pt;let i=new K({map:r,color:new W(1.064,1.033,1.007)}),a=[...e.map(e=>Qp(t,n,e,i)),...h.flat().map(e=>em(t,n,e)),tm(t,n)];return e=>{for(let t of a)t(e)}}var rm=0xcf8343,$=4609383,im=2107189,am=0xe2d7ba,om=0xff973e,sm=7140863,cm=1054499,lm=(e,t=1)=>new K({color:new W(e).multiplyScalar(t)});function um(e,t,n,r,i,a,o,s=1,c=0,l=0){let u=X(e,new No(i,a,6,64),lm(o,s),t,n,r);return u.rotation.set(c,l,0),u}function dm(e,t,n,r,i,a,o,s,c,l){let u=jd(1024,256,(e,t,n)=>{e.fillStyle=`#0d1720`,e.fillRect(0,0,t,n),e.fillStyle=l,e.fillRect(5,0,15,n),e.fillRect(t-20,0,15,n),e.textAlign=`center`,e.font=`600 113px "PingFang SC",sans-serif`,e.fillText(s,t/2,130,t-65),e.font=`bold 48px "IBM Plex Mono",monospace`,e.fillText(c,t/2,216,t-62)}),d=X(e,new Ao(i,a),new K({map:u,color:new W(1.44,1.44,1.44)}),t,n,r);return d.rotation.y=o,d}function fm(e,t,n,r,i){let a=r.level;for(let e of[-1,1]){for(let n of[-1,1]){let r=-8+n*1.08,o=e*1.56;t.box(r,a*.5+3.5,o,.31,a+7,.32,$,28),t.cyl(r,a*.5+2.2,o-e*.28,.133,a+4.4,.133,am,28),t.light(r+.174,a*.5,o,.035,a,.065,i,1.9);for(let e=1;e<a+6;e+=4)t.box(r,e,o,.41,.32,.43,im,28)}t.box(-8,3.37,e*1.6,2.49,.68,.4,$,28);for(let n=4;n<a;n+=4)t.line(-9.03,n,e*1.61,-6.97,n+4,e*1.61,.078,$,28),t.box(-8,n,e*1.64,2.35,.17,.21,im,28);t.line(-8,a+6.6,e*1.54,-20,a+.25,e*5.9,.091,rm,28),t.cable(-8,a+6.6,e*1.49,-18,a+.5,e*5.9,.94,.041),t.box(-8,1.27,e*1.61,2.4,2.54,.22,$,28),t.light(-6.72,1.51,e*1.63,.13,2.79,.087,i),t.light(-6.73,a+6.82,e*1.58,.14,.34,.19,0xff3828,4);for(let n of[-1,1]){let r=-25+n*2.46,o=e*3.61;t.cyl(r,a*.5-1.15,o,1.61,a+1.7,1.61,$,28),t.cyl(r,-.28,o,4.86,5.15,4.86,$,29);for(let e=0;e<a;e+=5.8)t.cyl(r,e,o,1.92,.61,1.92,im,28),t.cyl(r,e+.44,o,1.85,.12,1.85,rm,28);t.line(r,a-11,o,r+n*6,a-.5,e*5,.91,$,28),t.line(r,a-16,o,r+n*9,a-.75,e*1.36,.54,$,28),t.light(r,a*.5,o+e*.83,.17,a-.8,.11,i,1.62)}t.line(-27.45,a-12,e*3.6,-47,a-1,e*3.9,.67,$,28),t.line(-27.45,a-5,e*3.6,-44,a-.98,e*4.3,.3,im,28);for(let n=0;n<6;n++){let r=-30-n*2.3;t.box(r,a-(9.6-n*1.26)/2,e*3.66,.32,9.6-n*1.26,.42,$,28)}t.cable(-39,a-.8,e*3,-28,a-2,e*3,2.65,.081)}t.box(-8,a+6.56,0,2.47,.53,3.46,$,28),t.box(-7.94,3.38,0,2.56,.94,3.52,im,28),t.light(-6.67,2.88,0,.12,.047,3.55,i),t.box(-6.62,1.4,1.31,.31,.8,.27,im,28),t.light(-6.43,1.51,1.31,.07,.26,.21,sm),dm(e,-6.626,3.38,0,3.24,.79,J/2,r.name,`↑  `+a+` M   /   VT–2   LANDING`,r===f[0]?`#ffbf66`:`#95f6ff`);let o=Y(e),s=new Z;s.box(-8,.06,0,2.32,.19,3,$,28),s.box(-8,2.67,0,2.32,.17,3,im,28);for(let e of[-1,1]){s.light(-8,2.56,e*1.27,2.25,.047,.067,i),s.light(-8,.19,e*1.27,2.21,.029,.045,i),s.box(-8,.64,e*1.3,2.09,.98,.12,im,28),s.box(-8,1.23,e*1.22,2.13,.055,.055,rm,28);for(let t of[-1,1])s.box(-8+e*.92,1.33,t*1.17,.067,2.57,.067,rm,28);s.light(-8+e*1.08,.16,0,.063,.055,2.28,i),s.light(-8+e*1.08,2.55,0,.063,.055,2.3,i)}return s.bake(o,n.mat),o}function pm(e,t,n,r){let i=new K({color:4820391,transparent:!0,opacity:.093,side:2,depthWrite:!1});for(let[n,a]of[[-12.6,7.3],[-36,4.6]]){t.box(n,-.37,0,a,.71,3.6,$,28);for(let o of[-1,1]){t.box(n,.106,o*1.64,a,.27,.27,$,28),t.box(n,1.13,o*1.61,a,.074,.079,rm,30),t.light(n,.21,o*1.49,a,.07,.057,r,2.45),t.light(n,1.081,o*1.61,a,.03,.035,r,1.82);for(let e=-a/2;e<a/2;e+=.92)t.box(n+e,.66,o*1.61,.065,1.13,.054,$,28);X(e,new Ao(a,1.04),i,n,.67,o*1.6)}for(let e=-a/2;e<a/2;e+=.56)t.box(n+e,.004,0,.024,.012,3,rm,28)}t.box(-25,-.69,0,18.24,1.29,12.39,im,28),t.box(-25,-.067,0,18.2,.134,12.1,r===om?9722172:6913671,31),t.box(-25,5.17,0,18.3,.135,4.42,$,28);for(let a of[-1,1]){let o=a*6.04;t.box(-25,.25,o,18.29,.52,.23,im,30),t.light(-25,.51,o-.13*a,17.91,.05,.07,r,2.7),t.box(-25,-.84,o,18.28,.154,.43,rm,28),t.light(-25,-.51,o+a*.16,18.29,.087,.12,r,1.9),t.box(-25,2.53,o,18.2,.072,.11,$,28),t.box(-25,1.19,o,18.21,.045,.12,rm,30),X(e,new Ao(18,2.5),i,-25,1.26,o);for(let e=0;e<=6;e++){let n=-34+e*3;t.box(n,1.27,o,.13,2.65,.21,$,28),t.box(n,1.27,o-.1*a,.036,2.53,.056,rm,30),t.box(n+.116,1.27,o,.04,2.6,.1,$,28);for(let i=0;i<9;i++){let o=i*J/18,s=(i+1)*J/18,c=e=>2.5+2.73*Math.sin(e),l=e=>a*6.02*Math.cos(e);t.line(n,c(o),l(o),n,c(s),l(s),.18,$,28),t.line(n,c(o)-.08,l(o)*.983,n,c(s)-.08,l(s)*.983,.05,rm,30),e%2==1&&t.line(n-.116,c(o)-.06,l(o)*.982,n-.116,c(s)-.06,l(s)*.982,.036,r,1,2.22),e===0&&i%2==0&&t.box(-25,c(o),l(o),18,.074,.077,im,28)}}let s=-25+9*a;for(let e of[-1,1]){t.box(s,1.64,e*3.82,.28,3.38,4.54,im,30),t.box(s,3.71,e*2.53,.29,.97,3.91,$,28),t.box(s,4.47,e*2.01,.29,.7,3.04,im,28),t.box(s,1.56,e*1.56,.52,3.12,.38,$,28),t.light(s,1.5,e*1.355,.43,2.96,.057,r,2.37);for(let n=0;n<20;n++)t.box(s-.17*a,1.63,e*(1.84+n*.211),.07,3.2,.047,rm,30)}for(let i of[-1,1]){let o=s+a*.227;t.box(o,1.591,i*3.79,.17,2.88,3.82,$,28),t.box(o+.1*a,1.677,i*3.78,.093,2.26,3.32,im,28);for(let e=0;e<13;e++)t.box(o+.178*a,.736+e*.156,i*3.78,.129,.071,3.22,$,30);t.light(o+.227*a,.31,i*3.78,.061,.052,3.35,r,1.36);for(let e of[-1,1])t.cyl(o+.209*a,1.571,i*(3.78+e*1.469),.09,2.91,.09,rm,30);t.box(o+a*.269,1.737,i*3.78,.15,1.25,.133,im,28),t.light(o+a*.36,1.737,i*3.78,.066,.98,.077,r,2.71),Q(e,n.glow,o+a*.49,1.737,i*3.78,1.97,2.855,r,.25),t.line(s+a*.23,.01,i*5.67,s+a*.23,2.68,i*5.78,.16,$,28);for(let e=0;e<8;e++){let n=e*J/16,o=(e+1)*J/16;t.line(s+a*.127,2.45+2.65*Math.sin(n),i*5.93*Math.cos(n),s+a*.127,2.45+2.65*Math.sin(o),i*5.93*Math.cos(o),.071,r,1,1.92)}}dm(e,s+a*.255,3.69,0,3.22,.94,a*J/2,r===om?`空中电台`:`天闸观测台`,r===om?`LIVE   /   FM 48`:`OBSERVATORY   /   72`,r===om?`#ffd18a`:`#8bfbff`),t.box(s,3.87,0,.36,1.92,3.51,im,30),t.light(s,2.92,0,.53,.051,2.77,r,2.22),dm(e,s-a*.255,3.49,0,3.08,.75,-a*J/2,a>0?`升降梯`:`起降区`,a>0?`↓   STREET`:`↑   VT–2`,r===om?`#ffd18a`:`#8bfbff`);for(let i=0;i<2;i++){let o=-28.05+6.13*i,s=3.12*a;t.box(o,3.57,s,3.68,.126,.19,im,30),t.light(o,3.49,s,3.56,.057,.117,r,4.3);for(let e of[-1,1])t.box(o+e*1.48,3.99,s,.027,.94,.027,im,30);Q(e,n.glow,o,3.48,s,5,1.44,r,.14)}}let a=X(e,new wo(1,1,18,36,1,!0,0,J),i,-25,2.5,0);a.scale.set(2.73,1,6.02),a.rotation.z=J/2}function mm(e,t,n,r){let i=r?sm:om,a=s(7311),o=[];t.box(-28,.49,-4.39,5.49,.98,1.61,im,30),t.box(-28,1.44,-4.72,5.47,1.45,.8,$,30),t.box(-28,.98,-4.03,5.57,.145,1.37,am,30),t.box(-28,1.19,-3.91,5.48,.2,.91,$,30,0,.294),t.box(-28,1.78,-4.28,4.32,1.06,.33,cm,30);for(let e of[-1,1]){t.box(-28+e*2.71,1.46,-4.31,.142,1.69,1.1,rm,30),t.box(-28+e*2.72,.53,-4.15,.171,1.03,1.47,rm,30),t.box(-28+e*2.37,1.85,-4.28,.59,.95,.65,im,30);for(let n=0;n<2;n++)t.cyl(-28+e*2.37,1.7+n*.39,-3.93,.398-n*.21,.06,.398-n*.21,rm,30,0,J/2),t.cyl(-28+e*2.37,1.7+n*.39,-3.89,.33-n*.18,.06,.33-n*.18,cm,30,0,J/2),t.cyl(-28+e*2.37,1.7+n*.39,-3.85,.14-n*.081,.04,.14-n*.081,$,30,0,J/2);for(let n=0;n<7;n++)t.box(-28+e*(2.08+n*.076),.53,-3.57,.03,.62,.03,cm,30);t.box(-28+e*1.7,.57,-3.56,.042,.68,.05,rm,30)}if(!r)for(let t of[-29.46,-28.46]){let r=Y(e,t,1.901,-3.91),i=new Z;i.cyl(0,0,-.097,.885,.17,.885,cm,30,0,J/2),i.cyl(0,0,0,.933,.041,.933,am,30,0,J/2),i.cyl(0,0,.031,.218,.077,.218,$,30,0,J/2),i.cyl(0,0,.086,.106,.062,.106,cm,30,0,J/2);for(let e=0;e<3;e++){let t=e*Ad/3;i.box(Math.cos(t)*.295,Math.sin(t)*.295,.021,.21,.139,.02,cm,30,0,0,t)}i.bake(r,n.mat),o.push(r),um(r,0,0,.026,.459,.009,0xc4a476,1.1)}let c=jd(1024,384,(e,t,n)=>{e.fillStyle=`#03151a`,e.fillRect(0,0,t,n),e.fillStyle=`#174048`;for(let r=0;r<t;r+=32)e.fillRect(r,0,2,n);for(let r=0;r<n;r+=32)e.fillRect(0,r,t,2);if(e.font=`600 37px "IBM Plex Mono"`,e.fillStyle=`#97ffeb`,e.fillText(r?`NORTH   /   ORBITAL ARRAY`:`FM  48   /   TIDEFALL  •  REC`,28,56),e.strokeStyle=e.shadowColor=`#65fcf3`,e.lineWidth=4,e.shadowBlur=12,r){for(let t=0;t<85;t++)e.fillRect(50+a()*924,76+a()*288,2+5*a(),5);for(let n=0;n<6;n++)e.beginPath(),e.ellipse(t/2,215,84+n*67,21+n*19,-.136,0,Ad),e.stroke()}else{e.beginPath();for(let n=0;n<t;n+=3)e.lineTo(n,220+(Math.sin(n*.371)+.55*Math.cos(n*.095))*(15+a()*83)*Math.abs(Math.sin(n*.013)));e.stroke()}}),l=r?-28:-26.94;t.box(l,1.899,-4.077,r?3.96:1.96,.868,.17,$,30),X(e,new Ao(r?3.72:1.82,.73),new K({map:c,color:new W(2,2,2)}),l,1.89,-3.983),Q(e,n.glow,l,1.81,-3.82,2.1,1.74,sm,.15);for(let e=0;e<34;e++){let n=-30.46+.149*e;if(e<13||e>19){t.box(n,1.285,-3.88,.029,.04,.511,cm,30,0,.29);let r=a()*.3-.15;t.box(n,1.335-.312*r,-3.88+r,.108,.062,.091,e%3==1?im:am,30,0,.29)}else t.cyl(n,1.344,-3.94,.1,.137,.1,cm,30,0,.29),t.light(n,1.42,-3.92,.018,.015,.052,i,1.8,0,.29);t.light(n,1.218,-3.563,.087,.039,.057,a()>.48?i:sm,1.6,0,.27),t.light(n,1.44,-4.05,.05,.085,.105,e%4?om:0xe63b2d,e%5?1.41:.041)}for(let r=0;r<2;r++){let a=-30.18+r*4.36;t.cyl(a,2.73,-4.25,.046,.89,.046,rm,30),t.ball(a,2.62,-4.25,.59,.341,.59,rm,30),t.piece(`drum`,a,2.553,-4.25,.534,.08,.534,i,1,0,0,0,3.25),Q(e,n.glow,a,2.49,-4.25,1.3,.92,i,.45)}let u=Y(e,-29.05,r?2.98:1.54,r?-4.15:5.17),d=r?.673:.396;for(let e=0;e<4;e++){let t=um(u,0,0,0,d*(1-.11*e),.014,e%2?i:rm,1.52,e*.8,e*.55);t.rotation.z=.34}X(u,new Mo(d*.225,24,16),lm(i,2)),Q(u,n.glow,0,0,0,d*4,d*4,i,.21);function f(e,n,r,o){t.box(e,.26*o,n,r,.52*o,.56,4338219,30);let s=n>0?-1:1;for(let c=0;c<o;c++){t.box(e,.52*(c+1),n+s*.08,r+.07,.073,.77,8015415,30),t.light(e,.52*(c+1)-.052,n+s*.445,r-.06,.024,.024,i,1.8);for(let i=e-r/2+.069;i<e+r/2-.081;){let e=.048+.111*a(),r=.29+a()*.134,o=a(),l=[5452326,9013371,7418404,3355190,4020071,0xc58a5d][Math.floor(a()*6)];t.box(i,c*.52+.043+r/2,n+s*(.245+.07*o),e,r,.173,l,30),a()>.51&&t.box(i,c*.52+.147,n+s*(.336+.07*o),e*.87,.019,.011,am,30),i+=e+.019}}}f(-30.25,5.41,5.72,2),f(-18.58,-5.23,4.29,3),t.box(-21.18,.021,3.69,6.5,.042,4.05,r?3626855:8662823,30);for(let e=0;e<3;e++)for(let n of[-1,1])t.box(-21.18,.046,3.69+n*(1.96-e*.078),6.35-e*.11,.005,.024,rm,30),t.box(-21.18+n*(3.156-e*.061),.046,3.69,.024,.005,3.92-e*.13,rm,30);for(let[t,r,i,a]of[[-21.3,4.86,5,0],[-23.55,2.66,1,-J/2],[-18.83,2.66,1,J/2]]){let o=Y(e,t,.054,r);o.rotation.y=a;let s=new Z;s.box(0,.22,0,i*.914+.38,.24,1.14,3218708,30);for(let e=0;e<i;e++){let t=(e-(i-1)*.5)*.914;s.box(t,.416,-.089,.896,.22,.92,4797744,30),s.box(t,.79,.383,.9,.93,.271,3548970,30,0,.13);for(let e=0;e<4;e++){let n=t-.33+e*.223;s.ball(n,.885,.263,.289,.77,.21,5718331,30,0,.13),s.ball(n,.509,-.104,.278,.122,.928,5716275,30)}}for(let e of[-1,1])s.box(e*(i*.457+.092),.64,0,.219,.49,1.144,4796716,30),s.box(e*(i*.457+.2),.75,0,.023,.021,1.158,rm,30);s.bake(o,n.mat)}t.box(-21.19,.276,2.56,2.78,.44,1.36,5717042,30),t.box(-21.19,.511,2.56,2.87,.098,1.43,rm,30),t.box(-21.19,.567,2.56,2.803,.035,1.382,3157809,30);for(let e=0;e<4;e++)t.box(-22.09,.625+e*.067,2.37,.47,.063,.337,e%2?$:am,30,.12*e);t.cyl(-21,.603,2.46,.88,.094,.88,$,30);for(let e=0;e<33;e++){let e=a()*Ad,n=a()*.35,r=.04+a()**3*.4;t.light(-21+Math.cos(e)*n,.664+r/2,2.46+Math.sin(e)*n,.045,r,.044,sm,.67+a())}Q(e,n.glow,-21,.86,2.46,1.81,1.34,sm,.25);for(let[e,n]of[[-33,4.75],[-32.96,-4.64],[-17.12,-4.71],[-23.35,3.98],[-27.83,5.13]]){let r=e>-18?1.56:e===-27.83?1.04:0;t.cyl(e,r+.25,n,.673,.503,.673,8668707,30),t.cyl(e,r+.49,n,.724,.085,.724,rm,30);for(let i=0;i<14;i++){let o=a()*Ad,s=.7+a()*.95,c=.456*Math.cos(o),l=.456*Math.sin(o);t.line(e,r+.41,n,e+c,r+s,n+l,.028,4544808,30),t.ball(e+c,r+s,n+l,.22,.564,.097,i%3?5544020:0x9ead41,30,o,.612+i*.074,.53)}}return(e,t)=>{u.rotation.y=e*.377;for(let n=0;n<o.length;n++)o[n].rotation.z=(n?1.18:1)*e*(t?2.43:.73)}}function hm(e,t,n){t.cyl(-45,-.561,0,17.73,1.108,17.73,$,28),t.cyl(-45,-1.36,0,14.05,.583,14.05,im,28),t.cyl(-45,-1.96,0,8.72,.71,8.72,$,28),t.cyl(-45,-2.55,0,4.77,.728,4.77,im,28),t.cyl(-45,-2.93,0,2.91,.26,2.91,$,28),t.light(-45,-3.16,0,.316,.371,.316,0xff2624,3.8),um(e,-45,.025,0,5.59,.036,sm,2.3,J/2),um(e,-45,.027,0,5.76,.021,sm,1.6,J/2),um(e,-45,-.93,0,8.543,.074,n,2.1,J/2);for(let e=0;e<48;e++){let r=e*Ad/48,i=Math.cos(r),a=Math.sin(r);if(t.light(-45+i*6.21,.022,a*6.21,e%3?.15:.51,.02,.066,e%3?am:sm,1.23,-r),!(e<2||e>=47)&&(t.box(-45+i*8.39,.493,a*8.39,.134,1.15,.121,$,28),t.box(-45+i*8.39,.132,a*8.39,.34,.34,.34,im,28),e%3==0&&t.light(-45+i*8.39,1.132,a*8.39,.127,.178,.122,n,3.3),e!==46))for(let e of[.38,.71,1.04])t.line(-45+i*8.39,e,a*8.39,-45+Math.cos(r+Ad/48)*8.39,e,Math.sin(r+Ad/48)*8.39,e===1.04?.072:.028,$,28)}t.cyl(-45,.007,0,5.41,.016,5.75,1383202);for(let e=0;e<3;e++)for(let n of[-1,1])t.light(-40.19+e*.86,.04,n*.28,.14,.02,.669,am,1.13,n*.61)}function gm(e,t){let n=Y(e),r=new Z,i=[],a=[],o=new Wo({color:0xeef3fa,metalness:.28,roughness:.249,side:2}),s=new Wo({color:861240,metalness:.34,roughness:.16,side:2}),c=new Wo({color:0xff7840,metalness:.45,roughness:.244,side:2});mp(n,[[-3.58,.26,.66,.82,.16],[-3.2,.739,.51,.98,.62],[-2.21,1.113,.35,1.26,1],[-.08,1.28,.31,1.45,1.12],[1.28,1.186,.41,1.368,1],[2.67,.973,.684,1.22,.91],[2.95,.846,.92,1.17,.755]],o),mp(n,[[-3.07,.64,.936,1.014,.53],[-1.98,1.042,1.17,1.794,.749],[-1,1.115,1.263,2.099,.681],[.317,1.17,1.287,2.08,.737],[1.715,1.062,1.223,1.636,.721],[2.33,.866,1.14,1.263,.733]],s),mp(n,[[-1.16,.685,2.046,2.124,.531],[.337,.754,2.021,2.125,.63],[1.736,.76,1.558,1.716,.692],[2.644,.28,1.227,1.282,.14]],o),mp(n,[[-3.31,.42,.617,.753,.27],[-2.43,1.095,.304,.57,.78],[.75,1.235,.192,.51,1.19],[2.42,.873,.533,.89,.76],[2.988,.781,.766,1.039,.729]],s),r.box(0,2.132,-.359,.681,.034,1.417,im,28);for(let e=0;e<10;e++)r.box(0,2.159,-.999+.137*e,.583,.046,.053,$,28,0,.28);for(let e of[-1,1])r.line(.479*e,2.141,-1.07,.556*e,2.141,.298,.039,rm,28),r.light(.479*e,2.151,-.79,.047,.019,.517,sm,1.53),r.line(.29*e,2.124,.361,.412*e,1.587,1.992,.049,im,28),r.line(.652*e,2.133,.382,.661*e,1.727,1.713,.032,sm,1,1.47),r.box(.29*e,1.394,2.581,.1,.383,.109,im,28,0,.682),r.light(.29*e,1.578,2.726,.079,.065,.079,0xff5321,2.16);r.light(0,.859,3.005,1.493,.058,.051,0xff3616,4.06),r.box(0,.932,2.999,.451,.096,.045,$,28),r.light(0,.945,3.027,.238,.051,.033,sm);for(let e of[-1,1]){r.line(e*.729,2.051,.431,e*1.157,1.36,.15,.065,am,28),r.line(e*.734,2.051,.474,e*.756,1.664,1.716,.064,am,28),r.line(e*1.117,1.21,-1.96,e*1.22,1.31,1.05,.035,sm,1,2.02),r.line(e*.265,.725,-3.599,e*.994,.788,-2.698,.071,sm,1,3.84),r.line(e*1.13,.592,-2.03,e*1.268,.72,.69,.067,rm,28),r.line(e*.974,.963,2.417,e*1.27,2.306,3.08,.153,am,28),r.line(e*1.27,2.306,3.08,e*1.2,1.16,1.77,.13,$,28),r.light(e*1.27,2.318,3.097,.168,.074,.167,0xff481d,4);for(let s=0;s<2;s++){let l=s?1.682:-1.793,u=e*(s?2.84:2.71),d=Y(n,u,1.427,l),f=mp(n,[[-.48,.452,.936,1.033,.312],[-.29,1.056,.862,1.174,.927],[.2,1.144,.889,1.167,.881],[.358,.873,.965,1.074,.76]],o);f.position.set(e*1.827,0,l+.01),f.rotation.y=e*(s?-.208:.208);let p=mp(n,[[-.21,.63,.838,.936,.59],[.199,1.071,.831,.985,.84],[.267,.985,.933,.998,.869]],c);p.position.copy(f.position),p.rotation.copy(f.rotation),r.cyl(u,.978,l,.921,.794,.921,im,28),r.cyl(u,.819,l,.997,.309,.997,am,28),r.cyl(u,1.22,l,.963,.126,.963,rm,28),r.cyl(u,.475,l,.73,.22,.73,$,28),r.piece(`drum`,u,.408,l,.734,.155,.734,sm,1,0,0,0,2.64),r.piece(`drum`,u,1.126,l,.955,.054,.955,s?0xff441e:sm,1,0,0,0,2.742),r.cyl(u,1.453,l,.32,.331,.32,im,28);let m=new Z;for(let e=0;e<4;e++){let t=e*J/2;m.box(.747*Math.cos(t),0,.747*Math.sin(t),1.27,.041,.153,im,28,-t,.078),m.light(1.318*Math.cos(t),.01,1.318*Math.sin(t),.086,.046,.168,s?om:sm,1.74,-t)}m.bake(d,t.mat),i.push(d);let h=e*.926;r.line(e*.68,.693,l*.816,h,.122,l*.89,.091,$,28),r.box(h,.129,l*.89,.28,.132,.712,cm,28);let g=Q(n,t.glow,u,.046,l,1.086,2.072,sm,.54);a.push(g)}}return r.bake(n,t.mat),{o:n,spin:(e,t)=>{for(let n=0;n<4;n++)i[n].rotation.y=e*(t?35:1.41)*(n===0||n===3?-1:1),a[n].material.opacity=t?.74+.116*Math.sin(e*18+n):.14,a[n].scale.y=t?2.96:1.08}}}function _m(e,t){let n=f.map((n,r)=>{let i=Y(e,0,0,n.z),a=Y(i,0,n.level,0),o=Y(a),s=new Z,c=new Z,l=r?sm:om,u=fm(i,s,t,n,l);s.bake(i,t.mat),pm(a,s,t,l),hm(a,s,l),s.bake(a,t.mat);let d=mm(o,c,t,!!r);c.bake(o,t.mat);let f=gm(a,t);return f.o.position.set(-45,0,0),f.o.rotation.y=r?J:0,{base:i,stuff:o,deck:n,plane:f,car:u,animate:d}}),r=gm(e,t),i=te.map(n=>{let r=Y(e,n.x,236,n.z),i=new Z;um(r,0,-3.16,0,24,.156,sm,2.99,J/2);for(let e=0;e<24;e++){let t=Ad*e/24;i.light(24*Math.cos(t),-2.5,24*Math.sin(t),.35,e%3?1.66:5.13,.35,e%3?sm:0xffb457,2.4,-t)}for(let e=0;e<3;e++)i.light(0,12-e*13,0,.88,10,.88,sm,2.6);return i.bake(r,t.mat),Q(r,t.glow,0,0,0,35,62,sm,.41),{o:r,k:n}});return e=>{let{sky:t,p:a,t:o}=e;for(let[e,r]of n.entries()){let n=j(a,r.deck);r.base.visible=n<710,r.stuff.visible=n<107&&Math.abs(a.y-r.deck.level)<43,r.car.position.y=t.deck===r.deck&&t.active&&!t.garden.active?Math.min(r.deck.level,a.y):0,r.plane.o.visible=n<245&&(!t.airborne||t.deck!==r.deck&&t.dest!==r.deck),r.stuff.visible&&r.animate(o,t.tuned[e]),r.plane.o.visible&&r.plane.spin(o,!1)}r.o.visible=t.airborne,t.airborne&&(r.o.position.set(a.x,a.y+.148+.116*Math.sin(o*2.1),a.z),r.o.rotation.set(-t.speed*.00136,-a.yaw,-t.bank*.329,`YXZ`),r.spin(o,!0));for(let{o:e,k:n}of i)e.visible=t.mode===`air`&&!t.found.includes(n.id),e.visible&&(e.rotation.y=o*.207)}}function vm(e,t,n,r){let a=l[r],{start:o,end:s,pitch:c,color:u}=a,d=!!r,f=1120552,p=d?0x9badc9:4740452,m=new Z,h=Y(e);h.name=a.code+` / skyway`;let g=(e,t,r)=>{let a=i(e,t,r,n);return[a.x,a.y,a.z]},_=(e,t,n,r,i=32,a=1)=>m.line(...e,...t,n,r,i,a),v=[],y=[],b=[],x=d?[[9.8,1],[10.55,6],[7.45,10.6],[0,13.6]]:[[9.8,.62],[9.8,6.3],[6.65,9.7],[0,9.7]],S=e=>d?(1-e/10)*4.16:0,C=(s-o)/c;for(let e of[-1,1]){for(let t=0;t<=C*4;t++){let n=o+t*c/4,r=x.length;for(let[i,[a,o]]of x.entries()){let s=v.length/3;v.push(...g(n+S(a),e*a,o)),y.push(t*.25,i),t&&i&&b.push(s-r-1,s-r,s,s,s-1,s-r-1)}}for(let t=0;t<=C;t++){let n=o+c*t,r=!(t%4),i=(t,r,i=0)=>g(n+S(t)+i,e*t,r),a=x.map(([e,t])=>i(e-.26,t-.32));for(let e=1;e<a.length;e++){_(a[e-1],a[e],r?.66:.36,r?p:f);let t=x[e-1],n=x[e];_(i(t[0]-.26,t[1]-.32,-.35),i(n[0]-.26,n[1]-.32,-.35),e===2?.19:.092,r?0xe5fcff:u,1,e===2?3.35:1.64)}if(t!==C){if(_(i(9.15,.66),i(9.15,.66,c),.71,f),_(i(9.23,1.72),i(9.23,1.72,c),.115,u,1,2.9),_(i(9.21,1.23),i(9.21,1.23,c),.043,0xffefe4,1,2.63),_(i(9.62,1.56),i(9.5,5.91,c),.24,p),d)_(i(7.1,10.42),i(7.1,10.42,c),.33,p),_(i(9.51,5.9),i(9.51,1.75,c),.1,0xffb05a,1,1.38),_(i(7.22,10.21),i(.23,13.18,c),.14,7535615,1,1.6);else{for(let e of[1.42,4.93])_(i(e,9.1),i(e,9.1,c),.4,f),_(i(e,8.86,1),i(e,8.86,c-1),.12,e>3?0xff6524:0xb3edff,1,2.6);for(let e of[3.1,4.6,5.19])_(i(9.44,e),i(9.44,e,c),.27,p);for(let e=0;e<3;e++){let t=2+e*2.5;for(let e of[-1,1])_(i(9.08,3.97+e*1.11,t),i(9.08,3.97,t+1.3),.184,u,1,2)}}}}}let w=new Ei;w.setAttribute(`position`,new G(v,3)),w.setAttribute(`uv`,new G(y,2)),w.setIndex(b),X(h,w,new Ho({side:2,transparent:d,depthWrite:!d,uniforms:{steel:{value:t.steel},fog:t.mat.uniforms.dusk},vertexShader:`varying vec2 st;varying float gap;void main(){
    st=uv;vec4 v=modelViewMatrix*vec4(position,1.);gap=length(v.xyz);gl_Position=projectionMatrix*v;
  }`,fragmentShader:`uniform sampler2D steel;uniform vec3 fog;varying vec2 st;varying float gap;
  void main(){
    vec2 f=fract(st*vec2(4.,3.));
    float rail=step(.982,max(f.x,f.y));
    float tex=texture2D(steel,st*.42).g;
    float tint=.5+.5*sin(st.x*2.32+st.y*4.5);
    vec3 c=${d?`mix(vec3(.018,.092,.12),vec3(.05,.42,.69),tint)+rail*.15`:`vec3(.058,.075,.098)*(.42+tex*1.7)+vec3(.089,.022,.006)*tint+rail*.044`};
    gl_FragColor=vec4(mix(c,fog,smoothstep(65.,424.,gap)),${d?`.23+rail*.31`:`1.`});
    #include <colorspace_fragment>
  }`}));let T=jd(1024,128,(e,t,n)=>{e.fillStyle=`#05111c`,e.fillRect(0,0,t,n),e.fillStyle=d?`#41fffd`:`#ff6112`,e.fillRect(0,0,138,128),e.font=`italic 900 82px Arial`,e.fillStyle=`#091c27`,e.fillText(d?`02`:`01`,18,93),e.fillStyle=`#fff`,e.font=`italic 900 67px Arial`,e.fillText(a.code,176,87),e.font=`bold 46px PingFang SC,sans-serif`,e.fillText(a.title,547,81),e.fillStyle=d?`#41fffd`:`#ff6112`;for(let t=0;t<6;t++)e.setTransform(1,0,-.35,1,831+t*34,10),e.fillRect(0,0,19,108)}),E=i(o-2.16,0,7.81,n);X(h,new Ao(12.2,1.53),new K({map:T}),E.x,E.y,E.z).rotation.set(Math.atan(E.grade),-E.yaw,Math.atan(E.bank),`YXZ`),_(g(o-1.27,-9.56,7.75),g(o-1.27,9.56,7.75),.49,f),m.bake(h,t.mat)}var ym=2108731,bm=7899544,xm=0xed4014,Sm=0xb3faff,Cm=0xffd699;function wm(e,t,r){let a=r===n,o=l[Number(a)],s=[[-ue,0,0],[ue,0,0]];for(let e of[-1,1])for(let[t,n]of[[7.48,0],[7.79,.39],[7.84,1.01],[8.37,1.01],[8.73,-.71],[8.16,-1.82],[5,-2.64],[0,-2.64]])s.push([t*e,n,1]);let c=[],u=[],d=[],f=[],p=s.length,{nodes:m,total:h}=r;for(let e=0;e<=m.length;e++){let t=e===m.length?h:m[e].s;for(let n=0;n<p;n++){let[a,o,l]=s[n],h=i(t,a,o,r);c.push(h.x,h.y,h.z),u.push(a,t),f.push(l);let g=c.length/3-1;e<m.length&&n!==1&&n!==9&&n!==p-1&&d.push(g,g+1,g+p,g+1,g+p+1,g+p)}}let g=new Ei;g.setAttribute(`position`,new G(c,3)),g.setAttribute(`uv`,new G(u,2)),g.setAttribute(`steel`,new G(f,1)),g.setIndex(d);let _=new Ho({side:2,uniforms:{field:{value:Array.from({length:6},()=>new Kn)},direction:{value:0},asphalt:{value:t.road},nor:{value:t.norm},metal:{value:t.steel},fog:t.mat.uniforms.dusk,morning:t.mat.uniforms.morning,clock:t.mat.uniforms.clock},vertexShader:`attribute float steel;
    varying vec3 pos,local;
    void main(){local=vec3(uv,steel);pos=position;gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);}`,fragmentShader:`uniform sampler2D asphalt,nor,metal;
    uniform float morning,clock;
    uniform vec3 fog;
    uniform vec4 field[6];uniform float direction;
    varying vec3 pos,local;
    float edge(float x,float w){float g=max(fwidth(x)*.7,.005);return 1.-smoothstep(w-g,w+g,abs(x));}
    void main(){
      float d=length(cameraPosition-pos),r=abs(local.x),s=local.y;
      vec3 col;
      float lod=1.-smoothstep(34.,158.,d);
      float flicker=sin(s*.193-clock*3.);
      if(local.z>.5){
        float n=texture2D(metal,local.yx*.44+pos.y*.14).r;
        col=vec3(.035,.053,.076)*(.72+2.*n);
        col+=step(.52,fract(s*.296))*vec3(.38,.045,.005)*smoothstep(7.2,7.85,r);
        col*=.6+.46*smoothstep(.019,.032,abs(fract(s/3.6)-.5));
        col+=vec3(1.29,.142,.014)*edge(r-8.62,.028)*(1.+.2*flicker);
        col+=vec3(.32,.91,1.11)*edge(r-8.31,.043);
      }else{
        vec2 p=local.xy;
        vec3 eye=normalize(cameraPosition-pos);
        vec3 N=normalize(cross(dFdx(pos),dFdy(pos)));
        if(N.y<0.)N=-N;
        vec3 n=texture2D(nor,p*.186).rgb-.5;
        N=normalize(N+vec3(n.r,.0,n.g)*.47*lod);
        vec3 R=reflect(-eye,N);
        vec3 a=texture2D(asphalt,p*.186).rgb;
        float water=smoothstep(.036,.19,texture2D(asphalt,p*.031+n.xy*.08).r);
        float rim=pow(max(0.,1.-dot(N,eye)),3.);
        col=vec3(.014,.022,.033)+a*vec3(.28,.36,.41);
        col+=mix(vec3(.103,.221,.31),vec3(.62,.28,.156),morning)*(.22+water*.84)*rim;
        float sun=pow(max(0.,dot(R,normalize(vec3(.123,.24,-1.)))),60.);
        col+=vec3(1.,.58,.23)*sun*morning*1.4;
        col*=1.-.33*(edge(r-1.12,.23)+edge(r-3.5,.23)+edge(r-5.69,.23))*lod;
        float line=edge(r-2.37,.069)*smoothstep(.53,.56,fract(s/8.196))+edge(r-6.68,.099);
        col+=vec3(.42,.58,.69)*line*(.29+a.r*3.25);
        col+=vec3(1.1,.249,.017)*(edge(r-7.11,.089)+edge(r-7.35,.032));
        float puddle=smoothstep(3.7,7.7,r+n.r*.66);
        col+=puddle*vec3(.63,.077,.018)*(.08+water+abs(n.z))*(.54+.44*sin(s*.311+n.y*1.1));
        col+=vec3(.29,.56,.62)*puddle*pow(abs(sin(.14*s+n.r)),18.)*water;
        col*=.97-.21*edge(fract(s/14.4)-.5,.0016)*lod;
        col+=edge(r-2.37,.043)*edge(fract(s/8.196)-.27,.009)*vec3(.31,.98,1.08)*lod;
      }
      if(direction!=0.&&local.z<.5&&d<145.){
        for(int i=0;i<6;i++){
           vec4 car=field[i];
           if(car.z<0.)continue;
           float along=s-car.y;
           along=(along-round(along/${r.total})*${r.total})*direction;
           if(abs(along)>16.)continue;
           float dx=abs(local.x-car.x),alt=1./(1.+.57*car.z);
           float mask=length(vec2(dx*.87,along*.423));
           col*=1.-.89*alt*(1.-smoothstep(.79,1.54,mask));
           float stripe=abs(dx-.76);
           col+=vec3(.48,.84,1.1)*max(0.,1.-abs(along-5.76)*.093)*.39*(1.-smoothstep(.17,1.71,stripe))*alt*smoothstep(1.4,3.6,along);
           float tail=alt*(1.-smoothstep(.03,.684,stripe))*(1.-smoothstep(1.7,6.7,-along))*(1.-smoothstep(-2.,-.7,along));
           col+=tail*mix(vec3(.89,.031,.004),vec3(.032,.54,1.),car.w)*(.21+texture2D(asphalt,local.xy*.44).r*2.7);
           col+=vec3(.0,.14,.17)*car.w*alt*(1.-smoothstep(.9,1.9,dx))*(1.-smoothstep(1.5,3.6,abs(along)));
        }
      }
      ${a?`if (local.z>.5||r>6.87) col=col.bgr*vec3(.81,1.49,.98)+vec3(.06,.014,.048);`:``}
      if(s>${o.start-12}.&&s<${o.end+12}.){
        float u=(s-${o.start}.)/${o.pitch}.;
        float cover=smoothstep(${o.start-9}.,${o.start+3}.,s)*(1.-smoothstep(${o.end-2}.,${o.end+8}.,s));
        float zone=.5+.5*cos(6.283185*u);
        float gloss=texture2D(nor,vec2(local.x*.8,s*.155)).g-.5;
        float sheen=1.-smoothstep(.01,.85,abs(abs(local.x+gloss*1.6)-5.62));
        vec3 neon=${a?`vec3(.03,.65,.96)`:`vec3(1.14,.145,.024)`};
        col*=1.-cover*${a?`.24`:`.48`};
        col+=neon*cover*((.056+.45*sheen)*(.26+zone*zone)+.29*pow(zone,10.)*smoothstep(1.,8.,r))*(.95+gloss);
      }
      float haze=1.-exp(-.00263*d);
      gl_FragColor=vec4(mix(col,fog,haze*haze*(2.-haze)),1.);
      #include <tonemapping_fragment>
      #include <colorspace_fragment>
    }`});X(e,g,_).name=a?`East viaduct`:`West viaduct`}function Tm(e,t,r){let a=r===n,o=a?7793407:xm,s=(e,t=0,n=0)=>i(e,t,n,r),c=(e,t,n)=>{let r=s(e,t,n);return[r.x,r.y,r.z]};function l(e,t,n){for(let r of[-1,1]){let i=c(t,r*9,-2),a=c(t+7,r*11,n);e.line(...i,...a,2.41,bm,28),e.line(...c(t-1,r*8.5,-1),...c(t+5.71,r*10.2,n),.36,xm,1,2.5),e.box(...a,3.7,2.1,3.7,ym,28),e.light(...a,3.85,.26,3.85,xm,4);for(let i=1;i<=6;i++)for(let a of[-1,1]){let o=c(t+i*7.72*a,r*8.91,-.7);e.line(...c(t+7-i*.44,r*11,n-1.68*i),...o,i%2?.121:.191,i%2?bm:ym,28),e.box(...o,1.16,1.82,1.23,bm,28),e.light(...o,1.22,.32,1.27,Cm,1.45)}}e.line(...c(t+6,-11,n-3),...c(t+6,11,n-3),1.93,bm,28),e.line(...c(t+5,-11,n-3.86),...c(t+5,11,n-3.86),.32,Sm,1,2)}function u(e,t){let n=s(t),r=x.filter(e=>e.h<n.y-11&&j(n,e)<52).sort((e,t)=>j(n,e)-j(n,t))[0];if(!r)return;let i=n.y-r.h,a=n.y-4.66;e.box(r.x,r.h+i*.32,r.z,6.25,i*.72,7,bm,28),e.box(r.x,r.h+i*.65,r.z,7.66,2.41,8.12,ym,28);for(let o of[-1,1])e.line(r.x,r.h+i*.55,r.z,...c(t+o*7.41,0,-2),2.88,ym,28),e.line(r.x,r.h+i*.445,r.z,...c(t+o*7.41,0,-2),.86,bm,28),e.line(...c(t+6*o,0,-2.21),n.x,a,n.z,1.8,bm,28),e.light(r.x+o*3.16,r.h+i*.34,r.z,.35,i*.54,.43,Cm,1.29);e.box(n.x,a+1.22,n.z,15.28,1.98,4.21,bm,28,-n.yaw,Math.atan(n.grade),Math.atan(n.bank))}let{nodes:d,delta:f}=r,p=new Z;for(let n=0;n<d.length;n++){let r=d[n],i=r.s;n%78==0&&n&&(p.bake(e,t.mat),p=new Z),n%13!=0||a&&(i>1460&&i<1600||i>510&&i<603)||u(p,i),n%3==0&&p.box(r.x,r.y-1.68,r.z,17.43,.91,.92,ym,28,-Math.atan2(r.tx,-r.tz),Math.atan(r.grade),Math.atan(r.bank));for(let e of[-1,1]){let t=(t,n)=>c(i,e*t,n),s=(t,n)=>c(i+f,e*t,n);if(p.line(...t(8.07,1.2),...s(8.07,1.2),.11,bm,28),p.line(...t(7.89,.93),...s(7.89,.93),.106,n%6==5?Sm:o,1,1.5),p.line(...t(8.19,-1.64),...s(8.19,-1.64),.15,Cm,1,2.6),p.line(...t(8.32,-1.4),...t(8.04,1.33),.192,ym,28),n%4==0&&(p.line(...t(8.51,.78),...t(9.09,2.15),.25,bm,28),p.line(...t(9.09,2.15),...t(9.09,2.91),.23,Sm,1,3.6)),n%2==0&&r.curve*e<-.008){for(let t of[-1,1])p.line(...c(i-.52,e*7.75,1.85+t*.55),...c(i+.53,e*7.75,1.85),.23,Cm,1,3.1);p.line(...t(8.11,1.06),...t(8.11,2.42),.11,ym,28)}n%9==0&&(!a||Math.abs(i-558)>14)&&(p.line(...t(8.53,-.78),...t(9.4,6.86),.33,bm,28),p.line(...t(9.4,6.86),...t(6.51,7.9),.29,ym,28),p.line(...t(8.44,7.04),...t(6.47,7.73),.18,Sm,1,4))}}if(a){let e=(e,t,n,r)=>{let i=[[-8.2,-.5],[-9.4,4.3],[-7.5,8.8],[-4.8,10.6],[4.8,10.6],[7.5,8.8],[9.4,4.3],[8.2,-.5]];for(let a=e;a<=t;a+=n)for(let t=1;t<i.length;t++){let o=i[t-1],s=i[t];p.line(...c(a,...o),...c(a,...s),.681,ym,32),p.line(...c(a-.36,...o),...c(a-.36,...s),.166,r,1,1.91),a>e&&t%2==0&&(p.line(...c(a,...s),...c(a-n,...s),.382,bm,28),p.line(...c(a,...o),...c(a-n,...s),.158,bm,28))}};e(231,376,10,0x98ebff),e(678,775,7,0xffb678),e(994,1120,9,6613759),e(1546,1636,7,0xe779ff)}else for(let[e,t]of[[64,43],[238,39],[492,49],[744,39],[938,32],[1405,19],[1749,23]])l(p,e,t);p.bake(e,t.mat)}function Em(e,t){for(let r of[v,n])wm(e,t,r),Tm(e,t,r),vm(e,t,r,Number(r===n))}function Dm(e){let t=0;for(let r of x){if(r.x<-545||r.z>409)continue;let i=r.sx===1,a=x.find(e=>i?e.z===r.z&&e.x===r.x+54:e.x===r.x&&e.z===r.z+54);if(!a||Math.min(r.h,a.h)<29||Math.abs(r.n)%5==1)continue;let o=Math.min(r.h,a.h)-4,s=(r.x+a.x)/2,c=(r.z+a.z)/2,l=i?0:-J/2,u=(e,t,n)=>[s+(i?e:-n),t,c+(i?n:e)],d=Math.min(o,23+t*17%35);for(let r of o>d+31?[d,o]:[d]){if((s<0?v:n).nodes.some(e=>Math.abs(e.x-s)<(i?35:14)&&Math.abs(e.z-c)<(i?14:35)&&e.y<r+17)||i&&(s===96&&r>78||[-384,-192,96,288,480].includes(s)&&(c-27)%192==0&&r<46))continue;let a=t++%3?Sm:Cm;e.box(...u(0,r,0),42,3.4,4.43,8637682,3,l),e.box(...u(0,r-2.01,0),42,.73,5.36,ym,28,l),e.box(...u(0,r+1.89,0),42,.53,4.96,bm,28,l);for(let n of[-1,1]){e.light(...u(0,r-1.83,2.73*n),42,.115,.12,a,1.3,l),e.light(...u(0,r+1.53,2.26*n),42,.084,.16,a,1.4,l);for(let t=-4;t<4;t++)e.line(...u(t*4.5,r-1.68,n*2.37),...u(t*4.5+4.5,r+1.66,n*2.37),.216,bm,28),e.box(...u(t*4.5,r,n*2.31),.183,4.43,.29,ym,28,l);t%3==1&&e.cable(...u(-17,r-2.41,n*1.9),...u(17,r-2.41,n*1.9),1.8,.114),e.line(...u(n*7,r-2.32,0),...u(n*17,r-6.2,0),1.12,ym,28)}}}}function Om(e){for(let t=0;t<17;t++){let n=t*2*J/17+.21,r=820*Math.sin(n),i=693*Math.cos(n),a=228+t*139%163,o=[Sm,Cm,xm][t%3];for(let t of[-1,1]){for(let n=0;n<5;n++){let s=r+t*(30-3.5*n),c=a*(.18*n+.1),l=i+(n-2)*7;e.box(s,c,l,36-n*3.6,a*.202,55-n*4,0xb2d0eb,3),e.box(s,c+a*.094,l,39-n*3.6,6,57-n*4,ym,28),e.light(s,c+a*.095,l,40-n*3.6,1.1,58-n*4,o,1.1),e.line(s+t*19,c-a*.095,l-12,s+t*15,c+a*.095,l-7,4.1,bm,28)}e.box(r+t*12,a*.95,i+13,12,a*.16,21,bm,28),e.cyl(r+t*12,a*1.063,i+13,2,a*.097,2,bm,28),e.light(r+t*12,a*1.111,i+13,2,3,2,xm,4)}for(let t of[.26,.62,.874])e.box(r,a*t,i+(t-.5)*21,54,13,24,0x9ccdfe,3)}}var km=2108990,Am=6718102,jm=0xe4fdff,Mm=0xff8b29;function Nm(e,t,n,r,i,a,o,s,c){let l=jd(1024,256,(e,t,n)=>{e.fillStyle=`#06111b`,e.fillRect(0,0,t,n),e.fillStyle=c,e.fillRect(0,0,320,256),e.fillStyle=`#06111b`,e.font=`italic 900 122px Arial`,e.fillText(o,17,177),e.fillStyle=`#f1ffff`,e.font=`900 98px PingFang SC,sans-serif`,e.fillText(s,364,133),e.fillStyle=c,e.font=`bold 39px monospace`,e.fillText(`T I D E   /   AIR  LOGISTICS`,370,213)});X(e,new Ao(i,a),new K({map:l}),t,n,r)}function Pm(e,t,n){let{paint:r,tag:i,label:a}=n,o=new Z;for(let e of[-1,1]){for(let t=0;t<3;t++){let n=-27+t*17;o.box(12.8*e,13.5,n,6.1,14.4,14.35,km,32),o.box(11.04*e,11,n,4.41,6.8,13.75,Am,28),o.box(9.12*e,11.8,n,1.07,3.25,12.9,468278,39),o.box(11.3*e,6.21,n,5.98,.49,14.91,km,28),o.light(8.31*e,6.47,n,.117,.163,14,r,2.48),o.light(8.53*e,10.3,n,.11,.123,10.66,jm,1.44);for(let t=-2;t<3;t++)o.box(8.47*e,11.8,n+2.56*t,.35,3.51,.17,km,32),o.light(9.31*e,17.1,n+2.56*t,.18,3.18,.13,r,1.4),o.line(13.9*e,6,n+t*2.32,10.1*e,4.68,n+t*2.32,.32,Am,28);o.line(13*e,14,n,5.29*e,19.2,n,1.14,Fm(e),32),o.line(10.4*e,9,n,8.78*e,14.6,n,.76,km,32),e>0&&o.box(0,19.86,n,22.7,1.75,2.62,km,32),e>0&&o.light(0,18.96,n,17,.166,.31,jm,2.12)}for(let t=0;t<2;t++){let n=-18.5+t*17;o.box(e*10.7,14.1,n,4.5,17.33,2.84,km,32),o.light(8.41*e,13.2,n,.16,12.41,.64,r,1.74);for(let t=0;t<7;t++)o.box(e*10.7,7.2+2.1*t,n,4.67,.18,2.93,Am,32)}o.box(e*3.1,19,-9,1.1,1.04,44,Am,28);for(let t=0;t<23;t++)o.light(e*3.1,18.43,10-t*1.88,.45,.11,1.1,t%5==0?Mm:r,1.63);o.light(e*9.48,14,14.23,.29,12.3,.32,r,2.82);for(let t=0;t<4;t++)o.line(e*(9.5+t*.56),9,14.44,e*(10.22+t*.56),10.1,14.44,.178,Mm,1,1.84)}o.box(0,16.04,9.5,19,3.66,2.1,km,28),o.light(0,14.1,10.27,17.8,.13,.21,r,2.36),Nm(e,0,16.04,10.58,12.4,3.12,i,a,n.i?`#50f2f7`:`#ff7619`);for(let e of[8.85,9.05])o.piece(`ring`,0,.073,0,e,e,1.48,r,1,0,J/2,0,1.6);for(let e=0;e<40;e++){let t=e*Ad/40;o.light(Math.sin(t)*4.95,.076,Math.cos(t)*4.95,.29,.033,.48,e%5?r:jm,2.14,t)}for(let e of[-1,1]){for(let t=-5;t<=5;t++)o.light(e*5.6,.078,t*1.72,.126,.029,.94,r,1.84);o.light(0,.08,e*8.78,10.96,.036,.19,jm,2.32)}o.bake(e,t.mat)}function Fm(e){return e<0?0x9bacb3:7901594}function Im(e,t,n){return n.gates.slice(0,2).map((r,i)=>{let a=Y(e,r.x,0,r.z),o=new Z;a.rotation.y=n.i?J:0;for(let e of[-1,1]){o.line(e*6,.04,0,e*6,4.71,0,.19,n.paint,1,2.5),o.line(e*6,4.7,0,e*4.45,6.38,0,.18,n.paint,1,2.5),o.line(e*4.45,6.38,0,e*2.31,6.38,0,.14,jm,1,2.5);for(let t=0;t<5;t++)o.light(e*5,1+.53*t,0,.66,.116,.08,jm,1.82),o.line(e*5,.092,2+t*3,e*4,.092,3.5+t*3,.091,n.paint,1,2.43)}return o.bake(a,t.mat),Nm(a,0,6.15,.1,4.65,1.16,`0`+(i+1),`测速信标`,n.i?`#42e5ff`:`#ff802b`),a})}async function Lm(e,t,n){let{edition:r,surfaceFinish:i}=await se(async()=>{let{edition:e,surfaceFinish:t}=await import(`./motors-CYFEA_cC.js`);return{edition:e,surfaceFinish:t}},[],import.meta.url),a=await r(t.model),o={coat:/^Metalic_Paint$|^TRIM$/,tail:/^none$/,front:/^none$/},s={brake:{value:0},drive:{value:0},cover:{value:new V}},c=[];return a.traverse(e=>{e.name.startsWith(`Rotor_`)&&c.push(e),e.isMesh&&(e.material=i(e.material,n,s,o,t.paint,jm),e.material.uniforms.tint.value.multiplyScalar(1.7))}),a.name=`AIRPOST • `+t.model,a.position.y=t.i?5.53:4.77,e.add(a),c}function Rm(e,t,n){let r=n.gates[2],i=Y(e,r.x,0,r.z);i.rotation.y=n.i?J:0;let a=Im(e,t,n);Pm(i,t,n);let o=Y(i),s=Y(o);s.scale.setScalar(n.i?.83:1.36),s.rotation.y=J+.28;let c=new Z;for(let e of[-1,1]){let r=e*(n.i?4.97:2.44);c.light(r,n.i?1.95:2.67,.2,.12,.12,.31,e<0?0xfc2911:7077784,3),Q(o,t.glow,r,n.i?1.95:2.67,.21,.79,.79,e<0?0xfc2911:7077784,.88)}c.bake(o,t.mat);let l=Y(i),u=new Z;u.box(0,0,0,1.78,1.33,1.45,0xff6a16,40);for(let e of[-1,1])u.box(.61*e,0,0,.124,1.37,1.48,km,32),u.light(e*.735,.43,.753,.21,.08,.09,jm,2.5),u.box(0,.636*e,0,1.83,.1,1.51,Am,28);u.bake(l,t.mat);let d=X(i,new wo(.032,.032,1,6),new K({color:9806767})),f=Q(i,t.glow,0,.26,0,10.9,1.27,n.paint,.57),p=Y(s),m=new Z;m.piece(`sphere`,0,1.6,.25,2.81,2.42,6.35,km,32);for(let e of[-1,1])m.box(e*1.91,1.66,.5,2.95,.32,1.65,Am,32),m.box(e*2.51,1.39,.16,.89,1.32,3.15,km,32),m.light(e*2.51,1.46,-1.45,.6,.17,.068,n.paint,2.4);m.bake(p,t.mat);let h=new V(0,1,0),g=new V,_=e=>e*e*(3-2*e),v=!1,y=[],b=0;return(e,c)=>{let u=e.active,m=u?.type===`airpost`&&u.line===n;a.forEach((e,t)=>e.visible=m&&u.index===t);let x=j(e.p,r);if(!(i.visible=x<420&&e.p.y<138))return;let S=m||x<(c?75:148);if(o.visible=l.visible=d.visible=S,!S)return;!v&&e.t>=b&&(v=!0,Lm(s,n,t).then(e=>{y=e,p.visible=!1}).catch(t=>{v=!1,b=e.t+60,console.warn(`Airframe unavailable`,t)}));let C=e.t,w=e.airpost.completed,T=w?.i===n.i?C-w.t:100,E=T<9?Math.sin(J*T/9)**2:0,D=m&&u.index===2?_(M((94-x)/77,0,1)):_(Math.max(0,1-T/2.9));o.position.set(-1.08+Math.sin(C*.64)*.39,6.53+.24*Math.cos(C*1.8)-D*1.08+4.5*E,-16.7+D*8.35-E*8),o.rotation.z=Math.sin(C*.72)*.04,y.forEach((e,t)=>e.rotation.x=C*(t%2?-24:24));let O=m?u.hold/oe:+(T<9),k=D*(1-_(O)),A=o.position;l.position.set(A.x+.13*k*Math.sin(C*2.2),A.y-1.1-(A.y-4.38)*k,A.z+.3*k);let N=g.subVectors(A,l.position);d.scale.y=N.length(),d.quaternion.setFromUnitVectors(h,N.normalize()),d.position.copy(l.position).lerp(A,.5),f.material.opacity=(m?.67:.23)+.09*Math.sin(C*4.1)}}function zm(e,t){let n=T.map(n=>Rm(e,t,n));return(e,t)=>{for(let r of n)r(e,t)}}var Bm=0x9f7845,Vm=0xb3bdc9,Hm=857376,Um=3490898;function Wm(e,t,n){return jd(768,448,(r,i,a)=>{r.fillStyle=`#02111a`,r.fillRect(0,0,i,a),r.fillStyle=`#83949d`;for(let e=14;e<i;e+=31)for(let t=16;t<a;t+=31)r.fillRect(e,t,1.6,1.6);r.fillStyle=t,r.fillRect(25,23,216,76),r.fillStyle=`#02121a`,r.font=`italic 900 59px Arial`,r.fillText(`GP  0`+(n+1),43,82),r.fillStyle=`#eefdfa`,r.font=`italic 900 51px Arial`,r.fillText(e.en,286,82);let o=Array.from({length:224},(t,n)=>_(e,n*e.span/224)),s=Math.min(...o.map(e=>e.x)),c=Math.min(...o.map(e=>e.z)),l=Math.max(...o.map(e=>e.x))-s,u=Math.max(...o.map(e=>e.z))-c;r.beginPath(),o.forEach(e=>r.lineTo(96+(e.z-c)/u*567,134+(1-(e.x-s)/l)*192)),r.closePath(),r.strokeStyle=t,r.lineWidth=12,r.shadowBlur=16,r.shadowColor=t,r.stroke(),r.shadowBlur=0,r.fillStyle=`white`,r.font=`700 35px monospace`,r.fillText(`02 LAPS    /   `+(e.span*2/1e3).toFixed(2)+` KM    /   06 GT`,30,403)})}function Gm(e,t,n){let r=Y(e,n.x,0,n.z),i=new Z,a=n.color;r.rotation.y=-J/2;let o=`#`+a.toString(16);i.box(0,.146,0,2.59,.292,1.47,Hm,32),i.box(0,.265,0,2.67,.08,1.49,a,1),i.box(0,.776,0,2.4,1.026,1.34,Um,32),i.box(0,1.31,0,2.58,.154,1.5,Vm,32),i.light(0,1.241,.028,2.59,.043,1.46,a,2.37),i.box(0,.785,.701,1.81,.84,.097,Hm,28);for(let e=0;e<12;e++)i.box(-.862+e*.154,.777,.767,.076,.694,.092,Um,32,0,.01,-.22),i.light(-.862+e*.154,.856,.812,.024,.229,.017,e%3?Vm:a,1.18);i.box(0,1.497,.41,1.27,.432,.738,Hm,32,0,-.24);let s=X(r,new Ao(1.126,.655),new K({map:Wm(O[n.i],o,n.i)}),0,1.628,.808);s.rotation.x=-.234;for(let e of[-1,1]){i.box(e*1.162,2.794,-.34,.217,5.21,.55,Um,32),i.light(e*1.163,2.84,-.063,.084,4.82,.085,a,2.38),i.line(e*1.207,2.71,-.34,e*1.21,3.54,.676,.104,Bm,32),i.box(e*1.202,3.76,0,.229,.618,1.378,Hm,32);for(let t=0;t<6;t++)i.box(e*1.17,1.71+.191*t,-.16,.328,.053,.47,Vm,32);i.cyl(e*.922,1.425,.324,.321,.09,.321,Hm,28),i.light(e*.922,1.485,.324,.209,.034,.25,0xb6fbff),i.light(e*1.26,5.141,.018,.112,.244,.35,a,3.42)}i.box(0,3.679,0,2.72,.267,1.48,Hm,32),i.box(0,3.537,0,2.39,.046,1.43,a,1,0,0,0,2.44),i.box(0,3.971,-.041,2.78,.68,1.41,Um,32),i.box(0,4.33,0,2.889,.1,1.516,Hm,32),i.light(0,4.281,.571,2.776,.063,.35,a,2.33);let c=jd(1024,202,(e,t,r)=>{e.fillStyle=`#0b1b24`,e.fillRect(0,0,t,r),e.fillStyle=o,e.font=`italic 900 115px Arial`,e.fillText(`0`+(n.i+1),36,146),e.fillStyle=`#eaffff`,e.font=`italic 900 113px Arial`,e.fillText(`BREAKWATER`,212,146)});X(r,new Ao(2.708,.535),new K({map:c}),0,3.951,.683);for(let e=0;e<4;e++){let t=(e-1.5)*.46;i.box(t,4.77,-.01,.34,.69,.17,e===3?Vm:Hm,32,0,0,-.36),i.light(t,4.792,.122,.208,.579,.128,a,2.33,0,0,-.36)}for(let e=0;e<3;e++)i.piece(`ring`,0,1.397+.055*e,0,1.39-.231*e,1.39-.231*e,.35,a,1,0,J/2,0,1.62);i.bake(r,t.mat);let l=Y(r,0,2.36,.062),u=Gd(l,t,n.i?2:0,a,n.i+1);u.body.scale.setScalar(.374),u.update({steer:0,wheels:0,side:0,slip:0,burn:!1,brake:!1},0);let d=new Z;for(let e=0;e<42;e++){let t=Ad*e/42;d.box(.931*Math.sin(t),-.04,.931*Math.cos(t),.023,.089,.073,a,1,t,0,0,1.76)}d.piece(`ring`,0,-.039,0,1.897,1.897,.26,a,1,0,J/2,0,1.53),d.bake(l,t.mat);let f=Q(r,t.glow,0,2.17,.021,2.38,2.41,a,.32),p=Y(r,0,4.89,.64),m=new Z;for(let e=0;e<3;e++)m.piece(`gem`,.63*(e-1),0,0,.367,.64,.386,0xffb952,1,0,0,0,1.57);return m.bake(p,t.mat),e=>{if(!(r.visible=j(n,e.p)<136&&e.p.y<80))return;let t=e.t;l.rotation.y=t*.54+1.32,l.position.y=2.249+.075*Math.sin(t*1.48),f.material.opacity=.37+.122*Math.sin(t*3.3),p.visible=e.paddock.status(n.i).due>0,p.position.y=4.95+.085*Math.sin(t*2.93)}}function Km(e,t){let n=c.map(n=>Gm(e,t,n));return e=>{for(let t of n)t(e)}}var qm=0xffae52,Jm=0xff8143,Ym=0xd1d5c9,Xm=0xb37946,Zm=5663088,Qm=1056295,$m=8378362,eh=6553574,th=0xff6c96;function nh(e,t,n,r,i,a,o,s,c=`#c3fff5`){let l=jd(768,216,(e,r,i)=>{e.fillStyle=`#0b1b23`,e.fillRect(0,0,r,i),e.fillStyle=c,e.fillRect(0,0,11,i),e.font=`600 83px "PingFang SC",system-ui`,e.fillText(t,49,103,r-90),e.font=`500 36px monospace`,e.fillText(n,51,179,r-80),e.fillRect(651,157,71,16)}),u=X(e,new Ao(o,o*216/768),new K({map:l}),r,i,a);u.rotation.y=s}function rh(e,t,n,r,i,a=1.53){e.piece(`ring`,0,t,0,n*2,n*2,r,i,1,0,J/2,0,a)}function ih(e,t){let n=Y(e,-44,-ae,0),r=new Z;for(let e of[-1,1]){r.box(-1.23,ae/2,e*1.47,.4,ae,.46,Xm,28),r.box(1.01,ae/2,e*1.54,.27,ae,.32,Zm,28),r.light(1.188,ae/2,e*1.46,.078,ae,.099,th,1.93);for(let t=0;t<19;t++)r.line(-1.191,t*8,e*1.54,1.025,(t+1)*8,e*1.54,.105,Zm,28),r.box(0,8*t+.18,e*1.54,2.2,.24,.26,Zm,28),r.light(0,8*t+.295,e*1.54,1.8,.038,.31,qm,2.3)}r.box(-1.336,ae/2,0,.24,ae,3.1,Qm,28),r.box(0,3.41,0,2.66,1.07,3.54,Qm,28),r.light(1.27,2.84,0,.12,.089,3.14,th,2.7),nh(n,`盐樱天台　↑`,`FLORAL ISLE   /   152 M`,1.371,3.41,0,3.21,J/2),r.bake(n,t.mat);let i=Y(n),a=new Z;a.box(0,-.127,0,2.51,.24,3.22,Xm,28),a.box(0,.01,0,2.39,.031,3.08,Zm,28),a.light(1.19,.026,0,.054,.037,2.99,eh,1.49);for(let e of[-1,1])a.box(0,.858,1.393*e,2.47,.064,.09,Xm,44),a.box(.56,.446,1.393*e,.072,.872,.073,Ym,28),a.light(.94,.846,1.393*e,.52,.076,.097,qm);return a.bake(i,t.mat),i}function ah(e,t){let n=new Z;for(let e=0;e<23;e++){let t=-42.26+.89*e;n.box(t,-.141,0,.869,.288,4.27,Zm,28);for(let r of[-1,1])n.box(t,.427,r*1.991,.101,.875,.134,Xm,44),n.light(t,.352,r*1.99,.109,.09,.142,qm,2.36),n.box(t,.019,r*1.327,.85,.027,.113,Xm,44),e%3==0&&n.light(t,.028,r*1.327,.6,.04,.083,eh,1.53)}for(let e of[-1,1])n.box(-32.5,.957,1.99*e,22,.122,.16,Qm,28),n.light(-32.5,1.028,1.99*e,22,.044,.121,th,1.74),n.box(-32.5,-.585,1.99*e,22,.711,.34,Xm,28),n.line(-42,ae*-.091,1.6*e,-28,-.514,1.98*e,.49,Zm,28);for(let e=0;e<4;e++){let t=-42.06+e*5.03;for(let e of[-1,1])n.line(t,0,e*2.06,t,3.1,e*2.06,.19,Xm,44),n.line(t,3.1,e*2.06,t,4.29,e*.77,.215,Xm,44),n.line(t,3.08,e*1.942,t,4.16,e*.73,.064,qm,1,3.19);n.box(t,4.29,0,.23,.212,1.68,Xm,44),n.light(t,4.173,0,.227,.061,1.632,qm)}nh(e,`花屿　温室`,`IRRIGATION   /   03`,-38.23,3.33,0,3.12,-J/2),nh(e,`观光梯　↓`,`STREET   /   00`,-41.9,3.29,0,3.36,J/2),n.piece(`column`,0,-.213,0,44.43,.416,44.43,Zm,28);for(let e of[12.64,18.72,21.89])rh(n,.022,e,1.83,e===21.89?eh:qm,1.43);for(let e=0;e<112;e++){let t=e*Ad/112,r=Math.sin(t),i=Math.cos(t);if(i>-.11&&i<.11&&r<0)continue;let a=e%7==0;n.box(21.96*r,.24,21.96*i,1.25,.51,.335,Zm,28,t),n.box(21.91*r,.46,21.91*i,.064,1,.053,Xm,44,t),n.light(21.91*r,.927,21.91*i,1.24,.047,.057,eh,1.3,t),n.box(15.68*r,.012,15.68*i,.052,.033,6.34,Xm,44,t),a&&(n.cyl(21.82*r,1.21,21.82*i,.148,2.38,.148,Xm,44),n.cyl(21.82*r,2.49,21.82*i,.372,.91,.372,oh,1,0,0,0,2.1),n.cyl(21.82*r,3.01,21.82*i,.418,.127,.418,Qm,28))}n.bake(e,t.mat)}var oh=0xffd395;function sh(e,t){let n=new Z,r=new Z,i=[];for(let e of[.1,7.41,8.5]){e>1&&rh(n,e,10.934,6,qm,1.59);for(let t=0;t<48;t++){let r=t*Ad/48;e<1&&Math.abs(Math.cos(r))<.217||n.box(10.92*Math.sin(r),e,10.92*Math.cos(r),1.5,.29,.45,Xm,44,r)}}for(let e=0;e<48;e++){let t=(e+.5)*Ad/48,i=Math.sin(t),a=Math.cos(t);Math.abs(a)<.238||(n.box(10.883*i,4.27,10.883*a,.171,8.64,.269,Xm,44,t),n.light(10.883*i,4.7,10.883*a,.061,7.63,.28,e%3?qm:eh,1.26,t),r.box(10.94*i,4.15,10.94*a,1.47,8.32,.062,$m,41,t),e%2==0&&n.line(10.86*i,5.51,10.86*a,7.96*i,8.12,7.96*a,.17,Xm,44))}let a=t.mat.clone();a.uniforms=t.mat.uniforms,a.transparent=!0,a.depthWrite=!1,a.fragmentShader=a.fragmentShader.replace(`gl_FragColor=vec4(c,1.);`,`gl_FragColor=vec4(c,.26);`),r.bake(e,a);for(let r of[-1,1]){let a=r*10.73;for(let r of[-1,1]){let o=Y(e,a,0,0),s=new Z;s.box(0,1.92,0,.31,3.84,2.38,Qm,28),s.box(0,2.045,0,.363,2.26,1.86,$m,41),s.box(0,.59,0,.361,.72,1.84,Zm,28);for(let e of[-1,1])s.light(0,1.82,e*1.121,.371,3.66,.066,e===r?qm:eh,1.4),s.box(0,.642,e*.56,.38,.22,.25,Xm,44);s.bake(o,t.mat),i.push({frame:o,v:r}),n.box(a,4.44,r*2.5,.664,8.922,.425,Xm,44),n.light(a,1.79,r*2.38,.699,3.59,.08,qm,2)}n.box(a,4.01,0,.802,.47,5.399,Zm,28),n.box(a,6.46,0,.564,4.38,4.83,$m,41),n.light(a,3.71,0,.735,.101,4.78,eh,2.4),nh(e,`折光室　01`,`SEED VAULT  /  152 M`,a+r*.399,4.86,0,3.47,r*J/2);for(let e=-3;e<=3;e++){let t=8.64-.156*e*e,i=e*1.53;n.box(i,1.13,r*t,1.416,2.23,.731,Qm,28),n.box(i,1.186,r*(t-.34),1.369,1.92,.17,Zm,28);for(let a=0;a<4;a++){let o=.439+a*.505;n.box(i,o-.169,r*(t-.48),1.361,.075,.393,Xm,44);for(let s=0;s<5;s++){let c=i-.44+.22*s;n.cyl(c,o,r*(t-.52),.135,.316,.135,$m,41),n.cyl(c,o+.091,r*(t-.52),.143,.085,.143,[qm,eh,th][(e+a+s+3)%3],1)}}n.light(i,2.29,r*t,1.32,.071,.8,qm,2.31)}}for(let e of[3.57,6.46,8.28])rh(n,.027,e,2.33,e===3.57?eh:qm),rh(n,7.83,e,11,qm);n.piece(`column`,0,8.31,0,22,.6,22,Qm,28),n.piece(`column`,0,.08,2.85,3.73,.19,3.73,Xm,44),n.piece(`saucer`,0,.603,2.85,3.23,.961,3.23,Zm,28),n.piece(`column`,0,1.103,2.85,3.27,.194,3.27,Qm,28),n.piece(`column`,0,1.24,2.85,2.73,.065,2.73,eh,1,0,0,0,2.15),n.bake(e,t.mat);let o=Y(e,0,2.31,2.85),s=new Z;s.piece(`gem`,0,0,0,.79,1.93,.79,oh,1,0,0,0,1.783);for(let e=0;e<3;e++)s.piece(`ring`,0,0,0,1.91,1.91,3,e?qm:eh,1,e*J/3,.124,.136,2);s.bake(o,t.mat),Q(o,t.glow,0,0,0,3.73,3.73,0xff8842,.63);let c=Y(e,0,2.06,2.85),l=new Z;for(let e=0;e<24;e++){let t=e*J/6+(e>=12?.33:0),n=e>=12?.59:1;l.ball(.891*n*Math.sin(t),.73/n,.891*n*Math.cos(t),.77,.311,2.56,e%2?th:0xffbdcc,1,t,-.77/n,0,1.31)}return l.bake(c,t.mat),(e,t)=>{for(let t of i)t.frame.position.z=t.v*(1.195+e.door*2.384);o.rotation.y=t*.771,o.position.y=2.46+.134*Math.sin(1.47*t),c.visible=e.harvest,c.rotation.y=t*.205}}function ch(e,t,n,r){let i=n.x-324,a=n.z-244,o=Y(e,i,0,a);o.rotation.y=Math.atan2(-i,-a);let s=new Z;s.cyl(0,.57,0,1.28,1.16,1.28,Zm,28),s.cyl(0,1.26,0,1.145,1.1,1.145,$m,41);for(let e of[.19,.74,1.67,1.86])s.cyl(0,e,0,1.39,.102,1.39,Xm,44),s.cyl(0,e+.059,0,1.39,.033,1.39,qm,1);for(let e of[-1,1])s.cyl(e*.417,1.524,-.467,.116,2.847,.116,Xm,44),s.line(e*.47,.46,.207,e*1.07,.46,.182,.226,Xm,44),s.cyl(e*1.043,.261,.209,.211,.522,.211,Zm,28);s.box(0,2.56,-.461,2.412,.791,.174,Qm,28),s.light(0,2.89,-.358,2.39,.052,.066,qm,1.9),s.bake(o,t.mat),nh(o,n.name,`0`+(r+1)+`  /  PUMP`,0,2.528,-.363,2.28,0);let c=Y(o,0,1.276,.737),l=new Z;l.piece(`ring`,0,0,0,.777,.777,3.42,Jm,1,0,0,0,1.61);for(let e=0;e<3;e++)l.box(0,0,0,.78,.077,.086,Xm,44,0,0,J*e/3);l.cyl(0,0,-.031,.232,.325,.232,Zm,28,0,J/2),l.bake(c,t.mat);let u=X(o,new Mo(.167,12,9),new K,0,2.031,0),d=Q(o,t.glow,0,2.073,.07,3.21,3.21,eh,.36),f=Y(o),p=new Z;for(let e=0;e<6;e++){let t=Ad*e/6;p.box(.31*Math.sin(t),1.946,.31*Math.cos(t),.073,.491,.073,eh,43,0,0,0,3)}return p.bake(f,t.mat),(e,t)=>{let n=e.wet[r];u.material.color.set(n?eh:Jm).multiplyScalar(3.31),d.material.color.copy(u.material.color),d.material.opacity=.19+.065*Math.sin(t*2.3),f.visible=n,f.rotation.y=t,c.rotation.z=n?t*.66:0}}function lh(e,t){let n=Y(e,324,ae,244),r=ih(n,t),i=Y(n),a=A.map((e,n)=>ch(i,t,e,n)),o=sh(i,t);ah(i,t);let c=s(392),l=new Ei,u=new Float32Array(1611);for(let e=0;e<u.length;e+=3){let t=c()*Ad,n=12.23+c()*13.77;u[e]=n*Math.sin(t),u[e+1]=c()*8,u[e+2]=n*Math.cos(t)}l.setAttribute(`position`,new fi(u,3));let d=new mo(l,new Ho({uniforms:{clock:t.mat.uniforms.clock},vertexShader:`uniform float clock;
    varying float alpha;
    void main(){
      vec3 q=position;
      q.y=mod(q.y-clock*.86,8.);
      q.x+=.67*sin(.79*clock+q.z);
      q.z+=.89*cos(q.y+q.x+clock*.45);
      alpha=smoothstep(0.,.76,q.y);
      gl_Position=projectionMatrix*modelViewMatrix*vec4(q,1.);
      gl_PointSize=clamp(43./gl_Position.w,1.,11.);
   }`,fragmentShader:`varying float alpha;
   void main(){
     if(length((gl_PointCoord-.5)*vec2(1.51,1.))>.5) discard;
     gl_FragColor=vec4(1.,.36,.52,.94*alpha);
     #include <colorspace_fragment>
   }`,transparent:!0,depthWrite:!1}));return i.add(d),(e,t)=>{let s=e.sky.garden,c=j(e.p,n.position);if(n.visible=c<(t?383:574),n.visible&&(i.visible=c<(t?188:324)&&e.p.y>64,r.position.y=s.active?Math.min(e.p.y,ae):0,i.visible)){o(s,e.t),d.visible=c<112&&!t;for(let t of a)t(s,e.t)}}}var uh=3359830,dh=1713714,fh=0xf0eee3,ph=0xcb8d49,mh=0xffb065,hh=0xffefd2,gh=0x9bffff,_h=0xaaccfa,vh=0xff501b,yh=0xa84727;function bh(e,t,n,r,i,a,o,s=44,c=`column`,l=1){e.piece(c,t,n,r,i*2,a,i*2,o,s,0,0,0,l)}function xh(e,t,n,r,i,a,o=2.5){e.piece(`ring`,t,n,r,i*2,i*2,i*.31,a,1,0,J/2,0,o)}function Sh(e,t,n){return[e[0]+n*Math.sin(t),e[1],e[2]+n*Math.cos(t)]}function Ch(e,t,n,r,i,a=44,o=1){let s=n(0);for(let c=1;c<=t;c++){let l=n(c/t);e.line(...s,...l,r,i,a,o),s=l}}function wh(e,t){let n=Y(e,384,0,-165),r=new Z;for(let e of[-1,1]){let t=e*27;bh(r,t,100,0,10.57,150,_h,41),bh(r,t,33,0,14,14,uh,44,`saucer`);for(let n=0;n<32;n++){let i=Ad*n/32,a=168+28*(.55+.45*e*Math.sin(i))+7*Math.cos(3*i),[o,,s]=Sh([t,0,0],i,10.34);r.box(o,(a+29)*.5,s,1.84,a-29,1.48,_h,41,i),r.line(o,33,s,o,a+.5,s,.244,ph,44);let[c,,l]=Sh([t,0,0],i,11.136);r.line(c,48,l,c,a+.04,l,.133,n%3?hh:gh,1,n%3?1.68:2.51),r.box(o,a+.08,s,1.64,.27,1.62,hh,1,i,0,0,1.2)}for(let n=0;n<12;n++){let i=n/11,a=190+27*Math.sin(i*J),o=t+e*(1-i)*7;r.box(o,(a+169)*.5,-5+9*i,2.47,a-169,4.2,_h,41),r.line(o,168,-7.13+9*i,o,a+3.5,-7.13+9*i,.29,mh,1,2),r.line(o,168,-2.86+9*i,o,a+3.5,-2.86+9*i,.29,hh,1,2)}for(let n=0;n<9;n++){let i=t-e*(9.5+n*1.96),a=24+(8-n)*4.6;r.box(i,a*.5+9,.2,1.42,a-17,13,_h,41);for(let e of[-1,1])r.light(i,a-3,6.7*e,.21,17,.22,mh,2)}for(let n of[0,1]){let i=(r,i,a=0)=>Sh([t,42+r*123+i,0],e*(n*J+.07+5.55*r),12.7+a+4.65*(1-r)**2);for(let t=0;t<=62;t++){let a=t/62;r.box(...i(a,0),2.25,10,1.68,_h,41,e*(n*J+.07+5.55*a))}for(let e of[-5,5])Ch(r,49,t=>i(t,e),.82,ph),Ch(r,49,t=>i(t,e,.51),.27,hh,1,2.1)}for(let t=0;t<4;t++)r.cable(e*21,173-t*10,3.51,0,174-t*8,0,8+t*2,.148,ph),r.cable(e*21,173-t*10,-3.51,0,174-t*8,0,8+t*2,.148,ph);for(let e of[39,111,179])xh(r,t,e,0,11,hh,1.3)}for(let e of[92,177]){let t=e===92?7:10;for(let n=-24;n<=24;n++){let i=e+2.57*(n/24)**2;r.box(n,i,0,1.05,t,8.13,_h,41);for(let e of[-1,1])r.box(n,i+t*.5*e,0,1.07,.64,8.7,ph,44),r.light(n,i+(t*.5-.49)*e,0,1.093,.23,8.79,mh,2.5);n%2==0&&r.box(n,i,0,.12,t,8.23,ph,44)}}r.bake(n,t.mat);let i=Y(n,0,153,0),a=new Z;a.piece(`gem`,0,0,0,16,38,16,0xff8929,1,0,0,0,1.46),a.piece(`gem`,0,0,0,17.2,16,17.2,mh,1,0,0,0,1.6);for(let e=0;e<8;e++){let t=e*J/4,n=Sh([0,0,0],t,9.66);for(let e of[-1,1])a.line(...n,0,e*22.5,0,.23,hh,1,3.1);a.line(...n,...Sh([0,0,0],t+J/4,9.66),.21,hh,1,3.4)}return a.bake(i,t.mat),Q(i,t.glow,0,0,0,71,94,0xffab4e,.63),(e,t,r)=>{n.visible=j(n.position,t)<(r?465:845),i.rotation.y=e*.18,i.position.y=153+Math.sin(e*.73)*1.3}}function Th(e,t,n,r,i,a){let o=1.44*i;e.line(t,n,r,t+i*.17,n+i*1.28,r,.136*i,4336182,28);for(let s=0;s<5;s++){let c=a()*1.1+Ad*s/5,l=(s===4?.13:.61)*o,[u,d,f]=Sh([t,n+i*(1.13+a()*.61+(s===4?.46:0)),r],c,l);e.line(t+i*.11,n+i*.77,r,u,d,f,.069*i,7554133,28),e.piece(`crown`,u,d,f,i*1.48,i*(.57+a()*.58),i*1.51,[0xec5693,0xff82b0,0xf8a0bc,0xff7393][Math.floor(a()*4)],42,c,a()*.63,.199)}}function Eh(e,t){let n=Y(e,324,0,244),r=s(261),i=[];for(let[e,a,o,s]of[[0,152,0,29],[-11,129,9,15],[46,159,-5,18],[4,170,-42,16],[-73,121,-81,18],[94,132,92,22],[-64,169,115,11],[169,138,0,25],[103,176,-99,16]]){let c=Y(n,e,a,o),l=new Z,u=s/20;bh(l,0,-s*.634,0,s*.16,s*.93,ph,44,`taper`),bh(l,0,-s*.369,0,s*.56,s*.61,_h,41,`saucer`),bh(l,0,-s*.221,0,s*.823,s*.23,ph,44,`saucer`),bh(l,0,-s*.115,0,s,.18*s,fh,44,`saucer`),bh(l,0,-.041,0,s*.982,.37,2372672,28);for(let e of[-.19,-.061,-.02])xh(l,0,s*e,0,e<-.1?s*.88:s*.99,mh,1.84);for(let e of[-.91,-.87,-.723])xh(l,0,s*e,0,s*.16,hh,2.34);bh(l,0,-s*1.148,0,s*.081,.26*s,mh,1,`taper`,2.23),s!==29&&bh(l,0,s*.151,0,s*.373,s*.305,_h,41),bh(l,0,s*.312,0,s*.427,.61,ph),xh(l,0,s*.32,0,s*.42,hh,1.8);let d=Math.ceil(s);for(let e=0;e<d;e++){let t=e*Ad/d,[n,,i]=Sh([0,0,0],t,s*(s===29?.794+r()*.086:.62+r()*.241));r()<.83&&(s!==29||n>0||Math.abs(i)>5)&&Th(l,n,.21,i,(2.33+r()*2.14)*Math.sqrt(u),r);let[a,,o]=Sh([0,0,0],t,s*.981);if(s===29&&a<0&&Math.abs(o)<3.92)continue;l.box(a,.64,o,.112,1.41,.111,fh,44);let[c,,f]=Sh([0,0,0],t,s*.382);s!==29&&l.light(c,s*.162,f,.174,s*.29,.168,e%3?mh:hh,1.4);let p=r()*s*1.89+4;l.box(a,-p*.5,o,.044,p,.044,ph,44),l.box(a,-p*.5,o,.089,p,.089,mh,43,0,0,0,1.79),l.ball(a,-p,o,.201,.71,.21,hh,1,0,0,0,2)}for(let e=0;e<13;e++){let t=e*Ad/13,n=e=>Sh([0,s*(-.88+e*.724),0],t,s*(.119+.771*e**3));Ch(l,9,n,.45*u,ph),Ch(l,9,e=>{let t=n(e);return t[1]-=.233*u,t},.151*u,hh,1,2.34)}s!==29&&xh(l,0,1.22,0,s*.981,mh,1.18),l.bake(c,t.mat),Q(c,t.glow,0,-s*.75,0,s*2,s*1.45,0xff9050,.32),i.push({platform:c,y:a})}return(e,t,r)=>{let a=j(n.position,t);n.visible=a<(r?439:805),n.visible&&i.forEach(({platform:t,y:n},i)=>{t.visible=i<4||a<(r?259:570),t.position.y=i===0?n:n+.37*Math.sin(e*.51+i*1.1)})}}function Dh(e,t){let n=Y(e,-336,0,-219),r=new Z,i=s(104),a=[];for(let[e,o,s]of[[-21,-42,145],[21,-42,169],[-68,-39,116],[76,-55,121]]){bh(r,e,s*.5,o,12,s,dh,28,`drum`);for(let t=0;t<6;t++){let n=Ad*t/6,[a,,c]=Sh([e,0,o],n,10.41),l=s+i()*12;r.cyl(a,l*.5,c,4.26,l,4.26,yh,28);for(let e=0;e<5;e++)r.cyl(a,l-9-e*5,c,4.87,1.3,4.87,e%2?uh:dh,28)}bh(r,e,s+5,o,8.8,38,yh,28),bh(r,e,s+3,o,9,12,vh,1,`drum`,2);for(let t=0;t<3;t++){let n=s+15.5*t-12;bh(r,e,n,o,12.1,3,uh,28),xh(r,e,n+.8,o,11.98,vh)}for(let t=0;t<12;t++){let[n,,i]=Sh([e,0,o],t*Ad/12,9.2);r.box(n,s+4,i,.877,31,.833,dh,28),r.light(n,s+27,i,.268,.57,.268,vh,4)}Q(n,t.glow,e,s+10,o,85,85,0xff521c,.42);for(let r=0;r<5;r++)a.push({x:e,y:s+23,z:o,o:Q(n,t.murk,e,s+23,o,32,30,9937070,.18,!1),seed:r/5+i()*.12})}for(let[e,t,n,i]of[[-21,0,151,1],[88,-14,127,.86],[-118,42,159,.89]]){let a=n+19*i,o=n-71*i;r.box(e,o*.5,t,21,o,17,uh,28),r.box(e,o,t,22,7,18,yh,28);for(let s of[-1,1]){let c=t+6*s;for(let t of[-6,6])r.line(e+t,o,c,e+t+14*i,n,c,3.73*i,yh,28),r.line(e+t+1,o,c,e+t+1+14*i,n,c,.79*i,uh,28);for(let t=0;t<9;t++){let n=o+t*7.8*i,a=e-6+14*i*t/9;r.line(a,n,c,a+13.466,n+7.8*i,c,.528,yh,28),r.line(a,n,c,a+12,n,c,.736,dh,28)}r.line(e+4*i,n,c,e+11*i,a,c,1.68,yh,28),r.line(e+17*i,n,c,e+11*i,a,c,1.68,yh,28);for(let t of[-1,1])r.cable(e+11*i,a,c,e+i*(12+t*33),n+2,c,1,.343),r.line(e+11*i,a-.67,c,e+i*(12+t*28),n+2,c,.132,uh);r.light(e+11*i,a+.82,c,.47,.44,.45,vh,3.5),r.box(e+10*i,n,c,74*i,6,2.38,yh,28);for(let t=0;t<18;t++){let a=e+i*(-26+t*4);r.box(a,n,c,.41,6.82,2.62,uh,28),t%2||r.light(a,n+3.52,c,.386,.388,.37,mh,3)}r.light(e+10*i,n-2.61,c,73*i,.31,2.48,vh,1.98),r.line(e-26*i,n+4.52,c,e+46*i,n+4.52,c,.124,dh)}r.box(e-16*i,n-3,t,14,13,15,yh,28),r.box(e-16*i,n+.9,t,14.34,1.45,15.18,_h,41),r.box(e+42*i,n,t,8,6,13,uh,28)}r.box(0,81.41,0,59,6,21,uh,28);for(let e of[-1,1]){r.box(0,87,e*9,61,9,2.83,yh,28);for(let t=0;t<18;t++)r.box(-28+t*3.3,86,e*10.47,.52,12,.37,uh),r.light(-27.32+t*3.3,88,e*10.44,.45,2.53,.35,vh,1.8);r.light(0,90.48,e*9,61,.28,3.11,vh,2.9),r.box(0,145.18,e*4.6,18,5,2.87,dh,28),r.light(0,144.52,e*4.6,15,.44,3,vh,1.86);for(let t of[-.4,.4])r.line(0,143,e*4.6+t,0,118,e*7+t,.285,dh)}r.box(0,86,0,44,3.08,14.77,0xff5710,1,0,0,0,2.411),r.bake(n,t.mat);let o=Y(n,0,118,0),c=new Z;bh(c,0,0,0,7.16,10.73,uh,28,`saucer`),bh(c,0,5.48,0,6.73,.171,0xff7b16,1,`column`,4.27);for(let e of[-4,1,5])bh(c,0,e,0,7.41,1.1,yh,28);for(let e of[-1,1])c.cyl(0,0,7.5*e,3,2,3,ph,28,0,J/2,0);for(let e=0;e<18;e++){let t=Ad*e/18;c.box(6.92*Math.sin(t),0,6.92*Math.cos(t),.43,9.91,.61,yh,28,t)}c.bake(o,t.mat);let l=Y(n,0,88,0),u=new Z;for(let e=0;e<9;e++){let t=e*Ad/9;u.line(Math.cos(t)*.72,.01,Math.sin(t)*.72,Math.cos(t)*.34,1,Math.sin(t)*.34,.41,e%3?vh:mh,1,3)}u.bake(l,t.mat);let d=Q(n,t.glow,7,89,0,56,51,0xff6316,.89),f=new Ei,p=new Float32Array(723),m=new fi(p,3);f.setAttribute(`position`,m);let h=new mo(f,new co({color:new W(0xff9c39).multiplyScalar(3.3),size:.27,transparent:!0,blending:2,depthWrite:!1}));return n.add(h),h.frustumCulled=!1,(e,t,r)=>{let i=j(n.position,t);if(n.visible=i<(r?447:830),!n.visible)return;for(let t of a){let n=(e*.116+t.seed)%1;t.o.position.set(t.x+18*n*n,t.y+51*n,t.z+n*6),t.o.scale.setScalar(29+n*30),t.o.material.opacity=Math.sin(J*n)*.37,t.o.visible=!r&&i<409}let s=.473+.389*Math.sin(e*.47+.92);o.rotation.z=-s;let c=7*Math.cos(s)+5.46*Math.sin(s),u=118+5.46*Math.cos(s)-7*Math.sin(s),f=M((s-.309)/.23,0,1);if(l.visible=f>0,l.position.x=c,l.scale.set(f,u-88,f),d.position.x=c,d.material.opacity=.38+.47*f,h.visible=!r&&i<359&&f>0,h.visible){for(let t=0;t<241;t++){let n=(e*(1.5+.81*Math.sin(t))+t*.618)%1,r=t*17.45;p[t*3]=c+Math.cos(r)*n*13,p[t*3+1]=88+n*(52+27*Math.cos(t)-78*n)*f,p[t*3+2]=Math.sin(r)*n*9}m.needsUpdate=!0}}}function Oh(e,t){let n=Y(e),r=new Z,i=(e,t,n=44)=>r.piece(Ld(e),0,0,0,1,1,1,t,n);i([[-49,.17,1,1.37,.12],[-45,4,-.12,2.98,3],[-36,9.46,-2.77,4.25,8.1],[-23,12.63,-6.3,4.8,10],[-9,12.35,-8.6,5.47,10.13],[10,11.88,-9.7,5.86,9.2],[22,9.93,-6.73,4.9,7.44],[37,5.21,-3.51,3.33,4.33],[49,.7,.97,1.86,.55]],fh,45),i([[-43,.27,2,3.44,.14],[-33,6.72,2.91,6.3,5],[-22,8.66,3.44,8.41,6.46],[6,7.04,4.6,7.5,5.97],[21,5.1,3.39,8.62,4.66],[39,.32,2.94,3.38,.21]],_h,41),i([[-30,1.5,-4.21,-3,.41],[-18,5.87,-10.22,-4,3.3],[4,7.83,-13.77,-4.91,5.21],[26,3.16,-6.51,-3,1.53]],dh,40);for(let e of[-1,1]){let i=[[-45,4.1],[-36,9.46],[-23,12.63],[-9,12.35],[10,11.88],[22,9.93],[37,5.21],[46,2]],a=(t,n,r)=>{let a=i.findIndex(([e])=>e>t),[o,s]=i[a-1],[c,l]=i[a];return[e*(s+(l-s)*(t-o)/(c-o)+n),r+858e-6*(t+2)**2,t]};for(let[e,t,n,i]of[[-2.26,.8,ph,44],[-1.87,.24,hh,1],[-.22,1.84,dh,28],[.81,.18,mh,1],[1.26,.31,ph,44]])Ch(r,44,t=>a(-43+81*t,.11,e),t,n,i,1.84);for(let t=0;t<46;t++){let[n,i,o]=a(-42.13+t*1.74,1,-.18);if(r.light(n,i,o,.42,t%6==0?.4:1.049,1.146,t%3==0?mh:hh,1.86),r.box(n+e*.27,i,o,.07,1.23,.084,ph,44),t%3==0){let[e,t,n]=a(o,.02,.68);r.line(e,t,n,e*.44,t-4.37,n+2.62,.36,ph,44)}}for(let t=0;t<15;t++){let n=-36+t*2.69,i=7.25-3.55*((n+18)/36)**2;r.line(e*(i+.64),4.141,n,e*i,6.6,n+.54,.207,ph,44),r.light(e*i,5.8,n,.33,1.02,.72,mh,1.38)}for(let t=0;t<9;t++){let n=t/8;Ch(r,9,r=>[e*(1.3+8.82*Math.sqrt(r)),-9.7+8.49*r+.23*t,-29+27*n+5*r],.194,mh,1,1.46)}for(let t=0;t<6;t++){let n=52-t*4.21,i=-22+t*7.85,a=2.28-t*.41,o=(t,r,o)=>[e*(6+n*t),a+1.69*t+12.11*t*t+o,i+7*t+10.7*t*t+r*(1.13-.17*t-.86*t**6)],s=[],c=[];for(let e=0;e<=18;e++){let t=e/18;for(let[e,n]of[[-4,0],[-1.4,1.66],[3.6,.56],[4.3,0],[2.7,-.68],[-1.51,-1.36]])s.push(...o(t,e,n*(1.2-t)))}for(let t=0;t<18;t++)for(let n=0;n<6;n++){let r=t*6+n,i=t*6+(n+1)%6,a=[r,i,r+6,r+6,i,i+6];c.push(...e<0?a.reverse():a)}let l=new Ei;l.setAttribute(`position`,new G(s,3)),l.setIndex(c),l.computeVertexNormals(),r.piece(l,0,0,0,1,1,1,fh,44);for(let e of[-4.04,4.28])Ch(r,17,t=>o(t,e,0),t===0?.35:.187,t===0?mh:ph,t===0?1:44,1.69)}let o=e*14;r.ball(o,-3,11,7.66,6.84,34,dh,40);for(let e of[-3,4.5,10.2,14,22.3])r.cyl(o,-3,e,6.78,1.86,6.77,ph,44,0,J/2),r.cyl(o,-3,e+.966,6.78,.31,6.77,mh,1,0,J/2,0,1.61);r.cyl(o,-3,25,5.87,4,5.87,uh,28,0,J/2),r.light(o,-3,27.25,4.63,1.53,.74,gh,5.4);for(let e of[2,14.51])bh(r,o,-7,e,2.79,1.18,uh,28),bh(r,o,-7.68,e,2.18,.41,gh,1,`column`,4.83),Q(n,t.glow,o,-8,e,17,17,7068927,.72);Q(n,t.glow,o,-3,28,18,18,7596799,.74);for(let t=0;t<4;t++)r.cable(e*14,6,24,e*4,21-t*2,14,2.1+t,.159,ph),r.line(e*4,5.26,13+t*1.71,e*(2.44+.37*t),21-t*1.54,14+t*1.71,.75,fh,44)}r.bake(n,t.mat);let a=[];for(let e=0;e<4;e++){let e=new Z;e.ball(0,0,0,3.2,1.7,5.6,fh,44),e.box(0,0,0,7,.41,1.6,uh,44);for(let t of[-1,1])e.cyl(t*3,-.28,0,1.61,.73,1.61,uh,28),e.light(t*3,-.66,0,1.04,.17,.39,gh,4);let r=e.bake(n,t.mat);Q(r,t.glow,0,-1,.1,6,6,5956607,.59),a.push(r)}return(e,t,r)=>{let{x:i,y:o,z:s,yaw:c,bank:l}=D(e);n.position.set(i,o,s),n.visible=j(n.position,t)<(r?399:698),n.visible&&(n.rotation.set(.021*Math.cos(e*.21),c,l,`YXZ`),a.forEach((t,n)=>t.position.set((n%2?1:-1)*(29+n*4),-8+Math.cos(e*.77+n)*2,24+n*9+Math.sin(.39*e)*4)))}}function kh(e,t){let n=[wh,Dh,Eh,Oh].map(n=>n(e,t));return(e,t)=>{for(let r of n)r(e.t,e.p,t)}}var Ah=3425878,jh=1515821,Mh=0x9babb0,Nh=0xff512f,Ph=7465983,Fh=0xffb25c,Ih=2371642,Lh=[Nh,Ph,Fh,0xf36e91,7733186];function Rh(e,t){let{x:n,z:r,w:i,d:a,h:o,area:c,kind:l}=t,u=s(t.n*13),d=p[c][2],f=i*.5,m=a*.5,h=[0x9ab9ca,0xb2d5ec,0xcab9a0,0xc99474,9358304,0xc2accb][c];e.box(n,o*.5,r,i,o,a,h,l===2||c===4&&l!==0?3:2),e.box(n,o+.35,r,i+.24,.7,a+.24,Ah,28),e.box(n,5.35,r,i+.84,.78,a+.84,Ih,28);for(let t of[-1,1])for(let i of[-1,1])e.box(n+t*(f-.33),o*.5,r+i*(m-.32),1,o+.5,1,Ah,28);for(let t=0;t<3;t++){let t=u()*4+1;e.box(n+(u()-.5)*i*.58,o+t*.5,r+(u()-.5)*a*.58,u()*6+3,t,u()*4+4,Ah,28)}if(l===1||l===3)for(let t=0;t<3;t++){let s=n+i*(t-1)*.235,c=o*(.8+u()*.44);if(e.box(s,c*.5,r,i*.208,c,a+2,Ah,t===1?3:28),t===1)for(let t of[-1,1])e.light(s,c*.66,r+t*(m+1.02),.2,c*.65,.09,d)}else if(l===0||l===6){e.box(n,o+6,r,i*.65,12,a*.72,Mh,3);for(let t=0;t<4;t++){let t=n+(u()-.5)*13,i=r+(u()-.5)*7,a=5+u()*20;e.box(t,o+11+a*.5,i,.21,a,.21,Mh,28),e.light(t,o+11+a,i,.28,.32,.3,Nh,5)}}else if(l===5)for(let t=8;t<o;t+=6)e.box(n,t,r,i+1.24,.41,a+1.24,Ih,28);else for(let t=0;t<4;t++)e.box(n-f+.55+t*1.22,o*.5,r,.5,o+2,a+1,Ah,28);if(o>38){let t=o*(.66+u()*.28);e.box(n,t,r,i+2,1.9,a+1.8,jh,28),e.light(n,t-.7,r,i+2.1,.15,a+1.9,u()<.32?Fh:d,1.8),e.light(n+f-.3,o*.7,r+m+.22,.15,o*.55,.13,d,1.5)}let g=n===27&&r===27;if(g||l!==3&&u()<.45){let i=t.sx,s=g?0:Math.floor(u()*4),c=g?13:Math.min(a*.69,o*.48),l=g?12.2:6.6+c*.57+u()*Math.max(0,o-c-8),p=g?4:0;e.box(n+i*(f+.72),l,r+p,.74,c+.8,c+.8,jh,28),e.card(n+i*(f+1.11),l,r+p,c,c,0xffffff,4+s,i*J/2,g?1.32:1.12),e.light(n+i*(f+1.15),l-c/2-.14,r+p,.1,.08,c,d,1.6)}if(u()<.34){let a=Math.min(i*.7,o*.52),s=t.sz;e.box(n,o-a*.5+.5,r+s*(m+.38),a+.8,a+.6,.61,jh,28),e.card(n,o-a*.5+.5,r+s*(m+.71),a,a,0xffffff,4+Math.floor(u()*4),s===1?0:J,1.4)}}function zh(e,t){let{x:n,z:r,w:i,d:a,sx:o,sz:c,area:l}=t,u=s(t.n*37);for(let s=0;s<2;s++){let d=s?i:a,f=s?c:o,p=s?f>0?0:J:f*J/2,m=Math.sin(p),h=Math.cos(p),g=s?a/2:i/2,_=n+m*g,v=r+h*g;function y(e,t){return[_+e*h+m*t,v-e*m+h*t]}function b(t,n,r,i,a,o,s,c=28,l=1,u=0){let[d,f]=y(t,n);e.piece(`box`,d,r,f,i,a,o,s,c,p,u,0,l)}let x=Math.floor(d/6),S=(d-.72)/x;for(let n=0;n<x;n++){let r=(n-(x-1)/2)*S,[i,a]=y(r,.07),o=(n+t.kind+(s?2:0)+l)%4,c=[0xff9b55,7462399,6092695,0xff628f][o];if(e.card(i,2.51,a,S-.14,4.91,0xffffff,8+o,p,1.13),b(r-S*.49,.18,2.5,.28,5,.52,Ah),b(r,.75,4.79,S-.1,.25,1.7,Ih,28,1,.14),b(r,1.58,4.61,S-.12,.134,.13,c,1,1.1),o===0||o===3)for(let t of[-1,1]){let[n,i]=y(r+t*S*.35,1.26);e.cyl(n,4.19,i,.05,.91,.05,jh),e.ball(n,3.76,i,.54,.72,.54,0xff5629,1,0,0,0,2.2);for(let t of[-1,1])e.cyl(n,3.76+t*.33,i,.27,.1,.27,jh)}}let C=(Math.floor(u()*16)+l)%16,w=(u()-.5)*(d-9),[T,E]=y(w,1.38),D=Lh[Math.floor(u()*5)];b(w,1.23,8.13,.24,5.95,2.85,jh);for(let t of[-1,1])e.card(T+t*h*.132,8.13,E-t*m*.132,2.75,5.8,D,12+C,p+J/2*t,3.1);b(w,2.64,8.13,.12,5.88,.07,D,1,2),b(-d*.5+.77,.55,4.3,.32,8.6,.33,Mh);for(let e=0;e<3;e++)b(0,.27,5.88+e*.19,d-.5,.12,.25,Ah);for(let e=0;e<4;e++)b(d*.5-2,.5,6.74+e*.22,2.8,.12,.43,Mh)}}function Bh(e){for(let t of[8.4,-278.4,296.4]){e.box(t,12,0,4.6,1.18,1020,Ah,28);for(let n of[-1,1])e.box(t+n*2.19,12.67,0,.25,.77,1020,Ih,28),e.light(t+n*2.35,12.23,0,.04,.065,1020,Ph,2),e.box(t+n*1.21,11.36,0,.33,.33,1020,Mh,28),e.box(t+n*1.55,13.02,0,.31,.44,1020,jh,28)}for(let t of d){e.box(t.x,5.9,t.z,.88,11.85,1.15,Ah,29),e.box(t.x,1.14,t.z,1.04,2.28,1.32,Ih,28),e.light(t.x,2.22,t.z,1.09,.095,1.37,Fh,1.9);for(let n of[-1,1])e.line(t.x,9.6,t.z,t.x+n*1.86,11.46,t.z,.5,Ah,28);e.box(t.x-.46,6.6,t.z,.12,7.5,.1,Mh,28)}for(let t=-5;t<=5;t++){let n=t*96;for(let t of[-1,1]){e.box(-48,.295,n+t*9.4,76,.59,.41,Ah,29),e.box(-48,1.12,n+t*9.4,76,.09,.125,Ih,28);for(let r=-84;r<=-12;r+=4)e.box(r,.76,n+t*9.4,.13,.82,.13,Ah),e.light(r,.46,n+t*9.4,.39,.16,.43,Fh,2.3)}}for(let t=-5;t<5;t++){let n=(t+.5)*96;for(let t of[-86,-10]){e.box(t,.22,n,.67,.48,77,Ah,29);for(let r of[.68,1.13])e.box(t,r,n,.1,.11,77,Ih,28);for(let r=-36;r<=36;r+=4)e.box(t,.61,n+r,.56,1.3,.54,Ah,29),e.light(t,.73,n+r,.59,.132,.41,Fh,1.46)}let r=48+30*Math.sin(4*t),i=n;e.cyl(-63,r*.5,i,10,r,10,Ah,28);for(let t=0;t<3;t++){let n=r*(.48+.24*t);e.cyl(-63,n,i,16.3,3.4,16.3,Ih,28),e.cyl(-63,n+1.89,i,15,.46,15,Fh,1,0,0,0,1.6),e.cyl(-63,n+2.99,i,17,1.8,17,Ah,28);for(let r=0;r<16;r++){let a=r*J/8,o=Math.sin(a),s=Math.cos(a);if(e.box(-63+8*o,n+.6,i+8*s,.7,6,1,Ah,28,a),t===2){let t=r%3==0?14:4;e.box(-63+5*o,n+t*.5+3,i+5*s,.8,t,.8,Ah,28),e.light(-63+5*o,n+t+3,i+5*s,.31,.24,.31,Nh,4)}}}if(t<4)for(let n of[-1,1])e.cable(-63+4*n,r,i,-63+4*n,48+30*Math.sin(4*t+4),i+96,13,.119)}for(let t of[-4,-2,1,3,5])for(let n=-4;n<=4;n+=2){let r=n*96+27,i=t*96,o=23+a((t+3)*n,17);e.box(i,o,r,35,4.8,5,Ih,28),e.box(i,o+.4,r,35,2.45,5.1,Mh,3),e.light(i,o-1.2,r,35,.16,5.15,p[a(t+n,6)][2]);for(let t of[-1,1])e.cable(i-19,o+8,r+t*2,i+19,o+8,r+t*2,4,.06)}for(let t=-5;t<5;t++)for(let n of[18,78]){let r=t*96+n;for(let t=0;t<3;t++)e.cable(9,9+t*.35,r,13,11+t*.18,r+21,2+t*.24,.063)}for(let t of[-1,1])e.box(t*583,.66,0,.56,1.32,974,Ah,28),e.box(0,.66,t*487,1166,1.32,.56,Ah,28),e.light(t*583,1.4,0,.62,.1,974,Nh),e.light(0,1.4,t*487,1166,.1,.62,Nh)}function Vh(e){let t=s(16373);for(let n=0;n<244;n++){let r=Ad*t(),i=630+t()*270,a=Math.sin(r)*i*1.15,o=Math.cos(r)*i;if(Math.abs(a)<614&&Math.abs(o)<519)continue;let s=30+t()**1.7*310;e.box(a,s/2,o,21+t()*33,s,25+t()*17,7901605,3),n%2&&e.box(a,s+12,o,9,27,11,Ih,28)}}function Hh(e,t,n,r){e.box(t,3.19,n,.194,6.38,.194,Mh,28),e.box(t,.73,n,.37,1.46,.37,Ih,28),e.light(t,1.35,n,.398,.108,.398,Fh,1.3),e.box(t+r*6,6.38,n,12.46,.24,.23,Ah,28),e.box(t,6.38,n+r*2.5,.24,.24,5.51,Ah,28),e.line(t,5.02,n,t+r*2.4,6.38,n,.122,Ah,28),e.line(t,5.02,n,t,6.38,n+r*2.4,.122,Ah,28);for(let i=0;i<2;i++){let a=t+(i?0:r*12),o=n+(i?r*5:0),s=i?Math.PI/2:0;e.box(a,5.41,o,.72,1.91,.39,jh,28,s);for(let t=0;t<3;t++){let n=5.96-t*.54;e.box(a,n,o,.37,.338,.422,[0xff2414,0xffaf15,2883501][t],33+t+i*3,s),e.box(a,n+.221,o,.55,.061,.69,Ih,28,s)}}}function Uh(e,t){let{x:n,z:r,n:i,area:a}=t,o=s(i*538),c=p[a][2];for(let t of[-1,1]){let i=n+t*40.8,a=r+13.7*t;if(e.box(i,3.5,a,.145,7,.145,Mh,28),e.box(i+t*.96,7,a,2.1,.16,.25,Ih,28),e.light(i+t*1.49,6.91,a,1,.08,.23,0xfaffff,3.1),e.box(i,1,a,.29,2,.31,Ih,28),e.light(i,1.6,a,.32,.24,.32,c),Hh(e,n+t*39.5,r+t*39.5,t),o()>.2){let i=n+t*37.8,a=r+t*46.2;e.box(i,.56,a,2.2,1.08,.83,Ah,28),e.box(i,1.13,a,2.24,.15,.92,jh,28);for(let t=0;t<3;t++)e.box(i-.72+t*.34,.69,a,.21,.28,.864,t===1?Nh:Mh)}}if(a===5||o()<.22){let t=n+35,i=r-38.7;e.cyl(t,1,i,2.36,1.32,2.36,Ih,29),e.cyl(t,3,i,.38,4,.38,Ah,28);for(let n=0;n<9;n++){let r=o()*5-2.5,a=o()*4-2,s=o()*2+4.7;e.line(t,3,i,t+r,s,i+a,.17,Ih,28),e.ball(t+r,s,i+a,3.1,1.8,2.9,[0xf57592,0xffadc3,0xa73255][n%3])}}}function Wh(e,t){let n=new Z,r=new Z;Bh(n),Vh(r),Om(r),Dm(n),n.bake(e,t.mat),r.bake(e,t.mat);let i=[];for(let n=-6;n<6;n+=2)for(let r=-5;r<5;r+=2){let a=new Z,o=new Z;for(let e of m)if(e.i>=n&&e.i<n+2&&e.j>=r&&e.j<r+2){if(Uh(o,e),e.i===-2)for(let t of[-1,1])Hh(o,-48+39.5*t,e.z+39.5*t,t);for(let t of e.lots)Rh(a,t),zh(o,t)}let s=a.bake(e,t.mat),c=o.bake(e,t.mat);i.push({x:(n+1)*96,z:(r+1)*96,outer:s,detail:c})}return(e,t)=>{for(let n of i){let r=j(n,e);n.outer.visible=r<(e.y>40?t?555:780:t?385:540),n.detail.visible=r<(t?183:245)}}}function Gh(e,t){let n=Y(e,-22,81,-148);n.rotation.y=.12;let r=[];for(let e=0;e<3;e++){let i=new Z,a=46+e*5,o=[96,72,116][e];for(let t=0;t<o;t++){if((t+e*7)%29==0||e===2&&t%33<6)continue;let n=t*Ad/o,r=Math.cos(n),s=Math.sin(n),c=Ad*a/o;i.box(r*a,s*a,0,4.7,c*.985,6+e*2,Ah,28,0,0,n),i.light(r*(a-2.43),s*(a-2.43),1,.22,c*.98,5,Nh,4,0,0,n),i.light(r*a,s*a,3.1+e,.72,c*.94,.3,Nh,2.55,0,0,n),t%3&&(i.box(r*(a+1),s*(a+1),3.9+e,2.61,c*.63,1.35,Ih,28,0,0,n),i.light(r*(a+1),s*(a+1),4.66+e,1.4,.21,.2,Fh,2,0,0,n)),t%8==0&&i.line(r*(a-4),s*(a-4),4,r*(a+7),s*(a+7),4,1.23,Ah,28)}r.push(i.bake(n,t.mat))}let i=X(n,new Mo(29,72,48),new K({color:529698})),a=X(n,new No(29.24,.29,12,168),new K({color:new W(0xff7443).multiplyScalar(5)})),o=Q(n,t.glow,0,0,-6,144,144,0xff3a26,.95),s=Array.from({length:3},(e,t)=>{let r=X(n,new No(39,.53,8,84,J*.625),new K({color:5059368}),0,0,.9);return r.rotation.z=t*Ad/3,r}),c=new Z;for(let e of[-1,1]){let t=-22+e*63;for(let n=0;n<5;n++)c.line(t+e*n,0,-159+n*3,t-e*(10+n),43+n*2,-148,.97,Ah,28);c.cable(t,43,-151,-63,46,-48,22,.34)}return c.bake(e,t.mat),e=>{r.forEach((t,n)=>t.rotation.z=(n%2?-.045:.022)*e.t*(1+n*.2));let t=e.ending===`archive`?9274879:e.ending?5439462:0xff552a;a.material.color.set(t).multiplyScalar(5),o.material.color.set(t),i.material.color.set(e.ending?`#203143`:`#101b2e`),s.forEach((t,n)=>{t.material.color.set(e.power.length>n?6356962:5317917).multiplyScalar(e.power.length>n?4:1)})}}function Kh(e){for(let[t,n]of[[357,219],[315,315],[411,315]])for(let r=0;r<4;r++){let i=39-5*r,a=47+r*10;e.cyl(t,a,n,i,2.8,i,Ah,28),e.cyl(t,a+1.5,n,i,.3,i,0xff72b1,1,0,0,0,2.1);for(let r=0;r<15;r++)e.ball(t+Math.cos(r*2.4)*(i*.5-2),a+3,n+Math.sin(r*2.4)*(i*.5-2),4,3,4,r%2?0xd65981:0xffafb8)}for(let t=0;t<7;t++){let n=-358+t*11,r=57+t%4*14;e.cyl(n,r*.5,-165,6,r,6,Ah,28);for(let t=0;t<5;t++)e.cyl(n,r-t*2,-165,6.44,.51,6.44,t%2?Nh:Ih,1,0,0,0,2);e.line(n,r*.7,-165,n+17,r*.4,-218,1.4,Ih,28)}for(let t of[-1,1]){let n=288+t*25;e.box(n,102,-215,19,204,26,9235187,3),e.light(n,107,-201.9,.44,185,.4,Ph,2);for(let r=0;r<4;r++)e.box(n+t*r*2,203+r*5,-215,5,17,19,Ah,28)}e.box(288,178,-215,51,17,21,Mh,3),e.light(288,169,-215,54,.4,22,Ph)}function qh(e,t){let n=new Z,r=[];Kh(n);for(let t of g){if([`lift`,`actor`,`field`,`paddock`].includes(t.type))continue;let{x:i,z:a,color:o}=t;n.box(i,.16,a,1.6,.32,1.26,Ah,28),n.box(i,1.13,a,1.04,2.05,.68,Ah,28),n.box(i,1.5,a,1.16,1.04,.88,jh,28),n.box(i,1.49,a,.91,.61,.92,399909);for(let e=0;e<6;e++)n.light(i-.29+e*.055,1.49,a,.027,.31-.028*e,.926,o,1.25);n.light(i+.126,1.62,a,.369,.026,.926,o,2.1);for(let e=0;e<3;e++)n.light(i+.094,1.5-e*.077,a,.24+e*.057,.019,.926,o,1.22);n.light(i,1.86,a,1.05,.027,.91,o,1.56),n.light(i,1.18,a,1.08,.034,.921,o,2.31);for(let e of[-1,1])n.light(i+e*.545,1.44,a,.04,1.27,.974,o,1.25);n.light(i,.39,a,1.49,.079,.95,o);for(let e of[-1,1])n.box(i+e*.57,1.3,a,.13,2.21,.86,Ah,28);if(t.type===`metro`){n.box(i,2.2,a,.34,4.4,.22,Ah,28),n.box(i,4.01,a,1.95,.85,.5,jh),n.light(i,4.39,a,1.85,.037,.52,o),n.light(i,3.63,a,1.85,.037,.52,o);for(let e of[-1,1])n.light(i+e*.225,4,a,.07,.42,.52,o),n.light(i+e*.102,4,a,.066,.46,.52,o,2.5,0,0,e*-.52),n.light(i+e*.627,4,a,.41,.063,.52,o)}if(t.type===`relay`)for(let e=0;e<3;e++)n.cyl(i-.43+e*.43,2.56,a,.23,1.13,.23,Mh,28),n.cyl(i-.43+e*.43,2.96,a,.25,.2,.25,o,1,0,0,0,2);let s=X(e,new ko(.29),new K({wireframe:!0,color:new W(o).multiplyScalar(3)}),i,3,a);r.push([t,s])}n.bake(e,t.mat);let i=y.map(n=>{let r=new Z;r.box(0,0,0,.44,.27,.21,Ih,28),r.light(0,.08,0,.46,.08,.22,n.color,2),r.light(.1,-.08,0,.09,.07,.23,Fh);let i=r.bake(e,t.mat);return i.position.set(n.x,1,n.z),Q(i,t.glow,0,0,0,2,2,n.color,.35),[n,i]});return e=>{for(let[t,n]of i)n.visible=!e.records.includes(t.id)&&j(t,e.p)<140,n.position.y=1+.11*Math.sin(e.t*2),n.rotation.y=e.t*1.1;for(let[t,n]of r)n.visible=j(t,e.p)<106&&!e.power.includes(t.id),n.position.y=(t.type===`metro`?4.93:t.type===`relay`?3.69:2.9)+.1*Math.sin(e.t*2.54),n.rotation.y=e.t*1.4}}function Jh(e,t){Em(e,t);let n=Km(e,t),r=zm(e,t),i=lh(e,t),a=kh(e,t),o=Wh(e,t),s=Gh(e,t),c=qh(e,t);return(e,t)=>{o(e.p,t),a(e,t),i(e,t),n(e),r(e,t),s(e),c(e)}}function Yh(e,t){let n=new Ho({uniforms:{sky:{value:t.sky},sunrise:{value:t.sunrise},morning:t.mat.uniforms.morning,fog:t.mat.uniforms.dusk},vertexShader:`varying vec3 dir;
   void main(){
    dir=position;
    vec4 p=projectionMatrix*vec4(mat3(viewMatrix)*position,1.);
    gl_Position=p.xyww;
   }`,fragmentShader:`uniform sampler2D sky,sunrise;uniform float morning;uniform vec3 fog;varying vec3 dir;
   void main(){
    vec3 d=normalize(dir);
    float u=atan(d.x,-d.z)*.15915494+.31;
    float v=asin(d.y)*.55+.178;
    vec3 c=texture2D(sky,vec2(u,clamp(v,.002,.996))).rgb;
    c=mix(c*.57,fog,.36);
    c=mix(c,vec3(.003,.009,.022),smoothstep(.36,1.,v));
    c=mix(fog,c,smoothstep(.066,.18,v));
    vec3 a=texture2D(sunrise,vec2(u,clamp(v-.097,.009,.999))).rgb;
    float bright=pow(max(0.,dot(d,normalize(vec3(.117,.118,-1.)))),12.);
    a=a*.94+vec3(.27,.09,.03)*bright;
    a=mix(fog,a,smoothstep(.09,.266,v));
    a=mix(a,vec3(.071,.164,.388),smoothstep(.716,1.08,v));
    c=mix(c,a,morning);
    gl_FragColor=vec4(c,1.);
    #include <colorspace_fragment>
   }`,side:1,depthWrite:!1}),r=X(e,new Mo(1800,48,32),n);r.frustumCulled=!1,r.renderOrder=99,e.background=new W(4216941),e.fog=new Mr(4284535,.0043);let i=new Ms(0x9dcef5,4740209,1.33),o=new Zs(0xd2e5ff,2.1);o.position.set(-50,68,-40),e.add(i,o);let c=new Js(0xff8155,29,15,1.76),l=new Js(5304831,25,18,1.74);e.add(c,l);let u={...zp.ReflectorShader,name:`Tidal surface`,vertexShader:`uniform mat4 textureMatrix;
   varying vec4 vUv;
   varying vec3 wp;
   void main(){
    vUv=textureMatrix*vec4(position,1.);
    wp=(modelMatrix*vec4(position,1.)).xyz;
    gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
   }`,fragmentShader:`uniform sampler2D tDiffuse,asphalt,nor;
   uniform float clock,wet,cheap,morning;
   uniform vec3 fog;
   uniform vec4 lamps;
   uniform vec4 vehicle;
   varying vec4 vUv;varying vec3 wp;
   float line(float x,float w){return 1.-smoothstep(w,w+max(.012,fwidth(x)),abs(x));}
   void main(){
    vec2 p=wp.xz;
    vec2 local=abs(mod(p+48.,96.)-48.);
    float d=length(wp-cameraPosition);
    vec3 eye=normalize(cameraPosition-wp);
    vec3 col=texture2D(asphalt,p*.198).rgb;
    vec3 v=texture2D(nor,p*.297).xyz*2.-1.;
    float r=texture2D(asphalt,p*.054).g;
    float puddle=smoothstep(.054,.17,r+col.g*.32);
    float shore=step(-86.,p.x)*step(p.x,-10.)*step(9.5,local.y);
    float edge=min(local.x,local.y);
    float sl=local.x<local.y?p.y:p.x;
    float farEdge=max(local.x,local.y);
    float side=smoothstep(6.7,6.77,edge);
    float rough=(.4+puddle*.73)*wet;
    vec2 dir=v.xy*(.76+min(1.,d*.065));
    vec2 ripple=texture2D(nor,vec2(p.x*.13,p.y*.25)+clock*vec2(.021,.036)).rg-.5;
    vec2 distortion=dir*vec2(.013,.036)*(1.22-puddle*.67);
    if(shore>.5)distortion=ripple*vec2(.09,.3)+vec2(.001,.014)*sin(p.x*1.7+p.y*3.+clock*1.4);
    vec2 uv=vUv.xy/max(.00001,vUv.w);
    vec3 refl;
    if(cheap>.5){
     refl=fog.rgb*.64+vec3(.03,.04,.053);
     float glint=pow(max(0.,sin(edge*3.5+dir.y*.76)),16.)*smoothstep(1.2,7.,edge);
     refl+=mix(vec3(.19,.052,.025),vec3(.017,.14,.18),step(.5,sin(floor(sl/8.)*23.)))*glint;
    }else{
     refl=texture2D(tDiffuse,clamp(uv+distortion,.001,.999)).rgb;
     refl+=texture2D(tDiffuse,clamp(uv+distortion*.64,.001,.999)).rgb*.5;
     refl+=texture2D(tDiffuse,clamp(uv+distortion*1.32,.001,.999)).rgb*.5;
     refl*=.5;
    }
    vec3 c=col*mix(vec3(.19,.29,.4),vec3(.53,.52,.59),morning)+vec3(.001,.003,.005);
    float block=1.-max(line(mod(p.x+1.,2.)-1.,.012),line(mod(p.y+1.,2.)-1.,.012));
    c=mix(c,(c*1.45+.014)*(.38+.62*block),side);
    float dash=step(5.,mod(sl,8.))*line(edge,.088);
    float zebra=line(farEdge-8.44,1.44)*line(mod(edge+.62,1.24)-.62,.36)*step(edge,6.);
    float stopLine=line(farEdge-10.24,.135)*line(edge-3.14,2.94)*step(0.,(local.x<local.y?1.:-1.)*(mod(p.x+48.,96.)-48.)*(mod(p.y+48.,96.)-48.));
    float solid=line(edge-6.21,.074)+line(edge-5.9,.048);
    float splitter=line(edge-3.83,.052)*step(6.,mod(sl,8.));
    float paint=smoothstep(.008,.079,col.g)*step(8.,farEdge);
    c+=vec3(.72,.36,.059)*solid*paint*.64;
    c+=vec3(.4,.48,.53)*(min(1.,dash+splitter+stopLine)*paint+zebra*.39);
    float sheen=.2+pow(1.-max(0.,eye.y),3.)*.54;
    c=mix(c,c*.62+refl*sheen*rough,(1.-.59*side));
    if(shore>.5)c=vec3(.002,.008,.015)+refl*(.26+ripple.y*.44)+vec3(.04,.09,.125)*max(.0,ripple.x);
    vec2 car=p-lamps.xy;
    vec2 rel=vec2(dot(car,vec2(lamps.w,lamps.z)),dot(car,vec2(lamps.z,-lamps.w)));
    float beam=smoothstep(vehicle.y-.44,vehicle.y+.31,rel.y)*(1.-smoothstep(2.,16.,rel.y))*(1.-smoothstep(.1,1.42+rel.y*.21,abs(abs(rel.x)-vehicle.z)));
    float rear=smoothstep(vehicle.y-.26,vehicle.y+.11,-rel.y)*(1.-smoothstep(vehicle.y,vehicle.y+2.56,-rel.y))*(1.-smoothstep(.1,1.49,abs(rel.x)));
    c+=(vec3(.21,.34,.45)*beam+(vehicle.w<0.?vec3(.25,.4,.56):vec3(.78,.029,.003)*vehicle.w)*rear)*(.62+v.x);
    c*=.34+.66*smoothstep(.66,1.13,max(abs(rel.x)/vehicle.x,abs(rel.y)/vehicle.y));
    float foggy=1.-exp(-d*.0037*(1.-.32*smoothstep(32.,224.,cameraPosition.y)));
    c=mix(c,fog,foggy*foggy);
    gl_FragColor=vec4(c,1.);
    #include <colorspace_fragment>
   }`},d=new zp(new Ao(1168,976),{textureWidth:768,textureHeight:448,multisample:0,shader:u,clipBias:1e-4}),f=d.material.uniforms;Object.assign(f,{clock:t.mat.uniforms.clock,morning:t.mat.uniforms.morning,asphalt:{value:t.road},nor:{value:t.norm},wet:{value:1},cheap:{value:0},fog:t.mat.uniforms.dusk,lamps:{value:new Kn},vehicle:{value:new Kn}}),t.groundCheap=f.cheap,d.rotation.x=-J/2,d.renderOrder=4,e.add(d);let p=d.onBeforeRender;d.onBeforeRender=(...e)=>{f.cheap.value||p.apply(d,e)};let m=new Float32Array(5880),h=s(354),g=new Ei;for(let e=0;e<980;e++){let t=h()*44-22,n=h()*24,r=h()*44-22;m.set([t,n,r,t+.036,n-.18-h()*.48,r+.016],e*6)}g.setAttribute(`position`,new fi(m,3));let _=new oo(g,new Ho({uniforms:{clock:f.clock},vertexShader:`uniform float clock;
   varying float a;
   void main(){
    vec3 p=position;
    p.x+=sin(p.z*.23+clock)*.5;
    p.y=mod(p.y-16.*clock,24.)-.1;
    a=smoothstep(0.,.9,p.y)*smoothstep(0.,1.,24.-p.y)*(.9-min(.86,length(p.xz)*.034));
    gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);
   }`,fragmentShader:`varying float a;
   void main(){
    gl_FragColor=vec4(.33,.54,.71,a*.23);
    #include <colorspace_fragment>
   }`,transparent:!0,depthWrite:!1,blending:2}));_.frustumCulled=!1,e.add(_);let v=Array.from({length:18},(n,r)=>Q(e,t.murk,0,0,0,3,3,r%2?7851225:0xfdb393,.13)),y=new W(4548217),b=new W(0xb88791),x=new W(0xd2e5ff),S=new W(0xffb178);return(n,r)=>{let{p:s,car:u,t:d}=n,p=r.quality===`eco`,m=n.sky.garden.light;f.morning.value=m,t.mat.uniforms.dusk.value.copy(y).lerp(b,m),e.fog.color.copy(t.mat.uniforms.dusk.value),e.background.copy(e.fog.color),i.intensity=1.33+m*.67,o.color.copy(x).lerp(S,m),o.position.set(-50+m*63,68-36*m,-40-46*m),o.intensity=2.1+m*1.81,f.clock.value=d,t.mat.uniforms.phases.value.set(ne(d,!1),ne(d,!0),+(n.active?.type===`race`)),f.cheap.value=p||s.y>36?1:0,f.wet.value=(r.rain?.98:.57)*(1-.183*m);let h=n.garage.spec;f.vehicle.value.set(h.radius,h.axle+h.radius,h.side,u.speed<-.2?-1:u.brake?1.36:.68),f.lamps.value.set(u.x,u.z,Math.sin(u.yaw),Math.cos(u.yaw)),c.position.set(u.x+4,4.9,u.z+2),l.position.set(u.x-4,3.6,u.z-4),_.position.set(s.x,0,s.z),_.visible=r.rain&&!p&&!n.sky.active&&m<.68;for(let e=0;e<v.length;e++){let t=v[e],n=a(d*.28+e*.327,1),r=Math.round(s.x/96)*96+(e%2?-1:1)*6.7,i=Math.round(s.z/96)*96+15*(Math.floor(e/3)-2)+4;t.position.set(r+n*.68,n*3.6,i+n*.64),t.scale.setScalar(1.34+n*3.5),t.material.opacity=.16*Math.sin(n*J),t.visible=!p&&s.y<14&&Math.hypot(r-s.x,i-s.z)<46}}}function Xh(e){let t=()=>new Jn(1,1,{type:Ae,depthBuffer:!1}),n=t(),r=t(),i=t();n.depthBuffer=!0;let a=new Nr,o=new Ys(-1,1,1,-1,0,1),s={source:{value:null},bloom:{value:null},delta:{value:new B},time:{value:0},amount:{value:0},rush:{value:0}},c=e=>new Ho({uniforms:s,depthTest:!1,depthWrite:!1,vertexShader:`varying vec2 st;void main(){st=uv;gl_Position=vec4(position.xy,0.,1.);}`,fragmentShader:`varying vec2 st;uniform sampler2D source,bloom;uniform vec2 delta;uniform float time,amount,rush;
  `+e}),l=c(`vec3 tap(float i){
   vec3 c=texture2D(source,st+delta*i).rgb;
   if(delta.x>0.)c*=smoothstep(.24,1.2,max(c.r,max(c.g,c.b)));
   return min(c,vec3(5.));
  }
  void main(){
    vec3 c=tap(0.)*.196+(tap(1.4)+tap(-1.4))*.253+(tap(3.4)+tap(-3.4))*.105+(tap(5.6)+tap(-5.6))*.044;
    gl_FragColor=vec4(c,1.);
  }`),u=c(`void main(){
   vec2 pp=st-.5;
   vec3 c=texture2D(source,st).rgb;
   if(rush>.003){
     vec2 ray=pp*vec2(1.,.68);
     float f=smoothstep(.21,.66,length(ray));
     vec2 q=pp*(.008* rush*f);
     vec3 trail=texture2D(source,st-q).rgb+texture2D(source,st-q*2.1).rgb+texture2D(source,st-q*3.8).rgb+texture2D(source,st-q*5.9).rgb;
     c=mix(c,.25*trail,.69*f);
     c+=vec3(.01,.13,.21)*f*f*rush;
     // Keep radial highlights outside the driving line.
     float angle=atan(pp.y,pp.x)*64.;
     float lane=floor(angle);
     float line=1.-smoothstep(.022,.25,abs(fract(angle)-.5));
     float seed=fract(sin(lane*13.144)*1938.43);
     float trailMask=smoothstep(.28,.69,length(pp))*pow(max(0.,sin(12.*length(pp)-time*11.+95.*seed)),3.);
     c+=vec3(.28,.58,.92)*(line*trailMask*rush*rush*step(.43,seed)*.46);

   }
   vec3 b=texture2D(bloom,st).rgb*.64;
   c=c+vec3(.93,1.,1.06)*b;
   c*=1.16-.68*dot(pp,pp);
   c=c*(1.+.18*c)/(.99+.67*c);
   float scan=amount*(.5+.5*sin(st.y*840.));
   c=mix(c,c*vec3(.42,1.54,1.51)+vec3(.001,.038,.044),scan*.56);
   c+=vec3(.0016,.002,.002)*(fract(sin(dot(gl_FragCoord.xy+floor(time*20.),vec2(12.9898,78.233)))*43758.5453)-.5);
   gl_FragColor=vec4(c,1.);
   #include <colorspace_fragment>
  }`),d=X(a,new Ao(2,2),l);return(t,c,f,p)=>{if(e.info.reset(),p){e.setRenderTarget(null),e.render(t,c);return}let{width:m,height:h}=e.domElement;(n.width!==m||n.height!==h)&&(n.setSize(m,h),r.setSize(Math.ceil(m/3),Math.ceil(h/3)),i.setSize(r.width,r.height)),e.setRenderTarget(n),e.render(t,c),s.time.value=f.t,s.amount.value=M(f.scan,0,1),s.rush.value=f.rush??0,d.material=l,s.source.value=n.texture,s.bloom.value=null,s.delta.value.set(1/r.width,0),e.setRenderTarget(r),e.render(a,o),s.source.value=r.texture,s.delta.value.set(0,1/r.height),e.setRenderTarget(i),e.render(a,o),d.material=u,s.source.value=n.texture,s.bloom.value=i.texture,e.setRenderTarget(null),e.render(a,o)}}async function Zh(e,t){let n=new kd({canvas:e,powerPreference:`high-performance`,antialias:!1,alpha:!1});n.info.autoReset=!1;let i=new Ws(65,1,.065,3200),a=new Nr,o=await Md();t?.(.46);let s=Yh(a,o),c=Jh(a,o),l=yp(a,o),u=_m(a,o),d=nm(a,o),f=Rp(a,o),p=Xh(n),m,h,g=new V,_=X(a,new No(7,.17,8,80),new K({color:new W(0xff548f).multiplyScalar(2.75)}));_.visible=!1;let v=new Va(new To(.29,.67,3),new K({color:0x9affef,transparent:!0,opacity:.79,depthWrite:!1}),16);v.frustumCulled=!1,a.add(v);let y=new Cr;function x(e){v.visible=!0;let t=e.target,n=e.drive&&t&&b(e.p,t);if(v.count=0,!t||!e.drive||e.active?.type===`race`)return;let r=0,i=5;for(let e=1;e<n.length&&v.count<16;e++){let t=n[e-1],a=n[e],o=Math.hypot(t.x-a.x,t.z-a.z);for(;i<r+o&&v.count<16;){let e=(i-r)/o;y.position.set(t.x+(a.x-t.x)*e,.095,t.z+(a.z-t.z)*e),y.rotation.set(J/2,Math.atan2(a.x-t.x,a.z-t.z),0,`YXZ`),y.scale.set(.63,1,.19),y.updateMatrix(),v.setMatrixAt(v.count++,y.matrix),i+=5}r+=o}v.instanceMatrix.needsUpdate=!0}let S=``,C=1,w=1;function T(e){let t=innerWidth+`/`+innerHeight+`/`+e.quality+`/`+C;if(t===S)return;S=t;let r=innerWidth,a=innerHeight,o=e.quality===`ultra`?2360:e.quality===`eco`?1e3:1580;w=Math.min(devicePixelRatio,o/Math.max(r,a),e.quality===`ultra`?2:1.4),n.setPixelRatio(w*(e.quality===`auto`?C:1)),n.setSize(r,a,!1),i.aspect=r/a,i.updateProjectionMatrix()}function D(e,t){let{p:n,car:a}=e,o=65;if(e.sky.airborne){let r=n.yaw+e.orbit,a=M((n.y-e.sky.deck.level)/84,0,1),s=.39+.28*a-e.tilt,c=11.4+e.sky.speed*.037+a*1.2;i.position.set(n.x-Math.sin(r)*Math.cos(s)*c,n.y+1.41+Math.sin(s)*c,n.z+Math.cos(r)*Math.cos(s)*c),i.rotation.set(-s+.13,-r,t.motion?-e.sky.bank*.042:0,`YXZ`),o=62+Math.abs(e.sky.speed)*.14}else if(e.drive&&e.garage.camera===2){let r=e.garage.spec,s=n.yaw+M(e.orbit,-1.16,1.16);i.position.set(n.x,r.eye,n.z),i.rotation.set(-.056+e.tilt,-s,t.motion&&a.model===1?-a.turn*M(a.speed/116,-.13,.13):0,`YXZ`),o=74+Math.min(8,Math.abs(a.speed)*.17)}else if(e.drive){let s=e.garage.camera===1,c=a.model===2,l=n.yaw+e.orbit,u=(s?.311:.212)-e.tilt,d=-Math.sin(l)*Math.cos(u),f=Math.cos(l)*Math.cos(u),p=e.garage.spec.view*(s?1.55:1)+Math.min(1.3,Math.abs(a.speed)*.047);for(let e=.38;e<=p;e+=.25)if(r(n.x+d*e,n.z+f*e,.27,.98+e*Math.sin(u),.32)){p=e-.24;break}i.position.set(n.x+d*p,Math.max(1.35,(c?2.03:1.24)+Math.sin(u)*p),n.z+f*p),i.rotation.set(-u+.116,-l,t.motion?-a.turn*.027:0,`YXZ`),o=62+Math.min(14,Math.abs(a.speed)*.34)}else{let r=M(Math.hypot(n.vx,n.vz)/6,0,1)*+!!t.motion;i.position.set(n.x,n.y+1.69+r*Math.sin(e.bob*2)*.028,n.z),i.rotation.set(n.pitch,-n.yaw,Math.sin(e.bob)*r*.006,`YXZ`)}if(t.motion&&e.drive&&e.garage.camera!==2&&e.lookTime<=0){let t=e.active?.type===`airpost`?e.active:null,n=e.airpost.completed,r=t?.index===2?M((53-j(e.p,t.line.gates[2]))/40,0,1):n?M(1-(e.t-n.t)/2.9,0,1):0;i.rotation.x+=.091*r*r*(3-2*r)}e.impact&&t.motion&&(i.position.y+=e.impact*Math.sin(e.t*69)*.32),Math.abs(i.fov-o)>.1&&(i.fov=o,i.updateProjectionMatrix())}function O(e,t=3){return g.set(e.x,t,e.z).project(i),g.z>1||g.z<-1?null:[(g.x*.5+.5)*innerWidth,(.5-g.y*.5)*innerHeight]}function k(e,t,r,m,g){let y=t.quality===`eco`;T(t),h||=yf(a,o,i,n);let b=h.draw(r,m,t,g),x=Object.create(e);x.p={...e.p,...b},x.drive=!1,x.scan=0,x.rush=m===`drive`&&t.motion?M((r.me.v-29)/51,0,1)*(.32+.68*r.me.punch):0,r.track===1&&(x.sky=Object.create(e.sky),x.sky.garden=Object.create(e.sky.garden),x.sky.garden.light=.82),x.t=e.t+r.age+(m===`grid`?g:0),_.visible=v.visible=!1,s(x,t),c(x,y),f.draw(x),l(x,y,t),u(x,y),d(x,y),p(a,i,x,y)}function A(e,t){h?.hide();let r=t.quality===`eco`;if(T(t),D(e,t),e.active?.type===`race`){let t=e.active.index,n=pe[t],r=t?pe[t-1]:{x:0,z:-35};_.visible=!0,_.position.set(n.x,.045,n.z),_.rotation.y=Math.atan2(n.x-r.x,n.z-r.z)}else _.visible=!1;x(e),s(e,t),c(e,r),f.draw(e),l(e,r,t),u(e,r),d(e,r),f.mirror(n,e,r),p(a,i,e,r)}let N=``;function ee(e,t,n){let r=[innerWidth,innerHeight,e.t,t.index,t.fov,t.pitch,t.turn,n.quality,C].join(`/`);if(N===r&&te===t)return;N=r,te=t,T(n);let o=E(t,e.t);i.position.set(o.x,o.y,o.z),i.fov=t.fov,i.lookAt(o.target.x,o.target.y,o.target.z),i.updateProjectionMatrix();let m=Object.create(e);m.p={...e.p,x:o.x,y:o.y,z:o.z},m.drive=!1,m.scan=0;let h=n.quality===`eco`;_.visible=v.visible=!1,s(m,n),c(m,h),f.draw(m),l(m,h,n),u(m,h),d(m,h),p(a,i,m,h)}let te;function ne(e){return C=M(e,.67,1)}return t?.(.81),{render:A,competition:k,lens(e,t,n,r=!1){r&&(te=null),ee(e,t,n)},garage(e,t,n){T(n),m||=Bp(o,f),m(e,t,n,p)},project:O,adapt:ne,r:n,scene:a,cam:i,get scale(){return C}}}export{gc as $,Se as A,Go as B,Et as C,oo as D,so as E,Dn as F,ye as G,_e as H,H as I,Ys as J,ps as K,U as L,ws as M,Qs as N,xe as O,Ii as P,co as Q,ha as R,Tt as S,Ja as T,ve as U,Wo as V,be as W,Js as X,Ws as Y,mo as Z,Na as _,Oa as a,Ma as at,Ai as b,Ei as c,Ks as ct,Fn as d,B as dt,On as et,To as f,V as ft,ec as g,wr as h,vs as i,Ho as it,Ft as j,Ce as k,ge as l,Gn as lt,Ds as m,X as n,he as nt,Jr as o,Da as ot,Zs as p,_s as pt,Cr as q,Q as r,Zh as renderer,Pt as rt,fi as s,vi as st,Y as t,hs as tt,W as u,As as ut,Va as v,no as w,es as x,Di as y,K as z};