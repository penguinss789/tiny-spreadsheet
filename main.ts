import fs from'node:fs'
const{MAKEFUN_INPUT_DIR:I='/input',MAKEFUN_OUTPUT_DIR:O='/output'}=process.env,
[V0,D0,R0,N0,A0,U0,C0]='#VALUE! #DIV/0! #REF! #NAME? #N/A #NUM! #CIRC!'.split(' ').map(c=>({e:c})),
e=v=>v&&v.e,fi=x=>x*0==0?x:U0,
NT=/^\s*([+-]?(?:\d*\.?\d+|\d+\.)(?:e[+-]?\d+)?)\s*(%?)\s*$/i,
N=v=>typeof v=='number'?v:v==null?0:e(v)?v:typeof v=='boolean'?+v:(m=>m?+m[1]/(m[2]?100:1):V0)(NT.exec(v)),
S=v=>typeof v=='string'?v:v==null?'':e(v)?v:typeof v=='number'?''+v.toPrecision(15)*1:v?'TRUE':'FALSE',
B=v=>typeof v=='boolean'?v:e(v)?v:v==null?0:typeof v=='number'?!!v:({TRUE:1,FALSE:0})[v.toUpperCase()]??V0,
R=v=>({number:0,string:1})[typeof v]??2,
Q=(a,b)=>{a=a??Z[R(b)];b=b??Z[R(a)];const d=R(a)-R(b);if(d)return d<0?-1:1;if(R(a)==1)a=a.toLowerCase(),b=b.toLowerCase();return(a>b)-(a<b)},
EP=Date.UTC(1899,11,30),
C=(a,l,h)=>a.length<l||a.length>h,
cl=s=>[s.charCodeAt()-64,+s.slice(1)],
Z=[0,'',false],
M=Math
const P=s=>{
const TK=/\s*(?:(\d+\.?\d*)|("(?:[^"]|"")*")|(\$?[A-Z]\$?[1-9]\d?\d?(?::\$?[A-Z]\$?[1-9]\d?\d?)?)(?![\w.(])|(\w[\w.]*)|(<>|<=|>=|[-+*/^&=<>%(),]))/y,t=[],
op=v=>t[i]?.[1]==v,
bn=(nx,os)=>()=>{let a=nx();while(os.includes(t[i]?.[1]))a=['b',t[i++][1],a,nx()];return a},
pr=()=>{
const x=t[i++]
if('lrg'.includes(x[0]))return x
if(x[0]=='w'){
if(op('(')){i++;const a=[];for(;!op(')');a.push(cm()))op(',')&&i++;i++;return['f',x[1],a]}
return x[1]=='TRUE'||x[1]=='FALSE'?['l',x[1]=='TRUE']:['w',x[1]]
}
if(x[1]=='('){const y=cm();i++;return y}
},
un=()=>{let a=t[i]?.[0]=='o'&&'+-'.includes(t[i][1])?['u',t[i++][1],un()]:pr();for(;op('%');i++)a=['p',a];return a}
let m,i=0,cm=un
while(m=TK.exec(s)){
if(m[1])t.push(['l',+m[1]])
else if(m[2])t.push(['l',m[2].slice(1,-1).replace(/""/g,'"')])
else if(m[3]){const p=m[3].replace(/\$/g,'').split(':'),a=cl(p[0]),b=p[1]&&cl(p[1]);t.push(b?['g',M.min(a[0],b[0]),M.min(a[1],b[1]),M.max(a[0],b[0]),M.max(a[1],b[1])]:['r',a[0],a[1]])}
else if(m[4])t.push(['w',m[4].toUpperCase()])
else t.push(['o',m[5]])
}
for(const o of['^','*/','+-','&','<=><>='])cm=bn(cm,o)
return cm()
}
const wb=x=>{
const at=[],
nm=(n,o)=>{const k=n[0];if(k=='r'){const g=at[n[2]*32+n[1]];g?.t&&o.add(g)}else if(k=='g')for(const g of fo)g.c>=n[1]&&g.c<=n[3]&&g.r>=n[2]&&g.r<=n[4]&&o.add(g);else for(const a of k=='f'?n[2]:n.slice(k=='p'?1:2))nm(a,o)},
cyc=(f,t=f,s=new Set)=>[...f.d].some(w=>w==t||!s.has(w)&&s.add(w)&&cyc(w,t,s)),
V=(c,r)=>{const x=at[r*32+c];if(!x)return null;return x.t?x.i?C0:x.u??=ev(x.t)??0:x.u},
rc=n=>n[0]=='g'?n:n[0]=='r'?['g',n[1],n[2],n[1],n[2]]:0,
ca=(q,w=q[3])=>{const o=[];for(let r=q[2];r<=q[4];r++)for(let c=q[1];c<=w;c++)o.push(V(c,r));return o},
ns=as=>{const o=[];for(const a of as)for(const v of rc(a)?ca(rc(a)):[N(ev(a))]){if(e(v))return v;if(typeof v=='number')o.push(v)}return o},
L=(v,l,t)=>{let f=-1,k=0;for(const x of l){if(x!=null&&!e(x)&&R(x)==R(v)){const o=Q(x,v);if(!t){if(!o)return k}else if(t==1?o<=0:o>=0)f=k;else break}k++}return f},
W=a=>(v=>e(v)?v:M.trunc(v))(N(ev(a))),
sd=(a,lf)=>{if(C(a,1,2))return V0;const t=S(ev(a[0]));if(e(t))return t;const n=a[1]?W(a[1]):1;if(e(n))return n;if(n<0)return V0;return lf?t.slice(0,n):n?t.slice(-n):''},
pt=(a,k)=>{if(C(a,1,1))return V0;let n=N(ev(a[0]));if(e(n))return n;n=M.floor(n);if(n<61||n>2958465)return U0;const d=new Date(EP+n*864e5);return[d.getUTCFullYear(),d.getUTCMonth()+1,d.getUTCDate()][k]},
AG=(a,f)=>{const x=ns(a);return e(x)?x:f(x)},
G=f=>a=>AG(a,f),
J=x=>x.reduce((s,v)=>s+v,0),
FN={
SUM:G(x=>fi(J(x))),
AVERAGE:G(x=>x.length?fi(J(x)/x.length):D0),
MIN:G(x=>x.length?M.min(...x):0),
MAX:G(x=>x.length?M.max(...x):0),
COUNT:a=>{let n=0;for(const x of a){const q=rc(x);if(q)for(const v of ca(q))typeof v=='number'&&n++;else{const v=ev(x);typeof v=='number'?n++:(typeof v=='boolean'||R(v)==1&&!e(N(v)))&&n++}}return n},
IF:a=>{if(C(a,2,3))return V0;const v=B(ev(a[0]));return e(v)?v:v?ev(a[1]):a[2]?ev(a[2]):false},
VLOOKUP:a=>{if(C(a,3,4))return V0;const v=ev(a[0]);if(e(v))return v;if(v==null)return A0;const q=rc(a[1]);if(!q)return V0;const col=W(a[2]);if(e(col))return col;const ap=a[3]?B(ev(a[3])):1;if(e(ap))return ap;if(col<1)return V0;if(col>q[3]-q[1]+1)return R0;const k=L(v,ca(q,q[1]),ap?1:0);return k<0?A0:V(q[1]+col-1,q[2]+k)},
INDEX:a=>{if(C(a,2,3))return V0;const q=rc(a[0]);if(!q)return V0;let r=W(a[1]);if(e(r))return r;let col=a[2]?W(a[2]):1;if(e(col))return col;if(!a[2]&&q[2]==q[4]&&q[3]>q[1]){col=r;r=1}if(r<1||col<1)return V0;if(r>q[4]-q[2]+1||col>q[3]-q[1]+1)return R0;return V(q[1]+col-1,q[2]+r-1)},
MATCH:a=>{if(C(a,2,3))return V0;const v=ev(a[0]);if(e(v))return v;if(v==null)return A0;const q=rc(a[1]);if(!q)return V0;let t=a[2]?W(a[2]):1;if(e(t))return t;t=M.sign(t);if(q[2]!=q[4]&&q[1]!=q[3])return A0;const k=L(v,ca(q),t);return k<0?A0:k+1},
CONCAT:a=>{let s='';for(const x of a){const q=rc(x);for(const v of q?ca(q):[ev(x)]){const t=S(v);if(e(t))return t;s+=t}}return s},
LEFT:a=>sd(a,1),
RIGHT:a=>sd(a,0),
LEN:a=>{if(C(a,1,1))return V0;const t=S(ev(a[0]));return e(t)?t:t.length},
DATE:a=>{if(C(a,3,3))return V0;const p=a.map(W),b=p.find(e);if(b)return b;const[y,m,d]=p;if(y<1900||y>9999)return U0;const mo=y*12+m-1,yy=M.floor(mo/12);const s=(Date.UTC(yy,mo-yy*12,1)-EP)/864e5+d-1;if(s<61||s>2958465)return U0;return s},
YEAR:a=>pt(a,0),
MONTH:a=>pt(a,1),
DAY:a=>pt(a,2),
},
ev=n=>{
switch(n[0]){
case'l':return n[1]
case'r':return V(n[1],n[2])
case'g':return V0
case'w':return N0
case'u':{const v=ev(n[2]),x=N(v);return n[1]=='+'?v:e(x)?x:-x}
case'p':{const x=N(ev(n[1]));return e(x)?x:x/100}
case'f':{const f=FN[n[1]];return f?f(n[2]):N0}
case'b':return bn(n[1],ev(n[2]),ev(n[3]))
}
},
bn=(op,a,b)=>{
if(op=='&'){const s=S(a),t=S(b);return e(s)?s:e(t)?t:s+t}
if(/^[=<>]/.test(op)){if(e(a))return a;if(e(b))return b;const o=Q(a,b);return op=='='?o==0:op=='<>'?o!=0:op=='<'?o<0:op=='>'?o>0:op=='<='?o<=0:o>=0}
const x=N(a);if(e(x))return x;const y=N(b);if(e(y))return y
return op=='+'?fi(x+y):op=='-'?fi(x-y):op=='*'?fi(x*y):op=='/'?y==0?D0:fi(x/y):x==0?y==0?U0:y<0?D0:0:fi(M.pow(x,y))
},
fm=v=>e(v)?v.e:typeof v=='string'?JSON.stringify(v):S(v)
for(const l of x.split('\n').filter(Boolean)){
const[c0,v]=l.split('\t'),[c,r]=cl(c0)
const f=v[0]=='='
at[r*32+c]={k:c0,c,r,t:f&&P(v.slice(1)),u:f?void 0:v[0]=="'"?v.slice(1):({TRUE:true,FALSE:false})[v]??(/^-?\d+(\.\d+)?$/.test(v)?+v:v)}
}
const fo=at.filter(x=>x?.t)
for(const f of fo)nm(f.t,f.d=new Set())
for(const f of fo)if(cyc(f))f.i=1
return fo.map(x=>x.k+'\t'+fm(V(x.c,x.r))+'\n').join('')
}
fs.readdirSync(I).forEach(id=>{const p='/'+id;fs.mkdirSync(O+p,{recursive:true});fs.writeFileSync(O+p+'/values.txt',wb(fs.readFileSync(I+p+'/workbook.txt','utf8')))})
