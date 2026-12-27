(async function(){
 'use strict';
 const $=id=>document.getElementById(id),canvas=$('world'),T=window.THREE,sound=window.ShipSound;
 const cfg=window.__ORISON_CONFIG__||{};
 const {sin,cos,min,max,hypot,atan2,round,abs,PI}=Math;
 const cap=(n,a,b)=>max(a,min(b,n)),wrap=a=>atan2(sin(a),cos(a));
 const keys=new Set(),touch=true;
 const PREFS_KEY='orison.echo.mobile.prefs.1';
 const prefs={touchSense:10,invertY:false,brightness:105,steady:false,guideWay:true,graphics:0};
 try{
   const raw=JSON.parse(localStorage.getItem(PREFS_KEY)||'null');
   if(raw&&typeof raw==='object')Object.assign(prefs,raw);
 }catch(_){}
 function savePrefs(){
   try{localStorage.setItem(PREFS_KEY,JSON.stringify(prefs))}catch(_){}
 }
 function buzz(ms=14){try{navigator.vibrate?.(ms)}catch(_){}}

 const img={};
 let loaded=0;
 const setProgress=(k,sub)=>{
   $('line').firstElementChild.style.width=min(100,k)+'%';
   if(sub)$('loadSub').textContent=sub;
 };

 async function fetchJSON(url){
   const r=await fetch(url);
   if(!r.ok)throw new Error('资源加载失败 ('+r.status+'): '+url);
   return r.json();
 }

 try{
   const texEntries=cfg.textures||{};
   const texKeys=Object.keys(texEntries);
   const totalSteps=texKeys.length+3;
   const stepDone=label=>{loaded++;setProgress(8+Math.round(loaded/totalSteps*76),label)};

   const texPromises=texKeys.map(async n=>{
     const tex=await new T.TextureLoader().loadAsync(texEntries[n]);
     if(n!=='orbit')tex.wrapS=tex.wrapT=T.RepeatWrapping;
     tex.anisotropy=2;
     img[n]=tex;
     stepDone('载入贴图 ('+loaded+'/'+totalSteps+')');
   });
   const illumPromise=fetchJSON(cfg.data.illum).then(d=>{stepDone('载入光照遮挡图');return d});
   const probePromise=fetchJSON(cfg.data.probe).then(d=>{stepDone('载入舱室间接光场');return d});
   const millPromise=fetchJSON(cfg.data.mill).then(d=>{stepDone('载入金属表面细节');return d});

   const [,illum,probe,mill]=await Promise.all([Promise.all(texPromises),illumPromise,probePromise,millPromise]);
   const bake=illum;
   bake.probes=probe;
   bake.mill=mill;
   bake.bricks=null; // Deferred on mobile until user enables ray-traced reflections

   $('loadText').textContent='正在校准移动渲染管线';
   setProgress(88,'初始化三维舱体与声场');
   await new Promise(resolve=>setTimeout(resolve,30));

   img.lightCache=await prepareShipLight(T,bake);
   const view=orisonView(T,canvas,img),land=view.land,hunt=makePursuit(land),b=hunt.beast;
   setProgress(96,'准备进入九号甲板');

   // Apply persisted mobile preferences
   $('touchSense').value=String(prefs.touchSense);
   $('touchSenseVal').textContent=(prefs.touchSense/10).toFixed(1)+'×';
   $('invertY').checked=!!prefs.invertY;
   $('brightness').value=String(prefs.brightness);
   view.setBrightness(prefs.brightness/100);
   $('steady').checked=!!prefs.steady;
   $('guideWay').checked=prefs.guideWay!==false;
   $('ray').checked=false;
   view.setTracing(false);

   // Audio unlock on first gesture + state indicator
   let audioUnlocked=false;
   function unlockAudio(){
     if(sound?.unlock){
       const ok=sound.unlock();
       if(ok)audioUnlocked=true;
     }
     syncAudioUI();
   }
   for(const ev of ['pointerdown','touchstart','click']){
     window.addEventListener(ev,unlockAudio,{capture:true,passive:true});
   }

   const book=flightPlan(land),story=land.story,rooms=book.sectors,diary=book.pages;
   const p={},logs=book.logs;
   const stick={x:0,y:0,id:null,cx:0,cy:0,maxR:44};
   const look={id:null,x:0,y:0};
   story.logs=logs;
   const station=shipStation($,book,img,sound,completed,()=>play(false));
   const films=cinematic(T,view,img,$,sound);
   let nextRoute=0,flashWait=0,lastHit=false,lost=false,operate=null,resumed=false,cut=null;
   let bricksLoading=false,bricksReady=false;
   const perkNames={pulse:'脉冲电容',silent:'静音鞋底',relay:'诱饵增幅器'};
   let sidePath='',sidePick=null;

   function sideGoal(){
      if(!sidePath||quick||!story.open)return null;
      if(sidePath==='upgrade'&&logs.size>=2&&!story.gear){
        return {id:'workshop',zone:'中继站',num:'＋',title:'选装设备',hint:'在 R–17 领取一项装备改装'}
      }
      if(!sidePick||logs.has(sidePick.type)){
         const options=land.objects.filter(o=>diary[o.type]&&!logs.has(o.type));
         let nearest=null,score=1e6;
         for(let o of options){
            let line=hunt.trailTo(p,o);if(!line.length)continue;
            let d=0;for(let i=1;i<line.length;i++)d+=dist(line[i-1],line[i]);
            if(d<score){score=d;nearest=o}
         }
         sidePick=nearest
      }
      if(!sidePick){sidePath='';return null}
      const id=sidePick.type,zone=rooms[land.zone(round(sidePick.x/land.S),round(sidePick.z/land.S))];
      return {id,zone,num:'＋',title:sidePath==='upgrade'?'回收记录 '+logs.size+'/2':'全员档案 '+logs.size+'/7',
         hint:zone+' · 寻找'+diary[id][0].split('　')[0]+'留下的记录'}
   }
   const onCourse=()=>sideGoal()||book.active();
   function routeTag(){
      $('extra').hidden=quick||!story.open||Boolean(story.gear&&logs.size===7);
      $('extra').textContent=sidePath?'回主线':story.gear?'查记录':'查改装';
      $('destination').textContent=onCourse().zone+' · '+onCourse().title+' ／ 记录 '+logs.size+' / 7';
   }
   function chooseTrail(){
      if(!story.open||quick||state!=='map')return;
      sidePath=sidePath?'':story.gear?'archive':'upgrade';sidePick=null;
      updateRoute(true);routeTag();drawSchematic($('map'),land,p,phase,time)
   }
   function upgrade(k){
      if(!perkNames[k]||logs.size<2||story.gear||quick||!story.open)return;
      story.gear=k;
      if(k==='relay')charges+=4;
      if(k==='pulse')flashWait=0;
      sidePath='';sidePick=null;story.navigation=null;nextRoute=0;
      remember();play(false);sound.cue('unlock');
      notice('已安装 · '+perkNames[k]+'\n'+(k==='pulse'?'闪光充电时间减半':k==='silent'?'奔跑更持久，脚步更轻':'声响诱饵 +4 · 作用时间延长'),3.55)
   }

   const seen=id=>story.taken.has(id);
   function updateSlot(){
      const saved=book.saved();
      $('returning').hidden=!saved;
      $('savedAt').textContent=saved?'第 '+String(saved.ids.length+1).padStart(2,'0')+' 节 · '+book.titles[saved.ids.length]+' '+dateText(saved.time):'';
      $('endingProgress').textContent='结局 '+book.finished()+' / 3';
   }
   function updateRoute(force=false){
      if(!force&&nextRoute>time&&story.navigation)return;
      const active=onCourse(),target=book.get(active.id);
      const line=hunt.trailTo(p,target);
      if(!line.length)line.push({x:p.x,z:p.z});
      line.push({x:target.fx,z:target.fz});
      let left=0;
      for(let i=1;i<line.length;i++)left+=dist(line[i-1],line[i]);
      story.navigation={target,line,left,title:active.num+' '+active.zone};
      nextRoute=time+.42;
   }
   function guide(){
     if(!$('guideWay').checked||p.hidden||cinema||p.peek>.2){$('waypoint').hidden=true;return}
     updateRoute();
     const {line,target,left}=story.navigation;
     let i=1;while(i<line.length-1&&dist(line[i],p)<.89)i++;
     $('waypoint').hidden=near===target;
     $('azimuth').style.transform='rotate('+orient(line[i])+'rad)';
     quiet($('distance'),Math.max(1,Math.round(left))+'m');
   }
   function waiting(id){
     const q=book.byId[id];
     const percent=Math.floor(100*(story.progress[id]||0));
     return '按住 '+q.verb+' '+percent+'%';
   }
   function label(o){
     const id=o.type;
     if(p.hidden)return '离开柜子';
     if(id==='hide')return '躲进柜子';
     if(id==='workshop')return story.gear?'已装配 · '+perkNames[story.gear]:logs.size>=2?'选择装备改装':'需记录 '+logs.size+'/2';
     if(id==='cache')return o.taken?'维修箱已空':'补充诱饵';
     if(diary[id])return logs.has(id)?'重读记录':'读取船员记录';
     if(seen(id))return book.byId[id].done;
     if(!book.allowed(id))return '未解锁 ／ 先'+book.active().title;
     if(id==='exit'&&p.equalise<1)return '等待舱压平衡';
     if(id==='cold'||id==='heat')return waiting(id);
     return book.byId[id]?.verb||'查看';
   }
   function shortActLabel(o){
     if(p.hidden)return ['出来','离开柜子'];
     if(!o)return ['交互','靠近目标'];
     const id=o.type;
     if(id==='hide')return ['躲藏','绿灯柜'];
     if(id==='cache')return o.taken?['已空','维修箱']:['补给','诱饵 +2'];
     if(id==='workshop')return logs.size>=2&&!story.gear?['改装','R-17']:['终端',logs.size+'/2'];
     if(diary[id])return ['记录',logs.has(id)?'重读':'拾取'];
     if(id==='cold'||id==='heat'){
       if(seen(id))return ['已关','阀门'];
       if(!book.allowed(id))return ['未解锁','阀门'];
       const pct=Math.floor(100*(story.progress[id]||0));
       return ['按住转',pct>0?pct+'%':'转动手轮'];
     }
     if(id==='exit')return p.equalise>=1?['登艇','立即撤离']:['等待','舱压平衡'];
     if(seen(id))return ['已完',book.byId[id]?.done?.slice(0,4)||'完成'];
     if(!book.allowed(id))return ['锁定','按路线'];
     return [book.byId[id]?.verb?.slice(0,4)||'操作','点击'];
   }

   let state='start',phase,time,duration,hurt,stam,spent,runWait,scan,pingAt,decoy,charges,near,hiddenAt,
       seenBefore,notifyUntil,wakeAt,vents,flare,muted=false,quality=.66,depart=0,startPose,
       range,bearing,renderMode=prefs.graphics||0,cinema=false,quick=false,intro=0,motionReduced=!!prefs.steady,
       last=0,avg=18,secs=0,flashBack=false,inputAt=0,mapPaint=0;
   const dateText=s=>String(Math.floor(s/60)).padStart(2,'0')+'′'+String(Math.floor(s%60)).padStart(2,'0')+'″';
   const dist=(a,b)=>hypot(a.x-b.x,a.z-b.z);
   const orient=o=>wrap(p.yaw+(p.back||0)-atan2(p.x-o.x,p.z-o.z));

   // Sonar & hull knock: short tap toggles radar; hold >= 0.69s knocks twice.
   const taps=[0,.216,4.216,4.47,4.946];
   let holdQ=0,signal=null,silence=0,helpPing=0,echoShown=false,radarPointerId=null,radarTriggeredKnock=false;
   function knock(dt){
      silence=max(0,silence-dt);helpPing=max(0,helpPing-dt);
      const holdingRadar=keys.has('Q')||radarPointerId!==null;
      if(p.hidden||!holdingRadar){
        holdQ=0;
        $('radarArc').style.strokeDashoffset='100';
      }else if(holdQ>=0){
        holdQ+=dt;
        $('radarArc').style.strokeDashoffset=String(max(0,100-holdQ/.69*100));
        if(holdQ>=.69){
          holdQ=-1;radarTriggeredKnock=true;
          $('radarArc').style.strokeDashoffset='0';
          if(silence<=0){
            scan=true;signal={t:0,i:0,origin:{x:p.x,z:p.z}};silence=14.9;helpPing=0;pingAt=time+7.25;
            buzz(22);
          }else if(!signal){
            notice('振子冷却 · '+Math.ceil(silence)+' 秒',1.3);
          }
        }
      }
      p.relay=false;
      if(!signal)return;
      signal.t+=dt;
      while(signal.i<taps.length&&signal.t>=taps[signal.i]){
        let m=signal.i++;
        if(m<2){
          sound.cue('tapHull',-.2);
          p.slam=max(.079,p.slam);
          if(m===1)hunt.resonator(signal.origin);
        }else{
          const src=b.live?b:book.get('seal');
          sound.cue(m===4?'echoLast':dist(p,src)>17?'echoFar':'echoNear',sin(orient(src)));
          p.kick=max(.19,p.kick);
          buzz(12);
        }
      }
      if(signal.t>7.27){signal=null;return}
      p.relay=signal.i>=3&&b.live;
   }
   function listenHUD(){
     const c=$('contact'),arrow=$('sourceAngle');
     const prep=holdQ>.12&&!signal&&silence<=0;
     c.hidden=cinema||(!signal&&!prep&&(!scan||helpPing<=0))||p.peek>.222;
     if(c.hidden)return;
     const n=signal?.i||0,ret=n>=3,src=b.live?b:book.get('seal');
     c.className=ret?'reply':'';
     const a=orient(src),d=dist(p,src);
     const way=['前方','右前','右侧','右后','身后','左后','左侧','左前'][(round(a*4/PI)+8)%8];
     arrow.hidden=!ret;arrow.style.transform='rotate('+a+'rad)';
     let caption=prep?'继续按住敲击 · 它会听见':signal?
       (ret?b.live?way+' '+d.toFixed(1)+'m':way+' 隔离井':n<2?'敲击舱壁':'监听回声 '+max(0,4.216-signal.t).toFixed(1)+'s'):
       (silence>0?'振子冷却 '+Math.ceil(silence)+'s':'长按「雷达」敲两下');
     quiet($('query'),ret?'RX / 回声':signal||prep?'TX / 舱壁传导':'SONAR / 扫描仪');
     quiet($('echoText'),caption);
     quiet($('taps'),ret?'●'.repeat(n-2)+'·'.repeat(5-n):signal?'●'.repeat(n)+'·'.repeat(2-n):'··');
     let progress=prep?holdQ/.69:ret?(7.27-signal.t)/3.054:signal?signal.t/4.216:1;
     $('seismic').style.transform='scaleX('+cap(progress,0,1)+')';
   }

   function resetStickVisual(){
     stick.id=null;stick.x=stick.y=0;
     const w=$('walk');
     w.classList.remove('active','sprinting');
     w.style.left='';w.style.top='';w.style.bottom='';
     w.firstElementChild.nextElementSibling.nextElementSibling.style.transform='';
   }
   function release(){
      holdQ=0;operate=null;keys.clear();
      look.id=null;radarPointerId=null;radarTriggeredKnock=false;
      $('radarArc').style.strokeDashoffset='100';
      $('actArc').style.strokeDashoffset='100';
      resetStickVisual();
   }
   function reset(){
      signal=null;helpPing=holdQ=silence=0;p.relay=echoShown=false;$('contact').hidden=true;
      intro=0;quick=lost=resumed=lastHit=false;sidePick=null;sidePath='';nextRoute=flashWait=p.flash=0;station.reset();book.reset(false,'normal');story.navigation=cut=null;
      Object.assign(p,{x:.72,z:34.32,eye:1.62,yaw:.711,pitch:.014,step:0,speed:0,back:0,tilt:0,peek:0,swivel:1,fear:0,stress:0,pulse:0,heart:0,kick:0,slam:0,impulse:0,near:0,side:0,equalise:-1,crouch:false,hidden:false,hideView:null,light:false});
      hunt.reset();release();logs.clear();for(const o of land.objects)o.taken=false;
      duration=phase=runWait=flare=notifyUntil=vents=time=0;cinema=false;
      wakeAt=Infinity;depart=0;stam=1;spent=scan=seenBefore=false;pingAt=0;
      decoy=hiddenAt=near=null;p.seized=false;charges=3;hurt=-1;range=100;bearing=0;
      $('news').hidden=$('vanes').hidden=true;
      $('resources').textContent='';$('task').textContent='';$('route').textContent='';
   }
   function change(next){
      state=next;
      $('tools').hidden=state!=='start'&&state!=='paused'&&state!=='help';
      $('start').hidden=state!=='start';
      $('hud').hidden=state!=='play';
      $('menu').hidden=!['paused','help','result'].includes(next);
      $('chart').hidden=next!=='map';
      $('movie').hidden=next!=='film';
      $('terminal').hidden=next!=='terminal';
      if(next==='start')updateSlot();
      $('vanes').hidden=!p.hidden||state!=='play';
      document.body.className=next+' mobile-app';
      if(state!=='play')release();
      if(['paused','help','start','map'].includes(state))sound.pause(true);
      syncAudioUI();
      last=performance.now();
   }
   function notice(message,forSec=3.6){
      $('news').textContent=message;$('news').hidden=false;notifyUntil=time+forSec;
   }
   function play(newRun,skip=false,loadSave=false){
      unlockAudio();
      if(newRun){
        reset();quick=skip;
        book.reset(quick,$('difficulty').value==='story'?'story':'normal');
        if(loadSave){
          const q=book.restore(p);
          if(q){
            duration=q.time;charges=q.charges;phase=seen('seal')?2:seen('power')?1:0;
            if(phase)hunt.resumePatrol(p,phase===2);
            if(phase===2)charges=max(1,charges);
            $('difficulty').value=story.mode;resumed=true;land.story.forceDoors=true
          }
        }
      }
      change('play');sound.start(newRun,quick);inputAt=performance.now();
      if(newRun&&quick){
         phase=2;stam=1;flare=.72;charges=2;
         intro=motionReduced?0:.84;
         Object.assign(p,{x:34.14,z:6.51,yaw:PI,pitch:-.076,light:true,peek:intro?1:0,back:intro?PI:0,stress:.74,fear:.72});
         hunt.pursuitStart(p);range=dist(p,b);bearing=orient(b);
         sound.cue('alarm');gui();
         notice('左摇杆推到底直冲圆窗气闸 · 绿灯后点「登艇」\n按住「回头」看身后 · 可用「闪光」「诱饵」脱身',4.2);
      }else if(newRun){
         if(resumed){sound.cue('pickup');notice('航程已恢复 · '+onCourse().title,3);gui()}
         else movie('arrival');
      }
   }
   function begin(){
      if(state==='paused')play(false);
      else if(state==='result')play(true,quick,!quick&&lost&&!!book.saved());
      else if(state==='help'||state==='start')play(true,false,state==='start'&&!!book.saved());
   }
   function movie(name){
     const late=state==='terminal';
     change('film');
     cut=films.open(name,story);
     if(late){sound.start(false)}
   }
   function leaveFilm(){
     if(state!=='film'||!cut)return;
     const kind=cut.name;cut=null;films.stop();
     if(kind==='trailer'){reset();change('start');lastTitle=-500;return}
     if(kind==='departure'){finish(true);return}
     play(false);
     if(kind==='arrival'){
        sound.cue('door');
        notice('左半屏摇杆移动、推到底奔跑 · 右半屏滑动转向\n靠近物体点「交互」 · 右上角查地图与记录',5.5);
     }
     if(kind==='power'){wakeAt=time+1.2;notice('隔离失效 · 别沿原路返回\n10 米内正对它点「闪光」可争取两秒',4)}
     if(kind==='tape')notice('找到母带 ／ 前往通信台',3);
     if(kind==='radio')notice('关闭蓝色和红色手轮 ／ 顺序不限',4);
     if(kind==='seal'){flare=1;sound.cue('alarm');notice('逃生艇已解锁 ／ 经 E3 向西撤离',3.5)}
     gui()
   }
   function menu(help=false){
      if(!help&&state!=='play'&&state!=='map')return;
      change(help?'help':'paused');
      $('heading').textContent=help?'触屏指南与设置':'已暂停';
      $('keylist').hidden=false;
      $('summary').textContent=help?'跟随路标找回妹妹的母带。闪光必须对准追踪者，利用拐角、诱饵、落闸与绿灯柜脱身。':onCourse().zone+' · '+onCourse().title+' ／ 记录 '+logs.size+' / 7';
      $('resume').textContent=help?'进入九号甲板':'继续探索';
      $('leave').hidden=false;
      refreshQuality();
   }
   function finish(won){
      lost=!won;
      sound.cue(won?'win':'lose');change('result');
      $('keylist').hidden=true;
      let [heading,ending]=won?(quick?['脱离母舰','气闸闭合。你逃出了九号甲板。']:book.result()):
        ['生命信号中断',lastHit?'冲刺时它来不及转向。听到嘶声后横向避让，\n或朝它点「闪光」再转入岔路。':'它会追逐脚步和手电光束。\n过弯后抛「诱饵」，关手电并开启「蹲行」。'];
      $('heading').textContent=heading;
      $('summary').textContent=ending+'\n\n'+(quick?'追逐用时 ':'航行用时 ')+dateText(duration)+(quick?'':' · 记录 '+logs.size+'/7 · 结局 '+book.finished()+'/3');
      $('resume').textContent=quick?'再次追逐':won?'再次登舰':book.saved()?'从存档继续':'重新尝试';
      $('leave').hidden=false;
   }
   function map(){
      if(state==='map'){play(false);return}
      if(state!=='play')return;
      sound.cue('log');change('map');updateRoute(true);
      routeTag();
      drawSchematic($('map'),land,p,phase,time);mapPaint=0;
      const scroller=$('mapScroll');
      if(scroller.classList.contains('zoomed')){
        const frac=cap((p.x+17)/90,0,1);
        scroller.scrollLeft=Math.max(0,(scroller.scrollWidth-scroller.clientWidth)*frac);
      }
   }
   function journal(id='summary'){
      if(!['map','play'].includes(state))return;
      change('terminal');sound.start(false);sound.cue('log');station.open(id);
   }
   function remember(){
      if(!quick&&!p.hidden)book.save(p,duration,charges)
   }
   function completed(id,choice=''){
      if(id==='workshop'){upgrade(choice);return}
      if(!book.allowed(id)||seen(id))return;
      story.taken.add(id);story.progress[id]=1;
      story.navigation=null;nextRoute=0;
      if(id==='power'){
         phase=1;hunt.spawn(p);flare=.43;sound.cue('power')
      }else if(id==='key'){
         story.open=true;story.t0=time;sound.cue('door');sound.cue('pickup');
         notice('右舷隔离门开启 · 穿过后可点顶部落闸\n地图新增支线 ／ 中继站装备改装',4.8)
      }else if(id==='tape'){
         sound.cue('pickup');hunt.breach(p,3)
      }else if(id==='radio'){
         sound.cue('unlock');hunt.breach(p,4)
      }else if(id==='heat'||id==='cold'){
         sound.cue('unlock');flare=.29;buzz(26);
         if(b.live&&range<6.6&&hunt.clear(p,b))hunt.blind({...p,yaw:atan2(p.x-b.x,p.z-b.z),back:0});
         hunt.siren(p.x,p.z);
         if(seen('heat')&&seen('cold')){notice('管线已排空 · 前往隔离井',3.4);hunt.breach(p,7)}
         else notice(book.byId[id].done+' · 还剩一道阀门',2.3)
      }else if(id==='seal'){
         story.signal=choice;phase=2;stam=1;spent=false;flashWait=0;charges=max(2,charges);
         hunt.resumePatrol(p,true,{x:72.6,z:17.2});
         sound.cue('power')
      }else{
         sound.cue('pickup');notice('取出熔芯 ／ 前往动力舱',3)
      }
      remember();
      if(['tape','radio','seal','power'].includes(id))movie(id);
      else gui()
   }
   function discharge(){
      if(p.hidden||flashWait>0){sound.cue('deny');notice('闪光充电中 · '+Math.ceil(flashWait)+'s',1.3);return}
      flashWait=(story.mode==='story'?10:16)*(story.gear==='pulse'?.5:1);
      p.flash=1;flare=.74;sound.cue('arc');buzz(24);
      if(hunt.blind(p)){notice('它被闪光逼退了 · 快走',1.8);p.kick=.24}
      else {hunt.siren(p.x,p.z);notice('闪光已释放 · 注意周围动静',1.6)}
   }
   function nearestDoor(){
      if(!story.open||quick||p.hidden||p.peek>.94)return 0;
      const lane=round(p.z/16.8);
      return (lane>=0&&lane<3&&abs(p.x-36.4)<5.57&&abs(p.z-16.8*lane)<2.677)?lane+1:0
   }
   function shutGate(){
      if(!story.open||quick||story.bulk)return;
      const lane=nearestDoor(),z=16.8*(lane-1);
      if(!lane){notice('靠近 E1、E2 或 E3 后才能落闸',1.5);return}
      if(story.gateLock>0){notice('压缩泵蓄压中 · '+Math.ceil(story.gateLock)+'s',1.37);return}
      if(abs(p.x-36.4)<.84||b.live&&!b.inDuct&&abs(b.x-36.4)<.91&&abs(b.z-z)<2.91){
        sound.cue('deny');notice('门槛上有障碍 · 继续向前',1.07);return
      }
      const gate=story.bulk={x:36.4,z,lane,age:0,remaining:6.64,bolt:0,breakIn:0,shock:0,impact:0};
      story.gateLock=18;nextRoute=0;sound.cue('door',sin(orient(gate)));buzz(20);
      notice('E'+lane+' 紧急落闸 ／ 短暂隔离',1.43)
   }
   function tickGate(dt){
      story.gateLock=max(0,story.gateLock-dt);
      const g=story.bulk;if(!g)return;
      const old=g.remaining;g.age+=dt;g.remaining=max(0,old-dt);
      g.shock*=Math.exp(-15*dt);
      g.bolt=min(1,g.age/.291,g.remaining/.483);
      if(g.age>=.3&&g.age-dt<.3){p.kick=.35;sound.cue('slam',sin(orient(g)))}
      if(g.impact){
        const pan=sin(orient(g));
        if(g.impact===3){sound.cue('grate',pan);notice('门闩断裂 ／ 快离开',1.41)}
        sound.cue('slam',pan);p.kick=max(p.kick,g.impact===3?.563:.31);g.impact=0
      }
      if(old>=.451&&g.remaining<.451)sound.cue('door',sin(orient(g)));
      if(g.remaining<=0){story.bulk=null;nextRoute=0}
   }
   function doorHUD(){
      const n=nearestDoor(),g=story.bulk,slot=$('lockGate');
      slot.hidden=cinema||(!n&&!g)||p.hidden;
      if(slot.hidden)return;
      const jam=story.gateLock>0;
      slot.className=g?'bolted':jam?'depleted':'';
      const text=g?('E'+g.lane+' '+(g.breakIn>0?'受到撞击':'已封锁')+' '+g.remaining.toFixed(1)+'s'):
         jam?'闸门蓄压 '+Math.ceil(story.gateLock)+'s':abs(p.x-36.4)<.84?'离开门槛后可落闸':'点击封闭 E'+n+' ／ 6s';
      quiet(slot,text)
   }
   function winding(dt){
      if(!operate){$('actArc').style.strokeDashoffset='100';return}
      const id=operate.type;
      if(!keys.has('E')&&!keys.has('Operate')||target()!==operate||seen(id)||!book.allowed(id)){
        operate=null;$('actArc').style.strokeDashoffset='100';return
      }
      const old=story.progress[id]||0,q=story.progress[id]=min(1,old+dt/(story.mode==='story'?1.7:2.41));
      $('actArc').style.strokeDashoffset=String(max(0,100-q*100));
      if(old<.12&&q>=.12){
        story.jet={at:time,id,x:p.x,z:p.z};sound.cue('vent');p.kick=.21;buzz(18);
        notice('高压排气 ／ 继续按住转动手轮',1.48)
      }
      if(Math.floor(old*9)!==Math.floor(q*9)){sound.cue('ratchet');buzz(8)}
      if(q>=1){operate=null;$('actArc').style.strokeDashoffset='100';completed(id)}
   }
   function target(){
      if(p.hidden)return hiddenAt;
      if(p.peek>.18)return null;
      let best=Infinity,item=null;
      for(let o of land.objects){
         const d=hypot(o.fx-p.x,o.fz-p.z);
         if(d>(o.type==='exit'?2.95:2.48)||!hunt.clear(p,o))continue;
         const a=abs(orient(o));
         if(a>1.28&&d>.74)continue;
         if(d+a<best){best=d+a;item=o}
      }
      return item;
   }
   function use(){
      const o=target();
      if(p.hidden){
        p.hidden=false;p.hideView=null;$('vanes').hidden=true;
        p.light=flashBack;p.crouch=true;hiddenAt=null;sound.cue('hide');buzz(14);
        notice('已离开藏身柜 · 蹲行中',1.7);return
      }
      if(!o){notice('靠近并面向终端、工作台或绿灯柜',1.6);return}
      if(o.type==='hide'){
        if(b.seen||b.live&&dist(p,b)<2.9&&hunt.clear(p,b)){
          sound.cue('deny');notice('它看见你了，先绕开它的视线',2);return
        }
        hiddenAt=o;p.hidden=true;p.speed=0;p.crouch=false;
        flashBack=p.light;p.light=false;scan=false;
        p.hideView={x:o.fx+sin(o.rot)*.17,z:o.fz+cos(o.rot)*.17};p.yaw=o.rot+PI;p.pitch=-.02;
        p.x=o.fx+sin(o.rot)*.39;p.z=o.fz+cos(o.rot)*.39;hunt.move(p,0,0);
        $('vanes').hidden=false;sound.cue('hide');buzz(18);
        notice('已躲进柜子 · 保持安静，点「出来」离开',2.4);return
      }
      if(o.type==='cache'){
        if(o.taken){notice('维修箱已空',1.5);return}
        charges+=2;o.taken=true;sound.cue('pickup');buzz(16);notice('找到两枚声响诱饵',2.2);return
      }
      const id=o.type;
      if(id==='workshop'){
        if(story.gear||logs.size<2){notice(story.gear?label(o):'需要两份船员记录 · 地图可点「查改装」追踪',2.32);return}
        journal(id);return
      }
      if(diary[id]){
        if(quick){notice('通行卡已激活 · 尽快前往气闸',1.9);return}
        if(!logs.has(id)){logs.add(id);nextRoute=0;sidePick=null;remember()}
        journal(id);return
      }
      if(!book.allowed(id)||seen(id)){
        sound.cue(seen(id)?'log':'deny');notice(label(o),2);return
      }
      if(['power','radio','seal'].includes(id)){journal(id);return}
      if(['cold','heat'].includes(id)){operate=o;sound.cue('ratchet');buzz(14);return}
      if(id!=='exit'){completed(id);return}
      if(id==='exit'){
        if(p.equalise<1){sound.cue('deny');notice('舱压尚未平衡，留意倒计时',1.52);return}
        sound.cue('unlock');sound.cue('door');p.speed=0;p.light=false;flare=0;scan=false;depart=0;
        p.peek=p.back=0;startPose={...p};p.stress=p.fear=p.heart=p.kick=p.impulse=p.slam=p.tilt=0;change('launch')
      }
   }
   function lure(){
      if(!charges||p.hidden){sound.cue('deny');notice(p.hidden?'柜内无法投掷':'诱饵已耗尽',1.55);return}
      charges--;
      const end={x:p.x,z:p.z};
      let d=0;
      for(let k=.12;k<=10.5;k+=.12){
         const a={x:p.x-sin(p.yaw+p.back)*k,z:p.z-cos(p.yaw+p.back)*k};
         if(!hunt.clear(p,a,.085)||!land.valid(round(a.x/5.6),round(a.z/5.6)))break;
         d=k;Object.assign(end,a);
      }
      decoy={life:(phase===2?4.22:5.86)*(story.gear==='relay'?1.5:1),x:p.x,y:1.26,z:p.z,sx:p.x,sz:p.z,end,air:.17+d*.047,when:time,ring:0};
      sound.cue('pickup');buzz(14);
   }
   function ring(){
      if(!decoy)return;
      const a=decoy,f=cap((time-a.when)/a.air,0,1);
      a.x=a.sx+(a.end.x-a.sx)*f;a.z=a.sz+(a.end.z-a.sz)*f;
      a.y=.09+(p.crouch?.79:1.24)*(1-f)+.62*sin(PI*f);
      if(f>=1&&a.ring===0){
        hunt.bait(a.x,a.z,a.life);a.ring=time+1.82;sound.cue('lure',sin(orient(a)))
      }
      if(time>a.when+a.air+a.life){decoy=null;return}
      if(a.ring&&time>a.ring){a.ring=time+1.82;sound.cue('lure',sin(orient(a)))}
   }

   function syncAudioUI(){
      const path=muted?'M16 9L22 15M16 15L22 9':'M15.5 9Q18 12 15.5 15M18 6Q24 12 18 18';
      $('waves').setAttribute('d',path);
      $('mWaves').setAttribute('d',path);
      const st=sound.getState?sound.getState():'running';
      const needUnlock=!muted&&state==='play'&&st!=='running'&&!audioUnlocked;
      $('mAudioBtn').classList.toggle('needs-unlock',needUnlock);
      $('mAudioBtn').classList.toggle('is-muted',muted);
   }
   function cycleSound(){
      unlockAudio();
      muted=!muted;sound.mute(muted);
      if(!muted&&state==='play')sound.start(false);
      syncAudioUI();
      if(state==='play')notice(muted?'声音已静音':'声音已开启',1.3);
   }
   function fullscreen(){
      if(document.fullscreenElement)document.exitFullscreen().catch(()=>{});
      else document.documentElement.requestFullscreen?.().catch(()=>{});
   }

   const profiles=['自动','高画质','流畅'];
   function chooseMode(mode){
      renderMode=mode;prefs.graphics=mode;savePrefs();
      $('graphics').value=String(mode);$('modeName').textContent=profiles[mode];
      quality=[.66,1.04,.54][mode];avg=18;secs=0;
      view.resize(quality);
      if(state==='paused'||state==='help'){draw(0);refreshQuality()}
      if(state==='play')notice('画质 ／ '+profiles[mode],1.6);
   }
   chooseMode(renderMode);

   $('renderMode').onclick=()=>chooseMode((renderMode+1)%3);
   $('graphics').onchange=e=>chooseMode(Number(e.target.value));
   $('brightness').oninput=e=>{
      prefs.brightness=Number(e.target.value);savePrefs();
      view.setBrightness(prefs.brightness/100);
      if(state==='paused'||state==='help')draw(0)
   };
   $('steady').onchange=e=>{motionReduced=prefs.steady=!!e.target.checked;savePrefs()};
   $('guideWay').onchange=e=>{prefs.guideWay=!!e.target.checked;savePrefs()};
   $('invertY').onchange=e=>{prefs.invertY=!!e.target.checked;savePrefs()};
   $('touchSense').oninput=e=>{
      prefs.touchSense=Number(e.target.value);savePrefs();
      $('touchSenseVal').textContent=(prefs.touchSense/10).toFixed(1)+'×';
   };

   function refreshQuality(){
      if(bricksLoading){$('qualityState').textContent='反射 · 正在载入体素光追数据…';return}
      const r=view.rayMode();
      if(r===2){$('qualityState').textContent='反射 · 体素光追 + 间接光';return}
      if(r===1){$('qualityState').textContent='反射 · 体素光追已启用';return}
      $('qualityState').textContent=$('ray').checked
        ?'反射 · 光追已待命（流畅档或非 WebGL2 下自动暂缓）'
        :'反射 · 移动端省电模式（推荐）';
   }
   $('ray').onchange=async e=>{
      const want=!!e.target.checked;
      if(!want){
        view.setTracing(false);draw(0);refreshQuality();return;
      }
      if(!bricksReady&&!bricksLoading){
        bricksLoading=true;refreshQuality();
        try{
          const packet=await fetchJSON(cfg.data.bricks);
          const tex=await restoreRays(T,packet);
          if(tex&&view.setBricks){view.setBricks(tex);bricksReady=true}
        }catch(err){
          console.warn(err);
          $('ray').checked=false;
          bricksLoading=false;
          $('qualityState').textContent='反射 · 体素数据加载失败，保持基础反射';
          return;
        }
        bricksLoading=false;
      }
      view.setTracing(true);
      if(renderMode===2){chooseMode(0)}
      else{
        if(quality<.68){quality=.72;view.resize(quality)}
        draw(0);refreshQuality();
      }
   };
   $('difficulty').onchange=e=>{
      if(!quick&&state==='paused'){
        story.mode=e.target.value;
        const q=book.saved();if(q){q.mode=story.mode;book.setMode(story.mode)}
      }
   };

   function keyAction(k){
      if(state==='film'){if(['Escape','Space','Enter','E'].includes(k))leaveFilm();return}
      if(state==='terminal'){station.key(k);return}
      if(k==='J'){journal();return}
      if(k==='P'){chooseMode((renderMode+1)%3);return}
      if(state==='play'&&k==='H'){cinema=!cinema;return}
      if(k==='V'){cycleSound();return}
      if(k==='G'){fullscreen();return}
      if(k==='Escape'){
         if(state==='map')map();
         else if(state==='help')change('start');
         else if(state==='paused')play(false);
         else menu();
         return
      }
      if(k==='Enter'){
        if(state==='start'||state==='result'||state==='help'||state==='paused')begin();
        else if(state==='map')map();
        return
      }
      if(k==='M'){map();return}
      if(k==='T'&&state==='map'&&!$('extra').hidden){chooseTrail();return}
      if(state!=='play')return;
      if(k==='E'){use();return}
      if(p.hidden)return;
      if(k==='C'){p.crouch=!p.crouch;buzz(10)}
      if(k==='F'){p.light=!p.light;sound.cue('flashlight');buzz(10)}
      if(k==='Q'){scan=!scan;holdQ=0;pingAt=signal?time+7.27-signal.t:0;helpPing=scan?(echoShown?2.4:5.2):0;echoShown=true;sound.cue('log');buzz(10)}
      if(k==='R')lure();
      if(k==='X')discharge();
      if(k==='Z')shutGate();
   }

   // Title, menu, chart, and HUD quick bindings
   $('enter').onclick=()=>play(true);
   $('jump').onclick=()=>play(true,true);
   $('trailer').onclick=()=>{if(state!=='start')return;unlockAudio();sound.start(true);movie('trailer')};
   $('guide').onclick=()=>menu(true);
   $('leave').onclick=()=>{reset();change('start')};
   $('resume').onclick=begin;
   $('continue').onclick=()=>play(true,false,true);
   $('logbook').onclick=()=>journal();
   $('skipFilm').onclick=leaveFilm;
   $('sound').onclick=cycleSound;
   $('mAudioBtn').onclick=cycleSound;
   $('full').onclick=fullscreen;
   $('close').onclick=map;
   $('extra').onclick=chooseTrail;
   $('mission').onclick=()=>{if(state==='play')map()};
   $('mapZoom').onclick=()=>{
     const sc=$('mapScroll');
     const z=sc.classList.toggle('zoomed');
     $('mapZoom').textContent=z?'适应':'放大';
     if(z){
       const frac=cap((p.x+17)/90,0,1);
       sc.scrollLeft=Math.max(0,(sc.scrollWidth-sc.clientWidth)*frac);
     }
   };

   // Action buttons with pointer capture (except radar which has dedicated short/long press)
   for(let el of document.querySelectorAll('[data-action]')){
     const act=el.dataset.action;
     if(act==='Q')continue;
     el.onpointerdown=e=>{
       e.preventDefault();e.stopPropagation();
       unlockAudio();
       if(act==='E'){keys.add('Operate');el.setPointerCapture?.(e.pointerId)}
       keyAction(act);
     };
     if(act==='E'){
       el.onpointerup=el.onpointercancel=el.onlostpointercapture=()=>keys.delete('Operate');
     }
   }

   // Direct tap/hold on center #prompt triggers E / valve hold
   const promptEl=$('prompt');
   promptEl.onpointerdown=e=>{
     e.preventDefault();e.stopPropagation();
     if(state!=='play')return;
     keys.add('Operate');
     promptEl.setPointerCapture?.(e.pointerId);
     use();
   };
   promptEl.onpointerup=promptEl.onpointercancel=promptEl.onlostpointercapture=()=>keys.delete('Operate');

   // Dedicated Radar button: short press toggles scanner, hold 0.69s knocks hull twice
   const radarBtn=$('radarBtn');
   radarBtn.onpointerdown=e=>{
     e.preventDefault();e.stopPropagation();
     if(state!=='play'||p.hidden)return;
     unlockAudio();
     radarPointerId=e.pointerId;
     radarTriggeredKnock=false;
     holdQ=0;
     radarBtn.classList.add('pressed');
     radarBtn.setPointerCapture?.(e.pointerId);
   };
   const endRadar=e=>{
     if(radarPointerId===null||e.pointerId!==radarPointerId)return;
     radarPointerId=null;
     radarBtn.classList.remove('pressed');
     $('radarArc').style.strokeDashoffset='100';
     if(!radarTriggeredKnock&&state==='play'&&!p.hidden){
       keyAction('Q');
     }
     radarTriggeredKnock=false;
     holdQ=0;
   };
   radarBtn.onpointerup=radarBtn.onpointercancel=radarBtn.onlostpointercapture=endRadar;

   // Rear glance button (hold to look behind while still running forward)
   const rearBtn=$('rear');
   rearBtn.onpointerdown=e=>{
     e.preventDefault();e.stopPropagation();
     keys.add('Space');rearBtn.classList.add('pressed');
     rearBtn.setPointerCapture?.(e.pointerId);
   };
   rearBtn.onpointerup=rearBtn.onpointercancel=rearBtn.onlostpointercapture=()=>{
     keys.delete('Space');rearBtn.classList.remove('pressed');
   };

   // Floating virtual joystick on left zone
   const moveZone=$('moveZone'),walkEl=$('walk'),knobEl=walkEl.querySelector('i');
   function updateStick(clientX,clientY){
     const dx=clientX-stick.cx,dy=clientY-stick.cy;
     const rawLen=hypot(dx,dy),r=stick.maxR;
     const clamped=min(rawLen,r);
     const nx=rawLen>0?dx/rawLen:0,ny=rawLen>0?dy/rawLen:0;
     const frac=rawLen/r;
     stick.x=nx*min(1,frac);
     stick.y=ny*min(1,frac);
     knobEl.style.transform='translate('+(nx*clamped)+'px,'+(ny*clamped)+'px)';
     walkEl.classList.toggle('sprinting',frac>=.84&&!p.crouch&&!spent);
   }
   moveZone.onpointerdown=e=>{
     if(state!=='play'||stick.id!==null)return;
     e.preventDefault();e.stopPropagation();
     unlockAudio();
     stick.id=e.pointerId;
     moveZone.setPointerCapture?.(e.pointerId);
     const zr=moveZone.getBoundingClientRect();
     const size=walkEl.offsetWidth||108;
     const half=size/2;
     stick.maxR=size*.42;
     const localX=cap(e.clientX-zr.left,half+4,zr.width-half-4);
     const localY=cap(e.clientY-zr.top,half+4,zr.height-half-4);
     walkEl.style.left=(localX-half)+'px';
     walkEl.style.top=(localY-half)+'px';
     walkEl.style.bottom='auto';
     walkEl.classList.add('active');
     stick.cx=zr.left+localX;
     stick.cy=zr.top+localY;
     updateStick(e.clientX,e.clientY);
   };
   moveZone.onpointermove=e=>{
     if(e.pointerId!==stick.id)return;
     e.preventDefault();
     updateStick(e.clientX,e.clientY);
   };
   moveZone.onpointerup=moveZone.onpointercancel=moveZone.onlostpointercapture=e=>{
     if(e.pointerId!==stick.id)return;
     resetStickVisual();
   };

   // Touch look anywhere else on canvas (with smooth acceleration curve + adjustable sensitivity)
   function turn(dx,dy){
     if(state!=='play')return;
     p.yaw=wrap(p.yaw-dx);
     const vy=prefs.invertY?-dy:dy;
     p.pitch=cap(p.pitch-vy,p.hidden?-.45:-1.38,p.hidden?.45:1.38);
     if(p.hidden)p.yaw=hiddenAt.rot+PI+cap(wrap(p.yaw-hiddenAt.rot-PI),-.82,.82);
   }
   canvas.onpointerdown=e=>{
     if(state==='film'){leaveFilm();return}
     if(state==='map'){map();return}
     if(state!=='play'||look.id!==null)return;
     unlockAudio();
     look.id=e.pointerId;look.x=e.clientX;look.y=e.clientY;
     canvas.setPointerCapture?.(e.pointerId);
   };
   canvas.onpointermove=e=>{
     if(e.pointerId!==look.id)return;
     const dx=e.clientX-look.x,dy=e.clientY-look.y;
     look.x=e.clientX;look.y=e.clientY;
     const base=(prefs.touchSense/10)*2.85/Math.max(320,Math.min(innerWidth,innerHeight));
     const accel=1+min(.75,hypot(dx,dy)*.018);
     turn(dx*base*accel,dy*base*accel*.86);
   };
   canvas.onpointerup=canvas.onpointercancel=canvas.onlostpointercapture=e=>{
     if(e.pointerId===look.id)look.id=null;
   };

   // Optional keyboard support (if external keyboard attached or testing)
   document.addEventListener('keydown',e=>{
      if(e.ctrlKey||e.metaKey||e.altKey)return;
      const k=e.code.replace(/^Key/,'');
      if(state!=='play'&&state!=='attack'&&state!=='launch'&&state!=='film'){
        if(['INPUT','SELECT'].includes(e.target?.tagName)&&k!=='Escape'&&k!=='Enter')return;
        if(e.target?.tagName==='BUTTON'&&(k==='Space'||k==='Enter'))return;
        if(k==='Tab')return;
      }
      if(['Space','ArrowUp','ArrowDown','ArrowLeft','ArrowRight','Enter','Tab'].includes(k))e.preventDefault();
      if(!e.repeat){keys.add(k);keyAction(k)}
   });
   document.addEventListener('keyup',e=>keys.delete(e.code.replace(/^Key/,'')));
   const down=k=>+keys.has(k);

   // Context loss & visibility protection
   canvas.addEventListener('webglcontextlost',e=>{
     e.preventDefault();
     if(state==='play')menu();
     notice('图形上下文被系统挂起，正在等待恢复…',4);
   },false);
   canvas.addEventListener('webglcontextrestored',()=>{
     view.resize(quality);draw(0);
   },false);
   window.addEventListener('blur',()=>{if(state==='play')menu();release()});
   document.addEventListener('visibilitychange',()=>{
     if(document.hidden&&state==='play')menu();
     else if(!document.hidden)syncAudioUI();
   });
   canvas.addEventListener('contextmenu',e=>e.preventDefault());

   const quiet=(el,s)=>{if(el.textContent!==s)el.textContent=s};
   function syncButtons(){
      // Dynamic primary interact button
      const actBtn=$('actBtn');
      const [lbl,sub]=shortActLabel(near);
      quiet($('actLbl'),lbl);
      quiet($('actSub'),sub);
      actBtn.classList.toggle('can-use',Boolean(near||p.hidden));

      // Flash button
      const flashBtn=$('flashBtn');
      const fWait=flashWait>0;
      quiet($('flashLbl'),fWait?Math.ceil(flashWait)+'s':'闪光');
      quiet($('flashSub'),fWait?'冷却':'就绪');
      flashBtn.classList.toggle('is-dim',fWait||p.hidden);
      flashBtn.classList.toggle('is-on',!fWait&&!p.hidden);

      // Radar button
      const rBtn=$('radarBtn');
      rBtn.classList.toggle('is-on',scan&&!p.hidden);
      rBtn.classList.toggle('is-dim',p.hidden);
      quiet($('radarSub'),silence>0?Math.ceil(silence)+'s':scan?'已开启':'长按敲');

      // Flashlight button
      const lBtn=$('lightBtn');
      lBtn.classList.toggle('is-warm',p.light&&!p.hidden);
      lBtn.classList.toggle('is-dim',p.hidden);
      quiet($('lightSub'),p.light?'开':'关');

      // Crouch button
      const cBtn=$('crouchBtn');
      cBtn.classList.toggle('is-on',p.crouch&&!p.hidden);
      cBtn.classList.toggle('is-dim',p.hidden);
      quiet($('crouchSub'),p.crouch?'蹲行':'站立');

      // Lure button
      const uBtn=$('lureBtn');
      uBtn.classList.toggle('is-dim',!charges||p.hidden);
      quiet($('lureSub'),'×'+charges);

      // Rear button
      $('rear').classList.toggle('is-dim',p.hidden);

      // Log badge
      quiet($('mLogBadge'),logs.size+'/7');
   }

   function gui(){
      let sector=rooms[land.zone(round(p.x/land.S),round(p.z/land.S))];
      const active=onCourse();
      quiet($('sector'),sector||'连接舱');quiet($('task'),active.num+' '+active.title);
      quiet($('route'),phase===2&&p.equalise>=0?(p.equalise<1?'平衡舱压 '+((1-p.equalise)*cycleDuration).toFixed(1)+'s':'气闸就绪 ／ 靠近圆窗登艇'):active.hint);
      quiet($('charge'),(story.gear?perkNames[story.gear]+' · ':'')+(flashWait>0?'闪光 '+Math.ceil(flashWait)+'s':'闪光就绪'));
      $('charge').className=flashWait>0?'wait':'';
      const statusText=p.hidden?'已藏身 · 保持安静':b.stun>0?'它被暂时逼退了':b.stage==='coil'?'它要冲过来了！':b.stage==='rush'?'闪开！':b.seen?'已暴露 · 脱离视线':b.live&&range<11?'附近有动静':'';
      quiet($('top'),statusText);
      $('top').className=b.seen||b.stage==='coil'||b.stage==='rush'?'warn':'';
      $('energy').style.transform='scaleX('+stam+')';
      $('energy').style.background=stam<.22?'#f38764':'#90f3d0';
      quiet($('resources'),p.crouch?'蹲行':p.speed>3.7?'奔跑':spent?'力竭':p.hidden?'躲藏':'体力');
      $('hud').className=(scan?'scanning ':'')+(cinema?'cinema ':'')+(p.fear>.33?'tense':'');
      $('news').hidden=time>notifyUntil;
      near=target();guide();doorHUD();listenHUD();syncButtons();syncAudioUI();
      $('point').className=near?'act':'';
      $('prompt').hidden=!near;
      if(near){quiet($('prompt'),label(near))}
   }

   function pressure(dt){
      const exposed=b.live&&!p.hidden&&b.unblocked;
      const closeness=b.live?cap((15-range)/12,0,1):0;
      const active=exposed&&(b.mode==='hunt'||b.wind>.01||b.rush>.01);
      const threat=active?.43+closeness*.57:(b.live&&range<9?closeness*.39:0);
      p.fear+=(threat-p.fear)*(1-Math.exp(-dt*(threat>p.fear?5.4:1.2)));
      p.stress=cap(max(p.fear,b.wind*.75,b.rush*.88)+.17*(1-stam),0,1);
      p.kick*=Math.exp(-11*dt);p.slam*=Math.exp(-7*dt);
      p.impulse*=Math.exp(-6*dt);
      for(let event of b.events){
        const pan=event==='grille'&&b.vents?sin(orient({x:b.ventX,z:b.ventZ})):sin(bearing);
        if(event==='step'){
          p.kick=max(p.kick,(b.speed>5?.77:.48)*closeness*closeness*(exposed?1:.38));
        }else if(event==='gather'){
          p.slam=.32;p.impulse=.49
        }else if(event==='drop'){p.slam=.48*max(.3,closeness);p.impulse=.28}else if(event==='spring'){
          p.slam=.47;p.impulse=.86
        }else if(event==='crash'||event==='skid'||event==='locker'){
          p.slam=max(.2,closeness)*(event==='skid'?.47:1);p.impulse=p.slam*.81
        }else if(event==='notice'){p.impulse=.7}
        sound.pursue?.(event,{range,pan,speed:b.speed,exposed,back:cos(bearing)<-.6});
      }
      b.events.length=0;
      p.near=closeness*(active?1:.38);p.side=sin(bearing);
      p.pulse=(p.pulse+dt*(.94+p.stress*1.63))%1;
      const wave=(u)=>Math.exp(-u*u*415);
      p.heart=(wave(p.pulse-.17)+.41*wave(p.pulse-.46))*p.fear;
   }
   const cycleDuration=5.2,lock={x:33.6,z:35.41};
   function cycleDoor(dt){
      if(phase!==2)return;
      if(p.equalise<0&&dist(p,lock)<14.8&&p.z>20.7){
        p.equalise=0;hunt.siren(lock.x,lock.z-1.25);
        sound.cue('equalise',sin(orient(lock)));
        notice('气闸正在平衡舱压 ／ 保持移动',2.06)
      }
      if(p.equalise<0||p.equalise>=1)return;
      p.equalise+=dt/cycleDuration;
      if(p.equalise>=1){
         p.equalise=1;p.slam=.26;hunt.siren(lock.x,lock.z-1.25);sound.cue('unlock');buzz(28);
         notice('舱压平衡 ／ 靠近圆窗气闸点击「登艇」',2.8)
      }
   }
   function simulate(dt){
      duration+=dt;flashWait=max(0,flashWait-dt);p.flash=max(0,p.flash-dt*4.1);
      if(intro>0)intro=down('W')||stick.y<-.2?0:max(0,intro-dt);
      const glance=(down('Space')||intro>0)&&!p.hidden;
      if(glance&&p.peek===0)p.swivel=p.side>.14?-1:1;
      p.peek=cap(p.peek+dt*(glance?4.41:-5.18),0,1);
      p.back=p.swivel*PI*(p.peek*p.peek*(3-2*p.peek));
      turn((down('ArrowRight')-down('ArrowLeft'))*dt*2.08,(down('ArrowDown')-down('ArrowUp'))*dt*1.72);
      const a=down('D')-down('A')+stick.x,step=down('W')-down('S')-stick.y,len=hypot(a,step);
      const run=!p.crouch&&!spent&&len>.1&&!p.hidden&&(down('ShiftLeft')||down('ShiftRight')||hypot(stick.x,stick.y)>=.84);
      let pace=(p.hidden?0:p.crouch?1.36:run?5.55:2.71)/max(1,len);
      const ox=p.x,oz=p.z;
      if(pace*len>0)hunt.move(p,(a*cos(p.yaw)-step*sin(p.yaw))*pace*dt,(-a*sin(p.yaw)-step*cos(p.yaw))*pace*dt);
      p.tilt+=(a-p.tilt)*(1-Math.exp(-dt*9));
      p.speed=min(5.55,hypot(p.x-ox,p.z-oz)/max(.0001,dt));
      p.step+=p.speed*dt*(p.crouch?3.4:2.08);
      p.eye+=((p.crouch?1.05:1.62)-p.eye)*(1-Math.exp(-11*dt));
      if(run&&p.speed>1.5){stam=max(0,stam-dt*(story.gear==='silent'?.7:1)/5.15);runWait=1.06}
      else if((runWait-=dt)<0)stam=min(1,stam+dt*(p.hidden?.34:.208));
      if(!stam)spent=true;if(stam>.27)spent=false;
      knock(dt);ring();cycleDoor(dt);winding(dt);tickGate(dt);
      if(story.jet&&time-story.jet.at<2.54)hunt.purge(story.jet);
      if(hunt.step(dt,p,phase)){lastHit=b.stage==='rush'||b.rush>.42;hurt=0;scan=false;p.seized=lastHit;change('attack');sound.cue('wake');buzz(40);return}
      range=b.live?dist(b,p):100;bearing=orient(b);pressure(dt);
      if(wakeAt<=time){wakeAt=Infinity;sound.cue('wake',sin(bearing))}
      if(b.vents>vents){vents=b.vents;notice('通风道传来金属撕裂声',1.6)}
      if(b.seen&&!seenBefore)flare=.86;
      seenBefore=b.seen;
      flare=max(b.seen?.46:0,flare-dt*1.53);
      if(scan&&!signal&&p.peek<.2&&time>=pingAt){
         if(range<=30)sound.cue('ping',sin(bearing)*.7);pingAt=time+1.7
      }
      sound.update({dt,speed:p.speed,crouch:p.crouch,stamina:stam,range,pan:sin(bearing),alert:b.alert,seen:b.seen,powered:phase>0,hidden:p.hidden,stress:p.stress,pulse:p.pulse,blocked:!b.unblocked,rear:cos(bearing)<-.61,stage:b.stage,rush:b.rush,moving:b.speed});
      gui();
   }
   function draw(dt){
      view.draw({p,time,dt,b,phase,reduced:motionReduced,range,bearing,show:scan&&p.peek<.21,hit:hurt,flare,decoy,depart})
   }

   let lastTitle=-500;
   function loop(now){
      const raw=max(1,now-last),dt=min(.095,raw*.001);
      if(state==='map'){
         if(now-mapPaint>85){mapPaint=now;drawSchematic($('map'),land,p,phase,now*.001)}
      }else if(state==='film'){
         if(!document.hidden){
            time+=dt;
            if(films.frame(cut,dt,time,p,b,phase,motionReduced))leaveFilm();
         }
         last=now;
      }else if(state==='play'||state==='attack'||state==='start'||state==='launch'){
         if(state==='start'&&now-lastTitle<65){requestAnimationFrame(loop);return}
         if(state==='start')lastTitle=now;
         time+=dt;
         if(state==='play'){
            simulate(dt);
            if(!renderMode&&now-inputAt>700){
              avg=avg*.91+.09*min(160,raw);secs+=min(raw*.001,.22);
              if(secs>(avg>52?.8:2.2)){
                 const scale=avg>48?max(.48,quality-.14):avg>33?max(.52,quality-.08):avg<20?min(.84,quality+.045):quality;
                 if(abs(scale-quality)>.015){quality=scale;view.resize(quality);avg=26}
                 secs=0
              }
            }
         }else if(state==='launch'){
            const old=depart;
            depart=min(1,depart+dt/4.75);
            const ease=v=>{v=cap(v,0,1);return v*v*(3-2*v)};
            const s=ease((depart-.135)/.58),k=ease(depart/.29),boost=ease((depart-.685)*4.12);
            if(old<.52&&depart>=.52)sound.cue('door');
            if(old<.654&&depart>=.654)sound.cue('castoff');
            p.eye=startPose.eye+k*(1.625-startPose.eye)+.031*sin(19*s)*sin(PI*s)+.047*boost;
            p.x=startPose.x+k*(33.6-startPose.x);
            p.z=startPose.z+s*(39.58-startPose.z)+.221*boost;
            p.yaw=startPose.yaw+k*wrap(PI-startPose.yaw);
            p.pitch=startPose.pitch*(1-k)+.024*boost-.046*sin(PI*s);
            if(depart>=1){if(quick)finish(true);else movie('departure')}
         }else if(state==='start'){
            p.yaw=.711+.055*sin(time*.185);p.pitch=.014+.006*sin(time*.29)
         }else{
            const h=hurt;hurt+=dt/(p.seized?2.92:3.382);
            for(const [at,id,pan] of [[.054,'grate',-.35],[.143,'crack',.58],[.322,'knock',-.16],[.468,'wake',.11],[.56,'crack',-.48],[.623,'slam',.16],[.742,'crush',0]]){
               if(h<at&&hurt>=at)sound.cue(id,pan);
            }
            if(hurt>=1){hurt=1;draw(0);finish(false)}
         }
         if(['play','attack','start','launch'].includes(state))draw(dt);last=now;
      }
      requestAnimationFrame(loop)
   }

   function handleViewportChange(){
      view.resize(quality);
      if(state==='map')drawSchematic($('map'),land,p,phase,time);
      else if(['play','start','paused','help'].includes(state))draw(0);
   }
   addEventListener('resize',handleViewportChange);
   addEventListener('orientationchange',()=>setTimeout(handleViewportChange,120));
   window.visualViewport?.addEventListener('resize',handleViewportChange);

   reset();change('start');view.resize(quality);draw(.016);
   setProgress(100,'接入完成');
   $('loading').hidden=true;
   requestAnimationFrame(loop);
 }catch(e){
   console.error(e);
   const protocolHint=location.protocol==='file:'?'（请通过 HTTPS 或本地 HTTP 静态服务器访问，切勿直接双击本地文件）':'';
   $('loadText').textContent='无法启动三维场景，请确认浏览器已开启 WebGL 与硬件加速。'+protocolHint;
   $('loadSub').textContent=String(e?.message||e);
   $('loading').hidden=false;
 }
})();
