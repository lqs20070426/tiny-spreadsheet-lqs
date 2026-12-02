import fs from'node:fs'
const D='#DIV/0!',V='#VALUE!',F='#REF!',N='#NAME?',A='#N/A',U='#NUM!'
const AC={SUM:199,AVERAGE:199,MIN:199,MAX:199,COUNT:199,CONCAT:199,IF:203,VLOOKUP:304,INDEX:203,MATCH:203,LEFT:102,RIGHT:102,LEN:101,DATE:303,YEAR:101,MONTH:101,DAY:101}
const e=c=>({e:c}),E=v=>v&&typeof v=='object'
const B=Date.UTC(1899,11,30)
function n(v){if(typeof v=='number')return v;if(typeof v=='boolean')return v?1:0;if(v==null)return 0;if(E(v))return v;let s=v.trim(),p=s.at(-1)=='%';if(p)s=s.slice(0,-1);return/^[+-]?(\d+\.?\d*|\.\d+)([eE][+-]?\d+)?$/.test(s)?+s*(p?.01:1):e(V)}
function t(v){return typeof v=='string'?v:v==null?'':typeof v=='boolean'?v?'TRUE':'FALSE':''+ +v.toPrecision(15)}
function b(v){if(typeof v=='boolean')return v;if(typeof v=='number')return v!==0;if(v==null)return false;return{true:1,false:0}[v.toLowerCase()]??e(V)}
function rk(v){return typeof v=='number'?0:typeof v=='string'?1:2}
function cp(a,b){if(a==null&&b==null)return 0;let z=(v,w)=>v==null?(typeof w=='number'?0:typeof w=='string'?'':false):v;a=z(a,b);b=z(b,a);let x=rk(a),y=rk(b);if(x!=y)return x<y?-1:1;if(x==1){a=a.toLowerCase();b=b.toLowerCase()}return a<b?-1:a>b?1:0}
function tz(s){let o=[];for(let m of s.match(/"(""|[^"])*"|\$?[a-z]+\$?\d+|\$?[a-z]+|\d+(\.\d+)?|<>|<=|>=|\S/gi)||[]){if(m[0]=='"')o.push([1,m.slice(1,-1).replace(/""/g,'"')]);else if(/\d/.test(m[0]))o.push([0,+m]);else{let w=m.replace(/\$/g,'');if(/^[a-z]\d+$/i.test(w))o.push([3,w[0].toUpperCase().charCodeAt(0)-64,+w.slice(1)]);else if(/^[a-z]+$/i.test(w))o.push([2,w.toUpperCase()]);else o.push([4,m])}}return o}
function ps(s){let z=tz(s),p=0;let k=()=>z[p];let nx=()=>z[p++];let T=o=>k()&&k()[1]==o;
function P(){let l=K();while(k()&&'<>='.includes(k()[1][0])){let o=nx()[1];l=[7,o,l,K()]}return l}
function K(){let l=G();while(T('&')){nx();l=[7,'&',l,G()]}return l}
function G(){let l=Q();while(T('+')||T('-')){let o=nx()[1];l=[7,o,l,Q()]}return l}
function Q(){let l=W();while(T('*')||T('/')){let o=nx()[1];l=[7,o,l,W()]}return l}
function W(){let l=U();while(T('^')){nx();l=[7,'^',l,U()]}return l}
function U(){if(k()&&k()[0]==4&&(k()[1]=='-'||k()[1]=='+')){let o=nx()[1],x=U();return o=='-'?[9,x]:x}return F()}
function F(){let l=Y();while(T('%')){nx();l=[8,l]}return l}
function Y(){let a=nx();if(a[0]<2)return[a[0],a[1]];if(a[0]==3){if(T(':')){nx();let q=nx();return[4,a[1],a[2],q[1],q[2]]}return[3,a[1],a[2]]}if(a[0]==2){let w=a[1];if(w=='TRUE'||w=='FALSE')return[2,w=='TRUE'];if(T('(')){nx();let g=[];for(;!T(')');){g.push(P());if(T(','))nx()}nx();return[10,w,g]}return[11]}if(a[0]==4&&a[1]=='('){let x=P();return nx(),x}return[11]}
return P()}
let C={},Y={},H={}
function key(c,r){return String.fromCharCode(64+c)+r}
function cv(c,r){let k=key(c,r),q=C[k];return q?q.a?ec(k,q):q.v:null}
function ec(k,q){if(Y[k])return e('#CIRC!');if(k in H)return H[k];let v=ev(q.a);H[k]=v;return v}
function rg(x){let[a,b,c,d]=[x[1],x[3],x[2],x[4]];return x[0]==3?[a,a,c,c]:[Math.min(a,b),Math.max(a,b),Math.min(c,d),Math.max(c,d)]}
function cl(z){let a=[];for(let r=z[2];r<=z[3];r++)for(let c=z[0];c<=z[1];c++)a.push([c,r]);return a}
function rc(x){if(x[0]<3||x[0]>4)return null;let a=[];for(let p of cl(rg(x)))a.push(cv(p[0],p[1]));return a}
function bn(o,l,r){l=n(l);if(E(l))return l;r=n(r);if(E(r))return r;if(o=='/'&&r==0)return e(D);if(o=='^'){if(l==0&&r==0)return e(U);if(l==0&&r<0)return e(D)}let y=o=='+'?l+r:o=='-'?l-r:o=='*'?l*r:o=='/'?l/r:l**r;if(y!=y)return e(U);return isFinite(y)?y:e(U)}
function ev(x){switch(x[0]){case 0:case 1:case 2:return x[1];case 3:return cv(x[1],x[2]);case 4:case 11:return e(x[0]==4?V:N);case 8:case 9:{let v=ev(x[1]);if(E(v))return v;v=n(v);if(E(v))return v;return x[0]==8?v/100:-v}case 7:{let l=ev(x[2]);if(E(l))return l;let r=ev(x[3]);if(E(r))return r;let o=x[1];if(o=='&')return t(l)+t(r);if('<>='.includes(o[0])){let c=cp(l,r);return[c==0,c!=0,c<0,c>0,c<=0,c>=0][['=','<>','<','>','<=','>='].indexOf(o)]}return bn(o,l,r)}case 10:return fn(x[1],x[2])}return e(N)}
function rf(x,o){if(x[0]==3){o.add(key(x[1],x[2]));return}if(x[0]==4){for(let p of cl(rg(x)))o.add(key(p[0],p[1]));return}for(let y of x)if(Array.isArray(y))rf(y,o)}
function cy(){let j={};for(let k in C)if(C[k].a){let s=new Set();rf(C[k].a,s);j[k]=[...s].filter(q=>C[q]?.a)}let c={};for(let k in j){let s=new Set(),w=[...j[k]];while(w.length){let q=w.pop();if(q==k){c[k]=1;break}if(s.has(q))continue;s.add(q);w.push(...(j[q]||[]))}}return c}
function g(x){let v=n(ev(x));return E(v)?v:Math.trunc(v)}
function lk(v,s,y){let w=typeof v,p=-1;for(let i=0;i<s.length;i++){let c=s[i];if(c==null||E(c)||typeof c!=w)continue;let d=cp(c,v);if(y==0){if(d==0)return i}else if(y==1?d<=0:d>=0)p=i;else break}return p}
function ag(f,a){let s=0,c=0,mn=1/0,mx=-1/0;let h=v=>{s+=v;mn=mn<v?mn:v;mx=mx>v?mx:v;c++};for(let x of a){let d=rc(x);if(d){for(let v of d){if(E(v))return v;if(typeof v=='number')h(v)}}else{let v=ev(x);if(E(v))return v;v=n(v);if(E(v))return v;h(v)}}if(!isFinite(s))return e(U);return f=='SUM'?s:f=='AVERAGE'?c?s/c:e(D):f=='MIN'?c?mn:0:c?mx:0}
function fn(f,a){let r=AC[f];if(!r)return e(N);if(a.length+1<=r/100||a.length>r%100)return e(V);
if(f=='SUM'||f=='AVERAGE'||f=='MIN'||f=='MAX')return ag(f,a)
if(f=='COUNT'){let c=0;for(let x of a){let d=rc(x);if(d){for(let v of d)if(v===+v)c++}else{let v=ev(x);if(v===+v||typeof v=='boolean')c++;else if(typeof v=='string'&&!E(n(v)))c++}}return c}
if(f=='IF'){let c=ev(a[0]);if(E(c))return c;c=b(c);if(E(c))return c;return c?ev(a[1]):a.length==3?ev(a[2]):false}
if(f=='VLOOKUP'){let v=ev(a[0]);if(E(v))return v;if(v==null)return e(A);if(a[1][0]<3||a[1][0]>4)return e(V);let o=g(a[2]);if(E(o))return o;let p=true;if(a.length==4){p=ev(a[3]);if(E(p))return p;p=b(p);if(E(p))return p}if(o<1)return e(V);let z=rg(a[1]);if(o>z[1]-z[0]+1)return e(F);let s=[];for(let r=z[2];r<=z[3];r++)s.push(cv(z[0],r));let i=lk(v,s,p?1:0);return i<0?e(A):cv(z[0]+o-1,z[2]+i)}
if(f=='INDEX'){let x=a[0];if(x[0]<3||x[0]>4)return e(V);let z=rg(x),w=z[1]-z[0]+1,h=z[3]-z[2]+1,rw,cl;if(a.length==2){let q=g(a[1]);if(E(q))return q;if(h==1&&w>1){cl=q;rw=1}else{rw=q;cl=1}}else{rw=g(a[1]);if(E(rw))return rw;cl=g(a[2]);if(E(cl))return cl}if(rw<1||cl<1)return e(V);if(rw>h||cl>w)return e(F);return cv(z[0]+cl-1,z[2]+rw-1)}
if(f=='MATCH'){let v=ev(a[0]);if(E(v))return v;if(v==null)return e(A);let x=a[1];if(x[0]<3||x[0]>4)return e(V);let y=1;if(a.length==3){y=g(a[2]);if(E(y))return y;y=y>0?1:y<0?-1:0}let z=rg(x),w=z[1]-z[0]+1,h=z[3]-z[2]+1;if(h>1&&w>1)return e(A);let s=[];for(let p of cl(z))s.push(cv(p[0],p[1]));let i=lk(v,s,y);return i<0?e(A):i+1}
if(f=='CONCAT'){let s='',h=v=>{if(E(v))return 1;s+=t(v)};for(let x of a){let d=rc(x);if(d){for(let v of d)if(h(v))return v}else{let v=ev(x);if(h(v))return v}}return s}
if(f=='LEFT'||f=='RIGHT'){let s=ev(a[0]);if(E(s))return s;s=t(s);let q=1;if(a.length==2){q=g(a[1]);if(E(q))return q}if(q<0)return e(V);return f=='LEFT'?s.slice(0,q):q==0?'':s.slice(-q)}
if(f=='LEN'){let s=ev(a[0]);if(E(s))return s;s=t(s);return s.length}
if(f=='DATE'){let u=a.map(g);for(let q of u)if(E(q))return q;let y=u[0],m=u[1],d=u[2];if(y<1900||y>9999)return e(U);let s=Math.floor((Date.UTC(y,m-1,d)-B)/864e5);return s>=61&&s<=2958465?s:e(U)}
if(f=='YEAR'||f=='MONTH'||f=='DAY'){let s=ev(a[0]);if(E(s))return s;s=n(s);if(E(s))return s;s=Math.floor(s);if(s<61||s>2958465)return e(U);let d=new Date(B+s*864e5);return f=='YEAR'?d.getUTCFullYear():f=='MONTH'?d.getUTCMonth()+1:d.getUTCDate()}
}
function fm(v){return v==null?'0':E(v)?v.e:typeof v=='string'?JSON.stringify(v):typeof v=='boolean'?v?'TRUE':'FALSE':''+v}
const{MAKEFUN_INPUT_DIR:I='/input',MAKEFUN_OUTPUT_DIR:O='/output'}=process.env
for(let d of fs.readdirSync(I).sort()){let s=fs.readFileSync(I+'/'+d+'/workbook.txt','utf8').split('\n');C={};for(let l of s){if(!l)continue;let[f,c]=l.split('\t');C[f]=c[0]=='='?{a:ps(c.slice(1))}:c[0]=="'"?{v:c.slice(1)}:c=='TRUE'?{v:true}:c=='FALSE'?{v:false}:/^-?\d+(\.\d+)?$/.test(c)?{v:+c}:{v:c}}Y=cy();H={};let o=[];for(let f in C)if(C[f].a)o.push(f+'\t'+fm(ec(f,C[f])));fs.mkdirSync(O+'/'+d,{recursive:true});fs.writeFileSync(O+'/'+d+'/values.txt',o.map(x=>x+'\n').join(''))}
