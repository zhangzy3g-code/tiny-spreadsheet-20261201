import{mkdirSync,readdirSync,readFileSync,writeFileSync}from'node:fs';
const MF=Math.floor,MN=Math.min,MX=Math.max,[D0,V,RF,NM,NA,U,CI]='#DIV/0! #VALUE! #REF! #NAME? #N/A #NUM! #CIRC!'.split(' ').map(c=>({code:c}));
const iE=v=>v?.constructor==Object,F=x=>Number.isFinite(x)?x:U,CP='= <> < > <= >=';
const TR=/\s*(?:(\d+(?:\.\d+)?)|("(?:[^"]|"")*")|(\$?[A-Z]\$?\d+(?::\$?[A-Z]\$?\d+)?)(?![\w.(])|([A-Za-z_][\w.]*)|(<>|<=|>=|[-+*/^&=<>%(),]))/g,at=s=>[s.charCodeAt(0)-64,+s.slice(1)];
const parse=src=>{const ts=[...src.matchAll(TR)],gs=[];let i=0;
const op=v=>ts[i]?.[5]===v;
const bin=(nx,ops)=>()=>{let a=nx();while(ts[i]&&ops.includes(ts[i][5]))a=['b',ts[i++][5],a,nx()];return a;};
const prim=()=>{const t=ts[i++];
if(t[1]||t[2])return['l',t[1]?+t[1]:t[2].slice(1,-1).replaceAll('""','"')];
if(t[3]){const[p,q=p]=t[3].replaceAll('$','').split(':').map(at),g=['g',[MN(p[0],q[0]),MN(p[1],q[1]),MX(p[0],q[0]),MX(p[1],q[1])],p==q];return gs.push(g[1]),g;}
if(t[4]){const w=t[4].toUpperCase(),a=[];if(!op('('))return w=='TRUE'||w=='FALSE'?['l',w=='TRUE']:['l',NM];for(i++;!op(')');op(',')&&i++)a.push(cmp());i++;return['f',w,a];}
return[cmp(),i++][0];};
const un=()=>{let a=op('-')?(i++,['n','-',un()]):op('+')?(i++,un()):prim();for(;op('%');i++)a=['n','%',a];return a;};
const cmp=bin(bin(bin(bin(bin(un,'^'),'*/'),'+-'),'&'),CP);
return[cmp(),gs];};
const dfc=(y,m,d)=>{y-=m<=2?1:0;const a=MF(y/400),b=y-a*400;return a*146097+b*365+MF(b/4)-MF(b/100)+MF((153*(m>2?m-3:m+9)+2)/5)+d-719469;},cfd=z=>{let y=1970+MF(z/365.2425),m=1;while(dfc(y+1,1,1)<=z)y++;while(dfc(y,1,1)>z)y--;while(m<12&&dfc(y,m+1,1)<=z)m++;return[y,m,z-dfc(y,m,1)+1];};
const NRE=/^\s*([+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?)\s*(%)?\s*$/;
const tn=v=>typeof v=='number'?v:v==null?0:iE(v)?v:typeof v=='boolean'?v?1:0:(m=>m===null?V:m[2]=='%'?+m[1]/100:+m[1])(NRE.exec(v)),tt=v=>typeof v=='string'?v:v==null?'':iE(v)?v:typeof v=='boolean'?(v?'TRUE':'FALSE'):v==0?'0':String(+v.toPrecision(15)),tb=v=>typeof v=='boolean'?v:iE(v)?v:v==null?false:typeof v=='number'?v!=0:(u=>u=='TRUE'?true:u=='FALSE'?false:V)(v.toUpperCase()),rk=v=>({number:0,string:1}[typeof v]??2),od=(a,b)=>{if(a==null)a=[0,'',false][rk(b)];if(b==null)b=[0,'',false][rk(a)];const x=rk(a),y=rk(b);return x<y?-1:x>y?1:x==1?(a=a.toLowerCase())<(b=b.toLowerCase())?-1:a>b?1:0:+a<+b?-1:+a>+b?1:0;};
const{MAKEFUN_INPUT_DIR:I='/input',MAKEFUN_OUTPUT_DIR:O='/output'}=process.env;
for(const id of readdirSync(I)){
const cs=[];
for(const line of readFileSync(I+'/'+id+'/workbook.txt','utf8').split('\n')){
const[ref,x='']=line.split('\t'),[c,r]=at(ref);
cs.push({ref,c,r,x});}
const FA=new Map(),VM=new Map();
for(const{c,r,x}of cs){const k=r*32+c;x[0]=='='?FA.set(k,parse(x.slice(1))):VM.set(k,x[0]=="'"?x.slice(1):x=='TRUE'?true:x=='FALSE'?false:/^-?\d+(\.\d+)?$/.test(x)?+x:x);}
for(const[k,pr]of FA){const o=[];for(const q of pr[1])for(let r=q[1];r<=q[3];r++)for(let c=q[0];c<=q[2];c++){const g=r*32+c;if(FA.has(g))o.push(g);}pr[2]=o;}
const circ=new Set();
for(const[k,pr]of FA){const s={};let st=[...pr[2]];while(st.length){const w=st.pop();if(w==k){circ.add(k);st=[];}else if(!s[w]){s[w]=1;st.push(...FA.get(w)[2]);}}}
const cv=(c,r)=>{const k=r*32+c,v=VM.get(k);if(v!=undefined)return v;const a=FA.get(k);if(a==undefined)return null;if(circ.has(k))return CI;const w=ev(a[0]),u=w==null?0:w;VM.set(k,u);return u;};
const rect=n=>n[0]=='g'?n[1]:null,co=q=>{const o=[];for(let r=q[1];r<=q[3];r++)for(let c=q[0];c<=q[2];c++)o.push(cv(c,r));return o;},wv=a=>(v=>iE(v)?v:Math.trunc(v))(tn(ev(a))),lk=(v,L,t)=>{let fd=-1;for(let k=0;k<L.length;k++){const e=L[k];if(e==null||iE(e)||rk(e)!=rk(v))continue;const o=od(e,v);if(t==0){if(o===0)return k;}else if(t==1?o<=0:o>=0)fd=k;else break;}return fd;},ac=(A,lo,hi)=>A.length>=lo&&A.length<=hi,lkf=(nm,A)=>{const n=A.length;if(n<2||n>(nm==0?4:3))return V;let v;if(nm!=1){v=ev(A[0]);if(iE(v))return v;if(v==null)return NA;}const q=rect(A[nm==1?0:1]);if(!q)return V;const h=q[3]-q[1],w=q[2]-q[0];
if(nm==2){let t=1;if(n==3){t=wv(A[2]);if(iE(t))return t;t=Math.sign(t);}if(h&&w)return NA;const k=lk(v,co(q),t);return k<0?NA:k+1;}
let row,col;
if(nm==1){row=wv(A[1]);if(iE(row))return row;col=1;if(n==3){col=wv(A[2]);if(iE(col))return col;}else if(h==0&&w>0){col=row;row=1;}}
else{col=wv(A[2]);if(iE(col))return col;const ap=n==4?tb(ev(A[3])):true;if(iE(ap))return ap;if(col<1)return V;if(col>w+1)return RF;const k=lk(v,co([q[0],q[1],q[0],q[3]]),ap?1:0);if(k<0)return NA;row=k+1;}
if(row<1||col<1)return V;if(row>h+1||col>w+1)return RF;return cv(q[0]+col-1,q[1]+row-1);},side=(A,lf)=>{if(!ac(A,1,2))return V;const t=tt(ev(A[0]));if(iE(t))return t;const n=A.length==2?wv(A[1]):1;if(iE(n))return n;if(n<0)return V;return lf?t.slice(0,n):n==0?'':t.slice(-n);},part=(A,k)=>{if(!ac(A,1,1))return V;const n=wv(A[0]);if(iE(n))return n;if(n<61||n>2958465)return U;return cfd(n-25569)[k];},agg=(A,m)=>{const o=[];for(const a of A){const q=rect(a);if(q)for(const v of co(q)){if(iE(v))return v;if(typeof v=='number')o.push(v);}else{const v=tn(ev(a));if(iE(v))return v;o.push(v);}}let s=0;o.forEach(x=>s+=x);const n=o.length;return[F(s),n?F(s/n):D0,n?MN(...o):0,n?MX(...o):0][m];};
const FN={
SUM:A=>agg(A,0),AVERAGE:A=>agg(A,1),MIN:A=>agg(A,2),MAX:A=>agg(A,3),
COUNT:A=>{let n=0;for(const a of A){const q=rect(a);if(q)for(const v of co(q)){if(typeof v=='number')n++;}else{const v=ev(a);if(typeof v!='object'&&!iE(tn(v)))n++;}}return n;},
IF:A=>{if(!ac(A,2,3))return V;const c=tb(ev(A[0]));return iE(c)?c:c?ev(A[1]):A.length==3?ev(A[2]):false;},
VLOOKUP:A=>lkf(0,A),INDEX:A=>lkf(1,A),MATCH:A=>lkf(2,A),
CONCAT:A=>{let s='';for(const a of A){const q=rect(a);for(const v of q?co(q):[ev(a)]){const t=tt(v);if(iE(t))return t;s+=t;}}return s;},
LEFT:A=>side(A,true),RIGHT:A=>side(A,false),
LEN:A=>{if(!ac(A,1,1))return V;const t=tt(ev(A[0]));return iE(t)?t:t.length;},
DATE:A=>{if(A.length!=3)return V;const p=A.map(wv),e=p.find(iE);if(e)return e;if(p[0]<1900||p[0]>9999)return U;const ms=p[0]*12+p[1]-1,yy=MF(ms/12),s=dfc(yy,ms-yy*12+1,1)+p[2]+25568;return s<61||s>2958465?U:s;},
YEAR:A=>part(A,0),MONTH:A=>part(A,1),DAY:A=>part(A,2)};
const ev=n=>{switch(n[0]){
case'l':return n[1];
case'g':return n[2]?cv(n[1][0],n[1][1]):V;
case'n':{const x=tn(ev(n[2]));return iE(x)?x:n[1]=='%'?x/100:x==0?0:-x;}
case'f':return FN[n[1]]?FN[n[1]](n[2]):NM;
default:{const op=n[1],a=ev(n[2]),b=ev(n[3]);
if(op=='&'){const s=tt(a),t=iE(s)?s:tt(b);return iE(t)?t:s+t;}
if(CP.includes(op)){if(iE(a)||iE(b))return iE(a)?a:b;const o=od(a,b);return op=='='?o===0:op=='<>'?o!==0:op=='<'?o<0:op=='>'?o>0:op=='<='?o<=0:o>=0;}
const x=tn(a),y=iE(x)?x:tn(b);if(iE(y))return y;
if(op=='/')return y==0?D0:F(x/y);
if(op=='^'){if(x==0)return y==0?U:y<0?D0:0;const p=Math.pow(x,y);return Number.isNaN(p)?U:F(p);}
return F(op=='+'?x+y:op=='-'?x-y:x*y);}}};
let out='';
for(const{ref,c,r,x}of cs)if(x[0]=='='){const v=cv(c,r);out+=ref+'\t'+(iE(v)?v.code:typeof v=='number'?String(v):typeof v=='string'?JSON.stringify(v):v?'TRUE':'FALSE')+'\n';}
mkdirSync(O+'/'+id,{recursive:true});
writeFileSync(O+'/'+id+'/values.txt',out);}
