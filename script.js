(function(){
  var btn=document.querySelector('.menu-btn'),links=document.querySelector('.links');
  btn.addEventListener('click',function(){var o=links.classList.toggle('open');btn.setAttribute('aria-expanded',o);});
  links.addEventListener('click',function(e){if(e.target.tagName==='A'){links.classList.remove('open');btn.setAttribute('aria-expanded','false');}});
  document.getElementById('year').textContent=new Date().getFullYear();

  var els=document.querySelectorAll('.reveal');
  if('IntersectionObserver' in window){
    var io=new IntersectionObserver(function(en){en.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target);}});},{threshold:.12,rootMargin:'0px 0px -40px 0px'});
    els.forEach(function(el){io.observe(el);});
  } else els.forEach(function(el){el.classList.add('in');});

  var reduce=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var canvas=document.getElementById('net');
  if(!canvas||!canvas.getContext)return;
  var ctx=canvas.getContext('2d'),nodes=[],W,H,DPR=1,running=true,hidden=false;

  function resize(){
    DPR=Math.min(window.devicePixelRatio||1,1.5);
    var cw=canvas.parentElement.clientWidth,ch=canvas.parentElement.clientHeight;
    W=canvas.width=Math.floor(cw*DPR);
    H=canvas.height=Math.floor(ch*DPR);
    canvas.style.width=cw+'px';
    canvas.style.height=ch+'px';
    init();
  }
  function init(){
    var area=innerWidth*innerHeight;
    var n=Math.round(area/18000);
    var cap=innerWidth<640?32:72;
    n=Math.max(28,Math.min(n,cap));
    nodes=[];
    for(var i=0;i<n;i++){
      var hub=i%11===0;
      nodes.push({
        x:Math.random()*W,
        y:Math.random()*H,
        vx:(Math.random()-.5)*0.22*DPR,
        vy:(Math.random()-.5)*0.22*DPR,
        r:(hub?1.8:0.8+Math.random()*0.9)*DPR,
        p:Math.random()*6.283,
        hub:hub
      });
    }
  }
  function draw(t){
    ctx.clearRect(0,0,W,H);
    var maxd=(innerWidth<640?110:140)*DPR,maxd2=maxd*maxd;
    var i,j,a,b,dx,dy,d2,o;
    ctx.lineCap='round';
    for(i=0;i<nodes.length;i++){
      a=nodes[i];
      for(j=i+1;j<nodes.length;j++){
        b=nodes[j];
        dx=a.x-b.x;dy=a.y-b.y;d2=dx*dx+dy*dy;
        if(d2<maxd2){
          o=1-Math.sqrt(d2)/maxd;
          ctx.strokeStyle=a.hub||b.hub
            ?'rgba(30,200,255,'+(o*0.22)+')'
            :'rgba(30,200,255,'+(o*0.2)+')';
          ctx.lineWidth=DPR*(o*0.85+0.3);
          ctx.beginPath();ctx.moveTo(a.x,a.y);ctx.lineTo(b.x,b.y);ctx.stroke();
        }
      }
    }
    for(i=0;i<nodes.length;i++){
      var n=nodes[i];
      var pulse=reduce?1:(0.65+0.35*Math.sin(t*0.002+n.p));
      if(n.hub){
        ctx.beginPath();
        ctx.fillStyle='rgba(30,200,255,'+(0.16*pulse)+')';
        ctx.arc(n.x,n.y,n.r*3.6,0,6.283);ctx.fill();
        ctx.beginPath();
        ctx.fillStyle='rgba(30,200,255,'+(0.8*pulse)+')';
        ctx.arc(n.x,n.y,n.r,0,6.283);ctx.fill();
      }else{
        ctx.beginPath();
        ctx.fillStyle='rgba(20,140,255,'+(0.14*pulse)+')';
        ctx.arc(n.x,n.y,n.r*3.1,0,6.283);ctx.fill();
        ctx.beginPath();
        ctx.fillStyle='rgba(30,200,255,'+(0.55*pulse)+')';
        ctx.arc(n.x,n.y,n.r,0,6.283);ctx.fill();
      }
      if(!reduce){
        n.x+=n.vx;n.y+=n.vy;
        if(n.x<0||n.x>W)n.vx*=-1;
        if(n.y<0||n.y>H)n.vy*=-1;
      }
    }
  }

  var last=0,FRAME=1000/30,raf,heroVisible=true;
  if('IntersectionObserver' in window){new IntersectionObserver(function(entries){heroVisible=entries[0].isIntersecting;}).observe(canvas.parentElement);}
  function frame(t){
    if(!hidden && heroVisible && t-last>=FRAME){last=t;draw(t);}
    if(!reduce)raf=requestAnimationFrame(frame);
  }

  document.addEventListener('visibilitychange',function(){
    hidden=document.visibilityState!=='visible';
  });

  resize();
  draw(0);
  if(!reduce)raf=requestAnimationFrame(frame);
  var rt;
  addEventListener('resize',function(){
    clearTimeout(rt);
    rt=setTimeout(function(){resize();draw(performance.now());},150);
  });
})();
