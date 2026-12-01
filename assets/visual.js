(() => {
  "use strict";
  const reduced = matchMedia("(prefers-reduced-motion: reduce)");
  const services = [
    {name:"品牌表达",image:"placeholder-original-editorial-brand.jpg",caption:"VH / 品牌项目素材",english:"MAKE IT\nMEAN SOMETHING.",description:"把产品价值，变成用户听得懂的购买理由。",deliverables:["产品 Brief","品牌内容","Campaign 创意"],case:"new-work"},
    {name:"海外内容",image:"placeholder-original-aimoola-feed.jpg",caption:"AiMoola / 海外内容项目",english:"GO GLOBAL.\nFEEL LOCAL.",description:"把产品放进生活场景，让海外内容有自己的节奏。",deliverables:["内容日历","社媒运营","Reels / AI 影像"],case:"aimoola"},
    {name:"内容获客",image:"placeholder-original-caribebath-feed.jpg",caption:"品牌内容 / 从触达到商机",english:"FROM CONTENT\nTO CONVERSATION.",description:"把内容、询盘与销售跟进，接到同一条线上。",deliverables:["矩阵规划","线索承接","销售协同 SOP"],case:"sales-system"},
    {name:"项目落地",image:"placeholder-original-anta-cover.jpg",caption:"ANTA / 礼赠项目素材",english:"GOOD IDEAS.\nREAL THINGS.",description:"把需求拆清楚，把方案推进到具体交付。",deliverables:["需求梳理","客户协同","项目交付"],case:"anta"}
  ];
  const tabs=[...document.querySelectorAll("[data-service]")];
  const serviceImage=document.getElementById("service-image");
  // Use the original source map's actual home-living project cover.
  const homeLiving=document.querySelector('[data-case="caribebath"] img');
  if(homeLiving) services[2].image=homeLiving.getAttribute("src").split("/").pop();
  let selected="品牌表达", serviceIndex=0, changeTimer;
  const inquiry=document.getElementById("inquiry-dialog");
  const interestButtons=[...document.querySelectorAll("[data-interest]")];
  function selectInterest(name){
    selected=name;
    interestButtons.forEach(b=>b.setAttribute("aria-pressed",String(b.dataset.interest===name)));
    document.getElementById("open-inquiry").innerHTML=`聊聊${name} <span aria-hidden="true">↗</span>`;
    document.getElementById("inquiry-title").textContent=`聊聊${name}。`;
  }
  function selectService(index, focus=false){
    serviceIndex=index; const data=services[index];
    tabs.forEach((tab,i)=>{tab.setAttribute("aria-selected",String(i===index));tab.tabIndex=i===index?0:-1;});
    if(focus) tabs[index].focus();
    const panel=document.getElementById("service-panel");panel.setAttribute("aria-labelledby",tabs[index].id);
    panel.classList.add("is-changing");clearTimeout(changeTimer);
    serviceImage.src=`./assets/cases/${data.image}`;serviceImage.alt=data.caption;
    document.getElementById("service-english").textContent=data.english;
    document.getElementById("service-image-caption").textContent=data.caption;
    document.getElementById("service-description").textContent=data.description;
    const tags=document.getElementById("service-deliverables");tags.replaceChildren(...data.deliverables.map(text=>{const el=document.createElement("span");el.textContent=text;return el;}));
    document.getElementById("service-case").dataset.case=data.case;
    document.getElementById("service-contact").textContent=`聊聊${data.name} ↗`;
    changeTimer=setTimeout(()=>panel.classList.remove("is-changing"),150);
  }
  tabs.forEach((tab,i)=>{
    tab.addEventListener("click",()=>selectService(i));
    tab.addEventListener("keydown",event=>{let next;if(["ArrowDown","ArrowRight"].includes(event.key))next=(i+1)%tabs.length;if(["ArrowUp","ArrowLeft"].includes(event.key))next=(i+tabs.length-1)%tabs.length;if(event.key==="Home")next=0;if(event.key==="End")next=tabs.length-1;if(next!==undefined){event.preventDefault();selectService(next,true);}});
  });
  document.getElementById("service-contact").addEventListener("click",()=>selectInterest(services[serviceIndex].name));
  interestButtons.forEach(button=>button.addEventListener("click",()=>selectInterest(button.dataset.interest)));

  // Pointer-driven project cards. A short click opens a case; a drag just moves it.
  document.querySelectorAll(".v-float").forEach(card=>{
    let state=null,x=0,y=0,skipClick=false;
    card.addEventListener("pointerdown",event=>{if(event.pointerType!=="mouse"||event.button!==0)return;state={px:event.clientX,py:event.clientY,x,y,moved:false};});
    window.addEventListener("pointermove",event=>{
      if(!state)return;
      const dx=event.clientX-state.px,dy=event.clientY-state.py;
      if(Math.hypot(dx,dy)>5)state.moved=true;
      if(!state.moved)return;
      event.preventDefault();
      x=Math.max(-innerWidth*.15,Math.min(innerWidth*.15,state.x+dx));y=Math.max(-100,Math.min(100,state.y+dy));
      card.style.setProperty("--dx",`${x}px`);card.style.setProperty("--dy",`${y}px`);card.style.zIndex="6";
    },{passive:false});
    window.addEventListener("pointerup",()=>{if(!state)return;skipClick=state.moved;state=null;setTimeout(()=>skipClick=false,0);});
    window.addEventListener("pointercancel",()=>{state=null;});
    card.addEventListener("click",event=>{if(skipClick){event.preventDefault();event.stopPropagation();}},true);
    card.addEventListener("keydown",event=>{const offsets={ArrowLeft:[-12,0],ArrowRight:[12,0],ArrowUp:[0,-12],ArrowDown:[0,12]};if(!offsets[event.key])return;event.preventDefault();x=Math.max(-120,Math.min(120,x+offsets[event.key][0]));y=Math.max(-100,Math.min(100,y+offsets[event.key][1]));card.style.setProperty("--dx",`${x}px`);card.style.setProperty("--dy",`${y}px`);});
  });

  const track=document.getElementById("work-track"),cards=[...track.children];
  const prev=document.getElementById("work-prev"),next=document.getElementById("work-next");
  const workStep=()=>cards[0].getBoundingClientRect().width+parseFloat(getComputedStyle(track).gap);
  const scrollWork=direction=>track.scrollBy({left:direction*workStep(),behavior:reduced.matches?"instant":"smooth"});
  prev.addEventListener("click",()=>scrollWork(-1));next.addEventListener("click",()=>scrollWork(1));
  track.addEventListener("keydown",event=>{if(event.target!==track)return;if(event.key==="ArrowRight"||event.key==="ArrowLeft"){event.preventDefault();scrollWork(event.key==="ArrowRight"?1:-1);}});
  let scrollFrame;
  function updateWork(){
    cancelAnimationFrame(scrollFrame);scrollFrame=requestAnimationFrame(()=>{
      const max=track.scrollWidth-track.clientWidth,atEnd=track.scrollLeft>=max-3;
      const index=atEnd?cards.length:Math.min(cards.length,Math.round(track.scrollLeft/workStep())+1);
      document.getElementById("work-count").textContent=`${String(index).padStart(2,"0")} / 06`;
      prev.disabled=track.scrollLeft<3;next.disabled=atEnd;
    });
  }
  track.addEventListener("scroll",updateWork,{passive:true});window.addEventListener("resize",updateWork);updateWork();
  let drag=null,suppressWorkClick=false;
  track.addEventListener("pointerdown",event=>{if(event.pointerType!=="mouse"||event.button!==0)return;drag={x:event.clientX,start:track.scrollLeft,moved:false};});
  window.addEventListener("pointermove",event=>{if(!drag)return;const dx=event.clientX-drag.x;if(Math.abs(dx)>6)drag.moved=true;if(drag.moved){event.preventDefault();track.classList.add("is-dragging");track.scrollLeft=drag.start-dx;}},{passive:false});
  window.addEventListener("pointerup",()=>{if(!drag)return;suppressWorkClick=drag.moved;drag=null;track.classList.remove("is-dragging");setTimeout(()=>suppressWorkClick=false,0);});
  window.addEventListener("pointercancel",()=>{drag=null;track.classList.remove("is-dragging");});
  track.addEventListener("click",event=>{if(suppressWorkClick){event.preventDefault();event.stopPropagation();}},true);
  document.querySelector("[data-open-ai]").addEventListener("click",()=>{
    const trigger=document.querySelector('[data-view="media"]');trigger.click();
    document.querySelector("[data-ai-video]")?.click();
  });

  // A normal looping video replaces the original expensive per-frame scroll seeking.
  const video=document.getElementById("hero-video"),motion=document.getElementById("motion-toggle");
  let manuallyPaused=false,heroVisible=true;
  function syncMotion(){const playing=!video.paused;motion.setAttribute("aria-pressed",String(playing));motion.setAttribute("aria-label",playing?"暂停背景动画":"播放背景动画");motion.querySelector("span").textContent=playing?"暂停 Ⅱ":"播放 ↗";}
  async function playVideo(){if(!video.src){video.src=video.dataset.src;video.load();}try{await video.play();}catch{}syncMotion();}
  motion.addEventListener("click",()=>{if(video.paused){manuallyPaused=false;playVideo();}else{manuallyPaused=true;video.pause();}});
  video.addEventListener("play",syncMotion);video.addEventListener("pause",syncMotion);
  new IntersectionObserver(([entry])=>{heroVisible=entry.isIntersecting;if(!heroVisible)video.pause();else if(!manuallyPaused&&!reduced.matches&&video.src&&!document.hidden)playVideo();},{threshold:.1}).observe(document.querySelector(".v-hero"));
  document.addEventListener("visibilitychange",()=>{if(document.hidden)video.pause();else if(heroVisible&&!manuallyPaused&&!reduced.matches&&video.src)playVideo();});
  reduced.addEventListener("change",()=>{if(reduced.matches)video.pause();});
  if(!reduced.matches&&!navigator.connection?.saveData&&innerWidth>=680){const start=()=>setTimeout(()=>{if(heroVisible&&!document.hidden)playVideo();},250);if(document.readyState==="complete")start();else window.addEventListener("load",start,{once:true});}

  const form=document.getElementById("project-form"),status=document.getElementById("form-status");
  const brief=()=>{const values=new FormData(form);return `你好 Kris，\n\n我想聊聊${selected}合作。\n称呼 / 公司：${String(values.get("name")||"暂未填写").trim()}\n\n项目背景与需求：\n${String(values.get("brief")||"").trim()}\n\n期待与你沟通。`;};
  async function copy(text,element,message){
    try{if(!navigator.clipboard?.writeText)throw new Error("Clipboard unavailable");await navigator.clipboard.writeText(text);element.textContent=message;}
    catch{element.textContent="请手动复制：";const field=document.createElement("textarea");field.value=text;field.readOnly=true;field.setAttribute("aria-label","需要复制的内容");field.style.cssText="width:100%;padding:10px;color:#20211f;background:#f1f0ed;display:block;margin-top:10px;font:inherit";element.append(field);field.focus();field.select();}
  }
  document.getElementById("copy-wechat").addEventListener("click",()=>copy("kristy110yuanyuan",document.getElementById("copy-status"),"微信号已复制：kristy110yuanyuan"));
  document.getElementById("open-inquiry").addEventListener("click",()=>{status.textContent="";inquiry.showModal();});
  document.querySelector(".v-inquiry-close").addEventListener("click",()=>inquiry.close());
  inquiry.addEventListener("click",event=>{if(event.target!==inquiry)return;const r=inquiry.getBoundingClientRect();if(event.clientX<r.left||event.clientX>r.right||event.clientY<r.top||event.clientY>r.bottom)inquiry.close();});
  inquiry.addEventListener("close",()=>document.getElementById("open-inquiry").focus());
  document.getElementById("copy-brief").addEventListener("click",()=>{if(form.reportValidity()&&document.getElementById("project-brief").value.trim())copy(brief(),status,"需求已复制，可以通过微信或邮件发送。");});
  form.addEventListener("submit",event=>{event.preventDefault();if(!document.getElementById("project-brief").value.trim())return;status.textContent="请在邮件应用确认并发送。未打开时，可复制需求通过微信联系。";location.href=`mailto:554332044kris@gmail.com?subject=${encodeURIComponent(`项目合作｜${selected}`)}&body=${encodeURIComponent(brief())}`;});
  document.getElementById("copyright-year").textContent=String(new Date().getFullYear());
})();
