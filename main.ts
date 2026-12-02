import*as F from'node:fs';
const{MAKEFUN_INPUT_DIR:I='/input',MAKEFUN_OUTPUT_DIR:O='/output'}=process.env;
const[V,D,R,N,A,U,C]='#VALUE! #DIV/0! #REF! #NAME? #N/A #NUM! #CIRC!'.split(' ').map(e=>({e}));
const ie=v=>v?.e,fin=x=>isFinite(x)?x:U;
const TM=/"(?:[^"]|"")*"|\$?[A-Z]\$?\d+(?::\$?[A-Z]\$?\d+)?|[A-Za-z_][\w.]*|\d+(?:\.\d+)?|<>|<=|>=|[-+*/^&=<>%(),]/g;
let AT={},RF=[];
const cr=s=>[s.charCodeAt(0)-64,+s.slice(1)];
const cv=(c,r)=>{const x=AT[r*32+c];if(!x)return null;if(!x.f)return x.v;if(x.circ)return C;if(x.v===undefined&&(x.v=x.f())===null)x.v=0;return x.v};
const NRE=/^\s*([+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/;
const tn=v=>{if(typeof v=='number')return v;if(v===null)return 0;if(ie(v))return v;if(typeof v=='boolean')return v?1:0;const m=NRE.exec(v);return m?+m[1]/(m[2]?100:1):V};
const tt=v=>{if(typeof v=='string')return v;if(v===null)return'';if(ie(v))return v;if(typeof v=='boolean')return v?'TRUE':'FALSE';return''+ +v.toPrecision(15)};
const tb=v=>{if(typeof v=='boolean')return v;if(ie(v))return v;if(v===null)return false;if(typeof v=='number')return v!==0;return{TRUE:true,FALSE:false}[v.toUpperCase()]??V};
const rk=v=>typeof v=='number'?0:typeof v=='string'?1:2;
const nz=(v,w)=>v===null?{number:0,string:''}[typeof w]??false:v;
const ord=(a,b)=>{a=nz(a,b);b=nz(b,a);const x=rk(a),y=rk(b);if(x!==y)return x<y?-1:1;if(x==1)return(a=a.toLowerCase())<(b=b.toLowerCase())?-1:a>b?1:0;return a<b?-1:a>b?1:0};
const co=q=>{const o=[];for(let r=q[1];r<=q[3];r++)for(let c=q[0];c<=q[2];c++)o.push(cv(c,r));return o};
const lk=(v,ls,t)=>{let f=-1,k=0;const y=rk(v);for(const x of ls){if(x!==null&&!ie(x)&&rk(x)===y){const o=ord(x,v);if(t==0){if(o==0)return k}else if(t==1?o<=0:o>=0)f=k;else break}k++}return f};
const wh=v=>ie(v)?v:Math.trunc(v);
const wn=a=>wh(tn(a()));
function df(y,m,d){y-=m<3;const e=Math.floor(y/400),o=y-e*400,q=(153*((m+9)%12)+2)/5|0+d-1;return e*146097+o*365+(o/4|0)-(o/100|0)+q-719468}
const ck=(a,l,h)=>a.length<l||a.length>h;
function sd(a,l){if(ck(a,1,2))return V;const t=tt(a[0]());if(ie(t))return t;const n=a.length==2?wn(a[1]):1;if(ie(n))return n;if(n<0)return V;return l?t.slice(0,n):n==0?'':t.slice(-n)}
function pt(a,k){if(ck(a,1,1))return V;let n=wn(a[0]);if(ie(n))return n;if(n<61||n>2958465)return U;let z=n-25569,y=1900,m=1;while(df(y+1,1,1)<=z)y++;while(df(y,m+1,1)<=z)m++;return[y,m,z-df(y,m,1)+1][k]}
const ag=f=>a=>{const o=[];for(const x of a){const q=x.g;for(const v of q?co(q):[tn(x())]){if(ie(v))return v;if(typeof v=='number')o.push(v)}}return f(o)};
const cf=s=>s[0]=="'"?s.slice(1):s=='TRUE'?true:s=='FALSE'?false:/^-?\d+(\.\d+)?$/.test(s)?+s:s;
const FN={
SUM:ag(x=>fin(x.reduce((p,q)=>p+q,0))),
AVERAGE:ag(x=>x.length?fin(x.reduce((p,q)=>p+q,0)/x.length):D),
MIN:ag(x=>x.length?Math.min(...x):0),
MAX:ag(x=>x.length?Math.max(...x):0),
COUNT:a=>{let n=0;for(const x of a){const q=x.g;for(const v of q?co(q):[x()])n+=typeof v=='number'||!q&&(typeof v=='boolean'||typeof v=='string'&&!ie(tn(v)))}return n},
IF:a=>{if(ck(a,2,3))return V;const c=tb(a[0]());if(ie(c))return c;return c?a[1]():a.length==3?a[2]():false},
VLOOKUP:a=>{if(ck(a,3,4))return V;const v=a[0]();if(ie(v))return v;if(v===null)return A;const q=a[1].g;if(!q)return V;const c=wn(a[2]);if(ie(c))return c;const p=a.length==4?tb(a[3]()):true;if(ie(p))return p;if(c<1||c>q[2]-q[0]+1)return c<1?V:R;const k=lk(v,co([q[0],q[1],q[0],q[3]]),p?1:0);if(k<0)return A;return cv(q[0]+c-1,q[1]+k)},
INDEX:a=>{if(ck(a,2,3))return V;const q=a[0].g;if(!q)return V;let r=wn(a[1]);if(ie(r))return r;let c=1;if(a.length==3){c=wn(a[2]);if(ie(c))return c}else if(q[1]==q[3]&&q[2]>q[0]){c=r;r=1}if(r<1||c<1)return V;if(r>q[3]-q[1]+1||c>q[2]-q[0]+1)return R;return cv(q[0]+c-1,q[1]+r-1)},
MATCH:a=>{if(ck(a,2,3))return V;const v=a[0]();if(ie(v))return v;if(v===null)return A;const q=a[1].g;if(!q)return V;let t=1;if(a.length==3){t=wn(a[2]);if(ie(t))return t;t=Math.sign(t)}if(q[1]!=q[3]&&q[0]!=q[2])return A;const k=lk(v,co(q),t);return k<0?A:k+1},
CONCAT:a=>{let s='';for(const x of a){const q=x.g;for(const v of q?co(q):[x()]){const t=tt(v);if(ie(t))return t;s+=t}}return s},
LEFT:a=>sd(a,1),
RIGHT:a=>sd(a,0),
LEN:a=>{if(ck(a,1,1))return V;const t=tt(a[0]());return ie(t)?t:t.length},
DATE:a=>{if(ck(a,3,3))return V;const p=a.map(wn);for(const v of p)if(ie(v))return v;const[y,m,d]=p;if(y<1900||y>9999)return U;const o=y*12+m-1,w=Math.floor(o/12),s=df(w,o-w*12+1,1)+d-1+25569;if(s<61||s>2958465)return U;return s},
YEAR:a=>pt(a,0),
MONTH:a=>pt(a,1),
DAY:a=>pt(a,2)};
function bn(op,a,b){if(op=='&'){const s=tt(a);if(ie(s))return s;const t=tt(b);return ie(t)?t:s+t}if('=<>'.includes(op[0])){if(ie(a))return a;if(ie(b))return b;const o=ord(a,b);return{'=':o==0,'<>':o!=0,'<':o<0,'>':o>0,'<=':o<=0,'>=':o>=0}[op]}const x=tn(a);if(ie(x))return x;const y=tn(b);if(ie(y))return y;if(op=='^'){if(x==0)return y==0?U:y<0?D:0;const p=x**y;return p!=p?U:fin(p)}return{'+':fin(x+y),'-':fin(x-y),'*':fin(x*y),'/':y==0?D:fin(x/y)}[op]}
const fv=v=>{if(ie(v))return v.e;if(typeof v=='boolean')return v?'TRUE':'FALSE';if(typeof v=='string')return JSON.stringify(v);return''+v};
function ps(s){const t=s.match(TM);let i=0;RF=[];const P={'=':1,'<>':1,'<':1,'>':1,'<=':1,'>=':1,'&':2,'+':3,'-':3,'*':4,'/':4,'^':5},is=v=>t[i]==v,ex=v=>{if(!is(v))throw 0;i++},un=()=>{if(is('-')||is('+')){const o=t[i++],f=un();return()=>{const v=f(),x=tn(v);return o=='+'?v:ie(x)?x:-x||0}}return pr()},ex2=p=>{let a=un();for(;;){if(is('%')){i++;const L=a;a=()=>{const x=tn(L());return ie(x)?x:x/100};continue}const o=t[i];if(!(P[o]>=p))break;i++;const L=a,R=ex2(P[o]+1);a=()=>bn(o,L(),R())}return a},pr=()=>{const x=t[i++];if(x[0]=='"')return()=>x.slice(1,-1).replaceAll('""','"');if(/^\d/.test(x))return()=>+x;if(/\d/.test(x)){const p=x.replaceAll('$','').split(':'),a=cr(p[0]);if(p.length==1){RF.push(a[1]*32+a[0]);return()=>cv(a[0],a[1])}const b=cr(p[1]),q=[Math.min(a[0],b[0]),Math.min(a[1],b[1]),Math.max(a[0],b[0]),Math.max(a[1],b[1])];RF.push(q);const f=()=>V;f.g=q;return f}if(/[A-Za-z_]/.test(x)){const u=x.toUpperCase();if(is('(')){i++;const g=[];while(!is(')')){g.push(ex2(1));if(!is(','))break;i++}ex(')');return()=>FN[u]?FN[u](g):N}return()=>u=='TRUE'?true:u=='FALSE'?false:N}if(x=='('){const e=ex2(1);ex(')');return e}throw 0},r=ex2(1);return[r,RF]}
function wb(t){AT={};const fs=[];for(const l of t.split('\n')){if(!l)continue;const i=l.indexOf('\t'),c=l.charCodeAt(0)-64,r=+l.slice(1,i),ct=l.slice(i+1),x={ref:l.slice(0,i),c,r};if(ct[0]=='='){const[f,d]=ps(ct.slice(1));x.f=f;x.d=d;fs.push(x)}else x.v=cf(ct);AT[r*32+c]=x}for(const x of fs){const sn=new Set([x]),q=[x],vs=w=>{if(w?.f&&!sn.has(w))sn.add(w),q.push(w);else if(w==x)x.circ=1};while(q.length){const y=q.pop();for(const d of y.d)if(typeof d=='number')vs(AT[d]);else for(let rr=d[1];rr<=d[3];rr++)for(let cc=d[0];cc<=d[2];cc++)vs(AT[rr*32+cc])}}return fs.map(x=>[x.ref,fv(cv(x.c,x.r))])}
for(const id of F.readdirSync(I)){const L=wb(F.readFileSync(I+'/'+id+'/workbook.txt','utf8'));F.mkdirSync(O+'/'+id,{recursive:true});F.writeFileSync(O+'/'+id+'/values.txt',L.map(x=>x.join('\t')+'\n').join(''))}
