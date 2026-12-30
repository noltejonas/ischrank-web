var Figure=(()=>{var Uo=Object.defineProperty,od=Object.getOwnPropertyDescriptor,cd=Object.getOwnPropertyNames,ld=Object.prototype.hasOwnProperty,hd=(n,t)=>{for(var e in t)Uo(n,e,{get:t[e],enumerable:!0})},ud=(n,t,e,i)=>{if(t&&typeof t=="object"||typeof t=="function")for(let s of cd(t))!ld.call(n,s)&&s!==e&&Uo(n,s,{get:()=>t[s],enumerable:!(i=od(t,s))||i.enumerable});return n},dd=n=>ud(Uo({},"__esModule",{value:!0}),n),N_={};hd(N_,{attach:()=>P_,containsUpperBody:()=>yl,detach:()=>mr,mountWorkshop:()=>Xu,productShot:()=>D_,reset:()=>ed,still:()=>I_});var He=(n,t=0,e=1)=>Math.max(t,Math.min(e,n)),fd=n=>[1,3,5].map(t=>parseInt(n.slice(t,t+2),16));function Xi(n,t){let e=document.createElement("canvas");return e.width=n,e.height=t,e.getContext("2d",{willReadFrequently:!0})}function Xn(n,t,e=.5){return n.length?n.sort((i,s)=>i-s)[Math.floor(n.length*e)]:t}var qn=(n,t)=>(n[t]*3+n[t+1]*5+n[t+2]*2)*.1,Xl=(n,t,e)=>Math.max(Math.abs(n[t]-n[t+2]-e[0]+e[2]),Math.abs(n[t+1]-n[t+2]-e[1]+e[2]));function pd(n,t,e){let i=4*e*t,s=0,r=t-1;for(;s<t&&n[i+4*s+3]<150;)s++;for(;r>s&&n[i+4*r+3]<150;)r--;return[s,r]}function ql(n,t,e,i){let s=Xi(512,640),r=qn(t,0),a=[t,t];if(s.fillStyle="rgb("+t.join(",")+")",s.fillRect(0,0,512,640),!n)return{canvas:s.canvas,pixels:s.getImageData(0,0,512,640).data,sleeves:a};let o=Xi(360,360);o.drawImage(n,0,0,360,360);let c=o.getImageData(0,0,360,360).data,l=[],u=[];for(let E=167;E<306;E+=3){let[C,L]=pd(c,360,E);L-C>104&&(l.push(C),u.push(L))}let m=Xn(l,70),h=Xn(u,290),d=He(h-m,164,356),p=(h+m)*.5;for(let E=0;E<2;E++){let C=[[],[],[]];for(let U=54;U<135;U+=2)for(let I=0;I<360;I+=2){if(E?I<h+8:I>m-8)continue;let D=(U*360+I)*4;if(!(c[D+3]<235))for(let B=0;B<3;B++)C[B].push(c[D+B])}let L=C.map((U,I)=>Xn(U,t[I],.61));C[0].length>150&&(Xl(L,0,t)>26||Math.abs(qn(L,0)-r)>52)&&(a[E]=L)}let x=[],_=[];for(let E=Math.ceil(p-d*.29);E<p+d*.29;E+=3){let C=0,L=359;for(;C<108&&c[(C*360+E)*4+3]<188;)C++;for(;L>260&&c[(L*360+E)*4+3]<188;)L--;x.push(C),_.push(L)}let f=Xn(x,0,.29),v=Xn(_,359),S=Xi(512,640);S.drawImage(n,(p-d*.5)/360*n.width,f*n.height/360,d/360*n.width,(v-f+1)*n.height/360,0,0,512,640);let y=S.getImageData(0,0,512,640),M=y.data,b=[[],[],[]];for(let E=93;E<584;E+=12)for(let C=50;C<470;C+=12){let L=4*(E*512+C);if(!(M[L+3]<192))for(let U=0;U<3;U++)b[U].push(M[L+U])}let g=b.map((E,C)=>Xn(E,t[C],.58)),w=qn(g,0);for(let E=0;E<640;E++)for(let C=0;C<512;C++){let L=4*(E*512+C),U=E/640,I=C/512,D=Math.abs(I-.5),B=Math.abs(qn(M,L)-w),V=Xl(M,L,g),P=He(Math.max((B-Math.max(29,w*.46))/Math.max(20,w*.14),(V-20)/25)),z=e&&!i?.214:.137,O=He((U-.055)/.06)*He((1-U-.045)/.07)*He((.484-D)/.067),H=He((U-z+(e?0:D*.035))/.033),j=O*H*(M[L+3]/255);for(let tt=0;tt<3;tt++){let St=(M[L+tt]-g[tt])*.068;M[L+tt]=t[tt]+j*(P*(M[L+tt]-t[tt])+(1-P)*St)}M[L+3]=255}return s.putImageData(y,0,0),{canvas:s.canvas,pixels:M,sleeves:a}}function Cs(n,t,e){let i=/^#[0-9a-f]{6}$/i.test(n?.color)?n.color:"#eeece7",s=fd(i),r=n?.model===50||n?.cut==="Polo",a=ql(t,s,r,!1),o=ql(e,s,r,!0);return{face:a,back:o,base:s,polo:r}}function Fo(n,t,e){return 4*(Math.floor(He(e)*639)*512+Math.floor(He(t)*511))}function Yl(n,t,e,i,s){for(let r=0;r<3;r++){let a=e[i+r];n[t+r]=a+Math.max(38,a)*(s-1)}}function Oo(n,t,e,i,s,r,a){n.save(),n.translate(t,e),n.scale(i,i);let o=l=>"rgb("+s.map(u=>Math.round(u*l)).join(",")+")";function c(l){n.beginPath(),n.moveTo(l[0],l[1]);for(let u=2;u<l.length;u+=2)n.lineTo(l[u],l[u+1]);n.closePath(),n.fill(),n.stroke()}if(n.lineWidth=.0022,n.strokeStyle=o(.74),a){let l=n.createLinearGradient(0,-.013,0,.146);l.addColorStop(0,o(.47)),l.addColorStop(.64,o(.79)),l.addColorStop(1,o(.94)),n.fillStyle=l,n.beginPath(),n.moveTo(-.195,.017),n.quadraticCurveTo(0,-.028,.195,.017),n.bezierCurveTo(.17,.145,-.17,.145,-.195,.017),n.fill(),n.beginPath(),n.moveTo(-.195,.017),n.bezierCurveTo(-.17,.145,.17,.145,.195,.017),n.strokeStyle=o(.61),n.lineWidth=.031,n.stroke(),n.translate(0,-.004),n.lineWidth=.026,n.strokeStyle=o(.99),n.stroke(),n.lineWidth=.002,n.strokeStyle=o(.77),n.stroke()}if(r){n.fillStyle=o(.96),n.strokeStyle=o(.66),n.fillRect(-.023,.074,.046,.202),n.strokeRect(-.023,.074,.046,.202);for(let l=0;l<2;l++)n.beginPath(),n.arc(0,.164+l*.075,.009,0,2*Math.PI),n.fillStyle=o(1.09),n.fill(),n.stroke();for(let l of[-1,1]){n.save(),n.scale(l,1);let u=n.createLinearGradient(.07,0,.19,.17);u.addColorStop(0,o(.87)),u.addColorStop(.45,o(1.06)),u.addColorStop(1,o(.95)),n.fillStyle=u,n.shadowColor="rgba(30,20,13,.35)",n.shadowBlur=6,n.shadowOffsetY=3,c([.008,.102,.164,-.022,.222,.044,.154,.181]),n.restore()}}n.restore()}function Zl(n,t,e,i){let{face:s,base:r,polo:a}=Cs(n,t),o=Xi(480,i?600:551);if(i){let u=o.createImageData(480,600),m=u.data,h=Xi(480,600);h.drawImage(e,202,48,236,367,0,0,480,600);let d=h.getImageData(0,0,480,600).data;for(let p=0;p<600;p++)for(let x=0;x<480;x++){let _=4*(p*480+x),f=(x-240)/222,v=(p-41)/532,S=220-Math.abs(x-240)+1.4*Math.cos(8*v+f),y=p-37+14*Math.exp(-f*f*6)-2.4*Math.cos(3*f),M=569-p+1.55*Math.cos(f*4.4),b=14,g=b-Math.hypot(Math.max(0,b-S),Math.max(0,b-Math.min(M,y)));if(g<=0)continue;let w=.99+.61*(qn(d,_)/226-1)-.17*Math.exp(-g/4)+.034*Math.exp(-((g-9)**2)/24)-.07*Math.exp(-((S-4*v-8)**2)/103)+.013*Math.sin(16*f+v*8)*Math.exp(-v*3)-.045*Math.exp(-((M-5)**2)/7);Yl(m,_,s.pixels,Fo(s,.5+f*.365,(p-16)/802),w),m[_+3]=255*He(g)}o.putImageData(u,0,0),Oo(o,240,40,596,r,a,!0)}else{o.drawImage(e,54,9,518,623,0,0,480,551);let u=o.getImageData(0,0,480,551),m=u.data;for(let h=0;h<551;h++)for(let d=0;d<480;d++){let p=(h*480+d)*4;if(!m[p+3])continue;let x=(d-240)/274+.5,_=(h-16)/505,f=x<0||x>1,v=f?s.sleeves[+(x>1)]:s.pixels;Yl(m,p,v,f?0:Fo(s,x,_),He(qn(m,p)/226,.38,1.14))}o.putImageData(u,0,0),a&&Oo(o,240,23,312,r,!0,!1)}let c=o.canvas.toDataURL("image/webp",.92);if(!c.startsWith("data:image/png")||c.length<12e4)return c;let l=Xi(336,Math.round(o.canvas.height*.7));return l.imageSmoothingQuality="high",l.drawImage(o.canvas,0,0,l.canvas.width,l.canvas.height),l.canvas.toDataURL("image/png")}function Jl(n,t,e,i,s){let r=n.canvas.width,a=n.canvas.height,o=r/2,c=n.getImageData(0,0,r,a),l=c.data,u=[];for(let U=230;U<303;U+=3)for(let I=o-44;I<=o+44;I+=3){let D=4*(U*r+I);l[D+3]>190&&u.push(qn(l,D))}let m=Xn(u,0,.68);if(m<146)return;let h=new Uint8ClampedArray(r*a),d=[],p=560,x=0;for(let U=134;U<559;U++){let I=r,D=0,B=0;for(let V=30;V<r-30;V++){let P=U*r+V,z=P*4;if(l[z+3]<25)continue;let O=qn(l,z),H=l[z]-l[z+2],j=He((O-m*.43)/20)*He((34-H)/16)*He((47-Math.abs(l[z+1]-l[z+2]))/19);h[P]=255*j,j>.5&&(I=Math.min(I,V),D=Math.max(D,V),B++)}B>31&&(p=Math.min(U,p),x=U,d[U]={left:I,right:D,n:B})}if(p<145||p>230||x<423||x>550||!d[274]||!d[346])return;let _=d.slice(x-75,x-18).filter(Boolean);if(_.length<25)return;let f=Xn(_.map(U=>U.left),o-96),v=Xn(_.map(U=>U.right),o+96),S=v-f;if(S<62||S>307)return;let y=(v+f)*.5,M=He((e.scale||100)/100,.7,1.3),b=i===2,g=i===1||i===3,w=i<2?t.face:t.back,E=g?(i===1?-1:1)*S*.295:0,C=y+E+(e.offX||0)*.56,L=S*(g?.97:1.04)*M;for(let U=p-3;U<=x+3;U++){let I=(U-p-(e.offY||0)*.65)/(x-p);for(let D=30;D<r-30;D++){let B=U*r+D,V=B*4;if(!h[B])continue;let P=(D-C)/L,z=.5+P*(g?1.39:1)+P*P*(g?(i===1?-1:1)*.84:0),O=b||z<=0||z>=1||g&&I<.56&&(i===1?z>.9:z<.1),H=i===4||i===3?D<y:D>y,j=O?t.face.sleeves[+(s?!H:H)]:w.pixels,tt=O?0:Fo(w,s?1-z:z,I),St=He(1+(qn(l,V)-m)/m*1.38,.43,1.2),Z=h[B]/255;for(let et=0;et<3;et++){let at=j[tt+et];l[V+et]+=(at+Math.max(41,at)*(St-1)-l[V+et])*Z}}}return n.putImageData(c,0,0),t.polo&&i<2&&(n.save(),n.translate(g?C+S*.115:C,p+12),n.scale(g?.78:1,1),Oo(n,0,0,S*1.11,t.base,!0,!1),n.restore()),x}var Th=0,xc=1,Ah=2,Bi=1,Eh=2,ps=3,yi=0,qe=1,Qe=2,zi=0,ms=1,vc=2,yc=3,Mc=4,Ch=5,ki=100,Rh=101,Ih=102,Ph=103,Lh=104,Dh=200,Nh=201,Uh=202,Fh=203,Sc=204,bc=205,Oh=206,Bh=207,zh=208,kh=209,Gh=210,Vh=211,Hh=212,Wh=213,Xh=214,$r=0,Kr=1,Qr=2,as=3,jr=4,ta=5,ea=6,na=7,wc=0,qh=1,Yh=2,zn=0,Tc=1,Ac=2,Ec=3,Cc=4,Rc=5,Ic=6,Pc=7,Lc=300,ii=301,Mi=302,tr=303,er=304,Li=1e3,In=1001,ia=1002,be=1003,Ua=1004,Dc=1005,We=1006,Zh=1007,Gi=1008,je=1009,Nc=1010,Uc=1011,gs=1012,Fa=1013,Mn=1014,dn=1015,Sn=1016,Oa=1017,Ba=1018,Vi=1020,Fc=35902,Oc=35899,Bc=1021,zc=1022,bn=1023,Dn=1026,kn=1027,kc=1028,za=1029,Si=1030,ka=1031,Ga=1033,nr=33776,ir=33777,sr=33778,rr=33779,Va=35840,Ha=35841,Wa=35842,Xa=35843,qa=36196,Ya=37492,Za=37496,Ja=37488,$a=37489,ar=37490,Ka=37491,Qa=37808,ja=37809,to=37810,eo=37811,no=37812,io=37813,so=37814,ro=37815,ao=37816,oo=37817,co=37818,lo=37819,ho=37820,uo=37821,fo=36492,po=36494,mo=36495,go=36283,_o=36284,or=36285,xo=36286,Us=2300,sa=2301,Zr=2302,uc=2303,dc=2400,fc=2401,pc=2402,Jh=3200,vo=0,$h=1,si="",Ue="srgb",Fs="srgb-linear",Os="linear",he="srgb",Jr=7680,Kh=519,Qh=512,jh=513,tu=514,Gc=515,eu=516,nu=517,Vc=518,Hc=519,iu=35044,Wc="300 es",hn=2e3,os=2001;function md(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}var gd={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(gd.Float16Array=Float16Array);function _d(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function Bs(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function su(){let n=Bs("canvas");return n.style.display="block",n}var $l={},cs=null;function Xc(...n){let t="THREE."+n.shift();cs?cs("log",t,...n):console.log(t,...n)}function ru(n){let t=n[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=n[1];e&&e.isStackTrace?n[0]+=" "+e.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function Ot(...n){n=ru(n);let t="THREE."+n.shift();if(cs)cs("warn",t,...n);else{let e=n[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...n)}}function Ft(...n){n=ru(n);let t="THREE."+n.shift();if(cs)cs("error",t,...n);else{let e=n[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...n)}}function Pn(...n){let t=n.join(" ");t in $l||($l[t]=!0,Ot(...n))}function au(n,t,e){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}var ou={[$r]:$r,[Qr]:ea,[jr]:jr,[as]:ta,[Kr]:Kr,[ea]:Qr,[na]:na,[ta]:as},Nn=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){let i=this._listeners;if(i===void 0)return;let s=i[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let i=e[t.type];if(i!==void 0){t.target=this;let s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},ze=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Bo=Math.PI/180,ra=180/Math.PI;function cr(){let n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(ze[n&255]+ze[n>>8&255]+ze[n>>16&255]+ze[n>>24&255]+"-"+ze[t&255]+ze[t>>8&255]+"-"+ze[t>>16&15|64]+ze[t>>24&255]+"-"+ze[e&63|128]+ze[e>>8&255]+"-"+ze[e>>16&255]+ze[e>>24&255]+ze[i&255]+ze[i>>8&255]+ze[i>>16&255]+ze[i>>24&255]).toLowerCase()}function jt(n,t,e){return Math.max(t,Math.min(e,n))}function xd(n,t){return(n%t+t)%t}function zo(n,t,e){return(1-e)*n+e*t}function yo(n){return Math.pow(2,Math.floor(Math.log2(n)))}function qc(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function vd(n,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return n;let e=qc(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/e,-1)}function yd(n,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return n;let e=qc(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*e)}var Qc=class{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=jt(this.x,t.x,e.x),this.y=jt(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=jt(this.x,t,e),this.y=jt(this.y,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(jt(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(jt(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*i-a*s+t.x,this.y=r*s+a*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Qc.prototype.isVector2=!0;var Rt=Qc,Un=class{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,a,o){let c=i[s+0],l=i[s+1],u=i[s+2],m=i[s+3],h=r[a+0],d=r[a+1],p=r[a+2],x=r[a+3];if(m!==x||c!==h||l!==d||u!==p){let _=c*h+l*d+u*p+m*x;_<0&&(h=-h,d=-d,p=-p,x=-x,_=-_);let f=1-o;if(_<.9995){let v=Math.acos(_),S=Math.sin(v);f=Math.sin(f*v)/S,o=Math.sin(o*v)/S,c=c*f+h*o,l=l*f+d*o,u=u*f+p*o,m=m*f+x*o}else{c=c*f+h*o,l=l*f+d*o,u=u*f+p*o,m=m*f+x*o;let v=1/Math.sqrt(c*c+l*l+u*u+m*m);c*=v,l*=v,u*=v,m*=v}}t[e]=c,t[e+1]=l,t[e+2]=u,t[e+3]=m}static multiplyQuaternionsFlat(t,e,i,s,r,a){let o=i[s],c=i[s+1],l=i[s+2],u=i[s+3],m=r[a],h=r[a+1],d=r[a+2],p=r[a+3];return t[e]=o*p+u*m+c*d-l*h,t[e+1]=c*p+u*h+l*m-o*d,t[e+2]=l*p+u*d+o*h-c*m,t[e+3]=u*p-o*m-c*h-l*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,c=Math.sin,l=o(i/2),u=o(s/2),m=o(r/2),h=c(i/2),d=c(s/2),p=c(r/2);switch(a){case"XYZ":this._x=h*u*m+l*d*p,this._y=l*d*m-h*u*p,this._z=l*u*p+h*d*m,this._w=l*u*m-h*d*p;break;case"YXZ":this._x=h*u*m+l*d*p,this._y=l*d*m-h*u*p,this._z=l*u*p-h*d*m,this._w=l*u*m+h*d*p;break;case"ZXY":this._x=h*u*m-l*d*p,this._y=l*d*m+h*u*p,this._z=l*u*p+h*d*m,this._w=l*u*m-h*d*p;break;case"ZYX":this._x=h*u*m-l*d*p,this._y=l*d*m+h*u*p,this._z=l*u*p-h*d*m,this._w=l*u*m+h*d*p;break;case"YZX":this._x=h*u*m+l*d*p,this._y=l*d*m+h*u*p,this._z=l*u*p-h*d*m,this._w=l*u*m-h*d*p;break;case"XZY":this._x=h*u*m-l*d*p,this._y=l*d*m-h*u*p,this._z=l*u*p+h*d*m,this._w=l*u*m+h*d*p;break;default:Ot("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],s=e[4],r=e[8],a=e[1],o=e[5],c=e[9],l=e[2],u=e[6],m=e[10],h=i+o+m;if(h>0){let d=.5/Math.sqrt(h+1);this._w=.25/d,this._x=(u-c)*d,this._y=(r-l)*d,this._z=(a-s)*d}else if(i>o&&i>m){let d=2*Math.sqrt(1+i-o-m);this._w=(u-c)/d,this._x=.25*d,this._y=(s+a)/d,this._z=(r+l)/d}else if(o>m){let d=2*Math.sqrt(1+o-i-m);this._w=(r-l)/d,this._x=(s+a)/d,this._y=.25*d,this._z=(c+u)/d}else{let d=2*Math.sqrt(1+m-i-o);this._w=(a-s)/d,this._x=(r+l)/d,this._y=(c+u)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(jt(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,s=t._y,r=t._z,a=t._w,o=e._x,c=e._y,l=e._z,u=e._w;return this._x=i*u+a*o+s*l-r*c,this._y=s*u+a*c+r*o-i*l,this._z=r*u+a*l+i*c-s*o,this._w=a*u-i*o-s*c-r*l,this._onChangeCallback(),this}slerp(t,e){let i=t._x,s=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(i=-i,s=-s,r=-r,a=-a,o=-o);let c=1-e;if(o<.9995){let l=Math.acos(o),u=Math.sin(l);c=Math.sin(c*l)/u,e=Math.sin(e*l)/u,this._x=this._x*c+i*e,this._y=this._y*c+s*e,this._z=this._z*c+r*e,this._w=this._w*c+a*e,this._onChangeCallback()}else this._x=this._x*c+i*e,this._y=this._y*c+s*e,this._z=this._z*c+r*e,this._w=this._w*c+a*e,this.normalize();return this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},jc=class{constructor(t=0,e=0,i=0){this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Kl.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Kl.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,i=this.y,s=this.z,r=t.x,a=t.y,o=t.z,c=t.w,l=2*(a*s-o*i),u=2*(o*e-r*s),m=2*(r*i-a*e);return this.x=e+c*l+a*m-o*u,this.y=i+c*u+o*l-r*m,this.z=s+c*m+r*u-a*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=jt(this.x,t.x,e.x),this.y=jt(this.y,t.y,e.y),this.z=jt(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=jt(this.x,t,e),this.y=jt(this.y,t,e),this.z=jt(this.z,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(jt(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,s=t.y,r=t.z,a=e.x,o=e.y,c=e.z;return this.x=s*c-r*o,this.y=r*a-i*c,this.z=i*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return ko.copy(this).projectOnVector(t),this.sub(ko)}reflect(t){return this.sub(ko.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(jt(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};jc.prototype.isVector3=!0;var G=jc,ko=new G,Kl=new Un,tl=class{constructor(t,e,i,s,r,a,o,c,l){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,a,o,c,l)}set(t,e,i,s,r,a,o,c,l){let u=this.elements;return u[0]=t,u[1]=s,u[2]=o,u[3]=e,u[4]=r,u[5]=c,u[6]=i,u[7]=a,u[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,a=i[0],o=i[3],c=i[6],l=i[1],u=i[4],m=i[7],h=i[2],d=i[5],p=i[8],x=s[0],_=s[3],f=s[6],v=s[1],S=s[4],y=s[7],M=s[2],b=s[5],g=s[8];return r[0]=a*x+o*v+c*M,r[3]=a*_+o*S+c*b,r[6]=a*f+o*y+c*g,r[1]=l*x+u*v+m*M,r[4]=l*_+u*S+m*b,r[7]=l*f+u*y+m*g,r[2]=h*x+d*v+p*M,r[5]=h*_+d*S+p*b,r[8]=h*f+d*y+p*g,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],u=t[8];return e*a*u-e*o*l-i*r*u+i*o*c+s*r*l-s*a*c}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],u=t[8],m=u*a-o*l,h=o*c-u*r,d=l*r-a*c,p=e*m+i*h+s*d;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/p;return t[0]=m*x,t[1]=(s*l-u*i)*x,t[2]=(o*i-s*a)*x,t[3]=h*x,t[4]=(u*e-s*c)*x,t[5]=(s*r-o*e)*x,t[6]=d*x,t[7]=(i*c-l*e)*x,t[8]=(a*e-i*r)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,a,o){let c=Math.cos(r),l=Math.sin(r);return this.set(i*c,i*l,-i*(c*a+l*o)+a+t,-s*l,s*c,-s*(-l*a+c*o)+o+e,0,0,1),this}scale(t,e){return Pn("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Go.makeScale(t,e)),this}rotate(t){return Pn("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Go.makeRotation(-t)),this}translate(t,e){return Pn("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Go.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}};tl.prototype.isMatrix3=!0;var kt=tl,Go=new kt,Ql=new kt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),jl=new kt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Md(){let n={enabled:!0,workingColorSpace:Fs,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===he&&(s.r=Qn(s.r),s.g=Qn(s.g),s.b=Qn(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===he&&(s.r=rs(s.r),s.g=rs(s.g),s.b=rs(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===si?Os:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Fs]:{primaries:t,whitePoint:i,transfer:Os,toXYZ:Ql,fromXYZ:jl,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Ue},outputColorSpaceConfig:{drawingBufferColorSpace:Ue}},[Ue]:{primaries:t,whitePoint:i,transfer:he,toXYZ:Ql,fromXYZ:jl,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Ue}}}),n}var ne=Md();function Qn(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function rs(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var qi,aa=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{qi===void 0&&(qi=Bs("canvas")),qi.width=t.width,qi.height=t.height;let s=qi.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),i=qi}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Bs("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Qn(r[a]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(Qn(e[i]/255)*255):e[i]=Qn(e[i]);return{data:e,width:t.width,height:t.height}}else return Ot("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Sd=0,ls=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Sd++}),this.uuid=cr(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Vo(s[a].image)):r.push(Vo(s[a]))}else r=Vo(s);i.url=r}return e||(t.images[this.uuid]=i),i}};function Vo(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?aa.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(Ot("Texture: Unable to serialize Texture."),{})}var bd=0,Ho=new G,Xe=class n extends Nn{constructor(t=n.DEFAULT_IMAGE,e=n.DEFAULT_MAPPING,i=In,s=In,r=We,a=Gi,o=bn,c=je,l=n.DEFAULT_ANISOTROPY,u=si){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:bd++}),this.uuid=cr(),this.name="",this.source=new ls(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new Rt(0,0),this.repeat=new Rt(1,1),this.center=new Rt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new kt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Ho).x}get height(){return this.source.getSize(Ho).y}get depth(){return this.source.getSize(Ho).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let i=t[e];if(i===void 0){Ot(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Ot(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Lc)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Li:t.x=t.x-Math.floor(t.x);break;case In:t.x=t.x<0?0:1;break;case ia:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Li:t.y=t.y-Math.floor(t.y);break;case In:t.y=t.y<0?0:1;break;case ia:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Xe.DEFAULT_IMAGE=null,Xe.DEFAULT_MAPPING=Lc,Xe.DEFAULT_ANISOTROPY=1;var el=class{constructor(t=0,e=0,i=0,s=1){this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*i+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=jt(t.w,-1,1);this.w=2*Math.acos(e);let i=Math.sqrt(1-e*e);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/i,this.y=t.y/i,this.z=t.z/i),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r,c=t.elements,l=c[0],u=c[4],m=c[8],h=c[1],d=c[5],p=c[9],x=c[2],_=c[6],f=c[10];if(Math.abs(u-h)<.01&&Math.abs(m-x)<.01&&Math.abs(p-_)<.01){if(Math.abs(u+h)<.1&&Math.abs(m+x)<.1&&Math.abs(p+_)<.1&&Math.abs(l+d+f-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let S=(l+1)/2,y=(d+1)/2,M=(f+1)/2,b=(u+h)/4,g=(m+x)/4,w=(p+_)/4;return S>y&&S>M?S<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(S),s=b/i,r=g/i):y>M?y<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(y),i=b/s,r=w/s):M<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(M),i=g/r,s=w/r),this.set(i,s,r,e),this}let v=Math.sqrt((_-p)*(_-p)+(m-x)*(m-x)+(h-u)*(h-u));return Math.abs(v)<.001&&(v=1),this.x=(_-p)/v,this.y=(m-x)/v,this.z=(h-u)/v,this.w=Math.acos((l+d+f-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=jt(this.x,t.x,e.x),this.y=jt(this.y,t.y,e.y),this.z=jt(this.z,t.z,e.z),this.w=jt(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=jt(this.x,t,e),this.y=jt(this.y,t,e),this.z=jt(this.z,t,e),this.w=jt(this.w,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(jt(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};el.prototype.isVector4=!0;var _e=el,oa=class extends Nn{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:We,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new _e(0,0,t,e),this.scissorTest=!1,this.viewport=new _e(0,0,t,e),this.textures=[];let s=i.count;for(let r=0;r<s;r++)this.textures[r]=new Xe({width:t,height:e,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:We,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],c=o.images?o.images[0]:o.image;c.width=t,c.height=e,c.depth=i,o.isData3DTexture!==!0&&(o.isArrayTexture=c.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=i),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new ls(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},on=class extends oa{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},zs=class extends Xe{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=be,this.minFilter=be,this.wrapR=In,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}},ca=class extends Xe{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=be,this.minFilter=be,this.wrapR=In,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}},Na=class Na2{constructor(t,e,i,s,r,a,o,c,l,u,m,h,d,p,x,_){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,a,o,c,l,u,m,h,d,p,x,_)}set(t,e,i,s,r,a,o,c,l,u,m,h,d,p,x,_){let f=this.elements;return f[0]=t,f[4]=e,f[8]=i,f[12]=s,f[1]=r,f[5]=a,f[9]=o,f[13]=c,f[2]=l,f[6]=u,f[10]=m,f[14]=h,f[3]=d,f[7]=p,f[11]=x,f[15]=_,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Na2().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),i.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,i=t.elements,s=1/Yi.setFromMatrixColumn(t,0).length(),r=1/Yi.setFromMatrixColumn(t,1).length(),a=1/Yi.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*a,e[9]=i[9]*a,e[10]=i[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,s=t.y,r=t.z,a=Math.cos(i),o=Math.sin(i),c=Math.cos(s),l=Math.sin(s),u=Math.cos(r),m=Math.sin(r);if(t.order==="XYZ"){let h=a*u,d=a*m,p=o*u,x=o*m;e[0]=c*u,e[4]=-c*m,e[8]=l,e[1]=d+p*l,e[5]=h-x*l,e[9]=-o*c,e[2]=x-h*l,e[6]=p+d*l,e[10]=a*c}else if(t.order==="YXZ"){let h=c*u,d=c*m,p=l*u,x=l*m;e[0]=h+x*o,e[4]=p*o-d,e[8]=a*l,e[1]=a*m,e[5]=a*u,e[9]=-o,e[2]=d*o-p,e[6]=x+h*o,e[10]=a*c}else if(t.order==="ZXY"){let h=c*u,d=c*m,p=l*u,x=l*m;e[0]=h-x*o,e[4]=-a*m,e[8]=p+d*o,e[1]=d+p*o,e[5]=a*u,e[9]=x-h*o,e[2]=-a*l,e[6]=o,e[10]=a*c}else if(t.order==="ZYX"){let h=a*u,d=a*m,p=o*u,x=o*m;e[0]=c*u,e[4]=p*l-d,e[8]=h*l+x,e[1]=c*m,e[5]=x*l+h,e[9]=d*l-p,e[2]=-l,e[6]=o*c,e[10]=a*c}else if(t.order==="YZX"){let h=a*c,d=a*l,p=o*c,x=o*l;e[0]=c*u,e[4]=x-h*m,e[8]=p*m+d,e[1]=m,e[5]=a*u,e[9]=-o*u,e[2]=-l*u,e[6]=d*m+p,e[10]=h-x*m}else if(t.order==="XZY"){let h=a*c,d=a*l,p=o*c,x=o*l;e[0]=c*u,e[4]=-m,e[8]=l*u,e[1]=h*m+x,e[5]=a*u,e[9]=d*m-p,e[2]=p*m-d,e[6]=o*u,e[10]=x*m+h}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(wd,t,Td)}lookAt(t,e,i){let s=this.elements;return sn.subVectors(t,e),sn.lengthSq()===0&&(sn.z=1),sn.normalize(),li.crossVectors(i,sn),li.lengthSq()===0&&(Math.abs(i.z)===1?sn.x+=1e-4:sn.z+=1e-4,sn.normalize(),li.crossVectors(i,sn)),li.normalize(),br.crossVectors(sn,li),s[0]=li.x,s[4]=br.x,s[8]=sn.x,s[1]=li.y,s[5]=br.y,s[9]=sn.y,s[2]=li.z,s[6]=br.z,s[10]=sn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,a=i[0],o=i[4],c=i[8],l=i[12],u=i[1],m=i[5],h=i[9],d=i[13],p=i[2],x=i[6],_=i[10],f=i[14],v=i[3],S=i[7],y=i[11],M=i[15],b=s[0],g=s[4],w=s[8],E=s[12],C=s[1],L=s[5],U=s[9],I=s[13],D=s[2],B=s[6],V=s[10],P=s[14],z=s[3],O=s[7],H=s[11],j=s[15];return r[0]=a*b+o*C+c*D+l*z,r[4]=a*g+o*L+c*B+l*O,r[8]=a*w+o*U+c*V+l*H,r[12]=a*E+o*I+c*P+l*j,r[1]=u*b+m*C+h*D+d*z,r[5]=u*g+m*L+h*B+d*O,r[9]=u*w+m*U+h*V+d*H,r[13]=u*E+m*I+h*P+d*j,r[2]=p*b+x*C+_*D+f*z,r[6]=p*g+x*L+_*B+f*O,r[10]=p*w+x*U+_*V+f*H,r[14]=p*E+x*I+_*P+f*j,r[3]=v*b+S*C+y*D+M*z,r[7]=v*g+S*L+y*B+M*O,r[11]=v*w+S*U+y*V+M*H,r[15]=v*E+S*I+y*P+M*j,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],a=t[1],o=t[5],c=t[9],l=t[13],u=t[2],m=t[6],h=t[10],d=t[14],p=t[3],x=t[7],_=t[11],f=t[15],v=c*d-l*h,S=o*d-l*m,y=o*h-c*m,M=a*d-l*u,b=a*h-c*u,g=a*m-o*u;return e*(x*v-_*S+f*y)-i*(p*v-_*M+f*b)+s*(p*S-x*M+f*g)-r*(p*y-x*b+_*g)}determinantAffine(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[1],a=t[5],o=t[9],c=t[2],l=t[6],u=t[10];return e*(a*u-o*l)-i*(r*u-o*c)+s*(r*l-a*c)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],u=t[8],m=t[9],h=t[10],d=t[11],p=t[12],x=t[13],_=t[14],f=t[15],v=e*o-i*a,S=e*c-s*a,y=e*l-r*a,M=i*c-s*o,b=i*l-r*o,g=s*l-r*c,w=u*x-m*p,E=u*_-h*p,C=u*f-d*p,L=m*_-h*x,U=m*f-d*x,I=h*f-d*_,D=v*I-S*U+y*L+M*C-b*E+g*w;if(D===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let B=1/D;return t[0]=(o*I-c*U+l*L)*B,t[1]=(s*U-i*I-r*L)*B,t[2]=(x*g-_*b+f*M)*B,t[3]=(h*b-m*g-d*M)*B,t[4]=(c*C-a*I-l*E)*B,t[5]=(e*I-s*C+r*E)*B,t[6]=(_*y-p*g-f*S)*B,t[7]=(u*g-h*y+d*S)*B,t[8]=(a*U-o*C+l*w)*B,t[9]=(i*C-e*U-r*w)*B,t[10]=(p*b-x*y+f*v)*B,t[11]=(m*y-u*b-d*v)*B,t[12]=(o*E-a*L-c*w)*B,t[13]=(e*L-i*E+s*w)*B,t[14]=(x*S-p*M-_*v)*B,t[15]=(u*M-m*S+h*v)*B,this}scale(t){let e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),s=Math.sin(e),r=1-i,a=t.x,o=t.y,c=t.z,l=r*a,u=r*o;return this.set(l*a+i,l*o-s*c,l*c+s*o,0,l*o+s*c,u*o+i,u*c-s*a,0,l*c-s*o,u*c+s*a,r*c*c+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,a){return this.set(1,i,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){let s=this.elements,r=e._x,a=e._y,o=e._z,c=e._w,l=r+r,u=a+a,m=o+o,h=r*l,d=r*u,p=r*m,x=a*u,_=a*m,f=o*m,v=c*l,S=c*u,y=c*m,M=i.x,b=i.y,g=i.z;return s[0]=(1-(x+f))*M,s[1]=(d+y)*M,s[2]=(p-S)*M,s[3]=0,s[4]=(d-y)*b,s[5]=(1-(h+f))*b,s[6]=(_+v)*b,s[7]=0,s[8]=(p+S)*g,s[9]=(_-v)*g,s[10]=(1-(h+x))*g,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),e.identity(),this;let a=Yi.set(s[0],s[1],s[2]).length(),o=Yi.set(s[4],s[5],s[6]).length(),c=Yi.set(s[8],s[9],s[10]).length();r<0&&(a=-a),gn.copy(this);let l=1/a,u=1/o,m=1/c;return gn.elements[0]*=l,gn.elements[1]*=l,gn.elements[2]*=l,gn.elements[4]*=u,gn.elements[5]*=u,gn.elements[6]*=u,gn.elements[8]*=m,gn.elements[9]*=m,gn.elements[10]*=m,e.setFromRotationMatrix(gn),i.x=a,i.y=o,i.z=c,this}makePerspective(t,e,i,s,r,a,o=hn,c=!1){let l=this.elements,u=2*r/(e-t),m=2*r/(i-s),h=(e+t)/(e-t),d=(i+s)/(i-s),p,x;if(c)p=r/(a-r),x=a*r/(a-r);else if(o===hn)p=-(a+r)/(a-r),x=-2*a*r/(a-r);else if(o===os)p=-a/(a-r),x=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=u,l[4]=0,l[8]=h,l[12]=0,l[1]=0,l[5]=m,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=p,l[14]=x,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,i,s,r,a,o=hn,c=!1){let l=this.elements,u=2/(e-t),m=2/(i-s),h=-(e+t)/(e-t),d=-(i+s)/(i-s),p,x;if(c)p=1/(a-r),x=a/(a-r);else if(o===hn)p=-2/(a-r),x=-(a+r)/(a-r);else if(o===os)p=-1/(a-r),x=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=u,l[4]=0,l[8]=0,l[12]=h,l[1]=0,l[5]=m,l[9]=0,l[13]=d,l[2]=0,l[6]=0,l[10]=p,l[14]=x,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}};Na.prototype.isMatrix4=!0;var Me=Na,Yi=new G,gn=new Me,wd=new G(0,0,0),Td=new G(1,1,1),li=new G,br=new G,sn=new G,th=new Me,eh=new Un,jn=class n{constructor(t=0,e=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],c=s[1],l=s[5],u=s[9],m=s[2],h=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(jt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,d),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(h,l),this._z=0);break;case"YXZ":this._x=Math.asin(-jt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-m,r),this._z=0);break;case"ZXY":this._x=Math.asin(jt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-m,d),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-jt(m,-1,1)),Math.abs(m)<.9999999?(this._x=Math.atan2(h,d),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(jt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-u,l),this._y=Math.atan2(-m,r)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-jt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(h,l),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-u,d),this._y=0);break;default:Ot("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return th.makeRotationFromQuaternion(t),this.setFromRotationMatrix(th,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return eh.setFromEuler(this),this.setFromQuaternion(eh,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};jn.DEFAULT_ORDER="XYZ";var ks=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Ad=0,nh=new G,Zi=new Un,Yn=new Me,wr=new G,Rs=new G,Ed=new G,Cd=new Un,ih=new G(1,0,0),sh=new G(0,1,0),rh=new G(0,0,1),ah={type:"added"},Rd={type:"removed"},Ji={type:"childadded",child:null},Wo={type:"childremoved",child:null},Xo=!0,qo=!0,Je=class n extends Nn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Ad++}),this.uuid=cr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let t=new G,e=new jn,i=new Un,s=new G(1,1,1);function r(){i.setFromEuler(e,!1)}function a(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Me},normalMatrix:{value:new kt}}),this.matrix=new Me,this.matrixWorld=new Me,this.matrixAutoUpdate=Xo,this.matrixWorldAutoUpdate=qo,this.matrixWorldNeedsUpdate=!1,this.layers=new ks,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Zi.setFromAxisAngle(t,e),this.quaternion.multiply(Zi),this}rotateOnWorldAxis(t,e){return Zi.setFromAxisAngle(t,e),this.quaternion.premultiply(Zi),this}rotateX(t){return this.rotateOnAxis(ih,t)}rotateY(t){return this.rotateOnAxis(sh,t)}rotateZ(t){return this.rotateOnAxis(rh,t)}translateOnAxis(t,e){return nh.copy(t).applyQuaternion(this.quaternion),this.position.add(nh.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(ih,t)}translateY(t){return this.translateOnAxis(sh,t)}translateZ(t){return this.translateOnAxis(rh,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Yn.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?wr.copy(t):wr.set(t,e,i);let s=this.parent;this.updateWorldMatrix(!0,!1),Rs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Yn.lookAt(Rs,wr,this.up):Yn.lookAt(wr,Rs,this.up),this.quaternion.setFromRotationMatrix(Yn),s&&(Yn.extractRotation(s.matrixWorld),Zi.setFromRotationMatrix(Yn),this.quaternion.premultiply(Zi.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Ft("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(ah),Ji.child=t,this.dispatchEvent(Ji),Ji.child=null):Ft("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Rd),Wo.child=t,this.dispatchEvent(Wo),Wo.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Yn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Yn.multiply(t.parent.matrixWorld)),t.applyMatrix4(Yn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(ah),Ji.child=t,this.dispatchEvent(Ji),Ji.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){let a=this.children[i].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Rs,t,Ed),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Rs,Cd,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,i=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*i-r[8]*s,r[13]+=i-r[1]*e-r[5]*i-r[9]*s,r[14]+=s-r[2]*e-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e,i=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(i=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,i)}return i}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let c=o.shapes;if(Array.isArray(c))for(let l=0,u=c.length;l<u;l++){let m=c[l];r(t.shapes,m)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(r(t.materials,this.material[c]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let c=this.animations[o];s.animations.push(r(t.animations,c))}}if(e){let o=a(t.geometries),c=a(t.materials),l=a(t.textures),u=a(t.images),m=a(t.shapes),h=a(t.skeletons),d=a(t.animations),p=a(t.nodes);o.length>0&&(i.geometries=o),c.length>0&&(i.materials=c),l.length>0&&(i.textures=l),u.length>0&&(i.images=u),m.length>0&&(i.shapes=m),h.length>0&&(i.skeletons=h),d.length>0&&(i.animations=d),p.length>0&&(i.nodes=p)}return i.object=s,i;function a(o){let c=[];for(let l in o){let u=o[l];delete u.metadata,c.push(u)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let s=t.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Pn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Xo}static set DEFAULT_MATRIX_AUTO_UPDATE(t){Pn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Xo=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Pn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),qo}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){Pn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),qo=t}};Je.DEFAULT_UP=new G(0,1,0);var Ze=class extends Je{constructor(){super(),this.isGroup=!0,this.type="Group"}},Id={type:"move"},hs=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ze,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ze,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new G,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new G),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ze,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new G,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new G,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,a=null,o=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){a=!0;for(let x of t.hand.values()){let _=e.getJointPose(x,i),f=this._getHandJoint(l,x);_!==null&&(f.matrix.fromArray(_.transform.matrix),f.matrix.decompose(f.position,f.quaternion,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=_.radius),f.visible=_!==null}let u=l.joints["index-finger-tip"],m=l.joints["thumb-tip"],h=u.position.distanceTo(m.position),d=.02,p=.005;l.inputState.pinching&&h>d+p?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&h<=d-p&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Id)))}return o!==null&&(o.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new Ze;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},cu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},_n={h:0,s:0,l:0},Ei={h:0,s:0,l:0};function Yo(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<.16666666666666666?n+(t-n)*6*e:e<.5?t:e<.6666666666666666?n+(t-n)*6*(.6666666666666666-e):n}var Wt=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Ue){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ne.colorSpaceToWorking(this,e),this}setRGB(t,e,i,s=ne.workingColorSpace){return this.r=t,this.g=e,this.b=i,ne.colorSpaceToWorking(this,s),this}setHSL(t,e,i,s=ne.workingColorSpace){if(t=xd(t,1),e=jt(e,0,1),i=jt(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,a=2*i-r;this.r=Yo(a,r,t+1/3),this.g=Yo(a,r,t),this.b=Yo(a,r,t-1/3)}return ne.colorSpaceToWorking(this,s),this}setStyle(t,e=Ue){function i(r){r!==void 0&&parseFloat(r)<1&&Ot("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Ot("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);Ot("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Ue){let i=cu[t.toLowerCase()];return i!==void 0?this.setHex(i,e):Ot("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Qn(t.r),this.g=Qn(t.g),this.b=Qn(t.b),this}copyLinearToSRGB(t){return this.r=rs(t.r),this.g=rs(t.g),this.b=rs(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Ue){return ne.workingToColorSpace(ke.copy(this),t),Math.round(jt(ke.r*255,0,255))*65536+Math.round(jt(ke.g*255,0,255))*256+Math.round(jt(ke.b*255,0,255))}getHexString(t=Ue){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ne.workingColorSpace){ne.workingToColorSpace(ke.copy(this),e);let i=ke.r,s=ke.g,r=ke.b,a=Math.max(i,s,r),o=Math.min(i,s,r),c,l,u=(o+a)/2;if(o===a)c=0,l=0;else{let m=a-o;switch(l=u<=.5?m/(a+o):m/(2-a-o),a){case i:c=(s-r)/m+(s<r?6:0);break;case s:c=(r-i)/m+2;break;case r:c=(i-s)/m+4;break}c/=6}return t.h=c,t.s=l,t.l=u,t}getRGB(t,e=ne.workingColorSpace){return ne.workingToColorSpace(ke.copy(this),e),t.r=ke.r,t.g=ke.g,t.b=ke.b,t}getStyle(t=Ue){ne.workingToColorSpace(ke.copy(this),t);let e=ke.r,i=ke.g,s=ke.b;return t!==Ue?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(_n),this.setHSL(_n.h+t,_n.s+e,_n.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(_n),t.getHSL(Ei),_n.s===0&&(_n.h=Ei.h),Ei.s===0&&(Ei.h=_n.h);let i=zo(_n.h,Ei.h,e),s=zo(_n.s,Ei.s,e),r=zo(_n.l,Ei.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},ke=new Wt;Wt.NAMES=cu;var Di=class extends Je{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new jn,this.environmentIntensity=1,this.environmentRotation=new jn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},xn=new G,Zn=new G,Zo=new G,Jn=new G,$i=new G,Ki=new G,oh=new G,Jo=new G,$o=new G,Ko=new G,Qo=new _e,jo=new _e,tc=new _e,Gs=class n{constructor(t=new G,e=new G,i=new G){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),xn.subVectors(t,e),s.cross(xn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){xn.subVectors(s,e),Zn.subVectors(i,e),Zo.subVectors(t,e);let a=xn.dot(xn),o=xn.dot(Zn),c=xn.dot(Zo),l=Zn.dot(Zn),u=Zn.dot(Zo),m=a*l-o*o;if(m===0)return r.set(0,0,0),null;let h=1/m,d=(l*c-o*u)*h,p=(a*u-o*c)*h;return r.set(1-d-p,p,d)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,Jn)===null?!1:Jn.x>=0&&Jn.y>=0&&Jn.x+Jn.y<=1}static getInterpolation(t,e,i,s,r,a,o,c){return this.getBarycoord(t,e,i,s,Jn)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Jn.x),c.addScaledVector(a,Jn.y),c.addScaledVector(o,Jn.z),c)}static getInterpolatedAttribute(t,e,i,s,r,a){return Qo.setScalar(0),jo.setScalar(0),tc.setScalar(0),Qo.fromBufferAttribute(t,e),jo.fromBufferAttribute(t,i),tc.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(Qo,r.x),a.addScaledVector(jo,r.y),a.addScaledVector(tc,r.z),a}static isFrontFacing(t,e,i,s){return xn.subVectors(i,e),Zn.subVectors(t,e),xn.cross(Zn).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return xn.subVectors(this.c,this.b),Zn.subVectors(this.a,this.b),xn.cross(Zn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return n.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,r){return n.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,s=this.b,r=this.c,a,o;$i.subVectors(s,i),Ki.subVectors(r,i),Jo.subVectors(t,i);let c=$i.dot(Jo),l=Ki.dot(Jo);if(c<=0&&l<=0)return e.copy(i);$o.subVectors(t,s);let u=$i.dot($o),m=Ki.dot($o);if(u>=0&&m<=u)return e.copy(s);let h=c*m-u*l;if(h<=0&&c>=0&&u<=0&&c-u>0)return a=c/(c-u),e.copy(i).addScaledVector($i,a);Ko.subVectors(t,r);let d=$i.dot(Ko),p=Ki.dot(Ko);if(p>=0&&d<=p)return e.copy(r);let x=d*l-c*p;if(x<=0&&l>=0&&p<=0)return o=l/(l-p),e.copy(i).addScaledVector(Ki,o);let _=u*p-d*m;if(_<=0&&m-u>=0&&d-p>=0)return oh.subVectors(r,s),o=(m-u)/(m-u+(d-p)),e.copy(s).addScaledVector(oh,o);let f=1/(_+x+h);return a=x*f,o=h*f,e.copy(i).addScaledVector($i,a).addScaledVector(Ki,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Fn=class{constructor(t=new G(1/0,1/0,1/0),e=new G(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(vn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(vn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=vn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,vn):vn.fromBufferAttribute(r,a),vn.applyMatrix4(t.matrixWorld),this.expandByPoint(vn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Tr.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Tr.copy(i.boundingBox)),Tr.applyMatrix4(t.matrixWorld),this.union(Tr)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,vn),vn.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(Is),Ar.subVectors(this.max,Is),Qi.subVectors(t.a,Is),ji.subVectors(t.b,Is),ts.subVectors(t.c,Is),!ec(Pd,Qi,ji,ts,Ar)))return!1;hi.subVectors(ji,Qi),ui.subVectors(ts,ji),Ci.subVectors(Qi,ts);let e=[0,-hi.z,hi.y,0,-ui.z,ui.y,0,-Ci.z,Ci.y,hi.z,0,-hi.x,ui.z,0,-ui.x,Ci.z,0,-Ci.x,-hi.y,hi.x,0,-ui.y,ui.x,0,-Ci.y,Ci.x,0];return ec(e,Qi,ji,ts,Ar)?(Er.crossVectors(hi,ui),e=[Er.x,Er.y,Er.z],ec(e,Qi,ji,ts,Ar)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,vn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(vn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:($n[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),$n[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),$n[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),$n[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),$n[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),$n[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),$n[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),$n[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints($n),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},$n=[new G,new G,new G,new G,new G,new G,new G,new G],vn=new G,Tr=new Fn,Qi=new G,ji=new G,ts=new G,hi=new G,ui=new G,Ci=new G,Is=new G,Ar=new G,Er=new G,Ri=new G,Pd=[1,0,0,0,1,0,0,0,1];function ec(n,t,e,i,s){for(let r=0,a=n.length-3;r<=a;r+=3){Ri.fromArray(n,r);let o=s.x*Math.abs(Ri.x)+s.y*Math.abs(Ri.y)+s.z*Math.abs(Ri.z),c=t.dot(Ri),l=e.dot(Ri),u=i.dot(Ri);if(Math.max(-Math.max(c,l,u),Math.min(c,l,u))>o)return!1}return!0}var Ie=new G,Cr=new Rt,Ld=0,Ln=class extends Nn{constructor(t,e,i=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Ld++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=iu,this.updateRanges=[],this.gpuType=dn,this.version=0,this._normalizationScale=t!==void 0?qc(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)Cr.fromBufferAttribute(this,e),Cr.applyMatrix3(t),this.setXY(e,Cr.x,Cr.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)Ie.fromBufferAttribute(this,e),Ie.applyMatrix3(t),this.setXYZ(e,Ie.x,Ie.y,Ie.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)Ie.fromBufferAttribute(this,e),Ie.applyMatrix4(t),this.setXYZ(e,Ie.x,Ie.y,Ie.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Ie.fromBufferAttribute(this,e),Ie.applyNormalMatrix(t),this.setXYZ(e,Ie.x,Ie.y,Ie.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Ie.fromBufferAttribute(this,e),Ie.transformDirection(t),this.setXYZ(e,Ie.x,Ie.y,Ie.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,e,i){return this.normalized&&(i=this._normalize(i)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):vd(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):yd(t,this.array)}},Vs=class extends Ln{constructor(t,e,i){super(new Uint16Array(t),e,i)}},Hs=class extends Ln{constructor(t,e,i){super(new Uint32Array(t),e,i)}},me=class extends Ln{constructor(t,e,i){super(new Float32Array(t),e,i)}},Dd=new Fn,Ps=new G,nc=new G,us=class{constructor(t=new G,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):Dd.setFromPoints(t).getCenter(i);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Ps.subVectors(t,this.center);let e=Ps.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(Ps,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(nc.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Ps.copy(t.center).add(nc)),this.expandByPoint(Ps.copy(t.center).sub(nc))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Nd=0,ln=new Me,ic=new Je,es=new G,rn=new Fn,Ls=new Fn,Cn=new G,Rr=new G,Ir=new G,$e=class n extends Nn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Nd++}),this.uuid=cr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(md(t)?Hs:Vs)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new kt().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return ln.makeRotationFromQuaternion(t),this.applyMatrix4(ln),this}rotateX(t){return ln.makeRotationX(t),this.applyMatrix4(ln),this}rotateY(t){return ln.makeRotationY(t),this.applyMatrix4(ln),this}rotateZ(t){return ln.makeRotationZ(t),this.applyMatrix4(ln),this}translate(t,e,i){return ln.makeTranslation(t,e,i),this.applyMatrix4(ln),this}scale(t,e,i){return ln.makeScale(t,e,i),this.applyMatrix4(ln),this}lookAt(t){return ic.lookAt(t),ic.updateMatrix(),this.applyMatrix4(ic.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(es).negate(),this.translate(es.x,es.y,es.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new me(i,3))}else{let i=Math.min(t.length,e.count);for(let s=0;s<i;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&Ot("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Fn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Ft("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new G(-1/0,-1/0,-1/0),new G(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){let r=e[i];rn.setFromBufferAttribute(r),this.morphTargetsRelative?(Rr.addVectors(this.boundingBox.min,rn.min),Ir.addVectors(this.boundingBox.max,rn.max),this.boundingBox.expandByPoint(Rr),this.boundingBox.expandByPoint(Ir)):(this.boundingBox.expandByPoint(rn.min),this.boundingBox.expandByPoint(rn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Ft('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new us);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Ft("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new G,1/0);return}if(t){let i=this.boundingSphere.center;if(rn.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];Ls.setFromBufferAttribute(o),this.morphTargetsRelative?(Rr.addVectors(rn.min,Ls.min),Ir.addVectors(rn.max,Ls.max),rn.expandByPoint(Rr),rn.expandByPoint(Ir)):(rn.expandByPoint(Ls.min),rn.expandByPoint(Ls.max))}rn.getCenter(i);let s=0;for(let r=0,a=t.count;r<a;r++)Cn.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(Cn));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],c=this.morphTargetsRelative;for(let l=0,u=o.count;l<u;l++)Cn.fromBufferAttribute(o,l),c&&(es.fromBufferAttribute(t,l),Cn.add(es)),s=Math.max(s,i.distanceToSquared(Cn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Ft('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Ft("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,s=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==i.count)&&(a=new Ln(new Float32Array(4*i.count),4),this.setAttribute("tangent",a));let o=[],c=[],l=new Uint8Array(i.count);for(let E=0;E<i.count;E++)o[E]=new G,c[E]=new G;let u=new G,m=new G,h=new G,d=new Rt,p=new Rt,x=new Rt,_=new G,f=new G;function v(E,C,L){l[E]=l[C]=l[L]=1,u.fromBufferAttribute(i,E),m.fromBufferAttribute(i,C),h.fromBufferAttribute(i,L),d.fromBufferAttribute(r,E),p.fromBufferAttribute(r,C),x.fromBufferAttribute(r,L),m.sub(u),h.sub(u),p.sub(d),x.sub(d);let U=1/(p.x*x.y-x.x*p.y);isFinite(U)&&(_.copy(m).multiplyScalar(x.y).addScaledVector(h,-p.y).multiplyScalar(U),f.copy(h).multiplyScalar(p.x).addScaledVector(m,-x.x).multiplyScalar(U),o[E].add(_),o[C].add(_),o[L].add(_),c[E].add(f),c[C].add(f),c[L].add(f))}let S=this.groups;S.length===0&&(S=[{start:0,count:t.count}]);for(let E=0,C=S.length;E<C;++E){let L=S[E],U=L.start,I=L.count;for(let D=U,B=Math.min(t.count,U+I);D<B;D+=3)v(t.getX(D+0),t.getX(D+1),t.getX(D+2))}let y=new G,M=new G,b=new G,g=new G;function w(E){b.fromBufferAttribute(s,E),g.copy(b);let C=o[E];y.copy(C),y.sub(b.multiplyScalar(b.dot(C))).normalize(),y.lengthSq()===0&&(Math.abs(g.x)<.9?y.set(1,0,0):y.set(0,1,0),y.crossVectors(g,y).normalize()),M.crossVectors(g,C);let U=M.dot(c[E])<0?-1:1;a.setXYZW(E,y.x,y.y,y.z,U)}for(let E=0,C=i.count;E<C;++E)l[E]&&w(E);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==e.count)i=new Ln(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let h=0,d=i.count;h<d;h++)i.setXYZ(h,0,0,0);let s=new G,r=new G,a=new G,o=new G,c=new G,l=new G,u=new G,m=new G;if(t)for(let h=0,d=t.count;h<d;h+=3){let p=t.getX(h+0),x=t.getX(h+1),_=t.getX(h+2);s.fromBufferAttribute(e,p),r.fromBufferAttribute(e,x),a.fromBufferAttribute(e,_),u.subVectors(a,r),m.subVectors(s,r),u.cross(m),o.fromBufferAttribute(i,p),c.fromBufferAttribute(i,x),l.fromBufferAttribute(i,_),o.add(u),c.add(u),l.add(u),i.setXYZ(p,o.x,o.y,o.z),i.setXYZ(x,c.x,c.y,c.z),i.setXYZ(_,l.x,l.y,l.z)}else for(let h=0,d=e.count;h<d;h+=3)s.fromBufferAttribute(e,h+0),r.fromBufferAttribute(e,h+1),a.fromBufferAttribute(e,h+2),u.subVectors(a,r),m.subVectors(s,r),u.cross(m),i.setXYZ(h+0,u.x,u.y,u.z),i.setXYZ(h+1,u.x,u.y,u.z),i.setXYZ(h+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)Cn.fromBufferAttribute(t,e),Cn.normalize(),t.setXYZ(e,Cn.x,Cn.y,Cn.z)}toNonIndexed(){function t(o,c){let l=o.array,u=o.itemSize,m=o.normalized,h=new l.constructor(c.length*u),d=0,p=0;for(let x=0,_=c.length;x<_;x++){o.isInterleavedBufferAttribute?d=c[x]*o.data.stride+o.offset:d=c[x]*u;for(let f=0;f<u;f++)h[p++]=l[d++]}return new Ln(h,u,m)}if(this.index===null)return Ot("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new n,i=this.index.array,s=this.attributes;for(let o in s){let c=s[o],l=t(c,i);e.setAttribute(o,l)}let r=this.morphAttributes;for(let o in r){let c=[],l=r[o];for(let u=0,m=l.length;u<m;u++){let h=l[u],d=t(h,i);c.push(d)}e.morphAttributes[o]=c}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,c=a.length;o<c;o++){let l=a[o];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let c in i){let l=i[c];t.data.attributes[c]=l.toJSON(t.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],u=[];for(let m=0,h=l.length;m<h;m++){let d=l[m];u.push(d.toJSON(t.data))}u.length>0&&(s[c]=u,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let s=t.attributes;for(let l in s){let u=s[l];this.setAttribute(l,u.clone(e))}let r=t.morphAttributes;for(let l in r){let u=[],m=r[l];for(let h=0,d=m.length;h<d;h++)u.push(m[h].clone(e));this.morphAttributes[l]=u}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let l=0,u=a.length;l<u;l++){let m=a[l];this.addGroup(m.start,m.count,m.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},sc=new G,Ud=new G,Fd=new kt,yn=class{constructor(t=new G(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let s=sc.subVectors(i,e).cross(Ud.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,i=!0){let s=t.delta(sc),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return i===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||Fd.getNormalMatrix(t),s=this.coplanarPoint(sc).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},Od=0,fi=class extends Nn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Od++}),this.uuid=cr(),this.name="",this.type="Material",this.blending=ms,this.side=yi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Sc,this.blendDst=bc,this.blendEquation=ki,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Wt(0,0,0),this.blendAlpha=0,this.depthFunc=as,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Kh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Jr,this.stencilZFail=Jr,this.stencilZPass=Jr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){Ot(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Ot(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let a=[];for(let o in r){let c=r[o];delete c.metadata,a.push(c)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Wt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(i=>new yn().fromJSON(i))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let i=t.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new Rt().fromArray(i)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Rt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},Kn=new G,rc=new G,Pr=new G,Lr=new G,la=class{constructor(t=new G,e=new G(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Kn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Kn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Kn.copy(this.origin).addScaledVector(this.direction,e),Kn.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){rc.copy(t).add(e).multiplyScalar(.5),Pr.copy(e).sub(t).normalize(),Lr.copy(this.origin).sub(rc);let r=t.distanceTo(e)*.5,a=-this.direction.dot(Pr),o=Lr.dot(this.direction),c=-Lr.dot(Pr),l=Lr.lengthSq(),u=Math.abs(1-a*a),m,h,d,p;if(u>0)if(m=a*c-o,h=a*o-c,p=r*u,m>=0)if(h>=-p)if(h<=p){let x=1/u;m*=x,h*=x,d=m*(m+a*h+2*o)+h*(a*m+h+2*c)+l}else h=r,m=Math.max(0,-(a*h+o)),d=-m*m+h*(h+2*c)+l;else h=-r,m=Math.max(0,-(a*h+o)),d=-m*m+h*(h+2*c)+l;else h<=-p?(m=Math.max(0,-(-a*r+o)),h=m>0?-r:Math.min(Math.max(-r,-c),r),d=-m*m+h*(h+2*c)+l):h<=p?(m=0,h=Math.min(Math.max(-r,-c),r),d=h*(h+2*c)+l):(m=Math.max(0,-(a*r+o)),h=m>0?r:Math.min(Math.max(-r,-c),r),d=-m*m+h*(h+2*c)+l);else h=a>0?-r:r,m=Math.max(0,-(a*h+o)),d=-m*m+h*(h+2*c)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,m),s&&s.copy(rc).addScaledVector(Pr,h),d}intersectSphere(t,e){if(t.radius<0)return null;Kn.subVectors(t.center,this.origin);let i=Kn.dot(this.direction),s=Kn.dot(Kn)-i*i,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=i-a,c=i+a;return c<0?null:o<0?this.at(c,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,a,o,c,l=1/this.direction.x,u=1/this.direction.y,m=1/this.direction.z,h=this.origin;return l>=0?(i=(t.min.x-h.x)*l,s=(t.max.x-h.x)*l):(i=(t.max.x-h.x)*l,s=(t.min.x-h.x)*l),u>=0?(r=(t.min.y-h.y)*u,a=(t.max.y-h.y)*u):(r=(t.max.y-h.y)*u,a=(t.min.y-h.y)*u),i>a||r>s||((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),m>=0?(o=(t.min.z-h.z)*m,c=(t.max.z-h.z)*m):(o=(t.max.z-h.z)*m,c=(t.min.z-h.z)*m),i>c||o>s)||((o>i||i!==i)&&(i=o),(c<s||s!==s)&&(s=c),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,Kn)!==null}intersectTriangle(t,e,i,s,r){let a=this.origin,o=this.direction,c=o.x,l=o.y,u=o.z,m=t.x-a.x,h=t.y-a.y,d=t.z-a.z,p=e.x-a.x,x=e.y-a.y,_=e.z-a.z,f=i.x-a.x,v=i.y-a.y,S=i.z-a.z,y=Math.abs(c),M=Math.abs(l),b=Math.abs(u),g,w,E,C,L,U,I,D,B,V,P,z;if(y>=M&&y>=b?(E=c,U=m,B=p,z=f,c>=0?(g=l,w=u,C=h,L=d,I=x,D=_,V=v,P=S):(g=u,w=l,C=d,L=h,I=_,D=x,V=S,P=v)):M>=b?(E=l,U=h,B=x,z=v,l>=0?(g=u,w=c,C=d,L=m,I=_,D=p,V=S,P=f):(g=c,w=u,C=m,L=d,I=p,D=_,V=f,P=S)):(E=u,U=d,B=_,z=S,u>=0?(g=c,w=l,C=m,L=h,I=p,D=x,V=f,P=v):(g=l,w=c,C=h,L=m,I=x,D=p,V=v,P=f)),E===0)return null;let O=g/E,H=w/E,j=1/E,tt=C-O*U,St=L-H*U,Z=I-O*B,et=D-H*B,at=V-O*z,mt=P-H*z,rt=at*et-mt*Z,Mt=tt*mt-St*at,$t=Z*St-et*tt;if(s){if(rt<0||Mt<0||$t<0)return null}else if((rt<0||Mt<0||$t<0)&&(rt>0||Mt>0||$t>0))return null;let bt=rt+Mt+$t;if(bt===0)return null;let Vt=j*(rt*U+Mt*B+$t*z);return(bt>0?Vt<0:Vt>0)?null:this.at(Vt/bt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ds=class extends fi{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Wt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new jn,this.combine=wc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},ch=new Me,Ii=new la,Dr=new us,lh=new G,Nr=new G,Ur=new G,Fr=new G,hh=new G,uh=new G,dh=new G,Or=new Rt,Br=new Rt,zr=new Rt,ac=new _e,kr=new _e,fh=new G,Gr=new G,Ke=class extends Je{constructor(t=new $e,e=new ds){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,i){let s=this.geometry,r=s.attributes[t],a=s.morphAttributes[t],o=s.morphTargetsRelative;i.fromBufferAttribute(r,e);let c=this.morphTargetInfluences;if(a&&c){kr.setScalar(0);for(let l=0,u=a.length;l<u;l++){let m=c[l];m!==0&&(ac.fromBufferAttribute(a[l],e),o?kr.addScaledVector(ac,m):kr.addScaledVector(ac.sub(i),m))}i.add(kr)}return i}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Dr.copy(i.boundingSphere),Dr.applyMatrix4(r),Ii.copy(t.ray).recast(t.near),!(Dr.containsPoint(Ii.origin)===!1&&(Ii.intersectSphere(Dr,lh)===null||Ii.origin.distanceToSquared(lh)>(t.far-t.near)**2))&&(ch.copy(r).invert(),Ii.copy(t.ray).applyMatrix4(ch),!(i.boundingBox!==null&&Ii.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,Ii)))}_computeIntersections(t,e,i){let s,r=this.geometry,a=this.material,o=r.index,c=r.attributes.position,l=r.attributes.uv,u=r.attributes.uv1,m=r.attributes.normal,h=r.groups,d=r.drawRange;if(o!==null)if(Array.isArray(a))for(let p=0,x=h.length;p<x;p++){let _=h[p],f=a[_.materialIndex],v=Math.max(_.start,d.start),S=Math.min(o.count,Math.min(_.start+_.count,d.start+d.count));for(let y=v,M=S;y<M;y+=3){let b=o.getX(y),g=o.getX(y+1),w=o.getX(y+2);s=Vr(this,f,t,i,l,u,m,b,g,w),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=_.materialIndex,e.push(s))}}else{let p=Math.max(0,d.start),x=Math.min(o.count,d.start+d.count);for(let _=p,f=x;_<f;_+=3){let v=o.getX(_),S=o.getX(_+1),y=o.getX(_+2);s=Vr(this,a,t,i,l,u,m,v,S,y),s&&(s.faceIndex=Math.floor(_/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(a))for(let p=0,x=h.length;p<x;p++){let _=h[p],f=a[_.materialIndex],v=Math.max(_.start,d.start),S=Math.min(c.count,Math.min(_.start+_.count,d.start+d.count));for(let y=v,M=S;y<M;y+=3){let b=y,g=y+1,w=y+2;s=Vr(this,f,t,i,l,u,m,b,g,w),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=_.materialIndex,e.push(s))}}else{let p=Math.max(0,d.start),x=Math.min(c.count,d.start+d.count);for(let _=p,f=x;_<f;_+=3){let v=_,S=_+1,y=_+2;s=Vr(this,a,t,i,l,u,m,v,S,y),s&&(s.faceIndex=Math.floor(_/3),e.push(s))}}}};function Bd(n,t,e,i,s,r,a,o){let c;if(t.side===qe?c=i.intersectTriangle(a,r,s,!0,o):c=i.intersectTriangle(s,r,a,t.side===yi,o),c===null)return null;Gr.copy(o),Gr.applyMatrix4(n.matrixWorld);let l=e.ray.origin.distanceTo(Gr);return l<e.near||l>e.far?null:{distance:l,point:Gr.clone(),object:n}}function Vr(n,t,e,i,s,r,a,o,c,l){n.getVertexAttribute("position",o,Nr),n.getVertexAttribute("position",c,Ur),n.getVertexAttribute("position",l,Fr);let u=Bd(n,t,e,i,Nr,Ur,Fr,fh);if(u){let m=new G;Gs.getBarycoord(fh,Nr,Ur,Fr,m),s&&(n.getVertexAttribute("uv",o,Or),n.getVertexAttribute("uv",c,Br),n.getVertexAttribute("uv",l,zr),u.uv=new Rt().addScaledVector(Or,m.x).addScaledVector(Br,m.y).addScaledVector(zr,m.z)),r&&(n.getVertexAttribute("uv1",o,Or),n.getVertexAttribute("uv1",c,Br),n.getVertexAttribute("uv1",l,zr),u.uv1=new Rt().addScaledVector(Or,m.x).addScaledVector(Br,m.y).addScaledVector(zr,m.z)),a&&(n.getVertexAttribute("normal",o,hh),n.getVertexAttribute("normal",c,uh),n.getVertexAttribute("normal",l,dh),u.normal=new G().addScaledVector(hh,m.x).addScaledVector(uh,m.y).addScaledVector(dh,m.z),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));let h={a:o,b:c,c:l,normal:new G,materialIndex:0};Gs.getNormal(Nr,Ur,Fr,h.normal),u.face=h,u.barycoord=m}return u}var ha=class extends Xe{constructor(t=null,e=1,i=1,s,r,a,o,c,l=be,u=be,m,h){super(null,a,o,c,l,u,s,r,m,h),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Pi=new us,zd=new Rt(.5,.5),Hr=new G,pi=class{constructor(t=new yn,e=new yn,i=new yn,s=new yn,r=new yn,a=new yn){this.planes=[t,e,i,s,r,a]}set(t,e,i,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(i),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=hn,i=!1){let s=this.planes,r=t.elements,a=r[0],o=r[1],c=r[2],l=r[3],u=r[4],m=r[5],h=r[6],d=r[7],p=r[8],x=r[9],_=r[10],f=r[11],v=r[12],S=r[13],y=r[14],M=r[15];if(s[0].setComponents(l-a,d-u,f-p,M-v).normalize(),s[1].setComponents(l+a,d+u,f+p,M+v).normalize(),s[2].setComponents(l+o,d+m,f+x,M+S).normalize(),s[3].setComponents(l-o,d-m,f-x,M-S).normalize(),i)s[4].setComponents(c,h,_,y).normalize(),s[5].setComponents(l-c,d-h,f-_,M-y).normalize();else if(s[4].setComponents(l-c,d-h,f-_,M-y).normalize(),e===hn)s[5].setComponents(l+c,d+h,f+_,M+y).normalize();else if(e===os)s[5].setComponents(c,h,_,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Pi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Pi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Pi)}intersectsSprite(t){Pi.center.set(0,0,0);let e=zd.distanceTo(t.center);return Pi.radius=.7071067811865476+e,Pi.applyMatrix4(t.matrixWorld),this.intersectsSphere(Pi)}intersectsSphere(t){let e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let s=e[i];if(Hr.x=s.normal.x>0?t.max.x:t.min.x,Hr.y=s.normal.y>0?t.max.y:t.min.y,Hr.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Hr)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},ph=new Me,ua=class n{constructor(){this.coordinateSystem=hn,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,i=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];ph.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[s]===void 0&&(i[s]=new pi),i[s].setFromProjectionMatrix(ph,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,i=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new pi),e[s].copy(i[s]);return this._count=t._count,this}clone(){return new n().copy(this)}},Ws=class extends Xe{constructor(t=[],e=ii,i,s,r,a,o,c,l,u){super(t,e,i,s,r,a,o,c,l,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Xs=class extends Xe{constructor(t,e,i,s,r,a,o,c,l){super(t,e,i,s,r,a,o,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},ti=class extends Xe{constructor(t,e,i=Mn,s,r,a,o=be,c=be,l,u=Dn,m=1){if(u!==Dn&&u!==kn)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let h={width:t,height:e,depth:m};super(h,s,r,a,o,c,u,i,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new ls(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},qs=class extends ti{constructor(t,e=Mn,i=ii,s,r,a=be,o=be,c,l=Dn){let u={width:t,height:t,depth:1},m=[u,u,u,u,u,u];super(t,t,e,i,s,r,a,o,c,l),this.image=m,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Ys=class extends Xe{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},mi=class n extends $e{constructor(t=1,e=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let c=[],l=[],u=[],m=[],h=0,d=0;p("z","y","x",-1,-1,i,e,t,a,r,0),p("z","y","x",1,-1,i,e,-t,a,r,1),p("x","z","y",1,1,t,i,e,s,a,2),p("x","z","y",1,-1,t,i,-e,s,a,3),p("x","y","z",1,-1,t,e,i,s,r,4),p("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(c),this.setAttribute("position",new me(l,3)),this.setAttribute("normal",new me(u,3)),this.setAttribute("uv",new me(m,2));function p(x,_,f,v,S,y,M,b,g,w,E){let C=y/g,L=M/w,U=y/2,I=M/2,D=b/2,B=g+1,V=w+1,P=0,z=0,O=new G;for(let H=0;H<V;H++){let j=H*L-I;for(let tt=0;tt<B;tt++){let St=tt*C-U;O[x]=St*v,O[_]=j*S,O[f]=D,l.push(O.x,O.y,O.z),O[x]=0,O[_]=0,O[f]=b>0?1:-1,u.push(O.x,O.y,O.z),m.push(tt/g),m.push(1-H/w),P+=1}}for(let H=0;H<w;H++)for(let j=0;j<g;j++){let tt=h+j+B*H,St=h+j+B*(H+1),Z=h+(j+1)+B*(H+1),et=h+(j+1)+B*H;c.push(tt,St,et),c.push(St,Z,et),z+=6}o.addGroup(d,z,E),d+=z,h+=P}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},Ni=class n extends $e{constructor(t=1,e=1,i=1,s=32,r=1,a=!1,o=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let u=[],m=[],h=[],d=[],p=0,x=[],_=i/2,f=0;v(),a===!1&&(t>0&&S(!0),e>0&&S(!1)),this.setIndex(u),this.setAttribute("position",new me(m,3)),this.setAttribute("normal",new me(h,3)),this.setAttribute("uv",new me(d,2));function v(){let y=new G,M=new G,b=0,g=(e-t)/i;for(let w=0;w<=r;w++){let E=[],C=w/r,L=C*(e-t)+t;for(let U=0;U<=s;U++){let I=U/s,D=I*c+o,B=Math.sin(D),V=Math.cos(D);M.x=L*B,M.y=-C*i+_,M.z=L*V,m.push(M.x,M.y,M.z),y.set(B,g,V).normalize(),h.push(y.x,y.y,y.z),d.push(I,1-C),E.push(p++)}x.push(E)}for(let w=0;w<s;w++)for(let E=0;E<r;E++){let C=x[E][w],L=x[E+1][w],U=x[E+1][w+1],I=x[E][w+1];(t>0||E!==0)&&(u.push(C,L,I),b+=3),(e>0||E!==r-1)&&(u.push(L,U,I),b+=3)}l.addGroup(f,b,0),f+=b}function S(y){let M=p,b=new Rt,g=new G,w=0,E=y===!0?t:e,C=y===!0?1:-1;for(let U=1;U<=s;U++)m.push(0,_*C,0),h.push(0,C,0),d.push(.5,.5),p++;let L=p;for(let U=0;U<=s;U++){let D=U/s*c+o,B=Math.cos(D),V=Math.sin(D);g.x=E*V,g.y=_*C,g.z=E*B,m.push(g.x,g.y,g.z),h.push(0,C,0),b.x=B*.5+.5,b.y=V*.5*C+.5,d.push(b.x,b.y),p++}for(let U=0;U<s;U++){let I=M+U,D=L+U;y===!0?u.push(D,D+1,I):u.push(D+1,D,I),w+=3}l.addGroup(f,w,y===!0?1:2),f+=w}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},un=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Ot("Curve: .getPoint() not implemented.")}getPointAt(t,e){let i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],i,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)i=this.getPoint(a/t),r+=i.distanceTo(s),e.push(r),s=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let i=this.getLengths(),s=0,r=i.length,a;e?a=e:a=t*i[r-1];let o=0,c=r-1,l;for(;o<=c;)if(s=Math.floor(o+(c-o)/2),l=i[s]-a,l<0)o=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,i[s]===a)return s/(r-1);let u=i[s],h=i[s+1]-u,d=(a-u)/h;return(s+d)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),c=e||(a.isVector2?new Rt:new G);return c.copy(o).sub(a).normalize(),c}getTangentAt(t,e){let i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e=!1){let i=new G,s=[],r=[],a=[],o=new G,c=new Me;for(let d=0;d<=t;d++){let p=d/t;s[d]=this.getTangentAt(p,new G)}r[0]=new G,a[0]=new G;let l=Number.MAX_VALUE,u=Math.abs(s[0].x),m=Math.abs(s[0].y),h=Math.abs(s[0].z);u<=l&&(l=u,i.set(1,0,0)),m<=l&&(l=m,i.set(0,1,0)),h<=l&&i.set(0,0,1),o.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let d=1;d<=t;d++){if(r[d]=r[d-1].clone(),a[d]=a[d-1].clone(),o.crossVectors(s[d-1],s[d]),o.length()>Number.EPSILON){o.normalize();let p=Math.acos(jt(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(c.makeRotationAxis(o,p))}a[d].crossVectors(s[d],r[d])}if(e===!0){let d=Math.acos(jt(r[0].dot(r[t]),-1,1));d/=t,s[0].dot(o.crossVectors(r[0],r[t]))>0&&(d=-d);for(let p=1;p<=t;p++)r[p].applyMatrix4(c.makeRotationAxis(s[p],d*p)),a[p].crossVectors(s[p],r[p])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},Zs=class extends un{constructor(t=0,e=0,i=1,s=1,r=0,a=Math.PI*2,o=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=c}getPoint(t,e=new Rt){let i=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+t*r,c=this.aX+this.xRadius*Math.cos(o),l=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let u=Math.cos(this.aRotation),m=Math.sin(this.aRotation),h=c-this.aX,d=l-this.aY;c=h*u-d*m+this.aX,l=h*m+d*u+this.aY}return i.set(c,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},da=class extends Zs{constructor(t,e,i,s,r,a){super(t,e,i,i,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function Yc(){let n=0,t=0,e=0,i=0;function s(r,a,o,c){n=r,t=o,e=-3*r+3*a-2*o-c,i=2*r-2*a+o+c}return{initCatmullRom:function(r,a,o,c,l){s(a,o,l*(o-r),l*(c-a))},initNonuniformCatmullRom:function(r,a,o,c,l,u,m){let h=(a-r)/l-(o-r)/(l+u)+(o-a)/u,d=(o-a)/u-(c-a)/(u+m)+(c-o)/m;h*=u,d*=u,s(a,o,h,d)},calc:function(r){let a=r*r,o=a*r;return n+t*r+e*a+i*o}}}var mh=new G,gh=new G,oc=new Yc,cc=new Yc,lc=new Yc,ei=class extends un{constructor(t=[],e=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=s}getPoint(t,e=new G){let i=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t,o=Math.floor(a),c=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:c===0&&o===r-1&&(o=r-2,c=1);let l,u;this.closed||o>0?l=s[(o-1)%r]:(gh.subVectors(s[0],s[1]).add(s[0]),l=gh);let m=s[o%r],h=s[(o+1)%r];if(this.closed||o+2<r?u=s[(o+2)%r]:(mh.subVectors(s[r-1],s[r-2]).add(s[r-1]),u=mh),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,p=Math.pow(l.distanceToSquared(m),d),x=Math.pow(m.distanceToSquared(h),d),_=Math.pow(h.distanceToSquared(u),d);x<1e-4&&(x=1),p<1e-4&&(p=x),_<1e-4&&(_=x),oc.initNonuniformCatmullRom(l.x,m.x,h.x,u.x,p,x,_),cc.initNonuniformCatmullRom(l.y,m.y,h.y,u.y,p,x,_),lc.initNonuniformCatmullRom(l.z,m.z,h.z,u.z,p,x,_)}else this.curveType==="catmullrom"&&(oc.initCatmullRom(l.x,m.x,h.x,u.x,this.tension),cc.initCatmullRom(l.y,m.y,h.y,u.y,this.tension),lc.initCatmullRom(l.z,m.z,h.z,u.z,this.tension));return i.set(oc.calc(c),cc.calc(c),lc.calc(c)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new G().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function _h(n,t,e,i,s){let r=(i-t)*.5,a=(s-e)*.5,o=n*n,c=n*o;return(2*e-2*i+r+a)*c+(-3*e+3*i-2*r-a)*o+r*n+e}function kd(n,t){let e=1-n;return e*e*t}function Gd(n,t){return 2*(1-n)*n*t}function Vd(n,t){return n*n*t}function Ds(n,t,e,i){return kd(n,t)+Gd(n,e)+Vd(n,i)}function Hd(n,t){let e=1-n;return e*e*e*t}function Wd(n,t){let e=1-n;return 3*e*e*n*t}function Xd(n,t){return 3*(1-n)*n*n*t}function qd(n,t){return n*n*n*t}function Ns(n,t,e,i,s){return Hd(n,t)+Wd(n,e)+Xd(n,i)+qd(n,s)}var fa=class extends un{constructor(t=new Rt,e=new Rt,i=new Rt,s=new Rt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new Rt){let i=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(Ns(t,s.x,r.x,a.x,o.x),Ns(t,s.y,r.y,a.y,o.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},pa=class extends un{constructor(t=new G,e=new G,i=new G,s=new G){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new G){let i=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(Ns(t,s.x,r.x,a.x,o.x),Ns(t,s.y,r.y,a.y,o.y),Ns(t,s.z,r.z,a.z,o.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},ma=class extends un{constructor(t=new Rt,e=new Rt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new Rt){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new Rt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ga=class extends un{constructor(t=new G,e=new G){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new G){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new G){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},_a=class extends un{constructor(t=new Rt,e=new Rt,i=new Rt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new Rt){let i=e,s=this.v0,r=this.v1,a=this.v2;return i.set(Ds(t,s.x,r.x,a.x),Ds(t,s.y,r.y,a.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Js=class extends un{constructor(t=new G,e=new G,i=new G){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new G){let i=e,s=this.v0,r=this.v1,a=this.v2;return i.set(Ds(t,s.x,r.x,a.x),Ds(t,s.y,r.y,a.y),Ds(t,s.z,r.z,a.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},xa=class extends un{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new Rt){let i=e,s=this.points,r=(s.length-1)*t,a=Math.floor(r),o=r-a,c=s[a===0?a:a-1],l=s[a],u=s[a>s.length-2?s.length-1:a+1],m=s[a>s.length-3?s.length-1:a+2];return i.set(_h(o,c.x,l.x,u.x,m.x),_h(o,c.y,l.y,u.y,m.y)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new Rt().fromArray(s))}return this}},Yd=Object.freeze({__proto__:null,ArcCurve:da,CatmullRomCurve3:ei,CubicBezierCurve:fa,CubicBezierCurve3:pa,EllipseCurve:Zs,LineCurve:ma,LineCurve3:ga,QuadraticBezierCurve:_a,QuadraticBezierCurve3:Js,SplineCurve:xa}),$s=class n extends $e{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(i),c=Math.floor(s),l=o+1,u=c+1,m=t/o,h=e/c,d=[],p=[],x=[],_=[];for(let f=0;f<u;f++){let v=f*h-a;for(let S=0;S<l;S++){let y=S*m-r;p.push(y,-v,0),x.push(0,0,1),_.push(S/o),_.push(1-f/c)}}for(let f=0;f<c;f++)for(let v=0;v<o;v++){let S=v+l*f,y=v+l*(f+1),M=v+1+l*(f+1),b=v+1+l*f;d.push(S,y,b),d.push(y,M,b)}this.setIndex(d),this.setAttribute("position",new me(p,3)),this.setAttribute("normal",new me(x,3)),this.setAttribute("uv",new me(_,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.widthSegments,t.heightSegments)}},Ui=class n extends $e{constructor(t=1,e=32,i=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));let c=Math.min(a+o,Math.PI),l=0,u=[],m=new G,h=new G,d=[],p=[],x=[],_=[];for(let f=0;f<=i;f++){let v=[],S=f/i,y=a+S*o,M=t*Math.cos(y),b=Math.sqrt(t*t-M*M),g=0;f===0&&a===0?g=.5/e:f===i&&c===Math.PI&&(g=-.5/e);for(let w=0;w<=e;w++){let E=w/e,C=s+E*r;m.x=-b*Math.cos(C),m.y=M,m.z=b*Math.sin(C),p.push(m.x,m.y,m.z),h.copy(m).normalize(),x.push(h.x,h.y,h.z),_.push(E+g,1-S),v.push(l++)}u.push(v)}for(let f=0;f<i;f++)for(let v=0;v<e;v++){let S=u[f][v+1],y=u[f][v],M=u[f+1][v],b=u[f+1][v+1];(f!==0||a>0)&&d.push(S,y,b),(f!==i-1||c<Math.PI)&&d.push(y,M,b)}this.setIndex(d),this.setAttribute("position",new me(p,3)),this.setAttribute("normal",new me(x,3)),this.setAttribute("uv",new me(_,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}},Fi=class n extends $e{constructor(t=new Js(new G(-1,-1,0),new G(-1,1,0),new G(1,1,0)),e=64,i=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:i,radialSegments:s,closed:r};let a=t.computeFrenetFrames(e,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new G,c=new G,l=new Rt,u=new G,m=[],h=[],d=[],p=[];x(),this.setIndex(p),this.setAttribute("position",new me(m,3)),this.setAttribute("normal",new me(h,3)),this.setAttribute("uv",new me(d,2));function x(){for(let S=0;S<e;S++)_(S);_(r===!1?e:0),v(),f()}function _(S){u=t.getPointAt(S/e,u);let y=a.normals[S],M=a.binormals[S];for(let b=0;b<=s;b++){let g=b/s*Math.PI*2,w=Math.sin(g),E=-Math.cos(g);c.x=E*y.x+w*M.x,c.y=E*y.y+w*M.y,c.z=E*y.z+w*M.z,c.normalize(),h.push(c.x,c.y,c.z),o.x=u.x+i*c.x,o.y=u.y+i*c.y,o.z=u.z+i*c.z,m.push(o.x,o.y,o.z)}}function f(){for(let S=1;S<=e;S++)for(let y=1;y<=s;y++){let M=(s+1)*(S-1)+(y-1),b=(s+1)*S+(y-1),g=(s+1)*S+y,w=(s+1)*(S-1)+y;p.push(M,b,w),p.push(b,g,w)}}function v(){for(let S=0;S<=e;S++)for(let y=0;y<=s;y++)l.x=S/e,l.y=y/s,d.push(l.x,l.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this.tangents=t.tangents,this.normals=t.normals,this.binormals=t.binormals,this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new n(new Yd[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};function Hi(n){let t={};for(let e in n){t[e]={};for(let i in n[e]){let s=n[e][i];if(xh(s))s.isRenderTargetTexture?(Ot("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone();else if(Array.isArray(s))if(xh(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();t[e][i]=r}else t[e][i]=s.slice();else t[e][i]=s}}return t}function Ge(n){let t={};for(let e=0;e<n.length;e++){let i=Hi(n[e]);for(let s in i)t[s]=i[s]}return t}function xh(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function Zd(n){let t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function Zc(n){let t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ne.workingColorSpace}var lu={clone:Hi,merge:Ge},Jd=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,$d=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,On=class extends fi{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Jd,this.fragmentShader=$d,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Hi(t.uniforms),this.uniformsGroups=Zd(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let i in t.uniforms){let s=t.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=e[s.value]||null;break;case"c":this.uniforms[i].value=new Wt().setHex(s.value);break;case"v2":this.uniforms[i].value=new Rt().fromArray(s.value);break;case"v3":this.uniforms[i].value=new G().fromArray(s.value);break;case"v4":this.uniforms[i].value=new _e().fromArray(s.value);break;case"m3":this.uniforms[i].value=new kt().fromArray(s.value);break;case"m4":this.uniforms[i].value=new Me().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let i in t.extensions)this.extensions[i]=t.extensions[i];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},va=class extends On{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},gi=class extends fi{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Wt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Wt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=vo,this.normalScale=new Rt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new jn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},ya=class extends fi{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Jh,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Ma=class extends fi{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function ns(n,t){return!n||n.constructor===t?n:typeof t.BYTES_PER_ELEMENT=="number"?new t(n):Array.prototype.slice.call(n)}function Wr(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}var _i=class{constructor(t,e,i,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,s=e[i],r=e[i-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=i+2;;){if(s===void 0){if(t<r)break i;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(r=s,s=e[++i],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(i=2,r=o);for(let c=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===c)break;if(s=r,r=e[--i-1],t>=r)break t}a=i,i=0;break e}break n}for(;i<a;){let o=i+a>>>1;t<e[o]?a=o:i=o+1}if(s=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=i[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Sa=class extends _i{constructor(t,e,i,s){super(t,e,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:dc,endingEnd:dc}}intervalChanged_(t,e,i){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],c=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case fc:r=t,o=2*e-i;break;case pc:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=i}if(c===void 0)switch(this.getSettings_().endingEnd){case fc:a=t,c=2*i-e;break;case pc:a=1,c=i+s[1]-s[0];break;default:a=t-1,c=e}let l=(i-e)*.5,u=this.valueSize;this._weightPrev=l/(e-o),this._weightNext=l/(c-i),this._offsetPrev=r*u,this._offsetNext=a*u}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=t*o,l=c-o,u=this._offsetPrev,m=this._offsetNext,h=this._weightPrev,d=this._weightNext,p=(i-e)/(s-e),x=p*p,_=x*p,f=-h*_+2*h*x-h*p,v=(1+h)*_+(-1.5-2*h)*x+(-.5+h)*p+1,S=(-1-d)*_+(1.5+d)*x+.5*p,y=d*_-d*x;for(let M=0;M!==o;++M)r[M]=f*a[u+M]+v*a[l+M]+S*a[c+M]+y*a[m+M];return r}},ba=class extends _i{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=t*o,l=c-o,u=(i-e)/(s-e),m=1-u;for(let h=0;h!==o;++h)r[h]=a[l+h]*m+a[c+h]*u;return r}},wa=class extends _i{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Ta=class extends _i{interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=t*o,l=c-o,u=this.inTangents,m=this.outTangents;if(!u||!m){let p=(i-e)/(s-e),x=1-p;for(let _=0;_!==o;++_)r[_]=a[l+_]*x+a[c+_]*p;return r}let h=o*2,d=t-1;for(let p=0;p!==o;++p){let x=a[l+p],_=a[c+p],f=d*h+p*2,v=m[f],S=m[f+1],y=t*h+p*2,M=u[y],b=u[y+1],g=Qd(i,e,v,M,s);r[p]=hu(g,x,S,b,_)}return r}};function hu(n,t,e,i,s){let r=1-n;return r*r*r*t+3*r*r*n*e+3*r*n*n*i+n*n*n*s}function Kd(n,t,e,i,s){let r=1-n;return 3*r*r*(e-t)+6*r*n*(i-e)+3*n*n*(s-i)}function Qd(n,t,e,i,s){let r=(n-t)/(s-t);for(let a=0;a<8;a++){let o=hu(r,t,e,i,s)-n;if(Math.abs(o)<1e-10)break;let c=Kd(r,t,e,i,s);if(Math.abs(c)<1e-10)break;r=Math.max(0,Math.min(1,r-o/c))}return r}var cn=class{constructor(t,e,i,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=ns(e,this.TimeBufferType),this.values=ns(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:ns(t.times,Array),values:ns(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(i.interpolation=s),Wr(t.settings)&&(i.settings={inTangents:ns(t.settings.inTangents,Array),outTangents:ns(t.settings.outTangents,Array)})}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new wa(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new ba(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Sa(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Ta(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Us:e=this.InterpolantFactoryMethodDiscrete;break;case sa:e=this.InterpolantFactoryMethodLinear;break;case Zr:e=this.InterpolantFactoryMethodSmooth;break;case uc:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return Ot("KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Us;case this.InterpolantFactoryMethodLinear:return sa;case this.InterpolantFactoryMethodSmooth:return Zr;case this.InterpolantFactoryMethodBezier:return uc}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]+=t;Wr(this.settings)&&(vh(this.settings.inTangents,t),vh(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]*=t;Wr(this.settings)&&(yh(this.settings.inTangents,t),yh(this.settings.outTangents,t))}return this}trim(t,e){let i=this.times,s=i.length,r=0,a=s-1;for(;r!==s&&i[r]<t;)++r;for(;a!==-1&&i[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=i.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Ft("KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,s=this.values,r=i.length;r===0&&(Ft("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let c=i[o];if(typeof c=="number"&&isNaN(c)){Ft("KeyframeTrack: Time is not a valid number.",this,o,c),t=!1;break}if(a!==null&&a>c){Ft("KeyframeTrack: Out of order keys.",this,o,c,a),t=!1;break}a=c}if(s!==void 0&&_d(s))for(let o=0,c=s.length;o!==c;++o){let l=s[o];if(isNaN(l)){Ft("KeyframeTrack: Value is not a valid number.",this,o,l),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===Zr,r=t.length-1,a=1;for(let o=1;o<r;++o){let c=!1,l=t[o],u=t[o+1];if(l!==u&&(o!==1||l!==t[0]))if(s)c=!0;else{let m=o*i,h=m-i,d=m+i;for(let p=0;p!==i;++p){let x=e[m+p];if(x!==e[h+p]||x!==e[d+p]){c=!0;break}}}if(c){if(o!==a){t[a]=t[o];let m=o*i,h=a*i;for(let d=0;d!==i;++d)e[h+d]=e[m+d]}++a}}if(r>0){t[a]=t[r];for(let o=r*i,c=a*i,l=0;l!==i;++l)e[c+l]=e[o+l];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,s=new i(this.name,t,e);return s.createInterpolant=this.createInterpolant,Wr(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function vh(n,t){for(let e=0,i=n.length;e!==i;e+=2)n[e]+=t}function yh(n,t){for(let e=0,i=n.length;e!==i;e+=2)n[e]*=t}cn.prototype.ValueTypeName="",cn.prototype.TimeBufferType=Float32Array,cn.prototype.ValueBufferType=Float32Array,cn.prototype.DefaultInterpolation=sa;var xi=class extends cn{constructor(t,e,i){super(t,e,i)}};xi.prototype.ValueTypeName="bool",xi.prototype.ValueBufferType=Array,xi.prototype.DefaultInterpolation=Us,xi.prototype.InterpolantFactoryMethodLinear=void 0,xi.prototype.InterpolantFactoryMethodSmooth=void 0;var Aa=class extends cn{constructor(t,e,i,s){super(t,e,i,s)}};Aa.prototype.ValueTypeName="color";var Ea=class extends cn{constructor(t,e,i,s){super(t,e,i,s)}};Ea.prototype.ValueTypeName="number";var Ca=class extends _i{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=(i-e)/(s-e),l=t*o;for(let u=l+o;l!==u;l+=4)Un.slerpFlat(r,0,a,l-o,a,l,c);return r}},Ks=class extends cn{constructor(t,e,i,s){super(t,e,i,s)}InterpolantFactoryMethodLinear(t){return new Ca(this.times,this.values,this.getValueSize(),t)}};Ks.prototype.ValueTypeName="quaternion",Ks.prototype.InterpolantFactoryMethodSmooth=void 0;var vi=class extends cn{constructor(t,e,i){super(t,e,i)}};vi.prototype.ValueTypeName="string",vi.prototype.ValueBufferType=Array,vi.prototype.DefaultInterpolation=Us,vi.prototype.InterpolantFactoryMethodLinear=void 0,vi.prototype.InterpolantFactoryMethodSmooth=void 0;var Ra=class extends cn{constructor(t,e,i,s){super(t,e,i,s)}};Ra.prototype.ValueTypeName="vector";var Ia=class{constructor(t,e,i){let s=this,r=!1,a=0,o=0,c,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this._abortController=null,this.itemStart=function(u){o++,r===!1&&s.onStart!==void 0&&s.onStart(u,a,o),r=!0},this.itemEnd=function(u){a++,s.onProgress!==void 0&&s.onProgress(u,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),c?c(u):u},this.setURLModifier=function(u){return c=u,this},this.addHandler=function(u,m){return l.push(u,m),this},this.removeHandler=function(u){let m=l.indexOf(u);return m!==-1&&l.splice(m,2),this},this.getHandler=function(u){for(let m=0,h=l.length;m<h;m+=2){let d=l[m],p=l[m+1];if(d.global&&(d.lastIndex=0),d.test(u))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},uu=new Ia,Pa=class{constructor(t){this.manager=t!==void 0?t:uu,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let i=this;return new Promise(function(s,r){i.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Pa.DEFAULT_MATERIAL_NAME="__DEFAULT";var Qs=class extends Je{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Wt(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},Oi=class extends Qs{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Je.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Wt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},hc=new Me,Mh=new G,Sh=new G,La=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Rt(512,512),this.mapType=je,this.map=null,this.mapPass=null,this.matrix=new Me,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new pi,this._frameExtents=new Rt(1,1),this._viewportCount=1,this._viewports=[new _e(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;Mh.setFromMatrixPosition(t.matrixWorld),e.position.copy(Mh),Sh.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Sh),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,i,s){hc.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),i.setFromProjectionMatrix(hc,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,c=s?s.x/r.x:0,l=s?s.y/r.y:0;t.coordinateSystem===os||t.reversedDepth?e.set(.5*a,0,0,.5*a+c,0,.5*o,0,.5*o+l,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+c,0,.5*o,0,.5*o+l,0,0,.5,.5,0,0,0,1),e.multiply(hc)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},Xr=new G,qr=new Un,Rn=new G,js=class extends Je{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Me,this.projectionMatrix=new Me,this.projectionMatrixInverse=new Me,this.coordinateSystem=hn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Xr,qr,Rn),Rn.x===1&&Rn.y===1&&Rn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Xr,qr,Rn.set(1,1,1)).invert()}updateWorldMatrix(t,e,i=!1){let s=super.updateWorldMatrix(t,e,i);return this.matrixWorld.decompose(Xr,qr,Rn),Rn.x===1&&Rn.y===1&&Rn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Xr,qr,Rn.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},di=new G,bh=new Rt,wh=new Rt,an=class extends js{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=ra*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Bo*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return ra*2*Math.atan(Math.tan(Bo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){di.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(di.x,di.y).multiplyScalar(-t/di.z),di.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(di.x,di.y).multiplyScalar(-t/di.z)}getViewSize(t,e){return this.getViewBounds(t,bh,wh),e.subVectors(wh,bh)}setViewOffset(t,e,i,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Bo*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let c=a.fullWidth,l=a.fullHeight;r+=a.offsetX*s/c,e-=a.offsetY*i/l,s*=a.width/c,i*=a.height/l}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},Bn=class extends js{constructor(t=-1,e=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-t,a=i+t,o=s+e,c=s-e;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,a=r+l*this.view.width,o-=u*this.view.offsetY,c=o-u*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},mc=class extends La{constructor(){super(new Bn(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},ni=class extends Qs{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Je.DEFAULT_UP),this.updateMatrix(),this.target=new Je,this.shadow=new mc}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}},is=-90,ss=1,fs=class extends Je{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new an(is,ss,t,e);s.layers=this.layers,this.add(s);let r=new an(is,ss,t,e);r.layers=this.layers,this.add(r);let a=new an(is,ss,t,e);a.layers=this.layers,this.add(a);let o=new an(is,ss,t,e);o.layers=this.layers,this.add(o);let c=new an(is,ss,t,e);c.layers=this.layers,this.add(c);let l=new an(is,ss,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,s,r,a,o,c]=e;for(let l of e)this.remove(l);if(t===hn)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===os)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,c,l,u]=this.children,m=t.getRenderTarget(),h=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;let x=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let _=!1;t.isWebGLRenderer===!0?_=t.state.buffers.depth.getReversed():_=t.reversedDepthBuffer,t.setRenderTarget(i,0,s),_&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(i,1,s),_&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(i,2,s),_&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(i,3,s),_&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),t.setRenderTarget(i,4,s),_&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),i.texture.mipmapsAutoUpdate=x,t.setRenderTarget(i,5,s),_&&t.autoClear===!1&&t.clearDepth(),t.render(e,u),t.setRenderTarget(m,h,d),t.xr.enabled=p,i.texture.needsPMREMUpdate=!0}},Da=class extends an{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}},Jc="\\[\\]\\.:\\/",jd=new RegExp("["+Jc+"]","g"),$c="[^"+Jc+"]",tf="[^"+Jc.replace("\\.","")+"]",ef=/((?:WC+[\/:])*)/.source.replace("WC",$c),nf=/(WCOD+)?/.source.replace("WCOD",tf),sf=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",$c),rf=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",$c),af=new RegExp("^"+ef+nf+sf+rf+"$"),of=["material","materials","bones","map"],Yr=["__proto__","constructor","prototype"],gc=class{constructor(t,e,i){let s=i||ye.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},ye=class n{constructor(t,e,i){this.path=e,this.parsedPath=i||n.parseTrackName(e),this.node=n.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new n.Composite(t,e,i):new n(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(jd,"")}static parseTrackName(t){let e=af.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);of.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let c=i(o.children);if(c)return c}return null},s=i(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)t[e++]=i[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=n.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Ot("PropertyBinding: No target node found for track: "+this.path+".");return}if(Yr.includes(i)||Yr.includes(e.objectIndex)||Yr.includes(s)||Yr.includes(r)){Ft("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(i){let l=e.objectIndex;switch(i){case"materials":if(!t.material){Ft("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Ft("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Ft("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let u=0;u<t.length;u++)if(t[u].name===l){l=u;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Ft("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Ft("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){Ft("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(l!==void 0){if(t[l]===void 0){Ft("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let a=t[s];if(a===void 0){let l=e.nodeName;Ft("PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){Ft("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Ft("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(a[r]===void 0){Ft("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ye.Composite=gc,ye.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},ye.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},ye.prototype.GetterByBindingType=[ye.prototype._getValue_direct,ye.prototype._getValue_array,ye.prototype._getValue_arrayElement,ye.prototype._getValue_toArray],ye.prototype.SetterByBindingTypeAndVersioning=[[ye.prototype._setValue_direct,ye.prototype._setValue_direct_setNeedsUpdate,ye.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ye.prototype._setValue_array,ye.prototype._setValue_array_setNeedsUpdate,ye.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ye.prototype._setValue_arrayElement,ye.prototype._setValue_arrayElement_setNeedsUpdate,ye.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ye.prototype._setValue_fromArray,ye.prototype._setValue_fromArray_setNeedsUpdate,ye.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var O_=new Float32Array(1),nl=class{constructor(t,e,i,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let i=0;i<4;i++)this.elements[i]=t[i+e];return this}set(t,e,i,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=i,r[3]=s,this}};nl.prototype.isMatrix2=!0;var _c=nl;function Kc(n,t,e,i){let s=cf(i);switch(e){case Bc:return n*t;case kc:return n*t/s.components*s.byteLength;case za:return n*t/s.components*s.byteLength;case Si:return n*t*2/s.components*s.byteLength;case ka:return n*t*2/s.components*s.byteLength;case zc:return n*t*3/s.components*s.byteLength;case bn:return n*t*4/s.components*s.byteLength;case Ga:return n*t*4/s.components*s.byteLength;case nr:case ir:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case sr:case rr:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Ha:case Xa:return Math.max(n,16)*Math.max(t,8)/4;case Va:case Wa:return Math.max(n,8)*Math.max(t,8)/2;case qa:case Ya:case Ja:case $a:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Za:case ar:case Ka:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Qa:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case ja:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case to:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case eo:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case no:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case io:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case so:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case ro:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case ao:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case oo:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case co:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case lo:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case ho:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case uo:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case fo:case po:case mo:return Math.ceil(n/4)*Math.ceil(t/4)*16;case go:case _o:return Math.ceil(n/4)*Math.ceil(t/4)*8;case or:case xo:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function cf(n){switch(n){case je:case Nc:return{byteLength:1,components:1};case gs:case Uc:case Sn:return{byteLength:2,components:1};case Oa:case Ba:return{byteLength:2,components:4};case Mn:case Fa:case dn:return{byteLength:4,components:1};case Fc:case Oc:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}})),typeof window<"u"&&(window.__THREE__?Ot("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function Du(){let n=null,t=!1,e=null,i=null;function s(r,a){i=n.requestAnimationFrame(s),e(r,a)}return{start:function(){t!==!0&&e!==null&&n!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function hf(n){let t=new WeakMap;function e(c,l){let u=c.array,m=c.usage,h=u.byteLength,d=n.createBuffer();n.bindBuffer(l,d),n.bufferData(l,u,m),c.onUploadCallback();let p;if(u instanceof Float32Array)p=n.FLOAT;else if(typeof Float16Array<"u"&&u instanceof Float16Array)p=n.HALF_FLOAT;else if(u instanceof Uint16Array)p=n.UNSIGNED_SHORT;else if(u instanceof Int16Array)p=n.SHORT;else if(u instanceof Uint32Array)p=n.UNSIGNED_INT;else if(u instanceof Int32Array)p=n.INT;else if(u instanceof Int8Array)p=n.BYTE;else if(u instanceof Uint8Array)p=n.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)p=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:d,type:p,bytesPerElement:u.BYTES_PER_ELEMENT,version:c.version,size:h}}function i(c,l,u){let m=l.array,h=l.updateRanges;if(n.bindBuffer(u,c),h.length===0)n.bufferSubData(u,0,m);else{h.sort(s);let d=0;for(let p=1;p<h.length;p++){let x=h[d],_=h[p];_.start<=x.start+x.count+1?x.count=Math.max(x.count,_.start+_.count-x.start):(++d,h[d]=_)}h.length=d+1;for(let p=0,x=h.length;p<x;p++){let _=h[p];n.bufferSubData(u,_.start*m.BYTES_PER_ELEMENT,m,_.start,_.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(c,l){return c.start-l.start}function r(c){return c.isInterleavedBufferAttribute&&(c=c.data),t.get(c)}function a(c){c.isInterleavedBufferAttribute&&(c=c.data);let l=t.get(c);l&&(n.deleteBuffer(l.buffer),t.delete(c))}function o(c,l){if(c.isInterleavedBufferAttribute&&(c=c.data),c.isGLBufferAttribute){let m=t.get(c);(!m||m.version<c.version)&&t.set(c,{buffer:c.buffer,type:c.type,bytesPerElement:c.elementSize,version:c.version});return}let u=t.get(c);if(u===void 0)t.set(c,e(c,l));else if(u.version<c.version){if(u.size!==c.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(u.buffer,c,l),u.version=c.version}}return{get:r,remove:a,update:o}}var uf=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,df=`#ifdef USE_ALPHAHASH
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
#endif`,ff=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,pf=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,mf=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,gf=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,_f=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	#if defined( STANDARD )
		reflectedLight.indirectDiffuse *= computeMultiBounceOcclusion( ambientOcclusion, material.diffuseContribution );
	#else
		reflectedLight.indirectDiffuse *= ambientOcclusion;
	#endif
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= computeSpecularOcclusion( saturate( dot( geometryClearcoatNormal, geometryViewDir ) ), ambientOcclusion, material.clearcoatRoughness );
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		float specularOcclusion = computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
		reflectedLight.indirectSpecular *= computeMultiBounceOcclusion( specularOcclusion, material.specularColorBlended );
	#endif
#endif`,xf=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,vf=`#ifdef USE_BATCHING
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
#endif`,yf=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Mf=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Sf=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,bf=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,wf=`#ifdef USE_IRIDESCENCE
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
#endif`,Tf=`#ifdef USE_BUMPMAP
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
#endif`,Af=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Ef=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Cf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Rf=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,If=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Pf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Lf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Df=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Nf=`#define PI 3.141592653589793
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
} // validated`,Uf=`vec3 transformedNormal = objectNormal;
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
#endif`,Ff=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Of=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Bf=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,zf=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,kf="gl_FragColor = linearToOutputTexel( gl_FragColor );",Gf=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Vf=`#ifdef USE_ENVMAP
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
#endif`,Hf=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Wf=`#ifdef USE_ENVMAP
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
#endif`,Xf=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,qf=`#ifdef USE_ENVMAP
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
#endif`,Yf=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Zf=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Jf=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,$f=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Kf=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( textureLod( gradientMap, coord, 0.0 ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,Qf=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,jf=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,tp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,ep=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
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
	vec3 getHemisphereLightRadiance( const in HemisphereLight hemiLight, const in vec3 radianceVec, const in float roughness ) {
		float alpha = pow2( roughness );
		float t = 2.0 * alpha / ( 1.0 + alpha );
		float dotRL = dot( radianceVec, hemiLight.direction );
		float pixelHalfWidth = 0.5 * length( vec2( dFdx( dotRL ), dFdy( dotRL ) ) );
		float lobeWidth2 = pow2( t ) * ( 1.0 - pow2( dotRL ) );
		float upper = sqrt( pow2( dotRL + pixelHalfWidth ) + lobeWidth2 );
		float lower = sqrt( pow2( dotRL - pixelHalfWidth ) + lobeWidth2 );
		float hemiSpecularWeight = saturate( dotRL / max( upper + lower, 2e-4 ) + 0.5 );
		return mix( hemiLight.groundColor, hemiLight.skyColor, hemiSpecularWeight ) * RECIPROCAL_PI;
	}
#endif
vec3 getIndirectLightRadiance( const in vec3 lookupVec, const in vec3 lookupNormal, const in float roughness ) {
	vec3 radiance = getAmbientLightIrradiance( ambientLightColor ) * RECIPROCAL_PI;
	#if ( NUM_HEMI_LIGHTS > 0 )
		vec3 radianceVec = normalize( mix( lookupVec, lookupNormal, pow4( roughness ) ) );
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			radiance += getHemisphereLightRadiance( hemisphereLights[ i ], radianceVec, roughness );
		}
		#pragma unroll_loop_end
	#endif
	return radiance;
}
#include <lightprobes_pars_fragment>`,np=`#ifdef USE_ANISOTROPY
	vec3 getAnisotropyBentNormal( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
		vec3 bentNormal = cross( bitangent, viewDir );
		bentNormal = normalize( cross( bentNormal, bitangent ) );
		return normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
	}
#endif
#ifdef USE_ENVMAP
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
				return getIBLRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					return getIBLRetroRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,ip=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,sp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,rp=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,ap=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,op=`PhysicalMaterial material;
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
#endif`,cp=`uniform sampler2D dfgLUT;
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
	vec2 fab = textureLod( dfgLUT, vec2( roughness, dotNV ), 0.0 ).rg;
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
		vec4 t1 = textureLod( ltc_1, uv, 0.0 );
		vec4 t2 = textureLod( ltc_2, uv, 0.0 );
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
			vec4 t1Clearcoat = textureLod( ltc_1, uvClearcoat, 0.0 );
			vec4 t2Clearcoat = textureLod( ltc_2, uvClearcoat, 0.0 );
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
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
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
	vec3 indirectSpecular = radiance * ( singleScattering + multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}
vec3 computeMultiBounceOcclusion( const in float visibility, const in vec3 albedo ) {
	vec3 a = 2.0404 * albedo - 0.3324;
	vec3 b = - 4.7951 * albedo + 0.6417;
	vec3 c = 2.7552 * albedo + 0.6903;
	return max( vec3( visibility ), ( ( visibility * a + b ) * visibility + c ) * visibility );
}`,lp=`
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
	material.dfg = textureLod( dfgLUT, vec2( material.roughness, dotNVms ), 0.0 ).rg;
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
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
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
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal ) * probesIntensity[ i ];
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 radianceNormal = getAnisotropyBentNormal( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 radianceNormal = geometryNormal;
	#endif
	vec3 radiance = getIndirectLightRadiance( reflect( - geometryViewDir, radianceNormal ), radianceNormal, material.roughness );
	#ifdef USE_RETROREFLECTION
		radiance = mix( radiance, getIndirectLightRadiance( geometryViewDir, radianceNormal, material.roughness ), saturate( material.retroreflectivity ) );
	#endif
	vec3 clearcoatRadiance = vec3( 0.0 );
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIndirectLightRadiance( reflect( - geometryViewDir, geometryClearcoatNormal ), geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,hp=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			irradiance += getIBLIrradiance( geometryNormal );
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
#endif`,up=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,dp=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
uniform float probesIntensity[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5 * step( 1.5, probesResolution );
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
	vec4 s0 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ), 0.0 );
	vec4 s1 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s2 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s3 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s4 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s5 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s6 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ), 0.0 );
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
#endif`,fp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,pp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,mp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,gp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,_p=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,xp=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,vp=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,yp=`#if defined( USE_POINTS_UV )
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
#endif`,Mp=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Sp=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,bp=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,wp=`#if defined( USE_MORPHCOLORS )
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
#endif`,Tp=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Ap=`#ifdef USE_MORPHTARGETS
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
#endif`,Ep=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Cp=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Rp=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Ip=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Pp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Lp=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Dp=`#ifdef USE_NORMALMAP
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
#endif`,Np=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Up=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Fp=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Op=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Bp=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,zp=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,kp=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Gp=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Vp=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Hp=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Wp=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Xp=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,qp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
				vec2 distribution = textureLod( shadowMap, shadowCoord.xy, 0.0 ).rg;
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
				float depth = textureLod( shadowMap, shadowCoord.xy, 0.0 ).r;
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
			float depth = textureLod( shadowMap, bd3D, 0.0 ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,Yp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Zp=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Jp=`float getShadowMask() {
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
}`,$p=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Kp=`#ifdef USE_SKINNING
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
#endif`,Qp=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,jp=`#ifdef USE_SKINNING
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
#endif`,tm=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,em=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,nm=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,im=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,sm=`#ifdef USE_TRANSMISSION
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
#endif`,rm=`#ifdef USE_TRANSMISSION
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
#endif`,am=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,om=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,cm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,lm=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,hm=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,um=`uniform sampler2D t2D;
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
}`,dm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,fm=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
#ifndef ENVMAP_TYPE_PMREM
vec3 cubeDirection( int axis, float side, vec2 uv ) {
	vec3 d = vec3( 2.0 * uv - 1.0, side );
	return axis == 0 ? d.zxy : axis == 1 ? d.yzx : d;
}
vec4 sampleBlurred( vec3 direction ) {
	vec3 a = abs( direction );
	int axis = a.x > a.z && a.x > a.y ? 0 : a.z > a.y ? 2 : 1;
	vec3 d = direction / max( max( a.x, a.y ), a.z );
	float side = d[ axis ];
	vec2 uv = 0.5 * ( axis == 0 ? d.yz : axis == 1 ? d.zx : d.xy ) + 0.5;
	float size = float( textureSize( envMap, 0 ).x );
	vec2 p = uv * size - 0.5;
	vec2 i = floor( p );
	vec2 f = p - i;
	vec2 s1 = ( 1.0 + f * ( 3.0 + f * ( 3.0 - 2.0 * f ) ) ) / 6.0;
	vec2 s0 = 1.0 - s1;
	vec2 q = 1.0 - f;
	vec2 t0 = ( i + 0.5 - q * q * q / ( 6.0 * s0 ) ) / size;
	vec2 t1 = ( i + 1.5 + f * f * f / ( 6.0 * s1 ) ) / size;
	return mix(
		mix( textureCube( envMap, cubeDirection( axis, side, t0 ) ), textureCube( envMap, cubeDirection( axis, side, vec2( t1.x, t0.y ) ) ), s1.x ),
		mix( textureCube( envMap, cubeDirection( axis, side, vec2( t0.x, t1.y ) ) ), textureCube( envMap, cubeDirection( axis, side, t1 ) ), s1.x ),
		s1.y
	);
}
#endif
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec3 direction = backgroundRotation * vWorldDirection;
		vec4 texColor;
		if ( backgroundBlurriness > 0.0 ) {
			texColor = sampleBlurred( direction );
		} else {
			texColor = textureCube( envMap, direction );
		}
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,pm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,mm=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,gm=`#include <common>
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
}`,_m=`#if DEPTH_PACKING == 3200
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
}`,xm=`#define DISTANCE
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
}`,vm=`#define DISTANCE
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
}`,ym=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Mm=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Sm=`uniform float scale;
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
}`,bm=`uniform vec3 diffuse;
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
}`,wm=`#include <common>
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
}`,Tm=`uniform vec3 diffuse;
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
}`,Am=`#define LAMBERT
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
}`,Em=`#define LAMBERT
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
}`,Cm=`#define MATCAP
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
}`,Rm=`#define MATCAP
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
}`,Im=`#define NORMAL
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
}`,Pm=`#define NORMAL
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
}`,Lm=`#define PHONG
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
}`,Dm=`#define PHONG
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
}`,Nm=`#define STANDARD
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
}`,Um=`#define STANDARD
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
}`,Fm=`#define TOON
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
}`,Om=`#define TOON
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
}`,Bm=`uniform float size;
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
}`,zm=`uniform vec3 diffuse;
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
}`,km=`#include <common>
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
}`,Gm=`uniform vec3 color;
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
}`,Vm=`uniform float rotation;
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
}`,Hm=`uniform vec3 diffuse;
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
}`,Yt={alphahash_fragment:uf,alphahash_pars_fragment:df,alphamap_fragment:ff,alphamap_pars_fragment:pf,alphatest_fragment:mf,alphatest_pars_fragment:gf,aomap_fragment:_f,aomap_pars_fragment:xf,batching_pars_vertex:vf,batching_vertex:yf,begin_vertex:Mf,beginnormal_vertex:Sf,bsdfs:bf,iridescence_fragment:wf,bumpmap_pars_fragment:Tf,clipping_planes_fragment:Af,clipping_planes_pars_fragment:Ef,clipping_planes_pars_vertex:Cf,clipping_planes_vertex:Rf,color_fragment:If,color_pars_fragment:Pf,color_pars_vertex:Lf,color_vertex:Df,common:Nf,defaultnormal_vertex:Uf,displacementmap_pars_vertex:Ff,displacementmap_vertex:Of,emissivemap_fragment:Bf,emissivemap_pars_fragment:zf,colorspace_fragment:kf,colorspace_pars_fragment:Gf,envmap_fragment:Vf,envmap_common_pars_fragment:Hf,envmap_pars_fragment:Wf,envmap_pars_vertex:Xf,envmap_physical_pars_fragment:np,envmap_vertex:qf,fog_vertex:Yf,fog_pars_vertex:Zf,fog_fragment:Jf,fog_pars_fragment:$f,gradientmap_pars_fragment:Kf,lightmap_pars_fragment:Qf,lights_lambert_fragment:jf,lights_lambert_pars_fragment:tp,lights_pars_begin:ep,lights_toon_fragment:ip,lights_toon_pars_fragment:sp,lights_phong_fragment:rp,lights_phong_pars_fragment:ap,lights_physical_fragment:op,lights_physical_pars_fragment:cp,lights_fragment_begin:lp,lights_fragment_maps:hp,lights_fragment_end:up,lightprobes_pars_fragment:dp,logdepthbuf_fragment:fp,logdepthbuf_pars_fragment:pp,logdepthbuf_pars_vertex:mp,logdepthbuf_vertex:gp,map_fragment:_p,map_pars_fragment:xp,map_particle_fragment:vp,map_particle_pars_fragment:yp,metalnessmap_fragment:Mp,metalnessmap_pars_fragment:Sp,morphinstance_vertex:bp,morphcolor_vertex:wp,morphnormal_vertex:Tp,morphtarget_pars_vertex:Ap,morphtarget_vertex:Ep,normal_fragment_begin:Cp,normal_fragment_maps:Rp,normal_pars_fragment:Ip,normal_pars_vertex:Pp,normal_vertex:Lp,normalmap_pars_fragment:Dp,clearcoat_normal_fragment_begin:Np,clearcoat_normal_fragment_maps:Up,clearcoat_pars_fragment:Fp,iridescence_pars_fragment:Op,opaque_fragment:Bp,packing:zp,premultiplied_alpha_fragment:kp,project_vertex:Gp,dithering_fragment:Vp,dithering_pars_fragment:Hp,roughnessmap_fragment:Wp,roughnessmap_pars_fragment:Xp,shadowmap_pars_fragment:qp,shadowmap_pars_vertex:Yp,shadowmap_vertex:Zp,shadowmask_pars_fragment:Jp,skinbase_vertex:$p,skinning_pars_vertex:Kp,skinning_vertex:Qp,skinnormal_vertex:jp,specularmap_fragment:tm,specularmap_pars_fragment:em,tonemapping_fragment:nm,tonemapping_pars_fragment:im,transmission_fragment:sm,transmission_pars_fragment:rm,uv_pars_fragment:am,uv_pars_vertex:om,uv_vertex:cm,worldpos_vertex:lm,background_vert:hm,background_frag:um,backgroundCube_vert:dm,backgroundCube_frag:fm,cube_vert:pm,cube_frag:mm,depth_vert:gm,depth_frag:_m,distance_vert:xm,distance_frag:vm,equirect_vert:ym,equirect_frag:Mm,linedashed_vert:Sm,linedashed_frag:bm,meshbasic_vert:wm,meshbasic_frag:Tm,meshlambert_vert:Am,meshlambert_frag:Em,meshmatcap_vert:Cm,meshmatcap_frag:Rm,meshnormal_vert:Im,meshnormal_frag:Pm,meshphong_vert:Lm,meshphong_frag:Dm,meshphysical_vert:Nm,meshphysical_frag:Um,meshtoon_vert:Fm,meshtoon_frag:Om,points_vert:Bm,points_frag:zm,shadow_vert:km,shadow_frag:Gm,sprite_vert:Vm,sprite_frag:Hm},ur=class extends on{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new Ws(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new mi(5,5,5),r=new On({name:"CubemapFromEquirect",uniforms:Hi(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:qe,blending:zi});r.uniforms.tEquirect.value=e;let a=new Ke(s,r),o=e.minFilter;return e.minFilter===Gi&&(e.minFilter=We),new fs(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,i=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,i,s);t.setRenderTarget(r)}},bo=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new fs(1,10,null),this._boxMesh=new Ke(new mi(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let i;return t.mapping===ii||t.mapping===Mi?(this._cubemapMaterial===null&&(this._cubemapMaterial=fu(this._name)),i=this._cubemapMaterial,i.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=du(this._name)),i=this._equirectMaterial),i.uniforms.envMap.value=t,this.render(e,0,i),e}render(t,e,i){let s=this._boxMesh,r=this._cubeCamera;s.material=i,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=fu(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=du(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function wo(n,t,e){return new ur(n,{minFilter:Gi,generateMipmaps:t,type:Sn,colorSpace:Fs,depthBuffer:e})}function vs(n,t,e){return new On({name:n,uniforms:t,vertexShader:Yt.cube_vert,fragmentShader:e,side:qe,blending:zi,depthTest:!1,depthWrite:!1})}function du(n){return vs(n+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function fu(n){return vs(n+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var Wm=256,pu=256,Xm=512,rl=class{constructor(t){this._cubeMapGenerator=new bo(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,i=null){let s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(yo(6/r),16),Wm),o=Math.min(2*a,pu),c=2/o,l=2/a,u=Math.max(Math.sqrt(Math.max(r*r-l*l/3-c*c/6,0)),.25*l);i!==null&&i.width!==a&&(i.dispose(),i=null),i===null&&(i=wo(a,!1,!1),i.texture.minFilter=We);let m=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=qm());let h=this._blurMaterial.uniforms;return h.envMap.value=m.texture,h.falloff.value=-.5/(u*u),h.level.value=Math.log2(m.width/o),h.sourceSize.value=o,h.radius.value=a>16?Math.ceil(4*u/c):0,this._cubeMapGenerator.render(i,0,this._blurMaterial),i}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===ii||t.mapping===Mi?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(yo(s),pu),Xm);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=wo(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function qm(){return vs("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

		#include <common>

		uniform samplerCube envMap;
		uniform float falloff;
		uniform float level;
		uniform int sourceSize;
		uniform int radius;

		varying vec3 vWorldDirection;

		// The texels of a cube map get smaller towards the edges of a face.
		// Taps read a coarser level there, so that they do not skip texels.
		vec3 sampleSource( vec3 tap ) {

			vec3 a = abs( tap );

			float m = max( a.x, max( a.y, a.z ) );

			return textureLod( envMap, tap, m < 1.0 ? level - 2.0 * log2( m ) : level ).rgb;

		}

		void main() {

			vec3 direction = normalize( vWorldDirection );
			float spacing = 2.0 / float( sourceSize );
			vec3 color = vec3( 0.0 );
			float weightSum = 0.0;

			if ( radius > 0 ) {

				vec3 up = abs( direction.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, direction ) );
				vec3 bitangent = cross( direction, tangent );

				// Weight tangent-plane taps by angular Gaussian and solid angle.
				// Uniform bounds prevent loop unrolling.
				int radius2 = radius * radius;

				for ( int i = - radius; i <= radius; i ++ ) {

					int jMax = int( sqrt( float( radius2 - i * i ) + 0.5 ) );
					float ox = float( i ) * spacing;
					vec3 row = direction + ox * tangent;

					for ( int j = 0; j <= jMax; j ++ ) {

						float oy = float( j ) * spacing;
						float r2 = ox * ox + oy * oy;
						float theta = atan( sqrt( r2 ) );
						float invR = inversesqrt( 1.0 + r2 );
						float weight = exp( falloff * theta * theta ) * invR * invR * invR;
						vec3 dy = oy * bitangent;

						color += weight * sampleSource( row + dy );
						weightSum += weight;

						// Mirrored taps share Gaussian and solid angle weights.
						if ( j > 0 ) {

							color += weight * sampleSource( row - dy );
							weightSum += weight;

						}

					}

				}

			} else {

				// Wide blurs pair every texel of the source with its antipode.
				for ( int axis = 0; axis < 3; axis ++ ) {

					for ( int y = 0; y < sourceSize; y ++ ) {

						for ( int x = 0; x < sourceSize; x ++ ) {

							vec2 st = ( vec2( float( x ), float( y ) ) + 0.5 ) * spacing - 1.0;

							vec3 d = axis == 0 ? vec3( 1.0, st ) : axis == 1 ? vec3( st.x, 1.0, st.y ) : vec3( st, 1.0 );
							float r2 = dot( d, d );
							float solidAngle = inversesqrt( r2 * r2 * r2 );
							float theta = acos( clamp( dot( direction, d * inversesqrt( r2 ) ), - 1.0, 1.0 ) );
							float weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, d, level ).rgb;
							weightSum += weight;

							theta = PI - theta;
							weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, - d, level ).rgb;
							weightSum += weight;

						}

					}

				}

			}

			gl_FragColor = vec4( color / weightSum, 1.0 );

		}
	`)}var vt={common:{diffuse:{value:new Wt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new kt},alphaMap:{value:null},alphaMapTransform:{value:new kt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new kt}},envmap:{envMap:{value:null},envMapRotation:{value:new kt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new kt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new kt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new kt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new kt},normalScale:{value:new Rt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new kt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new kt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new kt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new kt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Wt(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Wt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new kt},alphaTest:{value:0},uvTransform:{value:new kt}},sprite:{diffuse:{value:new Wt(16777215)},opacity:{value:1},center:{value:new Rt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new kt},alphaMap:{value:null},alphaMapTransform:{value:new kt},alphaTest:{value:0}}},Vn={basic:{uniforms:Ge([vt.common,vt.specularmap,vt.envmap,vt.aomap,vt.lightmap,vt.fog]),vertexShader:Yt.meshbasic_vert,fragmentShader:Yt.meshbasic_frag},lambert:{uniforms:Ge([vt.common,vt.specularmap,vt.envmap,vt.aomap,vt.lightmap,vt.emissivemap,vt.bumpmap,vt.normalmap,vt.displacementmap,vt.fog,vt.lights,{emissive:{value:new Wt(0)},envMapIntensity:{value:1}}]),vertexShader:Yt.meshlambert_vert,fragmentShader:Yt.meshlambert_frag},phong:{uniforms:Ge([vt.common,vt.specularmap,vt.envmap,vt.aomap,vt.lightmap,vt.emissivemap,vt.bumpmap,vt.normalmap,vt.displacementmap,vt.fog,vt.lights,{emissive:{value:new Wt(0)},specular:{value:new Wt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Yt.meshphong_vert,fragmentShader:Yt.meshphong_frag},standard:{uniforms:Ge([vt.common,vt.envmap,vt.aomap,vt.lightmap,vt.emissivemap,vt.bumpmap,vt.normalmap,vt.displacementmap,vt.roughnessmap,vt.metalnessmap,vt.fog,vt.lights,{emissive:{value:new Wt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Yt.meshphysical_vert,fragmentShader:Yt.meshphysical_frag},toon:{uniforms:Ge([vt.common,vt.aomap,vt.lightmap,vt.emissivemap,vt.bumpmap,vt.normalmap,vt.displacementmap,vt.gradientmap,vt.fog,vt.lights,{emissive:{value:new Wt(0)}}]),vertexShader:Yt.meshtoon_vert,fragmentShader:Yt.meshtoon_frag},matcap:{uniforms:Ge([vt.common,vt.bumpmap,vt.normalmap,vt.displacementmap,vt.fog,{matcap:{value:null}}]),vertexShader:Yt.meshmatcap_vert,fragmentShader:Yt.meshmatcap_frag},points:{uniforms:Ge([vt.points,vt.fog]),vertexShader:Yt.points_vert,fragmentShader:Yt.points_frag},dashed:{uniforms:Ge([vt.common,vt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Yt.linedashed_vert,fragmentShader:Yt.linedashed_frag},depth:{uniforms:Ge([vt.common,vt.displacementmap]),vertexShader:Yt.depth_vert,fragmentShader:Yt.depth_frag},normal:{uniforms:Ge([vt.common,vt.bumpmap,vt.normalmap,vt.displacementmap,{opacity:{value:1}}]),vertexShader:Yt.meshnormal_vert,fragmentShader:Yt.meshnormal_frag},sprite:{uniforms:Ge([vt.sprite,vt.fog]),vertexShader:Yt.sprite_vert,fragmentShader:Yt.sprite_frag},background:{uniforms:{uvTransform:{value:new kt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Yt.background_vert,fragmentShader:Yt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new kt}},vertexShader:Yt.backgroundCube_vert,fragmentShader:Yt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Yt.cube_vert,fragmentShader:Yt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Yt.equirect_vert,fragmentShader:Yt.equirect_frag},distance:{uniforms:Ge([vt.common,vt.displacementmap,{referencePosition:{value:new G},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Yt.distance_vert,fragmentShader:Yt.distance_frag},shadow:{uniforms:Ge([vt.lights,vt.fog,{color:{value:new Wt(0)},opacity:{value:1}}]),vertexShader:Yt.shadow_vert,fragmentShader:Yt.shadow_frag}};Vn.physical={uniforms:Ge([Vn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new kt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new kt},clearcoatNormalScale:{value:new Rt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new kt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new kt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new kt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new kt},sheen:{value:0},sheenColor:{value:new Wt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new kt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new kt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new kt},transmissionSamplerSize:{value:new Rt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new kt},attenuationDistance:{value:0},attenuationColor:{value:new Wt(0)},specularColor:{value:new Wt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new kt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new kt},anisotropyVector:{value:new Rt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new kt}}]),vertexShader:Yt.meshphysical_vert,fragmentShader:Yt.meshphysical_frag};var Mo={r:0,b:0,g:0},Ym=new Me,Nu=new kt;Nu.set(-1,0,0,0,1,0,0,0,1);function Zm(n,t,e,i,s,r){let a=new Wt(0),o=s===!0?0:1,c,l,u=null,m=0,h=null,d=new WeakMap,p=null;function x(M){let b=M.isScene===!0?M.background:null;if(b&&b.isTexture){let g=b.mapping;(g===ii||g===Mi||g===tr||g===er)&&M.backgroundBlurriness>0&&b.isPMREMTexture===!1?b=_(M):b=t.get(b)}return b}function _(M){let b=M.background,g=d.get(M);g===void 0&&(g={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){g.texture.removeEventListener("dispose",g.onTextureDispose),g.texture=null,g.renderTarget.dispose(),g.renderTarget=null}},d.set(M,g));let w=M.backgroundBlurriness;if(g.texture!==b||g.version!==b.pmremVersion||g.blurriness!==w){let E=b.image;if(!(E&&(b.isCubeTexture===!0?E.length===6&&E.includes(void 0)===!1:E.height>0)))return null;p===null&&(p=new rl(n)),g.renderTarget=p.fromTexture(b,w,g.renderTarget),g.texture!==b&&(g.texture!==null&&g.texture.removeEventListener("dispose",g.onTextureDispose),b.addEventListener("dispose",g.onTextureDispose),g.texture=b),g.version=b.pmremVersion,g.blurriness=w}return g.renderTarget.texture}function f(M){let b=!1,g=x(M);g===null?S(a,o):g&&g.isColor&&(S(g,1),b=!0);let w=n.xr.getEnvironmentBlendMode();w==="additive"?e.buffers.color.setClear(0,0,0,1,r):w==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(n.autoClear||b)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function v(M,b){let g=x(b);g&&g.isCubeTexture?(l===void 0&&(l=new Ke(new mi(1,1,1),new On({name:"BackgroundCubeMaterial",uniforms:Hi(Vn.backgroundCube.uniforms),vertexShader:Vn.backgroundCube.vertexShader,fragmentShader:Vn.backgroundCube.fragmentShader,side:qe,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(w,E,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(l)),l.material.uniforms.envMap.value=g,l.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(Ym.makeRotationFromEuler(b.backgroundRotation)).transpose(),g.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(Nu),l.material.toneMapped=ne.getTransfer(g.colorSpace)!==he,(u!==g||m!==g.version||h!==n.toneMapping)&&(l.material.needsUpdate=!0,u=g,m=g.version,h=n.toneMapping),l.layers.enableAll(),M.unshift(l,l.geometry,l.material,0,0,null)):g&&g.isTexture&&(c===void 0&&(c=new Ke(new $s(2,2),new On({name:"BackgroundMaterial",uniforms:Hi(Vn.background.uniforms),vertexShader:Vn.background.vertexShader,fragmentShader:Vn.background.fragmentShader,side:yi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=g,c.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,c.material.toneMapped=ne.getTransfer(g.colorSpace)!==he,g.matrixAutoUpdate===!0&&g.updateMatrix(),c.material.uniforms.uvTransform.value.copy(g.matrix),(u!==g||m!==g.version||h!==n.toneMapping)&&(c.material.needsUpdate=!0,u=g,m=g.version,h=n.toneMapping),c.layers.enableAll(),M.unshift(c,c.geometry,c.material,0,0,null))}function S(M,b){M.getRGB(Mo,Zc(n)),e.buffers.color.setClear(Mo.r,Mo.g,Mo.b,b,r)}function y(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),d=new WeakMap,p!==null&&(p.dispose(),p=null)}return{getClearColor:function(){return a},setClearColor:function(M,b=1){a.set(M),o=b,S(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(M){o=M,S(a,o)},render:f,addToRenderList:v,dispose:y}}function Jm(n,t){let e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=h(null),r=s,a=!1;function o(L,U,I,D,B){let V=!1,P=m(L,D,I,U);r!==P&&(r=P,l(r.object)),V=d(L,D,I,B),V&&p(L,D,I,B),B!==null&&t.update(B,n.ELEMENT_ARRAY_BUFFER),(V||a)&&(a=!1,y(L,U,I,D),B!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(B).buffer))}function c(){return n.createVertexArray()}function l(L){return n.bindVertexArray(L)}function u(L){return n.deleteVertexArray(L)}function m(L,U,I,D){let B=D.wireframe===!0,V=i[U.id];V===void 0&&(V={},i[U.id]=V);let P=L.isInstancedMesh===!0?L.id:0,z=V[P];z===void 0&&(z={},V[P]=z);let O=z[I.id];O===void 0&&(O={},z[I.id]=O);let H=O[B];return H===void 0&&(H=h(c()),O[B]=H),H}function h(L){let U=[],I=[],D=[];for(let B=0;B<e;B++)U[B]=0,I[B]=0,D[B]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:U,enabledAttributes:I,attributeDivisors:D,object:L,attributes:{},index:null}}function d(L,U,I,D){let B=r.attributes,V=U.attributes,P=0,z=I.getAttributes();for(let O in z)if(z[O].location>=0){let j=B[O],tt=V[O];if(tt===void 0&&(O==="instanceMatrix"&&L.instanceMatrix&&(tt=L.instanceMatrix),O==="instanceColor"&&L.instanceColor&&(tt=L.instanceColor)),j===void 0||j.attribute!==tt||tt&&j.data!==tt.data)return!0;P++}return r.attributesNum!==P||r.index!==D}function p(L,U,I,D){let B={},V=U.attributes,P=0,z=I.getAttributes();for(let O in z)if(z[O].location>=0){let j=V[O];j===void 0&&(O==="instanceMatrix"&&L.instanceMatrix&&(j=L.instanceMatrix),O==="instanceColor"&&L.instanceColor&&(j=L.instanceColor));let tt={};tt.attribute=j,j&&j.data&&(tt.data=j.data),B[O]=tt,P++}r.attributes=B,r.attributesNum=P,r.index=D}function x(){let L=r.newAttributes;for(let U=0,I=L.length;U<I;U++)L[U]=0}function _(L){f(L,0)}function f(L,U){let I=r.newAttributes,D=r.enabledAttributes,B=r.attributeDivisors;I[L]=1,D[L]===0&&(n.enableVertexAttribArray(L),D[L]=1),B[L]!==U&&(n.vertexAttribDivisor(L,U),B[L]=U)}function v(){let L=r.newAttributes,U=r.enabledAttributes;for(let I=0,D=U.length;I<D;I++)U[I]!==L[I]&&(n.disableVertexAttribArray(I),U[I]=0)}function S(L,U,I,D,B,V,P){P===!0?n.vertexAttribIPointer(L,U,I,B,V):n.vertexAttribPointer(L,U,I,D,B,V)}function y(L,U,I,D){x();let B=D.attributes,V=I.getAttributes(),P=U.defaultAttributeValues;for(let z in V){let O=V[z];if(O.location>=0){let H=B[z];if(H===void 0&&(z==="instanceMatrix"&&L.instanceMatrix&&(H=L.instanceMatrix),z==="instanceColor"&&L.instanceColor&&(H=L.instanceColor)),H!==void 0){let j=H.normalized,tt=H.itemSize,St=t.get(H);if(St===void 0)continue;let Z=St.buffer,et=St.type,at=St.bytesPerElement,mt=et===n.INT||et===n.UNSIGNED_INT||H.gpuType===Fa;if(H.isInterleavedBufferAttribute){let rt=H.data,Mt=rt.isInterleavedBuffer===!0?rt.stride:rt.itemSize,$t=H.offset;if(rt.isInstancedInterleavedBuffer||rt.isInstancedBufferAttribute){for(let bt=0;bt<O.locationSize;bt++)f(O.location+bt,rt.meshPerAttribute);L.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=rt.meshPerAttribute*rt.count)}else for(let bt=0;bt<O.locationSize;bt++)_(O.location+bt);n.bindBuffer(n.ARRAY_BUFFER,Z);for(let bt=0;bt<O.locationSize;bt++)S(O.location+bt,tt/O.locationSize,et,j,Mt*at,($t+tt/O.locationSize*bt)*at,mt)}else{if(H.isInstancedBufferAttribute){for(let rt=0;rt<O.locationSize;rt++)f(O.location+rt,H.meshPerAttribute);L.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=H.meshPerAttribute*H.count)}else for(let rt=0;rt<O.locationSize;rt++)_(O.location+rt);n.bindBuffer(n.ARRAY_BUFFER,Z);for(let rt=0;rt<O.locationSize;rt++)S(O.location+rt,tt/O.locationSize,et,j,tt*at,tt/O.locationSize*rt*at,mt)}}else if(P!==void 0){let j=P[z];if(j!==void 0)switch(j.length){case 2:n.vertexAttrib2fv(O.location,j);break;case 3:n.vertexAttrib3fv(O.location,j);break;case 4:n.vertexAttrib4fv(O.location,j);break;default:n.vertexAttrib1fv(O.location,j)}}}}v()}function M(){E();for(let L in i){let U=i[L];for(let I in U){let D=U[I];for(let B in D){let V=D[B];for(let P in V)u(V[P].object),delete V[P];delete D[B]}}delete i[L]}}function b(L){if(i[L.id]===void 0)return;let U=i[L.id];for(let I in U){let D=U[I];for(let B in D){let V=D[B];for(let P in V)u(V[P].object),delete V[P];delete D[B]}}delete i[L.id]}function g(L){for(let U in i){let I=i[U];for(let D in I){let B=I[D];if(B[L.id]===void 0)continue;let V=B[L.id];for(let P in V)u(V[P].object),delete V[P];delete B[L.id]}}}function w(L){for(let U in i){let I=i[U],D=L.isInstancedMesh===!0?L.id:0,B=I[D];if(B!==void 0){for(let V in B){let P=B[V];for(let z in P)u(P[z].object),delete P[z];delete B[V]}delete I[D],Object.keys(I).length===0&&delete i[U]}}}function E(){C(),a=!0,r!==s&&(r=s,l(r.object))}function C(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:E,resetDefaultState:C,dispose:M,releaseStatesOfGeometry:b,releaseStatesOfObject:w,releaseStatesOfProgram:g,initAttributes:x,enableAttribute:_,disableUnusedAttributes:v}}function $m(n,t,e){let i;function s(c){i=c}function r(c,l){n.drawArrays(i,c,l),e.update(l,i,1)}function a(c,l,u){u!==0&&(n.drawArraysInstanced(i,c,l,u),e.update(l,i,u))}function o(c,l,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,l,0,u);let h=0;for(let d=0;d<u;d++)h+=l[d];e.update(h,i,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function Km(n,t,e,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let g=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(g.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(g){return!(g!==bn&&i.convert(g)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(g){let w=g===Sn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(g!==je&&g!==dn&&!w&&i.convert(g)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function c(g){if(g==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";g="mediump"}return g==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp",u=c(l);u!==l&&(Ot("WebGLRenderer:",l,"not supported, using",u,"instead."),l=u);let m=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),h=e.logarithmicDepthBuffer===!0&&m===!1;e.reversedDepthBuffer===!0&&m===!1&&Ot("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&m===!0&&Ot("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let d=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),p=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=n.getParameter(n.MAX_TEXTURE_SIZE),_=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),f=n.getParameter(n.MAX_VERTEX_ATTRIBS),v=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),S=n.getParameter(n.MAX_VARYING_VECTORS),y=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),M=n.getParameter(n.MAX_SAMPLES),b=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:h,reversedDepthBuffer:m,maxTextures:d,maxVertexTextures:p,maxTextureSize:x,maxCubemapSize:_,maxAttributes:f,maxVertexUniforms:v,maxVaryings:S,maxFragmentUniforms:y,maxSamples:M,samples:b}}function Qm(n){let t=this,e=null,i=0,s=!1,r=!1,a=new yn,o=new kt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(m,h){let d=m.length!==0||h||i!==0||s;return s=h,i=m.length,d},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(m,h){e=u(m,h,0)},this.setState=function(m,h,d){let p=m.clippingPlanes,x=m.clipIntersection,_=m.clipShadows,f=n.get(m);if(!s||p===null||p.length===0||r&&!_)r?u(null):l();else{let v=r?0:i,S=v*4,y=f.clippingState||null;c.value=y,y=u(p,h,S,d);for(let M=0;M!==S;++M)y[M]=e[M];f.clippingState=y,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=v}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function u(m,h,d,p){let x=m!==null?m.length:0,_=null;if(x!==0){if(_=c.value,p!==!0||_===null){let f=d+x*4,v=h.matrixWorldInverse;o.getNormalMatrix(v),(_===null||_.length<f)&&(_=new Float32Array(f));for(let S=0,y=d;S!==x;++S,y+=4)a.copy(m[S]).applyMatrix4(v,o),a.normal.toArray(_,y),_[y+3]=a.constant}c.value=_,c.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,_}}var mu=256,jm=3,t0=20,Uu=256,Fu=16,e0=3,n0=new G,i0=new Wt,To=class n{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new bo(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,i=.1,s=100,r={}){let{size:a=256,position:o=n0}=r,c=this._renderer;this._setSize(a);let l=this._allocateTarget(),u=this._getSourceTarget(!0);e>0&&(u.texture.mipmapsAutoUpdate=!1);let m=c.autoClear,h=c.autoClearColor,d=c.autoClearDepth,p=c.autoClearStencil,x=t.background;c.autoClear=!0,c.autoClearColor=!0,c.autoClearDepth=!0,c.autoClearStencil=!0,x===null&&(t.background=c.getClearColor(i0));let _=new fs(i,s,u);return _.position.copy(o),_.update(c,t),c.autoClear=m,c.autoClearColor=h,c.autoClearDepth=d,c.autoClearStencil=p,t.background=x,e>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(l,e)),this._applyPMREM(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(mu,yo(t))}_fromTexture(t,e){t.mapping===ii||t.mapping===Mi?this._setSize(t.image.length===0?mu:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let i=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(i),i}_allocateTarget(){let t=this._cubeSize,e=wo(t,!1,!1),i=Math.log2(t)-jm;for(let s=0;s<=i;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==e||t&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=wo(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=s0(),this._integrationMaterial=r0());let e=this._cubeSize,i=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/Fu);for(let a=0;a<=i;a++){let o=n.lodToRoughness(a,i);if(a>i-e0)r.roughness.value=o,this._cubeMapGenerator.render(t,a,this._integrationMaterial);else{let c=o>0?Math.log2(e)+.5*Math.log2(6/(Uu*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=c,this._cubeMapGenerator.render(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=a0());let i=this._blurMaterial,s=i.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,i),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,i)}};function s0(){return vs("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Uu}u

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
	`)}function r0(){return vs("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Fu}},`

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
	`)}function a0(){return vs("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${t0}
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
	`)}function o0(n){let t=new WeakMap,e=new WeakMap,i=null;function s(h,d=!1){return h==null?null:d?a(h):r(h)}function r(h){if(h&&h.isTexture){let d=h.mapping;if(d===tr||d===er)if(t.has(h)){let p=t.get(h).texture;return o(p,h.mapping)}else{let p=h.image;if(p&&p.height>0){let x=new ur(p.height);return x.fromEquirectangularTexture(n,h),t.set(h,x),h.addEventListener("dispose",l),o(x.texture,h.mapping)}else return null}}return h}function a(h){if(h&&h.isTexture&&h.isPMREMTexture!==!0){let d=h.mapping,p=d===tr||d===er,x=d===ii||d===Mi;if(p||x){let _=e.get(h),f=_!==void 0?_.texture.pmremVersion:0;if(h.isRenderTargetTexture&&h.pmremVersion!==f)return i===null&&(i=new To(n)),_=p?i.fromEquirectangular(h,_):i.fromCubemap(h,_),_.texture.pmremVersion=h.pmremVersion,e.set(h,_),_.texture;if(_!==void 0)return _.texture;{let v=h.image;return p&&v&&v.height>0||x&&v&&c(v)?(i===null&&(i=new To(n)),_=p?i.fromEquirectangular(h):i.fromCubemap(h),_.texture.pmremVersion=h.pmremVersion,e.set(h,_),h.addEventListener("dispose",u),_.texture):null}}}return h}function o(h,d){return d===tr?h.mapping=ii:d===er&&(h.mapping=Mi),h}function c(h){let d=0,p=6;for(let x=0;x<p;x++)h[x]!==void 0&&d++;return d===p}function l(h){let d=h.target;d.removeEventListener("dispose",l);let p=t.get(d);p!==void 0&&(t.delete(d),p.dispose())}function u(h){let d=h.target;d.removeEventListener("dispose",u);let p=e.get(d);p!==void 0&&(e.delete(d),p.dispose())}function m(){t=new WeakMap,e=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:m}}function c0(n){let t={};function e(i){if(t[i]!==void 0)return t[i];let s=n.getExtension(i);return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let s=e(i);return s===null&&Pn("WebGLRenderer: "+i+" extension not supported."),s}}}function l0(n,t,e,i){let s={},r=new WeakMap,a=new FinalizationRegistry(p=>delete s[p]);function o(p){c(p.target)}function c(p){p.index!==null&&t.remove(p.index);for(let _ in p.attributes)t.remove(p.attributes[_]);p.removeEventListener("dispose",o),delete s[p.id],a.unregister(p);let x=r.get(p);x&&(t.remove(x),r.delete(p)),i.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,e.memory.geometries--}function l(p,x){return s[x.id]!==void 0||(x.addEventListener("dispose",o),s[x.id]=new WeakRef(x),a.register(x,x.id,x),e.memory.geometries++),x}function u(p){let x=p.attributes;for(let _ in x)t.update(x[_],n.ARRAY_BUFFER)}function m(p){let x=p.index,_=p.attributes.position,f=0;if(_===void 0)return;let v=x!==null?x.count:_.count-1,S=_.count>=65535?Hs:Vs,y=new S(Math.ceil(v/3)*6,1),M=y.array;if(x!==null){let g=x.array;f=x.version;for(let w=0,E=0;w<v;w+=3){let C=g[w+0],L=g[w+1],U=g[w+2];M[E++]=C,M[E++]=L,M[E++]=L,M[E++]=U,M[E++]=U,M[E++]=C}}else{f=_.version;for(let g=0,w=0;g<v;g+=3){let E=g+0,C=g+1,L=g+2;M[w++]=E,M[w++]=C,M[w++]=C,M[w++]=L,M[w++]=L,M[w++]=E}}y.version=f;let b=r.get(p);b&&t.remove(b),r.set(p,y)}function h(p){let x=r.get(p);if(x){let _=p.index;_!==null&&x.version<_.version&&m(p)}else m(p);return r.get(p)}function d(){for(let p in s){let x=s[p].deref();x!==void 0&&c(x)}}return{get:l,update:u,getWireframeAttribute:h,dispose:d}}function h0(n,t,e){let i;function s(m){i=m}let r,a;function o(m){r=m.type,a=m.bytesPerElement}function c(m,h){n.drawElements(i,h,r,m*a),e.update(h,i,1)}function l(m,h,d){d!==0&&(n.drawElementsInstanced(i,h,r,m*a,d),e.update(h,i,d))}function u(m,h,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,h,0,r,m,0,d);let x=0;for(let _=0;_<d;_++)x+=h[_];e.update(x,i,1)}this.setMode=s,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=u}function u0(n){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(e.calls++,a){case n.TRIANGLES:e.triangles+=o*(r/3);break;case n.LINES:e.lines+=o*(r/2);break;case n.LINE_STRIP:e.lines+=o*(r-1);break;case n.LINE_LOOP:e.lines+=o*r;break;case n.POINTS:e.points+=o*r;break;default:Ft("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function d0(n,t,e){let i=new WeakMap,s=new _e;function r(a,o,c){let l=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,m=u!==void 0?u.length:0,h=i.get(o);if(h===void 0||h.count!==m){let E=function(){g.dispose(),i.delete(o),o.removeEventListener("dispose",E)};h!==void 0&&h.texture.dispose();let d=o.morphAttributes.position!==void 0,p=o.morphAttributes.normal!==void 0,x=o.morphAttributes.color!==void 0,_=o.morphAttributes.position||[],f=o.morphAttributes.normal||[],v=o.morphAttributes.color||[],S=0;d===!0&&(S=1),p===!0&&(S=2),x===!0&&(S=3);let y=o.attributes.position.count*S,M=1;y>t.maxTextureSize&&(M=Math.ceil(y/t.maxTextureSize),y=t.maxTextureSize);let b=new Float32Array(y*M*4*m),g=new zs(b,y,M,m);g.type=dn,g.needsUpdate=!0;let w=S*4;for(let C=0;C<m;C++){let L=_[C],U=f[C],I=v[C],D=y*M*4*C;for(let B=0;B<L.count;B++){let V=B*w;d===!0&&(s.fromBufferAttribute(L,B),b[D+V+0]=s.x,b[D+V+1]=s.y,b[D+V+2]=s.z,b[D+V+3]=0),p===!0&&(s.fromBufferAttribute(U,B),b[D+V+4]=s.x,b[D+V+5]=s.y,b[D+V+6]=s.z,b[D+V+7]=0),x===!0&&(s.fromBufferAttribute(I,B),b[D+V+8]=s.x,b[D+V+9]=s.y,b[D+V+10]=s.z,b[D+V+11]=I.itemSize===4?s.w:1)}}h={count:m,texture:g,size:new Rt(y,M)},i.set(o,h),o.addEventListener("dispose",E)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(n,"morphTexture",a.morphTexture,e);else{let d=0;for(let x=0;x<l.length;x++)d+=l[x];let p=o.morphTargetsRelative?1:1-d;c.getUniforms().setValue(n,"morphTargetBaseInfluence",p),c.getUniforms().setValue(n,"morphTargetInfluences",l)}c.getUniforms().setValue(n,"morphTargetsTexture",h.texture,e),c.getUniforms().setValue(n,"morphTargetsTextureSize",h.size)}return{update:r}}function f0(n,t,e,i,s){let r=new WeakMap;function a(l){let u=s.render.frame,m=l.geometry,h=t.get(l,m);if(r.get(h)!==u&&(t.update(h),r.set(h,u)),l.isInstancedMesh&&(l.hasEventListener("dispose",c)===!1&&l.addEventListener("dispose",c),r.get(l)!==u&&(e.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,n.ARRAY_BUFFER),r.set(l,u))),l.isSkinnedMesh){let d=l.skeleton;r.get(d)!==u&&(d.update(),r.set(d,u))}return h}function o(){r=new WeakMap}function c(l){let u=l.target;u.removeEventListener("dispose",c),i.releaseStatesOfObject(u),e.remove(u.instanceMatrix),u.instanceColor!==null&&e.remove(u.instanceColor)}return{update:a,dispose:o}}var p0={[Tc]:"LINEAR_TONE_MAPPING",[Ac]:"REINHARD_TONE_MAPPING",[Ec]:"CINEON_TONE_MAPPING",[Cc]:"ACES_FILMIC_TONE_MAPPING",[Ic]:"AGX_TONE_MAPPING",[Pc]:"NEUTRAL_TONE_MAPPING",[Rc]:"CUSTOM_TONE_MAPPING"};function m0(n,t,e,i,s,r){let a=new on(t,e,{type:n,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,c=null,l=null,u=new $e;u.setAttribute("position",new me([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new me([0,2,0,0,2,0],2));let m=new va({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),h=new Ke(u,m),d=new Bn(-1,1,1,-1,0,1),p=null,x=null,_=!1,f,v=null,S=[],y=!1,M=performance.now();this.setSize=function(b,g){a.setSize(b,g),o!==null&&o.setSize(b,g),c!==null&&c.setSize(b,g);for(let w=0;w<S.length;w++){let E=S[w];E.setSize&&E.setSize(b,g)}},this.setEffects=function(b){S=b,y=S.length>0&&S[0].isRenderPass===!0;let g=a.width,w=a.height;S.length>0&&o===null&&(o=new on(g,w,{type:Sn,depthBuffer:!1,stencilBuffer:!1}),c=new on(g,w,{type:Sn,depthBuffer:!1,stencilBuffer:!1}));let E=s===!0&&S.some(C=>C.needsDepthTexture===!0);E!==(a.depthTexture!==null)&&(E===!0&&l===null&&(l=new ti(g,w),r===!0&&(l.format=kn,l.type=Vi)),a.dispose(),a.depthTexture=E?l:null,a.resolveDepthBuffer=E,a.storeMultisampledDepthBuffer=E);for(let C=0;C<S.length;C++){let L=S[C];L.setSize&&L.setSize(g,w),E&&L.needsDepthTexture===!0&&L.setDepthTexture&&L.setDepthTexture(l)}},this.begin=function(b,g){if(_||b.toneMapping===zn&&S.length===0)return!1;if(v=g,g!==null){let w=g.width,E=g.height;(a.width!==w||a.height!==E)&&this.setSize(w,E)}return y===!1&&b.setRenderTarget(a),f=b.toneMapping,b.toneMapping=zn,!0},this.hasRenderPass=function(){return y},this.end=function(b){b.toneMapping=f,_=!0;let g=performance.now(),w=(g-M)/1e3;M=g;let E=a,C=o;for(let L=0;L<S.length;L++){let U=S[L];U.enabled!==!1&&(U.render(b,C,E,w),U.needsSwap!==!1&&(E=C,C=C===o?c:o))}if(p!==b.outputColorSpace||x!==b.toneMapping){p=b.outputColorSpace,x=b.toneMapping,m.defines={},ne.getTransfer(p)===he&&(m.defines.SRGB_TRANSFER="");let L=p0[x];L&&(m.defines[L]=""),m.needsUpdate=!0}m.uniforms.tDiffuse.value=E.texture,b.setRenderTarget(v),b.render(h,d),v=null,_=!1},this.isCompositing=function(){return _},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),c!==null&&c.dispose(),l!==null&&l.dispose(),u.dispose(),m.dispose()}}var Ou=new Xe,Bu=new ti(1,1),zu=new qs(1),ku=new zs,Gu=new ca,Vu=new Ws,gu=[],_u=[],xu=new Float32Array(16),vu=new Float32Array(9),yu=new Float32Array(4);function ys(n,t,e){let i=n[0];if(i<=0||i>0)return n;let s=t*e,r=gu[s];if(r===void 0&&(r=new Float32Array(s),gu[s]=r),t!==0){i.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,n[a].toArray(r,o)}return r}function Le(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function De(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function Ao(n,t){let e=_u[t];e===void 0&&(e=new Int32Array(t),_u[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function g0(n,t){let e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function _0(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Le(e,t))return;n.uniform2fv(this.addr,t),De(e,t)}}function x0(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Le(e,t))return;n.uniform3fv(this.addr,t),De(e,t)}}function v0(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Le(e,t))return;n.uniform4fv(this.addr,t),De(e,t)}}function y0(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Le(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),De(e,t)}else{if(Le(e,i))return;yu.set(i),n.uniformMatrix2fv(this.addr,!1,yu),De(e,i)}}function M0(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Le(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),De(e,t)}else{if(Le(e,i))return;vu.set(i),n.uniformMatrix3fv(this.addr,!1,vu),De(e,i)}}function S0(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Le(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),De(e,t)}else{if(Le(e,i))return;xu.set(i),n.uniformMatrix4fv(this.addr,!1,xu),De(e,i)}}function b0(n,t){let e=this.cache;t=Number(t),e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function w0(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Le(e,t))return;n.uniform2iv(this.addr,t),De(e,t)}}function T0(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Le(e,t))return;n.uniform3iv(this.addr,t),De(e,t)}}function A0(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Le(e,t))return;n.uniform4iv(this.addr,t),De(e,t)}}function E0(n,t){let e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function C0(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Le(e,t))return;n.uniform2uiv(this.addr,t),De(e,t)}}function R0(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Le(e,t))return;n.uniform3uiv(this.addr,t),De(e,t)}}function I0(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Le(e,t))return;n.uniform4uiv(this.addr,t),De(e,t)}}function Eo(n){return n.version===0&&(n.compareFunction=Hc,n.needsUpdate=!0),n}function P0(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?r=Eo(Bu):r=Ou,e.setTexture2D(t||r,s)}function L0(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||Gu,s)}function D0(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_CUBE_SHADOW?r=Eo(zu):r=Vu,e.setTextureCube(t||r,s)}function N0(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||ku,s)}function U0(n){switch(n){case 5126:return g0;case 35664:return _0;case 35665:return x0;case 35666:return v0;case 35674:return y0;case 35675:return M0;case 35676:return S0;case 5124:case 35670:return b0;case 35667:case 35671:return w0;case 35668:case 35672:return T0;case 35669:case 35673:return A0;case 5125:return E0;case 36294:return C0;case 36295:return R0;case 36296:return I0;case 35678:case 36198:case 36298:case 36306:case 35682:return P0;case 35679:case 36299:case 36307:return L0;case 35680:case 36300:case 36308:case 36293:return D0;case 36289:case 36303:case 36311:case 36292:return N0}}function F0(n,t){n.uniform1fv(this.addr,t)}function O0(n,t){let e=ys(t,this.size,2);n.uniform2fv(this.addr,e)}function B0(n,t){let e=ys(t,this.size,3);n.uniform3fv(this.addr,e)}function z0(n,t){let e=ys(t,this.size,4);n.uniform4fv(this.addr,e)}function k0(n,t){let e=ys(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function G0(n,t){let e=ys(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function V0(n,t){let e=ys(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function H0(n,t){n.uniform1iv(this.addr,t)}function W0(n,t){n.uniform2iv(this.addr,t)}function X0(n,t){n.uniform3iv(this.addr,t)}function q0(n,t){n.uniform4iv(this.addr,t)}function Y0(n,t){n.uniform1uiv(this.addr,t)}function Z0(n,t){n.uniform2uiv(this.addr,t)}function J0(n,t){n.uniform3uiv(this.addr,t)}function $0(n,t){n.uniform4uiv(this.addr,t)}function K0(n,t,e){let i=this.cache,s=t.length,r=Ao(e,s);Le(i,r)||(n.uniform1iv(this.addr,r),De(i,r));let a;this.type===n.SAMPLER_2D_SHADOW?a=Eo(Bu):a=Ou;for(let o=0;o!==s;++o)e.setTexture2D(t[o]||a,r[o])}function Q0(n,t,e){let i=this.cache,s=t.length,r=Ao(e,s);Le(i,r)||(n.uniform1iv(this.addr,r),De(i,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||Gu,r[a])}function j0(n,t,e){let i=this.cache,s=t.length,r=Ao(e,s);Le(i,r)||(n.uniform1iv(this.addr,r),De(i,r));let a;this.type===n.SAMPLER_CUBE_SHADOW?a=Eo(zu):a=Vu;for(let o=0;o!==s;++o)e.setTextureCube(t[o]||a,r[o])}function tg(n,t,e){let i=this.cache,s=t.length,r=Ao(e,s);Le(i,r)||(n.uniform1iv(this.addr,r),De(i,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||ku,r[a])}function eg(n){switch(n){case 5126:return F0;case 35664:return O0;case 35665:return B0;case 35666:return z0;case 35674:return k0;case 35675:return G0;case 35676:return V0;case 5124:case 35670:return H0;case 35667:case 35671:return W0;case 35668:case 35672:return X0;case 35669:case 35673:return q0;case 5125:return Y0;case 36294:return Z0;case 36295:return J0;case 36296:return $0;case 35678:case 36198:case 36298:case 36306:case 35682:return K0;case 35679:case 36299:case 36307:return Q0;case 35680:case 36300:case 36308:case 36293:return j0;case 36289:case 36303:case 36311:case 36292:return tg}}var al=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=U0(e.type)}},ol=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=eg(e.type)}},cl=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],i)}}},il=/(\w+)(\])?(\[|\.)?/g;function Mu(n,t){n.seq.push(t),n.map[t.id]=t}function ng(n,t,e){let i=n.name,s=i.length;for(il.lastIndex=0;;){let r=il.exec(i),a=il.lastIndex,o=r[1],c=r[2]==="]",l=r[3];if(c&&(o=o|0),l===void 0||l==="["&&a+2===s){Mu(e,l===void 0?new al(o,n,t):new ol(o,n,t));break}else{let m=e.map[o];m===void 0&&(m=new cl(o),Mu(e,m)),e=m}}}var _s=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){let o=t.getActiveUniform(e,a),c=t.getUniformLocation(e,o.name);ng(o,c,this)}let s=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,i,s){let r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){let s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],c=i[o.id];c.needsUpdate!==!1&&o.setValue(t,c.value,s)}}static seqWithValue(t,e){let i=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&i.push(a)}return i}};function Su(n,t,e){let i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}var ig=37297,sg=0;function rg(n,t){let e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;i.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return i.join(`
`)}var bu=new kt;function ag(n){ne._getMatrix(bu,ne.workingColorSpace,n);let t=`mat3( ${bu.elements.map(e=>e.toFixed(4))} )`;switch(ne.getTransfer(n)){case Os:return[t,"LinearTransferOETF"];case he:return[t,"sRGBTransferOETF"];default:return Ot("WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function wu(n,t,e){let i=n.getShaderParameter(t,n.COMPILE_STATUS),r=(n.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+rg(n.getShaderSource(t),o)}else return r}function og(n,t){let e=ag(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var cg={[Tc]:"Linear",[Ac]:"Reinhard",[Ec]:"Cineon",[Cc]:"ACESFilmic",[Ic]:"AgX",[Pc]:"Neutral",[Rc]:"Custom"};function lg(n,t){let e=cg[t];return e===void 0?(Ot("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var So=new G;function hg(){ne.getLuminanceCoefficients(So);let n=So.x.toFixed(4),t=So.y.toFixed(4),e=So.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function ug(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(hr).join(`
`)}function dg(n){let t=[];for(let e in n){let i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function fg(n,t){let e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(t,s),a=r.name,o=1;r.type===n.FLOAT_MAT2&&(o=2),r.type===n.FLOAT_MAT3&&(o=3),r.type===n.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:n.getAttribLocation(t,a),locationSize:o}}return e}function hr(n){return n!==""}function Tu(n,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Au(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var pg=/^[ \t]*#include +<([\w\d./]+)>/gm;function ll(n){return n.replace(pg,mg)}function mg(n,t){let e=Yt[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return ll(e)}var gg=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Eu(n){return n.replace(gg,_g)}function _g(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Cu(n){let t=`precision ${n.precision} float;
	precision ${n.precision} int;
	precision ${n.precision} sampler2D;
	precision ${n.precision} samplerCube;
	precision ${n.precision} sampler3D;
	precision ${n.precision} sampler2DArray;
	precision ${n.precision} sampler2DShadow;
	precision ${n.precision} samplerCubeShadow;
	precision ${n.precision} sampler2DArrayShadow;
	precision ${n.precision} isampler2D;
	precision ${n.precision} isampler3D;
	precision ${n.precision} isamplerCube;
	precision ${n.precision} isampler2DArray;
	precision ${n.precision} usampler2D;
	precision ${n.precision} usampler3D;
	precision ${n.precision} usamplerCube;
	precision ${n.precision} usampler2DArray;
	`;return n.precision==="highp"?t+=`
#define HIGH_PRECISION`:n.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}var xg={[Bi]:"SHADOWMAP_TYPE_PCF",[ps]:"SHADOWMAP_TYPE_VSM"};function vg(n){return xg[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var yg={[Mi]:"ENVMAP_MODE_REFRACTION"};function Mg(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":yg[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Sg={[wc]:"ENVMAP_BLENDING_MULTIPLY",[qh]:"ENVMAP_BLENDING_MIX",[Yh]:"ENVMAP_BLENDING_ADD"};function bg(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":Sg[n.combine]||"ENVMAP_BLENDING_NONE"}function wg(n,t,e,i){let s=n.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,c=vg(e),l=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=Mg(e),m=bg(e),h=ug(e),d=dg(r),p=s.createProgram(),x,_,f=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(x=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(hr).join(`
`),x.length>0&&(x+=`
`),_=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(hr).join(`
`),_.length>0&&(_+=`
`)):(x=[Cu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(hr).join(`
`),_=[Cu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+u:"",e.envMap?"#define "+m:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==zn?"#define TONE_MAPPING":"",e.toneMapping!==zn?Yt.tonemapping_pars_fragment:"",e.toneMapping!==zn?lg("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Yt.colorspace_pars_fragment,og("linearToOutputTexel",e.outputColorSpace),hg(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(hr).join(`
`)),a=ll(a),a=Tu(a,e),a=Au(a,e),o=ll(o),o=Tu(o,e),o=Au(o,e),a=Eu(a),o=Eu(o),e.isRawShaderMaterial!==!0&&(f=`#version 300 es
`,x=[h,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,_=["#define varying in",e.glslVersion===Wc?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Wc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+_);let v=f+x+a,S=f+_+o,y=Su(s,s.VERTEX_SHADER,v),M=Su(s,s.FRAGMENT_SHADER,S);s.attachShader(p,y),s.attachShader(p,M),e.index0AttributeName!==void 0?s.bindAttribLocation(p,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(p,0,"position"),s.linkProgram(p);function b(C){if(n.debug.checkShaderErrors){let L=s.getProgramInfoLog(p)||"",U=s.getShaderInfoLog(y)||"",I=s.getShaderInfoLog(M)||"",D=L.trim(),B=U.trim(),V=I.trim(),P=!0,z=!0;if(s.getProgramParameter(p,s.LINK_STATUS)===!1)if(P=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,p,y,M);else{let O=wu(s,y,"vertex"),H=wu(s,M,"fragment");Ft("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(p,s.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+D+`
`+O+`
`+H)}else D!==""?Ot("WebGLProgram: Program Info Log:",D):(B===""||V==="")&&(z=!1);z&&(C.diagnostics={runnable:P,programLog:D,vertexShader:{log:B,prefix:x},fragmentShader:{log:V,prefix:_}})}s.deleteShader(y),s.deleteShader(M),g=new _s(s,p),w=fg(s,p)}let g;this.getUniforms=function(){return g===void 0&&b(this),g};let w;this.getAttributes=function(){return w===void 0&&b(this),w};let E=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return E===!1&&(E=s.getProgramParameter(p,ig)),E},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(p),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=sg++,this.cacheKey=t,this.usedTimes=1,this.program=p,this.vertexShader=y,this.fragmentShader=M,this}var Tg=0,hl=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,i){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new ul(t),e.set(t,i)),i}},ul=class{constructor(t){this.id=Tg++,this.code=t,this.usedTimes=0}};function Ag(n){return n===Si||n===ar||n===or}function Eg(n,t,e,i,s,r){let a=new ks,o=new hl,c=new Set,l=[],u=new Map,m=i.logarithmicDepthBuffer,h={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(g){return c.add(g),g===0?"uv":`uv${g}`}function p(g,w,E,C,L,U){let I=C.fog,D=L.geometry,B=g.isMeshStandardMaterial||g.isMeshLambertMaterial||g.isMeshPhongMaterial?C.environment:null,V=g.isMeshStandardMaterial||g.isMeshLambertMaterial&&!g.envMap||g.isMeshPhongMaterial&&!g.envMap,P=t.get(g.envMap||B,V),z=h[g.type],O=i.precision;g.precision!==null&&(O=i.getMaxPrecision(g.precision),O!==g.precision&&Ot("WebGLProgram.getParameters:",g.precision,"not supported, using",O,"instead."));let H=D.morphAttributes.position||D.morphAttributes.normal||D.morphAttributes.color,j=H!==void 0?H.length:0,tt=0;D.morphAttributes.position!==void 0&&(tt=1),D.morphAttributes.normal!==void 0&&(tt=2),D.morphAttributes.color!==void 0&&(tt=3);let St,Z,et,at;if(z){let xt=Vn[z];St=xt.vertexShader,Z=xt.fragmentShader}else{St=g.vertexShader,Z=g.fragmentShader;let xt=o.getVertexShaderStage(g),qt=o.getFragmentShaderStage(g);o.update(g,xt,qt),et=xt.id,at=qt.id}let mt=n.getRenderTarget(),rt=n.state.buffers.depth.getReversed(),Mt=L.isInstancedMesh===!0,$t=L.isBatchedMesh===!0,bt=!!g.map,Vt=!!g.matcap,Zt=!!P,Bt=Zt&&P.isPMREMTexture===!0,le=!!g.aoMap,Kt=!!g.lightMap,fe=!!g.bumpMap&&g.wireframe===!1,Jt=!!g.normalMap,we=!!g.displacementMap,se=!!g.emissiveMap,ue=!!g.metalnessMap,Te=!!g.roughnessMap,Ce=g.anisotropy>0,F=g.clearcoat>0,de=g.diffuseRoughness>0,Dt=g.dispersion>0,Ht=g.retroreflectivity>0,ot=g.iridescence>0,xe=g.sheen>0,Nt=g.transmission>0,Gt=Ce&&!!g.anisotropyMap,R=F&&!!g.clearcoatMap,T=F&&!!g.clearcoatNormalMap,W=F&&!!g.clearcoatRoughnessMap,nt=de&&!!g.diffuseRoughnessMap,Q=ot&&!!g.iridescenceMap,ht=ot&&!!g.iridescenceThicknessMap,dt=xe&&!!g.sheenColorMap,$=xe&&!!g.sheenRoughnessMap,K=!!g.specularMap,ut=!!g.specularColorMap,wt=!!g.specularIntensityMap,N=Nt&&!!g.transmissionMap,J=Nt&&!!g.thicknessMap,it=!!g.gradientMap,ct=!!g.alphaMap,gt=g.alphaTest>0,_t=!!g.alphaHash,Ut=!!g.extensions,st=zn;g.toneMapped&&(mt===null||mt.isXRRenderTarget===!0)&&(st=n.toneMapping);let Xt=Bt?P.isCompressedCubeTexture?P.image[0].mipmaps:P.mipmaps:null,Ct={shaderID:z,shaderType:g.type,shaderName:g.name,vertexShader:St,fragmentShader:Z,defines:g.defines,customVertexShaderID:et,customFragmentShaderID:at,isRawShaderMaterial:g.isRawShaderMaterial===!0,glslVersion:g.glslVersion,precision:O,batching:$t,batchingColor:$t&&L._colorsTexture!==null,instancing:Mt,instancingColor:Mt&&L.instanceColor!==null,instancingMorph:Mt&&L.morphTexture!==null,outputColorSpace:mt===null?n.outputColorSpace:mt.isXRRenderTarget===!0?mt.texture.colorSpace:ne.workingColorSpace,alphaToCoverage:!!g.alphaToCoverage,map:bt,matcap:Vt,envMap:Zt,envMapMode:Zt&&P.mapping,envMapPMREM:Bt,envMapMaxLod:Bt?Xt.length-1:null,envMapSize:Bt?Xt[0].width:null,aoMap:le,lightMap:Kt,bumpMap:fe,normalMap:Jt,displacementMap:we,emissiveMap:se,normalMapObjectSpace:Jt&&g.normalMapType===$h,normalMapTangentSpace:Jt&&g.normalMapType===vo,packedNormalMap:Jt&&g.normalMapType===vo&&Ag(g.normalMap.format),metalnessMap:ue,roughnessMap:Te,anisotropy:Ce,anisotropyMap:Gt,clearcoat:F,clearcoatMap:R,clearcoatNormalMap:T,clearcoatRoughnessMap:W,diffuseRoughness:de,diffuseRoughnessMap:nt,dispersion:Dt,retroreflection:Ht,iridescence:ot,iridescenceMap:Q,iridescenceThicknessMap:ht,sheen:xe,sheenColorMap:dt,sheenRoughnessMap:$,specularMap:K,specularColorMap:ut,specularIntensityMap:wt,transmission:Nt,transmissionMap:N,thicknessMap:J,gradientMap:it,opaque:g.transparent===!1&&g.blending===ms&&g.alphaToCoverage===!1,alphaMap:ct,alphaTest:gt,alphaHash:_t,combine:g.combine,mapUv:bt&&d(g.map.channel),aoMapUv:le&&d(g.aoMap.channel),lightMapUv:Kt&&d(g.lightMap.channel),bumpMapUv:fe&&d(g.bumpMap.channel),normalMapUv:Jt&&d(g.normalMap.channel),displacementMapUv:we&&d(g.displacementMap.channel),emissiveMapUv:se&&d(g.emissiveMap.channel),metalnessMapUv:ue&&d(g.metalnessMap.channel),roughnessMapUv:Te&&d(g.roughnessMap.channel),anisotropyMapUv:Gt&&d(g.anisotropyMap.channel),clearcoatMapUv:R&&d(g.clearcoatMap.channel),clearcoatNormalMapUv:T&&d(g.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:W&&d(g.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:nt&&d(g.diffuseRoughnessMap.channel),iridescenceMapUv:Q&&d(g.iridescenceMap.channel),iridescenceThicknessMapUv:ht&&d(g.iridescenceThicknessMap.channel),sheenColorMapUv:dt&&d(g.sheenColorMap.channel),sheenRoughnessMapUv:$&&d(g.sheenRoughnessMap.channel),specularMapUv:K&&d(g.specularMap.channel),specularColorMapUv:ut&&d(g.specularColorMap.channel),specularIntensityMapUv:wt&&d(g.specularIntensityMap.channel),transmissionMapUv:N&&d(g.transmissionMap.channel),thicknessMapUv:J&&d(g.thicknessMap.channel),alphaMapUv:ct&&d(g.alphaMap.channel),vertexTangents:!!D.attributes.tangent&&(Jt||Ce),vertexNormals:!!D.attributes.normal,vertexColors:g.vertexColors,vertexAlphas:g.vertexColors===!0&&!!D.attributes.color&&D.attributes.color.itemSize===4,pointsUvs:L.isPoints===!0&&!!D.attributes.uv&&(bt||ct),fog:!!I,useFog:g.fog===!0,fogExp2:!!I&&I.isFogExp2,flatShading:g.wireframe===!1&&(g.flatShading===!0||D.attributes.normal===void 0&&Jt===!1&&(g.isMeshLambertMaterial||g.isMeshPhongMaterial||g.isMeshStandardMaterial||g.isMeshPhysicalMaterial)),sizeAttenuation:g.sizeAttenuation===!0,logarithmicDepthBuffer:m,reversedDepthBuffer:rt,skinning:L.isSkinnedMesh===!0,hasPositionAttribute:D.attributes.position!==void 0,morphTargets:D.morphAttributes.position!==void 0,morphNormals:D.morphAttributes.normal!==void 0,morphColors:D.morphAttributes.color!==void 0,morphTargetsCount:j,morphTextureStride:tt,numSunLights:w.sun.length,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numSunLightShadows:w.sunShadowMap.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbeGrids:U.filter(xt=>xt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:g.dithering,shadowMapEnabled:n.shadowMap.enabled&&E.length>0,shadowMapType:n.shadowMap.type,toneMapping:st,decodeVideoTexture:bt&&g.map.isVideoTexture===!0&&ne.getTransfer(g.map.colorSpace)===he,decodeVideoTextureEmissive:se&&g.emissiveMap.isVideoTexture===!0&&ne.getTransfer(g.emissiveMap.colorSpace)===he,premultipliedAlpha:g.premultipliedAlpha,doubleSided:g.side===Qe,flipSided:g.side===qe,useDepthPacking:g.depthPacking>=0,depthPacking:g.depthPacking||0,index0AttributeName:g.index0AttributeName,extensionClipCullDistance:Ut&&g.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ut&&g.extensions.multiDraw===!0||$t)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:g.customProgramCacheKey()};return Ct.vertexUv1s=c.has(1),Ct.vertexUv2s=c.has(2),Ct.vertexUv3s=c.has(3),c.clear(),Ct}function x(g){let w=[];if(g.shaderID?w.push(g.shaderID):(w.push(g.customVertexShaderID),w.push(g.customFragmentShaderID)),g.defines!==void 0)for(let E in g.defines)w.push(E),w.push(g.defines[E]);return g.isRawShaderMaterial===!1&&(_(w,g),f(w,g)),w.push(g.customProgramCacheKey),w.join()}function _(g,w){g.push(w.precision),g.push(w.outputColorSpace),g.push(w.envMapMode),g.push(w.envMapPMREM),g.push(w.envMapMaxLod),g.push(w.envMapSize),g.push(w.mapUv),g.push(w.alphaMapUv),g.push(w.lightMapUv),g.push(w.aoMapUv),g.push(w.bumpMapUv),g.push(w.normalMapUv),g.push(w.displacementMapUv),g.push(w.emissiveMapUv),g.push(w.metalnessMapUv),g.push(w.roughnessMapUv),g.push(w.anisotropyMapUv),g.push(w.clearcoatMapUv),g.push(w.clearcoatNormalMapUv),g.push(w.clearcoatRoughnessMapUv),g.push(w.diffuseRoughnessMapUv),g.push(w.iridescenceMapUv),g.push(w.iridescenceThicknessMapUv),g.push(w.sheenColorMapUv),g.push(w.sheenRoughnessMapUv),g.push(w.specularMapUv),g.push(w.specularColorMapUv),g.push(w.specularIntensityMapUv),g.push(w.transmissionMapUv),g.push(w.thicknessMapUv),g.push(w.combine),g.push(w.fogExp2),g.push(w.sizeAttenuation),g.push(w.morphTargetsCount),g.push(w.numSunLights),g.push(w.numDirLights),g.push(w.numPointLights),g.push(w.numSpotLights),g.push(w.numSpotLightMaps),g.push(w.numHemiLights),g.push(w.numRectAreaLights),g.push(w.numSunLightShadows),g.push(w.numDirLightShadows),g.push(w.numPointLightShadows),g.push(w.numSpotLightShadows),g.push(w.numSpotLightShadowsWithMaps),g.push(w.numLightProbeGrids),g.push(w.shadowMapType),g.push(w.toneMapping),g.push(w.numClippingPlanes),g.push(w.numClipIntersection),g.push(w.depthPacking)}function f(g,w){a.disableAll(),w.instancing&&a.enable(0),w.instancingColor&&a.enable(1),w.instancingMorph&&a.enable(2),w.matcap&&a.enable(3),w.envMap&&a.enable(4),w.normalMapObjectSpace&&a.enable(5),w.normalMapTangentSpace&&a.enable(6),w.clearcoat&&a.enable(7),w.iridescence&&a.enable(8),w.alphaTest&&a.enable(9),w.vertexColors&&a.enable(10),w.vertexAlphas&&a.enable(11),w.vertexUv1s&&a.enable(12),w.vertexUv2s&&a.enable(13),w.vertexUv3s&&a.enable(14),w.vertexTangents&&a.enable(15),w.anisotropy&&a.enable(16),w.alphaHash&&a.enable(17),w.batching&&a.enable(18),w.dispersion&&a.enable(19),w.retroreflection&&a.enable(24),w.diffuseRoughness&&a.enable(25),w.batchingColor&&a.enable(20),w.gradientMap&&a.enable(21),w.packedNormalMap&&a.enable(22),w.vertexNormals&&a.enable(23),g.push(a.mask),a.disableAll(),w.fog&&a.enable(0),w.useFog&&a.enable(1),w.flatShading&&a.enable(2),w.logarithmicDepthBuffer&&a.enable(3),w.reversedDepthBuffer&&a.enable(4),w.skinning&&a.enable(5),w.morphTargets&&a.enable(6),w.morphNormals&&a.enable(7),w.morphColors&&a.enable(8),w.premultipliedAlpha&&a.enable(9),w.shadowMapEnabled&&a.enable(10),w.doubleSided&&a.enable(11),w.flipSided&&a.enable(12),w.useDepthPacking&&a.enable(13),w.dithering&&a.enable(14),w.transmission&&a.enable(15),w.sheen&&a.enable(16),w.opaque&&a.enable(17),w.pointsUvs&&a.enable(18),w.decodeVideoTexture&&a.enable(19),w.decodeVideoTextureEmissive&&a.enable(20),w.alphaToCoverage&&a.enable(21),w.numLightProbeGrids>0&&a.enable(22),w.hasPositionAttribute&&a.enable(23),g.push(a.mask)}function v(g){let w=h[g.type],E;if(w){let C=Vn[w];E=lu.clone(C.uniforms)}else E=g.uniforms;return E}function S(g,w){let E=u.get(w);return E!==void 0?++E.usedTimes:(E=new wg(n,w,g,s),l.push(E),u.set(w,E)),E}function y(g){if(--g.usedTimes===0){let w=l.indexOf(g);l[w]=l[l.length-1],l.pop(),u.delete(g.cacheKey),g.destroy()}}function M(g){o.remove(g)}function b(){o.dispose()}return{getParameters:p,getProgramCacheKey:x,getUniforms:v,acquireProgram:S,releaseProgram:y,releaseShaderCache:M,programs:l,dispose:b}}function Cg(){let n=new WeakMap;function t(a){return n.has(a)}function e(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function s(a,o,c){n.get(a)[o]=c}function r(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:r}}function Rg(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.materialVariant!==t.materialVariant?n.materialVariant-t.materialVariant:n.z!==t.z?n.z-t.z:n.id-t.id}function Ru(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function Iu(){let n=[],t=0,e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function a(h){let d=0;return h.isInstancedMesh&&(d+=2),h.isSkinnedMesh&&(d+=1),d}function o(h,d,p,x,_,f){let v=n[t];return v===void 0?(v={id:h.id,object:h,geometry:d,material:p,materialVariant:a(h),groupOrder:x,renderOrder:h.renderOrder,z:_,group:f},n[t]=v):(v.id=h.id,v.object=h,v.geometry=d,v.material=p,v.materialVariant=a(h),v.groupOrder=x,v.renderOrder=h.renderOrder,v.z=_,v.group=f),t++,v}function c(h,d,p,x,_,f,v){v.reversedDepth===!0&&(_=-_);let S=o(h,d,p,x,_,f);p.transmission>0?i.push(S):p.transparent===!0?s.push(S):e.push(S)}function l(h,d,p,x,_,f){let v=o(h,d,p,x,_,f);p.transmission>0?i.unshift(v):p.transparent===!0?s.unshift(v):e.unshift(v)}function u(h,d){e.length>1&&e.sort(h||Rg),i.length>1&&i.sort(d||Ru),s.length>1&&s.sort(d||Ru)}function m(){for(let h=t,d=n.length;h<d;h++){let p=n[h];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:c,unshift:l,finish:m,sort:u}}function Ig(){let n=new WeakMap;function t(i,s){let r=n.get(i),a;return r===void 0?(a=new Iu,n.set(i,[a])):s>=r.length?(a=new Iu,r.push(a)):a=r[s],a}function e(){n=new WeakMap}return{get:t,dispose:e}}function Pg(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new G,color:new Wt};break;case"SpotLight":e={position:new G,direction:new G,color:new Wt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new G,color:new Wt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new G,skyColor:new Wt,groundColor:new Wt};break;case"RectAreaLight":e={color:new Wt,position:new G,halfWidth:new G,halfHeight:new G};break}return n[t.id]=e,e}}}function Lg(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Rt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Rt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Rt,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}var Dg=0;function Ng(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function Ug(n){let t=new Pg,e=Lg(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new G,r=new Me,a=new Me;function o(l){let u=0,m=0,h=0,d=0,p=0,x=0,_=0,f=0,v=0,S=0,y=0,M=0,b=0,g=0,w=0,E=0;l.sort(Ng);for(let L=0,U=l.length;L<U;L++){let I=l[L],D=I.color,B=I.intensity,V=I.distance,P=null;if(I.shadow&&I.shadow.map&&(I.shadow.map.texture.format===Si?P=I.shadow.map.texture:P=I.shadow.map.depthTexture||I.shadow.map.texture),I.isAmbientLight)u+=D.r*B,m+=D.g*B,h+=D.b*B;else if(I.isSunLight){let z=t.get(I);if(z.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let O=I.shadow,H=e.get(I);H.shadowIntensity=O.intensity,H.shadowBias=O.bias,H.shadowNormalBias=O.normalBias,H.shadowRadius=O.radius,H.shadowMapSize.copy(O.mapSize).multiply(O.getFrameExtents()),i.sunShadow[p]=H,i.sunShadowMap[p]=P;let j=O.getViewportCount();for(let tt=0;tt<j;tt++)i.sunShadowMatrix[x+tt]=O.getMatrix(tt),i.sunShadowCascade[x+tt]=O._cascadeData[tt];x+=j,p++}i.sun[d]=z,d++}else if(I.isDirectionalLight){let z=t.get(I);if(z.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let O=I.shadow,H=e.get(I);H.shadowIntensity=O.intensity,H.shadowBias=O.bias,H.shadowNormalBias=O.normalBias,H.shadowRadius=O.radius,H.shadowMapSize=O.mapSize,i.directionalShadow[_]=H,i.directionalShadowMap[_]=P,i.directionalShadowMatrix[_]=I.shadow.matrix,M++}i.directional[_]=z,_++}else if(I.isSpotLight){let z=t.get(I);z.position.setFromMatrixPosition(I.matrixWorld),z.color.copy(D).multiplyScalar(B),z.distance=V,z.coneCos=Math.cos(I.angle),z.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),z.decay=I.decay,i.spot[v]=z;let O=I.shadow;if(I.map&&(i.spotLightMap[w]=I.map,w++,O.updateMatrices(I),I.castShadow&&E++),i.spotLightMatrix[v]=O.matrix,I.castShadow){let H=e.get(I);H.shadowIntensity=O.intensity,H.shadowBias=O.bias,H.shadowNormalBias=O.normalBias,H.shadowRadius=O.radius,H.shadowMapSize=O.mapSize,i.spotShadow[v]=H,i.spotShadowMap[v]=P,g++}v++}else if(I.isRectAreaLight){let z=t.get(I);z.color.copy(D).multiplyScalar(B),z.halfWidth.set(I.width*.5,0,0),z.halfHeight.set(0,I.height*.5,0),i.rectArea[S]=z,S++}else if(I.isPointLight){let z=t.get(I);if(z.color.copy(I.color).multiplyScalar(I.intensity),z.distance=I.distance,z.decay=I.decay,I.castShadow){let O=I.shadow,H=e.get(I);H.shadowIntensity=O.intensity,H.shadowBias=O.bias,H.shadowNormalBias=O.normalBias,H.shadowRadius=O.radius,H.shadowMapSize=O.mapSize,H.shadowCameraNear=O.camera.near,H.shadowCameraFar=O.camera.far,i.pointShadow[f]=H,i.pointShadowMap[f]=P,i.pointShadowMatrix[f]=I.shadow.matrix,b++}i.point[f]=z,f++}else if(I.isHemisphereLight){let z=t.get(I);z.skyColor.copy(I.color).multiplyScalar(B),z.groundColor.copy(I.groundColor).multiplyScalar(B),i.hemi[y]=z,y++}}S>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=vt.LTC_FLOAT_1,i.rectAreaLTC2=vt.LTC_FLOAT_2):(i.rectAreaLTC1=vt.LTC_HALF_1,i.rectAreaLTC2=vt.LTC_HALF_2)),i.ambient[0]=u,i.ambient[1]=m,i.ambient[2]=h;let C=i.hash;(C.sunLength!==d||C.directionalLength!==_||C.pointLength!==f||C.spotLength!==v||C.rectAreaLength!==S||C.hemiLength!==y||C.numSunShadows!==p||C.numDirectionalShadows!==M||C.numPointShadows!==b||C.numSpotShadows!==g||C.numSpotMaps!==w)&&(i.sun.length=d,i.directional.length=_,i.spot.length=v,i.rectArea.length=S,i.point.length=f,i.hemi.length=y,i.sunShadow.length=p,i.sunShadowMap.length=p,i.sunShadowMatrix.length=x,i.sunShadowCascade.length=x,i.directionalShadow.length=M,i.directionalShadowMap.length=M,i.directionalShadowMatrix.length=M,i.pointShadow.length=b,i.pointShadowMap.length=b,i.pointShadowMatrix.length=b,i.spotShadow.length=g,i.spotShadowMap.length=g,i.spotLightMatrix.length=g+w-E,i.spotLightMap.length=w,i.numSpotLightShadowsWithMaps=E,C.sunLength=d,C.directionalLength=_,C.pointLength=f,C.spotLength=v,C.rectAreaLength=S,C.hemiLength=y,C.numSunShadows=p,C.numDirectionalShadows=M,C.numPointShadows=b,C.numSpotShadows=g,C.numSpotMaps=w,i.version=Dg++)}function c(l,u){let m=0,h=0,d=0,p=0,x=0,_=0,f=u.matrixWorldInverse;for(let v=0,S=l.length;v<S;v++){let y=l[v];if(y.isSunLight){let M=i.sun[m];M.direction.setFromMatrixPosition(y.matrixWorld),M.direction.transformDirection(f),m++}else if(y.isDirectionalLight){let M=i.directional[h];M.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(f),h++}else if(y.isSpotLight){let M=i.spot[p];M.position.setFromMatrixPosition(y.matrixWorld),M.position.applyMatrix4(f),M.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(f),p++}else if(y.isRectAreaLight){let M=i.rectArea[x];M.position.setFromMatrixPosition(y.matrixWorld),M.position.applyMatrix4(f),a.identity(),r.copy(y.matrixWorld),r.premultiply(f),a.extractRotation(r),M.halfWidth.set(y.width*.5,0,0),M.halfHeight.set(0,y.height*.5,0),M.halfWidth.applyMatrix4(a),M.halfHeight.applyMatrix4(a),x++}else if(y.isPointLight){let M=i.point[d];M.position.setFromMatrixPosition(y.matrixWorld),M.position.applyMatrix4(f),d++}else if(y.isHemisphereLight){let M=i.hemi[_];M.direction.setFromMatrixPosition(y.matrixWorld),M.direction.transformDirection(f),_++}}}return{setup:o,setupView:c,state:i}}function Pu(n){let t=new Ug(n),e=[],i=[],s=[];function r(m){u.camera=m,e.length=0,i.length=0,s.length=0}function a(m){m.isLightProbeGrid?s.push(m):e.push(m)}function o(m){i.push(m)}function c(){t.setup(e),s.sort((m,h)=>m.priority-h.priority||m.id-h.id)}function l(m){t.setupView(e,m)}let u={lightsArray:e,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:u,setupLights:c,setupLightsView:l,pushLight:a,pushShadow:o}}function Fg(n){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new Pu(n),t.set(s,[o])):r>=a.length?(o=new Pu(n),a.push(o)):o=a[r],o}function i(){t=new WeakMap}return{get:e,dispose:i}}var Og=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Bg=`uniform sampler2D shadow_pass;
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
			vec2 distribution = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution, 0.0 ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution, 0.0 ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,zg=[new G(1,0,0),new G(-1,0,0),new G(0,1,0),new G(0,-1,0),new G(0,0,1),new G(0,0,-1)],kg=[new G(0,-1,0),new G(0,-1,0),new G(0,0,1),new G(0,0,-1),new G(0,-1,0),new G(0,-1,0)],Lu=new Me,lr=new G,sl=new G;function Gg(n,t,e){let i=new pi,s=new Rt,r=new Rt,a=new _e,o=new ya,c=new Ma,l={},u=e.maxTextureSize,m={[yi]:qe,[qe]:yi,[Qe]:Qe},h=new On({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Rt},radius:{value:4}},vertexShader:Og,fragmentShader:Bg}),d=h.clone();d.defines.HORIZONTAL_PASS=1;let p=new $e;p.setAttribute("position",new Ln(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new Ke(p,h),_=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Bi;let f=this.type;this.render=function(b,g,w){if(_.enabled===!1||_.autoUpdate===!1&&_.needsUpdate===!1||b.length===0)return;this.type===Eh&&(Ot("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Bi);let E=n.getRenderTarget(),C=n.getActiveCubeFace(),L=n.getActiveMipmapLevel(),U=n.state;U.setBlending(zi),U.buffers.depth.getReversed()===!0?U.buffers.color.setClear(0,0,0,0):U.buffers.color.setClear(1,1,1,1),U.buffers.depth.setTest(!0),U.setScissorTest(!1);let I=f!==this.type;I&&g.traverse(function(D){D.material&&(Array.isArray(D.material)?D.material.forEach(B=>B.needsUpdate=!0):D.material.needsUpdate=!0)});for(let D=0,B=b.length;D<B;D++){let V=b[D],P=V.shadow;if(P===void 0){Ot("WebGLShadowMap:",V,"has no shadow.");continue}if(P.autoUpdate===!1&&P.needsUpdate===!1)continue;s.copy(P.mapSize);let z=P.getFrameExtents();s.multiply(z),r.copy(P.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/z.x),s.x=r.x*z.x,P.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/z.y),s.y=r.y*z.y,P.mapSize.y=r.y));let O=n.state.buffers.depth.getReversed();if(P.camera._reversedDepth=O,P.map===null||I===!0){if(P.map!==null&&(P.map.depthTexture!==null&&(P.map.depthTexture.dispose(),P.map.depthTexture=null),P.map.dispose()),this.type===ps){if(V.isPointLight){Ot("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}P.map=new on(s.x,s.y,{format:Si,type:Sn,minFilter:We,magFilter:We,generateMipmaps:!1}),P.map.texture.name=V.name+".shadowMap",P.map.depthTexture=new ti(s.x,s.y,dn),P.map.depthTexture.name=V.name+".shadowMapDepth",P.map.depthTexture.format=Dn,P.map.depthTexture.compareFunction=null,P.map.depthTexture.minFilter=be,P.map.depthTexture.magFilter=be}else V.isPointLight?(P.map=new ur(s.x),P.map.depthTexture=new qs(s.x,Mn)):(P.map=new on(s.x,s.y),P.map.depthTexture=new ti(s.x,s.y,Mn)),P.map.depthTexture.name=V.name+".shadowMap",P.map.depthTexture.format=Dn,this.type===Bi?(P.map.depthTexture.compareFunction=O?Vc:Gc,P.map.depthTexture.minFilter=We,P.map.depthTexture.magFilter=We):(P.map.depthTexture.compareFunction=null,P.map.depthTexture.minFilter=be,P.map.depthTexture.magFilter=be);P.camera.updateProjectionMatrix()}P.map.isWebGLCubeRenderTarget!==!0&&(P.map.width!==s.x||P.map.height!==s.y)&&P.map.setSize(s.x,s.y);let H=P.map.isWebGLCubeRenderTarget?6:P.getViewportCount();V.isPointLight!==!0&&P.updateMatrices(V,w);let j=(P.camera.layers.mask&4294967294)!==0?P.camera.layers:w.layers;for(let tt=0;tt<H;tt++){let St=P.getCamera(tt);if(V.isPointLight){let Z=P.camera,et=P.matrix,at=V.distance||Z.far;at!==Z.far&&(Z.far=at,Z.updateProjectionMatrix()),lr.setFromMatrixPosition(V.matrixWorld),Z.position.copy(lr),sl.copy(Z.position),sl.add(zg[tt]),Z.up.copy(kg[tt]),Z.lookAt(sl),Z.updateMatrixWorld(),et.makeTranslation(-lr.x,-lr.y,-lr.z),Lu.multiplyMatrices(Z.projectionMatrix,Z.matrixWorldInverse),P._frustum.setFromProjectionMatrix(Lu,Z.coordinateSystem,Z.reversedDepth)}if(P.map.isWebGLCubeRenderTarget)n.setRenderTarget(P.map,tt),n.clear();else{tt===0&&(n.setRenderTarget(P.map),n.clear());let Z=P.getViewport(tt);a.set(r.x*Z.x,r.y*Z.y,r.x*Z.z,r.y*Z.w),U.viewport(a)}i=P.getFrustum(tt),y(g,w,St,V,j,this.type)}P.isPointLightShadow!==!0&&this.type===ps&&v(P,w),P.needsUpdate=!1}f=this.type,_.needsUpdate=!1,n.setRenderTarget(E,C,L)};function v(b,g){let w=t.update(x);h.defines.VSM_SAMPLES!==b.blurSamples&&(h.defines.VSM_SAMPLES=b.blurSamples,d.defines.VSM_SAMPLES=b.blurSamples,h.needsUpdate=!0,d.needsUpdate=!0),b.mapPass===null?b.mapPass=new on(s.x,s.y,{format:Si,type:Sn}):(b.mapPass.width!==b.map.width||b.mapPass.height!==b.map.height)&&b.mapPass.setSize(b.map.width,b.map.height),h.uniforms.shadow_pass.value=b.map.depthTexture,h.uniforms.resolution.value.set(b.map.width,b.map.height),h.uniforms.radius.value=b.radius,n.setRenderTarget(b.mapPass),n.clear(),n.renderBufferDirect(g,null,w,h,x,null),d.uniforms.shadow_pass.value=b.mapPass.texture,d.uniforms.resolution.value.set(b.map.width,b.map.height),d.uniforms.radius.value=b.radius,n.setRenderTarget(b.map),n.clear(),n.renderBufferDirect(g,null,w,d,x,null)}function S(b,g,w,E){let C=null,L=w.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(L!==void 0)C=L;else if(C=w.isPointLight===!0?c:o,n.localClippingEnabled&&g.clipShadows===!0&&Array.isArray(g.clippingPlanes)&&g.clippingPlanes.length!==0||g.displacementMap&&g.displacementScale!==0||g.alphaMap&&g.alphaTest>0||g.map&&g.alphaTest>0||g.alphaToCoverage===!0){let U=C.uuid,I=g.uuid,D=l[U];D===void 0&&(D={},l[U]=D);let B=D[I];B===void 0&&(B=C.clone(),D[I]=B,g.addEventListener("dispose",M)),C=B}if(C.visible=g.visible,C.wireframe=g.wireframe,E===ps?C.side=g.shadowSide!==null?g.shadowSide:g.side:C.side=g.shadowSide!==null?g.shadowSide:m[g.side],C.alphaMap=g.alphaMap,C.alphaTest=g.alphaToCoverage===!0?.5:g.alphaTest,C.map=g.map,C.clipShadows=g.clipShadows,C.clippingPlanes=g.clippingPlanes,C.clipIntersection=g.clipIntersection,C.displacementMap=g.displacementMap,C.displacementScale=g.displacementScale,C.displacementBias=g.displacementBias,C.wireframeLinewidth=g.wireframeLinewidth,C.linewidth=g.linewidth,w.isPointLight===!0&&C.isMeshDistanceMaterial===!0){let U=n.properties.get(C);U.light=w}return C}function y(b,g,w,E,C,L){if(b.visible===!1)return;if(b.layers.test(C)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&L===ps)&&(!b.frustumCulled||b.intersectsFrustum(i))){b.modelViewMatrix.multiplyMatrices(w.matrixWorldInverse,b.matrixWorld);let D=t.update(b),B=b.material;if(Array.isArray(B)){let V=D.groups;for(let P=0,z=V.length;P<z;P++){let O=V[P],H=B[O.materialIndex];if(H&&H.visible){let j=S(b,H,E,L);b.onBeforeShadow(n,b,g,w,D,j,O),n.renderBufferDirect(w,null,D,j,b,O),b.onAfterShadow(n,b,g,w,D,j,O)}}}else if(B.visible){let V=S(b,B,E,L);b.onBeforeShadow(n,b,g,w,D,V,null),n.renderBufferDirect(w,null,D,V,b,null),b.onAfterShadow(n,b,g,w,D,V,null)}}let I=b.children;for(let D=0,B=I.length;D<B;D++)y(I[D],g,w,E,C,L)}function M(b){b.target.removeEventListener("dispose",M);for(let w in l){let E=l[w],C=b.target.uuid;C in E&&(E[C].dispose(),delete E[C])}}}function Vg(n,t){function e(){let N=!1,J=new _e,it=null,ct=new _e(0,0,0,0);return{setMask:function(gt){it!==gt&&!N&&(n.colorMask(gt,gt,gt,gt),it=gt)},setLocked:function(gt){N=gt},setClear:function(gt,_t,Ut,st,Xt){Xt===!0&&(gt*=st,_t*=st,Ut*=st),J.set(gt,_t,Ut,st),ct.equals(J)===!1&&(n.clearColor(gt,_t,Ut,st),ct.copy(J))},reset:function(){N=!1,it=null,ct.set(-1,0,0,0)}}}function i(){let N=!1,J=!1,it=null,ct=null,gt=null;return{setReversed:function(_t){if(J!==_t){let Ut=t.get("EXT_clip_control");_t?Ut.clipControlEXT(Ut.LOWER_LEFT_EXT,Ut.ZERO_TO_ONE_EXT):Ut.clipControlEXT(Ut.LOWER_LEFT_EXT,Ut.NEGATIVE_ONE_TO_ONE_EXT),J=_t;let st=gt;gt=null,this.setClear(st)}},getReversed:function(){return J},setTest:function(_t){_t?rt(n.DEPTH_TEST):Mt(n.DEPTH_TEST)},setMask:function(_t){it!==_t&&!N&&(n.depthMask(_t),it=_t)},setFunc:function(_t){if(J&&(_t=ou[_t]),ct!==_t){switch(_t){case $r:n.depthFunc(n.NEVER);break;case Kr:n.depthFunc(n.ALWAYS);break;case Qr:n.depthFunc(n.LESS);break;case as:n.depthFunc(n.LEQUAL);break;case jr:n.depthFunc(n.EQUAL);break;case ta:n.depthFunc(n.GEQUAL);break;case ea:n.depthFunc(n.GREATER);break;case na:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}ct=_t}},setLocked:function(_t){N=_t},setClear:function(_t){gt!==_t&&(gt=_t,J&&(_t=1-_t),n.clearDepth(_t))},reset:function(){N=!1,it=null,ct=null,gt=null,J=!1}}}function s(){let N=!1,J=null,it=null,ct=null,gt=null,_t=null,Ut=null,st=null,Xt=null;return{setTest:function(Ct){N||(Ct?rt(n.STENCIL_TEST):Mt(n.STENCIL_TEST))},setMask:function(Ct){J!==Ct&&!N&&(n.stencilMask(Ct),J=Ct)},setFunc:function(Ct,xt,qt){(it!==Ct||ct!==xt||gt!==qt)&&(n.stencilFunc(Ct,xt,qt),it=Ct,ct=xt,gt=qt)},setOp:function(Ct,xt,qt){(_t!==Ct||Ut!==xt||st!==qt)&&(n.stencilOp(Ct,xt,qt),_t=Ct,Ut=xt,st=qt)},setLocked:function(Ct){N=Ct},setClear:function(Ct){Xt!==Ct&&(n.clearStencil(Ct),Xt=Ct)},reset:function(){N=!1,J=null,it=null,ct=null,gt=null,_t=null,Ut=null,st=null,Xt=null}}}let r=new e,a=new i,o=new s,c={},l=new WeakMap,u={},m={},h={},d=new WeakMap,p=[],x=null,_=!1,f=null,v=null,S=null,y=null,M=null,b=null,g=null,w=new Wt(0,0,0),E=0,C=!1,L=null,U=null,I=null,D=null,B=null,V=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),P=!1,z=0,O=n.getParameter(n.VERSION);O.indexOf("WebGL")!==-1?(z=parseFloat(/^WebGL (\d)/.exec(O)[1]),P=z>=1):O.indexOf("OpenGL ES")!==-1&&(z=parseFloat(/^OpenGL ES (\d)/.exec(O)[1]),P=z>=2);let H=null,j={},tt=n.getParameter(n.SCISSOR_BOX),St=n.getParameter(n.VIEWPORT),Z=new _e().fromArray(tt),et=new _e().fromArray(St);function at(N,J,it,ct){let gt=new Uint8Array(4),_t=n.createTexture();n.bindTexture(N,_t),n.texParameteri(N,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(N,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Ut=0;Ut<it;Ut++)N===n.TEXTURE_3D||N===n.TEXTURE_2D_ARRAY?n.texImage3D(J,0,n.RGBA,1,1,ct,0,n.RGBA,n.UNSIGNED_BYTE,gt):n.texImage2D(J+Ut,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,gt);return _t}let mt={};mt[n.TEXTURE_2D]=at(n.TEXTURE_2D,n.TEXTURE_2D,1),mt[n.TEXTURE_CUBE_MAP]=at(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),mt[n.TEXTURE_2D_ARRAY]=at(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),mt[n.TEXTURE_3D]=at(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),rt(n.DEPTH_TEST),a.setFunc(as),Jt(!1),we(xc),rt(n.CULL_FACE),Kt(zi);function rt(N){u[N]!==!0&&(n.enable(N),u[N]=!0)}function Mt(N){u[N]!==!1&&(n.disable(N),u[N]=!1)}function $t(N,J){return N===n.FRAMEBUFFER?h[n.DRAW_FRAMEBUFFER]===J&&h[n.READ_FRAMEBUFFER]===J?!1:(n.bindFramebuffer(n.FRAMEBUFFER,J),h[n.DRAW_FRAMEBUFFER]=J,h[n.READ_FRAMEBUFFER]=J,!0):h[N]===J?!1:(n.bindFramebuffer(N,J),h[N]=J,!0)}function bt(N){return N===n.FRAMEBUFFER&&(N=n.DRAW_FRAMEBUFFER),h[N]||null}function Vt(N,J){let it=p,ct=!1;if(N){it=d.get(J),it===void 0&&(it=[],d.set(J,it));let gt=N.textures;if(it.length!==gt.length||it[0]!==n.COLOR_ATTACHMENT0){for(let _t=0,Ut=gt.length;_t<Ut;_t++)it[_t]=n.COLOR_ATTACHMENT0+_t;it.length=gt.length,ct=!0}}else it[0]!==n.BACK&&(it[0]=n.BACK,ct=!0);ct&&n.drawBuffers(it)}function Zt(N){return x!==N?(n.useProgram(N),x=N,!0):!1}let Bt={[ki]:n.FUNC_ADD,[Rh]:n.FUNC_SUBTRACT,[Ih]:n.FUNC_REVERSE_SUBTRACT};Bt[Ph]=n.MIN,Bt[Lh]=n.MAX;let le={[Dh]:n.ZERO,[Nh]:n.ONE,[Uh]:n.SRC_COLOR,[Sc]:n.SRC_ALPHA,[Gh]:n.SRC_ALPHA_SATURATE,[zh]:n.DST_COLOR,[Oh]:n.DST_ALPHA,[Fh]:n.ONE_MINUS_SRC_COLOR,[bc]:n.ONE_MINUS_SRC_ALPHA,[kh]:n.ONE_MINUS_DST_COLOR,[Bh]:n.ONE_MINUS_DST_ALPHA,[Vh]:n.CONSTANT_COLOR,[Hh]:n.ONE_MINUS_CONSTANT_COLOR,[Wh]:n.CONSTANT_ALPHA,[Xh]:n.ONE_MINUS_CONSTANT_ALPHA};function Kt(N,J,it,ct,gt,_t,Ut,st,Xt,Ct){if(N===zi){_===!0&&(Mt(n.BLEND),_=!1);return}if(_===!1&&(rt(n.BLEND),_=!0),N!==Ch){if(N!==f||Ct!==C){if((v!==ki||M!==ki)&&(n.blendEquation(n.FUNC_ADD),v=ki,M=ki),Ct)switch(N){case ms:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case vc:n.blendFunc(n.ONE,n.ONE);break;case yc:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Mc:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:Ft("WebGLState: Invalid blending: ",N);break}else switch(N){case ms:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case vc:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case yc:Ft("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Mc:Ft("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Ft("WebGLState: Invalid blending: ",N);break}S=null,y=null,b=null,g=null,w.set(0,0,0),E=0,f=N,C=Ct}return}gt=gt||J,_t=_t||it,Ut=Ut||ct,(J!==v||gt!==M)&&(n.blendEquationSeparate(Bt[J],Bt[gt]),v=J,M=gt),(it!==S||ct!==y||_t!==b||Ut!==g)&&(n.blendFuncSeparate(le[it],le[ct],le[_t],le[Ut]),S=it,y=ct,b=_t,g=Ut),(st.equals(w)===!1||Xt!==E)&&(n.blendColor(st.r,st.g,st.b,Xt),w.copy(st),E=Xt),f=N,C=!1}function fe(N,J){N.side===Qe?Mt(n.CULL_FACE):rt(n.CULL_FACE);let it=N.side===qe;J&&(it=!it),Jt(it),N.blending===ms&&N.transparent===!1?Kt(zi):Kt(N.blending,N.blendEquation,N.blendSrc,N.blendDst,N.blendEquationAlpha,N.blendSrcAlpha,N.blendDstAlpha,N.blendColor,N.blendAlpha,N.premultipliedAlpha),a.setFunc(N.depthFunc),a.setTest(N.depthTest),a.setMask(N.depthWrite),r.setMask(N.colorWrite);let ct=N.stencilWrite;o.setTest(ct),ct&&(o.setMask(N.stencilWriteMask),o.setFunc(N.stencilFunc,N.stencilRef,N.stencilFuncMask),o.setOp(N.stencilFail,N.stencilZFail,N.stencilZPass)),ue(N.polygonOffset,N.polygonOffsetFactor,N.polygonOffsetUnits),N.alphaToCoverage===!0?rt(n.SAMPLE_ALPHA_TO_COVERAGE):Mt(n.SAMPLE_ALPHA_TO_COVERAGE)}function Jt(N){L!==N&&(N?n.frontFace(n.CW):n.frontFace(n.CCW),L=N)}function we(N){N!==Th?(rt(n.CULL_FACE),N!==U&&(N===xc?n.cullFace(n.BACK):N===Ah?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Mt(n.CULL_FACE),U=N}function se(N){N!==I&&(P&&n.lineWidth(N),I=N)}function ue(N,J,it){N?(rt(n.POLYGON_OFFSET_FILL),(D!==J||B!==it)&&(D=J,B=it,a.getReversed()&&(J=-J,it=-it),n.polygonOffset(J,it))):Mt(n.POLYGON_OFFSET_FILL)}function Te(N){N?rt(n.SCISSOR_TEST):Mt(n.SCISSOR_TEST)}function Ce(N){N===void 0&&(N=n.TEXTURE0+V-1),H!==N&&(n.activeTexture(N),H=N)}function F(N,J,it){it===void 0&&(H===null?it=n.TEXTURE0+V-1:it=H);let ct=j[it];ct===void 0&&(ct={type:void 0,texture:void 0},j[it]=ct),(ct.type!==N||ct.texture!==J)&&(H!==it&&(n.activeTexture(it),H=it),n.bindTexture(N,J||mt[N]),ct.type=N,ct.texture=J)}function de(){let N=j[H];N!==void 0&&N.type!==void 0&&(n.bindTexture(N.type,null),N.type=void 0,N.texture=void 0)}function Dt(){try{n.compressedTexImage2D(...arguments)}catch(N){Ft("WebGLState:",N)}}function Ht(){try{n.compressedTexImage3D(...arguments)}catch(N){Ft("WebGLState:",N)}}function ot(){try{n.texSubImage2D(...arguments)}catch(N){Ft("WebGLState:",N)}}function xe(){try{n.texSubImage3D(...arguments)}catch(N){Ft("WebGLState:",N)}}function Nt(){try{n.compressedTexSubImage2D(...arguments)}catch(N){Ft("WebGLState:",N)}}function Gt(){try{n.compressedTexSubImage3D(...arguments)}catch(N){Ft("WebGLState:",N)}}function R(){try{n.texStorage2D(...arguments)}catch(N){Ft("WebGLState:",N)}}function T(){try{n.texStorage3D(...arguments)}catch(N){Ft("WebGLState:",N)}}function W(){try{n.texImage2D(...arguments)}catch(N){Ft("WebGLState:",N)}}function nt(){try{n.texImage3D(...arguments)}catch(N){Ft("WebGLState:",N)}}function Q(N){return m[N]!==void 0?m[N]:n.getParameter(N)}function ht(N,J){m[N]!==J&&(n.pixelStorei(N,J),m[N]=J)}function dt(N){Z.equals(N)===!1&&(n.scissor(N.x,N.y,N.z,N.w),Z.copy(N))}function $(N){et.equals(N)===!1&&(n.viewport(N.x,N.y,N.z,N.w),et.copy(N))}function K(N,J){let it=l.get(J);it===void 0&&(it=new WeakMap,l.set(J,it));let ct=it.get(N);ct===void 0&&(ct=n.getUniformBlockIndex(J,N.name),n.uniformBlockBinding(J,ct,ct),it.set(N,ct))}function ut(N,J,it){let gt=l.get(J).get(N);c[gt]!==it&&(n.bindBufferBase(n.UNIFORM_BUFFER,gt,it),c[gt]=it)}function wt(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),u={},m={},H=null,j={},h={},c={},d=new WeakMap,p=[],x=null,_=!1,f=null,v=null,S=null,y=null,M=null,b=null,g=null,w=new Wt(0,0,0),E=0,C=!1,L=null,U=null,I=null,D=null,B=null,Z.set(0,0,n.canvas.width,n.canvas.height),et.set(0,0,n.canvas.width,n.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:rt,disable:Mt,bindFramebuffer:$t,getBoundFramebuffer:bt,drawBuffers:Vt,useProgram:Zt,setBlending:Kt,setMaterial:fe,setFlipSided:Jt,setCullFace:we,setLineWidth:se,setPolygonOffset:ue,setScissorTest:Te,activeTexture:Ce,bindTexture:F,unbindTexture:de,compressedTexImage2D:Dt,compressedTexImage3D:Ht,texImage2D:W,texImage3D:nt,pixelStorei:ht,getParameter:Q,updateUBOMapping:K,uniformBlockBinding:ut,texStorage2D:R,texStorage3D:T,texSubImage2D:ot,texSubImage3D:xe,compressedTexSubImage2D:Nt,compressedTexSubImage3D:Gt,scissor:dt,viewport:$,reset:wt}}function Hg(n,t,e,i,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Rt,u=new WeakMap,m=new Set,h,d=new WeakMap,p=new Set,x=new FinalizationRegistry(R=>p.delete(R)),_=!1;try{_=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function f(R,T){return _?new OffscreenCanvas(R,T):Bs("canvas")}function v(R,T,W){let nt=1,Q=Gt(R);if((Q.width>W||Q.height>W)&&(nt=W/Math.max(Q.width,Q.height)),nt<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){let ht=Math.floor(nt*Q.width),dt=Math.floor(nt*Q.height);h===void 0&&(h=f(ht,dt));let $=T?f(ht,dt):h;return $.width=ht,$.height=dt,$.getContext("2d").drawImage(R,0,0,ht,dt),Ot("WebGLRenderer: Texture has been resized from ("+Q.width+"x"+Q.height+") to ("+ht+"x"+dt+")."),$}else return"data"in R&&Ot("WebGLRenderer: Image in DataTexture is too big ("+Q.width+"x"+Q.height+")."),R;return R}function S(R){return R.type===dn&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:R.generateMipmaps}function y(R){n.generateMipmap(R)}function M(R){return R.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?n.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function b(R,T,W,nt,Q,ht=!1){if(R!==null){if(n[R]!==void 0)return n[R];Ot("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let dt;nt&&(dt=t.get("EXT_texture_norm16"),dt||Ot("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let $=T;if(T===n.RED&&(W===n.FLOAT&&($=n.R32F),W===n.HALF_FLOAT&&($=n.R16F),W===n.UNSIGNED_BYTE&&($=n.R8),W===n.UNSIGNED_SHORT&&dt&&($=dt.R16_EXT),W===n.SHORT&&dt&&($=dt.R16_SNORM_EXT)),T===n.RED_INTEGER&&(W===n.UNSIGNED_BYTE&&($=n.R8UI),W===n.UNSIGNED_SHORT&&($=n.R16UI),W===n.UNSIGNED_INT&&($=n.R32UI),W===n.BYTE&&($=n.R8I),W===n.SHORT&&($=n.R16I),W===n.INT&&($=n.R32I)),T===n.RG&&(W===n.FLOAT&&($=n.RG32F),W===n.HALF_FLOAT&&($=n.RG16F),W===n.UNSIGNED_BYTE&&($=n.RG8),W===n.UNSIGNED_SHORT&&dt&&($=dt.RG16_EXT),W===n.SHORT&&dt&&($=dt.RG16_SNORM_EXT)),T===n.RG_INTEGER&&(W===n.UNSIGNED_BYTE&&($=n.RG8UI),W===n.UNSIGNED_SHORT&&($=n.RG16UI),W===n.UNSIGNED_INT&&($=n.RG32UI),W===n.BYTE&&($=n.RG8I),W===n.SHORT&&($=n.RG16I),W===n.INT&&($=n.RG32I)),T===n.RGB_INTEGER&&(W===n.UNSIGNED_BYTE&&($=n.RGB8UI),W===n.UNSIGNED_SHORT&&($=n.RGB16UI),W===n.UNSIGNED_INT&&($=n.RGB32UI),W===n.BYTE&&($=n.RGB8I),W===n.SHORT&&($=n.RGB16I),W===n.INT&&($=n.RGB32I)),T===n.RGBA_INTEGER&&(W===n.UNSIGNED_BYTE&&($=n.RGBA8UI),W===n.UNSIGNED_SHORT&&($=n.RGBA16UI),W===n.UNSIGNED_INT&&($=n.RGBA32UI),W===n.BYTE&&($=n.RGBA8I),W===n.SHORT&&($=n.RGBA16I),W===n.INT&&($=n.RGBA32I)),T===n.RGB&&(W===n.UNSIGNED_SHORT&&dt&&($=dt.RGB16_EXT),W===n.SHORT&&dt&&($=dt.RGB16_SNORM_EXT),W===n.UNSIGNED_INT_5_9_9_9_REV&&($=n.RGB9_E5),W===n.UNSIGNED_INT_10F_11F_11F_REV&&($=n.R11F_G11F_B10F)),T===n.RGBA){let K=ht?Os:ne.getTransfer(Q);W===n.FLOAT&&($=n.RGBA32F),W===n.HALF_FLOAT&&($=n.RGBA16F),W===n.UNSIGNED_BYTE&&($=K===he?n.SRGB8_ALPHA8:n.RGBA8),W===n.UNSIGNED_SHORT&&dt&&($=dt.RGBA16_EXT),W===n.SHORT&&dt&&($=dt.RGBA16_SNORM_EXT),W===n.UNSIGNED_SHORT_4_4_4_4&&($=n.RGBA4),W===n.UNSIGNED_SHORT_5_5_5_1&&($=n.RGB5_A1)}return($===n.R16F||$===n.R32F||$===n.RG16F||$===n.RG32F||$===n.RGBA16F||$===n.RGBA32F)&&t.get("EXT_color_buffer_float"),$}function g(R,T){let W;return R?T===null||T===Mn||T===Vi?W=n.DEPTH24_STENCIL8:T===dn?W=n.DEPTH32F_STENCIL8:T===gs&&(W=n.DEPTH24_STENCIL8,Ot("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===Mn||T===Vi?W=n.DEPTH_COMPONENT24:T===dn?W=n.DEPTH_COMPONENT32F:T===gs&&(W=n.DEPTH_COMPONENT16),W}function w(R,T){return S(R)===!0||R.isFramebufferTexture&&R.minFilter!==be&&R.minFilter!==We?Math.log2(Math.max(T.width,T.height))+1:R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?T.mipmaps.length:1}function E(R){let T=new WeakRef(R);i.get(R).__ref=T,p.add(T),x.register(R,T,T)}function C(R){let T=i.get(R).__ref;T!==void 0&&(p.delete(T),x.unregister(T))}function L(R){I(R.target)}function U(R){D(R.target)}function I(R){R.removeEventListener("dispose",L),C(R),V(R),R.isVideoTexture&&u.delete(R),R.isHTMLTexture&&m.delete(R)}function D(R){R.removeEventListener("dispose",U),C(R),z(R)}function B(){for(let R of p){let T=R.deref();T!==void 0&&(T.isRenderTarget===!0?D(T):I(T))}p.clear(),m.clear()}function V(R){let T=i.get(R);if(T.__webglInit===void 0)return;let W=R.source,nt=d.get(W);if(nt){let Q=nt[T.__cacheKey];Q.usedTimes--,Q.usedTimes===0&&P(R),Object.keys(nt).length===0&&d.delete(W)}i.remove(R)}function P(R){let T=i.get(R);n.deleteTexture(T.__webglTexture);let W=R.source,nt=d.get(W);delete nt[T.__cacheKey],a.memory.textures--}function z(R){let T=i.get(R);T.__depthDisposeCallback&&T.__depthDisposeCallback();let W=R.depthTexture;if(W&&W.renderTarget===R&&I(W),R.isWebGLCubeRenderTarget)for(let Q=0;Q<6;Q++){if(Array.isArray(T.__webglFramebuffer[Q]))for(let ht=0;ht<T.__webglFramebuffer[Q].length;ht++)n.deleteFramebuffer(T.__webglFramebuffer[Q][ht]);else n.deleteFramebuffer(T.__webglFramebuffer[Q]);T.__webglDepthbuffer&&n.deleteRenderbuffer(T.__webglDepthbuffer[Q])}else{if(Array.isArray(T.__webglFramebuffer))for(let Q=0;Q<T.__webglFramebuffer.length;Q++)n.deleteFramebuffer(T.__webglFramebuffer[Q]);else n.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&n.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&n.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let Q=0;Q<T.__webglColorRenderbuffer.length;Q++)T.__webglColorRenderbuffer[Q]&&n.deleteRenderbuffer(T.__webglColorRenderbuffer[Q]);T.__webglDepthRenderbuffer&&n.deleteRenderbuffer(T.__webglDepthRenderbuffer)}let nt=R.textures;for(let Q=0,ht=nt.length;Q<ht;Q++){let dt=i.get(nt[Q]);dt.__webglTexture&&(n.deleteTexture(dt.__webglTexture),a.memory.textures--),i.remove(nt[Q])}i.remove(R)}let O=0;function H(){O=0}function j(){return O}function tt(R){O=R}function St(){let R=O;return R>=s.maxTextures&&Ot("WebGLTextures: Trying to use "+(R+1)+" texture units while this GPU supports only "+s.maxTextures),O+=1,R}function Z(R){let T=[];return T.push(R.wrapS),T.push(R.wrapT),T.push(R.wrapR||0),T.push(R.magFilter),T.push(R.minFilter),T.push(R.anisotropy),T.push(R.internalFormat),T.push(R.format),T.push(R.type),T.push(R.generateMipmaps),T.push(R.mipmapsAutoUpdate),T.push(R.premultiplyAlpha),T.push(R.flipY),T.push(R.unpackAlignment),T.push(R.colorSpace),T.join()}function et(R,T){let W=i.get(R);if(R.isVideoTexture&&xe(R),R.isRenderTargetTexture===!1&&R.isExternalTexture!==!0&&R.version>0&&W.__version!==R.version){let nt=R.image;if(nt===null)Ot("WebGLRenderer: Texture marked for update but no image data found.");else if(nt.complete===!1)Ot("WebGLRenderer: Texture marked for update but image is incomplete");else{Kt(W,R,T);return}}else R.isExternalTexture&&(W.__webglTexture=R.sourceTexture?R.sourceTexture:null);e.bindTexture(n.TEXTURE_2D,W.__webglTexture,n.TEXTURE0+T)}function at(R,T){let W=i.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&W.__version!==R.version){Kt(W,R,T);return}else R.isExternalTexture&&(W.__webglTexture=R.sourceTexture?R.sourceTexture:null);e.bindTexture(n.TEXTURE_2D_ARRAY,W.__webglTexture,n.TEXTURE0+T)}function mt(R,T){let W=i.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&W.__version!==R.version){Kt(W,R,T);return}e.bindTexture(n.TEXTURE_3D,W.__webglTexture,n.TEXTURE0+T)}function rt(R,T){let W=i.get(R);if(R.version>0&&W.__version!==R.version){fe(W,R,T);return}e.bindTexture(n.TEXTURE_CUBE_MAP,W.__webglTexture,n.TEXTURE0+T)}let Mt={[Li]:n.REPEAT,[In]:n.CLAMP_TO_EDGE,[ia]:n.MIRRORED_REPEAT},$t={[be]:n.NEAREST,[Ua]:n.NEAREST_MIPMAP_NEAREST,[Dc]:n.NEAREST_MIPMAP_LINEAR,[We]:n.LINEAR,[Zh]:n.LINEAR_MIPMAP_NEAREST,[Gi]:n.LINEAR_MIPMAP_LINEAR},bt={[Qh]:n.NEVER,[Hc]:n.ALWAYS,[jh]:n.LESS,[Gc]:n.LEQUAL,[tu]:n.EQUAL,[Vc]:n.GEQUAL,[eu]:n.GREATER,[nu]:n.NOTEQUAL};function Vt(R,T){let W=T.magFilter,nt=T.minFilter;if(T.type===dn&&T.format!==Dn&&T.format!==kn&&t.has("OES_texture_float_linear")===!1&&((W!==be||nt!==be&&nt!==Ua)&&Pn("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),W=be,nt=nt!==be&&nt!==We&&T.mipmaps.length>0?Ua:be),n.texParameteri(R,n.TEXTURE_WRAP_S,Mt[T.wrapS]),n.texParameteri(R,n.TEXTURE_WRAP_T,Mt[T.wrapT]),(R===n.TEXTURE_3D||R===n.TEXTURE_2D_ARRAY)&&n.texParameteri(R,n.TEXTURE_WRAP_R,Mt[T.wrapR]),n.texParameteri(R,n.TEXTURE_MAG_FILTER,$t[W]),n.texParameteri(R,n.TEXTURE_MIN_FILTER,$t[nt]),T.compareFunction&&(n.texParameteri(R,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(R,n.TEXTURE_COMPARE_FUNC,bt[T.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===be||T.minFilter!==Dc&&T.minFilter!==Gi||T.type===dn&&t.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||i.get(T).__currentAnisotropy){let Q=t.get("EXT_texture_filter_anisotropic");n.texParameterf(R,Q.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,s.getMaxAnisotropy())),i.get(T).__currentAnisotropy=T.anisotropy}}}function Zt(R,T){let W=!1;R.__webglInit===void 0&&(R.__webglInit=!0,T.addEventListener("dispose",L),E(T));let nt=T.source,Q=d.get(nt);Q===void 0&&(Q={},d.set(nt,Q));let ht=Z(T);if(ht!==R.__cacheKey){Q[ht]===void 0&&(Q[ht]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,W=!0),Q[ht].usedTimes++;let dt=Q[R.__cacheKey];dt!==void 0&&(Q[R.__cacheKey].usedTimes--,dt.usedTimes===0&&P(T)),R.__cacheKey=ht,R.__webglTexture=Q[ht].texture}return W}function Bt(R,T,W){return Math.floor(Math.floor(R/W)/T)}function le(R,T,W,nt){let ht=R.updateRanges;if(ht.length===0)e.texSubImage2D(n.TEXTURE_2D,0,0,0,T.width,T.height,W,nt,T.data);else{ht.sort((wt,N)=>wt.start-N.start);let dt=0;for(let wt=1;wt<ht.length;wt++){let N=ht[dt],J=ht[wt],it=N.start+N.count,ct=Bt(J.start,T.width,4),gt=Bt(N.start,T.width,4);J.start<=it+1&&ct===gt&&Bt(J.start+J.count-1,T.width,4)===ct?N.count=Math.max(N.count,J.start+J.count-N.start):(++dt,ht[dt]=J)}ht.length=dt+1;let $=e.getParameter(n.UNPACK_ROW_LENGTH),K=e.getParameter(n.UNPACK_SKIP_PIXELS),ut=e.getParameter(n.UNPACK_SKIP_ROWS);e.pixelStorei(n.UNPACK_ROW_LENGTH,T.width);for(let wt=0,N=ht.length;wt<N;wt++){let J=ht[wt],it=Math.floor(J.start/4),ct=Math.ceil(J.count/4),gt=it%T.width,_t=Math.floor(it/T.width),Ut=ct;e.pixelStorei(n.UNPACK_SKIP_PIXELS,gt),e.pixelStorei(n.UNPACK_SKIP_ROWS,_t),e.texSubImage2D(n.TEXTURE_2D,0,gt,_t,Ut,1,W,nt,T.data)}R.clearUpdateRanges(),e.pixelStorei(n.UNPACK_ROW_LENGTH,$),e.pixelStorei(n.UNPACK_SKIP_PIXELS,K),e.pixelStorei(n.UNPACK_SKIP_ROWS,ut)}}function Kt(R,T,W){let nt=n.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(nt=n.TEXTURE_2D_ARRAY),T.isData3DTexture&&(nt=n.TEXTURE_3D);let Q=Zt(R,T),ht=T.source;e.bindTexture(nt,R.__webglTexture,n.TEXTURE0+W);let dt=i.get(ht);if(ht.version!==dt.__version||Q===!0){if(e.activeTexture(n.TEXTURE0+W),!(typeof ImageBitmap<"u"&&T.image instanceof ImageBitmap)){let st=ne.getPrimaries(ne.workingColorSpace),Xt=T.colorSpace===si?null:ne.getPrimaries(T.colorSpace),Ct=T.colorSpace===si||st===Xt?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,T.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ct)}e.pixelStorei(n.UNPACK_ALIGNMENT,T.unpackAlignment);let K=v(T.image,!1,s.maxTextureSize);K=Nt(T,K);let ut=r.convert(T.format,T.colorSpace),wt=r.convert(T.type),N=b(T.internalFormat,ut,wt,T.normalized,T.colorSpace,T.isVideoTexture);Vt(nt,T);let J,it=T.mipmaps,ct=T.isVideoTexture!==!0,gt=dt.__version===void 0||Q===!0,_t=ht.dataReady,Ut=w(T,K);if(T.isDepthTexture)N=g(T.format===kn,T.type),gt&&(ct?e.texStorage2D(n.TEXTURE_2D,1,N,K.width,K.height):e.texImage2D(n.TEXTURE_2D,0,N,K.width,K.height,0,ut,wt,null));else if(T.isDataTexture)if(it.length>0){ct&&gt&&e.texStorage2D(n.TEXTURE_2D,Ut,N,it[0].width,it[0].height);for(let st=0,Xt=it.length;st<Xt;st++)J=it[st],ct?_t&&e.texSubImage2D(n.TEXTURE_2D,st,0,0,J.width,J.height,ut,wt,J.data):e.texImage2D(n.TEXTURE_2D,st,N,J.width,J.height,0,ut,wt,J.data);T.generateMipmaps=!1}else ct?(gt&&e.texStorage2D(n.TEXTURE_2D,Ut,N,K.width,K.height),_t&&le(T,K,ut,wt)):e.texImage2D(n.TEXTURE_2D,0,N,K.width,K.height,0,ut,wt,K.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){ct&&gt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Ut,N,it[0].width,it[0].height,K.depth);for(let st=0,Xt=it.length;st<Xt;st++)if(J=it[st],T.format!==bn)if(ut!==null)if(ct){if(_t)if(T.layerUpdates.size>0){let Ct=Kc(J.width,J.height,T.format,T.type);for(let xt of T.layerUpdates){let qt=J.data.subarray(xt*Ct/J.data.BYTES_PER_ELEMENT,(xt+1)*Ct/J.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,st,0,0,xt,J.width,J.height,1,ut,qt)}}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,st,0,0,0,J.width,J.height,K.depth,ut,J.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,st,N,J.width,J.height,K.depth,0,J.data,0,0);else Ot("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ct?_t&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,st,0,0,0,J.width,J.height,K.depth,ut,wt,J.data):e.texImage3D(n.TEXTURE_2D_ARRAY,st,N,J.width,J.height,K.depth,0,ut,wt,J.data);T.layerUpdates.size>0&&T.clearLayerUpdates()}else{ct&&gt&&e.texStorage2D(n.TEXTURE_2D,Ut,N,it[0].width,it[0].height);for(let st=0,Xt=it.length;st<Xt;st++)J=it[st],T.format!==bn?ut!==null?ct?_t&&e.compressedTexSubImage2D(n.TEXTURE_2D,st,0,0,J.width,J.height,ut,J.data):e.compressedTexImage2D(n.TEXTURE_2D,st,N,J.width,J.height,0,J.data):Ot("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ct?_t&&e.texSubImage2D(n.TEXTURE_2D,st,0,0,J.width,J.height,ut,wt,J.data):e.texImage2D(n.TEXTURE_2D,st,N,J.width,J.height,0,ut,wt,J.data)}else if(T.isDataArrayTexture)if(ct){if(gt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Ut,N,K.width,K.height,K.depth),_t)if(T.layerUpdates.size>0){let st=Kc(K.width,K.height,T.format,T.type);for(let Xt of T.layerUpdates){let Ct=K.data.subarray(Xt*st/K.data.BYTES_PER_ELEMENT,(Xt+1)*st/K.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,Xt,K.width,K.height,1,ut,wt,Ct)}T.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,K.width,K.height,K.depth,ut,wt,K.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,N,K.width,K.height,K.depth,0,ut,wt,K.data);else if(T.isData3DTexture)ct?(gt&&e.texStorage3D(n.TEXTURE_3D,Ut,N,K.width,K.height,K.depth),_t&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,K.width,K.height,K.depth,ut,wt,K.data)):e.texImage3D(n.TEXTURE_3D,0,N,K.width,K.height,K.depth,0,ut,wt,K.data);else if(T.isFramebufferTexture){if(gt)if(ct)e.texStorage2D(n.TEXTURE_2D,Ut,N,K.width,K.height);else{let st=K.width,Xt=K.height;for(let Ct=0;Ct<Ut;Ct++)e.texImage2D(n.TEXTURE_2D,Ct,N,st,Xt,0,ut,wt,null),st>>=1,Xt>>=1}}else if(T.isHTMLTexture){if(typeof n.texElementSubImage2D=="function"){let st=n.canvas;if(st.getAttribute("content")!=="drawable"&&st.setAttribute("content","drawable"),K.hasAttribute("drawable")||K.setAttribute("drawable",""),K.parentNode!==st){st.appendChild(K),m.add(T),st.onpaint=qt=>{let Re=qt.changedElements;for(let pn of m)Re.includes(pn.image)&&(pn.needsUpdate=!0)},st.requestPaint();return}let Xt;try{Xt=st.getElementImageDefaultSize(K)}catch(qt){if(qt.name!=="InvalidStateError")throw qt;st.requestPaint();return}let Ct=Math.ceil(Xt.width),xt=Math.ceil(Xt.height);if(Ct===0||xt===0)return;(gt||R.__width!==Ct||R.__height!==xt)&&(e.texImage2D(n.TEXTURE_2D,0,n.RGBA8,Ct,xt,0,n.RGBA,n.UNSIGNED_BYTE,null),R.__width=Ct,R.__height=xt),n.texElementSubImage2D(n.TEXTURE_2D,0,0,0,K,{width:Ct,height:xt}),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(it.length>0){if(ct&&gt){let st=Gt(it[0]);e.texStorage2D(n.TEXTURE_2D,Ut,N,st.width,st.height)}for(let st=0,Xt=it.length;st<Xt;st++)J=it[st],ct?_t&&e.texSubImage2D(n.TEXTURE_2D,st,0,0,ut,wt,J):e.texImage2D(n.TEXTURE_2D,st,N,ut,wt,J);T.generateMipmaps=!1}else if(ct){if(gt){let st=Gt(K);e.texStorage2D(n.TEXTURE_2D,Ut,N,st.width,st.height)}_t&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,ut,wt,K)}else e.texImage2D(n.TEXTURE_2D,0,N,ut,wt,K);S(T)&&T.mipmapsAutoUpdate===!0&&y(nt),dt.__version=ht.version,T.onUpdate&&T.onUpdate(T)}R.__version=T.version}function fe(R,T,W){if(T.image.length!==6)return;let nt=Zt(R,T),Q=T.source;e.bindTexture(n.TEXTURE_CUBE_MAP,R.__webglTexture,n.TEXTURE0+W);let ht=i.get(Q);if(Q.version!==ht.__version||nt===!0){e.activeTexture(n.TEXTURE0+W);let dt=ne.getPrimaries(ne.workingColorSpace),$=T.colorSpace===si?null:ne.getPrimaries(T.colorSpace),K=T.colorSpace===si||dt===$?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,T.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),e.pixelStorei(n.UNPACK_ALIGNMENT,T.unpackAlignment),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,K);let ut=T.isCompressedTexture||T.image[0].isCompressedTexture,wt=T.image[0]&&T.image[0].isDataTexture,N=[];for(let xt=0;xt<6;xt++)!ut&&!wt?N[xt]=v(T.image[xt],!0,s.maxCubemapSize):N[xt]=wt?T.image[xt].image:T.image[xt],N[xt]=Nt(T,N[xt]);let J=N[0],it=r.convert(T.format,T.colorSpace),ct=r.convert(T.type),gt=b(T.internalFormat,it,ct,T.normalized,T.colorSpace),_t=T.isVideoTexture!==!0,Ut=ht.__version===void 0||nt===!0,st=Q.dataReady,Xt=w(T,J);Vt(n.TEXTURE_CUBE_MAP,T);let Ct;if(T.isDepthTexture){if(gt=g(T.format===kn,T.type),Ut)if(_t)e.texStorage2D(n.TEXTURE_CUBE_MAP,1,gt,J.width,J.height);else for(let xt=0;xt<6;xt++)e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xt,0,gt,J.width,J.height,0,it,ct,null)}else if(ut){_t&&Ut&&e.texStorage2D(n.TEXTURE_CUBE_MAP,Xt,gt,J.width,J.height);for(let xt=0;xt<6;xt++){Ct=N[xt].mipmaps;for(let qt=0;qt<Ct.length;qt++){let Re=Ct[qt];T.format!==bn?it!==null?_t?st&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xt,qt,0,0,Re.width,Re.height,it,Re.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xt,qt,gt,Re.width,Re.height,0,Re.data):Ot("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):_t?st&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xt,qt,0,0,Re.width,Re.height,it,ct,Re.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xt,qt,gt,Re.width,Re.height,0,it,ct,Re.data)}}}else{if(Ct=T.mipmaps,_t&&Ut){Ct.length>0&&Xt++;let xt=Gt(N[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,Xt,gt,xt.width,xt.height)}for(let xt=0;xt<6;xt++)if(wt){_t?st&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xt,0,0,0,N[xt].width,N[xt].height,it,ct,N[xt].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xt,0,gt,N[xt].width,N[xt].height,0,it,ct,N[xt].data);for(let qt=0;qt<Ct.length;qt++){let pn=Ct[qt].image[xt].image;_t?st&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xt,qt+1,0,0,pn.width,pn.height,it,ct,pn.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xt,qt+1,gt,pn.width,pn.height,0,it,ct,pn.data)}}else{_t?st&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xt,0,0,0,it,ct,N[xt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xt,0,gt,it,ct,N[xt]);for(let qt=0;qt<Ct.length;qt++){let Re=Ct[qt];_t?st&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xt,qt+1,0,0,it,ct,Re.image[xt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xt,qt+1,gt,it,ct,Re.image[xt])}}}S(T)&&T.mipmapsAutoUpdate===!0&&y(n.TEXTURE_CUBE_MAP),ht.__version=Q.version,T.onUpdate&&T.onUpdate(T)}R.__version=T.version}function Jt(R,T,W,nt,Q,ht){let dt=r.convert(W.format,W.colorSpace),$=r.convert(W.type),K=b(W.internalFormat,dt,$,W.normalized,W.colorSpace),ut=i.get(T),wt=i.get(W);if(wt.__renderTarget=T,!ut.__hasExternalTextures){let N=Math.max(1,T.width>>ht),J=Math.max(1,T.height>>ht);Q===n.TEXTURE_3D||Q===n.TEXTURE_2D_ARRAY?e.texImage3D(Q,ht,K,N,J,T.depth,0,dt,$,null):e.texImage2D(Q,ht,K,N,J,0,dt,$,null)}e.bindFramebuffer(n.FRAMEBUFFER,R),ot(T)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,nt,Q,wt.__webglTexture,0,Ht(T)):(Q===n.TEXTURE_2D||Q>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&Q<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,nt,Q,wt.__webglTexture,ht),e.bindFramebuffer(n.FRAMEBUFFER,null)}function we(R,T,W){if(n.bindRenderbuffer(n.RENDERBUFFER,R),T.depthBuffer){let nt=T.depthTexture,Q=nt&&nt.isDepthTexture?nt.type:null,ht=g(T.stencilBuffer,Q),dt=T.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;ot(T)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Ht(T),ht,T.width,T.height):W?n.renderbufferStorageMultisample(n.RENDERBUFFER,Ht(T),ht,T.width,T.height):n.renderbufferStorage(n.RENDERBUFFER,ht,T.width,T.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,dt,n.RENDERBUFFER,R)}else{let nt=T.textures;for(let Q=0;Q<nt.length;Q++){let ht=nt[Q],dt=r.convert(ht.format,ht.colorSpace),$=r.convert(ht.type),K=b(ht.internalFormat,dt,$,ht.normalized,ht.colorSpace);ot(T)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Ht(T),K,T.width,T.height):W?n.renderbufferStorageMultisample(n.RENDERBUFFER,Ht(T),K,T.width,T.height):n.renderbufferStorage(n.RENDERBUFFER,K,T.width,T.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function se(R,T,W){let nt=T.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(n.FRAMEBUFFER,R),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let Q=i.get(T.depthTexture);Q.__renderTarget=T;let ht=nt?T.depthTexture.image[0]:T.depthTexture.image;(!Q.__webglTexture||ht.width!==T.width||ht.height!==T.height)&&(ht.width=T.width,ht.height=T.height,T.depthTexture.needsUpdate=!0),nt?rt(T.depthTexture,0):et(T.depthTexture,0);let dt=Q.__webglTexture,$=Ht(T),K=nt?n.TEXTURE_CUBE_MAP_POSITIVE_X+W:n.TEXTURE_2D,ut=T.depthTexture.format===kn?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(T.depthTexture.format===Dn)ot(T)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ut,K,dt,0,$):n.framebufferTexture2D(n.FRAMEBUFFER,ut,K,dt,0);else if(T.depthTexture.format===kn)ot(T)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ut,K,dt,0,$):n.framebufferTexture2D(n.FRAMEBUFFER,ut,K,dt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function ue(R){let T=i.get(R),W=R.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==R.depthTexture){let nt=R.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),nt){let Q=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,nt.removeEventListener("dispose",Q)};nt.addEventListener("dispose",Q),T.__depthDisposeCallback=Q}T.__boundDepthTexture=nt}if(R.depthTexture&&!T.__autoAllocateDepthBuffer)if(W)for(let nt=0;nt<6;nt++)se(T.__webglFramebuffer[nt],R,nt);else R.texture.mipmaps.length>0?se(T.__webglFramebuffer[0],R,0):se(T.__webglFramebuffer,R,0);else if(W){T.__webglDepthbuffer=[];for(let nt=0;nt<6;nt++)if(e.bindFramebuffer(n.FRAMEBUFFER,T.__webglFramebuffer[nt]),T.__webglDepthbuffer[nt]===void 0)T.__webglDepthbuffer[nt]=n.createRenderbuffer(),we(T.__webglDepthbuffer[nt],R,!1);else{let Q=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ht=T.__webglDepthbuffer[nt];n.bindRenderbuffer(n.RENDERBUFFER,ht),n.framebufferRenderbuffer(n.FRAMEBUFFER,Q,n.RENDERBUFFER,ht)}}else if(R.texture.mipmaps.length>0?e.bindFramebuffer(n.FRAMEBUFFER,T.__webglFramebuffer[0]):e.bindFramebuffer(n.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=n.createRenderbuffer(),we(T.__webglDepthbuffer,R,!1);else{let Q=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ht=T.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,ht),n.framebufferRenderbuffer(n.FRAMEBUFFER,Q,n.RENDERBUFFER,ht)}e.bindFramebuffer(n.FRAMEBUFFER,null)}function Te(R,T,W){let nt=i.get(R);T!==void 0&&Jt(nt.__webglFramebuffer,R,R.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),W!==void 0&&ue(R)}function Ce(R){let T=R.texture,W=i.get(R),nt=i.get(T);R.addEventListener("dispose",U),E(R);let Q=R.textures,ht=R.isWebGLCubeRenderTarget===!0,dt=Q.length>1;if(dt||(nt.__webglTexture===void 0&&(nt.__webglTexture=n.createTexture()),nt.__version=T.version,a.memory.textures++),ht){W.__webglFramebuffer=[];for(let $=0;$<6;$++)if(T.mipmaps.length>0){W.__webglFramebuffer[$]=[];for(let K=0;K<T.mipmaps.length;K++)W.__webglFramebuffer[$][K]=n.createFramebuffer()}else W.__webglFramebuffer[$]=n.createFramebuffer()}else{if(T.mipmaps.length>0){W.__webglFramebuffer=[];for(let $=0;$<T.mipmaps.length;$++)W.__webglFramebuffer[$]=n.createFramebuffer()}else W.__webglFramebuffer=n.createFramebuffer();if(dt)for(let $=0,K=Q.length;$<K;$++){let ut=i.get(Q[$]);ut.__webglTexture===void 0&&(ut.__webglTexture=n.createTexture(),a.memory.textures++)}if(R.samples>0&&ot(R)===!1){W.__webglMultisampledFramebuffer=n.createFramebuffer(),W.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,W.__webglMultisampledFramebuffer);for(let $=0;$<Q.length;$++){let K=Q[$];W.__webglColorRenderbuffer[$]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,W.__webglColorRenderbuffer[$]);let ut=r.convert(K.format,K.colorSpace),wt=r.convert(K.type),N=b(K.internalFormat,ut,wt,K.normalized,K.colorSpace,R.isXRRenderTarget===!0),J=Ht(R);n.renderbufferStorageMultisample(n.RENDERBUFFER,J,N,R.width,R.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+$,n.RENDERBUFFER,W.__webglColorRenderbuffer[$])}n.bindRenderbuffer(n.RENDERBUFFER,null),R.depthBuffer&&(W.__webglDepthRenderbuffer=n.createRenderbuffer(),we(W.__webglDepthRenderbuffer,R,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(ht){e.bindTexture(n.TEXTURE_CUBE_MAP,nt.__webglTexture),Vt(n.TEXTURE_CUBE_MAP,T);for(let $=0;$<6;$++)if(T.mipmaps.length>0)for(let K=0;K<T.mipmaps.length;K++)Jt(W.__webglFramebuffer[$][K],R,T,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+$,K);else Jt(W.__webglFramebuffer[$],R,T,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+$,0);S(T)?y(n.TEXTURE_CUBE_MAP):T.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),e.unbindTexture()}else if(dt){for(let $=0,K=Q.length;$<K;$++){let ut=Q[$],wt=i.get(ut),N=n.TEXTURE_2D;(R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(N=R.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(N,wt.__webglTexture),Vt(N,ut),Jt(W.__webglFramebuffer,R,ut,n.COLOR_ATTACHMENT0+$,N,0),S(ut)&&y(N)}e.unbindTexture()}else{let $=n.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&($=R.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture($,nt.__webglTexture),Vt($,T),T.mipmaps.length>0)for(let K=0;K<T.mipmaps.length;K++)Jt(W.__webglFramebuffer[K],R,T,n.COLOR_ATTACHMENT0,$,K);else Jt(W.__webglFramebuffer,R,T,n.COLOR_ATTACHMENT0,$,0);S(T)?y($):T.mipmaps.length>0&&n.texParameteri($,n.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),e.unbindTexture()}R.depthBuffer&&ue(R)}function F(R){let T=R.textures;for(let W=0,nt=T.length;W<nt;W++){let Q=T[W];if(S(Q)&&Q.mipmapsAutoUpdate===!0){let ht=M(R),dt=i.get(Q).__webglTexture;e.bindTexture(ht,dt),y(ht),e.unbindTexture()}}}let de=[];function Dt(R){if(R.samples>0){if(ot(R)===!1){let T=R.textures,W=R.width,nt=R.height,Q=n.COLOR_BUFFER_BIT,ht=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,dt=i.get(R),$=T.length>1;if($)for(let ut=0;ut<T.length;ut++)e.bindFramebuffer(n.FRAMEBUFFER,dt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ut,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,dt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+ut,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,dt.__webglMultisampledFramebuffer),R.texture.mipmaps.length>0?e.bindFramebuffer(n.DRAW_FRAMEBUFFER,dt.__webglFramebuffer[0]):e.bindFramebuffer(n.DRAW_FRAMEBUFFER,dt.__webglFramebuffer);for(let ut=0;ut<T.length;ut++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(Q|=n.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(Q|=n.STENCIL_BUFFER_BIT)),$){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,dt.__webglColorRenderbuffer[ut]);let wt=i.get(T[ut]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,wt,0)}n.blitFramebuffer(0,0,W,nt,0,0,W,nt,Q,n.NEAREST),c===!0&&(de.length=0,de.push(n.COLOR_ATTACHMENT0+ut),R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&de.push(ht),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,de))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),$)for(let ut=0;ut<T.length;ut++){e.bindFramebuffer(n.FRAMEBUFFER,dt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ut,n.RENDERBUFFER,dt.__webglColorRenderbuffer[ut]);let wt=i.get(T[ut]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,dt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+ut,n.TEXTURE_2D,wt,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,dt.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&c){let T=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[T])}}}function Ht(R){return Math.min(s.maxSamples,R.samples)}function ot(R){let T=i.get(R);return R.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function xe(R){let T=a.render.frame;u.get(R)!==T&&(u.set(R,T),R.update())}function Nt(R,T){let W=R.colorSpace,nt=R.format,Q=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||W!==Fs&&W!==si&&(ne.getTransfer(W)===he?(nt!==bn||Q!==je)&&Ot("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Ft("WebGLTextures: Unsupported texture color space:",W)),T}function Gt(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(l.width=R.naturalWidth||R.width,l.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(l.width=R.displayWidth,l.height=R.displayHeight):(l.width=R.width,l.height=R.height),l}this.allocateTextureUnit=St,this.resetTextureUnits=H,this.getTextureUnits=j,this.setTextureUnits=tt,this.setTexture2D=et,this.setTexture2DArray=at,this.setTexture3D=mt,this.setTextureCube=rt,this.rebindTextures=Te,this.setupRenderTarget=Ce,this.updateRenderTargetMipmap=F,this.updateMultisampleRenderTarget=Dt,this.setupDepthRenderbuffer=ue,this.setupFrameBufferTexture=Jt,this.useMultisampledRTT=ot,this.dispose=B}function Wg(n,t){function e(i,s=si){let r,a=ne.getTransfer(s);if(i===je)return n.UNSIGNED_BYTE;if(i===Oa)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Ba)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Fc)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Oc)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===Nc)return n.BYTE;if(i===Uc)return n.SHORT;if(i===gs)return n.UNSIGNED_SHORT;if(i===Fa)return n.INT;if(i===Mn)return n.UNSIGNED_INT;if(i===dn)return n.FLOAT;if(i===Sn)return n.HALF_FLOAT;if(i===Bc)return n.ALPHA;if(i===zc)return n.RGB;if(i===bn)return n.RGBA;if(i===Dn)return n.DEPTH_COMPONENT;if(i===kn)return n.DEPTH_STENCIL;if(i===kc)return n.RED;if(i===za)return n.RED_INTEGER;if(i===Si)return n.RG;if(i===ka)return n.RG_INTEGER;if(i===Ga)return n.RGBA_INTEGER;if(i===nr||i===ir||i===sr||i===rr)if(a===he)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===nr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===ir)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===sr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===rr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===nr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===ir)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===sr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===rr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Va||i===Ha||i===Wa||i===Xa)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Va)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Ha)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Wa)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Xa)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===qa||i===Ya||i===Za||i===Ja||i===$a||i===ar||i===Ka)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===qa||i===Ya)return a===he?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Za)return a===he?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===Ja)return r.COMPRESSED_R11_EAC;if(i===$a)return r.COMPRESSED_SIGNED_R11_EAC;if(i===ar)return r.COMPRESSED_RG11_EAC;if(i===Ka)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===Qa||i===ja||i===to||i===eo||i===no||i===io||i===so||i===ro||i===ao||i===oo||i===co||i===lo||i===ho||i===uo)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Qa)return a===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===ja)return a===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===to)return a===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===eo)return a===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===no)return a===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===io)return a===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===so)return a===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===ro)return a===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===ao)return a===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===oo)return a===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===co)return a===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===lo)return a===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===ho)return a===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===uo)return a===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===fo||i===po||i===mo)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===fo)return a===he?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===po)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===mo)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===go||i===_o||i===or||i===xo)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===go)return r.COMPRESSED_RED_RGTC1_EXT;if(i===_o)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===or)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===xo)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Vi?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}var Xg=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,qg=`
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

}`,dl=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let i=new Ys(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new On({vertexShader:Xg,fragmentShader:qg,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Ke(new $s(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},fl=class extends Nn{constructor(t,e){super();let i=this,s=null,r=1,a=null,o="local-floor",c=1,l=null,u=null,m=null,h=null,d=null,p=null,x=typeof XRWebGLBinding<"u",_=new dl,f={},v=e.getContextAttributes(),S=null,y=null,M=[],b=[],g=new Rt,w=null,E=null,C=new an;C.viewport=new _e;let L=new an;L.viewport=new _e;let U=[C,L],I=new Da,D=null,B=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Z){let et=M[Z];return et===void 0&&(et=new hs,M[Z]=et),et.getTargetRaySpace()},this.getControllerGrip=function(Z){let et=M[Z];return et===void 0&&(et=new hs,M[Z]=et),et.getGripSpace()},this.getHand=function(Z){let et=M[Z];return et===void 0&&(et=new hs,M[Z]=et),et.getHandSpace()};function V(Z){let et=b.indexOf(Z.inputSource);if(et===-1)return;let at=M[et];at!==void 0&&(at.update(Z.inputSource,Z.frame,l||a),at.dispatchEvent({type:Z.type,data:Z.inputSource}))}function P(){s.removeEventListener("select",V),s.removeEventListener("selectstart",V),s.removeEventListener("selectend",V),s.removeEventListener("squeeze",V),s.removeEventListener("squeezestart",V),s.removeEventListener("squeezeend",V),s.removeEventListener("end",P),s.removeEventListener("inputsourceschange",z);for(let Z=0;Z<M.length;Z++){let et=b[Z];et!==null&&(b[Z]=null,M[Z].disconnect(et))}D=null,B=null,_.reset();for(let Z in f)delete f[Z];if(t.setRenderTarget(S),d=null,h=null,m=null,s=null,y=null,St.stop(),i.isPresenting=!1,t.setPixelRatio(w),t.setSize(g.width,g.height,!1),E!==null){let Z=E.camera;Z.fov=E.fov,Z.zoom=E.zoom,Z.updateProjectionMatrix(),E=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Z){r=Z,i.isPresenting===!0&&Ot("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Z){o=Z,i.isPresenting===!0&&Ot("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(Z){l=Z},this.getBaseLayer=function(){return h!==null?h:d},this.getBinding=function(){return m===null&&x&&(m=new XRWebGLBinding(s,e)),m},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(Z){if(s=Z,s!==null){if(S=t.getRenderTarget(),s.addEventListener("select",V),s.addEventListener("selectstart",V),s.addEventListener("selectend",V),s.addEventListener("squeeze",V),s.addEventListener("squeezestart",V),s.addEventListener("squeezeend",V),s.addEventListener("end",P),s.addEventListener("inputsourceschange",z),v.xrCompatible!==!0&&await e.makeXRCompatible(),w=t.getPixelRatio(),t.getSize(g),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let at=null,mt=null,rt=null;v.depth&&(rt=v.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,at=v.stencil?kn:Dn,mt=v.stencil?Vi:Mn);let Mt={colorFormat:e.RGBA8,depthFormat:rt,scaleFactor:r};m=this.getBinding(),h=m.createProjectionLayer(Mt),s.updateRenderState({layers:[h]}),t.setPixelRatio(1),t.setSize(h.textureWidth,h.textureHeight,!1),y=new on(h.textureWidth,h.textureHeight,{format:bn,type:je,depthTexture:new ti(h.textureWidth,h.textureHeight,mt,void 0,void 0,void 0,void 0,void 0,void 0,at),stencilBuffer:v.stencil,colorSpace:t.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1,storeMultisampledDepthBuffer:h.ignoreDepthValues===!1,storeMultisampledStencilBuffer:h.ignoreDepthValues===!1})}else{let at={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,e,at),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),y=new on(d.framebufferWidth,d.framebufferHeight,{format:bn,type:je,colorSpace:t.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await s.requestReferenceSpace(o),St.setContext(s),St.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function z(Z){for(let et=0;et<Z.removed.length;et++){let at=Z.removed[et],mt=b.indexOf(at);mt>=0&&(b[mt]=null,M[mt].disconnect(at))}for(let et=0;et<Z.added.length;et++){let at=Z.added[et],mt=b.indexOf(at);if(mt===-1){for(let Mt=0;Mt<M.length;Mt++)if(Mt>=b.length){b.push(at),mt=Mt;break}else if(b[Mt]===null){b[Mt]=at,mt=Mt;break}if(mt===-1)break}let rt=M[mt];rt&&rt.connect(at)}}function O(Z,et){et===null?Z.matrixWorld.copy(Z.matrix):Z.matrixWorld.multiplyMatrices(et.matrixWorld,Z.matrix),Z.matrixWorldInverse.copy(Z.matrixWorld).invert()}this.updateCamera=function(Z){if(s===null)return;let et=Z.near,at=Z.far;_.texture!==null&&(_.depthNear>0&&(et=_.depthNear),_.depthFar>0&&(at=_.depthFar)),I.near=L.near=C.near=et,I.far=L.far=C.far=at,(D!==I.near||B!==I.far)&&(s.updateRenderState({depthNear:I.near,depthFar:I.far}),D=I.near,B=I.far),I.layers.mask=Z.layers.mask|6,C.layers.mask=I.layers.mask&-5,L.layers.mask=I.layers.mask&-3;let mt=Z.parent,rt=I.cameras;O(I,mt);for(let Mt=0;Mt<rt.length;Mt++)O(rt[Mt],mt);I.projectionMatrix.copy(C.projectionMatrix),I.projectionMatrixInverse.copy(C.projectionMatrixInverse),E===null&&Z.isPerspectiveCamera&&(E={camera:Z,fov:Z.fov,zoom:Z.zoom}),H(Z,I,mt)};function H(Z,et,at){at===null?Z.matrix.copy(et.matrixWorld):(Z.matrix.copy(at.matrixWorld),Z.matrix.invert(),Z.matrix.multiply(et.matrixWorld)),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.updateMatrixWorld(!0),Z.projectionMatrix.copy(et.projectionMatrix),Z.projectionMatrixInverse.copy(et.projectionMatrixInverse),Z.isPerspectiveCamera&&(Z.fov=ra*2*Math.atan(1/Z.projectionMatrix.elements[5]),Z.zoom=1)}this.getCamera=function(){return I},this.getFoveation=function(){if(!(h===null&&d===null))return c},this.setFoveation=function(Z){c=Z,h!==null&&(h.fixedFoveation=Z),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=Z)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(I)},this.getCameraTexture=function(Z){return f[Z]};let j=null;function tt(Z,et){if(u=et.getViewerPose(l||a),p=et,u!==null){let at=u.views;d!==null&&(t.setRenderTargetFramebuffer(y,d.framebuffer),t.setRenderTarget(y));let mt=!1;at.length!==I.cameras.length&&(I.cameras.length=0,mt=!0);for(let bt=0;bt<at.length;bt++){let Vt=at[bt],Zt=null;if(d!==null)Zt=d.getViewport(Vt);else{let le=m.getViewSubImage(h,Vt);Zt=le.viewport,bt===0&&(t.setRenderTargetTextures(y,le.colorTexture,le.depthStencilTexture),t.setRenderTarget(y))}let Bt=U[bt];Bt===void 0&&(Bt=new an,Bt.layers.enable(bt),Bt.viewport=new _e,U[bt]=Bt),Bt.matrix.fromArray(Vt.transform.matrix),Bt.matrix.decompose(Bt.position,Bt.quaternion,Bt.scale),Bt.projectionMatrix.fromArray(Vt.projectionMatrix),Bt.projectionMatrixInverse.copy(Bt.projectionMatrix).invert(),Bt.viewport.set(Zt.x,Zt.y,Zt.width,Zt.height),bt===0&&(I.matrix.copy(Bt.matrix),I.matrix.decompose(I.position,I.quaternion,I.scale)),mt===!0&&I.cameras.push(Bt)}let rt=s.enabledFeatures;if(rt&&rt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){m=i.getBinding();let bt=m.getDepthInformation(at[0]);bt&&bt.isValid&&bt.texture&&_.init(bt,s.renderState)}if(rt&&rt.includes("camera-access")&&x){t.state.unbindTexture(),m=i.getBinding();for(let bt=0;bt<at.length;bt++){let Vt=at[bt].camera;if(Vt){let Zt=f[Vt];Zt||(Zt=new Ys,f[Vt]=Zt);let Bt=m.getCameraImage(Vt);Zt.sourceTexture=Bt}}}}for(let at=0;at<M.length;at++){let mt=b[at],rt=M[at];mt!==null&&rt!==void 0&&rt.update(mt,et,l||a)}j&&j(Z,et),et.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:et}),p=null}let St=new Du;St.setAnimationLoop(tt),this.setAnimationLoop=function(Z){j=Z},this.dispose=function(){}}},Yg=new Me,Hu=new kt;Hu.set(-1,0,0,0,1,0,0,0,1);function Zg(n,t){function e(_,f){_.matrixAutoUpdate===!0&&_.updateMatrix(),f.value.copy(_.matrix)}function i(_,f){f.color.getRGB(_.fogColor.value,Zc(n)),f.isFog?(_.fogNear.value=f.near,_.fogFar.value=f.far):f.isFogExp2&&(_.fogDensity.value=f.density)}function s(_,f,v,S,y){f.isNodeMaterial?f.uniformsNeedUpdate=!1:f.isMeshBasicMaterial?r(_,f):f.isMeshLambertMaterial?(r(_,f),f.envMap&&(_.envMapIntensity.value=f.envMapIntensity)):f.isMeshToonMaterial?(r(_,f),m(_,f)):f.isMeshPhongMaterial?(r(_,f),u(_,f),f.envMap&&(_.envMapIntensity.value=f.envMapIntensity)):f.isMeshStandardMaterial?(r(_,f),h(_,f),f.isMeshPhysicalMaterial&&d(_,f,y)):f.isMeshMatcapMaterial?(r(_,f),p(_,f)):f.isMeshDepthMaterial?r(_,f):f.isMeshDistanceMaterial?(r(_,f),x(_,f)):f.isMeshNormalMaterial?r(_,f):f.isLineBasicMaterial?(a(_,f),f.isLineDashedMaterial&&o(_,f)):f.isPointsMaterial?c(_,f,v,S):f.isSpriteMaterial?l(_,f):f.isShadowMaterial?(_.color.value.copy(f.color),_.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function r(_,f){_.opacity.value=f.opacity,f.color&&_.diffuse.value.copy(f.color),f.emissive&&_.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(_.map.value=f.map,e(f.map,_.mapTransform)),f.alphaMap&&(_.alphaMap.value=f.alphaMap,e(f.alphaMap,_.alphaMapTransform)),f.bumpMap&&(_.bumpMap.value=f.bumpMap,e(f.bumpMap,_.bumpMapTransform),_.bumpScale.value=f.bumpScale,f.side===qe&&(_.bumpScale.value*=-1)),f.normalMap&&(_.normalMap.value=f.normalMap,e(f.normalMap,_.normalMapTransform),_.normalScale.value.copy(f.normalScale),f.side===qe&&_.normalScale.value.negate()),f.displacementMap&&(_.displacementMap.value=f.displacementMap,e(f.displacementMap,_.displacementMapTransform),_.displacementScale.value=f.displacementScale,_.displacementBias.value=f.displacementBias),f.emissiveMap&&(_.emissiveMap.value=f.emissiveMap,e(f.emissiveMap,_.emissiveMapTransform)),f.specularMap&&(_.specularMap.value=f.specularMap,e(f.specularMap,_.specularMapTransform)),f.alphaTest>0&&(_.alphaTest.value=f.alphaTest);let v=t.get(f),S=v.envMap,y=v.envMapRotation;S&&(_.envMap.value=S,_.envMapRotation.value.setFromMatrix4(Yg.makeRotationFromEuler(y)).transpose(),S.isCubeTexture&&S.isRenderTargetTexture===!1&&_.envMapRotation.value.premultiply(Hu),_.reflectivity.value=f.reflectivity,_.ior.value=f.ior,_.refractionRatio.value=f.refractionRatio),f.lightMap&&(_.lightMap.value=f.lightMap,_.lightMapIntensity.value=f.lightMapIntensity,e(f.lightMap,_.lightMapTransform)),f.aoMap&&(_.aoMap.value=f.aoMap,_.aoMapIntensity.value=f.aoMapIntensity,e(f.aoMap,_.aoMapTransform))}function a(_,f){_.diffuse.value.copy(f.color),_.opacity.value=f.opacity,f.map&&(_.map.value=f.map,e(f.map,_.mapTransform))}function o(_,f){_.dashSize.value=f.dashSize,_.totalSize.value=f.dashSize+f.gapSize,_.scale.value=f.scale}function c(_,f,v,S){_.diffuse.value.copy(f.color),_.opacity.value=f.opacity,_.size.value=f.size*v,_.scale.value=S*.5,f.map&&(_.map.value=f.map,e(f.map,_.uvTransform)),f.alphaMap&&(_.alphaMap.value=f.alphaMap,e(f.alphaMap,_.alphaMapTransform)),f.alphaTest>0&&(_.alphaTest.value=f.alphaTest)}function l(_,f){_.diffuse.value.copy(f.color),_.opacity.value=f.opacity,_.rotation.value=f.rotation,f.map&&(_.map.value=f.map,e(f.map,_.mapTransform)),f.alphaMap&&(_.alphaMap.value=f.alphaMap,e(f.alphaMap,_.alphaMapTransform)),f.alphaTest>0&&(_.alphaTest.value=f.alphaTest)}function u(_,f){_.specular.value.copy(f.specular),_.shininess.value=Math.max(f.shininess,1e-4)}function m(_,f){f.gradientMap&&(_.gradientMap.value=f.gradientMap)}function h(_,f){_.metalness.value=f.metalness,f.metalnessMap&&(_.metalnessMap.value=f.metalnessMap,e(f.metalnessMap,_.metalnessMapTransform)),_.roughness.value=f.roughness,f.roughnessMap&&(_.roughnessMap.value=f.roughnessMap,e(f.roughnessMap,_.roughnessMapTransform)),f.envMap&&(_.envMapIntensity.value=f.envMapIntensity)}function d(_,f,v){_.ior.value=f.ior,f.diffuseRoughness>0&&(_.diffuseRoughness.value=f.diffuseRoughness,f.diffuseRoughnessMap&&(_.diffuseRoughnessMap.value=f.diffuseRoughnessMap,e(f.diffuseRoughnessMap,_.diffuseRoughnessMapTransform))),f.sheen>0&&(_.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),_.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(_.sheenColorMap.value=f.sheenColorMap,e(f.sheenColorMap,_.sheenColorMapTransform)),f.sheenRoughnessMap&&(_.sheenRoughnessMap.value=f.sheenRoughnessMap,e(f.sheenRoughnessMap,_.sheenRoughnessMapTransform))),f.clearcoat>0&&(_.clearcoat.value=f.clearcoat,_.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(_.clearcoatMap.value=f.clearcoatMap,e(f.clearcoatMap,_.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(_.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,e(f.clearcoatRoughnessMap,_.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(_.clearcoatNormalMap.value=f.clearcoatNormalMap,e(f.clearcoatNormalMap,_.clearcoatNormalMapTransform),_.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===qe&&_.clearcoatNormalScale.value.negate())),f.dispersion>0&&(_.dispersion.value=f.dispersion),f.retroreflectivity>0&&(_.retroreflectivity.value=f.retroreflectivity),f.iridescence>0&&(_.iridescence.value=f.iridescence,_.iridescenceIOR.value=f.iridescenceIOR,_.iridescenceThicknessMinimum.value=f.iridescenceThicknessMinimum,_.iridescenceThicknessMaximum.value=f.iridescenceThicknessMaximum,f.iridescenceMap&&(_.iridescenceMap.value=f.iridescenceMap,e(f.iridescenceMap,_.iridescenceMapTransform)),f.iridescenceThicknessMap&&(_.iridescenceThicknessMap.value=f.iridescenceThicknessMap,e(f.iridescenceThicknessMap,_.iridescenceThicknessMapTransform))),f.transmission>0&&(_.transmission.value=f.transmission,_.transmissionSamplerMap.value=v.texture,_.transmissionSamplerSize.value.set(v.width,v.height),f.transmissionMap&&(_.transmissionMap.value=f.transmissionMap,e(f.transmissionMap,_.transmissionMapTransform)),_.thickness.value=f.thickness,f.thicknessMap&&(_.thicknessMap.value=f.thicknessMap,e(f.thicknessMap,_.thicknessMapTransform)),_.attenuationDistance.value=f.attenuationDistance,_.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(_.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(_.anisotropyMap.value=f.anisotropyMap,e(f.anisotropyMap,_.anisotropyMapTransform))),_.specularIntensity.value=f.specularIntensity,_.specularColor.value.copy(f.specularColor),f.specularColorMap&&(_.specularColorMap.value=f.specularColorMap,e(f.specularColorMap,_.specularColorMapTransform)),f.specularIntensityMap&&(_.specularIntensityMap.value=f.specularIntensityMap,e(f.specularIntensityMap,_.specularIntensityMapTransform))}function p(_,f){f.matcap&&(_.matcap.value=f.matcap)}function x(_,f){let v=t.get(f).light;_.referencePosition.value.setFromMatrixPosition(v.matrixWorld),_.nearDistance.value=v.shadow.camera.near,_.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function Jg(n,t,e,i){let s={},r={};function a(v,S){let y=S.program;i.uniformBlockBinding(v,y,s[v.id])}function o(v,S){let y=s[v.id];y===void 0&&(p(v),y=c(v),s[v.id]=y,v.addEventListener("dispose",_));let M=S.program;i.updateUBOMapping(v,M);let b=t.render.frame;r[v.id]!==b&&(l(v),r[v.id]=b)}function c(v){let S=n.createBuffer(),y=v.__size,M=v.usage;return n.bindBuffer(n.UNIFORM_BUFFER,S),n.bufferData(n.UNIFORM_BUFFER,y,M),n.bindBuffer(n.UNIFORM_BUFFER,null),S}function l(v){let S=s[v.id],y=v.uniforms,M=v.__cache;n.bindBuffer(n.UNIFORM_BUFFER,S);for(let b=0,g=y.length;b<g;b++){let w=y[b];if(Array.isArray(w))for(let E=0,C=w.length;E<C;E++)u(w[E],b,E,M);else u(w,b,0,M)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function u(v,S,y,M){if(h(v,S,y,M)===!0){let b=v.__offset,g=v.value;if(Array.isArray(g)){let w=0;for(let E=0;E<g.length;E++){let C=g[E],L=x(C,!0);m(C,v.__data,w),w+=L.storage/Float32Array.BYTES_PER_ELEMENT}}else m(g,v.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,b,v.__data)}}function m(v,S,y){typeof v=="number"||typeof v=="boolean"?S[y]=v:v.isMatrix3?(S[y]=v.elements[0],S[y+1]=v.elements[1],S[y+2]=v.elements[2],S[y+3]=0,S[y+4]=v.elements[3],S[y+5]=v.elements[4],S[y+6]=v.elements[5],S[y+7]=0,S[y+8]=v.elements[6],S[y+9]=v.elements[7],S[y+10]=v.elements[8],S[y+11]=0):ArrayBuffer.isView(v)?S.set(v.subarray(0,S.length-y),y):v.toArray(S,y)}function h(v,S,y,M){let b=v.value,g=S+"_"+y;if(Array.isArray(b)){M[g]===void 0&&(M[g]=[]);let w=M[g],E=!1;for(let C=0;C<b.length;C++)d(b[C],w,C)===!0&&(E=!0);return E}return d(b,M,g)}function d(v,S,y){if(S[y]===void 0)return typeof v=="number"||typeof v=="boolean"?S[y]=v:ArrayBuffer.isView(v)?S[y]=v.slice():S[y]=v.clone(),!0;{let M=S[y];if(typeof v=="number"||typeof v=="boolean"){if(M!==v)return S[y]=v,!0}else{if(ArrayBuffer.isView(v))return!0;if(M.equals(v)===!1)return M.copy(v),!0}}return!1}function p(v){let S=v.uniforms,y=0,M=16;for(let g=0,w=S.length;g<w;g++){let E=Array.isArray(S[g])?S[g]:[S[g]];for(let C=0,L=E.length;C<L;C++){let U=E[C],I=Array.isArray(U.value)?U.value:[U.value],D=Array.isArray(S[g])||Array.isArray(U.value),B=y;for(let P=0,z=I.length;P<z;P++){let O=I[P],H=x(O,D),j=y%M,tt=j%H.boundary,St=j+tt;y+=tt,St!==0&&M-St<H.storage&&(y+=M-St),P===0&&(B=y),y+=H.storage}let V=U.type==="int"?Int32Array:U.type==="uint"?Uint32Array:Float32Array;U.__data=new V((y-B)/Float32Array.BYTES_PER_ELEMENT),U.__offset=B}}let b=y%M;return b>0&&(y+=M-b),v.__size=y,v.__cache={},this}function x(v,S){let y={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(y.boundary=4,y.storage=4):v.isVector2?(y.boundary=8,y.storage=8):v.isVector3||v.isColor?(y.boundary=16,y.storage=12):v.isVector4?(y.boundary=16,y.storage=16):v.isMatrix3?(y.boundary=16,y.storage=48):v.isMatrix4?(y.boundary=16,y.storage=64):v.isTexture?Ot("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(y.boundary=16,y.storage=v.byteLength):Ot("WebGLRenderer: Unsupported uniform value type.",v),S===!0&&(y.boundary=16,y.storage=Math.ceil(y.storage/16)*16),y}function _(v){let S=v.target;S.removeEventListener("dispose",_),n.deleteBuffer(s[S.id]),delete s[S.id],delete r[S.id]}function f(){for(let v in s)n.deleteBuffer(s[v]);s={},r={}}return{bind:a,update:o,dispose:f}}var $g=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Gn=null;function Kg(){return Gn===null&&(Gn=new ha($g,16,16,Si,Sn),Gn.name="DFG_LUT",Gn.minFilter=We,Gn.magFilter=We,Gn.wrapS=In,Gn.wrapT=In,Gn.generateMipmaps=!1,Gn.needsUpdate=!0),Gn}var xs=class{constructor(t={}){let{canvas:e=su(),context:i=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:m=!1,reversedDepthBuffer:h=!1,outputBufferType:d=je}=t;this.isWebGLRenderer=!0;let p;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=i.getContextAttributes().alpha}else p=a;let x=d,_=new Set([Ga,ka,za]),f=new Set([je,Mn,gs,Vi,Oa,Ba]),v=new Uint32Array(4),S=new Int32Array(4),y={textures:[],min:[],max:[],resolution:[],intensity:[]},M=null,b=null,g=[],w=[],E=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=zn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let C=this,L=!1,U=null,I=null,D=null,B=null;this._outputColorSpace=Ue;let V=0,P=0,z=null,O=-1,H=null,j=new _e,tt=new _e,St=null,Z=new Wt(0),et=0,at=e.width,mt=e.height,rt=1,Mt=null,$t=null,bt=new _e(0,0,at,mt),Vt=new _e(0,0,at,mt),Zt=!1,Bt=new pi,le=new ua,Kt=!1,fe=!1,Jt=new Me,we=new G,se=new _e,ue={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Te=!1;function Ce(){return z===null?rt:1}let F=i;function de(A,k){return e.getContext(A,k)}let Dt,Ht,ot,xe,Nt,Gt,R,T,W,nt,Q,ht,dt,$,K,ut,wt,N,J,it,ct,gt,_t;try{let A={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:u,failIfMajorPerformanceCaveat:m};if("setAttribute"in e&&e.setAttribute("data-engine","three.js r188"),e.addEventListener("webglcontextlost",Xt,!1),e.addEventListener("webglcontextrestored",Ct,!1),e.addEventListener("webglcontextcreationerror",xt,!1),F===null){let k="webgl2";if(F=de(k,A),F===null)throw de(k)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Ut()}catch(A){throw e.removeEventListener("webglcontextlost",Xt,!1),e.removeEventListener("webglcontextrestored",Ct,!1),e.removeEventListener("webglcontextcreationerror",xt,!1),Ft("WebGLRenderer: "+A.message),A}function Ut(){Dt=new c0(F),Dt.init(),ct=new Wg(F,Dt),Ht=new Km(F,Dt,t,ct),ot=new Vg(F,Dt),Ht.reversedDepthBuffer&&h&&ot.buffers.depth.setReversed(!0),I=F.createFramebuffer(),D=F.createFramebuffer(),B=F.createFramebuffer(),xe=new u0(F),Nt=new Cg,Gt=new Hg(F,Dt,ot,Nt,Ht,ct,xe),R=new o0(C),T=new hf(F),gt=new Jm(F,T),W=new l0(F,T,xe,gt),nt=new f0(F,W,T,gt,xe),N=new d0(F,Ht,Gt),K=new Qm(Nt),Q=new Eg(C,R,Dt,Ht,gt,K),ht=new Zg(C,Nt),dt=new Ig,$=new Fg(Dt),wt=new Zm(C,R,ot,nt,p,c),ut=new Gg(C,nt,Ht),_t=new Jg(F,xe,Ht,ot),J=new $m(F,Dt,xe),it=new h0(F,Dt,xe),xe.programs=Q.programs,C.capabilities=Ht,C.extensions=Dt,C.properties=Nt,C.renderLists=dt,C.shadowMap=ut,C.state=ot,C.info=xe}x!==je&&(E=new m0(x,e.width,e.height,o,s,r));let st=new fl(C,F);this.xr=st,this.getContext=function(){return F},this.getContextAttributes=function(){return F.getContextAttributes()},this.forceContextLoss=function(){let A=Dt.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){let A=Dt.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return rt},this.setPixelRatio=function(A){A===void 0||A===rt||(rt=A,this.setSize(at,mt,!1))},this.getSize=function(A){return A.set(at,mt)},this.setSize=function(A,k,Y=!0){if(st.isPresenting){Ot("WebGLRenderer: Can't change size while VR device is presenting.");return}at=A,mt=k,e.width=Math.floor(A*rt),e.height=Math.floor(k*rt),Y===!0&&(e.style.width=A+"px",e.style.height=k+"px"),E!==null&&E.setSize(e.width,e.height),this.setViewport(0,0,A,k)},this.getDrawingBufferSize=function(A){return A.set(at*rt,mt*rt).floor()},this.setDrawingBufferSize=function(A,k,Y){at=A,mt=k,rt=Y,e.width=Math.floor(A*Y),e.height=Math.floor(k*Y),E!==null&&E.setSize(e.width,e.height),this.setViewport(0,0,A,k)},this.setEffects=function(A){if(x===je){Ft("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(A){for(let k=0;k<A.length;k++)if(A[k].isOutputPass===!0){Ot("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}E.setEffects(A||[])},this.getCurrentViewport=function(A){return A.copy(j)},this.getViewport=function(A){return A.copy(bt)},this.setViewport=function(A,k,Y,X){A.isVector4?bt.set(A.x,A.y,A.z,A.w):bt.set(A,k,Y,X),ot.viewport(j.copy(bt).multiplyScalar(Ce()).round())},this.getScissor=function(A){return A.copy(Vt)},this.setScissor=function(A,k,Y,X){A.isVector4?Vt.set(A.x,A.y,A.z,A.w):Vt.set(A,k,Y,X),ot.scissor(tt.copy(Vt).multiplyScalar(Ce()).round())},this.getScissorTest=function(){return Zt},this.setScissorTest=function(A){ot.setScissorTest(Zt=A)},this.setOpaqueSort=function(A){Mt=A},this.setTransparentSort=function(A){$t=A},this.getClearColor=function(A){return A.copy(wt.getClearColor())},this.setClearColor=function(){wt.setClearColor(...arguments)},this.getClearAlpha=function(){return wt.getClearAlpha()},this.setClearAlpha=function(){wt.setClearAlpha(...arguments)},this.clear=function(A=!0,k=!0,Y=!0){let X=0;if(A){let q=!1;if(z!==null){let ft=z.texture.format;q=_.has(ft)}if(q){let ft=z.texture.type,Tt=f.has(ft),pt=wt.getClearColor(),yt=wt.getClearAlpha(),It=pt.r,zt=pt.g,ee=pt.b;Tt?(v[0]=It,v[1]=zt,v[2]=ee,v[3]=yt,F.clearBufferuiv(F.COLOR,0,v)):(S[0]=It,S[1]=zt,S[2]=ee,S[3]=yt,F.clearBufferiv(F.COLOR,0,S))}else X|=F.COLOR_BUFFER_BIT}k&&(X|=F.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),Y&&(X|=F.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),X!==0&&F.clear(X)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(A){A.setRenderer(this),U=A},this.dispose=function(){e.removeEventListener("webglcontextlost",Xt,!1),e.removeEventListener("webglcontextrestored",Ct,!1),e.removeEventListener("webglcontextcreationerror",xt,!1),E!==null&&E.dispose(),wt.dispose(),dt.dispose(),$.dispose(),Gt.dispose(),Nt.dispose(),R.dispose(),nt.dispose(),W.dispose(),gt.dispose(),_t.dispose(),Q.dispose(),st.dispose(),st.removeEventListener("sessionstart",Ul),st.removeEventListener("sessionend",Fl),wi.stop()};function Xt(A){A.preventDefault(),Xc("WebGLRenderer: Context Lost."),L=!0}function Ct(){Xc("WebGLRenderer: Context Restored."),L=!1;let A=xe.autoReset,k=ut.enabled,Y=ut.autoUpdate,X=ut.needsUpdate,q=ut.type;Ut(),xe.autoReset=A,ut.enabled=k,ut.autoUpdate=Y,ut.needsUpdate=X,ut.type=q}function xt(A){Ft("WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function qt(A){let k=A.target;k.removeEventListener("dispose",qt),Re(k)}function Re(A){pn(A),Nt.remove(A)}function pn(A){let k=Nt.get(A).programs;k!==void 0&&(k.forEach(function(Y){Q.releaseProgram(Y)}),(A.isShaderMaterial||A.isNodeMaterial)&&Q.releaseShaderCache(A))}this.renderBufferDirect=function(A,k,Y,X,q,ft){k===null&&(k=ue);let Tt=q.isMesh&&q.matrixWorld.determinantAffine()<0,pt=sd(A,k,Y,X,q);ot.setMaterial(X,Tt);let yt=Y.index,It=1;if(X.wireframe===!0){if(yt=W.getWireframeAttribute(Y),yt===void 0)return;It=2}let zt=Y.drawRange,ee=Y.attributes.position,Et=zt.start*It,Qt=(zt.start+zt.count)*It;ft!==null&&(Et=Math.max(Et,ft.start*It),Qt=Math.min(Qt,(ft.start+ft.count)*It)),yt!==null?(Et=Math.max(Et,0),Qt=Math.min(Qt,yt.count)):ee!=null&&(Et=Math.max(Et,0),Qt=Math.min(Qt,ee.count));let Ae=Qt-Et;if(Ae<0||Ae===1/0)return;gt.setup(q,X,pt,Y,yt);let ge,pe=J;if(yt!==null&&(ge=T.get(yt),pe=it,pe.setIndex(ge)),q.isMesh)X.wireframe===!0?(ot.setLineWidth(X.wireframeLinewidth*Ce()),pe.setMode(F.LINES)):pe.setMode(F.TRIANGLES);else if(q.isLine){let Oe=X.linewidth;Oe===void 0&&(Oe=1),ot.setLineWidth(Oe*Ce()),q.isLineSegments?pe.setMode(F.LINES):q.isLineLoop?pe.setMode(F.LINE_LOOP):pe.setMode(F.LINE_STRIP)}else q.isPoints?pe.setMode(F.POINTS):q.isSprite&&pe.setMode(F.TRIANGLES);if(q.isBatchedMesh)if(Dt.get("WEBGL_multi_draw"))pe.renderMultiDraw(q._multiDrawStarts,q._multiDrawCounts,q._multiDrawCount);else{let Oe=q._multiDrawStarts,At=q._multiDrawCounts,Ve=q._multiDrawCount,ae=yt?T.get(yt).bytesPerElement:1,Ti=Nt.get(X).currentProgram.getUniforms();for(let Be=0;Be<Ve;Be++)Ti.setValue(F,"_gl_DrawID",Be),pe.render(Oe[Be]/ae,At[Be])}else if(q.isInstancedMesh)pe.renderInstances(Et,Ae,q.count);else if(Y.isInstancedBufferGeometry){let Oe=Y._maxInstanceCount!==void 0?Y._maxInstanceCount:1/0,At=Math.min(Y.instanceCount,Oe);pe.renderInstances(Et,Ae,At)}else pe.render(Et,Ae)};function Nl(A,k,Y,X){U!==null&&A.isNodeMaterial&&U.setObject(X,A),Kt===!0&&K.setState(A,Y,!1),A.transparent===!0&&A.side===Qe&&A.forceSinglePass===!1?(A.side=qe,A.needsUpdate=!0,Es(A,k,X),A.side=yi,A.needsUpdate=!0,Es(A,k,X),A.side=Qe):Es(A,k,X)}this.compile=function(A,k,Y=null){Y===null&&(Y=A),U!==null&&U.renderStart(A,k,Y),b=$.get(Y),b.init(k),w.push(b),Y.traverseVisible(function(q){q.isLight&&q.layers.test(k.layers)&&(b.pushLight(q),q.castShadow&&b.pushShadow(q))}),A!==Y&&A.traverseVisible(function(q){q.isLight&&q.layers.test(k.layers)&&(b.pushLight(q),q.castShadow&&b.pushShadow(q))}),b.setupLights(),U!==null&&U.updateLights(b.state.lightsArray),fe=this.localClippingEnabled,Kt=K.init(this.clippingPlanes,fe),Kt===!0&&K.setGlobalState(this.clippingPlanes,k),U!==null&&ut.render(b.state.shadowsArray,Y,k);let X=new Set;return A.traverse(function(q){if(!(q.isMesh||q.isPoints||q.isLine||q.isSprite))return;let ft=q.material;if(ft)if(Array.isArray(ft))for(let Tt=0;Tt<ft.length;Tt++){let pt=ft[Tt];Nl(pt,Y,k,q),X.add(pt)}else Nl(ft,Y,k,q),X.add(ft)}),b=w.pop(),U!==null&&U.renderEnd(),X},this.compileAsync=function(A,k,Y=null){let X=this.compile(A,k,Y);return new Promise(q=>{function ft(){if(X.forEach(function(Tt){let yt=Nt.get(Tt).currentProgram;(yt===void 0||yt.isReady())&&X.delete(Tt)}),X.size===0){q(A);return}setTimeout(ft,10)}Dt.get("KHR_parallel_shader_compile")!==null?ft():setTimeout(ft,10)})};let Do=null;function nd(A){Do&&Do(A)}function Ul(){wi.stop()}function Fl(){wi.start()}let wi=new Du;wi.setAnimationLoop(nd),typeof self<"u"&&wi.setContext(self),this.setAnimationLoop=function(A){Do=A,st.setAnimationLoop(A),A===null?wi.stop():wi.start()},st.addEventListener("sessionstart",Ul),st.addEventListener("sessionend",Fl),this.render=function(A,k){if(k!==void 0&&k.isCamera!==!0){Ft("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(L===!0)return;U!==null&&U.renderStart(A,k);let Y=st.enabled===!0&&st.isPresenting===!0,X=E!==null&&(z===null||Y)&&E.begin(C,z);if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),k.parent===null&&k.matrixWorldAutoUpdate===!0&&k.updateMatrixWorld(),st.enabled===!0&&st.isPresenting===!0&&(E===null||E.isCompositing()===!1)&&(st.cameraAutoUpdate===!0&&st.updateCamera(k),k=st.getCamera()),A.isScene===!0&&A.onBeforeRender(C,A,k,z),b=$.get(A,w.length),b.init(k),b.state.textureUnits=Gt.getTextureUnits(),w.push(b),Jt.multiplyMatrices(k.projectionMatrix,k.matrixWorldInverse),k.isArrayCamera?le.setFromArrayCamera(k):Bt.setFromProjectionMatrix(Jt,hn,k.reversedDepth),fe=this.localClippingEnabled,Kt=K.init(this.clippingPlanes,fe),M=dt.get(A,g.length),M.init(),g.push(M),this.info.render.frame++,st.enabled===!0&&st.isPresenting===!0){let Tt=C.xr.getDepthSensingMesh();Tt!==null&&No(Tt,k,-1/0,C.sortObjects)}No(A,k,0,C.sortObjects),M.finish(),U!==null&&U.updateLights(b.state.lightsArray),C.sortObjects===!0&&M.sort(Mt,$t),Te=st.enabled===!1||st.isPresenting===!1||st.hasDepthSensing()===!1,Te&&wt.addToRenderList(M,A),this.info.autoReset===!0&&this.info.reset(),Kt===!0&&K.beginShadows();let q=b.state.shadowsArray;if(ut.render(q,A,k),Kt===!0&&K.endShadows(),(X&&E.hasRenderPass())===!1){let Tt=M.opaque,pt=M.transmissive;if(b.setupLights(),k.isArrayCamera){let yt=k.cameras;if(pt.length>0)for(let It=0,zt=yt.length;It<zt;It++){let ee=yt[It];Bl(Tt,pt,A,ee)}Te&&wt.render(A);for(let It=0,zt=yt.length;It<zt;It++){let ee=yt[It];Ol(M,A,ee,ee.viewport)}}else pt.length>0&&Bl(Tt,pt,A,k),Te&&wt.render(A),Ol(M,A,k)}z!==null&&P===0&&(Gt.updateMultisampleRenderTarget(z),Gt.updateRenderTargetMipmap(z)),X&&E.end(C),A.isScene===!0&&A.onAfterRender(C,A,k),gt.resetDefaultState(),O=-1,H=null,w.pop(),w.length>0?(b=w[w.length-1],Gt.setTextureUnits(b.state.textureUnits),Kt===!0&&K.setGlobalState(C.clippingPlanes,b.state.camera)):b=null,g.pop(),g.length>0?M=g[g.length-1]:M=null,U!==null&&U.renderEnd()};function No(A,k,Y,X){if(A.visible===!1)return;if(A.layers.test(k.layers)){if(A.isGroup)Y=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(k);else if(A.isLight)b.pushLight(A),A.castShadow&&b.pushShadow(A);else if(A.isSprite){let Tt=k.isArrayCamera?le:Bt;if(!A.frustumCulled||A.intersectsFrustum(Tt)){X&&se.setFromMatrixPosition(A.matrixWorld).applyMatrix4(Jt);let pt=nt.update(A),yt=A.material;yt.visible&&M.push(A,pt,yt,Y,se.z,null,k)}}else if(A.isMesh||A.isLine||A.isPoints){let Tt=k.isArrayCamera?le:Bt;if(!A.frustumCulled||A.intersectsFrustum(Tt)){let pt=nt.update(A),yt=A.material;if(X&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),se.copy(A.boundingSphere.center)):(pt.boundingSphere===null&&pt.computeBoundingSphere(),se.copy(pt.boundingSphere.center)),se.applyMatrix4(A.matrixWorld).applyMatrix4(Jt)),Array.isArray(yt)){let It=pt.groups;for(let zt=0,ee=It.length;zt<ee;zt++){let Et=It[zt],Qt=yt[Et.materialIndex];Qt&&Qt.visible&&M.push(A,pt,Qt,Y,se.z,Et,k)}}else yt.visible&&M.push(A,pt,yt,Y,se.z,null,k)}}}let ft=A.children;for(let Tt=0,pt=ft.length;Tt<pt;Tt++)No(ft[Tt],k,Y,X)}function Ol(A,k,Y,X){let{opaque:q,transmissive:ft,transparent:Tt}=A;b.setupLightsView(Y),Kt===!0&&K.setGlobalState(C.clippingPlanes,Y),X&&ot.viewport(j.copy(X)),q.length>0&&Mr(q,k,Y),ft.length>0&&Mr(ft,k,Y),Tt.length>0&&Mr(Tt,k,Y),ot.buffers.depth.setTest(!0),ot.buffers.depth.setMask(!0),ot.buffers.color.setMask(!0),ot.setPolygonOffset(!1)}function Bl(A,k,Y,X){if((Y.isScene===!0?Y.overrideMaterial:null)!==null)return;if(b.state.transmissionRenderTarget[X.id]===void 0){let Et=Dt.has("EXT_color_buffer_half_float")||Dt.has("EXT_color_buffer_float");b.state.transmissionRenderTarget[X.id]=new on(1,1,{generateMipmaps:!0,type:Et?Sn:je,minFilter:Gi,samples:Math.max(4,Ht.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ne.workingColorSpace})}let ft=b.state.transmissionRenderTarget[X.id],Tt=X.viewport||j;ft.setSize(Tt.z*C.transmissionResolutionScale,Tt.w*C.transmissionResolutionScale);let pt=C.getRenderTarget(),yt=C.getActiveCubeFace(),It=C.getActiveMipmapLevel();C.setRenderTarget(ft),C.getClearColor(Z),et=C.getClearAlpha(),et<1&&C.setClearColor(16777215,.5),C.clear(),Te&&wt.render(Y);let zt=C.toneMapping;C.toneMapping=zn;let ee=X.viewport;if(X.viewport!==void 0&&(X.viewport=void 0),b.setupLightsView(X),Kt===!0&&K.setGlobalState(C.clippingPlanes,X),Mr(A,Y,X),Gt.updateMultisampleRenderTarget(ft),Gt.updateRenderTargetMipmap(ft),Dt.has("WEBGL_multisampled_render_to_texture")===!1){let Et=!1;for(let Qt=0,Ae=k.length;Qt<Ae;Qt++){let ge=k[Qt],{object:pe,geometry:Oe,material:At,group:Ve}=ge;if(At.side===Qe&&pe.layers.test(X.layers)){let ae=At.side;At.side=qe,At.needsUpdate=!0,zl(pe,Y,X,Oe,At,Ve),At.side=ae,At.needsUpdate=!0,Et=!0}}Et===!0&&(Gt.updateMultisampleRenderTarget(ft),Gt.updateRenderTargetMipmap(ft))}C.setRenderTarget(pt,yt,It),C.setClearColor(Z,et),ee!==void 0&&(X.viewport=ee),C.toneMapping=zt}function Mr(A,k,Y){let X=k.isScene===!0?k.overrideMaterial:null;for(let q=0,ft=A.length;q<ft;q++){let Tt=A[q],{object:pt,geometry:yt,group:It}=Tt,zt=Tt.material;zt.allowOverride===!0&&X!==null&&(zt=X),pt.layers.test(Y.layers)&&zl(pt,k,Y,yt,zt,It)}}function zl(A,k,Y,X,q,ft){U!==null&&q.isNodeMaterial&&U.setObject(A,q),A.onBeforeRender(C,k,Y,X,q,ft),A.modelViewMatrix.multiplyMatrices(Y.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),q.onBeforeRender(C,k,Y,X,A,ft),q.transparent===!0&&q.side===Qe&&q.forceSinglePass===!1?(q.side=qe,q.needsUpdate=!0,C.renderBufferDirect(Y,k,X,q,A,ft),q.side=yi,q.needsUpdate=!0,C.renderBufferDirect(Y,k,X,q,A,ft),q.side=Qe):C.renderBufferDirect(Y,k,X,q,A,ft),A.onAfterRender(C,k,Y,X,q,ft)}function kl(A){let k=0;for(let Y of A)Y.texture!==null&&k++;return k}function Es(A,k,Y){k.isScene!==!0&&(k=ue);let X=Nt.get(A),q=b.state.lights,ft=b.state.shadowsArray,Tt=q.state.version,pt=Q.getParameters(A,q.state,ft,k,Y,b.state.lightProbeGridArray),yt=Q.getProgramCacheKey(pt),It=X.programs;X.environment=A.isMeshStandardMaterial||A.isMeshLambertMaterial||A.isMeshPhongMaterial?k.environment:null,X.fog=k.fog;let zt=A.isMeshStandardMaterial||A.isMeshLambertMaterial&&!A.envMap||A.isMeshPhongMaterial&&!A.envMap;X.envMap=R.get(A.envMap||X.environment,zt),X.envMapRotation=X.environment!==null&&A.envMap===null?k.environmentRotation:A.envMapRotation,It===void 0&&(A.addEventListener("dispose",qt),It=new Map,X.programs=It,X.programVariants=new Map);let ee=It.get(yt);if(ee!==void 0){if(X.currentProgram===ee&&X.lightsStateVersion===Tt)return Vl(A,pt),ee}else pt.uniforms=Q.getUniforms(A),U!==null&&A.isNodeMaterial&&U.build(A,Y,pt),A.onBeforeCompile(pt,C),ee=Q.acquireProgram(pt,yt),It.set(yt,ee),X.uniforms=pt.uniforms;let Et=X.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(Et.clippingPlanes=K.uniform),Vl(A,pt),X.needsLights=ad(A),X.lightsStateVersion=Tt,X.needsLights&&(Et.ambientLightColor.value=q.state.ambient,Et.sunLights.value=q.state.sun,Et.sunLightShadows.value=q.state.sunShadow,Et.directionalLights.value=q.state.directional,Et.directionalLightShadows.value=q.state.directionalShadow,Et.spotLights.value=q.state.spot,Et.spotLightShadows.value=q.state.spotShadow,Et.rectAreaLights.value=q.state.rectArea,Et.ltc_1.value=q.state.rectAreaLTC1,Et.ltc_2.value=q.state.rectAreaLTC2,Et.pointLights.value=q.state.point,Et.pointLightShadows.value=q.state.pointShadow,Et.hemisphereLights.value=q.state.hemi,Et.sunShadowMatrix.value=q.state.sunShadowMatrix,Et.sunShadowCascade.value=q.state.sunShadowCascade,Et.directionalShadowMatrix.value=q.state.directionalShadowMatrix,Et.spotLightMatrix.value=q.state.spotLightMatrix,Et.spotLightMap.value=q.state.spotLightMap,Et.pointShadowMatrix.value=q.state.pointShadowMatrix),X.numLightProbeGrids=kl(b.state.lightProbeGridArray),X.currentProgram=ee,X.uniformsList=null,ee}function id(A,k,Y,X,q){let ft=Nt.get(A),Tt=ft.currentProgram.id+","+X+","+q,pt=ft.programVariants.get(Tt);return pt===void 0?(pt=Es(A,k,Y),ft.programVariants.set(Tt,pt)):(ft.currentProgram=pt,ft.uniformsList=null,ft.outputColorSpace=X,ft.toneMapping=q),pt}function Gl(A){if(A.uniformsList===null){let k=A.currentProgram.getUniforms();A.uniformsList=_s.seqWithValue(k.seq,A.uniforms)}return A.uniformsList}function Vl(A,k){let Y=Nt.get(A);Y.outputColorSpace=k.outputColorSpace,Y.batching=k.batching,Y.batchingColor=k.batchingColor,Y.instancing=k.instancing,Y.instancingColor=k.instancingColor,Y.instancingMorph=k.instancingMorph,Y.skinning=k.skinning,Y.morphTargets=k.morphTargets,Y.morphNormals=k.morphNormals,Y.morphColors=k.morphColors,Y.morphTargetsCount=k.morphTargetsCount,Y.numClippingPlanes=k.numClippingPlanes,Y.numIntersection=k.numClipIntersection,Y.vertexAlphas=k.vertexAlphas,Y.vertexTangents=k.vertexTangents,Y.toneMapping=k.toneMapping}function sd(A,k,Y,X,q){k.isScene!==!0&&(k=ue),Gt.resetTextureUnits();let ft=k.fog,Tt=X.isMeshStandardMaterial||X.isMeshLambertMaterial||X.isMeshPhongMaterial?k.environment:null,pt=z===null?C.outputColorSpace:z.isXRRenderTarget===!0?z.texture.colorSpace:ne.workingColorSpace,yt=X.isMeshStandardMaterial||X.isMeshLambertMaterial&&!X.envMap||X.isMeshPhongMaterial&&!X.envMap,It=R.get(X.envMap||Tt,yt),zt=X.vertexColors===!0&&!!Y.attributes.color&&Y.attributes.color.itemSize===4,ee=!!Y.attributes.tangent&&(!!X.normalMap||X.anisotropy>0),Et=!!Y.morphAttributes.position,Qt=!!Y.morphAttributes.normal,Ae=!!Y.morphAttributes.color,ge=zn;X.toneMapped&&(z===null||z.isXRRenderTarget===!0)&&(ge=C.toneMapping);let pe=Y.morphAttributes.position||Y.morphAttributes.normal||Y.morphAttributes.color,Oe=pe!==void 0?pe.length:0,At=Nt.get(X),Ve=b.state.lights;if(Kt===!0&&(fe===!0||A!==H)){let ve=A===H&&X.id===O;K.setState(X,A,ve)}let ae=!1,Ti=!1;X.version===At.__version?At.needsLights&&At.lightsStateVersion!==Ve.state.version||q.isBatchedMesh&&At.batching===!1||!q.isBatchedMesh&&At.batching===!0||q.isBatchedMesh&&At.batchingColor===!0&&q._colorsTexture===null||q.isBatchedMesh&&At.batchingColor===!1&&q._colorsTexture!==null||q.isInstancedMesh&&At.instancing===!1||!q.isInstancedMesh&&At.instancing===!0||q.isSkinnedMesh&&At.skinning===!1||!q.isSkinnedMesh&&At.skinning===!0||q.isInstancedMesh&&At.instancingColor===!0&&q.instanceColor===null||q.isInstancedMesh&&At.instancingColor===!1&&q.instanceColor!==null||q.isInstancedMesh&&At.instancingMorph===!0&&q.morphTexture===null||q.isInstancedMesh&&At.instancingMorph===!1&&q.morphTexture!==null||At.envMap!==It||X.fog===!0&&At.fog!==ft||At.numClippingPlanes!==void 0&&(At.numClippingPlanes!==K.numPlanes||At.numIntersection!==K.numIntersection)||At.vertexAlphas!==zt||At.vertexTangents!==ee||At.morphTargets!==Et||At.morphNormals!==Qt||At.morphColors!==Ae||At.morphTargetsCount!==Oe||At.numLightProbeGrids!==kl(b.state.lightProbeGridArray)?ae=!0:(At.outputColorSpace!==pt||At.toneMapping!==ge)&&(Ti=!0):(ae=!0,At.__version=X.version);let Be=At.currentProgram;(ae===!0||Ti===!0)&&(Be=Ti===!0?id(X,k,q,pt,ge):Es(X,k,q),U&&X.isNodeMaterial&&U.onUpdateProgram(X,Be,At));let Sr=!1,ci=!1,Ai=!1,re=Be.getUniforms(),Ne=At.uniforms;if(ot.useProgram(Be.program)&&(Sr=!0,ci=!0,Ai=!0),X.id!==O&&(O=X.id,ci=!0),Sr||H!==A){ot.buffers.depth.getReversed()&&A.reversedDepth!==!0&&(A._reversedDepth=!0,A.updateProjectionMatrix()),re.setValue(F,"projectionMatrix",A.projectionMatrix),re.setValue(F,"viewMatrix",A.matrixWorldInverse);let Pe=re.map.cameraPosition;Pe!==void 0&&Pe.setValue(F,we.setFromMatrixPosition(A.matrixWorld)),Ht.logarithmicDepthBuffer&&re.setValue(F,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(X.isMeshPhongMaterial||X.isMeshToonMaterial||X.isMeshLambertMaterial||X.isMeshBasicMaterial||X.isMeshStandardMaterial||X.isShaderMaterial)&&re.setValue(F,"isOrthographic",A.isOrthographicCamera===!0),H!==A&&(H=A,ci=!0,Ai=!0)}if(At.needsLights&&(Ve.state.sunShadowMap.length>0&&re.setValue(F,"sunShadowMap",Ve.state.sunShadowMap,Gt),Ve.state.directionalShadowMap.length>0&&re.setValue(F,"directionalShadowMap",Ve.state.directionalShadowMap,Gt),Ve.state.spotShadowMap.length>0&&re.setValue(F,"spotShadowMap",Ve.state.spotShadowMap,Gt),Ve.state.pointShadowMap.length>0&&re.setValue(F,"pointShadowMap",Ve.state.pointShadowMap,Gt)),q.isSkinnedMesh){re.setOptional(F,q,"bindMatrix"),re.setOptional(F,q,"bindMatrixInverse");let ve=q.skeleton;ve&&(ve.boneTexture===null&&ve.computeBoneTexture(),re.setValue(F,"boneTexture",ve.boneTexture,Gt))}q.isBatchedMesh&&(re.setOptional(F,q,"batchingTexture"),re.setValue(F,"batchingTexture",q._matricesTexture,Gt),re.setOptional(F,q,"batchingIdTexture"),re.setValue(F,"batchingIdTexture",q._indirectTexture,Gt),re.setOptional(F,q,"batchingColorTexture"),q._colorsTexture!==null&&re.setValue(F,"batchingColorTexture",q._colorsTexture,Gt));let mn=Y.morphAttributes;if((mn.position!==void 0||mn.normal!==void 0||mn.color!==void 0)&&N.update(q,Y,Be),(ci||At.receiveShadow!==q.receiveShadow)&&(At.receiveShadow=q.receiveShadow,re.setValue(F,"receiveShadow",q.receiveShadow)),(X.isMeshStandardMaterial||X.isMeshLambertMaterial||X.isMeshPhongMaterial)&&X.envMap===null&&k.environment!==null&&(Ne.envMapIntensity.value=k.environmentIntensity),Ne.dfgLUT!==void 0&&(Ne.dfgLUT.value=Kg()),ci){if(re.setValue(F,"toneMappingExposure",C.toneMappingExposure),At.needsLights&&rd(Ne,Ai),ft&&X.fog===!0&&ht.refreshFogUniforms(Ne,ft),ht.refreshMaterialUniforms(Ne,X,rt,mt,b.state.transmissionRenderTarget[A.id]),At.needsLights&&At.numLightProbeGrids>0){let ve=y,Pe=0;for(let En of b.state.lightProbeGridArray)En.texture!==null&&(ve.textures[Pe]=En.texture,ve.min[Pe]=En.boundingBox.min,ve.max[Pe]=En.boundingBox.max,ve.resolution[Pe]=En.resolution,ve.intensity[Pe]=En.intensity,Pe++);for(let En in ve)ve[En].length=Pe;Ne.probesSH.value=ve.textures,Ne.probesMin.value=ve.min,Ne.probesMax.value=ve.max,Ne.probesResolution.value=ve.resolution,Ne.probesIntensity.value=ve.intensity}_s.upload(F,Gl(At),Ne,Gt)}if(X.isShaderMaterial&&X.uniformsNeedUpdate===!0&&(_s.upload(F,Gl(At),Ne,Gt),X.uniformsNeedUpdate=!1),X.isSpriteMaterial&&re.setValue(F,"center",q.center),re.setValue(F,"modelViewMatrix",q.modelViewMatrix),re.setValue(F,"normalMatrix",q.normalMatrix),re.setValue(F,"modelMatrix",q.matrixWorld),X.uniformsGroups!==void 0){let ve=X.uniformsGroups;for(let Pe=0,En=ve.length;Pe<En;Pe++){let Wl=ve[Pe];_t.update(Wl,Be),_t.bind(Wl,Be)}}return Be}function rd(A,k){A.ambientLightColor.needsUpdate=k,A.sunLights.needsUpdate=k,A.sunLightShadows.needsUpdate=k,A.directionalLights.needsUpdate=k,A.directionalLightShadows.needsUpdate=k,A.pointLights.needsUpdate=k,A.pointLightShadows.needsUpdate=k,A.spotLights.needsUpdate=k,A.spotLightShadows.needsUpdate=k,A.rectAreaLights.needsUpdate=k,A.hemisphereLights.needsUpdate=k}function ad(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return V},this.getActiveMipmapLevel=function(){return P},this.getRenderTarget=function(){return z},this.setRenderTargetTextures=function(A,k,Y){let X=Nt.get(A);X.__autoAllocateDepthBuffer=A.resolveDepthBuffer===!1,X.__autoAllocateDepthBuffer===!1&&(X.__useRenderToTexture=!1),Nt.get(A.texture).__webglTexture=k,Nt.get(A.depthTexture).__webglTexture=X.__autoAllocateDepthBuffer?void 0:Y,X.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(A,k){let Y=Nt.get(A);Y.__webglFramebuffer=k,Y.__useDefaultFramebuffer=k===void 0},this.setRenderTarget=function(A,k=0,Y=0){z=A,V=k,P=Y;let X=null,q=!1,ft=!1;if(A){let pt=Nt.get(A);if(pt.__useDefaultFramebuffer!==void 0){ot.bindFramebuffer(F.FRAMEBUFFER,pt.__webglFramebuffer),j.copy(A.viewport),tt.copy(A.scissor),St=A.scissorTest,ot.viewport(j),ot.scissor(tt),ot.setScissorTest(St),O=-1;return}else if(pt.__webglFramebuffer===void 0)Gt.setupRenderTarget(A);else if(pt.__hasExternalTextures)Gt.rebindTextures(A,Nt.get(A.texture).__webglTexture,Nt.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){let zt=A.depthTexture;if(pt.__boundDepthTexture!==zt){if(zt!==null&&Nt.has(zt)&&(A.width!==zt.image.width||A.height!==zt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Gt.setupDepthRenderbuffer(A)}}let yt=A.texture;(yt.isData3DTexture||yt.isDataArrayTexture||yt.isCompressedArrayTexture)&&(ft=!0);let It=Nt.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(It[k])?X=It[k][Y]:X=It[k],q=!0):A.samples>0&&Gt.useMultisampledRTT(A)===!1?X=Nt.get(A).__webglMultisampledFramebuffer:Array.isArray(It)?X=It[Y]:X=It,j.copy(A.viewport),tt.copy(A.scissor),St=A.scissorTest}else j.copy(bt).multiplyScalar(rt).round(),tt.copy(Vt).multiplyScalar(rt).round(),St=Zt;if(Y!==0&&(X=I),ot.bindFramebuffer(F.FRAMEBUFFER,X)&&ot.drawBuffers(A,X),ot.viewport(j),ot.scissor(tt),ot.setScissorTest(St),q){let pt=Nt.get(A.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_CUBE_MAP_POSITIVE_X+k,pt.__webglTexture,Y)}else if(ft){let pt=k;for(let yt=0;yt<A.textures.length;yt++){let It=Nt.get(A.textures[yt]);F.framebufferTextureLayer(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0+yt,It.__webglTexture,Y,pt)}}else if(A!==null&&Y!==0){let pt=Nt.get(A.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,pt.__webglTexture,Y)}O=-1};function Hl(A){let k=Nt.get(A);return(k.__readFormat!==A.format||k.__readType!==A.type)&&(k.__readFormat=A.format,k.__readType=A.type,k.__formatReadable=Ht.textureFormatReadable(A.format),k.__typeReadable=Ht.textureTypeReadable(A.type)),k}this.readRenderTargetPixels=function(A,k,Y,X,q,ft,Tt,pt=0){if(!(A&&A.isWebGLRenderTarget)){Ft("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let yt=Nt.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Tt!==void 0&&(yt=yt[Tt]),Array.isArray(yt)&&(yt=yt[0]),yt){let It=ot.getBoundFramebuffer(F.READ_FRAMEBUFFER);ot.bindFramebuffer(F.READ_FRAMEBUFFER,yt);try{let zt=A.textures[pt],ee=zt.format,Et=zt.type;A.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+pt);let Qt=Hl(zt);if(Qt.__formatReadable===!1){Ft("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Qt.__typeReadable===!1){Ft("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}k>=0&&k<=A.width-X&&Y>=0&&Y<=A.height-q&&F.readPixels(k,Y,X,q,ct.convert(ee),ct.convert(Et),ft)}finally{ot.bindFramebuffer(F.READ_FRAMEBUFFER,It)}}},this.readRenderTargetPixelsAsync=async function(A,k,Y,X,q,ft,Tt,pt=0){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let yt=Nt.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Tt!==void 0&&(yt=yt[Tt]),Array.isArray(yt)&&(yt=yt[0]),yt)if(k>=0&&k<=A.width-X&&Y>=0&&Y<=A.height-q){let It=ot.getBoundFramebuffer(F.READ_FRAMEBUFFER);ot.bindFramebuffer(F.READ_FRAMEBUFFER,yt);let zt=A.textures[pt],ee=zt.format,Et=zt.type;A.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+pt);let Qt=Hl(zt);if(Qt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Qt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Ae=F.createBuffer();F.bindBuffer(F.PIXEL_PACK_BUFFER,Ae),F.bufferData(F.PIXEL_PACK_BUFFER,ft.byteLength,F.STREAM_READ),F.readPixels(k,Y,X,q,ct.convert(ee),ct.convert(Et),0),F.bindBuffer(F.PIXEL_PACK_BUFFER,null),ot.bindFramebuffer(F.READ_FRAMEBUFFER,It);let ge=F.fenceSync(F.SYNC_GPU_COMMANDS_COMPLETE,0);return F.flush(),await au(F,ge,4),F.bindBuffer(F.PIXEL_PACK_BUFFER,Ae),F.getBufferSubData(F.PIXEL_PACK_BUFFER,0,ft),F.bindBuffer(F.PIXEL_PACK_BUFFER,null),F.deleteBuffer(Ae),F.deleteSync(ge),ft}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(A,k=null,Y=0){let X=Math.pow(2,-Y),q=Math.floor(A.image.width*X),ft=Math.floor(A.image.height*X),Tt=k!==null?k.x:0,pt=k!==null?k.y:0;Gt.setTexture2D(A,0),ot.activeTexture(F.TEXTURE0),F.copyTexSubImage2D(F.TEXTURE_2D,Y,0,0,Tt,pt,q,ft),ot.unbindTexture()},this.copyTextureToTexture=function(A,k,Y=null,X=null,q=0,ft=0){let Tt,pt,yt,It,zt,ee,Et,Qt,Ae,ge=A.isCompressedTexture?A.mipmaps[ft]:A.image;if(Y!==null)Tt=Y.max.x-Y.min.x,pt=Y.max.y-Y.min.y,yt=Y.isBox3?Y.max.z-Y.min.z:1,It=Y.min.x,zt=Y.min.y,ee=Y.isBox3?Y.min.z:0;else{let re=Math.pow(2,-q);Tt=Math.floor(A.width*re),pt=Math.floor(A.height*re),A.isDataArrayTexture?yt=ge.depth:A.isData3DTexture?yt=Math.floor(ge.depth*re):yt=1,It=0,zt=0,ee=0}X!==null?(Et=X.x,Qt=X.y,Ae=X.z):(Et=0,Qt=0,Ae=0);let pe=ct.convert(k.format),Oe=ct.convert(k.type),At;k.isData3DTexture?(Gt.setTexture3D(k,0),At=F.TEXTURE_3D):k.isDataArrayTexture||k.isCompressedArrayTexture?(Gt.setTexture2DArray(k,0),At=F.TEXTURE_2D_ARRAY):(Gt.setTexture2D(k,0),At=F.TEXTURE_2D),ot.activeTexture(F.TEXTURE0),ot.pixelStorei(F.UNPACK_FLIP_Y_WEBGL,k.flipY),ot.pixelStorei(F.UNPACK_PREMULTIPLY_ALPHA_WEBGL,k.premultiplyAlpha),ot.pixelStorei(F.UNPACK_ALIGNMENT,k.unpackAlignment);let Ve=ot.getParameter(F.UNPACK_ROW_LENGTH),ae=ot.getParameter(F.UNPACK_IMAGE_HEIGHT),Ti=ot.getParameter(F.UNPACK_SKIP_PIXELS),Be=ot.getParameter(F.UNPACK_SKIP_ROWS),Sr=ot.getParameter(F.UNPACK_SKIP_IMAGES);ot.pixelStorei(F.UNPACK_ROW_LENGTH,ge.width),ot.pixelStorei(F.UNPACK_IMAGE_HEIGHT,ge.height),ot.pixelStorei(F.UNPACK_SKIP_PIXELS,It),ot.pixelStorei(F.UNPACK_SKIP_ROWS,zt),ot.pixelStorei(F.UNPACK_SKIP_IMAGES,ee);let ci=A.isDataArrayTexture||A.isData3DTexture,Ai=k.isDataArrayTexture||k.isData3DTexture;if(A.isDepthTexture){let re=Nt.get(A),Ne=Nt.get(k),mn=Nt.get(re.__renderTarget),ve=Nt.get(Ne.__renderTarget);ot.bindFramebuffer(F.READ_FRAMEBUFFER,mn.__webglFramebuffer),ot.bindFramebuffer(F.DRAW_FRAMEBUFFER,ve.__webglFramebuffer);for(let Pe=0;Pe<yt;Pe++)ci&&(F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Nt.get(A).__webglTexture,q,ee+Pe),F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Nt.get(k).__webglTexture,ft,Ae+Pe)),F.blitFramebuffer(It,zt,It+Tt,zt+pt,Et,Qt,Et+Tt,Qt+pt,F.DEPTH_BUFFER_BIT,F.NEAREST);ot.bindFramebuffer(F.READ_FRAMEBUFFER,null),ot.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else if(q!==0||A.isRenderTargetTexture||Nt.has(A)){let re=Nt.get(A),Ne=Nt.get(k);ot.bindFramebuffer(F.READ_FRAMEBUFFER,D),ot.bindFramebuffer(F.DRAW_FRAMEBUFFER,B);for(let mn=0;mn<yt;mn++)ci?F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,re.__webglTexture,q,ee+mn):F.framebufferTexture2D(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,re.__webglTexture,q),Ai?F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Ne.__webglTexture,ft,Ae+mn):F.framebufferTexture2D(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,Ne.__webglTexture,ft),q!==0?F.blitFramebuffer(It,zt,It+Tt,zt+pt,Et,Qt,Et+Tt,Qt+pt,F.COLOR_BUFFER_BIT,F.NEAREST):Ai?F.copyTexSubImage3D(At,ft,Et,Qt,Ae+mn,It,zt,Tt,pt):F.copyTexSubImage2D(At,ft,Et,Qt,It,zt,Tt,pt);ot.bindFramebuffer(F.READ_FRAMEBUFFER,null),ot.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else Ai?A.isDataTexture||A.isData3DTexture?F.texSubImage3D(At,ft,Et,Qt,Ae,Tt,pt,yt,pe,Oe,ge.data):k.isCompressedArrayTexture?F.compressedTexSubImage3D(At,ft,Et,Qt,Ae,ge.width,ge.height,yt,pe,ge.data):F.texSubImage3D(At,ft,Et,Qt,Ae,Tt,pt,yt,pe,Oe,ge):A.isDataTexture?F.texSubImage2D(F.TEXTURE_2D,ft,Et,Qt,Tt,pt,pe,Oe,ge.data):A.isCompressedTexture?F.compressedTexSubImage2D(F.TEXTURE_2D,ft,Et,Qt,ge.width,ge.height,pe,ge.data):F.texSubImage2D(F.TEXTURE_2D,ft,Et,Qt,Tt,pt,pe,Oe,ge);ot.pixelStorei(F.UNPACK_ROW_LENGTH,Ve),ot.pixelStorei(F.UNPACK_IMAGE_HEIGHT,ae),ot.pixelStorei(F.UNPACK_SKIP_PIXELS,Ti),ot.pixelStorei(F.UNPACK_SKIP_ROWS,Be),ot.pixelStorei(F.UNPACK_SKIP_IMAGES,Sr),ft===0&&k.generateMipmaps===!0&&k.mipmapsAutoUpdate===!0&&F.generateMipmap(At),ot.unbindTexture()},this.initRenderTarget=function(A){Nt.get(A).__webglFramebuffer===void 0&&Gt.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?Gt.setTextureCube(A,0):A.isData3DTexture?Gt.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?Gt.setTexture2DArray(A,0):Gt.setTexture2D(A,0),ot.unbindTexture()},this.resetState=function(){V=0,P=0,z=null,ot.reset(),gt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return hn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=ne._getDrawingBufferColorSpace(t),e.unpackColorSpace=ne._getUnpackColorSpace()}},dr=new G;function fn(n,t,e,i,s,r){let a=2*Math.PI*s/4,o=Math.max(r-2*s,0),c=Math.PI/4;dr.copy(t),dr[i]=0,dr.normalize();let l=.5*a/(a+o),u=1-dr.angleTo(n)/c;return Math.sign(dr[e])===1?u*l:o/(a+o)+l+l*(1-u)}var Ms=class n extends mi{constructor(t=1,e=1,i=1,s=2,r=.1){let a=s*2+1;if(r=Math.min(t/2,e/2,i/2,r),super(1,1,1,a,a,a),this.type="RoundedBoxGeometry",this.parameters={width:t,height:e,depth:i,segments:s,radius:r},a===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let c=new G,l=new G,u=new G(t,e,i).divideScalar(2).subScalar(r),m=this.attributes.position.array,h=this.attributes.normal.array,d=this.attributes.uv.array,p=m.length/6,x=new G,_=.5/a;for(let f=0,v=0;f<m.length;f+=3,v+=2)switch(c.fromArray(m,f),l.copy(c),l.x-=Math.sign(l.x)*_,l.y-=Math.sign(l.y)*_,l.z-=Math.sign(l.z)*_,l.normalize(),m[f+0]=u.x*Math.sign(c.x)+l.x*r,m[f+1]=u.y*Math.sign(c.y)+l.y*r,m[f+2]=u.z*Math.sign(c.z)+l.z*r,h[f+0]=l.x,h[f+1]=l.y,h[f+2]=l.z,Math.floor(f/p)){case 0:x.set(1,0,0),d[v+0]=fn(x,l,"z","y",r,i),d[v+1]=1-fn(x,l,"y","z",r,e);break;case 1:x.set(-1,0,0),d[v+0]=1-fn(x,l,"z","y",r,i),d[v+1]=1-fn(x,l,"y","z",r,e);break;case 2:x.set(0,1,0),d[v+0]=1-fn(x,l,"x","z",r,t),d[v+1]=fn(x,l,"z","x",r,i);break;case 3:x.set(0,-1,0),d[v+0]=1-fn(x,l,"x","z",r,t),d[v+1]=1-fn(x,l,"z","x",r,i);break;case 4:x.set(0,0,1),d[v+0]=1-fn(x,l,"x","y",r,t),d[v+1]=1-fn(x,l,"y","x",r,e);break;case 5:x.set(0,0,-1),d[v+0]=fn(x,l,"x","y",r,t),d[v+1]=1-fn(x,l,"y","x",r,e);break}}static fromJSON(t){return new n(t.width,t.height,t.depth,t.segments,t.radius)}};function Qg(n){let t=new Map,e=new Ui(1,24,16);function i(P,z,O,H,j){return z.position.set(O,H,j),P.add(z),z}let s=(P,z,O,H)=>i(P,new Ze,z,O,H);function r(P,z,O,H,j,tt){t.has(O)||t.set(O,new gi({color:O,roughness:.78}));let St=i(P,new Ke(z,t.get(O)),H,j,tt);return St.castShadow=St.receiveShadow=!0,St}function a(P,z,O,H,j,tt,St,Z){let et=r(P,e,z,O,H,j);return et.scale.set(tt,St,Z),et}let o=(P,z,O,H,j,tt,St,Z,et=.04)=>r(P,new Ms(tt,St,Z,2,et),z,O,H,j),c=(P,z,O,H,j,tt,St,Z=tt)=>r(P,new Ni(tt,Z,St,32),z,O,H,j);function l(P,z,O,H){let j=new ei(H.map(tt=>new G(...tt)));return r(P,new Fi(j,24,O,8),z,0,0,0)}let u=16773079,m=11892554,h=14062928,d=3221043,p=3359587,x=2713440,_=6600101,f=15758921,v=4598825,S=15967858;n.add(new Oi(16775920,16768718,1.77));let y=i(n,new ni(16773082,2.1),-4,7,4);y.castShadow=!0,y.shadow.mapSize.set(1024,1024),Object.assign(y.shadow.camera,{left:-5,right:5,top:5,bottom:-5,far:21}),y.shadow.normalBias=.025,y.shadow.radius=3,i(n,new ni(16768958,2),2,4,-5),i(n,new ni(14347775,.58),4,2,3);let M=s(n,-.71,0,-.35);M.rotation.y=-.24,c(n,15189662,0,0,0,3.64,.1).scale.z=.58,c(n,16177583,0,.056,0,3.56,.035).scale.z=.58;for(let P of[-1.48,1.48])for(let z of[.48,1.41])c(M,m,P,.73,z,.09,1.33,.064).rotation.z=P*.04;o(M,m,0,1.33,.94,3.5,.15,1.35,.07),o(M,15183216,0,1.408,.94,3.52,.06,1.37),c(M,d,0,.14,0,.43,.1),c(M,h,0,.45,0,.1,.64),o(M,11619125,0,.76,0,1.25,.24,1.08,.11),o(M,f,0,1.32,-.42,1.32,1.35,.26,.13);for(let P of[-1,1]){let z=P*.31;o(M,p,z,1,.26,.5,.35,.94,.17),o(M,p,z,.7,.61,.47,.86,.46,.2);let O=s(M,z,.21,.78);O.rotation.y=P*.15,o(O,u,0,.04,0,.53,.32,.89,.16),o(O,f,0,-.075,0,.54,.115,.9);for(let H of[.12,.22])o(O,m,0,.19,H,.22,.034,.046)}let b=s(M,0,1.47,1.05);o(b,10266550,0,0,0,1.45,.06,.8),o(b,d,0,.028,.04,1.23,.016,.42);let g=s(b,0,0,.36);g.rotation.x=.21,o(g,10135484,0,.43,0,1.46,.92,.076),o(g,11986412,0,.43,-.039,1.33,.8,.016);for(let P of[.38,.47,.56]){let z=o(g,u,0,P,.049,.2,.2,.02);z.rotation.z=Math.PI/4,z.scale.y=.62}c(M,f,1.09,1.64,1.09,.17,.39,.15),c(M,v,1.09,1.84,1.09,.141,.008),l(M,f,.032,[[1.23,1.76,1.09],[1.38,1.65,1.09],[1.22,1.54,1.09]]);let w=[0,1].map(P=>l(M,u,.012,[[1.03+P*.1,1.93,1.08],[1.07+P*.1,2.04,1.08],[1.02+P*.1,2.15,1.08]])),E=s(M,0,1.03,0);a(E,x,0,.63,0,.69,.88,.47),a(E,2117452,0,1.18,-.09,.66,.3,.55);let C=[-1,1].map(P=>{let z=s(M,P*.81,1.64,.41);a(M,x,P*.66,1.88,.18,.252,.49,.26).rotation.set(-.68,0,P*.43),a(z,x,-P*.16,0,.22,.231,.224,.465).rotation.y=-P*.65;let O=s(z,-P*.37,0,.5);O.rotation.y=-P*.82,c(O,_,0,0,0,.18,.135).rotation.x=Math.PI/2,a(O,S,0,-.02,.18,.165,.113,.208);for(let H of[-.09,0,.09])a(O,S,H,-.053,.295,.053,.066,.128);return z}),L=s(E,0,1.82,.05);a(L,v,0,.16,-.07,.837,.805,.76),o(L,S,0,0,.085,1.51,1.43,1.42,.64);let U=[-1,1].map(P=>{a(L,S,P*.745,-.11,0,.15,.19,.14),a(L,v,P*.671,.24,.24,.136,.32,.28),a(L,v,P*.297,.17,.769,.128,.039,.031).rotation.z=-P*.12,a(L,15370593,P*.45,-.2,.716,.112,.048,.024).rotation.y=P*.54;let z=s(L,P*.294,-.046,.774);return a(z,d,0,0,0,.068,.097,.038),a(z,u,-.016,.027,.035,.016,.018,.009),z});a(L,15240795,0,-.164,.798,.094,.078,.076),l(L,v,.018,[[-.123,-.32,.753],[0,-.354,.766],[.128,-.306,.756]]);for(let P=0;P<6;P++){let z=-1.12+P*.435;a(L,P%2?5715244:v,.643*Math.sin(z),.58+.105*Math.cos(z*2),.568*Math.cos(z),.243,.284,.317).rotation.z=-.4}let I=s(n,2.03,0,-.55);I.rotation.y=-.18;for(let P of[-.995,.995])c(I,d,P,1.66,0,.046,3.14),o(I,d,P,.13,0,.13,.11,.94),a(I,h,P,3.24,0,.084,.084,.084);o(I,d,0,3.24,0,2.08,.092,.092),o(I,m,0,.29,0,2.06,.12,.81);let D=[p,u,f].map((P,z)=>{let O=s(I,-.63+z*.525,3.25,0);O.rotation.y=-.4,l(O,h,.026,[[0,-.28,0],[0,-.09,0],[.085,0,0],[0,.082,0],[-.077,0,0]]),l(O,m,.046,[[-.61,-.56,0],[0,-.27,0],[.61,-.56,0]]);let H=z===0?1.52:1.27;o(O,P,0,-.4-H/2,0,.99,H,.31,.13);for(let j of[-1,1])o(O,P,j*.54,-.78,0,.35,.7,.29,.109).rotation.z=j*.46;return a(O,P,0,-.44,0,.27,.112,.19),a(O,m,0,-.377,.042,.193,.063,.144),z===2&&(o(O,u,.21,-.82,.154,.209,.208,.036),o(O,15311175,.21,-.76,.17,.209,.035,.034)),O});for(let[P,z]of[x,_,u].entries())o(I,z,.29,.453+P*.185,0,.98,.19,.626,.09).rotation.y=P*.083;let B=s(n,-2.89,0,-.49);c(B,12807497,0,.47,0,.44,.77,.339),c(B,f,0,.852,0,.47,.12),c(B,v,0,.916,0,.4,.018);for(let P=0;P<9;P++){let z=s(B,0,.86,0);z.rotation.set(0,P*2.4,.19+P*.077);let O=1.06-P*.066;c(z,x,0,O/2,0,.019,O),a(z,[_,4363123,x][P%3],0,O,0,.21,.49,.078)}let V=s(n,2.13,.38,.87);V.rotation.y=.41,o(V,12945745,0,0,0,1.04,.6,.74),o(V,15116643,0,.243,0,1.073,.141,.772),o(V,u,-.14,.01,0,.146,.62,.785),o(V,u,.22,-.022,.37,.235,.166,.017);for(let P=0;P<4;P++)o(V,d,.16+P*.034,-.023,.38,.016,.092,.008);return P=>{let z=Math.max(0,Math.sin(P*.88-1.39))**4;L.rotation.set(.27-.38*z+Math.sin(P*3.1)*.035,.12+z*1.1+Math.sin(P*1.81)*.07,-.08+.13*z),E.position.y=1.03+Math.sin(P*2.75)*.025,U.forEach(O=>{O.scale.y=1-.96*Math.max(0,Math.cos(P*1.89-2.7))**130}),C.forEach((O,H)=>{O.rotation.x=-.035-(1-z)*(.045+.055*Math.sin(P*14+H*3.1)),O.rotation.y=Math.sin(P*3.4+H*2)*.083}),D.forEach((O,H)=>{O.rotation.z=Math.sin(P*2.32-H*.78)*(.023+.048*z)}),w.forEach((O,H)=>{let j=(P*.72+H/2)%1;O.position.y=j*.32,O.position.x=Math.sin(j*Math.PI*2)*.035,O.visible=j<.8})}}function Xu(n){if(!n?.isConnected||n.querySelector("canvas"))return;let t=document.createElement("canvas"),e=t.getContext("webgl2",{antialias:!0,alpha:!0});if(!e)return;let i=new xs({canvas:t,context:e,antialias:!0,alpha:!0});i.setSize(1e3,660,!1),i.shadowMap.enabled=!0,i.shadowMap.type=Bi;let s=new Di,r=new Bn(-3.9,3.9,2.574,-2.574,.1,40);r.position.set(3.2,5.7,12),r.lookAt(0,1.775,0);let a=Qg(s);t.setAttribute("role","img"),t.setAttribute("aria-label","Eine Figur richtet am Laptop den Shop ein. Neben ihr h\xE4ngen die ersten Shirts.");let o=matchMedia("(prefers-reduced-motion: reduce)"),c,l=-1/0;function u(d){!n.isConnected||document.hidden||((o.matches||d-l>=32.333333333333336)&&(a(o.matches?0:d/1e3),i.render(s,r),l=d,t.isConnected||n.append(t)),o.matches||(c=requestAnimationFrame(u)))}function m(){cancelAnimationFrame(c),l=-1/0,u(performance.now())}let h=new MutationObserver(()=>{n.isConnected||(h.disconnect(),cancelAnimationFrame(c),document.removeEventListener("visibilitychange",m),o.removeEventListener("change",m),s.traverse(d=>{d.geometry?.dispose(),d.material?.dispose(),d.shadow?.dispose()}),i.dispose(),i.forceContextLoss())});h.observe(n.closest("main"),{childList:!0}),o.addEventListener("change",m),document.addEventListener("visibilitychange",m),m()}var tn=(n,t,e)=>Math.max(t,Math.min(e,n));function Co(n,t){return Object.assign(document.createElement("canvas"),{width:n,height:t}).getContext("2d",{willReadFrequently:!0})}function ri(n,t){let e=n.canvas.width,i=n.getImageData(0,t,e,1).data,s=0,r=e-1;for(;s<e&&i[s*4+3]<128;)s++;for(;r>=s&&i[r*4+3]<128;)r--;return{x:(s+r+1)/2,w:r-s+1}}function Yu(n,t,e){let i=n.canvas.width,s=Co(i,182);t(s,0,182);let r=ri(s,91),a=ri(n,91),o=ri(s,142),c=ri(n,142),l=ri(s,159),u=ri(n,159);if(r.w<66||r.w>148||a.w<65||a.w>149||Math.abs(r.w-a.w)>24||o.w<40||c.w<40||l.w<35||u.w<35||Math.abs(o.x-c.x)>22||Math.abs(o.w-c.w)>32||Math.abs(r.x-a.x)>30||Math.abs(l.x-u.x)>32||Math.max(l.w/r.w,u.w/a.w)>.86||e!==0&&Math.abs(r.x-a.x-(o.x-c.x))>8)return;let m=Co(i,182),h=e===0?1:tn(c.w/o.w,.94,1.065),d=e===0?.7*(a.x-r.x)+.3*(c.x-o.x):c.x-o.x,p=o.x*(1-h)+tn(d,-22,22);if(m.drawImage(s.canvas,p,0,i*h,182),e===1||e===2){let y=tn(c.w/o.w,.83,1.24);for(let M=130;M<154;M++){let b=tn((M-130)/14,0,1),g=h+(y-h)*b*b*(3-2*b);m.clearRect(0,M,i,1),m.drawImage(s.canvas,0,M,i,1,c.x-o.x*g,M,i*g,1)}}let x=e===0?182:153,_=tn(Math.min(l.w,u.w)*.47,20,48),f=m.getImageData(0,0,i,x),v=f.data,S=n.getImageData(0,0,i,x).data;for(let y=116;y<x;y++)for(let M=y*i*4;M<(y+1)*i*4;M+=4){if(!v[M+3]&&!S[M+3])continue;let b=Math.abs(M/4%i+.5-l.x-p),g=tn((b/_-.72)/.39,0,1),w=e===4?1:e>=2?tn((M/4%i-c.x+18)/32,0,1):0,E=tn(e===0?(x-y-33*g*g*(3-2*g))/15:(x-y-20*w)/(11+6*w),0,1),C=E*E*(3-2*E),L=C*v[M+3],U=(1-C)*S[M+3],I=L+U;if(I>0)for(let D=0;D<3;D++)v[M+D]=(v[M+D]*L+S[M+D]*U)/I;v[M+3]=I}n.putImageData(f,0,0)}var qu=new WeakMap;function jg(n,t){let e=qu.get(n);if(e||qu.set(n,e=[]),e[t])return e[t];let i=360,s=300,r=Co(i,s),a=t===0,o=t===1,c=n.height/n.width,l=tn((c-(a?.58:.46))/.36,0,1),u=a?tn(.74-.1*l,.64,.76):.65,m=a?.85:.78;for(let d=0;d<i;d++){let p=(d+.5)/i*2-1,x=a?.72:.34,_=E=>Math.asin((2*E-1)*x)/Math.asin(x)*.5+.5,f=_(d/i),v=_((d+1)/i),S=f*n.width,y=(v-f)*n.width,M=a?(.15+.115*l)*p*p:o?.085*(p+.3)**2:t===2?.115*(p+1):t===3?.084*(p+1):.03*(1-p*p),b=(a?.026:.012)*s*p*p,g=1-(a?.28:t===2?.24:o?.16:t===3?.17:.04),w=s*(g+M);if(a){let E=s*(g*m+M*.88),C=u*n.height;r.drawImage(n,S,0,y,C,d,b,1,E-b+.6),r.drawImage(n,S,C,y,n.height-C,d,E,1,w-E)}else r.drawImage(n,S,0,y,n.height,d,b,1,w-b)}r.globalCompositeOperation="source-atop";let h=r.createLinearGradient(0,0,i,0);return h.addColorStop(0,"#160f0c46"),h.addColorStop(.36,"#fff8e909"),h.addColorStop(.64,"#00000000"),h.addColorStop(1,"#130e0c47"),r.fillStyle=h,r.fillRect(0,0,i,s),e[t]=r.canvas}function t_(n,t,e,i){if(i<59||i>78)return;let s=Math.round(e*.83),r=Math.round(t-s/2),a=n.getImageData(r,43,s,40),o=a.data,c=(h,d)=>{let p=((d-43)*s+h)*4;return(o[p]+o[p+1]*2+o[p+2])*.25},l=[];for(let h=0;h<s;h++){let d=(c(h,44)+c(h,46)+c(h,48))/3,p=(c(h,77)+c(h,78)+c(h,79))/3;if(!(Math.abs(d-p)<38)){for(let x=72;x>=52;x--)if(((c(h,x)+c(h,x-1))/2-p)/(d-p)>.52){l.push(x);break}}}if(l.length<s*.32)return;let u=l.sort((h,d)=>h-d)[l.length>>1],m=Math.round(tn(i+10-u,0,19));if(m){for(let h=81;h>=Math.floor(i)-3;h--)for(let d=0;d<s;d++){let x=tn(Math.min(d,s-1-d)/(s*.18),0,1)*tn((82-h)/4,0,1),_=((h-43)*s+d)*4,f=_-m*s*4;if(!(o[_+3]<240||o[f+3]<240))for(let v=0;v<3;v++)o[_+v]+=(o[f+v]-o[_+v])*x}n.putImageData(a,r,43)}}function Zu(n,t,e,i,s,r,a){if(!t?.width||!t.height)return;let o=ri(n,87),c=ri(n,66),l=ri(n,97),u=o.w>=60&&o.w<=160,m=u?o.x:n.canvas.width/2,h=tn(u?Math.max(o.w,Math.min(c.w,l.w+6)):102,83,e%2===0&&e!==2?115:137),d=[1,.98,1.02,1.01,1][e],p=h*d,x=i?[0,.23,.35,.19,0][e]:0,_=p*((i?1.073:1.1)+x)*s,f=(i?[.65,.62,.65,.68,.8]:[.86,.8,.76,.76,.87])[e]*p*s,v=m+r-x*p*s/2,S=[i?86:90,95,103,105,106][e]+a,y=Math.max(2,S-f),M=i?jg(t,e):t,b=v-_/2;if(n.save(),s>=.9&&Math.abs(r)<9&&Math.abs(a)<8&&u&&c.w<h*1.35){i&&e===0&&t_(n,m,h,y+f*.72);let g=Co(n.canvas.width,Math.ceil(y+f+2));g.drawImage(M,b,y,_,f);let w=g.createLinearGradient(0,y+f*.34,0,y+f*.58);w.addColorStop(0,"transparent"),w.addColorStop(1,"#000"),g.fillStyle=w,g.fillRect(0,0,g.canvas.width,g.canvas.height),n.globalCompositeOperation="destination-in",n.beginPath(),n.rect(0,0,n.canvas.width,g.canvas.height),n.clip(),n.drawImage(g.canvas,0,0)}n.restore(),n.save(),n.globalCompositeOperation="source-atop",n.shadowOffsetX=n.canvas.width;for(let[g,w,E]of[[i&&e<3?14:4,12,.43],[2,3,.5]])n.shadowColor="rgba(33,19,12,"+E+")",n.shadowOffsetY=g,n.shadowBlur=w,n.drawImage(M,b-n.canvas.width,y,_,f);n.restore(),n.drawImage(M,b,y,_,f)}var e_=["C-20 -78 -18 -65 -28 -52 C-36 -41 -48 -30 -48 -17 C-49 -7 -40 -3 -28 -1 Q-7 2 3 -6 C10 -11 9 -23 15 -31 Q23 -39 20 -52 C17 -63 15 -75 18 -92","C-20 -67 -34 -60 -55 -43 C-66 -34 -83 -33 -86 -20 Q-90 -8 -74 -4 Q-46 5 -24 -8 C-8 -19 20 -18 22 -36 C24 -49 16 -62 19 -92","C-25 -65 -44 -50 -65 -39 C-79 -31 -101 -32 -105 -22 C-111 -10 -99 -5 -85 -3 Q-60 2 -44 -4 C-22 -13 -14 -6 3 -5 Q29 0 25 -28 C23 -48 19 -75 23 -92","C-23 -65 -31 -58 -58 -51 C-74 -47 -90 -50 -90 -37 Q-90 -22 -64 -19 C-47 -17 -36 -16 -22 -8 C-8 1 17 2 21 -10 C26 -25 14 -53 19 -92","C-17 -58 -20 -55 -27 -44 C-33 -36 -34 -31 -29 -26 Q-23 -21 -21 -13 Q-18 0 -2 -1 C21 0 22 -12 21 -27 Q16 -58 18 -92"],bi=(n,t,e)=>Math.min(e,Math.max(t,n));function pl(n,t,e,i,s,r,a,o){let c=e/2,l=Math.max(0,Math.floor(t-c-6)),u=Math.min(n.canvas.width,Math.ceil(t+c+6)),m=Math.floor(i-6);if(u<=l||r<=m)return;let h=n.getImageData(l,m,u-l,r-m),d=h.data,p=[0,.85,1.55,.8,0][a];for(let x=m;x<r;x++)for(let _=l;_<u;_++){let f=((x-m)*h.width+_-l)*4;if(!d[f+3])continue;let v=bi((_+.5-t)/c,-1,1),S=Math.sqrt(1-v*v),y=x-i+p*v+2.3*(1-S)+.28*Math.sin(v*4);if(y<-2.5)continue;if(y<0){let I=1-.18*Math.exp(y);for(let D=0;D<3;D++)d[f+D]*=I;continue}let M=Math.cos(Math.asin(v)*c*2.85+.11*y),b=Math.sin(_*47+x*12.7)*Math.sin(x*31+_*15),g=10*Math.exp(-y*y*.18)-9*Math.exp(-((y-4)**2)*.54),w=bi((y-6)/8,0,1)*Math.sin(y*.92+1.9*v+Math.sin(4*v)),E=bi((s-x-5*v*v+12)/12,0,1),C=183+54*S-10*v+M*(y<4?2:6)+b*6+g+w*5-45*(1-E)**2-(o?12:0),L=s>r?bi((r-x)/9,0,1):1,U=bi(y+.45,0,1)*L;for(let I=0;I<3;I++)d[f+I]+=(C-I*1.6-d[f+I])*U}n.putImageData(h,l,m)}function n_(n,t,e,i,s,r,a){let o=e===2,c=o?23:19,l=bi(t.w/2+1,11,40),u=s-r,m=bi(.65+.35*l/c,.83,1.15);n.save(),n.translate(t.x,s),n.scale((i&&(e===0||e===4)?-1:1)*m,u/132);let h=l/m,d=new Path2D(`M${-h} -131 Q${-h+1} -112 ${-c} -92 ${e_[e]}
    Q${h-1} -112 ${h} -131 Q0 -135 ${-h} -131Z`);n.clip(d);function p(v,S){S.forEach(([y,M])=>v.addColorStop(y,M)),n.fillStyle=v,n.fillRect(-112,-138,156,140)}p(n.createLinearGradient(-c-4,-75,c+5,-73),[[0,"#cecbc8"],[.24,"#e3e1df"],[.57,"#f0efed"],[.85,"#e0dfde"],[1,"#bcb9b7"]]);let x=e<=2,_=[-22,-58,-77,-63,-29][e];p(n.createRadialGradient(_,-31,2,_,-31,x?59:43),[[0,"#fcfcfbee"],[.59,"#ebe9e8d0"],[1,"#e6e5e400"]]),p(n.createLinearGradient(0,-65,0,0),[[0,"#54505200"],[.57,"#544f500c"],[.84,"#50484829"],[1,"#413a395d"]]);for(let v=0;v<3;v++){let S=-86+7*v;n.beginPath(),n.moveTo(-c-3,S),n.quadraticCurveTo(-3,S-3,c+4,S+3),n.strokeStyle="#786f6b16",n.lineWidth=1.6,n.stroke(),n.translate(0,-1.6),n.strokeStyle="#ffffff55",n.stroke(),n.translate(0,1.6)}for(let v=-h;v<h;v+=2.2)n.beginPath(),n.moveTo(v,-133),n.lineTo(v*c/h,-89),n.strokeStyle="#7069691a",n.lineWidth=.85,n.stroke();p(n.createLinearGradient(0,-133,0,-94),[[0,"#ffffff60"],[.14,"#ffffff11"],[.18,"#514d4d22"],[.24,"#ffffff32"],[1,"#ffffff00"]]);let f=[.12,.54,.91,.72,.16][e];for(let v=-45;v<=44;v++){let S=v*1.35;n.beginPath(),n.moveTo(S*.71,-90),n.bezierCurveTo(S*.64,-45,S*.85-f*41,-49,S-f*99,-8+S*.16),n.strokeStyle=v%2?"#fff8f62e":"#5d57510c",n.lineWidth=.68,n.stroke()}n.beginPath(),n.moveTo(_-35,-15),n.quadraticCurveTo(_+2,-25,_+29,-9),n.strokeStyle="#60565317",n.lineWidth=1.1,n.stroke(),a&&(n.fillStyle="#42393720",n.fillRect(-112,-138,156,140)),n.restore()}function Ro(n,t,e,i,s){let r=!!s,a=r?Math.round(s)-25:i-130,o=n.canvas.width,c=t.getImageData(0,a,o,1).data,l=[];for(let h=0;h<o;){if(c[4*h+3]<100){h++;continue}let d=h;for(;h<o&&c[4*h+3]>=100;)h++;h-d>=8&&l.push({x:(h+d-1)/2,w:h-d})}if(r||n.clearRect(0,a,o,n.canvas.height-a),!l.length)return;let u=l.sort((h,d)=>d.w-h.w).slice(0,2).sort((h,d)=>h.x-d.x);if(u.length===1&&e!==2&&u[0].w>(r?105:59)){let{x:h,w:d}=u[0];u=[{x:h-d*.25,w:d/2},{x:h+d*.25,w:d/2}]}let m=e===1?0:e===3?1:-1;for(let h of m===1?[1,0]:[0,1]){if(!u[h])continue;let d={...u[h]};r&&(d.w=bi(d.w*.57,31,e===2?50:41));let p=m===h&&u.length===2,x=p?i-17:i,_=r?x-130:a;n.save(),r&&(n.beginPath(),n.rect(0,a-3,o,n.canvas.height-a+3),n.clip()),n_(n,d,e,h===1,x,_,p),n.restore(),r||pl(n,d.x,d.w+2,_-1,_+58,_+39,e,p)}}var Lt=(n,t,e)=>Math.max(t,Math.min(n,e)),lt=580,wn=1060,Pt=lt/2;function en(n=wn){return Object.assign(document.createElement("canvas"),{width:lt,height:n}).getContext("2d",{willReadFrequently:!0})}function oe(n,t,e=0,i=lt){let s=n.getImageData(e,Math.round(t),i-e,1).data,r=i,a=e;for(let o=3;o<s.length;o+=4)if(s[o]>110){let c=e+(o>>2);r=Math.min(r,c),a=c}return{x:(r+a)/2,w:a-r+1}}function i_(n,t,e,i){for(let s=636;s>e+6;s--){let r=(s-t)*lt,a=lt,o=-1,c=0;for(let u=0;u<lt;u++){let m=(r+u)*4;!i(m)||!i(m-4*lt)||!i(m-8*lt)||(a===lt&&(a=u),o=u,c++)}let l=o-a+1;if(l>=35&&c>=l*.7&&a<Pt&&o>Pt)return{y:s,x:(a+o)/2,w:l}}}function s_(n,t,e,i,s,r){let a=Math.floor(t)-9;e(n,a,i);let o=n.getImageData(0,a,lt,637-a).data,c=v=>o[v+3]>185&&Math.max(o[v],o[v+1],o[v+2])<125&&Math.max(o[v],o[v+1],o[v+2])-Math.min(o[v],o[v+1],o[v+2])<24,l=i_(o,a,t,c);if(!l)return;let u=l.y,m=n.createImageData(lt,u-a),h=m.data,d=l.w/2;for(let v=0;v<l.w;v++){let S=Math.round(l.x-(l.w-1)/2)+v,y=Math.min(v,l.w-1-v),M=4*((u-a)*lt+S);if(!c(M)){for(let g=1;g<=Math.max(v,l.w-1-v);g++){if(g<=v&&c(M-4*g)){M-=4*g;break}if(g<l.w-v&&c(M+4*g)){M+=4*g;break}}if(!c(M))return}let b=!0;for(let g=u-a-1;g>=0;g--){let w=4*(g*lt+S),E=.08*d*(1-g/(u-a))**2;if(!(y<E-.5)&&(c(w)&&(M=w,b=!1),!(b&&y>d*.65&&g>u-a-56&&o[w+3]<50))){for(let C=0;C<3;C++)h[w+C]=o[M+C];h[w+3]=255*Lt(y-E+.5,0,1)}}}let p=s.getImageData(0,t-12,lt,1).data,x=Pt,_=Pt;for(;x>0&&p[4*(x-1)+3]>145;)x--;for(;_<lt-1&&p[4*(_+1)+3]>145;)_++;if(r%2===0&&_-x>l.w*.8&&_-x<l.w*1.3){let v=en(u-a),S=Lt((_-x-7)/(.92*l.w),.96,1.12),y=Lt((x+_)/2-l.x,-10,10);v.putImageData(m,0,0),n.clearRect(0,a,lt,u-a);for(let M=a;M<u;M++){let b=1-Lt((M-t)/(u-t),0,1),g=b*b*(3-2*b),w=1+(S-1)*g;n.drawImage(v.canvas,0,M-a,lt,1,l.x*(1-w)+g*y,M,lt*w,1)}}else n.putImageData(m,0,a);n.save(),n.globalCompositeOperation="destination-out";let f=n.createLinearGradient(0,a,0,t+1);f.addColorStop(0,"#000"),f.addColorStop(1,"#0000"),n.fillStyle=f,n.fillRect(0,a,lt,t+1-a),n.restore()}var ml=new WeakMap;function yl(n){if(!n?.width||!n.height)return!1;if(ml.has(n))return ml.get(n);let t=128,e=240,s=Object.assign(document.createElement("canvas"),{width:t,height:e}).getContext("2d",{willReadFrequently:!0});s.drawImage(n,0,0,t,e);let r=s.getImageData(0,0,t,e).data,a=[];for(let m=0;m<e;m++){let h=t,d=-1,p=0;for(let x=0;x<t;x++)r[(m*t+x)*4+3]<120||(h=Math.min(h,x),d=x,p++);a.push(p>5?d-h+1:0)}let o=a.findIndex(m=>m>0),c=e-1;for(;c>=0&&!a[c];)c--;let l=c-o+1,u=!1;if(o>=0&&l>e*.55){let m=(f,v)=>a.slice(o+Math.round(l*f),o+Math.round(l*v)).sort((S,y)=>S-y),h=f=>f[f.length>>1],d=h(m(.04,.105)),p=m(.105,.205)[2],x=h(m(.23,.32)),_=h(m(.32,.43));u=d>8&&x>t*.48&&_>x*.7&&(d<x*.61&&p<d*1.12&&p<x*.59||p>0&&p<d*.82&&p<x*.64&&d<x*.95)}return ml.set(n,u),u}var gl=new WeakMap;function r_(n){if(gl.has(n))return gl.get(n);let t=160,e=320,i=222,s=document.createElement("canvas");s.width=t,s.height=e-i;let r=s.getContext("2d",{willReadFrequently:!0});r.drawImage(n,0,-i,t,e);let a=r.getImageData(0,0,t,e-i).data,o=new Uint16Array(e);for(let u=3;u<a.length;u+=4)a[u]>130&&o[i+Math.floor(u/(t*4))]++;let c=0,l=1;for(let u=234;u<=306;u++){let m=o[u-5],h=o[u+5];if(h<12||m<16||h>m*1.04)continue;let d=Math.min(h,o[u+8]),p=Math.max(...o.subarray(u+9,e-1));if(d>m*.86&&p<d*1.18)continue;let x=0,_=0;for(let v=0;v<t;v++){let S=4*((u-i-4)*t+v),y=S+8*t*4;a[S+3]<150||a[y+3]<150||(x++,Math.abs(a[S]-a[y])+Math.abs(a[S+1]-a[y+1])+Math.abs(a[S+2]-a[y+2])>84&&_++)}if(x<h*.52||_<x*.6||p<d*1.12&&d>m*.69)continue;let f=_/x+(1-d/m)*.45+Math.min(.25,(p/d-1)*.4);f>c&&(c=f,l=(u-5)/e)}return gl.set(n,l),l}function a_(n,t,e,i,s,r){let c=en();c.drawImage(n.canvas,0,0);let l=c.getImageData(0,873,lt,1).data,u=[],m=-1;for(let y=0;y<=lt;y++)l[y*4+3]>95?m===-1&&(m=y):m>=0&&(y-m>7&&u.push({x:(m+y-1)/2,w:y-m,l:m,r:y}),m=-1);let h=u.length===2&&s!==2,d=h?Math.round((u[0].r+u[1].l)/2):lt,p=i-e,x=oe(t,Math.round(e+p*.48)),_=oe(t,Math.round(e+p*.14)),f=_.w>10?_:x,v=oe(c,873);if(v.w<6||f.w<6)return;n.clearRect(0,785,lt,wn-785);let S=[];for(let[y,M]of(h?u:[v]).entries()){let b=y?d:0,g=y?lt:d,w=h?f.x+(y?1:-1)*Math.max(14,(f.w-M.w)/2):f.x;if(s===2&&(w=x.x+x.w*.245),s===1&&h&&(w=x.x+(y?.323:-.08)*x.w),s===3&&h&&(w=x.x+(y?.253:-.035)*x.w),h&&(s===0||s===4)){let O=oe(t,Math.round(e+p*.14),y*Pt,(y+1)*Pt);w=O.w>15?O.x:M.x}w=M.x+Lt(w-M.x,-32,32);let E=Lt(M.w*.77,26,s===2?45:39),C=Math.floor(e),L=Math.round(w-E*.28),U=Math.round(w+E*.28);for(;C<e+p*.4&&oe(t,C,L,U).w<E*.24;)C++;let I=h&&(s===1&&y===0||s===3&&y===1),D=p*[.13,I?.12:.15,.19,I?.37:.39,.21][s],B=r?e+p*.09:Math.min(C+D,e+p*.5);!r&&C<e+p*.36&&S.push({x:w,y:B,w:E*.56});let V=Math.round(Math.max(e+p*(r?.19:.36),B+5));for(let O=785;O<V;O++){let H=(O-785)/(V-785),j=H*H*(3-2*H),tt=1+(E/M.w-1)*j-.045*Math.sin(H*Math.PI);n.drawImage(c.canvas,b,785+H*88,g-b,88/(V-785),M.x+(w-M.x)*j+(b-M.x)*tt,O,(g-b)*tt,1)}let P=Math.round(B-(r?17:Lt(E*.72,19,30))),z=oe(n,P,b,g);z.w>6&&pl(n,z.x,z.w,P,B,V,s,I)}for(let{x:y,y:M,w:b}of S)t.save(),t.beginPath(),t.moveTo(y-b,e-2),t.lineTo(y-b,M-6),t.quadraticCurveTo(y,M+5,y+b,M-6),t.lineTo(y+b,e-2),t.closePath(),t.clip(),t.drawImage(n.canvas,0,0),t.restore();n.drawImage(t.canvas,0,0),t.clearRect(0,0,lt,wn)}function o_(n){let t=en();t.drawImage(n,0,0,200,160);let e=[30,43,56].map(i=>oe(t,i,0,200)).filter(i=>i.w>12);return e.length>=2&&e.every(i=>i.x<80)}function c_(n){let t=en(),e=360,i=180;t.drawImage(n,0,0,e,i);let s=t.getImageData(0,0,e,i).data,r=new Int16Array(e);for(let o=3;o<s.length;o+=4)s[o]>100&&r[(o>>2)%e]++;let a=e/2;for(let o=130;o<230;o++)r[o]+.45*Math.abs(o-e/2)<r[a]+.45*Math.abs(a-e/2)&&(a=o);return[[0,a],[a,e]].map(([o,c])=>{for(;o<c-2&&r[o]<3;)o++;for(;c>o+2&&r[c-1]<3;)c--;return[o*n.width/e,(c-o)*n.width/e]})}function l_(n,t,e){let i=Lt(1+(e-1)*.36,.94,1.06);if(!t)return i;let s=en(156);s.translate(0,-869),n(s,869,1025);let r=[];for(let a of[0,Pt]){let o=u=>oe(s,u-869,a,a+Pt).w,c=Math.min(o(876),o(891),o(906)),l=Math.max(o(993),o(1003),o(1012));c>=21&&c<=56&&l>=c&&l<=94&&r.push(Lt(.68*c/38+.32*l/61,.9,1.09))}return r.length?.65*r.reduce((a,o)=>a+o)/r.length+.35*i:i}function h_(n,t,e,i,s,r,a,o,c,l){let[u,m]=e,h=document.createElement("canvas");h.width=96,h.height=96;let d=h.getContext("2d",{willReadFrequently:!0});d.drawImage(t,u,0,m,t.height,0,0,96,96);let p=y=>{let M=y.map(b=>oe(d,b,0,96)).filter(b=>b.w>12);return M.length?M.reduce((b,g)=>b+g.x+.5,0)/M.length:48},x=p([12,18,24])/96-.5,_=p([76,81,86])/96-.5,f=c?Lt((l?.255:.19)-o*(_-x),0,.29)*o:0,v=f*.16,S=Math.abs(v)*r*.36;n.save(),n.translate(i-x*r,s-S-a*.82),n.transform(1,v,f*r/(a*.68),1,0,0),n.drawImage(t,u,0,m,t.height,-r/2,-.18*a,r,a),n.restore()}function vl(n,t){let e=oe(n,t);if(e.w<50)return;let i=n.getImageData(0,t,lt,1).data,s=Math.round(e.x),r=Math.round(.21*e.w);for(let a=0;a<=r;a++)for(let o of[s-a,s+a]){if(i[o*4+3]>=120)continue;let c=o,l=o;for(;c>0&&i[c*4+3]<120;)c--;for(;l<lt-1&&i[l*4+3]<120;)l++;if(l-c>=6)return{l:c,r:l}}}function u_(n,t,e,i,s,r){let a=e===1||e===3;if(!a&&!(r&&s&&(e===0||e===4)))return;let o=t-24,c=vl(n,o);if(!c&&s&&r&&(o=t-12,c=vl(n,o)),!c)return;let{l,r:u}=c,m=Math.round((l+u)/2),h=[oe(n,o,0,m),oe(n,o,m,lt)];if(h.some(M=>M.w<22))return;let d=u-l-1,p=h[1].x-h[0].x,x=i*(e===1?.4:.37),_=a?Lt((p-x)*.4,0,Math.min(26,d*.38)):0,f=Math.max(h[0].w,h[1].w),v=r&&s?Lt(1-78/f,.1,.34):a?.075:0;if(!_&&!v)return;let S=t-(_?193:52),y=en(t-S);y.drawImage(n.canvas,0,-S),n.clearRect(0,S,lt,t-S);for(let M=S;M<t;M++){let b=(M-S)/(t-S),g=b*b*(3-2*b),w=Lt((M-t+52)/52,0,1),E=1-v*w*w*(3-2*w);for(let C of[0,1]){let L=h[C].x,U=C?m:0,I=C?lt-m:m,D=(C?-1:1)*_*g;n.drawImage(y.canvas,U,M-S,I,1,L+D+(U-L)*E,M,I*E,1)}}}function d_(n,t,e,i,s){let r=Math.round(e)-23,a=(i===1||i===3)&&vl(t,r);if(a){let{l:o,r:c}=a;n.save(),n.globalCompositeOperation="destination-out",n.beginPath(),n.moveTo(o-5,r-120),n.lineTo(o-5,r),n.bezierCurveTo(o-3,e-5,c-16,e-15,c+4,e-23),n.lineTo(c+4,r-120),n.fill(),n.restore()}if(s){n.save(),n.globalCompositeOperation="destination-out";let o=n.createLinearGradient(0,e-24,0,e-8);o.addColorStop(0,"#000"),o.addColorStop(1,"#0000"),n.fillStyle=o,n.fillRect(0,0,lt,e-8),n.restore()}}function _l(n,t){n.save(),n.globalCompositeOperation="source-atop",n.shadowColor="rgba(33,22,18,.45)",n.shadowBlur=6,n.shadowOffsetY=4,n.shadowOffsetX=lt,n.drawImage(t.canvas,-lt,0),n.restore()}var fr=n=>1+Lt((n?.scale||100)-100,-30,30)*.004,Ye=(n,t)=>Lt(Number(n?.[t])||0,-50,50)*.4;function f_(n){let t=n?.[1];if(!t||t.width/t.height>.465)return!1;let e=en(),i=998*t.width/t.height;e.drawImage(t,Pt-i/2,0,i,998);let s=Math.max(oe(e,65).w,oe(e,88).w);return s>46&&s<115&&oe(e,849).w>32}function p_(n,t){let i=n.getImageData(0,414,lt,t-414),s=i.data,r=(p,x)=>4*((x-414)*lt+p),a=p=>s[p+3]>145&&Math.max(s[p],s[p+1],s[p+2])<115&&Math.max(s[p],s[p+1],s[p+2])-Math.min(s[p],s[p+1],s[p+2])<28,o=t-4,c=[];for(let p=Pt-60;p<=Pt+60;p+=3){let x=r(p,o);if(!a(x))continue;let _=0,f;for(let v=o-7;v>=t-152;v--){let S=r(p,v),y=S+5*lt*4,M=S-5*lt*4;if(!a(y))break;if(s[M+3]<165)continue;let b=M-9*lt*4;if(s[b+3]<165||Math.abs(s[b+1]-s[x+1])<12)continue;let g=s[M+1]-s[y+1];if(Math.abs(g)<16||Math.abs(s[M+1]-s[x+1])<16)continue;let w=s[S-4*lt+1]-s[S+4*lt+1],E=Math.abs(g)+Math.sign(g)*w*2;E>_&&w*Math.sign(g)>5&&(_=E,f={x:p,y:v,sign:Math.sign(g)})}f&&f.y<=o-27&&c.push(f)}if(c.length<12)return;let l=p=>p.sort((x,_)=>x-_)[p.length>>1],u=l(c.map(p=>p.y)),m=Math.sign(c.reduce((p,x)=>p+x.sign,0)),h=c.filter(p=>Math.abs(p.y-u)<=8&&p.sign===m);if(h.length<12||h.at(-1).x-h[0].x<42)return;let d=new Int16Array(lt);d.fill(u);for(let p=Pt-69;p<=Pt+69;p++){let x=h.filter(_=>Math.abs(_.x-p)<10);d[p]=x.length?l(x.map(_=>_.y)):u}for(let p=u-8;p<t;p++)for(let x of[-1,1])for(let _=Pt+(x>0?1:0);_>=0&&_<lt;_+=x){let f=r(_,p);if(s[f+3]<32||Math.abs(_-Pt)>62&&p<u+32&&s[r(_,u-17)+3]>145&&s[r(_-x,u-17)+3]<145)break;p<d[_]||s[f]-s[f+2]>17&&s[f]-s[f+1]>7||(s[f+3]=0)}return n.putImageData(i,0,414),!0}function m_(n,t,e,i){let s=en(),r=496,a=128;t(s,r,r+a);let o=n.getImageData(0,r,lt,a),c=o.data,l=s.getImageData(0,r,lt,a).data,u=(h,d)=>h[d+3]>70&&h[d]-h[d+2]>17&&h[d]-h[d+1]>7,m=e===2?[[Pt-103,Pt+103]]:[[Pt-205,Pt-42],[Pt+42,Pt+205]];for(let[h,d]of m){let p=(y,M)=>{let b=d,g=h;for(let w=h;w<d;w++)u(y,4*(lt*M+w))&&(b=Math.min(b,w),g=w);return{x:(b+g)/2,w:g-b+1}},x=6;for(;x<37&&p(c,x).w<18;)x++;x>6&&(x+=5);let _=p(c,x),f=p(l,x),v=Math.round(_.x-f.x);if(_.w<18||f.w<18||Math.abs(v)>28||Math.abs(_.w-f.w)>15||p(c,i-2-r).w<12)continue;let S=x>6?x-1:0;for(let y=S;y<a;y++)for(let M=h;M<d;M++){let b=Lt((y-S)/18,0,1),g=4*(lt*y+M),w=(M-_.x)*Lt(f.w/_.w-1,-.28,.28)*(1-b),E=g+4*(Math.round(w)-v),C=u(c,g),L=u(l,E);if(!(y<x+6&&!C&&(!L||c[g+3]>160))&&!(!C&&!L&&y+r<540))if(L){let I=u(l,E-4)&&u(l,E+4)?1:Lt((l[E]-l[E+2]-17)/20,0,1);for(let D=0;D<3;D++)c[g+D]=C?c[g+D]+(l[E+D]-c[g+D])*b:l[E+D];c[g+3]=c[g+3]*(1-b)+l[E+3]*b*I}else c[g+3]*=1-b}}n.putImageData(o,0,r)}function g_(n,t,e){let r=n.getImageData(0,367,lt,200).data,a=t===2?56:78,o=[];for(let h=Pt-a;h<=Pt+a;h+=2)for(let d=10;d<194;d++){let p=4*(d*lt+h),x=p-4*lt*9;if(!(r[p+3]<170||r[x+3]<170||r[x+1]<147||r[x+1]-r[p+1]<48||r[p+1]>138||r[p+lt*20+1]>140||Math.abs(r[p]-r[p+2])>36)){o.push({x:h,y:367+d-1});break}}let c=h=>h.sort((d,p)=>d.y-p.y)[h.length>>1].y,l=o.length>=7?c(o):e,u=o.filter(h=>Math.abs(h.y-l)<28),m=new Int16Array(lt).fill(l);for(let h=Pt-a-12;h<=Pt+a+12;h++){let d=u.filter(p=>Math.abs(p.x-h)<=10);d.length>=3&&(m[h]=c(d))}for(let h of[-1,1]){let d=u.filter(x=>h*(x.x-Pt)>a*.55).sort((x,_)=>h*(_.x-x.x));if(d.length<3)continue;let p=c(d.slice(0,4));for(let x=d[0].x;x>=0&&x<lt;x+=h)m[x]=p}return{hem:l,edge:m}}function __(n,t,e,i,s){let r=Math.max(0,t-(e?32:0)),a=n.getImageData(0,r,lt,650-r),o=a.data,c=new Uint8Array(lt),l=new Uint8Array(lt),u=[136,86,0,85,136][i]*s;for(let m=0;m<a.height;m++){let h=m+r;l.fill(0);for(let d=0;d<lt;d++){let p=(m*lt+d)*4;if(!o[p+3])continue;let x=h>=(e?.[d]??t),_=o[p]-o[p+2]>=22&&o[p]-o[p+1]>=8;e?_&&h<=616&&(!m||c[d])?l.fill(1,Math.max(0,d-3),d+4):x&&(o[p+3]=0):(!_||h>616||Math.abs(Math.abs(d-Pt)-u)>=[34,35,32,35,34][i])&&(o[p+3]=0)}[c,l]=[l,c]}n.putImageData(a,0,r),n.clearRect(0,650,lt,wn-650)}function x_(n,t,e){let a=e===2?[[0,lt]]:[[0,Pt],[Pt,lt]],o=[];function c(d,p,x){let _=d.getImageData(p,661,x-p,48).data,f=0,v=0;for(let y=0;y<_.length;y+=4)_[y+3]<120||(f++,_[y]>_[y+1]+6&&_[y]>_[y+2]+13&&v++);let S=oe(d,661,p,x);if(!(f<1200||v<f*.94||S.w<26||S.w>138))return S}for(let[d,p]of a){let x=c(n,d,p),_=c(t,d,p);if(!x||!_||Math.abs(x.x-_.x)>50||x.w/_.w>1.65||x.w/_.w<.6)return!1;o.push({l:d,r:p,a:x,b:_})}let l=en();for(let{l:d,r:p,a:x,b:_}of o){l.save(),l.beginPath(),l.rect(d,661,p-d,284),l.clip();for(let f=661;f<945;f++){let v=Lt((f-661)/99,0,1),S=1-v*v*(3-2*v),y=1+(x.w/_.w-1)*S,M=_.x+(x.x-_.x)*S;l.drawImage(t.canvas,d,f,p-d,1,M+(d-_.x)*y,f,(p-d)*y,1)}l.restore()}let u=n.getImageData(0,661,lt,48),m=u.data,h=l.getImageData(0,661,lt,48).data;for(let d=0;d<m.length;d+=4){let p=Math.floor(d/(4*lt))/47,x=p*p*(3-2*p),_=m[d+3]*(1-x),f=h[d+3]*x;if(_+f)for(let v=0;v<3;v++)m[d+v]=(m[d+v]*_+h[d+v]*f)/(_+f);m[d+3]=_+f}return n.putImageData(u,0,661),n.clearRect(0,709,lt,wn-709),n.drawImage(l.canvas,0,709,lt,236,0,709,lt,236),!0}function v_(n,t,e){let i=en(),s=en();if(t(i,656,951),x_(n,i,e))return;s.drawImage(n.canvas,0,0);let r=e===2;for(let[a,o]of r?[[0,lt]]:[[0,Pt],[Pt,lt]]){let c=oe(i,887,a,o),l=oe(s,887,a,o);if(c.w<17||c.w>75||l.w<c.w*1.12||l.w>88||!r&&Math.abs(l.x-Pt)<l.w/2+2)continue;let u=Lt(c.w/l.w,.64,1);for(let m=776;m<950;m++){let h=Lt((m-776)/117,0,1),d=1+(u-1)*h*h*(3-2*h),p=l.x+(a-l.x)*d;n.clearRect(a,m,o-a,1),n.drawImage(s.canvas,a,m,o-a,1,p,m,(o-a)*d,1)}}}function y_(n,t,e,i,s,r,a,o,c,l){let[u,m,h]=n,d=c?t[1]:t[0],p=c?null:t[1],x=u&&!p&&!c,_=t[2]||m&&r(1,e),f=h&&(t[3]||r(2,e)),v=en(),S=en(),y=en(),M=e===0||e===4,b=Pt+[0,-3,-4,4,0][e],g=998,w=26,E=w+g,C=d?Lt(g*d.width/d.height,120,520):0,L=c?Math.round(Ye(u,"offY")):0,U=c?fr(u)-1:0,I=c?Ye(u,"offX"):0;function D(B,V,P){if(d){if(B.save(),B.beginPath(),B.rect(0,V,lt,P-V),B.clip(),B.drawImage(d,Pt-C/2,w,C,g),(U||I||L)&&V<620&&P>160){let z=H=>{let j=Lt(H,0,1);return j*j*(3-2*j)},O=H=>{let j=z((H-160)/300)*z((620-H)/92);return(H-w-j*L)*d.height/g};B.clearRect(0,160,lt,460);for(let H=160;H<620;H++){let j=z((H-160)/94)*z((620-H)/155),tt=C*(1+U*j),St=O(H);B.drawImage(d,0,St,d.width,O(H+1)-St,Pt+I*j-tt/2,H,tt,1)}}B.restore()}}if(!p&&!x&&!_&&!f)D(v,0,wn),Ro(v,v,e,E);else{let B,V,P;if(x||!p&&d&&(_||f)){if(D(S,0,wn),a&&(B=Jl(S,a,u,e,o)),(!u||c)&&(B=503+L,!c&&_)){let at=g_(S,e,B),mt=m.rise==="high"?30:0;B=at.hem-mt,P=at.edge.map(rt=>rt-mt)}if(!B){let at=r(0,e),mt=oe(S,285),rt=[0,1,2,-10].includes(u.model),Mt=oe(S,540),$t=Lt(Math.max(mt.w*(rt?1.12:1.1),rt?Mt.w*1.03:0),125,420)*fr(u),bt=(rt?165:171)+Ye(u,"offY");B=(rt?535:510)+Ye(u,"offY");let Vt=B-bt+(rt?27:0),Zt=mt.x-$t/2+Ye(u,"offX");if(rt&&e!==2){let Bt=S.getImageData(0,296,lt,215),le=Bt.data;for(let Kt=0;Kt<le.length;Kt+=4){let fe=(Kt>>2)%lt;(le[Kt]-le[Kt+2]>24||fe<Zt+12||fe>Zt+$t-12)&&(le[Kt+3]=0)}S.putImageData(Bt,0,296)}V=[at,Zt,bt,$t,Vt]}if(_){let at=V?494:Math.floor(B);__(S,at,P,e,s)}else f&&S.clearRect(0,754,lt,wn-754);V&&S.drawImage(...V)}else if(p){let at=568+Ye(u,"offY"),mt=Lt(at*p.width/p.height,105,480),rt=mt*fr(u),Mt=Pt+Ye(u,"offX"),$t=Math.round(at*.24),bt=mt*(M?.94:.99),Vt=Math.round($t*1.055);S.drawImage(p,0,0,p.width,$t*p.height/at,Mt-bt/2,w,bt,Vt);for(let Zt=Vt;Zt<at;Zt++){let Bt=bt+(rt-bt)*Math.min(1,(Zt-Vt)/55),le=(at-$t)/(at-Vt)*p.height/at;S.drawImage(p,0,$t*p.height/at+(Zt-Vt)*le,p.width,le,Mt-Bt/2,w+Zt,Bt,1)}u.cardVersion>=7&&p_(S,Math.round(w+at))&&d&&m_(S,D,e,Math.round(w+at))}else D(S,0,504);let z=B||502;if(p){let at=S.getImageData(Pt-26,393,53,190).data,mt=[];for(let rt=0;rt<53;rt+=2){let Mt=189;for(;Mt>0&&at[4*(Mt*53+rt)+3]<100;)Mt--;mt.push(Mt+393)}z=Lt(mt.sort((rt,Mt)=>rt-Mt)[13],419,558)}let O=m?.rise,j=Math.round(Math.min(O==="high"?409:O==="low"?474:451,z-(O==="low"?14:O==="high"?12:28))),tt=["Shorts","Rock"].includes(m?.cut),St=m?.cut==="Baggy",Z=St||m?.cut==="Weit",et=Math.round(Lt((tt?948:f?h?.cut==="Boots"?St&&e===0?966:955:Z?962:957:974)+Ye(m,"offY"),944,990));if(_){let at=[1,.89,.615,.875,1][e],mt=(Z?240:213)*(tt?Lt(l,.87,1.08):l)*at*fr(m),rt=tt&&!t[2],Mt=(rt?Lt(723+Ye(m,"offY"),688,750):et)-j;rt&&D(y,631,f?951:wn);let $t=m?.fabricEnd?.[e]||(!tt&&t[2]?r_(_):1),bt=_.height*Lt($t,.7,1),Vt=Lt(Mt*_.width/bt,mt*.91,mt*(tt?1:1.07)),Zt=Math.round(z-j),Bt=document.createElement("canvas");Bt.width=lt,Bt.height=1;let le=Bt.getContext("2d");le.drawImage(_,0,Zt*bt/Mt,_.width,bt/Mt,b-Vt/2,0,Vt,1);let Kt=F=>F.sort((de,Dt)=>de-Dt)[F.length>>1],fe=[];for(let F of[4,8,12,16,20]){let de=S.getImageData(0,z-F,lt,1).data,Dt=Pt,Ht=Pt;for(;Dt>0&&de[4*(Dt-1)+3]>115;)Dt--;for(;Ht<lt-1&&de[4*(Ht+1)+3]>115;)Ht++;if(!u&&!V&&(e===1||e===3)){let ot=xe=>de[xe*4+1]>138&&Math.abs(de[xe*4]-de[xe*4+2])<31;for(;Dt<Pt-22&&!ot(Dt);)Dt++;for(;Ht>Pt+22&&!ot(Ht);)Ht--}Ht-Dt>mt*.42&&Ht-Dt<mt*1.38&&fe.push({x:(Dt+Ht)/2,w:Ht-Dt+1})}let Jt=oe(le,0),we=fe.length>=2&&Jt.w>Vt*.5,se=we?Lt((Kt(fe.map(F=>F.w))-7)/Jt.w,.9,1.19):1,ue=we?Kt(fe.map(F=>F.x))-b-(Jt.x-b)*se:0;if(we&&(e===1||e===3)){let F=e===1?-1:1,de=Kt(fe.map(Ht=>Ht.x+F*Ht.w/2)),Dt=F*(de-(b+ue+(Jt.x-b+F*Jt.w/2)*se));ue+=F*Lt(Dt-8,0,14)}ue=Lt(ue,-28,28);let Te=F=>(F=Lt(F,0,1),F*F*(3-2*F)),Ce=Ye(m,"offX");for(let F=0;F<Mt;F++){let de=F/Mt,Dt=1-Te((F-Zt)/Math.min(149,Mt*.38)),Ht=Vt*(1+(se-1)*Dt+(St?.085:Z?0:-.04)*Te((de-.28)/.66)),ot=b+Ce+ue*Dt;y.drawImage(_,0,F*bt/Mt,_.width,bt/Mt,ot-Ht/2,j+F,Ht,1)}if(tt&&!rt&&d&&v_(y,D,e),!tt){let F=[oe(y,et-24,0,Pt),oe(y,et-24,Pt,lt)];y.save(),y.globalCompositeOperation="destination-in",y.beginPath(),y.moveTo(0,0),y.lineTo(lt,0);let de=St&&h?.cut==="Boots"&&e===0;for(let Dt=lt;Dt>=0;Dt--){let Ht=F[+(Dt>Pt)],ot=Math.min(1,Math.abs(Dt-Ht.x)/Math.max(20,Ht.w/2)),xe=M?(de?11-10*ot*ot:2+6*ot*ot)+1.6*Math.cos(Dt*.17):3+1.9*Math.sin(Dt*.13);y.lineTo(Dt,et-xe)}y.closePath(),y.fill(),y.restore()}}else p?s_(y,z,D,f?953:wn,S,e):f&&D(y,753,950);if(f){let at=et-24,mt=h.cut==="Boots",rt=h.cut==="Loafer",Mt=fr(h)*l_(D,M,s),$t=E+Ye(h,"offY"),bt=[0,176,148,172,0][e]*Mt,Vt=f.height/f.width,Zt=(M?(mt?164:148)*Mt:bt)*Vt,Bt=mt?109:M?72:61,le=mt?[132,139,145,139,127][e]:[94,98,94,96,80][e],Kt=Math.round(t[3]?Lt(Zt,Bt*Mt,le*Mt):(mt?106:82)*Mt),fe=_&&!tt;if(v.save(),M){let Jt=f.width/2,we=t[3]?c_(f):[[0,Jt*.73],[Jt*1.27,Jt*.73]];for(let se=0;se<2;se++){let ue=se?1:-1,Te=oe(y,fe?at:873,se*Pt,(se+1)*Pt),F=(Te.w>10?Te.x:Pt+ue*56)+ue*Ye(h,"offX"),de=Math.min(((e===4?mt?64:57:mt?75:rt?61:65)+(t[3]?0:13))*Mt,Math.max(50,Math.abs(F-Pt)*2-1));h_(v,f,we[se],F,$t,de,Kt,ue,e===0,mt)}}else{let Jt=oe(y,fe?at:873),we=(Jt.w>15?Jt.x:b)+[0,-15,-24,-6,0][e]+Ye(h,"offX"),se=bt;e===2&&o_(f)&&(v.translate(we*2,0),v.scale(-1,1)),v.drawImage(f,we-se/2,$t-Kt,se,Kt)}if(v.restore(),fe&&t[3]&&(u_(y,et,e,bt,mt,St),d_(v,y,et,e,mt)),fe&&!mt&&(M||e===2)){v.save(),v.globalCompositeOperation="destination-over";let Jt=oe(v,$t-23);for(let[we,se]of M?[[0,Pt],[Pt,lt]]:[[0,lt]]){let ue=oe(y,et-27,we,se);if(ue.w<8||Jt.w<14)continue;let Te=ue.x+(e===2?Math.min(ue.w*.2,16):0),Ce=Math.min(21,ue.w*.35),F=v.createLinearGradient(Te-Ce,0,Te+Ce,0);F.addColorStop(0,"#bdbab7"),F.addColorStop(.52,"#e5e3e1"),F.addColorStop(1,"#b5b3b0"),v.fillStyle=F,v.fillRect(Te-Ce,et-26,Ce*2,Math.max(28,Math.min($t-16,et+23)-(et-26)))}v.restore()}fe||a_(y,v,$t-Kt,$t,e,mt),_&&!tt&&_l(v,y)}else _&&!tt&&(Ro(v,y,e,E,et),_l(v,y));(_||p||x)&&_l(y,S),v.drawImage(y.canvas,0,0),v.drawImage(S.canvas,0,0),!f&&(!_||tt)&&Ro(v,v,e,E)}return p&&d&&u.cardVersion>=7&&Yu(v,D,e),i.length&&b_(v,i,e,o,s),v.canvas}var xl=new WeakMap;function M_(n){if(xl.has(n))return xl.get(n);let e=Object.assign(document.createElement("canvas"),{width:64,height:128}).getContext("2d",{willReadFrequently:!0});e.drawImage(n,0,0,64,128);let i=[];for(let c=27;c<=99;c++)i.push(oe(e,c,0,64).w);let s=Math.max(...i),r=i.findIndex(c=>c>=s*.91),a=i.length-1-i.reverse().findIndex(c=>c>=s*.91),o=Lt((27+(r+a)/2)/128,.34,.64);return xl.set(n,o),o}function S_(n,t,e,i,s,r,a,o,c,l){if(!t?.width||!t.height)return;let u=Lt(.73*r*a,17,34),m=Lt(r+2,28,48);if(n.save(),n.translate(i,s),n.rotate(l),n.shadowColor="rgba(33,22,12,.28)",n.shadowBlur=1.5,n.shadowOffsetY=1,t.height>t.width*1.14){let h=u*.54,d=t.width*.38,p=t.height*.15,x=Math.round(m),_=Math.ceil(h+4),f=Object.assign(document.createElement("canvas"),{width:_,height:x}),v=f.getContext("2d");for(let M=0;M<x;M++){let b=2*(M+.5)/x-1,g=Math.sqrt(1-b*b),w=.5+Math.asin(b)/Math.PI;v.drawImage(t,(t.width-d)/2,t.height*.08+w*p,d,p/(x*Math.max(.3,g)),1+1.6*g,M,h,1)}let S=v.createLinearGradient(0,x,0,0);S.addColorStop(0,"#17130e55"),S.addColorStop(.38,"#ffffff16"),S.addColorStop(.65,"#ffffff00"),S.addColorStop(1,"#17130e55"),v.globalCompositeOperation="source-atop",v.fillStyle=S,v.fillRect(0,0,_,x),n.save(),n.rotate(Math.PI/2),n.drawImage(f,-_/2,-x/2),n.restore(),n.shadowColor="transparent";let y=c?0:[.91,1,.92,.6,0][o];if(y){let M=Lt(M_(t)*t.height,t.width/2,t.height-t.width/2),g=[.17,.08,-.05,-.2,0][o]*r-u*y/2;n.beginPath(),n.roundRect?n.roundRect(g,-u/2,u*y,u,u*.27):n.rect(g,-u/2,u*y,u),n.clip(),n.drawImage(t,0,M-t.width/2,t.width,t.width,g,-u/2,u*y,u)}}else{let h=e?.[c?3:[0,0,1,3,4][o]],d=h?.width>=h?.height*.82?h:t,p=Lt(m*d.height/d.width,u*.68,u*1.12);n.drawImage(d,-m/2,-p/2,m,p)}n.restore()}function b_(n,t,e,i,s){let r=oe(n,82),a=oe(n,55),o=r.w>30?r.x:Pt,c=Lt(Math.max(r.w,a.w),82,115),l=[0,.71,1,.71,0][e],u=[1,.71,0,-.71,-1][e],m=oe(n,175),h=m.w>30?m.x:o,d=504,p=553,x=i?-1:1;function _(b,g){if(e===2)return{x:Pt-(g===p?32:22)*s,w:33*s};let w=Math.sign(u)*b,E=Pt+b*u*137*s,C=Lt(34*s,28,40),L=[-6,-3,0,3,6].map(D=>{let B=n.getImageData(0,g+D,lt,1).data,V=w>0?lt-1:0;for(;(V-Pt)*w>0&&B[4*V+3]<120;)V-=w;let P=0;for(;P<56&&B[4*(V-w*P)+3]>=120;)P++;let z=P>=18&&P<50,O=z?Lt(P,22,46):C;return{x:Lt(V-w*(O-1)/2,E-36,E+36),w:O,separate:z}}),U=Math.atan((L[0].x-L[4].x)/12);return{...L.sort((D,B)=>D.x-B.x)[2],tilt:Lt(U,-.26,.26)}}function f(){let b=_(x,d),g=Math.round(b.x)-52,w=104,E=n.getImageData(g,d-6,w,70).data;function C(L,U=!1){let I,D=35;for(let B=0,V=0;B<=w;B++){let P=4*(w*(L-d+6)+B);if(B<w&&E[P+3]>130&&E[P]-E[P+2]>17&&E[P]-E[P+1]>7)continue;let z=B-V,O=g+V+(z-1)/2,H=Math.abs(O-b.x);z>=(U?16:20)&&z<=(U?56:46)&&H<D&&(I={x:O,w:z},D=H),V=B+1}return I}if(!C(d)&&!C(d+4))for(let L=d+6;L<=d+54;L+=2){let U=C(L,!0),I=C(L+4,!0);if(!U||!I||Math.abs(U.x-I.x)>9)continue;let D=_(x,L),B=Lt(I.w,26,40);return{...D,x:I.x,w:B,y:L+1}}for(let L=d;L<=d+42;L+=2){let U=C(L-6),I=C(L),D=C(L+6);if(!(!U||!I||!D||Math.abs(U.x-D.x)>9||Math.abs(U.w-D.w)>11))return{...b,...I,y:L,tilt:Math.atan((U.x-D.x)/12)}}return{...b,y:d}}let v=t.some(([b])=>b.cut==="Uhr")&&f(),S=t.some(([b])=>b.cut==="Handtasche")&&_(-x,p),y={Rucksack:0,Tasche:1,Handtasche:2,Halskette:3,Schal:3,Uhr:4,Brille:5,Cap:6,M\u00FCtze:6},M=t.slice().sort(([b],[g])=>y[b.cut]-y[g.cut]);for(let[b,g,w]of M){let I=function(D,B,V,P,z,O=!1,H=0,j=0){let tt=w?.[D]||g;if(!tt?.height||!tt.width)return;let St=P*C,Z=Math.min(P*tt.width/tt.height,z)*C;if(n.save(),n.translate(B+L,V+U),n.rotate(H),O&&(n.globalCompositeOperation="destination-over"),n.shadowColor="rgba(33,22,12,.20)",n.shadowBlur=3,n.shadowOffsetY=2,j&&!O){let et=Math.min(St*.16,j);n.save(),n.globalCompositeOperation="destination-over",n.drawImage(tt,0,0,tt.width,et*tt.height/St,-Z/2,0,Z,et),n.restore(),n.drawImage(tt,0,et*tt.height/St,tt.width,tt.height*(1-et/St),-Z/2,et,Z,St-et)}else n.drawImage(tt,-Z/2,0,Z,St);n.restore()},E=b.cut,C=Lt((Number(b.scale)||100)/100,.7,1.3),L=Ye(b,"offX")*(i?-1:1),U=Ye(b,"offY");if(E==="Cap"||E==="M\xFCtze")Zu(n,w?.[e]||g,e,E==="Cap",C,L,U);else if(E==="Brille"&&e<3)I(e,o-[0,.18,.235][e]*c,83,c*.295,c*[.92,.88,.68][e]);else if(E==="Uhr"&&!(i&&e===2))(!i||v.separate)&&S_(n,g,w,v.x+L,v.y+U,v.w,C,e,i,v.tilt??.12);else if(E==="Handtasche"||E==="Tasche"){let D=E==="Handtasche",B=!i&&e>0&&e<4,V=i?Math.abs(2-e):4-Math.abs(2-e),P=D?Lt(158*(g?.height||1)/(g?.width||1),94,208):350,z=D?S.x:h-x*u*112*s;I(V,z,D?p:195,P,D?185:178,B,D?0:.065*u*x,D?17:0)}else if(E==="Rucksack")I(4-e,h+l*74*s,195,275,216*s,e<3);else if(E==="Halskette"||E==="Schal"){let D=E==="Schal";I(e,h-l*(D?20:14),157,D?176:96,(D?165:103)*s)}}}function Ml(n,t){if(!t?.width||!t.height)return;let e=Math.min(82/t.width,116/t.height);n.drawImage(t,517-t.width*e/2,269-t.height*e,t.width*e,t.height*e)}function Ju(n,t){n.shots.some(h=>yl(h?.[2]))&&(n={...n,parts:n.parts.map((h,d)=>d===1?null:h),shots:n.shots.map(h=>h&&[h[0],h[1],null,h[3]])});let e=n.parts[0],i=f_(n.shots.find(Boolean)),s=e&&!n.shots.find(Boolean)?.[1]&&[28,50].includes(e.model??28)?Cs(e,n.images?.[1],n.images?.[2]):null,r=[],a=n.avatar.points,o=Lt(Math.abs(a[11][0]-a[12][0])/196,.85,1.18),c=Math.abs(a[23]?.[0]-a[24]?.[0]),l=c>50&&c<205?Lt(.35*o+.65*c/105,.83,1.3):o;function u(h){let d=h>4?8-h:h;for(;!n.shots[d]&&d>0;)d--;let p=(!!s||n.extras.length>0)&&h>4&&d>0;return{frame:r[p?h:d]??=y_(n.parts,n.shots[d],d,n.extras,o,t,s,p,i,l),a:d}}let m=n.images?[1,7,2,6,3,5,4]:[];return{camera:!0,warm(){return m.length&&u(m.shift()),m.length>0},render(h,d){let p=(Math.round(-d*4/Math.PI)%8+8)%8,{frame:x,a:_}=u(p);h.clearRect(0,0,lt,wn),h.save(),p>4&&(h.translate(lt,0),h.scale(-1,1)),h.drawImage(x,0,0),h.restore(),Ml(h,n.scent),h.canvas.dataset.angle=String((p>4?8-_:_)%8*45)}}}var $u=G,oi=Math.PI,bs=2*oi,{sin:ie,cos:Ee,abs:Hn,pow:Ku}=Math,Wi,Fe=(n,t=0,e=.74)=>n?.isMaterial?n:new gi({color:n,roughness:e,metalness:t,side:Qe}),Wn=14208960,xr=16184818,w_=1118743,vr=13028303;function Qu(n,t=0,e=0,i=0){return Wi.add(n),n.position.set(t,e,i),n}function Ts(n,t,...e){return Qu(new Ke(n,Fe(t)),...e)}function An(n,t,e,i,s,r,a){let o=Ts(new Ui(1,24,16),n,t,e,i);return o.scale.set(s,r,a),o}function nn(n,t,e,i,s,r,a,o=.12){return Ts(new Ms(s,r,a,3,o),n,t,e,i)}function Se(n,t,e,i=!1){return Ts(new Fi(new ei(e.map(s=>new $u(...s)),i),Math.max(14,e.length*3),t,7,i),n)}function yr(n,t,e,i){let s=Wi,r=Qu(new Ze,n,t,e);return Wi=r,i(),Wi=s,r}function Io(n,t,e,i,s,r){let a=Ts(new Ni(t,t,e,48),n,i,s,r);return a.rotation.x=oi/2,a}function As(n,t,e){let i=document.createElement("canvas");i.width=n,i.height=t,e(i.getContext("2d"));let s=new Xs(i);return s.colorSpace=Ue,s.anisotropy=4,s}function ce(n,t,e=0,i=1,s=null){let a=(t.length-1)*4,o=[],c=[],l=[],u=p=>Math.sign(p)*Ku(Hn(p),i),m=[0,1,2,3,4].map(p=>new ei(t.map((x,_)=>new $u(_,x[p]||0,0)),!1,"catmullrom",.36));for(let p=0;p<=a;p++){let[x,_,f,v,S]=m.map(y=>y.getPoint(p/a).y);for(let y=0;y<=56;y++){let M=bs*(y/56-.5),b=1+e*(.025*ie(M*12+x*.12)+.017*Ee(M*8-x*.24)+.022*Ee(x*1.25+M*3+ie(M*5)*1.5)),g=[v+u(ie(M))*_*b,x,S+u(Ee(M))*f*b];if(s&&s(g,M,x),o.push(...g),c.push(y/56,p/a),y<56&&p<a){let w=p*57+y;l.push(w,w+1,w+56+1,w+1,w+56+2,w+56+1)}}}let h=new $e;h.setAttribute("position",new me(o,3)),h.setAttribute("uv",new me(c,2)),h.setIndex(l),h.computeVertexNormals();let d=Ts(h,n);if(n===Wn){let p=[];for(let x=0;x<o.length;x+=3){let _=o[x],f=o[x+1],v=o[x+2],y=1-.1*Math.exp(-((f-48)**2)/20)-.21*Math.exp(-((f-154.2)**2)/6)-.29*Math.exp(-((f-118)**2)/35)-.35*Math.exp(-((f-57)**2)/58)-.12*Math.exp(-((f-26)**2)/9)-.2*Math.exp(-((f-157)**2)/17),M=.027*ie(_*1.3+v*.55+f*.76)+.032*ie(.42*f+v);p.push(y+M,y+M*.8,y+M*.61)}if(h.setAttribute("color",new me(p,3)),d.material.vertexColors=!0,t.length>=8){let x=t[0][0]<50,_=x?727:441,f=()=>(_=Math.imul(_,1664525)+1013904223>>>0)/4294967296;d.material.map=As(192,400,v=>{let S=v.createImageData(192,400);for(let y=0;y<400;y++)for(let M=0;M<192;M++){let b=(y*192+M)*4,g=(f()-.5)*(x?24:15),w=3*ie(M*.27+y*.055)+3*ie(.19*y+ie(.07*M)*2),E=244+g+w;S.data.set([E,E,E,255],b)}v.putImageData(S,0,0)})}}if(e>0){let p=[];for(let x=0;x<o.length;x+=3){let _=o[x],f=o[x+1],v=o[x+2],S=1-.17*Math.exp(-((f-91)**2)/20)-.19*Math.exp(-((f-12)**2)/12)-.085*Math.exp(-((f-146)**2)/26),y=e*(.035*ie(1.33*f+_*.68+v*.8)+.029*Ee(.8*_-v*.38+f*.23));p.push(S+y,S+y,S+y)}h.setAttribute("color",new me(p,3)),d.material.vertexColors=!0}return d}function T_(n,t){let i=ce(n,[[158,.4,.6,0,6],[159,3.8,4,0,4.2],[161,6,6.6,0,2.1],[165,7.65,8.6,0,.4],[170,8.15,9.55,0,-.8],[175,8.25,9.5,0,-1],[180,7.1,8.1,0,-1],[183,4.8,6,0,-1],[184,.2,.3]],0,.9,(s,r,a)=>{s[2]+=Math.exp(-r*r*28)*Math.exp(-((a-167)**2)/10)*1.6});Ll(i,(s,r,a,o)=>[o,(r-158)/26]);for(let s of[-1,1])An(Wn,s*8.05,167.6,-.52,.83,2.13,1.24);t&&yr(0,1.04,0,()=>{let s=Fe(1117969,.12,.25);for(let r of[-1,1]){let a=[[.85,171.9,9.87],[3.6,172.45,9.65],[8.25,172,8.33],[8.05,170.8,8.45],[7.25,167.81,8.94],[4.4,167.37,9.74],[2.25,167.75,10],[1.26,169.5,10.15]].map(([o,c,l])=>[o*r,c,l]);Se(s,.29,a,!0),Se(s,.46,a.slice(0,3)),Se(s,.37,[[8.1*r,171.7,8.4],[8.64*r,171.5,6],[8.75*r,170,-.6],[8.51*r,168,-3.3]]),An(vr,r*7.82,171.82,8.8,.17,.17,.1)}Se(s,.35,[[-1.28,171,10],[0,171.51,10.4],[1.28,171,10]])})}function Tl(n,t,e,i,s=!1){let r=[0,1,2,-10].includes(t),a=i&&n===1;if(!s){ce(Wn,[[83,2.2,2.9,n*27.1,1.1],[86,2.39,3.1,n*27.1,1],[91,2.8,3.4,n*27,0],[98,3.84,4.47,n*26.38,-.69],[103,4.16,4.74,n*26.26,-1.02],[108,3.98,4.51,n*25.78,-1.43],[112,3.7,4.3,n*25,-2],[127,5.08,5.52,n*23,-1],[138,5.48,6,n*20,0],[144,3,4,n*18,0],[146,.3,.3,n*17]]),ce(Wn,[[78,2.14,2.88,n*27.46,1.3],[80,2.78,3.55,n*27.54,1.3],[83,2.49,3.35,n*27.32,1],[86,2.19,2.67,n*27.11,1.04]],0,.85);for(let o=0;o<4;o++){let c=[73.2,72.55,73.1,74.9][o],l=3.68-o*1.52,u=26.23+o*.96;ce(Wn,[[c,.14,.12,n*(u-1.21),l+.39],[c+.6,.63,.64,n*(u-.85),l+.31],[c+2,.77,.71,n*(u-.19),l+.12],[77.6,.84,.83,n*u,l],[80,.82,.87,n*u,l-.16]])}ce(Wn,[[78.7,.26,.27,n*24.6,4.93],[79.6,.94,.96,n*24.7,4.85],[81.9,1.19,1.26,n*25.55,4.23],[83.85,1.4,1.56,n*26.53,3.25]])}if(t!==-9){let o=a?92:87,c=r?[[o,3.98,4.66,n*27],[o+4,4.16,4.73,n*27],[o+5,5.5,5.88,n*26.9],[102,5.86,6.21,n*26,-1],[109,5.35,6.4,n*25.64,-2],[114,5.71,6.88,n*25,-2]]:[[122.5,6.37,7.36,n*23.88,-1],[122.95,6.43,7.41,n*23.88,-1],[123.25,6.35,7.33,n*23.82,-1],[126.8,6.25,7.51,n*23.32,-1]];ce(e,[...c,[133,6.16,7.46,n*22.48,-.4],[141,6.69,7.85,n*19.62],[145,5.37,6.1,n*17.68],[147,3,3.88,n*18],[148,.2,.2,n*17]],.49,.94,(l,u,m)=>{r||(l[1]+=1.46*n*ie(u)*te((133-m)/10,0,1),l[2]+=(.23*ie(u*7+m*.34)+.18*ie(u*9-m*.075))*Ee(u))}),t===3&&ce(xr,[[121,7.28,8.2,n*24.6,-1],[121.36,7.28,8.2,n*24.6,-1]]),r&&ce(e,[[o-.15,4,4.9,n*27],[o+3.46,4.32,5,n*27]])}a&&(yr(27,89,0,()=>{let o=Fe(vr,.53,.27);for(let c=0;c<20;c++){let l=bs*c/20;nn(c%2?o:Fe(10264997,.42,.3),2.92*ie(l),0,3.71*Ee(l),1.14,1.85,.49,.13).rotation.y=l}Io(o,1.95,.71,0,0,3.98),Io(856342,1.56,.12,0,0,4.45);for(let c=0;c<12;c++)An(xr,1.32*ie(c*oi/6),1.32*Ee(c*oi/6),4.56,.09,.09,.05);Se(vr,.073,[[-.82,.48,4.6],[0,0,4.6],[.94,.83,4.6]])}).rotation.y=.68)}function Al(n,t,e,i=!1){let s=n===-9,r=n===50,a=n===3||n===-10,o=n===1||n===2;i||ce(Wn,[[140,9,7],[150,6.8,6.4],[159,5.57,5.65,0,-.8],[166,6.6,6.55,0,-1]]);let c=s?0:o?3:2,l=[[94,16+c,10.8+c],[100,15.1+c,10.5+c],[109,14.4+c,9.5+c],[121,15.75+c,10.4+c],[136,19.5+c,11.44+c],[142,20+c,10.2+c],[146,18.3+c,8.81+c],[149,11.65,7.63],[152,6.5,6.48]];if(s||(l[0]=[a?89:91,20.12,13.7],l[1]=[98,20.06,13.55],l[2]=[110,18.76,12.58],l[3]=[122,19.24,12.7],(n===28||r)&&l.splice(1,0,[91.6,20.23,13.83],[92.2,20.06,13.58])),ce(s?Wn:t,l,s?0:.52,.86,(u,m,h)=>{if(!s){let d=te((124-h)/27,0,1);if(u[1]+=.31*d*ie(4*m+.63),u[2]+=.35*d*ie(8*m+ie(h*.17))*Ee(m),n===28||r){let p=te((Hn(u[0])-5)/13,0,1);u[2]+=p*(.44*ie(12*m+h*.19)+.3*Ee(18*m-h*.1))*Ee(m),u[1]+=.31*d*ie(7*m+.7)}}u[1]-=Math.max(0,(h-143)/9)*Math.max(0,Ee(m))*2.7}),n===28){let u=Fe(t.color?.getHex()??15460579);if(t.map){let m=t.map.image.getContext("2d"),[h,d,p]=m.getImageData(1,1,1,1).data;u.color.setRGB(h/255,d/255,p/255,Ue)}u.color.multiplyScalar(.9),ce(u,[[149.65,10.6,7.27],[150.4,9.3,7.23],[151.6,7.4,6.62],[152.1,6.74,6.4]],.08,1,(m,h)=>{m[1]-=2.7*Math.max(0,Ee(h)),m[2]+=1.75*Ee(h)}),i&&An(u,0,151,0,7,.82,6.48)}if(!s){if(!a&&!r&&n!==-1&&n!==28&&ce(t,[[146,11.3,9],[150,8.65,8.4],[155,8,7.72]],.27),n===2&&An(t,0,145,-9,15,10,7.6),o&&(Se(7369850,.22,[[0,154,7.94],[0,149,9.2],[0,145,12.3],[0,138,14.78],[0,132,15.05]]),o&&Se(w_,.37,[[0,132,15],[0,119,13.55],[0,102,13.84],[0,92,14]]),nn(vr,0,151,9.14,.93,2.63,.37)),r){let u=t.color?.clone()||new Wt(15000026);if(t.map){let[h,d,p]=t.map.image.getContext("2d").getImageData(1,1,1,1).data;u.setRGB(h/255,d/255,p/255,Ue)}let m=u.clone().multiplyScalar(.69);ce(m,[[148,9.43,8.29],[151,8.7,7.63],[153.5,7.19,7.22]],.1),Se(m,.19,[[0,148,9.5],[0,143,12.43],[0,138,13.8],[0,133,13.93]]);for(let h of[-1,1]){let d=new $e;d.setAttribute("position",new me([h*1.1,148,10,h*6.86,153,6.1,h*10.51,149,6.8,h*8,141.65,13.05],3)),d.setIndex(h>0?[0,3,1,1,3,2]:[0,1,3,1,2,3]),d.computeVertexNormals(),Ts(d,u.clone().multiplyScalar(.89))}for(let h of[136,141])Io(m,.46,.32,0,h,h===136?14:13.33)}if(a){let u=n===3?15657441:14276817;for(let m of[-1,1]){let h=nn(t,m*5.4,145.5,10.3,7.4,12.36,1.2,.38);h.rotation.order="ZXY",h.rotation.z=m*.48,h.rotation.x=-.45,n===3&&Se(u,.185,[[m*4,131,13.9],[m*9,131,13.27],[m*14.2,131,10.9]])}n===3&&Se(u,.16,[[-18,133,-8.7],[-13,133,-12],[0,133,-14.45],[13,133,-12],[18,133,-8.7]]);for(let m=97;m<141;m+=7)Io(n===3?3948615:xr,.59,.56,0,m,m>128?14.1:13.6)}}if(e){let u=s?11.93:o?14.96:13.93,m=[[-7,151,-1],[-8,149,8.8],[-7.6,143,u-1.71],[-5.45,136,u-.22],[0,129,u+.25],[5.45,136,u-.22],[7.6,143,u-1.71],[8,149,8.8],[7,151,-1],[0,152,-7.9]];Se(Fe(vr,.32,.28),.25,m,!0)}}function El(n,t,e=!1){let i=n===-9,s=n===-13,r=n===-2||n===-12||s,a=n===4||n===-11;if(i){let o=Fe(xr);o.map=As(2048,128,c=>{c.fillStyle="#fff",c.fillRect(0,0,2048,128),c.fillStyle="#151515",c.font="60px Arial",c.textAlign="center";for(let l=0;l<5;l++)c.fillText("",2048*(l+.5)/5,87)}),ce(o,[[96,16.98,11.5],[100,16.55,11.16]])}if(ce(t,[[i?83:79,17.92,10.97],[89,18.49,12.12],[i?96:99,17.24,11.72]],.25,.78),s&&ce(t,[[57,25,15],[63,24,14.4],[74,21,13.2],[88,19.5,12.85],[99,17.45,11.94]],.4,.9,(o,c,l)=>{o[2]+=.35*Ee(c*10)*te((89-l)/25,0,1)}),!i&&!r&&!t.map)for(let o of[-1,1]){let c=nn(t,o*8,84,-11.89,10,11,1,.85);c.rotation.y=-o*.24,Se(6446682,.095,[[o*3.5,88,-12.86],[o*8.46,88,-12.62],[o*12.33,88,-11.65]])}for(let o of[-1,1])if(i||r){if(e||ce(Wn,[[7,3.4,3.8,o*12.7],[17,3.3,3.8,o*12.7],[24.8,4.19,4.94,o*12.51],[33,5.18,6.54,o*11.24,-1],[38.5,5.44,6.56,o*11.17,-.65],[44,5.21,5.76,o*10.86,.42],[46,5.17,5.99,o*10.69,.86],[49,5.46,6.3,o*10.48,1],[52.4,5.88,6.61,o*10.34,.9],[61,7.2,8.27,o*9.67],[77,8.25,9.49,o*9],[86,8.54,10,o*9]]),s)continue;ce(t,i?[[76,8.89,10.35,o*9.12],[80,9.36,11.52,o*8.98],[90,8.8,11,o*8]]:[[57,9.63,10.64,o*11.41,.4],[57.87,9.69,10.72,o*11.35,.32],[60.2,9.43,10.53,o*11.23,.22],[64.5,9.68,11.18,o*10.83,.03],[72,9.76,11.44,o*10.08,.44],[79,9.67,11.8,o*9.09,.15],[87,9.54,11.34,o*8.8,-.25]],i?.12:.67,.86,(c,l,u)=>{i||(c[1]+=te((68-u)/9,0,1)*(.73*o*ie(l)+.21*Ee(4*l)),c[2]+=.37*Ee(7*l+.05*u)*Ee(l))})}else{let c=[[9.9,a?9.72:8.51,10.6,o*12.81,1.4],[12,a?10.16:8.87,11,o*12.64],[16,9.7,10.47,o*12.54],[22,10.1,10.82,o*12.52],[38,9.55,10.16,o*11.75],[49,9.82,10.67,o*11.23],[65,10.05,11.03,o*10.82],[78,10.37,11.78,o*9.62],[89,9.4,12.28,o*8.86]];if(n===-14)for(let l of c){let u=te(.4+(l[0]-10)*.009,.4,1);l[1]*=u,l[2]*=u}else if(!a)for(let l of c.slice(2,7))l[1]*=.9;ce(t,c,a?.82:.53,.86,(l,u,m)=>{m<23&&(l[1]+=.75*ie(4*u+m*.25))}),Se(t.map?5789526:a?4934480:10789794,.12,c.map(([l,u,m,h])=>[h+o*u,l,0]))}}function Cl(n,t,e,i,s=!1){let r=t===-9,a=t===10,o=t===9,c=e??(a?10709304:o?9012609:t===15?12697012:15329508);yr(n*12.71,0,0,()=>{if(!s){let f=Fe(xr);f.map=As(256,96,v=>{for(let y=0;y<256;y++){let M=235+9*Ee(y*bs/4)+3*ie(y*bs/13);v.fillStyle="rgb("+M+","+M+","+M+")",v.fillRect(y,0,1,96)}v.fillStyle="#26242814",v.fillRect(0,0,256,2),v.fillRect(0,12,256,1);let S=v.createLinearGradient(0,46,0,93);S.addColorStop(0,"#0000"),S.addColorStop(1,"#0005"),v.fillStyle=S,v.fillRect(0,46,256,50)}),ce(f,[[6,4.14,4.77],[12,4.25,4.92],[14.5,4.4,5.03],[16.6,4.19,4.92],[18,4.39,5.29],[22.8,4.77,5.67],[23.36,4.85,5.76],[25,4.95,5.91]],.16)}if(r){ce(15000028,[[.6,3.8,9.8,0,5.7],[1.35,4.62,11.38,0,5.7],[3.77,4.8,11.76,0,6],[5.41,4.42,10.35,0,5],[7.03,4.11,7.38,0,2.4],[9.81,4.08,5.02,0,.4]],.12,.8);return}let l=new Wt(c),u=a?5388573:10196361,m=a?6636841:i?.lace||16184816,h=l.clone().multiplyScalar(.69),d=l.clone().multiplyScalar(1.19),p=a?8937793:15328730,x=(f,v,S)=>{let y=(Ee(v)+1)*.5;f[0]*=.82+.19*y,f[0]-=n*Math.max(0,y-.4)*.68,f[1]+=.76*Ku(y,10)};if(t===51){let f=Fe(l,.07,.38),v=Fe(h,.04,.46),S=2169884;nn(S,0,.96,-1.68,9.57,1.76,9.25,.84),ce(S,[[.3,5.78,12.24,0,6],[1.08,6.35,12.62,0,6],[1.9,6.31,12.55,0,6]],0,.73,x),ce(v,[[1.89,6.37,12.6,0,6],[2.46,6.36,12.64,0,6]],0,.71,x),ce(f,[[2.41,6,12.28,0,6],[4.51,5.99,12,0,6],[5.29,5.64,11.44,0,5.85],[6.68,5.76,9.4,0,3.98],[8,5.38,7.21,0,1.81],[9.36,4.89,5.73,0,.42]],0,.76,x),Se(v,.21,[[-4.7,6.93,8],[-4.07,6.16,14],[-2.85,6.04,16.75],[0,6.22,17.22],[2.85,6.04,16.75],[4.07,6.16,14],[4.7,6.93,8]]);for(let y=0;y<8;y++)Se(v,.21,[[-5,6.08,7+y*.36],[-3,8.19-y*.1,7+y*.36],[0,8.74-y*.093,7+y*.36],[3,8.19-y*.1,7+y*.36],[5,6.08,7+y*.36]]);s&&An(4599323,0,8.33,0,4.47,.72,5.21);return}ce(u,[[.14,5.92,12.26,0,6],[.51,6.37,12.57,0,6],[1.25,6.46,12.72,0,6]],0,.72,x),ce(p,[[1.18,6.47,12.74,0,6],[1.62,6.51,12.79,0,6],[3.22,6.47,12.73,0,6],[3.65,6.21,12.4,0,6]],0,.72,x),ce(l,[[3.41,6.06,12.28,0,6],[4.86,6.06,12.12,0,6],[5.8,5.95,11.86,0,6],[7,5.67,10.41,0,5.12],[8.6,5.72,8.9,0,3.54],[11.28,5.67,6.79,0,1.37],[12.72,5.24,5.96,0,.7]],0,.74,x),ce(d,[[3.51,6.23,12.5,0,6],[4.83,6.15,12.38,0,6],[5.67,6.02,12.12,0,6]],0,.72,x),ce(h,[[5.57,6.04,12.19,0,6],[5.78,6.03,12.11,0,6]],0,.72,x),ce(a?4796970:d,[[11.77,5.41,6.14,0,.83],[12.41,5.42,6.24,0,.83],[a?16.8:13.12,5.08,5.79,0,.5]],0,.81,x),s&&An(h,0,11.67,-.4,4.59,1.05,5.04);let _=nn(i?.tongue||h,0,10.1,10.42,6.28,1.35,9.64,.52);_.rotation.x=.635;for(let f of[-1,1])Se(d,.58,[[f*3.1,7.36,14],[f*3.15,9.42,11.44],[f*3.16,12.73,6.7]]),Se(h,.11,[[f*5.49,5.8,10],[f*5.14,7.72,8],[f*4.83,9.9,4],[f*4.61,10.9,.18]]);for(let f=0;f<5;f++){let v=8.09+f*1.03,S=14.05-f*1.53;for(let y of[-1,1])An(h,y*3,v,S,.51,.37,.45),Se(m,.245,[[y*3,v,S],[y*1.32,v+.48,S-.1],[0,v+.61,S-.36],[-y*2.99,v+(y>0?.97:.11),S-(y>0?1.31:.12)]])}}).rotation.y=n*.28}function Lo(n){n.traverse(t=>{if(t.isMesh){t.geometry.dispose();for(let e of[t.material].flat())e.map?.dispose(),e.dispose()}}),n.clear()}function Rl(){let n=new Di;n.add(new Oi(16775927,15986411,1.28));for(let[t,e,i,s]of[[-60,105,117,2.26],[45,39,-88,2.23],[100,39,93,.66]]){let r=new ni(16777215,s);r.position.set(t,e,i),n.add(r)}return n}var Tn,gr,pr=0,ai=0,Ss=1,bl=.5,te=(n,t,e)=>Math.max(t,Math.min(e,n)),_r=new Bn(-55,55,100,-100,.1,800);function Il(){if(Tn)return;let n=new xs({alpha:!0,antialias:!0,powerPreference:"low-power"});n.setPixelRatio(1),n.setSize(580,1060,!1),n.setClearColor(0,0),n.domElement.addEventListener("webglcontextlost",t=>{t.preventDefault(),gr=null,Tn=null}),Tn=n,_r.position.set(0,96,365),_r.lookAt(0,93,0),_r.updateProjectionMatrix()}function Pl(n,t=!1){return t?new ds({map:n,side:Qe}):new gi({map:n,roughness:.92,side:Qe})}function Ll(n,t){let{position:e,uv:i}=n.geometry.attributes;for(let s=0;s<e.count;s++)i.setXY(s,...t(e.getX(s),e.getY(s),e.getZ(s),i.getX(s)));i.needsUpdate=!0}function A_(n,t){let e=document.createElement("canvas");e.width=580,e.height=1060;let i=e.getContext("2d");i.drawImage(n,0,0,580,1060);let s=i.getImageData(0,0,580,1060).data,r=(f,v)=>(Math.round(te(f,0,579))+580*Math.round(te(v,0,1059)))*4,a=(f,v,S)=>(t[f][S]+t[v][S])/2,o=a(2,5,0),c=a(2,5,1),l=a(9,10,1),u=te((l-c)/6.7,4.2,6.6),m=te(Hn(t[7][0]-t[8][0])/14,u*.85,u*1.14),h=Math.max(0,Math.floor(c-u*19));for(;h<c-20&&s[r(o,h)+3]<135;)h++;let d=(f,v,S)=>{let y=[0,0,0],M=0;for(let b=-S;b<=S;b++)for(let g=-S;g<=S;g++){let w=r(f+g,v+b);if(!(s[w+3]<170)){M++;for(let E=0;E<3;E++)y[E]+=s[w+E]}}return M?y.map(b=>Math.round(b/M)):[164,127,105]},p=d(o-3.1*m,c+u*2.9,4),x=d(o,h+u*1.6,4);Wn=new Wt(...p.map((f,v)=>Math.min(1,(f+[16,11,6][v])/241))).convertSRGBToLinear();let _=As(512,320,f=>{let v=f.createImageData(512,320),S=v.data;for(let y=0;y<320;y++){let M=184-y/319*26,b=M>170?c-(M-170)*(c-h-4)/14:c+(170-M)*u;for(let g=0;g<512;g++){let w=bs*(g/511-.5),E=Hn(w),C=r(o+ie(w)*m*7.85*(1-.18*te((M-176)/7,0,1)-.2*te((165-M)/6,0,1)),b),L=te((M-158)/7,0,1),U=te((1.52-E)*2.45,0,1)*te((s[C+3]-160)/90,0,1)*te((L+.65-E)*3,0,1)*te((M-158)*.95,0,1)*te((184-M)*1.24,0,1),I=te((M-(177-10*te((E-1)/1.2,0,1)-3*te(E-2,0,1)+.46*ie(8*w)+.24*ie(19*w)))*1.3,0,1),D=.92+.05*ie(25*w+.6*M+Ee(w*3))+.05*ie(84*w+M*.42)+.07*ie(46*w-M*.65);for(let B=0;B<3;B++){let V=x[B]*I*D+(p[B]+[5,3,2][B])*(1-I);S[4*(y*512+g)+B]=(U*s[C+B]+(1-U)*V)*(.925+.12*Ee(w*.8))}S[4*(y*512+g)+3]=255}}f.putImageData(v,0,0)});return{face:Pl(_,!0),shoulders:te(Hn(t[11][0]-t[12][0])/192,.85,1.18),hips:te(Hn(t[23][0]-t[24][0])/105,.91,1.16)}}var Sl=new WeakMap;function ju(n,t){if(Sl.has(n))return Sl.get(n);let e=document.createElement("canvas");e.width=512,e.height=640;let i=e.getContext("2d"),[s,r,a,o,c]=t==="Shorts"?[41,67,548,490,179]:["Weit","Baggy"].includes(t)?[97,18,437,600,145]:[161,32,305,562,228];i.drawImage(n,s,r,a,o,0,0,512,640);let l=i.getImageData(0,0,512,640).data,u=new Float32Array(512*640);for(let m=0;m<u.length;m++){let h=m*4;u[m]=te(((l[h]+l[h+1]+l[h+2])/3-c)/c,-.3,.22)*l[h+3]/255}return Sl.set(n,u),u}function E_(n,t,e,i){let{face:s,back:r}=Cs(n,t,e),a=i?ju(i,n.cut):null,o=As(1024,640,l=>{for(let[u,m]of[s,r].entries()){let h=u*512;l.drawImage(m.canvas,h,0);let d=l.getImageData(h,0,512,640),p=d.data;for(let x=0;x<640;x++)for(let _=0;_<512;_++){let f=x*512+_,v=f*4,S=(a?.[f]||0)*te((x-71)/48,0,1)*te((604-x)/26,0,1),y=x>621&&x<625?-.052:x===626?.032:0,M=(ie(1.47*_+x*2.7)+ie(2.21*x+_*.45))*.91;for(let b=0;b<3;b++)p[v+b]+=Math.max(52,p[v+b])*(S*.9+y)+M}l.putImageData(d,h,0)}});o.wrapS=Li;let c=Pl(o);return c.userData.sleeves=s.sleeves.map(([l,u,m])=>new Wt().setRGB(l/255,u/255,m/255,Ue)),c}function Po(n,t,e,i,s){if(i===0&&(t||e)&&[28,50].includes(n?.model??28))return E_(n,t,e,s);let r=/^#[0-9a-f]{6}$/i.test(n?.color)?n.color:i===1?"#444650":"#eeece7";if(!t&&!e)return Fe(r);let a=s?ju(s,n.cut):null,o=As(1024,640,c=>{c.fillStyle=r,c.fillRect(0,0,1024,640);for(let[l,u]of[t,e].entries()){if(!u)continue;c.save(),c.translate(l*512,0),c.beginPath(),c.rect(0,0,512,640),c.clip();let m=1+((n?.scale||100)-100)/180;c.translate(256+(n?.offX||0)*1.8,320+(n?.offY||0)*1.6),c.scale(m,m),c.translate(-256,-320);let h=i===0;c.drawImage(u,0,0,u.width,u.height,h?-160:-33,h?-32:-21,h?828:580,h?698:679),c.restore();let d=c.getImageData(l*512,0,512,640),p=d.data,x=[1,3,5].map(f=>parseInt(r.slice(f,f+2),16)),_=(x[0]+x[1]+x[2])/3;for(let f=0;f<640;f++)for(let v=0;v<512;v++){let S=(f*512+v)*4,y=(p[S]+p[S+1]+p[S+2])/3,M=Math.max(Hn(p[S]-p[S+2]-x[0]+x[2]),Hn(p[S]-p[S+1]-x[0]+x[1])),b=i===1&&_<145&&p[S]-p[S+2]>37&&Hn(x[0]-x[2])<20,g=te(Math.max(Hn(y-_)/Math.max(28,_*.42),M/36)-.75,0,1),w=b?0:te((f-(h&&n.cut==="T-Shirt"?58:10))/40,0,1)*te(Math.min(v,511-v)/64,0,1)*((a?.16:.35)+g*(a?.84:.65)),E=(a?.[S/4]||0)*(1-g*.8),C=(ie(1.47*v+f*2.7)+ie(2.21*f+v*.45))*.73;for(let L=0;L<3;L++){let U=x[L]+w*(p[S+L]-x[L]),I=Math.max(42,U)*E*(_<80?.72:.87);p[S+L]=U+I+C}}c.putImageData(d,l*512,0)}});return o.wrapS=Li,Pl(o)}function ws(n,t,e,i,s){n.material.map&&Ll(n,(r,a,o,c)=>{let l=c<.25||c>.75;return[(c<.25?-.25:l?.75:.25)+(l?-1:1)*.245*te(r/s,-1,1),te((a-i)/(e-i),.001,.999)]})}function C_({avatar:n,parts:t,images:e,weave:i=[]},s){let r=Wi=new Ze;s.add(r);let a=A_(e[0],n.points),[o,c,l]=t,u=t.slice(3).filter(Boolean),m=S=>u.some(y=>y.cut===S),h=o?.model??28,d=c?.model??-12,p=l?.model??-9,x=Po(o,e[1],e[2],0,i[0]),_=Po(c,e[3],e[4],1,i[1]);yr(0,-2.8,0,()=>T_(a.face,m("Brille")));let f=r.children.length;Al(h,x,!1);for(let S of[-1,1])Tl(S,h,x.userData.sleeves?.[+(S>0)]||o?.color||"#eeece7",m("Uhr"));for(let S of r.children.slice(f)){if(S.material===x&&S.geometry.type==="BufferGeometry"){ws(S,0,152,91,20);let M=S.geometry.attributes.position;for(let b=0;b<M.count;b++){let g=te((149-M.getY(b))/40,0,1),w=1+((o?.scale||100)-100)*.003*g;M.setXYZ(b,M.getX(b)*w+(o?.offX||0)*.05*g,M.getY(b)-(o?.offY||0)*.09*g,M.getZ(b)*w)}S.geometry.computeVertexNormals()}S.material===x&&S.geometry.type!=="BufferGeometry"&&(S.material=Fe(o?.color||"#eeece7"));let y=S.material===x||S.material?.map?a.shoulders:Math.max(a.shoulders,a.hips*.98);S.scale.x*=y,S.position.x*=y}let v=r.children.length;El(d,_);for(let S of r.children.slice(v)){if(S.material===_&&S.geometry.type==="BufferGeometry"&&(ws(S,1,99,[-12,-13].includes(d)?57:10,22),p===51)){let M=S.geometry.attributes.position;for(let b=0;b<M.count;b++){let g=M.getY(b);M.setY(b,g-2.85*te((28-g)/17,0,1))}S.geometry.computeVertexNormals()}let y=a.hips*(1+((c?.scale||100)-100)*.002);S.scale.x*=y,S.position.x*=y,S.material===_&&(S.position.y-=(c?.offY||0)*.045,S.position.x+=(c?.offX||0)*.04)}for(let S of[-1,1]){Cl(S,p,l?.color,l?.tones);let y=r.children.at(-1);y.position.x=y.position.x*a.hips+S*(l?.offX||0)*.06,y.position.y-=(l?.offY||0)*.08,y.scale.setScalar(1+((l?.scale||100)-100)*.005),y.scale.x*=1.08}for(let S of u){let y=S.color||"#2f2c29";if((S.cut==="M\xFCtze"||S.cut==="Cap")&&(An(y,0,176.8,-.6,9.25,6.6,10.15),S.cut==="Cap"&&An(y,0,174,8,8.5,.72,6.4)),S.cut==="Handtasche"){let M=Fe(y,.03,.51),b=Fe(new Wt(y).multiplyScalar(.65),.05,.55),g=Fe(12754283,.68,.26),w=yr(-28.5,59,1.3,()=>{nn(M,0,0,0,10.4,16,24,2.4),nn(b,0,6.65,0,10.95,2.85,23.5,1.25),nn(M,-5.1,4,0,1.4,8.5,22,.7),nn(g,-5.92,.8,0,.7,2.4,3.8,.28);for(let E of[-1,1]){Se(M,.54,[[E*3.7,7,-7],[E*3.55,13,-5.8],[E*1.25,17.1,0],[E*3.55,13,5.8],[E*3.7,7,7]]);for(let C of[-1,1])nn(g,E*3.7,8,C*7,1.4,1.85,2,.4)}Se(b,.16,[[-4.8,5,-11.2],[-4.9,-6,-10.7],[-4.9,-7.2,0],[-4.9,-6,10.7],[-4.8,5,11.2]])});w.rotation.y=-.24,w.rotation.z=.055}if(S.cut==="Tasche"){nn(y,-28,61,1,12,17,21,2.4);for(let M of[-1,1])Se(y,.53,[[-28+M*3.5,68,-6],[-28+M*3,78,0],[-28+M*3.5,68,6]])}}return r}function R_(n,t,e){Il();let i=Rl(),s=Wi=new Ze;i.add(s);let r=n.parts[t],a=r.model??[28,5,8][t],o=n.images||[],c=t<2?Po(r,o[t*2+1],o[t*2+2],t,n.weave?.[t]):null;try{if(t===0){Al(a,c,!1,!0);for(let f of[-1,1])Tl(f,a,c.userData.sleeves?.[+(f>0)]||r.color,!1,!0)}else if(t===1)El(a,c,!0);else for(let f of[-1,1])Cl(f,a,r.color,r.tones,!0);for(let f of s.children)f.material===c&&(f.geometry.type!=="BufferGeometry"?f.material=Fe(r.color):t===0?ws(f,0,152,91,20):ws(f,1,99,[-12,-13].includes(a)?57:10,22));s.rotation.y=-e*oi/4,Tn.render(i,_r);let l=Dl(),u=l.getContext("2d",{willReadFrequently:!0});u.drawImage(Tn.domElement,0,0);let m=u.getImageData(0,0,580,1060).data,h=580,d=1060,p=0,x=0;for(let f=3;f<m.length;f+=4)if(m[f]>14){let v=(f>>2)%580,S=(f>>2)/580|0;h=Math.min(h,v),d=Math.min(d,S),p=Math.max(p,v),x=Math.max(x,S)}if(p<h||x<d)throw Error("empty garment");let _=document.createElement("canvas");return _.width=p-h+1,_.height=x-d+1,_.getContext("2d").drawImage(l,-h,-d),_}finally{Lo(s)}}function td(n){if(n.shots)return Ju(n,(i,s)=>R_(n,i,s));Il();let t=Rl(),e=C_(n,t);return{scene:t,person:e}}function wl(n,t,e,i=0){if(n.camera)return n.render(t,e);if(!Tn||Tn.getContext().isContextLost())throw Error("context");n.person.rotation.y=e,n.person.scale.y=1+i,Tn.render(n.scene,_r),t.clearRect(0,0,580,1060),t.drawImage(Tn.domElement,0,0),Ml(t,n.scent)}function Dl(){return Object.assign(document.createElement("canvas"),{width:580,height:1060})}function I_(n,t=0){let e=Dl(),i=td(n);try{return i.scent=n.scent,wl(i,e.getContext("2d"),t),e}finally{i.camera||Lo(i.person)}}function mr(){pr++,gr&&(gr.close(),gr=null)}function ed(){ai=0,Ss=1,bl=.5}function P_(n,t,e){mr();let i=!!n.closest(".w-finale"),s=td(t),r=Dl(),a=r.getContext("2d"),o=pr;s.scent=t.scent;let c=matchMedia("(prefers-reduced-motion: reduce)"),l,u=ai+(c.matches?0:i?-.83:n.closest(".guide")?-.21:0),m=0,h=0,d=0,p=!0,x=new IntersectionObserver(([g])=>{p=g.isIntersecting,p&&pr===o&&S()}),_=0;function f(){if(!(pr!==o||!n.isConnected)){if(document.hidden||!p||l||h){_=setTimeout(f,230);return}try{s.warm()&&(_=setTimeout(f,88))}catch{}}}function v(){clearTimeout(_),x.disconnect(),clearTimeout(m),cancelAnimationFrame(h),document.removeEventListener("visibilitychange",S),s.camera||Lo(s.person)}function S(){clearTimeout(m),h||(h=requestAnimationFrame(y))}function y(g){if(h=0,pr!==o)return;if(!n.isConnected||n.closest("dialog:not([open])")){mr();return}if(document.hidden||!p)return;let w=te(g-d,1,80);d=g,u+=(ai-u)*(c.matches||l?1:1-Math.exp(-w*(i?.0045:.019)));let E=Math.abs(ai-u)>.003;E||(u=ai);try{wl(s,a,u,c.matches?0:.0025*ie(g*.00195))}catch{mr(),e();return}E?S():!s.camera&&!c.matches&&!l&&(m=setTimeout(S,110))}gr={close:v},document.addEventListener("visibilitychange",S),x.observe(n);function M(){r.style.transformOrigin="50% "+bl*100+"%",r.style.transform="scale("+Ss+")"}function b(){ai=Math.round(ai*4/oi)*oi/4,S()}n.onpointerdown=g=>{if(!g.isPrimary||g.button!==0)return;let w=n.getBoundingClientRect();l={id:g.pointerId,x:g.clientX,y:g.clientY,a:u,cy:te((g.clientY-w.top)/w.height,.1,.9)},n.setPointerCapture(g.pointerId)},n.onpointermove=g=>{g.pointerId===l?.id&&(ai=l.a+bs*(g.clientX-l.x)/Math.min(n.clientWidth*1.05,580),S())},n.onpointerup=n.onpointercancel=n.onlostpointercapture=g=>{g.pointerId===l?.id&&(g.type==="pointerup"&&Math.hypot(g.clientX-l.x,g.clientY-l.y)<5&&(bl=l.cy,Ss=Ss===1?2:1,M()),l=null,b())},n.onkeydown=g=>{["ArrowLeft","ArrowRight","Home","Enter"," "].includes(g.key)&&(g.preventDefault(),g.key==="Home"?ed():g.key.startsWith("Arrow")?ai+=g.key==="ArrowLeft"?-oi/4:oi/4:Ss=Ss===1?2:1,b(),M())},M();try{wl(s,a,u)}catch(g){throw mr(),g}n.replaceChildren(r),s.warm&&t.images&&(_=setTimeout(f,235)),S()}function L_(n,t){let e=n.cat===0,i=new Wt(n.color||"#ddd8cc"),s=i.clone().multiplyScalar(.69),r=e?14:12,a=e?36:32;nn(s,.05,a*.5-.8,-1.3,r*2-1.1,a-.7,2.2,1.05),nn(i,-.17,a*.5-.27,-.53,r*2-.45,a-.36,1.36,.63);let o=ce(t,[[0,r-1.3,.32],[.55,r-.21,1.23],[1.2,r,1.54],[a*.33,r-.12,1.75],[a*.65,r+.04,1.61],[a-1.4,r-.07,1.65],[a-.28,r-.5,1.09],[a,r-1.53,.61]],.16,.27,(c,l,u)=>{c[2]+=.15*ie(c[0]*.89+u*.08)*Ee(l),e&&(c[1]-=1.6*te((u-a+3.5)/3.5,0,1)*Math.exp(-((c[0]/7)**2)))});if(Ll(o,(c,l)=>[e?.25+.245*c/20:.34+.245*c/25,te((e?.37:.56)+l/a*(e?.63:.44),.001,.999)]),e){let c=i.clone().multiplyScalar(.87);An(s,0,a-1.29,.94,7.53,1.84,1.02),Se(c,.56,[[-7.5,a-.23,1.42],[-5.7,a-1.86,1.93],[0,a-2.95,2.04],[5.7,a-1.86,1.93],[7.5,a-.23,1.42]]),[1,3].includes(n.model)&&Se(s,.16,[[0,a-3,2],[0,a-11,2],[0,.5,1.68]])}else Se(s,.1,[[-r+.2,a-2.25,1.71],[0,a-2.65,1.85],[r-.2,a-2.27,1.66]]),Se(s,.07,[[r-1.22,1,1.8],[r-1.33,a/2,1.94],[r-1.63,a-2,1.82]])}function D_(n,t,e,i=!1){if(!t||n.cat>2||n.plain||!n.usable)return;if(n.cat===0&&e&&[28,50].includes(n.model??28))return Zl(n,t,e,i);Il();let s=Rl(),r=Wi=new Ze;s.add(r);let a=n.cat===2?null:Po({...n,offX:0,offY:0,scale:100},t,null,n.cat,e),o=n.cat===0,c=n.model??28;try{if(i&&n.cat<2)L_(n,a);else if(o){Al(c,a,!1,!0);for(let f of[-1,1])Tl(f,c,n.color,!1,!0)}else if(n.cat===2){for(let f of[-1,1]){Cl(f,c,n.color,n.tones,!0);let v=r.children.at(-1);v.position.x=f*6.9,v.position.z=f*1.52,v.rotation.y=.035*f}r.rotation.order="YXZ",r.rotation.y=-.59,r.rotation.x=.33}else El(c,a,!0);for(let f of r.children)i||f.material!==a||(f.geometry.type!=="BufferGeometry"?f.material=Fe(n.color):o?ws(f,0,152,91,20):ws(f,1,99,[-12,-13].includes(c)?57:10,22));let l=new Fn().setFromObject(r),u=l.getCenter(new G),m=l.getSize(new G),h=Math.max(m.x,m.y*580/1060)*1.07,d=h*1060/580,p=new Bn(-h/2,h/2,d/2,-d/2,.1,800);p.position.set(u.x,u.y+12,360),p.lookAt(u),Tn.render(s,p);let x=document.createElement("canvas"),_=Math.min(1060,Math.ceil(m.y*1.09/d*1060));return x.width=380,x.height=Math.round(380*_/580),x.getContext("2d").drawImage(Tn.domElement,0,(1060-_)*.5,580,_,0,0,x.width,x.height),x.toDataURL("image/webp",.89)}finally{Lo(r)}}return dd(N_)})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
