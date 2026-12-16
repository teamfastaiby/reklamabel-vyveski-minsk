(function(){
  "use strict";
  var reduce=window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var $=function(s,c){return (c||document).querySelector(s)};
  var $$=function(s,c){return Array.prototype.slice.call((c||document).querySelectorAll(s))};

  /* интро-занавес */
  function intro(){
    var c=$(".curtain");
    if(!c) return;
    if(reduce){c.remove();return}
    setTimeout(function(){c.classList.add("done")},700);
    setTimeout(function(){c.remove()},1900);
  }

  /* курсор */
  function cursor(){
    var a=$(".cur"), b=$(".cur2");
    if(!a||!b||window.matchMedia("(hover:none)").matches) return;
    var x=innerWidth/2,y=innerHeight/2,cx=x,cy=y;
    addEventListener("mousemove",function(e){x=e.clientX;y=e.clientY;
      a.style.transform="translate("+x+"px,"+y+"px)";
    });
    (function loop(){
      cx+=(x-cx)*.16; cy+=(y-cy)*.16;
      b.style.transform="translate("+cx+"px,"+cy+"px)";
      requestAnimationFrame(loop);
    })();
    $$("a,button,.wk,.hgal__item").forEach(function(el){
      el.addEventListener("mouseenter",function(){document.body.classList.add("hot")});
      el.addEventListener("mouseleave",function(){document.body.classList.remove("hot")});
    });
  }

  /* шапка */
  function header(){
    var h=$(".hd"); if(!h) return;
    var on=function(){h.classList.toggle("on",scrollY>40)};
    on(); addEventListener("scroll",on,{passive:true});
  }

  /* ревил */
  function reveal(){
    var els=$$(".rv");
    if(reduce||!("IntersectionObserver" in window)){els.forEach(function(e){e.classList.add("in")});return}
    var io=new IntersectionObserver(function(es){
      es.forEach(function(en){if(en.isIntersecting){en.target.classList.add("in");io.unobserve(en.target)}});
    },{rootMargin:"0px 0px -12% 0px",threshold:.06});
    els.forEach(function(e){io.observe(e)});
  }

  /* параллакс героя от мыши */
  function heroParallax(){
    var figs=$(".hero__figs"); if(!figs||reduce) return;
    var items=$$("figure",figs), tx=0,ty=0,cx=0,cy=0;
    addEventListener("mousemove",function(e){
      tx=(e.clientX/innerWidth-.5); ty=(e.clientY/innerHeight-.5);
    });
    (function loop(){
      cx+=(tx-cx)*.06; cy+=(ty-cy)*.06;
      items.forEach(function(f,i){
        var d=(i+1)*10;
        f.style.transform="translate3d("+(-cx*d)+"px,"+(-cy*d)+"px,0)";
      });
      requestAnimationFrame(loop);
    })();
  }

  /* магнитные кнопки */
  function magnetic(){
    if(reduce||window.matchMedia("(hover:none)").matches) return;
    $$(".btn").forEach(function(b){
      b.addEventListener("mousemove",function(e){
        var r=b.getBoundingClientRect();
        var mx=e.clientX-r.left-r.width/2, my=e.clientY-r.top-r.height/2;
        b.style.transform="translate("+mx*.18+"px,"+my*.28+"px)";
      });
      b.addEventListener("mouseleave",function(){b.style.transform=""});
    });
  }

  /* 3D-наклон карточек */
  function tilt(){
    if(reduce||window.matchMedia("(hover:none)").matches) return;
    $$(".wk").forEach(function(c){
      c.addEventListener("mousemove",function(e){
        var r=c.getBoundingClientRect();
        var px=(e.clientX-r.left)/r.width-.5, py=(e.clientY-r.top)/r.height-.5;
        c.style.transform="perspective(900px) rotateX("+(-py*6)+"deg) rotateY("+(px*6)+"deg) translateY(-3px)";
      });
      c.addEventListener("mouseleave",function(){c.style.transform=""});
    });
  }

  /* горизонтальная галерея */
  function hgal(){
    var sec=$(".hgal"); if(!sec||reduce) return;
    var track=$(".hgal__track"), bar=$(".hgal__bar i");
    if(!track) return;
    if(window.matchMedia("(max-width:760px)").matches) return;
    var dist=0;
    var size=function(){
      dist=Math.max(0,track.scrollWidth-innerWidth+48);
      sec.style.height=(innerHeight+dist)+"px";
    };
    var run=function(){
      var r=sec.getBoundingClientRect();
      var total=sec.offsetHeight-innerHeight;
      var p=total>0?Math.min(1,Math.max(0,-r.top/total)):0;
      track.style.transform="translate3d("+(-p*dist)+"px,0,0)";
      if(bar) bar.style.width=(p*100)+"%";
    };
    size(); run();
    addEventListener("scroll",run,{passive:true});
    addEventListener("resize",function(){size();run()});
  }

  /* счётчики */
  function counters(){
    var els=$$("[data-count]"); if(!els.length) return;
    var done=function(el){
      var to=parseFloat(el.getAttribute("data-count")), dur=1200, t0=null;
      var step=function(t){
        if(!t0) t0=t;
        var p=Math.min(1,(t-t0)/dur);
        el.textContent=Math.round(to*(1-Math.pow(1-p,3)));
        if(p<1) requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
    };
    if(reduce){els.forEach(function(e){e.textContent=e.getAttribute("data-count")});return}
    var io=new IntersectionObserver(function(es){
      es.forEach(function(en){if(en.isIntersecting){done(en.target);io.unobserve(en.target)}});
    },{threshold:.4});
    els.forEach(function(e){io.observe(e)});
  }

  /* меню */
  function menu(){
    var b=$(".bg"), m=$(".mnav");
    if(!b||!m) return;
    b.addEventListener("click",function(){
      var on=m.classList.toggle("on");
      document.body.classList.toggle("lock",on);
      b.setAttribute("aria-expanded",on?"true":"false");
    });
    $$("a",m).forEach(function(a){a.addEventListener("click",function(){m.classList.remove("on");document.body.classList.remove("lock")})});
  }

  /* формы → WhatsApp */
  function forms(){
    $$("form[data-tg]").forEach(function(f){
      f.addEventListener("submit",function(e){
        e.preventDefault();
        var link=f.getAttribute("data-tg");
        var val=function(n){var el=f.querySelector("[name="+n+"]");return el?String(el.value||"").trim():""};
        var lines=["Заявка с сайта — РекламаБел"];
        if(val("name")) lines.push("Имя: "+val("name"));
        if(val("phone")) lines.push("Телефон: "+val("phone"));
        if(val("service")) lines.push("Что нужно: "+val("service"));
        if(val("size")) lines.push("Размеры/объём: "+val("size"));
        if(val("city")) lines.push("Город: "+val("city"));
        if(val("msg")) lines.push("Комментарий: "+val("msg"));
        var txt=lines.join("\n");
        var go=function(){
          var ok=$(".form__ok",f);
          if(ok){ ok.textContent="Текст заявки скопирован — вставьте его в чат Telegram"; ok.classList.add("on"); }
          window.open(link,"_blank","noopener");
        };
        if(navigator.clipboard&&navigator.clipboard.writeText){
          navigator.clipboard.writeText(txt).then(go,go);
        } else { go(); }
      });
    });
  }

  /* активная ссылка */
  function nav(){
    var here=location.pathname.split("/").pop()||"index.html";
    $$(".nav a,.mnav a").forEach(function(a){
      if(a.getAttribute("href")===here) a.classList.add("on");
    });
  }

  document.addEventListener("DOMContentLoaded",function(){
    intro();cursor();header();reveal();heroParallax();magnetic();tilt();hgal();counters();menu();forms();nav();
  });
})();

/* ==== галерея изделия (лайтбокс) ==== */
(function(){
  var GALS={
    letters:{t:"Вывески",s:"Наши объекты",imgs:["letters","lettersg2","lettersg3","lettersg4","lettersg5","lettersg6","lettersg7","lettersg8","lettersg9","lettersg10","lettersg11","lettersg12","lettersg13","letters-tall"]},
    bukvy:{t:"Объёмные буквы",s:"Наши объекты",imgs:["mount","mountg2","mountg3","mountg4","mountg5","mountg6","mountg7","mountg8","mount-tall"]},
    koroba:{t:"Световые короба",s:"Наши объекты",imgs:["box","boxg2","boxg3","boxg4","boxg5","boxg6","box-tall"]},
    roof:{t:"Надкрышные конструкции",s:"Наши объекты",imgs:["roof","roofg2","roofg3","roofg4","roof-tall"]},
    neon:{t:"Неон",s:"Наши объекты",imgs:["neon","neong2","neong3","neong4","neong5","neon-tall"]},
    led:{t:"LED-экраны",s:"Наши объекты",imgs:["led","ledg2","ledg3","ledg4","led-tall"]},
    facade:{t:"Подсветка фасада",s:"Наши объекты",imgs:["facade","facadeg2","facadeg3","facadeg4","facade-tall"]},
    stele:{t:"Стеллы",s:"Наши объекты",imgs:["stele","steleg2","steleg3","stele-tall"]},
    stand:{t:"Стенды",s:"Наши объекты",imgs:["stand","standg2","standg3","standg4","stand-tall"]},
    windows:{t:"Брендирование витрин",s:"Наши объекты",imgs:["windows","windowsg2","windowsg3","windowsg4","windowsg5","windowsg6","windows-tall"]},
    office:{t:"Оформление офисов",s:"Наши объекты",imgs:["office","officeg2","officeg3","officeg4","officeg5","officeg6","officeg7","office-tall"]},
    interior:{t:"Интерьерные вывески",s:"Наши объекты",imgs:["interior","interiorg2","interiorg3","interiorg4","interiorg5","interiorg6","interiorg7","interiorg8","interior-tall"]}
  };
  var lb=document.getElementById('lb'); if(!lb) return;
  var lbT=document.getElementById('lbT'),lbS=document.getElementById('lbS'),lbG=document.getElementById('lbG');
  function close(){lb.classList.remove('on');lb.setAttribute('aria-hidden','true');document.body.classList.remove('lock');}
  function open(key){
    var g=GALS[key]; if(!g) return;
    lbT.textContent=g.t; lbS.textContent=g.s; lbG.innerHTML='';
    g.imgs.forEach(function(n){
      var f=document.createElement('figure');
      var i=document.createElement('img');
      i.src='assets/img/'+n+'.jpg'; i.alt=g.t; i.loading='lazy';
      f.appendChild(i); lbG.appendChild(f);
    });
    lb.classList.add('on'); lb.setAttribute('aria-hidden','false'); document.body.classList.add('lock');
  }
  document.addEventListener('click',function(e){
    var w=e.target.closest('[data-gal]');
    if(w){e.preventDefault();open(w.getAttribute('data-gal'));return;}
    if(e.target.closest('.lb__x')||e.target===lb) close();
  });
  document.addEventListener('keydown',function(e){ if(e.key==='Escape') close(); });
})();
