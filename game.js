(()=>{var _f=0,wl=1,If=2;var er=1,vf=2,Jr=3,fn=0,si=1,ti=2,Wi=0,jn=1,_i=2,Pl=3,Ll=4,Ef=5;var Rn=100,yf=101,Rf=102,Uf=103,$f=104,Af=200,kf=201,Xf=202,Ff=203,na=204,ra=205,Hf=206,wf=207,Pf=208,Lf=209,Cf=210,Nf=211,Of=212,Vf=213,Gf=214,sa=0,oa=1,aa=2,zn=3,ca=4,la=5,ua=6,fa=7,Va=0,qf=1,Kf=2,Li=0,Cl=1,Nl=2,Ol=3,to=4,Vl=5,Gl=6,ql=7;var Kl=300,Fn=301,tr=302,Zr=303,Ga=304,io=306,gi=1e3,Bi=1001,ha=1002,Qt=1003,Bf=1004;var no=1005;var Xt=1006,qa=1007;var Ii=1008;var ii=1009,Bl=1010,Ql=1011,Wr=1012,Ka=1013,Ci=1014,vi=1015,Ei=1016,Ba=1017,Qa=1018,es=1020,Dl=35902,Yl=35899,jl=1021,zl=1022,yi=1023,Di=1026,Hn=1027,ts=1028,Da=1029,wn=1030,Ya=1031;var ja=1033,ro=33776,so=33777,oo=33778,ao=33779,za=35840,Ja=35841,Za=35842,Wa=35843,ec=36196,tc=37492,ic=37496,nc=37488,rc=37489,co=37490,sc=37491,oc=37808,ac=37809,cc=37810,lc=37811,uc=37812,fc=37813,hc=37814,dc=37815,pc=37816,mc=37817,bc=37818,xc=37819,Sc=37820,Tc=37821,gc=36492,Mc=36494,_c=36495,Ic=36283,vc=36284,lo=36285,Ec=36286;var $s=2300,da=2301,ta=2302,Il=2303,vl=2400,El=2401,yl=2402;var Qf=3200;var uo=0,Df=1,mn="",wt="srgb",As="srgb-linear",ks="linear",ut="srgb";var Qn=7680;var Rl=519,Yf=512,jf=513,zf=514,yc=515,Jf=516,Zf=517,Rc=518,Wf=519,pa=35044,fo=35048;var Jl="300 es",Fi=2e3,wr=2001;function Pd(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function Ld(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Pr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function eh(){let i=Pr("canvas");return i.style.display="block",i}var Gu={},Lr=null;function Xs(...i){let e="THREE."+i.shift();Lr?Lr("log",e,...i):console.log(e,...i)}function th(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function qe(...i){i=th(i);let e="THREE."+i.shift();if(Lr)Lr("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function Ke(...i){i=th(i);let e="THREE."+i.shift();if(Lr)Lr("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function Yn(...i){let e=i.join(" ");e in Gu||(Gu[e]=!0,qe(...i))}function ih(i,e,t){return new Promise(function(n,r){function s(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:r();break;case i.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:n()}}setTimeout(s,t)})}var nh={[sa]:oa,[aa]:ua,[ca]:fa,[zn]:la,[oa]:sa,[ua]:aa,[fa]:ca,[la]:zn},Yi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let s=r.indexOf(t);s!==-1&&r.splice(s,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let r=n.slice(0);for(let s=0,o=r.length;s<o;s++)r[s].call(this,e);e.target=null}}},Jt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],qu=1234567,Es=Math.PI/180,Cr=180/Math.PI;function Qi(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Jt[i&255]+Jt[i>>8&255]+Jt[i>>16&255]+Jt[i>>24&255]+"-"+Jt[e&255]+Jt[e>>8&255]+"-"+Jt[e>>16&15|64]+Jt[e>>24&255]+"-"+Jt[t&63|128]+Jt[t>>8&255]+"-"+Jt[t>>16&255]+Jt[t>>24&255]+Jt[n&255]+Jt[n>>8&255]+Jt[n>>16&255]+Jt[n>>24&255]).toLowerCase()}function it(i,e,t){return Math.max(e,Math.min(t,i))}function Zl(i,e){return(i%e+e)%e}function Cd(i,e,t,n,r){return n+(i-e)*(r-n)/(t-e)}function Nd(i,e,t){return i!==e?(t-i)/(e-i):0}function ys(i,e,t){return(1-t)*i+t*e}function Od(i,e,t,n){return ys(i,e,1-Math.exp(-t*n))}function Vd(i,e=1){return e-Math.abs(Zl(i,e*2)-e)}function Gd(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function qd(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function Kd(i,e){return i+Math.floor(Math.random()*(e-i+1))}function Bd(i,e){return i+Math.random()*(e-i)}function Qd(i){return i*(.5-Math.random())}function Dd(i){i!==void 0&&(qu=i);let e=qu+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Yd(i){return i*Es}function jd(i){return i*Cr}function zd(i){return(i&i-1)===0&&i!==0}function Jd(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Zd(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Wd(i,e,t,n,r){let s=Math.cos,o=Math.sin,a=s(t/2),l=o(t/2),c=s((e+n)/2),u=o((e+n)/2),h=s((e-n)/2),f=o((e-n)/2),d=s((n-e)/2),b=o((n-e)/2);switch(r){case"XYX":i.set(a*u,l*h,l*f,a*c);break;case"YZY":i.set(l*f,a*u,l*h,a*c);break;case"ZXZ":i.set(l*h,l*f,a*u,a*c);break;case"XZX":i.set(a*u,l*b,l*d,a*c);break;case"YXY":i.set(l*d,a*u,l*b,a*c);break;case"ZYZ":i.set(l*b,l*d,a*u,a*c);break;default:qe("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+r)}}function Xi(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("THREE.MathUtils: Invalid component type.")}}function pt(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("THREE.MathUtils: Invalid component type.")}}var jt={DEG2RAD:Es,RAD2DEG:Cr,generateUUID:Qi,clamp:it,euclideanModulo:Zl,mapLinear:Cd,inverseLerp:Nd,lerp:ys,damp:Od,pingpong:Vd,smoothstep:Gd,smootherstep:qd,randInt:Kd,randFloat:Bd,randFloatSpread:Qd,seededRandom:Dd,degToRad:Yd,radToDeg:jd,isPowerOfTwo:zd,ceilPowerOfTwo:Jd,floorPowerOfTwo:Zd,setQuaternionFromProperEuler:Wd,normalize:pt,denormalize:Xi},Se=class i{static{i.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=it(this.x,e.x,t.x),this.y=it(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=it(this.x,e,t),this.y=it(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(it(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(it(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),s=this.x-e.x,o=this.y-e.y;return this.x=s*n-o*r+e.x,this.y=s*r+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Mi=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,s,o,a){let l=n[r+0],c=n[r+1],u=n[r+2],h=n[r+3],f=s[o+0],d=s[o+1],b=s[o+2],g=s[o+3];if(h!==g||l!==f||c!==d||u!==b){let m=l*f+c*d+u*b+h*g;m<0&&(f=-f,d=-d,b=-b,g=-g,m=-m);let p=1-a;if(m<.9995){let _=Math.acos(m),I=Math.sin(_);p=Math.sin(p*_)/I,a=Math.sin(a*_)/I,l=l*p+f*a,c=c*p+d*a,u=u*p+b*a,h=h*p+g*a}else{l=l*p+f*a,c=c*p+d*a,u=u*p+b*a,h=h*p+g*a;let _=1/Math.sqrt(l*l+c*c+u*u+h*h);l*=_,c*=_,u*=_,h*=_}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=h}static multiplyQuaternionsFlat(e,t,n,r,s,o){let a=n[r],l=n[r+1],c=n[r+2],u=n[r+3],h=s[o],f=s[o+1],d=s[o+2],b=s[o+3];return e[t]=a*b+u*h+l*d-c*f,e[t+1]=l*b+u*f+c*h-a*d,e[t+2]=c*b+u*d+a*f-l*h,e[t+3]=u*b-a*h-l*f-c*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,s=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(n/2),u=a(r/2),h=a(s/2),f=l(n/2),d=l(r/2),b=l(s/2);switch(o){case"XYZ":this._x=f*u*h+c*d*b,this._y=c*d*h-f*u*b,this._z=c*u*b+f*d*h,this._w=c*u*h-f*d*b;break;case"YXZ":this._x=f*u*h+c*d*b,this._y=c*d*h-f*u*b,this._z=c*u*b-f*d*h,this._w=c*u*h+f*d*b;break;case"ZXY":this._x=f*u*h-c*d*b,this._y=c*d*h+f*u*b,this._z=c*u*b+f*d*h,this._w=c*u*h-f*d*b;break;case"ZYX":this._x=f*u*h-c*d*b,this._y=c*d*h+f*u*b,this._z=c*u*b-f*d*h,this._w=c*u*h+f*d*b;break;case"YZX":this._x=f*u*h+c*d*b,this._y=c*d*h+f*u*b,this._z=c*u*b-f*d*h,this._w=c*u*h-f*d*b;break;case"XZY":this._x=f*u*h-c*d*b,this._y=c*d*h-f*u*b,this._z=c*u*b+f*d*h,this._w=c*u*h+f*d*b;break;default:qe("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],s=t[8],o=t[1],a=t[5],l=t[9],c=t[2],u=t[6],h=t[10],f=n+a+h;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(u-l)*d,this._y=(s-c)*d,this._z=(o-r)*d}else if(n>a&&n>h){let d=2*Math.sqrt(1+n-a-h);this._w=(u-l)/d,this._x=.25*d,this._y=(r+o)/d,this._z=(s+c)/d}else if(a>h){let d=2*Math.sqrt(1+a-n-h);this._w=(s-c)/d,this._x=(r+o)/d,this._y=.25*d,this._z=(l+u)/d}else{let d=2*Math.sqrt(1+h-n-a);this._w=(o-r)/d,this._x=(s+c)/d,this._y=(l+u)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(it(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,s=e._z,o=e._w,a=t._x,l=t._y,c=t._z,u=t._w;return this._x=n*u+o*a+r*c-s*l,this._y=r*u+o*l+s*a-n*c,this._z=s*u+o*c+n*l-r*a,this._w=o*u-n*a-r*l-s*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,r=e._y,s=e._z,o=e._w,a=this.dot(e);a<0&&(n=-n,r=-r,s=-s,o=-o,a=-a);let l=1-t;if(a<.9995){let c=Math.acos(a),u=Math.sin(c);l=Math.sin(l*c)/u,t=Math.sin(t*c)/u,this._x=this._x*l+n*t,this._y=this._y*l+r*t,this._z=this._z*l+s*t,this._w=this._w*l+o*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+r*t,this._z=this._z*l+s*t,this._w=this._w*l+o*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},H=class i{static{i.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Ku.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Ku.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6]*r,this.y=s[1]*t+s[4]*n+s[7]*r,this.z=s[2]*t+s[5]*n+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,s=e.elements,o=1/(s[3]*t+s[7]*n+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*n+s[8]*r+s[12])*o,this.y=(s[1]*t+s[5]*n+s[9]*r+s[13])*o,this.z=(s[2]*t+s[6]*n+s[10]*r+s[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,s=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*r-a*n),u=2*(a*t-s*r),h=2*(s*n-o*t);return this.x=t+l*c+o*h-a*u,this.y=n+l*u+a*c-s*h,this.z=r+l*h+s*u-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*n+s[8]*r,this.y=s[1]*t+s[5]*n+s[9]*r,this.z=s[2]*t+s[6]*n+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=it(this.x,e.x,t.x),this.y=it(this.y,e.y,t.y),this.z=it(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=it(this.x,e,t),this.y=it(this.y,e,t),this.z=it(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(it(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,s=e.z,o=t.x,a=t.y,l=t.z;return this.x=r*l-s*a,this.y=s*o-n*l,this.z=n*a-r*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Jc.copy(this).projectOnVector(e),this.sub(Jc)}reflect(e){return this.sub(Jc.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(it(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Jc=new H,Ku=new Mi,Ye=class i{static{i.prototype.isMatrix3=!0}constructor(e,t,n,r,s,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,s,o,a,l,c)}set(e,t,n,r,s,o,a,l,c){let u=this.elements;return u[0]=e,u[1]=r,u[2]=a,u[3]=t,u[4]=s,u[5]=l,u[6]=n,u[7]=o,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,s=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],u=n[4],h=n[7],f=n[2],d=n[5],b=n[8],g=r[0],m=r[3],p=r[6],_=r[1],I=r[4],S=r[7],v=r[2],E=r[5],$=r[8];return s[0]=o*g+a*_+l*v,s[3]=o*m+a*I+l*E,s[6]=o*p+a*S+l*$,s[1]=c*g+u*_+h*v,s[4]=c*m+u*I+h*E,s[7]=c*p+u*S+h*$,s[2]=f*g+d*_+b*v,s[5]=f*m+d*I+b*E,s[8]=f*p+d*S+b*$,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8];return t*o*u-t*a*c-n*s*u+n*a*l+r*s*c-r*o*l}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],h=u*o-a*c,f=a*l-u*s,d=c*s-o*l,b=t*h+n*f+r*d;if(b===0)return this.set(0,0,0,0,0,0,0,0,0);let g=1/b;return e[0]=h*g,e[1]=(r*c-u*n)*g,e[2]=(a*n-r*o)*g,e[3]=f*g,e[4]=(u*t-r*l)*g,e[5]=(r*s-a*t)*g,e[6]=d*g,e[7]=(n*l-c*t)*g,e[8]=(o*t-n*s)*g,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,s,o,a){let l=Math.cos(s),c=Math.sin(s);return this.set(n*l,n*c,-n*(l*o+c*a)+o+e,-r*c,r*l,-r*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return Yn("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Zc.makeScale(e,t)),this}rotate(e){return Yn("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Zc.makeRotation(-e)),this}translate(e,t){return Yn("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Zc.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let r=0;r<9;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Zc=new Ye,Bu=new Ye().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Qu=new Ye().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function ep(){let i={enabled:!0,workingColorSpace:As,spaces:{},convert:function(r,s,o){return this.enabled===!1||s===o||!s||!o||(this.spaces[s].transfer===ut&&(r.r=un(r.r),r.g=un(r.g),r.b=un(r.b)),this.spaces[s].primaries!==this.spaces[o].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===ut&&(r.r=Hr(r.r),r.g=Hr(r.g),r.b=Hr(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===mn?ks:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,o){return r.copy(this.spaces[s].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(r,s){return Yn("ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(r,s)},toWorkingColorSpace:function(r,s){return Yn("ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(r,s)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[As]:{primaries:e,whitePoint:n,transfer:ks,toXYZ:Bu,fromXYZ:Qu,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:wt},outputColorSpaceConfig:{drawingBufferColorSpace:wt}},[wt]:{primaries:e,whitePoint:n,transfer:ut,toXYZ:Bu,fromXYZ:Qu,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:wt}}}),i}var nt=ep();function un(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Hr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var br,ma=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{br===void 0&&(br=Pr("canvas")),br.width=e.width,br.height=e.height;let r=br.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),n=br}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Pr("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),s=r.data;for(let o=0;o<s.length;o++)s[o]=un(s[o]/255)*255;return n.putImageData(r,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(un(t[n]/255)*255):t[n]=un(t[n]);return{data:t,width:e.width,height:e.height}}else return qe("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},tp=0,Nr=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:tp++}),this.uuid=Qi(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let o=0,a=r.length;o<a;o++)r[o].isDataTexture?s.push(Wc(r[o].image)):s.push(Wc(r[o]))}else s=Wc(r);n.url=s}return t||(e.images[this.uuid]=n),n}};function Wc(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?ma.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(qe("Texture: Unable to serialize Texture."),{})}var ip=0,el=new H,Wt=class i extends Yi{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=Bi,r=Bi,s=Xt,o=Ii,a=yi,l=ii,c=i.DEFAULT_ANISOTROPY,u=mn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:ip++}),this.uuid=Qi(),this.name="",this.source=new Nr(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=r,this.magFilter=s,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Se(0,0),this.repeat=new Se(1,1),this.center=new Se(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ye,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.normalized=!1}get width(){return this.source.getSize(el).x}get height(){return this.source.getSize(el).y}get depth(){return this.source.getSize(el).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){qe(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){qe(`Texture.setValues(): property '${t}' does not exist.`);continue}r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Kl)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case gi:e.x=e.x-Math.floor(e.x);break;case Bi:e.x=e.x<0?0:1;break;case ha:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case gi:e.y=e.y-Math.floor(e.y);break;case Bi:e.y=e.y<0?0:1;break;case ha:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Wt.DEFAULT_IMAGE=null;Wt.DEFAULT_MAPPING=Kl;Wt.DEFAULT_ANISOTROPY=1;var yt=class i{static{i.prototype.isVector4=!0}constructor(e=0,t=0,n=0,r=1){this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,s=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*r+o[12]*s,this.y=o[1]*t+o[5]*n+o[9]*r+o[13]*s,this.z=o[2]*t+o[6]*n+o[10]*r+o[14]*s,this.w=o[3]*t+o[7]*n+o[11]*r+o[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,r,s,l=e.elements,c=l[0],u=l[4],h=l[8],f=l[1],d=l[5],b=l[9],g=l[2],m=l[6],p=l[10];if(Math.abs(u-f)<.01&&Math.abs(h-g)<.01&&Math.abs(b-m)<.01){if(Math.abs(u+f)<.1&&Math.abs(h+g)<.1&&Math.abs(b+m)<.1&&Math.abs(c+d+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let I=(c+1)/2,S=(d+1)/2,v=(p+1)/2,E=(u+f)/4,$=(h+g)/4,x=(b+m)/4;return I>S&&I>v?I<.01?(n=0,r=.707106781,s=.707106781):(n=Math.sqrt(I),r=E/n,s=$/n):S>v?S<.01?(n=.707106781,r=0,s=.707106781):(r=Math.sqrt(S),n=E/r,s=x/r):v<.01?(n=.707106781,r=.707106781,s=0):(s=Math.sqrt(v),n=$/s,r=x/s),this.set(n,r,s,t),this}let _=Math.sqrt((m-b)*(m-b)+(h-g)*(h-g)+(f-u)*(f-u));return Math.abs(_)<.001&&(_=1),this.x=(m-b)/_,this.y=(h-g)/_,this.z=(f-u)/_,this.w=Math.acos((c+d+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=it(this.x,e.x,t.x),this.y=it(this.y,e.y,t.y),this.z=it(this.z,e.z,t.z),this.w=it(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=it(this.x,e,t),this.y=it(this.y,e,t),this.z=it(this.z,e,t),this.w=it(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(it(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},ba=class extends Yi{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Xt,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new yt(0,0,e,t),this.scissorTest=!1,this.viewport=new yt(0,0,e,t),this.textures=[];let r={width:e,height:t,depth:n.depth},s=new Wt(r),o=n.count;for(let a=0;a<o;a++)this.textures[a]=s.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:Xt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=n,this.textures[r].isData3DTexture!==!0&&(this.textures[r].isArrayTexture=this.textures[r].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let r=Object.assign({},e.textures[t].image);this.textures[t].source=new Nr(r)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},ei=class extends ba{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Fs=class extends Wt{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=Qt,this.minFilter=Qt,this.wrapR=Bi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var xa=class extends Wt{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=Qt,this.minFilter=Qt,this.wrapR=Bi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var rt=class i{static{i.prototype.isMatrix4=!0}constructor(e,t,n,r,s,o,a,l,c,u,h,f,d,b,g,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,s,o,a,l,c,u,h,f,d,b,g,m)}set(e,t,n,r,s,o,a,l,c,u,h,f,d,b,g,m){let p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=r,p[1]=s,p[5]=o,p[9]=a,p[13]=l,p[2]=c,p[6]=u,p[10]=h,p[14]=f,p[3]=d,p[7]=b,p[11]=g,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,r=1/xr.setFromMatrixColumn(e,0).length(),s=1/xr.setFromMatrixColumn(e,1).length(),o=1/xr.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*s,t[5]=n[5]*s,t[6]=n[6]*s,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,s=e.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(r),c=Math.sin(r),u=Math.cos(s),h=Math.sin(s);if(e.order==="XYZ"){let f=o*u,d=o*h,b=a*u,g=a*h;t[0]=l*u,t[4]=-l*h,t[8]=c,t[1]=d+b*c,t[5]=f-g*c,t[9]=-a*l,t[2]=g-f*c,t[6]=b+d*c,t[10]=o*l}else if(e.order==="YXZ"){let f=l*u,d=l*h,b=c*u,g=c*h;t[0]=f+g*a,t[4]=b*a-d,t[8]=o*c,t[1]=o*h,t[5]=o*u,t[9]=-a,t[2]=d*a-b,t[6]=g+f*a,t[10]=o*l}else if(e.order==="ZXY"){let f=l*u,d=l*h,b=c*u,g=c*h;t[0]=f-g*a,t[4]=-o*h,t[8]=b+d*a,t[1]=d+b*a,t[5]=o*u,t[9]=g-f*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let f=o*u,d=o*h,b=a*u,g=a*h;t[0]=l*u,t[4]=b*c-d,t[8]=f*c+g,t[1]=l*h,t[5]=g*c+f,t[9]=d*c-b,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let f=o*l,d=o*c,b=a*l,g=a*c;t[0]=l*u,t[4]=g-f*h,t[8]=b*h+d,t[1]=h,t[5]=o*u,t[9]=-a*u,t[2]=-c*u,t[6]=d*h+b,t[10]=f-g*h}else if(e.order==="XZY"){let f=o*l,d=o*c,b=a*l,g=a*c;t[0]=l*u,t[4]=-h,t[8]=c*u,t[1]=f*h+g,t[5]=o*u,t[9]=d*h-b,t[2]=b*h-d,t[6]=a*u,t[10]=g*h+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(np,e,rp)}lookAt(e,t,n){let r=this.elements;return hi.subVectors(e,t),hi.lengthSq()===0&&(hi.z=1),hi.normalize(),Mn.crossVectors(n,hi),Mn.lengthSq()===0&&(Math.abs(n.z)===1?hi.x+=1e-4:hi.z+=1e-4,hi.normalize(),Mn.crossVectors(n,hi)),Mn.normalize(),Uo.crossVectors(hi,Mn),r[0]=Mn.x,r[4]=Uo.x,r[8]=hi.x,r[1]=Mn.y,r[5]=Uo.y,r[9]=hi.y,r[2]=Mn.z,r[6]=Uo.z,r[10]=hi.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,s=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],u=n[1],h=n[5],f=n[9],d=n[13],b=n[2],g=n[6],m=n[10],p=n[14],_=n[3],I=n[7],S=n[11],v=n[15],E=r[0],$=r[4],x=r[8],M=r[12],A=r[1],R=r[5],P=r[9],U=r[13],Q=r[2],V=r[6],D=r[10],j=r[14],ae=r[3],be=r[7],N=r[11],oe=r[15];return s[0]=o*E+a*A+l*Q+c*ae,s[4]=o*$+a*R+l*V+c*be,s[8]=o*x+a*P+l*D+c*N,s[12]=o*M+a*U+l*j+c*oe,s[1]=u*E+h*A+f*Q+d*ae,s[5]=u*$+h*R+f*V+d*be,s[9]=u*x+h*P+f*D+d*N,s[13]=u*M+h*U+f*j+d*oe,s[2]=b*E+g*A+m*Q+p*ae,s[6]=b*$+g*R+m*V+p*be,s[10]=b*x+g*P+m*D+p*N,s[14]=b*M+g*U+m*j+p*oe,s[3]=_*E+I*A+S*Q+v*ae,s[7]=_*$+I*R+S*V+v*be,s[11]=_*x+I*P+S*D+v*N,s[15]=_*M+I*U+S*j+v*oe,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],s=e[12],o=e[1],a=e[5],l=e[9],c=e[13],u=e[2],h=e[6],f=e[10],d=e[14],b=e[3],g=e[7],m=e[11],p=e[15],_=l*d-c*f,I=a*d-c*h,S=a*f-l*h,v=o*d-c*u,E=o*f-l*u,$=o*h-a*u;return t*(g*_-m*I+p*S)-n*(b*_-m*v+p*E)+r*(b*I-g*v+p*$)-s*(b*S-g*E+m*$)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],r=e[8],s=e[1],o=e[5],a=e[9],l=e[2],c=e[6],u=e[10];return t*(o*u-a*c)-n*(s*u-a*l)+r*(s*c-o*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],h=e[9],f=e[10],d=e[11],b=e[12],g=e[13],m=e[14],p=e[15],_=t*a-n*o,I=t*l-r*o,S=t*c-s*o,v=n*l-r*a,E=n*c-s*a,$=r*c-s*l,x=u*g-h*b,M=u*m-f*b,A=u*p-d*b,R=h*m-f*g,P=h*p-d*g,U=f*p-d*m,Q=_*U-I*P+S*R+v*A-E*M+$*x;if(Q===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let V=1/Q;return e[0]=(a*U-l*P+c*R)*V,e[1]=(r*P-n*U-s*R)*V,e[2]=(g*$-m*E+p*v)*V,e[3]=(f*E-h*$-d*v)*V,e[4]=(l*A-o*U-c*M)*V,e[5]=(t*U-r*A+s*M)*V,e[6]=(m*S-b*$-p*I)*V,e[7]=(u*$-f*S+d*I)*V,e[8]=(o*P-a*A+c*x)*V,e[9]=(n*A-t*P-s*x)*V,e[10]=(b*E-g*S+p*_)*V,e[11]=(h*S-u*E-d*_)*V,e[12]=(a*M-o*R-l*x)*V,e[13]=(t*R-n*M+r*x)*V,e[14]=(g*I-b*v-m*_)*V,e[15]=(u*v-h*I+f*_)*V,this}scale(e){let t=this.elements,n=e.x,r=e.y,s=e.z;return t[0]*=n,t[4]*=r,t[8]*=s,t[1]*=n,t[5]*=r,t[9]*=s,t[2]*=n,t[6]*=r,t[10]*=s,t[3]*=n,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),s=1-n,o=e.x,a=e.y,l=e.z,c=s*o,u=s*a;return this.set(c*o+n,c*a-r*l,c*l+r*a,0,c*a+r*l,u*a+n,u*l-r*o,0,c*l-r*a,u*l+r*o,s*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,s,o){return this.set(1,n,s,0,e,1,o,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,s=t._x,o=t._y,a=t._z,l=t._w,c=s+s,u=o+o,h=a+a,f=s*c,d=s*u,b=s*h,g=o*u,m=o*h,p=a*h,_=l*c,I=l*u,S=l*h,v=n.x,E=n.y,$=n.z;return r[0]=(1-(g+p))*v,r[1]=(d+S)*v,r[2]=(b-I)*v,r[3]=0,r[4]=(d-S)*E,r[5]=(1-(f+p))*E,r[6]=(m+_)*E,r[7]=0,r[8]=(b+I)*$,r[9]=(m-_)*$,r[10]=(1-(f+g))*$,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let s=this.determinantAffine();if(s===0)return n.set(1,1,1),t.identity(),this;let o=xr.set(r[0],r[1],r[2]).length(),a=xr.set(r[4],r[5],r[6]).length(),l=xr.set(r[8],r[9],r[10]).length();s<0&&(o=-o),$i.copy(this);let c=1/o,u=1/a,h=1/l;return $i.elements[0]*=c,$i.elements[1]*=c,$i.elements[2]*=c,$i.elements[4]*=u,$i.elements[5]*=u,$i.elements[6]*=u,$i.elements[8]*=h,$i.elements[9]*=h,$i.elements[10]*=h,t.setFromRotationMatrix($i),n.x=o,n.y=a,n.z=l,this}makePerspective(e,t,n,r,s,o,a=Fi,l=!1){let c=this.elements,u=2*s/(t-e),h=2*s/(n-r),f=(t+e)/(t-e),d=(n+r)/(n-r),b,g;if(l)b=s/(o-s),g=o*s/(o-s);else if(a===Fi)b=-(o+s)/(o-s),g=-2*o*s/(o-s);else if(a===wr)b=-o/(o-s),g=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=h,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=b,c[14]=g,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,s,o,a=Fi,l=!1){let c=this.elements,u=2/(t-e),h=2/(n-r),f=-(t+e)/(t-e),d=-(n+r)/(n-r),b,g;if(l)b=1/(o-s),g=o/(o-s);else if(a===Fi)b=-2/(o-s),g=-(o+s)/(o-s);else if(a===wr)b=-1/(o-s),g=-s/(o-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=h,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=b,c[14]=g,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let r=0;r<16;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},xr=new H,$i=new rt,np=new H(0,0,0),rp=new H(1,1,1),Mn=new H,Uo=new H,hi=new H,Du=new rt,Yu=new Mi,ji=class i{constructor(e=0,t=0,n=0,r=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,s=r[0],o=r[4],a=r[8],l=r[1],c=r[5],u=r[9],h=r[2],f=r[6],d=r[10];switch(t){case"XYZ":this._y=Math.asin(it(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,d),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-it(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-h,s),this._z=0);break;case"ZXY":this._x=Math.asin(it(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-h,d),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-it(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(it(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-h,s)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-it(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-u,d),this._y=0);break;default:qe("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Du.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Du,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Yu.setFromEuler(this),this.setFromQuaternion(Yu,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};ji.DEFAULT_ORDER="XYZ";var Hs=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},sp=0,ju=new H,Sr=new Mi,rn=new rt,$o=new H,ms=new H,op=new H,ap=new Mi,zu=new H(1,0,0),Ju=new H(0,1,0),Zu=new H(0,0,1),Wu={type:"added"},cp={type:"removed"},Tr={type:"childadded",child:null},tl={type:"childremoved",child:null},It=class i extends Yi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:sp++}),this.uuid=Qi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new H,t=new ji,n=new Mi,r=new H(1,1,1);function s(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(s),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new rt},normalMatrix:{value:new Ye}}),this.matrix=new rt,this.matrixWorld=new rt,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Hs,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Sr.setFromAxisAngle(e,t),this.quaternion.multiply(Sr),this}rotateOnWorldAxis(e,t){return Sr.setFromAxisAngle(e,t),this.quaternion.premultiply(Sr),this}rotateX(e){return this.rotateOnAxis(zu,e)}rotateY(e){return this.rotateOnAxis(Ju,e)}rotateZ(e){return this.rotateOnAxis(Zu,e)}translateOnAxis(e,t){return ju.copy(e).applyQuaternion(this.quaternion),this.position.add(ju.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(zu,e)}translateY(e){return this.translateOnAxis(Ju,e)}translateZ(e){return this.translateOnAxis(Zu,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(rn.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?$o.copy(e):$o.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),ms.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?rn.lookAt(ms,$o,this.up):rn.lookAt($o,ms,this.up),this.quaternion.setFromRotationMatrix(rn),r&&(rn.extractRotation(r.matrixWorld),Sr.setFromRotationMatrix(rn),this.quaternion.premultiply(Sr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Ke("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Wu),Tr.child=e,this.dispatchEvent(Tr),Tr.child=null):Ke("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(cp),tl.child=e,this.dispatchEvent(tl),tl.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),rn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),rn.multiply(e.parent.matrixWorld)),e.applyMatrix4(rn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Wu),Tr.child=e,this.dispatchEvent(Tr),Tr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ms,e,op),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ms,ap,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,r=e.z,s=this.matrix.elements;s[12]+=t-s[0]*t-s[4]*n-s[8]*r,s[13]+=n-s[1]*t-s[5]*n-s[9]*r,s[14]+=r-s[2]*t-s[6]*n-s[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let s=this.children;for(let o=0,a=s.length;o<a;o++)s[o].updateWorldMatrix(!1,!0,n)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),this.static!==!1&&(r.static=this.static),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(a=>({...a})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let h=l[c];s(e.shapes,h)}else s(e.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(s(e.materials,this.material[l]));r.material=a}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let a=0;a<this.children.length;a++)r.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];r.animations.push(s(e.animations,l))}}if(t){let a=o(e.geometries),l=o(e.materials),c=o(e.textures),u=o(e.images),h=o(e.shapes),f=o(e.skeletons),d=o(e.animations),b=o(e.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),h.length>0&&(n.shapes=h),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),b.length>0&&(n.nodes=b)}return n.object=r,n;function o(a){let l=[];for(let c in a){let u=a[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let r=e.children[n];this.add(r.clone())}return this}};It.DEFAULT_UP=new H(0,1,0);It.DEFAULT_MATRIX_AUTO_UPDATE=!0;It.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Et=class extends It{constructor(){super(),this.isGroup=!0,this.type="Group"}},lp={type:"move"},Or=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Et,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Et,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new H,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new H),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Et,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new H,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new H,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,s=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let g of e.hand.values()){let m=t.getJointPose(g,n),p=this._getHandJoint(c,g);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let u=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],f=u.position.distanceTo(h.position),d=.02,b=.005;c.inputState.pinching&&f>d+b?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&f<=d-b&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,n),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));a!==null&&(r=t.getPose(e.targetRaySpace,n),r===null&&s!==null&&(r=s),r!==null&&(a.matrix.fromArray(r.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,r.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(r.linearVelocity)):a.hasLinearVelocity=!1,r.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(r.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(lp)))}return a!==null&&(a.visible=r!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Et;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},rh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},_n={h:0,s:0,l:0},Ao={h:0,s:0,l:0};function il(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var Qe=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=wt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,nt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=nt.workingColorSpace){return this.r=e,this.g=t,this.b=n,nt.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=nt.workingColorSpace){if(e=Zl(e,1),t=it(t,0,1),n=it(n,0,1),t===0)this.r=this.g=this.b=n;else{let s=n<=.5?n*(1+t):n+t-n*t,o=2*n-s;this.r=il(o,s,e+1/3),this.g=il(o,s,e),this.b=il(o,s,e-1/3)}return nt.colorSpaceToWorking(this,r),this}setStyle(e,t=wt){function n(s){s!==void 0&&parseFloat(s)<1&&qe("Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,o=r[1],a=r[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:qe("Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=r[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(s,16),t);qe("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=wt){let n=rh[e.toLowerCase()];return n!==void 0?this.setHex(n,t):qe("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=un(e.r),this.g=un(e.g),this.b=un(e.b),this}copyLinearToSRGB(e){return this.r=Hr(e.r),this.g=Hr(e.g),this.b=Hr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=wt){return nt.workingToColorSpace(Zt.copy(this),e),Math.round(it(Zt.r*255,0,255))*65536+Math.round(it(Zt.g*255,0,255))*256+Math.round(it(Zt.b*255,0,255))}getHexString(e=wt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=nt.workingColorSpace){nt.workingToColorSpace(Zt.copy(this),t);let n=Zt.r,r=Zt.g,s=Zt.b,o=Math.max(n,r,s),a=Math.min(n,r,s),l,c,u=(a+o)/2;if(a===o)l=0,c=0;else{let h=o-a;switch(c=u<=.5?h/(o+a):h/(2-o-a),o){case n:l=(r-s)/h+(r<s?6:0);break;case r:l=(s-n)/h+2;break;case s:l=(n-r)/h+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=nt.workingColorSpace){return nt.workingToColorSpace(Zt.copy(this),t),e.r=Zt.r,e.g=Zt.g,e.b=Zt.b,e}getStyle(e=wt){nt.workingToColorSpace(Zt.copy(this),e);let t=Zt.r,n=Zt.g,r=Zt.b;return e!==wt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`}offsetHSL(e,t,n){return this.getHSL(_n),this.setHSL(_n.h+e,_n.s+t,_n.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(_n),e.getHSL(Ao);let n=ys(_n.h,Ao.h,t),r=ys(_n.s,Ao.s,t),s=ys(_n.l,Ao.l,t);return this.setHSL(n,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*n+s[6]*r,this.g=s[1]*t+s[4]*n+s[7]*r,this.b=s[2]*t+s[5]*n+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Zt=new Qe;Qe.NAMES=rh;var hn=class extends It{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ji,this.environmentIntensity=1,this.environmentRotation=new ji,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},Ai=new H,sn=new H,nl=new H,on=new H,gr=new H,Mr=new H,ef=new H,rl=new H,sl=new H,ol=new H,al=new yt,cl=new yt,ll=new yt,ln=class i{constructor(e=new H,t=new H,n=new H){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),Ai.subVectors(e,t),r.cross(Ai);let s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,n,r,s){Ai.subVectors(r,t),sn.subVectors(n,t),nl.subVectors(e,t);let o=Ai.dot(Ai),a=Ai.dot(sn),l=Ai.dot(nl),c=sn.dot(sn),u=sn.dot(nl),h=o*c-a*a;if(h===0)return s.set(0,0,0),null;let f=1/h,d=(c*l-a*u)*f,b=(o*u-a*l)*f;return s.set(1-d-b,b,d)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,on)===null?!1:on.x>=0&&on.y>=0&&on.x+on.y<=1}static getInterpolation(e,t,n,r,s,o,a,l){return this.getBarycoord(e,t,n,r,on)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,on.x),l.addScaledVector(o,on.y),l.addScaledVector(a,on.z),l)}static getInterpolatedAttribute(e,t,n,r,s,o){return al.setScalar(0),cl.setScalar(0),ll.setScalar(0),al.fromBufferAttribute(e,t),cl.fromBufferAttribute(e,n),ll.fromBufferAttribute(e,r),o.setScalar(0),o.addScaledVector(al,s.x),o.addScaledVector(cl,s.y),o.addScaledVector(ll,s.z),o}static isFrontFacing(e,t,n,r){return Ai.subVectors(n,t),sn.subVectors(e,t),Ai.cross(sn).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Ai.subVectors(this.c,this.b),sn.subVectors(this.a,this.b),Ai.cross(sn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,r,s){return i.getInterpolation(e,this.a,this.b,this.c,t,n,r,s)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,s=this.c,o,a;gr.subVectors(r,n),Mr.subVectors(s,n),rl.subVectors(e,n);let l=gr.dot(rl),c=Mr.dot(rl);if(l<=0&&c<=0)return t.copy(n);sl.subVectors(e,r);let u=gr.dot(sl),h=Mr.dot(sl);if(u>=0&&h<=u)return t.copy(r);let f=l*h-u*c;if(f<=0&&l>=0&&u<=0)return o=l/(l-u),t.copy(n).addScaledVector(gr,o);ol.subVectors(e,s);let d=gr.dot(ol),b=Mr.dot(ol);if(b>=0&&d<=b)return t.copy(s);let g=d*c-l*b;if(g<=0&&c>=0&&b<=0)return a=c/(c-b),t.copy(n).addScaledVector(Mr,a);let m=u*b-d*h;if(m<=0&&h-u>=0&&d-b>=0)return ef.subVectors(s,r),a=(h-u)/(h-u+(d-b)),t.copy(r).addScaledVector(ef,a);let p=1/(m+g+f);return o=g*p,a=f*p,t.copy(n).addScaledVector(gr,o).addScaledVector(Mr,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},zi=class{constructor(e=new H(1/0,1/0,1/0),t=new H(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(ki.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(ki.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=ki.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let s=n.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=s.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,ki):ki.fromBufferAttribute(s,o),ki.applyMatrix4(e.matrixWorld),this.expandByPoint(ki);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),ko.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),ko.copy(n.boundingBox)),ko.applyMatrix4(e.matrixWorld),this.union(ko)}let r=e.children;for(let s=0,o=r.length;s<o;s++)this.expandByObject(r[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,ki),ki.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(bs),Xo.subVectors(this.max,bs),_r.subVectors(e.a,bs),Ir.subVectors(e.b,bs),vr.subVectors(e.c,bs),In.subVectors(Ir,_r),vn.subVectors(vr,Ir),Gn.subVectors(_r,vr);let t=[0,-In.z,In.y,0,-vn.z,vn.y,0,-Gn.z,Gn.y,In.z,0,-In.x,vn.z,0,-vn.x,Gn.z,0,-Gn.x,-In.y,In.x,0,-vn.y,vn.x,0,-Gn.y,Gn.x,0];return!ul(t,_r,Ir,vr,Xo)||(t=[1,0,0,0,1,0,0,0,1],!ul(t,_r,Ir,vr,Xo))?!1:(Fo.crossVectors(In,vn),t=[Fo.x,Fo.y,Fo.z],ul(t,_r,Ir,vr,Xo))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,ki).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(ki).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(an[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),an[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),an[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),an[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),an[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),an[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),an[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),an[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(an),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},an=[new H,new H,new H,new H,new H,new H,new H,new H],ki=new H,ko=new zi,_r=new H,Ir=new H,vr=new H,In=new H,vn=new H,Gn=new H,bs=new H,Xo=new H,Fo=new H,qn=new H;function ul(i,e,t,n,r){for(let s=0,o=i.length-3;s<=o;s+=3){qn.fromArray(i,s);let a=r.x*Math.abs(qn.x)+r.y*Math.abs(qn.y)+r.z*Math.abs(qn.z),l=e.dot(qn),c=t.dot(qn),u=n.dot(qn);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>a)return!1}return!0}var Nt=new H,Ho=new Se,up=0,Pt=class extends Yi{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:up++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=pa,this.updateRanges=[],this.gpuType=vi,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Ho.fromBufferAttribute(this,t),Ho.applyMatrix3(e),this.setXY(t,Ho.x,Ho.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Nt.fromBufferAttribute(this,t),Nt.applyMatrix3(e),this.setXYZ(t,Nt.x,Nt.y,Nt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Nt.fromBufferAttribute(this,t),Nt.applyMatrix4(e),this.setXYZ(t,Nt.x,Nt.y,Nt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Nt.fromBufferAttribute(this,t),Nt.applyNormalMatrix(e),this.setXYZ(t,Nt.x,Nt.y,Nt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Nt.fromBufferAttribute(this,t),Nt.transformDirection(e),this.setXYZ(t,Nt.x,Nt.y,Nt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=Xi(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=pt(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Xi(t,this.array)),t}setX(e,t){return this.normalized&&(t=pt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Xi(t,this.array)),t}setY(e,t){return this.normalized&&(t=pt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Xi(t,this.array)),t}setZ(e,t){return this.normalized&&(t=pt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Xi(t,this.array)),t}setW(e,t){return this.normalized&&(t=pt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=pt(t,this.array),n=pt(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=pt(t,this.array),n=pt(n,this.array),r=pt(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,s){return e*=this.itemSize,this.normalized&&(t=pt(t,this.array),n=pt(n,this.array),r=pt(r,this.array),s=pt(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==pa&&(e.usage=this.usage),e}dispose(){this.dispatchEvent({type:"dispose"})}};var ws=class extends Pt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Ps=class extends Pt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var ct=class extends Pt{constructor(e,t,n){super(new Float32Array(e),t,n)}},fp=new zi,xs=new H,fl=new H,Un=class{constructor(e=new H,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):fp.setFromPoints(e).getCenter(n);let r=0;for(let s=0,o=e.length;s<o;s++)r=Math.max(r,n.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;xs.subVectors(e,this.center);let t=xs.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),r=(n-this.radius)*.5;this.center.addScaledVector(xs,r/n),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(fl.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(xs.copy(e.center).add(fl)),this.expandByPoint(xs.copy(e.center).sub(fl))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},hp=0,Ti=new rt,hl=new It,Er=new H,di=new zi,Ss=new zi,Bt=new H,Lt=class i extends Yi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:hp++}),this.uuid=Qi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Pd(e)?Ps:ws)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let s=new Ye().getNormalMatrix(e);n.applyNormalMatrix(s),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Ti.makeRotationFromQuaternion(e),this.applyMatrix4(Ti),this}rotateX(e){return Ti.makeRotationX(e),this.applyMatrix4(Ti),this}rotateY(e){return Ti.makeRotationY(e),this.applyMatrix4(Ti),this}rotateZ(e){return Ti.makeRotationZ(e),this.applyMatrix4(Ti),this}translate(e,t,n){return Ti.makeTranslation(e,t,n),this.applyMatrix4(Ti),this}scale(e,t,n){return Ti.makeScale(e,t,n),this.applyMatrix4(Ti),this}lookAt(e){return hl.lookAt(e),hl.updateMatrix(),this.applyMatrix4(hl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Er).negate(),this.translate(Er.x,Er.y,Er.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let r=0,s=e.length;r<s;r++){let o=e[r];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new ct(n,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let s=e[r];t.setXYZ(r,s.x,s.y,s.z||0)}e.length>t.count&&qe("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new zi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Ke("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new H(-1/0,-1/0,-1/0),new H(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,r=t.length;n<r;n++){let s=t[n];di.setFromBufferAttribute(s),this.morphTargetsRelative?(Bt.addVectors(this.boundingBox.min,di.min),this.boundingBox.expandByPoint(Bt),Bt.addVectors(this.boundingBox.max,di.max),this.boundingBox.expandByPoint(Bt)):(this.boundingBox.expandByPoint(di.min),this.boundingBox.expandByPoint(di.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Ke('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Un);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Ke("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new H,1/0);return}if(e){let n=this.boundingSphere.center;if(di.setFromBufferAttribute(e),t)for(let s=0,o=t.length;s<o;s++){let a=t[s];Ss.setFromBufferAttribute(a),this.morphTargetsRelative?(Bt.addVectors(di.min,Ss.min),di.expandByPoint(Bt),Bt.addVectors(di.max,Ss.max),di.expandByPoint(Bt)):(di.expandByPoint(Ss.min),di.expandByPoint(Ss.max))}di.getCenter(n);let r=0;for(let s=0,o=e.count;s<o;s++)Bt.fromBufferAttribute(e,s),r=Math.max(r,n.distanceToSquared(Bt));if(t)for(let s=0,o=t.length;s<o;s++){let a=t[s],l=this.morphTargetsRelative;for(let c=0,u=a.count;c<u;c++)Bt.fromBufferAttribute(a,c),l&&(Er.fromBufferAttribute(e,c),Bt.add(Er)),r=Math.max(r,n.distanceToSquared(Bt))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&Ke('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Ke("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,r=t.normal,s=t.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new Pt(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let a=[],l=[];for(let x=0;x<n.count;x++)a[x]=new H,l[x]=new H;let c=new H,u=new H,h=new H,f=new Se,d=new Se,b=new Se,g=new H,m=new H;function p(x,M,A){c.fromBufferAttribute(n,x),u.fromBufferAttribute(n,M),h.fromBufferAttribute(n,A),f.fromBufferAttribute(s,x),d.fromBufferAttribute(s,M),b.fromBufferAttribute(s,A),u.sub(c),h.sub(c),d.sub(f),b.sub(f);let R=1/(d.x*b.y-b.x*d.y);isFinite(R)&&(g.copy(u).multiplyScalar(b.y).addScaledVector(h,-d.y).multiplyScalar(R),m.copy(h).multiplyScalar(d.x).addScaledVector(u,-b.x).multiplyScalar(R),a[x].add(g),a[M].add(g),a[A].add(g),l[x].add(m),l[M].add(m),l[A].add(m))}let _=this.groups;_.length===0&&(_=[{start:0,count:e.count}]);for(let x=0,M=_.length;x<M;++x){let A=_[x],R=A.start,P=A.count;for(let U=R,Q=R+P;U<Q;U+=3)p(e.getX(U+0),e.getX(U+1),e.getX(U+2))}let I=new H,S=new H,v=new H,E=new H;function $(x){v.fromBufferAttribute(r,x),E.copy(v);let M=a[x];I.copy(M),I.sub(v.multiplyScalar(v.dot(M))).normalize(),S.crossVectors(E,M);let R=S.dot(l[x])<0?-1:1;o.setXYZW(x,I.x,I.y,I.z,R)}for(let x=0,M=_.length;x<M;++x){let A=_[x],R=A.start,P=A.count;for(let U=R,Q=R+P;U<Q;U+=3)$(e.getX(U+0)),$(e.getX(U+1)),$(e.getX(U+2))}this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new Pt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);let r=new H,s=new H,o=new H,a=new H,l=new H,c=new H,u=new H,h=new H;if(e)for(let f=0,d=e.count;f<d;f+=3){let b=e.getX(f+0),g=e.getX(f+1),m=e.getX(f+2);r.fromBufferAttribute(t,b),s.fromBufferAttribute(t,g),o.fromBufferAttribute(t,m),u.subVectors(o,s),h.subVectors(r,s),u.cross(h),a.fromBufferAttribute(n,b),l.fromBufferAttribute(n,g),c.fromBufferAttribute(n,m),a.add(u),l.add(u),c.add(u),n.setXYZ(b,a.x,a.y,a.z),n.setXYZ(g,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let f=0,d=t.count;f<d;f+=3)r.fromBufferAttribute(t,f+0),s.fromBufferAttribute(t,f+1),o.fromBufferAttribute(t,f+2),u.subVectors(o,s),h.subVectors(r,s),u.cross(h),n.setXYZ(f+0,u.x,u.y,u.z),n.setXYZ(f+1,u.x,u.y,u.z),n.setXYZ(f+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Bt.fromBufferAttribute(e,t),Bt.normalize(),e.setXYZ(t,Bt.x,Bt.y,Bt.z)}toNonIndexed(){function e(a,l){let c=a.array,u=a.itemSize,h=a.normalized,f=new c.constructor(l.length*u),d=0,b=0;for(let g=0,m=l.length;g<m;g++){a.isInterleavedBufferAttribute?d=l[g]*a.data.stride+a.offset:d=l[g]*u;for(let p=0;p<u;p++)f[b++]=c[d++]}return new Pt(f,u,h)}if(this.index===null)return qe("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,r=this.attributes;for(let a in r){let l=r[a],c=e(l,n);t.setAttribute(a,c)}let s=this.morphAttributes;for(let a in s){let l=[],c=s[a];for(let u=0,h=c.length;u<h;u++){let f=c[u],d=e(f,n);l.push(d)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let r={},s=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let h=0,f=c.length;h<f;h++){let d=c[h];u.push(d.toJSON(e.data))}u.length>0&&(r[l]=u,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let c in r){let u=r[c];this.setAttribute(c,u.clone(t))}let s=e.morphAttributes;for(let c in s){let u=[],h=s[c];for(let f=0,d=h.length;f<d;f++)u.push(h[f].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,u=o.length;c<u;c++){let h=o[c];this.addGroup(h.start,h.count,h.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ls=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=pa,this.updateRanges=[],this.version=0,this.uuid=Qi()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let r=0,s=this.stride;r<s;r++)this.array[e+r]=t.array[n+r];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Qi()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Qi()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},ri=new H,Vr=class i{constructor(e,t,n,r=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=r}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)ri.fromBufferAttribute(this,t),ri.applyMatrix4(e),this.setXYZ(t,ri.x,ri.y,ri.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)ri.fromBufferAttribute(this,t),ri.applyNormalMatrix(e),this.setXYZ(t,ri.x,ri.y,ri.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)ri.fromBufferAttribute(this,t),ri.transformDirection(e),this.setXYZ(t,ri.x,ri.y,ri.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=Xi(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=pt(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=pt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=pt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=pt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=pt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=Xi(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=Xi(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=Xi(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=Xi(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=pt(t,this.array),n=pt(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=pt(t,this.array),n=pt(n,this.array),r=pt(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this}setXYZW(e,t,n,r,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=pt(t,this.array),n=pt(n,this.array),r=pt(r,this.array),s=pt(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this.data.array[e+3]=s,this}clone(e){if(e===void 0){Xs("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let r=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[r+s])}return new Pt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){Xs("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let r=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[r+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},dp=0,Ji=class extends Yi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:dp++}),this.uuid=Qi(),this.name="",this.type="Material",this.blending=jn,this.side=fn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=na,this.blendDst=ra,this.blendEquation=Rn,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Qe(0,0,0),this.blendAlpha=0,this.depthFunc=zn,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Rl,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Qn,this.stencilZFail=Qn,this.stencilZPass=Qn,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){qe(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){qe(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(n):r&&r.isVector2&&n&&n.isVector2||r&&r.isEuler&&n&&n.isEuler||r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==jn&&(n.blending=this.blending),this.side!==fn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==na&&(n.blendSrc=this.blendSrc),this.blendDst!==ra&&(n.blendDst=this.blendDst),this.blendEquation!==Rn&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==zn&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Rl&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Qn&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Qn&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Qn&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.allowOverride===!1&&(n.allowOverride=!1),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(s){let o=[];for(let a in s){let l=s[a];delete l.metadata,o.push(l)}return o}if(t){let s=r(e.textures),o=r(e.images);s.length>0&&(n.textures=s),o.length>0&&(n.images=o)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Qe().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessRange=e.iridescenceThicknessRange),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Se().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Se().fromArray(e.clearcoatNormalScale)),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let r=t.length;n=new Array(r);for(let s=0;s!==r;++s)n[s]=t[s].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},Gr=class extends Ji{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Qe(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},yr,Ts=new H,Rr=new H,Ur=new H,$r=new Se,gs=new Se,sh=new rt,wo=new H,Ms=new H,Po=new H,tf=new Se,dl=new Se,nf=new Se,Cs=class extends It{constructor(e=new Gr){if(super(),this.isSprite=!0,this.type="Sprite",yr===void 0){yr=new Lt;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Ls(t,5);yr.setIndex([0,1,2,0,2,3]),yr.setAttribute("position",new Vr(n,3,0,!1)),yr.setAttribute("uv",new Vr(n,2,3,!1))}this.geometry=yr,this.material=e,this.center=new Se(.5,.5),this.count=1}raycast(e,t){e.camera===null&&Ke('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Rr.setFromMatrixScale(this.matrixWorld),sh.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Ur.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Rr.multiplyScalar(-Ur.z);let n=this.material.rotation,r,s;n!==0&&(s=Math.cos(n),r=Math.sin(n));let o=this.center;Lo(wo.set(-.5,-.5,0),Ur,o,Rr,r,s),Lo(Ms.set(.5,-.5,0),Ur,o,Rr,r,s),Lo(Po.set(.5,.5,0),Ur,o,Rr,r,s),tf.set(0,0),dl.set(1,0),nf.set(1,1);let a=e.ray.intersectTriangle(wo,Ms,Po,!1,Ts);if(a===null&&(Lo(Ms.set(-.5,.5,0),Ur,o,Rr,r,s),dl.set(0,1),a=e.ray.intersectTriangle(wo,Po,Ms,!1,Ts),a===null))return;let l=e.ray.origin.distanceTo(Ts);l<e.near||l>e.far||t.push({distance:l,point:Ts.clone(),uv:ln.getInterpolation(Ts,wo,Ms,Po,tf,dl,nf,new Se),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}};function Lo(i,e,t,n,r,s){$r.subVectors(i,t).addScalar(.5).multiply(n),r!==void 0?(gs.x=s*$r.x-r*$r.y,gs.y=r*$r.x+s*$r.y):gs.copy($r),i.copy(e),i.x+=gs.x,i.y+=gs.y,i.applyMatrix4(sh)}var Co=new H,rf=new H,Ns=class extends It{constructor(){super(),this.isLOD=!0,this._currentLevel=0,this.type="LOD",Object.defineProperties(this,{levels:{enumerable:!0,value:[]}}),this.autoUpdate=!0}copy(e){super.copy(e,!1);let t=e.levels;for(let n=0,r=t.length;n<r;n++){let s=t[n];this.addLevel(s.object.clone(),s.distance,s.hysteresis)}return this.autoUpdate=e.autoUpdate,this}addLevel(e,t=0,n=0){t=Math.abs(t);let r=this.levels,s;for(s=0;s<r.length&&!(t<r[s].distance);s++);return r.splice(s,0,{distance:t,hysteresis:n,object:e}),this.add(e),this}removeLevel(e){let t=this.levels;for(let n=0;n<t.length;n++)if(t[n].distance===e){let r=t.splice(n,1);return this.remove(r[0].object),!0}return!1}getCurrentLevel(){return this._currentLevel}getObjectForDistance(e){let t=this.levels;if(t.length>0){let n,r;for(n=1,r=t.length;n<r;n++){let s=t[n].distance;if(t[n].object.visible&&(s-=s*t[n].hysteresis),e<s)break}return t[n-1].object}return null}raycast(e,t){if(this.levels.length>0){Co.setFromMatrixPosition(this.matrixWorld);let r=e.ray.origin.distanceTo(Co);this.getObjectForDistance(r).raycast(e,t)}}update(e){let t=this.levels;if(t.length>1){Co.setFromMatrixPosition(e.matrixWorld),rf.setFromMatrixPosition(this.matrixWorld);let n=Co.distanceTo(rf)/e.zoom;t[0].object.visible=!0;let r,s;for(r=1,s=t.length;r<s;r++){let o=t[r].distance;if(t[r].object.visible&&(o-=o*t[r].hysteresis),n>=o)t[r-1].object.visible=!1,t[r].object.visible=!0;else break}for(this._currentLevel=r-1;r<s;r++)t[r].object.visible=!1}}toJSON(e){let t=super.toJSON(e);this.autoUpdate===!1&&(t.object.autoUpdate=!1),t.object.levels=[];let n=this.levels;for(let r=0,s=n.length;r<s;r++){let o=n[r];t.object.levels.push({object:o.object.uuid,distance:o.distance,hysteresis:o.hysteresis})}return t}},cn=new H,pl=new H,No=new H,En=new H,ml=new H,Oo=new H,bl=new H,Sa=class{constructor(e=new H,t=new H(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,cn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=cn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(cn.copy(this.origin).addScaledVector(this.direction,t),cn.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){pl.copy(e).add(t).multiplyScalar(.5),No.copy(t).sub(e).normalize(),En.copy(this.origin).sub(pl);let s=e.distanceTo(t)*.5,o=-this.direction.dot(No),a=En.dot(this.direction),l=-En.dot(No),c=En.lengthSq(),u=Math.abs(1-o*o),h,f,d,b;if(u>0)if(h=o*l-a,f=o*a-l,b=s*u,h>=0)if(f>=-b)if(f<=b){let g=1/u;h*=g,f*=g,d=h*(h+o*f+2*a)+f*(o*h+f+2*l)+c}else f=s,h=Math.max(0,-(o*f+a)),d=-h*h+f*(f+2*l)+c;else f=-s,h=Math.max(0,-(o*f+a)),d=-h*h+f*(f+2*l)+c;else f<=-b?(h=Math.max(0,-(-o*s+a)),f=h>0?-s:Math.min(Math.max(-s,-l),s),d=-h*h+f*(f+2*l)+c):f<=b?(h=0,f=Math.min(Math.max(-s,-l),s),d=f*(f+2*l)+c):(h=Math.max(0,-(o*s+a)),f=h>0?s:Math.min(Math.max(-s,-l),s),d=-h*h+f*(f+2*l)+c);else f=o>0?-s:s,h=Math.max(0,-(o*f+a)),d=-h*h+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,h),r&&r.copy(pl).addScaledVector(No,f),d}intersectSphere(e,t){cn.subVectors(e.center,this.origin);let n=cn.dot(this.direction),r=cn.dot(cn)-n*n,s=e.radius*e.radius;if(r>s)return null;let o=Math.sqrt(s-r),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,s,o,a,l,c=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,f=this.origin;return c>=0?(n=(e.min.x-f.x)*c,r=(e.max.x-f.x)*c):(n=(e.max.x-f.x)*c,r=(e.min.x-f.x)*c),u>=0?(s=(e.min.y-f.y)*u,o=(e.max.y-f.y)*u):(s=(e.max.y-f.y)*u,o=(e.min.y-f.y)*u),n>o||s>r||((s>n||isNaN(n))&&(n=s),(o<r||isNaN(r))&&(r=o),h>=0?(a=(e.min.z-f.z)*h,l=(e.max.z-f.z)*h):(a=(e.max.z-f.z)*h,l=(e.min.z-f.z)*h),n>l||a>r)||((a>n||n!==n)&&(n=a),(l<r||r!==r)&&(r=l),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,cn)!==null}intersectTriangle(e,t,n,r,s){ml.subVectors(t,e),Oo.subVectors(n,e),bl.crossVectors(ml,Oo);let o=this.direction.dot(bl),a;if(o>0){if(r)return null;a=1}else if(o<0)a=-1,o=-o;else return null;En.subVectors(this.origin,e);let l=a*this.direction.dot(Oo.crossVectors(En,Oo));if(l<0)return null;let c=a*this.direction.dot(ml.cross(En));if(c<0||l+c>o)return null;let u=-a*En.dot(bl);return u<0?null:this.at(u/o,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Dt=class extends Ji{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Qe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ji,this.combine=Va,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},sf=new rt,Kn=new Sa,Vo=new Un,of=new H,Go=new H,qo=new H,Ko=new H,xl=new H,Bo=new H,af=new H,Qo=new H,ft=class extends It{constructor(e=new Lt,t=new Dt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){let a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(e,t){let n=this.geometry,r=n.attributes.position,s=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(r,e);let a=this.morphTargetInfluences;if(s&&a){Bo.set(0,0,0);for(let l=0,c=s.length;l<c;l++){let u=a[l],h=s[l];u!==0&&(xl.fromBufferAttribute(h,e),o?Bo.addScaledVector(xl,u):Bo.addScaledVector(xl.sub(t),u))}t.add(Bo)}return t}raycast(e,t){let n=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Vo.copy(n.boundingSphere),Vo.applyMatrix4(s),Kn.copy(e.ray).recast(e.near),!(Vo.containsPoint(Kn.origin)===!1&&(Kn.intersectSphere(Vo,of)===null||Kn.origin.distanceToSquared(of)>(e.far-e.near)**2))&&(sf.copy(s).invert(),Kn.copy(e.ray).applyMatrix4(sf),!(n.boundingBox!==null&&Kn.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Kn)))}_computeIntersections(e,t,n){let r,s=this.geometry,o=this.material,a=s.index,l=s.attributes.position,c=s.attributes.uv,u=s.attributes.uv1,h=s.attributes.normal,f=s.groups,d=s.drawRange;if(a!==null)if(Array.isArray(o))for(let b=0,g=f.length;b<g;b++){let m=f[b],p=o[m.materialIndex],_=Math.max(m.start,d.start),I=Math.min(a.count,Math.min(m.start+m.count,d.start+d.count));for(let S=_,v=I;S<v;S+=3){let E=a.getX(S),$=a.getX(S+1),x=a.getX(S+2);r=Do(this,p,e,n,c,u,h,E,$,x),r&&(r.faceIndex=Math.floor(S/3),r.face.materialIndex=m.materialIndex,t.push(r))}}else{let b=Math.max(0,d.start),g=Math.min(a.count,d.start+d.count);for(let m=b,p=g;m<p;m+=3){let _=a.getX(m),I=a.getX(m+1),S=a.getX(m+2);r=Do(this,o,e,n,c,u,h,_,I,S),r&&(r.faceIndex=Math.floor(m/3),t.push(r))}}else if(l!==void 0)if(Array.isArray(o))for(let b=0,g=f.length;b<g;b++){let m=f[b],p=o[m.materialIndex],_=Math.max(m.start,d.start),I=Math.min(l.count,Math.min(m.start+m.count,d.start+d.count));for(let S=_,v=I;S<v;S+=3){let E=S,$=S+1,x=S+2;r=Do(this,p,e,n,c,u,h,E,$,x),r&&(r.faceIndex=Math.floor(S/3),r.face.materialIndex=m.materialIndex,t.push(r))}}else{let b=Math.max(0,d.start),g=Math.min(l.count,d.start+d.count);for(let m=b,p=g;m<p;m+=3){let _=m,I=m+1,S=m+2;r=Do(this,o,e,n,c,u,h,_,I,S),r&&(r.faceIndex=Math.floor(m/3),t.push(r))}}}};function pp(i,e,t,n,r,s,o,a){let l;if(e.side===si?l=n.intersectTriangle(o,s,r,!0,a):l=n.intersectTriangle(r,s,o,e.side===fn,a),l===null)return null;Qo.copy(a),Qo.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(Qo);return c<t.near||c>t.far?null:{distance:c,point:Qo.clone(),object:i}}function Do(i,e,t,n,r,s,o,a,l,c){i.getVertexPosition(a,Go),i.getVertexPosition(l,qo),i.getVertexPosition(c,Ko);let u=pp(i,e,t,n,Go,qo,Ko,af);if(u){let h=new H;ln.getBarycoord(af,Go,qo,Ko,h),r&&(u.uv=ln.getInterpolatedAttribute(r,a,l,c,h,new Se)),s&&(u.uv1=ln.getInterpolatedAttribute(s,a,l,c,h,new Se)),o&&(u.normal=ln.getInterpolatedAttribute(o,a,l,c,h,new H),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let f={a,b:l,c,normal:new H,materialIndex:0};ln.getNormal(Go,qo,Ko,f.normal),u.face=f,u.barycoord=h}return u}var $n=class extends Wt{constructor(e=null,t=1,n=1,r,s,o,a,l,c=Qt,u=Qt,h,f){super(null,o,a,l,c,u,r,s,h,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var qr=class extends Pt{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Ar=new rt,cf=new rt,Yo=[],lf=new zi,mp=new rt,_s=new ft,Is=new Un,pi=class extends ft{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new qr(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<n;r++)this.setMatrixAt(r,mp)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new zi),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Ar),lf.copy(e.boundingBox).applyMatrix4(Ar),this.boundingBox.union(lf)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Un),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Ar),Is.copy(e.boundingSphere).applyMatrix4(Ar),this.boundingSphere.union(Is)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,r=this.morphTexture.source.data.data,s=n.length+1,o=e*s+1;for(let a=0;a<n.length;a++)n[a]=r[o+a]}raycast(e,t){let n=this.matrixWorld,r=this.count;if(_s.geometry=this.geometry,_s.material=this.material,_s.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Is.copy(this.boundingSphere),Is.applyMatrix4(n),e.ray.intersectsSphere(Is)!==!1))for(let s=0;s<r;s++){this.getMatrixAt(s,Ar),cf.multiplyMatrices(n,Ar),_s.matrixWorld=cf,_s.raycast(e,Yo);for(let o=0,a=Yo.length;o<a;o++){let l=Yo[o];l.instanceId=s,l.object=this,t.push(l)}Yo.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new qr(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new $n(new Float32Array(r*this.count),r,this.count,ts,vi));let s=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=r*e;return s[l]=a,s.set(n,l+1),this}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Sl=new H,bp=new H,xp=new Ye,Ki=class{constructor(e=new H(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=Sl.subVectors(n,t).cross(bp.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let r=e.delta(Sl),s=this.normal.dot(r);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let o=-(e.start.dot(this.normal)+this.constant)/s;return n===!0&&(o<0||o>1)?null:t.copy(e.start).addScaledVector(r,o)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||xp.getNormalMatrix(e),r=this.coplanarPoint(Sl).applyMatrix4(e),s=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Bn=new Un,Sp=new Se(.5,.5),jo=new H,Kr=class{constructor(e=new Ki,t=new Ki,n=new Ki,r=new Ki,s=new Ki,o=new Ki){this.planes=[e,t,n,r,s,o]}set(e,t,n,r,s,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(r),a[4].copy(s),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Fi,n=!1){let r=this.planes,s=e.elements,o=s[0],a=s[1],l=s[2],c=s[3],u=s[4],h=s[5],f=s[6],d=s[7],b=s[8],g=s[9],m=s[10],p=s[11],_=s[12],I=s[13],S=s[14],v=s[15];if(r[0].setComponents(c-o,d-u,p-b,v-_).normalize(),r[1].setComponents(c+o,d+u,p+b,v+_).normalize(),r[2].setComponents(c+a,d+h,p+g,v+I).normalize(),r[3].setComponents(c-a,d-h,p-g,v-I).normalize(),n)r[4].setComponents(l,f,m,S).normalize(),r[5].setComponents(c-l,d-f,p-m,v-S).normalize();else if(r[4].setComponents(c-l,d-f,p-m,v-S).normalize(),t===Fi)r[5].setComponents(c+l,d+f,p+m,v+S).normalize();else if(t===wr)r[5].setComponents(l,f,m,S).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Bn.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Bn.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Bn)}intersectsSprite(e){Bn.center.set(0,0,0);let t=Sp.distanceTo(e.center);return Bn.radius=.7071067811865476+t,Bn.applyMatrix4(e.matrixWorld),this.intersectsSphere(Bn)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(jo.x=r.normal.x>0?e.max.x:e.min.x,jo.y=r.normal.y>0?e.max.y:e.min.y,jo.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(jo)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var Os=class extends Wt{constructor(e=[],t=Fn,n,r,s,o,a,l,c,u){super(e,t,n,r,s,o,a,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},ai=class extends Wt{constructor(e,t,n,r,s,o,a,l,c){super(e,t,n,r,s,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Hi=class extends Wt{constructor(e,t,n=Ci,r,s,o,a=Qt,l=Qt,c,u=Di,h=1){if(u!==Di&&u!==Hn)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:e,height:t,depth:h};super(f,r,s,o,a,l,u,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Nr(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},Ta=class extends Hi{constructor(e,t=Ci,n=Fn,r,s,o=Qt,a=Qt,l,c=Di){let u={width:e,height:e,depth:1},h=[u,u,u,u,u,u];super(e,e,t,n,r,s,o,a,l,c),this.image=h,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Vs=class extends Wt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},ht=class i extends Lt{constructor(e=1,t=1,n=1,r=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:s,depthSegments:o};let a=this;r=Math.floor(r),s=Math.floor(s),o=Math.floor(o);let l=[],c=[],u=[],h=[],f=0,d=0;b("z","y","x",-1,-1,n,t,e,o,s,0),b("z","y","x",1,-1,n,t,-e,o,s,1),b("x","z","y",1,1,e,n,t,r,o,2),b("x","z","y",1,-1,e,n,-t,r,o,3),b("x","y","z",1,-1,e,t,n,r,s,4),b("x","y","z",-1,-1,e,t,-n,r,s,5),this.setIndex(l),this.setAttribute("position",new ct(c,3)),this.setAttribute("normal",new ct(u,3)),this.setAttribute("uv",new ct(h,2));function b(g,m,p,_,I,S,v,E,$,x,M){let A=S/$,R=v/x,P=S/2,U=v/2,Q=E/2,V=$+1,D=x+1,j=0,ae=0,be=new H;for(let N=0;N<D;N++){let oe=N*R-U;for(let ne=0;ne<V;ne++){let me=ne*A-P;be[g]=me*_,be[m]=oe*I,be[p]=Q,c.push(be.x,be.y,be.z),be[g]=0,be[m]=0,be[p]=E>0?1:-1,u.push(be.x,be.y,be.z),h.push(ne/$),h.push(1-N/x),j+=1}}for(let N=0;N<x;N++)for(let oe=0;oe<$;oe++){let ne=f+oe+V*N,me=f+oe+V*(N+1),ke=f+(oe+1)+V*(N+1),X=f+(oe+1)+V*N;l.push(ne,me,X),l.push(me,ke,X),ae+=6}a.addGroup(d,ae,M),d+=ae,f+=j}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var Gs=class i extends Lt{constructor(e=1,t=32,n=0,r=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:r},t=Math.max(3,t);let s=[],o=[],a=[],l=[],c=new H,u=new Se;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let h=0,f=3;h<=t;h++,f+=3){let d=n+h/t*r;c.x=e*Math.cos(d),c.y=e*Math.sin(d),o.push(c.x,c.y,c.z),a.push(0,0,1),u.x=(o[f]/e+1)/2,u.y=(o[f+1]/e+1)/2,l.push(u.x,u.y)}for(let h=1;h<=t;h++)s.push(h,h+1,0);this.setIndex(s),this.setAttribute("position",new ct(o,3)),this.setAttribute("normal",new ct(a,3)),this.setAttribute("uv",new ct(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}},dt=class i extends Lt{constructor(e=1,t=1,n=1,r=32,s=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:s,openEnded:o,thetaStart:a,thetaLength:l};let c=this;r=Math.floor(r),s=Math.floor(s);let u=[],h=[],f=[],d=[],b=0,g=[],m=n/2,p=0;_(),o===!1&&(e>0&&I(!0),t>0&&I(!1)),this.setIndex(u),this.setAttribute("position",new ct(h,3)),this.setAttribute("normal",new ct(f,3)),this.setAttribute("uv",new ct(d,2));function _(){let S=new H,v=new H,E=0,$=(t-e)/n;for(let x=0;x<=s;x++){let M=[],A=x/s,R=A*(t-e)+e;for(let P=0;P<=r;P++){let U=P/r,Q=U*l+a,V=Math.sin(Q),D=Math.cos(Q);v.x=R*V,v.y=-A*n+m,v.z=R*D,h.push(v.x,v.y,v.z),S.set(V,$,D).normalize(),f.push(S.x,S.y,S.z),d.push(U,1-A),M.push(b++)}g.push(M)}for(let x=0;x<r;x++)for(let M=0;M<s;M++){let A=g[M][x],R=g[M+1][x],P=g[M+1][x+1],U=g[M][x+1];(e>0||M!==0)&&(u.push(A,R,U),E+=3),(t>0||M!==s-1)&&(u.push(R,P,U),E+=3)}c.addGroup(p,E,0),p+=E}function I(S){let v=b,E=new Se,$=new H,x=0,M=S===!0?e:t,A=S===!0?1:-1;for(let P=1;P<=r;P++)h.push(0,m*A,0),f.push(0,A,0),d.push(.5,.5),b++;let R=b;for(let P=0;P<=r;P++){let Q=P/r*l+a,V=Math.cos(Q),D=Math.sin(Q);$.x=M*D,$.y=m*A,$.z=M*V,h.push($.x,$.y,$.z),f.push(0,A,0),E.x=V*.5+.5,E.y=D*.5*A+.5,d.push(E.x,E.y),b++}for(let P=0;P<r;P++){let U=v+P,Q=R+P;S===!0?u.push(Q,Q+1,U):u.push(Q+1,Q,U),x+=3}c.addGroup(p,x,S===!0?1:2),p+=x}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var mi=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){qe("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,r=this.getPoint(0),s=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),s+=n.distanceTo(r),t.push(s),r=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),r=0,s=n.length,o;t?o=t:o=e*n[s-1];let a=0,l=s-1,c;for(;a<=l;)if(r=Math.floor(a+(l-a)/2),c=n[r]-o,c<0)a=r+1;else if(c>0)l=r-1;else{l=r;break}if(r=l,n[r]===o)return r/(s-1);let u=n[r],f=n[r+1]-u,d=(o-u)/f;return(r+d)/(s-1)}getTangent(e,t){let r=e-1e-4,s=e+1e-4;r<0&&(r=0),s>1&&(s=1);let o=this.getPoint(r),a=this.getPoint(s),l=t||(o.isVector2?new Se:new H);return l.copy(a).sub(o).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new H,r=[],s=[],o=[],a=new H,l=new rt;for(let d=0;d<=e;d++){let b=d/e;r[d]=this.getTangentAt(b,new H)}s[0]=new H,o[0]=new H;let c=Number.MAX_VALUE,u=Math.abs(r[0].x),h=Math.abs(r[0].y),f=Math.abs(r[0].z);u<=c&&(c=u,n.set(1,0,0)),h<=c&&(c=h,n.set(0,1,0)),f<=c&&n.set(0,0,1),a.crossVectors(r[0],n).normalize(),s[0].crossVectors(r[0],a),o[0].crossVectors(r[0],s[0]);for(let d=1;d<=e;d++){if(s[d]=s[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(r[d-1],r[d]),a.length()>Number.EPSILON){a.normalize();let b=Math.acos(it(r[d-1].dot(r[d]),-1,1));s[d].applyMatrix4(l.makeRotationAxis(a,b))}o[d].crossVectors(r[d],s[d])}if(t===!0){let d=Math.acos(it(s[0].dot(s[e]),-1,1));d/=e,r[0].dot(a.crossVectors(s[0],s[e]))>0&&(d=-d);for(let b=1;b<=e;b++)s[b].applyMatrix4(l.makeRotationAxis(r[b],d*b)),o[b].crossVectors(r[b],s[b])}return{tangents:r,normals:s,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},Br=class extends mi{constructor(e=0,t=0,n=1,r=1,s=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=r,this.aStartAngle=s,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(e,t=new Se){let n=t,r=Math.PI*2,s=this.aEndAngle-this.aStartAngle,o=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=r;for(;s>r;)s-=r;s<Number.EPSILON&&(o?s=0:s=r),this.aClockwise===!0&&!o&&(s===r?s=-r:s=s-r);let a=this.aStartAngle+e*s,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let u=Math.cos(this.aRotation),h=Math.sin(this.aRotation),f=l-this.aX,d=c-this.aY;l=f*u-d*h+this.aX,c=f*h+d*u+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},ga=class extends Br{constructor(e,t,n,r,s,o){super(e,t,n,n,r,s,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Wl(){let i=0,e=0,t=0,n=0;function r(s,o,a,l){i=s,e=a,t=-3*s+3*o-2*a-l,n=2*s-2*o+a+l}return{initCatmullRom:function(s,o,a,l,c){r(o,a,c*(a-s),c*(l-o))},initNonuniformCatmullRom:function(s,o,a,l,c,u,h){let f=(o-s)/c-(a-s)/(c+u)+(a-o)/u,d=(a-o)/u-(l-o)/(u+h)+(l-a)/h;f*=u,d*=u,r(o,a,f,d)},calc:function(s){let o=s*s,a=o*s;return i+e*s+t*o+n*a}}}var uf=new H,ff=new H,Tl=new Wl,gl=new Wl,Ml=new Wl,wi=class extends mi{constructor(e=[],t=!1,n="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=r}getPoint(e,t=new H){let n=t,r=this.points,s=r.length,o=(s-(this.closed?0:1))*e,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/s)+1)*s:l===0&&a===s-1&&(a=s-2,l=1);let c,u;this.closed||a>0?c=r[(a-1)%s]:(ff.subVectors(r[0],r[1]).add(r[0]),c=ff);let h=r[a%s],f=r[(a+1)%s];if(this.closed||a+2<s?u=r[(a+2)%s]:(uf.subVectors(r[s-1],r[s-2]).add(r[s-1]),u=uf),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,b=Math.pow(c.distanceToSquared(h),d),g=Math.pow(h.distanceToSquared(f),d),m=Math.pow(f.distanceToSquared(u),d);g<1e-4&&(g=1),b<1e-4&&(b=g),m<1e-4&&(m=g),Tl.initNonuniformCatmullRom(c.x,h.x,f.x,u.x,b,g,m),gl.initNonuniformCatmullRom(c.y,h.y,f.y,u.y,b,g,m),Ml.initNonuniformCatmullRom(c.z,h.z,f.z,u.z,b,g,m)}else this.curveType==="catmullrom"&&(Tl.initCatmullRom(c.x,h.x,f.x,u.x,this.tension),gl.initCatmullRom(c.y,h.y,f.y,u.y,this.tension),Ml.initCatmullRom(c.z,h.z,f.z,u.z,this.tension));return n.set(Tl.calc(l),gl.calc(l),Ml.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(r.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let r=this.points[t];e.points.push(r.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(new H().fromArray(r))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function hf(i,e,t,n,r){let s=(n-e)*.5,o=(r-t)*.5,a=i*i,l=i*a;return(2*t-2*n+s+o)*l+(-3*t+3*n-2*s-o)*a+s*i+t}function Tp(i,e){let t=1-i;return t*t*e}function gp(i,e){return 2*(1-i)*i*e}function Mp(i,e){return i*i*e}function Rs(i,e,t,n){return Tp(i,e)+gp(i,t)+Mp(i,n)}function _p(i,e){let t=1-i;return t*t*t*e}function Ip(i,e){let t=1-i;return 3*t*t*i*e}function vp(i,e){return 3*(1-i)*i*i*e}function Ep(i,e){return i*i*i*e}function Us(i,e,t,n,r){return _p(i,e)+Ip(i,t)+vp(i,n)+Ep(i,r)}var qs=class extends mi{constructor(e=new Se,t=new Se,n=new Se,r=new Se){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new Se){let n=t,r=this.v0,s=this.v1,o=this.v2,a=this.v3;return n.set(Us(e,r.x,s.x,o.x,a.x),Us(e,r.y,s.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Ma=class extends mi{constructor(e=new H,t=new H,n=new H,r=new H){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new H){let n=t,r=this.v0,s=this.v1,o=this.v2,a=this.v3;return n.set(Us(e,r.x,s.x,o.x,a.x),Us(e,r.y,s.y,o.y,a.y),Us(e,r.z,s.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Ks=class extends mi{constructor(e=new Se,t=new Se){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Se){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Se){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},_a=class extends mi{constructor(e=new H,t=new H){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new H){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new H){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Bs=class extends mi{constructor(e=new Se,t=new Se,n=new Se){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new Se){let n=t,r=this.v0,s=this.v1,o=this.v2;return n.set(Rs(e,r.x,s.x,o.x),Rs(e,r.y,s.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Qs=class extends mi{constructor(e=new H,t=new H,n=new H){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new H){let n=t,r=this.v0,s=this.v1,o=this.v2;return n.set(Rs(e,r.x,s.x,o.x),Rs(e,r.y,s.y,o.y),Rs(e,r.z,s.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ds=class extends mi{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Se){let n=t,r=this.points,s=(r.length-1)*e,o=Math.floor(s),a=s-o,l=r[o===0?o:o-1],c=r[o],u=r[o>r.length-2?r.length-1:o+1],h=r[o>r.length-3?r.length-1:o+2];return n.set(hf(a,l.x,c.x,u.x,h.x),hf(a,l.y,c.y,u.y,h.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(r.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let r=this.points[t];e.points.push(r.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(new Se().fromArray(r))}return this}},Ia=Object.freeze({__proto__:null,ArcCurve:ga,CatmullRomCurve3:wi,CubicBezierCurve:qs,CubicBezierCurve3:Ma,EllipseCurve:Br,LineCurve:Ks,LineCurve3:_a,QuadraticBezierCurve:Bs,QuadraticBezierCurve3:Qs,SplineCurve:Ds}),va=class extends mi{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Ia[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),r=this.getCurveLengths(),s=0;for(;s<r.length;){if(r[s]>=n){let o=r[s]-n,a=this.curves[s],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,t)}s++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,r=this.curves.length;n<r;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let r=0,s=this.curves;r<s.length;r++){let o=s[r],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,l=o.getPoints(a);for(let c=0;c<l.length;c++){let u=l[c];n&&n.equals(u)||(t.push(u),n=u)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let r=e.curves[t];this.curves.push(r.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let r=this.curves[t];e.curves.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let r=e.curves[t];this.curves.push(new Ia[r.type]().fromJSON(r))}return this}},Ys=class extends va{constructor(e){super(),this.type="Path",this.currentPoint=new Se,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new Ks(this.currentPoint.clone(),new Se(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,r){let s=new Bs(this.currentPoint.clone(),new Se(e,t),new Se(n,r));return this.curves.push(s),this.currentPoint.set(n,r),this}bezierCurveTo(e,t,n,r,s,o){let a=new qs(this.currentPoint.clone(),new Se(e,t),new Se(n,r),new Se(s,o));return this.curves.push(a),this.currentPoint.set(s,o),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new Ds(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,r,s,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+a,t+l,n,r,s,o),this}absarc(e,t,n,r,s,o){return this.absellipse(e,t,n,n,r,s,o),this}ellipse(e,t,n,r,s,o,a,l){let c=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(e+c,t+u,n,r,s,o,a,l),this}absellipse(e,t,n,r,s,o,a,l){let c=new Br(e,t,n,r,s,o,a,l);if(this.curves.length>0){let h=c.getPoint(0);h.equals(this.currentPoint)||this.lineTo(h.x,h.y)}this.curves.push(c);let u=c.getPoint(1);return this.currentPoint.copy(u),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Qr=class extends Ys{constructor(e){super(e),this.uuid=Qi(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,r=this.holes.length;n<r;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let r=e.holes[t];this.holes.push(r.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let r=this.holes[t];e.holes.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let r=e.holes[t];this.holes.push(new Ys().fromJSON(r))}return this}};function yp(i,e,t=2){let n=e&&e.length,r=n?e[0]*t:i.length,s=oh(i,0,r,t,!0),o=[];if(!s||s.next===s.prev)return o;let a,l,c;if(n&&(s=kp(i,e,s,t)),i.length>80*t){a=i[0],l=i[1];let u=a,h=l;for(let f=t;f<r;f+=t){let d=i[f],b=i[f+1];d<a&&(a=d),b<l&&(l=b),d>u&&(u=d),b>h&&(h=b)}c=Math.max(u-a,h-l),c=c!==0?32767/c:0}return js(s,o,t,a,l,c,0),o}function oh(i,e,t,n,r){let s;if(r===Gp(i,e,t,n)>0)for(let o=e;o<t;o+=n)s=df(o/n|0,i[o],i[o+1],s);else for(let o=t-n;o>=e;o-=n)s=df(o/n|0,i[o],i[o+1],s);return s&&Dr(s,s.next)&&(Js(s),s=s.next),s}function Jn(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(Dr(t,t.next)||$t(t.prev,t,t.next)===0)){if(Js(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function js(i,e,t,n,r,s,o){if(!i)return;!o&&s&&Pp(i,n,r,s);let a=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(s?Up(i,n,r,s):Rp(i)){e.push(l.i,i.i,c.i),Js(i),i=c.next,a=c.next;continue}if(i=c,i===a){o?o===1?(i=$p(Jn(i),e),js(i,e,t,n,r,s,2)):o===2&&Ap(i,e,t,n,r,s):js(Jn(i),e,t,n,r,s,1);break}}}function Rp(i){let e=i.prev,t=i,n=i.next;if($t(e,t,n)>=0)return!1;let r=e.x,s=t.x,o=n.x,a=e.y,l=t.y,c=n.y,u=Math.min(r,s,o),h=Math.min(a,l,c),f=Math.max(r,s,o),d=Math.max(a,l,c),b=n.next;for(;b!==e;){if(b.x>=u&&b.x<=f&&b.y>=h&&b.y<=d&&vs(r,a,s,l,o,c,b.x,b.y)&&$t(b.prev,b,b.next)>=0)return!1;b=b.next}return!0}function Up(i,e,t,n){let r=i.prev,s=i,o=i.next;if($t(r,s,o)>=0)return!1;let a=r.x,l=s.x,c=o.x,u=r.y,h=s.y,f=o.y,d=Math.min(a,l,c),b=Math.min(u,h,f),g=Math.max(a,l,c),m=Math.max(u,h,f),p=Ul(d,b,e,t,n),_=Ul(g,m,e,t,n),I=i.prevZ,S=i.nextZ;for(;I&&I.z>=p&&S&&S.z<=_;){if(I.x>=d&&I.x<=g&&I.y>=b&&I.y<=m&&I!==r&&I!==o&&vs(a,u,l,h,c,f,I.x,I.y)&&$t(I.prev,I,I.next)>=0||(I=I.prevZ,S.x>=d&&S.x<=g&&S.y>=b&&S.y<=m&&S!==r&&S!==o&&vs(a,u,l,h,c,f,S.x,S.y)&&$t(S.prev,S,S.next)>=0))return!1;S=S.nextZ}for(;I&&I.z>=p;){if(I.x>=d&&I.x<=g&&I.y>=b&&I.y<=m&&I!==r&&I!==o&&vs(a,u,l,h,c,f,I.x,I.y)&&$t(I.prev,I,I.next)>=0)return!1;I=I.prevZ}for(;S&&S.z<=_;){if(S.x>=d&&S.x<=g&&S.y>=b&&S.y<=m&&S!==r&&S!==o&&vs(a,u,l,h,c,f,S.x,S.y)&&$t(S.prev,S,S.next)>=0)return!1;S=S.nextZ}return!0}function $p(i,e){let t=i;do{let n=t.prev,r=t.next.next;!Dr(n,r)&&ch(n,t,t.next,r)&&zs(n,r)&&zs(r,n)&&(e.push(n.i,t.i,r.i),Js(t),Js(t.next),t=i=r),t=t.next}while(t!==i);return Jn(t)}function Ap(i,e,t,n,r,s){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&Np(o,a)){let l=lh(o,a);o=Jn(o,o.next),l=Jn(l,l.next),js(o,e,t,n,r,s,0),js(l,e,t,n,r,s,0);return}a=a.next}o=o.next}while(o!==i)}function kp(i,e,t,n){let r=[];for(let s=0,o=e.length;s<o;s++){let a=e[s]*n,l=s<o-1?e[s+1]*n:i.length,c=oh(i,a,l,n,!1);c===c.next&&(c.steiner=!0),r.push(Cp(c))}r.sort(Xp);for(let s=0;s<r.length;s++)t=Fp(r[s],t);return t}function Xp(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),r=(e.next.y-e.y)/(e.next.x-e.x);t=n-r}return t}function Fp(i,e){let t=Hp(i,e);if(!t)return e;let n=lh(t,i);return Jn(n,n.next),Jn(t,t.next)}function Hp(i,e){let t=e,n=i.x,r=i.y,s=-1/0,o;if(Dr(i,t))return t;do{if(Dr(i,t.next))return t.next;if(r<=t.y&&r>=t.next.y&&t.next.y!==t.y){let h=t.x+(r-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(h<=n&&h>s&&(s=h,o=t.x<t.next.x?t:t.next,h===n))return o}t=t.next}while(t!==e);if(!o)return null;let a=o,l=o.x,c=o.y,u=1/0;t=o;do{if(n>=t.x&&t.x>=l&&n!==t.x&&ah(r<c?n:s,r,l,c,r<c?s:n,r,t.x,t.y)){let h=Math.abs(r-t.y)/(n-t.x);zs(t,i)&&(h<u||h===u&&(t.x>o.x||t.x===o.x&&wp(o,t)))&&(o=t,u=h)}t=t.next}while(t!==a);return o}function wp(i,e){return $t(i.prev,i,e.prev)<0&&$t(e.next,i,i.next)<0}function Pp(i,e,t,n){let r=i;do r.z===0&&(r.z=Ul(r.x,r.y,e,t,n)),r.prevZ=r.prev,r.nextZ=r.next,r=r.next;while(r!==i);r.prevZ.nextZ=null,r.prevZ=null,Lp(r)}function Lp(i){let e,t=1;do{let n=i,r;i=null;let s=null;for(e=0;n;){e++;let o=n,a=0;for(let c=0;c<t&&(a++,o=o.nextZ,!!o);c++);let l=t;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||n.z<=o.z)?(r=n,n=n.nextZ,a--):(r=o,o=o.nextZ,l--),s?s.nextZ=r:i=r,r.prevZ=s,s=r;n=o}s.nextZ=null,t*=2}while(e>1);return i}function Ul(i,e,t,n,r){return i=(i-t)*r|0,e=(e-n)*r|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function Cp(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function ah(i,e,t,n,r,s,o,a){return(r-o)*(e-a)>=(i-o)*(s-a)&&(i-o)*(n-a)>=(t-o)*(e-a)&&(t-o)*(s-a)>=(r-o)*(n-a)}function vs(i,e,t,n,r,s,o,a){return!(i===o&&e===a)&&ah(i,e,t,n,r,s,o,a)}function Np(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!Op(i,e)&&(zs(i,e)&&zs(e,i)&&Vp(i,e)&&($t(i.prev,i,e.prev)||$t(i,e.prev,e))||Dr(i,e)&&$t(i.prev,i,i.next)>0&&$t(e.prev,e,e.next)>0)}function $t(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function Dr(i,e){return i.x===e.x&&i.y===e.y}function ch(i,e,t,n){let r=Jo($t(i,e,t)),s=Jo($t(i,e,n)),o=Jo($t(t,n,i)),a=Jo($t(t,n,e));return!!(r!==s&&o!==a||r===0&&zo(i,t,e)||s===0&&zo(i,n,e)||o===0&&zo(t,i,n)||a===0&&zo(t,e,n))}function zo(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function Jo(i){return i>0?1:i<0?-1:0}function Op(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&ch(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function zs(i,e){return $t(i.prev,i,i.next)<0?$t(i,e,i.next)>=0&&$t(i,i.prev,e)>=0:$t(i,e,i.prev)<0||$t(i,i.next,e)<0}function Vp(i,e){let t=i,n=!1,r=(i.x+e.x)/2,s=(i.y+e.y)/2;do t.y>s!=t.next.y>s&&t.next.y!==t.y&&r<(t.next.x-t.x)*(s-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function lh(i,e){let t=$l(i.i,i.x,i.y),n=$l(e.i,e.x,e.y),r=i.next,s=e.prev;return i.next=e,e.prev=i,t.next=r,r.prev=t,n.next=t,t.prev=n,s.next=n,n.prev=s,n}function df(i,e,t,n){let r=$l(i,e,t);return n?(r.next=n.next,r.prev=n,n.next.prev=r,n.next=r):(r.prev=r,r.next=r),r}function Js(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function $l(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Gp(i,e,t,n){let r=0;for(let s=e,o=t-n;s<t;s+=n)r+=(i[o]-i[s])*(i[s+1]+i[o+1]),o=s;return r}var Al=class{static triangulate(e,t,n=2){return yp(e,t,n)}},Dn=class i{static area(e){let t=e.length,n=0;for(let r=t-1,s=0;s<t;r=s++)n+=e[r].x*e[s].y-e[s].x*e[r].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],r=[],s=[];pf(e),mf(n,e);let o=e.length;t.forEach(pf);for(let l=0;l<t.length;l++)r.push(o),o+=t[l].length,mf(n,t[l]);let a=Al.triangulate(n,r);for(let l=0;l<a.length;l+=3)s.push(a.slice(l,l+3));return s}};function pf(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function mf(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var Zs=class i extends Lt{constructor(e=new Qr([new Se(.5,.5),new Se(-.5,.5),new Se(-.5,-.5),new Se(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,r=[],s=[];for(let a=0,l=e.length;a<l;a++){let c=e[a];o(c)}this.setAttribute("position",new ct(r,3)),this.setAttribute("uv",new ct(s,2)),this.computeVertexNormals();function o(a){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,u=t.steps!==void 0?t.steps:1,h=t.depth!==void 0?t.depth:1,f=t.bevelEnabled!==void 0?t.bevelEnabled:!0,d=t.bevelThickness!==void 0?t.bevelThickness:.2,b=t.bevelSize!==void 0?t.bevelSize:d-.1,g=t.bevelOffset!==void 0?t.bevelOffset:0,m=t.bevelSegments!==void 0?t.bevelSegments:3,p=t.extrudePath,_=t.UVGenerator!==void 0?t.UVGenerator:qp,I,S=!1,v,E,$,x;if(p){I=p.getSpacedPoints(u),S=!0,f=!1;let O=p.isCatmullRomCurve3?p.closed:!1;v=p.computeFrenetFrames(u,O),E=new H,$=new H,x=new H}f||(m=0,d=0,b=0,g=0);let M=a.extractPoints(c),A=M.shape,R=M.holes;if(!Dn.isClockWise(A)){A=A.reverse();for(let O=0,Z=R.length;O<Z;O++){let K=R[O];Dn.isClockWise(K)&&(R[O]=K.reverse())}}function U(O){let K=10000000000000001e-36,ce=O[0];for(let he=1;he<=O.length;he++){let Me=he%O.length,Xe=O[Me],fe=Xe.x-ce.x,ge=Xe.y-ce.y,w=fe*fe+ge*ge,We=Math.max(Math.abs(Xe.x),Math.abs(Xe.y),Math.abs(ce.x),Math.abs(ce.y)),De=K*We*We;if(w<=De){O.splice(Me,1),he--;continue}ce=Xe}}U(A),R.forEach(U);let Q=R.length,V=A;for(let O=0;O<Q;O++){let Z=R[O];A=A.concat(Z)}function D(O,Z,K){return Z||Ke("ExtrudeGeometry: vec does not exist"),O.clone().addScaledVector(Z,K)}let j=A.length;function ae(O,Z,K){let ce,he,Me,Xe=O.x-Z.x,fe=O.y-Z.y,ge=K.x-O.x,w=K.y-O.y,We=Xe*Xe+fe*fe,De=Xe*w-fe*ge;if(Math.abs(De)>Number.EPSILON){let k=Math.sqrt(We),T=Math.sqrt(ge*ge+w*w),Y=Z.x-fe/k,te=Z.y+Xe/k,le=K.x-w/T,Te=K.y+ge/T,_e=((le-Y)*w-(Te-te)*ge)/(Xe*w-fe*ge);ce=Y+Xe*_e-O.x,he=te+fe*_e-O.y;let ue=ce*ce+he*he;if(ue<=2)return new Se(ce,he);Me=Math.sqrt(ue/2)}else{let k=!1;Xe>Number.EPSILON?ge>Number.EPSILON&&(k=!0):Xe<-Number.EPSILON?ge<-Number.EPSILON&&(k=!0):Math.sign(fe)===Math.sign(w)&&(k=!0),k?(ce=-fe,he=Xe,Me=Math.sqrt(We)):(ce=Xe,he=fe,Me=Math.sqrt(We/2))}return new Se(ce/Me,he/Me)}let be=[];for(let O=0,Z=V.length,K=Z-1,ce=O+1;O<Z;O++,K++,ce++)K===Z&&(K=0),ce===Z&&(ce=0),be[O]=ae(V[O],V[K],V[ce]);let N=[],oe,ne=be.concat();for(let O=0,Z=Q;O<Z;O++){let K=R[O];oe=[];for(let ce=0,he=K.length,Me=he-1,Xe=ce+1;ce<he;ce++,Me++,Xe++)Me===he&&(Me=0),Xe===he&&(Xe=0),oe[ce]=ae(K[ce],K[Me],K[Xe]);N.push(oe),ne=ne.concat(oe)}let me;if(m===0)me=Dn.triangulateShape(V,R);else{let O=[],Z=[];for(let K=0;K<m;K++){let ce=K/m,he=d*Math.cos(ce*Math.PI/2),Me=b*Math.sin(ce*Math.PI/2)+g;for(let Xe=0,fe=V.length;Xe<fe;Xe++){let ge=D(V[Xe],be[Xe],Me);ie(ge.x,ge.y,-he),ce===0&&O.push(ge)}for(let Xe=0,fe=Q;Xe<fe;Xe++){let ge=R[Xe];oe=N[Xe];let w=[];for(let We=0,De=ge.length;We<De;We++){let k=D(ge[We],oe[We],Me);ie(k.x,k.y,-he),ce===0&&w.push(k)}ce===0&&Z.push(w)}}me=Dn.triangulateShape(O,Z)}let ke=me.length,X=b+g;for(let O=0;O<j;O++){let Z=f?D(A[O],ne[O],X):A[O];S?($.copy(v.normals[0]).multiplyScalar(Z.x),E.copy(v.binormals[0]).multiplyScalar(Z.y),x.copy(I[0]).add($).add(E),ie(x.x,x.y,x.z)):ie(Z.x,Z.y,0)}for(let O=1;O<=u;O++)for(let Z=0;Z<j;Z++){let K=f?D(A[Z],ne[Z],X):A[Z];S?($.copy(v.normals[O]).multiplyScalar(K.x),E.copy(v.binormals[O]).multiplyScalar(K.y),x.copy(I[O]).add($).add(E),ie(x.x,x.y,x.z)):ie(K.x,K.y,h/u*O)}for(let O=m-1;O>=0;O--){let Z=O/m,K=d*Math.cos(Z*Math.PI/2),ce=b*Math.sin(Z*Math.PI/2)+g;for(let he=0,Me=V.length;he<Me;he++){let Xe=D(V[he],be[he],ce);ie(Xe.x,Xe.y,h+K)}for(let he=0,Me=R.length;he<Me;he++){let Xe=R[he];oe=N[he];for(let fe=0,ge=Xe.length;fe<ge;fe++){let w=D(Xe[fe],oe[fe],ce);S?ie(w.x,w.y+I[u-1].y,I[u-1].x+K):ie(w.x,w.y,h+K)}}}F(),J();function F(){let O=r.length/3;if(f){let Z=0,K=j*Z;for(let ce=0;ce<ke;ce++){let he=me[ce];z(he[2]+K,he[1]+K,he[0]+K)}Z=u+m*2,K=j*Z;for(let ce=0;ce<ke;ce++){let he=me[ce];z(he[0]+K,he[1]+K,he[2]+K)}}else{for(let Z=0;Z<ke;Z++){let K=me[Z];z(K[2],K[1],K[0])}for(let Z=0;Z<ke;Z++){let K=me[Z];z(K[0]+j*u,K[1]+j*u,K[2]+j*u)}}n.addGroup(O,r.length/3-O,0)}function J(){let O=r.length/3,Z=0;C(V,Z),Z+=V.length;for(let K=0,ce=R.length;K<ce;K++){let he=R[K];C(he,Z),Z+=he.length}n.addGroup(O,r.length/3-O,1)}function C(O,Z){let K=O.length;for(;--K>=0;){let ce=K,he=K-1;he<0&&(he=O.length-1);for(let Me=0,Xe=u+m*2;Me<Xe;Me++){let fe=j*Me,ge=j*(Me+1),w=Z+ce+fe,We=Z+he+fe,De=Z+he+ge,k=Z+ce+ge;se(w,We,De,k)}}}function ie(O,Z,K){l.push(O),l.push(Z),l.push(K)}function z(O,Z,K){L(O),L(Z),L(K);let ce=r.length/3,he=_.generateTopUV(n,r,ce-3,ce-2,ce-1);q(he[0]),q(he[1]),q(he[2])}function se(O,Z,K,ce){L(O),L(Z),L(ce),L(Z),L(K),L(ce);let he=r.length/3,Me=_.generateSideWallUV(n,r,he-6,he-3,he-2,he-1);q(Me[0]),q(Me[1]),q(Me[3]),q(Me[1]),q(Me[2]),q(Me[3])}function L(O){r.push(l[O*3+0]),r.push(l[O*3+1]),r.push(l[O*3+2])}function q(O){s.push(O.x),s.push(O.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return Kp(t,n,e)}static fromJSON(e,t){let n=[];for(let s=0,o=e.shapes.length;s<o;s++){let a=t[e.shapes[s]];n.push(a)}let r=e.options.extrudePath;return r!==void 0&&(e.options.extrudePath=new Ia[r.type]().fromJSON(r)),new i(n,e.options)}},qp={generateTopUV:function(i,e,t,n,r){let s=e[t*3],o=e[t*3+1],a=e[n*3],l=e[n*3+1],c=e[r*3],u=e[r*3+1];return[new Se(s,o),new Se(a,l),new Se(c,u)]},generateSideWallUV:function(i,e,t,n,r,s){let o=e[t*3],a=e[t*3+1],l=e[t*3+2],c=e[n*3],u=e[n*3+1],h=e[n*3+2],f=e[r*3],d=e[r*3+1],b=e[r*3+2],g=e[s*3],m=e[s*3+1],p=e[s*3+2];return Math.abs(a-u)<Math.abs(o-c)?[new Se(o,1-l),new Se(c,1-h),new Se(f,1-b),new Se(g,1-p)]:[new Se(a,1-l),new Se(u,1-h),new Se(d,1-b),new Se(m,1-p)]}};function Kp(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,r=i.length;n<r;n++){let s=i[n];t.shapes.push(s.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var Zn=class i extends Lt{constructor(e=[new Se(0,-.5),new Se(.5,0),new Se(0,.5)],t=12,n=0,r=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:r},t=Math.floor(t),r=it(r,0,Math.PI*2);let s=[],o=[],a=[],l=[],c=[],u=1/t,h=new H,f=new Se,d=new H,b=new H,g=new H,m=0,p=0;for(let _=0;_<=e.length-1;_++)switch(_){case 0:m=e[_+1].x-e[_].x,p=e[_+1].y-e[_].y,d.x=p*1,d.y=-m,d.z=p*0,g.copy(d),d.normalize(),l.push(d.x,d.y,d.z);break;case e.length-1:l.push(g.x,g.y,g.z);break;default:m=e[_+1].x-e[_].x,p=e[_+1].y-e[_].y,d.x=p*1,d.y=-m,d.z=p*0,b.copy(d),d.x+=g.x,d.y+=g.y,d.z+=g.z,d.normalize(),l.push(d.x,d.y,d.z),g.copy(b)}for(let _=0;_<=t;_++){let I=n+_*u*r,S=Math.sin(I),v=Math.cos(I);for(let E=0;E<=e.length-1;E++){h.x=e[E].x*S,h.y=e[E].y,h.z=e[E].x*v,o.push(h.x,h.y,h.z),f.x=_/t,f.y=E/(e.length-1),a.push(f.x,f.y);let $=l[3*E+0]*S,x=l[3*E+1],M=l[3*E+0]*v;c.push($,x,M)}}for(let _=0;_<t;_++)for(let I=0;I<e.length-1;I++){let S=I+_*e.length,v=S,E=S+e.length,$=S+e.length+1,x=S+1;s.push(v,E,x),s.push($,x,E)}this.setIndex(s),this.setAttribute("position",new ct(o,3)),this.setAttribute("uv",new ct(a,2)),this.setAttribute("normal",new ct(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.points,e.segments,e.phiStart,e.phiLength)}};var Rt=class i extends Lt{constructor(e=1,t=1,n=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let s=e/2,o=t/2,a=Math.floor(n),l=Math.floor(r),c=a+1,u=l+1,h=e/a,f=t/l,d=[],b=[],g=[],m=[];for(let p=0;p<u;p++){let _=p*f-o;for(let I=0;I<c;I++){let S=I*h-s;b.push(S,-_,0),g.push(0,0,1),m.push(I/a),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let _=0;_<a;_++){let I=_+c*p,S=_+c*(p+1),v=_+1+c*(p+1),E=_+1+c*p;d.push(I,S,E),d.push(S,v,E)}this.setIndex(d),this.setAttribute("position",new ct(b,3)),this.setAttribute("normal",new ct(g,3)),this.setAttribute("uv",new ct(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};var ci=class i extends Lt{constructor(e=1,t=.4,n=12,r=48,s=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:r,arc:s,thetaStart:o,thetaLength:a},n=Math.floor(n),r=Math.floor(r);let l=[],c=[],u=[],h=[],f=new H,d=new H,b=new H;for(let g=0;g<=n;g++){let m=o+g/n*a;for(let p=0;p<=r;p++){let _=p/r*s;d.x=(e+t*Math.cos(m))*Math.cos(_),d.y=(e+t*Math.cos(m))*Math.sin(_),d.z=t*Math.sin(m),c.push(d.x,d.y,d.z),f.x=e*Math.cos(_),f.y=e*Math.sin(_),b.subVectors(d,f).normalize(),u.push(b.x,b.y,b.z),h.push(p/r),h.push(g/n)}}for(let g=1;g<=n;g++)for(let m=1;m<=r;m++){let p=(r+1)*g+m-1,_=(r+1)*(g-1)+m-1,I=(r+1)*(g-1)+m,S=(r+1)*g+m;l.push(p,_,S),l.push(_,I,S)}this.setIndex(l),this.setAttribute("position",new ct(c,3)),this.setAttribute("normal",new ct(u,3)),this.setAttribute("uv",new ct(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}};var Zi=class i extends Lt{constructor(e=new Qs(new H(-1,-1,0),new H(-1,1,0),new H(1,1,0)),t=64,n=1,r=8,s=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:r,closed:s};let o=e.computeFrenetFrames(t,s);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new H,l=new H,c=new Se,u=new H,h=[],f=[],d=[],b=[];g(),this.setIndex(b),this.setAttribute("position",new ct(h,3)),this.setAttribute("normal",new ct(f,3)),this.setAttribute("uv",new ct(d,2));function g(){for(let I=0;I<t;I++)m(I);m(s===!1?t:0),_(),p()}function m(I){u=e.getPointAt(I/t,u);let S=o.normals[I],v=o.binormals[I];for(let E=0;E<=r;E++){let $=E/r*Math.PI*2,x=Math.sin($),M=-Math.cos($);l.x=M*S.x+x*v.x,l.y=M*S.y+x*v.y,l.z=M*S.z+x*v.z,l.normalize(),f.push(l.x,l.y,l.z),a.x=u.x+n*l.x,a.y=u.y+n*l.y,a.z=u.z+n*l.z,h.push(a.x,a.y,a.z)}}function p(){for(let I=1;I<=t;I++)for(let S=1;S<=r;S++){let v=(r+1)*(I-1)+(S-1),E=(r+1)*I+(S-1),$=(r+1)*I+S,x=(r+1)*(I-1)+S;b.push(v,E,x),b.push(E,$,x)}}function _(){for(let I=0;I<=t;I++)for(let S=0;S<=r;S++)c.x=I/t,c.y=S/r,d.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new i(new Ia[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};function ir(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let r=i[t][n];if(bf(r))r.isRenderTargetTexture?(qe("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=r.clone();else if(Array.isArray(r))if(bf(r[0])){let s=[];for(let o=0,a=r.length;o<a;o++)s[o]=r[o].clone();e[t][n]=s}else e[t][n]=r.slice();else e[t][n]=r}}return e}function ni(i){let e={};for(let t=0;t<i.length;t++){let n=ir(i[t]);for(let r in n)e[r]=n[r]}return e}function bf(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Bp(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function eu(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:nt.workingColorSpace}var uh={clone:ir,merge:ni},Qp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Dp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Ut=class extends Ji{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Qp,this.fragmentShader=Dp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=ir(e.uniforms),this.uniformsGroups=Bp(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let r in this.uniforms){let o=this.uniforms[r].value;o&&o.isTexture?t.uniforms[r]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[r]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[r]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[r]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[r]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[r]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[r]={type:"m4",value:o.toArray()}:t.uniforms[r]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let r in this.extensions)this.extensions[r]===!0&&(n[r]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let r=e.uniforms[n];switch(this.uniforms[n]={},r.type){case"t":this.uniforms[n].value=t[r.value]||null;break;case"c":this.uniforms[n].value=new Qe().setHex(r.value);break;case"v2":this.uniforms[n].value=new Se().fromArray(r.value);break;case"v3":this.uniforms[n].value=new H().fromArray(r.value);break;case"v4":this.uniforms[n].value=new yt().fromArray(r.value);break;case"m3":this.uniforms[n].value=new Ye().fromArray(r.value);break;case"m4":this.uniforms[n].value=new rt().fromArray(r.value);break;default:this.uniforms[n].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Ea=class extends Ut{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Yt=class extends Ji{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Qe(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Qe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=uo,this.normalScale=new Se(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ji,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var dn=class extends Ji{constructor(e){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new Qe(16777215),this.specular=new Qe(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Qe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=uo,this.normalScale=new Se(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ji,this.combine=Va,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.specular.copy(e.specular),this.shininess=e.shininess,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var ya=class extends Ji{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Qf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Ra=class extends Ji{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Zo(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}var An=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],s=t[n-1];i:{e:{let o;t:{n:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<s)break n;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(s=r,r=t[++n],e<r)break e}o=t.length;break t}if(!(e>=s)){let a=t[1];e<a&&(n=2,s=a);for(let l=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(r=s,s=t[--n-1],e>=s)break e}o=n,n=0;break t}break i}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(r=t[n],s=t[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,r)}return this.interpolate_(n,s,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,s=e*r;for(let o=0;o!==r;++o)t[o]=n[s+o];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Ua=class extends An{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:vl,endingEnd:vl}}intervalChanged_(e,t,n){let r=this.parameterPositions,s=e-2,o=e+1,a=r[s],l=r[o];if(a===void 0)switch(this.getSettings_().endingStart){case El:s=e,a=2*t-n;break;case yl:s=r.length-2,a=t+r[s]-r[s+1];break;default:s=e,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case El:o=e,l=2*n-t;break;case yl:o=1,l=n+r[1]-r[0];break;default:o=e-1,l=t}let c=(n-t)*.5,u=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-n),this._offsetPrev=s*u,this._offsetNext=o*u}interpolate_(e,t,n,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=this._offsetPrev,h=this._offsetNext,f=this._weightPrev,d=this._weightNext,b=(n-t)/(r-t),g=b*b,m=g*b,p=-f*m+2*f*g-f*b,_=(1+f)*m+(-1.5-2*f)*g+(-.5+f)*b+1,I=(-1-d)*m+(1.5+d)*g+.5*b,S=d*m-d*g;for(let v=0;v!==a;++v)s[v]=p*o[u+v]+_*o[c+v]+I*o[l+v]+S*o[h+v];return s}},$a=class extends An{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=(n-t)/(r-t),h=1-u;for(let f=0;f!==a;++f)s[f]=o[c+f]*h+o[l+f]*u;return s}},Aa=class extends An{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},ka=class extends An{interpolate_(e,t,n,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=this.inTangents,h=this.outTangents;if(!u||!h){let b=(n-t)/(r-t),g=1-b;for(let m=0;m!==a;++m)s[m]=o[c+m]*g+o[l+m]*b;return s}let f=a*2,d=e-1;for(let b=0;b!==a;++b){let g=o[c+b],m=o[l+b],p=d*f+b*2,_=h[p],I=h[p+1],S=e*f+b*2,v=u[S],E=u[S+1],$=(n-t)/(r-t),x,M,A,R,P;for(let U=0;U<8;U++){x=$*$,M=x*$,A=1-$,R=A*A,P=R*A;let V=P*t+3*R*$*_+3*A*x*v+M*r-n;if(Math.abs(V)<1e-10)break;let D=3*R*(_-t)+6*A*$*(v-_)+3*x*(r-v);if(Math.abs(D)<1e-10)break;$=$-V/D,$=Math.max(0,Math.min(1,$))}s[b]=P*g+3*R*$*I+3*A*x*E+M*m}return s}},bi=class{constructor(e,t,n,r){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Zo(t,this.TimeBufferType),this.values=Zo(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Zo(e.times,Array),values:Zo(e.values,Array)};let r=e.getInterpolation();r!==e.DefaultInterpolation&&(n.interpolation=r)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Aa(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new $a(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Ua(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new ka(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case $s:t=this.InterpolantFactoryMethodDiscrete;break;case da:t=this.InterpolantFactoryMethodLinear;break;case ta:t=this.InterpolantFactoryMethodSmooth;break;case Il:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return qe("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return $s;case this.InterpolantFactoryMethodLinear:return da;case this.InterpolantFactoryMethodSmooth:return ta;case this.InterpolantFactoryMethodBezier:return Il}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e}return this}trim(e,t){let n=this.times,r=n.length,s=0,o=r-1;for(;s!==r&&n[s]<e;)++s;for(;o!==-1&&n[o]>t;)--o;if(++o,s!==0||o!==r){s>=o&&(o=Math.max(o,1),s=o-1);let a=this.getValueSize();this.times=n.slice(s,o),this.values=this.values.slice(s*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(Ke("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,r=this.values,s=n.length;s===0&&(Ke("KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==s;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){Ke("KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){Ke("KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(r!==void 0&&Ld(r))for(let a=0,l=r.length;a!==l;++a){let c=r[a];if(isNaN(c)){Ke("KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===ta,s=e.length-1,o=1;for(let a=1;a<s;++a){let l=!1,c=e[a],u=e[a+1];if(c!==u&&(a!==1||c!==e[0]))if(r)l=!0;else{let h=a*n,f=h-n,d=h+n;for(let b=0;b!==n;++b){let g=t[h+b];if(g!==t[f+b]||g!==t[d+b]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let h=a*n,f=o*n;for(let d=0;d!==n;++d)t[f+d]=t[h+d]}++o}}if(s>0){e[o]=e[s];for(let a=s*n,l=o*n,c=0;c!==n;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,r=new n(this.name,e,t);return r.createInterpolant=this.createInterpolant,r}};bi.prototype.ValueTypeName="";bi.prototype.TimeBufferType=Float32Array;bi.prototype.ValueBufferType=Float32Array;bi.prototype.DefaultInterpolation=da;var kn=class extends bi{constructor(e,t,n){super(e,t,n)}};kn.prototype.ValueTypeName="bool";kn.prototype.ValueBufferType=Array;kn.prototype.DefaultInterpolation=$s;kn.prototype.InterpolantFactoryMethodLinear=void 0;kn.prototype.InterpolantFactoryMethodSmooth=void 0;var Xa=class extends bi{constructor(e,t,n,r){super(e,t,n,r)}};Xa.prototype.ValueTypeName="color";var Fa=class extends bi{constructor(e,t,n,r){super(e,t,n,r)}};Fa.prototype.ValueTypeName="number";var Ha=class extends An{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-t)/(r-t),c=e*a;for(let u=c+a;c!==u;c+=4)Mi.slerpFlat(s,0,o,c-a,o,c,l);return s}},Ws=class extends bi{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new Ha(this.times,this.values,this.getValueSize(),e)}};Ws.prototype.ValueTypeName="quaternion";Ws.prototype.InterpolantFactoryMethodSmooth=void 0;var Xn=class extends bi{constructor(e,t,n){super(e,t,n)}};Xn.prototype.ValueTypeName="string";Xn.prototype.ValueBufferType=Array;Xn.prototype.DefaultInterpolation=$s;Xn.prototype.InterpolantFactoryMethodLinear=void 0;Xn.prototype.InterpolantFactoryMethodSmooth=void 0;var wa=class extends bi{constructor(e,t,n,r){super(e,t,n,r)}};wa.prototype.ValueTypeName="vector";var ia={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(xf(i)||(this.files[i]=e))},get:function(i){if(this.enabled!==!1&&!xf(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function xf(i){try{let e=i.slice(i.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}var Pa=class{constructor(e,t,n){let r=this,s=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(u){a++,s===!1&&r.onStart!==void 0&&r.onStart(u,o,a),s=!0},this.itemEnd=function(u){o++,r.onProgress!==void 0&&r.onProgress(u,o,a),o===a&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(u){r.onError!==void 0&&r.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,h){return c.push(u,h),this},this.removeHandler=function(u){let h=c.indexOf(u);return h!==-1&&c.splice(h,2),this},this.getHandler=function(u){for(let h=0,f=c.length;h<f;h+=2){let d=c[h],b=c[h+1];if(d.global&&(d.lastIndex=0),d.test(u))return b}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},fh=new Pa,Yr=class{constructor(e){this.manager=e!==void 0?e:fh,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(r,s){n.load(e,r,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};Yr.DEFAULT_MATERIAL_NAME="__DEFAULT";var kr=new WeakMap,La=class extends Yr{constructor(e){super(e)}load(e,t,n,r){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let s=this,o=ia.get(`image:${e}`);if(o!==void 0){if(o.complete===!0)s.manager.itemStart(e),setTimeout(function(){t&&t(o),s.manager.itemEnd(e)},0);else{let h=kr.get(o);h===void 0&&(h=[],kr.set(o,h)),h.push({onLoad:t,onError:r})}return o}let a=Pr("img");function l(){u(),t&&t(this);let h=kr.get(this)||[];for(let f=0;f<h.length;f++){let d=h[f];d.onLoad&&d.onLoad(this)}kr.delete(this),s.manager.itemEnd(e)}function c(h){u(),r&&r(h),ia.remove(`image:${e}`);let f=kr.get(this)||[];for(let d=0;d<f.length;d++){let b=f[d];b.onError&&b.onError(h)}kr.delete(this),s.manager.itemError(e),s.manager.itemEnd(e)}function u(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),ia.add(`image:${e}`,a),s.manager.itemStart(e),a.src=e,a}};var eo=class extends Yr{constructor(e){super(e)}load(e,t,n,r){let s=new Wt,o=new La(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){s.image=a,s.needsUpdate=!0,t!==void 0&&t(s)},n,r),s}},jr=class extends It{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Qe(e),this.intensity=t}dispose(){this.dispatchEvent({type:"dispose"})}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},pn=class extends jr{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(It.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Qe(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},_l=new rt,Sf=new H,Tf=new H,Ca=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Se(512,512),this.mapType=ii,this.map=null,this.mapPass=null,this.matrix=new rt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Kr,this._frameExtents=new Se(1,1),this._viewportCount=1,this._viewports=[new yt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;Sf.setFromMatrixPosition(e.matrixWorld),t.position.copy(Sf),Tf.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Tf),t.updateMatrixWorld(),_l.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(_l,t.coordinateSystem,t.reversedDepth),t.coordinateSystem===wr||t.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(_l)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Wo=new H,ea=new Mi,qi=new H,Wn=class extends It{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new rt,this.projectionMatrix=new rt,this.projectionMatrixInverse=new rt,this.coordinateSystem=Fi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Wo,ea,qi),qi.x===1&&qi.y===1&&qi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Wo,ea,qi.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(Wo,ea,qi),qi.x===1&&qi.y===1&&qi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Wo,ea,qi.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},yn=new H,gf=new Se,Mf=new Se,Vt=class extends Wn{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Cr*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Es*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Cr*2*Math.atan(Math.tan(Es*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){yn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(yn.x,yn.y).multiplyScalar(-e/yn.z),yn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(yn.x,yn.y).multiplyScalar(-e/yn.z)}getViewSize(e,t){return this.getViewBounds(e,gf,Mf),t.subVectors(Mf,gf)}setViewOffset(e,t,n,r,s,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Es*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,s=-.5*r,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;s+=o.offsetX*r/l,t-=o.offsetY*n/c,r*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(s+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var kl=class extends Ca{constructor(){super(new Vt(90,1,.5,500)),this.isPointLightShadow=!0}},li=class extends jr{constructor(e,t,n=0,r=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=r,this.shadow=new kl}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},zr=class extends Wn{constructor(e=-1,t=1,n=1,r=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,s=n-e,o=n+e,a=r+t,l=r-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,o=s+c*this.view.width,a-=u*this.view.offsetY,l=a-u*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Xl=class extends Ca{constructor(){super(new zr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Pi=class extends jr{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(It.DEFAULT_UP),this.updateMatrix(),this.target=new It,this.shadow=new Xl}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var Xr=-90,Fr=1,Na=class extends It{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new Vt(Xr,Fr,e,t);r.layers=this.layers,this.add(r);let s=new Vt(Xr,Fr,e,t);s.layers=this.layers,this.add(s);let o=new Vt(Xr,Fr,e,t);o.layers=this.layers,this.add(o);let a=new Vt(Xr,Fr,e,t);a.layers=this.layers,this.add(a);let l=new Vt(Xr,Fr,e,t);l.layers=this.layers,this.add(l);let c=new Vt(Xr,Fr,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,s,o,a,l]=t;for(let c of t)this.remove(c);if(e===Fi)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===wr)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[s,o,a,l,c,u]=this.children,h=e.getRenderTarget(),f=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),b=e.xr.enabled;e.xr.enabled=!1;let g=n.texture.generateMipmaps;n.texture.generateMipmaps=!1;let m=!1;e.isWebGLRenderer===!0?m=e.state.buffers.depth.getReversed():m=e.reversedDepthBuffer,e.setRenderTarget(n,0,r),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(n,1,r),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,2,r),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,3,r),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,r),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.generateMipmaps=g,e.setRenderTarget(n,5,r),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),e.setRenderTarget(h,f,d),e.xr.enabled=b,n.texture.needsPMREMUpdate=!0}},Oa=class extends Vt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}};var tu="\\[\\]\\.:\\/",Yp=new RegExp("["+tu+"]","g"),iu="[^"+tu+"]",jp="[^"+tu.replace("\\.","")+"]",zp=/((?:WC+[\/:])*)/.source.replace("WC",iu),Jp=/(WCOD+)?/.source.replace("WCOD",jp),Zp=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",iu),Wp=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",iu),em=new RegExp("^"+zp+Jp+Zp+Wp+"$"),tm=["material","materials","bones","map"],Fl=class{constructor(e,t,n){let r=n||vt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,s=n.length;r!==s;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},vt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Yp,"")}static parseTrackName(e){let t=em.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let s=n.nodeName.substring(r+1);tm.indexOf(s)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=s)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(s){for(let o=0;o<s.length;o++){let a=s[o];if(a.name===t||a.uuid===t)return a;let l=n(a.children);if(l)return l}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,r=t.propertyName,s=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){qe("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){Ke("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){Ke("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){Ke("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===c){c=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){Ke("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){Ke("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){Ke("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){Ke("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[r];if(o===void 0){let c=t.nodeName;Ke("PropertyBinding: Trying to update property for track: "+c+"."+r+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(s!==void 0){if(r==="morphTargetInfluences"){if(!e.geometry){Ke("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){Ke("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=s}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=r;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};vt.Composite=Fl;vt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};vt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};vt.prototype.GetterByBindingType=[vt.prototype._getValue_direct,vt.prototype._getValue_array,vt.prototype._getValue_arrayElement,vt.prototype._getValue_toArray];vt.prototype.SetterByBindingTypeAndVersioning=[[vt.prototype._setValue_direct,vt.prototype._setValue_direct_setNeedsUpdate,vt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[vt.prototype._setValue_array,vt.prototype._setValue_array_setNeedsUpdate,vt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[vt.prototype._setValue_arrayElement,vt.prototype._setValue_arrayElement_setNeedsUpdate,vt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[vt.prototype._setValue_fromArray,vt.prototype._setValue_fromArray_setNeedsUpdate,vt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var FS=new Float32Array(1);var Hl=class i{static{i.prototype.isMatrix2=!0}constructor(e,t,n,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,r){let s=this.elements;return s[0]=e,s[2]=t,s[1]=n,s[3]=r,this}};function nu(i,e,t,n){let r=im(n);switch(t){case jl:return i*e;case ts:return i*e/r.components*r.byteLength;case Da:return i*e/r.components*r.byteLength;case wn:return i*e*2/r.components*r.byteLength;case Ya:return i*e*2/r.components*r.byteLength;case zl:return i*e*3/r.components*r.byteLength;case yi:return i*e*4/r.components*r.byteLength;case ja:return i*e*4/r.components*r.byteLength;case ro:case so:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case oo:case ao:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Ja:case Wa:return Math.max(i,16)*Math.max(e,8)/4;case za:case Za:return Math.max(i,8)*Math.max(e,8)/2;case ec:case tc:case nc:case rc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case ic:case co:case sc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case oc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case ac:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case cc:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case lc:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case uc:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case fc:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case hc:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case dc:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case pc:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case mc:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case bc:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case xc:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Sc:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Tc:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case gc:case Mc:case _c:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Ic:case vc:return Math.ceil(i/4)*Math.ceil(e/4)*8;case lo:case Ec:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function im(i){switch(i){case ii:case Bl:return{byteLength:1,components:1};case Wr:case Ql:case Ei:return{byteLength:2,components:1};case Ba:case Qa:return{byteLength:2,components:4};case Ci:case Ka:case vi:return{byteLength:4,components:1};case Dl:case Yl:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"185"}}));typeof window<"u"&&(window.__THREE__?qe("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="185");function Hh(){let i=null,e=!1,t=null,n=null;function r(s,o){t(s,o),n=i.requestAnimationFrame(r)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(r),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){i=s}}}function am(i){let e=new WeakMap;function t(a,l){let c=a.array,u=a.usage,h=c.byteLength,f=i.createBuffer();i.bindBuffer(l,f),i.bufferData(l,c,u),a.onUploadCallback();let d;if(c instanceof Float32Array)d=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)d=i.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=i.SHORT;else if(c instanceof Uint32Array)d=i.UNSIGNED_INT;else if(c instanceof Int32Array)d=i.INT;else if(c instanceof Int8Array)d=i.BYTE;else if(c instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:h}}function n(a,l,c){let u=l.array,h=l.updateRanges;if(i.bindBuffer(c,a),h.length===0)i.bufferSubData(c,0,u);else{h.sort((d,b)=>d.start-b.start);let f=0;for(let d=1;d<h.length;d++){let b=h[f],g=h[d];g.start<=b.start+b.count+1?b.count=Math.max(b.count,g.start+g.count-b.start):(++f,h[f]=g)}h.length=f+1;for(let d=0,b=h.length;d<b;d++){let g=h[d];i.bufferSubData(c,g.start*u.BYTES_PER_ELEMENT,u,g.start,g.count)}l.clearUpdateRanges()}l.onUploadCallback()}function r(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function s(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=e.get(a);l&&(i.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let u=e.get(a);(!u||u.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=e.get(a);if(c===void 0)e.set(a,t(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:r,remove:s,update:o}}var cm=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,lm=`#ifdef USE_ALPHAHASH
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
#endif`,um=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,fm=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,hm=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,dm=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,pm=`#ifdef USE_AOMAP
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
#endif`,mm=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,bm=`#ifdef USE_BATCHING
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
#endif`,xm=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Sm=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Tm=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,gm=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Mm=`#ifdef USE_IRIDESCENCE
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
#endif`,_m=`#ifdef USE_BUMPMAP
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
#endif`,Im=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,vm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Em=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,ym=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Rm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Um=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,$m=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Am=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,km=`#define PI 3.141592653589793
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
} // validated`,Xm=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Fm=`vec3 transformedNormal = objectNormal;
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
#endif`,Hm=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,wm=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Pm=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Lm=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Cm="gl_FragColor = linearToOutputTexel( gl_FragColor );",Nm=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Om=`#ifdef USE_ENVMAP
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
#endif`,Vm=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
#endif`,Gm=`#ifdef USE_ENVMAP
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
#endif`,qm=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Km=`#ifdef USE_ENVMAP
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
#endif`,Bm=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Qm=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Dm=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Ym=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,jm=`#ifdef USE_GRADIENTMAP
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
}`,zm=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Jm=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Zm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Wm=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,e0=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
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
#endif`,t0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,i0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,n0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,r0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,s0=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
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
#endif`,o0=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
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
		vec3 iridescenceFresnelDielectric;
		vec3 iridescenceFresnelMetallic;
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
	vec3 f0 = material.specularColorBlended;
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
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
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
vec3 BRDF_GGX_Multiscatter( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 singleScatter = BRDF_GGX( lightDir, viewDir, normal, material );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 dfgV = texture2D( dfgLUT, vec2( material.roughness, dotNV ) ).rg;
	vec2 dfgL = texture2D( dfgLUT, vec2( material.roughness, dotNL ) ).rg;
	vec3 FssEss_V = material.specularColorBlended * dfgV.x + material.specularF90 * dfgV.y;
	vec3 FssEss_L = material.specularColorBlended * dfgL.x + material.specularF90 * dfgL.y;
	float Ess_V = dfgV.x + dfgV.y;
	float Ess_L = dfgL.x + dfgL.y;
	float Ems_V = 1.0 - Ess_V;
	float Ems_L = 1.0 - Ess_L;
	vec3 Favg = material.specularColorBlended + ( 1.0 - material.specularColorBlended ) * 0.047619;
	vec3 Fms = FssEss_V * FssEss_L * Favg / ( 1.0 - Ems_V * Ems_L * Favg + EPSILON );
	float compensationFactor = Ems_V * Ems_L;
	vec3 multiScatter = Fms * compensationFactor;
	return singleScatter + multiScatter;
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
	reflectedLight.directSpecular += irradiance * BRDF_GGX_Multiscatter( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseContribution );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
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
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnelDielectric, material.roughness, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceFresnelMetallic, material.roughness, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( geometryNormal, geometryViewDir, material.diffuseColor, material.specularF90, material.roughness, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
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
}`,a0=`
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
		material.iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( material.iridescenceFresnelDielectric, material.iridescenceFresnelMetallic, material.metalness );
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
	#ifdef USE_LIGHT_PROBES_GRID
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		irradiance += getLightProbeGridIrradiance( probeWorldPos, probeWorldNormal );
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,c0=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_CUBE_UV )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
		#endif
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
#endif`,l0=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,u0=`#ifdef USE_LIGHT_PROBES_GRID
uniform highp sampler3D probesSH;
uniform vec3 probesMin;
uniform vec3 probesMax;
uniform vec3 probesResolution;
vec3 getLightProbeGridIrradiance( vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 resMinusOne = res - 1.0;
	vec3 probeSpacing = gridRange / resMinusOne;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.0, 1.0 );
	uvw = uvw * resMinusOne / res + 0.5 / res;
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
#endif`,f0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,h0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,d0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,p0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,m0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,b0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,x0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,S0=`#if defined( USE_POINTS_UV )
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
#endif`,T0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,g0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,M0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,_0=`#if defined( USE_MORPHCOLORS )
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
#endif`,v0=`#ifdef USE_MORPHTARGETS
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
#endif`,E0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,y0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,R0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,U0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,$0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,A0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,k0=`#ifdef USE_NORMALMAP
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
#endif`,X0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,F0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,H0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,w0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,P0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,L0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,C0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,N0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,O0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,V0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,G0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,q0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,K0=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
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
			shadowCoord.z += shadowBias;
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				float radius = shadowRadius * texelSize.x;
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
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float dp = ( shadowCameraNear * ( shadowCameraFar - viewSpaceZ ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
				dp -= shadowBias;
			#else
				float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
				dp += shadowBias;
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			vec2 sample0 = vogelDiskSample( 0, 5, phi );
			vec2 sample1 = vogelDiskSample( 1, 5, phi );
			vec2 sample2 = vogelDiskSample( 2, 5, phi );
			vec2 sample3 = vogelDiskSample( 3, 5, phi );
			vec2 sample4 = vogelDiskSample( 4, 5, phi );
			shadow = (
				texture( shadowMap, vec4( bd3D + ( tangent * sample0.x + bitangent * sample0.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample1.x + bitangent * sample1.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample2.x + bitangent * sample2.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample3.x + bitangent * sample3.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample4.x + bitangent * sample4.y ) * texelSize, dp ) )
			) * 0.2;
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
#endif`,B0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Q0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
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
#endif`,D0=`float getShadowMask() {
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
}`,Y0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,j0=`#ifdef USE_SKINNING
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
#endif`,z0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,J0=`#ifdef USE_SKINNING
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
#endif`,Z0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,W0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,e1=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,t1=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,i1=`#ifdef USE_TRANSMISSION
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
#endif`,n1=`#ifdef USE_TRANSMISSION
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
#endif`,r1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,s1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,o1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,a1=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,c1=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,l1=`uniform sampler2D t2D;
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
}`,u1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,f1=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,h1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,d1=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,p1=`#include <common>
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
}`,m1=`#if DEPTH_PACKING == 3200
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
}`,b1=`#define DISTANCE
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
}`,x1=`#define DISTANCE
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
}`,S1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,T1=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,g1=`uniform float scale;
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
}`,M1=`uniform vec3 diffuse;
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
}`,_1=`#include <common>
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
}`,I1=`uniform vec3 diffuse;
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
}`,v1=`#define LAMBERT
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
}`,E1=`#define LAMBERT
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
#include <cube_uv_reflection_fragment>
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
}`,y1=`#define MATCAP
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
}`,R1=`#define MATCAP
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
}`,U1=`#define NORMAL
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
}`,$1=`#define NORMAL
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
}`,A1=`#define PHONG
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
}`,k1=`#define PHONG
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
#include <cube_uv_reflection_fragment>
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
}`,X1=`#define STANDARD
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
}`,F1=`#define STANDARD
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
}`,H1=`#define TOON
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
}`,w1=`#define TOON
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
}`,P1=`uniform float size;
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
}`,L1=`uniform vec3 diffuse;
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
}`,C1=`#include <common>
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
}`,N1=`uniform vec3 color;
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
}`,O1=`uniform float rotation;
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
}`,V1=`uniform vec3 diffuse;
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
}`,et={alphahash_fragment:cm,alphahash_pars_fragment:lm,alphamap_fragment:um,alphamap_pars_fragment:fm,alphatest_fragment:hm,alphatest_pars_fragment:dm,aomap_fragment:pm,aomap_pars_fragment:mm,batching_pars_vertex:bm,batching_vertex:xm,begin_vertex:Sm,beginnormal_vertex:Tm,bsdfs:gm,iridescence_fragment:Mm,bumpmap_pars_fragment:_m,clipping_planes_fragment:Im,clipping_planes_pars_fragment:vm,clipping_planes_pars_vertex:Em,clipping_planes_vertex:ym,color_fragment:Rm,color_pars_fragment:Um,color_pars_vertex:$m,color_vertex:Am,common:km,cube_uv_reflection_fragment:Xm,defaultnormal_vertex:Fm,displacementmap_pars_vertex:Hm,displacementmap_vertex:wm,emissivemap_fragment:Pm,emissivemap_pars_fragment:Lm,colorspace_fragment:Cm,colorspace_pars_fragment:Nm,envmap_fragment:Om,envmap_common_pars_fragment:Vm,envmap_pars_fragment:Gm,envmap_pars_vertex:qm,envmap_physical_pars_fragment:e0,envmap_vertex:Km,fog_vertex:Bm,fog_pars_vertex:Qm,fog_fragment:Dm,fog_pars_fragment:Ym,gradientmap_pars_fragment:jm,lightmap_pars_fragment:zm,lights_lambert_fragment:Jm,lights_lambert_pars_fragment:Zm,lights_pars_begin:Wm,lights_toon_fragment:t0,lights_toon_pars_fragment:i0,lights_phong_fragment:n0,lights_phong_pars_fragment:r0,lights_physical_fragment:s0,lights_physical_pars_fragment:o0,lights_fragment_begin:a0,lights_fragment_maps:c0,lights_fragment_end:l0,lightprobes_pars_fragment:u0,logdepthbuf_fragment:f0,logdepthbuf_pars_fragment:h0,logdepthbuf_pars_vertex:d0,logdepthbuf_vertex:p0,map_fragment:m0,map_pars_fragment:b0,map_particle_fragment:x0,map_particle_pars_fragment:S0,metalnessmap_fragment:T0,metalnessmap_pars_fragment:g0,morphinstance_vertex:M0,morphcolor_vertex:_0,morphnormal_vertex:I0,morphtarget_pars_vertex:v0,morphtarget_vertex:E0,normal_fragment_begin:y0,normal_fragment_maps:R0,normal_pars_fragment:U0,normal_pars_vertex:$0,normal_vertex:A0,normalmap_pars_fragment:k0,clearcoat_normal_fragment_begin:X0,clearcoat_normal_fragment_maps:F0,clearcoat_pars_fragment:H0,iridescence_pars_fragment:w0,opaque_fragment:P0,packing:L0,premultiplied_alpha_fragment:C0,project_vertex:N0,dithering_fragment:O0,dithering_pars_fragment:V0,roughnessmap_fragment:G0,roughnessmap_pars_fragment:q0,shadowmap_pars_fragment:K0,shadowmap_pars_vertex:B0,shadowmap_vertex:Q0,shadowmask_pars_fragment:D0,skinbase_vertex:Y0,skinning_pars_vertex:j0,skinning_vertex:z0,skinnormal_vertex:J0,specularmap_fragment:Z0,specularmap_pars_fragment:W0,tonemapping_fragment:e1,tonemapping_pars_fragment:t1,transmission_fragment:i1,transmission_pars_fragment:n1,uv_pars_fragment:r1,uv_pars_vertex:s1,uv_vertex:o1,worldpos_vertex:a1,background_vert:c1,background_frag:l1,backgroundCube_vert:u1,backgroundCube_frag:f1,cube_vert:h1,cube_frag:d1,depth_vert:p1,depth_frag:m1,distance_vert:b1,distance_frag:x1,equirect_vert:S1,equirect_frag:T1,linedashed_vert:g1,linedashed_frag:M1,meshbasic_vert:_1,meshbasic_frag:I1,meshlambert_vert:v1,meshlambert_frag:E1,meshmatcap_vert:y1,meshmatcap_frag:R1,meshnormal_vert:U1,meshnormal_frag:$1,meshphong_vert:A1,meshphong_frag:k1,meshphysical_vert:X1,meshphysical_frag:F1,meshtoon_vert:H1,meshtoon_frag:w1,points_vert:P1,points_frag:L1,shadow_vert:C1,shadow_frag:N1,sprite_vert:O1,sprite_frag:V1},Ue={common:{diffuse:{value:new Qe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ye},alphaMap:{value:null},alphaMapTransform:{value:new Ye},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ye}},envmap:{envMap:{value:null},envMapRotation:{value:new Ye},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ye}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ye}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ye},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ye},normalScale:{value:new Se(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ye},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ye}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ye}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ye}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Qe(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:null},probesMin:{value:new H},probesMax:{value:new H},probesResolution:{value:new H}},points:{diffuse:{value:new Qe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ye},alphaTest:{value:0},uvTransform:{value:new Ye}},sprite:{diffuse:{value:new Qe(16777215)},opacity:{value:1},center:{value:new Se(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ye},alphaMap:{value:null},alphaMapTransform:{value:new Ye},alphaTest:{value:0}}},tn={basic:{uniforms:ni([Ue.common,Ue.specularmap,Ue.envmap,Ue.aomap,Ue.lightmap,Ue.fog]),vertexShader:et.meshbasic_vert,fragmentShader:et.meshbasic_frag},lambert:{uniforms:ni([Ue.common,Ue.specularmap,Ue.envmap,Ue.aomap,Ue.lightmap,Ue.emissivemap,Ue.bumpmap,Ue.normalmap,Ue.displacementmap,Ue.fog,Ue.lights,{emissive:{value:new Qe(0)},envMapIntensity:{value:1}}]),vertexShader:et.meshlambert_vert,fragmentShader:et.meshlambert_frag},phong:{uniforms:ni([Ue.common,Ue.specularmap,Ue.envmap,Ue.aomap,Ue.lightmap,Ue.emissivemap,Ue.bumpmap,Ue.normalmap,Ue.displacementmap,Ue.fog,Ue.lights,{emissive:{value:new Qe(0)},specular:{value:new Qe(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:et.meshphong_vert,fragmentShader:et.meshphong_frag},standard:{uniforms:ni([Ue.common,Ue.envmap,Ue.aomap,Ue.lightmap,Ue.emissivemap,Ue.bumpmap,Ue.normalmap,Ue.displacementmap,Ue.roughnessmap,Ue.metalnessmap,Ue.fog,Ue.lights,{emissive:{value:new Qe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:et.meshphysical_vert,fragmentShader:et.meshphysical_frag},toon:{uniforms:ni([Ue.common,Ue.aomap,Ue.lightmap,Ue.emissivemap,Ue.bumpmap,Ue.normalmap,Ue.displacementmap,Ue.gradientmap,Ue.fog,Ue.lights,{emissive:{value:new Qe(0)}}]),vertexShader:et.meshtoon_vert,fragmentShader:et.meshtoon_frag},matcap:{uniforms:ni([Ue.common,Ue.bumpmap,Ue.normalmap,Ue.displacementmap,Ue.fog,{matcap:{value:null}}]),vertexShader:et.meshmatcap_vert,fragmentShader:et.meshmatcap_frag},points:{uniforms:ni([Ue.points,Ue.fog]),vertexShader:et.points_vert,fragmentShader:et.points_frag},dashed:{uniforms:ni([Ue.common,Ue.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:et.linedashed_vert,fragmentShader:et.linedashed_frag},depth:{uniforms:ni([Ue.common,Ue.displacementmap]),vertexShader:et.depth_vert,fragmentShader:et.depth_frag},normal:{uniforms:ni([Ue.common,Ue.bumpmap,Ue.normalmap,Ue.displacementmap,{opacity:{value:1}}]),vertexShader:et.meshnormal_vert,fragmentShader:et.meshnormal_frag},sprite:{uniforms:ni([Ue.sprite,Ue.fog]),vertexShader:et.sprite_vert,fragmentShader:et.sprite_frag},background:{uniforms:{uvTransform:{value:new Ye},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:et.background_vert,fragmentShader:et.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ye}},vertexShader:et.backgroundCube_vert,fragmentShader:et.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:et.cube_vert,fragmentShader:et.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:et.equirect_vert,fragmentShader:et.equirect_frag},distance:{uniforms:ni([Ue.common,Ue.displacementmap,{referencePosition:{value:new H},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:et.distance_vert,fragmentShader:et.distance_frag},shadow:{uniforms:ni([Ue.lights,Ue.fog,{color:{value:new Qe(0)},opacity:{value:1}}]),vertexShader:et.shadow_vert,fragmentShader:et.shadow_frag}};tn.physical={uniforms:ni([tn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ye},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ye},clearcoatNormalScale:{value:new Se(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ye},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ye},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ye},sheen:{value:0},sheenColor:{value:new Qe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ye},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ye},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ye},transmissionSamplerSize:{value:new Se},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ye},attenuationDistance:{value:0},attenuationColor:{value:new Qe(0)},specularColor:{value:new Qe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ye},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ye},anisotropyVector:{value:new Se},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ye}}]),vertexShader:et.meshphysical_vert,fragmentShader:et.meshphysical_frag};var Uc={r:0,b:0,g:0},G1=new rt,wh=new Ye;wh.set(-1,0,0,0,1,0,0,0,1);function q1(i,e,t,n,r,s){let o=new Qe(0),a=r===!0?0:1,l,c,u=null,h=0,f=null;function d(_){let I=_.isScene===!0?_.background:null;if(I&&I.isTexture){let S=_.backgroundBlurriness>0;I=e.get(I,S)}return I}function b(_){let I=!1,S=d(_);S===null?m(o,a):S&&S.isColor&&(m(S,1),I=!0);let v=i.xr.getEnvironmentBlendMode();v==="additive"?t.buffers.color.setClear(0,0,0,1,s):v==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,s),(i.autoClear||I)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function g(_,I){let S=d(I);S&&(S.isCubeTexture||S.mapping===io)?(c===void 0&&(c=new ft(new ht(1,1,1),new Ut({name:"BackgroundCubeMaterial",uniforms:ir(tn.backgroundCube.uniforms),vertexShader:tn.backgroundCube.vertexShader,fragmentShader:tn.backgroundCube.fragmentShader,side:si,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(v,E,$){this.matrixWorld.copyPosition($.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=S,c.material.uniforms.backgroundBlurriness.value=I.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=I.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(G1.makeRotationFromEuler(I.backgroundRotation)).transpose(),S.isCubeTexture&&S.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(wh),c.material.toneMapped=nt.getTransfer(S.colorSpace)!==ut,(u!==S||h!==S.version||f!==i.toneMapping)&&(c.material.needsUpdate=!0,u=S,h=S.version,f=i.toneMapping),c.layers.enableAll(),_.unshift(c,c.geometry,c.material,0,0,null)):S&&S.isTexture&&(l===void 0&&(l=new ft(new Rt(2,2),new Ut({name:"BackgroundMaterial",uniforms:ir(tn.background.uniforms),vertexShader:tn.background.vertexShader,fragmentShader:tn.background.fragmentShader,side:fn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=S,l.material.uniforms.backgroundIntensity.value=I.backgroundIntensity,l.material.toneMapped=nt.getTransfer(S.colorSpace)!==ut,S.matrixAutoUpdate===!0&&S.updateMatrix(),l.material.uniforms.uvTransform.value.copy(S.matrix),(u!==S||h!==S.version||f!==i.toneMapping)&&(l.material.needsUpdate=!0,u=S,h=S.version,f=i.toneMapping),l.layers.enableAll(),_.unshift(l,l.geometry,l.material,0,0,null))}function m(_,I){_.getRGB(Uc,eu(i)),t.buffers.color.setClear(Uc.r,Uc.g,Uc.b,I,s)}function p(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(_,I=1){o.set(_),a=I,m(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(_){a=_,m(o,a)},render:b,addToRenderList:g,dispose:p}}function K1(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},r=f(null),s=r,o=!1;function a(R,P,U,Q,V){let D=!1,j=h(R,Q,U,P);s!==j&&(s=j,c(s.object)),D=d(R,Q,U,V),D&&b(R,Q,U,V),V!==null&&e.update(V,i.ELEMENT_ARRAY_BUFFER),(D||o)&&(o=!1,S(R,P,U,Q),V!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(V).buffer))}function l(){return i.createVertexArray()}function c(R){return i.bindVertexArray(R)}function u(R){return i.deleteVertexArray(R)}function h(R,P,U,Q){let V=Q.wireframe===!0,D=n[P.id];D===void 0&&(D={},n[P.id]=D);let j=R.isInstancedMesh===!0?R.id:0,ae=D[j];ae===void 0&&(ae={},D[j]=ae);let be=ae[U.id];be===void 0&&(be={},ae[U.id]=be);let N=be[V];return N===void 0&&(N=f(l()),be[V]=N),N}function f(R){let P=[],U=[],Q=[];for(let V=0;V<t;V++)P[V]=0,U[V]=0,Q[V]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:P,enabledAttributes:U,attributeDivisors:Q,object:R,attributes:{},index:null}}function d(R,P,U,Q){let V=s.attributes,D=P.attributes,j=0,ae=U.getAttributes();for(let be in ae)if(ae[be].location>=0){let oe=V[be],ne=D[be];if(ne===void 0&&(be==="instanceMatrix"&&R.instanceMatrix&&(ne=R.instanceMatrix),be==="instanceColor"&&R.instanceColor&&(ne=R.instanceColor)),oe===void 0||oe.attribute!==ne||ne&&oe.data!==ne.data)return!0;j++}return s.attributesNum!==j||s.index!==Q}function b(R,P,U,Q){let V={},D=P.attributes,j=0,ae=U.getAttributes();for(let be in ae)if(ae[be].location>=0){let oe=D[be];oe===void 0&&(be==="instanceMatrix"&&R.instanceMatrix&&(oe=R.instanceMatrix),be==="instanceColor"&&R.instanceColor&&(oe=R.instanceColor));let ne={};ne.attribute=oe,oe&&oe.data&&(ne.data=oe.data),V[be]=ne,j++}s.attributes=V,s.attributesNum=j,s.index=Q}function g(){let R=s.newAttributes;for(let P=0,U=R.length;P<U;P++)R[P]=0}function m(R){p(R,0)}function p(R,P){let U=s.newAttributes,Q=s.enabledAttributes,V=s.attributeDivisors;U[R]=1,Q[R]===0&&(i.enableVertexAttribArray(R),Q[R]=1),V[R]!==P&&(i.vertexAttribDivisor(R,P),V[R]=P)}function _(){let R=s.newAttributes,P=s.enabledAttributes;for(let U=0,Q=P.length;U<Q;U++)P[U]!==R[U]&&(i.disableVertexAttribArray(U),P[U]=0)}function I(R,P,U,Q,V,D,j){j===!0?i.vertexAttribIPointer(R,P,U,V,D):i.vertexAttribPointer(R,P,U,Q,V,D)}function S(R,P,U,Q){g();let V=Q.attributes,D=U.getAttributes(),j=P.defaultAttributeValues;for(let ae in D){let be=D[ae];if(be.location>=0){let N=V[ae];if(N===void 0&&(ae==="instanceMatrix"&&R.instanceMatrix&&(N=R.instanceMatrix),ae==="instanceColor"&&R.instanceColor&&(N=R.instanceColor)),N!==void 0){let oe=N.normalized,ne=N.itemSize,me=e.get(N);if(me===void 0)continue;let ke=me.buffer,X=me.type,F=me.bytesPerElement,J=X===i.INT||X===i.UNSIGNED_INT||N.gpuType===Ka;if(N.isInterleavedBufferAttribute){let C=N.data,ie=C.stride,z=N.offset;if(C.isInstancedInterleavedBuffer){for(let se=0;se<be.locationSize;se++)p(be.location+se,C.meshPerAttribute);R.isInstancedMesh!==!0&&Q._maxInstanceCount===void 0&&(Q._maxInstanceCount=C.meshPerAttribute*C.count)}else for(let se=0;se<be.locationSize;se++)m(be.location+se);i.bindBuffer(i.ARRAY_BUFFER,ke);for(let se=0;se<be.locationSize;se++)I(be.location+se,ne/be.locationSize,X,oe,ie*F,(z+ne/be.locationSize*se)*F,J)}else{if(N.isInstancedBufferAttribute){for(let C=0;C<be.locationSize;C++)p(be.location+C,N.meshPerAttribute);R.isInstancedMesh!==!0&&Q._maxInstanceCount===void 0&&(Q._maxInstanceCount=N.meshPerAttribute*N.count)}else for(let C=0;C<be.locationSize;C++)m(be.location+C);i.bindBuffer(i.ARRAY_BUFFER,ke);for(let C=0;C<be.locationSize;C++)I(be.location+C,ne/be.locationSize,X,oe,ne*F,ne/be.locationSize*C*F,J)}}else if(j!==void 0){let oe=j[ae];if(oe!==void 0)switch(oe.length){case 2:i.vertexAttrib2fv(be.location,oe);break;case 3:i.vertexAttrib3fv(be.location,oe);break;case 4:i.vertexAttrib4fv(be.location,oe);break;default:i.vertexAttrib1fv(be.location,oe)}}}}_()}function v(){M();for(let R in n){let P=n[R];for(let U in P){let Q=P[U];for(let V in Q){let D=Q[V];for(let j in D)u(D[j].object),delete D[j];delete Q[V]}}delete n[R]}}function E(R){if(n[R.id]===void 0)return;let P=n[R.id];for(let U in P){let Q=P[U];for(let V in Q){let D=Q[V];for(let j in D)u(D[j].object),delete D[j];delete Q[V]}}delete n[R.id]}function $(R){for(let P in n){let U=n[P];for(let Q in U){let V=U[Q];if(V[R.id]===void 0)continue;let D=V[R.id];for(let j in D)u(D[j].object),delete D[j];delete V[R.id]}}}function x(R){for(let P in n){let U=n[P],Q=R.isInstancedMesh===!0?R.id:0,V=U[Q];if(V!==void 0){for(let D in V){let j=V[D];for(let ae in j)u(j[ae].object),delete j[ae];delete V[D]}delete U[Q],Object.keys(U).length===0&&delete n[P]}}}function M(){A(),o=!0,s!==r&&(s=r,c(s.object))}function A(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:a,reset:M,resetDefaultState:A,dispose:v,releaseStatesOfGeometry:E,releaseStatesOfObject:x,releaseStatesOfProgram:$,initAttributes:g,enableAttribute:m,disableUnusedAttributes:_}}function B1(i,e,t){let n;function r(l){n=l}function s(l,c){i.drawArrays(n,l,c),t.update(c,n,1)}function o(l,c,u){u!==0&&(i.drawArraysInstanced(n,l,c,u),t.update(c,n,u))}function a(l,c,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,u);let f=0;for(let d=0;d<u;d++)f+=c[d];t.update(f,n,1)}this.setMode=r,this.render=s,this.renderInstances=o,this.renderMultiDraw=a}function Q1(i,e,t,n){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){let $=e.get("EXT_texture_filter_anisotropic");r=i.getParameter($.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function o($){return!($!==yi&&n.convert($)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a($){let x=$===Ei&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!($!==ii&&n.convert($)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&$!==vi&&!x)}function l($){if($==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";$="mediump"}return $==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",u=l(c);u!==c&&(qe("WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let h=t.logarithmicDepthBuffer===!0,f=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control");t.reversedDepthBuffer===!0&&f===!1&&qe("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.");let d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),b=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),_=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),I=i.getParameter(i.MAX_VARYING_VECTORS),S=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),v=i.getParameter(i.MAX_SAMPLES),E=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:h,reversedDepthBuffer:f,maxTextures:d,maxVertexTextures:b,maxTextureSize:g,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:_,maxVaryings:I,maxFragmentUniforms:S,maxSamples:v,samples:E}}function D1(i){let e=this,t=null,n=0,r=!1,s=!1,o=new Ki,a=new Ye,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,f){let d=h.length!==0||f||n!==0||r;return r=f,n=h.length,d},this.beginShadows=function(){s=!0,u(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(h,f){t=u(h,f,0)},this.setState=function(h,f,d){let b=h.clippingPlanes,g=h.clipIntersection,m=h.clipShadows,p=i.get(h);if(!r||b===null||b.length===0||s&&!m)s?u(null):c();else{let _=s?0:n,I=_*4,S=p.clippingState||null;l.value=S,S=u(b,f,I,d);for(let v=0;v!==I;++v)S[v]=t[v];p.clippingState=S,this.numIntersection=g?this.numPlanes:0,this.numPlanes+=_}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(h,f,d,b){let g=h!==null?h.length:0,m=null;if(g!==0){if(m=l.value,b!==!0||m===null){let p=d+g*4,_=f.matrixWorldInverse;a.getNormalMatrix(_),(m===null||m.length<p)&&(m=new Float32Array(p));for(let I=0,S=d;I!==g;++I,S+=4)o.copy(h[I]).applyMatrix4(_,a),o.normal.toArray(m,S),m[S+3]=o.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=g,e.numIntersection=0,m}}var Pn=4,hh=[.125,.215,.35,.446,.526,.582],nr=20,Y1=256,ho=new zr,dh=new Qe,ru=null,su=0,ou=0,au=!1,j1=new H,Ac=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._sigmas=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(e,t=0,n=.1,r=100,s={}){let{size:o=256,position:a=j1}=s;ru=this._renderer.getRenderTarget(),su=this._renderer.getActiveCubeFace(),ou=this._renderer.getActiveMipmapLevel(),au=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,n,r,l,a),t>0&&this._blur(l,0,0,t),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=bh(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=mh(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodMeshes.length;e++)this._lodMeshes[e].geometry.dispose()}_cleanup(e){this._renderer.setRenderTarget(ru,su,ou),this._renderer.xr.enabled=au,e.scissorTest=!1,is(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Fn||e.mapping===tr?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),ru=this._renderer.getRenderTarget(),su=this._renderer.getActiveCubeFace(),ou=this._renderer.getActiveMipmapLevel(),au=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:Xt,minFilter:Xt,generateMipmaps:!1,type:Ei,format:yi,colorSpace:As,depthBuffer:!1},r=ph(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=ph(e,t,n);let{_lodMax:s}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods,sigmas:this._sigmas}=z1(s)),this._blurMaterial=Z1(s,e,t),this._ggxMaterial=J1(s,e,t)}return r}_compileMaterial(e){let t=new ft(new Lt,e);this._renderer.compile(t,ho)}_sceneToCubeUV(e,t,n,r,s){let l=new Vt(90,1,t,n),c=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],h=this._renderer,f=h.autoClear,d=h.toneMapping;h.getClearColor(dh),h.toneMapping=Li,h.autoClear=!1,h.state.buffers.depth.getReversed()&&(h.setRenderTarget(r),h.clearDepth(),h.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new ft(new ht,new Dt({name:"PMREM.Background",side:si,depthWrite:!1,depthTest:!1})));let g=this._backgroundBox,m=g.material,p=!1,_=e.background;_?_.isColor&&(m.color.copy(_),e.background=null,p=!0):(m.color.copy(dh),p=!0);for(let I=0;I<6;I++){let S=I%3;S===0?(l.up.set(0,c[I],0),l.position.set(s.x,s.y,s.z),l.lookAt(s.x+u[I],s.y,s.z)):S===1?(l.up.set(0,0,c[I]),l.position.set(s.x,s.y,s.z),l.lookAt(s.x,s.y+u[I],s.z)):(l.up.set(0,c[I],0),l.position.set(s.x,s.y,s.z),l.lookAt(s.x,s.y,s.z+u[I]));let v=this._cubeSize;is(r,S*v,I>2?v:0,v,v),h.setRenderTarget(r),p&&h.render(g,l),h.render(e,l)}h.toneMapping=d,h.autoClear=f,e.background=_}_textureToCubeUV(e,t){let n=this._renderer,r=e.mapping===Fn||e.mapping===tr;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=bh()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=mh());let s=r?this._cubemapMaterial:this._equirectMaterial,o=this._lodMeshes[0];o.material=s;let a=s.uniforms;a.envMap.value=e;let l=this._cubeSize;is(t,0,0,3*l,2*l),n.setRenderTarget(t),n.render(o,ho)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let r=this._lodMeshes.length;for(let s=1;s<r;s++)this._applyGGXFilter(e,s-1,s);t.autoClear=n}_applyGGXFilter(e,t,n){let r=this._renderer,s=this._pingPongRenderTarget,o=this._ggxMaterial,a=this._lodMeshes[n];a.material=o;let l=o.uniforms,c=n/(this._lodMeshes.length-1),u=t/(this._lodMeshes.length-1),h=Math.sqrt(c*c-u*u),f=0+c*1.25,d=h*f,{_lodMax:b}=this,g=this._sizeLods[n],m=3*g*(n>b-Pn?n-b+Pn:0),p=4*(this._cubeSize-g);l.envMap.value=e.texture,l.roughness.value=d,l.mipInt.value=b-t,is(s,m,p,3*g,2*g),r.setRenderTarget(s),r.render(a,ho),l.envMap.value=s.texture,l.roughness.value=0,l.mipInt.value=b-n,is(e,m,p,3*g,2*g),r.setRenderTarget(e),r.render(a,ho)}_blur(e,t,n,r,s){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,r,"latitudinal",s),this._halfBlur(o,e,n,n,r,"longitudinal",s)}_halfBlur(e,t,n,r,s,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&Ke("blur direction must be either latitudinal or longitudinal!");let u=3,h=this._lodMeshes[r];h.material=c;let f=c.uniforms,d=this._sizeLods[n]-1,b=isFinite(s)?Math.PI/(2*d):2*Math.PI/(2*nr-1),g=s/b,m=isFinite(s)?1+Math.floor(u*g):nr;m>nr&&qe(`sigmaRadians, ${s}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${nr}`);let p=[],_=0;for(let $=0;$<nr;++$){let x=$/g,M=Math.exp(-x*x/2);p.push(M),$===0?_+=M:$<m&&(_+=2*M)}for(let $=0;$<p.length;$++)p[$]=p[$]/_;f.envMap.value=e.texture,f.samples.value=m,f.weights.value=p,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);let{_lodMax:I}=this;f.dTheta.value=b,f.mipInt.value=I-n;let S=this._sizeLods[r],v=3*S*(r>I-Pn?r-I+Pn:0),E=4*(this._cubeSize-S);is(t,v,E,3*S,2*S),l.setRenderTarget(t),l.render(h,ho)}};function z1(i){let e=[],t=[],n=[],r=i,s=i-Pn+1+hh.length;for(let o=0;o<s;o++){let a=Math.pow(2,r);e.push(a);let l=1/a;o>i-Pn?l=hh[o-i+Pn-1]:o===0&&(l=0),t.push(l);let c=1/(a-2),u=-c,h=1+c,f=[u,u,h,u,h,h,u,u,h,h,u,h],d=6,b=6,g=3,m=2,p=1,_=new Float32Array(g*b*d),I=new Float32Array(m*b*d),S=new Float32Array(p*b*d);for(let E=0;E<d;E++){let $=E%3*2/3-1,x=E>2?0:-1,M=[$,x,0,$+2/3,x,0,$+2/3,x+1,0,$,x,0,$+2/3,x+1,0,$,x+1,0];_.set(M,g*b*E),I.set(f,m*b*E);let A=[E,E,E,E,E,E];S.set(A,p*b*E)}let v=new Lt;v.setAttribute("position",new Pt(_,g)),v.setAttribute("uv",new Pt(I,m)),v.setAttribute("faceIndex",new Pt(S,p)),n.push(new ft(v,null)),r>Pn&&r--}return{lodMeshes:n,sizeLods:e,sigmas:t}}function ph(i,e,t){let n=new ei(i,e,t);return n.texture.mapping=io,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function is(i,e,t,n,r){i.viewport.set(e,t,n,r),i.scissor.set(e,t,n,r)}function J1(i,e,t){return new Ut({name:"PMREMGGXConvolution",defines:{GGX_SAMPLES:Y1,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:Fc(),fragmentShader:`

			precision highp float;
			precision highp int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform float roughness;
			uniform float mipInt;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			#define PI 3.14159265359

			// Van der Corput radical inverse
			float radicalInverse_VdC(uint bits) {
				bits = (bits << 16u) | (bits >> 16u);
				bits = ((bits & 0x55555555u) << 1u) | ((bits & 0xAAAAAAAAu) >> 1u);
				bits = ((bits & 0x33333333u) << 2u) | ((bits & 0xCCCCCCCCu) >> 2u);
				bits = ((bits & 0x0F0F0F0Fu) << 4u) | ((bits & 0xF0F0F0F0u) >> 4u);
				bits = ((bits & 0x00FF00FFu) << 8u) | ((bits & 0xFF00FF00u) >> 8u);
				return float(bits) * 2.3283064365386963e-10; // / 0x100000000
			}

			// Hammersley sequence
			vec2 hammersley(uint i, uint N) {
				return vec2(float(i) / float(N), radicalInverse_VdC(i));
			}

			// GGX VNDF importance sampling (Eric Heitz 2018)
			// "Sampling the GGX Distribution of Visible Normals"
			// https://jcgt.org/published/0007/04/01/
			vec3 importanceSampleGGX_VNDF(vec2 Xi, vec3 V, float roughness) {
				float alpha = roughness * roughness;

				// Section 4.1: Orthonormal basis
				vec3 T1 = vec3(1.0, 0.0, 0.0);
				vec3 T2 = cross(V, T1);

				// Section 4.2: Parameterization of projected area
				float r = sqrt(Xi.x);
				float phi = 2.0 * PI * Xi.y;
				float t1 = r * cos(phi);
				float t2 = r * sin(phi);
				float s = 0.5 * (1.0 + V.z);
				t2 = (1.0 - s) * sqrt(1.0 - t1 * t1) + s * t2;

				// Section 4.3: Reprojection onto hemisphere
				vec3 Nh = t1 * T1 + t2 * T2 + sqrt(max(0.0, 1.0 - t1 * t1 - t2 * t2)) * V;

				// Section 3.4: Transform back to ellipsoid configuration
				return normalize(vec3(alpha * Nh.x, alpha * Nh.y, max(0.0, Nh.z)));
			}

			void main() {
				vec3 N = normalize(vOutputDirection);
				vec3 V = N; // Assume view direction equals normal for pre-filtering

				vec3 prefilteredColor = vec3(0.0);
				float totalWeight = 0.0;

				// For very low roughness, just sample the environment directly
				if (roughness < 0.001) {
					gl_FragColor = vec4(bilinearCubeUV(envMap, N, mipInt), 1.0);
					return;
				}

				// Tangent space basis for VNDF sampling
				vec3 up = abs(N.z) < 0.999 ? vec3(0.0, 0.0, 1.0) : vec3(1.0, 0.0, 0.0);
				vec3 tangent = normalize(cross(up, N));
				vec3 bitangent = cross(N, tangent);

				for(uint i = 0u; i < uint(GGX_SAMPLES); i++) {
					vec2 Xi = hammersley(i, uint(GGX_SAMPLES));

					// For PMREM, V = N, so in tangent space V is always (0, 0, 1)
					vec3 H_tangent = importanceSampleGGX_VNDF(Xi, vec3(0.0, 0.0, 1.0), roughness);

					// Transform H back to world space
					vec3 H = normalize(tangent * H_tangent.x + bitangent * H_tangent.y + N * H_tangent.z);
					vec3 L = normalize(2.0 * dot(V, H) * H - V);

					float NdotL = max(dot(N, L), 0.0);

					if(NdotL > 0.0) {
						// Sample environment at fixed mip level
						// VNDF importance sampling handles the distribution filtering
						vec3 sampleColor = bilinearCubeUV(envMap, L, mipInt);

						// Weight by NdotL for the split-sum approximation
						// VNDF PDF naturally accounts for the visible microfacet distribution
						prefilteredColor += sampleColor * NdotL;
						totalWeight += NdotL;
					}
				}

				if (totalWeight > 0.0) {
					prefilteredColor = prefilteredColor / totalWeight;
				}

				gl_FragColor = vec4(prefilteredColor, 1.0);
			}
		`,blending:Wi,depthTest:!1,depthWrite:!1})}function Z1(i,e,t){let n=new Float32Array(nr),r=new H(0,1,0);return new Ut({name:"SphericalGaussianBlur",defines:{n:nr,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:Fc(),fragmentShader:`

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
		`,blending:Wi,depthTest:!1,depthWrite:!1})}function mh(){return new Ut({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Fc(),fragmentShader:`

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
		`,blending:Wi,depthTest:!1,depthWrite:!1})}function bh(){return new Ut({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Fc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Wi,depthTest:!1,depthWrite:!1})}function Fc(){return`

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
	`}var kc=class extends ei{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new Os(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new ht(5,5,5),s=new Ut({name:"CubemapFromEquirect",uniforms:ir(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:si,blending:Wi});s.uniforms.tEquirect.value=t;let o=new ft(r,s),a=t.minFilter;return t.minFilter===Ii&&(t.minFilter=Xt),new Na(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let s=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,r);e.setRenderTarget(s)}};function W1(i){let e=new WeakMap,t=new WeakMap,n=null;function r(f,d=!1){return f==null?null:d?o(f):s(f)}function s(f){if(f&&f.isTexture){let d=f.mapping;if(d===Zr||d===Ga)if(e.has(f)){let b=e.get(f).texture;return a(b,f.mapping)}else{let b=f.image;if(b&&b.height>0){let g=new kc(b.height);return g.fromEquirectangularTexture(i,f),e.set(f,g),f.addEventListener("dispose",c),a(g.texture,f.mapping)}else return null}}return f}function o(f){if(f&&f.isTexture){let d=f.mapping,b=d===Zr||d===Ga,g=d===Fn||d===tr;if(b||g){let m=t.get(f),p=m!==void 0?m.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==p)return n===null&&(n=new Ac(i)),m=b?n.fromEquirectangular(f,m):n.fromCubemap(f,m),m.texture.pmremVersion=f.pmremVersion,t.set(f,m),m.texture;if(m!==void 0)return m.texture;{let _=f.image;return b&&_&&_.height>0||g&&_&&l(_)?(n===null&&(n=new Ac(i)),m=b?n.fromEquirectangular(f):n.fromCubemap(f),m.texture.pmremVersion=f.pmremVersion,t.set(f,m),f.addEventListener("dispose",u),m.texture):null}}}return f}function a(f,d){return d===Zr?f.mapping=Fn:d===Ga&&(f.mapping=tr),f}function l(f){let d=0,b=6;for(let g=0;g<b;g++)f[g]!==void 0&&d++;return d===b}function c(f){let d=f.target;d.removeEventListener("dispose",c);let b=e.get(d);b!==void 0&&(e.delete(d),b.dispose())}function u(f){let d=f.target;d.removeEventListener("dispose",u);let b=t.get(d);b!==void 0&&(t.delete(d),b.dispose())}function h(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:r,dispose:h}}function eb(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let r=i.getExtension(n);return e[n]=r,r}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let r=t(n);return r===null&&Yn("WebGLRenderer: "+n+" extension not supported."),r}}}function tb(i,e,t,n){let r={},s=new WeakMap;function o(h){let f=h.target;f.index!==null&&e.remove(f.index);for(let b in f.attributes)e.remove(f.attributes[b]);f.removeEventListener("dispose",o),delete r[f.id];let d=s.get(f);d&&(e.remove(d),s.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,t.memory.geometries--}function a(h,f){return r[f.id]===!0||(f.addEventListener("dispose",o),r[f.id]=!0,t.memory.geometries++),f}function l(h){let f=h.attributes;for(let d in f)e.update(f[d],i.ARRAY_BUFFER)}function c(h){let f=[],d=h.index,b=h.attributes.position,g=0;if(b===void 0)return;if(d!==null){let _=d.array;g=d.version;for(let I=0,S=_.length;I<S;I+=3){let v=_[I+0],E=_[I+1],$=_[I+2];f.push(v,E,E,$,$,v)}}else{let _=b.array;g=b.version;for(let I=0,S=_.length/3-1;I<S;I+=3){let v=I+0,E=I+1,$=I+2;f.push(v,E,E,$,$,v)}}let m=new(b.count>=65535?Ps:ws)(f,1);m.version=g;let p=s.get(h);p&&e.remove(p),s.set(h,m)}function u(h){let f=s.get(h);if(f){let d=h.index;d!==null&&f.version<d.version&&c(h)}else c(h);return s.get(h)}return{get:a,update:l,getWireframeAttribute:u}}function ib(i,e,t){let n;function r(h){n=h}let s,o;function a(h){s=h.type,o=h.bytesPerElement}function l(h,f){i.drawElements(n,f,s,h*o),t.update(f,n,1)}function c(h,f,d){d!==0&&(i.drawElementsInstanced(n,f,s,h*o,d),t.update(f,n,d))}function u(h,f,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,s,h,0,d);let g=0;for(let m=0;m<d;m++)g+=f[m];t.update(g,n,1)}this.setMode=r,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=u}function nb(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(s/3);break;case i.LINES:t.lines+=a*(s/2);break;case i.LINE_STRIP:t.lines+=a*(s-1);break;case i.LINE_LOOP:t.lines+=a*s;break;case i.POINTS:t.points+=a*s;break;default:Ke("WebGLInfo: Unknown draw mode:",o);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:n}}function rb(i,e,t){let n=new WeakMap,r=new yt;function s(o,a,l){let c=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=u!==void 0?u.length:0,f=n.get(a);if(f===void 0||f.count!==h){let M=function(){$.dispose(),n.delete(a),a.removeEventListener("dispose",M)};f!==void 0&&f.texture.dispose();let d=a.morphAttributes.position!==void 0,b=a.morphAttributes.normal!==void 0,g=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],_=a.morphAttributes.color||[],I=0;d===!0&&(I=1),b===!0&&(I=2),g===!0&&(I=3);let S=a.attributes.position.count*I,v=1;S>e.maxTextureSize&&(v=Math.ceil(S/e.maxTextureSize),S=e.maxTextureSize);let E=new Float32Array(S*v*4*h),$=new Fs(E,S,v,h);$.type=vi,$.needsUpdate=!0;let x=I*4;for(let A=0;A<h;A++){let R=m[A],P=p[A],U=_[A],Q=S*v*4*A;for(let V=0;V<R.count;V++){let D=V*x;d===!0&&(r.fromBufferAttribute(R,V),E[Q+D+0]=r.x,E[Q+D+1]=r.y,E[Q+D+2]=r.z,E[Q+D+3]=0),b===!0&&(r.fromBufferAttribute(P,V),E[Q+D+4]=r.x,E[Q+D+5]=r.y,E[Q+D+6]=r.z,E[Q+D+7]=0),g===!0&&(r.fromBufferAttribute(U,V),E[Q+D+8]=r.x,E[Q+D+9]=r.y,E[Q+D+10]=r.z,E[Q+D+11]=U.itemSize===4?r.w:1)}}f={count:h,texture:$,size:new Se(S,v)},n.set(a,f),a.addEventListener("dispose",M)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let d=0;for(let g=0;g<c.length;g++)d+=c[g];let b=a.morphTargetsRelative?1:1-d;l.getUniforms().setValue(i,"morphTargetBaseInfluence",b),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",f.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:s}}function sb(i,e,t,n,r){let s=new WeakMap;function o(c){let u=r.render.frame,h=c.geometry,f=e.get(c,h);if(s.get(f)!==u&&(e.update(f),s.set(f,u)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),s.get(c)!==u&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,u))),c.isSkinnedMesh){let d=c.skeleton;s.get(d)!==u&&(d.update(),s.set(d,u))}return f}function a(){s=new WeakMap}function l(c){let u=c.target;u.removeEventListener("dispose",l),n.releaseStatesOfObject(u),t.remove(u.instanceMatrix),u.instanceColor!==null&&t.remove(u.instanceColor)}return{update:o,dispose:a}}var ob={[Cl]:"LINEAR_TONE_MAPPING",[Nl]:"REINHARD_TONE_MAPPING",[Ol]:"CINEON_TONE_MAPPING",[to]:"ACES_FILMIC_TONE_MAPPING",[Gl]:"AGX_TONE_MAPPING",[ql]:"NEUTRAL_TONE_MAPPING",[Vl]:"CUSTOM_TONE_MAPPING"};function ab(i,e,t,n,r,s){let o=new ei(e,t,{type:i,depthBuffer:r,stencilBuffer:s,samples:n?4:0,depthTexture:r?new Hi(e,t):void 0}),a=new ei(e,t,{type:Ei,depthBuffer:!1,stencilBuffer:!1}),l=new Lt;l.setAttribute("position",new ct([-1,3,0,-1,-1,0,3,-1,0],3)),l.setAttribute("uv",new ct([0,2,0,0,2,0],2));let c=new Ea({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new ft(l,c),h=new zr(-1,1,1,-1,0,1),f=null,d=null,b=!1,g,m=null,p=[],_=!1;this.setSize=function(I,S){o.setSize(I,S),a.setSize(I,S);for(let v=0;v<p.length;v++){let E=p[v];E.setSize&&E.setSize(I,S)}},this.setEffects=function(I){p=I,_=p.length>0&&p[0].isRenderPass===!0;let S=o.width,v=o.height;for(let E=0;E<p.length;E++){let $=p[E];$.setSize&&$.setSize(S,v)}},this.begin=function(I,S){if(b||I.toneMapping===Li&&p.length===0)return!1;if(m=S,S!==null){let v=S.width,E=S.height;(o.width!==v||o.height!==E)&&this.setSize(v,E)}return _===!1&&I.setRenderTarget(o),g=I.toneMapping,I.toneMapping=Li,!0},this.hasRenderPass=function(){return _},this.end=function(I,S){I.toneMapping=g,b=!0;let v=o,E=a;for(let $=0;$<p.length;$++){let x=p[$];if(x.enabled!==!1&&(x.render(I,E,v,S),x.needsSwap!==!1)){let M=v;v=E,E=M}}if(f!==I.outputColorSpace||d!==I.toneMapping){f=I.outputColorSpace,d=I.toneMapping,c.defines={},nt.getTransfer(f)===ut&&(c.defines.SRGB_TRANSFER="");let $=ob[d];$&&(c.defines[$]=""),c.needsUpdate=!0}c.uniforms.tDiffuse.value=v.texture,I.setRenderTarget(m),I.render(u,h),m=null,b=!1},this.isCompositing=function(){return b},this.dispose=function(){o.depthTexture&&o.depthTexture.dispose(),o.dispose(),a.dispose(),l.dispose(),c.dispose()}}var Ph=new Wt,uu=new Hi(1,1),Lh=new Fs,Ch=new xa,Nh=new Os,xh=[],Sh=[],Th=new Float32Array(16),gh=new Float32Array(9),Mh=new Float32Array(4);function rs(i,e,t){let n=i[0];if(n<=0||n>0)return i;let r=e*t,s=xh[r];if(s===void 0&&(s=new Float32Array(r),xh[r]=s),e!==0){n.toArray(s,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(s,a)}return s}function Gt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function qt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Hc(i,e){let t=Sh[e];t===void 0&&(t=new Int32Array(e),Sh[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function cb(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function lb(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Gt(t,e))return;i.uniform2fv(this.addr,e),qt(t,e)}}function ub(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Gt(t,e))return;i.uniform3fv(this.addr,e),qt(t,e)}}function fb(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Gt(t,e))return;i.uniform4fv(this.addr,e),qt(t,e)}}function hb(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Gt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),qt(t,e)}else{if(Gt(t,n))return;Mh.set(n),i.uniformMatrix2fv(this.addr,!1,Mh),qt(t,n)}}function db(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Gt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),qt(t,e)}else{if(Gt(t,n))return;gh.set(n),i.uniformMatrix3fv(this.addr,!1,gh),qt(t,n)}}function pb(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Gt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),qt(t,e)}else{if(Gt(t,n))return;Th.set(n),i.uniformMatrix4fv(this.addr,!1,Th),qt(t,n)}}function mb(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function bb(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Gt(t,e))return;i.uniform2iv(this.addr,e),qt(t,e)}}function xb(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Gt(t,e))return;i.uniform3iv(this.addr,e),qt(t,e)}}function Sb(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Gt(t,e))return;i.uniform4iv(this.addr,e),qt(t,e)}}function Tb(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function gb(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Gt(t,e))return;i.uniform2uiv(this.addr,e),qt(t,e)}}function Mb(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Gt(t,e))return;i.uniform3uiv(this.addr,e),qt(t,e)}}function _b(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Gt(t,e))return;i.uniform4uiv(this.addr,e),qt(t,e)}}function Ib(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r);let s;this.type===i.SAMPLER_2D_SHADOW?(uu.compareFunction=t.isReversedDepthBuffer()?Rc:yc,s=uu):s=Ph,t.setTexture2D(e||s,r)}function vb(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture3D(e||Ch,r)}function Eb(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTextureCube(e||Nh,r)}function yb(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture2DArray(e||Lh,r)}function Rb(i){switch(i){case 5126:return cb;case 35664:return lb;case 35665:return ub;case 35666:return fb;case 35674:return hb;case 35675:return db;case 35676:return pb;case 5124:case 35670:return mb;case 35667:case 35671:return bb;case 35668:case 35672:return xb;case 35669:case 35673:return Sb;case 5125:return Tb;case 36294:return gb;case 36295:return Mb;case 36296:return _b;case 35678:case 36198:case 36298:case 36306:case 35682:return Ib;case 35679:case 36299:case 36307:return vb;case 35680:case 36300:case 36308:case 36293:return Eb;case 36289:case 36303:case 36311:case 36292:return yb}}function Ub(i,e){i.uniform1fv(this.addr,e)}function $b(i,e){let t=rs(e,this.size,2);i.uniform2fv(this.addr,t)}function Ab(i,e){let t=rs(e,this.size,3);i.uniform3fv(this.addr,t)}function kb(i,e){let t=rs(e,this.size,4);i.uniform4fv(this.addr,t)}function Xb(i,e){let t=rs(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function Fb(i,e){let t=rs(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function Hb(i,e){let t=rs(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function wb(i,e){i.uniform1iv(this.addr,e)}function Pb(i,e){i.uniform2iv(this.addr,e)}function Lb(i,e){i.uniform3iv(this.addr,e)}function Cb(i,e){i.uniform4iv(this.addr,e)}function Nb(i,e){i.uniform1uiv(this.addr,e)}function Ob(i,e){i.uniform2uiv(this.addr,e)}function Vb(i,e){i.uniform3uiv(this.addr,e)}function Gb(i,e){i.uniform4uiv(this.addr,e)}function qb(i,e,t){let n=this.cache,r=e.length,s=Hc(t,r);Gt(n,s)||(i.uniform1iv(this.addr,s),qt(n,s));let o;this.type===i.SAMPLER_2D_SHADOW?o=uu:o=Ph;for(let a=0;a!==r;++a)t.setTexture2D(e[a]||o,s[a])}function Kb(i,e,t){let n=this.cache,r=e.length,s=Hc(t,r);Gt(n,s)||(i.uniform1iv(this.addr,s),qt(n,s));for(let o=0;o!==r;++o)t.setTexture3D(e[o]||Ch,s[o])}function Bb(i,e,t){let n=this.cache,r=e.length,s=Hc(t,r);Gt(n,s)||(i.uniform1iv(this.addr,s),qt(n,s));for(let o=0;o!==r;++o)t.setTextureCube(e[o]||Nh,s[o])}function Qb(i,e,t){let n=this.cache,r=e.length,s=Hc(t,r);Gt(n,s)||(i.uniform1iv(this.addr,s),qt(n,s));for(let o=0;o!==r;++o)t.setTexture2DArray(e[o]||Lh,s[o])}function Db(i){switch(i){case 5126:return Ub;case 35664:return $b;case 35665:return Ab;case 35666:return kb;case 35674:return Xb;case 35675:return Fb;case 35676:return Hb;case 5124:case 35670:return wb;case 35667:case 35671:return Pb;case 35668:case 35672:return Lb;case 35669:case 35673:return Cb;case 5125:return Nb;case 36294:return Ob;case 36295:return Vb;case 36296:return Gb;case 35678:case 36198:case 36298:case 36306:case 35682:return qb;case 35679:case 36299:case 36307:return Kb;case 35680:case 36300:case 36308:case 36293:return Bb;case 36289:case 36303:case 36311:case 36292:return Qb}}var fu=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Rb(t.type)}},hu=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Db(t.type)}},du=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let s=0,o=r.length;s!==o;++s){let a=r[s];a.setValue(e,t[a.id],n)}}},cu=/(\w+)(\])?(\[|\.)?/g;function _h(i,e){i.seq.push(e),i.map[e.id]=e}function Yb(i,e,t){let n=i.name,r=n.length;for(cu.lastIndex=0;;){let s=cu.exec(n),o=cu.lastIndex,a=s[1],l=s[2]==="]",c=s[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===r){_h(t,c===void 0?new fu(a,i,e):new hu(a,i,e));break}else{let h=t.map[a];h===void 0&&(h=new du(a),_h(t,h)),t=h}}}var ns=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let a=e.getActiveUniform(t,o),l=e.getUniformLocation(t,a.name);Yb(a,l,this)}let r=[],s=[];for(let o of this.seq)o.type===e.SAMPLER_2D_SHADOW||o.type===e.SAMPLER_CUBE_SHADOW||o.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(o):s.push(o);r.length>0&&(this.seq=r.concat(s))}setValue(e,t,n,r){let s=this.map[t];s!==void 0&&s.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let s=0,o=t.length;s!==o;++s){let a=t[s],l=n[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,s=e.length;r!==s;++r){let o=e[r];o.id in t&&n.push(o)}return n}};function Ih(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var jb=37297,zb=0;function Jb(i,e){let t=i.split(`
`),n=[],r=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let o=r;o<s;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}var vh=new Ye;function Zb(i){nt._getMatrix(vh,nt.workingColorSpace,i);let e=`mat3( ${vh.elements.map(t=>t.toFixed(4))} )`;switch(nt.getTransfer(i)){case ks:return[e,"LinearTransferOETF"];case ut:return[e,"sRGBTransferOETF"];default:return qe("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Eh(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),s=(i.getShaderInfoLog(e)||"").trim();if(n&&s==="")return"";let o=/ERROR: 0:(\d+)/.exec(s);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+s+`

`+Jb(i.getShaderSource(e),a)}else return s}function Wb(i,e){let t=Zb(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}var ex={[Cl]:"Linear",[Nl]:"Reinhard",[Ol]:"Cineon",[to]:"ACESFilmic",[Gl]:"AgX",[ql]:"Neutral",[Vl]:"Custom"};function tx(i,e){let t=ex[e];return t===void 0?(qe("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var $c=new H;function ix(){nt.getLuminanceCoefficients($c);let i=$c.x.toFixed(4),e=$c.y.toFixed(4),t=$c.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function nx(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(mo).join(`
`)}function rx(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function sx(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let r=0;r<n;r++){let s=i.getActiveAttrib(e,r),o=s.name,a=1;s.type===i.FLOAT_MAT2&&(a=2),s.type===i.FLOAT_MAT3&&(a=3),s.type===i.FLOAT_MAT4&&(a=4),t[o]={type:s.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function mo(i){return i!==""}function yh(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Rh(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var ox=/^[ \t]*#include +<([\w\d./]+)>/gm;function pu(i){return i.replace(ox,cx)}var ax=new Map;function cx(i,e){let t=et[e];if(t===void 0){let n=ax.get(e);if(n!==void 0)t=et[n],qe('WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">")}return pu(t)}var lx=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Uh(i){return i.replace(lx,ux)}function ux(i,e,t,n){let r="";for(let s=parseInt(e);s<parseInt(t);s++)r+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function $h(i){let e=`precision ${i.precision} float;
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
	`;return i.precision==="highp"?e+=`
#define HIGH_PRECISION`:i.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}var fx={[er]:"SHADOWMAP_TYPE_PCF",[Jr]:"SHADOWMAP_TYPE_VSM"};function hx(i){return fx[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var dx={[Fn]:"ENVMAP_TYPE_CUBE",[tr]:"ENVMAP_TYPE_CUBE",[io]:"ENVMAP_TYPE_CUBE_UV"};function px(i){return i.envMap===!1?"ENVMAP_TYPE_CUBE":dx[i.envMapMode]||"ENVMAP_TYPE_CUBE"}var mx={[tr]:"ENVMAP_MODE_REFRACTION"};function bx(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":mx[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var xx={[Va]:"ENVMAP_BLENDING_MULTIPLY",[qf]:"ENVMAP_BLENDING_MIX",[Kf]:"ENVMAP_BLENDING_ADD"};function Sx(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":xx[i.combine]||"ENVMAP_BLENDING_NONE"}function Tx(i){let e=i.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function gx(i,e,t,n){let r=i.getContext(),s=t.defines,o=t.vertexShader,a=t.fragmentShader,l=hx(t),c=px(t),u=bx(t),h=Sx(t),f=Tx(t),d=nx(t),b=rx(s),g=r.createProgram(),m,p,_=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,b].filter(mo).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,b].filter(mo).join(`
`),p.length>0&&(p+=`
`)):(m=[$h(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,b,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(mo).join(`
`),p=[$h(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,b,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+h:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.numLightProbeGrids>0?"#define USE_LIGHT_PROBES_GRID":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Li?"#define TONE_MAPPING":"",t.toneMapping!==Li?et.tonemapping_pars_fragment:"",t.toneMapping!==Li?tx("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",et.colorspace_pars_fragment,Wb("linearToOutputTexel",t.outputColorSpace),ix(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(mo).join(`
`)),o=pu(o),o=yh(o,t),o=Rh(o,t),a=pu(a),a=yh(a,t),a=Rh(a,t),o=Uh(o),a=Uh(a),t.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,m=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",t.glslVersion===Jl?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Jl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let I=_+m+o,S=_+p+a,v=Ih(r,r.VERTEX_SHADER,I),E=Ih(r,r.FRAGMENT_SHADER,S);r.attachShader(g,v),r.attachShader(g,E),t.index0AttributeName!==void 0?r.bindAttribLocation(g,0,t.index0AttributeName):t.hasPositionAttribute===!0&&r.bindAttribLocation(g,0,"position"),r.linkProgram(g);function $(R){if(i.debug.checkShaderErrors){let P=r.getProgramInfoLog(g)||"",U=r.getShaderInfoLog(v)||"",Q=r.getShaderInfoLog(E)||"",V=P.trim(),D=U.trim(),j=Q.trim(),ae=!0,be=!0;if(r.getProgramParameter(g,r.LINK_STATUS)===!1)if(ae=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(r,g,v,E);else{let N=Eh(r,v,"vertex"),oe=Eh(r,E,"fragment");Ke("WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(g,r.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+V+`
`+N+`
`+oe)}else V!==""?qe("WebGLProgram: Program Info Log:",V):(D===""||j==="")&&(be=!1);be&&(R.diagnostics={runnable:ae,programLog:V,vertexShader:{log:D,prefix:m},fragmentShader:{log:j,prefix:p}})}r.deleteShader(v),r.deleteShader(E),x=new ns(r,g),M=sx(r,g)}let x;this.getUniforms=function(){return x===void 0&&$(this),x};let M;this.getAttributes=function(){return M===void 0&&$(this),M};let A=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return A===!1&&(A=r.getProgramParameter(g,jb)),A},this.destroy=function(){n.releaseStatesOfProgram(this),r.deleteProgram(g),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=zb++,this.cacheKey=e,this.usedTimes=1,this.program=g,this.vertexShader=v,this.fragmentShader=E,this}var Mx=0,mu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new bu(e),t.set(e,n)),n}},bu=class{constructor(e){this.id=Mx++,this.code=e,this.usedTimes=0}};function _x(i){return i===wn||i===co||i===lo}function Ix(i,e,t,n,r,s){let o=new Hs,a=new mu,l=new Set,c=[],u=new Map,h=n.logarithmicDepthBuffer,f=n.precision,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function b(x){return l.add(x),x===0?"uv":`uv${x}`}function g(x,M,A,R,P,U){let Q=R.fog,V=P.geometry,D=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?R.environment:null,j=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,ae=e.get(x.envMap||D,j),be=ae&&ae.mapping===io?ae.image.height:null,N=d[x.type];x.precision!==null&&(f=n.getMaxPrecision(x.precision),f!==x.precision&&qe("WebGLProgram.getParameters:",x.precision,"not supported, using",f,"instead."));let oe=V.morphAttributes.position||V.morphAttributes.normal||V.morphAttributes.color,ne=oe!==void 0?oe.length:0,me=0;V.morphAttributes.position!==void 0&&(me=1),V.morphAttributes.normal!==void 0&&(me=2),V.morphAttributes.color!==void 0&&(me=3);let ke,X,F,J;if(N){let Pe=tn[N];ke=Pe.vertexShader,X=Pe.fragmentShader}else{ke=x.vertexShader,X=x.fragmentShader;let Pe=a.getVertexShaderStage(x),At=a.getFragmentShaderStage(x);a.update(x,Pe,At),F=Pe.id,J=At.id}let C=i.getRenderTarget(),ie=i.state.buffers.depth.getReversed(),z=P.isInstancedMesh===!0,se=P.isBatchedMesh===!0,L=!!x.map,q=!!x.matcap,O=!!ae,Z=!!x.aoMap,K=!!x.lightMap,ce=!!x.bumpMap&&x.wireframe===!1,he=!!x.normalMap,Me=!!x.displacementMap,Xe=!!x.emissiveMap,fe=!!x.metalnessMap,ge=!!x.roughnessMap,w=x.anisotropy>0,We=x.clearcoat>0,De=x.dispersion>0,k=x.iridescence>0,T=x.sheen>0,Y=x.transmission>0,te=w&&!!x.anisotropyMap,le=We&&!!x.clearcoatMap,Te=We&&!!x.clearcoatNormalMap,_e=We&&!!x.clearcoatRoughnessMap,ue=k&&!!x.iridescenceMap,pe=k&&!!x.iridescenceThicknessMap,ve=T&&!!x.sheenColorMap,Ne=T&&!!x.sheenRoughnessMap,Re=!!x.specularMap,Ee=!!x.specularColorMap,Ge=!!x.specularIntensityMap,Be=Y&&!!x.transmissionMap,Je=Y&&!!x.thicknessMap,G=!!x.gradientMap,Ie=!!x.alphaMap,de=x.alphaTest>0,ye=!!x.alphaHash,Fe=!!x.extensions,xe=Li;x.toneMapped&&(C===null||C.isXRRenderTarget===!0)&&(xe=i.toneMapping);let Ce={shaderID:N,shaderType:x.type,shaderName:x.name,vertexShader:ke,fragmentShader:X,defines:x.defines,customVertexShaderID:F,customFragmentShaderID:J,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:f,batching:se,batchingColor:se&&P._colorsTexture!==null,instancing:z,instancingColor:z&&P.instanceColor!==null,instancingMorph:z&&P.morphTexture!==null,outputColorSpace:C===null?i.outputColorSpace:C.isXRRenderTarget===!0?C.texture.colorSpace:nt.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:L,matcap:q,envMap:O,envMapMode:O&&ae.mapping,envMapCubeUVHeight:be,aoMap:Z,lightMap:K,bumpMap:ce,normalMap:he,displacementMap:Me,emissiveMap:Xe,normalMapObjectSpace:he&&x.normalMapType===Df,normalMapTangentSpace:he&&x.normalMapType===uo,packedNormalMap:he&&x.normalMapType===uo&&_x(x.normalMap.format),metalnessMap:fe,roughnessMap:ge,anisotropy:w,anisotropyMap:te,clearcoat:We,clearcoatMap:le,clearcoatNormalMap:Te,clearcoatRoughnessMap:_e,dispersion:De,iridescence:k,iridescenceMap:ue,iridescenceThicknessMap:pe,sheen:T,sheenColorMap:ve,sheenRoughnessMap:Ne,specularMap:Re,specularColorMap:Ee,specularIntensityMap:Ge,transmission:Y,transmissionMap:Be,thicknessMap:Je,gradientMap:G,opaque:x.transparent===!1&&x.blending===jn&&x.alphaToCoverage===!1,alphaMap:Ie,alphaTest:de,alphaHash:ye,combine:x.combine,mapUv:L&&b(x.map.channel),aoMapUv:Z&&b(x.aoMap.channel),lightMapUv:K&&b(x.lightMap.channel),bumpMapUv:ce&&b(x.bumpMap.channel),normalMapUv:he&&b(x.normalMap.channel),displacementMapUv:Me&&b(x.displacementMap.channel),emissiveMapUv:Xe&&b(x.emissiveMap.channel),metalnessMapUv:fe&&b(x.metalnessMap.channel),roughnessMapUv:ge&&b(x.roughnessMap.channel),anisotropyMapUv:te&&b(x.anisotropyMap.channel),clearcoatMapUv:le&&b(x.clearcoatMap.channel),clearcoatNormalMapUv:Te&&b(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:_e&&b(x.clearcoatRoughnessMap.channel),iridescenceMapUv:ue&&b(x.iridescenceMap.channel),iridescenceThicknessMapUv:pe&&b(x.iridescenceThicknessMap.channel),sheenColorMapUv:ve&&b(x.sheenColorMap.channel),sheenRoughnessMapUv:Ne&&b(x.sheenRoughnessMap.channel),specularMapUv:Re&&b(x.specularMap.channel),specularColorMapUv:Ee&&b(x.specularColorMap.channel),specularIntensityMapUv:Ge&&b(x.specularIntensityMap.channel),transmissionMapUv:Be&&b(x.transmissionMap.channel),thicknessMapUv:Je&&b(x.thicknessMap.channel),alphaMapUv:Ie&&b(x.alphaMap.channel),vertexTangents:!!V.attributes.tangent&&(he||w),vertexNormals:!!V.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!V.attributes.color&&V.attributes.color.itemSize===4,pointsUvs:P.isPoints===!0&&!!V.attributes.uv&&(L||Ie),fog:!!Q,useFog:x.fog===!0,fogExp2:!!Q&&Q.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||V.attributes.normal===void 0&&he===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:ie,skinning:P.isSkinnedMesh===!0,hasPositionAttribute:V.attributes.position!==void 0,morphTargets:V.morphAttributes.position!==void 0,morphNormals:V.morphAttributes.normal!==void 0,morphColors:V.morphAttributes.color!==void 0,morphTargetsCount:ne,morphTextureStride:me,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numLightProbeGrids:U.length,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:x.dithering,shadowMapEnabled:i.shadowMap.enabled&&A.length>0,shadowMapType:i.shadowMap.type,toneMapping:xe,decodeVideoTexture:L&&x.map.isVideoTexture===!0&&nt.getTransfer(x.map.colorSpace)===ut,decodeVideoTextureEmissive:Xe&&x.emissiveMap.isVideoTexture===!0&&nt.getTransfer(x.emissiveMap.colorSpace)===ut,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===ti,flipSided:x.side===si,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:Fe&&x.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Fe&&x.extensions.multiDraw===!0||se)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return Ce.vertexUv1s=l.has(1),Ce.vertexUv2s=l.has(2),Ce.vertexUv3s=l.has(3),l.clear(),Ce}function m(x){let M=[];if(x.shaderID?M.push(x.shaderID):(M.push(x.customVertexShaderID),M.push(x.customFragmentShaderID)),x.defines!==void 0)for(let A in x.defines)M.push(A),M.push(x.defines[A]);return x.isRawShaderMaterial===!1&&(p(M,x),_(M,x),M.push(i.outputColorSpace)),M.push(x.customProgramCacheKey),M.join()}function p(x,M){x.push(M.precision),x.push(M.outputColorSpace),x.push(M.envMapMode),x.push(M.envMapCubeUVHeight),x.push(M.mapUv),x.push(M.alphaMapUv),x.push(M.lightMapUv),x.push(M.aoMapUv),x.push(M.bumpMapUv),x.push(M.normalMapUv),x.push(M.displacementMapUv),x.push(M.emissiveMapUv),x.push(M.metalnessMapUv),x.push(M.roughnessMapUv),x.push(M.anisotropyMapUv),x.push(M.clearcoatMapUv),x.push(M.clearcoatNormalMapUv),x.push(M.clearcoatRoughnessMapUv),x.push(M.iridescenceMapUv),x.push(M.iridescenceThicknessMapUv),x.push(M.sheenColorMapUv),x.push(M.sheenRoughnessMapUv),x.push(M.specularMapUv),x.push(M.specularColorMapUv),x.push(M.specularIntensityMapUv),x.push(M.transmissionMapUv),x.push(M.thicknessMapUv),x.push(M.combine),x.push(M.fogExp2),x.push(M.sizeAttenuation),x.push(M.morphTargetsCount),x.push(M.morphAttributeCount),x.push(M.numDirLights),x.push(M.numPointLights),x.push(M.numSpotLights),x.push(M.numSpotLightMaps),x.push(M.numHemiLights),x.push(M.numRectAreaLights),x.push(M.numDirLightShadows),x.push(M.numPointLightShadows),x.push(M.numSpotLightShadows),x.push(M.numSpotLightShadowsWithMaps),x.push(M.numLightProbes),x.push(M.shadowMapType),x.push(M.toneMapping),x.push(M.numClippingPlanes),x.push(M.numClipIntersection),x.push(M.depthPacking)}function _(x,M){o.disableAll(),M.instancing&&o.enable(0),M.instancingColor&&o.enable(1),M.instancingMorph&&o.enable(2),M.matcap&&o.enable(3),M.envMap&&o.enable(4),M.normalMapObjectSpace&&o.enable(5),M.normalMapTangentSpace&&o.enable(6),M.clearcoat&&o.enable(7),M.iridescence&&o.enable(8),M.alphaTest&&o.enable(9),M.vertexColors&&o.enable(10),M.vertexAlphas&&o.enable(11),M.vertexUv1s&&o.enable(12),M.vertexUv2s&&o.enable(13),M.vertexUv3s&&o.enable(14),M.vertexTangents&&o.enable(15),M.anisotropy&&o.enable(16),M.alphaHash&&o.enable(17),M.batching&&o.enable(18),M.dispersion&&o.enable(19),M.batchingColor&&o.enable(20),M.gradientMap&&o.enable(21),M.packedNormalMap&&o.enable(22),M.vertexNormals&&o.enable(23),x.push(o.mask),o.disableAll(),M.fog&&o.enable(0),M.useFog&&o.enable(1),M.flatShading&&o.enable(2),M.logarithmicDepthBuffer&&o.enable(3),M.reversedDepthBuffer&&o.enable(4),M.skinning&&o.enable(5),M.morphTargets&&o.enable(6),M.morphNormals&&o.enable(7),M.morphColors&&o.enable(8),M.premultipliedAlpha&&o.enable(9),M.shadowMapEnabled&&o.enable(10),M.doubleSided&&o.enable(11),M.flipSided&&o.enable(12),M.useDepthPacking&&o.enable(13),M.dithering&&o.enable(14),M.transmission&&o.enable(15),M.sheen&&o.enable(16),M.opaque&&o.enable(17),M.pointsUvs&&o.enable(18),M.decodeVideoTexture&&o.enable(19),M.decodeVideoTextureEmissive&&o.enable(20),M.alphaToCoverage&&o.enable(21),M.numLightProbeGrids>0&&o.enable(22),M.hasPositionAttribute&&o.enable(23),x.push(o.mask)}function I(x){let M=d[x.type],A;if(M){let R=tn[M];A=uh.clone(R.uniforms)}else A=x.uniforms;return A}function S(x,M){let A=u.get(M);return A!==void 0?++A.usedTimes:(A=new gx(i,M,x,r),c.push(A),u.set(M,A)),A}function v(x){if(--x.usedTimes===0){let M=c.indexOf(x);c[M]=c[c.length-1],c.pop(),u.delete(x.cacheKey),x.destroy()}}function E(x){a.remove(x)}function $(){a.dispose()}return{getParameters:g,getProgramCacheKey:m,getUniforms:I,acquireProgram:S,releaseProgram:v,releaseShaderCache:E,programs:c,dispose:$}}function vx(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function r(o,a,l){i.get(o)[a]=l}function s(){i=new WeakMap}return{has:e,get:t,remove:n,update:r,dispose:s}}function Ex(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function Ah(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function kh(){let i=[],e=0,t=[],n=[],r=[];function s(){e=0,t.length=0,n.length=0,r.length=0}function o(f){let d=0;return f.isInstancedMesh&&(d+=2),f.isSkinnedMesh&&(d+=1),d}function a(f,d,b,g,m,p){let _=i[e];return _===void 0?(_={id:f.id,object:f,geometry:d,material:b,materialVariant:o(f),groupOrder:g,renderOrder:f.renderOrder,z:m,group:p},i[e]=_):(_.id=f.id,_.object=f,_.geometry=d,_.material=b,_.materialVariant=o(f),_.groupOrder=g,_.renderOrder=f.renderOrder,_.z=m,_.group=p),e++,_}function l(f,d,b,g,m,p){let _=a(f,d,b,g,m,p);b.transmission>0?n.push(_):b.transparent===!0?r.push(_):t.push(_)}function c(f,d,b,g,m,p){let _=a(f,d,b,g,m,p);b.transmission>0?n.unshift(_):b.transparent===!0?r.unshift(_):t.unshift(_)}function u(f,d,b){t.length>1&&t.sort(f||Ex),n.length>1&&n.sort(d||Ah),r.length>1&&r.sort(d||Ah),b&&(t.reverse(),n.reverse(),r.reverse())}function h(){for(let f=e,d=i.length;f<d;f++){let b=i[f];if(b.id===null)break;b.id=null,b.object=null,b.geometry=null,b.material=null,b.group=null}}return{opaque:t,transmissive:n,transparent:r,init:s,push:l,unshift:c,finish:h,sort:u}}function yx(){let i=new WeakMap;function e(n,r){let s=i.get(n),o;return s===void 0?(o=new kh,i.set(n,[o])):r>=s.length?(o=new kh,s.push(o)):o=s[r],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function Rx(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new H,color:new Qe};break;case"SpotLight":t={position:new H,direction:new H,color:new Qe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new H,color:new Qe,distance:0,decay:0};break;case"HemisphereLight":t={direction:new H,skyColor:new Qe,groundColor:new Qe};break;case"RectAreaLight":t={color:new Qe,position:new H,halfWidth:new H,halfHeight:new H};break}return i[e.id]=t,t}}}function Ux(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Se};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Se};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Se,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var $x=0;function Ax(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function kx(i){let e=new Rx,t=Ux(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new H);let r=new H,s=new rt,o=new rt;function a(c){let u=0,h=0,f=0;for(let M=0;M<9;M++)n.probe[M].set(0,0,0);let d=0,b=0,g=0,m=0,p=0,_=0,I=0,S=0,v=0,E=0,$=0;c.sort(Ax);for(let M=0,A=c.length;M<A;M++){let R=c[M],P=R.color,U=R.intensity,Q=R.distance,V=null;if(R.shadow&&R.shadow.map&&(R.shadow.map.texture.format===wn?V=R.shadow.map.texture:V=R.shadow.map.depthTexture||R.shadow.map.texture),R.isAmbientLight)u+=P.r*U,h+=P.g*U,f+=P.b*U;else if(R.isLightProbe){for(let D=0;D<9;D++)n.probe[D].addScaledVector(R.sh.coefficients[D],U);$++}else if(R.isDirectionalLight){let D=e.get(R);if(D.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){let j=R.shadow,ae=t.get(R);ae.shadowIntensity=j.intensity,ae.shadowBias=j.bias,ae.shadowNormalBias=j.normalBias,ae.shadowRadius=j.radius,ae.shadowMapSize=j.mapSize,n.directionalShadow[d]=ae,n.directionalShadowMap[d]=V,n.directionalShadowMatrix[d]=R.shadow.matrix,_++}n.directional[d]=D,d++}else if(R.isSpotLight){let D=e.get(R);D.position.setFromMatrixPosition(R.matrixWorld),D.color.copy(P).multiplyScalar(U),D.distance=Q,D.coneCos=Math.cos(R.angle),D.penumbraCos=Math.cos(R.angle*(1-R.penumbra)),D.decay=R.decay,n.spot[g]=D;let j=R.shadow;if(R.map&&(n.spotLightMap[v]=R.map,v++,j.updateMatrices(R),R.castShadow&&E++),n.spotLightMatrix[g]=j.matrix,R.castShadow){let ae=t.get(R);ae.shadowIntensity=j.intensity,ae.shadowBias=j.bias,ae.shadowNormalBias=j.normalBias,ae.shadowRadius=j.radius,ae.shadowMapSize=j.mapSize,n.spotShadow[g]=ae,n.spotShadowMap[g]=V,S++}g++}else if(R.isRectAreaLight){let D=e.get(R);D.color.copy(P).multiplyScalar(U),D.halfWidth.set(R.width*.5,0,0),D.halfHeight.set(0,R.height*.5,0),n.rectArea[m]=D,m++}else if(R.isPointLight){let D=e.get(R);if(D.color.copy(R.color).multiplyScalar(R.intensity),D.distance=R.distance,D.decay=R.decay,R.castShadow){let j=R.shadow,ae=t.get(R);ae.shadowIntensity=j.intensity,ae.shadowBias=j.bias,ae.shadowNormalBias=j.normalBias,ae.shadowRadius=j.radius,ae.shadowMapSize=j.mapSize,ae.shadowCameraNear=j.camera.near,ae.shadowCameraFar=j.camera.far,n.pointShadow[b]=ae,n.pointShadowMap[b]=V,n.pointShadowMatrix[b]=R.shadow.matrix,I++}n.point[b]=D,b++}else if(R.isHemisphereLight){let D=e.get(R);D.skyColor.copy(R.color).multiplyScalar(U),D.groundColor.copy(R.groundColor).multiplyScalar(U),n.hemi[p]=D,p++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ue.LTC_FLOAT_1,n.rectAreaLTC2=Ue.LTC_FLOAT_2):(n.rectAreaLTC1=Ue.LTC_HALF_1,n.rectAreaLTC2=Ue.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=h,n.ambient[2]=f;let x=n.hash;(x.directionalLength!==d||x.pointLength!==b||x.spotLength!==g||x.rectAreaLength!==m||x.hemiLength!==p||x.numDirectionalShadows!==_||x.numPointShadows!==I||x.numSpotShadows!==S||x.numSpotMaps!==v||x.numLightProbes!==$)&&(n.directional.length=d,n.spot.length=g,n.rectArea.length=m,n.point.length=b,n.hemi.length=p,n.directionalShadow.length=_,n.directionalShadowMap.length=_,n.pointShadow.length=I,n.pointShadowMap.length=I,n.spotShadow.length=S,n.spotShadowMap.length=S,n.directionalShadowMatrix.length=_,n.pointShadowMatrix.length=I,n.spotLightMatrix.length=S+v-E,n.spotLightMap.length=v,n.numSpotLightShadowsWithMaps=E,n.numLightProbes=$,x.directionalLength=d,x.pointLength=b,x.spotLength=g,x.rectAreaLength=m,x.hemiLength=p,x.numDirectionalShadows=_,x.numPointShadows=I,x.numSpotShadows=S,x.numSpotMaps=v,x.numLightProbes=$,n.version=$x++)}function l(c,u){let h=0,f=0,d=0,b=0,g=0,m=u.matrixWorldInverse;for(let p=0,_=c.length;p<_;p++){let I=c[p];if(I.isDirectionalLight){let S=n.directional[h];S.direction.setFromMatrixPosition(I.matrixWorld),r.setFromMatrixPosition(I.target.matrixWorld),S.direction.sub(r),S.direction.transformDirection(m),h++}else if(I.isSpotLight){let S=n.spot[d];S.position.setFromMatrixPosition(I.matrixWorld),S.position.applyMatrix4(m),S.direction.setFromMatrixPosition(I.matrixWorld),r.setFromMatrixPosition(I.target.matrixWorld),S.direction.sub(r),S.direction.transformDirection(m),d++}else if(I.isRectAreaLight){let S=n.rectArea[b];S.position.setFromMatrixPosition(I.matrixWorld),S.position.applyMatrix4(m),o.identity(),s.copy(I.matrixWorld),s.premultiply(m),o.extractRotation(s),S.halfWidth.set(I.width*.5,0,0),S.halfHeight.set(0,I.height*.5,0),S.halfWidth.applyMatrix4(o),S.halfHeight.applyMatrix4(o),b++}else if(I.isPointLight){let S=n.point[f];S.position.setFromMatrixPosition(I.matrixWorld),S.position.applyMatrix4(m),f++}else if(I.isHemisphereLight){let S=n.hemi[g];S.direction.setFromMatrixPosition(I.matrixWorld),S.direction.transformDirection(m),g++}}}return{setup:a,setupView:l,state:n}}function Xh(i){let e=new kx(i),t=[],n=[],r=[];function s(f){h.camera=f,t.length=0,n.length=0,r.length=0}function o(f){t.push(f)}function a(f){n.push(f)}function l(f){r.push(f)}function c(){e.setup(t)}function u(f){e.setupView(t,f)}let h={lightsArray:t,shadowsArray:n,lightProbeGridArray:r,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:s,state:h,setupLights:c,setupLightsView:u,pushLight:o,pushShadow:a,pushLightProbeGrid:l}}function Xx(i){let e=new WeakMap;function t(r,s=0){let o=e.get(r),a;return o===void 0?(a=new Xh(i),e.set(r,[a])):s>=o.length?(a=new Xh(i),o.push(a)):a=o[s],a}function n(){e=new WeakMap}return{get:t,dispose:n}}var Fx=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Hx=`uniform sampler2D shadow_pass;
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
}`,wx=[new H(1,0,0),new H(-1,0,0),new H(0,1,0),new H(0,-1,0),new H(0,0,1),new H(0,0,-1)],Px=[new H(0,-1,0),new H(0,-1,0),new H(0,0,1),new H(0,0,-1),new H(0,-1,0),new H(0,-1,0)],Fh=new rt,po=new H,lu=new H;function Lx(i,e,t){let n=new Kr,r=new Se,s=new Se,o=new yt,a=new ya,l=new Ra,c={},u=t.maxTextureSize,h={[fn]:si,[si]:fn,[ti]:ti},f=new Ut({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Se},radius:{value:4}},vertexShader:Fx,fragmentShader:Hx}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let b=new Lt;b.setAttribute("position",new Pt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let g=new ft(b,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=er;let p=this.type;this.render=function(E,$,x){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||E.length===0)return;this.type===vf&&(qe("WebGLShadowMap: PCFSoftShadowMap has been deprecated. Using PCFShadowMap instead."),this.type=er);let M=i.getRenderTarget(),A=i.getActiveCubeFace(),R=i.getActiveMipmapLevel(),P=i.state;P.setBlending(Wi),P.buffers.depth.getReversed()===!0?P.buffers.color.setClear(0,0,0,0):P.buffers.color.setClear(1,1,1,1),P.buffers.depth.setTest(!0),P.setScissorTest(!1);let U=p!==this.type;U&&$.traverse(function(Q){Q.material&&(Array.isArray(Q.material)?Q.material.forEach(V=>V.needsUpdate=!0):Q.material.needsUpdate=!0)});for(let Q=0,V=E.length;Q<V;Q++){let D=E[Q],j=D.shadow;if(j===void 0){qe("WebGLShadowMap:",D,"has no shadow.");continue}if(j.autoUpdate===!1&&j.needsUpdate===!1)continue;r.copy(j.mapSize);let ae=j.getFrameExtents();r.multiply(ae),s.copy(j.mapSize),(r.x>u||r.y>u)&&(r.x>u&&(s.x=Math.floor(u/ae.x),r.x=s.x*ae.x,j.mapSize.x=s.x),r.y>u&&(s.y=Math.floor(u/ae.y),r.y=s.y*ae.y,j.mapSize.y=s.y));let be=i.state.buffers.depth.getReversed();if(j.camera._reversedDepth=be,j.map===null||U===!0){if(j.map!==null&&(j.map.depthTexture!==null&&(j.map.depthTexture.dispose(),j.map.depthTexture=null),j.map.dispose()),this.type===Jr){if(D.isPointLight){qe("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}j.map=new ei(r.x,r.y,{format:wn,type:Ei,minFilter:Xt,magFilter:Xt,generateMipmaps:!1}),j.map.texture.name=D.name+".shadowMap",j.map.depthTexture=new Hi(r.x,r.y,vi),j.map.depthTexture.name=D.name+".shadowMapDepth",j.map.depthTexture.format=Di,j.map.depthTexture.compareFunction=null,j.map.depthTexture.minFilter=Qt,j.map.depthTexture.magFilter=Qt}else D.isPointLight?(j.map=new kc(r.x),j.map.depthTexture=new Ta(r.x,Ci)):(j.map=new ei(r.x,r.y),j.map.depthTexture=new Hi(r.x,r.y,Ci)),j.map.depthTexture.name=D.name+".shadowMap",j.map.depthTexture.format=Di,this.type===er?(j.map.depthTexture.compareFunction=be?Rc:yc,j.map.depthTexture.minFilter=Xt,j.map.depthTexture.magFilter=Xt):(j.map.depthTexture.compareFunction=null,j.map.depthTexture.minFilter=Qt,j.map.depthTexture.magFilter=Qt);j.camera.updateProjectionMatrix()}let N=j.map.isWebGLCubeRenderTarget?6:1;for(let oe=0;oe<N;oe++){if(j.map.isWebGLCubeRenderTarget)i.setRenderTarget(j.map,oe),i.clear();else{oe===0&&(i.setRenderTarget(j.map),i.clear());let ne=j.getViewport(oe);o.set(s.x*ne.x,s.y*ne.y,s.x*ne.z,s.y*ne.w),P.viewport(o)}if(D.isPointLight){let ne=j.camera,me=j.matrix,ke=D.distance||ne.far;ke!==ne.far&&(ne.far=ke,ne.updateProjectionMatrix()),po.setFromMatrixPosition(D.matrixWorld),ne.position.copy(po),lu.copy(ne.position),lu.add(wx[oe]),ne.up.copy(Px[oe]),ne.lookAt(lu),ne.updateMatrixWorld(),me.makeTranslation(-po.x,-po.y,-po.z),Fh.multiplyMatrices(ne.projectionMatrix,ne.matrixWorldInverse),j._frustum.setFromProjectionMatrix(Fh,ne.coordinateSystem,ne.reversedDepth)}else j.updateMatrices(D);n=j.getFrustum(),S($,x,j.camera,D,this.type)}j.isPointLightShadow!==!0&&this.type===Jr&&_(j,x),j.needsUpdate=!1}p=this.type,m.needsUpdate=!1,i.setRenderTarget(M,A,R)};function _(E,$){let x=e.update(g);f.defines.VSM_SAMPLES!==E.blurSamples&&(f.defines.VSM_SAMPLES=E.blurSamples,d.defines.VSM_SAMPLES=E.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),E.mapPass===null&&(E.mapPass=new ei(r.x,r.y,{format:wn,type:Ei})),f.uniforms.shadow_pass.value=E.map.depthTexture,f.uniforms.resolution.value=E.mapSize,f.uniforms.radius.value=E.radius,i.setRenderTarget(E.mapPass),i.clear(),i.renderBufferDirect($,null,x,f,g,null),d.uniforms.shadow_pass.value=E.mapPass.texture,d.uniforms.resolution.value=E.mapSize,d.uniforms.radius.value=E.radius,i.setRenderTarget(E.map),i.clear(),i.renderBufferDirect($,null,x,d,g,null)}function I(E,$,x,M){let A=null,R=x.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(R!==void 0)A=R;else if(A=x.isPointLight===!0?l:a,i.localClippingEnabled&&$.clipShadows===!0&&Array.isArray($.clippingPlanes)&&$.clippingPlanes.length!==0||$.displacementMap&&$.displacementScale!==0||$.alphaMap&&$.alphaTest>0||$.map&&$.alphaTest>0||$.alphaToCoverage===!0){let P=A.uuid,U=$.uuid,Q=c[P];Q===void 0&&(Q={},c[P]=Q);let V=Q[U];V===void 0&&(V=A.clone(),Q[U]=V,$.addEventListener("dispose",v)),A=V}if(A.visible=$.visible,A.wireframe=$.wireframe,M===Jr?A.side=$.shadowSide!==null?$.shadowSide:$.side:A.side=$.shadowSide!==null?$.shadowSide:h[$.side],A.alphaMap=$.alphaMap,A.alphaTest=$.alphaToCoverage===!0?.5:$.alphaTest,A.map=$.map,A.clipShadows=$.clipShadows,A.clippingPlanes=$.clippingPlanes,A.clipIntersection=$.clipIntersection,A.displacementMap=$.displacementMap,A.displacementScale=$.displacementScale,A.displacementBias=$.displacementBias,A.wireframeLinewidth=$.wireframeLinewidth,A.linewidth=$.linewidth,x.isPointLight===!0&&A.isMeshDistanceMaterial===!0){let P=i.properties.get(A);P.light=x}return A}function S(E,$,x,M,A){if(E.visible===!1)return;if(E.layers.test($.layers)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&A===Jr)&&(!E.frustumCulled||n.intersectsObject(E))){E.modelViewMatrix.multiplyMatrices(x.matrixWorldInverse,E.matrixWorld);let U=e.update(E),Q=E.material;if(Array.isArray(Q)){let V=U.groups;for(let D=0,j=V.length;D<j;D++){let ae=V[D],be=Q[ae.materialIndex];if(be&&be.visible){let N=I(E,be,M,A);E.onBeforeShadow(i,E,$,x,U,N,ae),i.renderBufferDirect(x,null,U,N,E,ae),E.onAfterShadow(i,E,$,x,U,N,ae)}}}else if(Q.visible){let V=I(E,Q,M,A);E.onBeforeShadow(i,E,$,x,U,V,null),i.renderBufferDirect(x,null,U,V,E,null),E.onAfterShadow(i,E,$,x,U,V,null)}}let P=E.children;for(let U=0,Q=P.length;U<Q;U++)S(P[U],$,x,M,A)}function v(E){E.target.removeEventListener("dispose",v);for(let x in c){let M=c[x],A=E.target.uuid;A in M&&(M[A].dispose(),delete M[A])}}}function Cx(i,e){function t(){let G=!1,Ie=new yt,de=null,ye=new yt(0,0,0,0);return{setMask:function(Fe){de!==Fe&&!G&&(i.colorMask(Fe,Fe,Fe,Fe),de=Fe)},setLocked:function(Fe){G=Fe},setClear:function(Fe,xe,Ce,Pe,At){At===!0&&(Fe*=Pe,xe*=Pe,Ce*=Pe),Ie.set(Fe,xe,Ce,Pe),ye.equals(Ie)===!1&&(i.clearColor(Fe,xe,Ce,Pe),ye.copy(Ie))},reset:function(){G=!1,de=null,ye.set(-1,0,0,0)}}}function n(){let G=!1,Ie=!1,de=null,ye=null,Fe=null;return{setReversed:function(xe){if(Ie!==xe){let Ce=e.get("EXT_clip_control");xe?Ce.clipControlEXT(Ce.LOWER_LEFT_EXT,Ce.ZERO_TO_ONE_EXT):Ce.clipControlEXT(Ce.LOWER_LEFT_EXT,Ce.NEGATIVE_ONE_TO_ONE_EXT),Ie=xe;let Pe=Fe;Fe=null,this.setClear(Pe)}},getReversed:function(){return Ie},setTest:function(xe){xe?C(i.DEPTH_TEST):ie(i.DEPTH_TEST)},setMask:function(xe){de!==xe&&!G&&(i.depthMask(xe),de=xe)},setFunc:function(xe){if(Ie&&(xe=nh[xe]),ye!==xe){switch(xe){case sa:i.depthFunc(i.NEVER);break;case oa:i.depthFunc(i.ALWAYS);break;case aa:i.depthFunc(i.LESS);break;case zn:i.depthFunc(i.LEQUAL);break;case ca:i.depthFunc(i.EQUAL);break;case la:i.depthFunc(i.GEQUAL);break;case ua:i.depthFunc(i.GREATER);break;case fa:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}ye=xe}},setLocked:function(xe){G=xe},setClear:function(xe){Fe!==xe&&(Fe=xe,Ie&&(xe=1-xe),i.clearDepth(xe))},reset:function(){G=!1,de=null,ye=null,Fe=null,Ie=!1}}}function r(){let G=!1,Ie=null,de=null,ye=null,Fe=null,xe=null,Ce=null,Pe=null,At=null;return{setTest:function(Mt){G||(Mt?C(i.STENCIL_TEST):ie(i.STENCIL_TEST))},setMask:function(Mt){Ie!==Mt&&!G&&(i.stencilMask(Mt),Ie=Mt)},setFunc:function(Mt,Oi,Vi){(de!==Mt||ye!==Oi||Fe!==Vi)&&(i.stencilFunc(Mt,Oi,Vi),de=Mt,ye=Oi,Fe=Vi)},setOp:function(Mt,Oi,Vi){(xe!==Mt||Ce!==Oi||Pe!==Vi)&&(i.stencilOp(Mt,Oi,Vi),xe=Mt,Ce=Oi,Pe=Vi)},setLocked:function(Mt){G=Mt},setClear:function(Mt){At!==Mt&&(i.clearStencil(Mt),At=Mt)},reset:function(){G=!1,Ie=null,de=null,ye=null,Fe=null,xe=null,Ce=null,Pe=null,At=null}}}let s=new t,o=new n,a=new r,l=new WeakMap,c=new WeakMap,u={},h={},f={},d=new WeakMap,b=[],g=null,m=!1,p=null,_=null,I=null,S=null,v=null,E=null,$=null,x=new Qe(0,0,0),M=0,A=!1,R=null,P=null,U=null,Q=null,V=null,D=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),j=!1,ae=0,be=i.getParameter(i.VERSION);be.indexOf("WebGL")!==-1?(ae=parseFloat(/^WebGL (\d)/.exec(be)[1]),j=ae>=1):be.indexOf("OpenGL ES")!==-1&&(ae=parseFloat(/^OpenGL ES (\d)/.exec(be)[1]),j=ae>=2);let N=null,oe={},ne=i.getParameter(i.SCISSOR_BOX),me=i.getParameter(i.VIEWPORT),ke=new yt().fromArray(ne),X=new yt().fromArray(me);function F(G,Ie,de,ye){let Fe=new Uint8Array(4),xe=i.createTexture();i.bindTexture(G,xe),i.texParameteri(G,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(G,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Ce=0;Ce<de;Ce++)G===i.TEXTURE_3D||G===i.TEXTURE_2D_ARRAY?i.texImage3D(Ie,0,i.RGBA,1,1,ye,0,i.RGBA,i.UNSIGNED_BYTE,Fe):i.texImage2D(Ie+Ce,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Fe);return xe}let J={};J[i.TEXTURE_2D]=F(i.TEXTURE_2D,i.TEXTURE_2D,1),J[i.TEXTURE_CUBE_MAP]=F(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),J[i.TEXTURE_2D_ARRAY]=F(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),J[i.TEXTURE_3D]=F(i.TEXTURE_3D,i.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),a.setClear(0),C(i.DEPTH_TEST),o.setFunc(zn),ce(!1),he(wl),C(i.CULL_FACE),Z(Wi);function C(G){u[G]!==!0&&(i.enable(G),u[G]=!0)}function ie(G){u[G]!==!1&&(i.disable(G),u[G]=!1)}function z(G,Ie){return f[G]!==Ie?(i.bindFramebuffer(G,Ie),f[G]=Ie,G===i.DRAW_FRAMEBUFFER&&(f[i.FRAMEBUFFER]=Ie),G===i.FRAMEBUFFER&&(f[i.DRAW_FRAMEBUFFER]=Ie),!0):!1}function se(G,Ie){let de=b,ye=!1;if(G){de=d.get(Ie),de===void 0&&(de=[],d.set(Ie,de));let Fe=G.textures;if(de.length!==Fe.length||de[0]!==i.COLOR_ATTACHMENT0){for(let xe=0,Ce=Fe.length;xe<Ce;xe++)de[xe]=i.COLOR_ATTACHMENT0+xe;de.length=Fe.length,ye=!0}}else de[0]!==i.BACK&&(de[0]=i.BACK,ye=!0);ye&&i.drawBuffers(de)}function L(G){return g!==G?(i.useProgram(G),g=G,!0):!1}let q={[Rn]:i.FUNC_ADD,[yf]:i.FUNC_SUBTRACT,[Rf]:i.FUNC_REVERSE_SUBTRACT};q[Uf]=i.MIN,q[$f]=i.MAX;let O={[Af]:i.ZERO,[kf]:i.ONE,[Xf]:i.SRC_COLOR,[na]:i.SRC_ALPHA,[Cf]:i.SRC_ALPHA_SATURATE,[Pf]:i.DST_COLOR,[Hf]:i.DST_ALPHA,[Ff]:i.ONE_MINUS_SRC_COLOR,[ra]:i.ONE_MINUS_SRC_ALPHA,[Lf]:i.ONE_MINUS_DST_COLOR,[wf]:i.ONE_MINUS_DST_ALPHA,[Nf]:i.CONSTANT_COLOR,[Of]:i.ONE_MINUS_CONSTANT_COLOR,[Vf]:i.CONSTANT_ALPHA,[Gf]:i.ONE_MINUS_CONSTANT_ALPHA};function Z(G,Ie,de,ye,Fe,xe,Ce,Pe,At,Mt){if(G===Wi){m===!0&&(ie(i.BLEND),m=!1);return}if(m===!1&&(C(i.BLEND),m=!0),G!==Ef){if(G!==p||Mt!==A){if((_!==Rn||v!==Rn)&&(i.blendEquation(i.FUNC_ADD),_=Rn,v=Rn),Mt)switch(G){case jn:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case _i:i.blendFunc(i.ONE,i.ONE);break;case Pl:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Ll:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Ke("WebGLState: Invalid blending: ",G);break}else switch(G){case jn:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case _i:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Pl:Ke("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Ll:Ke("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Ke("WebGLState: Invalid blending: ",G);break}I=null,S=null,E=null,$=null,x.set(0,0,0),M=0,p=G,A=Mt}return}Fe=Fe||Ie,xe=xe||de,Ce=Ce||ye,(Ie!==_||Fe!==v)&&(i.blendEquationSeparate(q[Ie],q[Fe]),_=Ie,v=Fe),(de!==I||ye!==S||xe!==E||Ce!==$)&&(i.blendFuncSeparate(O[de],O[ye],O[xe],O[Ce]),I=de,S=ye,E=xe,$=Ce),(Pe.equals(x)===!1||At!==M)&&(i.blendColor(Pe.r,Pe.g,Pe.b,At),x.copy(Pe),M=At),p=G,A=!1}function K(G,Ie){G.side===ti?ie(i.CULL_FACE):C(i.CULL_FACE);let de=G.side===si;Ie&&(de=!de),ce(de),G.blending===jn&&G.transparent===!1?Z(Wi):Z(G.blending,G.blendEquation,G.blendSrc,G.blendDst,G.blendEquationAlpha,G.blendSrcAlpha,G.blendDstAlpha,G.blendColor,G.blendAlpha,G.premultipliedAlpha),o.setFunc(G.depthFunc),o.setTest(G.depthTest),o.setMask(G.depthWrite),s.setMask(G.colorWrite);let ye=G.stencilWrite;a.setTest(ye),ye&&(a.setMask(G.stencilWriteMask),a.setFunc(G.stencilFunc,G.stencilRef,G.stencilFuncMask),a.setOp(G.stencilFail,G.stencilZFail,G.stencilZPass)),Xe(G.polygonOffset,G.polygonOffsetFactor,G.polygonOffsetUnits),G.alphaToCoverage===!0?C(i.SAMPLE_ALPHA_TO_COVERAGE):ie(i.SAMPLE_ALPHA_TO_COVERAGE)}function ce(G){R!==G&&(G?i.frontFace(i.CW):i.frontFace(i.CCW),R=G)}function he(G){G!==_f?(C(i.CULL_FACE),G!==P&&(G===wl?i.cullFace(i.BACK):G===If?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):ie(i.CULL_FACE),P=G}function Me(G){G!==U&&(j&&i.lineWidth(G),U=G)}function Xe(G,Ie,de){G?(C(i.POLYGON_OFFSET_FILL),(Q!==Ie||V!==de)&&(Q=Ie,V=de,o.getReversed()&&(Ie=-Ie),i.polygonOffset(Ie,de))):ie(i.POLYGON_OFFSET_FILL)}function fe(G){G?C(i.SCISSOR_TEST):ie(i.SCISSOR_TEST)}function ge(G){G===void 0&&(G=i.TEXTURE0+D-1),N!==G&&(i.activeTexture(G),N=G)}function w(G,Ie,de){de===void 0&&(N===null?de=i.TEXTURE0+D-1:de=N);let ye=oe[de];ye===void 0&&(ye={type:void 0,texture:void 0},oe[de]=ye),(ye.type!==G||ye.texture!==Ie)&&(N!==de&&(i.activeTexture(de),N=de),i.bindTexture(G,Ie||J[G]),ye.type=G,ye.texture=Ie)}function We(){let G=oe[N];G!==void 0&&G.type!==void 0&&(i.bindTexture(G.type,null),G.type=void 0,G.texture=void 0)}function De(){try{i.compressedTexImage2D(...arguments)}catch(G){Ke("WebGLState:",G)}}function k(){try{i.compressedTexImage3D(...arguments)}catch(G){Ke("WebGLState:",G)}}function T(){try{i.texSubImage2D(...arguments)}catch(G){Ke("WebGLState:",G)}}function Y(){try{i.texSubImage3D(...arguments)}catch(G){Ke("WebGLState:",G)}}function te(){try{i.compressedTexSubImage2D(...arguments)}catch(G){Ke("WebGLState:",G)}}function le(){try{i.compressedTexSubImage3D(...arguments)}catch(G){Ke("WebGLState:",G)}}function Te(){try{i.texStorage2D(...arguments)}catch(G){Ke("WebGLState:",G)}}function _e(){try{i.texStorage3D(...arguments)}catch(G){Ke("WebGLState:",G)}}function ue(){try{i.texImage2D(...arguments)}catch(G){Ke("WebGLState:",G)}}function pe(){try{i.texImage3D(...arguments)}catch(G){Ke("WebGLState:",G)}}function ve(G){return h[G]!==void 0?h[G]:i.getParameter(G)}function Ne(G,Ie){h[G]!==Ie&&(i.pixelStorei(G,Ie),h[G]=Ie)}function Re(G){ke.equals(G)===!1&&(i.scissor(G.x,G.y,G.z,G.w),ke.copy(G))}function Ee(G){X.equals(G)===!1&&(i.viewport(G.x,G.y,G.z,G.w),X.copy(G))}function Ge(G,Ie){let de=c.get(Ie);de===void 0&&(de=new WeakMap,c.set(Ie,de));let ye=de.get(G);ye===void 0&&(ye=i.getUniformBlockIndex(Ie,G.name),de.set(G,ye))}function Be(G,Ie){let ye=c.get(Ie).get(G);l.get(Ie)!==ye&&(i.uniformBlockBinding(Ie,ye,G.__bindingPointIndex),l.set(Ie,ye))}function Je(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),u={},h={},N=null,oe={},f={},d=new WeakMap,b=[],g=null,m=!1,p=null,_=null,I=null,S=null,v=null,E=null,$=null,x=new Qe(0,0,0),M=0,A=!1,R=null,P=null,U=null,Q=null,V=null,ke.set(0,0,i.canvas.width,i.canvas.height),X.set(0,0,i.canvas.width,i.canvas.height),s.reset(),o.reset(),a.reset()}return{buffers:{color:s,depth:o,stencil:a},enable:C,disable:ie,bindFramebuffer:z,drawBuffers:se,useProgram:L,setBlending:Z,setMaterial:K,setFlipSided:ce,setCullFace:he,setLineWidth:Me,setPolygonOffset:Xe,setScissorTest:fe,activeTexture:ge,bindTexture:w,unbindTexture:We,compressedTexImage2D:De,compressedTexImage3D:k,texImage2D:ue,texImage3D:pe,pixelStorei:Ne,getParameter:ve,updateUBOMapping:Ge,uniformBlockBinding:Be,texStorage2D:Te,texStorage3D:_e,texSubImage2D:T,texSubImage3D:Y,compressedTexSubImage2D:te,compressedTexSubImage3D:le,scissor:Re,viewport:Ee,reset:Je}}function Nx(i,e,t,n,r,s,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Se,u=new WeakMap,h=new Set,f,d=new WeakMap,b=!1;try{b=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(k,T){return b?new OffscreenCanvas(k,T):Pr("canvas")}function m(k,T,Y){let te=1,le=De(k);if((le.width>Y||le.height>Y)&&(te=Y/Math.max(le.width,le.height)),te<1)if(typeof HTMLImageElement<"u"&&k instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&k instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&k instanceof ImageBitmap||typeof VideoFrame<"u"&&k instanceof VideoFrame){let Te=Math.floor(te*le.width),_e=Math.floor(te*le.height);f===void 0&&(f=g(Te,_e));let ue=T?g(Te,_e):f;return ue.width=Te,ue.height=_e,ue.getContext("2d").drawImage(k,0,0,Te,_e),qe("WebGLRenderer: Texture has been resized from ("+le.width+"x"+le.height+") to ("+Te+"x"+_e+")."),ue}else return"data"in k&&qe("WebGLRenderer: Image in DataTexture is too big ("+le.width+"x"+le.height+")."),k;return k}function p(k){return k.generateMipmaps}function _(k){i.generateMipmap(k)}function I(k){return k.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:k.isWebGL3DRenderTarget?i.TEXTURE_3D:k.isWebGLArrayRenderTarget||k.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function S(k,T,Y,te,le,Te=!1){if(k!==null){if(i[k]!==void 0)return i[k];qe("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+k+"'")}let _e;te&&(_e=e.get("EXT_texture_norm16"),_e||qe("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let ue=T;if(T===i.RED&&(Y===i.FLOAT&&(ue=i.R32F),Y===i.HALF_FLOAT&&(ue=i.R16F),Y===i.UNSIGNED_BYTE&&(ue=i.R8),Y===i.UNSIGNED_SHORT&&_e&&(ue=_e.R16_EXT),Y===i.SHORT&&_e&&(ue=_e.R16_SNORM_EXT)),T===i.RED_INTEGER&&(Y===i.UNSIGNED_BYTE&&(ue=i.R8UI),Y===i.UNSIGNED_SHORT&&(ue=i.R16UI),Y===i.UNSIGNED_INT&&(ue=i.R32UI),Y===i.BYTE&&(ue=i.R8I),Y===i.SHORT&&(ue=i.R16I),Y===i.INT&&(ue=i.R32I)),T===i.RG&&(Y===i.FLOAT&&(ue=i.RG32F),Y===i.HALF_FLOAT&&(ue=i.RG16F),Y===i.UNSIGNED_BYTE&&(ue=i.RG8),Y===i.UNSIGNED_SHORT&&_e&&(ue=_e.RG16_EXT),Y===i.SHORT&&_e&&(ue=_e.RG16_SNORM_EXT)),T===i.RG_INTEGER&&(Y===i.UNSIGNED_BYTE&&(ue=i.RG8UI),Y===i.UNSIGNED_SHORT&&(ue=i.RG16UI),Y===i.UNSIGNED_INT&&(ue=i.RG32UI),Y===i.BYTE&&(ue=i.RG8I),Y===i.SHORT&&(ue=i.RG16I),Y===i.INT&&(ue=i.RG32I)),T===i.RGB_INTEGER&&(Y===i.UNSIGNED_BYTE&&(ue=i.RGB8UI),Y===i.UNSIGNED_SHORT&&(ue=i.RGB16UI),Y===i.UNSIGNED_INT&&(ue=i.RGB32UI),Y===i.BYTE&&(ue=i.RGB8I),Y===i.SHORT&&(ue=i.RGB16I),Y===i.INT&&(ue=i.RGB32I)),T===i.RGBA_INTEGER&&(Y===i.UNSIGNED_BYTE&&(ue=i.RGBA8UI),Y===i.UNSIGNED_SHORT&&(ue=i.RGBA16UI),Y===i.UNSIGNED_INT&&(ue=i.RGBA32UI),Y===i.BYTE&&(ue=i.RGBA8I),Y===i.SHORT&&(ue=i.RGBA16I),Y===i.INT&&(ue=i.RGBA32I)),T===i.RGB&&(Y===i.UNSIGNED_SHORT&&_e&&(ue=_e.RGB16_EXT),Y===i.SHORT&&_e&&(ue=_e.RGB16_SNORM_EXT),Y===i.UNSIGNED_INT_5_9_9_9_REV&&(ue=i.RGB9_E5),Y===i.UNSIGNED_INT_10F_11F_11F_REV&&(ue=i.R11F_G11F_B10F)),T===i.RGBA){let pe=Te?ks:nt.getTransfer(le);Y===i.FLOAT&&(ue=i.RGBA32F),Y===i.HALF_FLOAT&&(ue=i.RGBA16F),Y===i.UNSIGNED_BYTE&&(ue=pe===ut?i.SRGB8_ALPHA8:i.RGBA8),Y===i.UNSIGNED_SHORT&&_e&&(ue=_e.RGBA16_EXT),Y===i.SHORT&&_e&&(ue=_e.RGBA16_SNORM_EXT),Y===i.UNSIGNED_SHORT_4_4_4_4&&(ue=i.RGBA4),Y===i.UNSIGNED_SHORT_5_5_5_1&&(ue=i.RGB5_A1)}return(ue===i.R16F||ue===i.R32F||ue===i.RG16F||ue===i.RG32F||ue===i.RGBA16F||ue===i.RGBA32F)&&e.get("EXT_color_buffer_float"),ue}function v(k,T){let Y;return k?T===null||T===Ci||T===es?Y=i.DEPTH24_STENCIL8:T===vi?Y=i.DEPTH32F_STENCIL8:T===Wr&&(Y=i.DEPTH24_STENCIL8,qe("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===Ci||T===es?Y=i.DEPTH_COMPONENT24:T===vi?Y=i.DEPTH_COMPONENT32F:T===Wr&&(Y=i.DEPTH_COMPONENT16),Y}function E(k,T){return p(k)===!0||k.isFramebufferTexture&&k.minFilter!==Qt&&k.minFilter!==Xt?Math.log2(Math.max(T.width,T.height))+1:k.mipmaps!==void 0&&k.mipmaps.length>0?k.mipmaps.length:k.isCompressedTexture&&Array.isArray(k.image)?T.mipmaps.length:1}function $(k){let T=k.target;T.removeEventListener("dispose",$),M(T),T.isVideoTexture&&u.delete(T),T.isHTMLTexture&&h.delete(T)}function x(k){let T=k.target;T.removeEventListener("dispose",x),R(T)}function M(k){let T=n.get(k);if(T.__webglInit===void 0)return;let Y=k.source,te=d.get(Y);if(te){let le=te[T.__cacheKey];le.usedTimes--,le.usedTimes===0&&A(k),Object.keys(te).length===0&&d.delete(Y)}n.remove(k)}function A(k){let T=n.get(k);i.deleteTexture(T.__webglTexture);let Y=k.source,te=d.get(Y);delete te[T.__cacheKey],o.memory.textures--}function R(k){let T=n.get(k);if(k.depthTexture&&(k.depthTexture.dispose(),n.remove(k.depthTexture)),k.isWebGLCubeRenderTarget)for(let te=0;te<6;te++){if(Array.isArray(T.__webglFramebuffer[te]))for(let le=0;le<T.__webglFramebuffer[te].length;le++)i.deleteFramebuffer(T.__webglFramebuffer[te][le]);else i.deleteFramebuffer(T.__webglFramebuffer[te]);T.__webglDepthbuffer&&i.deleteRenderbuffer(T.__webglDepthbuffer[te])}else{if(Array.isArray(T.__webglFramebuffer))for(let te=0;te<T.__webglFramebuffer.length;te++)i.deleteFramebuffer(T.__webglFramebuffer[te]);else i.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&i.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&i.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let te=0;te<T.__webglColorRenderbuffer.length;te++)T.__webglColorRenderbuffer[te]&&i.deleteRenderbuffer(T.__webglColorRenderbuffer[te]);T.__webglDepthRenderbuffer&&i.deleteRenderbuffer(T.__webglDepthRenderbuffer)}let Y=k.textures;for(let te=0,le=Y.length;te<le;te++){let Te=n.get(Y[te]);Te.__webglTexture&&(i.deleteTexture(Te.__webglTexture),o.memory.textures--),n.remove(Y[te])}n.remove(k)}let P=0;function U(){P=0}function Q(){return P}function V(k){P=k}function D(){let k=P;return k>=r.maxTextures&&qe("WebGLTextures: Trying to use "+k+" texture units while this GPU supports only "+r.maxTextures),P+=1,k}function j(k){let T=[];return T.push(k.wrapS),T.push(k.wrapT),T.push(k.wrapR||0),T.push(k.magFilter),T.push(k.minFilter),T.push(k.anisotropy),T.push(k.internalFormat),T.push(k.format),T.push(k.type),T.push(k.generateMipmaps),T.push(k.premultiplyAlpha),T.push(k.flipY),T.push(k.unpackAlignment),T.push(k.colorSpace),T.join()}function ae(k,T){let Y=n.get(k);if(k.isVideoTexture&&w(k),k.isRenderTargetTexture===!1&&k.isExternalTexture!==!0&&k.version>0&&Y.__version!==k.version){let te=k.image;if(te===null)qe("WebGLRenderer: Texture marked for update but no image data found.");else if(te.complete===!1)qe("WebGLRenderer: Texture marked for update but image is incomplete");else{ie(Y,k,T);return}}else k.isExternalTexture&&(Y.__webglTexture=k.sourceTexture?k.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,Y.__webglTexture,i.TEXTURE0+T)}function be(k,T){let Y=n.get(k);if(k.isRenderTargetTexture===!1&&k.version>0&&Y.__version!==k.version){ie(Y,k,T);return}else k.isExternalTexture&&(Y.__webglTexture=k.sourceTexture?k.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,Y.__webglTexture,i.TEXTURE0+T)}function N(k,T){let Y=n.get(k);if(k.isRenderTargetTexture===!1&&k.version>0&&Y.__version!==k.version){ie(Y,k,T);return}t.bindTexture(i.TEXTURE_3D,Y.__webglTexture,i.TEXTURE0+T)}function oe(k,T){let Y=n.get(k);if(k.isCubeDepthTexture!==!0&&k.version>0&&Y.__version!==k.version){z(Y,k,T);return}t.bindTexture(i.TEXTURE_CUBE_MAP,Y.__webglTexture,i.TEXTURE0+T)}let ne={[gi]:i.REPEAT,[Bi]:i.CLAMP_TO_EDGE,[ha]:i.MIRRORED_REPEAT},me={[Qt]:i.NEAREST,[Bf]:i.NEAREST_MIPMAP_NEAREST,[no]:i.NEAREST_MIPMAP_LINEAR,[Xt]:i.LINEAR,[qa]:i.LINEAR_MIPMAP_NEAREST,[Ii]:i.LINEAR_MIPMAP_LINEAR},ke={[Yf]:i.NEVER,[Wf]:i.ALWAYS,[jf]:i.LESS,[yc]:i.LEQUAL,[zf]:i.EQUAL,[Rc]:i.GEQUAL,[Jf]:i.GREATER,[Zf]:i.NOTEQUAL};function X(k,T){if(T.type===vi&&e.has("OES_texture_float_linear")===!1&&(T.magFilter===Xt||T.magFilter===qa||T.magFilter===no||T.magFilter===Ii||T.minFilter===Xt||T.minFilter===qa||T.minFilter===no||T.minFilter===Ii)&&qe("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(k,i.TEXTURE_WRAP_S,ne[T.wrapS]),i.texParameteri(k,i.TEXTURE_WRAP_T,ne[T.wrapT]),(k===i.TEXTURE_3D||k===i.TEXTURE_2D_ARRAY)&&i.texParameteri(k,i.TEXTURE_WRAP_R,ne[T.wrapR]),i.texParameteri(k,i.TEXTURE_MAG_FILTER,me[T.magFilter]),i.texParameteri(k,i.TEXTURE_MIN_FILTER,me[T.minFilter]),T.compareFunction&&(i.texParameteri(k,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(k,i.TEXTURE_COMPARE_FUNC,ke[T.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===Qt||T.minFilter!==no&&T.minFilter!==Ii||T.type===vi&&e.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||n.get(T).__currentAnisotropy){let Y=e.get("EXT_texture_filter_anisotropic");i.texParameterf(k,Y.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,r.getMaxAnisotropy())),n.get(T).__currentAnisotropy=T.anisotropy}}}function F(k,T){let Y=!1;k.__webglInit===void 0&&(k.__webglInit=!0,T.addEventListener("dispose",$));let te=T.source,le=d.get(te);le===void 0&&(le={},d.set(te,le));let Te=j(T);if(Te!==k.__cacheKey){le[Te]===void 0&&(le[Te]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,Y=!0),le[Te].usedTimes++;let _e=le[k.__cacheKey];_e!==void 0&&(le[k.__cacheKey].usedTimes--,_e.usedTimes===0&&A(T)),k.__cacheKey=Te,k.__webglTexture=le[Te].texture}return Y}function J(k,T,Y){return Math.floor(Math.floor(k/Y)/T)}function C(k,T,Y,te){let Te=k.updateRanges;if(Te.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,T.width,T.height,Y,te,T.data);else{Te.sort((Ne,Re)=>Ne.start-Re.start);let _e=0;for(let Ne=1;Ne<Te.length;Ne++){let Re=Te[_e],Ee=Te[Ne],Ge=Re.start+Re.count,Be=J(Ee.start,T.width,4),Je=J(Re.start,T.width,4);Ee.start<=Ge+1&&Be===Je&&J(Ee.start+Ee.count-1,T.width,4)===Be?Re.count=Math.max(Re.count,Ee.start+Ee.count-Re.start):(++_e,Te[_e]=Ee)}Te.length=_e+1;let ue=t.getParameter(i.UNPACK_ROW_LENGTH),pe=t.getParameter(i.UNPACK_SKIP_PIXELS),ve=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,T.width);for(let Ne=0,Re=Te.length;Ne<Re;Ne++){let Ee=Te[Ne],Ge=Math.floor(Ee.start/4),Be=Math.ceil(Ee.count/4),Je=Ge%T.width,G=Math.floor(Ge/T.width),Ie=Be,de=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,Je),t.pixelStorei(i.UNPACK_SKIP_ROWS,G),t.texSubImage2D(i.TEXTURE_2D,0,Je,G,Ie,de,Y,te,T.data)}k.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,ue),t.pixelStorei(i.UNPACK_SKIP_PIXELS,pe),t.pixelStorei(i.UNPACK_SKIP_ROWS,ve)}}function ie(k,T,Y){let te=i.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(te=i.TEXTURE_2D_ARRAY),T.isData3DTexture&&(te=i.TEXTURE_3D);let le=F(k,T),Te=T.source;t.bindTexture(te,k.__webglTexture,i.TEXTURE0+Y);let _e=n.get(Te);if(Te.version!==_e.__version||le===!0){if(t.activeTexture(i.TEXTURE0+Y),(typeof ImageBitmap<"u"&&T.image instanceof ImageBitmap)===!1){let de=nt.getPrimaries(nt.workingColorSpace),ye=T.colorSpace===mn?null:nt.getPrimaries(T.colorSpace),Fe=T.colorSpace===mn||de===ye?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,T.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Fe)}t.pixelStorei(i.UNPACK_ALIGNMENT,T.unpackAlignment);let pe=m(T.image,!1,r.maxTextureSize);pe=We(T,pe);let ve=s.convert(T.format,T.colorSpace),Ne=s.convert(T.type),Re=S(T.internalFormat,ve,Ne,T.normalized,T.colorSpace,T.isVideoTexture);X(te,T);let Ee,Ge=T.mipmaps,Be=T.isVideoTexture!==!0,Je=_e.__version===void 0||le===!0,G=Te.dataReady,Ie=E(T,pe);if(T.isDepthTexture)Re=v(T.format===Hn,T.type),Je&&(Be?t.texStorage2D(i.TEXTURE_2D,1,Re,pe.width,pe.height):t.texImage2D(i.TEXTURE_2D,0,Re,pe.width,pe.height,0,ve,Ne,null));else if(T.isDataTexture)if(Ge.length>0){Be&&Je&&t.texStorage2D(i.TEXTURE_2D,Ie,Re,Ge[0].width,Ge[0].height);for(let de=0,ye=Ge.length;de<ye;de++)Ee=Ge[de],Be?G&&t.texSubImage2D(i.TEXTURE_2D,de,0,0,Ee.width,Ee.height,ve,Ne,Ee.data):t.texImage2D(i.TEXTURE_2D,de,Re,Ee.width,Ee.height,0,ve,Ne,Ee.data);T.generateMipmaps=!1}else Be?(Je&&t.texStorage2D(i.TEXTURE_2D,Ie,Re,pe.width,pe.height),G&&C(T,pe,ve,Ne)):t.texImage2D(i.TEXTURE_2D,0,Re,pe.width,pe.height,0,ve,Ne,pe.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){Be&&Je&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Ie,Re,Ge[0].width,Ge[0].height,pe.depth);for(let de=0,ye=Ge.length;de<ye;de++)if(Ee=Ge[de],T.format!==yi)if(ve!==null)if(Be){if(G)if(T.layerUpdates.size>0){let Fe=nu(Ee.width,Ee.height,T.format,T.type);for(let xe of T.layerUpdates){let Ce=Ee.data.subarray(xe*Fe/Ee.data.BYTES_PER_ELEMENT,(xe+1)*Fe/Ee.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,de,0,0,xe,Ee.width,Ee.height,1,ve,Ce)}T.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,de,0,0,0,Ee.width,Ee.height,pe.depth,ve,Ee.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,de,Re,Ee.width,Ee.height,pe.depth,0,Ee.data,0,0);else qe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Be?G&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,de,0,0,0,Ee.width,Ee.height,pe.depth,ve,Ne,Ee.data):t.texImage3D(i.TEXTURE_2D_ARRAY,de,Re,Ee.width,Ee.height,pe.depth,0,ve,Ne,Ee.data)}else{Be&&Je&&t.texStorage2D(i.TEXTURE_2D,Ie,Re,Ge[0].width,Ge[0].height);for(let de=0,ye=Ge.length;de<ye;de++)Ee=Ge[de],T.format!==yi?ve!==null?Be?G&&t.compressedTexSubImage2D(i.TEXTURE_2D,de,0,0,Ee.width,Ee.height,ve,Ee.data):t.compressedTexImage2D(i.TEXTURE_2D,de,Re,Ee.width,Ee.height,0,Ee.data):qe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Be?G&&t.texSubImage2D(i.TEXTURE_2D,de,0,0,Ee.width,Ee.height,ve,Ne,Ee.data):t.texImage2D(i.TEXTURE_2D,de,Re,Ee.width,Ee.height,0,ve,Ne,Ee.data)}else if(T.isDataArrayTexture)if(Be){if(Je&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Ie,Re,pe.width,pe.height,pe.depth),G)if(T.layerUpdates.size>0){let de=nu(pe.width,pe.height,T.format,T.type);for(let ye of T.layerUpdates){let Fe=pe.data.subarray(ye*de/pe.data.BYTES_PER_ELEMENT,(ye+1)*de/pe.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,ye,pe.width,pe.height,1,ve,Ne,Fe)}T.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,pe.width,pe.height,pe.depth,ve,Ne,pe.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,Re,pe.width,pe.height,pe.depth,0,ve,Ne,pe.data);else if(T.isData3DTexture)Be?(Je&&t.texStorage3D(i.TEXTURE_3D,Ie,Re,pe.width,pe.height,pe.depth),G&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,pe.width,pe.height,pe.depth,ve,Ne,pe.data)):t.texImage3D(i.TEXTURE_3D,0,Re,pe.width,pe.height,pe.depth,0,ve,Ne,pe.data);else if(T.isFramebufferTexture){if(Je)if(Be)t.texStorage2D(i.TEXTURE_2D,Ie,Re,pe.width,pe.height);else{let de=pe.width,ye=pe.height;for(let Fe=0;Fe<Ie;Fe++)t.texImage2D(i.TEXTURE_2D,Fe,Re,de,ye,0,ve,Ne,null),de>>=1,ye>>=1}}else if(T.isHTMLTexture){if("texElementImage2D"in i){let de=i.canvas;if(de.hasAttribute("layoutsubtree")||de.setAttribute("layoutsubtree","true"),pe.parentNode!==de){de.appendChild(pe),h.add(T),de.onpaint=ye=>{let Fe=ye.changedElements;for(let xe of h)Fe.includes(xe.image)&&(xe.needsUpdate=!0)},de.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,pe);else{let Fe=i.RGBA,xe=i.RGBA,Ce=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,Fe,xe,Ce,pe)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(Ge.length>0){if(Be&&Je){let de=De(Ge[0]);t.texStorage2D(i.TEXTURE_2D,Ie,Re,de.width,de.height)}for(let de=0,ye=Ge.length;de<ye;de++)Ee=Ge[de],Be?G&&t.texSubImage2D(i.TEXTURE_2D,de,0,0,ve,Ne,Ee):t.texImage2D(i.TEXTURE_2D,de,Re,ve,Ne,Ee);T.generateMipmaps=!1}else if(Be){if(Je){let de=De(pe);t.texStorage2D(i.TEXTURE_2D,Ie,Re,de.width,de.height)}G&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,ve,Ne,pe)}else t.texImage2D(i.TEXTURE_2D,0,Re,ve,Ne,pe);p(T)&&_(te),_e.__version=Te.version,T.onUpdate&&T.onUpdate(T)}k.__version=T.version}function z(k,T,Y){if(T.image.length!==6)return;let te=F(k,T),le=T.source;t.bindTexture(i.TEXTURE_CUBE_MAP,k.__webglTexture,i.TEXTURE0+Y);let Te=n.get(le);if(le.version!==Te.__version||te===!0){t.activeTexture(i.TEXTURE0+Y);let _e=nt.getPrimaries(nt.workingColorSpace),ue=T.colorSpace===mn?null:nt.getPrimaries(T.colorSpace),pe=T.colorSpace===mn||_e===ue?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,T.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,T.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,pe);let ve=T.isCompressedTexture||T.image[0].isCompressedTexture,Ne=T.image[0]&&T.image[0].isDataTexture,Re=[];for(let xe=0;xe<6;xe++)!ve&&!Ne?Re[xe]=m(T.image[xe],!0,r.maxCubemapSize):Re[xe]=Ne?T.image[xe].image:T.image[xe],Re[xe]=We(T,Re[xe]);let Ee=Re[0],Ge=s.convert(T.format,T.colorSpace),Be=s.convert(T.type),Je=S(T.internalFormat,Ge,Be,T.normalized,T.colorSpace),G=T.isVideoTexture!==!0,Ie=Te.__version===void 0||te===!0,de=le.dataReady,ye=E(T,Ee);X(i.TEXTURE_CUBE_MAP,T);let Fe;if(ve){G&&Ie&&t.texStorage2D(i.TEXTURE_CUBE_MAP,ye,Je,Ee.width,Ee.height);for(let xe=0;xe<6;xe++){Fe=Re[xe].mipmaps;for(let Ce=0;Ce<Fe.length;Ce++){let Pe=Fe[Ce];T.format!==yi?Ge!==null?G?de&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xe,Ce,0,0,Pe.width,Pe.height,Ge,Pe.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xe,Ce,Je,Pe.width,Pe.height,0,Pe.data):qe("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):G?de&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xe,Ce,0,0,Pe.width,Pe.height,Ge,Be,Pe.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xe,Ce,Je,Pe.width,Pe.height,0,Ge,Be,Pe.data)}}}else{if(Fe=T.mipmaps,G&&Ie){Fe.length>0&&ye++;let xe=De(Re[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,ye,Je,xe.width,xe.height)}for(let xe=0;xe<6;xe++)if(Ne){G?de&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0,0,0,Re[xe].width,Re[xe].height,Ge,Be,Re[xe].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0,Je,Re[xe].width,Re[xe].height,0,Ge,Be,Re[xe].data);for(let Ce=0;Ce<Fe.length;Ce++){let At=Fe[Ce].image[xe].image;G?de&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xe,Ce+1,0,0,At.width,At.height,Ge,Be,At.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xe,Ce+1,Je,At.width,At.height,0,Ge,Be,At.data)}}else{G?de&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0,0,0,Ge,Be,Re[xe]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0,Je,Ge,Be,Re[xe]);for(let Ce=0;Ce<Fe.length;Ce++){let Pe=Fe[Ce];G?de&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xe,Ce+1,0,0,Ge,Be,Pe.image[xe]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xe,Ce+1,Je,Ge,Be,Pe.image[xe])}}}p(T)&&_(i.TEXTURE_CUBE_MAP),Te.__version=le.version,T.onUpdate&&T.onUpdate(T)}k.__version=T.version}function se(k,T,Y,te,le,Te){let _e=s.convert(Y.format,Y.colorSpace),ue=s.convert(Y.type),pe=S(Y.internalFormat,_e,ue,Y.normalized,Y.colorSpace),ve=n.get(T),Ne=n.get(Y);if(Ne.__renderTarget=T,!ve.__hasExternalTextures){let Re=Math.max(1,T.width>>Te),Ee=Math.max(1,T.height>>Te);le===i.TEXTURE_3D||le===i.TEXTURE_2D_ARRAY?t.texImage3D(le,Te,pe,Re,Ee,T.depth,0,_e,ue,null):t.texImage2D(le,Te,pe,Re,Ee,0,_e,ue,null)}t.bindFramebuffer(i.FRAMEBUFFER,k),ge(T)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,te,le,Ne.__webglTexture,0,fe(T)):(le===i.TEXTURE_2D||le>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&le<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,te,le,Ne.__webglTexture,Te),t.bindFramebuffer(i.FRAMEBUFFER,null)}function L(k,T,Y){if(i.bindRenderbuffer(i.RENDERBUFFER,k),T.depthBuffer){let te=T.depthTexture,le=te&&te.isDepthTexture?te.type:null,Te=v(T.stencilBuffer,le),_e=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;ge(T)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,fe(T),Te,T.width,T.height):Y?i.renderbufferStorageMultisample(i.RENDERBUFFER,fe(T),Te,T.width,T.height):i.renderbufferStorage(i.RENDERBUFFER,Te,T.width,T.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,_e,i.RENDERBUFFER,k)}else{let te=T.textures;for(let le=0;le<te.length;le++){let Te=te[le],_e=s.convert(Te.format,Te.colorSpace),ue=s.convert(Te.type),pe=S(Te.internalFormat,_e,ue,Te.normalized,Te.colorSpace);ge(T)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,fe(T),pe,T.width,T.height):Y?i.renderbufferStorageMultisample(i.RENDERBUFFER,fe(T),pe,T.width,T.height):i.renderbufferStorage(i.RENDERBUFFER,pe,T.width,T.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function q(k,T,Y){let te=T.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,k),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let le=n.get(T.depthTexture);if(le.__renderTarget=T,(!le.__webglTexture||T.depthTexture.image.width!==T.width||T.depthTexture.image.height!==T.height)&&(T.depthTexture.image.width=T.width,T.depthTexture.image.height=T.height,T.depthTexture.needsUpdate=!0),te){if(le.__webglInit===void 0&&(le.__webglInit=!0,T.depthTexture.addEventListener("dispose",$)),le.__webglTexture===void 0){le.__webglTexture=i.createTexture(),t.bindTexture(i.TEXTURE_CUBE_MAP,le.__webglTexture),X(i.TEXTURE_CUBE_MAP,T.depthTexture);let ve=s.convert(T.depthTexture.format),Ne=s.convert(T.depthTexture.type),Re;T.depthTexture.format===Di?Re=i.DEPTH_COMPONENT24:T.depthTexture.format===Hn&&(Re=i.DEPTH24_STENCIL8);for(let Ee=0;Ee<6;Ee++)i.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,0,Re,T.width,T.height,0,ve,Ne,null)}}else ae(T.depthTexture,0);let Te=le.__webglTexture,_e=fe(T),ue=te?i.TEXTURE_CUBE_MAP_POSITIVE_X+Y:i.TEXTURE_2D,pe=T.depthTexture.format===Hn?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(T.depthTexture.format===Di)ge(T)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,pe,ue,Te,0,_e):i.framebufferTexture2D(i.FRAMEBUFFER,pe,ue,Te,0);else if(T.depthTexture.format===Hn)ge(T)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,pe,ue,Te,0,_e):i.framebufferTexture2D(i.FRAMEBUFFER,pe,ue,Te,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function O(k){let T=n.get(k),Y=k.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==k.depthTexture){let te=k.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),te){let le=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,te.removeEventListener("dispose",le)};te.addEventListener("dispose",le),T.__depthDisposeCallback=le}T.__boundDepthTexture=te}if(k.depthTexture&&!T.__autoAllocateDepthBuffer)if(Y)for(let te=0;te<6;te++)q(T.__webglFramebuffer[te],k,te);else{let te=k.texture.mipmaps;te&&te.length>0?q(T.__webglFramebuffer[0],k,0):q(T.__webglFramebuffer,k,0)}else if(Y){T.__webglDepthbuffer=[];for(let te=0;te<6;te++)if(t.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer[te]),T.__webglDepthbuffer[te]===void 0)T.__webglDepthbuffer[te]=i.createRenderbuffer(),L(T.__webglDepthbuffer[te],k,!1);else{let le=k.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Te=T.__webglDepthbuffer[te];i.bindRenderbuffer(i.RENDERBUFFER,Te),i.framebufferRenderbuffer(i.FRAMEBUFFER,le,i.RENDERBUFFER,Te)}}else{let te=k.texture.mipmaps;if(te&&te.length>0?t.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=i.createRenderbuffer(),L(T.__webglDepthbuffer,k,!1);else{let le=k.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Te=T.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,Te),i.framebufferRenderbuffer(i.FRAMEBUFFER,le,i.RENDERBUFFER,Te)}}t.bindFramebuffer(i.FRAMEBUFFER,null)}function Z(k,T,Y){let te=n.get(k);T!==void 0&&se(te.__webglFramebuffer,k,k.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),Y!==void 0&&O(k)}function K(k){let T=k.texture,Y=n.get(k),te=n.get(T);k.addEventListener("dispose",x);let le=k.textures,Te=k.isWebGLCubeRenderTarget===!0,_e=le.length>1;if(_e||(te.__webglTexture===void 0&&(te.__webglTexture=i.createTexture()),te.__version=T.version,o.memory.textures++),Te){Y.__webglFramebuffer=[];for(let ue=0;ue<6;ue++)if(T.mipmaps&&T.mipmaps.length>0){Y.__webglFramebuffer[ue]=[];for(let pe=0;pe<T.mipmaps.length;pe++)Y.__webglFramebuffer[ue][pe]=i.createFramebuffer()}else Y.__webglFramebuffer[ue]=i.createFramebuffer()}else{if(T.mipmaps&&T.mipmaps.length>0){Y.__webglFramebuffer=[];for(let ue=0;ue<T.mipmaps.length;ue++)Y.__webglFramebuffer[ue]=i.createFramebuffer()}else Y.__webglFramebuffer=i.createFramebuffer();if(_e)for(let ue=0,pe=le.length;ue<pe;ue++){let ve=n.get(le[ue]);ve.__webglTexture===void 0&&(ve.__webglTexture=i.createTexture(),o.memory.textures++)}if(k.samples>0&&ge(k)===!1){Y.__webglMultisampledFramebuffer=i.createFramebuffer(),Y.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,Y.__webglMultisampledFramebuffer);for(let ue=0;ue<le.length;ue++){let pe=le[ue];Y.__webglColorRenderbuffer[ue]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,Y.__webglColorRenderbuffer[ue]);let ve=s.convert(pe.format,pe.colorSpace),Ne=s.convert(pe.type),Re=S(pe.internalFormat,ve,Ne,pe.normalized,pe.colorSpace,k.isXRRenderTarget===!0),Ee=fe(k);i.renderbufferStorageMultisample(i.RENDERBUFFER,Ee,Re,k.width,k.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ue,i.RENDERBUFFER,Y.__webglColorRenderbuffer[ue])}i.bindRenderbuffer(i.RENDERBUFFER,null),k.depthBuffer&&(Y.__webglDepthRenderbuffer=i.createRenderbuffer(),L(Y.__webglDepthRenderbuffer,k,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Te){t.bindTexture(i.TEXTURE_CUBE_MAP,te.__webglTexture),X(i.TEXTURE_CUBE_MAP,T);for(let ue=0;ue<6;ue++)if(T.mipmaps&&T.mipmaps.length>0)for(let pe=0;pe<T.mipmaps.length;pe++)se(Y.__webglFramebuffer[ue][pe],k,T,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,pe);else se(Y.__webglFramebuffer[ue],k,T,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,0);p(T)&&_(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(_e){for(let ue=0,pe=le.length;ue<pe;ue++){let ve=le[ue],Ne=n.get(ve),Re=i.TEXTURE_2D;(k.isWebGL3DRenderTarget||k.isWebGLArrayRenderTarget)&&(Re=k.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(Re,Ne.__webglTexture),X(Re,ve),se(Y.__webglFramebuffer,k,ve,i.COLOR_ATTACHMENT0+ue,Re,0),p(ve)&&_(Re)}t.unbindTexture()}else{let ue=i.TEXTURE_2D;if((k.isWebGL3DRenderTarget||k.isWebGLArrayRenderTarget)&&(ue=k.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(ue,te.__webglTexture),X(ue,T),T.mipmaps&&T.mipmaps.length>0)for(let pe=0;pe<T.mipmaps.length;pe++)se(Y.__webglFramebuffer[pe],k,T,i.COLOR_ATTACHMENT0,ue,pe);else se(Y.__webglFramebuffer,k,T,i.COLOR_ATTACHMENT0,ue,0);p(T)&&_(ue),t.unbindTexture()}k.depthBuffer&&O(k)}function ce(k){let T=k.textures;for(let Y=0,te=T.length;Y<te;Y++){let le=T[Y];if(p(le)){let Te=I(k),_e=n.get(le).__webglTexture;t.bindTexture(Te,_e),_(Te),t.unbindTexture()}}}let he=[],Me=[];function Xe(k){if(k.samples>0){if(ge(k)===!1){let T=k.textures,Y=k.width,te=k.height,le=i.COLOR_BUFFER_BIT,Te=k.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,_e=n.get(k),ue=T.length>1;if(ue)for(let ve=0;ve<T.length;ve++)t.bindFramebuffer(i.FRAMEBUFFER,_e.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ve,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,_e.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ve,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,_e.__webglMultisampledFramebuffer);let pe=k.texture.mipmaps;pe&&pe.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,_e.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,_e.__webglFramebuffer);for(let ve=0;ve<T.length;ve++){if(k.resolveDepthBuffer&&(k.depthBuffer&&(le|=i.DEPTH_BUFFER_BIT),k.stencilBuffer&&k.resolveStencilBuffer&&(le|=i.STENCIL_BUFFER_BIT)),ue){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,_e.__webglColorRenderbuffer[ve]);let Ne=n.get(T[ve]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Ne,0)}i.blitFramebuffer(0,0,Y,te,0,0,Y,te,le,i.NEAREST),l===!0&&(he.length=0,Me.length=0,he.push(i.COLOR_ATTACHMENT0+ve),k.depthBuffer&&k.resolveDepthBuffer===!1&&(he.push(Te),Me.push(Te),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,Me)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,he))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ue)for(let ve=0;ve<T.length;ve++){t.bindFramebuffer(i.FRAMEBUFFER,_e.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ve,i.RENDERBUFFER,_e.__webglColorRenderbuffer[ve]);let Ne=n.get(T[ve]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,_e.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ve,i.TEXTURE_2D,Ne,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,_e.__webglMultisampledFramebuffer)}else if(k.depthBuffer&&k.resolveDepthBuffer===!1&&l){let T=k.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[T])}}}function fe(k){return Math.min(r.maxSamples,k.samples)}function ge(k){let T=n.get(k);return k.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function w(k){let T=o.render.frame;u.get(k)!==T&&(u.set(k,T),k.update())}function We(k,T){let Y=k.colorSpace,te=k.format,le=k.type;return k.isCompressedTexture===!0||k.isVideoTexture===!0||Y!==As&&Y!==mn&&(nt.getTransfer(Y)===ut?(te!==yi||le!==ii)&&qe("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Ke("WebGLTextures: Unsupported texture color space:",Y)),T}function De(k){return typeof HTMLImageElement<"u"&&k instanceof HTMLImageElement?(c.width=k.naturalWidth||k.width,c.height=k.naturalHeight||k.height):typeof VideoFrame<"u"&&k instanceof VideoFrame?(c.width=k.displayWidth,c.height=k.displayHeight):(c.width=k.width,c.height=k.height),c}this.allocateTextureUnit=D,this.resetTextureUnits=U,this.getTextureUnits=Q,this.setTextureUnits=V,this.setTexture2D=ae,this.setTexture2DArray=be,this.setTexture3D=N,this.setTextureCube=oe,this.rebindTextures=Z,this.setupRenderTarget=K,this.updateRenderTargetMipmap=ce,this.updateMultisampleRenderTarget=Xe,this.setupDepthRenderbuffer=O,this.setupFrameBufferTexture=se,this.useMultisampledRTT=ge,this.isReversedDepthBuffer=function(){return t.buffers.depth.getReversed()}}function Ox(i,e){function t(n,r=mn){let s,o=nt.getTransfer(r);if(n===ii)return i.UNSIGNED_BYTE;if(n===Ba)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Qa)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Dl)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Yl)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Bl)return i.BYTE;if(n===Ql)return i.SHORT;if(n===Wr)return i.UNSIGNED_SHORT;if(n===Ka)return i.INT;if(n===Ci)return i.UNSIGNED_INT;if(n===vi)return i.FLOAT;if(n===Ei)return i.HALF_FLOAT;if(n===jl)return i.ALPHA;if(n===zl)return i.RGB;if(n===yi)return i.RGBA;if(n===Di)return i.DEPTH_COMPONENT;if(n===Hn)return i.DEPTH_STENCIL;if(n===ts)return i.RED;if(n===Da)return i.RED_INTEGER;if(n===wn)return i.RG;if(n===Ya)return i.RG_INTEGER;if(n===ja)return i.RGBA_INTEGER;if(n===ro||n===so||n===oo||n===ao)if(o===ut)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===ro)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===so)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===oo)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===ao)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===ro)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===so)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===oo)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===ao)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===za||n===Ja||n===Za||n===Wa)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===za)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Ja)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Za)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Wa)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===ec||n===tc||n===ic||n===nc||n===rc||n===co||n===sc)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(n===ec||n===tc)return o===ut?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===ic)return o===ut?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC;if(n===nc)return s.COMPRESSED_R11_EAC;if(n===rc)return s.COMPRESSED_SIGNED_R11_EAC;if(n===co)return s.COMPRESSED_RG11_EAC;if(n===sc)return s.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===oc||n===ac||n===cc||n===lc||n===uc||n===fc||n===hc||n===dc||n===pc||n===mc||n===bc||n===xc||n===Sc||n===Tc)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(n===oc)return o===ut?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===ac)return o===ut?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===cc)return o===ut?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===lc)return o===ut?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===uc)return o===ut?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===fc)return o===ut?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===hc)return o===ut?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===dc)return o===ut?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===pc)return o===ut?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===mc)return o===ut?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===bc)return o===ut?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===xc)return o===ut?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Sc)return o===ut?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Tc)return o===ut?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===gc||n===Mc||n===_c)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(n===gc)return o===ut?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Mc)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===_c)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Ic||n===vc||n===lo||n===Ec)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(n===Ic)return s.COMPRESSED_RED_RGTC1_EXT;if(n===vc)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===lo)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Ec)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===es?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var Vx=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Gx=`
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

}`,xu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Vs(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Ut({vertexShader:Vx,fragmentShader:Gx,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new ft(new Rt(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Su=class extends Yi{constructor(e,t){super();let n=this,r=null,s=1,o=null,a="local-floor",l=1,c=null,u=null,h=null,f=null,d=null,b=null,g=typeof XRWebGLBinding<"u",m=new xu,p={},_=t.getContextAttributes(),I=null,S=null,v=[],E=[],$=new Se,x=null,M=new Vt;M.viewport=new yt;let A=new Vt;A.viewport=new yt;let R=[M,A],P=new Oa,U=null,Q=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(F){let J=v[F];return J===void 0&&(J=new Or,v[F]=J),J.getTargetRaySpace()},this.getControllerGrip=function(F){let J=v[F];return J===void 0&&(J=new Or,v[F]=J),J.getGripSpace()},this.getHand=function(F){let J=v[F];return J===void 0&&(J=new Or,v[F]=J),J.getHandSpace()};function V(F){let J=E.indexOf(F.inputSource);if(J===-1)return;let C=v[J];C!==void 0&&(C.update(F.inputSource,F.frame,c||o),C.dispatchEvent({type:F.type,data:F.inputSource}))}function D(){r.removeEventListener("select",V),r.removeEventListener("selectstart",V),r.removeEventListener("selectend",V),r.removeEventListener("squeeze",V),r.removeEventListener("squeezestart",V),r.removeEventListener("squeezeend",V),r.removeEventListener("end",D),r.removeEventListener("inputsourceschange",j);for(let F=0;F<v.length;F++){let J=E[F];J!==null&&(E[F]=null,v[F].disconnect(J))}U=null,Q=null,m.reset();for(let F in p)delete p[F];e.setRenderTarget(I),d=null,f=null,h=null,r=null,S=null,X.stop(),n.isPresenting=!1,e.setPixelRatio(x),e.setSize($.width,$.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(F){s=F,n.isPresenting===!0&&qe("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(F){a=F,n.isPresenting===!0&&qe("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(F){c=F},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return h===null&&g&&(h=new XRWebGLBinding(r,t)),h},this.getFrame=function(){return b},this.getSession=function(){return r},this.setSession=async function(F){if(r=F,r!==null){if(I=e.getRenderTarget(),r.addEventListener("select",V),r.addEventListener("selectstart",V),r.addEventListener("selectend",V),r.addEventListener("squeeze",V),r.addEventListener("squeezestart",V),r.addEventListener("squeezeend",V),r.addEventListener("end",D),r.addEventListener("inputsourceschange",j),_.xrCompatible!==!0&&await t.makeXRCompatible(),x=e.getPixelRatio(),e.getSize($),g&&"createProjectionLayer"in XRWebGLBinding.prototype){let C=null,ie=null,z=null;_.depth&&(z=_.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,C=_.stencil?Hn:Di,ie=_.stencil?es:Ci);let se={colorFormat:t.RGBA8,depthFormat:z,scaleFactor:s};h=this.getBinding(),f=h.createProjectionLayer(se),r.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),S=new ei(f.textureWidth,f.textureHeight,{format:yi,type:ii,depthTexture:new Hi(f.textureWidth,f.textureHeight,ie,void 0,void 0,void 0,void 0,void 0,void 0,C),stencilBuffer:_.stencil,colorSpace:e.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}else{let C={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:s};d=new XRWebGLLayer(r,t,C),r.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),S=new ei(d.framebufferWidth,d.framebufferHeight,{format:yi,type:ii,colorSpace:e.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await r.requestReferenceSpace(a),X.setContext(r),X.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function j(F){for(let J=0;J<F.removed.length;J++){let C=F.removed[J],ie=E.indexOf(C);ie>=0&&(E[ie]=null,v[ie].disconnect(C))}for(let J=0;J<F.added.length;J++){let C=F.added[J],ie=E.indexOf(C);if(ie===-1){for(let se=0;se<v.length;se++)if(se>=E.length){E.push(C),ie=se;break}else if(E[se]===null){E[se]=C,ie=se;break}if(ie===-1)break}let z=v[ie];z&&z.connect(C)}}let ae=new H,be=new H;function N(F,J,C){ae.setFromMatrixPosition(J.matrixWorld),be.setFromMatrixPosition(C.matrixWorld);let ie=ae.distanceTo(be),z=J.projectionMatrix.elements,se=C.projectionMatrix.elements,L=z[14]/(z[10]-1),q=z[14]/(z[10]+1),O=(z[9]+1)/z[5],Z=(z[9]-1)/z[5],K=(z[8]-1)/z[0],ce=(se[8]+1)/se[0],he=L*K,Me=L*ce,Xe=ie/(-K+ce),fe=Xe*-K;if(J.matrixWorld.decompose(F.position,F.quaternion,F.scale),F.translateX(fe),F.translateZ(Xe),F.matrixWorld.compose(F.position,F.quaternion,F.scale),F.matrixWorldInverse.copy(F.matrixWorld).invert(),z[10]===-1)F.projectionMatrix.copy(J.projectionMatrix),F.projectionMatrixInverse.copy(J.projectionMatrixInverse);else{let ge=L+Xe,w=q+Xe,We=he-fe,De=Me+(ie-fe),k=O*q/w*ge,T=Z*q/w*ge;F.projectionMatrix.makePerspective(We,De,k,T,ge,w),F.projectionMatrixInverse.copy(F.projectionMatrix).invert()}}function oe(F,J){J===null?F.matrixWorld.copy(F.matrix):F.matrixWorld.multiplyMatrices(J.matrixWorld,F.matrix),F.matrixWorldInverse.copy(F.matrixWorld).invert()}this.updateCamera=function(F){if(r===null)return;let J=F.near,C=F.far;m.texture!==null&&(m.depthNear>0&&(J=m.depthNear),m.depthFar>0&&(C=m.depthFar)),P.near=A.near=M.near=J,P.far=A.far=M.far=C,(U!==P.near||Q!==P.far)&&(r.updateRenderState({depthNear:P.near,depthFar:P.far}),U=P.near,Q=P.far),P.layers.mask=F.layers.mask|6,M.layers.mask=P.layers.mask&-5,A.layers.mask=P.layers.mask&-3;let ie=F.parent,z=P.cameras;oe(P,ie);for(let se=0;se<z.length;se++)oe(z[se],ie);z.length===2?N(P,M,A):P.projectionMatrix.copy(M.projectionMatrix),ne(F,P,ie)};function ne(F,J,C){C===null?F.matrix.copy(J.matrixWorld):(F.matrix.copy(C.matrixWorld),F.matrix.invert(),F.matrix.multiply(J.matrixWorld)),F.matrix.decompose(F.position,F.quaternion,F.scale),F.updateMatrixWorld(!0),F.projectionMatrix.copy(J.projectionMatrix),F.projectionMatrixInverse.copy(J.projectionMatrixInverse),F.isPerspectiveCamera&&(F.fov=Cr*2*Math.atan(1/F.projectionMatrix.elements[5]),F.zoom=1)}this.getCamera=function(){return P},this.getFoveation=function(){if(!(f===null&&d===null))return l},this.setFoveation=function(F){l=F,f!==null&&(f.fixedFoveation=F),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=F)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(P)},this.getCameraTexture=function(F){return p[F]};let me=null;function ke(F,J){if(u=J.getViewerPose(c||o),b=J,u!==null){let C=u.views;d!==null&&(e.setRenderTargetFramebuffer(S,d.framebuffer),e.setRenderTarget(S));let ie=!1;C.length!==P.cameras.length&&(P.cameras.length=0,ie=!0);for(let q=0;q<C.length;q++){let O=C[q],Z=null;if(d!==null)Z=d.getViewport(O);else{let ce=h.getViewSubImage(f,O);Z=ce.viewport,q===0&&(e.setRenderTargetTextures(S,ce.colorTexture,ce.depthStencilTexture),e.setRenderTarget(S))}let K=R[q];K===void 0&&(K=new Vt,K.layers.enable(q),K.viewport=new yt,R[q]=K),K.matrix.fromArray(O.transform.matrix),K.matrix.decompose(K.position,K.quaternion,K.scale),K.projectionMatrix.fromArray(O.projectionMatrix),K.projectionMatrixInverse.copy(K.projectionMatrix).invert(),K.viewport.set(Z.x,Z.y,Z.width,Z.height),q===0&&(P.matrix.copy(K.matrix),P.matrix.decompose(P.position,P.quaternion,P.scale)),ie===!0&&P.cameras.push(K)}let z=r.enabledFeatures;if(z&&z.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&g){h=n.getBinding();let q=h.getDepthInformation(C[0]);q&&q.isValid&&q.texture&&m.init(q,r.renderState)}if(z&&z.includes("camera-access")&&g){e.state.unbindTexture(),h=n.getBinding();for(let q=0;q<C.length;q++){let O=C[q].camera;if(O){let Z=p[O];Z||(Z=new Vs,p[O]=Z);let K=h.getCameraImage(O);Z.sourceTexture=K}}}}for(let C=0;C<v.length;C++){let ie=E[C],z=v[C];ie!==null&&z!==void 0&&z.update(ie,J,c||o)}me&&me(F,J),J.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:J}),b=null}let X=new Hh;X.setAnimationLoop(ke),this.setAnimationLoop=function(F){me=F},this.dispose=function(){}}},qx=new rt,Oh=new Ye;Oh.set(-1,0,0,0,1,0,0,0,1);function Kx(i,e){function t(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,eu(i)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function r(m,p,_,I,S){p.isNodeMaterial?p.uniformsNeedUpdate=!1:p.isMeshBasicMaterial?s(m,p):p.isMeshLambertMaterial?(s(m,p),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)):p.isMeshToonMaterial?(s(m,p),h(m,p)):p.isMeshPhongMaterial?(s(m,p),u(m,p),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)):p.isMeshStandardMaterial?(s(m,p),f(m,p),p.isMeshPhysicalMaterial&&d(m,p,S)):p.isMeshMatcapMaterial?(s(m,p),b(m,p)):p.isMeshDepthMaterial?s(m,p):p.isMeshDistanceMaterial?(s(m,p),g(m,p)):p.isMeshNormalMaterial?s(m,p):p.isLineBasicMaterial?(o(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?l(m,p,_,I):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function s(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,t(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===si&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,t(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===si&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,t(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,t(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let _=e.get(p),I=_.envMap,S=_.envMapRotation;I&&(m.envMap.value=I,m.envMapRotation.value.setFromMatrix4(qx.makeRotationFromEuler(S)).transpose(),I.isCubeTexture&&I.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(Oh),m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,m.aoMapTransform))}function o(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,_,I){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*_,m.scale.value=I*.5,p.map&&(m.map.value=p.map,t(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function u(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function h(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function f(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function d(m,p,_){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===si&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=_.texture,m.transmissionSamplerSize.value.set(_.width,_.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,m.specularIntensityMapTransform))}function b(m,p){p.matcap&&(m.matcap.value=p.matcap)}function g(m,p){let _=e.get(p).light;m.referencePosition.value.setFromMatrixPosition(_.matrixWorld),m.nearDistance.value=_.shadow.camera.near,m.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:r}}function Bx(i,e,t,n){let r={},s={},o=[],a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(S,v){let E=v.program;n.uniformBlockBinding(S,E)}function c(S,v){let E=r[S.id];E===void 0&&(m(S),E=u(S),r[S.id]=E,S.addEventListener("dispose",_));let $=v.program;n.updateUBOMapping(S,$);let x=e.render.frame;s[S.id]!==x&&(f(S),s[S.id]=x)}function u(S){let v=h();S.__bindingPointIndex=v;let E=i.createBuffer(),$=S.__size,x=S.usage;return i.bindBuffer(i.UNIFORM_BUFFER,E),i.bufferData(i.UNIFORM_BUFFER,$,x),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,v,E),E}function h(){for(let S=0;S<a;S++)if(o.indexOf(S)===-1)return o.push(S),S;return Ke("WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(S){let v=r[S.id],E=S.uniforms,$=S.__cache;i.bindBuffer(i.UNIFORM_BUFFER,v);for(let x=0,M=E.length;x<M;x++){let A=E[x];if(Array.isArray(A))for(let R=0,P=A.length;R<P;R++)d(A[R],x,R,$);else d(A,x,0,$)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function d(S,v,E,$){if(g(S,v,E,$)===!0){let x=S.__offset,M=S.value;if(Array.isArray(M)){let A=0;for(let R=0;R<M.length;R++){let P=M[R],U=p(P);b(P,S.__data,A),typeof P!="number"&&typeof P!="boolean"&&!P.isMatrix3&&!ArrayBuffer.isView(P)&&(A+=U.storage/Float32Array.BYTES_PER_ELEMENT)}}else b(M,S.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,x,S.__data)}}function b(S,v,E){typeof S=="number"||typeof S=="boolean"?v[0]=S:S.isMatrix3?(v[0]=S.elements[0],v[1]=S.elements[1],v[2]=S.elements[2],v[3]=0,v[4]=S.elements[3],v[5]=S.elements[4],v[6]=S.elements[5],v[7]=0,v[8]=S.elements[6],v[9]=S.elements[7],v[10]=S.elements[8],v[11]=0):ArrayBuffer.isView(S)?v.set(new S.constructor(S.buffer,S.byteOffset,v.length)):S.toArray(v,E)}function g(S,v,E,$){let x=S.value,M=v+"_"+E;if($[M]===void 0)return typeof x=="number"||typeof x=="boolean"?$[M]=x:ArrayBuffer.isView(x)?$[M]=x.slice():$[M]=x.clone(),!0;{let A=$[M];if(typeof x=="number"||typeof x=="boolean"){if(A!==x)return $[M]=x,!0}else{if(ArrayBuffer.isView(x))return!0;if(A.equals(x)===!1)return A.copy(x),!0}}return!1}function m(S){let v=S.uniforms,E=0,$=16;for(let M=0,A=v.length;M<A;M++){let R=Array.isArray(v[M])?v[M]:[v[M]];for(let P=0,U=R.length;P<U;P++){let Q=R[P],V=Array.isArray(Q.value)?Q.value:[Q.value];for(let D=0,j=V.length;D<j;D++){let ae=V[D],be=p(ae),N=E%$,oe=N%be.boundary,ne=N+oe;E+=oe,ne!==0&&$-ne<be.storage&&(E+=$-ne),Q.__data=new Float32Array(be.storage/Float32Array.BYTES_PER_ELEMENT),Q.__offset=E,E+=be.storage}}}let x=E%$;return x>0&&(E+=$-x),S.__size=E,S.__cache={},this}function p(S){let v={boundary:0,storage:0};return typeof S=="number"||typeof S=="boolean"?(v.boundary=4,v.storage=4):S.isVector2?(v.boundary=8,v.storage=8):S.isVector3||S.isColor?(v.boundary=16,v.storage=12):S.isVector4?(v.boundary=16,v.storage=16):S.isMatrix3?(v.boundary=48,v.storage=48):S.isMatrix4?(v.boundary=64,v.storage=64):S.isTexture?qe("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(S)?(v.boundary=16,v.storage=S.byteLength):qe("WebGLRenderer: Unsupported uniform value type.",S),v}function _(S){let v=S.target;v.removeEventListener("dispose",_);let E=o.indexOf(v.__bindingPointIndex);o.splice(E,1),i.deleteBuffer(r[v.id]),delete r[v.id],delete s[v.id]}function I(){for(let S in r)i.deleteBuffer(r[S]);o=[],r={},s={}}return{bind:l,update:c,dispose:I}}var Qx=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),en=null;function Dx(){return en===null&&(en=new $n(Qx,16,16,wn,Ei),en.name="DFG_LUT",en.minFilter=Xt,en.magFilter=Xt,en.wrapS=Bi,en.wrapT=Bi,en.generateMipmaps=!1,en.needsUpdate=!0),en}var Xc=class{constructor(e={}){let{canvas:t=eh(),context:n=null,depth:r=!0,stencil:s=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:f=!1,outputBufferType:d=ii}=e;this.isWebGLRenderer=!0;let b;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");b=n.getContextAttributes().alpha}else b=o;let g=d,m=new Set([ja,Ya,Da]),p=new Set([ii,Ci,Wr,es,Ba,Qa]),_=new Uint32Array(4),I=new Int32Array(4),S=new H,v=null,E=null,$=[],x=[],M=null;this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Li,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let A=this,R=!1,P=null,U=null,Q=null,V=null;this._outputColorSpace=wt;let D=0,j=0,ae=null,be=-1,N=null,oe=new yt,ne=new yt,me=null,ke=new Qe(0),X=0,F=t.width,J=t.height,C=1,ie=null,z=null,se=new yt(0,0,F,J),L=new yt(0,0,F,J),q=!1,O=new Kr,Z=!1,K=!1,ce=new rt,he=new H,Me=new yt,Xe={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},fe=!1;function ge(){return ae===null?C:1}let w=n;function We(y,B){return t.getContext(y,B)}try{let y={alpha:!0,depth:r,stencil:s,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"185"}`),t.addEventListener("webglcontextlost",At,!1),t.addEventListener("webglcontextrestored",Mt,!1),t.addEventListener("webglcontextcreationerror",Oi,!1),w===null){let B="webgl2";if(w=We(B,y),w===null)throw We(B)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}}catch(y){throw Ke("WebGLRenderer: "+y.message),y}let De,k,T,Y,te,le,Te,_e,ue,pe,ve,Ne,Re,Ee,Ge,Be,Je,G,Ie,de,ye,Fe,xe;function Ce(){De=new eb(w),De.init(),ye=new Ox(w,De),k=new Q1(w,De,e,ye),T=new Cx(w,De),k.reversedDepthBuffer&&f&&T.buffers.depth.setReversed(!0),U=w.createFramebuffer(),Q=w.createFramebuffer(),V=w.createFramebuffer(),Y=new nb(w),te=new vx,le=new Nx(w,De,T,te,k,ye,Y),Te=new W1(A),_e=new am(w),Fe=new K1(w,_e),ue=new tb(w,_e,Y,Fe),pe=new sb(w,ue,_e,Fe,Y),G=new rb(w,k,le),Ge=new D1(te),ve=new Ix(A,Te,De,k,Fe,Ge),Ne=new Kx(A,te),Re=new yx,Ee=new Xx(De),Je=new q1(A,Te,T,pe,b,l),Be=new Lx(A,pe,k),xe=new Bx(w,Y,k,T),Ie=new B1(w,De,Y),de=new ib(w,De,Y),Y.programs=ve.programs,A.capabilities=k,A.extensions=De,A.properties=te,A.renderLists=Re,A.shadowMap=Be,A.state=T,A.info=Y}Ce(),g!==ii&&(M=new ab(g,t.width,t.height,a,r,s));let Pe=new Su(A,w);this.xr=Pe,this.getContext=function(){return w},this.getContextAttributes=function(){return w.getContextAttributes()},this.forceContextLoss=function(){let y=De.get("WEBGL_lose_context");y&&y.loseContext()},this.forceContextRestore=function(){let y=De.get("WEBGL_lose_context");y&&y.restoreContext()},this.getPixelRatio=function(){return C},this.setPixelRatio=function(y){y!==void 0&&(C=y,this.setSize(F,J,!1))},this.getSize=function(y){return y.set(F,J)},this.setSize=function(y,B,re=!0){if(Pe.isPresenting){qe("WebGLRenderer: Can't change size while VR device is presenting.");return}F=y,J=B,t.width=Math.floor(y*C),t.height=Math.floor(B*C),re===!0&&(t.style.width=y+"px",t.style.height=B+"px"),M!==null&&M.setSize(t.width,t.height),this.setViewport(0,0,y,B)},this.getDrawingBufferSize=function(y){return y.set(F*C,J*C).floor()},this.setDrawingBufferSize=function(y,B,re){F=y,J=B,C=re,t.width=Math.floor(y*re),t.height=Math.floor(B*re),this.setViewport(0,0,y,B)},this.setEffects=function(y){if(g===ii){Ke("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(y){for(let B=0;B<y.length;B++)if(y[B].isOutputPass===!0){qe("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}M.setEffects(y||[])},this.getCurrentViewport=function(y){return y.copy(oe)},this.getViewport=function(y){return y.copy(se)},this.setViewport=function(y,B,re,W){y.isVector4?se.set(y.x,y.y,y.z,y.w):se.set(y,B,re,W),T.viewport(oe.copy(se).multiplyScalar(C).round())},this.getScissor=function(y){return y.copy(L)},this.setScissor=function(y,B,re,W){y.isVector4?L.set(y.x,y.y,y.z,y.w):L.set(y,B,re,W),T.scissor(ne.copy(L).multiplyScalar(C).round())},this.getScissorTest=function(){return q},this.setScissorTest=function(y){T.setScissorTest(q=y)},this.setOpaqueSort=function(y){ie=y},this.setTransparentSort=function(y){z=y},this.getClearColor=function(y){return y.copy(Je.getClearColor())},this.setClearColor=function(){Je.setClearColor(...arguments)},this.getClearAlpha=function(){return Je.getClearAlpha()},this.setClearAlpha=function(){Je.setClearAlpha(...arguments)},this.clear=function(y=!0,B=!0,re=!0){let W=0;if(y){let ee=!1;if(ae!==null){let Ae=ae.texture.format;ee=m.has(Ae)}if(ee){let Ae=ae.texture.type,we=p.has(Ae),$e=Je.getClearColor(),Le=Je.getClearAlpha(),Oe=$e.r,Ze=$e.g,tt=$e.b;we?(_[0]=Oe,_[1]=Ze,_[2]=tt,_[3]=Le,w.clearBufferuiv(w.COLOR,0,_)):(I[0]=Oe,I[1]=Ze,I[2]=tt,I[3]=Le,w.clearBufferiv(w.COLOR,0,I))}else W|=w.COLOR_BUFFER_BIT}B&&(W|=w.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),re&&(W|=w.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),W!==0&&w.clear(W)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(y){y.setRenderer(this),P=y},this.dispose=function(){t.removeEventListener("webglcontextlost",At,!1),t.removeEventListener("webglcontextrestored",Mt,!1),t.removeEventListener("webglcontextcreationerror",Oi,!1),Je.dispose(),Re.dispose(),Ee.dispose(),te.dispose(),Te.dispose(),pe.dispose(),Fe.dispose(),xe.dispose(),ve.dispose(),Pe.dispose(),Pe.removeEventListener("sessionstart",Hu),Pe.removeEventListener("sessionend",wu),Vn.stop()};function At(y){y.preventDefault(),Xs("WebGLRenderer: Context Lost."),R=!0}function Mt(){Xs("WebGLRenderer: Context Restored."),R=!1;let y=Y.autoReset,B=Be.enabled,re=Be.autoUpdate,W=Be.needsUpdate,ee=Be.type;Ce(),Y.autoReset=y,Be.enabled=B,Be.autoUpdate=re,Be.needsUpdate=W,Be.type=ee}function Oi(y){Ke("WebGLRenderer: A WebGL context could not be created. Reason: ",y.statusMessage)}function Vi(y){let B=y.target;B.removeEventListener("dispose",Vi),$d(B)}function $d(y){Ad(y),te.remove(y)}function Ad(y){let B=te.get(y).programs;B!==void 0&&(B.forEach(function(re){ve.releaseProgram(re)}),y.isShaderMaterial&&ve.releaseShaderCache(y))}this.renderBufferDirect=function(y,B,re,W,ee,Ae){B===null&&(B=Xe);let we=ee.isMesh&&ee.matrixWorld.determinantAffine()<0,$e=Fd(y,B,re,W,ee);T.setMaterial(W,we);let Le=re.index,Oe=1;if(W.wireframe===!0){if(Le=ue.getWireframeAttribute(re),Le===void 0)return;Oe=2}let Ze=re.drawRange,tt=re.attributes.position,Ve=Ze.start*Oe,xt=(Ze.start+Ze.count)*Oe;Ae!==null&&(Ve=Math.max(Ve,Ae.start*Oe),xt=Math.min(xt,(Ae.start+Ae.count)*Oe)),Le!==null?(Ve=Math.max(Ve,0),xt=Math.min(xt,Le.count)):tt!=null&&(Ve=Math.max(Ve,0),xt=Math.min(xt,tt.count));let Ft=xt-Ve;if(Ft<0||Ft===1/0)return;Fe.setup(ee,W,$e,re,Le);let kt,St=Ie;if(Le!==null&&(kt=_e.get(Le),St=de,St.setIndex(kt)),ee.isMesh)W.wireframe===!0?(T.setLineWidth(W.wireframeLinewidth*ge()),St.setMode(w.LINES)):St.setMode(w.TRIANGLES);else if(ee.isLine){let zt=W.linewidth;zt===void 0&&(zt=1),T.setLineWidth(zt*ge()),ee.isLineSegments?St.setMode(w.LINES):ee.isLineLoop?St.setMode(w.LINE_LOOP):St.setMode(w.LINE_STRIP)}else ee.isPoints?St.setMode(w.POINTS):ee.isSprite&&St.setMode(w.TRIANGLES);if(ee.isBatchedMesh)if(De.get("WEBGL_multi_draw"))St.renderMultiDraw(ee._multiDrawStarts,ee._multiDrawCounts,ee._multiDrawCount);else{let zt=ee._multiDrawStarts,He=ee._multiDrawCounts,fi=ee._multiDrawCount,at=Le?_e.get(Le).bytesPerElement:1,Si=te.get(W).currentProgram.getUniforms();for(let Gi=0;Gi<fi;Gi++)Si.setValue(w,"_gl_DrawID",Gi),St.render(zt[Gi]/at,He[Gi])}else if(ee.isInstancedMesh)St.renderInstances(Ve,Ft,ee.count);else if(re.isInstancedBufferGeometry){let zt=re._maxInstanceCount!==void 0?re._maxInstanceCount:1/0,He=Math.min(re.instanceCount,zt);St.renderInstances(Ve,Ft,He)}else St.render(Ve,Ft)};function Fu(y,B,re){y.transparent===!0&&y.side===ti&&y.forceSinglePass===!1?(y.side=si,y.needsUpdate=!0,Ro(y,B,re),y.side=fn,y.needsUpdate=!0,Ro(y,B,re),y.side=ti):Ro(y,B,re)}this.compile=function(y,B,re=null){re===null&&(re=y),E=Ee.get(re),E.init(B),x.push(E),re.traverseVisible(function(ee){ee.isLight&&ee.layers.test(B.layers)&&(E.pushLight(ee),ee.castShadow&&E.pushShadow(ee))}),y!==re&&y.traverseVisible(function(ee){ee.isLight&&ee.layers.test(B.layers)&&(E.pushLight(ee),ee.castShadow&&E.pushShadow(ee))}),E.setupLights();let W=new Set;return y.traverse(function(ee){if(!(ee.isMesh||ee.isPoints||ee.isLine||ee.isSprite))return;let Ae=ee.material;if(Ae)if(Array.isArray(Ae))for(let we=0;we<Ae.length;we++){let $e=Ae[we];Fu($e,re,ee),W.add($e)}else Fu(Ae,re,ee),W.add(Ae)}),E=x.pop(),W},this.compileAsync=function(y,B,re=null){let W=this.compile(y,B,re);return new Promise(ee=>{function Ae(){if(W.forEach(function(we){te.get(we).currentProgram.isReady()&&W.delete(we)}),W.size===0){ee(y);return}setTimeout(Ae,10)}De.get("KHR_parallel_shader_compile")!==null?Ae():setTimeout(Ae,10)})};let jc=null;function kd(y){jc&&jc(y)}function Hu(){Vn.stop()}function wu(){Vn.start()}let Vn=new Hh;Vn.setAnimationLoop(kd),typeof self<"u"&&Vn.setContext(self),this.setAnimationLoop=function(y){jc=y,Pe.setAnimationLoop(y),y===null?Vn.stop():Vn.start()},Pe.addEventListener("sessionstart",Hu),Pe.addEventListener("sessionend",wu),this.render=function(y,B){if(B!==void 0&&B.isCamera!==!0){Ke("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(R===!0)return;P!==null&&P.renderStart(y,B);let re=Pe.enabled===!0&&Pe.isPresenting===!0,W=M!==null&&(ae===null||re)&&M.begin(A,ae);if(y.matrixWorldAutoUpdate===!0&&y.updateMatrixWorld(),B.parent===null&&B.matrixWorldAutoUpdate===!0&&B.updateMatrixWorld(),Pe.enabled===!0&&Pe.isPresenting===!0&&(M===null||M.isCompositing()===!1)&&(Pe.cameraAutoUpdate===!0&&Pe.updateCamera(B),B=Pe.getCamera()),y.isScene===!0&&y.onBeforeRender(A,y,B,ae),E=Ee.get(y,x.length),E.init(B),E.state.textureUnits=le.getTextureUnits(),x.push(E),ce.multiplyMatrices(B.projectionMatrix,B.matrixWorldInverse),O.setFromProjectionMatrix(ce,Fi,B.reversedDepth),K=this.localClippingEnabled,Z=Ge.init(this.clippingPlanes,K),v=Re.get(y,$.length),v.init(),$.push(v),Pe.enabled===!0&&Pe.isPresenting===!0){let we=A.xr.getDepthSensingMesh();we!==null&&zc(we,B,-1/0,A.sortObjects)}zc(y,B,0,A.sortObjects),v.finish(),A.sortObjects===!0&&v.sort(ie,z,B.reversedDepth),fe=Pe.enabled===!1||Pe.isPresenting===!1||Pe.hasDepthSensing()===!1,fe&&Je.addToRenderList(v,y),this.info.render.frame++,this.info.autoReset===!0&&this.info.reset(),Z===!0&&Ge.beginShadows();let ee=E.state.shadowsArray;if(Be.render(ee,y,B),Z===!0&&Ge.endShadows(),(W&&M.hasRenderPass())===!1){let we=v.opaque,$e=v.transmissive;if(E.setupLights(),B.isArrayCamera){let Le=B.cameras;if($e.length>0)for(let Oe=0,Ze=Le.length;Oe<Ze;Oe++){let tt=Le[Oe];Lu(we,$e,y,tt)}fe&&Je.render(y);for(let Oe=0,Ze=Le.length;Oe<Ze;Oe++){let tt=Le[Oe];Pu(v,y,tt,tt.viewport)}}else $e.length>0&&Lu(we,$e,y,B),fe&&Je.render(y),Pu(v,y,B)}ae!==null&&j===0&&(le.updateMultisampleRenderTarget(ae),le.updateRenderTargetMipmap(ae)),W&&M.end(A),y.isScene===!0&&y.onAfterRender(A,y,B),Fe.resetDefaultState(),be=-1,N=null,x.pop(),x.length>0?(E=x[x.length-1],le.setTextureUnits(E.state.textureUnits),Z===!0&&Ge.setGlobalState(A.clippingPlanes,E.state.camera)):E=null,$.pop(),$.length>0?v=$[$.length-1]:v=null,P!==null&&P.renderEnd()};function zc(y,B,re,W){if(y.visible===!1)return;if(y.layers.test(B.layers)){if(y.isGroup)re=y.renderOrder;else if(y.isLOD)y.autoUpdate===!0&&y.update(B);else if(y.isLightProbeGrid)E.pushLightProbeGrid(y);else if(y.isLight)E.pushLight(y),y.castShadow&&E.pushShadow(y);else if(y.isSprite){if(!y.frustumCulled||O.intersectsSprite(y)){W&&Me.setFromMatrixPosition(y.matrixWorld).applyMatrix4(ce);let we=pe.update(y),$e=y.material;$e.visible&&v.push(y,we,$e,re,Me.z,null)}}else if((y.isMesh||y.isLine||y.isPoints)&&(!y.frustumCulled||O.intersectsObject(y))){let we=pe.update(y),$e=y.material;if(W&&(y.boundingSphere!==void 0?(y.boundingSphere===null&&y.computeBoundingSphere(),Me.copy(y.boundingSphere.center)):(we.boundingSphere===null&&we.computeBoundingSphere(),Me.copy(we.boundingSphere.center)),Me.applyMatrix4(y.matrixWorld).applyMatrix4(ce)),Array.isArray($e)){let Le=we.groups;for(let Oe=0,Ze=Le.length;Oe<Ze;Oe++){let tt=Le[Oe],Ve=$e[tt.materialIndex];Ve&&Ve.visible&&v.push(y,we,Ve,re,Me.z,tt)}}else $e.visible&&v.push(y,we,$e,re,Me.z,null)}}let Ae=y.children;for(let we=0,$e=Ae.length;we<$e;we++)zc(Ae[we],B,re,W)}function Pu(y,B,re,W){let{opaque:ee,transmissive:Ae,transparent:we}=y;E.setupLightsView(re),Z===!0&&Ge.setGlobalState(A.clippingPlanes,re),W&&T.viewport(oe.copy(W)),ee.length>0&&yo(ee,B,re),Ae.length>0&&yo(Ae,B,re),we.length>0&&yo(we,B,re),T.buffers.depth.setTest(!0),T.buffers.depth.setMask(!0),T.buffers.color.setMask(!0),T.setPolygonOffset(!1)}function Lu(y,B,re,W){if((re.isScene===!0?re.overrideMaterial:null)!==null)return;if(E.state.transmissionRenderTarget[W.id]===void 0){let Ve=De.has("EXT_color_buffer_half_float")||De.has("EXT_color_buffer_float");E.state.transmissionRenderTarget[W.id]=new ei(1,1,{generateMipmaps:!0,type:Ve?Ei:ii,minFilter:Ii,samples:Math.max(4,k.samples),stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:nt.workingColorSpace})}let Ae=E.state.transmissionRenderTarget[W.id],we=W.viewport||oe;Ae.setSize(we.z*A.transmissionResolutionScale,we.w*A.transmissionResolutionScale);let $e=A.getRenderTarget(),Le=A.getActiveCubeFace(),Oe=A.getActiveMipmapLevel();A.setRenderTarget(Ae),A.getClearColor(ke),X=A.getClearAlpha(),X<1&&A.setClearColor(16777215,.5),A.clear(),fe&&Je.render(re);let Ze=A.toneMapping;A.toneMapping=Li;let tt=W.viewport;if(W.viewport!==void 0&&(W.viewport=void 0),E.setupLightsView(W),Z===!0&&Ge.setGlobalState(A.clippingPlanes,W),yo(y,re,W),le.updateMultisampleRenderTarget(Ae),le.updateRenderTargetMipmap(Ae),De.has("WEBGL_multisampled_render_to_texture")===!1){let Ve=!1;for(let xt=0,Ft=B.length;xt<Ft;xt++){let kt=B[xt],{object:St,geometry:zt,material:He,group:fi}=kt;if(He.side===ti&&St.layers.test(W.layers)){let at=He.side;He.side=si,He.needsUpdate=!0,Cu(St,re,W,zt,He,fi),He.side=at,He.needsUpdate=!0,Ve=!0}}Ve===!0&&(le.updateMultisampleRenderTarget(Ae),le.updateRenderTargetMipmap(Ae))}A.setRenderTarget($e,Le,Oe),A.setClearColor(ke,X),tt!==void 0&&(W.viewport=tt),A.toneMapping=Ze}function yo(y,B,re){let W=B.isScene===!0?B.overrideMaterial:null;for(let ee=0,Ae=y.length;ee<Ae;ee++){let we=y[ee],{object:$e,geometry:Le,group:Oe}=we,Ze=we.material;Ze.allowOverride===!0&&W!==null&&(Ze=W),$e.layers.test(re.layers)&&Cu($e,B,re,Le,Ze,Oe)}}function Cu(y,B,re,W,ee,Ae){y.onBeforeRender(A,B,re,W,ee,Ae),y.modelViewMatrix.multiplyMatrices(re.matrixWorldInverse,y.matrixWorld),y.normalMatrix.getNormalMatrix(y.modelViewMatrix),ee.onBeforeRender(A,B,re,W,y,Ae),ee.transparent===!0&&ee.side===ti&&ee.forceSinglePass===!1?(ee.side=si,ee.needsUpdate=!0,A.renderBufferDirect(re,B,W,ee,y,Ae),ee.side=fn,ee.needsUpdate=!0,A.renderBufferDirect(re,B,W,ee,y,Ae),ee.side=ti):A.renderBufferDirect(re,B,W,ee,y,Ae),y.onAfterRender(A,B,re,W,ee,Ae)}function Ro(y,B,re){B.isScene!==!0&&(B=Xe);let W=te.get(y),ee=E.state.lights,Ae=E.state.shadowsArray,we=ee.state.version,$e=ve.getParameters(y,ee.state,Ae,B,re,E.state.lightProbeGridArray),Le=ve.getProgramCacheKey($e),Oe=W.programs;W.environment=y.isMeshStandardMaterial||y.isMeshLambertMaterial||y.isMeshPhongMaterial?B.environment:null,W.fog=B.fog;let Ze=y.isMeshStandardMaterial||y.isMeshLambertMaterial&&!y.envMap||y.isMeshPhongMaterial&&!y.envMap;W.envMap=Te.get(y.envMap||W.environment,Ze),W.envMapRotation=W.environment!==null&&y.envMap===null?B.environmentRotation:y.envMapRotation,Oe===void 0&&(y.addEventListener("dispose",Vi),Oe=new Map,W.programs=Oe);let tt=Oe.get(Le);if(tt!==void 0){if(W.currentProgram===tt&&W.lightsStateVersion===we)return Ou(y,$e),tt}else $e.uniforms=ve.getUniforms(y),P!==null&&y.isNodeMaterial&&P.build(y,re,$e),y.onBeforeCompile($e,A),tt=ve.acquireProgram($e,Le),Oe.set(Le,tt),W.uniforms=$e.uniforms;let Ve=W.uniforms;return(!y.isShaderMaterial&&!y.isRawShaderMaterial||y.clipping===!0)&&(Ve.clippingPlanes=Ge.uniform),Ou(y,$e),W.needsLights=wd(y),W.lightsStateVersion=we,W.needsLights&&(Ve.ambientLightColor.value=ee.state.ambient,Ve.lightProbe.value=ee.state.probe,Ve.directionalLights.value=ee.state.directional,Ve.directionalLightShadows.value=ee.state.directionalShadow,Ve.spotLights.value=ee.state.spot,Ve.spotLightShadows.value=ee.state.spotShadow,Ve.rectAreaLights.value=ee.state.rectArea,Ve.ltc_1.value=ee.state.rectAreaLTC1,Ve.ltc_2.value=ee.state.rectAreaLTC2,Ve.pointLights.value=ee.state.point,Ve.pointLightShadows.value=ee.state.pointShadow,Ve.hemisphereLights.value=ee.state.hemi,Ve.directionalShadowMatrix.value=ee.state.directionalShadowMatrix,Ve.spotLightMatrix.value=ee.state.spotLightMatrix,Ve.spotLightMap.value=ee.state.spotLightMap,Ve.pointShadowMatrix.value=ee.state.pointShadowMatrix),W.lightProbeGrid=E.state.lightProbeGridArray.length>0,W.currentProgram=tt,W.uniformsList=null,tt}function Nu(y){if(y.uniformsList===null){let B=y.currentProgram.getUniforms();y.uniformsList=ns.seqWithValue(B.seq,y.uniforms)}return y.uniformsList}function Ou(y,B){let re=te.get(y);re.outputColorSpace=B.outputColorSpace,re.batching=B.batching,re.batchingColor=B.batchingColor,re.instancing=B.instancing,re.instancingColor=B.instancingColor,re.instancingMorph=B.instancingMorph,re.skinning=B.skinning,re.morphTargets=B.morphTargets,re.morphNormals=B.morphNormals,re.morphColors=B.morphColors,re.morphTargetsCount=B.morphTargetsCount,re.numClippingPlanes=B.numClippingPlanes,re.numIntersection=B.numClipIntersection,re.vertexAlphas=B.vertexAlphas,re.vertexTangents=B.vertexTangents,re.toneMapping=B.toneMapping}function Xd(y,B){if(y.length===0)return null;if(y.length===1)return y[0].texture!==null?y[0]:null;S.setFromMatrixPosition(B.matrixWorld);for(let re=0,W=y.length;re<W;re++){let ee=y[re];if(ee.texture!==null&&ee.boundingBox.containsPoint(S))return ee}return null}function Fd(y,B,re,W,ee){B.isScene!==!0&&(B=Xe),le.resetTextureUnits();let Ae=B.fog,we=W.isMeshStandardMaterial||W.isMeshLambertMaterial||W.isMeshPhongMaterial?B.environment:null,$e=ae===null?A.outputColorSpace:ae.isXRRenderTarget===!0?ae.texture.colorSpace:nt.workingColorSpace,Le=W.isMeshStandardMaterial||W.isMeshLambertMaterial&&!W.envMap||W.isMeshPhongMaterial&&!W.envMap,Oe=Te.get(W.envMap||we,Le),Ze=W.vertexColors===!0&&!!re.attributes.color&&re.attributes.color.itemSize===4,tt=!!re.attributes.tangent&&(!!W.normalMap||W.anisotropy>0),Ve=!!re.morphAttributes.position,xt=!!re.morphAttributes.normal,Ft=!!re.morphAttributes.color,kt=Li;W.toneMapped&&(ae===null||ae.isXRRenderTarget===!0)&&(kt=A.toneMapping);let St=re.morphAttributes.position||re.morphAttributes.normal||re.morphAttributes.color,zt=St!==void 0?St.length:0,He=te.get(W),fi=E.state.lights;if(Z===!0&&(K===!0||y!==N)){let _t=y===N&&W.id===be;Ge.setState(W,y,_t)}let at=!1;W.version===He.__version?(He.needsLights&&He.lightsStateVersion!==fi.state.version||He.outputColorSpace!==$e||ee.isBatchedMesh&&He.batching===!1||!ee.isBatchedMesh&&He.batching===!0||ee.isBatchedMesh&&He.batchingColor===!0&&ee.colorTexture===null||ee.isBatchedMesh&&He.batchingColor===!1&&ee.colorTexture!==null||ee.isInstancedMesh&&He.instancing===!1||!ee.isInstancedMesh&&He.instancing===!0||ee.isSkinnedMesh&&He.skinning===!1||!ee.isSkinnedMesh&&He.skinning===!0||ee.isInstancedMesh&&He.instancingColor===!0&&ee.instanceColor===null||ee.isInstancedMesh&&He.instancingColor===!1&&ee.instanceColor!==null||ee.isInstancedMesh&&He.instancingMorph===!0&&ee.morphTexture===null||ee.isInstancedMesh&&He.instancingMorph===!1&&ee.morphTexture!==null||He.envMap!==Oe||W.fog===!0&&He.fog!==Ae||He.numClippingPlanes!==void 0&&(He.numClippingPlanes!==Ge.numPlanes||He.numIntersection!==Ge.numIntersection)||He.vertexAlphas!==Ze||He.vertexTangents!==tt||He.morphTargets!==Ve||He.morphNormals!==xt||He.morphColors!==Ft||He.toneMapping!==kt||He.morphTargetsCount!==zt||!!He.lightProbeGrid!=E.state.lightProbeGridArray.length>0)&&(at=!0):(at=!0,He.__version=W.version);let Si=He.currentProgram;at===!0&&(Si=Ro(W,B,ee),P&&W.isNodeMaterial&&P.onUpdateProgram(W,Si,He));let Gi=!1,Sn=!1,pr=!1,Tt=Si.getUniforms(),Ht=He.uniforms;if(T.useProgram(Si.program)&&(Gi=!0,Sn=!0,pr=!0),W.id!==be&&(be=W.id,Sn=!0),He.needsLights){let _t=Xd(E.state.lightProbeGridArray,ee);He.lightProbeGrid!==_t&&(He.lightProbeGrid=_t,Sn=!0)}if(Gi||N!==y){T.buffers.depth.getReversed()&&y.reversedDepth!==!0&&(y._reversedDepth=!0,y.updateProjectionMatrix()),Tt.setValue(w,"projectionMatrix",y.projectionMatrix),Tt.setValue(w,"viewMatrix",y.matrixWorldInverse);let gn=Tt.map.cameraPosition;gn!==void 0&&gn.setValue(w,he.setFromMatrixPosition(y.matrixWorld)),k.logarithmicDepthBuffer&&Tt.setValue(w,"logDepthBufFC",2/(Math.log(y.far+1)/Math.LN2)),(W.isMeshPhongMaterial||W.isMeshToonMaterial||W.isMeshLambertMaterial||W.isMeshBasicMaterial||W.isMeshStandardMaterial||W.isShaderMaterial)&&Tt.setValue(w,"isOrthographic",y.isOrthographicCamera===!0),N!==y&&(N=y,Sn=!0,pr=!0)}if(He.needsLights&&(fi.state.directionalShadowMap.length>0&&Tt.setValue(w,"directionalShadowMap",fi.state.directionalShadowMap,le),fi.state.spotShadowMap.length>0&&Tt.setValue(w,"spotShadowMap",fi.state.spotShadowMap,le),fi.state.pointShadowMap.length>0&&Tt.setValue(w,"pointShadowMap",fi.state.pointShadowMap,le)),ee.isSkinnedMesh){Tt.setOptional(w,ee,"bindMatrix"),Tt.setOptional(w,ee,"bindMatrixInverse");let _t=ee.skeleton;_t&&(_t.boneTexture===null&&_t.computeBoneTexture(),Tt.setValue(w,"boneTexture",_t.boneTexture,le))}ee.isBatchedMesh&&(Tt.setOptional(w,ee,"batchingTexture"),Tt.setValue(w,"batchingTexture",ee._matricesTexture,le),Tt.setOptional(w,ee,"batchingIdTexture"),Tt.setValue(w,"batchingIdTexture",ee._indirectTexture,le),Tt.setOptional(w,ee,"batchingColorTexture"),ee._colorsTexture!==null&&Tt.setValue(w,"batchingColorTexture",ee._colorsTexture,le));let Tn=re.morphAttributes;if((Tn.position!==void 0||Tn.normal!==void 0||Tn.color!==void 0)&&G.update(ee,re,Si),(Sn||He.receiveShadow!==ee.receiveShadow)&&(He.receiveShadow=ee.receiveShadow,Tt.setValue(w,"receiveShadow",ee.receiveShadow)),(W.isMeshStandardMaterial||W.isMeshLambertMaterial||W.isMeshPhongMaterial)&&W.envMap===null&&B.environment!==null&&(Ht.envMapIntensity.value=B.environmentIntensity),Ht.dfgLUT!==void 0&&(Ht.dfgLUT.value=Dx()),Sn){if(Tt.setValue(w,"toneMappingExposure",A.toneMappingExposure),He.needsLights&&Hd(Ht,pr),Ae&&W.fog===!0&&Ne.refreshFogUniforms(Ht,Ae),Ne.refreshMaterialUniforms(Ht,W,C,J,E.state.transmissionRenderTarget[y.id]),He.needsLights&&He.lightProbeGrid){let _t=He.lightProbeGrid;Ht.probesSH.value=_t.texture,Ht.probesMin.value.copy(_t.boundingBox.min),Ht.probesMax.value.copy(_t.boundingBox.max),Ht.probesResolution.value.copy(_t.resolution)}ns.upload(w,Nu(He),Ht,le)}if(W.isShaderMaterial&&W.uniformsNeedUpdate===!0&&(ns.upload(w,Nu(He),Ht,le),W.uniformsNeedUpdate=!1),W.isSpriteMaterial&&Tt.setValue(w,"center",ee.center),Tt.setValue(w,"modelViewMatrix",ee.modelViewMatrix),Tt.setValue(w,"normalMatrix",ee.normalMatrix),Tt.setValue(w,"modelMatrix",ee.matrixWorld),W.uniformsGroups!==void 0){let _t=W.uniformsGroups;for(let gn=0,mr=_t.length;gn<mr;gn++){let Vu=_t[gn];xe.update(Vu,Si),xe.bind(Vu,Si)}}return Si}function Hd(y,B){y.ambientLightColor.needsUpdate=B,y.lightProbe.needsUpdate=B,y.directionalLights.needsUpdate=B,y.directionalLightShadows.needsUpdate=B,y.pointLights.needsUpdate=B,y.pointLightShadows.needsUpdate=B,y.spotLights.needsUpdate=B,y.spotLightShadows.needsUpdate=B,y.rectAreaLights.needsUpdate=B,y.hemisphereLights.needsUpdate=B}function wd(y){return y.isMeshLambertMaterial||y.isMeshToonMaterial||y.isMeshPhongMaterial||y.isMeshStandardMaterial||y.isShadowMaterial||y.isShaderMaterial&&y.lights===!0}this.getActiveCubeFace=function(){return D},this.getActiveMipmapLevel=function(){return j},this.getRenderTarget=function(){return ae},this.setRenderTargetTextures=function(y,B,re){let W=te.get(y);W.__autoAllocateDepthBuffer=y.resolveDepthBuffer===!1,W.__autoAllocateDepthBuffer===!1&&(W.__useRenderToTexture=!1),te.get(y.texture).__webglTexture=B,te.get(y.depthTexture).__webglTexture=W.__autoAllocateDepthBuffer?void 0:re,W.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(y,B){let re=te.get(y);re.__webglFramebuffer=B,re.__useDefaultFramebuffer=B===void 0},this.setRenderTarget=function(y,B=0,re=0){ae=y,D=B,j=re;let W=null,ee=!1,Ae=!1;if(y){let $e=te.get(y);if($e.__useDefaultFramebuffer!==void 0){T.bindFramebuffer(w.FRAMEBUFFER,$e.__webglFramebuffer),oe.copy(y.viewport),ne.copy(y.scissor),me=y.scissorTest,T.viewport(oe),T.scissor(ne),T.setScissorTest(me),be=-1;return}else if($e.__webglFramebuffer===void 0)le.setupRenderTarget(y);else if($e.__hasExternalTextures)le.rebindTextures(y,te.get(y.texture).__webglTexture,te.get(y.depthTexture).__webglTexture);else if(y.depthBuffer){let Ze=y.depthTexture;if($e.__boundDepthTexture!==Ze){if(Ze!==null&&te.has(Ze)&&(y.width!==Ze.image.width||y.height!==Ze.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");le.setupDepthRenderbuffer(y)}}let Le=y.texture;(Le.isData3DTexture||Le.isDataArrayTexture||Le.isCompressedArrayTexture)&&(Ae=!0);let Oe=te.get(y).__webglFramebuffer;y.isWebGLCubeRenderTarget?(Array.isArray(Oe[B])?W=Oe[B][re]:W=Oe[B],ee=!0):y.samples>0&&le.useMultisampledRTT(y)===!1?W=te.get(y).__webglMultisampledFramebuffer:Array.isArray(Oe)?W=Oe[re]:W=Oe,oe.copy(y.viewport),ne.copy(y.scissor),me=y.scissorTest}else oe.copy(se).multiplyScalar(C).floor(),ne.copy(L).multiplyScalar(C).floor(),me=q;if(re!==0&&(W=U),T.bindFramebuffer(w.FRAMEBUFFER,W)&&T.drawBuffers(y,W),T.viewport(oe),T.scissor(ne),T.setScissorTest(me),ee){let $e=te.get(y.texture);w.framebufferTexture2D(w.FRAMEBUFFER,w.COLOR_ATTACHMENT0,w.TEXTURE_CUBE_MAP_POSITIVE_X+B,$e.__webglTexture,re)}else if(Ae){let $e=B;for(let Le=0;Le<y.textures.length;Le++){let Oe=te.get(y.textures[Le]);w.framebufferTextureLayer(w.FRAMEBUFFER,w.COLOR_ATTACHMENT0+Le,Oe.__webglTexture,re,$e)}}else if(y!==null&&re!==0){let $e=te.get(y.texture);w.framebufferTexture2D(w.FRAMEBUFFER,w.COLOR_ATTACHMENT0,w.TEXTURE_2D,$e.__webglTexture,re)}be=-1},this.readRenderTargetPixels=function(y,B,re,W,ee,Ae,we,$e=0){if(!(y&&y.isWebGLRenderTarget)){Ke("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Le=te.get(y).__webglFramebuffer;if(y.isWebGLCubeRenderTarget&&we!==void 0&&(Le=Le[we]),Le){T.bindFramebuffer(w.FRAMEBUFFER,Le);try{let Oe=y.textures[$e],Ze=Oe.format,tt=Oe.type;if(y.textures.length>1&&w.readBuffer(w.COLOR_ATTACHMENT0+$e),!k.textureFormatReadable(Ze)){Ke("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!k.textureTypeReadable(tt)){Ke("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}B>=0&&B<=y.width-W&&re>=0&&re<=y.height-ee&&w.readPixels(B,re,W,ee,ye.convert(Ze),ye.convert(tt),Ae)}finally{let Oe=ae!==null?te.get(ae).__webglFramebuffer:null;T.bindFramebuffer(w.FRAMEBUFFER,Oe)}}},this.readRenderTargetPixelsAsync=async function(y,B,re,W,ee,Ae,we,$e=0){if(!(y&&y.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Le=te.get(y).__webglFramebuffer;if(y.isWebGLCubeRenderTarget&&we!==void 0&&(Le=Le[we]),Le)if(B>=0&&B<=y.width-W&&re>=0&&re<=y.height-ee){T.bindFramebuffer(w.FRAMEBUFFER,Le);let Oe=y.textures[$e],Ze=Oe.format,tt=Oe.type;if(y.textures.length>1&&w.readBuffer(w.COLOR_ATTACHMENT0+$e),!k.textureFormatReadable(Ze))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!k.textureTypeReadable(tt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Ve=w.createBuffer();w.bindBuffer(w.PIXEL_PACK_BUFFER,Ve),w.bufferData(w.PIXEL_PACK_BUFFER,Ae.byteLength,w.STREAM_READ),w.readPixels(B,re,W,ee,ye.convert(Ze),ye.convert(tt),0);let xt=ae!==null?te.get(ae).__webglFramebuffer:null;T.bindFramebuffer(w.FRAMEBUFFER,xt);let Ft=w.fenceSync(w.SYNC_GPU_COMMANDS_COMPLETE,0);return w.flush(),await ih(w,Ft,4),w.bindBuffer(w.PIXEL_PACK_BUFFER,Ve),w.getBufferSubData(w.PIXEL_PACK_BUFFER,0,Ae),w.deleteBuffer(Ve),w.deleteSync(Ft),Ae}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(y,B=null,re=0){let W=Math.pow(2,-re),ee=Math.floor(y.image.width*W),Ae=Math.floor(y.image.height*W),we=B!==null?B.x:0,$e=B!==null?B.y:0;le.setTexture2D(y,0),w.copyTexSubImage2D(w.TEXTURE_2D,re,0,0,we,$e,ee,Ae),T.unbindTexture()},this.copyTextureToTexture=function(y,B,re=null,W=null,ee=0,Ae=0){let we,$e,Le,Oe,Ze,tt,Ve,xt,Ft,kt=y.isCompressedTexture?y.mipmaps[Ae]:y.image;if(re!==null)we=re.max.x-re.min.x,$e=re.max.y-re.min.y,Le=re.isBox3?re.max.z-re.min.z:1,Oe=re.min.x,Ze=re.min.y,tt=re.isBox3?re.min.z:0;else{let Ht=Math.pow(2,-ee);we=Math.floor(kt.width*Ht),$e=Math.floor(kt.height*Ht),y.isDataArrayTexture?Le=kt.depth:y.isData3DTexture?Le=Math.floor(kt.depth*Ht):Le=1,Oe=0,Ze=0,tt=0}W!==null?(Ve=W.x,xt=W.y,Ft=W.z):(Ve=0,xt=0,Ft=0);let St=ye.convert(B.format),zt=ye.convert(B.type),He;B.isData3DTexture?(le.setTexture3D(B,0),He=w.TEXTURE_3D):B.isDataArrayTexture||B.isCompressedArrayTexture?(le.setTexture2DArray(B,0),He=w.TEXTURE_2D_ARRAY):(le.setTexture2D(B,0),He=w.TEXTURE_2D),T.activeTexture(w.TEXTURE0),T.pixelStorei(w.UNPACK_FLIP_Y_WEBGL,B.flipY),T.pixelStorei(w.UNPACK_PREMULTIPLY_ALPHA_WEBGL,B.premultiplyAlpha),T.pixelStorei(w.UNPACK_ALIGNMENT,B.unpackAlignment);let fi=T.getParameter(w.UNPACK_ROW_LENGTH),at=T.getParameter(w.UNPACK_IMAGE_HEIGHT),Si=T.getParameter(w.UNPACK_SKIP_PIXELS),Gi=T.getParameter(w.UNPACK_SKIP_ROWS),Sn=T.getParameter(w.UNPACK_SKIP_IMAGES);T.pixelStorei(w.UNPACK_ROW_LENGTH,kt.width),T.pixelStorei(w.UNPACK_IMAGE_HEIGHT,kt.height),T.pixelStorei(w.UNPACK_SKIP_PIXELS,Oe),T.pixelStorei(w.UNPACK_SKIP_ROWS,Ze),T.pixelStorei(w.UNPACK_SKIP_IMAGES,tt);let pr=y.isDataArrayTexture||y.isData3DTexture,Tt=B.isDataArrayTexture||B.isData3DTexture;if(y.isDepthTexture){let Ht=te.get(y),Tn=te.get(B),_t=te.get(Ht.__renderTarget),gn=te.get(Tn.__renderTarget);T.bindFramebuffer(w.READ_FRAMEBUFFER,_t.__webglFramebuffer),T.bindFramebuffer(w.DRAW_FRAMEBUFFER,gn.__webglFramebuffer);for(let mr=0;mr<Le;mr++)pr&&(w.framebufferTextureLayer(w.READ_FRAMEBUFFER,w.COLOR_ATTACHMENT0,te.get(y).__webglTexture,ee,tt+mr),w.framebufferTextureLayer(w.DRAW_FRAMEBUFFER,w.COLOR_ATTACHMENT0,te.get(B).__webglTexture,Ae,Ft+mr)),w.blitFramebuffer(Oe,Ze,we,$e,Ve,xt,we,$e,w.DEPTH_BUFFER_BIT,w.NEAREST);T.bindFramebuffer(w.READ_FRAMEBUFFER,null),T.bindFramebuffer(w.DRAW_FRAMEBUFFER,null)}else if(ee!==0||y.isRenderTargetTexture||te.has(y)){let Ht=te.get(y),Tn=te.get(B);T.bindFramebuffer(w.READ_FRAMEBUFFER,Q),T.bindFramebuffer(w.DRAW_FRAMEBUFFER,V);for(let _t=0;_t<Le;_t++)pr?w.framebufferTextureLayer(w.READ_FRAMEBUFFER,w.COLOR_ATTACHMENT0,Ht.__webglTexture,ee,tt+_t):w.framebufferTexture2D(w.READ_FRAMEBUFFER,w.COLOR_ATTACHMENT0,w.TEXTURE_2D,Ht.__webglTexture,ee),Tt?w.framebufferTextureLayer(w.DRAW_FRAMEBUFFER,w.COLOR_ATTACHMENT0,Tn.__webglTexture,Ae,Ft+_t):w.framebufferTexture2D(w.DRAW_FRAMEBUFFER,w.COLOR_ATTACHMENT0,w.TEXTURE_2D,Tn.__webglTexture,Ae),ee!==0?w.blitFramebuffer(Oe,Ze,we,$e,Ve,xt,we,$e,w.COLOR_BUFFER_BIT,w.NEAREST):Tt?w.copyTexSubImage3D(He,Ae,Ve,xt,Ft+_t,Oe,Ze,we,$e):w.copyTexSubImage2D(He,Ae,Ve,xt,Oe,Ze,we,$e);T.bindFramebuffer(w.READ_FRAMEBUFFER,null),T.bindFramebuffer(w.DRAW_FRAMEBUFFER,null)}else Tt?y.isDataTexture||y.isData3DTexture?w.texSubImage3D(He,Ae,Ve,xt,Ft,we,$e,Le,St,zt,kt.data):B.isCompressedArrayTexture?w.compressedTexSubImage3D(He,Ae,Ve,xt,Ft,we,$e,Le,St,kt.data):w.texSubImage3D(He,Ae,Ve,xt,Ft,we,$e,Le,St,zt,kt):y.isDataTexture?w.texSubImage2D(w.TEXTURE_2D,Ae,Ve,xt,we,$e,St,zt,kt.data):y.isCompressedTexture?w.compressedTexSubImage2D(w.TEXTURE_2D,Ae,Ve,xt,kt.width,kt.height,St,kt.data):w.texSubImage2D(w.TEXTURE_2D,Ae,Ve,xt,we,$e,St,zt,kt);T.pixelStorei(w.UNPACK_ROW_LENGTH,fi),T.pixelStorei(w.UNPACK_IMAGE_HEIGHT,at),T.pixelStorei(w.UNPACK_SKIP_PIXELS,Si),T.pixelStorei(w.UNPACK_SKIP_ROWS,Gi),T.pixelStorei(w.UNPACK_SKIP_IMAGES,Sn),Ae===0&&B.generateMipmaps&&w.generateMipmap(He),T.unbindTexture()},this.initRenderTarget=function(y){te.get(y).__webglFramebuffer===void 0&&le.setupRenderTarget(y)},this.initTexture=function(y){y.isCubeTexture?le.setTextureCube(y,0):y.isData3DTexture?le.setTexture3D(y,0):y.isDataArrayTexture||y.isCompressedArrayTexture?le.setTexture2DArray(y,0):le.setTexture2D(y,0),T.unbindTexture()},this.resetState=function(){D=0,j=0,ae=null,T.reset(),Fe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Fi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=nt._getDrawingBufferColorSpace(e),t.unpackColorSpace=nt._getUnpackColorSpace()}};var lt=(i,e,t)=>Math.max(e,Math.min(t,i)),oi=(i,e,t)=>i+(e-i)*lt(t,0,1),Yx=(i,e=360)=>i-e*Math.floor(i/e+.5),Vh=i=>Math.hypot(i.x,i.y),Ni=i=>Yx(i.stationAngle-i.roll,60),ss=i=>i.feet+i.speed*(81.62-i.time),os=i=>lt((i.feet-60)/Math.max(1,180.2-i.time),0,11),Pc=i=>3-i.yaw,jx=i=>lt((i.feet-3)*.5,-.38,.38),Gh=i=>Math.abs(i.feet-3)<.24&&Math.abs(i.speed)<.16,wc=(i,e,t)=>lt(i+t*e*(Math.abs(i)<1.4?1.12:2.7),-9,9);function qh(){return{x:-5,y:1.6,vx:.085,vy:0}}function bo({x:i,y:e,vx:t,vy:n}){let r=i*n-e*t,s=(t*t+n*n)/2-.019/Math.hypot(i,e),o=Math.sqrt(Math.max(0,1+2*s*r*r/(.019*.019)));return r*r/(.019*(1+o))}function Tu(i,e,t=0){let n=Math.max(.08,Math.hypot(i.x,i.y));i.vx+=(-.019*i.x/n**3+t*.004*i.y/n)*e,i.vy+=(-.019*i.y/n**3-t*.004*i.x/n)*e,i.x+=i.vx*e,i.y+=i.vy*e}function Kh(i,e,t){let n=(l,c)=>Number(e.has(l))-Number(e.has(c)),r=n("KeyD","KeyA"),s=n("KeyW","KeyS"),o=n("KeyE","KeyQ"),a=n("ArrowUp","ArrowDown");if(i.thrust=0,i.jet=0,i.phase==="seal"&&!i.scanned&&(i.x=wc(i.x,r,t),i.y=wc(i.y,s,t),i.focus=Vh(i)<.95?i.focus+t:Math.max(0,i.focus-t*2),i.focus>=1.8&&(i.scanned=!0,i.x=i.y=0)),i.phase==="retreat"&&(i.speed=lt(i.speed-t*a*1.65,-2,7),i.thrust=a,i.time>=47.58&&i.time<58.9&&e.has("Space")&&(i.relay=lt(i.relay+t/1.6,0,1))),i.phase==="recover"&&!i.level){let l=Math.abs(i.bank)<14?7:18;i.bankSpeed+=t*(o*l-i.bankSpeed*1.36),i.bank+=i.bankSpeed*t,i.jet=o,Math.abs(i.bank)<3.5&&Math.abs(i.bankSpeed)<5&&(i.level=!0,i.bank=i.bankSpeed=0)}if(i.phase==="commit"&&e.has("Space")&&(i.committed=!0),i.phase==="pursuit"&&(i.speed=lt(i.speed+a*t*(Math.abs(os(i)-i.speed)<1?.8:1.65),0,12),i.feet-=i.speed*t,i.thrust=a,i.time>153.9&&!i.centered&&(i.x=wc(i.x,r,t)+t*.16*Math.cos(i.time),i.y=wc(i.y,s,t)+t*.12*Math.sin(i.time),Vh(i)<.85&&(i.centered=!0,i.x=i.y=0))),i.phase==="arm"&&(i.lesson||i.time>=182.8)&&e.has("Space")&&(i.armed=lt(i.armed+t/1.7,0,1)),i.phase==="trim"&&(i.yaw=lt(i.yaw+r*t*1.65,-3,3),i.jet=r),i.phase==="spin"&&!i.matched&&(i.jet=o,i.sync?!i.lesson&&i.time<226?i.rpm=68-.32:(i.rpm=68+o*(Math.abs(Ni(i))<6?.65:1.35),i.hold=!o&&Math.abs(Ni(i))<3?i.hold+t:0,i.hold>.7&&(i.matched=!0,i.roll+=Ni(i),i.rpm=68)):(i.rpm=lt(i.rpm+o*t*(Math.abs(i.rpm-68)<3?2:4.8),0,74),!o&&Math.abs(i.rpm-68)<1.5&&(i.sync=!0,i.rpm=68))),i.phase==="spin"&&i.matched&&!i.inReach){i.thrust=a;let l=Math.abs(i.speed)>.29&&i.speed*a>0||Math.abs(i.speed)<.16&&Math.abs(i.feet-3)<.66;i.speed=lt(i.speed+a*t*(l?.097:.22),-.76,.76),i.feet-=i.speed*t,Gh(i)&&!a&&(i.inReach=!0,i.speed=0,i.feet=3)}if(i.phase==="capture"&&(i.pressure===1&&(i.grip=lt(i.grip+t/9.6,0,1)),e.has("Space")&&(i.pressure=lt(i.pressure+t/8,0,1))),i.phase==="brake"&&!i.stable&&(i.jet=o,i.rpm=lt(i.rpm+o*t*(Math.abs(i.rpm)<3?2:4.85),-10,74),!o&&Math.abs(i.rpm)<1.6&&(i.rpm=0,i.stable=!0)),i.phase==="burn"){i.thrust=e.has("ArrowUp")?1:0;let l=Math.abs(i.vector)<.85?1.12:2.5;i.vector=lt(i.vector+t*(l*r+i.thrust*(.6*Math.cos(i.burn*.54)+.16)),-4,4),Math.abs(i.vector)<1.45&&(i.burn+=t*i.thrust),Math.abs(i.vector)>1.05&&(i.correcting=!0),Math.abs(i.vector)<.25&&(i.correcting=!1)}(i.phase==="gravity"||i.phase==="coast")&&(i.jet=i.phase==="gravity"&&i.time>=354.32?s:0,Tu(i.orbit,t,i.jet))}function Ln(i){let e=i.time,t=()=>Math.abs(i.x)>.55?i.x>0?["KeyA","Slide left"]:["KeyD","Slide right"]:Math.abs(i.y)>.55?i.y>0?["KeyS","Slide down"]:["KeyW","Slide up"]:["","Hold steady"];switch(i.phase){case"seal":return i.scanned?["","Scan complete"]:[...t(),"Center the hatch to scan the seal"];case"retreat":return!i.lesson&&e<43.18?["","Airlock unstable"]:ss(i)<236&&e<80?["ArrowDown","Pull back","Build clearance with retro thrust"]:i.relay<1&&e>=47.58&&e<58.9?["Space","Relay the warning","Route Brand through the emergency PA"]:["","Drifting clear"];case"recover":return i.level?["","Horizon locked"]:Math.abs(i.bank+i.bankSpeed/1.36)<2.1?["","Release to level out"]:[i.bank+i.bankSpeed/1.36>0?"KeyQ":"KeyE","Level the ship","Bring the horizon to zero"];case"commit":return i.committed?["","Intercept plotted"]:["Space","Commit to docking","Plot a course to the central port"];case"pursuit":{let n=os(i)-i.speed;return e>=153.9&&!i.centered&&Math.abs(n)<1.6?[...t(),"Center the port before entry"]:Math.abs(n)<(i.thrust?.14:.48)||e>173&&i.feet-i.speed*(180.2-e)>43&&i.feet-i.speed*(180.2-e)<85?["","Coast on intercept"]:[n>0?"ArrowUp":"ArrowDown",n>0?"Close on Endurance":"Fire retros","Move the orange marker into the green band"]}case"arm":return!i.lesson&&e<182.8?["","Final approach"]:i.armed>=1?["","TARS ready"]:["Space","Arm the collar","Hold to give TARS docking control"];case"trim":return Pc(i)>0?["KeyD","Turn starboard","Yaw three degrees right to line up the port"]:["","Lined up"];case"spin":if(i.inReach)return["","Within collar reach"];if(i.matched){if(Gh(i))return["","Release thrust"];let n=jx(i)-i.speed;return Math.abs(n)<(i.thrust?.025:.075)?["","Coast toward the collar","Wait for the braking cue"]:[n>0?"ArrowUp":"ArrowDown",i.speed*n<0?"Brake gently":n>0?"Close the gap":"Back away","Stop inside the green band at 3 ft"]}return i.sync?!i.lesson&&i.time<226?["","TARS indexing the pins"]:Math.abs(Ni(i))<2.1?["","Hold position"]:[Ni(i)>0?"KeyE":"KeyQ","Align the pins","Release when the markers meet"]:Math.abs(68-i.rpm)<.95?["","Release to hold 68 RPM"]:[i.rpm<68?"KeyE":"KeyQ",i.rpm<68?"Match the spin":"Reduce spin","Release at 68 RPM"];case"capture":return i.pressure<1?["Space","Make contact","Hold to extend the collar"]:["",i.grip<1?"TARS closing clamps":"Drawing ships together"];case"brake":return i.stable||Math.abs(i.rpm)<1?["","Let the ship settle"]:[i.rpm>0?"KeyQ":"KeyE","Stop the rotation","Release near zero RPM"];case"burn":return i.correcting?[i.vector>0?"KeyA":"KeyD","Correct drift","Steer into the center band"]:["ArrowUp","Main engines on","Hold thrust to climb clear"];case"gravity":{if(e<354.32)return["","CASE has the stick"];let n=bo(i.orbit);return n>1.72&&n<2.12?["","Coast past Gargantua"]:[n<=1.72?"KeyW":"KeyS",n<=1.72?"Lift the trajectory":"Tighten the turn","Put closest approach inside the band"]}default:return["",""]}}var Kt=81.62,Ri=268.2,gu=422,xo=[[0,"seal","The airlock"],[35,"retreat","Pull back"],[Kt,"rupture","Decompression"],[87.63,"recover","Loss of control"],[117.34,"scan","Spin analysis"],[126.42,"commit","The decision"],[142.04,"pursuit","Intercept"],[180.2,"arm","Final approach"],[195.8,"trim","Starboard trim"],[200.24,"line","On axis"],[203.16,"spin","Match rotation"],[246.34,"capture","Docking collar"],[Ri,"brake","Hard dock"],[297.82,"burn","Orbital burn"],[315.84,"escape","Cutoff"],[340.48,"gravity","Gargantua"],[390.46,"coast","Free fall"],[399.6,"ending","The next maneuver"]],Qh=[[0,"The airlock","Inspect the seal and escape the blast."],[87.63,"The chase","Recover control and intercept Endurance."],[180.2,"Docking","Trim three degrees and match 68 RPM."],[Ri,"Orbital burn","Arrest the spin and fire the main engines."],[340.48,"Gargantua","Shape a path around the black hole."]],So=[["seal","Point at the hatch","Use W A S D to center the orange target. Hold steady for a scan."],["retreat","Reverse thrust","Hold \u2193 to increase your distance. Release to coast."],["recover","Level the cockpit","Q rolls left and E rolls right. Allow room to coast."],["pursuit","Set your speed","Use \u2191 to accelerate and \u2193 to brake. Aim for the green band."],["arm","Prepare TARS","Hold Space to arm the docking mechanism."],["trim","Turn starboard","Hold D to yaw three degrees to the right."],["spin","Match the spin","Hold E, then release near 68. Tap Q or E to line up the pins."],["capture","Make contact","Hold Space to extend the collar. Watch the clamps lock."]],To=i=>xo[i.index][2],zx=["seal","retreat","recover","commit","pursuit","arm","spin","capture","brake","burn","gravity"],Dh=i=>i.result==="Course secured"||i.result==="Training complete";function go(){return{phase:"seal",index:0,time:0,age:0,result:"",lesson:0,x:5.4,y:-3.2,focus:0,scanned:!1,relay:0,feet:150,speed:-2,bank:0,bankSpeed:0,level:!1,committed:!1,centered:!1,armed:0,yaw:0,entry:0,stationAngle:0,roll:0,rpm:0,target:0,sync:!1,matched:!1,inReach:!1,hold:0,pressure:0,grip:0,locked:!1,stable:!1,burn:0,thrust:0,jet:0,correcting:!1,vector:0,orbit:qh()}}function Yh(i,e){switch(i.index=e,i.phase=xo[e][1],i.age=0,i.thrust=i.jet=0,i.phase){case"retreat":i.x=i.y=0;break;case"recover":i.bank=53,i.bankSpeed=6;break;case"pursuit":i.speed=0;break;case"arm":i.entry=i.feet,i.speed=0;break;case"line":i.yaw=3;break;case"capture":i.rpm=68;break;case"brake":i.locked=!0,i.feet=0;break}}function Jx(i){switch(i.phase){case"rupture":if(i.feet<160)return"Caught in the blast";break;case"recover":if(!i.level)return"Attitude lost";break;case"commit":if(!i.committed)return"Intercept missed";break;case"pursuit":if(i.feet>108)return"Fell behind";if(!i.centered)return"Off axis";break;case"arm":if(i.armed<1)return"Collar not armed";break;case"trim":if(Pc(i)>.42)return"Port misaligned";break;case"spin":if(!i.matched)return"Spin mismatch";if(!i.inReach)return"Outside collar reach";break;case"capture":if(i.grip<1)return"Latch incomplete";break;case"brake":if(!i.stable)return"Unstable rotation";break;case"burn":if(i.burn<11.5)return"Insufficient thrust";break;case"gravity":{let e=bo(i.orbit);if(e<1.53||e>2.18)return e<1.53?"Captured by gravity":"Missed the slingshot";break}case"ending":return"Course secured"}return""}var jh={"Caught in the blast":"Hold \u2193 to pull away. Get at least 160 ft clear before the hatch fails.","Attitude lost":"Roll with Q and E. Release a little early so the ship can settle near zero.","Intercept missed":"Press Space to commit to the intercept while the channel is open.","Fell behind":"Use \u2191 to reach the green speed band. Hold the speed until TARS takes over.","Off axis":"Follow the speed target and center the port with W A S D as you enter the atmosphere.","Hard impact":"You closed too fast. Use \u2193 to brake as you approach the green speed band.","Collar not armed":"Hold Space until TARS confirms the docking collar is ready.","Port misaligned":"When the crew calls for starboard trim, hold D until the yaw indicator reaches +3\xB0.","Spin mismatch":"Release E close to 68 RPM, then adjust with Q or E until the two marks overlap.","Outside collar reach":"Once rotation matches, use a short \u2191 burn to close the gap. Coast, then use \u2193 to slow to a stop at 3 ft.","Collar collision":"After the spin matches, pulse \u2191 and release to coast. Brake with \u2193 before the collar reaches 3 ft.","Latch incomplete":"Hold Space as soon as the collar is ready. TARS needs ten seconds after contact to seat the latches.","Unstable rotation":"Use Q to slow down. Release at zero and use E if you overshoot.","Insufficient thrust":"Hold \u2191 and correct sideways drift with A and D. Keep the thrust marker in the green band.","Captured by gravity":"Use W to raise the predicted path. Release once the marker enters the green band.","Missed the slingshot":"Use S to lower your predicted path toward the green band, then coast."};function Zx(i,e){let t=i.time;if((i.phase==="seal"||i.phase==="retreat")&&(i.feet=Math.max(28,i.feet+i.speed*e)),(i.phase==="rupture"||i.phase==="recover")&&(i.feet+=.9*e),i.phase==="pursuit"&&(t<153.9&&t+e>=153.9&&(i.x=-4.5,i.y=3.1),i.feet<25&&(i.result="Hard impact")),i.phase==="arm"||i.phase==="trim"||i.phase==="line"){let r=t+e;i.feet=r<=194.18?oi(i.entry,20,(r-180.2)/13.98):r<=198.34?oi(20,10,(r-194.18)/4.16):oi(10,8,(r-198.34)/4.82)}if(i.phase==="spin"&&(i.matched||(i.feet=oi(8,5.25,i.age/22.84)),i.feet<1.6&&(i.result="Collar collision")),i.phase==="capture"){let r=lt((t-264.1)/4.1,0,1);i.feet=oi(3,.9,i.pressure)*(1-r*r*(3-2*r)*i.grip),i.time>258.62&&i.pressure<1&&(i.result="Latch incomplete")}let n=t<Kt?0:t<133.18?oi(0,67,(t-Kt)/29):oi(67,68,(t-134.56)/.85);i.target=i.locked?i.rpm:n,i.roll+=i.rpm*6*e,i.stationAngle+=i.target*6*e}function zh(i,e,t){Kh(i,e,t),Zx(i,t),i.time+=t,i.age+=t}function Mu(i,e,t,n=!1,r){if(i.lesson)return Wx(i,e,t,n);let s=new Set;for(;t>1e-9&&!i.result;){let o=xo[i.index+1]?.[0]??gu,a=Math.min(1/60,t,o-i.time);n&&(s.clear(),s.add(Ln(i)[0]));let l=i.matched;zh(i,n?s:e,a),!l&&i.matched&&i.time<234&&r?.(i),t-=a,i.time>=o-1e-8&&!i.result&&(i.time=o,i.result=Jx(i),i.result||(Yh(i,i.index+1),zx.includes(i.phase)&&r?.(i)))}}function Jh(i){let e=go();return Mu(e,new Set,i,!0),e}function Zh(i,e){let t=So[e-1][0];Yh(i,xo.findIndex(n=>n[1]===t)),i.lesson=e,i.time=xo[i.index][0],t==="retreat"&&(i.feet=80),t==="pursuit"&&(i.feet=280,i.speed=0),t==="arm"&&(i.feet=60,i.entry=60),t==="trim"&&(i.feet=16),t==="spin"&&(i.feet=8)}function Wh(){let i=go();return Zh(i,1),i}function Wx(i,e,t,n){for(;t>1e-9&&!i.result;){let r=Math.min(.016666666666666666,t),s=Ln(i)[0];if(s&&!n&&!e.has(s))break;zh(i,new Set([s]),r),t-=r,i.phase==="pursuit"&&i.speed>=os(i)-.4&&(i.centered=!0),[i.scanned,ss(i)>=236,i.level,i.centered,i.armed>=1,Pc(i)===0,i.inReach,i.time>=Ri-1e-8&&i.grip===1][i.lesson-1]&&(i.lesson===So.length?(i.time=Ri,i.feet=0,i.locked=!0,i.result="Training complete"):Zh(i,i.lesson+1))}}var Mo=new H;function Ui(i,e,t,n,r,s){let o=2*Math.PI*r/4,a=Math.max(s-2*r,0),l=Math.PI/4;Mo.copy(e),Mo[n]=0,Mo.normalize();let c=.5*o/(o+a),u=1-Mo.angleTo(i)/l;return Math.sign(Mo[t])===1?u*c:a/(o+a)+c+c*(1-u)}var as=class i extends ht{constructor(e=1,t=1,n=1,r=2,s=.1){let o=r*2+1;if(s=Math.min(e/2,t/2,n/2,s),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:n,segments:r,radius:s},o===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let l=new H,c=new H,u=new H(e,t,n).divideScalar(2).subScalar(s),h=this.attributes.position.array,f=this.attributes.normal.array,d=this.attributes.uv.array,b=h.length/6,g=new H,m=.5/o;for(let p=0,_=0;p<h.length;p+=3,_+=2)switch(l.fromArray(h,p),c.copy(l),c.x-=Math.sign(c.x)*m,c.y-=Math.sign(c.y)*m,c.z-=Math.sign(c.z)*m,c.normalize(),h[p+0]=u.x*Math.sign(l.x)+c.x*s,h[p+1]=u.y*Math.sign(l.y)+c.y*s,h[p+2]=u.z*Math.sign(l.z)+c.z*s,f[p+0]=c.x,f[p+1]=c.y,f[p+2]=c.z,Math.floor(p/b)){case 0:g.set(1,0,0),d[_+0]=Ui(g,c,"z","y",s,n),d[_+1]=1-Ui(g,c,"y","z",s,t);break;case 1:g.set(-1,0,0),d[_+0]=1-Ui(g,c,"z","y",s,n),d[_+1]=1-Ui(g,c,"y","z",s,t);break;case 2:g.set(0,1,0),d[_+0]=1-Ui(g,c,"x","z",s,e),d[_+1]=Ui(g,c,"z","x",s,n);break;case 3:g.set(0,-1,0),d[_+0]=1-Ui(g,c,"x","z",s,e),d[_+1]=1-Ui(g,c,"z","x",s,n);break;case 4:g.set(0,0,1),d[_+0]=1-Ui(g,c,"x","y",s,e),d[_+1]=1-Ui(g,c,"y","x",s,t);break;case 5:g.set(0,0,-1),d[_+0]=Ui(g,c,"x","y",s,e),d[_+1]=1-Ui(g,c,"y","x",s,t);break}}static fromJSON(e){return new i(e.width,e.height,e.depth,e.segments,e.radius)}};function Lc(i,e=!1){let t=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),r=new Set(Object.keys(i[0].morphAttributes)),s={},o={},a=i[0].morphTargetsRelative,l=new Lt,c=0;for(let u=0;u<i.length;++u){let h=i[u],f=0;if(t!==(h.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let d in h.attributes){if(!n.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+d+'" attribute exists among all geometries, or in none of them.'),null;s[d]===void 0&&(s[d]=[]),s[d].push(h.attributes[d]),f++}if(f!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(a!==h.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let d in h.morphAttributes){if(!r.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;o[d]===void 0&&(o[d]=[]),o[d].push(h.morphAttributes[d])}if(e){let d;if(t)d=h.index.count;else if(h.attributes.position!==void 0)d=h.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,d,u),c+=d}}if(t){let u=0,h=[];for(let f=0;f<i.length;++f){let d=i[f].index;for(let b=0;b<d.count;++b)h.push(d.getX(b)+u);u+=i[f].attributes.position.count}l.setIndex(h)}for(let u in s){let h=ed(s[u]);if(!h)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;l.setAttribute(u,h)}for(let u in o){let h=o[u][0].length;if(h!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[u]=[];for(let f=0;f<h;++f){let d=[];for(let g=0;g<o[u].length;++g)d.push(o[u][g][f]);let b=ed(d);if(!b)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;l.morphAttributes[u].push(b)}}}return l}function ed(i){let e,t,n,r=-1,s=0;for(let c=0;c<i.length;++c){let u=i[c];if(e===void 0&&(e=u.array.constructor),e!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=u.itemSize),t!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=u.normalized),n!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(r===-1&&(r=u.gpuType),r!==u.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;s+=u.count*t}let o=new e(s),a=new Pt(o,t,n),l=0;for(let c=0;c<i.length;++c){let u=i[c];if(u.isInterleavedBufferAttribute){let h=l/t;for(let f=0,d=u.count;f<d;f++)for(let b=0;b<t;b++){let g=u.getComponent(f,b);a.setComponent(f+h,b,g)}}else o.set(u.array,l);l+=u.count*t}return r!==void 0&&(a.gpuType=r),a}function Cn(i){let e=[];function t(o,a,l,c,u){let h=o.index?o.toNonIndexed():o;h.translate(l,c,u);let f=new Qe(a),d=new Pt(new Float32Array(h.attributes.position.count*3),3);for(let b=0;b<d.count;b++)d.setXYZ(b,f.r,f.g,f.b);h.setAttribute("color",d),e.push(h)}function n(){let o=new ft(Lc(e),i);return e.length=0,o.castShadow=o.receiveShadow=!0,o}function r(o,a,l,c,u,h,f,d=.005){t(new as(u,h,f,1,d),o,a,l,c)}function s(o,a,l,c,u,h,f=!1){let d=new dt(u,u,h,u>.1?48:12);t(f?d.rotateZ(Math.PI/2):d.rotateX(Math.PI/2),o,a,l,c)}return{part:t,assembly:n,box:r,drum:s}}function eS(){let i=document.createElement("canvas");i.width=i.height=1024;let e=i.getContext("2d"),t=12,n=()=>(t=t*16807%2147483647)/2147483647;e.fillStyle="#363c42",e.fillRect(0,0,1024,1024);for(let s=0;s<1024;s+=128)for(let o=0;o<1024;){let a=n()<.6?64:128,l=185+Math.floor(n()*70);e.fillStyle="rgb("+[l,l,l]+")",e.fillRect(o+1,s+1,a-2,126),e.fillStyle="#484a50";for(let c of[6,a-8])for(let u of[6,120])e.fillRect(o+c,s+u,2,2);if(n()<.24)for(let c=0;c<5;c++)e.fillRect(o+12,s+15+5*c,25,2);n()<.2&&e.strokeRect(o+16,s+62,a-32,40),o+=a}e.fillStyle="#0002";for(let s=0;s<95e3;s++)e.fillRect(n()*1024,n()*1024,1,1+n()*5);let r=new ai(i);return r.wrapS=r.wrapT=gi,r.anisotropy=4,r}var rr=eS();function td(i){let e=document.createElement("canvas");e.width=e.height=1024;let t=e.getContext("2d"),n=1329,r=()=>(n=n*16807%2147483647)/2147483647;t.fillStyle=i?"#2a2a2a":"#555",t.fillRect(0,0,1024,1024);let s=i?32:128;for(let a=0;a<1024;a+=s)for(let l=0;l<1024;){let c=i?32:Math.min(1024-l,r()<.4?128:r()<.34?256:64),u=Math.round(i?155+r()*99:174+r()*67);if(t.fillStyle="rgb("+[u,u,u]+")",t.fillRect(l+1,a+1,c-(i?1:2),s-(i?1:2)),t.fillStyle="#fffb",t.fillRect(l+1,a+1,c-2,1),!i){let h=t.createLinearGradient(l,a,l+c,a+s),f=r()<.25?"#1d130f68":"#23242732";for(let[d,b]of[[0,f],[.08,"#0906040d"],[.45,"#fffaed20"],[.9,"#24252607"],[1,f]])h.addColorStop(d,b);if(t.fillStyle=h,t.fillRect(l+1,a+1,c-2,s-2),t.strokeStyle="#0002",t.setLineDash([2,3]),t.strokeRect(l+4,a+4,c-8,s-8),t.setLineDash([]),r()<.19){t.fillStyle="#0008";for(let d=0;d<6;d++)t.fillRect(l+12,a+10+4*d,14,2)}else r()<.28&&(t.strokeStyle="#13100f7f",t.strokeRect(l+c/2-21,a+49,42,29),t.fillStyle="#0007",t.fillRect(l+c/2+6,a+61,9,4));for(let d of[6,c-9])for(let b of[7,s-8])t.fillStyle="#0008",t.fillRect(l+d,a+b,2,2)}l+=c}for(let a=0;a<115e3;a++)t.fillStyle=a%3?"#24191124":"#ffffff4d",t.fillRect(r()*1024,r()*1024,1,1+r()**8*19);let o=new ai(e);return o.wrapS=o.wrapT=gi,o.anisotropy=4,o}function tS(){let i=document.createElement("canvas");i.width=512,i.height=1024;let e=i.getContext("2d");e.textAlign="center";for(let[n,r]of["07","07","APOGEE","NO STEP","\u25C0  RESCUE","AUX   04","///  HOT","L\u201307"].entries())e.font=n<2?"900 150px Arial":"bold 92px monospace",e.fillStyle=n===1||n===6?"#ebe8d8":n===4?"#c9491f":"#161a1e",e.fillText(r,256,n*128+(n<2?117:95),490),n<2&&e.clearRect(0,n*128+60,512,5);let t=new ai(i);return t.colorSpace=wt,t.anisotropy=4,t}function id(){let i=new Et,e=15131093,t=12894905,n=10395808,r=5658976,s=2237222,o=1053207,a=9933451,l=9000250,c=12868655,u=Math.PI/2,h=Math.PI*2,f=td(!1),d=td(!0);function b(N){return Cn(new Yt({vertexColors:!0,...N}))}let g=b({map:f,bumpMap:f,bumpScale:.004,roughness:.76,roughnessMap:f,metalness:.14}),m=b({map:d,bumpMap:d,bumpScale:.003,roughness:.97,roughnessMap:d,metalness:.08}),p=b({roughness:.4,roughnessMap:f,metalness:.72}),_=b({roughness:.52,metalness:.23}),I=b({roughness:.085,metalness:.74,emissive:726042,envMapIntensity:2,side:ti}),S=b({map:tS(),alphaTest:.3,roughness:.64}),v=Cn(new Dt({vertexColors:!0,toneMapped:!1})),E=new Yt({color:4536113,roughness:.77,emissive:10211327,emissiveIntensity:0}),$=Cn(E);i.userData.setPower=N=>{E.emissiveIntensity=N*N*8};function x(N,oe,ne,me,ke,X,F,J,C=0,ie=0,z=0){N.part(new ht(X,F,J).rotateX(ie).rotateZ(C).rotateY(z),oe,ne,me,ke)}function M(N,oe,ne,me,ke,X,F=0,J=0){let C=new Rt(ke,X).rotateZ(J).rotateX(-u).rotateZ(F),ie=C.attributes.uv;for(let z=0;z<ie.count;z++)ie.setY(z,(7-N+ie.getY(z))/8);S.part(C,16777215,oe,ne,me)}function A(N,oe,ne,me,ke,X=48){let F=ke.map(([J,C])=>new Se(J,C));N.part(new Zn(F,X).rotateX(u),oe,ne,me,0)}function R(N,oe,ne,me){let ke=new H(...oe),X=new H(...ne),F=X.clone().sub(ke),J=new dt(me,me,F.length(),8);J.applyQuaternion(new Mi().setFromUnitVectors(new H(0,1,0),F.normalize())),p.part(J,N,...ke.lerp(X,.5).toArray())}function P(N,oe,ne){let me=new Lt;me.setAttribute("position",new ct(ne,3)),me.setAttribute("uv",new ct(new Float32Array(ne.length/3*2),2)),me.computeVertexNormals(),N.part(me,oe,0,0,0)}function U(N,oe,ne,me=0){let ke=[],X=[[1,.24],[1,.68],[.96,.76],[.71,.98],[.65,1],[-.65,1],[-.71,.98],[-.96,.76],[-1,.68],[-1,.24],[-.78,.02],[-.71,0],[.71,0],[.78,.02]],F;for(let[J,C,ie,z]of ne){let se=X.map(([L,q])=>[me+L*C,ie+(z-ie)*q,J]);if(F)for(let L=0;L<se.length;L++){let q=(L+1)%se.length;ke.push(...F[L],...F[q],...se[q],...se[q],...se[L],...F[L])}else for(let L=1;L<se.length-1;L++)ke.push(...se[0],...se[L+1],...se[L]);F=se}for(let J=1;J<F.length-1;J++)ke.push(...F[0],...F[J],...F[J+1]);P(N,oe,ke)}function Q(N,oe,ne,me){P(I,2111563,[...N,...oe,...ne,...ne,...me,...N])}U(m,s,[[-4.74,.39,-.56,.075],[-4.12,.68,-.7,.18],[-2.81,1.08,-.83,.24],[-1.22,1.67,-.975,.28],[.26,2.1,-.97,.25],[2.99,2.12,-.94,.04],[4.12,1.68,-.72,.04]]),U(g,t,[[-4.66,.44,-.32,.11],[-3.61,.91,-.31,.38],[-2.19,1.19,-.25,.55],[-.4,1.42,-.26,.68],[1.3,1.74,-.31,.58],[3.62,1.75,-.4,.46]]),U(g,e,[[-4.52,.38,-.01,.16],[-3.64,.72,.05,.43],[-3.47,.85,.1,.45]]),A(p,r,0,-.24,[[.436,-4.76],[.484,-4.677],[.493,-4.623],[.475,-4.589],[.476,-4.46]]),A(_,t,0,-.24,[[.485,-4.669],[.497,-4.656],[.497,-4.611],[.484,-4.605]]);for(let N=0;N<20;N++){let oe=h*N/20;x(p,N%5===0?l:a,.479*Math.cos(oe),-.24+.479*Math.sin(oe),-4.556,.082,.054,.103,oe)}let V=[[-3.67,.75,.088,.43],[-3.48,.8,.108,.54],[-2.16,1.03,.15,1.214],[-1.39,1.057,.18,1.242],[-.61,1.052,.22,1.15]];U(m,o,V),U(g,e,[[-1.28,1.059,.192,1.241],[-1.21,1.078,.19,1.27],[-.67,1.083,.18,1.263],[.24,1.056,.22,1.082],[.91,1,.25,.961]]);for(let N of[-1,1]){for(let ne=1;ne<=2;ne++){let me=(ie,z,se)=>{let[L,q,O,Z]=V[ne].map((K,ce)=>jt.lerp(K,V[ne+1][ce],se));return[N*(q*ie+.004),O+(Z-O)*z+.008,L]};ne===1&&Q(me(.05,1,.075),me(.596,1,.075),me(.596,1,.94),me(.05,1,.94));let ke=(ie,z)=>{let[se,L,q]=me(.96-.25*ie,.76+.22*ie,z),[,O,Z,K]=V[ne],[,ce,he,Me]=V[ne+1],Xe=Math.min(ie,z)-ie*z;return[se-N*.25*(ce-O)*Xe,L+.22*(Me-he-K+Z)*Xe,q]},X=ke(.925,.075),F=ke(.075,.075),J=ke(.075,.925),C=ke(.925,.925);Q(F,J,C,X),R(r,X,C,.012),R(r,F,J,.014),R(r,J,C,.012),Q(me(1.002,.429,.2),me(1.002,.642,.2),me(1.002,.642,.89),me(1.002,.429,.89))}R(r,[N*.536,.54,-3.48],[N*.676,1.221,-2.16],.015),R(s,[N*.81,.38,-3.45],[N*1.045,.91,-2.16],.026),R(a,[N*.84,.28,-3.43],[N*1.092,.47,-2.35],.031),R(r,[N*.871,.305,-3.43],[N*1.12,.493,-2.35],.012);for(let ne=0;ne<3;ne++)x(p,r,N*(.795+ne*.115),.291+ne*.086,-3.38+ne*.494,.197,.082,.049,0,0,N*.225);x(m,s,N*1.074,.678,-.927,.037,.395,.395),x(p,r,N*1.095,.678,-.927,.017,.336,.336);for(let ne=-2;ne<3;ne++)x(_,s,N*1.109,.68+ne*.055,-.927,.019,.027,.29);let oe=N*Math.atan(.47/1.05);x(p,r,N*.691,-.072,-4.119,.053,.138,.676,0,0,oe),x(_,o,N*.719,-.072,-4.132,.016,.105,.597,0,0,oe);for(let ne=-3;ne<=3;ne++)x(p,ne===-3?l:a,N*(.725+.032*ne),-.072,-4.139+ne*.071,.025,.076,.022,0,0,oe);R(a,[N*.539,-.166,-4.438],[N*.864,-.156,-3.755],.021),R(r,[N*.495,-.35,-4.511],[N*.826,-.375,-3.795],.021);for(let ne=0;ne<4;ne++)x(p,s,N*(.564+.071*ne),-.267,-4.357+.152*ne,.045,.244,.045,0,0,oe)}x(m,s,0,.285,-4.072,.403,.043,.654,0,-.295),x(p,a,0,.318,-4.081,.368,.034,.587,0,-.295);for(let N=-1;N<=1;N++)x(_,N?o:c,N*.113,.342,-4.09,.076,.021,.449,0,-.295);R(r,[0,.56,-3.455],[0,1.219,-2.165],.032),M(2,0,1.274,-.974,1.06,.174),U(p,r,[[.12,.68,.01,1.086],[1.24,.655,.012,1.05],[3.8,.59,-.34,.9],[4.42,.482,-.28,.68]]),U(m,s,[[.17,.668,.05,1.104],[.48,.67,.05,1.157],[1.2,.69,.05,1.151],[1.43,.638,.05,1.064]]),_.box(e,0,1.141,.839,.747,.082,.699,.038),p.box(r,0,1.184,.832,.635,.019,.586),g.box(t,0,1.199,.825,.569,.019,.53),M(7,0,1.212,.834,.477,.136),_.box(o,0,1.016,2.59,.746,.102,2.13);for(let N=0;N<14;N++)x(p,N%4===0?t:n,0,1.084,1.622+N*.143,.645,.035,.149,0,.49);for(let N of[-1,1]){R(a,[N*.41,1.014,1.398],[N*.41,1.014,3.713],.046),R(l,[N*.538,1.016,1.44],[N*.538,.941,3.72],.024);for(let oe=0;oe<4;oe++)x(p,s,N*.46,1.023,1.536+oe*.68,.209,.124,.061);_.box(t,N*.281,.785,3.965,.412,.12,.329,.024)}p.box(r,0,.208,4.418,.823,.532,.136,.052),_.box(o,0,.208,4.483,.743,.461,.054,.024);for(let N=-2;N<=2;N++)x(p,a,0,.194+.075*N,4.531,.604,.034,.102,0,.42);for(let N of[-1,1])v.drum(16764041,.298*N,.524,4.448,.046,.107),R(l,[N*.44,-.138,4.457],[N*.44,.529,4.429],.023);let D=document.createElement("canvas");D.width=D.height=128;let j=D.getContext("2d"),ae=j.createRadialGradient(64,64,0,64,64,64);ae.addColorStop(0,"#ffffff"),ae.addColorStop(.24,"#7ad9ffcb"),ae.addColorStop(.47,"#328fff51"),ae.addColorStop(1,"#166eff00"),j.fillStyle=ae,j.fillRect(0,0,128,128);let be=new Gr({map:new ai(D),blending:_i,depthWrite:!1,toneMapped:!1});for(let N of[-1,1]){let oe=function(C,ie,z,se,L,q=0,O=0){let Z=new Qr(z.map(([he,Me])=>new Se(N*he,-Me))),K=Math.min(.028,L*.31),ce=new Zs(Z,{depth:L,bevelSegments:1,bevelThickness:K,bevelSize:K});C.part(ce.rotateX(-u).rotateZ(N*q),ie,N*O,se,0)};oe(m,s,[[.68,-3.53],[1.14,-3.03],[2.67,-.88],[4.399,2.067],[4.361,3.575],[1.38,3.593]],-.409,.373),oe(g,t,[[.916,-3.039],[2.408,-.878],[4.156,2.107],[4.193,3.462],[1.496,3.398]],-.038,.12),oe(_,c,[[3.616,1.296],[3.77,1.557],[3.77,3.318],[3.616,3.316]],.104,.013),oe(m,s,[[2.287,-.63],[2.537,-.219],[2.983,1.938],[2.612,2.085]],.092,.064),oe(_,e,[[2.37,-.343],[2.45,-.184],[2.888,1.829],[2.698,1.857]],.166,.021);for(let C=0;C<3;C++){let ie=2.549+C*.632,z=3.503+C*.124;oe(m,o,[[ie-.298,3.38],[ie+.286,3.38],[ie+.286,z+.41],[ie-.298,z+.324]],-.354,.242),oe(g,C===1?t:n,[[ie-.272,3.415],[ie+.256,3.415],[ie+.256,z+.399],[ie-.272,z+.312]],-.12,.084),x(p,r,N*ie,-.088,3.428,.62,.161,.14),x(p,s,N*ie,-.031,3.748,.09,.133,.547),R(a,[N*ie,.122,3.239],[N*ie,.039,3.765],.037)}M(3,N*3.294,.112,3.058,.464,.115),_.box(r,N*3.233,.107,1.847,.478,.068,1.076,.032);for(let C=0;C<10;C++)x(p,s,N*3.233,.153,1.422+C*.094,.387,.019,.084,0,.51);let ne=N*4.371;U(m,s,[[1.774,.127,-.188,.141],[2.225,.154,-.343,.273],[3.991,.147,-.297,.257],[4.158,.104,-.209,.131]],ne),U(g,t,[[2.124,.142,-.065,.218],[2.67,.163,-.075,.289],[3.546,.151,-.053,.258]],ne),A(p,a,ne,0,[[.067,1.797],[.088,1.724],[.116,1.724],[.131,1.839]],18),m.drum(o,ne,0,1.813,.084,.085),p.drum(r,ne,0,3.803,.115,.35,!0),p.part(new dt(.104,.104,.529,16),r,ne,0,3.8);for(let C of[-1,1])_.part(new dt(.074,.074,.037,16),o,ne,C*.258,3.8),p.drum(o,ne+C*.153,0,3.803,.071,.052,!0);v.drum(N<0?16730925:5302981,ne,0,4.169,.06,.062);let me=1.02,ke=1.913;oe(m,s,[[0,.087],[.307,.543],[1.637,2.666],[1.672,3.926],[.037,3.811]],.469,.17,me,ke),oe(g,e,[[.321,.866],[1.525,2.8],[1.528,3.591],[.31,3.505]],.449,.206,me,ke),oe(_,c,[[1.212,2.329],[1.334,2.522],[1.334,3.562],[1.212,3.556]],.408,.278,me,ke),oe(p,r,[[.324,3.635],[1.51,3.71],[1.51,3.926],[.324,3.851]],.435,.249,me,ke);for(let C of[-1,1]){let ie=C>0?.229:-.047;M(0,N*(ke+.889*Math.cos(me)-ie*Math.sin(me)),.469+.889*Math.sin(me)+ie*Math.cos(me),2.958,.669,.406,N*me+(C<0?Math.PI:0),-N*C*u)}_.box(s,N*2.15,.501,1.911,.267,.267,2.178,.054);let X=N*1.35;U(m,o,[[-2.139,.185,-.341,.225],[-1.064,.6,-.614,.62],[.566,.889,-.82,.909],[3.435,.972,-.971,.975],[3.912,.931,-.929,.926]],X),U(g,t,[[-2.009,.231,-.202,.277],[-.929,.64,-.206,.706],[-.12,.816,-.241,.947],[.585,.875,-.191,1.036]],X),U(g,e,[[.632,.896,-.239,1.025],[.75,.91,-.259,1.059],[1.566,.942,-.267,1.063]],X),U(g,e,[[1.599,.951,-.305,1.067],[2.637,.968,-.309,1.062],[2.814,.959,-.309,1.056]],X),U(g,t,[[2.865,.964,-.34,1.057],[3.224,.971,-.34,1.051],[3.4,.938,-.34,.997]],X),_.box(s,X+N*.174,1.048,2.218,.66,.097,.714,.043),p.box(a,X+N*.174,1.099,2.218,.588,.041,.65,.022),m.box(o,X+N*.174,1.13,2.218,.524,.029,.565);for(let C=0;C<6;C++)x(p,r,X+N*.174,1.162,2.014+C*.081,.508,.016,.072,0,.49);for(let C of[-1,1]){let ie=X+C*.537;R(C===N?r:a,[ie,1.015,.788],[ie,1.018,3.456],.052);for(let z=0;z<3;z++)x(p,l,ie,1.035,.822+z*1.16,.129,.094,.069)}M(N<0?5:3,X,1.068,1.158,.658,.196),_.box(o,N*2.313,.338,2.228,.048,.329,.934,.018);for(let C=0;C<7;C++)x(p,r,N*2.346,.338,1.859+C*.123,.065,.282,.084,0,0,N*.44);_.box(s,N*2.281,.356,1.132,.074,.372,.581,.031),_.box(t,N*2.318,.356,1.132,.04,.329,.532,.018),M(4,N*2.342,.385,1.132,.415,.098,-N*u,N*u),x(p,r,N*2.344,.284,1.132,.027,.063,.151),_.box(s,N*2.314,.338,3.083,.067,.267,.369,.028),M(6,N*2.351,.338,3.083,.313,.094,-N*u,N*u),A(p,r,X,0,[[.935,3.382],[1.004,3.488],[1.007,3.555],[.956,3.631],[.947,3.815],[.918,3.996],[.875,4.049],[.711,4.049]]);for(let C=0;C<4;C++)p.part(new ci(.964,.026,6,48),C%2?l:a,X,0,3.618+C*.065);A(_,c,X,0,[[.968,3.856],[.968,3.917],[.964,3.921]]),A(p,s,X,0,[[.817,4.034],[.762,4.149],[.652,4.208],[.598,4.225]]),A(p,r,X,0,[[.597,4.071],[.606,4.246],[.751,4.622],[.876,4.918],[.869,4.978],[.843,5.002],[.781,5.002],[.758,4.974],[.764,4.906]]),A(p,3485999,X,0,[[.77,4.916],[.49,4.416],[.376,4.242],[.329,4.144],[.295,4.147]]),A(p,l,X,0,[[.334,4.14],[.374,4.176],[.352,4.209],[.319,4.2],[.317,4.16]]);for(let C=0;C<5;C++){let ie=4.477+C*.096;p.part(new ci(.489+(ie-4.416)*.56,.008,4,48),C===4?l:o,X,0,ie)}for(let C=0;C<28;C++){let ie=C/28*h,z=Math.cos(ie),se=Math.sin(ie);p.part(new ht(.046,.124,.699).rotateY(.372).rotateZ(ie),C%4===0?a:r,X+.764*z,.764*se,4.625),x(p,a,X+.85*z,.85*se,4.944,.074,.147,.079,ie),x(p,C%4===1?l:a,X+.859*z,.859*se,4.018,.116,.085,.169,ie),p.part(new ht(.012,.017,.552).rotateY(.511).rotateZ(ie),s,X+.624*z,.624*se,4.666),C%4===0&&(R(l,[X+.889*z,.889*se,4.045],[X+.692*z,.692*se,4.326],.024),x(p,a,X+.698*z,.698*se,4.343,.084,.093,.132,ie))}$.drum(16777215,X,0,4.118,.317,.085),p.drum(r,X,0,4.168,.177,.054),p.drum(s,X,0,4.203,.104,.035),p.part(new ci(.253,.012,6,40),l,X,0,4.166);let F=new Cs(be);F.position.set(X,0,5.08),F.scale.setScalar(5.3);let J=new li(6405375,2.8,2.5);J.position.set(X,0,5.48),i.add(F,J)}for(let N of[g,m,p,_,I,S,v,$]){let oe=N.assembly();if(N===m||N===g){let{position:ne,normal:me,uv:ke}=oe.geometry.attributes,X=N===m?.213:.194;for(let F=0;F<ne.count;F+=3){let J=Math.abs(me.getX(F)+me.getX(F+1)+me.getX(F+2)),C=Math.abs(me.getY(F)+me.getY(F+1)+me.getY(F+2)),ie=Math.abs(me.getZ(F)+me.getZ(F+1)+me.getZ(F+2));for(let z=F;z<F+3;z++)ke.setXY(z,(J>C&&J>ie?ne.getY(z):ne.getX(z))*X,(ie>J&&ie>C?ne.getY(z):ne.getZ(z))*X)}}(N===v||N===S)&&(oe.castShadow=!1),i.add(oe)}return i}var sr=jt.smoothstep,Cc=Math.PI/180;function iS(i,e){let o=new Yt({vertexColors:!0,metalness:.53,roughness:.38,map:rr,bumpMap:rr,bumpScale:.0015}),{part:a,assembly:l,box:c,drum:u}=Cn(o);for(let[m,p,_,I]of[[-4.88,.49,.36,9345182],[-4.74,.512,.04,2435374],[-4.78,.5,.035,16183771],[-5.01,.57,.12,16218672],[-5.065,.571,.02,9345182],[-5.1,.47,.09,2435374]])u(I,0,-.24,m,p,_);for(let m=0;m<24;m++){let p=m*Math.PI/12,_=Math.cos(p),I=Math.sin(p);u(2435374,.534*_,-.24+.534*I,-4.946,.018,.018),a(new dt(.013,.013,.012,6).rotateX(Math.PI/2),9345182,.534*_,-.24+.534*I,-4.934),a(new ht(.012,.036,.094).rotateZ(p),m%4?9345182:2435374,.511*_,-.24+.511*I,-4.872)}for(let m=0;m<6;m++)a(new ci(.489,.012,6,64),m%2?9345182:2435374,0,-.24,-4.74+m*.03);e.add(l()),c(2435374,0,0,-.22,.19,.153,.54,.018),c(9345182,0,0,-.065,.225,.196,.229,.017),c(16218672,0,0,.014,.235,.198,.064,.012),c(2435374,0,0,.061,.214,.188,.048,.009),c(16183771,0,-.122,.053,.138,.119,.054,.009),c(2435374,0,-.16,.031,.127,.039,.019);for(let m of[-1,1]){u(9345182,m*.075,0,-.31,.039,.62),u(2435374,m*.075,0,-.19,.049,.12),u(16183771,m*.075,0,-.178,.05,.024),u(2435374,m*.116,0,-.067,.073,.018,!0),u(9345182,m*.126,0,-.067,.052,.016,!0),u(16183771,m*.136,0,-.067,.024,.008,!0),a(new dt(.017,.017,.007,6).rotateZ(Math.PI/2),2435374,m*.142,0,-.067);for(let p=0;p<8;p++){let _=p*Math.PI/4;u(2435374,m*.135,.04*Math.sin(_),-.067+.04*Math.cos(_),.006,.006,!0)}for(let p of[-.066,.066])u(9345182,m*.079,p,.086,.013,.012),a(new dt(.007,.007,.002,6).rotateX(Math.PI/2),2435374,m*.079,p,.093);c(9345182,m*.078,-.119,.053,.015,.072,.062);for(let p=0;p<7;p++)u(p%2?2435374:9345182,m*.074,0,-.26-p*.018,.047,.012)}for(let m=0;m<5;m++)c(9345182,0,.097,-.155+m*.029,.135,.009,.012);for(let m=-2;m<=2;m++)a(new ht(.012,.036,.004).rotateZ(-.45),m===0?16218672:16183771,m*.031,-.052,.086);let h=l();for(let m of[-1,1]){let p=new wi([[.08,0,-.22],[.14,.135,-.19],[.146,.52,-.43],[.075,1,-1]].map(([_,I,S])=>new H(_*m,I,S)));a(new Zi(p,24,.013,8),m>0?11488035:2237995,0,0,0)}let f=l();c(2435374,0,0,0,.255,.128,.071,.015);for(let m of[-1,1])u(9345182,m*.078,0,.028,.029,.034),u(2435374,m*.078,0,.047,.015,.008),c(9345182,m*.113,0,.009,.021,.111,.066);let d=l(),b=new ht(.114,.042,.01),g=[];for(let m=0;m<6;m++){let p=new Et,_=h.clone(),I=f.clone(),S=d.clone(),v=new ft(b,new Dt({toneMapped:!1}));v.position.set(0,.026,.089),_.add(v),p.rotation.z=m*Math.PI/3,p.add(_,I,S),i.add(p),g.push({finger:_,lamp:v,cable:I,slide:S})}return m=>{for(let[p,{finger:_,lamp:I,cable:S,slide:v}]of g.entries()){let E=sr(m.grip*6-p,0,1);I.material.color.setHex(E===1?7602111:m.armed?16749100:5256235).multiplyScalar(E===1?2.45:1);let $=m.pressure===1?m.feet*.3048+.09:.365*m.pressure;_.position.set(0,oi(1.11,.456,E),oi(4.28,4.52,m.armed)+$),_.rotation.x=.15*(1-E),v.position.set(0,_.position.y,4.525),S.visible=m.pressure>.2,S.position.copy(_.position),S.scale.set(1,1.34-_.position.y,Math.max(.09,_.position.z-4.41))}}}function nS(i){let e=i.children.find(o=>o.isSprite).material,t=new dt(3.2,.95,10,20).rotateX(Math.PI/2).translate(0,0,5),n=new Ut({transparent:!0,blending:_i,depthWrite:!1,vertexShader:`
      varying vec3 entry,ray;
      void main(){
        entry=position;
        ray=position-(inverse(modelMatrix)*vec4(cameraPosition,1.)).xyz;
        gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
      }`,fragmentShader:`
      varying vec3 entry,ray;
      void main(){
        vec3 dir=normalize(ray);
        float cap=(dir.z>0.?10.-entry.z:entry.z)/max(.0001,abs(dir.z));
        float a=max(.00001,dot(dir.xy,dir.xy)),b=dot(dir.xy,entry.xy);
        float wall=(sqrt(max(0.,b*b+a*(10.24-dot(entry.xy,entry.xy))))-b)/a;
        float stride=min(wall,cap)/16.;
        vec3 light=vec3(0.);
        for(int i=0;i<16;i++){
          vec3 q=entry+dir*(float(i)+.5)*stride;
          float expansion=.63+.188*q.z;
          float r=dot(q.xy,q.xy)/(expansion*expansion);
          float density=exp(-3.1*r-.44*q.z);
          float core=exp(-q.z*.83-1.6*r);
          light+=density*(vec3(.18,.48,1.3)+core*vec3(3.7,3.8,3.75));
        }
        gl_FragColor=vec4(light*stride,1.);
      }`}),r=[];function s(o,a,l,c,u,h){let f=new ft(t,n);f.position.set(o,a,l),f.rotation.y=c,f.scale.set(u,u,h),i.add(f),r.push({jet:f,length:h})}for(let o of[-1,1])s(1.35*o,0,4.99,0,1,1.28),s(4.38*o,0,1.72,Math.PI,.17,.47),s(4.37*o,0,3.8,Math.PI/2,.15,.37);return(o,a,l)=>{let c=o.thrust>0,u=o.thrust<0,h=l?.27:c?1:.015;i.userData.setPower(h),e.opacity=h*.59;for(let[f,{jet:d,length:b}]of r.entries()){let g=f<3?-1:1,m=f%3;if(d.visible=m===0?!!c:m===1?u:!!o.jet,!!d.visible){if(m===2){let p=o.phase==="trim";p&&(d.visible=g===Math.sign(o.jet));let _=(o.phase==="gravity"?1:-g)*Math.sign(o.jet);d.rotation.set(p?0:_*Math.PI/2,p?g*Math.PI/2:0,0),d.position.x=g*(p?4.54:4.37),d.position.y=p?0:-.276*_}d.scale.z=b*(1+.051*Math.cos(71*a+g))}}for(let f of i.children)f.isSprite&&f.scale.setScalar(2.1+1.9*h),f.isPointLight&&(f.intensity=1.97*h)}}function rS(i){let e=new It,t=381,n=()=>(t=t*16807%2147483647)/2147483647,r=new Rt(1,1,7,5),s=r.attributes.position;for(let h=0;h<s.count;h++){let f=s.getX(h),d=s.getY(h);s.setXYZ(h,f+n()*.08,d+n()*.116,.11*n()+.21*Math.sin(d*5+f)*f)}r.computeVertexNormals();let o=new wi([[-.7,-.12,0],[-.38,.04,0],[.12,.024,.1],[.5,.18,0]].map(h=>new H(...h))),a=new Yt({map:rr,metalness:.42,roughness:.51}),l=new Yt({side:ti,metalness:.75,roughness:.29,flatShading:!0}),c=[new pi(r,l,72),new pi(new dt(.036,.054,1,8),a,27),new pi(new Zi(o,8,.021,5),a,16),new pi(new ht(1,.052,.57),a,39)],u=c.flatMap(h=>(h.frustumCulled=!1,h.instanceMatrix.setUsage(fo),i.add(h),Array.from({length:h.count},(f,d)=>{let b=.057+n()**3*1.6;h.setColorAt(d,new Qe([5593186,9672344,15790319,11974847,13732422][d%5]));let g=n()*7-5.3,m=n()*6-3.9,p=.6+n()*9;return{mesh:h,i:d,vx:g,vy:m,vz:p,size:b,spin:n()*2}})));return h=>{let f=h-Kt,d=f>=0&&f<65;for(let b of c)b.visible=d;if(d){for(let{mesh:b,i:g,vx:m,vy:p,vz:_,size:I,spin:S}of u)e.position.set(12.3+m*f,12.3+p*f,2+_*f),e.rotation.set(g+f*.63,g+S*f,-S*f*.43),e.scale.set(I,(.46+S*.42)*I,I),e.updateMatrix(),b.setMatrixAt(g,e.matrix);for(let b of c)b.instanceMatrix.needsUpdate=!0}}}function nd(i,e,t){let n=iS(e,t),r=nS(t),s=rS(i),o=new H,a=new H;return function(c,u=!1,h=!1){let f=c.time,d=sr(f,Kt+1,118),b=sr(f,147,180),g=(11-1.6*sr(f,0,40))*(1-d)+c.x*b*.56,m=8*(1-d)+c.y*b*.56,p=-c.stationAngle*Cc,_=u?0:p,I=u?-c.bank*Cc:-(c.roll+c.bank)*Cc;e.position.set(0,0,0),e.scale.setScalar(1),e.rotation.set(0,0,_),e.userData.breach(f-Kt,_%(2*Math.PI),u?0:c.target),t.scale.setScalar(.54);let S=f<195.8?0:(3-c.yaw)*sr(f,195.8,196.08);return t.rotation.set(-.04*(1-d),(S+.66*c.vector)*Cc,I,"YXZ"),c.locked&&(t.rotation.y=0),o.set(g,m,4.52+c.feet*.3048),a.set(0,.24,5.145).multiplyScalar(.54).applyQuaternion(t.quaternion),t.position.copy(o).add(a),f<Kt&&(t.position.x+=.1*Math.sin(f*.25),t.position.y+=.16*Math.sin(f*.17)),f>=Kt&&f<98&&(t.position.z+=sr(f,Kt,86)*(1-sr(f,86,98))*3.8),n(c),r(c,f,h),s(f),{wheelAngle:_,shipAngle:I}}}function cs(i,e){let t=document.createElement("canvas");t.width=i,t.height=e;let n=new ai(t);return n.colorSpace=wt,{map:n,ctx:t.getContext("2d")}}function _u(){let{map:i,ctx:e}=cs(256,256),t=127;function n(){return(t=t*16807%2147483647)/2147483647}let r=e.createImageData(256,256);for(let s=0;s<r.data.length;s+=4){let o=198+56*n();r.data[s]=r.data[s+1]=r.data[s+2]=o,r.data[s+3]=255}e.putImageData(r,0,0);for(let s=0;s<350;s++)e.fillStyle=s%3?"#ffffff9a":"#38383877",e.fillRect(n()*256,n()*256,n()**4*23+1,.7);return i.wrapS=i.wrapT=gi,i}function sS(){let{map:i,ctx:e}=cs(1024,320);i.generateMipmaps=!1,i.minFilter=Xt;let t="#aee5ed",n="#ffbd73",r="#eff6e7",s="#8eafbe",o="#355463";function a(I,S,v,E,$=r,x="left"){e.fillStyle=$,e.font="bold "+E+"px monospace",e.textAlign=x,e.fillText(I,S,v)}function l(I,S,v,E,$){e.fillStyle=$,e.fillRect(I,S,v,E)}function c(I,S,v,E,$){l(I,S,v,12,"#233c42"),l(I,S,v*jt.clamp(E,0,1),12,$);for(let x=1;x<16;x++)l(I+x*v/16,S,2,12,"#071419")}function u(I,S,v=2,E=0,$=Math.PI*2){e.beginPath(),e.arc(0,0,I,E,$),e.lineWidth=v,e.strokeStyle=S,e.stroke()}function h(I,S,v,E,$){for(let x=0;x<=I;x++){let M=x%$?6:15;e.save(),e.rotate(S+x*v/I),l(E-M,-1,M,2,M===6?o:s),e.restore()}}function f(I,S){let v=Math.PI*.73,E=Math.PI*1.54;e.save(),e.translate(138,138),h(35,v,E,105,5),u(83,o,3,v,v+E);let $=jt.clamp(I.rpm/70,0,1)*E;u(83,t,4,v,v+$);for(let[x,M]of[[v+I.target*E/70,n],[v+$,r]])e.save(),e.rotate(x),l(76,-4,36,8,M),e.restore();a(S,0,10,52,r,"center"),a("RPM",0,42,22,s,"center"),a("ROLL",0,90,22,t,"center"),e.restore(),l(257,16,2,224,o),a("PILOT",278,39,22,s),a(I.pilot,482,39,25,t,"right"),l(278,54,208,2,o),a("TARGET",278,87,23,s),a(I.target.toFixed(1),278,136,51,n),a("YAW",278,175,23,s),a((I.yaw>0?"+":"")+I.yaw.toFixed(1)+"\xB0",278,221,43)}function d(I,S){let v=I.locked?"LOCKED":I.label.toUpperCase();a(v,537,39,23,I.locked?"#b5efb9":t),l(537,54,210,2,o),a("RANGE",537,87,23,s),a("FT",744,87,22,s,"right"),a(S,537,149,62);for(let[x,M,A,R]of[[0,"PWR",I.power,t],[1,"TEMP",I.heat,I.heat>75?"#ff785f":n]]){let P=188+37*x;a(M,537,P,22,s),c(612,P-13,130,A/100,R)}e.save(),e.translate(886,128),h(48,0,2*Math.PI,105,4),u(85,o),u(44,o),l(-84,-1,168,2,o),l(-1,-84,2,168,o);let E=jt.clamp(I.x,-9,9)*7,$=jt.clamp(I.y,-9,9)*7;e.translate(-E,$),e.rotate((I.offset||0)*Math.PI/180);for(let x=0;x<6;x++){let M=I.locked||I.grip*6>=x+1;u(63,M?"#bcffc9":s,M?8:4,-.23,.23),e.rotate(Math.PI/3)}e.strokeStyle=I.locked?r:n,e.lineWidth=4,e.strokeRect(-12,-12,24,24),l(-3,-3,6,6,r),e.restore()}let b=e.createLinearGradient(0,0,0,256);b.addColorStop(0,"#8bb2c824"),b.addColorStop(.4,"#19334400"),b.addColorStop(1,"#00000022");let g=-1/0,m,p;function _(I,S){if(m===S&&I.pilot===p&&I.time>=g&&I.time-g<1/24)return;m=S,p=I.pilot,g=I.time,l(0,0,1024,256,"#07141c");let v=I.rpm.toFixed(1),E=Math.max(0,I.feet).toFixed(I.feet<100?1:0);S?(e.save(),e.scale(1,.55),a("SPIN   RPM",30,109,66,s),a(v,22,313,154,t),a("RANGE   FT",540,109,66,s),a(E,536,313,154),e.restore(),c(30,214,445,I.rpm/70,t),c(540,214,445,I.heat/100,I.heat>75?"#ff785f":n)):(f(I,v),d(I,E)),l(0,0,1024,256,b);for(let R=0;R<256;R+=4)l(0,R,1024,1,"#00000034");l(0,256,1024,64,"#111517");let $=["LATCH",I.grip>0,I.locked?"#baf3b0":n],x=["ALARM",I.alarm>.65||I.flash>.05,"#ff6d43"],M=["TEMP",I.heat>75,n],A=S?[M,x,$]:[["BUS",!0,"#b4d6c3"],["RCS",I.rpm>2||I.power>0,t],M,x,["PROX",I.feet<=20&&!I.locked,n],$];e.save(),e.scale(6/A.length,1);for(let R=0;R<A.length;R++){let[P,U,Q]=A[R],V=(R+.5)*1024/6;l(V-79,263,158,50,U?Q+"46":"#212428"),a(P,V,301,37,U?Q:"#73746e","center")}e.restore(),i.needsUpdate=!0}return{map:i,paint:_}}function rd(){let i=new hn,e=new Vt(60,1,.05,4),t=new Et;i.add(t);let n=sS(),r=_u(),s=new Ut({transparent:!0,blending:_i,depthWrite:!1,uniforms:{screenMap:{value:n.map},dust:{value:r},direction:{value:new H},head:{value:new Se}},vertexShader:`
      varying vec2 v;
      void main(){
        v=uv;
        gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
      }`,fragmentShader:`
      varying vec2 v;
      uniform sampler2D screenMap,dust;
      uniform vec3 direction;
      uniform vec2 head;
      void main(){
        vec2 p=v-vec2(.5,.32)+head;
        float side=abs(p.x);
        vec2 q=vec2(.5+sign(p.x)*(side-.083)*1.47,.84-(p.y-.18*side)*3.71);
        float fade=smoothstep(.12,.22,side)*(1.-smoothstep(.366,.435,side))*
          smoothstep(.22,.39,q.y)*(1.-smoothstep(.89,1.,q.y));
        vec3 ghost=vec3(0.);
        if(fade>0.){
          vec2 off=vec2(.0028,.006);
          ghost=.25*(texture2D(screenMap,q-off).rgb+texture2D(screenMap,q+off).rgb+
            texture2D(screenMap,q+vec2(-off.x,off.y)).rgb+texture2D(screenMap,q+vec2(off.x,-off.y)).rgb);
        }
        float edge=smoothstep(.14,.41,side);
        float shine=max(0.,dot(normalize(vec3((v-.5)*vec2(2.4,1.9),-.75)),direction));
        float flecks=1.-smoothstep(.17,.57,texture2D(dust,v*vec2(3.2,2.1)).r);
        vec3 scatter=vec3(.86,.91,1.)*(.018+flecks*.17)*(.28*edge+shine*shine);
        gl_FragColor=vec4(scatter+sqrt(ghost)*fade*.096,1.);
      }`}),o=new ft(new Rt(4,2.5),s);o.position.z=-.42,t.add(o);let a=new dn({vertexColors:!0,map:r,bumpMap:r,bumpScale:44e-5,specular:5986129,specularMap:r,shininess:24}),l=new dn({vertexColors:!0,map:r,bumpMap:r,bumpScale:16e-5,specular:12241098,shininess:62}),c=new dn({vertexColors:!0,map:r,specular:2303527,shininess:13}),u=new Dt({vertexColors:!0,toneMapped:!1}),h=new Dt({toneMapped:!1}),f=new dn({color:593169,emissiveMap:n.map,emissive:16777215,specular:1316377,shininess:24,toneMapped:!1}),{map:d,ctx:b}=cs(2048,1024);d.anisotropy=4;let g=new dn({map:d,emissiveMap:d,emissive:8615528,alphaTest:.32}),m=0,p=new Map,_=new It,I=new It,S=1316891,v=4672333,E=6974825,$=10988198,x=14340535,M=16755794,A=10212573;function R(F,J,C,ie=0,z=0,se=0){I.position.set(F,J,C),I.rotation.set(ie,z,se),I.updateMatrix()}function P(F,J,C,ie,z,se,L=0,q=0){let O=F.index?F.toNonIndexed():F;if(se.vertexColors){let Z=O.attributes.position,K=O.attributes.normal,ce=new Qe(z),he=new Pt(new Float32Array(Z.count*3),3);for(let Me=0;Me<Z.count;Me++){let Xe=Math.max(Math.abs(K.getX(Me)),Math.abs(K.getY(Me)),Math.abs(K.getZ(Me))),fe=se===a?.21*(1-Xe):0;he.setXYZ(Me,ce.r+fe,ce.g+fe,ce.b+fe);let ge=Z.getZ(Me);O.attributes.uv.setXY(Me,Z.getX(Me)*3+ge+J,Z.getY(Me)*3+ge+C)}O.setAttribute("color",he)}_.position.set(J,C,ie),_.rotation.set(L,0,q),_.updateMatrix(),O.applyMatrix4(_.matrix),O.applyMatrix4(I.matrix),p.has(se)||p.set(se,[]),p.get(se).push(O)}function U(F,J,C,ie,z,se,L,q=0,O=a){let Z=q?new as(ie,z,se,1,q):new ht(ie,z,se);P(Z,F,J,C,L,O)}function Q(F,J,C,ie,z,se,L="#e7e2c9",q=0){let O=Math.floor(m/8),Z=m++%8;b.save(),b.translate(256*Z+128,64*O+32),b.fillStyle=L,b.textAlign="center",b.font="bold 52px monospace",b.scale(238/b.measureText(F).width,1),b.fillText(F,0,18),b.restore();let K=new Rt(z,se),ce=K.attributes.uv;for(let he=0;he<ce.count;he++)ce.setXY(he,(ce.getX(he)+Z)/8,(ce.getY(he)+15-O)/16);P(K,J,C,ie,x,g,0,q)}function V(F,J,C,ie,z,se,L=12){P(new dt(ie,ie,z,L),F,J,C,se,l,Math.PI/2)}function D(F,J,C){V(F,J,C,.014,.003,S),V(F,J,C+.003,.01,.005,$,8),P(new ht(.012,.0025,.001),F,J,C+.006,S,c,0,13*(F+J))}function j(F,J,C,ie,z,se){U(F,J,C,ie+.009,z+.01,.009,S,0,c),U(F,J,C+.005,ie,z,.003,se,0,se?u:h)}function ae(F,J,C){let ie=new wi(F.map(z=>new H(...z)));P(new Zi(ie,22,J,7),0,0,0,C,c)}R(0,0,0),U(0,-.93,-.15,4.7,.98,.22,S,.04,c),U(0,-.47,-.085,4.4,.095,.15,v,.026),U(0,-.77,0,1.22,.72,.16,v,.035),U(0,-.772,.076,1.135,.638,.035,S,.027,c),U(0,-.42,.02,1.16,.065,.185,v,.015),U(0,-.459,.103,1.1,.017,.013,E),U(0,-.423,.11,.491,.032,.011,S,.006,c);for(let F=-13;F<=13;F++)U(.017*F,-.422,.116,.005,.025,.004,v);for(let F of[-1,1]){for(let J of[.265,.529])D(F*J,-.42,.114);for(let J=0;J<5;J++){let C=-.517-J*.095;U(F*.538,C,.107,.041,.08,.019,S,.006,c),U(F*.538,C,.12,.028,.064,.021,v,.005),j(F*.538,C+.018,.132,.013,.008,J===0?M:J===4?0:A)}}U(0,1.155,-.02,4.7,.444,.17,v,.03),U(0,.944,-.014,3.7,.048,.075,S,.01,c),U(0,.982,.078,3.55,.037,.025,E,.008),U(0,.923,.011,1.77,.066,.081,$,.012),U(0,.924,.056,1.708,.044,.017,S,.006,c);for(let F=-6;F<=6;F++)D(F*.133,.924,.066);U(0,.897,.054,.805,.104,.09,v,.014),U(0,.897,.096,.771,.079,.014,S,.006,c);let be=new Rt(.69,.055),N=be.attributes.uv;for(let F=0;F<N.count;F++)N.setY(F,N.getY(F)*.2);P(be,0,.897,.105,x,f);for(let F of[-1,1])D(F*.369,.897,.104);for(let F of[-1,1]){R(F*1.182,.23,-.025,-.05,0,F*.314),U(0,0,-.068,.235,1.82,.122,S,.018,c),U(0,0,0,.175,1.78,.11,E,.016),U(0,0,.051,.157,1.78,.042,v,.014),U(-F*.076,0,.067,.009,1.78,.014,$,0,l),U(0,0,.074,.081,1.74,.01,S,0,c);for(let z of[-1,1])P(new dt(.013,.013,1.78,10),z*.022,0,.086,z>0?S:E,c),ae([[z*.04,.79,.055],[z*.036,.62,.107],[z*.013,.42,.122],[z*.014,.08,.104],[z*.042,-.13,.098],[z*.022,-.36,.097]],.007,z>0?9993302:4807784);for(let z of[-.64,-.25,.17,.59]){U(0,z,.102,.142,.048,.028,E,.008),U(0,z,.116,.073,.035,.015,$,.005,l);for(let se of[-.052,.052])D(se,z,.117)}U(0,.367,.12,.101,.224,.036,S,.013,c),U(0,.367,.14,.08,.208,.008,E,.004),Q(F<0?"CANOPY  HEAT":"AUX  CIRCUIT",0,.368,.146,.166,.031,"#e5e3d6",-F*Math.PI/2),U(0,-.45,.107,.164,.196,.064,S,.014,c),U(0,-.45,.139,.149,.182,.014,v,.006),j(0,-.399,.148,.115,.032,0),Q(F<0?"ALARM":"FAULT",0,-.399,.156,.095,.032),j(0,-.446,.149,.114,.009,M);for(let z=-2;z<=2;z++)P(new ht(.012,.036,.004),z*.024,-.503,.15,14126398,a,0,-.52);R(F*1.647,.21,.03,.075,0,F*.145),U(F*.414,0,-.061,.692,2.52,.146,S,.02,c),U(F*.16,0,.026,.1,2.52,.048,v,.015),U(0,0,0,.185,1.83,.21,S,.025,c),U(-F*.08,0,.09,.056,1.83,.08,E,.013),U(-F*.081,-.823,.031,.276,.14,.12,v,.018),U(-F*.142,-.823,.097,.097,.08,.019,S,.008,c),D(-F*.007,-.818,.113),ae([[0,.81,.04],[-F*.03,.42,.154],[0,-.07,.164],[-F*.01,-.42,.154],[-F*.12,-.57,.156],[-F*.16,-.81,.056]],.023,v),R(F*.92,-.637,.008,-.15,-F*.22),U(0,-.106,-.063,.838,.71,.13,v,.026),U(0,.231,-.015,.817,.065,.144,S,.015,c),U(0,.226,.059,.79,.026,.011,E,.004),U(0,.226,.066,.379,.043,.005,S),Q(F<0?"ATTITUDE CONTROL":"DOCKING RADAR",0,.226,.07,.316,.036);for(let z of[-.21,.21])D(z,.226,.066);U(0,0,.01,.766,.411,.059,E,.021),U(0,0,.034,.749,.386,.034,S,.017,c),U(0,0,.045,.663,.34,.028,v,.014),U(0,0,.059,.636,.314,.008,S,0,c);let J=new Rt(.605,.286,16,8),C=J.attributes.uv;for(let z=0;z<C.count;z++){let se=C.getX(z),L=C.getY(z);J.attributes.position.setZ(z,.004*Math.sin(Math.PI*se)*Math.sin(Math.PI*L)),C.setXY(z,(se+(F>0?1:0))/2,.2+L*.8)}J.computeVertexNormals(),P(J,0,0,.064,x,f);for(let z of[-.346,.346]){for(let se of[-.166,.166])D(z,se,.052);for(let se=-2;se<=2;se++)U(z,se*.052,.056,.031,.035,.02,se===2?x:E,.005),U(z,se*.052,.067,.016,.004,.002,S)}U(0,-.264,.017,.766,.116,.041,S,.014,c),U(0,-.348,.016,.745,.026,.014,S,.004,c);for(let z=-16;z<=16;z++)U(.022*z,-.348,.025,.004,.022,.005,v);let ie=F<0?["GYR","RCS","NAV","ATT","TRIM","ROLL","AUTO"]:["AUX","PA","RF","LOCK","ARM","TEST","PWR"];for(let z=-3;z<=3;z++){let se=z*.083,L=z===-2&&F>0?9316635:z===3&&F<0?10843181:z%3?v:E;U(se,-.264,.045,.079,.087,.027,S,.007,c),U(se,-.264,.059,.069,.076,.029,L,.007),U(se,-.245,.074,.035,.006,.003,S),Q(ie[z+3],se,-.275,.076,.049,.023)}for(let z of[-1,1]){let se=z*.332;V(se,-.26,.043,.04,.022,$),V(se,-.26,.067,.032,.038,S,16);let L=.6+1.6*z;P(new ht(.005,.022,.003),se-.015*Math.sin(L),-.26+.015*Math.cos(L),.087,x,a,0,L)}R(F*1.415,-.69,.035,-.15,-F*.265),U(0,0,0,.205,.57,.1,v,.019);for(let z=0;z<4;z++){let se=.188-z*.129;U(.009,se,.054,.156,.113,.013,S,.006,c),V(-.015,se,.071,.04,.022,$,6),V(-.015,se,.082,.03,.021,S),P(new dt(.012,.008,.075,10),-.015,se,.116,$,l,1.08+z%2*.9),P(new dt(.016,.016,.031,10),-.015,se+(z%2?-.022:.026),.158,z===2?10496797:x,a,1.08+z%2*.9),j(.056,se,.065,.018,.062,z===1?0:z===2?M:A)}}for(let[F,J]of p){let C=new ft(Lc(J),F);C.castShadow=F===a||F===l||F===c,C.receiveShadow=F.isMeshPhongMaterial,t.add(C)}let oe=new Pi(16770748,3);oe.castShadow=!0,oe.shadow.mapSize.set(1024,1024),oe.shadow.normalBias=.0014,oe.shadow.bias=-1e-4;let ne=oe.shadow.camera;Object.assign(ne,{near:.08,far:7,top:1.75,bottom:-1.75,left:-1.7,right:1.7}),ne.updateProjectionMatrix();let me=new li(16725520,0,3.1);me.position.set(-.54,.21,.75);let ke=new li(11387611,.36,2.4);ke.position.set(.13,-.41,.63);let X=new pn(13361407,9008993,.89);return i.add(oe,me,ke,X),function(J,C){let{clientWidth:ie,clientHeight:z}=J.domElement;if(!ie||!z)return;let se=ie/z;e.aspect!==se&&(e.aspect=se,e.updateProjectionMatrix(),ne.right=Math.max(1.7,se*1.12),ne.left=-ne.right,ne.updateProjectionMatrix()),t.scale.x=se/1.6;let L=C.time,q=C.steady?0:.001+C.shake*.012,O=(C.look?.x||0)*Math.min(1,se/1.6),Z=C.look?.y||0;e.position.set(Math.sin(L*21)*q-O*.09,Math.sin(L*29)*q+Z*.06,Math.sqrt(3)+Math.sin(L*2)*4*q),e.rotation.set(Z*.08,O*.14,Math.sin(L*17)*q*.65);let K=C.daylight??1;s.uniforms.direction.value.set(C.sunX,C.sunY,C.sunZ).multiplyScalar(K),s.uniforms.head.value.set(O*.09,Z*.1),oe.position.set(C.sunX??Math.cos(C.roll),C.sunY??Math.sin(C.roll),C.sunZ??.67).normalize().multiplyScalar(3.55),oe.intensity=4*K+C.flash*4.8,X.intensity=.44+.48*K;let ce=C.alarm*(C.steady?.68:.64+.36*Math.sin(L*6));h.color.setRGB(.075+ce,.007+ce*.052,.004),me.intensity=ce*1.68,n.paint(C,se<1),J.clearDepth(),J.render(i,e)}}function sd(){let i=9421,e=()=>(i=i*16807%2147483647)/2147483647;function t(c,u,h,f,d,b){let g=document.createElement("canvas");g.width=c,g.height=u;let m=g.getContext("2d");m.fillStyle="#cecac0",m.fillRect(0,0,c,u),h(m),m.fillStyle="#17151229";for(let _=0;_<c*u*.06;_++)m.fillRect(c*e(),u*e(),1,e()**3*6+.5);let p=new ai(g);return p.colorSpace=wt,p.anisotropy=4,new Yt({map:p,bumpMap:p,bumpScale:b,metalness:f,roughness:d})}let n=t(512,512,c=>{for(let u=0;u<512;u+=128)for(let h=0;h<512;h+=128){let f=227+e()*22,d=c.createRadialGradient(u+56,h+61,24,u+61,h+67,88);d.addColorStop(0,"rgb("+[f,f,f]+")"),d.addColorStop(.76,"#dad9d5"),d.addColorStop(1,"#afa89c"),c.fillStyle=d,c.fillRect(u+1,h+1,126,126),c.strokeStyle="#756f643d",c.beginPath(),c.moveTo(u,h),c.lineTo(u+128,h+128),c.moveTo(u,h+128),c.lineTo(u+128,h),c.stroke(),c.fillStyle="#72706b",c.fillRect(u,h,4,4)}for(let u=0;u<2200;u++){let h=e()*512,f=e()*512;c.strokeStyle=u%2?"#ffffff51":"#42373313",c.beginPath(),c.moveTo(h,f),c.lineTo(h+e()*23-10,f+e()*25),c.stroke()}},.16,.77,.007),r=t(512,512,c=>{for(let u=0;u<512;u+=64)for(let h=0;h<512;h+=32){let f=e()*18+28;c.fillStyle="rgb("+[f,f+7,f+18]+")",c.fillRect(u+1,h+1,63,31),c.fillStyle="#8893a1",c.fillRect(u+31,h,1,32)}},.68,.29,.001),s=t(256,256,c=>{c.fillStyle="#ac9567",c.fillRect(0,0,256,256);for(let u=0;u<2600;u++){let h=e()*300-22,f=e()*300-22;c.fillStyle=u%2?"#35281952":"#fff4d254",c.beginPath(),c.moveTo(h,f),c.lineTo(h+e()*24,f-6),c.lineTo(h+e()*33-20,f+e()*33),c.fill()}},.74,.36,.011),o=t(1024,512,c=>{c.fillStyle="#605e59",c.fillRect(0,0,1024,512);for(let u=0;u<1024;u+=256)for(let h=0;h<512;h+=256){c.fillStyle=e()<.4?"#d8d8d5":"#e9e9e7",c.fillRect(u+2,h+2,252,252),c.fillStyle="#292e31";for(let f of[12,240])for(let d of[12,240])c.fillRect(u+f,h+d,5,5);c.fillStyle="#44484b";for(let f=0;f<4;f++)c.fillRect(u+38,h+24+f*6,e()*63+15,3);if(c.fillStyle="#88734b",c.fillRect(u+207,h+26,26,13),(u+h)%768===0){c.fillStyle="#323739",c.fillRect(u+45,h+121,158,92),c.fillStyle="#797b7c";for(let f=0;f<8;f++)c.fillRect(u+53,h+126+11*f,142,6)}}c.strokeStyle="#7f8383",c.lineWidth=4,c.strokeRect(309,96,152,113),c.fillStyle="#485256";for(let u=0;u<5;u++)c.fillRect(329,128+9*u,121,4)},.23,.57,.003),a=t(1024,320,c=>{for(let u=0;u<5;u++){c.fillStyle=["#a3a29d","#d5d4ce","#e2e0d9","#d5d4d1","#8b8b85"][u],c.fillRect(u*205+2,1,201,316),c.fillStyle="#313234";for(let h of[18,183])for(let f of[15,295])c.fillRect(u*205+h,f,6,6)}c.fillStyle="#313333",c.fillRect(289,56,442,168),c.fillStyle="#eff0ed",c.font="bold 114px monospace",c.textAlign="center",c.fillText("P 06",510,170),c.fillStyle="#40403d",c.font="bold 27px monospace",c.fillText("TRANSFER \xB7  BASE",512,276);for(let u of[231,746,852])for(let h=0;h<6;h++)c.fillRect(u,64+h*19,43,9);c.fillStyle="#a94925",c.fillRect(88,0,45,320),c.fillRect(907,0,45,320)},.24,.5,.002),l=t(1024,1024,c=>{c.translate(512,512),c.fillStyle="#3c434b",c.fillRect(-512,-512,1024,1024),c.textAlign="center";for(let u=0;u<6;u++){c.fillStyle="#c7c7bd",c.font="bold 26px monospace",c.fillText("0"+(u+1),0,-403),c.font="bold 14px monospace",c.fillText(u%2?"LOAD LIMIT":"BERTH  A",0,-442),c.fillStyle="#dca257";for(let h of[-85,85])c.fillRect(h-9,-421,18,14);for(let h=0;h<30;h++)c.fillStyle=h%5?"#b8bab6":"#f6efe0",c.fillRect(-1,-490,h%5?2:4,h%5?8:18),c.rotate(Math.PI/90)}},.42,.51,.002);return{blanket:n,array:r,foil:s,plate:o,manifest:a,port:l}}function od(){let i=new Et,e=new Map,t=new It,n=new Et,r=new Et,s=new Et,o=new Et,a=new Et,l=new Et,c=new Ns;c.addLevel(l,0),c.addLevel(new Et,37,.1),i.add(n,r,s,c),s.add(a),a.position.set(17.4*Math.SQRT1_2,17.4*Math.SQRT1_2,2),a.rotation.z=-Math.PI/4,a.add(o);let u=9343895,h=14802901,f=16184816,d=6054502,b=2764338,g=1119517,m=13268278,p=12369596,_=10914657,I=[-1,1],S=Math.PI,v=new ht,E=new dt(1,1,1,12).rotateX(S/2),$=new dt(1,1,1,64).rotateX(S/2),x=new ci(1,.018,6,72),M=new dt(.5412,.5412,1,8,1,!1,S/8).rotateZ(S/2).toNonIndexed();M.computeVertexNormals();let{blanket:A,array:R,foil:P,plate:U,manifest:Q,port:V}=sd(),D=new Yt({metalness:.43,roughness:.48,map:rr,bumpMap:rr,bumpScale:.006}),j=new Yt({metalness:.61,roughness:.14,envMapIntensity:2.5}),ae=new Dt({toneMapped:!1}),be=new H(0,0,1),N=new H,oe=new rt,ne=i;function me(L){oe.makeRotationZ(L)}function ke(L,q,O){t.updateMatrix();let Z=t.matrix.clone().premultiply(oe);typeof L=="string"&&(O=ae);let K=ne.id+"-"+q.id+"-"+O.id;e.has(K)||e.set(K,{owner:ne,geo:q,mat:O,items:[]}),e.get(K).items.push([Z,L==="red"?16736839:L==="window"?12770527:L==="warm"?16439980:L])}function X(L,q,O,Z,K,ce,he,Me=v,Xe=0,fe=D,ge=0,w=0){t.position.set(q,O,Z),t.rotation.set(ge,w,Xe),t.scale.set(K,ce,he),ke(L,Me,fe)}function F(L,q,O,Z,K,ce,he,Me,Xe=v){N.set(K-q,ce-O,he-Z),t.position.set((q+K)/2,(O+ce)/2,(Z+he)/2),t.scale.set(Me,Me,N.length()),t.quaternion.setFromUnitVectors(be,N.normalize()),ke(L,Xe,D)}for(let L=0;L<12;L++){let q=L*S/6-S/4,O=L%3,Z=[h,f,p,h][L%4];me(q),ne=L===0?n:i,X(b,0,17.4,0,6.34,3.8,3.7,M);for(let K=0;K<4;K++){let ce=(K-1.5)*1.51;X(K===0&&O===1?d:Z,ce,17.4,0,1.437,3.94,3.8,M,0,A);for(let he of I){let Me=17.4+he*1.392;X(K===1&&he===1?u:h,ce,Me,1.36,1.39,1.29,.125,v,0,D,-he*S/4),X(u,ce,Me,-1.34,1.42,1.26,.162,v,0,D,he*S/4),X(K%2?u:d,ce,17.4+he*1.967,0,1.33,.143,1.18)}}for(let K of I){let ce=2.93*K;X(d,3.09*K,17.4,0,.105,4.07,3.94,M),X(O?u:_,2.77*K,17.4,0,.118,4.04,3.93,M),X(u,ce,17.4,0,.17,3.99,3.89,M),X(b,K*2.15,17.4,1.897,.91,1.42,.155);for(let he=-2;he<=2;he++)X(u,K*2.15,17.4+he*.233,1.995,.795,.057,.118);X(g,0,17.4+.74*K,1.91,5.92,.1,.132),X(h,0,17.4+.753*K,1.974,5.87,.054,.084),X(u,0,17.4+.72*K,-1.957,5.98,.067,.111),X(u,K*2.24,17.4,-1.96,.795,1.31,.184,v,0,A),X(p,0,15.389,K*.54,6.26,.108,.11);for(let he=0;he<3;he++)X(d,K*(.56+.937*he),15.37,0,.092,.183,1.47)}if(X(O===2?b:h,0,17.4,-1.943,3.41,1.318,.165,v,0,O===2?R:U),!L)X(u,0,17.4,1.87,1.343,1.343,.285,$),X(g,0,17.4,2.027,1.138,1.138,.12,$);else if(O===2)X(f,0,17.4,1.914,3.328,1.32,.154,v,0,R),X(p,0,17.4,2.012,.05,1.31,.082);else{X(h,0,17.4,1.902,3.402,1.39,.141,v,0,U),X(d,0,17.62,1.994,3.21,.519,.096),X(g,0,17.62,2.042,3.09,.425,.039);for(let K=0;K<6;K++){let ce=(K-2.5)*.49;X(u,ce,17.62,2.073,.364,.352,.064),X(g,ce,17.62,2.103,.303,.286,.041),X((L+2*K)%5===0?"warm":(K+L)%7===0?"window":2704476,ce,17.62,2.125,.248,.22,.022,v,0,j)}X(h,0,17.898,2.077,3.51,.062,.385)}if(O===1){X(u,0,19.92,0,.29,1.35,.31);for(let K of I){X(b,K*1.41,20.402,0,2.55,1.63,.127),X(16448255,K*1.41,20.402,.069,2.46,1.55,.045,v,0,R),X(u,K*1.41,20.395,-.103,2.46,.11,.092);for(let ce=0;ce<4;ce++)X(p,K*(.16+.831*ce),20.403,.03,.044,1.619,.187)}}else X(O?h:u,1.44,19.57,0,1.927,.348,1.28,v,0,U),F(u,-1.57,19.27,0,-1.57,20.71,.12,.066),F(b,-1.57,20.51,.107,-1.57,21.32,.165,.034),X("red",-1.57,21.32,.165,.071,.091,.068),X(p,-1.57,19.46,0,.407,.46,.54);me(q+S/12),ne=i,X(b,0,17.57,0,4.5,2.12,2.12,M),X(h,0,17.57,0,2.57,2.238,2.238,M,0,A),X(f,0,17.57,0,1.45,2.389,2.389,M,0,P);for(let K of I){X(u,K*.896,17.57,0,.161,2.487,2.49,M),X(b,K*1.135,17.57,0,.121,2.406,2.404,M),X(p,K*1.293,17.57,0,.14,2.408,2.32,M);for(let ce of[-1.127,1.127]){X(u,0,17.57+K*1.095,ce,4.21,.088,.086);for(let he=-2;he<=2;he++)X(d,he*.708,17.57+1.062*K,ce*.651,.075,.87,.084,v,.81*(he%2?1:-1))}}X(b,0,17.57,1.26,1.727,1.17,.23),X(h,0,17.57,1.377,1.52,1.048,.163,v,0,U)}for(let L=0;L<6;L++){me((L*2+1)*S/6-S/4),X(d,0,9,-.382,12.58,1.205,1.245,M,S/2);for(let q=0;q<5;q++){let O=4.34+q*2.319;X(q===3?f:p,0,O,-.379,2.088,1.3,1.309,M,S/2,q===3?P:A),X(u,0,O+1.092,-.379,.146,1.41,1.43,M,S/2)}for(let q of I){X(p,.324*q,9,.337,.096,12.09,.106),X(q>0?_:u,.709*q,9,-.35,.122,12.985,.121);for(let O of[-1.104,.559])F(h,q*1.468,3,O,q*.874,14.7,O,.134);for(let O=0;O<=10;O++){let Z=3.455+O*1.077,K=1.44-O*.05466;if(X(u,q*K,Z,-.268,.091,.11,1.794),O<10){let ce=O%2?.523:-1.07;F(O%3?u:h,q*K,Z,ce,q*(K-.055),Z+1.077,-.547-ce,.081),F(O%3?p:d,q*K,Z,.569,0,Z+.569,.569,.071)}}}for(let q=0;q<11;q++){let O=3.455+q*1.077;X(d,0,O,.565,2.97-q*.109,.108,.13),X(u,0,O,-1.104,2.97-q*.109,.092,.081),q%3===0&&X(L%2&&q===6?m:h,0,O,.679,.836,.669,.211,v,0,U)}X(u,0,14.649,-.236,2.302,2.134,2.355,M,S/2),X(p,0,14.564,-.233,1.704,2.397,2.536,M,S/2,A),X(b,0,14.56,1.082,1.58,1.242,.349);for(let q=-2;q<=2;q++)X(p,0,14.57+.229*q,1.258,1.398,.119,.122);for(let q of I)F(u,.976*q,12.57,-.387,2.29*q,15.77,-.386,.205),X(u,q*2.29,15.77,-.386,.305,.305,1.327,E)}me(0);for(let[L,q,O,Z]of[[-.17,3.519,2.62,d],[-1.28,3.667,.509,b],[-1.55,3.435,.13,p],[-1.764,2.847,.374,u],[-2.116,2.438,.565,g],[-2.391,2.293,.155,h],[-2.48,1.942,.208,d],[-2.594,1.291,.145,b],[-2.655,1.003,.094,u],[.964,3.684,.293,b],[1.281,3.306,.321,h],[1.805,3.108,.955,u],[1.94,3.143,.136,g],[2.335,3.44,.162,b],[2.515,2.932,.32,p],[2.735,2.636,.383,b],[3.047,2.487,.348,d],[3.192,2.417,.156,h],[3.565,2.127,.635,b],[3.821,2.17,.102,u],[4.022,1.969,.383,d],[4.15,1.926,.2,h],[4.227,1.838,.109,g],[4.287,1.686,.163,u],[4.341,1.576,.113,g],[4.395,1.197,.048,p],[4.42,1.018,.08,g]])X(Z,0,0,L,q,q,O,$);X(f,0,0,4.397,1.551,1.551,.027,$,0,V);for(let[L,q,O]of[[3.83,1.115,u],[2.917,2.67,d],[2.073,3.98,p],[1.54,4.39,p],[1.236,4.407,b],[1.014,4.45,u],[.414,4.49,p]])X(O,0,0,q,L,L,L,x);for(let L=0;L<24;L++){me(S*L/12),X(b,0,3.11,1.91,.735,.649,1.443),X(L%4===0?u:h,0,3.18,1.919,.621,.867,1.315,v,0,A),X(g,0,3.191,2.612,.49,.628,.06);for(let q=-2;q<=2;q++)X(u,0,3.191+q*.111,2.647,.403,.043,.066);X(u,0,2.416,3.578,.491,.638,1.037),X(g,0,2.394,4.086,.378,.543,.098),X(L%8===0?_:d,0,2.346,4.14,.282,.374,.105),X(u,0,2.35,4.221,.093,.093,.084,E);for(let q of I)X(p,q*.236,2.411,3.8,.051,.741,.531);X(u,0,3.543,-.107,.546,.194,1.928),L%2===0?(X(g,0,1.791,4.297,.312,.146,.069),X(L%6?"window":"warm",0,1.791,4.338,.209,.063,.029),X(b,0,2.179,-1.996,.555,.861,.922),X(u,0,2.17,-2.337,.218,.218,.45,E),X(g,0,2.17,-2.525,.167,.167,.095,E),X(h,0,3.376,-.092,.745,.978,1.814,v,0,U)):(X(_,0,1.788,4.31,.169,.085,.05),X(d,0,2.17,-2.211,.245,.245,.674,E),X(u,0,2.17,-2.529,.219,.219,.079,E))}for(let L=0;L<6;L++)me(L*S/3),X(u,0,2.382,4.203,.292,.827,.091),X(L===0?m:h,0,2.382,4.257,.251,.763,.033),X(L===0?"warm":"window",0,2.378,4.277,.081,.575,.012);me(0);for(let[L,q,O]of[[.98,4.461,u],[.926,4.467,b],[.747,4.473,u],[.695,4.479,3488838],[.514,4.486,b],[.342,4.492,h],[.286,4.498,2567474],[.252,4.504,u],[.194,4.509,b],[.157,4.513,5068382]])X(O,0,0,q,L,L,.014,$);for(let L=0;L<36;L++)if(me(L*S/18),X(b,0,.958,4.48,.018,.018,.021,E),X(L%6===0?m:h,0,.838,4.48,.027,L%6===0?.12:.044,.012),L%3===0&&(X(b,0,.623,4.491,.018,.123,.018),X(u,0,.363,4.501,.021,.021,.013,E),X(L%6?"window":m,0,1.11,4.435,.135,.04,.05)),L%6===0){X(b,0,.78,4.48,.284,.898,.027);for(let q of I)X(u,q*.112,.768,4.501,.025,.805,.025),X(h,q*.112,.523,4.519,.025,.134,.019),X(m,q*.086,1.216,4.509,.032,.066,.028);for(let q=0;q<9;q++)X(u,0,.61+.058*q,4.498,.159,.02,.014)}ne=l;for(let L=0;L<48;L++)me((L+.5)*S/24),X(b,0,1.598,4.365,.029,.029,.025,E),X(p,0,1.598,4.381,.02,.02,.016,E),L%2&&(X(g,0,2.035,3.985,.128,.196,.39),X(_,0,2.035,4.198,.05,.05,.043,E),X(g,0,1.104,4.418,.043,.043,.038,E),X(u,0,1.104,4.437,.027,.027,.017,E));for(let L=0;L<6;L++){me((L+.5)*S/3),X(u,0,.647,4.477,.178,.475,.038),X(g,0,.644,4.494,.154,.353,.013);for(let q of I)X(p,q*.039,.644,4.5,.025,.296,.009),X(u,0,.646+q*.155,4.505,.139,.028,.007);X(_,0,.893,4.491,.128,.059,.022),X(h,0,.893,4.502,.047,.03,.004)}ne=r;for(let L of I){me(-S/4+L*S/12);let q=L*2.236;X(g,q,17.57,0,.124,2.208,2.208,M);for(let O=0;O<21;O++){let Z=O*S*2/21,K=17.57+Math.cos(Z),ce=Math.sin(Z),he=.21+.88*(.5+.5*Math.sin(12.1*O+L))**2;if(X(O%3===0?d:g,q+L*he*.45,K,ce,he,.187,.412,v,L*Math.sin(O)*.82,O%5===0?P:D,Z,.355*Math.sin(O*.73)),O%2){let Me=q+L*(.68+Math.sin(O)*.57);F(O%3===0?_:u,q,K,ce,Me,K+.377*Math.cos(O),ce+.29,.055),F(g,Me,K+.377*Math.cos(O),ce+.29,Me+.271*L,K+.502*Math.cos(O),ce+.703,.049)}}}ne=o,me(0);let J=new dt(.447,.5412,1,8,1,!1,S/8).rotateX(S/2).toNonIndexed();J.computeVertexNormals();let C=new Zn([[.404,0],[.44,.037],[.448,.095],[.407,.113],[.409,.281],[.44,.305],[.44,.354],[.372,.358],[.355,.327],[.314,.172],[.242,.031],[.198,.001]].map(([L,q])=>new Se(L,q)),32).rotateX(S/2),ie=new Rt;for(let[L,q,O,Z]of[[.081,1.16,.119,d],[.186,1.1,.084,u],[.421,.918,.49,b],[.624,1.076,.125,p],[.728,1.152,.107,g],[.009,1.033,.048,g],[-.019,.823,.029,u],[-.038,.675,.055,b],[-.067,.492,.05,g]])X(Z,0,0,L,q,q,O,$);for(let L=0;L<12;L++)me(L*S/6),X(b,0,1.097,.017,.041,.041,.048,E),X(L%3?u:_,0,.933,-.007,.102,.107,.094),L%2===0&&X(d,0,.629,-.068,.134,.293,.051),X(L%3?d:_,0,.949,.414,.194,.164,.438),X(g,0,1.114,.119,.047,.047,.066,E),X(L%2?u:h,0,.918,.708,.211,.342,.115);me(0),X(b,0,0,1.87,2.244,1.949,2.596,M,0,D,0,S/2),X(f,0,0,1.703,1.793,2.116,2.748,M,0,A,0,S/2),X(u,0,0,2.607,.121,2.18,2.78,M,0,D,0,S/2),X(f,0,0,3.029,2.769,2.09,.815,J,0,A),X(b,0,0,3.454,.089,1.755,2.311,M,0,D,0,S/2),X(h,0,0,3.527,2.328,1.812,.142,J),X(f,0,-.289,3.602,1.626,.531,.076),X(f,0,-.289,3.643,1.621,.524,1,ie,0,Q),X(d,0,.772,2.741,1.757,.629,1.56,M),X(g,0,.335,3.634,.049,.649,.07),X(u,0,.338,3.672,.025,.603,.019),X(u,0,.974,2.276,1.748,.306,1.131,v,0,U);for(let L of I){X(g,L*.491,.314,3.604,.93,.599,.095,v,-L*.102),X(4348265,L*.49,.312,3.655,.785,.435,.014,v,-L*.102,j),X(u,L*.51,.58,3.666,.854,.036,.118,v,-L*.102),X(d,L*.659,.302,3.67,.034,.466,.033,v,-L*.102),X(u,L*.486,.079,3.668,.863,.025,.028,v,-L*.102);for(let q=0;q<5;q++)X(p,L*(.161+.154*q),.552-.0154*q,3.729,.009,.009,.007,E);X(b,L*.806,.813,2.645,.119,.458,.986,v,0,A),X(p,L*.802,.962,2.444,.091,.201,.481);for(let q=0;q<4;q++)X(g,L*.711,1.122,1.993+.161*q,.039,.023,.078);X(g,L*.912,-.064,3.637,.168,.204,.065),X("window",L*.912,-.064,3.672,.122,.043,.012),X(u,L*.765,-.281,3.647,.051,.502,.029),X(u,L*.997,-.275,3.567,.234,.246,.059,v,-L*.115),X(b,L*.94,-.266,3.597,.093,.092,.026),X(g,L*1.353,-.251,1.94,1.025,.929,1.753,M),X(h,L*1.544,-.214,2.101,1.684,1.026,1.016,M,0,U,0,S/2),X(u,L*1.577,-.208,2.946,.497,.497,.102,$),X(g,L*1.577,-.208,3.003,.46,.46,.024,$),X(d,L*1.577,-.208,3.015,1,1,1,C),X(u,L*1.577,-.208,3.369,.399,.399,.452,x);for(let q=0;q<15;q++){let O=q*S*2/15;X(q%3?u:b,L*1.577-.411*Math.sin(O),-.208+.411*Math.cos(O),3.22,.059,.053,.189,v,O)}for(let q=0;q<4;q++)X(u,L*1.58,.307,1.675+.318*q,.393,.101,.205),X(b,L*1.58,.363,1.675+.318*q,.288,.025,.121);X(b,L*1.978,-.215,2.177,.207,.274,.678);for(let q=0;q<3;q++)X(d,L*2.087,-.215,1.962+.207*q,.089,.089,.125,E,0,D,0,S/2),X(g,L*2.15,-.215,1.962+.207*q,.063,.063,.009,E,0,D,0,S/2);X(g,L*1.894,-.533,2.257,.489,.16,1.044),X(p,L*1.947,-.546,2.325,.461,.059,.798),X(b,L*.925,.987,1.602,.246,.29,1.151),X(u,L*.925,1.101,1.591,.174,.064,1.061);for(let q=0;q<3;q++)X(g,L*.928,1.137,1.315+q*.21,.119,.017,.106);X(d,L*.432,-1.036,1.963,.171,.16,2.033),X(h,L*.434,-1.083,1.967,.115,.116,1.883),X(_,L*1.32,-.878,2.187,.141,.129,.748)}X(g,0,-.902,2.711,1.373,.149,1.226,v,0,R,.168),X(u,0,1.072,2.797,.916,.102,.434);for(let L=-3;L<=3;L++)X(b,L*.11,1.126,2.793,.068,.015,.309);for(let{owner:L,geo:q,mat:O,items:Z}of e.values()){let K=new pi(q,O,Z.length),ce=new Qe;Z.forEach(([he,Me],Xe)=>{K.setMatrixAt(Xe,he),K.setColorAt(Xe,ce.setHex(Me))}),K.castShadow=K.receiveShadow=O!==ae,L.add(K)}let z=aS(a,v,D),se=oS(i);return i.userData.breach=(L,q=0,O=0)=>{if(se(L,O),n.visible=L<.045,r.visible=!n.visible,s.visible=L<15,!s.visible)return;let Z=Math.max(0,L);s.rotation.z=Z>0?-q:0,o.position.set(Z*3.8,Z*3.1,Z*5.2),o.rotation.set(-1.6*Z,.86*Z,.44*Z),z(L)},i.userData.breach(-1),i}function oS(i){let e=new Ut({transparent:!0,blending:_i,depthWrite:!1,side:ti,uniforms:{time:{value:0},rate:{value:0},heat:{value:0}},vertexShader:`
     uniform float time,rate,heat;
     varying vec2 coord;
     varying float power;
     void main(){
       float id=float(gl_InstanceID);
       float phase=fract(sin(id*91.5)*798.99);
       float noise=fract(sin(id*2.35)*414.32);
       float elapsed=fract(time*(2.45+noise)+phase);
       float trail=elapsed*(.108+.046*noise);
       bool flare=id<32.;
       float age=flare?trail*.38:trail*(.67+uv.y*.33);
       float a=(mod(id,2.)<.5?.598:.995)+rate*age;
       vec2 n=vec2(cos(a),sin(a));
       vec2 v=(16.+phase*2.9)*(n+rate*age*vec2(n.y,-n.x));
       vec3 p=vec3(v,noise*3.1-1.42+age*(20.+18.*phase));
       vec4 mv=modelViewMatrix*vec4(p,1.);
       mv.x+=position.x*(flare?3.5:.028+.038*phase);
       if(flare)mv.y+=position.y*3.5;
       coord=uv*2.-1.;
       power=heat*(1.-elapsed)*(flare?.19:2.7);
       gl_Position=projectionMatrix*mv;
     }`,fragmentShader:`
     varying vec2 coord;
     varying float power;
     void main(){
       float f=max(0.,1.-dot(coord,coord));
       gl_FragColor=vec4(1.,.29+.21*f,.065,f*f*power);
     }`}),t=new pi(new Rt,e,256);return t.frustumCulled=!1,i.add(t),(n,r)=>{if(t.visible=n>72.28&&n<234.22,!t.visible)return;let s=e.uniforms;s.time.value=n,s.heat.value=jt.smoothstep(n,72.28,114)*(1-jt.smoothstep(n,210,234.22)),s.rate.value=r*Math.PI/30}}function aS(i,e,t){let n=new pi(e,t,92),r=new It,s=127,o=()=>(s=s*16807%2147483647)/2147483647,a=Array.from({length:n.count},(h,f)=>{n.setColorAt(f,new Qe([9606809,3488066,14144456,12279342][f%4]));let d=f<9?1.65:o()*.65+.05;return{x:o()*6-3,y:o()*2-1,z:o()*3-3,dx:o()*17-8,dy:o()*13-5,dz:o()*13-3,spin:2+o()*5,w:d,h:.04+o()*.12,d:d*(.1+o()*.58)}});n.instanceMatrix.setUsage(fo),n.frustumCulled=!1,i.add(n);let l=new Ut({transparent:!0,blending:_i,depthWrite:!1,uniforms:{age:{value:0}},vertexShader:`
     uniform float age;
     varying vec2 coord;
     varying vec3 energy;
     void main(){
       float launch=instanceMatrix[0].x;
       float life=instanceMatrix[1].y;
       float t=clamp(age-launch,0.,life);
       float size=instanceMatrix[2].z;
       vec3 offset=instanceMatrix[3].xyz*t;
       float fade=step(launch,age)*pow(1.-t/life,2.);
       float hot=exp(-age*3.8);
       vec3 tint=mix(vec3(.58,.8,1.),vec3(1.,.51,.19),hot);
       coord=uv*2.-1.;
       energy=tint*fade;
       if(size>1.){
         size*=.37+3.7*t;
         energy*=.32;
       }else{
         energy*=2.6;
       }
       if(launch<0.){
         offset.z=.95;
         size=11.+age*15.;
         energy=vec3(1.,.78,.53)*fade*5.;
       }
       vec4 mv=modelViewMatrix*vec4(offset,1.);
       mv.xy+=position.xy*size*step(.002,fade)*length(modelMatrix[0].xyz);
       gl_Position=projectionMatrix*mv;
     }`,fragmentShader:`
     varying vec2 coord;
     varying vec3 energy;
     void main(){
       float r=max(0.,1.-dot(coord,coord));
       gl_FragColor=vec4(energy,r*r*r);
     }`}),c=new pi(new Rt,l,220),u=new rt;for(let h=0;h<c.count;h++){let f=h<67,d=h<37?o()*.25:o()*2.2,b=f?7:19;u.makeScale(d,1.35+o()*2.7,f?1.1+o():.026+o()*.072),u.setPosition((o()-.5)*b,(o()-.22)*b,o()*b),h===0&&u.makeScale(-.01,.58,1),c.setMatrixAt(h,u)}return c.frustumCulled=!1,i.add(c),h=>{n.visible=h>=0,c.visible=h>=0&&h<6.3,!(h<0)&&(l.uniforms.age.value=h,a.forEach((f,d)=>{r.position.set(f.x+f.dx*h,f.y+f.dy*h,f.z+f.dz*h),r.rotation.set(f.spin*h,d+h*f.dx,d*.3+h*f.dy),r.scale.set(f.w,f.h,f.d),r.updateMatrix(),n.setMatrixAt(d,r.matrix)}),n.instanceMatrix.needsUpdate=!0)}}var ad="./clouds-CYAIGKNX.webp";var cd="./starmap_4k-7S243V4N.jpg";function uS(){let t=Math.PI/256,n=new Uint8Array(1536*257*4);for(let s=0;s<1536;s++){let o=3*Math.sqrt(3)*12*((s+.5)/1536)**2,a=0,l=-Math.sin(t)/o;for(let c=0;c<=2*256;c++){let u=Math.round(65535*Math.min(1,4*a)),h=(s+1536*(c<=256?c:c-256))*4;c<=256&&(n[h]=u>>8,n[h+1]=u&255);let f=c===256?s*4:h;if(c>=256&&(n[f+2]=u>>8,n[f+3]=u&255),a>.4)continue;let d=2*a-l+t*t*a*(3*a-1);if(d<=0)break;l=a,a=d}}let r=new $n(n,1536,257);return r.minFilter=r.magFilter=Xt,r.needsUpdate=!0,r}function fS(){let i=723,e=new Uint8Array(256*256);for(let n=0;n<e.length;n++)i=i*16807%2147483647,e[n]=i&255;let t=new $n(e,256,256,ts);return t.wrapS=t.wrapT=gi,t.magFilter=Xt,t.minFilter=Ii,t.generateMipmaps=!0,t.needsUpdate=!0,t}function ld(i,e,t){let n=document.createElement("canvas");n.width=512,n.height=256;let r=n.getContext("2d"),s=r.createLinearGradient(0,0,0,256);for(let[f,d]of[[0,"#060a12"],[.51,"#101925"],[.56,"#acdcff"],[.57,"#ffffff"],[.59,"#5da2ef"],[1,"#213d65"]])s.addColorStop(f,d);r.fillStyle=s,r.fillRect(0,0,512,256);let o=r.createRadialGradient(320,138,0,320,138,60);o.addColorStop(0,"#fff0cc"),o.addColorStop(.24,"#ffb16c77"),o.addColorStop(1,"#fc8c5000"),r.fillStyle=o,r.fillRect(0,0,512,256),i.environment=new ai(n),i.environment.colorSpace=wt,i.environment.mapping=Zr,i.environmentIntensity=.75;let a=new eo,l=a.load(ad),c=a.load(cd);l.wrapS=l.wrapT=c.wrapS=gi,l.anisotropy=t?1:4;let u=new Ut({defines:t?{SOFTWARE:1}:{},depthWrite:!1,uniforms:{clouds:{value:l},mapStars:{value:c},aspect:{value:1},sun:{value:e},time:{value:0},descent:{value:0},abyss:{value:0},zoom:{value:1},offset:{value:new Se},rays:{value:uS()},dust:{value:fS()},look:{value:new Se}},vertexShader:`varying vec2 v;
   varying vec3 worldRay;
   void main(){
     v=uv;
     vec2 ray=(position.xy+projectionMatrix[2].xy)/vec2(projectionMatrix[0][0],projectionMatrix[1][1]);
     worldRay=vec3(ray,-1.)*mat3(viewMatrix);
     gl_Position=vec4(position.xy,1.,1.);
   }`,fragmentShader:`varying vec2 v;
   varying vec3 worldRay;
   uniform sampler2D clouds,rays,dust,mapStars;
   uniform vec3 sun;
   uniform float aspect,time,descent,abyss,zoom;
   uniform vec2 offset,look;
   float grain(vec2 p){return texture2D(dust,p).r;}
   vec3 stars(vec3 d){
     vec2 skyUV=vec2(atan(d.x,-d.z)*.159155+.66,asin(clamp(d.y,-1.,1.))*.31831+.5);
     vec3 field=texture2D(mapStars,skyUV).rgb;
     float peak=max(field.r,max(field.g,field.b));
     vec3 dustGlow=mix(field,vec3(peak),.42);
     return vec3(.0003,.00059,.0012)+dustGlow*dustGlow*(.185+peak*peak*.76);
   }
   // Blend in a second weather front before the polar stretch of the source map.
   float cloudAt(vec2 uv){
     float polar=smoothstep(.285,.415,abs(fract(uv.y)-.5));
     return mix(texture2D(clouds,uv).r,texture2D(clouds,uv+vec2(.37,.5)).r,polar);
   }
   float strata(vec2 uv){
     #ifdef SOFTWARE
     return cloudAt(uv);
     #else
     vec2 fine=vec2(.24,-.58)+uv*5.81;
     return cloudAt(uv)*.52+cloudAt(fine)*.28+cloudAt(fine*5.13)*.14+cloudAt(fine*21.51)*.06;
     #endif
   }
   // The camera is one unit from the planet's center. Intersect the two cloud
   // shells separately so the low deck recedes faster than the high cirrus.
   vec3 orbit(vec3 d){
     vec3 axis=normalize(vec3(.227,-.97,-.091));
     float horizon=mix(.26,.129,descent);
     float view=dot(axis,d);
     float height=horizon-view;
     float daylight=dot(d,sun);
     float solar=length(d-sun);
     float limbLight=smoothstep(-.55,.59,daylight);
     float incidence=sqrt(max(0.,view*view-horizon*horizon));
     vec3 color=stars(d);
     float edge=max(.0005,fwidth(height));
     if(height<edge){
       vec3 n=normalize(d*(view-incidence)-axis);
       vec3 hi=d*(view-sqrt(incidence*incidence+.0022))-axis;
       float mu=dot(n,sun);
       float key=smoothstep(-.065,.42,mu);
       vec2 flow=vec2(.00049,-.00015)*time;
       vec2 coord=vec2(.326,.41)+n.xz*vec2(.69,1.3)+flow;
       vec2 upper=vec2(.18,.22)+hi.xz*vec2(1.11,2.1)+flow*.86;
       vec2 lightUV=(sun-mu*n).xz*vec2(.69,1.3);
       float layer=strata(coord);
       float cirrus=strata(upper);
       float ridge=layer-strata(coord+lightUV*.000181);
       float shadow=layer-cloudAt(coord+lightUV*.00137);
       float shade=cloudAt(coord+lightUV*.0057);
       float relief=clamp(.58+ridge*3.1+shadow*.49-.2*shade,.06,1.52);
       float cover=smoothstep(.07,.87,layer);
       float sunTint=smoothstep(.01,.37,mu);
       vec3 tint=mix(vec3(1.,.6,.32),vec3(.96,.979,1.),sunTint);
       vec3 ice=vec3(.027,.064,.107)*(.12+key*(.56+.9*layer));
       vec3 cloud=vec3(.028,.057,.091)+tint*relief*key;
       float cloudLight=clamp(.58+2.*(cirrus-strata(upper+lightUV*.00024)),.12,1.45);
       vec3 surface=mix(ice,cloud,cover);
       surface=mix(surface,vec3(.048,.078,.115)+tint*key*cloudLight,.62*cirrus*cirrus);
       float fog=1.-exp(-.024/(incidence+.004));
       float dusk=descent*(.25+limbLight*.75);
       vec3 air=mix(vec3(.077,.235,.54),vec3(.87,.36,.15),dusk)*(.25+key);
       surface=mix(surface,air,fog)*(.28+.72*smoothstep(-.07,.15,mu));
       color=mix(color,surface,1.-smoothstep(-edge,edge,height));
     }
     // The low warm band thins into a higher blue layer at grazing angles.
     float h=abs(height);
     vec3 skyBlue=vec3(.052,.227,.58);
     vec3 horizonLight=mix(vec3(.38,.7,1.),vec3(1.,.39,.12),descent);
     float radiance=.26+1.25*limbLight*limbLight;
     color+=skyBlue*exp(-h*69.)*radiance*(1.-.6*descent);
     color+=horizonLight*exp(-h*224.)*radiance;
     color+=vec3(.89,.88,1.)*exp(-h*760.)*radiance;
     color+=descent*vec3(.46,.129,.026)*exp(-h*26.)*radiance;
     if(height>0.)color+=vec3(1.,.86,.68)*(9.*exp(-solar*136.)+.0038/(solar*solar+.0003));
     return color;
   }
   // Differential rotation in polar coordinates keeps the dust anchored to the disc.
   float emission(float u,float angle,float impact){
     float radius=1./max(u,.0001);
     float band=log(radius/6.);
     float speed=u*sqrt(u);
     float shift=sqrt(max(0.,1.-3.*u))/max(.35,1.-impact*speed);
     float light=smoothstep(.0,.108,band)*exp(-2.08*abs(band))*pow(shift,1.52);
     float elapsed=time-330.;
     float phase=angle+elapsed*speed*.218;
     vec2 orbit=vec2(cos(phase*6.283),sin(phase*6.283));
     vec2 gas=vec2(phase,band);
     float drift=grain(orbit*.021+band*vec2(.043,.085));
     gas.y+=.055*(drift-.5)+.013*(grain(orbit*.097+band*.18)-.5);
     float clouds=grain(orbit*.061+gas.y*vec2(.13,.21));
     float layers=.48*grain(gas*vec2(1.,.54))+.52*grain(gas*vec2(2.,1.43)+vec2(.002*elapsed,0.));
     float streak=grain(gas*vec2(2.,4.7));
     return light*(.21+2.9*layers*layers)*(.6+.84*streak)*(.55+.95*clouds);
   }
   vec3 singularity(vec2 p){
     const float pi=3.14159265;
     float scale=min(.145,aspect*.225)*zoom;
     vec2 q=mat2(.997,-.077,.077,.997)*(p-offset)/scale;
     float r=max(length(q),.00001);
     vec2 dir=q/r;
     float tilt=.053+.026*sin((time-330.)*.066);
     float psi=.5*pi+atan(dir.y,tilt);
     vec4 raysUV=texture2D(rays,vec2(sqrt(r/12.),(psi/pi*256.+.5)/257.));
     vec2 unpack=vec2(256.,1.)/1028.;
     float u1=dot(raysUV.rg,unpack);
     float u2=dot(raysUV.ba,unpack);
     float theta=atan(-dir.x*sin(psi),-cos(psi))/(2.*pi)+.5;
     float doppler=5.19*q.x;
     float light=emission(u1,theta,doppler)+.75*emission(u2,theta+.5,doppler);
     float edge=abs(r-1.);
     float gap=abs(q.y+tilt*(1.+q.x*q.x*.048));
     float flare=exp(-gap*13.)/(1.+.095*q.x*q.x);
     light+=.27*exp(-edge*min(91.,.8/max(.001,fwidth(r))))+.021*exp(-edge*11.)+.2*flare;
     float hot=smoothstep(-1.6,1.65,q.x);
     vec3 c=vec3(1.)-exp(-mix(vec3(4.93,2.38,.98),vec3(4.58,2.81,1.61),hot)*light);
     c+=vec3(.31,.185,.092)*exp(-edge*5.2)*smoothstep(.75,1.5,r)+vec3(.46,.29,.16)*flare;
     c+=vec3(.12,.078,.035)*exp(-gap*4.)/(.75+q.x*q.x*.079);
     vec2 bent=p-dir*scale*(2.15/max(r,1.)+.12/(edge+.06));
     vec3 background=stars(normalize(vec3(bent,-.68)))*smoothstep(1.25,1.5,r);
     return c*c*1.26+background*clamp(1.-c,0.,1.);
   }
   void main(){
     vec2 p=(v-.5)*vec2(aspect,1.)+look;
     vec3 col=vec3(0.);
     if(abyss<1.)col=orbit(normalize(worldRay));
     if(abyss>0.)col=mix(col,singularity(p),abyss);
     gl_FragColor=vec4(col,1.);
     #ifdef SOFTWARE
     #include <tonemapping_fragment>
     #include <colorspace_fragment>
     #endif
   }`}),h=new ft(new Rt(2,2),u);return h.frustumCulled=!1,h.renderOrder=10,i.add(h),u.uniforms}var hS=`
  varying vec2 uv0;
  void main(){ uv0=uv; gl_Position=vec4(position.xy,0.,1.); }
`,dS=`
  varying vec2 uv0;
  uniform sampler2D frame;
  uniform vec2 size;
  void main(){
    vec2 px=1./size;
    vec3 c=.25*(texture2D(frame,uv0+px).rgb+texture2D(frame,uv0-px).rgb+
      texture2D(frame,uv0+vec2(px.x,-px.y)).rgb+texture2D(frame,uv0+vec2(-px.x,px.y)).rgb);
    float bright=max(c.r,max(c.g,c.b));
    gl_FragColor=vec4(min(c,vec3(15.))*smoothstep(.46,2.05,bright),1.);
  }`,pS=`
  varying vec2 uv0;
  uniform sampler2D frame,depth,glare;
  uniform vec2 size;
  uniform mat4 worldFromClip,clipFromWorld;
  uniform vec3 rotation;
  uniform float focus,iris,time,glass,exposure;
  float noise(vec2 p){return fract(52.982*fract(dot(vec2(.06711056,.00583715),p)));}
  vec4 positionAt(vec2 uv,float z){
    vec4 p=worldFromClip*vec4(uv*2.-1.,z*2.-1.,1.);
    return vec4(p.xyz,1.)/p.w;
  }
  float occlusion(vec4 p,vec3 n,float angle){
    vec2 dir=vec2(cos(angle),sin(angle));
    float pixel=p.w/size.y,occ=0.;
    float radius=clamp(size.y*.036,12.,58.);
    for(int i=1;i<=10;i++){
      dir=mat2(-.73737,.67549,-.67549,-.73737)*dir;
      float f=float(i)*.1;
      vec2 uv=uv0+dir*(1.55+radius*f*f)/size;
      vec3 delta=positionAt(uv,textureLod(depth,uv,0.).r).xyz-p.xyz;
      float r=max(length(delta),pixel);
      float cosine=(dot(delta,n)-pixel*.42)/r;
      occ+=max(cosine-.125,0.)*(1.-smoothstep(.1,1.,r/(pixel*radius*1.95)));
    }
    return clamp(1.-occ*.136,.44,1.);
  }
  // Project tangential velocity at the visible surface. Sky, hull and wheel move independently.
  vec2 streak(vec4 p,bool space){
    if(space){
      vec2 fromAxis=(uv0-.5)*size;
      return vec2(-fromAxis.y,fromAxis.x)*rotation.z/size;
    }
    float spin=p.z>4.88?rotation.y:rotation.x;
    vec4 shift=clipFromWorld*vec4(-p.y,p.x,0.,0.);
    return spin*.5*(shift.xy-(uv0*2.-1.)*shift.w)/p.w;
  }
  vec3 sampleFilm(vec2 velocity,float defocus,float angle){
    float path=length(velocity*size);
    vec3 c=texture2D(frame,uv0).rgb;
    if(path<.75&&defocus<.67)return c;
    velocity*=min(1.,27./max(path,.01));
    vec2 disk=vec2(cos(angle),sin(angle))*defocus/size;
    for(int i=1;i<=12;i++){
      float f=(float(i)-.5)/12.;
      disk=mat2(-.73737,.67549,-.67549,-.73737)*disk;
      c+=textureLod(frame,uv0+(f-.5)*velocity+disk*sqrt(f),0.).rgb;
    }
    return c/13.;
  }
  vec3 printCurve(vec3 c){
    c=max(c*exposure,vec3(0.));
    float y=dot(c,vec3(.2126,.7152,.0722));
    c=mix(c,vec3(y),.086+.22*smoothstep(1.6,6.,y));
    c=c*(2.51*c+.03)/(c*(2.43*c+.59)+.14);
    return mix(12.92*c,1.055*pow(c,vec3(1./2.4))-.055,step(.0031308,c));
  }
  void main(){
    float z=texture2D(depth,uv0).r;
    bool space=z>=.999999;
    vec4 p=positionAt(uv0,z);
    vec3 a=cross(dFdx(p.xyz),dFdy(p.xyz));
    vec3 n=a*inversesqrt(max(1.e-19,dot(a,a)));
    float angle=6.283*noise(gl_FragCoord.xy);
    float ao=space?1.:occlusion(p,n,angle);
    float coc=iris*min(1.35,abs(1.-focus/p.w))*size.y;
    vec3 radiance=sampleFilm(streak(p,space),coc,angle)*ao;
    vec3 haze=textureLod(glare,uv0,1.25).rgb*.25+textureLod(glare,uv0,2.85).rgb*.36+
      textureLod(glare,uv0,4.2).rgb*.24+textureLod(glare,uv0,5.75).rgb*.15;
    vec2 lens=uv0*2.-1.;
    radiance+=haze*(.112+.086*glass);
    radiance*=1.-.132*dot(lens,lens);
    vec3 c=printCurve(radiance);
    float grain=noise(gl_FragCoord.xy+floor(time*24.)*vec2(.81,.37))-.5;
    c=vec3(.008,.011,.016)+c*vec3(.986,.982,.978)+grain*.014;
    gl_FragColor=vec4(c,1.);
  }`;function ud(i){let e=i.getContext(),t=i.extensions.has("EXT_color_buffer_float"),n=t?Ei:ii,r=e.getInternalformatParameter(e.RENDERBUFFER,t?e.RGBA16F:e.RGBA8,e.SAMPLES),s=new ei(1,1,{type:n,depthTexture:new Hi(1,1),samples:r.find(b=>b<=(devicePixelRatio>1.3?2:4))||0}),o=new ei(1,1,{type:n,depthBuffer:!1,minFilter:Ii,generateMipmaps:!0}),a=new Se,l=new Wn,c={size:{value:a},frame:{value:s.texture},depth:{value:s.depthTexture},glare:{value:o.texture},time:{value:0},glass:{value:0},exposure:{value:1},worldFromClip:{value:new rt},clipFromWorld:{value:new rt},rotation:{value:new H},focus:{value:0},iris:{value:0}},u=b=>new Ut({vertexShader:hS,fragmentShader:b,uniforms:c,depthTest:!1,depthWrite:!1,toneMapped:!1}),h=u(dS),f=u(pS),d=new ft(new Rt(2,2),h);return d.frustumCulled=!1,{begin(){i.getDrawingBufferSize(a),s.setSize(a.x,a.y),o.setSize(Math.ceil(a.x/4),Math.ceil(a.y/4)),i.setRenderTarget(s)},expose(b,g,m,p){let _=m==="cabin",I=m==="menu",v=_||m==="couple"||m==="pin"||m==="chase"||m==="wing"?g.rpm:0;c.rotation.value.set(g.target-v,g.rpm-v,-v).multiplyScalar(p||I?0:-Math.PI/3330),c.worldFromClip.value.multiplyMatrices(b.matrixWorld,b.projectionMatrixInverse),c.clipFromWorld.value.multiplyMatrices(b.projectionMatrix,b.matrixWorldInverse),c.glass.value=+_,c.time.value=p?0:g.time,c.focus.value=b.focus,c.iris.value=m==="pin"||m==="release"||m==="override"?.0065:m==="seal"||m==="engines"?.0023:0,c.exposure.value=I?.94:_?.84:.88,i.setRenderTarget(o),d.material=h,i.render(d,l),i.setRenderTarget(null),d.material=f,i.render(d,l)}}}var or=jt.smoothstep,bn=Math.PI,Ct=8817030,mt=2106151,xi=4409421,ar=14342092,Nc=14896158;function fd(){let i=new hn,e=_u(),t=new Yt({vertexColors:!0,metalness:.4,roughness:.43,map:e,bumpMap:e,bumpScale:.001}),{assembly:n,box:r,part:s,drum:o}=Cn(t);function a(x,M,A,R){s(new ci(x,A,12,80),R,0,0,M)}function l(x,M,A,R,P,U,Q){s(new ht(R,P,U).rotateZ(x),Q,-M*Math.sin(x),M*Math.cos(x),A)}function c(x,M,A,R,P,U,Q,V){let{map:D,ctx:j}=cs(768,128);j.fillStyle=V,j.fillRect(0,0,768,128),j.fillStyle=Q,j.textAlign="center",j.font="bold 92px monospace",j.fillText(x,384,96,731);let ae=new ft(new Rt(P,U),new Dt({map:D,toneMapped:!1}));return ae.position.set(M,A,R),i.add(ae),ae}function u(x,M,A,R){o(mt,x,M,A,R,.004),o(Ct,x,M,A+.003,R*.78,.006),s(new ht(R*1.12,R*.24,.0015).rotateZ((x-M)*7),mt,x,M,A+.006)}function h(x,M){let{map:A,ctx:R}=cs(256,256);R.translate(128,128),R.fillStyle="#252729",R.fillRect(-128,-128,256,256);for(let Q=0;Q<=40;Q++)R.save(),R.rotate((Q-20)*.117),R.fillStyle=Q>=32?"#ff602b":Q<6?"#90bdb4":"#e0e1ca",R.fillRect(-2,-114,4,Q%5?10:26),R.restore();R.textAlign="center",R.fillStyle="#f0ead6",R.font="bold 34px monospace",R.fillText("\u0394P",0,-32),R.font="bold 22px monospace",R.fillText("SEAL",0,72),o(mt,x,M,.164,.114,.067),o(Ct,x,M,.195,.104,.033),o(mt,x,M,.215,.095,.013),s(new ci(.09,.005,8,48),ar,x,M,.225);let P=new ft(new Gs(.089,48),new Dt({map:A}));P.position.set(x,M,.222);let U=new ft(new ht(.005,.086,.004).translate(0,.026,0),new Dt({color:16756826}));return U.position.set(x,M,.226),o(Ct,x,M,.228,.011,.006),i.add(P,U),U}r(xi,0,0,-.24,6,5,.3);for(let x of[-1,1]){for(let M=0;M<4;M++){r(Ct,x*(1.07+M*.23),0,-.04,.22,3,.18,.018),s(new dt(.036,.036,3,14),M%2?mt:ar,x*(1.1+M*.142),0,.097);for(let A=-1;A<2;A++)r(xi,x*1.41,.63*A,.144,.78,.076,.064,.012)}for(let M=-1;M<=1;M++){r(xi,x*1.02,M*.38,.092,.19,.345,.115,.023);for(let A=-3;A<=3;A++)r(mt,x*1.02,M*.38+A*.04,.155,.14,.016,.018)}}for(let[x,M,A,R]of[[.989,-.056,.2,mt],[.946,.003,.138,Ct],[.862,.045,.112,xi],[.759,.06,.106,mt],[.699,.095,.037,ar],[.62,.105,.043,Ct],[.572,.11,.046,ar],[.256,.14,.043,xi],[.216,.168,.026,Ct],[.182,.19,.013,mt]])o(R,0,0,M,x,A);a(.952,.054,.03,xi),a(.881,.09,.019,ar),a(.768,.128,.037,Ct),a(.715,.113,.013,mt),a(.63,.124,.009,xi),a(.181,.191,.011,Ct);for(let x=0;x<48;x++){let M=bn*x/24;o(mt,.914*Math.sin(M),.914*Math.cos(M),.083,.014,.026),x%2===0&&u(.664*Math.sin(M),.664*Math.cos(M),.115,.012),l(M,.821,.11,.054,.04,.016,x%2?mt:16165173),x%6===0&&(l(M,.483,.139,.029,.22,.025,Ct),l(M,.804,.121,.113,.173,.035,mt),l(M,.792,.154,.095,.126,.041,Ct))}for(let x of[-1,1]){r(mt,x*.525,.007,.155,.054,.32,.052);for(let M of[-1,1])o(xi,x*.525,M*.125,.22,.024,.153);s(new dt(.018,.018,.294,16),Ct,x*.525,0,.285);for(let M=-6;M<=6;M++)s(new dt(.02,.02,.009,16),mt,x*.525,M*.014,.285);for(let M of[-1,1])u(x*.525,M*.125,.297,.014),u(x*.226,.484+M*.039,.182,.007),u(.96+x*.143,.08+M*.297,.325,.01),s(new ht(.062,.014,.017).rotateZ(M*.54),Ct,x*.668,M*.241,.14)}let f=h(.351,-.309);i.add(n()),r(xi,0,0,0,.24,.093,.027,.014);for(let x=-4;x<=4;x++)s(new ht(.012,.061,.003).rotateZ(-.46),x%2?mt:16361017,x*.023,0,.014);let d=n();d.rotation.z=bn/4,d.position.set(-.347,.337,.164),i.add(d),r(xi,0,.484,.154,.515,.119,.052,.019),c("INNER AIRLOCK",0,.484,.181,.482,.084,"#dad8cd","#252725"),r(mt,0,-.454,.162,.503,.133,.058,.018);let b=c("SEAL FAULT",0,-.454,.193,.457,.089,"#ffb17a","#7f1206");r(mt,.96,.08,.23,.369,.687,.159,.036),r(Ct,.96,.08,.306,.333,.652,.039,.017),r(mt,.96,.141,.327,.309,.401,.03,.017),c("OVERRIDE",.96,.28,.345,.257,.047,"#e1daca","#292d30");let g=c("INHIBITED",.96,.193,.347,.245,.051,"#ff785f","#661303"),m=c("MANUAL",.96,.193,.347,.245,.051,"#ffd3a0","#a92805");for(let x=-2;x<=2;x++)r(x===2?Nc:Ct,.96+x*.048,.045,.355,.034,.064,.029);o(mt,.96,-.131,.332,.083,.05),o(Ct,.96,-.131,.357,.076,.026),o(mt,.96,-.131,.371,.065,.016);for(let x of[-1,1]){r(Ct,.96+x*.107,-.131,.378,.02,.159,.124,.009);for(let M=0;M<3;M++){let A=.96+x*(.04+M*.035),R=x<0?-.265:.424,P=[[A,R,.246],[A,R+x*.104,.24],[A+.25,R+x*.156,.161],[1.33+M*.038,R+x*.28,.184],[1.34+M*.042,x*1.6,.184]],U=new wi(P.map(Q=>new H(...Q)));s(new Zi(U,24,.013,6),[mt,7617574,xi][M],0,0,0)}}i.add(n()),o(mt,.96,-.131,.389,.044,.072),s(new dt(.054,.06,.028,48).rotateX(bn/2),Nc,.96,-.131,.42),o(12004626,.96,-.131,.435,.047,.003);let p=n();i.add(p),r(Ct,0,.714,.189,.078,.209,.046),r(mt,0,.647,.205,.086,.051,.035),o(ar,0,.746,.223,.022,.045);let _=n(),I=[];for(let x=0;x<8;x++){let M=new Et,A=_.clone();M.rotation.z=x*bn/4,M.add(A),I.push(A),i.add(M)}a(.301,.315,.026,Nc),a(.301,.299,.011,mt);for(let x=0;x<6;x++){let M=x*bn/3;l(M,.177,.308,.038,.234,.032,xi),l(M,.235,.327,.021,.134,.009,ar),o(mt,.29*Math.cos(M+bn/2),.29*Math.sin(M+bn/2),.337,.014,.02)}o(Ct,0,0,.254,.082,.169),o(mt,0,0,.325,.098,.053),o(Nc,0,0,.354,.074,.025),o(Ct,0,0,.373,.046,.023),r(mt,0,0,.386,.062,.009,.006),o(mt,0,.294,.399,.025,.166);for(let x=0;x<12;x++)o(xi,0,.294,.354+x*.01,.027,.006);o(Ct,0,.294,.487,.031,.023),u(0,.294,.499,.016);for(let x=0;x<6;x++)u(.06*Math.sin(x*bn/3),.06*Math.cos(x*bn/3),.368,.008);let S=n();i.add(S);let v=new Pi(16773076,2.1);v.position.set(-1.6,2.41,1.96),v.castShadow=!0,v.shadow.mapSize.set(1024,1024),Object.assign(v.shadow.camera,{left:-1.35,right:1.35,top:1.35,bottom:-1.35,near:.1,far:7}),v.shadow.bias=-15e-5,v.shadow.normalBias=.001;let E=new li(16722440,1.8,3.8);E.position.set(.88,.52,.94);let $=new li(8767487,.45,3);return $.position.set(-.74,-.45,.74),i.add(v,E,$,new pn(10268093,4473420,.63)),(x,M,A,R)=>{let P=R?.6:.5+.5*Math.sin(5.1*A),U=or(A,59.9,62.5)+or(A,64.4,67.1)+or(A,74.55,77.1)+or(A,77.7,79.7);p.position.z=-.036*(or(A,59.7,59.91)-or(A,60.6,60.8)),g.visible=A<59.88,m.visible=!g.visible,f.rotation.z=-1.87-.08*U+.014*Math.sin(A*21),S.rotation.z=-U*1.98+.065*Math.sin(A*7)*(A<23?1:.13);for(let[Q,V]of I.entries())V.position.y=.118*or(U,1.36+Q*.254,2+Q*.254);E.intensity=.22+3.1*P,b.material.color.setScalar(.45+.55*P),x.clear(),x.render(i,M)}}var gt=jt.smoothstep,mS=Math.PI/180,je=(i=0,e=0,t=0)=>new H(i,e,t),Iu=je(0,0,1),vu=je(.89,.43,.38).normalize(),bS=je(.62,.54,.99).normalize(),Oc=je(12.3,12.3,5.6),ls=je(0,0,4.52),xS=[[0,"cabin"],[8.46,"seal"],[15.6,"interlock"],[23.6,"shoulder"],[32,"cabin"],[43.18,"engines"],[48.6,"cabin"],[59.32,"override"],[68,"witness"],[74.18,"release"],[79.45,"breach"],[82.78,"silence"],[87.63,"cabin"],[100.8,"chase"],[109,"cabin"],[119.7,"scan"],[126.42,"cabin"],[133.18,"scan"],[139.8,"cabin"],[149.5,"chase"],[153.9,"cabin"],[166.7,"engines"],[175.44,"cabin"],[188.3,"rendezvous"],[195.2,"cabin"],[208.7,"wing"],[215.2,"cabin"],[220.6,"axial"],[226,"cabin"],[237.4,"profile"],[246.34,"cabin"],[251.6,"couple"],[258.8,"pin"],[264.1,"couple"],[270.6,"unwind"],[279,"cabin"],[288.18,"side"],[297.82,"ignition"],[305,"cabin"],[309,"burn"],[315.84,"rise"],[327.8,"cabin"],[334.2,"reveal"],[341.6,"cabin"],[350,"fall"],[354.32,"cabin"],[371,"glide"],[390.46,"cabin"],[399.6,"horizon"]];function SS(i,e){let t=i.time;return e==="cockpit"?"cabin":e==="director"?i.lesson?i.phase==="capture"?"couple":"cabin":i.phase==="seal"&&!i.scanned&&t<15.6||i.phase==="recover"&&!i.level||i.phase==="pursuit"&&t>=153.9&&!i.centered?"cabin":xS.findLast(([n])=>n<=t)[1]:t<Kt-4?"shoulder":t<87.63?"silence":t<188.3||i.phase==="trim"?"chase":t<246.34?"rendezvous":t<270.6?"couple":t<297.82?"side":t<315.84?"burn":t<334.2?"rise":t>=371&&t<390.46?"glide":t<399.6?"fall":"horizon"}function TS(i,e,t){let n=new Pi(16772825,6.2),r=new Pi(12442111,1.8),s=new pn(6976129,9746146,.55);n.castShadow=!0,Object.assign(n.shadow.camera,{near:1,far:240}),n.shadow.radius=1.1,n.shadow.mapSize.set(2048,2048);let o=new li(12115711,2.8,5);o.position.z=5.8,e.add(o);let a=new li(16758633,0,35);a.position.set(12.3,12.3,7);let l=new Pi(16735001,0);return l.position.set(-1,-3,-1),i.add(n,n.target,r,s,a,l),function(u,h,f,d,b){let g=h==="menu",m=h==="couple"||h==="pin",p=h==="engines"||h==="chase"||h==="shoulder",_=h==="seal"||h==="breach";m?n.target.position.copy(ls):_?n.target.position.copy(Oc):n.target.position.lerpVectors(e.position,t.position,g?.36:p?.66:.14),n.position.copy(g?bS:vu).multiplyScalar(110).add(n.target.position);let I=g?34:m?5:_?12:p?lt(u.feet*.29+11,25,82):lt(21+u.feet*.05,22,44);n.shadow.normalBias=I*38e-5,n.shadow.bias=-3e-6-I*72e-8;let S=n.shadow.camera;S.right!==I&&(S.left=S.bottom=-I,S.right=S.top=I,S.updateProjectionMatrix()),s.position.set(.2,1,0),r.position.set(-.38,-.88,-1),n.intensity=6.1-b*5.45,s.intensity=.49-d*.11-b*.27,l.intensity=d*1.98,r.color.setHex(b>.1?16763795:12442111),r.intensity=1.68+b*7.2,a.intensity=f*840,o.intensity=u.locked?1.3:u.matched?2.75:1.75,o.color.setHex(u.matched?12779496:12115711),i.environmentIntensity=.54-.34*b}}function hd(i){let e=new Xc({canvas:i,antialias:!0,powerPreference:"high-performance"}),t=e.getContext(),n=t.getExtension("WEBGL_debug_renderer_info"),r=!!n&&/SwiftShader|llvmpipe|Software Adapter/i.test(t.getParameter(n.UNMASKED_RENDERER_WEBGL));e.autoClear=!1,e.shadowMap.enabled=!r,e.shadowMap.type=er,e.toneMapping=to,e.toneMappingExposure=1.13;let s=new hn,o=new Vt(43,1,.04,600),a=ld(s,vu,r),l=od(),c=id(),u=r?null:ud(e);s.add(l,c);let h=TS(s,l,c),f=nd(s,l,c),d=rd(),b=fd();r&&(s.environment=null,s.traverse(({material:p})=>{p?.map&&(p.map.anisotropy=1),p?.isMeshStandardMaterial&&(p.bumpMap=p.roughnessMap=null)}));function g(){o.aspect=a.aspect.value=innerWidth/innerHeight;let p=r?Math.min(1,512/Math.max(innerWidth,innerHeight)):Math.min(1.6,devicePixelRatio,2200/innerWidth);e.setDrawingBufferSize(innerWidth,innerHeight,p)}g(),window.addEventListener("resize",g);function m(p,_,I,S=0,v=.5,E=.46,$=!1){o.focus=p.distanceTo(_),o.position.copy(p),o.up.set(0,1,0),$&&o.up.applyAxisAngle(Iu,S),o.lookAt(_),$||o.rotateZ(S),o.fov=I,o.updateProjectionMatrix(),o.projectionMatrix.elements[8]=1-2*v,o.projectionMatrix.elements[9]=2*E-1,o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),o.updateMatrixWorld()}return function(_,I){let{menu:S,clock:v,view:E,steady:$,pilot:x,look:M}=I,A=o.aspect,R=A<=1,P=Math.min(1,A),U=_.time,Q=S?"menu":SS(_,E),V=Q==="cabin",{shipAngle:D}=f(_,$,S),j=U-Kt,ae=j<0?0:Math.exp(-j*3.1),be=gt(U,149,190)*(1-gt(U,299,321)),N=gt(U,330,334.2),oe=U<8.46?0:U<35||U>354.3&&U<390.46?1:be*.53,ne=ae+Math.exp(-Math.abs(U-Ri)*3),me=$?0:lt(.17*Math.abs(_.thrust)+.08*Math.abs(_.jet)+ne+.12*be+.19*gt(U,209,221)*(1-gt(U,235,248)),0,1),{sin:ke,cos:X}=Math,F=U<Kt?Oc:ls,J=c.position.clone(),C=je(0,0,0),ie=R?8:0,z=_.roll*mS,se=1/Math.max(.61,P),L=R?Math.min(3.6,1.23/A):1;a.time.value=S?v:U,a.descent.value=be,a.abyss.value=N;let{x:q,y:O,vx:Z,vy:K}=_.orbit,ce=gt(U,340.48,361);a.zoom.value=oi(.62,1.35,gt(U,332,390))*(1+ce*lt((1.75-O)*.15,-.12,.15)),a.offset.value.set(-.21*P,.06),c.visible=!V,l.visible=!0;let he=U<Kt?1-gt(U,35,43):0;switch(Q){case"menu":{let fe=R&&innerHeight<680,ge=1-gt(innerWidth,720,1220),w=R?Math.min(fe?.49:.6,A*.96):Math.min(1,A*.64);l.position.set(R?1.5:11.5*A,R?fe?12.85:12:4,0),l.scale.setScalar(w),l.rotation.set(-.31,-.57,.28-v*.036),c.scale.setScalar(R?Math.min(fe?.34:.4,A*.69):.75-.127*ge),c.position.set(R?-4.5*A:2+2.42*ge,(R?fe?2.36:1.55:-3.47)+.09*ke(v*.53),45),c.rotation.set(.37,-.67,-.23),m(je(0,0,70),C,43,0,.5,.5);break}case"cabin":{let fe=J.add(je(0,.64,-.94).applyQuaternion(c.quaternion)),ge=F.clone(),w=fe.distanceTo(ge);if(U<Kt?(ge.x+=_.x*w*.026*he,ge.y+=_.y*w*.026*he,ge.lerp(ls,gt(U,39,76)*.39)):U<195.8?(ge.x+=_.x*w*.022,ge.y+=_.y*w*.022):U<203.16&&(ge.x-=(3-_.yaw)*w*.033),U>=Ri){let De=gt(U,Ri,Ri+6),k=gt(U,311,326),T=je(3.7*De,7*De,-2+k*10).applyAxisAngle(Iu,D);ge.lerp(fe.clone().add(T),De)}N>0&&(a.offset.value.set(.01,.1+(1.6-O)*.091*ce),U>354&&(a.zoom.value*=.85));let We=U<Kt?61:U<180?52:U<203?68:76;m(fe,ge,We+ie,D+.36*ce*Math.atan2(K,Z),.5,.412,!0);break}case"seal":m(je(20-.49*(U-8.46),8.8+.46*(U-8.46),15-.58*(U-8.46)),Oc,39+ie,.14,.53,.42);break;case"interlock":case"override":case"release":{if(Q==="interlock"){let fe=gt(U,15.6,24);m(je(-.76+.56*fe,.38-.21*fe,2.4-.92*fe),je(.096,-.092,.1),47+ie,.093-.06*fe)}else if(Q==="override"){let fe=gt(U,59.32,68);m(je(1.43-fe*.88,-.49+.45*fe,1.22),je(.71-.68*fe,-.055,.15),46+ie,-.084)}else{let fe=gt(U,74.18,79.45);m(je(-.85+.22*fe,-.28,1.39-.52*fe),je(-.085,.1,.22),43+ie,.26-.18*fe)}return o.rotateX(M.y),o.rotateY(M.x),u?.begin(),b(e,o,U,$),u?.expose(o,_,Q,$),{shot:Q,pov:V,insert:!0}}case"shoulder":case"chase":{let fe=(R?17:10)+1.4*ke(U*.26),ge=J.clone().add(je(2.4*P*P*ke(U*.11),2.65,fe)),w=F.clone();if(_.phase==="seal"||_.phase==="pursuit"){let We=ge.distanceTo(F)*.023;w.add(je(_.x*We,_.y*We,0))}_.phase==="trim"&&(w.x-=(3-_.yaw)*ge.distanceTo(F)*.033),m(ge,w,48+ie,Q==="chase"?D:.055,.5,.412);break}case"witness":m(je(-31+ke(U*.19)*4,18,37*L),je(7*P,6*P,0),49,.25,.48,.48);break;case"engines":m(J.clone().add(je(-4.3,2,6+ke(U*.57))),J,50+ie,-.18,.54,.51);break;case"breach":{let fe=$?0:Math.max(j,0);m(je(4-fe*1.6,17+fe*.61,14-j*.58+fe*4),Oc,44+ie,-.16-.24*fe,.54,.45);break}case"silence":m(je(-29,13,52*L+Math.max(j,0)*2),je(6*P,5*P,0),41,.12,.48,.44);break;case"scan":m(je(13+4*ke(U*.38),-6,64*se),C,46,.05,.5,.42);break;case"rendezvous":{let fe=_.feet*.3048,ge=gt(U,188.3,196),w=je(-(13+fe*.67)*L,3.4-ge*3.1,10+fe*.58-ge*4);m(w,je(0,0,7.2+fe*.5),46+ie,-.09-.13*ge,.464,.463);break}case"wing":{let fe=c.localToWorld(je(5.12,2.1,3.67));m(fe,c.localToWorld(je(.42,.89,-3.75)),68+ie,D,.45,.5,!0);break}case"axial":{let fe=gt(U,220.6,226);m(je(3.2-fe*1.2,2.4,22-fe*4),ls,44+ie,-.12,.56,.395);break}case"profile":{let fe=gt(U,237.4,246.34);m(je(8.7*L,1.7-fe*3.7,5.6+fe*4),je(0,0,6.12),49+ie,.09+.23*fe,.53,.46);break}case"unwind":{let fe=gt(U,270.6,279);m(je(3.8+fe*20,-1.7-fe*7,(15+fe*46)*se),ls,48+ie,.14,.51,.44);break}case"couple":case"pin":{let fe=Q==="pin",ge=gt(U,251.6,258.8),w=gt(U,264.1,270.6),We=gt(U,258.8,264.1),De=fe?je(1.7,-1.15+We*1.72,6.45-We*.8):je((-6.3+ge*2-w*2.7)*se,1.75-ge*1.3-w*1.55,7.6-ge*.8+w*1.1),k=fe?je(.22,0,4.87):je(0,0,5.71-ge*.28+w*.58);$||De.applyAxisAngle(Iu,D),m(De,k,fe?44:55+ie,D,.54,.445,!0);break}case"side":m(je(-14*se,5,15+2*ke(U*.35)),ls,49,-.18,.53,.44);break;case"ignition":{let fe=gt(U,297.82,305);m(je(-4.2-fe*7,1.6+fe*3,(14+fe*2)*se),je(0,0,9),58+ie,-.36+fe*.23,.49,.45);break}case"burn":m(je(16*se+ke(U*.5)*3,-5,19+7*gt(U,298,315)),je(0,0,6),46,.25+_.vector*.04,.54,.435);break;case"rise":{let fe=gt(U,315.84,335);m(je(-25,13,28+fe*65*se),C,42,.14-fe*.2,.54,.46);break}case"glide":{let fe=gt(U,371,390.46),ge=(170+125*fe)*se;a.offset.value.set(-.04*P,.012),m(je(-ge,ge*(.22-fe*.3),ge*(.67-.47*fe)),C,46,.13+Math.atan2(K,Z),lt(.53+q*.17,.15,.86),lt(.5-O*.146,.17,.8));break}case"reveal":case"fall":case"horizon":{let fe=Q==="horizon",ge=gt(U,399.6,418),w=fe?oi(1.35,.86,ge):a.zoom.value;a.zoom.value=w;let We=(fe?oi(76,225,ge):130-26*X(U*.12))*se,De=(U-334)*.037;m(je(We*X(De),We*.22,We*(.7+.3*ke(De))),C,46,-.41+ke(U*.067)*.23,R?.69:.76-.14*ge,R?.625:.54-.15*ge);break}}S||(o.rotateY(M.x+me*.009*ke(U*34)),o.rotateX(M.y+me*.012*X(U*41)),o.updateMatrixWorld());let Me=o.projectionMatrix.elements[5]*.5;if(a.look.value.set(S?0:-M.x*Me,S?0:M.y*Me),h(_,Q,ae,be,N),u?.begin(),e.clear(),e.render(s,o),u?.expose(o,_,Q,$),V){let fe=vu.clone().transformDirection(o.matrixWorldInverse);d(e,{time:U,rpm:_.rpm,target:_.locked?0:_.target,feet:_.feet,yaw:_.yaw,x:_.x,y:_.y,sunX:fe.x,sunY:fe.y,sunZ:fe.z,daylight:1-N,steady:$,look:M,offset:Ni(_),grip:_.grip,heat:be*98,power:100*Math.abs(_.thrust),alarm:oe,flash:$?0:ae,shake:me,roll:$?0:z,locked:_.locked,label:_.phase,pilot:x})}let Xe=F.clone().project(o);return{shot:Q,pov:V,tx:(1+Xe.x)/2,ty:(1-Xe.y)/2,offsetX:a.offset.value.x-a.look.value.x,offsetY:a.offset.value.y-a.look.value.y}}}var dd=`00:00:00,300 --> 00:00:01,880 [Speaker 0]
[suspenseful music] Dr. Mann, do not, I

00:00:01,920 --> 00:00:04,720 [Speaker 0]
repeat, do not open the hatch. I repeat,

00:00:04,780 --> 00:00:06,440 [Speaker 0]
do not open the hatch. If you open the

00:00:06,500 --> 00:00:08,460 [Speaker 0]
hatch, the airlock will depressurize.

00:00:08,460 --> 00:00:34,920 [Speaker 0]
[alarm blaring]

00:00:35,000 --> 00:00:36,180 [Speaker 1]
What happens if he blows the airlock?

00:00:36,420 --> 00:00:36,980 [Speaker 2]
Nothing good.

00:00:43,180 --> 00:00:44,360 [Speaker 0]
Okay, pull back, pull back. Retro

00:00:44,440 --> 00:00:45,840 [Speaker 0]
thrusters, everything you've got, Case.

00:00:45,860 --> 00:00:46,500 [Speaker 2]
Retro's at full.

00:00:46,580 --> 00:00:47,000 [Speaker 0]
Back.

00:00:47,580 --> 00:00:49,380 [Speaker 3]
Case, relay my transmission to the onboard

00:00:49,420 --> 00:00:50,740 [Speaker 3]
computer and have it rebroadcast as

00:00:50,780 --> 00:00:51,700 [Speaker 3]
emergency PA.

00:00:52,760 --> 00:00:58,560 [Speaker 3]
Dr. Mann, open the inner hatch. I repeat,

00:00:58,760 --> 00:00:58,880 [Speaker 3]
do not open the inner hatch. I repeat, do

00:00:58,960 --> 00:00:59,180 [Speaker 3]
not-

00:00:59,320 --> 00:00:59,600 [Speaker 4]
Brand,

00:01:00,900 --> 00:01:02,040 [Speaker 4]
I don't know what he said to you,

00:01:02,940 --> 00:01:04,660 [Speaker 4]
but I am taking command of the Endurance,

00:01:06,020 --> 00:01:07,560 [Speaker 4]
and then we can talk about completing the

00:01:07,600 --> 00:01:07,920 [Speaker 4]
mission.

00:01:11,400 --> 00:01:11,980 [Speaker 3]
Dr. Mann,

00:01:12,660 --> 00:01:13,200 [Speaker 3]
listen to me.

00:01:13,900 --> 00:01:15,160 [Speaker 4]
This is not about my life

00:01:16,540 --> 00:01:18,500 [Speaker 4]
or Cooper's life. This is about all

00:01:18,560 --> 00:01:19,120 [Speaker 4]
mankind.

00:01:20,620 --> 00:01:21,360 [Speaker 4]
There is a moment.

00:01:28,400 --> 00:01:28,980 [Speaker 3]
It is not...

00:01:38,280 --> 00:01:38,720 [Speaker 3]
Oh my God.

00:01:57,340 --> 00:01:59,400 [Speaker 2]
Cooper, there's no point in using our fuel

00:01:59,440 --> 00:01:59,680 [Speaker 2]
to chase-

00:01:59,700 --> 00:02:01,180 [Speaker 0]
Analyze the Endurance's spin.

00:02:06,420 --> 00:02:07,180 [Speaker 3]
Cooper, what are you doing?

00:02:07,800 --> 00:02:08,259 [Speaker 0]
Docking.

00:02:13,180 --> 00:02:15,960 [Speaker 2]
Endurance rotation is 67, 68 RPM.

00:02:16,120 --> 00:02:17,600 [Speaker 0]
Okay, get ready to match our spin with the

00:02:17,640 --> 00:02:18,540 [Speaker 0]
retro thrusters.

00:02:18,920 --> 00:02:19,820 [Speaker 2]
It's not possible.

00:02:20,040 --> 00:02:20,300 [Speaker 0]
No,

00:02:21,180 --> 00:02:22,040 [Speaker 0]
it's necessary.

00:02:33,900 --> 00:02:35,340 [Speaker 2]
Endurance is hitting stratosphere.

00:02:40,320 --> 00:02:41,420 [Speaker 3]
She's got no heat shield.

00:02:45,220 --> 00:02:45,860 [Speaker 0]
Case, you ready?

00:02:46,340 --> 00:02:46,620 [Speaker 2]
Ready.

00:02:55,440 --> 00:02:55,780 [Speaker 2]
Cooper,

00:02:56,420 --> 00:02:57,900 [Speaker 2]
this is no time for caution.

00:03:00,200 --> 00:03:01,880 [Speaker 0]
Case, if I black out, you take the stick.

00:03:02,800 --> 00:03:04,660 [Speaker 0]
TARS, get ready to engage the docking

00:03:04,720 --> 00:03:05,200 [Speaker 0]
mechanism.

00:03:12,280 --> 00:03:13,480 [Speaker 2]
Endurance is starting to heat.

00:03:14,180 --> 00:03:14,980 [Speaker 0]
20 feet out.

00:03:15,800 --> 00:03:17,680 [Speaker 4]
I need three degrees starboard, Cooper.

00:03:18,340 --> 00:03:19,060 [Speaker 0]
10 feet out.

00:03:20,240 --> 00:03:21,500 [Speaker 4]
Cooper, we are

00:03:22,380 --> 00:03:22,820 [Speaker 4]
lined up.

00:03:23,160 --> 00:03:24,180 [Speaker 0]
Initiating spin.

00:03:24,180 --> 00:04:06,280 [Speaker 3]
[grunting]

00:04:06,340 --> 00:04:07,200 [Speaker 2]
Come on, TARS.

00:04:15,520 --> 00:04:16,500 [Speaker 2]
Come on, TARS.

00:04:28,200 --> 00:04:28,800 [Speaker 4]
We are locked.

00:04:28,960 --> 00:04:30,600 [Speaker 0]
Locked. Easing out.

00:04:38,520 --> 00:04:38,940 [Speaker 0]
Easy.

00:04:41,300 --> 00:04:42,000 [Speaker 0]
Easy.

00:04:48,180 --> 00:04:49,260 [Speaker 0]
Retro thrusters.

00:04:57,820 --> 00:04:58,720 [Speaker 0]
Main engines on.

00:05:05,040 --> 00:05:06,140 [Speaker 0]
Push you out of orbit.

00:05:06,780 --> 00:05:07,520 [Speaker 0]
Come on, baby.

00:05:15,840 --> 00:05:16,760 [Speaker 0]
Killing main engines.

00:05:18,840 --> 00:05:19,740 [Speaker 0]
Okay, we're out of orbit.

00:05:19,760 --> 00:05:27,760 [Speaker 3]
[laughs]

00:05:27,800 --> 00:05:28,120 [Speaker 0]
Okay.

00:05:29,260 --> 00:05:30,600 [Speaker 0]
And for our next trick...

00:05:32,440 --> 00:05:33,260 [Speaker 2]
It won't have to be good.

00:05:34,200 --> 00:05:35,560 [Speaker 2]
We're heading into Gargantua's pull.

00:05:37,220 --> 00:05:37,720 [Speaker 0]
Oh, shit.

00:05:38,780 --> 00:05:39,600 [Speaker 0]
Case, take the stick.

00:05:39,980 --> 00:05:40,480 [Speaker 2]
Roger that.

00:05:40,480 --> 00:05:53,780 [Speaker 3]
[grunting]

00:05:54,320 --> 00:06:30,400 [Speaker 3]
[alarm blaring]

00:06:30,460 --> 00:06:30,760 [Speaker 2]
Cooper,

00:06:31,500 --> 00:06:32,840 [Speaker 2]
we're slipping toward Gargantua.

00:06:34,100 --> 00:06:35,120 [Speaker 2]
Shall I use main engines?

00:06:36,340 --> 00:06:36,580 [Speaker 0]
No.

00:06:37,860 --> 00:06:39,580 [Speaker 0]
We gotta let it slide as far as we can.

00:06:49,080 --> 00:06:49,500 [Speaker 0]
Give it to me.

00:06:50,260 --> 00:06:51,620 [Speaker 4]
There's good news and bad news, Cooper.

00:06:52,220 --> 00:06:53,240 [Speaker 0]
I've heard that one, TARS.

00:06:54,900 --> 00:06:55,480 [Speaker 0]
Give it to me straight.`;function pd(i){let[e,t,n,r]=i.split(/[:,]/).map(Number);return e*3600+t*60+n+r/1e3}var MS=new Map([[.3,[.3,1.88,"[suspenseful music] Dr. Mann, do not."]],[1.92,[1.92,4,"I repeat, do not open the hatch."]],[4.78,[4.06,5.87,"I repeat, do not open the hatch."]],[6.5,[5.88,8.46,"If you open the hatch, the airlock will depressurize."]],[43.18,[43.18,44.2,"Okay, pull back, pull back."]],[44.44,[44.2,45.84,"Retro thrusters, everything you\u2019ve got, CASE."]],[52.76,[52.76,55.55,"Dr. Mann\u2026 [radio breaks up] \u2026open the inner hatch."]],[58.76,[55.55,57.96,"I repeat, do not open the inner hatch."]],[58.96,[57.96,59.22,"I repeat, do not\u2014"]],[73.9,[73.9,76.52,"This is not about my life"]],[76.54,[76.54,77.45,"or Cooper\u2019s life."]],[78.56,[77.45,79.18,"This is about all mankind."]],[305.04,[305.04,306.2,"Pushing out of orbit!"]],[332.44,[332.44,333.52,"It\u2019ll have to be good."]]]);function md(i){let e=[];for(let t of i.trim().split(/\r?\n\s*\r?\n/)){let[n,...r]=t.trim().split(/\r?\n/),[s,,o]=n.split(" "),a=pd(s),[l,c,u]=MS.get(a)??[a,pd(o),r.join(" ").trim()];if(!u||!(c>l))throw Error("Invalid timed cue "+n);e.push({begin:l,end:/^\[.*\]$/.test(u)?Math.min(c,l+2.6):c,text:u})}for(let t=0;t<e.length;t++){let n=e[t],r=e[t+1];r&&r.begin-n.end<.1&&/^[a-z]/.test(r.text)&&r.text.length<22&&(n.text+=" "+r.text,r.text=n.text,n.end=r.begin),n.end=Math.min(r?.begin??1/0,Math.max(n.begin+.9,n.end))}return e}function bd(i,e){return i.find(t=>e>=t.begin&&e<t.end)?.text||""}var bt=i=>document.querySelector(i),_S=md(dd),qc=[...document.querySelectorAll("[data-key]")],us=i=>[Math.floor(i/60),Math.floor(i%60)].map(e=>String(e).padStart(2,"0")).join(":"),ur=i=>(100*lt(i,0,1)).toFixed(2)+"%",cr=i=>Math.abs(i)<.05?"0.0":i.toFixed(1),IS={KeyA:"A",KeyD:"D",KeyW:"W",KeyS:"S",KeyQ:"Q",KeyE:"E",ArrowUp:"\u2191",ArrowDown:"\u2193",Space:"Space"},xd="KeyA KeyD KeyW KeyS",Vc="KeyQ KeyE",Gc="ArrowUp ArrowDown";function vS(i,e){let t=i.time,n=Math.round(i.feet)+" ft",r=cr(i.rpm)+" RPM";switch(i.phase){case"seal":return i.scanned?["","Airlock","Unsafe seal"]:[xd,"Seal scan",Math.floor(100*i.focus/1.8)+"%",i.focus/1.8];case"retreat":return!i.lesson&&t<43.18?["","Range",n]:t>=47.58&&t<58.9&&ss(i)>=236?[i.relay<1?"Space":"","Emergency PA",i.relay<1?"Sending":"Sent",i.relay]:[Gc,"Range",n,ss(i)/320,.5,1];case"rupture":return e?["","Airlock","Signal lost"]:[];case"recover":return i.level?["","Attitude","Stable"]:[Vc,"Bank",cr(i.bank)+"\xB0",.5+i.bank/140,.465,.535];case"scan":return["","Rotation","Analyzing",(t-117.34)/9.08];case"commit":return[i.committed?"":"Space","Endurance",t<133.18?"Tracking":Math.round(i.target)+" RPM"];case"pursuit":{let s=os(i);return!i.centered&&t>=153.9?[xd+" "+Gc,"Port offset",cr(Math.hypot(i.x,i.y))+"\xB0"]:[Gc,"Closing speed",cr(i.speed)+" ft/s",i.speed/12,(s-.5)/12,(s+.5)/12]}case"arm":return[i.armed<1&&(i.lesson||t>=182.8)?"Space":"","Range",n,i.armed];case"trim":return["KeyA KeyD",n+"   /   Yaw",(i.yaw>0?"+":"")+cr(i.yaw)+"\xB0",.5+i.yaw/6,.93,1];case"line":return["","Yaw","+3\xB0 starboard"];case"spin":return i.inReach?["","Synchronized","68 RPM"]:i.matched?[Gc,"Range",cr(i.feet)+" ft",1-i.feet/6,.46,.54]:i.sync&&(i.lesson||i.time>=226)?[Vc,"Phase error",cr(Ni(i))+"\xB0",.5+Ni(i)/60,.45,.55]:[i.sync?"":Vc,"Spin",r,i.rpm/74,66.5/74,69.5/74];case"capture":return i.pressure<1?["Space","Collar extension",Math.floor(i.pressure*100)+"%",i.pressure]:["","Latches",Math.floor(i.grip*6)+" / 6",i.grip];case"brake":return[i.stable?"":Vc,t<270.6?"Hard dock":"Rotation",r,(i.rpm+10)/82,8.4/82,11.6/82];case"burn":return["KeyA KeyD ArrowUp","Escape burn",Math.min(100,Math.floor(i.burn*100/11.5))+"%",.5+i.vector/8,.32,.68];case"escape":return e?["","Main engines","Cutoff"]:[];case"coast":return e?["","Guidance","Free fall"]:[];case"ending":return e?["","Trajectory","On course"]:[];case"gravity":{let s=bo(i.orbit);return[t>=354.32?"KeyW KeyS":"","Flight path",s<1.53?"Too low":s>2.18?"Too high":"In corridor",s/3,1.53/3,2.18/3]}default:return[]}}function ES(i,e){let t=i.orbit,n={...t},r=a=>(a.x*27).toFixed(1)+" "+(-a.y*27).toFixed(1),s="M"+r(n);for(let a=0;a<180;a++)Tu(n,.32),s+="L"+r(n);bt("#future").setAttribute("d",s),bt("#craft").setAttribute("cx",t.x*27),bt("#craft").setAttribute("cy",-t.y*27);let o=bt("#trajectory");o.style.left=ur(.5+e.offsetX/(innerWidth/innerHeight)),o.style.top=ur(.5-e.offsetY),o.style.width=Math.min(innerHeight*1.35,innerWidth*1.35)+"px"}function lr(i,e){i.textContent!==e&&(i.textContent=e)}function Sd(i,e,t,n){let r=i.time,s=So[i.lesson-1],o=t.pilot==="CASE",[a,l,c]=Ln(i),u=bt("#flight"),h=e.pov,[f,d,b,g,m,p]=vS(i,h);document.body.classList.toggle("cabin",h),u.classList.toggle("watching",o),u.dataset.ok=String(!a),u.classList.toggle("warning",i.phase==="seal"&&i.scanned),lr(bt("#stamp span"),s?"Training "+i.lesson+" / "+So.length:To(i)),lr(bt("#stamp time"),s?"":us(r));let _=t.cc&&!s?bd(_S,r):"";bt("#subtitle").hidden=!_,lr(bt("#subtitle"),_);let I=r>=133.18&&r<137||r>=193.4&&r<200.24||r>=Ri&&r<270.6,S=e.insert||!h&&!I&&(o||!a&&!s&&(i.scanned&&r<35||r>=59.32&&r<Kt||i.level&&r<117.34));if(bt("#panel").hidden=!d||S,d){let x=!!a&&!o,M=s&&!(i.phase==="spin"&&i.matched),A=M?s[1]:l;lr(bt("#message"),x?A+"   \xB7   "+IS[a]:A),lr(bt("#readout span"),d),lr(bt("#readout strong"),b),lr(bt("#tip"),o?"":M?s[2]:c||"");let R=bt("#meter");R.hidden=g===void 0,R.hidden||(R.style.setProperty("--value",ur(g)),R.classList.toggle("band",m!==void 0),m!==void 0&&(R.style.setProperty("--target",ur(m)),R.style.setProperty("--band",ur(lt(p,0,1)-lt(m,0,1))))),bt("#keys").hidden=!f||o;for(let P of qc){let U=P.dataset.key;P.hidden=!f.includes(U),P.classList.toggle("suggested",U===a),P.classList.toggle("pressed",n.has(U))}}let v=i.phase==="seal"&&!i.scanned||i.phase==="pursuit"&&!i.centered&&r>=153.9||i.phase==="trim";if(bt("#aim").hidden=!v||o||S,!bt("#aim").hidden){let x=bt("#bracket");x.style.left=ur(e.tx),x.style.top=ur(e.ty)}bt("#horizon").hidden=o||i.phase!=="recover"||i.level,bt("#horizon").hidden||bt("#horizon").style.setProperty("--angle",-i.bank+"deg"),bt("#phase").hidden=o||!(i.phase==="spin"&&i.sync&&!i.matched&&(i.lesson||r>=226)),bt("#phase").hidden||bt("#phase").style.setProperty("--angle",Ni(i)+"deg");let E=!o&&i.phase==="gravity"&&r>=354.32&&(r<371||!!a);bt("#trajectory").toggleAttribute("hidden",!E),E&&ES(i,e);let $=t.steady?0:Math.max(0,1-Math.abs(r-223)/5)*.84+Math.max(0,1-Math.abs(r-Ri)/.4)*.43;bt("#glass").style.setProperty("--stress",$),bt("#last").hidden=r<415.6,r>=415.6&&bt("#last").style.setProperty("--fade",lt((r-415.6)/1.5,0,1))}var ze=i=>document.querySelector(i),_o=ze("canvas"),Nn=ze("dialog"),ui=ze("#scene"),On=new Set,Eu=["director","cockpit","exterior"],ot={view:"director",pilot:"MANUAL",cc:!0,steady:matchMedia("(prefers-reduced-motion: reduce)").matches,look:{x:0,y:0}},yS=hd(_o),st=go(),Ot="menu",vo,Bc=0,yu,Dc=0,fr=0,Uu=0,$u=0,hr=!1,Io=!1,ds=!1,Ru=0,RS=()=>Ot==="flight"||Ot==="menu"&&Io,gd=0;function Au(){gd=Bc+3.5,document.body.classList.remove("watch")}window.addEventListener("pointermove",Au);window.addEventListener("pointerdown",Au);function xn(){let i=ot.pilot==="CASE";Au(),ze("#pilot").ariaPressed=ze("#assist").ariaPressed=String(i),ze("#pilot").title=i?"Take control (H)":"Hand control to CASE (H)",ze("#cc").ariaPressed=ze("#captions").ariaPressed=String(ot.cc),ze("#comfort").ariaPressed=String(ot.steady),ze("#view span").textContent=ot.view,ze("#view").ariaLabel=ot.view+" camera. Cycle camera (C)";let e=RS()&&!hr&&!ds;ze("#audio").classList.toggle("audible",e),ze("#audio").ariaLabel=e?"Mute audio":"Play audio"}function Qc(i){let e=++Ru;i!==void 0&&(ui.currentTime=i),ui.muted=hr,ui.volume=st.lesson?.46:1,ds=!1,ui.play().catch(t=>{e!==Ru||t.name==="AbortError"||(console.warn("Using the flight clock because the scene audio could not start.",t),ds=!0,xn())}),xn()}function Eo(){Ru++,ui.pause(),Io=!1,xn()}function Md(){Ot==="menu"?Io?Eo():(hr=!1,Io=!0,Qc(125)):ds?Qc(st.lesson?204.3:st.time):(hr=!hr,ui.muted=hr,xn())}function ku(){On.clear(),ot.pilot=ot.pilot==="CASE"?"MANUAL":"CASE",xn()}function _d(){ot.view=Eu[(Eu.indexOf(ot.view)+1)%Eu.length],ot.look.x=ot.look.y=0,xn()}function Id(){ot.cc=!ot.cc,xn()}function vd(){document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen().catch(()=>{ze("#full").hidden=!0})}function ps(i){Ot=i,On.clear(),Nn.open&&Nn.close();let e=i==="menu";document.body.classList.toggle("flying",!e),ze("#menu").hidden=ze("footer").hidden=!e,ze("#flight").hidden=i!=="flight",ze("header").hidden=i==="result"||i==="pause",xn()}function Ed(){st=go(),ot.pilot="MANUAL",Eo(),ps("menu")}function yd(){ot.look.x=ot.look.y=0,ps("flight"),Qc(st.lesson?204.3:st.time)}function dr(i=0,e=!1){Eo(),st=e?Wh():Jh(i),e&&(ot.pilot="MANUAL"),fr=i,Dc=Uu=$u=0,vo=structuredClone(st),yd()}function US(){Dc++,st=structuredClone(vo),yd()}function fs(i,e,t,n,r="",s=!1){ze("#kicker").textContent=r,ze("h2").textContent=i,ze("article").textContent=e,ze("#choices").replaceChildren(),ze("#options").hidden=!s,ze("#back").hidden=Ot==="menu",ze("#ok").textContent=t,ze("#ok").onclick=n,Nn.showModal(),Nn.scrollTop=0}function $S(){fs("Scene select","","Back",()=>Nn.close(),"Endurance \u2022 "+us(gu));for(let[i,e,t]of Qh){let n=document.createElement("button"),r=document.createElement("time"),s=document.createElement("span"),o=document.createElement("strong");r.textContent=us(i),o.textContent=e,s.append(o,t),n.append(r,s),n.onclick=()=>dr(i),ze("#choices").append(n)}}var AS=`Hold the highlighted key or touch control. Release it when the cue changes. Drag the view to look around.

W A S D   Translate and steer
Q E   Roll left or right
\u2191 \u2193   Fire main or retro thrusters
Space   Operate the radio and collar

C   Director, cockpit or exterior
H   Hand control to CASE or take it back
T   Captions     M   Sound     Esc   Pause

Steady view stabilizes the image during fast rotation. The flight computer still uses the full spin rate.`;function Yc(){if(Ot!=="flight")return;Eo(),ps("pause");let i=Ln(st).slice(1).filter(Boolean).join(`
`);fs("Paused",(i?i+`

`:"")+"Hold the highlighted controls or let CASE fly. Change cameras with C. Steady view reduces shake and rotation.","Resume",()=>{ps("flight"),Qc()},To(st)+"   /   "+us(st.time),!0)}function kS(){if(Eo(),ps("result"),st.lesson)fs("Training complete","Collar locked at 68 RPM. You can fly the whole rescue or use Scene select to return to docking.","Play mission",()=>dr(),"Flight school");else if(Dh(st)){let i=Math.round(100*Uu/$u),e=`Endurance is clear of the atmosphere. The crew is on course around Gargantua.

`+(fr===0?"Airlock scan   "+(st.scanned?"Complete":"Skipped")+`
Emergency PA   `+(st.relay===1?"Sent":"Missed")+`
`:"")+(fr<=180.2?`Docking lock   68 RPM
`:"")+(fr<=297.82?"Main burn   "+st.burn.toFixed(1)+` s
`:"")+"Manual control   "+i+`%
Checkpoint retries   `+Dc;fs("Course secured",e,fr?"Replay scene":"Fly again",()=>dr(fr),fr?"Scene complete":"Mission complete")}else fs(st.result,jh[st.result]+`

Resume at `+us(vo.time)+" or let CASE fly this section.","Retry checkpoint",US,To(st),!0)}function Kc(i){if(Ot!=="flight")return;let e=ot.pilot==="CASE",t=st.time;Mu(st,On,i,e,n=>{On.clear(),vo=structuredClone(n)}),st.lesson||($u+=st.time-t,e||(Uu+=st.time-t)),st.result&&kS()}var hs=null;_o.onpointerdown=i=>{Ot==="flight"&&(_o.setPointerCapture(i.pointerId),hs={x:i.clientX,y:i.clientY})};_o.onpointermove=i=>{hs&&(ot.look.x=lt((i.clientX-hs.x)/innerWidth,-.48,.48),ot.look.y=lt((i.clientY-hs.y)/innerHeight,-.36,.36))};_o.onlostpointercapture=()=>{hs=null};function Rd(i){Ot==="flight"&&(ot.pilot==="CASE"&&ku(),On.add(i))}for(let i of qc){let e=i.dataset.key;i.onpointerdown=t=>{i.setPointerCapture(t.pointerId),Rd(e)},i.onlostpointercapture=()=>On.delete(e),i.oncontextmenu=t=>t.preventDefault()}ze("#start").onclick=()=>dr();ze("#watch").onclick=()=>{ot.view="director",ot.pilot="CASE",dr()};ze("#tutorial").onclick=()=>dr(0,!0);ze("#back").onclick=Ed;ze("#help").onclick=()=>fs("Flight manual",AS,"Close",()=>Nn.close(),"Pilot controls",!0);ze("#select").onclick=$S;ze("#audio").onclick=Md;ze("#view").onclick=_d;ze("#cc").onclick=ze("#captions").onclick=Id;ze("#pilot").onclick=ze("#assist").onclick=ku;ze("#comfort").onclick=()=>{ot.steady=!ot.steady,xn()};ze("#full").onclick=vd;ze("#full").hidden=!document.fullscreenEnabled;ze("#pause").onclick=Yc;Nn.oncancel=i=>{i.preventDefault(),Ot==="result"?Ed():ze("#ok").click()};window.onblur=Yc;document.onvisibilitychange=()=>{document.hidden&&Yc()};var XS=new Set(qc.map(i=>i.dataset.key));window.onkeydown=i=>{if(!(Nn.open||i.altKey||i.ctrlKey||i.metaKey)){if(Ot==="flight"&&XS.has(i.code)){i.preventDefault(),i.repeat||Rd(i.code);return}if(!i.repeat){if(i.code==="Escape"&&Ot==="flight"){i.preventDefault(),Yc();return}i.code==="KeyF"&&document.fullscreenEnabled&&vd(),i.code==="KeyM"&&Md(),Ot==="flight"?((i.code==="KeyC"||i.code==="KeyV")&&_d(),i.code==="KeyH"&&ku(),i.code==="KeyT"&&Id()):i.code==="Enter"&&document.activeElement===document.body&&dr()}}};window.onkeyup=i=>On.delete(i.code);function Xu(){yu=yS(st,{...ot,menu:Ot==="menu",clock:Bc}),Ot==="flight"&&(document.body.classList.toggle("watch",ot.pilot==="CASE"&&Bc>gd),Sd(st,yu,ot,On))}window.render_game_to_text=()=>JSON.stringify({mode:Ot,...st,view:ot.view,camera:yu?.shot,pilot:ot.pilot,steady:ot.steady,audio:!ui.paused&&!hr,cc:ot.cc,retries:Dc,checkpoint:vo?.time,cue:Ln(st),axes:"x right, y up, clockwise roll in degrees, range in feet and angular speeds in RPM"});window.advanceTime=i=>{!Number.isFinite(i)||i<0||(Kc(i/1e3),Ot==="flight"&&!st.lesson&&!ds&&(ui.currentTime=st.time),Xu())};var Td=performance.now();function Ud(i){let e=Math.max(0,Math.min(.2,(i-Td)/1e3));Td=i,Bc+=e,hs||(ot.look.x*=Math.exp(-e*9),ot.look.y*=Math.exp(-e*9)),Io&&ui.currentTime>203&&(ui.currentTime=125),Ot==="flight"&&(st.lesson?(ui.currentTime>=245.9&&(ui.currentTime=204.3),Kc(e)):ds?Kc(e):ui.seeking||Kc(Math.max(0,ui.currentTime-st.time))),(Ot==="flight"||Ot==="menu")&&Xu(),requestAnimationFrame(Ud)}ps("menu");Xu();requestAnimationFrame(Ud);})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
