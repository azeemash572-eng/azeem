const $=id=>document.getElementById(id)
const tests={"50": [251, 139, 139, "44.53", "Sparse"], "25": [251, 78, 78, "34.38", "Sparse"], "10": [251, 39, 37, "38.28", "Sparse"], "90": [252, 230, 252, "44.53", "Dense"]}
function selectRun(d){
const [dense,sparse,auto,accuracy,route]=tests[d]
for(let b of $('choices').children)b.setAttribute('aria-pressed',b.textContent===d+'%')
$('bars').innerHTML=[dense,sparse,auto].map((v,i)=>'<div class="bar">'+['Dense','Sparse','Auto'][i]+'<i><b style="width:'+v/2.6+'%"></b></i>'+v+' ms</div>').join('')
$('speed').textContent=(dense/auto).toFixed(2)+'×'
$('finding').textContent='Auto chose '+route+'. '+(d==90?'Sparse finished 22 ms sooner. This is where the fixed switching rule missed the fastest method.':'It took '+auto+' ms to train, compared with '+dense+' ms for Dense. '+(d==10?'The 2 ms gap to Sparse is too small to establish a consistent lead.':'It matched the Sparse median.'))
$('acc').textContent=accuracy+'% test accuracy across all methods'
}
for(let d in tests){
let btn=document.createElement('button');btn.textContent=d+'%';btn.onclick=()=>selectRun(d);$('choices').append(btn)
let [a,b,c,e]=tests[d];$('all').innerHTML+='<tr><td>'+d+'%</td><td>'+a+' ms</td><td>'+b+' ms</td><td>'+c+' ms</td><td>'+e+'%</td></tr>'
}
selectRun('10')
$('export').onclick=()=>{let a=document.createElement('a');a.href=URL.createObjectURL(new Blob(['active_percent,dense_ms,sparse_ms,auto_ms,accuracy_percent,route\n'+Object.entries(tests).map(([d,v])=>[d,...v].join(',')).join('\n')],{type:'text/csv'}));a.download='Nightcore-v08-medians.csv';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),30000)}
const cv=$('orb'),g=cv.getContext('2d'),pi=Math.PI,tau=2*pi,{cos,sin}=Math
g.scale(2,2);g.translate(240,222)
function path(pts,col,w=1,fill=false){
g.beginPath();pts.forEach(([x,y])=>g.lineTo(x,y));g.lineWidth=w;g.strokeStyle=col;g.stroke();if(fill){g.fillStyle=fill;g.fill()}}
function ring(x,y,r,h,col,w=1,start=0,len=tau,tilt=0){g.beginPath();g.ellipse(x,y,r,h,tilt,start,start+len);g.strokeStyle=col;g.lineWidth=w;g.stroke()}
function glow(x,y,r,c){let grad=g.createRadialGradient(x,y,0,x,y,r);grad.addColorStop(0,c);grad.addColorStop(1,'#008aff00');g.fillStyle=grad;g.fillRect(x-r,y-r,2*r,2*r)}
function disk(y,r,h,color){g.beginPath();g.ellipse(0,y,r,h,0,0,tau);g.fillStyle=color;g.fill()}
let angle=0,last=0,drag=null,visible=false,paused=matchMedia('(prefers-reduced-motion: reduce)').matches
function render(){
g.clearRect(-240,-222,480,460)
glow(0,5,230,'#097ab16b')
for(let side of [-1,1]){
for(let i=0;i<6;i++){
let x=side*(158+i*16)
path([[x,-141+i*4],[x,117],[side*100,170+i*6]],'#528fbe36')
for(let j=0;j<12;j++)path([[x,50+j*4],[x+side*8,50+j*4]],j%4?'#39678866':'#87eeff99')
}
for(let y of [-110,-70,114])path([[side*113,y],[side*170,y-27],[side*213,y-27]],'#78ddff65')
}
for(let y of [-161,159]){
for(let i=0;i<4;i++){disk(y+i*5,144-i*3,32,'#071424');ring(0,y+i*5,144-i*3,32,i===2?'#40bbff':'#366689',i===2?2:1)}
}
let shell=g.createLinearGradient(-130,0,130,0)
for(let [stop,c] of [[0,'#65eaff77'],[.04,'#1673ae39'],[.14,'#b4faff17'],[.18,'#288ff109'],[.76,'#288ff109'],[.95,'#2792ec35'],[1,'#79ecff99']])shell.addColorStop(stop,c)
g.fillStyle=shell;g.fillRect(-130,-145,260,310)
for(let y of [-146,165]){
for(let r of [149,130,124,111,87,56])ring(0,y,r,r*.225,'#72edffa0',r===124?2:0.7)
for(let j=0;j<12;j++)ring(0,y,138,31,j%3?'#588fc4':'#acffff',3,j*pi/6+angle*.4,.37)
}
for(let j=0;j<52;j++){
let a=j*2.4+angle*.55,x=cos(a)*119,y=145-((j*73+angle*70)%289)
g.fillStyle='#8cecff8c';g.fillRect(x,y,1.4,1.4)}
glow(0,165,74,'#06c6ff99');disk(165,39,8,'#bbffff')
for(let i=-6;i<=6;i++)path([[i*3,164],[i*12,12]],'#57faff23')
let pts=[]
for(let i=0;i<144;i++){
let y=1-(i+.5)/72,r=Math.sqrt(1-y*y),u=i*2.399963+angle,x=r*cos(u),z=r*sin(u),scale=91/(1-z*.17)
pts.push([x*scale,y*scale,z])}
for(let i=0;i<144;i++){
let p=pts[i];for(let j of [8,13,21])if(pts[i+j]&&Math.abs(p[2]-pts[i+j][2])<.45)path([p,pts[i+j]],p[2]>0?'#8ceeff70':'#4f94dc48',.75)
g.fillStyle=p[2]>.25?'#c1ffff':'#59bafd';g.beginPath();g.arc(p[0],p[1],1.45+p[2],0,tau);g.fill()}
glow(0,0,72,'#008affbd');glow(0,0,28,'#9effff');disk(0,6,6,'white')
for(let i=0;i<3;i++){
let t=i*pi/3+angle*.13,u=angle*1.4+i*2.1
ring(0,0,146,48,i===1?'#ffc6a7ba':'#80f8ffb0',1,0,tau,t)
let x=146*cos(u)*cos(t)-48*sin(u)*sin(t),y=146*cos(u)*sin(t)+48*sin(u)*cos(t)
glow(x,y,16,i===1?'#ff8458':'#15deff');ring(x,y,3,3,'white',3)
}
for(let i=0;i<90;i++){let a=i*tau/90;path([[177*cos(a),183+40*sin(a)],[185*cos(a),183+43*sin(a)]],i%5?'#5181a18a':'#a7fcff',1.5)}
}
function tick(t){if(!visible||paused||document.hidden)return
if(t-last>40){if(drag===null)angle+=.012;render();last=t}
frame=requestAnimationFrame(tick)}
let frame
function refresh(){cancelAnimationFrame(frame);$('motion').textContent=paused?'Play':'Pause';frame=requestAnimationFrame(tick)}
$('motion').onclick=()=>{paused=!paused;refresh()}
cv.onpointerdown=e=>{drag=e.clientX;cv.setPointerCapture(e.pointerId)}
cv.onpointermove=e=>{if(drag!==null){angle+=(e.clientX-drag)*.015;drag=e.clientX;render()}}
cv.onlostpointercapture=()=>drag=null
new IntersectionObserver(([v])=>{visible=v.isIntersecting;refresh()}).observe(cv)
document.addEventListener('visibilitychange',refresh);render()
