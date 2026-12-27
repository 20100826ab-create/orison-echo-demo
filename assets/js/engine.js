/* ORISON / ECHO shared runtime engine - built from work/echo */

// --- ship-props.js ---
// ORISON, Deck 09. Static sets share their paint, cast metal, rubber and label atlas.
window.shipProps = function shipProps(T) {
  'use strict';
  const PI=Math.PI, tau=2*PI, {cos,sin,abs,min,max,pow}=Math, both=[-1,1], templates={};
  let seed=0x196909;
  const rnd=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296);
  const page=document.createElement('canvas');page.width=page.height=2048;
  const ctx=page.getContext('2d'),atlas={};
  const ink='#1c2628',cream='#ebdfc2',amber='#ffc164',mint='#a1fbc5',rust='#b45229';
  const line=(color,width,...points)=>{
    ctx.strokeStyle=color;ctx.lineWidth=width;ctx.beginPath();
    for(const p of points)ctx.lineTo(...p);ctx.stroke();
  };
  function fill(color,x,y,w,h){ctx.fillStyle=color;ctx.fillRect(x,y,w,h)}
  function text(s,x,y,h,color=ink,maxW=2000,align='left',family='Arial'){
    ctx.font='bold '+h+'px '+family+', sans-serif';ctx.fillStyle=color;ctx.textAlign=align;
    ctx.textBaseline='middle';ctx.fillText(s,x,y,maxW);
  }
  function orbit(x,y,r,c){
    ctx.beginPath();ctx.arc(x,y,r,0,tau);ctx.lineWidth=r*.173;ctx.strokeStyle=c;ctx.stroke();
    ctx.beginPath();ctx.ellipse(x,y,r*1.43,r*.385,-.64,0,tau);ctx.lineWidth=r*.105;ctx.stroke();
    ctx.fillStyle=c;ctx.beginPath();ctx.arc(x+r*.99,y-r*.93,r*.23,0,tau);ctx.fill();
  }
  function label(name,x,y,w,h,draw,age=0){
    atlas[name]=[x,y,w,h];
    ctx.save();ctx.translate(x,y);ctx.beginPath();ctx.rect(0,0,w,h);ctx.clip();
    draw(w,h);
    if(age){
      ctx.globalCompositeOperation='destination-out';
      for(let i=0;i<w*h*age*.0015;i++){
        const px=rnd()*w,py=rnd()*h;
        line('rgba(0,0,0,'+(.22+rnd()*.72)+')',.5+rnd()*1.8,[px,py],[px+rnd()*rnd()*14,py+3*rnd()-1]);
      }
    }
    ctx.restore();
  }
  function barcode(x,y,w,h,c){
    for(let i=0;i<w;){const a=1+Math.floor(rnd()*7);fill(c,x+i,y,a,h);i+=a+1+Math.floor(rnd()*5)}
  }
  function screen(w,h,green=true){
    const g=ctx.createRadialGradient(w*.47,h*.54,0,w*.48,h*.5,w*.6);
    g.addColorStop(0,green?'#154333':'#763c13');g.addColorStop(.74,green?'#0c2b23':'#43210d');g.addColorStop(1,'#051411');
    fill(g,0,0,w,h);ctx.shadowColor=green?'#34fa91':'#ffb94a';ctx.shadowBlur=5;
  }
  function scan(w,h){
    ctx.shadowBlur=0;
    for(let i=0;i<h;i+=4)fill('rgba(0,9,6,.26)',0,i,w,1.5);
    for(let i=0;i<w*h*.012;i++)fill('rgba(199,248,228,.15)',rnd()*w,rnd()*h,1.4,1);
  }
  label('crt',0,0,1024,768,(w,h)=>{
    screen(w,h);const dim='#53aa82',grid='#27674d';
    const read=(s,x,y,n=23,c=mint)=>text(s,x,y,n,c,900,'left','Consolas');
    orbit(83,72,27,mint);read('ORISON   /   D-09',145,75,39);
    read('LOCAL TELEMETRY',698,73,26,dim);
    line(mint,3,[46,122],[977,122]);
    read('01     LONGITUDINAL SECTION',55,158,24);read('FR. 184 / 216',759,158,23,dim);
    for(let i=0;i<20;i++)line(grid,1,[54+i*48,197],[54+i*48,460]);
    for(let i=0;i<8;i++)line(grid,1,[54,200+i*37],[966,200+i*37]);
    const chain=[[115,317],[163,280],[295,280],[336,300],[397,300],[419,265],[687,265],[711,286],[773,286],[795,268],[899,268],[899,389],[795,389],[773,370],[711,370],[687,391],[419,391],[397,355],[336,355],[295,377],[163,377],[115,341],[115,317]];
    line(mint,4,...chain);line(dim,3,[94,329],[932,329]);
    for(let j=0;j<7;j++){
      const x=434+j*36;
      if(j===4)fill('#71dc9b',x,278,24,100);
      line(mint,2,[x,278],[x+24,278],[x+24,378],[x,378],[x,278]);
    }
    for(let j=0;j<4;j++){
      const x=174+j*31;
      line(dim,3,[x,294],[x,363],[x+16,363],[x+16,294],[x,294]);
      line(dim,4,[812,285+j*29],[879,285+j*29]);
    }
    line(mint,2,[589,269],[626,220],[716,220]);read('09',730,221,21);
    read('FWD',67,430,18,dim);read('AFT',898,430,18,dim);
    for(let j=0;j<3;j++){
      const y=504+j*54;
      read(['A   BUS','B   AIR','C   COM'][j],56,y,25);
      for(let i=0;i<18;i++)fill(i<=([14,11,5][j])?mint:grid,228+i*16,y-11,10,22);
      read(['0.84','0.68','0.31'][j],539,y,24);
    }
    for(let i=0;i<4;i++)line(grid,2,[652,489+45*i],[956,489+45*i]);
    const trace=[];for(let i=0;i<150;i++)trace.push([650+2*i,565+17*sin(i*.23)+11*(rnd()-.5)-(i%47<4?42:0)]);
    line(mint,3,...trace);
    line(dim,2,[50,661],[974,661]);read('>  STATION READY',60,703,28);fill(mint,371,687,15,29);
    read('UT   03:17:46',731,702,25,dim);scan(w,h);
  });
  label('scope',1024,0,512,512,(w,h)=>{
    screen(w,h,false);
    text('RNG  015',21,31,24,amber,153,'left','Consolas');
    text('T • 04',405,31,24,amber,90,'left','Consolas');
    ctx.save();ctx.translate(256,256);
    for(let j=1;j<=4;j++){
      ctx.beginPath();ctx.arc(0,0,j*48,0,tau);ctx.lineWidth=1.8;ctx.strokeStyle='#da8a3e';ctx.stroke();
    }
    for(let j=0;j<72;j++){
      ctx.rotate(PI/36);line(amber,2,[0,201],[0,j%6?207:217]);
      if(j%9===0)line('#db903c',2,[0,0],[0,192]);
    }
    for(let i=0;i<84;i++){
      const t=i/76-1.23;line('rgba(255,171,39,'+(i/360)+')',3,[0,0],[191*cos(t),191*sin(t)]);
    }
    line(amber,4,[0,0],[190,-27]);
    for(const [x,y] of [[91,-67],[-78,98],[-107,15],[35,19]])fill('#ffdf99',x,y,7,7);
    ctx.restore();scan(w,h);
  });
  label('meter',1536,0,512,256,(w,h)=>{
    fill('#e2c99a',0,0,w,h);
    for(let i=0;i<=40;i++){
      const a=-.88+i*.044;
      line(i<32?ink:rust,i%5?2:5,[256+sin(a)*270,327-cos(a)*270],
        [256+sin(a)*(i%5?251:238),327-cos(a)*(i%5?251:238)]);
    }
    text('kPa',256,151,33,ink,200,'center');text('0',43,198,29);text('10',443,198,29);
    line('#ba3818',5,[256,250],[331,55]);fill(ink,222,223,68,39);
  });
  label('name',1536,256,512,128,()=>{
    fill(ink,0,0,512,128);orbit(65,65,34,cream);text('ORISON',132,55,58,cream,346);
    text('S Y S T E M S     /     D E C K    0 9',136,97,15,cream,344);
  },1);
  label('tag',1536,384,512,128,()=>{
    fill('#d5ceac',0,0,512,128);barcode(16,16,159,75,ink);text('08349 - 71',18,108,20,ink,163);
    text('ASSET   0394 / A',199,33,31,ink,284);text('RETURN TO STORES',199,76,22,rust,268);
    fill(ink,199,97,287,6);
  },2);
  label('shelter',1024,512,1024,320,()=>{
    fill('#304b43',18,37,254,245);
    text('09',143,153,177,'#e2decb',219,'center');
    fill('#304b43',28,151,226,7);
    text('SHELTER',303,138,153,'#1d3735',698);
    fill('#304b43',310,227,680,7);
    text('E M E R G E N C Y    /    1    P E R S O N',313,263,29,'#304b43',674);
  },2);
  label('escape',0,768,1024,192,()=>{
    fill('#263334',0,0,1024,192);orbit(98,97,53,cream);
    text('SHUTTLE',197,97,99,cream,483);text('AIRLOCK',728,64,52,'#f4b14e',260);
    text('D E C K   0 9',733,133,31,cream,265);
  },2);
  label('warning',1024,832,1024,128,()=>{
    fill('#e5aa4d',0,0,1024,128);
    for(let i=-2;i<9;i++)line('#242625',52,[128*i,-12],[128*i+123,140]);
  },2.4);
  label('freight',0,960,768,384,()=>{
    fill('#ddcfac',0,0,768,384);fill(ink,0,0,768,80);
    text('ORISON  /  FREIGHT',22,43,45,cream,641);
    text('D - 09',20,178,130,ink,398);
    text('236    kg',462,137,47,ink,275);text('L O T    1 8 3',463,210,30,ink,258);
    barcode(26,269,472,81,ink);
    for(const x of [571,682]){line(ink,17,[x,342],[x,265]);line(ink,16,[x-35,302],[x,265],[x+35,302])}
  },2);
  label('caution',768,960,384,384,()=>{
    fill('#ead39d',0,0,384,384);fill('#b64825',0,0,384,83);text('CAUTION',192,46,60,cream,335,'center');
    line(ink,13,[192,103],[107,232],[277,232],[192,103]);text('!',192,186,85,ink,90,'center');
    text('PRESSURE SEAL',192,275,37,ink,342,'center');text('KEEP CLEAR',192,333,44,ink,341,'center');
  },1.7);
  label('directions',1152,960,512,320,()=>{
    fill('#e8dfbf',0,0,512,320);fill('#1e5146',0,0,512,67);text('REFUGE  /  09',23,35,38,cream,454);
    for(const [i,t] of ['ENTER CABINET','SEAL FROM INSIDE','WAIT FOR CLEARANCE'].entries()){
      fill(ink,26,93+74*i,52,53);text(String(i+1),51,120+74*i,36,cream,40,'center');
      text(t,97,120+74*i,31,ink,393);
    }
  },1.2);
  label('core',1664,960,384,384,()=>{
    fill('#313735',0,0,384,384);text('R - 03',192,90,111,cream,328,'center');
    text('CORE BUS',192,193,52,cream,332,'center');fill('#dc9d41',0,251,384,133);
    text('HIGH',192,289,48,ink,300,'center');text('VOLTAGE',192,345,48,ink,321,'center');
  },2);
  label('report',0,1344,512,704,()=>{
    fill('#d9ceb7',0,0,512,704);orbit(61,57,23,ink);text('ORISON',106,54,41,ink,340);
    text('ENGINEERING   /   SERVICE RECORD',35,119,23,ink,453);
    for(let j=0;j<12;j++){
      const y=159+42*j;
      line('#625e54',1.6,[28,y],[478,y]);
      for(let i=0;i<3;i++){
        const x=[34,104,384][i];
        if(j!==11)for(let k=0;k<(i===1?19:3);k++)fill('#504f49',x+11*k,y+12,rnd()*10,6+rnd()*9);
      }
    }
    for(const x of [28,96,379,478])line(ink,1,[x,159],[x,621]);
    ctx.translate(361,585);ctx.rotate(-.32);ctx.strokeStyle='#8a311f';ctx.lineWidth=6;ctx.strokeRect(-103,-41,206,82);
    text('REVIEW',0,0,42,'#8a311f',180,'center');
  });
  label('plan',512,1344,512,512,()=>{
    fill('#324e56',0,0,512,512);ctx.strokeStyle='#aabab7';ctx.lineWidth=2;ctx.strokeRect(15,15,480,480);
    for(let j=0;j<4;j++){
      ctx.beginPath();ctx.arc(228,226,60+j*38,0,tau);ctx.stroke();
      ctx.strokeRect(65+j*102,144,26,165);
    }
    line('#c4d4cd',2,[20,226],[481,226]);line('#c4d4cd',2,[228,32],[228,430]);
    text('HEAT EXCHANGER    /    23-B',38,459,23,'#c4d4cd',421);
  });
  label('port',1024,1344,704,704,()=>{
    const g=ctx.createRadialGradient(388,420,0,352,352,354);
    g.addColorStop(0,'#ebaa50');g.addColorStop(.56,'#b87538');g.addColorStop(.88,'#633919');g.addColorStop(1,'#271a12');
    fill(g,0,0,704,704);
    for(let j=0;j<56;j++)fill('rgba(20,14,10,.21)',0,12.5*j,704,3);
    for(const x of [117,565])fill('rgba(33,20,16,.25)',x,0,24,704);
    for(let j=0;j<2000;j++)fill('rgba(31,20,16,.13)',rnd()*704,rnd()*704,1+rnd()*5,1+rnd()*5);
    line('rgba(255,226,182,.23)',35,[84,385],[364,44]);
    line('rgba(255,226,182,.16)',15,[123,401],[403,60]);
    ctx.globalCompositeOperation='destination-in';ctx.beginPath();ctx.arc(352,352,350,0,tau);ctx.fill();
  });
  label('aid',1728,1344,320,256,()=>{
    fill(cream,0,0,320,256);fill('#914434',116,26,88,204);fill('#914434',58,84,204,88);
  },1.7);
  label('pull',1728,1600,320,128,()=>{
    fill('#263f3c',0,0,320,128);text('PULL',28,64,63,cream,164);line(cream,12,[217,64],[289,64],[262,40]);line(cream,12,[289,64],[262,89]);
  },1);
  label('deck',1728,1728,320,320,()=>{
    text('09',160,141,230,'#d7ccad',296,'center');text('D E C K',160,274,49,'#d7ccad',272,'center');
  },2);

  const labels=new T.CanvasTexture(page);labels.colorSpace=T.SRGBColorSpace;labels.anisotropy=4;
  const worn=window.shipAlloy&&window.shipAlloy.isTexture?window.shipAlloy:null;
  const surface=(r,m,b=0)=>new T.MeshStandardMaterial({
    vertexColors:true,roughness:r,metalness:m,map:worn,bumpMap:b?worn:null,bumpScale:b
  });
  const mats={
    paint:surface(.61,.31,.00125),steel:surface(.4,.71,.0005),soft:surface(.84,.055),
    print:new T.MeshStandardMaterial({map:labels,vertexColors:true,alphaTest:.43,roughness:.73,metalness:.09,side:T.DoubleSide}),
    screen:new T.MeshBasicMaterial({map:labels,vertexColors:true,alphaTest:.48,toneMapped:false}),
    lamp:new T.MeshBasicMaterial({vertexColors:true,toneMapped:false})
  };
  const coat=(c,k='paint')=>({c:new T.Color(c),k});
  const creamPaint=coat(0xddd6c3), white=coat(0xf3ecd4), putty=coat(0xb8b39f),
    dingy=coat(0x8e8d81), beige=coat(0x958778), grey=coat(0x566266),slate=coat(0x344046),
    deep=coat(0x232e32),charcoal=coat(0x182124),orange=coat(0xc36531),chili=coat(0x8f3327),
    yellow=coat(0xe8a442),pine=coat(0x27544c),blue=coat(0x365a68),
    rubber=coat(0x131917,'soft'),shadow=coat(0x080e10,'soft'),vinyl=coat(0x384340,'soft'),
    rubberRed=coat(0x6c3425,'soft'),cloth=coat(0xc1c4b0,'soft'),canvas=coat(0xe6dec9,'soft'),
    gun=coat(0x3d484a,'steel'),aluminium=coat(0xc0c2b7,'steel'),nickel=coat(0x919996,'steel'),
    brass=coat(0xb88d50,'steel'),copper=coat(0xb76937,'steel'),lead=coat(0x606663,'steel'),
    cyanLight=coat(0x91ffcf,'lamp'),greenLight=coat(0x5aca93,'lamp'),honey=coat(0xffb544,'lamp'),
    heat=coat(0xff7d23,'lamp'),hot=coat(0xffdd92,'lamp'),red=coat(0xff5d30,'lamp'),cyan=coat(0x92dcd9,'lamp'),
    print=coat(0xffffff,'print'),display=coat(0xffffff,'screen');
  const v=(...p)=>new T.Vector3(...p),X=v(1,0,0),Y=v(0,1,0),Z=v(0,0,1);
  const p=v(),n=v(),r=new T.Euler(),q=new T.Quaternion(),unit=v(1,1,1);
  let pose=new T.Matrix4(),batches={};
  function matrix(x,y,z,a=0,b=0,c=0){
    return new T.Matrix4().compose(p.set(x,y,z),a&&a.isQuaternion?a:q.setFromEuler(r.set(a,b,c)),unit);
  }
  function frame(x,y,z,a,b,c,draw){
    const old=pose;pose=old.clone().multiply(matrix(x,y,z,a,b,c));draw();pose=old;
  }
  function add(f,g,x=0,y=0,z=0,a=0,b=0,c=0,decal){
    const {position,normal,uv}=g.attributes,{k,c:color}=f;
    const buf=batches[k]||(batches[k]={p:[],n:[],col:[],t:[],index:[]}),start=buf.p.length/3;
    const m=matrix(x,y,z,a,b,c).premultiply(pose);
    const tint=decal||k==='lamp'?1:.965+.07*rnd();
    for(let i=0;i<position.count;i++){
      p.fromBufferAttribute(position,i).applyMatrix4(m);n.fromBufferAttribute(normal,i).transformDirection(m);
      buf.p.push(p.x,p.y,p.z);buf.n.push(n.x,n.y,n.z);buf.col.push(color.r*tint,color.g*tint,color.b*tint);
      if(decal){
        const [dx,dy,dw,dh]=atlas[decal];
        buf.t.push((dx+2+(dw-4)*uv.getX(i))/2048,1-(dy+2+(dh-4)*(1-uv.getY(i)))/2048);
      }else{
        // A continuous oblique projection keeps brushed grain aligned across panel seams.
        buf.t.push(.81*p.x+.47*p.z+.12*p.y,.9*p.y-.57*p.z+.071*p.x);
      }
    }
    if(g.index)for(const j of g.index.array)buf.index.push(start+j);
    else for(let i=0;i<position.count;i++)buf.index.push(start+i);
  }
  function finish(name){
    const group=templates[name]=new T.Group();group.name='ORISON / '+name;
    for(const [key,b] of Object.entries(batches)){
      const g=new T.BufferGeometry();
      for(const [label,arr,size] of [['position',b.p,3],['normal',b.n,3],['uv',b.t,2],['color',b.col,3]])
        g.setAttribute(label,new T.Float32BufferAttribute(arr,size));
      g.setIndex(b.index);
      const mesh=new T.Mesh(g,mats[key]);mesh.name=name+' / '+key;
      mesh.receiveShadow=!!mats[key].isMeshStandardMaterial;
      mesh.castShadow=mesh.receiveShadow&&key!=='print';group.add(mesh);
    }
    batches={};
  }
  const roundedTemplate=new T.BoxGeometry(1,1,1,3,3,3);
  function box(f,x,y,z,w,h,d,t=0,a=0,b=0,c=0){
    if(!t){add(f,new T.BoxGeometry(w,h,d),x,y,z,a,b,c);return}
    const g=roundedTemplate.clone(),{position:P,normal:N}=g.attributes;
    t=min(t,w*.48,h*.48,d*.48);
    for(let i=0;i<P.count;i++){
      const j=P.getX(i),k=P.getY(i),l=P.getZ(i);
      n.set(abs(j)>.3?Math.sign(j):0,abs(k)>.3?Math.sign(k):0,abs(l)>.3?Math.sign(l):0).normalize();
      P.setXYZ(i,Math.sign(j)*(w/2-t)+t*n.x,Math.sign(k)*(h/2-t)+t*n.y,Math.sign(l)*(d/2-t)+t*n.z);
      N.setXYZ(i,n.x,n.y,n.z);
    }
    add(f,g,x,y,z,a,b,c);
  }
  function oct(f,x,y,z,w,h,d,t,bevel=.004){
    const a=w*.5,b=h*.5;
    const points=[[-a+t,-b],[a-t,-b],[a,-b+t],[a,b-t],[a-t,b],[-a+t,b],[-a,b-t],[-a,-b+t]];
    const g=new T.ExtrudeGeometry(new T.Shape(points.map(p=>new T.Vector2(...p))),{
      depth:d,bevelEnabled:!!bevel,bevelThickness:bevel,bevelSize:bevel,bevelSegments:1
    });
    add(f,g,x,y,z-d/2);
  }
  function tube(f,A,B,r,n=12,r2=r){
    const base=v(...A),end=v(...B),axis=end.clone().sub(base),mid=base.lerp(end,.5);
    add(f,new T.CylinderGeometry(r2,r,axis.length(),n),mid.x,mid.y,mid.z,new T.Quaternion().setFromUnitVectors(Y,axis.normalize()));
  }
  function disk(f,x,y,z,d,r,n=16,r2=r){tube(f,[x,y,z-d*.5],[x,y,z+d*.5],r,n,r2)}
  function pole(f,x,y,z,h,r,n=16,r2=r){tube(f,[x,y-h*.5,z],[x,y+h*.5,z],r,n,r2)}
  function ring(f,x,y,z,r,w,axis=Z,steps=24){
    add(f,new T.TorusGeometry(r,w,7,steps),x,y,z,new T.Quaternion().setFromUnitVectors(Z,axis));
  }
  function hose(f,t,...pts){
    add(f,new T.TubeGeometry(new T.CatmullRomCurve3(pts.map(x=>v(...x))),max(10,pts.length*4),t,7));
  }
  function stamp(name,x,y,z,w,h,a=0,b=0,c=0,lit=false,curve=0){
    const g=new T.PlaneGeometry(w,h,curve?16:1,curve?12:1);
    if(curve){
      const P=g.attributes.position;
      for(let i=0;i<P.count;i++){
        const u=P.getX(i)*2/w,v=P.getY(i)*2/h;
        P.setXYZ(i,u*w*.5*(1-.032*v*v),v*h*.5*(1-.036*u*u),curve*(1-u*u)*(1-v*v));
      }
      g.computeVertexNormals();
    }
    add(lit?display:print,g,x,y,z,a,b,c,name);
  }
  function bolts(x,y,z,w,h,r=.011){
    for(const sx of both)for(const sy of both){
      const xx=x+sx*w/2,yy=y+sy*h/2;
      disk(gun,xx,yy,z,.006,r,8);box(aluminium,xx,yy,z+.0036,r*1.12,r*.205,.0015,0,0,0,rnd()*PI);
    }
  }
  function vent(x,y,z,w,h,count,frameColor=grey,slatColor=gun){
    box(frameColor,x,y,z,w,h,.021,.008);
    box(shadow,x,y,z+.012,w-.025,h-.024,.011,.004);
    const s=(h-.032)/count;
    for(let j=0;j<count;j++){
      const yy=y-h/2+.016+s*(j+.5);
      box(slatColor,x,yy,z+.023,w-.041,s*.38,.019,0,.28);
      if(w>.45)box(lead,x,yy+.003,z+.033,w-.047,.0024,.002);
    }
  }
  function lamp(x,y,z,w,h,shade){
    box(rubber,x,y,z,w+.018,h+.018,.019,.007);
    box(shade,x,y,z+.011,w,h,.008,.003);
  }
  function knob(x,y,z,r,f=slate,angle=-.8){
    disk(rubber,x,y,z,.014,r*1.28);disk(nickel,x,y,z+.012,.016,r*1.1);
    disk(f,x,y,z+.031,.033,r,14,r*.92);
    box(white,x-sin(angle)*r*.48,y+cos(angle)*r*.48,z+.048,r*.14,r*.73,.004,0,0,0,angle);
  }

  // Refuge cabinet: a heavy stepped door fitted inside an older freight carcass.
  {
    box(gun,0,1.165,-.037,1.103,2.285,.915,.052);
    box(putty,0,1.177,-.039,1.126,2.263,.867,.04);
    oct(deep,0,1.176,.387,1.108,2.241,.076,.09,.01);
    oct(creamPaint,0,1.17,.422,1.052,2.163,.053,.072,.01);
    oct(shadow,0,1.115,.453,.949,1.954,.027,.051);
    oct(dingy,0,1.115,.463,.906,1.906,.019,.043);
    oct(creamPaint,0,1.118,.471,.867,1.868,.015,.04);
    for(const s of both){
      box(deep,s*.431,.055,-.01,.209,.11,.89,.024);
      box(gun,s*.431,.116,.002,.214,.044,.891,.011);
      box(lead,s*.522,1.164,.38,.087,2.173,.145,.023);
      box(putty,s*.523,1.166,.454,.069,2.12,.023,.008);
      box(pine,s*.523,1.799,.468,.06,.318,.006);
      for(const y of [.21,1.068,2.051])disk(gun,s*.522,y,.471,.012,.014,7);
      frame(s*.557,1.18,-.039,0,s*PI/2,0,()=>{
        oct(lead,0,0,0,.745,1.986,.013,.065);
        oct(putty,0,0,.009,.707,1.938,.009,.059);
        for(const xx of [-.255,0,.255])box(dingy,xx,0,.019,.019,1.705,.015,.007);
        box(pine,0,.615,.028,.745,.236,.012);
        stamp('deck',0,.621,.035,.19,.19);
        stamp('tag',.104,-.63,.03,.25,.062);
      });
    }
    box(grey,0,2.284,-.031,1.112,.11,.935,.029);
    box(putty,0,2.321,-.021,1.06,.038,.856,.013);
    box(gun,0,.137,.396,.819,.08,.176,.018);
    box(nickel,0,.15,.479,.745,.038,.015,.006);
    for(let i=0;i<13;i++)box(charcoal,(i-6)*.052,.152,.488,.023,.008,.002);
    box(pine,0,2.153,.451,.842,.114,.048,.014);
    box(gun,0,2.155,.475,.636,.065,.019,.007);
    box(greenLight,0,2.155,.484,.563,.043,.014,.006);
    box(cyanLight,0,2.155,.493,.524,.025,.005);
    for(const s of both)for(let j=0;j<3;j++)box(rubber,s*(.34+.021*j),2.155,.476,.01,.049,.006);
    vent(0,1.862,.476,.683,.264,6,putty,slate);
    for(const x of [-.206,0,.206])box(gun,x,1.86,.498,.011,.23,.008);
    for(let j=0;j<3;j++)box(pine,0,1.789+j*.067,.497,.574,.006,.003);
    stamp('shelter',0,1.531,.486,.744,.232);
    box(dingy,0,1.356,.48,.76,.008,.008);
    for(const y of [.469,1.137,1.864]){
      box(lead,-.451,y,.474,.083,.158,.033,.01);
      pole(gun,-.452,y,.489,.176,.021,12);
      for(const a of both)pole(nickel,-.452,y+a*.059,.489,.017,.023,12);
    }
    oct(lead,.322,1.087,.479,.164,.405,.016,.022);
    oct(shadow,.322,1.087,.49,.131,.376,.011,.016,.002);
    box(vinyl,.321,1.079,.496,.103,.304,.006);
    for(const a of both){
      box(gun,.321,1.08+a*.129,.509,.083,.045,.038,.01);
      box(brass,.321,1.08+a*.129,.527,.078,.027,.012,.005);
    }
    pole(aluminium,.32,1.08,.531,.254,.019,14);
    pole(gun,.32,1.08,.531,.151,.02,14);
    for(let i=0;i<8;i++)pole(lead,.32,1.016+i*.018,.531,.005,.021,12);
    stamp('pull',.105,1.082,.485,.19,.076);
    stamp('directions',-.206,.994,.487,.28,.175,0,0,.018);
    stamp('tag',-.214,.841,.486,.243,.061,0,0,.017);
    box(pine,0,.696,.481,.848,.056,.005);
    box(dingy,0,.644,.481,.848,.012,.006);
    vent(0,.424,.478,.701,.271,7,putty,gun);
    bolts(0,1.114,.483,.772,1.762,.009);
    finish('locker');
  }

  // Relay station with a curved phosphor tube, pressure dial and worn key deck.
  {
    box(rubber,0,.059,-.06,1.568,.118,.709,.026);
    box(lead,0,.117,-.058,1.614,.066,.752,.021);
    box(grey,0,.499,-.056,1.59,.774,.732,.033);
    box(deep,0,.481,.312,1.49,.649,.052,.024);
    for(const s of both){
      box(putty,.371*s,.48,.342,.717,.615,.035,.012);
      box(creamPaint,.371*s,.481,.364,.643,.539,.013,.006);
      bolts(s*.37,.481,.373,.576,.476);
      box(gun,s*.37,.693,.378,.236,.044,.019,.008);
      box(nickel,s*.37,.693,.39,.17,.017,.01);
    }
    vent(-.366,.418,.373,.538,.288,9,beige,slate);
    stamp('caution',.523,.503,.375,.134,.134);
    stamp('name',.298,.321,.375,.273,.068);
    for(let i=0;i<3;i++){
      const x=.118+.118*i;
      disk(gun,x,.526,.387,.031,.044,10);disk(i===1?brass:nickel,x,.526,.415,.036,.032,10);
      hose(i===2?rubberRed:rubber,.012,[x,.526,.435],[x+.02,.323,.434],[x+.25,.164+i*.041,.417],[.682,.387+i*.055,.419],[.713,.753,.357]);
    }
    box(charcoal,0,.801,-.014,1.633,.12,.849,.027);
    box(orange,0,.808,.407,1.532,.05,.043,.01);
    box(slate,0,1.482,-.16,1.635,1.269,.571,.036);
    box(creamPaint,0,1.524,-.135,1.607,1.145,.567,.034);
    box(lead,0,1.564,.137,1.524,.993,.036,.013);
    oct(putty,0,1.564,.155,1.483,.952,.018,.035);
    for(const s of both){
      frame(s*.802,1.501,-.141,0,s*PI/2,0,()=>{
        box(dingy,0,0,0,.467,1.064,.034,.012);
        vent(0,.305,.015,.376,.288,8,gun,slate);
        box(creamPaint,0,-.192,.025,.39,.592,.022,.009);
        stamp('tag',0,-.232,.038,.276,.069);
        bolts(0,-.192,.037,.343,.512);
      });
      box(grey,.785*s,1.552,.13,.086,.995,.116,.022);
      box(lead,.785*s,1.58,.193,.047,.92,.019,.009);
      for(const y of [1.16,1.897])disk(nickel,.785*s,y,.204,.018,.015,6);
    }
    oct(slate,-.211,1.537,.178,.981,.722,.049,.047,.006);
    oct(lead,-.211,1.537,.2,.929,.681,.032,.049);
    oct(rubber,-.211,1.537,.216,.891,.663,.019,.061);
    stamp('crt',-.211,1.537,.228,.806,.591,0,0,0,true,.027);
    bolts(-.211,1.537,.209,.9,.655,.01);
    vent(-.34,1.98,.17,.706,.106,4,grey,gun);
    stamp('name',.147,1.979,.178,.227,.057);
    for(let j=0;j<6;j++)lamp(-.625+j*.055,1.133,.174,.026,.014,[greenLight,greenLight,honey,deep,deep,honey][j]);
    for(let j=0;j<4;j++)knob(-.164+.113*j,1.129,.176,.028,[gun,slate,orange,gun][j],j*.46-1);
    box(slate,.505,1.549,.183,.399,.94,.044,.016);
    oct(gun,.505,1.793,.217,.353,.346,.031,.044);
    oct(rubber,.505,1.793,.238,.314,.314,.026,.034);
    stamp('scope',.505,1.793,.254,.279,.279,0,0,0,true,.014);
    for(let i=0;i<3;i++)lamp(.41+i*.095,1.984,.208,.059,.013,i===2?red:honey);
    box(charcoal,.505,1.488,.217,.35,.196,.036,.013);
    stamp('meter',.505,1.49,.239,.305,.151,0,0,0,true);
    vent(.601,1.225,.212,.147,.208,9,lead,deep);
    knob(.412,1.233,.214,.061,orange,.57);
    for(let i=-3;i<=3;i++)box(creamPaint,.412+.085*sin(.48*i),1.233+.085*cos(.48*i),.218,.004,.014,.013,0,0,0,-.48*i);
    // 55° operating surface. All caps and controls share its transform.
    frame(0,.956,.241,-.94,0,0,()=>{
      box(lead,0,0,-.041,1.632,.477,.114,.031);
      box(putty,0,0,.021,1.58,.44,.039,.016);
      box(gun,-.228,-.029,.042,.965,.309,.017,.008);
      for(let j=0;j<5;j++){
        for(let i=0;i<15;i++){
          if(j===0&&i>3&&i<10)continue;
          const wide=j===0&&i===3;
          const x=-.653+i*.06+(j%2)*.008+(wide?.18:0),y=-.143+j*.057;
          const f=j===4?(i===0?orange:slate):i===14?yellow:i===0||i>11?dingy:creamPaint;
          box(f,x,y,.061,wide?.41:.05,.046,.027);
          if(!wide&&j!==4){
            box(slate,x-.007,y+.009,.075,.017,.003,.001);
            if(i%3)box(lead,x-.007,y+.002,.075,.012,.002,.001);
          }
        }
      }
      for(let i=0;i<12;i++){
        const x=-.655+i*.079;
        box(charcoal,x,.174,.047,.065,.052,.016);
        box(i===3?honey:i===0||i===8?cyanLight:i===10?red:grey,x,.174,.061,.049,.036,.014);
      }
      box(grey,.492,0,.048,.431,.35,.015,.007);
      for(let j=0;j<3;j++)for(let i=0;i<4;i++){
        const x=.33+i*.085,y=.119-j*.074;
        box(charcoal,x,y,.058,.068,.063,.016);
        box([putty,white,orange,lead][(i+2*j)%4],x,y,.077,.05,.047,.028,0,i%2?.16:-.16);
      }
      for(let i=0;i<3;i++)knob(.347+i*.134,-.112,.057,.035,gun,i*.83);
      bolts(0,0,.044,1.497,.375);
    });
    finish('terminal');
  }

  // Intermodal box with replaceable corner bumpers, latches and recessed grips.
  {
    box(deep,0,.535,0,1.169,.98,.922,.069);
    box(putty,0,.477,0,1.194,.767,.947,.045);
    box(gun,0,.861,0,1.236,.068,.964,.024);
    box(orange,0,.965,0,1.203,.157,.947,.036);
    box(lead,0,1.044,0,1.079,.065,.862,.026);
    box(dingy,0,1.074,0,1.008,.017,.795,.008);
    for(let i=-3;i<=3;i++)box(gun,i*.118,1.084,0,.038,.017,.582,.007);
    for(const s of both){
      box(lead,s*.449,.548,0,.104,1.08,.99,.021);
      box(orange,s*.45,1.089,0,.073,.02,.813,.007);
      for(const j of both){
        box(gun,s*.494,.079,j*.393,.26,.158,.212,.026);
        box(rubber,s*.482,.039,j*.404,.197,.078,.189,.021);
        box(grey,s*.541,.966,j*.401,.161,.202,.193,.028);
      }
      frame(0,.475,.473*s,0,s>0?0:PI,0,()=>{
        box(lead,0,0,0,.763,.547,.019,.008);
        box(dingy,0,0,.007,.712,.501,.019,.008);
        for(const j of both){
          box(orange,j*.308,0,.02,.06,.45,.018,.008);
          box(deep,j*.338,.383,.008,.113,.22,.039,.011);
          box(nickel,j*.338,.402,.032,.078,.141,.021,.007);
          box(lead,j*.338,.374,.045,.042,.067,.012);
          box(brass,j*.338,.331,.049,.077,.021,.015);
        }
        stamp('freight',0,.041,.021,.42,.21,0,0,s*.023);
        stamp('warning',0,-.153,.021,.418,.053);
        bolts(0,0,.023,.701,.484);
      });
      frame(.601*s,.489,0,0,s*PI/2,0,()=>{
        oct(slate,0,.086,0,.55,.241,.019,.03);
        oct(shadow,0,.086,.01,.468,.177,.014,.027);
        box(nickel,0,.123,.034,.408,.039,.045,.016);
        for(const j of both)box(gun,j*.209,.098,.031,.045,.115,.063,.013);
        stamp('tag',.036,-.146,.009,.305,.076);
      });
    }
    finish('crate');
  }

  // Mobile treatment couch, hydraulic scissor lift, split rails, rumpled linen.
  {
    box(lead,0,.211,0,.759,.125,1.692,.045);
    box(slate,0,.269,0,.631,.084,1.461,.037);
    for(const s of both)for(const j of both){
      const x=.342*s,z=.786*j;
      pole(nickel,x,.165,z,.111,.032);
      tube(rubber,[x-.038,.081,z],[x+.038,.081,z],.081,20);
      tube(lead,[x-.042,.081,z],[x+.042,.081,z],.051,14);
      box(gun,x,.141,z,.112,.128,.029,.009,0,0,-s*.13);
      tube(s===j?nickel:grey,[x*.72,.27,.61*j],[x*.72,.685,-.61*j],.038);
    }
    for(const s of both){
      tube(brass,[s*.187,.256,-.426],[s*.187,.515,.132],.051);
      tube(aluminium,[s*.187,.515,.132],[s*.187,.677,.446],.029);
      tube(gun,[s*.217,.479,0],[s*.309,.479,0],.069);
    }
    box(slate,0,.668,0,.881,.103,2.046,.037);
    box(creamPaint,0,.738,0,.983,.082,2.133,.033);
    box(vinyl,0,.804,0,.941,.076,2.044,.036);
    box(cloth,0,.848,0,.92,.124,2.021,.057);
    for(const s of both){
      box(lead,.475*s,.721,0,.05,.049,2.061,.016);
      for(const j of both){
        pole(aluminium,s*.432,.908,j*1.068,.367,.024);
        box(gun,s*.435,.794,j*1.059,.082,.105,.113,.021);
      }
      hose(nickel,.024,[.513*s,.727,-.805],[.513*s,1.015,-.805],[.513*s,1.07,-.712],
        [.513*s,1.07,-.276],[.513*s,1.018,-.222],[.513*s,.723,-.222]);
      box(putty,s*.512,.946,-.515,.04,.113,.537,.019);
      box(pine,s*.535,.952,-.515,.008,.031,.458);
      box(creamPaint,0,.946,1.075*s,.845,.278,.082,.03);
      box(pine,0,1.062,1.079*s,.872,.083,.093,.023);
      tube(aluminium,[-.441,1.108,s*1.068],[.441,1.108,s*1.068],.022);
    }
    stamp('aid',0,.921,1.119,.178,.142);
    stamp('tag',.263,.895,1.119,.226,.056);
    box(canvas,-.016,.952,-.733,.666,.115,.407,.052,.062,-.084,.028);
    for(let j=-1;j<=1;j++)box(cloth,-.022,.991,-.732+.123*j,.617,.035,.043,.016,.062,-.083,.028);
    const sheet=new T.PlaneGeometry(1,1,40,44),P=sheet.attributes.position,U=sheet.attributes.uv;
    for(let i=0;i<P.count;i++){
      const t=U.getX(i)*2-1,u=U.getY(i);
      const z=.913-u*1.394+.077*sin(4*t+1)*u*u+.041*cos(12*t+1.13)*u;
      const drift=.057*sin(7*u)-.054,wide=.667-.176*u+.052*sin(9*u);
      const bias=t-.029*sin(z*11),xx=t*wide+drift;
      const hang=max(0,abs(xx)-.438);
      const ripple=sin(t*23+u*7.3+2*sin(u*9))+sin(34*t-5*u)*.31+sin(7*t-19*u)*.64;
      const x=Math.sign(xx)*(min(.477,abs(xx))+hang*(.21+.12*sin(28*u)));
      const fold=.035*pow(.5+.5*cos(12*t+9*u),2)+.042*pow(.5+.5*sin(18*u+4*bias),3);
      const y=.948+fold+.023*ripple+.012*cos(t*17+u*29)-1.18*hang+.071*pow(u,5);
      P.setXYZ(i,x,y,z);
    }
    sheet.computeVertexNormals();add(canvas,sheet);
    const underside=sheet.clone(),index=underside.index.array;
    for(let i=0;i<index.length;i+=3){const t=index[i];index[i]=index[i+1];index[i+1]=t}
    underside.computeVertexNormals();add(cloth,underside,0,-.002,0);
    finish('bed');
  }

  // Shielded thermal stack. The amber channels spiral behind the vertical ribs.
  {
    pole(charcoal,0,1.923,0,3.844,.651,40);
    pole(copper,0,1.937,0,2.54,.692,40);
    for(const y of [.099,3.751]){
      pole(lead,0,y,0,.198,.973,32);pole(slate,0,y,0,.139,1.002,32);
    }
    for(const s of both){
      const h=(d)=>1.925+s*d;
      pole(grey,0,h(1.481),0,.491,.858,32);
      pole(putty,0,h(1.489),0,.334,.887,32);
      pole(orange,0,h(1.492),0,.061,.903,32);
      for(const a of [1.203,1.262,1.706])pole(gun,0,h(a),0,.062,.951,32);
      pole(brass,0,h(1.173),0,.049,.891,32);
    }
    pole(heat,0,1.93,0,2.294,.716,48);
    for(let j=0;j<18;j++){
      const y=.848+j*.127;
      pole(gun,0,y,0,.074,.763,40);
      pole(copper,0,y+.012,0,.031,.773,40);
      pole(honey,0,y+.0635,0,.027,.738,40);
    }
    const spiral=[];
    for(let i=0;i<=180;i++){
      const a=i*PI/20;
      spiral.push(v(.783*sin(a),.789+i*.0125,.783*cos(a)));
    }
    add(hot,new T.TubeGeometry(new T.CatmullRomCurve3(spiral),224,.016,6));
    for(let i=0;i<12;i++){
      const angle=i*tau/12;
      frame(0,0,0,0,angle,0,()=>{
        if(i%3===0){
          box(deep,0,1.931,.816,.252,2.466,.19,.034);
          box(lead,0,1.926,.911,.202,2.438,.064,.018);
          for(const y of [1.114,2.717]){
            box(dingy,0,y,.956,.236,.614,.069,.017);
            bolts(0,y,.995,.161,.5,.017);
            vent(0,y,.994,.152,.289,8,slate,gun);
          }
          box(slate,0,1.924,.94,.309,.874,.082,.026);
          stamp('core',0,2.115,.986,.239,.239);
          box(rubber,0,1.796,.985,.225,.132,.023);
          stamp('meter',0,1.795,.999,.196,.099,0,0,0,true);
          for(let j=-1;j<=1;j++)lamp(j*.074,1.606,.991,.038,.023,j?greenLight:honey);
        }else{
          pole(gun,0,1.915,.825,2.393,.068);
          pole(i%2?brass:nickel,0,1.929,.87,2.151,.048);
          for(const y of [1.013,1.926,2.835])pole(slate,0,y,.859,.089,.084);
        }
        for(const s of both){
          const y=1.925+1.486*s;
          box(lead,0,y,.891,.087,.373,.065,.014);
          for(const a of both)disk(aluminium,0,y+a*.121,.927,.027,.033,6);
        }
      });
    }
    finish('reactor');
  }

  // The last pressure boundary. An octagonal collar, two leaves and a glass iris.
  {
    box(slate,0,1.625,-.131,3.298,3.249,.287,.045);
    oct(gun,0,1.619,.027,3.191,3.116,.174,.41,.023);
    oct(putty,0,1.608,.083,3.038,2.986,.139,.384,.016);
    oct(lead,0,1.562,.131,2.747,2.815,.076,.345,.011);
    oct(shadow,0,1.55,.162,2.61,2.682,.043,.302,.01);
    oct(grey,0,1.553,.181,2.495,2.55,.045,.286,.009);
    oct(creamPaint,0,1.554,.199,2.358,2.448,.029,.263,.009);
    for(const s of both){
      const x=.556*s;
      oct(dingy,x,1.523,.215,1.035,2.189,.014,.172);
      oct(putty,x,1.52,.229,.972,2.136,.015,.154);
      oct(creamPaint,x,1.528,.238,.882,2.071,.013,.151);
      box(orange,.927*s,1.544,.247,.074,1.737,.012);
      box(gun,s*.067,1.612,.223,.057,2.286,.029);
      box(brass,s*.059,1.611,.239,.017,2.189,.011);
      for(const y of [.664,1.45,2.357]){
        box(slate,s*1.249,y,.198,.311,.201,.103,.024);
        box(lead,s*1.249,y,.247,.22,.137,.041,.012);
        pole(gun,s*1.288,y,.257,.206,.038);
        for(const a of both)pole(brass,s*1.288,y+a*.073,.259,.021,.041);
      }
      for(const y of [.49,1.027,1.722,2.463]){
        disk(gun,1.492*s,y,.16,.036,.041,10);
        disk(aluminium,1.492*s,y,.18,.03,.026,6);
      }
      box(grey,s*.651,1.04,.247,.521,.224,.021,.009);
      box(deep,s*.651,1.044,.26,.44,.147,.011);
      for(const a of both)box(lead,s*.651+a*.163,1.045,.272,.049,.095,.046,.01);
      tube(nickel,[s*.651-.164,1.041,.291],[s*.651+.164,1.041,.291],.022);
      stamp('warning',s*.533,.636,.253,.701,.089);
      for(let j=0;j<5;j++)box(s===1?orange:pine,s*.73,1.549+.036*j,.248,.197,.019,.008);
      box(slate,1.502*s,1.411,.184,.151,.507,.083,.022);
      lamp(1.501*s,1.411,.232,.055,.349,red);
      bolts(s*1.505,1.411,.232,.096,.429,.009);
    }
    box(rubber,0,1.55,.218,.049,2.48,.021);
    oct(charcoal,0,2.981,.181,1.735,.336,.074,.059);
    stamp('escape',0,2.981,.225,1.56,.29);
    box(gun,0,.157,.183,1.98,.171,.112,.025);
    box(nickel,0,.205,.24,1.798,.046,.041,.01);
    for(let j=-9;j<=9;j++)box(charcoal,j*.092,.14,.242,.051,.048,.012);
    disk(gun,0,1.86,.239,.071,.501,40);
    ring(nickel,0,1.86,.264,.443,.042,Z,48);
    disk(lead,0,1.86,.27,.036,.405,48);
    disk(shadow,0,1.86,.287,.021,.348,48);
    ring(brass,0,1.86,.295,.351,.015,Z,40);
    stamp('port',0,1.86,.299,.656,.656,0,0,0,true);
    for(let j=0;j<16;j++){
      const a=j*PI/8;
      disk(gun,.445*cos(a),1.86+.445*sin(a),.309,.027,.025,6);
    }
    stamp('caution',-.556,2.367,.252,.236,.236);
    stamp('tag',.552,2.345,.251,.415,.104);
    finish('shuttle');
  }

  // A service bench frozen halfway through a shift.
  {
    box(gun,0,.852,0,2.479,.087,.904,.022);
    box(putty,0,.906,0,2.495,.047,.918,.015);
    box(grey,0,.928,0,2.363,.018,.833,.008);
    box(nickel,0,.894,.456,2.326,.032,.009);
    for(const s of both){
      for(const a of both){
        box(gun,s*1.134,.411,a*.349,.098,.822,.104,.014);
        box(rubber,s*1.134,.044,a*.349,.136,.088,.132,.016);
        box(dingy,s*1.134,.494,a*.349,.11,.459,.116,.011);
      }
      box(slate,s*1.134,.184,0,.083,.066,.716,.011);
    }
    box(gun,0,.296,-.358,2.201,.088,.084,.014);
    box(lead,-.696,.5,-.001,.73,.625,.747,.017);
    for(let j=0;j<3;j++){
      const y=.305+j*.196;
      box(j===2?orange:putty,-.696,y,.376,.696,.176,.035,.011);
      box(rubber,-.716,y+.016,.399,.306,.041,.016,.005);
      box(aluminium,-.716,y+.029,.415,.278,.014,.028,.006);
      disk(j===2?brass:nickel,-.418,y,.399,.021,.021);
    }
    stamp('tag',-.577,.635,.398,.214,.053);
    const paper=(n,x,z,w,d,y,angle)=>{
      box(n==='plan'?blue:creamPaint,x,y,z,w,.002,d,0,0,angle);
      stamp(n,x,y+.0017,z,w,d,-PI/2,0,angle);
    };
    paper('plan',-.643,-.054,.476,.476,.94,.156);
    paper('report',-.396,.112,.241,.334,.943,-.35);
    paper('report',-.19,.127,.222,.318,.947,.18);
    // Folding rule, electrical tester and the day's abandoned repair.
    box(yellow,-.62,.956,-.015,.505,.025,.038,.006,0,.399);
    frame(.176,.946,-.121,0,-.265,0,()=>{
      box(orange,0,.032,0,.161,.067,.239,.014);
      box(gun,0,.063,0,.142,.017,.212,.007);
      stamp('meter',0,.073,-.048,.118,.057,-PI/2);
      pole(charcoal,0,.08,.046,.026,.037,12);
      box(putty,0,.095,.045,.008,.009,.055,0,.0,.4);
      for(const s of both)pole(s===1?chili:charcoal,s*.049,.081,.083,.021,.013);
    });
    hose(rubberRed,.005,[.207,1.031,-.031],[.286,.962,.073],[.443,.947,.102],[.619,.948,-.042],[.572,.946,-.211]);
    hose(rubber,.004,[.106,1.028,-.051],[.093,.964,.116],[.242,.947,.199],[.372,.949,.142],[.431,.947,-.216]);
    frame(.635,.956,.219,0,.43,0,()=>{
      tube(rubber,[-.208,0,0],[-.069,0,0],.023);
      tube(orange,[-.166,0,0],[-.074,0,0],.025);
      tube(aluminium,[-.072,0,0],[.149,0,0],.007);
      box(nickel,.154,0,0,.024,.005,.017);
    });
    for(let i=0;i<2;i++)frame(.89,.948,-.036+i*.101,0,-.58+i*.16,0,()=>{
      box(nickel,0,0,0,.227,.016,.034,.006);
      ring(aluminium,-.107,0,0,.032,.011,Y,12);pole(grey,-.107,.003,0,.011,.018,8);
      for(const s of both)box(aluminium,.119,0,s*.028,.071,.018,.021,.007,0,-s*.32);
    });
    for(let i=0;i<16;i++){
      const x=.28+rnd()*.375,z=-.386+rnd()*.137;
      pole(rnd()<.63?nickel:brass,x,.945,z,.017,.01+rnd()*.009,6);
      pole(gun,x,.954,z,.003,.006,8);
    }
    for(const [x,z] of [[-.932,.156],[-.881,.163]])ring(beige,x,.939,z,.058,.002,Y,30);
    pole(creamPaint,-.954,1.007,.061,.136,.052,28,.066);
    pole(coat(0x371f15,'soft'),-.954,1.075,.061,.005,.059,28);
    ring(creamPaint,-.954,1.077,.061,.063,.005,Y,28);
    ring(creamPaint,-1.021,1.012,.061,.037,.009,Z,16);
    pole(pine,-.954,1.04,.061,.015,.064,28);
    ring(rubber,-.985,.965,-.222,.069,.031,Y,20);
    finish('bench');
  }
  return templates;
};


// --- stalker.js ---
// Triarch. One rigidly weighted PBR surface, including the movable opercula,
// teeth, digitigrade limbs, contractile digits and two lines of sensory cilia.
window.makeStalker=function(T){
  'use strict';
  const V=T.Vector3, root=new T.Group(), TAU=Math.PI*2;
  const {sin,cos,pow,abs,sqrt,min,max}=Math, mix=(a,b,t)=>a+(b-a)*t;
  const sat=t=>min(1,max(0,t));
  function step(a,b,t){t=sat((t-a)/(b-a));return t*t*(3-2*t)}
  root.name='Triarch';
  const pos=[],rgb=[],idx=[],enamel=[],ib=[],wb=[],bones=[],local=[],links=[];
  let seed=718103;
  function rand(a,b){seed=(Math.imul(1664525,seed)+1013904223)>>>0;return mix(a,b,seed/4294967296)}
  function pivot(name,parent,x,y,z){
    const b=new T.Bone(),p=new V(x,y,z);
    b.name=name;b.slot=bones.length;
    bones.push(b);local.push(p);b.position.copy(p);
    if(parent){b.position.sub(local[parent.slot]);parent.add(b)}
    else links.push(b);
    return b;
  }
  function pigment(c,polish,light=0,grain=1){
    const v=new T.Color(c);return [v.r,v.g,v.b,polish,light,grain];
  }
  const pit=pigment(0x040406,.07,0,.2),skin=pigment(0x1c191c,.43),
    dark=pigment(0x15191d,.85),coal=pigment(0x252b2d,.96),plate=pigment(0x353b3d,.91),
    shell=pigment(0x495053,.82),bone=pigment(0x726d60,.63),tip=pigment(0x9f987f,.66,0,.36),
    tooth=pigment(0xdbcca0,.67,0,.17),tendon=pigment(0x502726,.97,0,.59),
    tissue=pigment(0x29151a,.76,0,.52),lip=pigment(0x45141a,.98,0,.41),
    nerve=pigment(0x794634,.95,0,.42),rim=pigment(0x5a625d,.84),mask=pigment(0x555852,.89,0,.54),
    dew=pigment(0x746e5c,1,0,.08),amber=pigment(0xffcd79,.41,1.6,.01),
    lumen=pigment(0xc78d4f,.43,.67,.05);
  function vert(j,p,c,l=1){
    const k=pos.length/3;
    pos.push(p.x,p.y,p.z);rgb.push(l*c[0],l*c[1],l*c[2]);
    enamel.push(c[3],c[4],c[5],j.slot*.337);
    ib.push(j.slot,0,0,0);wb.push(1,0,0,0);
    return k;
  }
  // Sweep a ridged, elliptical profile along a transported tangent frame.
  function sweep(b,rows,c,n=10,guide=null,ridge=0){
    const p=new V(),u=new V(),v=new V(),d=new V(),start=pos.length/3;
    for(let i=0;i<rows.length;i++){
      const A=rows[max(0,i-1)],B=rows[min(i+1,rows.length-1)],R=rows[i];
      d.set(B[0]-A[0],B[1]-A[1],B[2]-A[2]).normalize();
      if(i===0){
        if(guide)v.fromArray(guide);else v.set(0,1,0);
        if(abs(v.dot(d))>.96)v.set(0,0,1);
        if(abs(v.dot(d))>.96)v.set(1,0,0);
        u.crossVectors(v,d).normalize();
      }
      v.crossVectors(d,u).normalize();u.crossVectors(v,d).normalize();
      for(let k=0;k<n;k++){
        const a=TAU*k/n, x=cos(a),y=sin(a),mat=R[6]||c;
        const fluting=1+mat[5]*(.026*sin(4*a+start+i*.31)+.02*sin(9*a-start*.33+i*.9));
        const top=y<=0?y:mix(y,1-abs(x),ridge);
        p.set(R[0],R[1],R[2]).addScaledVector(u,R[3]*x*fluting)
         .addScaledVector(v,(R[4]??R[3])*top*fluting);
        vert(b,p,mat,(R[5]??1)*fluting*fluting*(1+ridge*.57*pow(max(0,y),17)));
        if(i){
          const q=start+(i-1)*n+k,r=start+(i-1)*n+(k+1)%n;
          idx.push(q,r,q+n,r,r+n,q+n);
        }
      }
    }
    const end=start+(rows.length-1)*n;
    for(let i=1;i<n-1;i++)idx.push(start,start+i+1,start+i,end,end+i,end+i+1);
  }
  function bulb(b,x,y,z,w,h,d,c,n=10,l=6){
    const a=[];
    for(let i=0;i<=l;i++){
      const t=Math.PI*i/l,s=max(.012,sin(t));
      a.push([x,y,z-d*cos(t),w*s,h*s]);
    }
    sweep(b,a,c,n,[0,1,0]);
  }
  function cord(b,pts,w,c,n=6){
    sweep(b,pts.map((p,i)=>[...p,w*(i===0||i===pts.length-1?.55:1)]),c,n);
  }
  function barb(b,P,Q,R,w,c,edge=c,aspect=1,n=7){
    const rows=[];
    for(const t of [0,.23,.51,.784,1]){
      const a=1-t,r=w*max(.014,pow(a,.75));
      rows.push([...P.map((p,k)=>p*a*a+2*a*t*Q[k]+t*t*R[k]),r,r*aspect,
        t===0?.68:1+.22*t,t>.7?edge:c]);
    }
    sweep(b,rows,c,n);
  }
  const torso=pivot('cage',null,0,1.105,0);
  const skull=pivot('occiput',null,0,1.72,-.53);
  const petals=[],whips=[],legs=[],arms=[];
  // A lean, tightly compressed thorax. Ribs overlap an exposed, striated
  // ventral wall. Their ends remain individually visible at eye height.
  sweep(torso,[
    [0,.883,.036,.081,.087],[0,.963,.045,.158,.124],[0,1.062,.04,.177,.143],
    [0,1.19,.027,.122,.111],[0,1.333,.026,.124,.12],[0,1.49,.018,.168,.144],
    [0,1.647,-.009,.22,.185],[0,1.785,-.017,.245,.219],
    [0,1.903,-.013,.237,.203],[0,2.008,.016,.205,.16],
    [0,2.075,.057,.133,.089],[0,2.098,.068,.061,.041]
  ],skin,20,[0,0,-1],.27);
  sweep(torso,[
    [0,1.826,.157,.168,.105],[0,1.961,.035,.215,.142],
    [0,1.977,-.093,.181,.143],[0,1.875,-.232,.129,.138],
    [0,1.771,-.344,.117,.142],[0,1.74,-.44,.09,.126]
  ],dark,17);
  for(let i=0;i<12;i++){
    const t=i/11,y=1.025+.961*t,z=.14+.123*t+.033*cos(9.2*t),w=.079+.097*t;
    sweep(torso,[[0,y-.051,z-.023,w*.62,.041],[0,y-.017,z,w,.082],
      [0,y+.034,z+.014,w*.89,.062],[0,y+.105,z+.078,.021,.017]],
      i%3?coal:plate,11,[0,0,1],.43);
  }
  for(const s of [-1,1]){
    bulb(torso,s*.139,1.055,.042,.111,.128,.123,coal,12);
    for(let i=0;i<6;i++){
      const a=.026+.017*i;
      cord(torso,[[s*(a+.017),.974,-.019],[s*(a+.027),1.102,-.085],
        [s*(a+.005),1.201,-.109+i*.009],[s*a,1.32,-.124+i*.008],
        [s*(a+.026),1.513,-.136+i*.006]],.008+rand(.002,.013),i%2?jointPigment(i):tissue,7);
    }
    for(let i=0;i<9;i++){
      const y=1.299+i*.066,w=.15+.133*sin(.18+i*.23),d=.116+.121*sin(.29+i*.186);
      const z=i/8;
      sweep(torso,[
        [s*.033,y+.089,.132,.014,.019],[s*w*.79,y+.068,.115,.033,.039],
        [s*w,y+.048,.032,.039,.034],[s*w*.95,y-.016,-d*.48,.041,.027],
        [s*w*.7,y-.044,-d*.818,.028,.028],[s*.064,y-.048,-d*.975,.017,.028],
        [s*.018,y-.012,-d,.009,.013]
      ],i%3===0?plate:coal,9,[0,1,0],.33);
      cord(torso,[[s*w*.93,y+.013,-d*.32],[s*w*.79,y-.051,-d*.71],
        [s*.084,y-.062,-d*.948],[s*.025,y-.034,-d*.965]],.008+z*.005,i%3?tendon:tissue);
    }
    for(let i=0;i<4;i++){
      const f=i/3;
      cord(torso,[[s*(.055+f*.068),1.52,-.181],[s*(.107+f*.069),1.714,-.19],
        [s*(.102+.074*f),1.88,-.217],[s*(.119+.038*f),1.893,-.303],
        [s*(.068+.04*f),1.714,-.377]],.012+.004*f,i%2?skin:tendon);
    }
    // Asymmetric shoulder mantles curve over the spine like worn keratin.
    const left=s<0?1:0;
    for(let i=0;i<5;i++){
      const f=i/4,x=.171+.19*f,y=2.044-.211*f+.042*left;
      sweep(torso,[
        [s*(x-.095),y-.12,-.247,.023,.025],
        [s*(x-.036),y-.032,-.167,.091,.077],
        [s*x,y+.012,-.026,.105,.101],
        [s*(x-.017),y+.036,.101,.107,.079],
        [s*(x-.023),y+.038,.216,.057,.049],
        [s*(x+.02),y+.074,.323+.028*left,.011,.013]
      ],i%2?coal:plate,14,[0,1,0],.49);
      cord(torso,[[s*(x+.025),y-.106,-.216],[s*(x+.062),y+.007,-.117],
           [s*(x+.054),y+.088,.042],[s*(x+.019),y+.096,.194]],
           .0085,i%2?dark:shell);
    }
    for(let i=0;i<4+left*2;i++){
      const f=i/(3+left*2), y=2.103-.164*f,x=.102+.225*f;
      barb(torso,[s*x,y-.061,.044],[s*(x+.079),y+.18-.041*f,.177],
        [s*(x+.046),y+.16+.03*left-.053*f,.413+.048*f],.065,coal,shell,.57,10);
    }
    for(let i=0;i<5;i++){
      const x=.055+.032*i;
      cord(torso,[[s*x,1.918,.008],[s*x,2.059,-.05],
          [s*(x-.012),1.993,-.197],[s*(x-.02),1.816,-.379]],.024-i*.0018,
          i%2?coal:dark,8);
    }
  }
  function jointPigment(i){return i%3?skin:tendon}
  sweep(torso,[[0,1.134,-.094,.014,.006],[0,1.34,-.165,.037,.025],
    [0,1.571,-.213,.04,.026],[0,1.769,-.248,.036,.027],[0,1.89,-.203,.016,.021]],
    dark,10,[0,0,-1],.56);
  for(let i=0;i<7;i++){
    const y=1.304+.061*i,z=-.158-.014*i;
    barb(torso,[0,y+.076,z],[0,y+.028,z-.057],[0,y-.03,z-.029],.026,plate,shell,.68);
  }

  // Opercula are built as curved, double-walled shells. All jaws are peers:
  // the gullet behind them is recessed, with concentric cartilage folds.
  const cx=1.72, cz=-.53;
  function polar(a,r,z){
    return [sin(a)*r,cx+cos(a)*r*1.185,cz+z];
  }
  bulb(skull,0,cx+.026,cz+.156,.168,.207,.116,dark,18,10);
  bulb(skull,0,cx,cz+.089,.173,.19,.081,tissue,18,10);
  bulb(skull,0,cx,cz+.052,.117,.142,.076,pit,20,10);
  for(let j=0;j<5;j++){
    const rows=[];
    for(let k=0;k<=48;k++){
      const a=k/48*TAU, r=.076+.015*j+.003*cos(8*a+j);
      rows.push([...polar(a,r,-.015-.002*j+.016*sin(3*a+j*.26)),.009+.003*sin(11*a+j)]);
    }
    sweep(skull,rows,j===0?pit:j%2?lip:tissue,7,[0,0,1]);
  }
  for(let i=0;i<53;i++){
    const a=(i+rand(-.14,.14))/53*TAU,r=rand(.097,.132);
    barb(skull,polar(a,r,.003),polar(a+.047,r-.022,-.072),
         polar(a+rand(-.122,.111),r-rand(.031,.074),rand(-.061,-.025)),rand(.003,.0075),
         i%4?bone:nerve,i%3?tooth:tip,.76,6);
  }
  // A vocal diaphragm behind the rasping teeth. Fourteen curved pairs
  // cinch shut in sequence, with deep sockets occluding the torch reflection.
  const valve=pivot('syrinx',skull,0,cx,cz-.019);
  const blood=pigment(0x55222a,.84,.012,.43),plum=pigment(0x41121b,1.08,.034,.5);
  const pale=pigment(0x9f604c,1.09,0,.31),ceramic=pigment(0xc1b7a6,.67,0,.17);
  const vitreous=pigment(0x18292b,1.201,.015,.048),lensGold=pigment(0xcfa05c,1.09,.164,.064);
  const valveBlack=pigment(0x070308,.06,-.69,.036);
  bulb(valve,0,cx,cz-.028,.087,.096,.008,valveBlack,26,9);
  for(let i=0;i<28;i++){
    const a=TAU*i/28;
    const gap=.031+.0085*cos(a*3)+.004*sin(a*5+.361);
    const channel=[];
    for(let j=0;j<=7;j++){
      const f=j/7;
      const r=.089+f*(gap-.089);
      const z=-.012-.034*sin(2.49*f)+.0041*cos(8*a+.9);
      channel.push([...polar(a+f*f*.343,r,z),.003+.0055*(1-f),.0052+.003*(1-f),
                   .34+.61*sin(f*2.9),j<2?plum:i%2?blood:tendon]);
    }
    sweep(valve,channel,blood,7,[0,0,1],.16);
    if(i%2===0){
      const A=polar(a,.068,-.022),B=polar(a+.05,.052,-.059),C=polar(a+.518,gap*.81,-.052+.008*sin(4*a));
      barb(valve,A,B,C,.00483,nerve,ceramic,.57,7);
    }
  }
  for(let angleIndex=0;angleIndex<23;angleIndex++){
     const f=TAU*angleIndex/23;
     const u=polar(f,.104,-.014);
     const w=.004+rand(.0,.003);
     bulb(skull,...u,w,w*1.42,w*1.15,blood,8,5);
     const stem=[u,polar(f-.088,.097,-.043),polar(f+.052,.088,-.053),polar(f+.12,.091,-.069)];
     cord(skull,stem,.00127,dew,5)
  }
  for(let j=0;j<3;j++){
    const theta=j*TAU/3,b=pivot('operculum.'+j,skull,...polar(theta,.176,.092));
    const axis=new V(cos(theta),-sin(theta),0);
    petals.push({b,axis,tip:petal});
    function petal(t,w,offset=0){
      const a=theta+w*(.925+.072*sin(t*3.2)), edge=abs(w);
      const length=j===0?.217:.177;
      const r=.017+(length+.026*(1-edge*edge))*t+.006*sin(t*4.12+w*5);
      const z=-.118+.197*t*t-.058*sin(t*Math.PI)*(1-edge*.92)+.009*edge
        +.003*sin(w*17+t*3)+offset;
      return polar(a,r,z);
    }
    const res=26,rings=17,p=new V();
    for(let face=0;face<2;face++){
      const start=pos.length/3;
      for(let h=0;h<=rings;h++){
        for(let i=0;i<=res;i++){
          const t=h/rings,w=2*i/res-1,edge=abs(w);
          const row=petal(t,w,face?.022:0);
          const m=face?tissue:edge>.923?dark:edge>.824?plate:j===0?mask:plate;
          vert(b,p.fromArray(row),m,(.69+.38*sin(t*2.77))*(1-.34*edge)+.13*cos(w*16+t));
          if(h&&i){
            const a=start+h*(res+1)+i;
            if(face)idx.push(a-res-2,a-res-1,a,a-res-2,a,a-1);
            else idx.push(a-res-2,a,a-res-1,a-res-2,a-1,a);
          }
        }
      }
    }
    for(const s of [-1,1]){
      const tendonPath=[];
      for(let k=0;k<=9;k++)tendonPath.push(petal(k/9,s,.01));
      cord(b,tendonPath,.012,lip,8);
      for(let k=0;k<15;k++){
        const f=.073+k*.0578,a=theta+s*.98,p=petal(f,s,.005);
        const length=rand(.022,.047)*(.71+.4*sin(f*Math.PI));
        const end=[p[0]-sin(a)*length+s*cos(a)*.018,
          p[1]-cos(a)*length*1.2-s*sin(a)*.018,p[2]-.005+rand(-.007,.012)];
        barb(b,p,[(p[0]+end[0])*.5+s*cos(a)*.024,(p[1]+end[1])*.5-s*sin(a)*.024,p[2]-.012],
          end,rand(.0036,.0066),k%4?bone:nerve,k%5?tooth:tip,.77,6);
      }
      const ledge=[];
      for(let k=0;k<=9;k++)ledge.push(petal(k/9,s*.81,-.003));
      cord(b,ledge,.0085,coal,7);
      for(let k=0;k<5;k++){
        const t=.317+.101*k;
        barb(b,petal(t,s*.86),petal(t+.14,s*.672,-.021),
             petal(t+.17,s*.32,-.003),.0098,coal,shell,.55,7);
      }
      for(let k=0;k<(j===0?5:2);k++){
        const f=(j===0?.243:.497)+.067*k,a=petal(f,s*(.398+.039*k),-.005),w=.00285+.00155*sin(k*.81);
        bulb(b,...a,w*2.04,w*1.6,w*1.66,pit,8,4);
        bulb(b,a[0],a[1],a[2]-.001-w*1.1,w*.85,w*1.39,w*.79,
             k===0||k===3?amber:lumen,7,5);
      }
    }
    // Countershading, overlapping fine ridges, socket pores and two rows
    // of flexible whiskers. Each half is bound to the operating jaw.
    for(const sign of [-1,1]){
       const A=sign;
       for(let r=0;r<10;r++){
         const seam=[],trace=[];
         for(let i=0;i<=7;i++){
           const s=i/7,t=.175+r*.069+s*.116;
           const u=A*(.052+.752*s-.047*sin(t*11.));
           seam.push(petal(t,u,-.0024-.0026*sin(Math.PI*s)));
           trace.push(petal(t+.015,u,.023))
         }
         cord(b,seam,.00131+r*.000104,r%2?shell:coal,5);
         cord(b,trace,.00195,r%3?blood:pale,5)
       }
       for(let i=0;i<11;i++){
         const t=.15+i*.0657,point=petal(t,sign*.657,-.0036);
         const w=.00217+.00266*sin(t*3.42);
         bulb(b,...point,w*1.71,w*1.76,w*.81,coal,8,5);
         bulb(b,point[0],point[1],point[2]-.00194,w*1.05,w*.94,w*.701,pit,8,4);
         if(i%2)continue;
         const v=petal(t,sign*.942,.0031);
         const K=v.map((x,n)=>x+([.016*sin(theta+.94*sign),.016*cos(theta+.94*sign),-.031][n]));
         const Y=v.map((x,n)=>x+([.022*sin(theta+.94*sign),.022*cos(theta+.94*sign),-.036-rand(.0,.025)][n]));
         barb(b,v,K,Y,.00176,tendon,nerve,.92,5)
       }
       for(let k=0;k<4;k++){
         const t=.504+k*.0815,pt=petal(t,sign*(.314-.009*k),-.011),s=.55+.45*sin(.4+k*.67);
         const [x,y,z]=pt,w=(j===0?.012:.0085)*s;
         bulb(b,x,y,z,w*1.33,w*1.19,w*.843,coal,12,7);
         bulb(b,x,y,z-.0041,w,w*.894,w*.979,vitreous,13,8);
         const r=.54*w,spots=[];
         for(let n=0;n<=16;n++){
            let a=TAU*n/16;spots.push([x+r*sin(a),y+.73*r*cos(a),z-w*.82-.0046])
         }
         cord(b,spots,.00093,k%2?lumen:lensGold,5);
         bulb(b,x-.0018,y+.0024,z-w-.0046,.00116,.00102,.00061,dew,6,4)
       }
       for(let i=0;i<9;i++){
         let v=petal(.257+i*.072,sign*.966,.0121);
         let u=petal(.286+i*.072,sign*.887,.019);
         let w=petal(.322+i*.072,sign*.96,.019);
         cord(b,[v,u,w],.0048,i%2?blood:lip,6)
       }
    }
    const nose=[];
    for(let k=0;k<=10;k++)nose.push(petal(k/10,0,-.004));
    cord(b,nose,.006,j===0?rim:coal);
    if(j!==0){
      const s=j===1?1:-1;
      barb(b,petal(.82,s*.27),[s*.182,1.53,-.614],
        [s*.137,1.421+s*.016,-.652],.033,coal,bone,.66,9);
    }
  }
  // Fine wet folds and split plates around the maxillary hinge.
  for(const s of [-1,1]){
    for(let i=0;i<5;i++){
      const x=.142+.011*i,y=1.894-i*.037;
      barb(skull,[s*(x-.02),y+.026,-.486],[s*(x+.069),y-.025,-.451],
           [s*(x+.016),y-.175,-.363],.033,coal,shell,.74,9);
      cord(skull,[[s*x,y,-.511],[s*(x+.029),y-.026,-.493],
           [s*(x+.031),y-.099,-.454],[s*.167,y-.16,-.345]],.008,i%2?tendon:tissue);
    }
    for(let i=0;i<4;i++){
      const x=.051+i*.021;
      cord(skull,[[s*x,1.542,-.444],[s*(x+.011),1.484,-.423],[s*(x+.061),1.507,-.357],
        [s*(x+.083),1.691,-.312],[s*.136,1.786,-.346]],.009+i*.002,i%2?skin:nerve);
    }
  }

  // Long bones are authored on a unit -Y axis. Their cross sections and the
  // tendon sheaths move together when the solver aligns them to their joints.
  for(const s of [-1,1]){
    const femur=pivot('femur.'+s,null,0,0,0), tibia=pivot('tibia.'+s,null,0,0,0),
      metatarsal=pivot('hock.'+s,null,0,0,0),foot=pivot('pes.'+s,null,0,0,0);
    legs.push({s,femur,tibia,metatarsal,foot});
    sweep(femur,[
      [0,.064,0,.081,.099],[0,-.07,-.01,.098,.115],[s*.009,-.221,-.012,.119,.137],
      [s*.022,-.419,-.014,.114,.139],[s*.016,-.638,-.006,.083,.109],
      [s*.011,-.81,0,.068,.077],[0,-1.03,0,.061,.068]
    ],skin,14,[0,0,-1]);
    sweep(femur,[
      [s*.026,.024,-.021,.074,.106],[s*.053,-.132,-.043,.108,.119],
      [s*.059,-.314,-.052,.104,.128],[s*.059,-.487,-.063,.082,.098],
      [s*.051,-.706,-.073,.052,.056],[s*.022,-.881,-.064,.006,.014]
    ],coal,14,[0,0,-1],.49);
    for(let i=0;i<5;i++){
      const z=.11-.037*i;
      cord(femur,[[s*.054,-.08,z*.75],[s*.105,-.276,z],
        [s*.113,-.431,z],[s*.082,-.713,z*.71],[s*.054,-.921,z*.59]],
        .009+.004*sin(i*2.6),i%3?tissue:tendon);
    }
    for(let i=0;i<4;i++){
      const t=-.106-i*.123;
      barb(femur,[s*.029,t,-.144],[s*.186,t-.083,-.111],
         [s*.127,t-.25,.027],.045-i*.004,plate,shell,.64);
    }
    bulb(tibia,0,-.007,.01,.079,.171,.091,dark,12);
    sweep(tibia,[[0,.117,-.061,.041,.031],[0,-.013,-.086,.074,.049],
      [0,-.132,-.072,.061,.039],[0,-.259,-.044,.027,.026],
      [0,-.368,-.034,.008,.009]],plate,12,[0,0,-1],.52);
    sweep(tibia,[[0,-.013,0,.062,.071],[0,-.146,.014,.062,.082],
      [0,-.296,.025,.069,.086],[0,-.51,.026,.054,.059],[0,-.795,.018,.034,.034],
      [0,-.957,.013,.036,.042],[0,-1.064,.032,.053,.064]],coal,12,[0,0,-1],.48);
    for(let i=0;i<3;i++){
      const f=i-1;
      cord(tibia,[[s*.021*f,-.051,.073],[s*.052*f,-.251,.092],
        [s*.044*f,-.467,.098],[s*.021*f,-.716,.078],[s*.02*f,-1,.054]],.012,i===1?skin:tendon);
    }
    barb(tibia,[s*.031,-.012,.043],[s*.104,-.121,.093],[s*.068,-.144,.189],
         .034,plate,shell);
    sweep(metatarsal,[[0,.1,.02,.046,.063],[0,-.042,.007,.048,.053],
      [0,-.253,-.005,.033,.039],[0,-.558,-.021,.031,.044],
      [0,-.877,-.008,.046,.052],[0,-1.058,0,.059,.048]],dark,10,[0,0,-1],.44);
    for(const side of [-1,1]){
      cord(metatarsal,[[side*.036,-.037,.029],[side*.044,-.327,.039],
           [side*.04,-.631,.024],[side*.032,-.956,.011]],.009,tendon);
    }
    bulb(foot,0,.068,-.031,.078,.063,.116,skin);
    for(let k=-1;k<=1;k++){
      const x=k*.051,z=abs(k)*.044;
      sweep(foot,[[x*.65,.078,-.016,.033,.039],[x,.072,-.094,.037,.044],
          [x*1.36,.047,-.153+z*.51,.028,.025],[x*1.62,.039,-.214+z,.024,.021],
          [x*1.78,.017,-.282+z,.001,.003,1.14,bone]],coal,8);
      barb(foot,[x*1.3,.055,-.135+z*.52],[x*1.51,.096,-.233+z],
          [x*1.9,.006,-.307+z],.024,plate,tip,.74);
    }
    barb(foot,[s*.012,.079,.03],[s*.029,.11,.139],[s*.061,.019,.161],.033,coal,bone);

    const upper=pivot('humerus.'+s,null,0,0,0),radius=pivot('radius.'+s,null,0,0,0),
      hand=pivot('carpus.'+s,null,0,0,0), digits=[];
    arms.push({s,upper,radius,hand,digits});
    sweep(upper,[
      [0,.127,.012,.058,.063],[0,.006,.007,.116,.122],[0,-.152,0,.11,.134],
      [s*.012,-.337,-.015,.094,.097],[s*.014,-.543,-.017,.071,.091],
      [s*.005,-.793,0,.049,.057],[0,-1.022,0,.052,.047]],skin,14,[0,0,-1]);
    sweep(upper,[[0,.073,0,.073,.077],[s*.053,-.051,-.01,.104,.137],
      [s*.064,-.211,-.019,.094,.133],[s*.076,-.37,-.021,.066,.089],
      [s*.083,-.579,.001,.019,.042],[s*.071,-.712,.039,.006,.016]],
      coal,14,[0,0,-1],.61);
    for(let i=0;i<5;i++){
      const z=.086-.039*i;
      cord(upper,[[s*.017,-.027,z],[s*.014,-.29,z*1.25],[s*.033,-.474,z*1.18],
        [s*.058,-.667,z*.79],[s*.027,-.974,z*.54]],.014,i%2?tendon:tissue);
      const h=-.143-i*.082;
      barb(upper,[s*.073,h,-.128+i*.01],[s*.191-i*s*.01,h-.079,-.042],
           [s*.119,h-.149,.044],.032,plate,shell,.59);
    }
    bulb(radius,0,0,.01,.069,.116,.074,dark,10);
    sweep(radius,[
      [0,.04,0,.054,.062],[0,-.103,-.009,.074,.079],[0,-.211,-.014,.082,.096],
      [s*.011,-.457,-.011,.064,.072],[s*.007,-.652,0,.04,.048],
      [0,-.873,0,.035,.041],[0,-1.024,0,.048,.041]
    ],tissue,12,[0,0,-1]);
    sweep(radius,[
      [s*.028,.06,.054,.044,.058],[s*.038,-.156,.014,.068,.079],
      [s*.047,-.246,-.031,.071,.09],[s*.044,-.479,-.048,.047,.052],
      [s*.032,-.704,-.049,.028,.026],[s*.01,-.937,-.039,.006,.007]
    ],coal,12,[0,0,-1],.59);
    barb(radius,[s*.029,-.26,.047],[s*.111,.107,.108],[s*.077,.243,.169],
         .059,plate,shell,.76,9);
    for(let i=0;i<4;i++){
      const x=-.06+i*.029;
      cord(radius,[[s*x*.7,-.061,-.028],[s*x,-.208,-.079],[s*x,-.452,-.073],
        [s*x*.76,-.713,-.039],[s*x*.46,-.901,-.041],[s*x*.71,-1.012,-.03]],
        .009-i*.00063,i%2?nerve:skin);
      const y=-.103-.117*i;
      barb(radius,[s*(.049-.004*i),y,-.091+i*.008],[s*(.134-.011*i),y-.013,-.051],
        [s*(.106-.009*i),y+.074,.049],.031,plate,rim,.54);
    }
    sweep(hand,[[0,.023,0,.042,.036],[0,-.039,0,.055,.041],[0,-.11,-.011,.073,.043],
      [0,-.17,-.022,.077,.034],[0,-.204,-.031,.06,.024]],coal,12,[0,0,1],.23);
    for(let i=0;i<4;i++){
      const f=i-1.5,x=s*f*.044,y=-.20+.016*abs(f),z=-.027+.006*f;
      const len=[.148,.178,.159,.131][i];
      const digit=pivot('phalanx.'+s+'.'+i,hand,x,y,z);
      const claw=pivot('unguis.'+s+'.'+i,digit,x*1.52,y-len,z-.016);
      digits.push({digit,claw,f});
      cord(hand,[[s*f*.015,-.021,.032],[x*.72,-.102,.035],[x,-.17,.011],[x,y,z]],
           .009,i%2?plate:shell);
      bulb(digit,x,y,z,.024,.028,.026,plate,8,4);
      sweep(digit,[[x,y,z,.021,.02],[x*1.25,y-len*.37,z+.004,.016,.017],
        [x*1.48,y-len*.84,z-.007,.013,.015],[x*1.52,y-len,z-.016,.021,.02]],dark,8);
      cord(digit,[[x,y,z-.018],[x*1.28,y-len*.45,z-.017],
        [x*1.48,y-len*.96,z-.034]],.0055,tendon);
      const k=x*1.52;
      sweep(claw,[[k,y-len+.009,z-.014,.019,.018],
        [k*1.09,y-len-.038,z-.032,.017,.019],[k*1.17,y-len-.085,z-.051,.013,.015],
        [k*1.25,y-len-.11,z-.083,.017,.02]],coal,8);
      barb(claw,[k*1.21,y-len-.092,z-.061],[k*1.29,y-len-.186,z-.116],
        [k*1.13-s*.027,y-len-.186,z-.216+.015*f],.018,plate,tip,.83,9);
    }
    sweep(hand,[[-s*.042,-.064,-.01,.028,.027],[-s*.091,-.098,-.043,.025,.032],
      [-s*.114,-.14,-.081,.024,.023],[-s*.108,-.214,-.136,.019,.023]],dark,8);
    barb(hand,[-s*.111,-.192,-.122],[-s*.118,-.254,-.201],[-s*.042,-.289,-.234],
         .021,plate,tip,.78);
  }
  for(let c=0;c<4;c++){
    const side=c%2?1:-1, length=[.881,.581,.481,.318][c],count=c<2?11:8;
    const joints=[],step=length/count;
    let prev=torso;
    const x=side*(.167+.025*c),y=1.997-.061*c,z=.087-.034*c;
    for(let i=0;i<count;i++){
      const f=i/count,h=z+i*step,w=(.021-.002*c)*(1-.89*f);
      const j=pivot('filament.'+c+'.'+i,prev,x,y,h);
      sweep(j,[[x,y,h-.014,w*.83],[x,y,h,w],[x,y,h+.008,w*1.02,w*1.02,1,plate],
        [x,y,h+step,w*.83],[x,y,h+step+.005,w*.69]],i%3?dark:coal,7);
      if(i===count-1)barb(j,[x,y,h],[x,y+.007,h+step],[x,y-.017,h+step+.071],w,coal,bone);
      joints.push(j);prev=j;
    }
    whips.push({side,joints,c});
  }
  // Wet radial filaments are weighted to two neighbouring jaw shells.
  // The loose centre hangs, then tightens as their anchors separate.
  const mucus=pigment(0x839989,1.2,.06,.012);
  for(let j=0;j<3;j++){
    const jaw=petals[j],next=petals[(j+1)%3];
    for(let k=0;k<12;k++){
      const f=.16+rand(.03,.59),u=jaw.tip(f,.96,.02),v=next.tip(f+rand(-.04,.057),-.968,.019);
      const w=rand(.00071,.00215),drop=rand(.006,.078);
      let start=pos.length/3,rows=[];
      for(let h=0;h<=7;h++){
        const t=h/7,bow=sin(Math.PI*t);
        rows.push([mix(u[0],v[0],t),mix(u[1],v[1],t)-drop*bow,mix(u[2],v[2],t)-.016*bow,w*(1-.59*bow)])
      }
      sweep(jaw.b,rows,mucus,4);
      for(let i=start;i<pos.length/3;i++){
        let x=Math.floor((i-start)/4)/7;
        ib[i*4+1]=next.b.slot;wb[i*4]=1-x;wb[i*4+1]=x
      }
    }
  }
  // Twisting, partially skinned throat cords bridge the moving skull
  // and shoulder girdle. Movement stretches the membrane between them.
  for(let s of [-1,1])for(let k=0;k<8;k++){
     let rows=[],w=k/7,start=pos.length/3;
     for(let i=0;i<=10;i++){
        let f=i/10,drop=sin(Math.PI*f);
        let x=s*mix(.119+.053*w,.084+.151*w,f)+s*(.029+.034*w)*drop;
        let y=mix(1.589+.121*w,1.464+.431*w,f)-(.019+.044*(1-w))*drop;
        let z=mix(-.531+.06*w,-.194+.06*w,f)+.016*cos(7*f+6*w)*drop;
        rows.push([x,y,z,(.006+.0041*sin(i*2.44+k))*(1.21-.39*drop),.0082+.006*w])
     }
     sweep(skull,rows,k%4===0?nerve:k%3===0?tissue:tendon,7);
     for(let i=start;i<pos.length/3;i++){
        let x=Math.floor((i-start)/7)/10;
        const f=x*x*(3-2*x);
        ib[i*4+1]=torso.slot;wb[i*4]=1-f;wb[i*4+1]=f
     }
  }
  const crest=[];
  for(let side of [-1,1]){
    for(let j=0;j<7;j++){
      const f=j/6,base=[side*(.194+f*.16),2.014-.274*f,-.004-.13*f];
      const b=pivot('shroud.'+side+'.'+j,torso,...base);
      crest.push({b,side,f});
      const route=(t,s)=>[base[0]+side*(.37-.071*f)*t,base[1]+(.318-.53*f)*t+.061*sin(t*3.142)+s*.05,base[2]+.4*t*t-.03*s];
      const rows=[];
      for(let k=0;k<8;k++){
        const t=k/7,s=1-t,w=.082*(.031+pow(s,.62));
        rows.push([...route(t,0),w*.41,w*.72,.77+sin(t*6)*.22,k===7?bone:k>4?shell:coal])
      }
      sweep(b,rows,plate,11,[0,1,0],.51);
      cord(b,[route(.0,-.96),route(.34,-.71),route(.58,-.51),route(.83,-.25)],.011,tendon);
      for(let k=0;k<6;k++){
        const t=k/8;
        barb(b,route(t,.22),route(t+.13,.666),route(t+.17,.063),.012,skin,plate,.67,6)
      }
    }
    // Secondary curved palps fold back into the lower jaw when the animal runs.
    for(let k=0;k<3;k++){
      const x=side*(.137+k*.025),y=1.617+.076*k;
      const b=pivot('palp.'+side+'.'+k,skull,x,y,-.487);
      crest.push({b,side,f:k/2,palp:true});
      const base=[x,y,-.487],bend=[x*1.61,y-.09,-.61],tip1=[x*1.81,y-.136,-.782+.046*k];
      sweep(b,[[...base,.025,.033],[...bend,.029,.036],[...tip1,.015,.019]],tissue,8);
      cord(b,[[x+.016*side,y+.015,-.503],[x*1.66,y-.073,-.623],[tip1[0],tip1[1]+.011,tip1[2]]],.008,plate);
      barb(b,tip1,[x*1.92,y-.166,-.889],[x*1.11,y-.222,-.912+.029*k],.02,plate,tip)
    }
  }
  const g=new T.BufferGeometry();
  g.setAttribute('position',new T.Float32BufferAttribute(pos,3));
  g.setAttribute('color',new T.Float32BufferAttribute(rgb,3));
  g.setAttribute('enamel',new T.Float32BufferAttribute(enamel,4));
  g.setAttribute('skinIndex',new T.Uint16BufferAttribute(ib,4));
  g.setAttribute('skinWeight',new T.Float32BufferAttribute(wb,4));
  g.setIndex(idx);g.computeVertexNormals();
  const state=new T.Vector3();
  const material=new T.MeshStandardMaterial({name:'Triarch / nacre and tendon',vertexColors:true,
      side:T.DoubleSide,roughness:.35,metalness:.25,envMapIntensity:.71});
  // Texturing in the unposed frame pins the fine detail to the individual
  // bones even when a joint turns through more than a right angle.
  material.onBeforeCompile=shader=>{
    shader.uniforms.duct={value:window.hullChitin||null};
    shader.uniforms.dRange={value:window.hullChitin?
      (window.hullChitin.colorSpace===T.SRGBColorSpace?1:0):-1};
    shader.uniforms.dState={value:state};
    shader.vertexShader='attribute vec4 enamel; varying vec4 dE; varying vec3 dP,dN;\n'+
      shader.vertexShader.replace('#include <begin_vertex>',
        '#include <begin_vertex>\n dE=enamel; dP=position; dN=normal;');
    shader.fragmentShader=`
      uniform sampler2D duct;
      uniform float dRange;
      uniform vec3 dState;
      varying vec3 dP,dN;
      varying vec4 dE;
      float exoMap(vec3 p,vec3 w){
        vec3 d=vec3(texture2D(duct,p.zy+.127).r,texture2D(duct,p.xz+.631).r,
                    texture2D(duct,p.xy+.416).r);
        return dRange<-.5?.38:dot(w,dRange>.5?sqrt(d):d);
      }
    `+shader.fragmentShader.replace('#include <roughnessmap_fragment>',`
        #include <roughnessmap_fragment>
        vec3 dW=dN*dN;dW*=dW;dW/=max(.0001,dW.x+dW.y+dW.z);
        vec3 dC=dP*vec3(.726,.45,.661)+dE.w;
        dC.x+=dP.z*.066+.043*dP.y;
        float pits=exoMap(dC,dW), fine=exoMap(dC*3.17-.213,dW);
        float nacre=smoothstep(.135,.545,.78*pits+.22*fine);
        float micro=exoMap(dC*13.9+fine*.046,dW);
        float groove=sin(453.6*dP.x+121.3*dP.z+sin(150.*dP.y)*.94+pits*2.29);
        float dh=dE.z*(.00563*pits+.00171*fine+.00072*micro+.00018*groove);
        diffuseColor.rgb*=mix(1.,.19+1.28*nacre+.32*fine,dE.z);
        roughnessFactor=clamp(.756-.465*dE.x+(.38-pits)*.38*dE.z+.126*(micro-.46),.134,.88);
        diffuseColor.rgb*=.836+micro*.374+.032*groove;
        float vein=smoothstep(.008,.084,diffuseColor.r-diffuseColor.g);
        diffuseColor.rgb+=vec3(.027,.0028,.0011)*vein*(1.-fine);
        float helix=pow(max(.0,1.-abs(sin(dP.y*264.+dP.x*196.+micro*3.85))),3.);
        diffuseColor.rgb*=1.-vein*helix*.23;
      `).replace('#include <metalnessmap_fragment>',`
        #include <metalnessmap_fragment>
        metalnessFactor=.27*dE.x;
      `).replace('#include <normal_fragment_maps>',`
        #include <normal_fragment_maps>
        vec3 dX=dFdx(-vViewPosition),dY=dFdy(-vViewPosition);
        vec3 dU=cross(dY,normal),dV=cross(normal,dX);
        float dJ=dot(dX,dU);
        vec3 gradD=(dU*dFdx(dh)+dV*dFdy(dh))*sign(dJ)/max(1.e-9,abs(dJ));
        normal=normalize(normal-gradD/(1.+length(gradD)*1.21));
      `).replace('#include <opaque_fragment>',`
        float falloff=pow(1.-clamp(dot(normalize(vViewPosition),normal),0.,1.),3.);
        vec3 dEdge=mix(vec3(.011,.053,.071),vec3(.068,.025,.007),
          smoothstep(.34,.81,normal.x*.5+.5));
        outgoingLight*=mix(1.,.37+.79*nacre,dE.z);
        outgoingLight+=falloff*dEdge*dE.x*(.27+nacre);
        outgoingLight+=diffuseColor.rgb*(.049+.03*dE.x+dE.y*
          (.88+.27*dState.y+.22*dState.z+.055*sin(dState.x*4.47+dE.w)));
        float wet=clamp(dE.x*.9,0.,1.);
        vec3 pearl=vec3(.044,.069,.072)*wet*falloff*min(1.,nacre*1.52);
        outgoingLight+=pearl*(.73+.31*groove);
        if(dE.y<-.54)outgoingLight*=.084;
        #include <opaque_fragment>
      `);
  };
  const mesh=new T.SkinnedMesh(g,material);
  mesh.name='Triarch / folded carapace';
  mesh.boundingSphere=new T.Sphere(new V(0,1.12,-.17),2.57);
  mesh.castShadow=true;
  root.add(mesh);mesh.add(...links);
  mesh.updateMatrixWorld(true);
  mesh.bind(new T.Skeleton(bones));

  const down=new V(0,-1,0),axis=new V(),toward=new V(),delta=new V(),
    a=new V(),b=new V(),c=new V(),d=new V();
  function align(j,a,b){
    delta.subVectors(b,a);const l=max(.0001,delta.length());
    j.position.copy(a);j.scale.y=l;
    j.quaternion.setFromUnitVectors(down,delta.multiplyScalar(1/l));
  }
  function solve(j,k,A,B,C,poleX,poleY,poleZ,r,s){
    axis.subVectors(C,A);
    const len=max(.0001,axis.length());axis.multiplyScalar(1/len);
    toward.set(poleX,poleY,poleZ);
    toward.addScaledVector(axis,-toward.dot(axis)).normalize();
    const z=max(.01,min(len*.91,(len*len+r*r-s*s)/(.0001+2*len)));
    B.copy(A).addScaledVector(axis,z).addScaledVector(toward,sqrt(max(.0016,r*r-z*z)));
    align(j,A,B);align(k,B,C);
  }
  let phase=0,drive=0;
  function update({time=0,dt=1/60,speed=0,alert=0,attack=-1,seized=false,wind=0,rush=0,recover=0,stridePhase=null,proximity=0,drop=0}={}){
    const t=time,run=sat(speed/5.1),chase=sat(alert),biting=attack>=0?1:0;
    const wrench=step(.302,.475,attack)*(1-step(.48,.587,attack));
    const recoil=step(.524,.585,attack)*(1-step(.589,.669,attack));
    const clampJaw=step(.666,.759,attack)*(1-step(.795,.92,attack));
    const brace=step(0,.193,attack)*(1-step(.285,.52,attack));
    const lunge=step(.292,.569,attack),snap=step(.452,.564,attack)*(1-step(.573,.671,attack));
    const tear=step(.635,.982,attack),open=step(.142,.501,attack);
    const tuck=step(.03,.93,wind)*(1-biting),spring=rush*(1-biting),rest=recover*(1-biting),stalk=(tuck*.304+rest*.396+spring*.18+drop*.43),stride=1.19+1.29*run,breath=sin(t*(2.26+1.01*chase));
    phase=stridePhase!=null&&attack<0?TAU*stridePhase:(phase+TAU*dt*speed/stride)%TAU;
    drive+=(sat(speed*1.92)-drive)*(1-expDrive(dt));
    const moving=drive*(1-step(.03,.49,attack)),sway=sin(phase)*moving;
    const bob=cos(2*phase+.46)*(.032+.042*run)*moving;
    const watch=sin(t*1.47+sin(t*.937))*(1-.76*chase)*(1-biting);
    const tremor=(sin(t*27.4)+.35*sin(t*49.73))*tear;
    state.set(t,chase,lunge);
    valve.rotation.z=.26*breath+.23*spring-.64*snap+.741*clampJaw;
    const pulse=1+.102*sin(7.3*t+.4*run)+.167*recoil-.114*clampJaw;
    valve.scale.set(pulse,pulse*(1+.076*cos(8.41*t)),1+.041*breath);
    valve.position.z=-.019-.015*recoil-.013*spring-.0048*breath;
    torso.position.set(.038*sway+.011*watch,1.105+.014*breath+.77*bob-.07*chase-
      .178*brace-.035*lunge-stalk,-.075*chase+.105*brace-.259*lunge+.124*tuck-.212*spring);
    torso.rotation.set(-.077*chase-.117*lunge-.14*tuck-.234*spring-.122*rest+.025*breath+.078*brace,
      -.164*sway+.057*watch,.046*sway-.021*watch+.019*tremor,'YXZ');
    skull.position.set(.024*sway+.025*watch+.014*tremor+(seized?-1:1)*(.034*wrench-.022*recoil+.038*clampJaw),
      1.72-.12*chase*(1-lunge)-.12*lunge+.013*breath+.54*bob-.147*brace+.013*tremor-stalk*1.12-.093*spring,
      -.53-.105*chase*(1-lunge)+.117*brace-.497*lunge-.059*snap-.008*breath+.064*wrench+.062*recoil-.061*clampJaw+.081*tuck-.266*spring);
    skull.rotation.set(-.031*breath-.059*watch+.174*brace-.043*snap+.055*tremor,
        .135*watch-.034*sway+.028*tremor+(seized?-.196:.196)*wrench,-.106*watch+.048*sin(t*.794)+.117*brace-.196*tear+(seized?-1:1)*(.11*wrench-.104*recoil-.129*clampJaw));
    for(const {b,axis} of petals){
      const q=b.slot*1.37;
      const angle=.045+.032*sin(t*2.48+q)+.164*chase+.037*run+.759*open+.347*tuck+.442*spring+.16*proximity*(1-biting)+
        .159*snap-.184*tear+.044*tremor-.389*clampJaw+.067*wrench*cos(q)+.024*chase*sin(t*8.3+q);
      b.quaternion.setFromAxisAngle(axis,angle);
    }
    for(const {b,side,f,palp} of crest){
      const a=.026*sin(6.41*t+f*6+side*.2)+.025*sway;
      if(palp)b.rotation.set(a+.083*sin(t*4+f)-.25*lunge,side*(.286-.38*chase-.25*open+a-.24*spring),side*(.13-.21*f-.31*lunge));
      else b.rotation.set(.21*run+.16*spring-.24*tuck+a,side*(-.31+.56*tuck+.49*lunge-.22*spring+a),side*(.07*chase+.31*tuck+.14*open-.061*f))
    }
    for(const leg of legs){
      const {s,femur,tibia,metatarsal,foot}=leg;
      const clock=(phase/TAU+(s>0?.5:0))%1,load=.624-.196*run;
      const swing=sat((clock-load)/(1-load)),lift=sin(swing*Math.PI)*moving;
      const travel=(clock<load?clock-.5*load:load*(.5-step(0,1,swing)))*stride*moving;
      foot.position.set(s*(.189+.064*lift+.07*brace+.114*tuck+.082*rest),
        (.13+.207*run)*lift+.101*sin(Math.PI*lunge)*(s>0?1:0),
        -.061+travel+.095*s-(s>0?.613:.109)*lunge);
      foot.rotation.set(-.671*lift,-s*(.119+.096*brace),.08*s*lift);
      d.set(0,.071,.012).applyQuaternion(foot.quaternion).add(foot.position);
      c.set(d.x+s*.02,d.y+.262+.047*lift,d.z+.165+.094*run+.119*lift);
      a.set(s*.148,-.079,.029).applyQuaternion(torso.quaternion).add(torso.position);
      solve(femur,tibia,a,b,c,s*.36,-.014,-1,.438,.424);
      align(metatarsal,c,d);
    }
    for(const arm of arms){
      const {s,upper,radius,hand,digits}=arm;
      const side=s*sin(phase-.347)*moving,reach=step(s>0?.288:.219,s>0?.606:.53,attack);
      const stalk=.052*sin(t*1.8+s*1.76)+.019*sin(t*4.34+s);
      a.set(s*.331,.733,-.032).applyQuaternion(torso.quaternion).add(torso.position);
      c.set(s*(.399+.073*side+.105*chase+.14*brace-.069*reach+.151*tuck+.108*spring+.012*tremor),
        .896+stalk+.21*abs(side)+.104*chase+.277*brace+(.634+.066*s)*reach-.42*tuck-.39*rest+.341*spring-.38*drop+.061*recoil-.118*clampJaw,
        -.241+.077*s+.419*side-.287*chase-.231*brace-(.894-.212*chase)*reach-.574*spring-.103*tuck-.096*recoil+.116*wrench);
      solve(upper,radius,a,b,c,s*(.57+.46*reach),.34+.53*reach,.97,.527,.56);
      hand.position.copy(c);
      hand.rotation.set(.097-.224*side+.163*chase+.49*brace+1.101*reach+.66*spring+.268*tuck,
        s*(.065+.292*chase+.19*reach),s*(-.034+.056*side+.197*brace+.024*tremor),'YXZ');
      for(const {digit,claw,f} of digits){
        const flex=.114*sin(t*2.716+f*.68+s)+.046*sin(t*5.2-f);
        digit.rotation.set(.025+flex+.11*chase-.147*brace-.213*reach+.397*tear,
            -.061*f,s*f*(.047+.118*brace+.084*reach));
        claw.rotation.x=.201+.134*chase+flex-.238*brace-.291*reach+.535*tear;
      }
    }
    for(const {joints,side,c} of whips){
      for(let k=0;k<joints.length;k++){
        const f=k/joints.length,shift=t*(2.89+chase*1.07)-.449*k+c*1.68;
        joints[k].rotation.set(k===0?-.485+.216*c:.176+.093*sin(shift)+.052*chase+.064*sway,
          side*(k===0?.839+.246*c:.062+.105*cos(shift*.714)+.093*f*tear),
          .036*sin(shift*1.83)+.091*f*sway,'YXZ');
      }
    }
  }
  function expDrive(dt){return Math.exp(-max(0,dt)*14)}
  update({});
  return {root,update,mesh};
};


// --- visor.js ---
// Each capture is a continuous first-person take. All contact events are
// measured in normalized action time so motion and sound stay in step.
function restraintCurve(h,sprint){
  const {sin,cos,min,max,exp}=Math;
  const ease=(a,b)=>{const q=min(1,max(0,(h-a)/(b-a)));return q*q*(3-2*q)};
  const bounce=(a,k)=>h<=a?0:sin((h-a)*k)*exp(-(h-a)*22);
  const capture=ease(.017,.183),load=ease(.09,.267)-ease(.34,.492);
  const fend=ease(.105,.243)*(1-ease(.538,.72));
  const pull=ease(.284,.47),strike=ease(.435,.594),grind=ease(.574,.697)-ease(.73,.833),jerk=ease(.681,.81);
  const shock=bounce(.144,108)*(sprint?1.25:.81)+bounce(.564,120)+bounce(.739,158)*1.27;
  const arc=sin(h*8.16)+.44*cos(h*7.86);
  return {capture,load,fend,pull,strike,grind,jerk,shock,arc,ease,
    lens:3.7*load+5.3*strike-7*jerk+3*shock,
    mask:1-ease(.777,.963),
    roll:(sprint?-1:1)*(.11*load-.07*pull+.138*strike-.52*jerk+.046*arc)+.118*shock,
    separation:1.53+.193*capture+.099*load-.086*strike-.107*jerk-.044*shock,
    pitch:.048-.076*load+.055*pull-.056*strike+.087*jerk-.033*shock}
}
function fractureSheet(T){
  const c=document.createElement('canvas');c.width=1920;c.height=1080;
  const ctx=c.getContext('2d');
  ctx.fillStyle='#000';ctx.fillRect(0,0,c.width,c.height);ctx.globalCompositeOperation='lighter';
  let seed=71531;
  const random=()=>{seed=Math.imul(seed,1664525)+1013904223|0;return (seed>>>0)/4294967296};
  const path=(pts,w,a,color)=>{
    ctx.beginPath();ctx.lineWidth=w;ctx.strokeStyle=color;ctx.globalAlpha=a;
    for(const [x,y] of pts)ctx.lineTo(x,y);ctx.stroke()
  };
  function crack(x,y,count,reach,ink){
    let rings=[[],[],[],[]];
    const p=(a,d)=>[x+Math.cos(a)*d,y+Math.sin(a)*d*.946];
    for(let i=0;i<count;i++){
      const h=(i+random()*.57)/count*6.283;
      let d=0,t=h,limit=reach*(.12+random()*.97),q=[[x,y]],index=0;
      for(let n=0;d<limit&&n<53;n++){
        t=t*.51+h*.49+(random()-.5)*.546;
        let a=q[n],delta=(6+random()*15)*(1+d/177);
        d+=delta;q.push([a[0]+Math.cos(t)*delta,a[1]+Math.sin(t)*delta]);
        if(d>9&&index<rings.length&&d>[12,30,54,112][index])rings[index++].push(q[n+1]);
        if(n&&random()>.56){
           let r=[q[n]],angle=t+(i%2?1:-1)*(.27+random()*.91);
           for(let m=0;m<3+random()*6;m++){
             let px=r[m];angle+=(random()-.5)*.88;
             r.push([px[0]+Math.cos(angle)*12,px[1]+Math.sin(angle)*12])
           }
           path(r,.52+random()*.45,.46,ink)
        }
      }
      path(q,4.5,.067,ink);path(q,.78+random()*1.16,.59+random()*.28,ink);
      path(q.slice(0,5),2.3,.31,ink)
    }
    for(let arc of rings){
      for(let i=0;i<arc.length;i++){
        let a=arc[i],b=arc[(i+1)%arc.length];if(random()>.776)continue;
        let u=[a,[(a[0]+b[0])*.5+random()*8-4,(a[1]+b[1])*.5+random()*8-4],b];
        path(u,.81,.46,ink);
        if(random()>.62){
          ctx.globalAlpha=.17;ctx.fillStyle=ink;ctx.lineTo(x,y);ctx.fill()
        }
      }
    }
    for(let j=0;j<143;j++){
       const [X,Y]=p(random()*6.28,random()**2*132);
       ctx.globalAlpha=.15+random()*.76;ctx.fillStyle=ink;ctx.fillRect(X,Y,.94+random()*2.9,.94+random()*3.4)
    }
  }
  crack(1611,639,17,602,'#ff0000');crack(434,297,24,793,'#00ff00');crack(1083,815,20,653,'#0000ff');
  const tex=new T.CanvasTexture(c);tex.minFilter=T.LinearMipmapLinearFilter;return tex
}
// Suited forearms are articulated models. Every finger has independent
// MCP, PIP and DIP rotation. Mesh batches are kept to one per glove.
function pressureSuit(T,cam,img){
 const {sin,cos,PI,max,min}=Math;
 const V=(...xyz)=>new T.Vector3(...xyz);
 const hands=[];
 const black=0x182126,slate=0x384447,pad=0x625745,cloth=0x4f5350,leather=0x38332b,furrow=0x202322,
       tan=0xa08758,cream=0xaca78d,red=0xc76024,alloy=0x8b9e9c;
 function craft(side){
   const root=new T.Group();root.visible=false;cam.add(root);root.name='deck glove '+side;
   const positions=[],normal=[],col=[],uv=[],binding=[],weight=[],index=[],bones=[],rest=[],coat=[],knuckles=[];
   const matrix=new T.Matrix4(),m=new T.Object3D(),v=V(),m3=new T.Matrix3();
   function anchor(parent,x,y,z){
      const pt=V(x,y,z),b=new T.Bone();b.j=bones.length;b.position.copy(pt);
      if(parent){b.position.sub(rest[parent.j]);parent.add(b)}
      bones.push(b);rest.push(pt);return b
   }
   const hand=anchor(null,0,0,0);
   function emit(b,g,color,mat,x,y,z,w,h,d,rx=0,ry=0,rz=0){
      const k=positions.length/3,c=new T.Color(color);
      m.position.set(x,y,z);m.rotation.set(rx,ry,rz);m.scale.set(w,h,d);m.updateMatrix();
      matrix.copy(m.matrix);m3.getNormalMatrix(matrix);
      const a=g.attributes;
      for(let i=0;i<a.position.count;i++){
         v.fromBufferAttribute(a.position,i).applyMatrix4(matrix);
         positions.push(v.x,v.y,v.z);
         uv.push(v.x*3.5+v.z*1.4,v.y*3.5-v.z*1.2);
         v.fromBufferAttribute(a.normal,i).applyMatrix3(m3).normalize();
         normal.push(v.x,v.y,v.z);col.push(c.r,c.g,c.b);coat.push(mat);
         binding.push(b.j,0,0,0);weight.push(1,0,0,0)
      }
      if(g.index)for(let i of g.index.array)index.push(i+k);
      else for(let i=0;i<a.position.count;i++)index.push(i+k)
   }
   const ball=new T.SphereGeometry(1,14,9),cylinder=new T.CylinderGeometry(1,1,1,26),block=new T.BoxGeometry(1,1,1);
   const oval=(b,c,x,y,z,w,h,d,rz=0,r=.14)=>emit(b,ball,c,r,x,y,z,w,h,d,0,0,rz);
   const band=(b,c,y,h,w,d,z=0,polish=.29)=>emit(b,cylinder,c,polish,0,y,z,w,h,d);
   const sliver=(b,c,x,y,z,w,h,d,rz=0,polish=.21)=>emit(b,block,c,polish,x,y,z,w,h,d,0,0,rz);
   // Long bellows sleeve with a rotating locking ring and a stitched cuff.
   oval(hand,cloth,.007,-.244,.032,.066,.126,.052,.042);
   for(let j=0;j<8;j++){
      const q=j/7;
      band(hand,j%2?cloth:slate,-.122-.025*j,.0275,.055+q*.021,.049+q*.013,.008+q*.033,.11);
      band(hand,black,-.128-.025*j,.0056,.056+q*.021,.05+q*.013,.008+q*.033,.21)
   }
   for(let [c,y,h,w,pol] of [[black,-.104,.024,.056,.4],[red,-.087,.022,.061,.51],[alloy,-.073,.008,.059,.8],[black,-.064,.01,.054,.21],[pad,-.042,.037,.051,.17],[tan,-.052,.003,.052,.2]]){
     band(hand,c,y,h,w,w*.84,.005,pol)
   }
   // The hose boss, the positive lock and the hand-sewn seam all move with
   // the wrist. Preserve an irregular silhouette under the orange band.
   for(let i=0;i<29;i++){
      const a=(i-14)*.1944;
      const c=cos(a),sn=sin(a);
      if(i%2===0)oval(hand,i%4?alloy:slate,.0601*sn,-.086,.005+.0507*c,.0024,.0027,.00259,0,.73);
      sliver(hand,black,.058*sn,-.096,.006+.0485*c,.0029,.0032,.003,-.03,.25)
   }
   for(let j=0;j<9;j++){
      const y=-.119-j*.0187,k=j/8;
      oval(hand,leather,.04+k*.0082,y,.044+.042*k,.0049,.015,.005,.03,.167);
      for(let q=0;q<3;q++)sliver(hand,tan,.039+k*.0081,y-.0062*q,.049+.042*k,.005,.0013,.00181,.287,.231);
   }
   for(let s of [-1,1]){
      sliver(hand,black,.011+s*.0264,-.063,.069,.004,.022,.004,0,.51);
      for(let y of [-.053,-.073])oval(hand,alloy,.011+s*.0264,y,.0708,.002,.002,.0021,0,.71)
   }
   // Stiff canvas webbing and a small lock on the outer sleeve.
   for(let i=0;i<5;i++){
      const z=.064+.0045*i;
      sliver(hand,slate,.013,-.139-.0086*i,z,.032,.011,.005,.02,.193);
      sliver(hand,i%2?pad:tan,.013,-.138-.0086*i,z+.003,.026,.002,.0016,.02,.31)
   }
   for(let n=0;n<17;n++){
      const x=-.036+n*.00456;
      oval(hand,tan,x,.021+.025*(x-.002),.0337,.00171,.00098,.0011,.12,.20)
   }
   for(let i=0;i<21;i++)sliver(hand,cream,-.046+i*.00455,-.035,.005+.043*Math.sqrt(max(0,1-((i-10)*.09)**2)),.0029,.0012,.0012);
   sliver(hand,black,.012,-.064,.057,.061,.034,.013,0,.46);
   sliver(hand,alloy,.012,-.063,.064,.053,.023,.003,0,.67);
   sliver(hand,black,.012,-.063,.067,.049,.018,.003);
   for(let i=0;i<5;i++)sliver(hand,i<3?0x8ca496:0xf18a3b,-.005+i*.0082,-.063,.069,.0051,.012,.002,0,1.68);
   oval(hand,slate,0,.021,0,.054,.069,.031);
   oval(hand,black,0,.039,.008,.059,.044,.027);
   oval(hand,leather,-.027,.026,-.021,.033,.056,.022,-.19);
   oval(hand,cloth,.021,.014,.022,.03,.038,.014,-.18);
   for(let i=0;i<6;i++){
      const y=-.018+.0066*i;
      oval(hand,i%2?furrow:pad,-.002,y,.031,.042,.0034,.004,-.13)
   }
   for(let i=0;i<4;i++){
      const x=(i-1.5)*.0273,f=[.99,1.05,.967,.837][i],y=.063-(i===3?.016:i===2?.006:0);
      oval(hand,pad,x*.939,y-.009,.025,.0156,.022,.014,-.05);
      oval(hand,slate,x*.94,y-.013,.037,.012,.017,.006);
      oval(hand,tan,x*.94,y-.008,.043,.00791,.0021,.0013);
      const a=anchor(hand,x,y,0),b=anchor(a,x,y+.042*f,0),c=anchor(b,x,y+.076*f,0);
      knuckles.push([a,b,c]);
      for(let j=0;j<3;j++){
         const q=[a,b,c][j],r=(.0142-.00122*j)*(i===3?.934:1),l=[.042,.034,.031][j]*f,h=rest[q.j].y;
         oval(q,black,x,h+.43*l,0,r*1.091,.52*l+.009,r*1.2);
         oval(q,j===2?pad:slate,x,h+.55*l,.004,r,l*.52+.003,r*1.054);
         oval(q,leather,x,h+.617*l,-.011,r*.933,l*.456,r*.51);
         for(let n=0;n<3;n++)oval(q,n===0?furrow:pad,x,h+.097*l+n*.0036,.013,r*.914,.0018,.0022);
         if(j===2)oval(q,black,x,h+.85*l,.005,r*.967,l*.34,r*.934)
      }
   }
   const A=anchor(hand,-.037,.009,-.008),B=anchor(A,-.069,.036,-.017),C=anchor(B,-.081,.066,-.018);
   oval(A,slate,-.054,.026,-.014,.023,.042,.024,.758);oval(A,pad,-.062,.031,.001,.016,.029,.015,.724);
   oval(B,black,-.076,.051,-.019,.017,.031,.018,.355);
   oval(B,pad,-.076,.05,-.006,.018,.023,.015,.355);
   oval(C,slate,-.082,.079,-.019,.015,.024,.016,.091);
   for(let j=0;j<4;j++)oval(B,furrow,-.08,.063-.0038*j,-.004,.018,.002,.003,.43);
   const geo=new T.BufferGeometry();
   for(const [name,values,n] of [['position',positions,3],['normal',normal,3],['color',col,3],['uv',uv,2],['polish',coat,1],['skinWeight',weight,4]]){
     geo.setAttribute(name,new T.Float32BufferAttribute(values,n))
   }
   geo.setAttribute('skinIndex',new T.Uint16BufferAttribute(binding,4));geo.setIndex(index);
   const envelope={value:1};
   const mat=new T.MeshStandardMaterial({vertexColors:true,metalness:.16,roughness:.71});
   mat.onBeforeCompile=sh=>{
     sh.uniforms.suitPower=envelope;sh.uniforms.gritMap={value:img.alloy};sh.uniforms.chips={value:img.enamel};
     sh.vertexShader='attribute float polish;varying float coat;varying vec2 tile;\n'+sh.vertexShader
       .replace('#include <begin_vertex>','#include <begin_vertex>\n tile=uv;coat=polish;');
     sh.fragmentShader='uniform float suitPower;uniform sampler2D gritMap,chips;varying float coat;varying vec2 tile;\n'+sh.fragmentShader
      .replace('#include <color_fragment>',`#include <color_fragment>
       vec3 tone=texture2D(gritMap,tile).rgb;
       float pitting=texture2D(chips,tile*2.3).g;
       float dents=texture2D(gritMap,tile*4.6).r;
       float thread=sin(tile.x*963.+tile.y*1197.)*cos(tile.x*827.-tile.y*745.);
       float aa=1.-smoothstep(.0034,.00742,max(fwidth(tile.x),fwidth(tile.y)));
       float cloth=1.-smoothstep(.204,.333,coat);
       float weave=1.+cloth*thread*aa*.23;
       float grit=clamp(.19+.55*tone.g+.56*pitting+.34*dents,.42,1.31);
       float surfaceHeight=mix(.000081*pitting+.000037*dents,.00021*dents+.000057*aa*thread,cloth);
       diffuseColor.rgb*=weave*grit*grit*.881;
       diffuseColor.rgb+=vec3(.162,.146,.135)*smoothstep(.692,.86,dents)*(1.-cloth);`)
      .replace('#include <normal_fragment_maps>',`
        #include <normal_fragment_maps>
        vec3 tx=dFdx(-vViewPosition),ty=dFdy(-vViewPosition);
        vec3 uSlope=cross(ty,normal),vSlope=cross(normal,tx);
        float detJ=dot(tx,uSlope);
        vec3 bend=sign(detJ)*(dFdx(surfaceHeight)*uSlope+dFdy(surfaceHeight)*vSlope);
        normal=normalize(max(1e-11,abs(detJ))*normal-bend);`)
      .replace('#include <roughnessmap_fragment>',`#include <roughnessmap_fragment>
        roughnessFactor=clamp(.846-.761*coat+.28*(dents-.52)+.136*(tone.x-.51),.173,.92);`)
      .replace('#include <metalnessmap_fragment>',`#include <metalnessmap_fragment>
        metalnessFactor=clamp((coat-.22)*1.5,0.,.87);`)
      .replace('#include <opaque_fragment>',`
        float rimLight=pow(clamp(1.-dot(normalize(vViewPosition),normal),0.,1.),3.);
        outgoingLight=(outgoingLight+diffuseColor.rgb*max(.051,coat-1.)+
           vec3(.048,.076,.105)*rimLight*(.51+.42*cloth))*suitPower;
        #include <opaque_fragment>`);
   };
   const mesh=new T.SkinnedMesh(geo,mat);mesh.layers.set(2);mesh.frustumCulled=false;
   root.add(mesh);mesh.add(hand);mesh.updateMatrixWorld(true);mesh.bind(new T.Skeleton(bones));
   hands.push({root,hand,side,knuckles,A,B,C,envelope})
 }
 let made=false;
 return function defend(h,pose,fast,t,damp=1){
    if(!made&&h>=0){craft(-1);craft(1);made=true}
    let any=false;
    for(let {root,hand,side,knuckles,A,B,C,envelope} of hands){
      if(h<0||h>.898){root.visible=false;continue}
      let lag=side>0?(fast?.047:0):(fast?.0:.044);
      let f=pose.ease(.042+lag,.214+lag)-pose.ease(.589+lag,.839+lag);
      root.visible=f>.007;
      if(!root.visible)continue;
      any=true;
      const spread=pose.ease(.15,.383)*(1-pose.ease(.466,.681)),
            clutch=pose.ease(.26+lag,.418+lag)-.68*pose.ease(.45,.61)+.497*pose.ease(.61,.722);
      const jitter=damp*(.0065*sin(t*38+side)*f+.0042*cos(t*56+.58*side)+.021*pose.shock);
      const scale=min(1.06,max(.65,cam.aspect/.962));
      root.scale.set(side*scale,scale,scale);
      root.position.set(side*(.293-.09*f-.022*spread+.083*pose.strike)*scale+jitter,
          -.524+.432*f+.032*side+.038*spread-.019*pose.strike+jitter,
          -.322-.179*f+.104*pose.strike-.032*side+.055*pose.shock);
      root.rotation.set(-.036-.147*f-.248*spread-.13*pose.strike+jitter*3,
          side*(.054+.274*f+.126*spread)-jitter,side*(.488-.173*f+.14*pose.grind+.1*sin(h*12+side)));
      for(let [i,group] of knuckles.entries()){
        const [a,b,c]=group;
        a.rotation.z=-(i-1.5)*(.247+.113*f-.161*clutch);
        a.rotation.x=-.177-.071*i-.64*clutch+.047*sin(t*15.3+side+i);
        b.rotation.x=-.211-.916*clutch-.073*i;
        c.rotation.x=-.06-.59*clutch-.042*i
      }
      A.rotation.set(-.286-.731*clutch,.217+.25*clutch,.136+.14*spread);
      B.rotation.set(-.19-.42*clutch,.159,-.111-.229*clutch);
      C.rotation.set(-.27-.43*clutch,.1,-.274*clutch);
      envelope.value=pose.mask*(.86+.084*pose.shock)
    }
    return any
 }
}


// --- reader.js ---
// ORISON / short-range acoustic survey meter. Dimensions are model units;
// the face and its separate phosphor readout are each drawn in a single pass.
window.shipReader = function(T,cam) {
  'use strict';
  const PI=Math.PI, TAU=2*PI, {cos,sin,min,max,abs}=Math;
  const device=new T.Group();
  device.name='ORISON   RS-3'; device.layers.set(2); device.visible=false; cam.add(device);
  let seed=208893;
  const random=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296);
  function canvas(w,h) {
    const c=document.createElement('canvas');
    c.width=w;c.height=h;return c.getContext('2d');
  }
  function texture(c,color=false) {
    const t=new T.CanvasTexture(c.canvas);
    if(color)t.colorSpace=T.SRGBColorSpace;
    t.anisotropy=2;return t;
  }
  function render(g,m){
    const obj=new T.Mesh(g,m);obj.layers.set(2);device.add(obj);
    obj.frustumCulled=false;return obj;
  }
  const pos=[],normal=[],uv=[],rgb=[],finish=[],ids=[];
  function paint(hex,metal=.41,rough=.59,glow=.117) {
    const c=new T.Color(hex);
    return [c.r,c.g,c.b,metal,rough,glow];
  }
  const rubber=paint(0x222526,.08,.84), black=paint(0x0b0e0e,.14,.78), slate=paint(0x424745),
    green=paint(0x69716a,.36,.52), steel=paint(0x87918b,.74,.36), iron=paint(0x505954,.79,.44),
    nickel=paint(0xb3ae96,.65,.39), ceramic=paint(0xb7aa82,.21,.63),
    gold=paint(0xc78a39,.22,.49), ember=paint(0xae4923,.33,.58),
    amber=paint(0xffad41,.11,.27,1.38), led=paint(0x78f7c8,.13,.32,1.18),
    bezel=paint(0x3d7770,.54,.25,.292);
  function stamp(g,coat,x,y,z,rx=0,ry=0,rz=0) {
    g.rotateX(rx);g.rotateY(ry);g.rotateZ(rz);g.translate(x,y,z);
    const p=g.attributes.position,n=g.attributes.normal,k=pos.length/3;
    for(let i=0;i<p.count;i++){
      const a=p.getX(i),b=p.getY(i),c=p.getZ(i),nx=n.getX(i),ny=n.getY(i),nz=n.getZ(i);
      pos.push(a,b,c); normal.push(nx,ny,nz);
      uv.push((a+c*.632)*.52,(b+c*.43)*.52);
      const edge=abs(nz)>.08 && abs(nz)<.965 ? 1:0, l=1+.17*edge;
      rgb.push(coat[0]*l,coat[1]*l,coat[2]*l);
      finish.push(coat[3],coat[4],coat[5],edge);
    }
    if(g.index){for(const i of g.index.array)ids.push(k+i);}
    else for(let i=0;i<p.count;i++)ids.push(k+i);
    g.dispose();
  }
  function shell(c,x,y,z,w,h,d,r=.06,e=.016,spin=0){
    const a=w/2-e,b=h/2-e,s=new T.Shape();
    r=min(r,.8*a,.8*b);
    s.moveTo(-a+r,-b);s.lineTo(a-r,-b);s.lineTo(a,-b+r);s.lineTo(a,b-r);
    s.lineTo(a-r,b);s.lineTo(-a+r,b);s.lineTo(-a,b-r);s.lineTo(-a,-b+r);s.closePath();
    const g=new T.ExtrudeGeometry(s,{depth:d-2*e,bevelThickness:e,bevelSize:e,bevelSegments:1});
    stamp(g,c,x,y,z-.5*d+e,0,0,spin);
  }
  function box(c,x,y,z,w,h,d,rz=0){stamp(new T.BoxGeometry(w,h,d),c,x,y,z,0,0,rz);}
  function drum(c,x,y,z,r,d,n=40){
    stamp(new T.CylinderGeometry(r,r,d,n),c,x,y,z,PI*.5);
  }
  function ring(c,x,y,z,r,t,n=64){
    stamp(new T.TorusGeometry(r,t,8,n),c,x,y,z);
  }
  function tube(c,x,y,z,r,h,rTop=r,n=18){
    stamp(new T.CylinderGeometry(rTop,r,h,n),c,x,y,z);
  }
  function bolt(x,y,z,r=.055){
    drum(black,x,y,z,r*1.28,.017,12);
    drum(iron,x,y,z+.014,r,.028,10);
    drum(steel,x,y,z+.029,.84*r,.008,10);
    const turn=random()*PI;
    box(black,x,y,z+.035,r*1.41,r*.261,.006,turn);
    box(rubber,x,y,z+.036,r*.31,r*.84,.007,turn);
  }
  // Split cast housing with a gasket, heat fins, raised bumpers and exposed fasteners.
  shell(rubber,0,-.33,-.743,2.52,3.18,.58,.31,.07);
  shell(green,0,-.298,-.492,2.72,3.30,.42,.29,.044);
  shell(black,0,-.29,-.289,2.74,3.31,.127,.28,.025);
  shell(slate,0,-.286,-.231,2.724,3.299,.11,.269,.027);
  shell(green,0,-.282,-.184,2.62,3.246,.102,.237,.019);
  shell(rubber,0,-1.865,-.515,2.46,1.02,.804,.18,.062);
  for(const sign of [-1,1]){
    const x=sign*1.22;
    shell(rubber,x,-.711,-.53,.395,2.78,.854,.091,.042);
    for(let j=0;j<13;j++)box(slate,sign*1.405,-1.73+j*.173,-.481,.086,.087,.59);
    shell(slate,x,-.02,-.097,.176,1.76,.118,.051,.015);
    shell(black,x,-.076,-.039,.094,1.01,.033,.025,.005);
    for(let j=0;j<9;j++)box(iron,x,-.527+.11*j,-.017,.097,.038,.021);
    shell(gold,x,.623,-.033,.128,.215,.028,.015,.005);
    for(let j=0;j<3;j++)box(black,x,.563+.059*j,-.013,.126,.024,.015,.38);
    bolt(sign*.995,.911,-.095,.068);
    bolt(sign*1.15,-1.151,-.04,.057);
    shell(rubber,sign*1.129,1.053,-.506,.416,.61,.756,.13,.041);
    box(slate,sign*1.324,1.045,-.471,.066,.345,.484);
  }
  // Antenna, connector ferrule, knurled thumbwheel and a short diagnostic socket.
  tube(black,-.814,1.337,-.63,.21,.12);
  tube(iron,-.814,1.428,-.63,.169,.145,.158,8);
  tube(rubber,-.814,1.646,-.63,.12,.338,.088);
  for(let j=0;j<5;j++)tube(slate,-.814,1.523+j*.057,-.63,.137-.006*j,.025);
  tube(black,-.814,2.026,-.63,.061,.478,.033);
  tube(steel,-.814,2.053,-.63,.047,.034);
  tube(rubber,-.814,2.273,-.63,.044,.047,.032);
  tube(steel,.788,1.363,-.546,.236,.086);
  tube(rubber,.788,1.526,-.546,.208,.268);
  tube(iron,.788,1.656,-.546,.176,.031);
  for(let j=0;j<18;j++){
    const a=TAU*j/18;
    tube(j===1?ceramic:slate,.788+.196*sin(a),1.511,-.546+.196*cos(a),.025,.221,.025,6);
  }
  tube(black,.281,1.374,-.584,.134,.119);
  tube(nickel,.281,1.437,-.584,.108,.043,.086,8);
  // Pressure-retaining bezel and numbered perimeter.
  drum(rubber,0,0,-.094,1.152,.18,80);
  drum(iron,0,0,-.014,1.115,.107,80);
  ring(steel,0,0,.027,1.097,.031);
  drum(black,0,0,.028,1.044,.097,80);
  ring(rubber,0,0,.065,1.013,.056);
  ring(bezel,0,0,.074,.952,.022);
  for(let j=0;j<48;j++) {
    const a=j*TAU/48;
    box(j%4===0?ceramic:slate,1.065*sin(a),1.065*cos(a),.043,
      j%4===0 ? .026:.012,j%4===0 ? .045:.019,.012,-a);
  }
  for(let j=0;j<8;j++){
    const a=(j+.5)*TAU/8;
    bolt(1.067*sin(a),1.067*cos(a),.046,.037);
  }
  // Recessed readout, status lights and ribbed interlock.
  shell(black,0,-1.485,-.044,2.215,.611,.24,.089,.03);
  shell(iron,-.202,-1.464,.066,1.646,.495,.102,.064,.023);
  shell(black,-.202,-1.464,.124,1.487,.394,.062,.052,.012);
  shell(ember,.824,-1.463,.076,.266,.41,.14,.044,.021);
  for(let j=0;j<4;j++)box(gold,.824,-1.581+.073*j,.148,.236,.027,.014);
  for(let j=0;j<10;j++) box(black,-.765+j*.167,-1.907,-.071,.106,.138,.113,.19);
  for(let j=0;j<3;j++) {
    drum(black,.613+j*.136,1.103,-.095,.063,.063,14);
    drum(j===2?amber:j===1?slate:led,.613+j*.136,1.103,-.049,.041,.034,14);
  }
  // Insulated handle remains in frame on tall displays.
  shell(rubber,-.11,-3.37,-.536,1.36,2.56,.744,.19,.054,-.106);
  for(let i=0;i<10;i++){
    const y=-2.42-.19*i;
    shell(i===1?iron:slate,-.028-.021*i,y,-.501,1.41,.065,.759,.069,.012,-.106);
  }
  // Opposing thumb and the stitched cuff of the left glove, on the side rail.
  const glove=paint(0x333a39,.048,.819,.056),leather=paint(0x232526,.041,.711,.054),
        seam=paint(0x6c6353,.082,.719,.063),webbing=paint(0x4e5049,.074,.75,.068);
  function ell(c,x,y,z,w,h,d,rz=0,rx=0){
     stamp(new T.SphereGeometry(1,18,14).scale(w,h,d),c,x,y,z,rx,.05,rz)
  }
  function thread(c,points,r){
     let line=new T.CatmullRomCurve3(points.map(p=>new T.Vector3(...p)));
     stamp(new T.TubeGeometry(line,12,r,7),c,0,0,0)
  }
  ell(glove,-1.568,-1.733,-.391,.448,.959,.591,.118);
  ell(leather,-1.567,-1.435,-.118,.383,.591,.372,.111);
  for(let i=0;i<4;i++){
     const y=-.921-i*.361;
     ell(i%2?webbing:glove,-1.49,y,-.67,.337,.206,.362,.082,.26);
     ell(leather,-1.65,y,-.62,.221,.171,.282,.039,.15)
  }
  thread(glove,[[-1.77,-1.78,-.013],[-1.57,-1.32,.04],[-1.28,-.983,.113],[-1.159,-.705,.128]],.201);
  ell(leather,-1.25,-.837,.139,.201,.382,.213,-.432);
  ell(webbing,-1.263,-.818,.304,.141,.258,.081,-.485);
  for(let i=0;i<3;i++){
     let f=.058*i;
     thread(black,[[-1.585-f,-1.111-f,.175],[-1.45-f,-1.087-f,.298],[-1.27-f,-1.183-f,.232]],.018)
  }
  thread(seam,[[-1.692,-1.636,.18],[-1.715,-1.42,.168],[-1.577,-1.204,.237],[-1.493,-1.055,.263]],.016);
  for(let i=0;i<6;i++)box(seam,-1.252+i*.014,-.961+i*.044,.375,.044,.014,.02,-.46);
  ell(black,-1.835,-2.551,-.401,.672,.866,.667,-.166);
  stamp(new T.CylinderGeometry(.693,.723,.138,28),iron,-1.865,-2.473,-.416,.06,.06,-.279);
  stamp(new T.CylinderGeometry(.734,.731,.192,28),ember,-1.909,-2.645,-.417,.06,.06,-.279);
  const scratches=canvas(512,512), pix=scratches.createImageData(512,512);
  for(let i=0;i<pix.data.length;i+=4){
    pix.data[i]=Math.floor(82+random()*91);
    pix.data[i+1]=Math.floor(97+random()*68);
    pix.data[i+2]=0; pix.data[i+3]=255;
  }
  scratches.putImageData(pix,0,0);
  for(let i=0;i<1430;i++){
    const x=random()*512,y=random()*512, d=random()**3*18+1;
    scratches.strokeStyle='rgba(45,105,220,'+(.16+random()*.81)+')';
    scratches.lineWidth=.37+random()*.94;
    scratches.beginPath();scratches.moveTo(x,y);scratches.lineTo(x+d*(random()-.63),y+d*(random()-.65));scratches.stroke();
  }
  const wear=texture(scratches);
  wear.wrapS=wear.wrapT=T.RepeatWrapping;
  const casing=new T.MeshStandardMaterial({vertexColors:true,roughness:.61,metalness:.36});
  casing.onBeforeCompile=s=>{
    s.uniforms.pits={value:wear};
    s.vertexShader='attribute vec4 finish; varying vec4 vFinish; varying vec2 vTex; varying vec3 vCase;\n'+s.vertexShader
      .replace('#include <begin_vertex>','#include <begin_vertex>\nvFinish=finish;vTex=uv;vCase=position;');
    s.fragmentShader='uniform sampler2D pits; varying vec4 vFinish; varying vec2 vTex; varying vec3 vCase;\n'+s.fragmentShader
      .replace('#include <color_fragment>',`#include <color_fragment>
        vec3 scuff=texture2D(pits,vTex).rgb;
        vec3 dust=texture2D(pits,vTex*.219).rgb;
        float bright=min(.39,(.17*scuff.b+.32*dust.b)*(.4+vFinish.w));
        diffuseColor.rgb=mix(diffuseColor.rgb*(.69+.41*scuff.r+.22*dust.g),vec3(.33,.32,.25),bright);`)
      .replace('#include <roughnessmap_fragment>',`#include <roughnessmap_fragment>
        roughnessFactor=clamp(vFinish.y+.32*(scuff.g-.5),.19,.94);`)
      .replace('#include <metalnessmap_fragment>',`#include <metalnessmap_fragment>
        metalnessFactor=vFinish.x;`)
      .replace('#include <emissivemap_fragment>',`#include <emissivemap_fragment>
        float halo=exp(-abs(length(vCase.xy)-.94)*9.)*smoothstep(-.2,.12,vCase.z);
        totalEmissiveRadiance+=diffuseColor.rgb*vFinish.z+vec3(.002,.036,.028)*halo;`);
  };
  const panel=new T.BufferGeometry();
  for(const [key,data,num] of [['position',pos,3],['normal',normal,3],['color',rgb,3],['uv',uv,2],['finish',finish,4]])
    panel.setAttribute(key,new T.Float32BufferAttribute(data,num));
  panel.setIndex(ids);render(panel,casing);
  function plane(x,y,z,w,h,map){
    const m=new T.MeshBasicMaterial({map,toneMapped:false});
    const p=render(new T.PlaneGeometry(w,h),m); p.position.set(x,y,z);
    return p;
  }
  const type=canvas(512,68);
  type.fillStyle='#252d2b';type.fillRect(0,0,512,68);
  type.fillStyle='#cec6a4';type.font='bold 52px Arial, sans-serif';type.textBaseline='middle';
  type.fillText('ORISON',14,38);
  type.fillStyle='#cb904a'; type.fillRect(256,9,4,50);
  type.fillStyle='#bdb497';type.font='bold 40px Consolas, monospace';
  type.fillText('RS - 03',292,36);
  for(let i=0;i<260;i++) {
    type.fillStyle='rgba(26,30,28,.48)';
    type.fillRect(random()*512,random()*68,random()*7,random()*2);
  }
  plane(-.119,1.226,-.092,1.015,.135,texture(type,true));
  const digits=canvas(448,108), read=texture(digits,true);
  plane(-.202,-1.464,.161,1.39,.331,read);
  function distanceText(d,relay=false){
    const lock=d!=null;
    digits.fillStyle='#061713';digits.fillRect(0,0,448,108);
    digits.fillStyle='#306055';digits.fillRect(100,14,2,79);
    for(let i=0;i<4;i++){
      digits.fillStyle=lock&&i<4-d/9?'#73fabe':'#245047';
      digits.fillRect(15+i*19,85-16*(i+1),12,16*(i+1));
    }
    digits.textBaseline='middle';digits.textAlign='right';
    digits.shadowColor='#2bffb9';digits.shadowBlur=8;
    digits.fillStyle=lock?(relay?'#ffd492':'#a9ffda'):'#56857a';
    digits.font='bold 98px Consolas, monospace';
    digits.fillText(lock?d.toFixed(1).padStart(4,'0'):'--.-',354,62,239);
    digits.font='bold 51px Consolas, monospace';
    digits.fillText('M',420,63);
    digits.shadowBlur=0;
    for(let i=0;i<108;i+=5){digits.fillStyle='rgba(2,9,9,.18)';digits.fillRect(0,i,448,1.7);}
    read.needsUpdate=true;
  }
  distanceText(null);
  // Curved cathode face. All fine lines are baked at high resolution, while
  // the expanding wave, fading return and glass reflections run on the GPU.
  const c=canvas(512,512);
  c.fillStyle='#080d0a'; c.fillRect(0,0,512,512);
  c.translate(256,256);
  function line(x,y,dx,dy,w,s){
    c.strokeStyle=s;c.lineWidth=w;c.beginPath();c.moveTo(x,y);c.lineTo(dx,dy);c.stroke();
  }
  for(let i=-7;i<=7;i++){
    line(i*32,-232,i*32,232,1,'#1c211c');
    line(-232,i*32,232,i*32,1,'#1c211c');
  }
  for(const radius of [74,148,222,240]){
    c.strokeStyle=radius===222?'#95ac95':'#547054';c.lineWidth=radius===222?2.25:1.65;
    c.beginPath();c.arc(0,0,radius,0,TAU);c.stroke();
  }
  for(let i=0;i<96;i++){
    c.save();c.rotate(i*TAU/96);
    if(!(i%24)) line(0,-13,0,-216,1.4,'#547054');
    if(!(i%12)) line(0,-223,0,-201,2.5,'#acc3ae');
    line(0,-239,0,i%4?-232:-226,i%4?1.55:2.8,i%4?'#638c77':'#b1c8ae');
    c.restore();
  }
  line(-13,-208,0,-223,4,'#d9ecdd');line(0,-223,13,-208,4,'#d9ecdd');
  line(-9,0,9,0,3,'#bcdabd');line(0,-9,0,9,3,'#bcdabd');
  c.font='bold 21px Consolas, monospace';c.fillStyle='#90a895';
  c.fillText('10',52,-13);c.fillText('20',126,-13);
  for(let i=0;i<7500;i++){
    c.fillStyle='rgba(128,170,143,.15)';c.fillRect(random()*512-256,random()*512-256,1.7,1.7);
  }
  const clock={value:0}, echo={value:new T.Vector3(0,0,0)}, sweep={value:0};
  const glass=new T.ShaderMaterial({
    uniforms:{face:{value:texture(c)},clock,echo,sweep},
    vertexShader:`
      varying vec2 v;
      void main(){
        v=uv*2.-1.;
        gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
      }`,
    fragmentShader:`
      varying vec2 v;
      uniform float clock,sweep;
      uniform vec3 echo;
      uniform sampler2D face;
      void main(){
        float r=length(v);
        float gra=texture2D(face,v*.5+.5).g;
        float shade=1.-smoothstep(.82,1.,r)*.85;
        float scan=r-sweep*1.11;
        float wave=exp(-190.*abs(scan))+.137*exp(-19.*abs(scan));
        float ret=distance(v,echo.xy);
        float signal=echo.z*(.72+.28*cos(sweep*4.5));
        float dotLight=1.-smoothstep(.026,.042,ret);
        dotLight+=.45*exp(-24.*ret)+.32*exp(-170.*abs(ret-.069));
        vec3 phosphor=vec3(.024,.93,.611);
        vec3 col=vec3(.001,.016,.019)+phosphor*(gra*.51+wave*.41+.028*(1.-r));
        col+=vec3(.35,1.,.73)*dotLight*signal*2.75;
        float stripe=.957+.043*cos(v.y*287.+clock*1.76);
        col*=shade*stripe*(.986+.014*sin(clock*37.));
        vec2 glint=(v-vec2(-.334,.741))*vec2(1.65,5.56);
        col+=vec3(.12,.19,.21)*exp(-dot(glint,glint));
        col+=vec3(.017,.039,.04)*smoothstep(.52,.97,r)*max(0.,v.y-v.x*.33);
        gl_FragColor=vec4(col,1.);
        #include <colorspace_fragment>
      }`
  });
  const dome=new T.PlaneGeometry(1,1,24,24);
  const corners=dome.attributes.position,coords=dome.attributes.uv;
  for(let i=0;i<corners.count;i++){
    const a=corners.getX(i)*2,b=corners.getY(i)*2;
    const x=a*Math.sqrt(1-.5*b*b), y=b*Math.sqrt(1-.5*a*a);
    corners.setXYZ(i,x*.946,y*.946,.166-.078*(x*x+y*y));
    coords.setXY(i,.5+.5*x,.5+.5*y);
  }
  render(dome,glass);
  let lift=0,step=0,moving=0,lastSample=-9,wasUp=false;
  let wasRelay=false;
  function update({time=0,dt=.016,up=false,speed=0,range=100,bearing=0,live=false,relay=false}){
    const frame=min(.1,max(.001,dt));
    lift+=((up?1:0)-lift)*(1-Math.exp(-frame*(up?11.7:13.2)));
    if(!up && lift<.006){device.visible=false;wasUp=false;return;}
    device.visible=true;
    if((up&&!wasUp)||time-lastSample>=(relay?.142:1.7)||time<lastSample||!!relay!==wasRelay){
      wasRelay=!!relay;
      const span=relay?110:30,valid=live&&range>=0&&range<=span, r=.86*range/span;
      if(valid)echo.value.set(r*sin(bearing),r*cos(bearing),1);
      else echo.value.set(0,0,0);
      distanceText(valid?range:null,relay);
      lastSample=time;
    } else if(!live&&echo.value.z){
      echo.value.set(0,0,0);distanceText(null);
    }
    sweep.value=min(1,(time-lastSample)/1.7);clock.value=time;
    wasUp=up;
    const a=cam.aspect||1.77, h=2*Math.tan(cam.fov*PI/360)/(cam.zoom||1);
    const portrait=min(1,max(0,(1.43-a)/.69));
    const width=min(.427,a*(.252+portrait*.143));
    const distance=.378, scale=h*distance*width/3.12;
    const angle=lift*lift*(3-2*lift), low=1-angle;
    moving+=(min(1,speed/5.6)-moving)*(1-Math.exp(-9*frame));
    step+=speed*frame*2.2;
    const sway=sin(step)*moving*.013+.0026*cos(time*1.26);
    const bob=cos(step*2)*moving*.011+.0033*sin(time*2.23);
    const u=.173+.079*portrait+.7*sway-.047*low;
    const v=.664+.049*portrait+bob+.75*low;
    device.scale.setScalar(scale);
    device.position.set((u-.5)*h*distance*a,(.5-v)*h*distance,-distance);
    device.rotation.set(-.212-.39*low+.011*cos(step)*moving,
      .184-.063*portrait+.19*low+.014*sin(step)*moving,
      .078+.19*low+.012*cos(time*.95)+.029*sin(step)*moving,'YXZ');
  }
  return {update,root:device};
};


// --- lamp.js ---
// Cast aluminium work light and a pressure glove in camera space.
// The lamp is laid out in metres, pointing down local -Z.
function deckLamp(T,cam,img){
 const {PI,sin,cos,min,max,pow,abs}=Math, TAU=PI*2;
 
 const lamp=new T.Group();lamp.name='ORISON / maintenance torch';cam.add(lamp);lamp.visible=false;
 const P=[],N=[],UV=[],C=[],M=[],I=[];
 const v=(...p)=>new T.Vector3(...p);
 const bronze=0xc49352,edge=0x94a19a,ink=0x141719,pipe=0x354044,gun=0x444846,clay=0xce7634,grey=0x8a846b,black=0x222627;
 function coat(col,m=.46,r=.54,e=.016){
   const c=new T.Color(col);
   return [c.r,c.g,c.b,m,r,e]
 }
 const textile=coat(0x374044,.01,.94),hide=coat(0x1f2424,.045,.82),pad=coat(0x544c3d,.06,.77),mesh=coat(0x6b6354,.044,.76),
   trim=coat(0x9b875f,.3,.645),stitch=coat(0x9d9b81,.03,.76),
   rubber=coat(black,.075,.86), gasket=coat(ink,.184,.82),shell=coat(gun,.714,.361),steel=coat(edge,.743,.266),knob=coat(pipe,.63,.491),
   grip=coat(0x353b35,.28,.621), paint=coat(clay,.537,.405),brass=coat(bronze,.78,.334),gold=coat(0xe5ad5d,.3,.643),
   light=coat(0xffddac,.24,.38,1.04),touch=coat(0x76ffe4,.19,.43,1.49);
 function add(g,c,x=0,y=0,z=0,rx=0,ry=0,rz=0){
   if(rx||ry||rz)g.rotateX(rx).rotateY(ry).rotateZ(rz);
   if(x||y||z)g.translate(x,y,z);
   const p=g.attributes.position,n=g.attributes.normal,k=P.length/3;
   for(let i=0;i<p.count;i++){
     let x=p.getX(i),y=p.getY(i),z=p.getZ(i);
     P.push(x,y,z);N.push(n.getX(i),n.getY(i),n.getZ(i));
     UV.push((x+.61*y)*8,(z+.397*y)*8);
     let shadow=.85+.14*sin(3.06+18*y);
     C.push(c[0]*shadow,c[1]*shadow,c[2]*shadow);M.push(c[3],c[4],c[5])
   }
   if(g.index)for(let id of g.index.array)I.push(k+id);
   else for(let i=0;i<p.count;i++)I.push(k+i);
   g.dispose();
 }
 function cylinder(c,z1,z2,rFront,rBack=rFront,n=48){
    add(new T.CylinderGeometry(rBack,rFront,z2-z1,n),c,0,0,(z1+z2)*.5,PI*.5)
 }
 function band(c,z,r,t,n=48){
    add(new T.TorusGeometry(r,t,6,n),c,0,0,z)
 }
 function block(c,x,y,z,a,b,d,r=0,rx=0){
   add(new T.BoxGeometry(a,b,d),c,x,y,z,rx,0,r)
 }
 function egg(c,x,y,z,w,h,d,rx=0,ry=0,rz=0){
   add(new T.SphereGeometry(1,16,12).scale(w,h,d),c,x,y,z,rx,ry,rz)
 }
 function cord(c,list,thickness,sides=8,detail=16){
    let curve=new T.CatmullRomCurve3(list.map(p=>v(...p)));
    add(new T.TubeGeometry(curve,detail,thickness,sides),c)
 }
 // Retaining ring, heat sink and rubber impact cage.
 cylinder(grip,-.076,.096,.034,.031);
 cylinder(gasket,-.137,-.056,.046,.035);
 cylinder(shell,-.143,-.099,.052,.048);
 cylinder(grip,-.166,-.144,.053,.051);
 cylinder(steel,-.17,-.166,.052,.053);
 cylinder(rubber,-.179,-.17,.054);
 band(light,-.176,.0527,.00189);
 band(steel,-.169,.052,.0022);
 cylinder(paint,-.156,-.146,.05315,.0523);
 band(gasket,-.143,.051,.0031);band(steel,-.139,.052,.0013);
 for(let i=0;i<8;i++){
   let z=-.132+i*.0046,r=.051-i*.00054;
   cylinder(i===0||i===7?steel:knob,z,z+.00281,r+.0014);
   band(i===0?brass:shell,z+.00271,r+.00123,.00085,40);
 }
 for(let k=0;k<10;k++){
   const a=k*TAU/10,dx=sin(a),dy=cos(a);
   block(k%2?knob:gasket,.052*dx,.052*dy,-.123,.012,.006,.031,-a);
   block(k%2?shell:steel,.0531*dx,.0531*dy,-.14,.013,.005,.004,-a);
   if(k%2===0)block(grip,.054*dx,.054*dy,-.166,.016,.007,.025,-a)
 }
 cylinder(shell,-.096,-.08,.048,.0378,18);
 cylinder(gasket,-.08,-.057,.037);
 for(let j=0;j<38;j++){
   let a=j/38*TAU;block(j%4?knob:shell,.0367*sin(a),.0367*cos(a),-.071,.0036,.00369,.016,-a)
 }
 band(gold,-.082,.038,.0018);band(steel,-.061,.03671,.0014);
 for(let j=-8;j<=12;j++)band(j===-7?brass:rubber,.007*j,.0328,.00138,28);
 cylinder(gasket,.075,.092,.035,.036);
 cylinder(steel,.092,.1,.034,.031);
 cylinder(grip,.098,.113,.032,.03);
 band(gasket,.111,.03,.0037);
 // A recessed switch block faces the viewer.
 block(knob,0,.031,-.036,.036,.016,.042);
 block(rubber,0,.039,-.036,.031,.008,.035);
 for(let i=0;i<3;i++){
    block(i===2?brass:touch,.0085*i-.0085,.0435,-.045,.005,.003,.008);
 }
 block(paint,0,.043,-.031,.023,.005,.014);
 for(let k=0;k<4;k++)block(gold,0,.0456,-.036+k*.0033,.02,.001,.00135);
 for(let s of [-1,1]){
   block(steel,s*.0214,.0237,-.037,.005,.008,.039);
   for(let k of [-1,1]){
      add(new T.CylinderGeometry(.0035,.0035,.004,6),brass,s*.0215,.0288,-.036+k*.015);
      block(gasket,s*.0215,.031,-.036+k*.015,.0048,.0008,.0007)
   }
 }
 // The grip is held between the four flexed fingers and a padded opposing thumb.
 // The seam follows the outside edge of the thenar panel into the wrist seal.
 egg(hide,.037,.002,.033,.043,.052,.074,-.28,.041,.242);
 egg(textile,.053,-.012,.032,.041,.059,.079,-.35,-.094,.19);
 for(let i=0;i<4;i++){
    const z=-.022+i*.0265,r=.0154-.00054*i,y=.008-i*.0014;
    const fingers=[[.051,y,z],[.039,-.031,z-.009],[.013,-.044,z-.006],[-.021,-.039,z],[-.038,-.017,z],[-.042,y-.007,z+.003]];
    cord(i%2?textile:hide,fingers,r,10,20);
    egg(hide,-.042,y-.004,z+.002,r*1.031,r*1.49,r*.912,0,.05,-.35);
    egg(pad,-.052,-.015,z,r*.46,r*.894,r*.77,-.129,-.05,.16);
    for(let a=0;a<3;a++){
       cord(gasket,[[-.05,-.023+.004*a,z-.008],[-.056,-.021+.004*a,z],[-.052,-.02+.004*a,z+.009]],.00091,5,5)
    }
    cord(mesh,[[-.055,-.018,z-.009],[-.057,-.009,z-.008],[-.058,-.004,z-.002],[-.057,-.005,z+.008]],.00081,5,9);
    const d=1-i*.046;
    egg(hide,.071,-.023,z,.017,.031,.015,0,0,-.06);
    egg(mesh,.077,-.017,z,.017,.028*d,.013,0,0,.03)
 }
 egg(hide,.038,.027,.042,.034,.034,.058,.63,-.02,-.5);
 cord(textile,[[.063,.002,.056],[.051,.035,.034],[.034,.051,.012],[.016,.05,-.009],[.006,.047,-.021]],.0198,14,20);
 egg(hide,.016,.051,-.012,.0195,.0191,.029,.043,.493,-.12);
 egg(pad,.014,.063,-.011,.016,.009,.025,.06,.48,-.17);
 egg(trim,.046,.057,.026,.016,.011,.016,.56,.432,-.27);
 for(let a=0;a<3;a++){
    const z=.008+a*.004;
    cord(rubber,[[.014,.065,z],[.028,.069,z-.006],[.046,.061,z-.009]],.00176,6,8)
 }
 cord(trim,[[.056,.047,.061],[.047,.054,.056],[.041,.062,.032],[.032,.065,.019]],.00171,6,10);
 // Folded woven sections and an inset waterproof thumb patch.
 egg(mesh,.047,.036,.049,.023,.014,.027,.54,-.089,-.33);
 for(let i=0;i<5;i++){
    const z=.022+i*.005;
    cord(rubber,[[.054,.048,z],[.043,.054,z+.007],[.035,.054,z+.014]],.00132,5,7)
 }
 cord(stitch,[[.027,.018,.095],[.021,.032,.074],[.025,.053,.046],[.031,.057,.035]],.00085,6,9);
 cord(pad,[[.021,.042,.071],[.027,.05,.061],[.037,.053,.046]],.00213,6,7);
 // Braided wrist, compression rings and a worn flight suit cuff.
 egg(textile,.058,-.032,.124,.056,.061,.105,.27,.13,.038);
 for(let j=0;j<3;j++){
    const z=.089+.022*j;
    add(new T.CylinderGeometry(.064,.063,.02,36),j===1?paint:rubber,.059,-.019-.005*j,z,PI*.5+.223,.077);
 }
 add(new T.CylinderGeometry(.075,.064,.217,36),mesh,.088,-.069,.236,PI*.5+.328,.17);
 for(let j=0;j<10;j++)add(new T.TorusGeometry(.067,.0042,6,28),j%3===0?trim:pad,.076+.0017*j,-.046-.005*j,.158+.014*j,.33,.11);
 const g=new T.BufferGeometry();
 for(let [key,list,n] of [['position',P,3],['normal',N,3],['uv',UV,2],['color',C,3],['finish',M,3]])g.setAttribute(key,new T.Float32BufferAttribute(list,n));
 g.setIndex(I);
 const mat=new T.MeshStandardMaterial({vertexColors:true,roughness:.53,metalness:.46});
 mat.onBeforeCompile=sh=>{
   sh.uniforms.ageMap={value:img.alloy};
   sh.vertexShader='attribute vec3 finish;varying vec3 surface;varying vec2 tex;varying vec3 location;\n'+sh.vertexShader
      .replace('#include <begin_vertex>','#include <begin_vertex>\nsurface=finish;tex=uv;location=position;');
   sh.fragmentShader='varying vec3 surface;varying vec2 tex;varying vec3 location;uniform sampler2D ageMap;\n'+sh.fragmentShader
      .replace('#include <color_fragment>',`#include <color_fragment>
        vec3 grit=texture2D(ageMap,tex).rgb;
        float fine=texture2D(ageMap,tex*2.31).g;
        float hatch=.81+.19*sin(tex.x*414.+tex.y*531.);
        float grain=clamp(grit.g*1.34+.62*fine,.42,1.74);
        diffuseColor.rgb*=clamp(.485+.66*grain,.375,1.81);
        float fabric=step(surface.x,.11);
        diffuseColor.rgb*=mix(1.,hatch*(.86+.28*sin(tex.x*819.-tex.y*585.)),fabric);
        diffuseColor.rgb*=mix(vec3(1.),vec3(1.17,1.19,1.21),fabric);
        diffuseColor.rgb*=(.94+.125*sin(tex.y*258.+sin(tex.x*361.)));
        float occ=smoothstep(.032,.056,length(location.xy));
        diffuseColor.rgb*=mix(1.,.52+occ*.57,fabric);
        diffuseColor.rgb+=smoothstep(.614,.866,fine)*surface.x*.172;`)
      .replace('#include <roughnessmap_fragment>',`#include <roughnessmap_fragment>
         roughnessFactor=clamp(surface.y+.44*(grit.g-.48),.17,.92);`)
      .replace('#include <metalnessmap_fragment>',`#include <metalnessmap_fragment>
         metalnessFactor=surface.x;`)
      .replace('#include <normal_fragment_maps>',`#include <normal_fragment_maps>
        normal=normalize(normal+vec3(fine-.4,grit.g-.468,grit.b-.514)*(.27+.35*fabric));`)
      .replace('#include <emissivemap_fragment>',`#include <emissivemap_fragment>
         totalEmissiveRadiance+=surface.z*diffuseColor.rgb;
         float k=length((location-vec3(.0,.05,-.046))*vec3(1.,1.4,2.));
         totalEmissiveRadiance+=vec3(.002,.039,.033)*exp(-86.*k);`);
 };
 const rig=new T.Mesh(g,mat);rig.frustumCulled=false;rig.layers.set(2);lamp.add(rig);
 
 let lift=0,run=0,lastTime=1000;
 function update(p,t,dt,active,damp,scan){
    if(t<lastTime)lift=0;lastTime=t;
    lift+=((active?1:0)-lift)*(1-Math.exp(-dt*(active?16.7:21.4)));
    lamp.visible=lift>.046;
    if(!lamp.visible)return false;
    const low=(1-lift)**1.37;
    const tall=1-min(1,cam.aspect/1.41);
    const f=2*Math.tan(cam.fov*PI/360);
    const factor=min(1,cam.aspect/1.5),step=p.step||0;
    run+=(min(1,p.speed/5.55)-run)*(1-Math.exp(-12*dt));
    const sway=damp*(.0123*sin(step+.6)*run+.0024*sin(1.17*t)-.007*(p.tilt||0));
    const bob=damp*(.011*cos(2*step)*run+.0024*cos(t*2.23)-.011*(p.impulse||0));
    const z=-.382+.017*low+.009*damp*run*cos(step);
    const h=-z*f;
    lamp.position.set(h*(.313+.051*tall)*cam.aspect+sway,-h*(.345+low*.59+run*.045+.11*tall+(scan?.031:0))+bob,z);
    lamp.rotation.set(.192-.71*low+.044*cos(step*2)*run*damp,.137+.22*low-.026*run*sin(step)*damp,.031+low*.3+.053*run*sin(step)*damp,'YXZ');
    lamp.scale.setScalar(.923*max(.45,factor)*min(1.16,f/1.32));
    return true
 }
 return {update,lamp};
}


// --- ship-sound.js ---
// ShipSound: one scene clock, one short shared metal-room impulse and no downloads.
window.ShipSound = (() => {
  'use strict';
  let ac,out,main,hull,room,skin,score,foe,foeFilter,fan,rotor,motor,drone,cable;
  let white,air,grain,shapes,masterBus,endingBus,ready=false,muted=false,held=false,ending=false,timer;
  let walk,foot,breath,heart,contact,vent,cycle,phrase,roared,level,beat,last,phase,prevPower;
  const played=Object.create(null), rnd=Math.random, rand=(a,b)=>a+rnd()*(b-a);
  const sat=x=>Math.min(1,Math.max(0,x||0)), pan=x=>Math.max(-1,Math.min(1,x||0));
  const hz=k=>440*2**((k-69)/12);
  function gain(bus,v=1) {
    const n=ac.createGain();
    n.gain.value=v; n.connect(bus); return n;
  }
  function filter(bus,type,hz,q=.71) {
    const n=ac.createBiquadFilter();
    n.type=type; n.frequency.value=hz; n.Q.value=q; n.connect(bus); return n;
  }
  function move(p,v,s=.075){p.setTargetAtTime(v,ac.currentTime,s);}
  function direction(bus,x,send=0) {
    const n=ac.createStereoPanner ? ac.createStereoPanner() : ac.createGain();
    if(n.pan) n.pan.value=pan(x);
    n.connect(bus);
    if(send) n.connect(gain(room,send));
    return n;
  }
  // Envelopes vary in duration with the material: hard click, plate or air.
  function amp(bus,t,v,d,a,hold) {
    const n=gain(bus,0), p=n.gain;
    p.setValueAtTime(0,t);
    p.linearRampToValueAtTime(Math.max(.00002,v),t+a);
    if(hold) p.linearRampToValueAtTime(Math.max(.00002,v*.86),t+a+hold);
    p.exponentialRampToValueAtTime(.00001,t+d);
    return n;
  }
  function bend(param,t,d,p) {
    if(typeof p==='number') param.setValueAtTime(p,t);
    else {
      param.setValueAtTime(p[0],t);
      for(let i=1;i<p.length;i++) param.exponentialRampToValueAtTime(p[i],t+d*i/(p.length-1));
    }
  }
  function voice(bus,shape,f) {
    const n=ac.createOscillator();
    if(shape) n.setPeriodicWave(shapes[shape]);
    n.frequency.value=f; n.connect(bus);
    return n;
  }
  function tone(bus,t,w,p,v,d,a=.004,hold=0) {
    const n=voice(amp(bus,t,v,d,a,hold),w,120);
    bend(n.frequency,t,d,p); n.start(t); n.stop(t+d+.015);
    return n;
  }
  function texture(bus,b,t,rate=1,d=0) {
    const n=ac.createBufferSource();
    n.buffer=b; n.loop=true; n.playbackRate.value=rate; n.connect(bus);
    n.start(t,rnd()*b.duration);
    if(d) n.stop(t+d+.01);
    return n;
  }
  function noise(bus,t,b,p,q,v,d,a=.004,hold=0,rate=1,type='bandpass') {
    const n=filter(amp(bus,t,v,d,a,hold),type,600,q);
    bend(n.frequency,t,d,p);
    texture(n,b,t,rate,d);
  }
  // Generate three reusable excitation signals. Grain is the intermittent
  // contact of two rough surfaces; air preserves the fan's low turbulence.
  function materials(){
    const sr=24000, len=sr*5;
    white=ac.createBuffer(1,len,sr);
    grain=ac.createBuffer(1,len,sr);
    air=ac.createBuffer(2,len,sr);
    const w=white.getChannelData(0), g=grain.getChannelData(0);
    for(let ch=0;ch<2;ch++) {
      const data=air.getChannelData(ch);
      let lo=0,mid=0,pop=0,tail=0;
      for(let i=0;i<len;i++){
        const x=2*rnd()-1, smooth=Math.min(1,i/130,(len-i-1)/130);
        lo+=.013*(x-lo); mid+=.133*(x-mid);
        data[i]=smooth*(2.44*lo+.47*mid+.053*x);
        if(!ch) {
          if(rnd()<.013){pop=.2+.8*rnd()**3;tail=rand(.89,.989);}
          pop*=tail;
          w[i]=smooth*x;
          g[i]=smooth*(x-mid)*(.048+pop);
        }
      }
    }
    function wave(a){return ac.createPeriodicWave(new Float32Array(a.length),new Float32Array(a));}
    shapes={
      steel:wave([0,1,.25,.13,.061,.04,.019,.028]),
      rumble:wave([0,1,.56,.16,.09,.036]),
      coil:wave([0,1,.02,.063,.012,.022]),
      snarl:wave(Array.from({length:60},(_,i)=>i ? (i%4===0?1.38:.92)*i**(-.46) : 0))
    };
  }
  function reverb(bus) {
    const c=ac.createConvolver(), sr=ac.sampleRate, buf=ac.createBuffer(2,Math.floor(1.72*sr),sr);
    for(let ch=0;ch<2;ch++){
      const s=buf.getChannelData(ch);
      let x=0;
      for(let i=0;i<s.length;i++){
        const t=i/sr;
        x+=((rnd()*2-1)-x)*(.49-.24*t);
        if(t>.04) s[i]=x*Math.exp(-3.9*t)*Math.min(1,(t-.04)*60);
      }
      for(const d of [.017,.036,.067,.103,.139,.198]){
        const j=Math.floor((d+rand(0,.006))*sr);
        for(let k=0;k<13;k++) s[j+k]+=Math.exp(-d*5-k*.2)*(rnd()<.5?-1:1);
      }
    }
    c.buffer=buf;
    c.connect(filter(bus,'highpass',128));
    return c;
  }
  function setup(){
    out=gain(ac.destination,0);
    const limiter=ac.createDynamicsCompressor();
    limiter.threshold.value=-16; limiter.knee.value=11;
    limiter.ratio.value=5; limiter.attack.value=.0025; limiter.release.value=.18;
    limiter.connect(out);
    masterBus=filter(limiter,'highpass',29);
    main=gain(masterBus); skin=gain(main); score=gain(main);
    hull=filter(main,'lowpass',15300); room=reverb(hull);
    foe=direction(hull,0,.31);
    foeFilter=filter(foe,'lowpass',5200);
    materials();
    const t=ac.currentTime;
    fan=gain(hull,.127);
    texture(filter(fan,'lowpass',1120),air,t,.94);
    texture(filter(gain(fan,.32),'bandpass',1300,1.25),white,t,.87);
    rotor=gain(hull,.033);
    voice(rotor,'rumble',45.6).start(t);
    voice(gain(rotor,.36),null,91.53).start(t);
    motor=gain(hull,.0001);
    voice(motor,'steel',61.38).start(t);
    voice(gain(motor,.36),null,122.22).start(t);
    texture(filter(gain(motor,2.36),'bandpass',258,3.2),air,t,.74);
    drone=gain(score,.0001);
    voice(drone,'rumble',51.91).start(t);
    voice(gain(drone,.82),'steel',53.43).start(t);
    cable=gain(hull,.0001);
    texture(filter(cable,'bandpass',834,4.5),grain,t,.68);
  }
  function plate(b,t,f,v,d=1) {
    const detune=rand(.987,1.014);
    [1,1.583,2.401,3.87,5.22].forEach((r,i)=>{
      const p=f*r*detune;
      tone(b,t,null,[p*1.006,p,p*.998],v/(1+i*.79),d/(1+.38*i),.002);
    });
  }
  function click(b,t,g=1) {
    noise(b,t,white,[4100,1560],1.17,.19*g,.071,.001);
    tone(b,t,'steel',[735,408],.092*g,.063,.002);
    tone(b,t+.024,null,302,.059*g,.043,.001);
  }
  function thud(b,t,g,p=1) {
    tone(b,t,'rumble',[148*p,64*p,49*p,41*p],.23*g,.319,.005);
    noise(b,t,air,[280,121],1.07,.97*g,.29);
    noise(b,t,white,[1350*p,340],.86,.34*g,.13,.002);
  }
  function hydraulics(b,t,g,d=.81) {
    noise(b,t,white,[3290,1380,1070,650],1.31,.153*g,d,.031,.28*d);
    noise(b,t+.023,grain,[3740,820],.85,.26*g,d*.95,.018);
    tone(b,t,'coil',[408,214,173],.017*g,d,.062);
  }
  function scrape(b,t,g,d=.89,p=1) {
    const f=rand(580,796)*p;
    noise(b,t,grain,[1160,3440,2090,835],1.71,.76*g,d,.017,.32*d,.69);
    noise(b,t,white,[434,719,576],3.2,.19*g,d,.017,.34*d);
    for(const r of [1,1.528]){
      const osc=tone(b,t+.015,null,[f*.91*r,f*r,f*.86*r,f*.97*r,f*.74*r],.033*g/r,d,.088,.18*d);
      const vibrato=voice(gain(osc.detune,34),null,rand(19,30));
      vibrato.start(t); vibrato.stop(t+d+.04);
    }
  }
  function stride(t,v,crouch) {
    const b=direction(skin,(foot=-foot)*.115,crouch ? .074:.21);
    const g=(crouch ? .23:.67+.40*v)*rand(.88,1.07);
    thud(b,t,g*.71,rand(.89,1.07));
    plate(b,t+.006,rand(131,153),g*.038,.466);
    noise(b,t+.029,grain,[1870,690],.77,g*.62,.228,.014,.007);
    noise(b,t+.093,white,[480,1230],1.29,.118*g,.113,.017);
    if(v>.56) click(b,t+.131,.26*v);
  }
  function lungs(t,fatigue,fear,hidden) {
    const drive=sat(.87*fatigue+.58*fear);
    const interval=(3.84-2.81*drive)*rand(.94,1.06);
    const strength=.035+.126*drive+(hidden ? .043:0);
    const b=direction(skin,rand(-.08,.08));
    const a=interval*.367, ex=t+a+.08;
    noise(b,t,white,[1020,1730,2310,1940],1.12,strength,a,a*.32,a*.15);
    noise(b,t,air,[480,976],.94,strength*1.4,a,a*.38);
    noise(b,ex,white,[1040,857,573,443],.96,strength*1.48,interval*.52,interval*.072,interval*.109);
    noise(b,ex,air,[635,297],.82,strength*1.7,interval*.515,interval*.098);
    if(drive>.38) tone(b,ex,'steel',[144,119,101],.021*drive,interval*.36,.068);
    return interval;
  }
  function crawl(t,near,aggro) {
    const g=(.081+.81*near)*(.57+.52*aggro), p=rand(.82,1.05);
    const b=foeFilter;
    thud(b,t,g*.87,p*.91);
    plate(b,t+.005,131*p,g*.12,.77);
    // Three uneven nail taps identify a moving creature against the stationary ship.
    for(let i=0;i<3;i++){
      const at=t+[.026,.079,.139][i]+rand(0,.014);
      noise(b,at,white,[2560*p,730*p],1.29,g*.33,.082,.001);
      tone(b,at,'steel',[550*p+i*126,372*p],g*.079,.143,.002);
    }
    if(aggro<.72 && rnd()<.48) scrape(b,t+.17,g,.44+rand(0,.37),1.27);
    if(aggro>=.48) noise(b,t+.08,grain,[1690,840,790],1.1,g*.82,.35,.057);
  }
  function cry(b,t,g,full) {
    const d=full?1.63:.97, freq=rand(65,83);
    const v=amp(b,t,g*.63,d,.086,.29*d);
    const throat=filter(v,'bandpass',518,2.4), jaw=filter(v,'bandpass',1510,2.88);
    bend(throat.frequency,t,d,[301,765,692,479,390,210]);
    bend(jaw.frequency,t,d,[1480,2270,1930,2170,1050,730]);
    for(const ratio of [1,.522,1.043]){
      const n=voice(throat,'snarl',freq), mod=voice(gain(n.detune,132),null,rand(24,42));
      n.connect(jaw);
      bend(n.frequency,t,d,(full?[1.16,2.38,2.01,1.73,1.90,1.36,.73]:[.73,1.43,1.17,1.26,.72]).map(x=>x*freq*ratio));
      n.start(t); mod.start(t); n.stop(t+d+.02); mod.stop(t+d+.02);
    }
    tone(b,t,'rumble',[69,117,97,47],g*.177,d,.052,d*.28);
    noise(b,t,white,[520,1657,2917,1190,531],1.17,.237*g,d,.097,d*.28);
    noise(b,t+.023,grain,[3260,971,283],1.1,.84*g,d,.064);
    if(full) scrape(b,t+.034,g*.67,d*.72,1.95);
  }
  function atmosphere(t,powered) {
    const b=direction(hull,(rnd()<.5?-1:1)*rand(.51,.96),.86);
    if(rnd()<.46) {
      const p=rand(62,118);
      plate(b,t,p,.046,2.19);
      plate(b,t+.231,p*.82,.025,1.82);
      noise(b,t+.16,air,[239,92],.89,.21,1.22,.051);
      if(rnd()>.32) scrape(b,t+.108,.28,1.27,.49);
    } else {
      click(b,t,.29);
      hydraulics(b,t+.06,powered ? .49:.26,rand(1,2.3));
    }
  }
  function music(t,fear) {
    const keys=[39,35,38,34,39,40,35,34], row=phrase++%keys.length;
    const f=hz(keys[row]), span=7.35-2.19*fear;
    const b=direction(score,row%2 ? .36:-.36,.48);
    tone(b,t,'rumble',[f*.994,f,f*.983],.041,span*1.72,span*.31,span*.46);
    tone(b,t,null,[f*1.513,f*1.494],.024,span*1.86,span*.46,span*.31);
    tone(b,t+.22,'coil',[f*2.09,f*2.123,f*2.091],.014,span*1.64,span*.36,span*.22);
    if(row%3!==1) {
      const distant=direction(score,row%2?-.59:.59,.92);
      tone(distant,t+.94,'coil',[f*4.01,f*4.049],.012,5.91,1.23,.42);
      tone(distant,t+2.09,null,[f*5.982,f*6.012],.006,4.37,.91);
    }
    return span;
  }
  function finale(won,t) {
    ending=true;
    move(main.gain,.022,.149);
    endingBus=gain(masterBus);
    const b=endingBus;
    if(won) {
      thud(b,t,.81,.85);
      noise(b,t,air,[185,753,197],1.05,.34,4.24,.63,.79);
      for(const [i,key] of [39,46,51,54,58,65].entries()){
        const f=hz(key),a=t+i*.15;
        tone(b,a,'coil',[f*.995,f],i<3 ? .092:.051,6.85,.41,1.14);
        tone(b,a+.021,null,[f*1.009,f*1.001],.035,6.62,.61,1.06);
      }
      plate(b,t+.89,623,.029,2.85);
    } else {
      thud(b,t,1.23,.71);
      cry(b,t+.024,.91,true);
      noise(b,t,white,[6410,1690,197],1.13,.31,.49,.008);
      for(const f of [97,102,149,331]) tone(b,t+.18,'steel',[f,f*.65,f*.36],.072,3.48,.23,.57);
      for(let i=0;i<3;i++) tone(b,t+1.37+.77*i,'rumble',[76,42],.113/(i+1),.51,.021);
    }
  }
  function cue(name,x=0) {
    if(!ready||held||ending)return;
    const t=ac.currentTime+.004;
    if(t-(played[name]??-50)<({alarm:1.11,wake:1.57,power:1.07,ping:.11,lure:.37,deny:.21}[name]||.051))return;
    played[name]=t;
    if(name==='win'||name==='lose'){finale(name==='win',t);return;}
    const external=['power','equalise','door','alarm','lure','wake','knock','echoNear','echoFar','echoLast','vent','grate','slam'].includes(name);
    const b=direction(external?hull:skin,x,external ? .48:.117);
    switch(name){
      case 'tapHull':
        thud(b,t,.28,1.37);click(b,t+.008,.41);plate(b,t+.009,226,.067,.411);break;
      case 'echoNear':
      case 'echoFar':
      case 'echoLast':{
        const n=name==='echoFar'?.46:name==='echoLast'?.97:.84;
        thud(b,t,.68*n,.89);
        plate(b,t+.013,124,.078*n,.77);
        plate(b,t+.035,318,.026*n,.58);
        noise(b,t+.06,air,[1148,394,256],.52,.13*n,.26);
        if(name==='echoLast'){
          scrape(b,t+.111,.56,.61,.73);
          noise(b,t+.284,air,[588,1692,525,261],.7,.15,.53)
        }
        break
      }
      case 'knock':
        thud(b,t,.74,.86);plate(b,t+.008,146,.095,.54);
        noise(b,t,air,[1821,623,476],.76,.172,.148);break;
      case 'ratchet':
        click(b,t,.49);plate(b,t+.031,339,.02,.18);
        noise(b,t,air,[2713,2081,688],.91,.115,.13);break;
      case 'grate':
        scrape(b,t,.94,.86,.75);thud(b,t+.41,.46,.81);plate(b,t+.49,81,.081,.718);break;
      case 'arc':
        click(b,t,.62);thud(b,t+.005,.47,1.3);
        noise(b,t+.003,air,[7300,2200,3546,437],.71,.6,.268);
        tone(b,t+.044,'coil',[2784,3210,3378],.022,1.42,.093,.12);break;
      case 'tape':
        click(b,t,.6);noise(b,t,air,[1730,2451,3219,1204],.74,.099,3.4,.09,1.4);
        tone(b,t+.018,'steel',[346,774,864,919],.019,1.22,.63,.033);break;
      case 'vent':
        thud(b,t,.72,.689);hydraulics(b,t+.038,.63,1.52);
        noise(b,t+.039,air,[681,1961,3228,832],.84,.432,2.131,.026,.718);break;
      case 'slam':
        thud(b,t,.88,.73);plate(b,t+.018,168,.073,.74);
        thud(b,t+.109,.68,.91);noise(b,t,air,[422,931,211],1.11,.48,.267);break;
      case 'crack':
        thud(b,t,.84,.792);scrape(b,t,.399,.32,1.46);
        for(let j=0;j<7;j++){
           const start=t+j*.0132;
           noise(b,start,air,[5906-206*j,2458,780],1.74,.193,.114);
           plate(b,start,1366+j*379,.019,.22)
        }
        break;
      case 'crush':
        thud(b,t,.95,.576);noise(b,t,air,[916,1221,343,174],1.7,.494,.518);
        for(let j=0;j<4;j++)thud(b,t+.069*j,.24,.91+j*.044);break;
      case 'power':
        thud(b,t,.85,.88);
        for(let i=0;i<3;i++) {
          const s=t+.113*i;
          click(b,s,.97);
          plate(b,s,143+57*i,.08,.56);
        }
        hydraulics(b,t+.221,.82,1.62);
        tone(b,t+.18,'rumble',[32,39,57,61.38],.17,2.88,.32,1.54);
        tone(b,t+.34,'steel',[118,212,366,368],.041,2.62,.34,.63);
        tone(b,t+1.77,'coil',756,.053,.382,.016);
        tone(b,t+1.927,'coil',1134,.04,.517,.014);
        break;
      case 'pickup':
        click(b,t,.63);plate(b,t+.032,489,.039,.31);
        tone(b,t+.071,'coil',[714,987],.045,.24,.008);
        break;
      case 'equalise':
        thud(b,t,.58,.61);
        hydraulics(b,t+.12,.61,2.3);
        noise(b,t+.08,air,[324,1330,2070,1126,522],.71,.484,4.9,.24,2.58);
        for(let i=0;i<5;i++){
           tone(b,t+i+.11,'coil',[446+i*68,436+i*68],.038,.231,.012);
           click(b,t+i,.42)
        }
        break;
      case 'castoff':
        thud(b,t,.71,.64);
        plate(b,t+.015,79,.115,1.2);
        noise(b,t+.069,air,[128,181,320,96],.75,.514,1.828,.374,.72);
        tone(b,t+.028,'rumble',[39,57,95,65],.151,1.79,.312,.638);
        break;
      case 'unlock':
        click(b,t,.79);
        tone(b,t+.023,'coil',554,.08,.219,.011,.039);
        tone(b,t+.141,'coil',831,.07,.359,.013,.042);
        thud(b,t+.24,.32,1.35);
        break;
      case 'deny':
        for(const d of [0,.149]) tone(b,t+d,'steel',[215,188],.112,.157,.009,.066);
        break;
      case 'door':
        click(b,t,.91); thud(b,t+.05,.81,.81);
        hydraulics(b,t+.084,.85,.903);
        noise(b,t+.127,air,[156,469,128],1.08,.79,.931,.106,.35);
        tone(b,t+.097,'steel',[102,199,202,119],.083,.972,.115,.48);
        thud(b,t+.887,.86,.89);
        plate(b,t+.912,137,.102,1.09);
        break;
      case 'flashlight':
        click(b,t,.71);
        tone(b,t+.014,'coil',[2409,1332],.024,.112);
        break;
      case 'alarm':
        for(const d of [0,.48,.96]){
          tone(b,t+d,'steel',[391,466,463],.091,.398,.041,.19);
          tone(b,t+d,'coil',[782,923,915],.029,.432,.033,.175);
        }
        break;
      case 'lure':
        plate(b,t,339,.12,.81);
        thud(b,t,.52,1.33);
        plate(b,t+.129,508,.083,.63);
        for(const d of [.23,.47,.71,1.21,1.45,1.69]){
          tone(b,t+d,'coil',[1091,1678,1052],.091,.167,.009,.05);
          tone(b,t+d,null,816,.034,.182,.009);
        }
        break;
      case 'ping':
        tone(b,t,'coil',[1233,1021,1017],.067,.37,.007);
        tone(b,t+.053,null,[2047,2028],.019,.29);
        break;
      case 'hide':
        click(b,t,.7); thud(b,t+.06,.56,.87);
        scrape(b,t+.092,.37,.341,.42);
        noise(b,t,grain,[244,1470,443],.71,.51,.518,.084);
        plate(b,t+.313,148,.066,.48);
        break;
      case 'log':
        click(b,t,.37);
        noise(b,t,grain,[4110,1689],1.13,.43,.31,.007);
        for(const [i,f] of [812,608,915].entries()) tone(b,t+.074*i,'coil',f,.04,.167,.004,.025);
        break;
      case 'wake':
        plate(b,t,88,.157,1.55);
        scrape(b,t+.03,.77,.891,.77);
        cry(b,t+.244,.63,true); roared=t;
        break;
    }
  }
  let growlAt=0,echoAt=0,beatPhase=0,oldPhase=0,breathingBehind=0;
  // Steps, the intake before a lunge, and impacts originate in the gait solver.
  // A scrape off to one ear and the low reflections of a blocked corridor have
  // different apparent positions even before the player looks behind.
  function pursue(name,{range=10,pan:x=0,speed=0,exposed=true,back=false}={}){
    if(!ready||ending||held||ac.state!=='running')return;
    const t=ac.currentTime+.005,near=sat(1-range/24),close=sat(1-range/7);
    const volume=(.054+.41*near+.43*close)*(exposed?1:.6),side=pan(x);
    if(name==='splash'){
       if(t<(played.splash||0)+.093)return;
       played.splash=t;
       let f=volume*speed*.239,bus=direction(hull,side,.19);
       noise(bus,t,air,[372,1290,550],.73,f,.178,.007,.017,1.06);
       for(let j=0;j<5;j++){
          let hz=rand(893,3016);
          tone(bus,t+.01+j*.021,null,[.74*hz,hz,1.26*hz],f*.1,rand(.024,.065),.004);
          noise(bus,t+.01+j*.019,grain,[hz,1.11*hz],1.4,f*.36,.071,.003);
       }
       return
    }
    if(name==='step'){
       if(range>28||speed<.23||t<(played.toe||0)+.101)return;
       played.toe=t;
       const strike=volume*(.61+sat(speed/5)*.69);
       thud(foeFilter,t,strike*.81,rand(.72,1));
       plate(foeFilter,t+.007,rand(87,120),strike*.112,.57);
       const rate=sat(speed/6);
       for(let k=0;k<3;k++){
          const tap=t+.022+k*(.049-.022*rate)+rand(.0,.009);
          noise(foeFilter,tap,grain,[3810,2196,1031],1.65,.4*strike,.086,.001);
          tone(foeFilter,tap,'steel',[677+81*k,348+96*k],.087*strike,.098,.002);
       }
       if(back&&range<8&&exposed&&t>breathingBehind){
          breathingBehind=t+rand(.37,.69);
          const b=direction(skin,Math.abs(side)<.19?(rnd()>.5?.36:-.36):side,.138);
          noise(b,t,grain,[1080,2704,1216,391],1.87,.37*volume,.568,.049,.04,.71);
          tone(b,t+.017,'snarl',[56,114,74,49],.052*volume,.443,.059);
       }
       return;
    }
    if(name==='gather'){
      const b=direction(hull,side,.47);
      noise(b,t,air,[711,1440,2890],1.43,.94*volume,.62,.43,.037,.68);
      noise(b,t,white,[867,2373,4260],1.97,.33*volume,.56,.46);
      tone(b,t,'snarl',[39,77,96,140],.236*volume,.578,.336,.075);
      for(let k=0;k<3;k++)tone(b,t+.2+k*.091,'steel',[903-k*84,571,216],volume*.13,.162,.004);
      move(score.gain,.167,.092);echoAt=t+.64;
    }else if(name==='spring'){
      cry(foeFilter,t,.88*volume,true);
      roared=t;
      noise(foeFilter,t,air,[109,288,1127,380],.918,1.37*volume,.875,.16,.255);
      tone(skin,t+.014,'rumble',[119,64,38],.216,.51,.014);
      tone(score,t,'steel',[226,117,53,96],.071,.546,.036);
    }else if(name==='notice'){
      if(t>growlAt){
        roared=t;growlAt=t+3.31;
        cry(foeFilter,t,.29+.44*near,false);
        tone(skin,t,'rumble',[98,45,34],.156,.8,.014);
        for(let i=0;i<3;i++)tone(score,t+.037*i,'steel',[725+i*23,443+i*11,367+i*23],.024,.853,.07);
      }
    }else if(name==='locker'){
      for(const [dt,g] of [[0,.84],[.24,.47],[.594,.76]]){
         thud(skin,t+dt,g,.73);plate(skin,t+dt+.024,213,g*.1,1.11);
         noise(skin,t+dt,grain,[2424,1281,422],1.43,g*.55,.25)
      }
      scrape(foeFilter,t+.713,.84,1.71,.92);
    }else if(name==='crash'||name==='skid'){
      const b=direction(hull,side,.697);
      if(name==='crash'){
         thud(b,t,1.35*volume,.57);plate(b,t+.012,66,.237*volume,1.68);
         for(let k=0;k<4;k++)plate(b,t+rand(.088,.31),208+k*92,.053*volume,.74)
      }
      scrape(b,t+.029,.913*volume,.654,.894);
      noise(b,t+.015,air,[356,2810,717],1,.78*volume,.711);
    }else if(name==='grille'){
      const b=direction(hull,side,.59);
      for(let k=0;k<4;k++){
         plate(b,t+k*.148,244-k*46,.118,.932);
         thud(b,t+k*.154,.65,.71);
      }
      scrape(b,t+.472,.879,.973,.76);
    }else if(name==='drop'){
      thud(foeFilter,t,1.2,.58);plate(foeFilter,t+.03,83,.137,1.213);
      noise(foeFilter,t,grain,[872,440,121],1.15,1.1,.86);
    }
  }
  function update({dt=0,speed=0,crouch=false,stamina=1,range=100,pan:x=0,
                   alert=0,seen=false,powered=false,hidden=false,stress=0,blocked=false,rear=false,stage='',rush=0,moving=0,pulse=0}={}) {
    if(!ready||held||ending||ac.state!=='running')return;
    const t=ac.currentTime, run=sat(speed/5.6), exhaustion=1-sat(stamina);
    if(speed>.19 && !hidden){
      if(!walk) phase=.72;
      walk=true;
      phase+=Math.min(dt,.1)*speed/(crouch?1.02:1.23+.42*run);
      if(phase>=1){phase%=1;stride(t+.006,run,crouch);}
    }else walk=false;
    if(t-last<.026)return;
    last=t;
    const near=sat(1-range/32), close=sat(1-range/11), hazard=sat(alert);
    const fear=sat(hazard*(blocked?.21:.52)+close*.47+stress*.426+(seen?.17:0));
    const state=hazard>=.82||seen?2:hazard>=.34?1:0;
    if(foe.pan) move(foe.pan,pan(x)*.93,.052);
    move(hull.frequency,hidden?785:15200,.103);
    move(foeFilter.frequency,(blocked?.31:rear?.74:1)*(935+near*near*8040+4260*close),.13);
    move(fan.gain,(powered ? .156:.106)*(.89+.119*Math.sin(.71*t)),.47);
    move(rotor.gain,.042+.009*Math.cos(1.66*t),.25);
    move(motor.gain,powered ? .066:.0001,.48);
    move(cable.gain,(powered ? .125:.051)*(.72+.23*Math.sin(t*.447)),.29);
    move(drone.gain,.002+.069*fear*fear,.32);
    if(t>echoAt)move(score.gain,.91-.218*fear,.35);
    if(powered && !prevPower && t-(played.power??-10)>2.5)cue('power');
    prevPower=powered;
    if(t>=breath)breath=t+lungs(t+.008,exhaustion,fear,hidden);
    if(t>=cycle)cycle=t+music(t+.019,fear);
    if(t>=vent){
      if(hazard<.83)atmosphere(t+.012,powered);
      vent=t+rand(5.9,13.4);
    }
    if((t>=heart&&stress<.4||stress>=.4&&pulse>=.116&&oldPhase<.116)&&fear+.36*exhaustion>.38) {
      const g=.043+.106*fear+.023*exhaustion;
      tone(skin,t,'rumble',[76,48,42],g,.248,.012);
      tone(skin,t+.156,'rumble',[88,56],g*.73,.198,.012);
      heart=t+.89-.425*fear;
    }
    oldPhase=pulse;
    if(hazard>.3 && t>=beat) {
      const n=(Math.sin(t*3.65)>0?51.91:49);
      tone(score,t,'steel',[n*1.13,n,n*.96],.083*fear,.371,.018,.065);
      noise(score,t,air,[177,88],1.41,.283*fear,.267,.008);
      beat=t+(state===2 ? .303:.596);
    }
    if(state>level && t-roared>1.85 && range<41) {
      cry(foeFilter,t+.011,.31+.54*near,state===2);
      roared=t; contact=t+.24;
    }
    level=state;
    if(t>=contact && range<29&&moving<.1&&stage==='track') {
      crawl(t+.01,near**1.28,hazard);
      contact=t+(state===2?rand(.267,.419):state===1?rand(.588,1.13):rand(1.57,3.22));
      if(state===2 && t-roared>4.6 && rnd()<.25){
        cry(foeFilter,t+.114,.36+.38*near,false); roared=t;
      }
    }
  }
  function volume(){if(out)move(out.gain,muted||held?0:.86,.026);}
  function pause(value){
    held=!!value; clearTimeout(timer);
    if(!ready)return;
    volume();
    if(held){
      timer=setTimeout(()=>{if(held&&ac.state==='running')ac.suspend().catch(()=>{});},143);
    }else if(ac.state!=='running') ac.resume().catch(()=>{});
  }
  function start(newRun=false,emergency=false){
    const Context=window.AudioContext||window.webkitAudioContext;
    if(!Context)return;
    if(!ready){
      try{
        ac=new Context();
        ac.resume().catch(()=>{});
        setup(); ready=true;
      }catch(_){
        if(ac)ac.close().catch(()=>{});
        ac=out=null;return;
      }
    }
    if(newRun||ending||cycle===undefined) {
      if(endingBus)move(endingBus.gain,0,.097);
      const t=ac.currentTime;
      for(const name in played)delete played[name];
      ending=walk=false;prevPower=!!emergency;
      phase=level=phrase=growlAt=oldPhase=echoAt=breathingBehind=0; foot=1;
      last=t-.046; roared=t-10; contact=t+.29;
      cycle=t; vent=t+2.19; heart=breath=beat=t+.213;
      move(main.gain,1,.127);
    }
    pause(false);
  }
  function unlock(){
    const Context=window.AudioContext||window.webkitAudioContext;
    if(!Context)return false;
    if(!ready){
      try{ac=new Context();setup();ready=true;}
      catch(_){if(ac)ac.close().catch(()=>{});ac=out=null;return false;}
    }
    try{
      if(ac.state!=='running')ac.resume().catch(()=>{});
      const b=ac.createBuffer(1,1,ac.sampleRate||24000);
      const s=ac.createBufferSource();s.buffer=b;s.connect(ac.destination);s.start(0);
    }catch(_){}
    return ac&&ac.state==='running';
  }
  function getState(){return !ac?'off':muted?'muted':ac.state;}
  return {start,update,cue,pause,pursue,unlock,getState,mute(value){muted=!!value;volume();}};
})();


// --- culling.js ---
// Dynamic depth from the live skeleton. All opaque receivers use the same
// projection, so a limb's shadow can cross the floor, crates and a bulkhead.
function movingShadow(T,scene,hunter,renderer){
 const side=384;
 const mask=new T.WebGLRenderTarget(side,side,{depthBuffer:true});
 mask.depthTexture=new T.DepthTexture(side,side,T.UnsignedIntType);
 const cam=new T.OrthographicCamera(-2.23,2.23,2.23,-2.23,.06,32);
 cam.layers.set(6);cam.up.set(0,0,-1);
 hunter.traverse(m=>{if(m.isSkinnedMesh){m.layers.enable(6);m.frustumCulled=false}});
 const solid=new T.MeshBasicMaterial({side:T.DoubleSide,depthTest:true,depthWrite:true,colorWrite:false,fog:false});
 const vp=new T.Matrix4(),weight=new T.Vector4(0,0,0,0);
 const shadowUniforms={visitorClip:{value:vp},visitorFade:{value:weight},visitorMap:{value:mask.depthTexture}};
 const shader=`
    uniform mat4 visitorClip;
    uniform vec4 visitorFade;
    uniform sampler2D visitorMap;
    float visitorShadow(vec3 ws){
       vec3 delta=ws-visitorFade.xyz;
       float dist2=dot(delta,delta);
       if(dist2>69.||visitorFade.w<=.004)return 1.;
       vec3 p=(visitorClip*vec4(ws,1.)).xyz*.5+.5;
       float r=max(abs(p.x-.5),abs(p.y-.5));
       if(r>.496||p.z<0.||p.z>1.)return 1.;
       float d=texture2D(visitorMap,p.xy).x;
       float radius=(1.09+min(3.,dist2*.176))/384.;
       float samples=.0;
       for(int k=0;k<9;k++){
          float i=float(k),a=i*2.4;
          vec2 j=vec2(cos(a),sin(a))*sqrt(i*.124);
          samples+=step(texture2D(visitorMap,p.xy+radius*j).x+.0017,p.z);
       }
       float fade=(1.-smoothstep(.455,.495,r))*(1.-smoothstep(29.,66.,dist2));
       return 1.-visitorFade.w*samples*(1./9.)*fade;
    }
 `;
 let prev=false,px=0,pz=-1,high=0;
 function update(visible,dt,dx,dz,strength,height=5.2){
    if(!visible){weight.w=0;prev=false;return}
    const p=hunter.position;
    const k=prev?1-Math.exp(-5.7*dt):1;
    px+=k*(dx-px);pz+=k*(dz-pz);high+=k*(height-high);prev=true;
    cam.position.set(p.x+px,p.y+high,p.z+pz);cam.lookAt(p.x,p.y+1.045,p.z);cam.updateMatrixWorld();
    vp.multiplyMatrices(cam.projectionMatrix,cam.matrixWorldInverse);
    weight.set(p.x,p.y+.69,p.z,strength);
    const bg=scene.background,fog=scene.fog;
    scene.overrideMaterial=solid;scene.background=null;scene.fog=null;
    renderer.setRenderTarget(mask);renderer.clear();renderer.render(scene,cam);
    scene.overrideMaterial=null;scene.background=bg;scene.fog=fog;
 }
 update.inject=s=>{
    Object.assign(s.uniforms,shadowUniforms);
    s.fragmentShader=shader+s.fragmentShader.replace('#include <opaque_fragment>',`
        outgoingLight*=visitorShadow(cameraPosition-vViewPosition*mat3(viewMatrix));
        #include <opaque_fragment>`);
 };
 return update;
}
// Visibility follows the floor-plan grid all the way down a passage. Include
// transparent openings onto the pit and keep near furnishings during turns.
function deckVisibility(land){
 const {S,D}=land;
 let lastX=100,lastZ=100;
 const visible=new Uint8Array(256);
 const unit=(x,z)=>Math.round(x/S)+4+22*(Math.round(z/S)+1);
 const steps=[];
 for(let i=0;i<398;i++){
    let ax=Math.sin(i*Math.PI/199),az=Math.cos(i*Math.PI/199);
    steps.push([ax,az,Math.sign(ax)||1,Math.sign(az)||1,S/Math.max(.000001,Math.abs(ax)),S/Math.max(.000001,Math.abs(az))])
 }
 return (x,z,shadows)=>{
   if(!shadows&&Math.abs(x-lastX)+Math.abs(z-lastZ)<.364)return;
   lastX=shadows?100:x;lastZ=z;visible.fill(0);
   let ex=Math.round(x/S),ez=Math.round(z/S);
   for(let [ax,az,sx,sz,du,dv] of steps){
      let i=ex,j=ez;
      let u=(D+sx*(ex*S-x))*du/S,v=(D+sz*(ez*S-z))*dv/S;
      for(let k=0;k<25;k++){
        if(i>=land.plan[0].length||j>=7||j<0||i< -3||!(land.valid(i,j)||i<0&&j>=2))break;
        visible[i+4+(j+1)*22]=1;
        if(u<v){u+=du;i+=sx}else{v+=dv;j+=sz}
      }
   }
   let west=ex<1&&ez>=1||visible[unit(0,11.2)]||visible[unit(0,16.8)]||visible[unit(0,28)]||visible[unit(0,33.6)];
   for(const el of land.cells){
      if(el.pod||el.gate)continue;
      if(shadows){el.root.visible=true;continue}
      const d=(x-el.x)**2+(z-el.z)**2;
      if(d<91||el.yard&&west||el.sky&&x>40&&z<31){el.root.visible=true;continue}
      let on=visible[unit(el.x,el.z)]===1;
      if(!on){
         const r=el.prop?.946:el.detail?2.29:2.89;
         for(const X of [-r,r])for(const Z of [-r,r])if(visible[unit(el.x+X,el.z+Z)])on=true;
      }
      el.root.visible=on&&(!el.detail||d<25*25)
   }
 }
}


// --- lens.js ---
// Reproject the previous HDR frame onto static ship geometry. Only accumulate
// neighbours at a matching depth. Moving limbs and fast camera cuts reject history.
function temporalResolve(T,renderer,raw,u,screenCam){
   const supported=raw.texture.type===T.HalfFloatType;
   const targets=[0,1].map(()=>new T.WebGLRenderTarget(8,8,{type:raw.texture.type,depthBuffer:false}));
   const stage=new T.Scene(),prevVP=new T.Matrix4(),motion=new T.Vector4(),shift=new T.Vector2();
   const prevPos=new T.Vector3(),prevRot=new T.Quaternion();
   const v={...u,fresh:{value:raw.texture},last:{value:targets[0].texture},warp:{value:prevVP},delta:{value:shift},reject:{value:motion},confidence:{value:0}};
   stage.add(new T.Mesh(new T.PlaneGeometry(2,2),new T.ShaderMaterial({
      depthTest:false,depthWrite:false,uniforms:v,
      vertexShader:`varying vec2 uv0;void main(){uv0=uv;gl_Position=vec4(position.xy,0.,1.);}`,
      fragmentShader:`
      varying vec2 uv0;
      uniform vec2 delta,px;
      uniform mat3 R;
      uniform mat4 warp;
      uniform float aspect,focal,confidence;
      uniform vec4 reject;
      uniform vec3 pos;
      uniform sampler2D fresh,last,depth;
      float eye(vec2 p){return .034/(1.-texture2D(depth,p).x*.999451613);}
      vec3 low(vec3 c){return c/(1.+dot(c,vec3(.26,.62,.12)));}
      vec3 high(vec3 c){return c/max(.008,1.-dot(c,vec3(.26,.62,.12)));}
      void main(){
        float z=eye(uv0);
        vec3 now=texture2D(fresh,uv0).rgb;
        vec3 dir=R*vec3((uv0-.5+delta)*vec2(aspect,1.)*2.*focal,-1.);
        vec3 ws=pos+dir*z;
        vec4 clip=warp*vec4(ws,1.);
        vec2 proj=.5+.5*clip.xy/max(.001,clip.w);
        float trust=confidence*float(clip.w>.01);
        vec4 back=texture2D(last,proj);
        float diff=abs(back.a-clip.w)/max(.2,clip.w);
        float edge=max(abs(proj.x-.5),abs(proj.y-.5));
        trust*=1.-smoothstep(.492,.5,edge);
        trust*=1.-smoothstep(.015,.063,diff);
        trust*=mix(1.,smoothstep(1.33,2.25,distance(ws,reject.xyz)),reject.w);
        trust*=1.-.63*smoothstep(.015,.15,length(proj-uv0));
        if(trust>.012){
           vec2 x=vec2(px.x,0.),y=vec2(0.,px.y);
           vec3 n=low(texture2D(fresh,uv0+y).rgb),s=low(texture2D(fresh,uv0-y).rgb);
           vec3 e=low(texture2D(fresh,uv0+x).rgb),w=low(texture2D(fresh,uv0-x).rgb);
           vec3 col=low(now);
           vec3 floorC=min(col,min(min(n,s),min(w,e))),ceilC=max(col,max(max(n,s),max(w,e)));
           vec3 extent=(ceilC-floorC)*.056+.001;
           vec3 prev=clamp(low(back.rgb),floorC-extent,ceilC+extent);
           vec3 lum=vec3(.26,.62,.12);
           float dis=abs(dot(lum,prev-col));
           trust*=1.-.34*smoothstep(.13,.59,dis);
           vec3 c=mix(col,prev,trust);
           now=high(clamp(c,vec3(0.),vec3(7.)));
        }
        gl_FragColor=vec4(now,z);
      }`
   })));
   const pattern=[[0,0],[-.25,.1667],[.25,-.3889],[-.375,-.0556],[.125,.2778],[-.125,-.2778],[.375,.0556],[-.4375,.3889],[.0625,-.4629]];
   let prev=false,seq=0,next=1,enabled=false;
   function resize(w,h,perform){
      enabled=perform&&supported;
      for(let t of targets)t.setSize(enabled?w:8,enabled?h:8);
      prev=false;seq=0;u.frame.value=raw.texture;
   }
   function begin(cam,b,scare){
     if(!enabled)return;
     if(!prev||prevPos.distanceToSquared(cam.position)>1.44||Math.abs(prevRot.dot(cam.quaternion))<.979||scare){seq=0;prev=false}
     const k=pattern[seq];seq=(seq+1)%pattern.length;
     shift.set(k[0]*u.px.value.x,k[1]*u.px.value.y);
     cam.projectionMatrix.elements[8]+=shift.x*2;
     cam.projectionMatrix.elements[9]+=shift.y*2;
     cam.projectionMatrixInverse.copy(cam.projectionMatrix).invert();
     motion.set(b.x||0,(b.elevation||0)+1.32,b.z||0,b.live&&!b.inDuct?.84:0);
   }
   function pass(cam){
      if(!enabled)return;
      v.confidence.value=prev?.841:0;
      v.last.value=targets[1-next].texture;
      renderer.setRenderTarget(targets[next]);renderer.render(stage,screenCam);
      u.frame.value=targets[next].texture;
      next=1-next;prev=true;prevPos.copy(cam.position);prevRot.copy(cam.quaternion);
      cam.updateProjectionMatrix();
      prevVP.multiplyMatrices(cam.projectionMatrix,cam.matrixWorldInverse);
   }
   return {resize,begin,pass};
}


// --- air.js ---
// Accumulate scattering once at reduced resolution. The high-resolution pass
// rejects light in samples beyond the current depth instead of blurring onto the foreground.
function makeAir(T,uniforms,cam){
 const target=new T.WebGLRenderTarget(8,8,{depthBuffer:false,minFilter:T.LinearFilter,magFilter:T.LinearFilter});
 const half=new T.Scene(),vertexShader=`varying vec2 st;void main(){st=uv;gl_Position=vec4(position.xy,0.,1.);}`;
 uniforms.atmo={value:target.texture};uniforms.hStep={value:new T.Vector2()};
 uniforms.economy={value:0};
 half.add(new T.Mesh(new T.PlaneGeometry(2,2),new T.ShaderMaterial({
   uniforms,vertexShader,depthTest:false,depthWrite:false,fragmentShader:`
     uniform sampler2D depth,sunMask,frame,wetness;
     uniform vec2 px,hStep;
     uniform mat3 R;
     uniform mat4 sunMatrix;
     uniform vec3 pos;
     uniform float aspect,focal,clock,beam,economy;
     varying vec2 st;
     float eye(vec2 p){return .034/(1.-texture2D(depth,p).x*.999451613);}
     float hash(vec2 p){return fract(52.982*fract(dot(p,vec2(.06711056,.00583715))));}
     vec3 viewPt(vec2 p){return vec3((p-.5)*vec2(aspect,1.)*2.*focal,-1.)*eye(p);}
     float lightspace(vec3 p){
       const vec4 mask=vec4(5.937181413e-8,.00001519918,.003890991,.99609375);
       return step(p.z-.000031,dot(texture2D(sunMask,p.xy),mask));
     }
     void main(){
       vec3 q=viewPt(st);
       vec3 d=R*q;
       float z=-q.z,dist=length(d),salt=hash(gl_FragCoord.xy);
       vec3 ray=d/max(dist,.001);
       float haze=0.;
       if(pos.x<9.5 && pos.z>5.){
          float len=min(dist,34.);
          vec3 origin=(sunMatrix*vec4(pos,1.)).xyz,delta=(sunMatrix*vec4(ray,0.)).xyz;
          float v=0.;
          float n=mix(43.,23.,economy);
          for(int j=0;j<43;j++){
             if(float(j)>=n)break;
             float t=len*(float(j)+salt)/n;
             vec3 s=pos+ray*t;
             if(s.x>2.84||s.z<8.34||s.x< -19.56||s.z>36.41)continue;
             v+=lightspace(origin+t*delta);
          }
          haze=len*v/n*(.93+.2*texture2D(wetness,st*vec2(.533,.29)+clock*.0017).r);
       }
       vec3 ql=viewPt(st-vec2(hStep.x,0.)),qr=viewPt(st+vec2(hStep.x,0.));
       vec3 qd=viewPt(st-vec2(0.,hStep.y)),qu=viewPt(st+vec2(0.,hStep.y));
       vec3 dx=abs(ql.z-q.z)<abs(qr.z-q.z)?q-ql:qr-q;
       vec3 dy=abs(qd.z-q.z)<abs(qu.z-q.z)?q-qd:qu-q;
       vec3 normal=normalize(cross(dx,dy));
       float occ=0.;
       vec2 radius=vec2(1./aspect,1.)*.295/(focal*max(z,.7));
       float rad=salt*6.283;
       vec2 dir=vec2(cos(rad),sin(rad));
       float scatter=0.;
       float taps=mix(14.,9.,economy);
       for(int k=0;k<14;k++){
         if(float(k)>=taps)break;
         float u=(float(k)+.65)/taps;
         dir=mat2(-.737,.675,-.675,-.737)*dir;
         vec3 off=viewPt(st+dir*radius*(.063+.93*u*u))-q;
         float od=length(off);
         occ+=max(0.,dot(normal,off)/max(od,.0001)-.105)*max(0.,1.-od*od/.89);
         vec3 col=texture2D(frame,st+dir*u*u*vec2(1./aspect,1.)*.086).rgb;
         scatter+=clamp(dot(col,vec3(.27,.64,.09))-.58,0.,3.);
       }
       gl_FragColor=vec4(sqrt(clamp(haze/34.,0.,1.)),min(.88,occ*2.324/taps),sqrt(scatter/(taps*3.)),min(1.,sqrt(z/58.)));
     }`
 })));
 function resize(w,h){
    const f=uniforms.economy.value?.36:.5,W=Math.ceil(w*f),H=Math.ceil(h*f);target.setSize(W,H);uniforms.hStep.value.set(1/W,1/H)
 }
 function paint(renderer){renderer.setRenderTarget(target);renderer.render(half,cam)}
 return {resize,paint};
}

// Project lit pockets of steam beneath the overheads. The segment terminates at
// the first surface on the view ray, so a near silhouette interrupts the shaft.
function lightVeil(T,u,cam){
 const rt=new T.WebGLRenderTarget(8,8,{depthBuffer:false,minFilter:T.LinearFilter,magFilter:T.LinearFilter});
 const scene=new T.Scene(),bulbs=Array.from({length:7},()=>new T.Vector4()),tints=bulbs.map(()=>new T.Vector3());
 u.halo={value:rt.texture};
 scene.add(new T.Mesh(new T.PlaneGeometry(2,2),new T.ShaderMaterial({
    depthTest:false,depthWrite:false,uniforms:{...u,bulbs:{value:bulbs},tints:{value:tints}},
    vertexShader:`varying vec2 st;void main(){st=uv;gl_Position=vec4(position.xy,0.,1.);}`,
    fragmentShader:`
    uniform sampler2D frame,depth,wetness;
    uniform vec3 pos,tints[7];uniform mat3 R;uniform float focal,aspect,clock,economy;
    uniform vec4 bulbs[7];varying vec2 st;
    void main(){
       vec3 d=R*vec3((st-.5)*vec2(aspect,1.)*2.*focal,-1.);
       float farDist=length(d)*.034/(1.-texture2D(depth,st).x*.999451613);
       vec3 ray=normalize(d),veil=vec3(0.);
       for(int j=0;j<7;j++){
          vec4 bulb=bulbs[j];
          if(bulb.w<.01)continue;
          vec3 v=bulb.xyz-pos;
          float t=dot(v,ray);
          if(t<-.7||t>farDist+2.6)continue;
          float a=clamp(t,0.,farDist);
          vec3 closest=v-ray*a;
          float r=dot(closest,closest);
          float edge=smoothstep(-.22,.85,farDist-t)*smoothstep(-.55,1.3,t);
          float glow=exp(-r*3.45)*.0168*edge;
          vec3 mid=v-vec3(0.,1.02,0.);
          float s=clamp(dot(mid,ray),0.,farDist);
          vec3 q=mid-ray*s;
          float q2=dot(q.xz,q.xz)+.47*q.y*q.y;
          if(q2<5.){
             vec3 m=pos+s*ray;
             float fog=texture2D(wetness,(m.xz+m.y*vec2(.29,.68))*.253+vec2(.024,-.013)*clock).r;
             glow+=.00585*exp(-1.27*q2)*smoothstep(.0,1.46,s)*smoothstep(-.34,.76,farDist-s+.07)*(.3+1.43*fog);
          }
          veil+=tints[j]*glow*bulb.w;
       }
       vec2 dir=vec2(.87,.493);
       float count=mix(13.,8.,economy);
       for(int k=0;k<13;k++){
          if(float(k)>=count)break;
          float t=(float(k)+.5)/count;
          vec2 delta=dir*(.00157+.0185*t*t)*vec2(1./aspect,1.);
          vec3 col=texture2D(frame,st+delta).rgb;
          veil+=max(vec3(0.),min(col,vec3(4.))-.615)*(.211/count);
          dir=mat2(-.737,.675,-.675,-.737)*dir;
       }
       gl_FragColor=vec4(sqrt(clamp(veil,0.,1.)),1.);
    }`
 })));
 return {
   resize(w,h){const f=u.economy.value?.168:.286;rt.setSize(Math.ceil(w*f),Math.ceil(h*f))},
   paint(renderer,pool){
     for(let j=0;j<bulbs.length;j++){
       const l=pool[j],v=l.position,c=l.color;
       bulbs[j].set(v.x,v.y,v.z,v.y<2.51?0:Math.min(1.54,l.intensity*.067));
       tints[j].set(c.r,c.g,c.b);
     }
     renderer.setRenderTarget(rt);renderer.render(scene,cam)
   }
 };
}


// --- rays.js ---
// Hybrid visibility. A sparse two-level voxel grid is read by an exact DDA.
// A ray leaving the viewport can still find a light, wall or prop. Dynamic
// detail from a valid depth intersection supersedes the static first hit.
async function restoreRays(T,packet){
 if(!packet||!window.DecompressionStream)return null;
 const raw=Uint8Array.from(atob(packet.bytes),c=>c.charCodeAt(0));
 const stream=new Blob([raw]).stream().pipeThrough(new DecompressionStream('deflate'));
 const bytes=new Uint8Array(await new Response(stream).arrayBuffer());
 if(bytes.length!==packet.w*packet.h*4)throw Error('Missized reflection volume');
 const m=new T.DataTexture(bytes,packet.w,packet.h,T.RGBAFormat);
 m.minFilter=m.magFilter=T.NearestFilter;m.generateMipmaps=false;m.needsUpdate=true;
 packet.bytes=null;
 return m
}
function reflectShip(T,u,cam,volume){
 const target=new T.WebGLRenderTarget(8,8,{depthBuffer:false,magFilter:T.LinearFilter,minFilter:T.LinearFilter});
 u.bounced={value:target.texture};u.rayScale={value:new T.Vector2()};u.rtOn={value:0};
 const scene=new T.Scene();
 const vertexShader=`varying vec2 st;void main(){st=uv;gl_Position=vec4(position.xy,0.,1.);}`;
 const mat=new T.ShaderMaterial({depthTest:false,depthWrite:false,uniforms:{...u,volume:{value:volume}},vertexShader,fragmentShader:`
 varying vec2 st;
 uniform sampler2D volume,depth,wetness,frame;
 uniform vec2 px;
 uniform mat3 R;uniform vec3 pos;
 uniform float aspect,focal,beam,rtOn,hot;
 vec4 getAt(int id){return texelFetch(volume,ivec2(id&4095,id>>12),0);}
 float eye(vec2 v){return .034/(1.-texture2D(depth,v).r*.999451613);}
 vec3 unprojectPt(vec2 uv){return R*vec3((uv-.5)*2.*focal*vec2(aspect,1.),-1.)*eye(uv);}
 vec4 traceGrid(vec3 p,vec3 dir,float maxLength){
    vec3 u=(p+vec3(20.58,6.93,3.88))*(1./.147);
    vec3 signD=step(vec3(.0),dir);
    vec3 inv=(signD*2.-1.)/max(vec3(.00002),abs(dir));
    float dist=0.;
    int last=-1;int block=0;
    for(int i=0;i<80;i++){
       vec3 cell=u+dir*dist;
       if(any(lessThan(cell,vec3(.0,32.,.0)))||any(greaterThanEqual(cell,vec3(672.,128.,336.))))break;
       ivec3 v=ivec3(cell);
       ivec3 root=v>>3;
       int id=root.x+84*(root.z+42*root.y);
       if(id!=last){
          vec2 table=getAt(id).xy;
          ivec2 code=ivec2(round(table*255.));
          block=code.x+256*code.y;
          last=id;
       }
       vec3 bound;
       if(block>0){
          ivec3 j=v&ivec3(7);
          vec4 surf=getAt(65536+(block-1)*512+j.x+8*j.z+64*j.y);
          if(surf.w>.5)return vec4(surf.rgb*surf.rgb*4.,dist*.147);
          bound=vec3(v)+signD;
       }else{
          bound=(vec3(root)+signD)*8.;
       }
       vec3 end=(bound-u)*inv;
       dist=min(min(end.x,end.y),end.z)+.00027;
       if(dist>maxLength/.147||rtOn<1.5&&i>=43)break;
    }
    return vec4(0.);
 }
 void main(){
   vec3 un=unprojectPt(st);
   vec3 p=un+pos;
   float d=length(un);
   float meter=sqrt(min(1.,d/30.));
   vec3 zero=vec3(0.);
   if(d>21.||d<.165||rtOn<.5){gl_FragColor=vec4(zero,meter);return;}
   vec3 ray=un/d;
   vec3 flatN=cross(dFdx(un),dFdy(un));
   if(dot(flatN,flatN)<1e-16){gl_FragColor=vec4(zero,meter);return;}
   vec3 n=normalize(flatN);
   if(dot(n,ray)>0.)n=-n;
   bool deck=abs(p.y)<.034&&ray.y<-.003;
   vec4 wear=texture2D(wetness,p.xz*.174);
   float amount=smoothstep(.403,.581,wear.x*.77+wear.y*.23);
   if(deck)n=normalize(vec3((wear.z-.5)*.062,1.,(wear.w-.5)*.071));
   vec3 lit=vec3(0.);
   float f=pow(1.-clamp(-dot(ray,n),0.,1.),3.);
   if(deck||d<8.6&&(abs(n.y)<.28||f>.16)){
      vec3 offset=n*.1471;
      vec3 reflection=reflect(ray,n);
      vec4 hit=traceGrid(p+offset,reflection,rtOn>1.5?14.:8.);
      float rangeFade=(1.-smoothstep(6.,14.,hit.a))*smoothstep(.0,.41,hit.a);
      if(hit.a==0.&&p.x<2.81&&p.z>8.41&&reflection.x<-.21){
         vec3 sun=normalize(vec3(-.789,.267,-.616));
         hit.rgb=vec3(1.,.56,.223)*(.36+1.97*pow(max(0.,dot(sun,reflection)),22.));
         rangeFade=1.;
      }
      if(hit.a==0.&&p.x>58.8&&p.z<8.4&&reflection.z<-.38){hit.rgb=vec3(.097,.25,.46);rangeFade=1.;}
      vec3 rad=hit.rgb*rangeFade;
      lit+=rad*(deck?(.071+.29*amount)*(.26+f*1.19):(.007+.092*f)*(.4+.7*amount));
   }
   // One dynamic diffuse bounce from a small patch under the flashlight.
   if(beam>.5&&d<8.){
      vec2 center=vec2(.50,.481);
      vec3 foot=unprojectPt(center);
      vec3 bounceDir=foot-un;
      float gap=length(bounceDir);
      float cosine=max(.0,dot(n,bounceDir)/max(.01,gap));
      if(cosine>.12&&gap<4.2&&gap>.29){
        vec4 obstacle=traceGrid(p+n*.157,bounceDir/gap,gap-.3);
        if(obstacle.a<.01||obstacle.a>gap-.35){
           vec3 indirect=min(vec3(1.5),texture2D(frame,center).rgb);
           lit+=indirect*(.094*cosine*(1.-smoothstep(.8,4.2,gap))/(1.+.45*gap*gap));
        }
      }
   }
   gl_FragColor=vec4(sqrt(clamp(lit,vec3(0.),vec3(1.))),meter);
 }`});
 scene.add(new T.Mesh(new T.PlaneGeometry(2,2),mat));
 let grade=1;
 return {
   resize(w,h,quality){
      grade=quality;const k=quality>1?.46:quality<.8?.24:.33;
      const a=Math.ceil(k*w),b=Math.ceil(k*h);
      target.setSize(a,b);u.rayScale.value.set(1/a,1/b);
   },
   setVolume(tex){volume=tex;mat.uniforms.volume.value=tex;},
   paint(renderer,enabled){
      const active=volume&&renderer.capabilities.isWebGL2&&enabled&&grade>=.65;
      u.rtOn.value=active?(grade>1?2:1):0;
      if(active){renderer.setRenderTarget(target);renderer.render(scene,cam)}
   }
 }
}
const collectRays=`
 if(rtOn>.5){
   float current=sqrt(clamp(z*length(dir)/30.,0.,1.));
   vec3 outRay=vec3(.0);float weights=.0001;
   for(int j=0;j<9;j++){
      vec2 v=vec2(float(j-(j/3)*3),float(j/3))-1.;
      vec4 s=texture2D(bounced,coords+rayScale*v*1.09);
      float w=exp(-124.*abs(current-s.a))/(1.+dot(v,v)*.66);
      outRay+=w*s.rgb*s.rgb;weights+=w;
   }
   c+=outRay/weights;
 }`;


// --- finish.js ---
// The press geometry is measured in millimetres; the enamel repeats in metres.
// The angle-dependent silhouettes are traced along the camera and light rays.
async function restoreSurface(T,packet){
 if(!packet||!window.DecompressionStream)return null;
 const compressed=Uint8Array.from(atob(packet.bytes),c=>c.charCodeAt(0));
 const stream=new Blob([compressed]).stream().pipeThrough(new DecompressionStream('deflate'));
 const bytes=new Uint8Array(await new Response(stream).arrayBuffer());
 if(bytes.length!==packet.n*packet.n*4)throw Error('Pressure skin size mismatch');
 const m=new T.DataTexture(bytes,packet.n,packet.n,T.RGBAFormat);
 m.magFilter=T.LinearFilter;m.minFilter=T.LinearMipmapLinearFilter;
 m.generateMipmaps=true;m.anisotropy=2;m.wrapS=m.wrapT=T.RepeatWrapping;m.needsUpdate=true;
 packet.bytes=null;
 return m
}
function metalFinish(T,img,macro){
 const trace=macro&&img.lightCache?.mill;
 const declarations=`
 uniform sampler2D enamel;
 uniform float materialDetail;
 ${trace?`
 uniform sampler2D milling;
 vec3 pressSlope(vec2 uv,vec2 dx,vec2 dy,vec3 v,float amount){
   vec2 span=clamp(v.xy/max(.143,v.z),vec2(-4.2),vec2(4.2))*vec2(.0175,.01192)*amount;
   float layers=mix(17.,8.,clamp(v.z,0.,1.));
   vec2 start=uv+.449*span;
   vec2 pitch=span/layers;
   float k=1./layers;
   float prev=1.,f=.0;
   for(int i=0;i<19;i++){
      vec2 p=start-span*f;
      float t=textureGrad(milling,p,dx,dy).b-f;
      if(t<=.0){
         float z=clamp(f+k*t/max(prev-t,.0001),.0,1.);
         return vec3(start-span*z,z);
      }
      prev=t;f+=k;
   }
   return vec3(uv,.449);
 }
 float cavityRay(vec3 hit,vec3 lightDir,vec2 dx,vec2 dy){
   if(lightDir.z<.028)return 1.;
   float ht=hit.z;
   vec2 slope=lightDir.xy*vec2(.0175,.01192)/max(.15,lightDir.z);
   float a=0.;
   for(int i=1;i<=6;i++){
      float z=float(i)*ht*.14;
      float depth=textureGrad(milling,hit.xy+slope*z,dx,dy).b;
      a=max(a,(ht-depth-z-.027)/(.09+z));
   }
   return 1.-clamp(.69*a,0.,.81);
 }`:''}
 vec3 safeNorm(vec3 v){return v*inversesqrt(max(1e-15,dot(v,v)));}
 `;
 const map=`
   vec3 baseN=normalize(vNormal)*(gl_FrontFacing?1.:-1.);
   vec3 eyeP=normalize(vViewPosition);
   float meters=length(vViewPosition);
   vec3 wPosition=cameraPosition-vViewPosition*mat3(viewMatrix);
   vec3 worldNormal=baseN*mat3(viewMatrix);
   vec3 pxW=dFdx(-vViewPosition),pyW=dFdy(-vViewPosition);
   vec3 tangentU=cross(pyW,baseN),tangentV=cross(baseN,pxW);
   vec2 paintUV=vMapUv;
   vec2 gradX=dFdx(vMapUv),gradY=dFdy(vMapUv);
   vec3 ax=safeNorm(tangentU*gradX.x+tangentV*gradY.x);
   vec3 ay=safeNorm(tangentU*gradX.y+tangentV*gradY.y);
   mat3 frame=mat3(ax,ay,baseN);
   vec4 shape=vec4(.5,.5,.449,0.);
   float contact=1.;
   ${trace?`
     float powerP=(1.-smoothstep(2.36,5.91,meters))*materialDetail;
     vec3 stamp=vec3(vMapUv,.449);
     if(powerP>.01&&dot(baseN,eyeP)>.092){
         stamp=pressSlope(vMapUv,gradX,gradY,eyeP*frame,powerP);
         paintUV=stamp.xy;
     }
     shape=textureGrad(milling,paintUV,gradX,gradY);
     if(powerP>.1){
       vec3 L=normalize(pointLights[0].position+vViewPosition);
       #if NUM_SPOT_LIGHTS > 0
         if(length(spotLights[0].color)>.01)L=normalize(spotLights[0].position+vViewPosition);
       #endif
       contact=mix(1.,cavityRay(stamp,L*frame,gradX,gradY),powerP);
     }
     vec2 mm=(paintUV-vMapUv)*vec2(2.8,4.11);
     wPosition+=(ax*mm.x+ay*mm.y)*mat3(viewMatrix);
   `:''}
   vec4 sampledDiffuseColor=textureGrad(map,paintUV,gradX,gradY);
   diffuseColor*=sampledDiffuseColor;
   vec3 Nabs=abs(worldNormal);
   vec2 coatUV=Nabs.y>.691?wPosition.xz:Nabs.x>Nabs.z?wPosition.zy:wPosition.xy;
   coatUV=mat2(1.424,-.195,.195,1.424)*coatUV;
   float closeUp=1.-smoothstep(2.12,6.29,meters);
   float wearSpot=.0,chip=.0,grain=.0;
   vec2 coatX=dFdx(coatUV),coatY=dFdy(coatUV);
   vec3 grainSlope=vec3(0.);
   if(closeUp>.002){
      float enamelH=textureGrad(enamel,coatUV,coatX,coatY).g;
      chip=(1.-smoothstep(.31,.69,enamelH))*closeUp;
      grain=(enamelH-.715)*closeUp;
      vec2 shift=vec2(.000797,0.);
      vec2 slope=vec2(textureGrad(enamel,coatUV+shift,coatX,coatY).g,
                      textureGrad(enamel,coatUV+shift.yx,coatX,coatY).g)-enamelH;
      vec3 coatU=safeNorm(tangentU*coatX.x+tangentV*coatY.x),coatV=safeNorm(tangentU*coatX.y+tangentV*coatY.y);
      grainSlope=-(coatU*slope.x+coatV*slope.y)*closeUp*1.31;
   }
   float milled=clamp(length(shape.rg-.5)*1.97,0.,1.);
   wearSpot=clamp(shape.a*.84+chip*.86+.17*milled,.0,1.);
   diffuseColor.rgb*=clamp(1.+1.63*grain,.32,1.45)*mix(vec3(1.),vec3(.66,.455,.324),chip);
   diffuseColor.rgb*=contact*(1.-.43*smoothstep(.5,.75,shape.b));
   diffuseColor.rgb+=vec3(.074,.065,.053)*shape.a*(1.-chip);
 `;
 const normal=`
   vec2 mSlope=(shape.xy-.5)*2.;
   normal=normalize(normal+grainSlope+(ax*mSlope.x+ay*mSlope.y)*(1.13+.57*milled));
 `;
 return {declarations,map,normal}
}


// --- radiance.js ---
// Cached point-light visibility, per-surface roughness and a dampness field.
async function prepareShipLight(T,record){
  let result=null;
  if(record&&window.DecompressionStream)try{
    const packed=Uint8Array.from(atob(record.bytes),s=>s.charCodeAt(0)),{width:w,height:h}=record;
    const stream=new Blob([packed]).stream().pipeThrough(new DecompressionStream('deflate'));
    const bytes=new Uint8Array(await new Response(stream).arrayBuffer()),v=new Uint8Array(4*w*h);
    if(bytes.length!==w*h)throw Error('light atlas');
    for(let i=0;i<bytes.length;i++){
       const k=i*4;
       v[k]=bytes[i];v[k+1]=bytes[i+1];v[k+2]=bytes[i+w];v[k+3]=bytes[i+w+1]
    }
    const cache=new T.DataTexture(v,w,h,T.RGBAFormat);
    cache.generateMipmaps=false;cache.needsUpdate=true;
    result={cache,...record,bytes:null,mill:await restoreSurface(T,record.mill),bricks:await restoreRays(T,record.bricks)};
    if(record.probes){
      const {nx,ny,nz,bytes:b}=record.probes;
      const src=Uint8Array.from(atob(b),s=>s.charCodeAt(0));
      const deflate=new Blob([src]).stream().pipeThrough(new DecompressionStream('deflate'));
      const energy=new Uint8Array(await new Response(deflate).arrayBuffer());
      if(energy.length!==nx*ny*nz*4)throw Error('irradiance cache');
      const radiance=new T.DataTexture(energy,nx,nz*ny,T.RGBAFormat);
      radiance.minFilter=radiance.magFilter=T.LinearFilter;
      radiance.needsUpdate=true;
      result.volume=radiance;
      record.probes.bytes=null;
    }
    record.bytes=null;
  }catch(e){console.warn('Light cache was not available',e)}
  return result;
}
function growOxide(T) {
 const size=512,field=new Uint8Array(4*size*size);
 let seed=9914;
 const rand=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296);
 function fbm(start,falloff){
   let weight=1,sum=0,data=new Float32Array(size*size);
   for(let n=start;n<=size;n*=2){
     const samples=Float32Array.from({length:n*n},rand);
     for(let j=0;j<size;j++){
        const v=j*n/size,y=v|0,y1=((y+1)%n)*n,y0=y*n,fy=v-y,b=fy*fy*(3-2*fy);
        for(let i=0;i<size;i++){
           const u=i*n/size,x=u|0,x1=(x+1)%n,fx=u-x,a=fx*fx*(3-2*fx);
           let lo=(1-a)*samples[y0+x]+a*samples[y0+x1],hi=(1-a)*samples[y1+x]+a*samples[y1+x1];
           data[j*size+i]+=weight*(lo+b*(hi-lo))
        }
     }
     sum+=weight;weight*=falloff
   }
   for(let i=0;i<data.length;i++)data[i]/=sum;
   return data
 }
 const a=fbm(4,.61),b=fbm(16,.71);
 for(let i=0;i<a.length;i++){
    const u=i%size,v=i>>9;
    field[i*4]=a[i]*255;field[i*4+1]=b[i]*255;
    field[i*4+2]=Math.min(255,Math.max(0,128+(b[((u+1)%size)+size*v]-b[i])*575));
    field[i*4+3]=Math.min(255,Math.max(0,128+(b[(v+1)%size*size+u]-b[i])*575))
 }
 let m=new T.DataTexture(field,size,size,T.RGBAFormat);
 m.wrapS=m.wrapT=T.RepeatWrapping;m.generateMipmaps=true;m.minFilter=T.LinearMipMapLinearFilter;m.magFilter=T.LinearFilter;m.needsUpdate=true;
 return m;
}
function installShipLight(T,scene,land,img,cast){
  const info=img.lightCache,oxide=growOxide(T),bands=Array.from({length:7},()=>new T.Vector4());
  const sourceAtlas={value:info?.cache||null},meter={value:info?new T.Vector3(1/info.width,1/info.height,info.side):new T.Vector3(0,0,1)};
  const materialDetail={value:1},field={value:oxide},timer={value:0};
  const indirect={value:info?.volume||null},voltage={value:1};
  const bounce=info?.volume?`
    // The sample sits just above the macro surface instead of inside the wall.
    vec3 wPt=cameraPosition+(nonPerturbedNormal*.25-vViewPosition)*mat3(viewMatrix);
    vec3 probeID=clamp((wPt.xzy+vec3(20.2,3.4,1.8))*vec3(2.5,2.5,2.),vec3(0.),vec3(243.,117.,22.999));
    vec2 probeUV=(probeID.xy+vec2(.5,.5+floor(probeID.z)*118.))/vec2(244.,2832.);
    vec4 sampleGI=mix(texture2D(radianceGrid,probeUV),texture2D(radianceGrid,probeUV+vec2(0.,1./24.)),fract(probeID.z));
    float voidSpace=smoothstep(.125,.97,sampleGI.w);
    float day=(1.-smoothstep(2.55,4.54,wPt.x))*smoothstep(7.,9.8,wPt.z);
    vec3 bounce=sampleGI.rgb*sampleGI.rgb;
    float power=mix(feed,1.,day*.89);
    float strength=mix(.73,.91,day);
    irradiance=irradiance*mix(.29,strength,voidSpace)+(.42+.68*voidSpace)*power*bounce*1.16;
    iblIrradiance*=.34+.63*voidSpace;
    radiance*=.41+.64*voidSpace;
  `:'';
  const gIUniforms=info?.volume?'uniform sampler2D radianceGrid;uniform float feed;':'';
  land.sources.forEach((l,i)=>{
     l.slot=i;
     l.bake=!!info&&info.lamp[i]?.every((n,j)=>Math.abs(n-[l.x,l.y,l.z][j])<.01)&&!['core','sun','vent'].includes(l.kind)
  });
  const body=`
    uniform sampler2D occluders, tarnish;
    uniform vec4 boxes[7];
    uniform vec3 gridSize;
    uniform float epoch;
    float testLight(vec3 v,vec4 slot,vec3 surfaceNormal){
       if(slot.z<=0.)return 1.;
       vec3 d=(v-.026*surfaceNormal)*mat3(viewMatrix);
       vec3 ad=abs(d);
       vec3 p=ad.x>ad.y && ad.x>ad.z ? d.yzx : (ad.y>ad.z ? d.zxy : d.xyz);
       float tile=ad.x>ad.y&&ad.x>ad.z?0.:(ad.y>ad.z?1.:2.);
       float z=abs(p.z);
       vec2 uv=clamp((.5*p.xy/max(.001,z)+.5)*gridSize.z-.5,vec2(.0),vec2(gridSize.z-1.01));
       vec2 xy=slot.xy+gridSize.z*vec2(tile,p.z<0.?1.:0.)+floor(uv)+.5;
       vec4 depths=texture2D(occluders,xy*gridSize.xy);
       vec2 blend=fract(uv);
       float angle=abs(dot(normalize(v),surfaceNormal));
       float bias=.028+.014*z*(1.-angle);
       vec4 lit=smoothstep((z-bias-.018*z)*slot.z,(z-bias+.012*z+.015)*slot.z,depths);
       return .087+.913*mix(mix(lit.x,lit.y,blend.x),mix(lit.z,lit.w,blend.x),blend.y);
    }
    vec3 cookie(vec3 ray,vec3 axis){
       float dist=length(ray);
       float rho=length(normalize(ray)+axis)*2.16;
       // A reflector throws a faint double lip around a colder, wider field.
       float halo=.84+.115*smoothstep(.16,.65,rho)+.168*exp(-239.*(rho-.547)*(rho-.547))
                 +.15*exp(-728.*(rho-.802)*(rho-.802));
       float hot=.415+.652*exp(-6.43*rho*rho);
       float nearField=mix(.063,1.,smoothstep(.087,2.17,dist));
       return mix(vec3(1.,.99,.942),vec3(.755,.877,1.),smoothstep(.17,.87,rho))
              *hot*halo*(1.+.013*sin(59.*rho))*nearField;
    }
  `;
  const lights=T.ShaderChunk.lights_fragment_begin.replace('getPointLightInfo( pointLight, geometryPosition, directLight );',`
     getPointLightInfo( pointLight, geometryPosition, directLight );
     #if UNROLLED_LOOP_INDEX < 7
       if(directLight.visible){
         directLight.color*=testLight(geometryPosition-pointLight.position,boxes[ i ],nonPerturbedNormal);
       }
     #endif
  `).replace('getSpotLightInfo( spotLight, geometryPosition, directLight );',`
     getSpotLightInfo( spotLight, geometryPosition, directLight );
     directLight.color*=cookie(geometryPosition-spotLight.position,spotLight.direction);
  `);
  const done=new Set();
  scene.traverse(o=>{
     const m=o.material;
     if(!m||!m.isMeshStandardMaterial||o.layers.mask!==1||done.has(m))return;
     done.add(m);
     const deck=m.map===img.plates||m.map===img.deck;
     const weather=!!m.map&&[img.bulkhead,img.alloy,img.trims,img.manifold].includes(m.map);
     const stamp=m.map===img.bulkhead,coat=metalFinish(T,img,stamp);
     const old=m.onBeforeCompile.bind(m),tag=m.onBeforeCompile.toString().length;
     m.customProgramCacheKey=()=>[tag,deck,weather,stamp].join('|');
     m.onBeforeCompile=(s,r)=>{
       old(s,r);
       Object.assign(s.uniforms,{radianceGrid:indirect,feed:voltage,occluders:sourceAtlas,gridSize:meter,tarnish:field,epoch:timer,boxes:{value:bands}});
       s.fragmentShader=gIUniforms+body+s.fragmentShader.replace('#include <lights_fragment_begin>',lights).replace('#include <lights_fragment_end>',bounce+'\n#include <lights_fragment_end>');
       if(!o.isSkinnedMesh)cast.inject(s);
       if(!deck&&!weather||!m.map)return;
       Object.assign(s.uniforms,{milling:{value:info?.mill},enamel:{value:img.enamel},materialDetail});
       s.fragmentShader=coat.declarations+s.fragmentShader;
       s.fragmentShader=s.fragmentShader.replace('#include <map_fragment>',`
          ${coat.map}
          vec3 loc=cameraPosition-vViewPosition*mat3(viewMatrix);
          vec2 planar=loc.xz+vec2(1.,.377)*loc.y;
          vec4 wear=texture2D(tarnish,planar*.174);
          vec4 flecks=texture2D(tarnish,planar*vec2(.72,1.16));
          float pit=clamp(wear.x*.61+wear.y*.23+flecks.y*.16,0.,1.);
          float grime=smoothstep(.42,.68,pit+clamp(.48-loc.y,0.,.5)*.133);
          float luma=dot(sampledDiffuseColor.rgb,vec3(.25,.65,.1));
          float wet=0.;
          float rust=0.;
          ${stamp?`
             // Gravity streaks use ship coordinates to avoid an obvious tiled stain.
             vec2 dripUV=vec2(loc.x+loc.z+.014*flecks.g,loc.y*.088+.016*wear.g);
             vec4 run=texture2D(tarnish,dripUV*.83);
             float streak=smoothstep(.51,.71,run.g*.54+run.r*.46);
             float bleed=smoothstep(.45,.67,wear.r*.723+flecks.r*.277);
             rust=clamp((streak*.94+.16)*bleed+chip*.39*smoothstep(.43,.61,wear.g),0.,.88);
             diffuseColor.rgb*=mix(vec3(1.),vec3(.631,.316,.145),rust);
             diffuseColor.rgb*=1.-.14*streak*grime;
             wearSpot*=1.-rust;
          `:''}

          ${deck?`
             wet=smoothstep(.476,.541,wear.x*.77+wear.y*.17+flecks.y*.06);
             wet*=smoothstep(.085,.252,luma);
             diffuseColor.rgb*=mix(vec3(.84,.857,.86),vec3(.49,.438,.39),wet);
             diffuseColor.rgb*=.73+flecks.r*.55;
          `:`
             diffuseColor.rgb*=mix(vec3(1.06),vec3(.47,.391,.341),grime);
             diffuseColor.rgb*=mix(vec3(.227,.21,.201),vec3(1.06),smoothstep(.06,.58,luma));
             diffuseColor.rgb*=.85+.27*flecks.g;
          `}
       `).replace('#include <roughnessmap_fragment>',`
          #include <roughnessmap_fragment>
          ${deck?`
             roughnessFactor=mix(.424+.199*(flecks.x-.41),.112+wear.y*.066,wet);
          `:`
             roughnessFactor=clamp(roughnessFactor+(.46-luma)*.24+(flecks.x-.51)*.39+grime*.086,.21,.88);
          `}
          roughnessFactor=clamp(roughnessFactor+grain*.45-wearSpot*.182+.19*rust,.092,.88);
       `).replace('#include <metalnessmap_fragment>',`
          #include <metalnessmap_fragment>
          metalnessFactor=mix(metalnessFactor,.82,wearSpot*.76);
       `).replace('#include <normal_fragment_maps>',`
          #include <normal_fragment_maps>
          ${coat.normal}
          ${deck?`
             vec3 drips=mat3(viewMatrix)*vec3((flecks.b-.5)*.072,1.,(flecks.a-.5)*.058);
             normal=normalize(mix(normal,drips,wet*.89));
          `:`
             normal=normalize(normal+(vec3(flecks.b,wear.a,flecks.a)-.5)*.096);
          `}
       `)
     }
  });
  function update(t,power=1){
    timer.value=t;voltage.value=power;
    for(let i=0;i<7;i++){
       const src=land.sources[i],j=src.slot;
       if(src.bake)bands[i].set(j%info.cols*info.side*3,Math.floor(j/info.cols)*info.side*2,1/src.reach,0);
       else bands[i].set(0,0,-1,0)
    }
  }
  return {oxide,update,materialDetail};
}
// Lamps are addressed by deck position, so a brownout is local and its lit
// strip, the pool below it and the corresponding fog all fade together.
function lampNetwork(T,land){
   const spots=land.sources.filter(q=>q.kind==='tube');
   const supply=new T.DataTexture(new Uint8Array(16*16*4),16,16,T.RGBAFormat);
   supply.needsUpdate=true;
   let last=-1,switched=-100;
   const id=(x,z)=>Math.round(x/5.6)+Math.round(z/5.6)*16;
   const clamp=n=>Math.max(0,Math.min(1,n));
   for(const o of spots){
     let ix=Math.round(o.x/5.6),iz=Math.round(o.z/5.6);
     o.card=id(o.x,o.z);
     o.bus=ix===3&&(iz===1||iz===2||iz===4)?(iz===1?.18:.064):
           (ix===2&&iz===3?.245:ix===6&&iz===4?.4:ix===3&&iz===6?.35:1);
   }
   let old=land.bright.onBeforeCompile;
   land.bright.onBeforeCompile=(s,r)=>{
     old(s,r);
     s.uniforms.relays={value:supply};
     s.vertexShader='varying vec3 bulbP;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nbulbP=(modelMatrix * vec4(position,1.)).xyz;');
     s.fragmentShader='varying vec3 bulbP;uniform sampler2D relays;\n'+s.fragmentShader
       .replace('#include <color_fragment>',`#include <color_fragment>
          if(bulbP.y>3.54&&bulbP.y<3.66&&bulbP.x>2.8){
            vec2 slot=(floor(bulbP.xz/5.6+.5)+.5)/16.;
            vec4 electricity=texture2D(relays,slot);
            diffuseColor.rgb*=mix(1.,electricity.r,electricity.a);
          }
       `);
   }
   function update(t,phase,b){
      if(last===0&&phase===1)switched=t;
      if(!phase)switched=-100;
      last=phase;
      const raising=phase===1&&t-switched<3;
      const signal=b.live&&!b.inDuct?clamp((b.alert-.19)*1.3):0;
      const buf=supply.image.data;
      for(let ob of spots){
         const x=ob.x,z=ob.z;
         let current=ob.bus;
         if(raising)current*=.22+.78*clamp((t-switched-.032*Math.hypot(x,z))/.14);
         const offset=t+ob.card*2.19;
         if(ob.flicker||ob.bus<.5){
            let blink=((offset+7)%7.53);
            current*=blink<.075||blink>.169&&blink<.358?.08:blink>.52&&blink<.558?.34:1;
         }
         if(signal>0){
            const range=Math.hypot(x-b.x,z-b.z);
            const dim=1-clamp((range-2.17)/3.63);
            current*=1-dim*signal*(.67+.16*Math.sin(t*8.83+ob.card));
         }
         ob.current=current;
         let i=4*ob.card;
         buf[i]=Math.round(255*current);buf[i+3]=255;
      }
      supply.needsUpdate=true;
   }
   return {update}
}


// --- water.js ---
// Local water impacts share the roughness field used by the deck material.
// Each event contributes one travelling normal, a spray and a directional sound.
function deckWater(T,scene,oxide){
 const {sin,cos,min,max,floor,PI,hypot}=Math;
 const rings=Array.from({length:10},()=>new T.Vector4(0,0,-80,0));
 const g=new T.BufferGeometry(),points=[],speeds=[],rand=Math.random;
 const n=18;
 for(let i=0;i<rings.length;i++)for(let j=0;j<n;j++){
    let a=rand()*PI*2,rad=.27+rand()*.93;
    points.push(i,.1+rand()*.8,rand()*.056);
    speeds.push(sin(a)*rad,.46+rand()*1.34,cos(a)*rad)
 }
 g.setAttribute('position',new T.Float32BufferAttribute(points,3));
 g.setAttribute('velocity',new T.Float32BufferAttribute(speeds,3));
 const waves={value:rings},clock={value:0},res={value:1};
 const water=new T.Points(g,new T.ShaderMaterial({
   uniforms:{waves,clock,res},transparent:true,depthWrite:false,blending:T.AdditiveBlending,
   vertexShader:`uniform vec4 waves[10];uniform float clock,res;attribute vec3 velocity;varying float a;
   void main(){
      vec4 ring=waves[int(position.x)];
      float t=clock-ring.z-position.z;
      float h=max(0.,t)*max(.26,ring.w)*velocity.y-4.906*t*t;
      vec3 p=vec3(ring.x,.017+h,ring.y);
      p.xz+=velocity.xz*(.047+t*ring.w);
      vec4 q=modelViewMatrix*vec4(p,1.);
      a=(h>.001&&t>0.&&t<.72&&ring.w>.42)?position.y*smoothstep(.19,1.1,-q.z):0.;
      gl_PointSize=clamp(res*(.6+position.y)*.0063/max(.01,-q.z),1.,5.7);
      gl_Position=a>.0?projectionMatrix*q:vec4(2.,0.,0.,1.);
   }`,
   fragmentShader:`varying float a;
   void main(){
      float r=length((gl_PointCoord-.5)*vec2(1.78,1.));
      gl_FragColor=vec4(.44,.73,.83,a*(1.-smoothstep(.04,.51,r))*.63);
   }`
 }));
 water.frustumCulled=false;scene.add(water);
 const pixels=oxide.image.data,w=oxide.image.width;
 function channel(x,z,c){
    const u=floor((x-floor(x))*w),v=floor((z-floor(z))*w);
    return pixels[(v*w+u)*4+c]/255
 }
 function damp(x,z){
    return channel(x*.174,z*.174,0)*.77+channel(x*.174,z*.174,1)*.17+channel(x*.72,z*1.16,1)*.06
 }
 let next=0,last=-1,oldSt=0,oldPl=0,landed=0,waterAt=-500;
 const leaks=[[1.01,22.35],[.24,13.8],[16.71,10.12],[33.82,12.44],[12,.54],[33.3,23.86],[10.49,16.48],[22.26,33.4],[32.12,3.1],[-8.31,33.6]];
 function hit(p,x,z,v,t,quiet=false){
    const wet=damp(x,z);
    if(wet<.483||hypot(p.x-x,p.z-z)>11.2)return;
    let power=v*min(1,.39+(wet-.483)*8.6);
    rings[next].set(x,z,t,power);next=(next+1)%rings.length;
    if(!quiet&&power>.41){
       const pan=sin(p.yaw+(p.back||0)-Math.atan2(p.x-x,p.z-z));
       window.ShipSound?.pursue?.('splash',{range:hypot(p.x-x,p.z-z),pan:pan*.69,speed:power,exposed:true})
    }
 }
 function step(p,b,t,dt,size){
    res.value=size;clock.value=t;
    const stride=(b.stride||0),mark=stride<.5?0:1,foot=floor((p.step||0)/PI);
    if(last<0||t<last||t-last>.31){
       for(let r of rings)r.set(0,0,-99,0);
       oldPl=foot;oldSt=mark;landed=0;waterAt=t+.372;
    }
    if(p.speed>.8&&foot!==oldPl&&!p.hidden){
      const q=foot%2?.145:-.145;
      hit(p,p.x+cos(p.yaw)*q,p.z-sin(p.yaw)*q,p.crouch?.19:p.speed>3.77?.961:.498,t)
    }
    if(b.live&&!b.inDuct&&!b.elevation){
       if(landed<.44&&b.impact>.62){
         hit(p,b.x,b.z,1.49,t);
         hit(p,b.x+.28,b.z-.13,1.21,t+.008,true)
       }else if(b.speed>.42&&mark!==oldSt){
         let side=mark?.22:-.22,fwd=.24+min(1,b.speed/5)*.37;
         hit(p,b.x+side*cos(b.yaw)-fwd*sin(b.yaw),b.z-side*sin(b.yaw)-fwd*cos(b.yaw),.71+.68*min(1,b.speed/5),t);
       }
    }
    if(t>=waterAt){
       const k=leaks.find(([x,z])=>hypot(p.x-x,p.z-z)<6.8);
       if(k)hit(p,k[0]+rand()*.24,k[1]+rand()*.23,.217,t,true);
       waterAt=t+.47+rand()*.83;
    }
    oldPl=foot;oldSt=mark;landed=b.impact||0;last=t;
    water.visible=rings.some(r=>t-r.z<.71&&r.w>.41);
 }
 return {step,waves};
}


// --- shipyard.js ---
// The shipyard sections share material passes with the rest of the deck.
function createShipyard(A){
 const {T,scene,img,S,D,H,V,mesh,box,pane,board,cable,pipe,within,trans,local,light,obstacle,objects,cells,chunk,valid,bright,glint,M,wall,floor,rack,trim,exterior,plane,cube,mist,hooks}=A;
 const {sin,cos,PI,min,max,hypot,abs}=Math,L=PI/2,TAU=PI*2;
 let seed=18691;const r=()=>((seed=Math.imul(1664525,seed)+1013904223>>>0)/4294967296);
 const pitch=0x131618,iron=0x464c51,grey=0x6e7475,titan=0xafb3b0,glaze=0xc6c0ad,paint=0x918d7f,ochre=0xc78726,danger=0xb54321,
       rubber=0x222321,brass=0x967152,copper=0xc2774c,signal=0xffae4b,white=0xb8faff,cyan=0x74cbe0;
 function band(x,y,z,w,h,id=0,a=0,b=0,f=0,col=0xffffff,repeat=0){
   const turn=h>w;
   const u=repeat||max(1,Math.round((turn?h/w:w/h)/4));
   mesh(plane,trim,trans(x,y,z,a,b,f).scale(V(w,h,1)),col,u,.242,0,.754-.25*id,turn)
 }
 function rail(a,b,thick,col=iron,depth=thick,kind=-1){
   const p=V(...a),q=V(...b),rot=new T.Quaternion().setFromUnitVectors(V(1,0,0),q.clone().sub(p).normalize());
   let w=p.distanceTo(q);p.lerp(q,.5);
   const m=new T.Matrix4().compose(p,rot,V(w,thick,depth));
   mesh(cube,M,m,col);
   if(kind>=0)for(const s of [-1,1]){
     mesh(plane,trim,new T.Matrix4().compose(p,rot,V(w,thick,1)).multiply(trans(0,0,s*(depth/2+.002),0,s>0?0:PI)),0xffffff,max(1,Math.round(w/thick*.24)),.244,0,.753-.25*kind)
   }
 }
 const cylinders=new Map(),rings=new Map();
 function disc(x,y,z,diameter,depth,col,segments=24,a=L,b=0,mat=M){
    if(!cylinders.has(segments))cylinders.set(segments,new T.CylinderGeometry(.5,.5,1,segments));
    mesh(cylinders.get(segments),mat,trans(x,y,z,a,b).scale(V(diameter,depth,diameter)),col)
 }
 function ring(x,y,z,radius,width,col,a=0,b=0,m=M,n=40){
    const p=width/radius,k=n+'_'+p.toFixed(3);
    if(!rings.has(k))rings.set(k,new T.TorusGeometry(1,p,7,n));
    mesh(rings.get(k),m,trans(x,y,z,a,b,0).scale(V(radius,radius,radius)),col)
 }
 function lamp(x,y,z,w,col,rx=0,ry=0){
   box(x,y,z,w+.135,.182,.101,pitch,rx,ry);
   const dx=.067*sin(ry)*cos(rx),dy=-.067*sin(rx),dz=.067*cos(ry)*cos(rx);
   box(x+dx,y+dy,z+dz,w,.078,.051,col,rx,ry,0,bright);
   for(let k=-2;k<3;k++)box(x+dx*1.4+k*w*.24*cos(ry),y+dy*1.4,z+dz*1.4-k*w*.24*sin(ry),.019,.137,.026,iron,rx,ry);
 }
 function shield(x,y,z,w,h,side=1,id=0){
   box(x,y,z,w,h,.14,iron);
   band(x,y,z+side*.072,w,h,id,0,side>0?0:PI)
 }
 function post(u,z,h=1.03){
    box(u,h*.5,z,.068,h,.072,grey);
    box(u,.13,z,.117,.26,.123,ochre);
    for(let y of [.13,h-.1])disc(u,y,z+.044,.043,.024,titan,6)
 }
 // A pair of real guardrails with a working-height top tube, toe boards,
 // brake couplers, and the two thin cable strands of the central safety net.
 function fence(len,z,painted=true){
    let n=Math.round(len/1.54);
    for(let k=0;k<=n;k++)post(len*(k/n-.5),z);
    box(0,.092,z,len,.163,.076,iron);
    for(const s of [1,-1])band(0,.091,z+s*.041,len,.103,2,0,s<0?PI:0,0,0xbdbbb4);
    for(let y of [1.04,.56,.373,.737]){
       let rad=y>1?.043:y===.56?.028:.0152;
       pipe([-len/2,y,z],[len/2,y,z],rad,y>1&&painted?ochre:y===.56?grey:titan);
       for(let k=1;k<n;k++){
          let u=len*(k/n-.5);
          if(y>.8||y===.56)pipe([u-.076,y,z],[u+.076,y,z],rad*1.29,iron)
       }
    }
 }
 function eave(j){
    box(2.04,3.97,0,1.56,.48,S,iron);band(1.251,3.99,0,S,.45,0,0,-L);
    for(let n=0;n<5;n++){
       let x=.6+n*.355;
       pipe([x,3.75, -D],[x,3.75,D],n===1?.207:.126,[iron,danger,grey,brass,grey][n]);
       for(let z of [-1.47,1.31])pipe([x,3.75,z],[x,3.75,z+.13],n===1?.23:.147,n===1?titan:iron)
    }
    for(let z of [-1.5,1.32]){
       box(1.56,3.493,z,2.35,.14,.127,iron);
       rail([.48,3.44,z],[1.48,4.39,z],.11,grey,.096);
       for(let x of [.46,2.16])box(x,3.83,z,.074,.68,.095,titan)
    }
    box(1.78,3.46,0,.57,.11,2.47,iron);
    lamp(1.78,3.37,0,2.03,j===4?signal:white,L,L);
    if(j!==6)light(1.75,3.09,j*S,0xa3dffc,8,4.9,0,'tube');
    for(let s of [1,-1]){
      box(-2.56+s*.067,.013,0,.054,.014,S,ochre);
      box(1.29+s*.065,.013,0,.013,.014,S,titan)
    }
    band(1.44,.014,0,.226,S,0,-L);
    if(j===2||j===6){
       for(let q=0;q<4;q++)cable([[.98+q*.132,3.43,-2.74],[.83+q*.103,3.21,-2.14],[.907,3.12+q*.111,-.61],[1.23,3.26+q*.072,.28],[1.57,3.6,1.53]],.015+.004*q,q===2?brass:pitch)
    }
 }
 function lattice(x,y,z,w,h,depth=.35,col=grey){
    let k=Math.round(w/h*.69);
    for(let s of [-1,1]){
       box(x,y+s*h*.5,z,w,.132,depth,col);
       band(x,y+s*h*.5,z+depth*.5+.002,w,.123,0);
    }
    for(let n=0;n<k;n++){
       const bx=x+w*(n/k-.5),o=w*.5/k;
       for(let f of [-1,1]){
         rail([bx+o,y+h*.48,z],[bx+o*(1+f),y-h*.48,z],.122,col,depth*.68);
       }
       box(bx,y,z,.1,h,.12,iron)
    }
 }
 function gasket(x,y,z,h){
    box(x,y,z,.47,h,.51,iron);
    for(let u of [-1,1]){
       box(x+.274*u,y,z,.114,h,.703,grey);
       band(x+.279*u,y,z+.356,.105,h,0);
       box(x+.174*u,y,z+.318,.047,h,.062,ochre)
    }
    for(let i=0;i<5;i++)shield(x,y+(i/4-.5)*h*.95,z+.311,.431,.33,1,i===2?2:0)
 }
 function panes(j){
   // Oriented into the room from the outboard wall.
   pane(0,4.91,-.37,S+.051,11.021,0xffffff,exterior);
   for(let y of [-.09,10.05]){
      box(0,y,0,5.6,1.94,.41,grey);
      for(let h of [-.51,.31])band(0,y+h,.206,S,.31,0);
   }
   for(let y of [.833,9.23]){
     box(0,y,.231,5.6,.261,.64,iron);
     band(0,y,.556,S,.193,1);
     pipe([-D,y-.182,.49],[D,y-.182,.49],.052,brass)
   }
   gasket(-D,5.12,.14,10.42);
   for(let x of [-2.342,0,2.342]){
      box(x,5,.061,x===0?.135:.18,8.23,.432,iron);
      box(x,5,.309,.061,8.22,.102,titan);
      for(let y of [2.453,6.85])box(x,y,.355,.247,.253,.094,grey);
   }
   for(let y of [1.33,2.46,2.64,6.85,8.73]){
      box(0,y,0,S,.064,.233,grey);
      if(y===2.64||y===6.85)box(0,y+.093,.154,S,.024,.027,titan)
   }
   for(let s of [-1,1]){
      for(let y of [1.04,9.07]){
         const sy=y>2?-1:1;
         rail([s*2.48,y+sy*1.32,.03],[s*1.27,y-.183*sy,.03],.66,iron,.53);
         rail([s*2.38,y+sy*1.43,.38],[s*.923,y-.053*sy,.38],.15,titan,.2,0);
      }
      for(let k=0;k<3;k++){
        let x=s*(1.13+.282*k);
        box(x,.44,.42,.174,.53,.423,k===1?brass:iron)
      }
   }
   // The exterior lattice only cuts across two bays.
   if(j===3||j===6){
     for(let h=0;h<6;h++)box(0,7.31+.3*h,-.09,S,.097,.306,paint,-.56)
   }
   for(let h of [1.243,.663])pipe([-D,h,.916],[D,h,.916],.055,h===1.243?ochre:grey);
   for(let x of [-2.2,.41,2.28])pipe([x,0,.918],[x,1.243,.918],.054,iron)
 }

 function fan(){
    // The aft duct is entirely behind the collision plane.
    const x=-8.4,y=4.87,z=8.391,r=3.75;
    within(x,y,z,0,()=>{
      disc(0,0,-.405,r*2,.144,pitch,72);
      for(const [a,t,b,c] of [[1.13,.122,.058,iron],[1.062,.13,.144,grey],[1.028,.034,.257,ochre],[.986,.182,.212,pitch],[.938,.075,.17,paint],[.89,.075,.12,iron]]){
         ring(0,0,b,r*a,t,c,0,0,M,80)
      }
      for(let k=0;k<32;k++){
        const a=k*TAU/32,x=sin(a),y=cos(a);
        box(x*4.209,y*4.209,.13,.5,.493,.274,k%8===0?ochre:iron,0,0,-a);
        disc(x*4.216,y*4.216,.29,.22,.105,titan,6);
        disc(x*4.21,y*4.21,.355,.094,.072,iron,8);
        if(k%4===0)rail([x*3.55,y*3.55,.164],[x*.892,y*.892,.164],.113,grey,.203)
      }
      for(let k=-11;k<12;k++){
          let x=k*.276,h=Math.sqrt(11-x*x);
          pipe([x,-h,.28],[x,h,.28],.018,grey);
          pipe([-h,x,.336],[h,x,.336],.015,grey)
      }
      ring(0,0,.278,.946,.076,ochre);
      disc(0,0,.16,1.97,.35,iron,36);
      disc(0,0,.363,1.71,.218,grey,36);
      disc(0,0,.494,1.36,.103,iron,36);
      ring(0,0,.49,.733,.027,titan);
      disc(0,0,.562,.826,.102,paint,6);
      disc(0,0,.64,.337,.125,iron,6);
      for(let k=0;k<14;k++){
        const a=k*TAU/14;
        disc(.595*sin(a),.595*cos(a),.542,.094,.109,brass,6)
      }
      for(let s of [-1,1]){
         shield(4.912*s,0,.252,1.18,6.874,1,3);
         for(let h of [-2.85,2.85])lamp(4.92*s,h,.421,.84,signal)
      }
      board('T–09     /     排 气','PURGE TURBINE    ///    KEEP CLEAR',0,-3.968,.695,4.1,.66,0,'#ffb85d')
    });
    const rotor=new T.Group();
    rotor.position.set(x,y,z-.176);scene.add(rotor);
    let blades=new T.BufferGeometry(),pos=[],norm=[],uv=[],ix=[];
    const v=V();
    for(let j=0;j<17;j++){
       const g=new T.BoxGeometry(1,1,1,1,8,1),p=g.attributes.position;
       const off=pos.length/3;
       for(let i=0;i<p.count;i++){
          const t=p.getY(i)+.5,rad=.62+t*2.932,phi=j*TAU/17+.408*t*t;
          const x=(.43+.89*t)*p.getX(i),z=.074*p.getZ(i)+p.getX(i)*.218;
          pos.push(rad*sin(phi)+x*cos(phi),rad*cos(phi)-x*sin(phi),z);
          uv.push(p.getX(i)+.5,t*2)
       }
       for(let i of g.index.array)ix.push(i+off)
    }
    blades.setAttribute('position',new T.Float32BufferAttribute(pos,3));blades.setAttribute('uv',new T.Float32BufferAttribute(uv,2));blades.setIndex(ix);blades.computeVertexNormals();
    const fanM=new T.MeshStandardMaterial({color:0x807c71,map:img.alloy,roughness:.46,metalness:.59,side:T.DoubleSide});
    const fins=new T.Mesh(blades,fanM);fins.receiveShadow=true;rotor.add(fins);
    let spin=.08;
    hooks.push(({t,dt,phase,show})=>{
       rotor.visible=show;
       spin+=dt*(phase===2?.96:phase===1?.61:.108);
       rotor.rotation.z=spin
    });
    light(-8.45,5.8,10.31,0xff8748,38,8,0,'vent')
 }
 function crane(){
    // Crane runway crossing both bridges, trolley, winch and hanging block.
    const x=-10.985,z=20.2;
    for(let dx of [-5.3,5.3]){
       box(-8.4+dx,8.71,22.4,.427,.594,28,iron);
       box(-8.4+dx,8.508,22.4,.667,.21,28,grey);
       within(-8.4+dx,8.49,22.4,L,()=>band(0,0,.34,28,.201,1))
    }
    within(x,0,z,0,()=>{
       for(let s of [-1,1]){
         lattice(2.58,7.76,.86*s,12.86,1.14,.326,ochre);
         for(let u of [-2.715,7.9]){
            box(u,8.186,.86*s,1.434,.564,.496,iron);
            disc(u,8.296,.86*s,.633,.559,grey,16);
            disc(u,8.296,1.167*s,.396,.12,brass,12)
         }
       }
       box(0,7.473,.02,2.798,1.341,1.69,iron);
       shield(0,7.379,.922,2.766,.531,1,2);
       shield(0,8.077,.947,2.79,.516,1,0);
       board('7.5    T','SWL   07  -  50',0,7.793,1.034,1.408,.563,0,'#ffd086');
       for(let s of [-1,1]){
          box(1.083*s,7.396,0,.219,1.785,2.34,ochre);
          box(1.08*s,6.564,0,.375,.214,2.02,pitch);
          disc(s*1.079,6.807,1.19,.221,.303,signal,12,L,0,bright);
          for(let h of [-.3,.3])pipe([s*.612,6.984,h],[s*.218,3.647,h*.5],.033,rubber)
       }
       for(let k=0;k<4;k++)cable([[1.266,7.3,.37],[2.23,5.88+k*.183,.54],[3.87,6.21+k*.16,.832],[5.179,7.25,.488]],.04,k===3?brass:rubber);
       box(0,3.47,0,.884,.641,.597,ochre);
       disc(0,3.57,0,.582,.726,iron,14);
       disc(0,3.57,0,.332,.769,titan,8);
       shield(0,3.209,.309,.868,.157,1,2);
       disc(0,3.03,0,.295,.386,iron,14,0);
       cable([[0,3.05,0],[-.03,2.836,0],[-.243,2.715,0],[-.255,2.459,0],[.014,2.271,0],[.285,2.373,0],[.316,2.633,0]],.094,brass);
       for(let s of [-1,1])cable([[.101*s,2.295,.027],[.44*s,1.686,.169],[1.15*s,.225,.71],[1.75*s,-.664,.8]],.042,pitch);
    });
 }
 function magnet(){
   within(-8.4,-6.38,22.4,0,()=>{
     pane(0,-.021,0,11.25,16.85,0x777772,floor,-L,0,4,6);
     for(let [d,y,h,col] of [[7.08,.46,1.33,iron],[6.26,1.43,1.12,grey],[5.86,3.162,2.74,iron],[6.74,4.41,.388,grey],[6.39,4.84,.51,pitch],[5.17,5.08,.397,grey],[4.58,5.34,.24,iron],[3.31,5.39,.42,pitch],[2.81,5.59,.114,brass],[2.49,5.66,.13,iron]]){
        disc(0,y,0,d,h,col,52,0)
     }
     for(let d of [1.4,1.78,2.06,2.432,2.906,3.41]){
        ring(0,5.704-.21*(d-1.15)**2,0,d,.066,d===1.78||d===2.432?white:brass,L,0,d===1.78||d===2.432?bright:M,60)
     }
     for(let i=0;i<32;i++){
        const a=i*TAU/32;
        within(sin(a)*3.17,0,cos(a)*3.17,a,()=>{
           disc(0,3.14,.039,.248,2.81,i%4===0?brass:grey,10,0);
           for(let y of [1.777,2.099,3.967,4.307])disc(0,y,.043,.39,.143,iron,10,0);
           disc(0,4.648,0,.183,.261,titan,6,0);
           box(0,4.83,-.19,.424,.066,.444,i%2?ochre:grey,.104);
           if(i%4===1)cable([[0,1.444,.27],[.02,1.016,.762],[.368,.65,1.583],[1.378,.46,1.92]],.128,iron);
           if(i%2===0)box(0,3.19,.224,.049,1.72,.083,cyan,0,0,0,bright)
        })
     }
     for(let k=0;k<10;k++){
       const x=(r()-.5)*2.5,z=(r()-.5)*1.3;
       disc(x,5.79,z,.181,.22,iron,8,0)
     }
   });
   light(-8.4,-.19,22.4,0x40bdff,43,9,.19,'core');
 }

 function inner(len){
    fence(len,0);
    for(let y of [-.31,-1.233,-4.728]){
       box(0,y,0,len,.446,.266,iron);
       band(0,y,.138,len,.319,0);
    }
    for(let y of [-1.91,-2.54,-3.09,-3.635]){
       let rad=y===-1.91?.331:.236;
       pipe([-len/2,y,.227],[len/2,y,.227],rad,y===-3.09?brass:grey);
       for(let x=-len*.5+.62;x<len*.5-.1;x+=2.32){
          pipe([x-.078,y,.227],[x+.078,y,.227],rad*1.25,iron);
          if(y===-1.91)pipe([x,-.46,.53],[x,-4.671,.53],.066,grey)
       }
    }
    for(let i=0;i<len/2.8;i++){
       const x=-len*.5+1.39+2.8*i;
       pane(x,-3.19,-.076,2.811,6.428,0x8e918f,wall,0,0,1,2);
       shield(x,-.748,.05,2.81,.543,1,i%2===0?3:1);
       lamp(x,-1.19,.18,1.12,i%2===0?cyan:signal);
       box(x+.61,-.33,.125,.21,.677,.184,grey)
    }
 }
 function tallwall(s){
    for(let i=-3;i<=0;i++){
       const x=i*5.6;
       within(x,0,s>0?8.4:36.4,s>0?0:PI,()=>{
          if(i===0){
             pane(0,7.25,0,S+.03,6.45,0x97978d,wall,0,0,2,2);
             band(0,4.425,.054,S,.453,0);
          }else{
             if(s<0||i===-3){
               pane(0,5.11,0,S+.02,10.46,0xaaa896,wall,0,0,2,3);
               pane(0,2.29,.053,4.41,3.86,i===-3?0x9c9e9c:0x878885,rack);
               for(let f of [-1,1])gasket(2.527*f,5.21,.051,10.79);
               for(let y of [4.186,4.517,4.87])pipe([-D,y,.38],[D,y,.38],.151,y>4.7?iron:brass);
               shield(0,5.71,.18,S-.43,.624,1,3);
               if(i!==-3){
                 for(let k of [-1,1])pipe([1.66*k,.02,.47],[1.66*k,4.13,.47],.09,iron);
                 lamp(0,3.9,.39,1.206,i===-2?white:signal)
               }
             }
             for(let t of [0,1])shield(0,.184+t*.169,.225,S,.162,1,t?0:2);
          }
          if(s<0||i===-3){
            box(0,6.124,.693,S,.231,1.427,grey);
            within(0,6.22,1.264,0,()=>fence(S,0,false));
            if(i<0)rail([0,4.99,.28],[0,6.148,1.279],.091,iron)
          }
       })
    }
 }
 function frame(){
    // Service deck canopy, access gantries and wall of auxiliaries.
    for(let j=2;j<=6;j++){
       const z=j*S;
       within(2.8,0,z,-L,()=>{
          pane(0,7.315,.012,S+.009,6.464,0x888e8f,wall,0,0,2,2);
          gasket(D,7.207,.09,6.3);
          for(let k=0;k<4;k++)pipe([-D,4.56+k*.26,.44],[D,4.56+k*.26,.44],.121,k===2?copper:grey);
          pane(0,7.12,.067,4.443,3.12,0xaaa79f,rack);
          box(0,5.88,.669,S,.216,1.41,iron);
          band(0,5.88,1.382,S,.159,1);
          within(0,6,1.19,0,()=>fence(S,0));
          if(j===5||j===2){
             board(j===5?'09':'B','SHIPYARD   /   RING',0,7.91,.266,3.423,2.328,0,'#f2b063')
          }
       });
       for(let x of [-16.8,-11.2,-5.6,0]){
          pane(x,10.393,z,5.61,5.613,0x8f8a7f,wall,L,0,2,2);
          for(let d of [-1.68,1.68])box(x+d,10.12,z,.227,.317,S,iron)
       }
       lattice(-8.4,9.674,z-D,22.41,1.208,.413,grey);
       for(let u of [-18.61,-16.41,-10.2,-4.3,1.88]){
          rail([u,8.97,z-D],[u+.262,10.21,z+D],.142,iron,.204);
          if(u===-10.2||u===-4.3){
             pipe([u,9.2,z-1.38],[u,8.18,z-1.38],.028,grey);
             disc(u,8.01,z-1.38,.69,.266,iron,13,0);
             disc(u,7.87,z-1.38,.467,.061,white,13,0,0,glint)
          }
       }
       if(j<6)for(let k=0;k<3;k++){
          const y=8.206+.234*k;
          cable([[-.21,y+.512,z-D],[-3.54,y-.352,z-1.8],[-7.65,y-.761,z-.61],[-14.23,y+.603,z-.38],[-18.37,y+.13,z+.273]],.041+(k===0?.047:0),k===2?brass:pitch)
       }
    }
    // Draped feeder hose and slack power looms, hanging well above the bridge.
    for(let k=0;k<5;k++){
      cable([[.61,8.17,34+k*.052],[-3.33,5.245+k*.29,32.72],[-7.661,4.76+k*.277,31.04],[-11.236,6.992+k*.162,30.45],[-14.126,8.82,30.004]],k===1?.096:.032+k*.007,k===2?copper:rubber)
    }
    for(let k=0;k<3;k++)cable([[-19.19,6.23,17.05],[-16.57,5.69+k*.26,15.79],[-14.51,6.198+k*.18,13.291],[-12.837,8.829,10.963]],.056,k?iron:brass)
 }
 function deck(i,j){
    pane(0,.0,0,S+.002,S+.002,0xabb0b2,floor,-L,0,2,2);
    for(let s of [-1,1]){
        box(0,-.175,s*2.64,S,.34,.284,grey);
        band(0,.009,s*2.663,S,.218,0,-L);
        if(i===-3)band(1.488*s,.009,0,.12,S,1,-L);
        if(j===2||j===6)band(0,.01,2.427*s,S,.086,2,-L);
    }
    if(i===-3){
      within(-D,0,0,L,()=>panes(j));
      light(-18.06,3.4,j*S-.54,0xffcf8d,21,8,0,'sun')
    }
 }
 function build(){
    for(let j=2;j<=6;j++)for(let i=-3;i<0;i++){
       if(!valid(i,j))continue;
       chunk(i*S,j*S,()=>within(S*i,0,S*j,0,()=>deck(i,j)),{yard:true,name:'BRIDGE '+i+' '+j})
    }
    for(let j=3;j<6;j++){
       for(let s of [-1,1]){
          const x=-8.4+s*5.6;
          chunk(x,S*j,()=>within(x,0,S*j,-s*L,()=>inner(5.6)),{yard:true,detail:true})
       }
    }
    for(let s of [-1,1]){
       const z=22.4+s*8.4;
       chunk(-8.4,z,()=>within(-8.4,0,z,s>0?PI:0,()=>inner(11.2)),{yard:true,detail:true})
    }
    obstacle(-8.4,22.4,11.384,16.95);
    obstacle(-19.174,22.4,1.16,28.33);
    obstacle(-11.23,8.47,16.81,.742);obstacle(-11.23,36.27,16.81,.62);
    const section=(x,z,name,fn)=>chunk(x,z,fn,{yard:true,name,detail:true});
    section(-8.4,22.4,'GANTRY',frame);
    section(-8.4,8.4,'FAN',fan);
    section(-8.4,22.4,'MAGNET',magnet);
    section(-8.4,21.39,'LIFT',crane);
    section(-8.4,8.4,'FORWARD',()=>tallwall(1));
    section(-8.4,36.4,'AFT',()=>tallwall(-1));
    section(-8.4,8.23,'PLENUM',()=>{
      box(-8.4,5.225,7.76,11.24,10.49,.22,iron);
      for(let s of [-1,1]){
         pane(-8.4+s*4.532,4.897,7.94,2.16,9.844,0x9d9991,rack,0,0,1,3);
         box(-8.4+s*5.617,5.07,8.15,.237,10.54,1.68,grey)
      }
      box(-8.4,10.06,8.162,11.37,.973,1.863,grey);
      box(-8.4,.188,8.182,11.31,.43,1.03,grey)
    });
    // Unmarked machinery behind the railing, caught in the sunbeam.
    light(-5.1,2.21,34.873,0xffba70,12.9,7,0,'sun');
    light(-12.2,1.92,11.82,0x7baafc,10,6);
    light(-15.6,1.97,32.71,0xf89249,8,6);
    mist.push({x:-8.8,z:12.716},{x:-15.63,z:24.21},{x:-3.92,z:33.468})
 }
 return {build,eave,band,rail,disc,ring,shield,lamp,post,fence,lattice,gasket};
}


// --- detail.js ---
function installDetail(A){
 const {T,scene,img,S,D,H,V,mesh,box,pane,board,cable,pipe,within,trans,local,light,obstacle,objects,cells,chunk,valid,bright,glint,M,wall,floor,rack,trim,exterior,plane,cube,mist,hooks,yard}=A;
 const {sin,cos,PI,min,max,hypot,abs,sqrt}=Math,L=PI/2,TAU=PI*2;
 let seed=810222;const f=()=>((seed=Math.imul(1664525,seed)+1013904223>>>0)/4294967296);
 const ink=0x181e20,iron=0x444b4d,grey=0x687173,steel=0xb5bfb8,ivory=0xcfc5a5,white=0xcffff7,black=0x10161a,plastic=0x272728,
       worn=0x918779,ochre=0xbd7a26,danger=0xaf341c,blue=0x477381,teal=0x4c938a,fern=0x374f42,bronze=0x946540,amber=0xf98a3d;
 const {band,rail,disc,ring,shield,lamp}=yard;
 const sphere=new T.SphereGeometry(1,10,8),sheet=new T.PlaneGeometry(1,1);
 function bulb(x,y,z,w,h,d,color=grey,a=0,b=0,r=0,m=M){
   mesh(sphere,m,trans(x,y,z,a,b,r).scale(V(w,h,d)),color)
 }
 function side(x,z,rot,fn){chunk(x,z,()=>within(x,0,z,rot,fn),{detail:true})}
 function flange(x,y,z,r,material){
   disc(x,y,z,r*2.7,.122,material||grey,12);
   ring(x,y,z+.061,r,.022,iron);
   for(let k=0;k<6;k++)disc(x+r*1.163*sin(TAU*k/6),y+r*1.163*cos(TAU*k/6),z+.078,r*.22,.045,steel,6);
 }
 function wheel(x,y,z,r,color=danger){
   disc(x,y,z-.013,r*.415,r*.842,iron,9);
   for(let i=0;i<3;i++)box(x,y,z+.034,.116*r,1.93*r,.117*r,color,0,0,i*PI/3);
   ring(x,y,z+.041,r,.107*r,color,0,0,M,23);
   disc(x,y,z+r*.464,.349*r,.121*r,steel,6)
 }
 // One painted wayfinding atlas. Worn edges, tiny ruled logs, tags, printed
 // filing forms and incident diagrams use the same canvas in every room.
 const cvs=document.createElement('canvas');cvs.width=2048;cvs.height=2048;
 const ctx=cvs.getContext('2d');
 const map=new T.CanvasTexture(cvs);map.colorSpace=T.SRGBColorSpace;map.anisotropy=4;
 const labels=new T.MeshStandardMaterial({map,alphaTest:.408,roughness:.66,side:T.DoubleSide,vertexColors:true,polygonOffset:true,polygonOffsetFactor:-2});
 const glowText=new T.MeshBasicMaterial({map,alphaTest:.53,vertexColors:true});
 function fill(x,y,w,h,c){ctx.fillStyle=c;ctx.fillRect(x,y,w,h)}
 function text(str,x,y,size,col,font='Consolas',maxw=460){
    ctx.font='bold '+size+'px '+font+', "Microsoft YaHei"';ctx.fillStyle=col;ctx.fillText(str,x,y,maxw)
 }
 function art(index,fn){
    ctx.save();ctx.translate((index%4)*512,Math.floor(index/4)*512);
    ctx.beginPath();ctx.rect(0,0,512,512);ctx.clip();fn();
    ctx.globalCompositeOperation='source-atop';
    for(let j=0;j<2334;j++){
       fill(f()*512,f()*512,f()*6,f()*2,f()>.5?'#2324264e':'#fffbe51f')
    }
    ctx.globalCompositeOperation='destination-out';
    for(let j=0;j<(index<6?1615:805);j++)fill(f()*512,f()*512,f()**3*13+.5,f()*5,'#000c');
    ctx.restore()
 }
 for(let i=0;i<6;i++)art(i,()=>{
   const col=['#ead9af','#94c5bb','#ddd5a2','#f1be73','#c4dcd8','#f6e7c8'][i];
   text(['01','02','03','09','04','08'][i],24,353,425,col,'Arial',460);
   fill(36,391,440,12,col);
   text(['ENGINEERING','MEDICAL','LIFEBOAT','SERVICE DECK','FREIGHT','BIOHAZARD'][i],36,468,69,col,'Arial',440)
 });
 for(let i=6;i<10;i++)art(i,()=>{
    const col=i===7?'#ffbc52':i===8?'#9ae3c8':'#d9dfd5';
    if(i!==6)fill(4,4,504,504,i===8?'#19443d':'#1b2228');
    if(i===6){
       fill(211,147,90,318,col);
       ctx.beginPath();ctx.moveTo(42,225);ctx.lineTo(256,15);ctx.lineTo(470,225);
       ctx.lineTo(470,314);ctx.lineTo(256,120);ctx.lineTo(42,314);ctx.closePath();ctx.fillStyle=col;ctx.fill()
    }else if(i===7){
       fill(0,15,512,124,col);text('WARNING',33,117,105,'#161e23','Arial');
       text('高  压  危  险',31,273,108,col);
       text('480 V   AC',31,378,93,col);
       text('AUTHORIZED CREW ONLY',32,469,47,'#d2cebd')
    }else if(i===8){
       fill(210,47,92,241,col);fill(135,125,241,92,col);
       text('急 救',89,419,116,col,'Arial',348)
    }else{
       text('撤   离',58,211,181,col);fill(43,277,411,13,col);
       text('E V A C',46,433,127,col)
    }
 });
 for(let i=10;i<=15;i++)art(i,()=>{
    let deep=i===12||i===15;
    let c=deep?'#89beb7':'#423e32';
    fill(0,0,512,512,deep?'#183745':i===11?'#a9b6ae':i===13?'#ddad56':'#d4cab0');
    text(['SHIFT    /    029','REPORT     S-47','PLENUM    A-09','CHECK    LOCK','FCM    /    MED','SPECIMEN    8'][i-10],28,53,45,c);
    fill(30,71,445,4,c);
    if(deep){
       for(let x=32;x<480;x+=23)fill(x,85,1,399,'#599d9f74');
       for(let y=85;y<495;y+=23)fill(32,y,441,1,'#599d9f74');
       ctx.strokeStyle=c;ctx.lineWidth=3;
       if(i===12){
         for(let j=0;j<20;j++)ctx.strokeRect(57+55*Math.floor(f()*6),113+49*Math.floor(f()*6),Math.floor(1+f()*2)*55,49)
       }else{
         for(let j=0;j<13;j++){
            ctx.beginPath();ctx.ellipse(251,280,32+f()*70,88+f()*91,f()-.5,0,TAU);ctx.stroke();
            ctx.beginPath();ctx.moveTo(254,186+j*12);ctx.lineTo(114+f()*289,102+f()*380);ctx.stroke()
         }
       }
    }else{
       for(let k=0;k<15;k++){
          let y=89+k*23;
          fill(32,y,8,9,c);
          for(let j=0;j<5;j++)fill(52+j*75,y,f()*58+8,4+f()*3,c);
          fill(32,y+14,435,1,'#68604f8b')
       }
       for(let k=0;k<45;k++)fill(39+k*3.6,451,f()*3,32,c);
       if(i===13||i===11){
          ctx.save();ctx.translate(256,420);ctx.rotate(-.19);ctx.lineWidth=6;ctx.strokeStyle='#8c321e';
          ctx.strokeRect(-33,-63,201,92);text('封 存',-15,5,63,'#8c321e');ctx.restore()
       }
    }
 });
 const tag=(i,x,y,z,w,h,a=0,b=0,r=0,c=0xffffff,g=false)=>mesh(sheet,g?glowText:labels,trans(x,y,z,a,b,r).scale(V(w,h,1)),c,.243,.243,.0035+i%4*.25,.7535-Math.floor(i/4)*.25);
 function switchBox(x,y,z,s){
    box(x,y,z,1.26*s,1.42*s,.157,iron);
    pane(x,y,z+.08,1.218*s,1.378*s,0xdedcd6,rack);
    for(let q of [-1,1]){
       box(x+.632*s*q,y,z+.093,.027,1.455*s,.082,grey);
       box(x,y+.717*s*q,z+.098,1.288*s,.03,.103,steel)
    }
    // Extruded terminal bodies and the nearer sections of their wiring.
    for(let q of [-1,0,1]){
       let px=x+s*(q*.402+.013);
       box(px,y+.523*s,z+.108,.344*s,.232*s,.056,iron);
       for(let k=0;k<4;k++)box(px+(k-1.5)*.073*s,y+.532*s,z+.144,.049*s,.124*s,.028,k===2&&q===1?danger:grey,-.113);
       for(let k=0;k<2;k++){
         let u=(k-.5)*.143*s+px;
         cable([[u,y+.436*s,z+.1],[u,y+.277*s,z+.151],[x+(q*.31+.062*k)*s,y+.183*s,z+.193],[u-.22*s,y-.041*s,z+.128]],.012*s,k?q===1?danger:ink:plastic)
       }
    }
    for(let k=0;k<3;k++)box(x+(.43-k*.072)*s,y-.58*s,z+.109,.039*s,.022*s,.048,k===0?amber:k===1?0xc3ffcd:0xff4517,0,0,0,glint);
 }

 function tasks(){
    for(const o of objects.filter(q=>q.type.startsWith('log')||q.type==='cache')){
       side(o.x,o.z,o.rot,()=>{
          const code=['log0','logA','logB','logC','cache'].indexOf(o.type);
          // Pinboard behind the actual recorder, with room-specific reports.
          const b=-.39;
          box(.125,1.962,b,2.113,1.302,.092,0x52402c);
          for(let sign of [-1,1]){
             box(1.049*sign+.125,1.962,b+.051,.048,1.34,.071,iron);
             box(.125,1.962+.656*sign,b+.052,2.046,.044,.063,iron)
          }
          for(let i=0;i<8;i++){
             const x=.135+(i%4-1.5)*.469+(f()-.5)*.105,y=2.257-.534*Math.floor(i/4)+(f()-.5)*.104;
             let paper=10+(i+code*4)%6;
             tag(paper,x,y,b+.063+i*.002,.382+f()*.084,.427+f()*.123,0,0,f()*.39-.195);
             disc(x,y+.203,b+.093,.025,.031,i%3?amber:teal,7)
          }
          box(.046,2.754,-.193,1.74,.103,.472,steel);
          lamp(.052,2.668,-.036,1.451,code===2?white:0xffce81,L);
          light(o.x+.395*sin(o.rot),2.434,o.z+.395*cos(o.rot),code===2?0x8eefe2:0xffad61,code===0?2.73:3.87,3.93,.121,'desk');
          // A loose headset, its tether and a knocked over reagent can.
          ring(-.671,.998,.131,.128,.017,plastic,L,0,M,18);
          for(let s of [-1,1]){
             disc(-.671+s*.125,.994,.193,.108,.045,iron,10,L,L);
             disc(-.671+s*.081,1.003,.193,.102,.053,black,10,L,L)
          }
          cable([[-.8,1.015,.2],[-.936,.965,.24],[-.881,.97,.453],[-.754,.662,.497],[-.667,.184,.571],[-.941,.03,.577]],.008,black);
          disc(.753,1.015,.333,.106,.247,ivory,12,L,L);
          disc(.883,1.014,.333,.094,.032,teal,10,L,L);
          tag(12,.051,.978,.088,.316,.24,-L,.238);
          let sx=code%2===0?.57:-.74;
          disc(sx,.495,.769,.338,.098,iron,14,0);
          disc(sx,.545,.769,.323,.057,0x46372b,14,0);
          disc(sx,.258,.769,.049,.469,steel,8,0);
          for(let i=0;i<4;i++){
              const angle=i*L+.18;
              pipe([sx,.157,.769],[sx+sin(angle)*.221,.036,.769+cos(angle)*.221],.02,iron)
          }
          if(code===4){
              box(.16,1.137,.018,.681,.347,.479,ochre);
              tag(7,.143,1.133,.263,.334,.272);
              band(.141,1.214,.264,.607,.072,2)
          }
       });
       let cx=o.x+.769*sin(o.rot)+cos(o.rot)*(['log0','logB','cache'].includes(o.type)?.57:-.74);
       let cz=o.z+.769*cos(o.rot)-sin(o.rot)*(['log0','logB','cache'].includes(o.type)?.57:-.74);
       obstacle(cx,cz,.34,.34)
    }
 }
 function pipework(i,j,k,t){
    const v=i*7+j*11+5*k,branch=v%5;
    // Low kick plate, overlapping flanges, cable tray.
    band(0,.416,.079,S,.211,(t==='lab')?1:0);
    for(let s of [-1,1])band(s*1.39,3.159,.044,2.68,.213,3);
    for(let x of [-1.43,1.416]){
       box(x,1.848,.057,.072,2.565,.118,iron);
       band(x,1.873,.121,.064,2.438,1);
       for(let y of [.79,1.07,2.63,3.014])box(x,y,.119,.12,.071,.079,steel)
    }
    const elbow=branch===1||branch===4;
    const pos=elbow?-1.907:1.941;
    for(let y of [1.163,2.919]){
       box(pos,y,.169,.566,.086,.239,iron);
       for(let n=0;n<2;n++)disc(pos+(n-.5)*.419,y,.317,.059,.032,steel,6)
    }
    for(let n=0;n<3;n++){
       let x=pos+(n-1)*.139;
       pipe([x,.35,.172],[x,3.42,.172],n===1?.067:.047,n===1?branch===1?bronze:iron:grey);
       for(let y of [.72,1.294,2.463,2.832]){
          if(n===0&&y===1.294)continue;
          pipe([x,y,.172],[x,y+.089,.172],n===1?.084:.059,n===1?steel:iron)
       }
    }
    
    if(t==='lab'||t==='power'||i===0||i===6&&j===5)return;
    if(branch===1||branch===4){
       switchBox(.69,1.862,.128,.927);
       if(branch===1)tag(7,-.764,1.873,.142,.61,.616,0,0,.043)
    }else if(branch===3){
       // Isolation valve manifold.
       for(let q of [-1,1]){
           let x=-.36+q*.871;
           pipe([x,.362,.168],[x,3.482,.168],.116,q===1?bronze:grey);
           flange(x,1.36,.242,.158);
           if(q>0)wheel(x,1.36,.395,.24);
           else disc(x,1.36,.323,.199,.142,worn,12);
           for(let y of [.645,1.934,2.618,3.127])pipe([x,y,.168],[x,y+.099,.168],.156,iron)
       }
    }else{
       tag(t==='escape'?2:t==='hold'?4:3,-.481,2.171,.148,.994,1.082)
    }
 }
 function ribs(strong,edge){
    // Recessed threshold, mitred side shoulders and maintenance flanges
    // are repeated on both faces so looking behind remains legible.
    for(const side of [-1,1]){
       let x=side*edge;
       for(const front of [-1,1]){
          const a=front===1?0:PI;
          for(let y of [1.233,2.614]){
             box(x,y,.277*front,.267,.197,.123,grey);
             for(let sx of [-1,1])disc(x+.078*sx,y,front*.349,.056,.031,steel,6)
          }
          band(x,1.653,.281*front,.103,.561,0,0,a);
          if(strong){
             const u=x+side*.489;
             shield(u,1.635,.242*front,.29,2.921,front,0);
             box(x+.175*side,2.647,.284*front,.194,.676,.121,grey);
             band(x+.175*side,2.646,.346*front,.164,.619,2,0,a);
             box(x+.798*side,1.5,.233*front,.211,1.362,.124,grey);
             band(x+.791*side,1.55,.301*front,.183,.939,3,0,a);
             for(let h of [.315,.654,2.214,2.915])box(u,h,front*.294,.351,.116,.199,iron);
             for(let n=0;n<3;n++)box(x+.788*side,2.471+n*.097,front*.263,.166,.049,.108,n===2?0xffb969:n===1?danger:iron,0,0,0,n===2?glint:M)
          }
       }
    }
    if(strong){
       box(0,3.041,0,1.527,.128,.262,grey);
       for(let side of [-1,1])band(0,3.05,.136*side,1.398,.102,2,0,side===1?0:PI)
    }
 }

 function medical(){
    side(31.1,4.45,0,()=>{
       // Suspended surgical lamp on a two-piece swing link.
       disc(-1.51,3.65,.13,.546,.47,iron,22,0);
       disc(-1.51,3.19,.13,.14,.626,steel,14,0);
       rail([-1.51,3.06,.13],[-.58,3.08,-.22],.123,ivory,.163);
       disc(-.59,3.046,-.22,.186,.277,steel,14,0);
       rail([-.58,3.07,-.22],[.521,2.65,-.264],.128,steel,.115);
       rail([-.54,2.96,-.22],[.563,2.556,-.264],.073,ink,.085);
       disc(.6,2.557,-.22,.188,.469,ivory,14,0);
       disc(.6,2.31,-.217,1.023,.176,grey,32,.294);
       disc(.6,2.226,-.241,.954,.062,black,32,.294);
       ring(.6,2.244,-.239,.479,.044,steel,L+.294);
       for(let k=0;k<8;k++){
          const a=TAU*k/8;
          let x=.601+.312*sin(a),y=2.183-.093*cos(a),z=-.253+.296*cos(a);
          disc(x,y,z,.181,.104,steel,12,.294);
          disc(x,y-.057,z-.018,.139,.022,k===5?blue:white,12,.294,0,k===5?M:bright)
       }
       light(31.7,2.012,4.027,0xa5f9e6,6.8,3.7,.067,'desk');
       cable([[-1.51,3.18,.18],[-1.284,2.91,.17],[-.73,2.93,.01],[.29,2.614,-.108],[.656,2.45,-.18]],.018,plastic);
       // IV pole, clamps and translucent ampoules.
       for(let k of [-1,1]){
          const x=k===1?1.941:-2.088,z=k===1?1.322:-.293;
          pipe([x,.085,z],[x,2.09,z],.022,steel);
          for(let i=0;i<3;i++){
             let a=TAU*i/3;
             rail([x,.157,z],[x+.269*sin(a),.055,z+.269*cos(a)],.021,steel,.048)
          }
          pipe([x-.224,2.097,z],[x+.224,2.097,z],.015,steel);
          for(let s of [-1,1]){
             pipe([x+.172*s,1.953,z],[x+.172*s,2.136,z],.009,iron);
             bulb(x+.172*s,1.773,z,.08,.216,.042,s===1?0x829a82:0x967357);
             box(x+.172*s,1.567,z,.036,.064,.042,ivory);
             tag(10,x+.172*s,1.797,z+.044,.111,.143);
             cable([[x+.172*s,1.552,z],[x+.189*s,1.19,z],[x+.049*s,1.03,z-.183],[x-.51*k,.821,z-.349]],.009,s===1?teal:grey);
          }
          box(x,.962,z,.207,.357,.124,grey);
          box(x,.996,z+.068,.16,.112,.034,0x79cfc0,0,0,0,glint)
       }
    });
    // A creased split plastic isolation curtain. Individual hanging eyes and
    // an exposed steel rail keep a real gap below the ceiling.
    side(30.78,5.87,L,()=>{
       pipe([-2.37,2.934,.085],[2.56,2.934,.085],.04,iron);
       for(let x of [-2.28,.071,2.32])pipe([x,2.989,.085],[x,3.656,.085],.022,steel);
       for(let start of [-2.236,1.681]){
          let width=start>0?.782:1.178;
          for(let k=0;k<10;k++)ring(start+k*width/9,2.909,.086,.08,.012,steel,0,L,M,9);
          let folds=new T.PlaneGeometry(width,2.377,78,24),p=folds.attributes.position;
          for(let k=0;k<p.count;k++){
             let x=p.getX(k),y=p.getY(k),h=1.1885-y,xr=(x/width+.5);
             let t=xr*TAU*9+.325*sin(h*2.45+2.4*x);
             const u=sin(t)*.055+.021*cos(t*2)-.042*h*h+.043*sin(3*y+x*6);
             p.setXYZ(k,x+.064*h*(xr-.5)+.03*sin(3*y)*h,y-.015*cos(t)+.084*f()*(h>2.34?1:0),u)
          }
          folds.computeVertexNormals();
          mesh(folds,M,trans(start+width*.5,1.614,.056),0xa7b4a2,1,1.6);
       }
    });
    side(36.38,4.556,-L,()=>{
       switchBox(1.62,2.16,.154,.891);
       tag(8,-.277,2.31,.193,1.23,1.18);
       // A recessed medicine cabinet with missing bottles.
       box(-1.981,1.948,.182,.866,1.768,.256,iron);
       for(let i=0;i<5;i++){
          let h=1.105+i*.328;
          box(-1.981,h,.391,.882,.044,.361,grey);
          for(let j=0;j<5;j++)if(f()>.28){
             let x=-2.306+j*.157,hi=f()*.119+.069;
             disc(x,h+hi*.5+.042,.414,.103,hi,j%2?0x785239:teal,9,0);
             disc(x,h+hi+.051,.414,.079,.051,steel,8,0);
             box(x,h+hi*.5+.04,.466,.077,.052,.01,ivory)
          }
       }
       tag(15,-2.051,2.838,.387,.48,.512,0,0,.08);
    });
    side(33.73,-2.73,0,()=>{
       for(let i of [-1,1]){
          shield(i*1.446,1.52,.223,.253,2.227,1,1);
          pipe([i*1.144,.34,.261],[i*1.144,2.285,.261],.044,grey);
          tag(i<0?8:15,i*1.943,1.822,.127,.617,.863);
          for(let k=0;k<6;k++)box(i*1.446,1.76+k*.105,.327,.123,.031,.04,k<3?teal:white,0,0,0,k<3?M:glint)
       }
       lamp(0,2.225,.377,1.913,white,L);
       for(let i=0;i<3;i++)cable([[.947+i*.066,.663,1.021],[1.212,.131,1.034+i*.211],[1.74,1.106,.273],[1.48,1.982,.208]],.029,i===2?danger:iron);
    });
 }
 function engineering(){
    side(3.7,-2.775,0,()=>{
       for(let k=0;k<3;k++){
          const x=-1.42+k*1.236;
          pipe([x,.056,.361],[x,3.761,.361],.218,k===0?danger:iron);
          for(let y of [.54,1.09,2.156,3.14])disc(x,y,.361,.565,.152,grey,16,0);
          flange(x,1.636,.582,.211,grey);wheel(x,1.636,.792,.267);
          if(k<2)switchBox(x+.633,2.32,.132,.491);
       }
       lamp(-.23,3.061,.454,1.17,amber);
    });
    side(-.163,-2.786,0,()=>{
       for(let s of [-1,1]){
          tag(7,s*1.262,1.554,.24,.696,.696,0,0,s*.034);
          for(let i=0;i<4;i++){
             let y=2.026+.065*i;
             box(1.028*s,y,.482,.272,.029,.231,i===2?ochre:iron);
             cable([[1.05*s,y,.486],[.978*s,y-.074,.468],[1.047*s,y+.224,.37],[1.478*s,2.341+i*.16,.27],[1.581*s,3.455,.162]],.019,i===0?0xbf7227:ink)
          }
       }
       
       lamp(0,2.273,.454,1.43,0x69ffd3,L)
    });
    side(8.36,4.25,-L,()=>{
       for(let n=0;n<4;n++){
         let x=-3.331+2.011*n;
         pane(x,1.668,.082,1.967,3.211,0xa69b84,rack);
         pipe([x+.964,.01,.306],[x+.964,3.51,.306],.164,grey);
         for(let y of [.481,3.123])disc(x+.963,y,.307,.423,.187,iron,16,0);
         wheel(x+.924,1.024,.581,.199,ochre)
       }
    });
    for(let [x,z] of [[4.83,3.91],[6.38,7.15]])side(x,z,0,()=>{
       for(let n of [-1,1]){
          cable([[.77*n,.234,.486],[1.031*n,.168,.992],[1.239*n,.038,.877],[1.411*n,.023,.589],[1.346*n,.052,-1.478]],.063,n===1?danger:plastic);
          pipe([.64*n,3.041,0],[.64*n,4.106,0],.181,iron);
          disc(.64*n,3.432,0,.489,.186,grey,14,0)
       }
    });
 }

 function residue(){
    // Pulled panels, severed feeder hoses and sickly deposits in the breech.
    const sinew=new T.MeshStandardMaterial({color:0x73777a,map:img.bone,bumpMap:img.bone,bumpScale:.057,
           metalness:.29,roughness:.183,side:T.DoubleSide,vertexColors:true});
    for(const [x,z,rot] of [[33.6,11.731,0],[31.183,5.618,0],[16.8,6.881,0],[14.113,16.8,L],[16.8,25.548,0]]){
      side(x,z,rot,()=>{
        for(let dir of [-1,1]){
           for(let n=0;n<7;n++){
              const w=n/7,Y=3.308+f()*.388,Z=-1.674+f()*3.61;
              let rad=.038+f()**2*.127;
              const path=new T.CatmullRomCurve3([
                V(dir*(.37+f()),Y+.382,Z-1),V(dir*.864,Y,Z-.448),
                V(dir*(1.622+.427*w),Y-.464,Z+.088),V(dir*(2.081+.238*w),2.07,Z+.181),
                V(dir*(2.146+.309*w),.685,Z-.162),V(dir*2.042,.103,Z+.087),V(dir*(.707+f()),0,Z+.713)
              ]);
              const col=n===1?0x906760:n===2?0x404237:0x313038;
              mesh(new T.TubeGeometry(path,24,rad,8,false),sinew,new T.Matrix4(),col,2,1);
              for(let k=0;k<10;k++){
                 let t=f(),p=path.getPoint(t);
                 bulb(p.x,p.y,p.z,rad*1.32,rad*1.421,rad*(.76+f()),k%4===0?0x906556:0x52444a,f(),f(),f(),sinew)
              }
              if(n%2===1)for(let k=0;k<3;k++){
                 let m=.354+.18*k,p=path.getPoint(m);
                 cable([p.toArray(),[p.x-dir*.132,p.y-.127,p.z-.176],[p.x-dir*.238,p.y-.226,p.z-.194],[p.x-dir*.273,p.y-.293,p.z-.216]],.016,0x897067,sinew)
              }
           }
           for(let n=0;n<39;n++){
              let x=(1.091+f()*1.403)*dir,z=-2.4+f()*5.56,d=.044+.349*f();
              bulb(x,.008,z,d,.008+f()*.011,d*.617,0x382e31,0,f()*3.13,0,sinew);
           }
        }
      })
    }
    // A broken intake fan and hanging grille mark the creature's entry shaft.
    for(const [x,z,theta] of [[33.6,18.626,0],[27.098,16.8,L],[.03,17.253,0]]){
      side(x,z,theta,()=>{
         box(0,3.377,0,1.756,.166,1.586,ink);
         pane(0,3.286,0,1.665,1.486,0x434950,rack,L);
         for(let s of [-1,1]){
            box(s*.889,3.283,0,.107,.19,1.711,grey);
            box(0,3.298,.796*s,1.802,.151,.129,steel);
            band(0,3.217,.805*s,1.756,.102,2,L);
            for(let i=0;i<4;i++){
               let u=.311*(i-1.5);
               disc(s*.889,3.193,u,.059,.041,steel,6,0)
            }
         }
         for(let i=0;i<13;i++){
            let k=(i-6)*.11;
            box(-1.063+.47*k,2.991-.71*k,.04,.1,.031,1.391,iron,0,0,-.991)
         }
         for(let s of [-1,1])rail([-.724,2.47,s*.723],[-1.399,3.481,s*.723],.081,grey,.067);
         for(let k=0;k<4;k++)cable([[.718,3.31,.053+.09*k],[.927,2.651+k*.086,.034],[1.286,2.896,.12*k],[1.781,3.827,.674]],.028,k===1?bronze:ink);
      })
    }
 }
 function lifeboat(){
    side(33.6,35.91,PI,()=>{
      for(let s of [-1,1]){
        for(let q=0;q<3;q++){
           let x=s*(1.774+q*.146);
           pipe([x,.051,.317],[x,2.709,.317],.064,q===1?bronze:iron);
           for(let y of [.583,1.824,2.573])disc(x,y,.317,.169,.093,grey,8,0)
        }
        rail([s*2.124,2.541,.296],[s*1.126,3.482,.296],.242,steel,.246,2);
        box(s*1.851,1.481,.337,.479,.468,.151,iron);
        wheel(s*1.843,1.49,.461,.167,ochre);
        band(s*1.447,2.284,.338,.167,1.013,2);
      }
      lamp(0,3.428,.494,1.815,white);
      light(33.6,3.093,34.996,0xc5fff3,9.67,4.2,0,'desk')
    });
    side(26.831,36.346,PI,()=>{
       pane(-.861,1.678,.034,3.086,3.317,0x94908a,rack);
       switchBox(-.746,1.534,.21,1.138);
       tag(9,-2.084,2.561,.191,.774,.556);
       for(let y of [.289,.52,2.975,3.192])pipe([-2.72,y,.297],[1.439,y,.297],.078,iron)
    });
 }
 function cargo(){
    // Tiedown hoops, power leads, bent roof panels and rubber cable guards.
    for(let [x,z,a,lab] of [[-6.12,33.78,0,3],[-15.952,24.511,L,3],[.136,24.326,-L,0],[8.547,.12,0,1],[29.362,.096,0,1],[32.936,21.43,L,2],[24.86,33.24,0,2],[16.8,10.477,L,4],[22.462,16.931,0,4]]){
       side(x,z,a,()=>{
          tag(lab,.014,.019,0,1.257,1.269,-L,0,0,0xbdb4a2);
          tag(6,1.026,.019,0,.667,.748,-L,0,-L,0xc9c7b1);
          for(let s of [-1,1]){
            box(0,.017,1.117*s,2.904,.006,.035,ochre);
            for(let i=-2;i<=2;i++){
               let n=1.42*s;
               disc(i*.64,.025,n,.147,.016,ink,12,0);
               ring(i*.64,.037,n,.049,.011,grey,L,0,M,9)
            }
          }
       })
    }
    for(let [x,z,a] of [[-4.097,32.62,0],[-16.981,18.123,L],[1.861,31.84,L],[8.891,-1.284,L],[32.567,23.885,L],[32.15,8.145,.27],[19.92,16.8,L],[16.8,26.47,0]]){
      side(x,z,a,()=>{
         // Bent and fractured strips of access sheeting.
         for(let i=0;i<38;i++){
            const u=(f()-.53)*3.866,v=(f()-.5)*2.169,w=.015+.362*f()**2,depth=.064*f()+.012;
            box(u,.024+f()*.014,v,w,.019,depth,i%4===0?bronze:i%3===0?steel:iron,0,f()*PI,.04*f())
         }
         for(let n=0;n<3;n++){
            const u=(n-1)*.792,v=f()*.46-.278;
            let j=f()*PI;
            box(u,.066,v,.46,.043,.328,n===1?iron:grey,0,j,.051);
            band(u,.099,v,.392,.297,n===0?3:0,-L,j);
         }
         for(let n=0;n<2;n++)cable([[-1.89,.062,.716],[ -1.53,.072,.58],[ -.817,.071,.291+n*.112],[.08,.13,.34+n*.172],[.543,.052,.01],[.295,.066,-.527-n*.12],[1.5,.054,-.884]],n?.031:.021,n?ink:bronze)
      })
    }
 }
 // Recessed air returns. Their louvers are held on one hinge. The frame is part
 // of the baked structure, while displaced leaves continue to swing on impact.
 function vents(){
   const duct=new T.MeshStandardMaterial({color:0x6b7777,metalness:.71,roughness:.5,map:img.alloy});
   const bead=new T.BoxGeometry(1,1,1);
   let apertures=[[0,17.2,0],[33.6,18.4,PI],[27.2,16.8,-L],[44.8,11.2,L],[61.6,11.2,0],[56,16.8,0],[50.4,33.6,-L],[72.8,22.4,0]];
   apertures.forEach(([x,z,rot],i)=>{
      side(x,z,rot,()=>{
        box(0,3.652,0,1.9,.726,1.775,iron);
        box(0,3.279,0,1.707,.083,1.653,ink);
        box(0,3.218,0,1.48,.05,1.469,0x08090a);
        for(const s of [-1,1]){
          box(s*.879,3.28,0,.153,.244,1.875,grey);
          box(0,3.279,s*.837,1.755,.257,.126,grey);
          box(s*.805,3.197,0,.076,.102,1.724,black);
          box(0,3.191,s*.756,1.56,.095,.075,black);
          band(.0,3.279,.91*s,1.69,.205,2,0,s===1?0:PI);
          for(let j=-2;j<=2;j++){
            disc(s*.88,3.139,.37*j,.056,.039,steel,6,0);
            disc(j*.352,3.139,.84*s,.056,.039,steel,6,0)
          }
          pipe([s*.895,3.37,-1.35],[s*.895,3.37,1.34],.034,bronze);
          for(let j=-1;j<=1;j++)box(s*.938,3.267,.41*j,.061,.064,.19,amber,0,0,0,glint)
        }
        if(!i)for(let k=0;k<4;k++){
          const y=3.51+.128*k;
          pipe([.91,y,-.64],[2.331,y,-.64],.057,k===2?danger:iron);
          pipe([.89,y,.62],[1.744,y,.62],.057,k===2?danger:iron)
        }
        cable([[.937,3.69,.866],[.98,3.08,.971],[.793,2.91,1.116],[.926,2.89,1.109],[1.4,3.84,.78]],.027,ink);
      });
      const anchor=new T.Group(),leaf=new T.Group();
      anchor.position.set(x,3.139,z);anchor.rotation.y=rot;
      anchor.add(leaf);leaf.position.set(.759,0,0);scene.add(anchor);
      const paddles=new T.InstancedMesh(bead,duct,14);leaf.add(paddles);
      const parts=[];
      for(let n=-5;n<=5;n++)parts.push(trans(-.768,0,n*.128,.236,0,0).scale(V(1.476,.037,.091)));
      for(let s of [-1,1])parts.push(trans(-.77,0,s*.72).scale(V(1.518,.084,.081)));
      parts.push(trans(-1.474,0,0).scale(V(.069,.092,1.48)));
      parts.forEach((m,k)=>paddles.setMatrixAt(k,m));
      let hitTime=99999;
      hooks.push(({t,b})=>{
        let exited=b.live&&((b.hatches||0)&(1<<i));
        if(!exited)hitTime=99999;
        let falling=exited&&b.hatch===i&&b.vent<1.11;
        if(falling&&hitTime>t)hitTime=t;
        if(exited&&b.hatch!==i&&hitTime>t)hitTime=t-3;
        let dt=t-hitTime;
        leaf.rotation.z=dt<0?.019:1.349*(1-Math.exp(-dt*8)*cos(10.19*dt))+.21*sin(dt*7.14)*Math.exp(-.57*dt)+.014*sin(1.42*t);
        anchor.visible=true
      });
   })
 }
 // Two-seat launch capsule directly beyond the pressurised door.
 function doorLiner(){
    const p=local(0,0,0);
    obstacle(p.x,p.z,5.6,.34);
    for(const s of [-1,1]){
       box(s*2.113,1.6,-.052,1.374,3.2,.29,grey);
       pane(s*2.104,1.613,.113,1.373,3.195,0xbdb7a4,wall);
       box(s*1.381,1.574,.005,.156,3.14,.639,iron);
       box(s*1.376,1.574,.355,.068,3.103,.107,steel);
       box(s*1.283,1.574,-.291,.062,3.15,.033,amber,0,0,0,glint);
       for(let y of [.304,.517,1.207,2.521,2.793]){
          box(s*1.388,y,.331,.115,.104,.138,ink);
          disc(s*1.388,y,.408,.064,.024,steel,6)
       }
    }
    box(0,3.644,-.06,S,1.064,.27,iron);
    band(0,3.41,.134,5.487,.41,3);
    for(let y of [3.711,3.882])pipe([-D,y,.129],[D,y,.129],.068,grey);
    box(0,3.103,.072,2.872,.183,.79,iron);
    box(0,.022,.024,2.816,.047,1.06,iron);
    band(0,.047,.217,2.71,.296,2,-L);
 }
 function capsule(){
   const cx=33.6,cz=36.4;
   const portLight=new T.ShaderMaterial({
     uniforms:{orbit:{value:img.orbit},time:{value:0},burn:{value:0}},
     vertexShader:`varying vec2 tex;void main(){tex=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
     fragmentShader:`varying vec2 tex;uniform sampler2D orbit;uniform float time,burn;
     void main(){
        vec2 q=tex-.5;
        vec2 st=vec2(.554,.481)+q*vec2(.51,.937)*(.916-.19*burn);
        st+=vec2(-.072,.12)*burn+vec2(.014*sin(time*.18),.004*cos(time*.19));
        vec3 c=texture2D(orbit,st).rgb;
        c=pow(c,vec3(1.94))*vec3(1.31,1.36,1.56);
        c+=vec3(1.,.683,.375)*(.014+.08*burn)/(.02+length(q-vec2(.18,.054)+vec2(.0,.12)*burn));
        c*=1.-.74*smoothstep(.39,.51,length(q));
        float f=exp(-820.*pow(abs(length(q)-.451),2.));
        c+=vec3(.081,.132,.126)*f;
        gl_FragColor=vec4(c,1.);
     }`
   });
   side(cx,cz,PI,()=>{
     pane(0,.015,-2.68,4.8,5.56,0x9e9990,floor,-L,0,2,2);
     pane(0,3.272,-2.68,4.8,5.56,0xada391,wall,L,0,2,2);
     box(0,1.583,-5.281,4.82,3.581,.166,ink);
     pane(0,1.63,-5.181,4.802,3.26,0xc9c5b5,wall,0,0,2,1);
     for(let j=0;j<4;j++){
       const z=-.28-j*1.49;
       box(0,3.073,z,3.95,.212,.267,iron);
       band(0,3.068,z+.137,3.895,.197,0);
       box(0,.048,z,3.33,.078,.18,grey);
       for(let s of [-1,1]){
          box(s*2.106,1.535,z,.148,2.58,.282,steel);
          rail([s*2.122,2.377,z],[s*1.376,3.079,z],.161,grey,.23,1);
          rail([s*2.085,.57,z],[s*1.514,.077,z],.12,iron,.21,2);
          box(s*1.33,2.934,z,.23,.064,.225,black);
          box(s*1.33,2.899,z,.14,.014,.159,white,0,0,0,glint)
       }
     }
     for(const s of [-1,1]){
       const r=-L*s;
       box(s*2.342,1.6,-2.63,.163,3.358,5.357,iron);
       for(let k=0;k<3;k++){
         let z=-1.026-k*1.484;
         pane(s*2.243,1.494,z,1.37,2.7,0xadada5,k===1?rack:wall,0,r);
         box(s*1.595,.076,z,.18,.122,1.469,iron);
         band(s*1.566,.146,z,.15,1.449,2,-L);
         box(s*.436,.029,z,.048,.012,1.54,ochre);
         lamp(s*.414,3.071,z,.895,white,L,L)
       }
       for(let i=0;i<5;i++){
         const x=1.445+i*.12,y=2.795-i*.098;
         pipe([s*x,y,-5.16],[s*x,y,-.27],.066,[danger,iron,grey,bronze,ink][i]);
         for(let z of [-1.32,-3.48])pipe([s*x,y,z],[s*x,y,z+.064],.081,steel);
       }
       for(let j=0;j<2;j++){
         const z=-1.29-j*1.86;
         within(1.776*s,0,z,r,()=>{
           for(let a of [-1,1]){
             pipe([a*.364,.099,.351],[a*.364,1.99,-.054],.041,grey);
             pipe([a*.368,.14,.38],[a*.368,.483,.649],.039,iron);
             box(a*.384,.825,.332,.084,.098,.575,ink);
             pipe([a*.39,.86,.588],[a*.39,.523,.547],.033,steel);
             box(a*.38,.83,.552,.093,.031,.119,danger);
             cable([[a*.357,1.97,.003],[a*.278,1.54,.175],[a*.18,1.08,.273],[a*.071,.718,.317]],.039,black);
             box(a*.059,.74,.347,.09,.125,.035,steel,0,0,-a*.111);
             box(a*.059,.744,.368,.063,.057,.017,danger)
           }
           box(0,1.113,.037,.756,1.096,.21,ink,-.189);
           for(let n=0;n<6;n++)bulb(0,.75+n*.151,.159-n*.027,.36,.125,.108,n===0?bronze:0xa66336,-.137);
           bulb(0,.56,.331,.443,.123,.384,0xb77643);
           box(0,.448,.324,.81,.079,.687,grey);
           bulb(0,1.765,-.03,.294,.226,.161,0x8f4b28);
           for(const a of [-1,1])bulb(a*.254,1.77,.018,.089,.209,.166,ink);
           box(0,2.165,-.095,.7,.21,.066,iron);
           band(0,2.169,-.058,.648,.168,2)
         })
       }
       for(let k=0;k<3;k++){
          const x=s*(1.29+k*.134);
          pipe([x,.477,-4.709],[x,2.733,-4.709],.052,k===1?bronze:ink)
       }
       box(s*1.49,1.237,-4.528,.544,.944,.292,iron);
       switchBox(s*1.49,1.321,-4.368,.838);
       lamp(s*1.454,2.18,-4.568,.364,amber)
     }
     disc(0,1.652,-5.056,2.728,.178,iron,64);
     for(let i=0;i<5;i++){
       ring(0,1.652,-4.892+i*.021,1.27-i*.059,.043,[steel,black,bronze,ink,grey][i],0,0,M,72)
     }
     disc(0,1.652,-4.847,2.089,.061,black,64);
     const circle=new T.CircleGeometry(1.009,80);
     mesh(circle,portLight,trans(0,1.652,-4.787));
     for(let i=0;i<28;i++){
        const a=i*TAU/28;
        disc(sin(a)*1.19,1.652+cos(a)*1.19,-4.797,.075,.13,grey,6);
        if(i%7===0)box(sin(a)*1.083,1.652+cos(a)*1.083,-4.746,.103,.033,.048,white,0,0,-a,glint)
     }
     for(const s of [-1,1]){
       pipe([s*.725,.067,-4.06],[s*.725,.762,-4.17],.083,grey);
       box(s*.737,.739,-4.139,.515,.188,.49,iron,.16);
       for(let j=0;j<5;j++){
         const x=s*(.56+j*.085);
         box(x,.864,-4.024,.061,.061,.071,j===3?amber:teal,0,0,0,glint)
       }
     }
     board('09     /     PILOT','AUTOMATIC    RELEASE',0,2.868,-4.636,1.324,.292,0,'#a2ead7');
     light(33.6,2.81,37.19,0xf4d1a8,10.6,4.2,0,'pod');
     light(33.6,2.54,39.41,0xffc18b,15.7,4.8,0,'pod');
     light(33.61,1.63,40.63,0x9de1ff,6.85,3.91,0,'pod')
   });
   const entry=cells[cells.length-1],origin=entry.root;entry.pod=true;
   hooks.push(({depart=0,t})=>{
      origin.visible=depart>.001;
      portLight.uniforms.time.value=t;
      const thrust=max(0,min(1,(depart-.679)/.321));
      portLight.uniforms.burn.value=thrust*thrust;
   })
 }
 function build(){tasks();medical();engineering();residue();lifeboat();cargo();vents();capsule()}
 return {pipework,ribs,build,tag,doorLiner};
}


// --- east.js ---
// Starboard, Deck Nine. All distances are metres. The sign face points to local +Z.
function buildAnnex(A){
 const {T,scene,img,S,D,H,V,mesh,box,pane,board,cable,pipe,within,trans,local,light,obstacle,objects,cells,chunk,valid,bright,glint,M,wall,floor,rack,trim,exterior,plane,cube,mist,hooks,yard,detail,put,story,grating}=A;
 const {sin,cos,PI,pow,max,min,abs,hypot}=Math,L=PI/2,tau=2*PI;
 const {ring,disc,rail,band,lamp,shield,lattice,fence}=yard;
 let seed=81477;const rand=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296);
 const blk=0x121a20,gun=0x374046,alloy=0x778589,steel=0xaab7b3,cream=0xd1c5a9,leaf=0x407976,red=0xa43a1c,rust=0xb96329,ochre=0xcc8525,brass=0x967652,ice=0xa0f3fc,sun=0xffaf58,sign=0x72ffbd;
 const ink='#ffb952',blue='#79ded9';
 const sphere=new T.SphereGeometry(1,14,9),fine=new T.SphereGeometry(1,28,18);
 const enamel=new T.MeshStandardMaterial({map:img.enamel,roughness:.46,metalness:.28,side:T.DoubleSide,vertexColors:true});
 const velvet=new T.MeshStandardMaterial({map:img.bone,roughness:.94,metalness:.02,side:T.DoubleSide,vertexColors:true});
 const family=new T.MeshStandardMaterial({map:img.crew,emissiveMap:img.crew,emissive:0x2d2925,metalness:.018,roughness:.42,vertexColors:true});
 if(img.crew)img.crew.colorSpace=T.SRGBColorSpace;
 const colors={crew:0xffbd77,bridge:0x70c3ff,cryo:0x61ffc9,cond:0xb4d8ea,pump:0xff6d30,choir:0xc85336,lock:0xffcc91};
 const zone=(i,j)=>i===7?'lock':i>=11&&j<2?'bridge':i<=9&&j<2?'crew':i>=11&&j>=5?'choir':i<=10&&j>=5?'pump':i>9&&j>=3?'cryo':'cond';
 const signs={
   '7,0,1':['医务舱   /   西','WEST     /     MEDICAL','东  ·  船员区   E1','#91f3d3'],
   '7,3,1':['货运舱   /   西','WEST     /     CARGO','东  ·  冷冻舱   E2','#91f3d3'],
   '7,6,1':['救生艇   /   西','WEST     /     LIFEBOAT','东  ·  泵房   E3','#ffc577'],
   '8,0,1':['医务舱','DECON     /      01','船员区   04'],
   '10,0,1':['船员区','CREW     /     04','天线阵列   05',blue],
   '11,0,1':['←   生活舱','04    /    QUARTERS','通信台   05',blue],
   '8,2,0':['生活舱','CREW     /     04','中继站   ↓'],
   '10,3,1':['←   货运舱','02     /    LOGISTICS','冷冻舱   06',blue],
   '11,2,0':['通信台   ↑','COMMS    /    05','冷冻舱   ↓',blue],
   '13,2,0':['通信台   ↑','RECEIVER    /    05','冷冻舱   ↓',blue],
   '11,5,0':['冷冻舱   ↑','CRYO    /    06','隔离井   ↓',ink],
   '13,5,0':['冷冻舱   ↑','CRYO    /    06','隔离井   ↓',ink],
   '11,6,1':['←   泵房   07','COOLANT   /   07','隔离井   08',ink],
   '10,6,1':['←   泵房','WEST    /    07','隔离井   08'],
   '8,5,0':['中继站   ↑','ECHO   /   02','泵房   ↓'],
   '8,6,1':['←   逃生舱','WEST     /     E3','泵房   07']
 };
 const rib=(i,j,k)=>i===7||j===2||j===4||k===1&&j===3&&i<10;
 const area=(x,z,a,fn,flags={detail:true})=>chunk(x,z,()=>within(x,0,z,a,fn),flags);
 function ell(x,y,z,w,h,d,col,mat=M,r=0,a=0,b=0){mesh(sphere,mat,trans(x,y,z,a,b,r).scale(V(w,h,d)),col)}
 function border(x,y,z,w,h,t,c){
   box(x-w*.5,y,z,t,h+t,t,c);box(x+w*.5,y,z,t,h+t,t,c);
   box(x,y-h*.5,z,w,t,t,c);box(x,y+h*.5,z,w,t,t,c)
 }
 function high(t){return t==='bridge'?7.89:t==='choir'?6.66:t==='cryo'?5.23:4.2}
 function lid(i,j,t,turn){
   let height=high(t),c=colors[t],dark=t==='choir',isLab=t==='cryo';
   pane(0,0,0,S+.001,S+.001,t==='bridge'?0x96a6ad:0xa3a19d,t==='pump'||t==='lock'?grating:floor,-L,0,2,2);
   pane(0,height,0,S+.008,S+.008,dark?0x3e4448:0x686e74,wall,L,0,2,2);
   for(let s of [-1,1]){
      box(0,height-.192,s*2.659,S,.378,.245,gun);
      box(2.696*s,height-.205,0,.182,.395,S,gun);
      for(let r of [-1,1])rail([s*2.46,height-.364,r*2.47],[s*1.66,height-.409,r*1.66],.107,steel);
   }
   within(0,0,0,turn?L:0,()=>{
     for(let s of [-1,1]){
       let a=height-.396;
       pipe([1.853*s,a,-D],[1.853*s,a,D],.137,t==='pump'?red:gun);
       pipe([2.16*s,a,-D],[2.16*s,a,D],.092,alloy);
       for(let z of [-1.233,1.233])box(2*s,a-.148,z,.591,.064,.138,brass);
       if(height<5.3){
          box(s*1.69,.007,0,.046,.012,S,isLab?leaf:ochre);
          for(let n=0;n<8;n++)box(s*1.591,.008,.7*n-2.44,.071,.01,.325,isLab?steel:cream);
       }
     }
     if(t==='crew'){
       box(0,3.799,0,2.973,.171,4.83,cream,0,0,0,enamel);
       for(let s of [-1,1]){box(s*1.277,3.696,0,.143,.16,4.38,gun);box(s*1.277,3.61,0,.082,.021,4.12,c,0,0,0,bright)}
       for(let n=-2;n<=2;n++)band(0,3.701,n*.79,2.15,.542,n?1:3,L);
     }else if(height>6){
       for(let s of [-1,1]){
         box(s*1.39,height-.56,0,.31,.19,5.59,gun);
         if(!dark||i===11)lamp(s*1.39,height-.74,-.45,2.18,c,L,L);
         if(!dark)rail([s*2.62,height-.33,.27],[s*.02,height-1.63,.27],.116,alloy,.17);
       }
       if(dark)cable([[-2.6,6.24,-1.449],[-1.2,5.4,-.72],[.29,4.123,.027],[1.37,5.742,1.546],[2.61,6.11,2.6]],.057,blk)
     }else{
       const a=height-.517;
       box(0,a+.205,0,1.07,.387,3.89,gun);
       for(const s of [-1,1])lamp(.235*s,a-.04,0,3.471,c,L,L);
       for(const z of [-1.82,-.918,0,.918,1.82])box(0,a-.11,z,1.147,.057,.08,alloy);
       if(i===7)for(let n=-1;n<=1;n++)band(0,.016,n*1.471,3.2,.273,2,-L)
     }
   });
   light(i*S,height-(height>6?1.14:.863),j*S,c,height>6?dark?18:42:isLab?17:14,height>6?11:7.28,(i+j)%7?.01:.84,height<4.4?'tube':'sky')
 }
 const vista=new T.ShaderMaterial({side:T.BackSide,depthWrite:false,uniforms:{ocean:{value:img.orbit},steel:{value:img.alloy},time:{value:0}},
 vertexShader:`varying vec3 pt;varying vec2 vv;void main(){pt=cameraPosition+(position-vec3(67.2,0.,2.88));vv=uv;gl_Position=projectionMatrix*viewMatrix*vec4(pt,1.);gl_Position.z=gl_Position.w*.999998;}`,
 fragmentShader:`uniform float time;uniform sampler2D ocean,steel;varying vec3 pt;varying vec2 vv;
 float rand(vec2 p){vec3 q=fract(p.xyx*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
 void main(){
   vec3 d=normalize(pt-cameraPosition);vec2 uv=vec2(atan(d.x,-d.z),asin(d.y));
   vec2 c=uv*vec2(.229,.642)+vec2(.409,.471);
   c.y+=.224*(uv.x-.628);
   vec3 ground=pow(texture2D(ocean,clamp(c,.002,.998)).bgr,vec3(1.67));
   vec3 col=ground*vec3(.226,.591,1.36);
   vec2 sky=uv*159.;
   vec2 cell=floor(sky);
   float cold=rand(cell),star=smoothstep(.975,.999,cold)*exp(-62.*dot(fract(sky)-.5,fract(sky)-.5));
   col+=star*smoothstep(.59,.78,c.y)*vec3(.57,.79,1.)*(1.22+.23*sin(time+80.*cold));
   col+=vec3(.234,.574,1.)*.155*exp(-24.*abs(c.y-.518));
   vec3 axis=normalize(vec3(.427,.28,-1.));
   vec3 moonDir=normalize(axis);
   float a=length(d-moonDir)*6.74;
   vec3 q=vec3((d.x-axis.x)*6.74,(d.y-axis.y)*6.74,sqrt(max(.0,1.-a*a)));
   float sun=max(.0,dot(q,normalize(vec3(-.38,-.54,-.36))));
   float relief=texture2D(steel,q.xy*.36+.51).r;
   vec3 moon=vec3(.009,.017,.031)+pow(sun,1.1)*vec3(.53,.76,.81)*(.62+relief)+vec3(.07,.15,.23)*pow(max(.0,1.-q.z),3.);
   col=mix(moon,col,smoothstep(.993,1.,a));
   float salt=texture2D(steel,vv*vec2(2.34,1.2)).x;
   col*=.87+salt*.36;col+=vec3(.043,.077,.087)*salt;
   gl_FragColor=vec4(col,1.);
 }`});
 hooks.push(({t})=>vista.uniforms.time.value=t);
 const smokeGlass=new T.MeshBasicMaterial({map:img.alloy,color:0x85bedf,side:T.DoubleSide,vertexColors:true,opacity:.131,transparent:true,blending:T.AdditiveBlending,depthWrite:false});
 function windows(i,j){
    const c=high('bridge');
    // Quartered dust film leaves the actual weather deck visible through the glass.
    pane(0,c*.498,-.16,S+.02,c+.04,0x808080,smokeGlass);
    box(0,.352,0,S,.708,.661,gun);band(0,.592,.338,S,.201,2);
    for(const s of [-1,1]){
       const u=s*2.674;
       box(u,c/2,.038,.218,c,.61,gun);
       band(u,3.101,.347,.178,4.718,1);
       for(let h of [.899,4.826,6.21]){
          box(u,h,.077,.31,.213,.853,steel);
          disc(u,h,.529,.094,.093,blk,6);
       }
       for(let y of [.641,6.992]){
          let a=y>4?-1:1;
          rail([u,y+1.123*a,.09],[u-s*1.074,y,.09],.257,gun,.4,0)
       }
       pipe([s*2.475,1.074,.118],[s*2.475,6.76,.118],.051,brass);
    }
    for(let y of [1.066,4.921,5.014,7.05])box(0,y,.084,S,.078,.123,gun);
    box(0,7.46,0,S,.878,.8,blk);lamp(0,6.97,.19,2.743,0x60a5f8,L);
    for(let k=-2;k<=2;k++)box(k*1.063,4.966,.083,.093,.236,.202,steel);
    let p=local(0,1,0);
    obstacle(p.x,p.z,i===13&&p.x>75?.68:S,p.x>75?S:.68);
 }
 function side(i,j,k,t,nx,nz){
   if(t==='bridge'&&(k===0&&j===0||i===13&&k===3)){windows(i,j);return true}
   const hh=high(t),next=valid(nx,nz)?high(zone(nx,nz)):0;
   if(hh>4.21&&hh>next){
      const dist=hh-Math.max(4.073,next-.066);
      const y=hh-.5*dist;
      pane(0,y,.0,S+.027,dist+.026,0x8c9499,rack,0,0,3,2);
      for(let px of [-2.664,0,2.664])box(px,y,.102,.173,dist,.326,gun);
      band(0,4.146,.212,S,.252,3);
      if(hh>6)for(let sx of [-1,1])rail([sx*2.633,hh-.29,.177],[sx*1.645,4.21,.177],.124,steel)
   }
   if(!next&&t==='crew'){
      pane(0,2.08,0,S+.001,4.23,0xe8d9b8,wall,0,0,2,1);
      for(let y of [.21,1.23,3.12,3.82]){
        box(0,y,.067,S,.145,.134,gun);band(0,y,.137,S,.133,y>3?0:1)
      }
      for(let s of [-1,1])box(s*2.56,2.131,.089,.162,4.29,.184,alloy);
      let p=local(0,0,0);obstacle(p.x,p.z,k%2?.34:S,k%2?S:.34);
      return true
   }
   return false
 }

 function gates(){
   for(let lane of [0,3,6]){
      const z=lane*S,x=36.4;
      // Suspend the movable halves in their own batches. A closed bulkhead
      // must never end up baked into the static reflection volume.
      for(let s of [-1,1]){
         area(x,z,L,()=>{
            let u=s*.81;
            box(u,1.544,0,1.628,3.09,.169,gun);
            for(let k of [-1,1])within(u,0,k*.095,k===1?0:PI,()=>{
               box(0,1.551,.013,1.46,2.93,.082,alloy,0,0,0,enamel);
               pane(0,1.466,.056,1.32,2.73,0xbbb8a5,wall);
               for(let h of [.396,.66,2.384,2.709]){
                  box(0,h,.105,1.499,.074,.102,gun);
                  for(let d of [-1,1])disc(.689*d,h,.151,.065,.035,steel,6);
               }
               box(0,1.693,.108,1.306,.87,.115,gun);
               band(0,1.701,.17,1.262,.708,3);
               box(0,.93,.095,1.523,.294,.152,red);
               band(0,.93,.172,1.51,.259,2);
               box(-s*k*.658,1.587,.159,.114,3.111,.098,blk);
               for(let q=0;q<8;q++)box(-s*k*.658,.625+q*.25,.218,.041,.191,.024,0xf24414,0,0,0,glint);
               if(s===1)board('隔离中','MEDICAL   /   PASS',-.042,1.76,.21,1.016,.434,0,'#ff8757');
               else board('E'+(1+lane/3),'STARBOARD',.05,1.76,.21,.936,.431);
            })
         },{gate:true});
         const g=cells[cells.length-1].root;g.visible=false;
         let open=0;
         hooks.push(({dt,t})=>{
           open=story.open?(story.forceDoors?1:min(1,open+dt*.92)):0;
           const latch=story.bulk?.lane===1+lane/3?story.bulk:null;
           const width=open*(1-(latch?.bolt||0));
           g.visible=width<1&&(!story.camera||Math.abs(story.camera.x-x)<36);
           g.position.x=latch?.shock?.079*latch.shock*sin(t*72):0;
           g.position.z=-s*(width*width*(3-2*width)*1.744)+(latch?.shock||0)*.027*s*cos(t*48)
         });
      }
      light(x-.633,2.644,z+1.2,0xff663a,4.56,3.7,.07,'gate');
   }
 }
 function fasteners(x,y,z,w,h){
   for(const u of [-1,1])for(const v of [-1,1]){
      disc(x+u*w*.5,y+v*h*.5,z,.041,.031,steel,6);
      box(x+u*w*.5,y+v*h*.5,z+.016,.022,.005,.005,blk,0,0,u*.52)
   }
 }
 function photo(x,y,z,w,a){
    let h=w*2/3;
    box(x,y,z,w*1.091,h*1.159,.009,cream,0,0,a);
    mesh(plane,family,trans(x,y+.008,z+.0055,0,0,a).scale(V(w,h,1)));
    disc(x-.15*w,y+.348*w,z+.021,.031,.032,red,12)
 }
 function personal(){
    for(const [id,xx,zz,angle] of [['log0',1.99,30.18,-L],['fuse',-12.65,9.28,0],['tape',50.34,7.522,PI],['logE',64.17,7.568,PI]]){
      area(xx,zz,angle,()=>{
         if(id==='log0'){photo(-.62,2.169,-.277,.441,.147);return}
         box(.0,1.89,-.328,2.446,1.587,.086,gun);
         for(let i of [-1,1])pipe([i*1.068,.81,-.223],[i*1.068,2.992,-.223],.062,alloy);
         if(id==='tape'||id==='logE'){
            box(.0,1.844,-.266,2.034,1.393,.045,0x695846);
            for(let i=0;i<7;i++){
               let x=(i<4?-.74:.73)+rand()*.164;
               detail.tag(10+(i%5),x,1.38+.422*(i%3),-.221+i*.003,.421,.498,0,0,(rand()-.5)*.372)
            }
            photo(-.031,1.969,-.178,.876,.079);
            band(0,1.319,-.213,1.02,.089,0);
            for(let x of [-.671,.371,.571]){
               disc(x,1.073,.281,.156,.227,cream,14,0);
               disc(x,1.189,.281,.135,.008,0x432b19,16,0);ring(x+.073,1.07,.281,.062,.013,steel,0,0,M,12)
            }
         }else{
            pane(0,1.823,-.274,1.981,1.421,0xcfc5b2,rack);
            box(.0,1.676,-.199,1.25,.829,.227,gun);band(0,1.384,-.08,1.125,.13,2);
            box(0,1.826,-.081,1.123,.472,.162,blk);
            for(let x of [-.447,.447]){disc(x,1.822,.044,.284,.086,brass,12);ring(x,1.822,.093,.09,.018,steel,0,0,M,12)}
            board('备用熔芯','BUS   01    /   80A',0,2.426,-.016,1.35,.414);
            rail([-.834,2.454,.071],[-.834,1.335,.072],.116,red,.143,2);
            cable([[-.42,1.832,-.083],[-.334,2.11,.15],[.6,2.179,.046],[.61,1.23,.26],[.93,1.09,.24]],.025,rust)
         }
         lamp(0,2.739,.047,1.987,0xffdba6,L);
         box(0,2.84,-.059,2.42,.142,.683,gun);
      });
      light(xx+.61*sin(angle),2.541,zz+.61*cos(angle),0xffca84,7.87,4.351,.0,'desk');
      if(id==='fuse'||id==='tape'){
         area(xx,zz,angle,()=>{
           if(id==='fuse'){
             box(.0,1.826,.083,.827,.169,.183,ochre);box(0,1.836,.189,.648,.082,.026,0xffbc45,0,0,0,glint);
             for(let s of [-1,1])box(s*.33,1.826,.092,.092,.201,.229,alloy)
           }else{
             box(.0,1.052,.121,.454,.119,.294,red,-.113);
             for(let s of [-1,1]){disc(s*.102,1.12,.143,.122,.025,steel,22,0);disc(s*.102,1.139,.143,.062,.021,blk,8,0)}
             box(0,1.044,.269,.343,.03,.024,sun,0,0,0,glint);
           }
         },{gate:true});
         const root=cells[cells.length-1].root;
         hooks.push(()=>root.visible=!story.taken.has(id));
      }
    }
 }
 function blanket(x,y,z,color,sign){
    const g=new T.PlaneGeometry(1.009,1.41,13,20),q=g.attributes.position;
    for(let i=0;i<q.count;i++){
       const u=q.getX(i),v=q.getY(i);
       let ripple=.035*sin(19*v+u*5)+.016*sin(36*v-u*7)+rand()*.019;
       const drape=max(0,sign*u-.333);
       q.setXYZ(i,u-sign*1.94*drape**1.6,v+.051*sin(u*13),ripple-drape*1.32+.096*cos(v*1.8)*cos(u*2.4))
    }
    g.computeVertexNormals();mesh(g,velvet,trans(x,y,z,-L),color,1.6,1.9);
 }
 function bunk(x,z,r,num){
    area(x,z,r,()=>{
       box(0,1.494,-.426,2.713,2.981,.153,gun);
       pane(0,1.52,-.343,2.526,2.892,0xc0ae92,wall);
       for(let s of [-1,1]){
          box(s*1.262,1.5,.161,.127,3.009,1.262,gun);
          band(s*1.265,1.388,.795,.111,2.715,1);
       }
       for(let j=0;j<2;j++){
          let y=.354+1.228*j;
          box(0,y,.178,2.49,.13,1.182,gun);band(0,y,.774,2.489,.115,j?1:0);
          ell(.0,y+.114,.151,1.232,.126,.554,0xa49979,velvet);
          box(.0,y+.124,.194,2.279,.107,.914,cream,0,0,0,velvet);
          ell(-.896,y+.239,.112,.342,.156,.431,cream,velvet,.035);
          within(.247,y+.223,.253,-L,()=>blanket(0,0,0,j?0x79837f:0x95673b,1));
          for(let h of [.203,.396])pipe([.053,y+h,.745],[1.212,y+h,.745],.021,steel);
          pipe([.061,y,.745],[.061,y+.393,.745],.032,gun);
          lamp(-.643,y+1.033,-.273,.431,j?sun:0x598383,.36);
          box(-.963,y+.69,-.193,.332,.461,.094,alloy);
          detail.tag(9,-.968,y+.697,-.141,.241,.282);
          if(j===1)photo(-.41,y+.591,-.262,.29,-.24)
       }
       for(let x of [.638,.987]){
          pipe([x,.061,.934],[x,2.18,.934],.034,steel);
          for(let n=0;n<5;n++)pipe([.638,.214+n*.374,.935],[.987,.214+n*.374,.935],.029,gun)
       }
       board('B  /  '+num,'CREW   •   SLEEP',-.502,2.966,.809,.821,.264);
       if(num%2===0){
         // Folded privacy screen hanging from clips.
         const g=new T.PlaneGeometry(.81,1.02,36,12),q=g.attributes.position;
         for(let i=0;i<q.count;i++){
            const u=q.getX(i),v=q.getY(i);
            q.setXYZ(i,u+v*.043,v+.019*cos(u*39),.047*sin(u*49+sin(v*4))+.025*sin(v*9))
         }
         g.computeVertexNormals();mesh(g,velvet,trans(-.75,2.252,.783),0x598689);
       }
    });
    obstacle(x+.205*sin(r),z+.205*cos(r),abs(sin(r))>.5?1.53:2.727,abs(sin(r))>.5?2.727:1.53);
 }
 function messTable(){
    const paper=document.createElement('canvas');paper.width=1024;paper.height=768;
    const g=paper.getContext('2d'),stencil=new T.CanvasTexture(paper);
    stencil.colorSpace=T.SRGBColorSpace;stencil.anisotropy=4;
    const stock=new T.MeshStandardMaterial({map:stencil,vertexColors:true,metalness:.21,roughness:.62,side:T.DoubleSide});
    const ceramic=new T.MeshStandardMaterial({map:img.enamel,vertexColors:true,metalness:.034,roughness:.232,side:T.DoubleSide});
    const tea=new T.MeshStandardMaterial({vertexColors:true,metalness:.14,roughness:.132,side:T.DoubleSide});
    const foil=new T.MeshStandardMaterial({map:img.alloy,vertexColors:true,metalness:.8,roughness:.214,side:T.DoubleSide});
    let seq=7513;
    const r=()=>((seq=Math.imul(seq,1103515245)+12345>>>0)/4294967296);
    for(let k=0;k<4;k++){
       g.save();g.translate(k%2*512,Math.floor(k/2)*384);
       const label=['R - 04  /  A','C  -  09','NIGHT   07','RADIO    /    R-17'][k];
       const band=['#c44d2b','#196460','#264c60','#a03924'][k];
       g.fillStyle=k===3?'#e3d2ad':'#d0c6a8';g.fillRect(0,0,512,384);
       g.fillStyle=band;g.fillRect(8,8,496,76);
       g.fillStyle='#f6e9d0';g.font='bold 46px Consolas';g.fillText(label,24,61);
       g.fillStyle=band;g.font='bold 65px Microsoft YaHei';g.fillText(['番茄浓汤','冻干红茶','夜班餐券','值班备忘'][k],23,173);
       g.font='bold 27px Consolas';g.fillStyle='#342f25';
       g.fillText(['TOMATO    /    120 g','TEA  /  B-176','MEAL 2    /    03:15','17-08    /   LIN MIN'][k],23,213);
       g.fillRect(22,233,467,3);
       if(k===3){
          g.translate(25,302);g.rotate(-.038);g.font='bold 49px KaiTi,serif';g.fillStyle='#244461';g.fillText('哥，记得给花浇水。',0,0);
          g.fillRect(27,13,381,3);g.font='bold 40px KaiTi,serif';g.fillText('小敏',333,62)
       }else{
          for(let j=0;j<61;j++)g.fillRect(24+j*5,255,1+3*r(),59+5*r());
          g.font='bold 27px Consolas';g.fillText('0 9   03175  4B   6 8',24,351);
          g.strokeStyle=band;g.lineWidth=6;g.strokeRect(363,256,120,93);
          g.font='bold 53px Consolas';g.fillText('0'+(k+4),389,320)
       }
       for(let i=0;i<2268;i++){g.fillStyle=i%2?'#463d2c24':'#ffffff30';g.fillRect(r()*512,r()*384,r()*5,r()*3)}
       g.restore();
    }
    function card(k,x,y,z,w,d,rot,wrap=false){
       const sheet=new T.PlaneGeometry(w,d,26,15),v=sheet.attributes.position;
       for(let i=0;i<v.count;i++){
          let a=Math.abs(v.getX(i)/w)*2,b=Math.abs(v.getY(i)/d)*2;
          let h=wrap?.015*(1-a**4)*(1-b**4)+.00177*r():.0015*b*b+.0005*r();
          if(wrap&&a>.87)h+=i%2?.002:.0001;
          v.setZ(i,h)
       }
       sheet.computeVertexNormals();mesh(sheet,stock,trans(x,y,z,-L,rot),0xffffff,.491,.49,.004+k%2*.5,.505-Math.floor(k/2)*.5);
       sheet.dispose()
    }
    function turned(profile,x,y,z,c,m=ceramic,segments=24){
       const shape=new T.LatheGeometry(profile.map(([u,v])=>new T.Vector2(u,v)),segments);
       mesh(shape,m,trans(x,y,z),c);shape.dispose()
    }
    const bowl=[[.058,0],[.087,.002],[.092,.008],[.106,.019],[.13,.061],[.13,.065],[.125,.068],[.121,.063],[.099,.022],[.082,.014],[.001,.014]];
    const mug=[[.05,0],[.059,.005],[.066,.142],[.064,.154],[.057,.154],[.055,.145],[.049,.018],[.001,.014]];
    const wine=0x713126,white=0xe0d6be;
    for(let s of [-1,1]){
       for(let k of [-1,1]){
          let x=.754*k,z=s*.911;
          disc(x,.248,z,.089,.461,steel,15,0,0,foil);
          disc(x,.351,z,.123,.118,gun,13,0);
          disc(x,.401,z,.274,.065,gun,18,0);
          disc(x,.062,z,.262,.072,gun,16,0);disc(x,.107,z,.176,.021,alloy,16,0);
          turned([[0,0],[.192,.002],[.237,.017],[.244,.026],[.244,.093],[.236,.111],[.213,.118],[.128,.123],[.001,.118]],x,.407,z,s*k>0?0x853b2b:0x914127,velvet,30);
          ring(x,.441,z,.239,.006,0x5c3024,L,0,M,28);
          ring(x,.512,z,.23,.004,0xae754a,L,0,M,28);
          for(let j=0;j<4;j++)disc(x+.105*sin(j*L),.1,z+.105*cos(j*L),.024,.01,steel,6,0)
       }
       within(.656*s,0,.043,-.136*s,()=>{
         box(0,.967,0,.607,.016,.401,alloy,0,0,0,foil);
         for(let a of [-1,1]){
            box(a*.29,.98,0,.012,.024,.39,steel,0,0,-a*.2,foil);
            box(0,.98,a*.193,.588,.024,.013,steel,-.41*a,0,0,foil);
            box(-.144*s,.981,a*.096,.015,.022,.186,steel,0,0,0,foil)
         }
         turned(bowl,.033*s,.977,.018,white);
         ring(.033*s,1.037,.018,.13,.003,leaf,L,0,ceramic,26);
         disc(.033*s,s>0?1.009:1.017,.018,s>0?.204:.219,.003,s>0?0x6e250d:0x56220d,24,0,0,tea);
         for(let i=0;i<12;i++){
             let a=i*2.398,rr=r()*.079;
             ell(.033*s+rr*sin(a),s>0?1.011:1.019,.018+rr*cos(a),.004+.012*r(),.0024,.003+.003*r(),i%3?0xbe6825:0x70732d,ceramic)
         }
         ell(.204*s,.986,-.091,.033,.011,.05,steel,foil,-.05,.12*s);
         box(.216*s,.988,.046,.019,.006,.209,steel,-.036,.104*s,0,foil);
         ell(.227*s,.992,.139,.015,.004,.031,alloy,foil);
         card(s<0?0:1,-.217*s,.979,.016,.111,.141,.031*s,true)
       })
    }
    for(let s of [-1,1]){
       let x=s*.991,z=s*.365;
       turned(mug,x,.955,z,s>0?white:leaf);
       ring(x,1.105,z,.063,.004,s>0?leaf:cream,L,0,ceramic,24);
       ring(x+.075*s,1.032,z,.047,.011,s>0?white:leaf,0,0,ceramic,19);
       disc(x,1.029,z,.112,.004,0x2a180b,22,0,0,tea)
    }
    disc(.053,1.056,.267,.128,.197,gun,20,0,0,foil);
    disc(.053,1.159,.267,.131,.013,steel,20,0,0,foil);
    ring(.053,1.128,.267,.063,.004,rust,L,0,M,20);
    ring(.053,1.17,.267,.022,.005,steel,L,0,foil,16);
    ell(.055,1.166,.302,.013,.001,.019,blk);
    card(2,-.108,.958,.189,.132,.097,.29);
    card(3,-.043,.957,-.134,.369,.266,PI+.217);
    pipe([-.226,.964,-.19],[-.198,.964,-.342],.0065,0xa92e1e);
    pipe([-.226,.964,-.19],[-.23,.964,-.157],.0068,steel);
    // Cold coffee and a half print where the mug was set down.
    mesh(new T.TorusGeometry(.061,.002,4,32,4.8),tea,trans(.121,.956,-.392,L,0,.5),0x784320);
    for(let i=0;i<22;i++)ell(.23+.082*sin(i)+r()*.211,.956,-.173-.195*r(),.002+r()*.009,.001,.004+r()*.012,i%3?0x813d20:0x392311,tea);
    disc(-.224,.074,1.235,.141,.227,cream,14,L,L);
    ring(-.161,.074,1.235,.069,.005,leaf,0,L,ceramic,21);
    ell(-.066,.026,1.208,.224,.004,.126,0x492619,tea);
    // Brass safety bead and the grooved aluminium table skirt.
    for(let s of [-1,1]){
       box(0,.92,.584*s,2.398,.015,.012,brass);
       box(1.20*s,.92,0,.012,.015,1.17,brass);
       for(let i=0;i<4;i++)box(1.2*s,.828+.015*i,0,.009,.007,1.158,alloy);
       for(let k=0;k<8;k++)disc(k*.317-1.11,.861,.589*s,.022,.01,steel,6,L);
       box(.831*s,.074,0,.22,.071,.876,gun)
    }
 }
 function quarters(){
    bunk(42.72,5.53,L,16);bunk(46.29,7.468,PI,18);
    bunk(52.341,5.46,-L,19);bunk(48.418,-1.958,0,17);
    put('bench',50.34,7.522,PI,'tape');
    put('locker',42.878,-.911,L,'hide');
    put('locker',52.263,-1.816,0,'hide');
    area(44.812,2.84,0,()=>{
       for(let s of [-1,1]){
          box(1.24*s,1.831,0,.486,3.66,.617,gun);
          band(1.24*s,1.802,-.315,.32,3.471,1,0,PI);
          box(1.24*s,1.462,-.338,.168,.582,.069,leaf);
          for(let j=0;j<2;j++)box(1.24*s,1.33+.231*j,-.383,.05,.092,.022,j?sign:sun,0,0,0,glint)
       }
       box(0,3.34,0,2.951,.71,.671,gun);
       board('B 区   /   寝舱','END OF WATCH',0,3.332,-.348,1.899,.53,PI);
       lamp(0,2.964,0,1.53,sun,L)
    });
    for(let x of [43.572,46.052])obstacle(x,2.84,.5,.622);
    // Mess table with bolted-down stools, used crockery and a dropped mug.
    area(49.48,2.18,.018,()=>{
      box(0,.863,0,2.4,.128,1.17,gun);box(0,.937,0,2.371,.035,1.143,cream,0,0,0,enamel);
      for(let s of [-1,1]){
        box(s*.831,.423,0,.152,.862,.812,alloy);
      }
      messTable();
      // A small pothos under the ceiling rack, matching the photograph.
      const leafG=new T.SphereGeometry(1,9,5);
      for(let s of [-1,1])pipe([.33*s,2.32,-.243],[.116*s,3.811,-.236],.009,brass);
      disc(0,2.361,-.246,.498,.294,cream,16,0);
      disc(0,2.506,-.246,.56,.057,gun,22,0);
      for(let i=0;i<7;i++){
         const a=i*2.397;let x=.37*cos(a),z=.37*sin(a)-.247;
         cable([[0,2.449,-.247],[x*.436,2.76,z],[x,2.621,z],[x*1.13,1.831+rand()*.477,z]],.007,leaf);
         for(let j=0;j<8;j++)mesh(leafG,M,trans(x+.057*sin(j),2.748-j*.106+rand()*.065,z+.061*cos(j),rand(),j,.583+rand()).scale(V(.087,.154,.017)),j%3?0x4d7127:0x87a45c)
      }
      lamp(0,3.273,-.226,1.458,0xffd8a3,L);
    });
    obstacle(49.48,2.18,2.438,2.236);light(49.42,2.148,2.31,0xffaf6b,6.91,3.89,.095,'desk');
    area(50.34,7.546,PI,()=>board('通信员   /   林敏','RADIO    •    04',0,3.118,-.181,2.16,.481));
    area(42.136,12.12,L,()=>board('←  寝舱   /   泵房  →','04     WEST     /     07',-.451,2.235,.308,2.916,.548));
 }

 function panelScope(){
   const sheet=document.createElement('canvas');sheet.width=768;sheet.height=400;
   const g=sheet.getContext('2d'),map=new T.CanvasTexture(sheet);
   map.colorSpace=T.SRGBColorSpace;
   let last=-10;const screen=new T.MeshBasicMaterial({map,side:T.DoubleSide,color:0xffffff});
   hooks.push(({t})=>{
      if(story.camera&&story.camera.x<47||t>last&&t-last<.093)return;
      last=t;
      g.fillStyle='#061219';g.fillRect(0,0,768,400);
      g.fillStyle='#123139';g.fillRect(2,4,764,59);g.fillStyle='#90fdeb';
      g.font='bold 31px Consolas,Microsoft YaHei';
      g.fillText('RX  .  09   /   '+(story.taken.has('radio')?'单向录音':'遇险呼叫'),25,43);
      g.fillText('1420.4  MHz',540,43);
      g.fillStyle='#235c65';for(let i=0;i<24;i++)g.fillRect(24+i*31,81,1,221);
      for(let i=0;i<8;i++)g.fillRect(24,81+i*31,713,1);
      g.lineWidth=3;g.beginPath();g.strokeStyle=story.taken.has('radio')?'#f4b569':'#73ffe5';
      for(let x=0;x<712;x++){
         let t0=(x+t*31)%346,d=Math.min(Math.abs(t0-50),Math.abs(t0-145)),a=5+78*Math.exp(-d*.068);
         g.lineTo(24+x,189+a*(sin(x*2.371+t*.244)+cos(x*.627+t)*.661))
      }
      g.stroke();
      const pen=t*89%710;
      g.fillStyle='#fff7bd';g.fillRect(24+pen,80,2,226);
      g.font='23px Consolas';g.fillStyle='#76d2ca';g.fillText('REPEATER   '+(story.taken.has('radio')?'MUTED':'ON AIR')+'      00:04.000     CYCLE  /  2',25,357);
      for(let y=0;y<400;y+=4){g.fillStyle='#00000044';g.fillRect(0,y,768,1)}
      map.needsUpdate=true
   });
   return screen;
 }
 const scope=panelScope();
 function cockpit(x,z,rot,selected=false){
    area(x,z,rot,()=>{
       box(0,.518,0,2.122,1.029,.781,gun);
       pane(0,.421,.399,1.891,.612,0x9aabbb,rack);
       box(0,1.113,.261,2.437,.154,1.179,alloy,.143);
       box(0,1.208,.25,2.328,.059,1.152,blk,.143);
       band(0,1.153,.831,2.285,.119,0,.176);
       for(let i of [-1,1]){
          box(i*1.197,.759,.279,.111,.879,1.101,gun);
          box(i*1.164,1.343,.148,.079,.219,.759,cream,.205);
          cable([[i*.46,.948,.407],[i*.217,.728,.76],[i*.871,.249,.503],[i*1.028,.542,.43]],.034,i>0?red:blk)
       }
       for(let i=0;i<11;i++)for(let j=0;j<4;j++){
         let a=rand();
         box(-.542+i*.099,1.233-.013*j,.293+j*.088,.081,.04,.067,i===10?red:j===3&&i<6?steel:a>.853?ice:gun,.14,0,0,a>.853&&j<3?glint:M)
       }
       for(let i=0;i<5;i++){
          let y=1.217+i*.016,z=.607-i*.101;
          box(-.852,y,z,.389,.022,.065,i===2?red:alloy,.146);
          box(-.852+(rand()-.5)*.268,y+.039,z,.053,.07,.081,cream,.146);
          for(const s of [.718,.923])disc(s,y+.053,z,.1,.069,i===0?red:steel,10,.138)
       }
       box(0,1.623,-.194,1.859,1.08,.466,gun,-.117);
       box(0,1.659,.011,1.756,.981,.097,blk,-.117);
       pane(0,1.656,.073,1.648,.862,0xffffff,scope,-.117);
       for(let s of [-1,1]){
         box(1.019*s,1.718,-.164,.182,.789,.367,alloy);
         for(let n=0;n<6;n++)box(1.017*s,1.509+n*.078,.038,.099,.037,.036,n===4?sun:ice,0,0,0,n===3?M:glint);
       }
       if(selected)board('05   /   无线电','VHF    RELAY     •     RX',0,2.318,-.142,1.691,.342,0,blue);
    },{sky:true});
    obstacle(x+sin(rot)*.237,z+cos(rot)*.237,2.439*abs(cos(rot))+1.288*abs(sin(rot)),2.439*abs(sin(rot))+1.288*abs(cos(rot)));
    light(x+.678*sin(rot),1.749,z+.678*cos(rot),0x51e6ee,selected?4.86:2.24,3.95,.117,'desk');
 }
 function post(id,x,z,rot,d=.55){
    objects.push({x,z,rot,type:id,fx:x+sin(rot)*d,fz:z+cos(rot)*d})
 }
 function bridge(){
   area(67.2,2.88,0,()=>{
      // Backdrop cube projects a single world-space star field in all windows.
      mesh(cube,vista,trans().scale(V(36,36,36)));
   },{sky:true});
   cockpit(67.2,-1.337,0,true);post('radio',67.2,-1.337,0,.81);
   cockpit(63.99,-1.021,.216);cockpit(70.41,-1.021,-.216);
   cockpit(74.262,2.131,-L);
   put('locker',74.651,6.532,-L,'hide');
   put('bench',64.17,7.526,PI,'logE');
   put('locker',59.61,2.202,L,'hide');
   area(64.17,7.541,PI,()=>board('失联名单','ORISON   /   IN MEMORIAM',0,3.024,.09,2.44,.561));
   // Suspension columns and paired swivel seats. Keep the centreline open.
   for(let s of [-1,1]){
      let x=67.2+s*3.351;
      area(x,1.297,PI,()=>{
         disc(0,.31,0,.221,.576,gun,12,0);disc(0,.09,0,.66,.172,steel,18,0);
         box(0,.625,0,.89,.173,.817,gun);ell(0,.747,0,.474,.116,.388,0x995d40,velvet);
         box(0,1.158,-.372,.933,1.113,.189,gun,-.16);
         band(0,1.295,-.501,.797,.344,3,.172,PI);
         for(let i=0;i<6;i++)ell(0,.869+i*.135,-.193-i*.024,.411,.112,.13,0xb6794d,velvet);
         for(let n of [-1,1]){
           box(n*.419,.814,0,.073,.359,.062,steel);box(n*.419,1.033,.034,.131,.078,.578,gun)
         }
      });
      obstacle(x,1.297,1,.917);
      area(67.2+s*4.413,4.478,0,()=>{
          disc(0,3.974,0,.49,7.935,gun,16,0);
          for(let h of [.318,2.131,4.86,7.277]){
             disc(0,h,0,.681,.23,steel,16,0);
             disc(0,h+.157,0,.668,.063,ice,16,0,0,glint)
          }
          for(let i=0;i<6;i++){
            const a=i*PI/3;pipe([.304*sin(a),.063,.304*cos(a)],[.304*sin(a),7.74,.304*cos(a)],.041,i===0?red:brass)
          }
      },{sky:true});
      obstacle(67.2+s*4.413,4.478,.708,.708)
   }
   // A projected range globe made of nested gimbals and a rotating radar plane.
   area(67.2,5.399,0,()=>{
      for(let j=0;j<5;j++)disc(0,.102+j*.183,0,2.76-j*.147,.192,j%2?alloy:gun,32,0);
      disc(0,.939,0,2.039,.037,0x235357,40,0);
      for(let i=0;i<5;i++)ring(0,.966,0,.167+i*.196,.011,ice,L,0,glint,48);
      for(let i=0;i<16;i++){
        let a=tau*i/16,x=1.125*sin(a),z=1.125*cos(a);
        box(x,.829,z,.143,.057,.116,i%4===0?sun:ice,0,a,0,glint);
      }
      for(let i=0;i<3;i++)ring(0,2.246,0,1.154+i*.094,.035,alloy,i*.914,i*1.04,M,72);
   },{sky:true});
   obstacle(67.2,5.399,2.367,2.367);
   const globe=new T.Group();scene.add(globe);globe.position.set(67.2,2.246,5.399);
   const mat=new T.MeshBasicMaterial({color:0x58d9e1,transparent:true,opacity:.26,depthWrite:false,wireframe:true,blending:T.AdditiveBlending});
   globe.add(new T.Mesh(new T.IcosahedronGeometry(.832,4),mat));
   const line=new T.Mesh(new T.RingGeometry(.96,.972,80),new T.MeshBasicMaterial({color:0xeab78a,side:T.DoubleSide}));
   line.rotation.x=1.34;globe.add(line);
   const contact=new T.Mesh(new T.SphereGeometry(.089,12,9),new T.MeshBasicMaterial({color:0xff5123}));contact.position.x=.971;globe.add(contact);
   hooks.push(({t})=>{globe.rotation.y=t*.42;globe.rotation.z=.25+.18*sin(t*.53)});
   light(67.2,2.136,5.399,0x70cfea,6,5.16,.16,'desk');
   // Radio reflector on the weather deck, beyond the glazing.
   area(68.422,-12.9,-.24,()=>{
      disc(0,1.1,0,2.567,6.211,gun,36,0);
      for(let h of [1.86,2.36,3.19,4.11])disc(0,h,0,3.021,.221,h===3.19?ochre:alloy,36,0);
      for(let i=0;i<12;i++){
         let x=sin(i*PI/6)*1.469,z=cos(i*PI/6)*1.469;
         pipe([x,-.235,z],[x,3.751,z],.097,steel)
      }
      for(let s of [-1,1]){
        rail([s*.724,3.211,.307],[s*2.617,6.85,-.26],.53,alloy,.452,2);
        rail([s*.812,3.211,-.951],[s*2.617,6.85,-.26],.31,gun);
        disc(s*2.49,6.68,-.21,1.512,.427,gun,32,L,L);
        disc(s*2.63,6.68,-.21,1.264,.357,steel,32,L,L);
      }
      const plate=new T.SphereGeometry(6.523,48,19,0,tau,.0,.804);
      mesh(plate,M,trans(0,12.123,2.863,-.493,0,PI),0x889099);
      for(let i=0;i<5;i++){
        let a=.148+i*.164,r=6.54*sin(a),d=6.54*cos(a);
        ring(0,12.123-d*cos(.493),2.863+d*sin(.493),r,.058,i===4?steel:gun,L-.493,0,M,72)
      }
      for(let i=0;i<20;i++){
        let a=i*PI/10;const p=[];
        for(let j=0;j<=5;j++){
           let u=.161*j,r=6.626*sin(u),d=6.626*cos(u);
           p.push([sin(a)*r,12.123-d*cos(.493)+cos(a)*r*sin(.493),2.863+d*sin(.493)+cos(a)*r*cos(.493)])
        }
        cable(p,.053,alloy);
        if(i%5===0)rail(p[5],[0,10.56,3.79],.094,alloy)
      }
      disc(0,10.553,3.82,.833,.894,ochre,24,-.493);
    },{sky:true});
   light(67.268,5.83,-6.877,0x77baff,87,14,.01,'sky');
 }

 // Frosted transfer caskets. Construct the restraint, recess and little
 // condensation trails separately from the curved glass.
 function casket(x,z,a,index){
    area(x,z,a,()=>{
       box(0,1.753,-.251,1.477,3.532,.855,gun);
       for(let s of [-1,1]){
         box(s*.734,1.632,.273,.156,3.217,.765,alloy);
         band(s*.734,1.672,.659,.129,2.59,1);
         for(const y of [.553,2.748])box(s*.712,y,.503,.252,.224,.434,steel);
         cable([[s*.63,3.011,.392],[s*.76,2.931,.771],[s*.526,2.26,.764],[s*.498,1.372,.714],[s*.639,1.113,.639]],.035,s===1?leaf:gun);
         for(let n=0;n<4;n++)disc(.721*s,1.163+n*.379,.699,.067,.092,gun,6)
       }
       box(0,.386,.227,1.481,.772,1.224,alloy);
       band(0,.376,.848,1.315,.431,3);band(0,.644,.848,1.231,.08,2);
       box(0,2.986,.227,1.387,.708,1.094,gun,-.146);
       lamp(0,2.734,.781,1.018,index===4?0xff5726:0x66eaca,-.3);
       box(.0,1.681,.251,1.248,2.041,.23,blk);
       // Recessed headrest, couplings and empty emergency suit.
       ell(0,2.224,.399,.33,.362,.13,gun);
       ell(0,1.59,.378,.402,.608,.184,index===4?0x7e5338:0x23363e,velvet);
       for(let s of [-1,1]){
          pipe([s*.339,2.048,.516],[s*.041,1.157,.577],.036,blk);
          box(s*.434,1.72,.501,.047,1.646,.062,leaf);
          box(s*.433,1.82,.536,.014,.898,.024,index===4?sun:ice,0,0,0,glint)
       }
       if(index!==4){
          const shell=new T.CylinderGeometry(.598,.598,1.933,20,1,true,-1.486,2.972);
          mesh(shell,glass,trans(0,1.702,.441).scale(V(1,1,.546)),0x96e5ed);
          for(let k=0;k<11;k++){
              let x=rand()*.968-.484,y=rand()*.744+1.797;
              let z=.448+.328*Math.sqrt(max(.0,1-x*x/.357));
              ell(x,y,z,.0043,.018+rand()*.061,.004,ice,M)
          }
       }else{
          const shard=new T.BufferGeometry();
          let pts=[],tex=[];
          for(let s of [-1,1])for(let j=0;j<14;j++){
             let x=s*.623,y=.731+j*.133;
             pts.push(x,y,.533,x,y+.137,.529,x-s*(.05+rand()*.236),y+rand()*.194,.72);
             tex.push(0,0,0,1,1,0)
          }
          shard.setAttribute('position',new T.Float32BufferAttribute(pts,3));shard.setAttribute('uv',new T.Float32BufferAttribute(tex,2));shard.computeVertexNormals();mesh(shard,glass,trans(),ice);
          cable([[-.39,1.891,.642],[-.07,1.742,.934],[.362,.721,1.183],[.44,.048,1.361],[.14,.029,2.319]],.039,0x572419);
          for(let j=0;j<32;j++)box(rand()*1.791-.815,.017,1.03+rand()*1.96,rand()*.141+.032,.016,rand()*.08+.043,ice,.07,rand()*6,.0,glass);
       }
       board('C  /  '+String(index).padStart(2,'0'),index===4?'EMPTY  •  CHECK SEAL':'LOW  TEMP    77 K',0,3.133,.827,.958,.333,0,index===4?'#ff7134':blue);
       for(let sx of [-.42,.42]){
          pipe([sx,3.202,-.2],[sx,4.812,-.2],.123,steel);
          pipe([sx,3.633,-.2],[sx,3.85,-.2],.143,leaf)
       }
    });
    let turned=abs(sin(a))>.5;
    obstacle(x+.074*sin(a),z+.074*cos(a),turned?1.53:1.627,turned?1.627:1.53);
    if(index%2===0){
      mist.push({x:x+sin(a)*1.34,z:z+cos(a)*1.34});
      light(x+sin(a)*1.266,2.515,z+cos(a)*1.266,index===4?0xff5227:0x7de4ef,4.3,4.244,.0,'desk');
    }
 }
 const glass=new T.MeshStandardMaterial({color:0xa3d6da,map:img.alloy,transparent:true,opacity:.409,metalness:.48,roughness:.154,side:T.DoubleSide,depthWrite:false});
 function regulator(id,x,z,rot,c,name,sub){
   area(x,z,rot,()=>{
     box(0,1.626,-.101,2.302,3.231,.466,gun);
     pane(0,1.827,.137,2.212,2.549,0xa9a7a2,rack);
     for(let s of [-1,1]){
       pipe([s*.82,.19,.333],[s*.82,3.047,.333],.134,c);
       for(let y of [.23,.821,1.441,2.18,2.84]){
         pipe([s*.82,y,.333],[s*.82,y+.094,.333],.177,alloy);
         box(s*.818,y+.044,.527,.103,.085,.105,brass)
       }
       box(1.116*s,1.552,.271,.109,2.944,.728,alloy);band(1.116*s,1.563,.643,.096,2.738,2);
     }
     box(0,1.63,.212,1.231,1.719,.578,alloy);
     box(0,1.526,.501,1.194,1.432,.061,blk);
     fasteners(0,1.527,.549,1.131,1.361);
     disc(0,1.415,.593,1.033,.173,gun,36);
     disc(0,1.415,.728,.794,.233,c,32);
     ring(0,1.415,.863,.297,.049,steel,0,0,M,32);
     disc(0,1.415,.953,.336,.327,brass);
     for(let i=0;i<8;i++)disc(.429*cos(i*PI/4),1.415+.429*sin(i*PI/4),.706,.079,.114,steel,6);
     board(name,sub,0,2.83,.32,1.311,.546,0,c===red?ink:blue);
     for(let n=0;n<3;n++){
        let x=(n-1)*.315;
        disc(x,2.272,.631,.291,.145,gun,18);
        disc(x,2.272,.714,.228,.053,cream,20);
        box(x,2.272,.756,.016,.181,.026,red,0,0,n*.45-.35)
     }
     lamp(0,3.213,.521,1.994,c===red?sun:ice,L);
   });
   area(x+sin(rot)*1.144,z+cos(rot)*1.144,rot,()=>{
      ring(0,0,0,.419,.04,c,0,0,M,48);
      for(let i=0;i<5;i++){
         let a=i*.4*PI;
         pipe([0,0,0],[.407*sin(a),.407*cos(a),0],.031,c);
         disc(.404*sin(a),.404*cos(a),0,.079,.102,steel,8)
      }
      disc(0,0,.016,.204,.176,c,16);disc(0,0,.136,.119,.128,steel,6);
      disc(0,.412,.127,.078,.257,gun,10);disc(0,.412,.246,.093,.07,cream,12);
      box(0,-.412,.053,.117,.044,.022,0xffd887,0,0,0,glint)
   },{detail:true});
   let anchor=cells[cells.length-1].root;
   const xx=x+sin(rot)*1.144,zz=z+cos(rot)*1.144;
   // Chunk geometry has world-space positions. Offset the pivot back to the wheel.
   for(const o of anchor.children)o.geometry.applyMatrix4(trans(xx,0,zz,0,rot).invert());
   anchor.position.set(xx,1.415,zz);anchor.rotation.order='YXZ';anchor.rotation.y=rot;
   const bar=new T.Mesh(new T.BoxGeometry(1.127,.054,.067),new T.MeshBasicMaterial({color:0xff9127}));
   bar.position.set(x+sin(rot)*.58,2.526,z+cos(rot)*.58);bar.rotation.y=rot;scene.add(bar);
   hooks.push(({t})=>{
      let q=story.taken.has(id)?1:story.progress[id]||0;
      anchor.rotation.z=q*PI*-3.52;
      bar.material.color.setHex(q>=1?sign:sun).multiplyScalar(q>=1?1.35:1.32+.41*sin(t*4.1));
      bar.scale.x=.14+.86*q
   });
   const seeds=new Float32Array(144*3);
   for(let i=0;i<seeds.length;i++)seeds[i]=.5+.5*sin(i*100.682+i*i*.733);
   const jetGeo=new T.BufferGeometry();jetGeo.setAttribute('position',new T.BufferAttribute(seeds,3));
   const steam=new T.Points(jetGeo,new T.ShaderMaterial({
     uniforms:{uAge:{value:0},noiseMap:{value:img.alloy},tone:{value:new T.Color(id==='heat'?0xffdeba:0xb7ebff)}},
     transparent:true,depthWrite:false,blending:T.NormalBlending,
     vertexShader:`uniform float uAge;varying float vFade;varying vec2 shift;
       void main(){
          float s=position.x>.5?1.:-1.;float life=fract(position.z+uAge*.88);
          float gate=smoothstep(.0,.12,uAge)*(1.-smoothstep(1.72,2.69,uAge));
          vec3 p=vec3(s*(.83+life*(.79+position.y*2.14)),.86+life*1.12,.57+life*(1.22+abs(position.x-.5)*4.7));
          p.y+=life*(position.y-.65)*1.76+.141*sin(position.z*27.+uAge*8.);
          shift=position.xy+vec2(.107*uAge,.219*life);
          vec4 q=modelViewMatrix*vec4(p,1.);
          vFade=sin(life*3.14159)*gate*.25*smoothstep(.23,1.5,-q.z);
          gl_Position=projectionMatrix*q;
          gl_PointSize=clamp((126.+life*511.)/max(.12,-q.z),2.,415.);
       }`,
     fragmentShader:`varying float vFade;varying vec2 shift;uniform sampler2D noiseMap;uniform vec3 tone;
       void main(){
         vec2 q=gl_PointCoord-.5;
         float d=max(0.,1.-4.*dot(q,q));
         float gas=texture2D(noiseMap,q*.22+shift).r;
         gl_FragColor=vec4(tone,vFade*d*d*(.16+1.8*gas));
       }`}));
   steam.position.set(x,0,z);steam.rotation.y=rot;steam.frustumCulled=false;steam.visible=false;scene.add(steam);
   hooks.push(({t})=>{
      const dt=t-(story.jet?.at||0);
      steam.visible=story.jet?.id===id&&dt>=0&&dt<2.7;
      if(steam.visible)steam.material.uniforms.uAge.value=dt
   });
   const k=abs(sin(rot))>.5;obstacle(x+.426*sin(rot),z+.426*cos(rot),k?1.73:2.349,k?2.349:1.73);
   post(id,x,z,rot,1.21);light(x+1.223*sin(rot),2.949,z+1.223*cos(rot),c===red?0xffb65f:0x71eeff,9.6,5.9,0,'desk');
 }
 // The relay station. The removable power cartridges are on a live rack,
 // with an independent readout and a variable-duty cooling fan.
 function workshop(){
   const x=46.834,z=11.317,a=-L;
   const baseCanvas=document.createElement('canvas');baseCanvas.width=576;baseCanvas.height=272;
   const tex=new T.CanvasTexture(baseCanvas);tex.colorSpace=T.SRGBColorSpace;tex.anisotropy=4;
   const g=baseCanvas.getContext('2d'),screen=new T.MeshBasicMaterial({map:tex,color:0xffffff});
   let last=-12;
   hooks.push(({t})=>{
     if(story.camera&&hypot(story.camera.x-x,story.camera.z-z)>14||t>last&&t-last<.13)return;
     last=t;
     g.fillStyle='#04191b';g.fillRect(0,0,576,272);
     g.fillStyle='#183637';g.fillRect(0,0,576,53);
     g.font='bold 24px Consolas,Microsoft YaHei';g.fillStyle='#a6e8db';g.fillText('R-17   /   LIFE SUPPORT',19,36);
     g.font='bold 42px Microsoft YaHei';g.fillStyle='#e9d7ad';
     g.fillText(story.gear?'外设已连接':'备用模组',22,121);
     g.fillStyle='#89e3d4';g.font='24px Microsoft YaHei';
     const v=story.logs?.size||0;
     g.fillText(story.gear?'配额用尽':v>=2?'权限通过':'需要两份船员记录',24,165);
     for(let i=0;i<24;i++){
        let h=7+18*(.87+.4*sin(t*3.716+i*.3))*(1+.67*sin(i*.71+t*3.4));
        g.fillStyle=i>19?'#eda463':'#81cdc2';g.fillRect(24+i*12,238-h,7,h)
     }
     for(let i=0;i<34;i++){
        const t0=i*6.28/34;
        g.lineWidth=i%5?3:6;g.beginPath();
        g.moveTo(446+77*cos(t0),161+77*sin(t0));g.lineTo(446+92*cos(t0),161+92*sin(t0));
        g.strokeStyle=i>25?'#e8ad61':'#79dcc5';g.stroke()
     }
     g.font='bold 47px Consolas';g.fillText('0'+v,418,173);
     g.font='17px Consolas';g.fillText('LOGS',429,199);
     tex.needsUpdate=true
   });
   area(x,z,a,()=>{
     box(0,1.612,-.164,3.041,3.17,.773,gun);
     for(let s of [-1,1]){
       box(s*1.428,1.617,.292,.191,3.121,.217,alloy);
       band(s*1.426,1.62,.405,.118,2.89,2);
       box(s*.961,.73,.308,.339,1.109,.317,gun);
       for(let y of [.386,.681,.972]){
         box(s*.961,y,.472,.32,.276,.021,steel);
         disc(s*.961,y,.49,.217,.023,blk,18);
         disc(s*.961,y,.509,.055,.061,brass,12);
         for(let k=0;k<7;k++){
           let ang=k*6.283/7;
           box(s*.961+.064*cos(ang),y+.064*sin(ang),.517,.066,.032,.01,alloy,0,0,ang+.41)
         }
         ring(s*.961,y,.532,.078,.007,steel)
       }
       pipe([s*1.251,.18,.407],[s*1.251,2.95,.407],.041,brass);
       for(let i=0;i<7;i++)box(1.251*s,.26+.421*i,.417,.147,.046,.142,steel);
       for(let n=0;n<3;n++){
         let u=.874*s+.062*s*n;
         cable([[u,1.981,.548],[u+s*.11,1.654,.596],[u+s*.129,1.316,.685],[.584*s,1.109,.486]],.025,n===0?red:n===1?leaf:blk)
       }
     }
     box(0,1.962,.292,1.902,1.061,.358,alloy);
     box(0,1.96,.51,1.873,1.021,.092,blk);
     fasteners(0,1.96,.579,1.82,.957);
     pane(0,1.984,.561,1.69,.795,0xffffff,screen);
     box(0,1.467,.598,1.863,.046,.041,steel);
     board('中继站　 /　 装备改装','MAINTENANCE    •    SUIT    R–17',0,2.838,.34,1.881,.47,0,blue);
     box(0,.754,.356,1.363,1.191,.402,blk);
     box(0,1.123,.642,1.768,.122,.434,steel);
     for(let n=0;n<4;n++)for(let i=0;i<17;i++)box(-.65+i*.084,1.204,.536+n*.077,.063,.042,.056,i===16?rust:n===3?gun:blk);
     box(0,.079,.377,2.566,.158,.642,gun);
     lamp(0,3.212,.501,1.895,ice,L)
   });
   for(let j=0;j<3;j++){
      const id=['pulse','silent','relay'][j],v=(j-1)*.402;
      const col=[sun,ice,0xff6b35][j];
      area(x,z,a,()=>{
         box(v,.608,.474,.368,.861,.24,alloy);
         disc(v,.661,.644,.292,.124,gun,24);
         ring(v,.66,.718,.139,.015,brass);
         disc(v,.66,.72,.178,.011,col,22,1.57,0,glint);
         for(let y of [.352,.369,.386,.403,.42])box(v,y,.598,.274,.011,.032,blk);
         box(v,.934,.607,.26,.058,.064,0xfeaf4c,0,0,0,glint);
      });
      let rack=cells[cells.length-1].root;
      hooks.push(()=>{rack.visible=story.gear!==id&&(!story.camera||hypot(story.camera.x-x,story.camera.z-z)<19)})
   }
   obstacle(x-.141,z,1.457,3.044);post('workshop',x,z,a,.829);
   light(x-1.14,2.372,z,0x94eade,6.94,4.8,.03,'desk');
 }
 function plant(){
    for(let i=0;i<3;i++)casket(54.33+i*1.823,14.971,0,1+i);
    for(let i=0;i<3;i++)casket(65.31+i*1.921,18.71,PI,4+i);
    casket(74.641,16.61,-L,7);casket(74.633,19.22,-L,8);
    regulator('cold',67.21,14.674,0,leaf,'06   /   低温阀','V–1     •     NITROGEN');
    regulator('heat',45.183,35.678,PI,red,'07   /   回流阀','V–2     •     RETURN');
    put('locker',42.819,18.431,L,'hide');put('locker',53.97,22.854,L,'hide');
    put('locker',74.707,12.126,-L,'hide');put('locker',42.858,27.71,L,'hide');
    put('locker',63.288,30.11,PI,'hide');
    put('bench',56.057,24.445,PI,'logF');
    put('bench',49.484,26.158,0,'cache');
    put('crate',52.013,29.352,-.129);
    put('crate',42.714,11.396,.163);
    area(61.499,15.6,.0,()=>{
        for(let s of [-1,1]){
           pipe([s*1.927,4.376,-1.3],[s*1.927,4.376,3.47],.178,steel);
           rail([s*1.927,4.376,-1.3],[s*2.247,2.55,1.069],.156,alloy);
        }
        board('低 温 保 全','06     /     CRYOGENICS',0,4.139,.55,3.03,.635,0,blue);
        lamp(0,3.791,.31,2.93,0x71d9de,L)
    });
    for(let j=0;j<2;j++){
      const x=48.246+j*2.828,z=35.074;
      area(x,z,PI,()=>{
         disc(0,1.773,0,1.987,3.531,alloy,28,0);
         for(let h of [.282,.743,2.873,3.481]){
            disc(0,h,0,2.127,.153,gun,28,0);disc(0,h+.119,0,2.096,.076,brass,28,0)
         }
         for(let k=0;k<15;k++){
            let a=tau*k/15,u=sin(a)*1.139,v=cos(a)*1.139;
            pipe([u,.731,v],[u,2.932,v],.084,k%3===0?red:brass);
            pipe([u,.919,v],[u,1.121,v],.103,steel)
         }
         disc(0,1.931,1.103,1.153,.491,gun,28);
         disc(0,1.931,1.371,.852,.071,blk,32);
         ring(0,1.931,1.439,.443,.049,steel);
         ring(0,1.931,1.466,.39,.016,0xfa6932,0,0,glint,32);
         for(let n=-2;n<=2;n++)box(n*.137,1.931,1.49,.029,.627,.061,gun);
         lamp(0,3.21,1.11,1.322,0xff5927,.436)
      });
      obstacle(x,z-.176,2.398,2.657);mist.push({x,z:z-1.025});
      light(x,2.065,z-1.591,0xff8137,8,4.344,.16,'desk');
      const rotor=new T.Mesh(new T.CylinderGeometry(.369,.369,.038,24),new T.MeshBasicMaterial({color:0x40251a}));
      rotor.position.set(x,1.93,z-1.419);rotor.rotation.x=L;scene.add(rotor);
      const blade=new T.BoxGeometry(.092,.073,.66);
      for(let i=0;i<3;i++){let petal=new T.Mesh(blade,new T.MeshBasicMaterial({color:0xb26135}));petal.rotation.y=i*PI/3;rotor.add(petal)}
      hooks.push(({dt})=>{rotor.rotation.y+=dt*(story.taken.has('heat')?1.06:6.32)})
    }
    for(let i=0;i<5;i++){
       area(39.2+i*S,33.6,L,()=>{
         for(let q=0;q<2;q++){
            pipe([1.742+q*.32,3.41,-D],[1.742+q*.32,3.41,D],.135,q?gun:red);
            for(let z of [-1.02,1.37])pipe([1.742+q*.32,3.41,z],[1.742+q*.32,3.41,z+.125],.171,alloy)
         }
       })
    }
 }

 function choir(){
   // The receiver grew around the isolation chamber. Hollow support ribs
   // surround a pulsating membrane and a bank of analogue recording drives.
   const heart=new T.Group();heart.position.set(67.37,2.497,30.928);scene.add(heart);
   const film=new T.MeshStandardMaterial({color:0x8f3b20,map:img.bone,bumpMap:img.bone,bumpScale:.037,metalness:.186,roughness:.265,emissive:0xd6420f,emissiveMap:img.bone});
   const tissue=new T.MeshStandardMaterial({color:0x56271b,map:img.bone,bumpMap:img.bone,bumpScale:.064,roughness:.228,metalness:.292,vertexColors:true,side:T.DoubleSide});
   const bark=new T.MeshStandardMaterial({color:0x453430,map:img.bone,bumpMap:img.bone,bumpScale:.049,roughness:.34,metalness:.42,vertexColors:true});
   const knot=new T.IcosahedronGeometry(1,14),v=knot.attributes.position;
   for(let j=0;j<v.count;j++){
      let x=v.getX(j),y=v.getY(j),z=v.getZ(j);
      const q=1+.082*sin(11*y+4*z)*cos(x*4.1)+.086*cos(6*x-3*y)+.034*sin(31*z+12*y);
      v.setXYZ(j,q*x*1.048,q*y*1.333,q*z*.987)
   }
   knot.computeVertexNormals();
   const core=new T.Mesh(knot,film);heart.add(core);core.castShadow=true;core.receiveShadow=true;
   const pitch=v=>max(0,sin(v));
   hooks.push(({t})=>{
     const stopped=story.taken.has('seal'),p=stopped?0:pow(pitch(t*4.6),4)+.319*pow(pitch(t*4.6-1.67),8);
     film.emissiveIntensity=stopped?.012:.479+p*1.43;
     const c=stopped?.733:1+.105*p;
     heart.scale.set(c,.93+.055*p,c*.972);heart.rotation.z=.06*sin(t*.93)*c;
     heart.visible=!story.camera||story.camera.x>40.1
   });
   area(67.37,30.928,0,()=>{
      disc(0,.206,0,4.292,.421,gun,44,0);
      disc(0,.464,0,3.898,.164,brass,40,0);
      ring(0,.559,0,1.761,.044,0xdb5026,L,0,glint,56);
      ring(0,.634,0,1.697,.116,gun,L,0,M,56);
      disc(0,5.769,0,4.003,1.784,gun,44,0);
      disc(0,4.879,0,3.732,.236,alloy,40,0);
      for(let i=0;i<16;i++){
         const a=i*tau/16,u=cos(a),v=sin(a),r=.93+.76*rand();
         pipe([u*1.86,.562,v*1.86],[u*1.86,1.174,v*1.86],.109,alloy);
         const points=[[u*1.842,.312,v*1.842],[u*r,1.536,v*r],[u*(1.021+rand()*.295),2.561,v*1.147],[u*r,3.941,v*r],[u*1.579,5.068,v*1.579]];
         const curve=new T.CatmullRomCurve3(points.map(q=>V(...q)));
         mesh(new T.TubeGeometry(curve,18,.084+.069*rand(),7),i%3?bark:tissue,trans(),0xf5d4b5,1.8,1.5);
         for(let n=0;n<9;n++){
            let p=curve.getPoint(.108+n*.101),scale=.05+.096*rand();
            ell(p.x,p.y,p.z,scale,.225,scale,i%3?0xcfbfb0:0xf4bfa6,tissue,u*.28,-a,v*.317)
         }
         if(i%2===0)pipe([u*1.95,4.5,v*1.95],[u*2.072,1.693,v*2.072],.065,alloy);
         for(let k=0;k<2;k++){
            let e=1.883+1.861*rand();
            cable([[u*.753,1.27,v*.751],[u*1.613,.683,v*1.613],[u*2.16,.13,v*2.166],[u*e+.25,.05,v*e],[u*(e+1.141),.031,v*(e+1.14)]],.027+rand()*.044,0xdbc285,tissue)
         }
      }
      for(let i=0;i<14;i++){
         let a=rand()*tau,x=cos(a),z=sin(a);
         cable([[x*1.32,4.77,z*1.32],[x*2.02,5.1,z*2.17],[x*3,4.17,z*3],[x*4.453,5.96,z*4.456]],rand()*.077+.024,i%2?gun:brass)
      }
      for(let i=0;i<6;i++)ring(0,4.658-.153*i,0,1.6-.089*i,.068,i%2?gun:steel,L,0,M,44);
   },{name:'ISOLATION'});
   light(67.37,2.718,30.942,0xff6028,33.7,7.6,.07,'heart');
   for(let n of [-1,1]){light(67.372+n*2.89,1.321,30.921,0xdd4829,4.2,4.86,.186,'heart');mist.push({x:67.37+2.548*n,z:31.2})}
   obstacle(67.37,30.928,4.123,4.167);
   area(72.927,35.23,PI,()=>{
      for(let s of [-1,1]){
         box(1.392*s,1.417,0,.918,2.89,.961,gun);pane(1.392*s,1.511,.498,.856,2.601,0xad9576,rack,0,0,1,2);
         for(let j=0;j<4;j++){
            box(1.382*s,.621+j*.491,.556,.76,.324,.119,blk);
            for(let n=0;n<6;n++)box(1.382*s-.29+n*.113,.664+j*.491,.633,.056,.133,.059,j===1||n===3?sun:red,0,0,0,(n+j)%2?M:glint)
         }
         cable([[1.463*s,.47,.619],[1.117*s,.291,1.037],[.644*s,.044,1.661],[.102*s,.057,1.428]],.051,rust);
      }
      for(let k=0;k<3;k++){
        let h=1.28+k*.815;
        for(let x of [-2.19,2.19])pipe([x,.156,0],[x,3.693,.13],.122,gun);
        if(k===2)lamp(0,h+.276,0,1.391,sun,L)
      }
      board('08    /    隔离控制','DISTRESS    BEACON     •     QUARANTINE',0,2.754,.121,2.533,.561);
   });
   put('terminal',72.927,35.16,PI,'seal');
   obstacle(72.927,35.23,3.811,1.102);
   put('locker',59.581,32.941,L,'hide');
   put('bench',74.638,28.377,-L,'logG');
   area(62.236,25.424,0,()=>board('隔离井    /    08','DO NOT ANSWER',-.362,3.918,.054,2.287,.552,0,'#ff9563'));
 }
 function build(){
    gates();quarters();bridge();plant();choir();personal();workshop()
 }
 return {signs,lid,side,rib,zone,build}
}


// --- hull.js ---
function buildOrison(T,scene,img){
 const S=5.6,D=2.8,H=4.2,{sin,cos,PI,abs}=Math,V=(...p)=>new T.Vector3(...p);
 const plan=['.......','..#.#..','.##.##.','.......','.##.##.','.##.#..','.......'];
 // The starboard wing sits beyond three pressure doors on the same physical deck.
 const extension=['.......','#..#...','#.##.#.','.......','#.#..#.','#..#...','.......'];
 for(let j=0;j<7;j++)plan[j]+=extension[j];
 const minI=-3;
 const valid=(i,j)=>i<0?(i>=minI&&j>=2&&j<=6&&(i===-3||j===2||j===6)):plan[j]?.[i]==='.';
 const solids=[],objects=[],sources=[],portals=[],signs=[],mist=[],cells=[],hooks=[],skins=[];
 let seed=430;
 const rnd=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296);
 const props=shipProps(T);
 function surface(map,rough,metal,bump){
   return new T.MeshStandardMaterial({map,bumpMap:map,bumpScale:bump,roughness:rough,metalness:metal,vertexColors:true,side:T.DoubleSide});
 }
 const M=surface(img.alloy,.455,.5,.032),wall=surface(img.bulkhead,.58,.28,.092),grating=surface(img.deck,.43,.46,.055),floor=surface(img.plates,.36,.36,.05),
 trim=surface(img.trims,.46,.49,.05),rack=surface(img.manifold,.51,.36,.075),
 bright=new T.MeshBasicMaterial({vertexColors:true}),glint=new T.MeshBasicMaterial({vertexColors:true});
 const soot=0x242931,rubber=0x121419,metal=0x62686a,steel=0x8f9592,ivory=0xd0cbb8,amber=0xd68032,red=0x8e3525;
 let brush=new Map(),base=new T.Matrix4(),batch;
 const trans=(x=0,y=0,z=0,a=0,b=0,c=0)=>new T.Matrix4().makeRotationFromEuler(new T.Euler(a,b,c,'YXZ')).setPosition(x,y,z);
 function within(x,y,z,yaw,fn){let old=base;base=base.clone().multiply(trans(x,y,z,0,yaw));fn();base=old}
 function mesh(g,m,t,col=0xffffff,uvx=1,uvy=1,tx=0,ty=0,turn=false){
    let buf=brush.get(m);if(!buf){buf={pos:[],uv:[],nor:[],color:[],idx:[]};brush.set(m,buf)}
    let mat=base.clone().multiply(t),mm=new T.Matrix3().getNormalMatrix(mat),c=new T.Color(col);
    const {position:q,normal:n,uv:uv}=g.attributes,ofs=buf.pos.length/3,p=V();
    for(let i=0;i<q.count;i++){
      p.fromBufferAttribute(q,i).applyMatrix4(mat);buf.pos.push(p.x,p.y,p.z);
      p.fromBufferAttribute(n,i).applyMatrix3(mm).normalize();buf.nor.push(p.x,p.y,p.z);
      buf.color.push(c.r,c.g,c.b);buf.uv.push((turn?uv.getY(i):uv.getX(i))*uvx+tx,(turn?1-uv.getX(i):uv.getY(i))*uvy+ty)
    }
    if(g.index)for(let k of g.index.array)buf.idx.push(k+ofs);else for(let i=0;i<q.count;i++)buf.idx.push(i+ofs)
 }
 const cube=new T.BoxGeometry(),plane=new T.PlaneGeometry(),barrel=new T.CylinderGeometry(1,1,1,10);
 function box(x,y,z,w,h,d,c=metal,a=0,b=0,f=0,m=M){mesh(cube,m,trans(x,y,z,a,b,f).scale(V(w,h,d)),c)}
 function pane(x,y,z,w,h,c,m,a=0,b=0,u=1,v=1){
   const t=trans(x,y,z,a,b);
   if(m===wall&&a===0&&v===1&&h>4&&h<4.24&&abs(w/u-2.8)<.01){
      for(let i=0;i<u;i++)skins.push(base.clone().multiply(t).multiply(trans(w*((i+.5)/u-.5),0,0)).scale(V(w/u/2.8,h/4.11,1)));
   }
   mesh(plane,m,t.scale(V(w,h,1)),c,u,v)
 }
 function pipe(a,b,r,c=metal,m=M){
   let p=V(...a),q=V(...b),d=p.distanceTo(q);
   const quat=new T.Quaternion().setFromUnitVectors(V(0,1,0),q.clone().sub(p).normalize());
   mesh(barrel,m,new T.Matrix4().compose(p.lerp(q,.5),quat,V(r,d,r)),c)
 }
 function cable(points,r,c=soot,m=M){
   let curve=new T.CatmullRomCurve3(points.map(q=>V(...q)));
   mesh(new T.TubeGeometry(curve,points.length*4,r,6,false),m,new T.Matrix4(),c)
 }
 function flush(){
   for(let [mat,b] of brush){
     const g=new T.BufferGeometry();
     for(let [key,values,k] of [['position',b.pos,3],['normal',b.nor,3],['uv',b.uv,2],['color',b.color,3]])g.setAttribute(key,new T.Float32BufferAttribute(values,k));
     g.setIndex(b.idx);g.computeBoundingSphere();
     const item=new T.Mesh(g,mat);item.castShadow=item.receiveShadow=!!mat.isMeshStandardMaterial;
     batch.add(item)
   }
   brush.clear()
 }
 function obstacle(x,z,w,d,nav=true){solids.push({x,z,w:w*.5,d:d*.5,nav})}
 function light(x,y,z,color,power,reach,flicker=0,kind=''){
   sources.push({x,y,z,color,power,reach,flicker,kind});
 }
 function board(label,caption,x,y,z,width,height,angle=0,tone='#e8b975',paper=false){
   const sheet=document.createElement('canvas');sheet.width=768;sheet.height=Math.round(768*height/width);
   const g=sheet.getContext('2d'),w=sheet.width,h=sheet.height;
   g.fillStyle=paper?'#bda981':'#131b20';g.fillRect(0,0,w,h);
   g.fillStyle=tone;g.fillRect(0,0,21,h);
   g.strokeStyle='#aea99489';g.lineWidth=4;g.strokeRect(7,6,w-14,h-12);
   g.font='bold '+Math.round(h*(caption?.47:.59))+'px Arial,"Microsoft YaHei"';g.fillText(label,53,h*(caption?.54:.71),w-100);
   if(caption){
     g.fillStyle=paper?'#2c2424':'#ddd5be';g.font='bold '+Math.round(h*.193)+'px Consolas,monospace';g.fillText(caption,55,h*.84,w-104)
   }
   for(let i=0;i<3300;i++){g.fillStyle=rnd()>.5?'#04080950':'#aaa2833f';g.fillRect(w*rnd(),h*rnd(),rnd()*4+.25,rnd()*3+.5)}
   const map=new T.CanvasTexture(sheet);map.colorSpace=T.SRGBColorSpace;map.anisotropy=4;
   const m=new T.Mesh(new T.PlaneGeometry(width,height),new T.MeshStandardMaterial({map,emissiveMap:map,emissive:paper?0x222222:0xb6b6b6,roughness:.6}));
   m.position.set(x,y,z);m.rotation.y=angle;m.applyMatrix4(base);batch.add(m);
 }


 const exterior=new T.ShaderMaterial({side:T.DoubleSide,uniforms:{space:{value:img.orbit},dirt:{value:img.alloy}},
   vertexShader:`varying vec3 pp;varying vec2 st;
   void main(){st=uv;pp=(modelMatrix*vec4(position,1.)).xyz;gl_Position=projectionMatrix*viewMatrix*vec4(pp,1.);}`,
   fragmentShader:`
   varying vec2 st;varying vec3 pp;uniform sampler2D space,dirt;
   void main(){
    vec3 ray=normalize(pp-cameraPosition);
    float angle=atan(-ray.z,-ray.x);
    vec2 u=vec2(.580+(angle-.66)*.31,.55+(asin(ray.y)-.215)*.725);
    vec3 c=texture2D(space,u).rgb;
    float soil=texture2D(dirt,st*1.34).r;
    c=pow(c,vec3(1.96))*1.77;
    float a=dot(ray,normalize(vec3(-.789,.218,-.616)));
    c+=vec3(1.,.52,.19)*(.32*pow(max(a,0.),12.)+2.1*pow(max(a,0.),148.))*(.58+soil);
    c+=vec3(.053,.067,.097)*soil;
    gl_FragColor=vec4(c,1.);
    #include <colorspace_fragment>
   }`});
 const local=(x,y,z)=>V(x,y,z).applyMatrix4(base);
 function chunk(x,z,fn,opt={}){
    let last=batch;flush();
    batch=new T.Group();batch.name=opt.name||'shipyard';scene.add(batch);cells.push({root:batch,x,z,...opt});fn();flush();batch=last;
 }
 const yard=createShipyard({T,scene,img,S,D,H,V,mesh,box,pane,board,cable,pipe,within,trans,local,light,obstacle,objects,cells,chunk,valid,bright,glint,M,wall,floor,rack,trim,exterior,plane,cube,mist,hooks});
 const detail=installDetail({T,scene,img,S,D,H,V,mesh,box,pane,board,cable,pipe,within,trans,local,light,obstacle,objects,cells,chunk,valid,bright,glint,M,wall,floor,rack,trim,exterior,plane,cube,mist,hooks,yard});
 function panel(i,j,k,t){
    if(i===6&&j===6&&k===2){detail.doorLiner();return}
    detail.pipework(i,j,k,t);
    const tint=t==='lab'?0xf7fbef:t==='hold'?0x818789:t==='power'?0xa99c82:0xc6cece;
    for(let s of [-1,1])pane(s*1.4,1.97,0,2.8,4.11,tint,wall);
    for(let y of [.22,.34,3.36,3.55])pipe([-D,y,.11],[D,y,.11],y===3.55?.118:.064,y===.34||y===3.36?steel:soot);
    for(let x of [-2.64,-1.42,.04,1.42,2.68]){
       box(x,.26,.096,.11,.42,.22,metal);box(x,3.46,.11,.12,.55,.27,metal);
    }
    box(0,1.03,.049,S,.123,.09,soot);box(0,1.09,.099,S,.033,.02,t==='lab'?0x6aa8a1:amber);
    for(let x of [-2.68,2.68]){
       box(x,1.74,.14,.245,3.42,.3,metal);
       box(x,1.52,.29,.125,2.22,.04,soot);
       box(x,1.43,.32,.056,.24,.022,t==='lab'?0x86fff4:0xffb972,0,0,0,glint);
    }
    const wp=local(0,0,0);
    obstacle(wp.x,wp.z,k%2?.34:S,k%2?S:.34);
    if((t==='power'||t==='lab'||t==='vista')&&(i*3+j*7+k)%4===0){
      for(let z of [-.76,-.51,-.26])pipe([z,0,.21],[z,3.5,.21],.104,z===-.51?red:metal);
      for(let y of [.71,2.57])box(-.51,y,.23,.87,.12,.24,steel);
      box(.47,1.85,.1,.68,1.08,.26,metal);box(.47,1.85,.225,.59,.92,.05,soot);
      for(let n=0;n<10;n++)box(.47,1.59+n*.047,.254,.51,.023,.028,steel,-.4);
      for(let n=0;n<4;n++)box(.32+n*.082,2.18,.26,.048,.027,.024,n<2?0x87ffce:0xf15120,0,0,0,bright)
    }
 }


 function arch(strong,label='',sub='',rear='',tint='#ffc978'){
   let edge=strong?1.62:2.46;detail.ribs(strong,edge);
   for(let s of [-1,1]){
     const w=D-edge,x=s*(D+edge)/2;
     box(x,1.99,0,w,4.05,.33,metal);
     if(strong){
       for(let sz of [-1,1]){
         pane(x,1.73,sz*.17,w-.06,3.45,0xbdbaa9,wall,0,sz<0?PI:0);
         box(x,1.12,sz*.19,w-.02,.19,.055,amber);
         box(x,.32,sz*.19,w-.02,.46,.06,soot);
         for(let yy of [1.9,2.28])box(x,yy,sz*.215,w-.27,.038,.04,metal)
       }
       const pos=local(x,0,0);let vertical=abs(base.elements[0])<.5;
       obstacle(pos.x,pos.z,vertical?.43:w,vertical?w:.43)
     }
     box(s*edge,1.58,0,.22,3.27,.48,soot);
     box(s*edge,1.57,0,.113,3.15,.514,steel);
     for(let sz of [-1,1]){
       box(s*edge,1.83,sz*.267,.041,1.3,.016,soot);
       box(s*edge,2.21,sz*.28,.033,.41,.015,strong?0xffb253:0xeefeff,0,0,0,glint);
       for(let j=0;j<5;j++)box(s*edge,.57+.072*j,sz*.279,.119,.039,.022,j%2?soot:amber,0,0,.24)
     }
     for(let i=0;i<2;i++)box(s*(edge-.223+i*.044),strong?2.88:3.04,0,.24,.931,.508,i?metal:rubber,0,0,s*.78);
     box(s*(edge-.115),.13,0,.301,.46,.42,soot,0,0,s*-.74);
   }
   box(0,strong?3.72:3.89,0,5.62,strong?1.15:.739,.39,soot);
   box(0,strong?3.21:3.43,0,edge*2,.12,.57,steel);
   if(strong){
     box(0,.009,0,edge*2,.014,.46,metal);
     for(let r=-9;r<=9;r++)box(r*.149,.019,0,.074,.009,.32,r%2?amber:rubber,0,.38)
   }
   if(label)board(label,sub,0,3.64,.207,2.83,.63,0,tint);
   if(rear)board(rear,'ORISON    //    DECK 09',0,3.64,-.207,2.8,.63,PI);
 }
 function ceiling(i,j,t){
    pane(0,.0,0,S+.003,S+.003,0xadaeb0,(i===3&&j!==3||j===3&&i!==0||i===6&&j===2)?grating:floor,-PI/2,0,2,2);
    if(i===0&&j>=2){yard.eave(j);return}
    pane(0,H,0,S+.02,S+.02,0x656d72,wall,PI/2,0,2,2);
    for(let s of [-1,1]){
      for(let q=0;q<4;q++){
        let x=(1.21+.285*q)*s;
        pipe([x,3.91,-D],[x,3.91,D],q===2?.139:.115,[metal,soot,q===2&&s<0?red:steel,metal][q]);
        for(let z of [-1.46,1.46])pipe([x,3.91,z],[x,3.91,z+.09],.16,soot)
      }
      box(s*.76,3.98,0,.084,.36,S,soot);
      if(t!=='lab'&&t!=='power'&&t!=='hold'){
        box(s*1.64,.007,0,.12,.012,S,amber);
        box(s*1.76,.007,0,.047,.012,S,steel)
      }
    }
    for(let z of [-1.42,1.42])box(0,3.74,z,S,.1,.134,metal);
    const code=(i*3+j*7)%5,lab=t==='lab',em=code===2||t==='power'||t==='escape';
    box(0,3.94,0,1.26,.37,3.27,soot);box(0,3.72,0,1.15,.14,3,steel);
    box(0,3.65,0,.97,.085,2.77,rubber);
    for(let x of [-.28,0,.28])box(x,3.595,0,.201,.039,2.53,em?0xff7041:lab?0xddffff:0xb2efff,0,0,0,(code===4&&!lab)?M:bright);
    for(let z=-1.35;z<1.4;z+=.45)box(0,3.56,z,1.08,.038,.045,soot);
    if(code!==4||lab)light(i*S,3.31,j*S,em?0xff6534:lab?0xabf8ef:0x9ad6ff,lab?22:em?13:17,7.9,code===1?1:0,'tube');
    if(code===4||code===1){
      for(let k=0;k<4;k++)cable([[-2.4,3.8,.7],[ -1.64,3.08+k*.16,-.24],[-.51,3.34+k*.12,-1.33],[1.51,3.86,-1.91]],.030+k*.005,k===3?red:soot)
    }
    if(i===0&&j>=2){
      light(-2.25,2.5,j*S-.67,0xffb660,24,8,0,'sun')
    }
 }
 const story={open:false,taken:new Set(),progress:{},t0:0,signal:'',state:'',pulse:0};
 const annex=buildAnnex({T,scene,img,S,D,H,V,mesh,box,pane,board,cable,pipe,within,trans,local,light,obstacle,objects,cells,chunk,valid,bright,glint,M,wall,floor,rack,trim,exterior,plane,cube,mist,hooks,yard,detail,put,story,grating});
 const zone=(i,j)=>i>=7?annex.zone(i,j):i<0?'yard':i<2&&j<2?'power':i>4&&j<2?'lab':i===0?'vista':i===3?'spine':i>=5&&j>=5?'escape':j===3?'hold':'link';


 const doors={
  ...annex.signs,
  '0,2,0':['01　动力舱','ENGINEERING   /   AUX 01','观景廊   ↓'],
  '6,2,0':['02　医务舱','MEDICAL   /   ACCESS 02','货运舱   ↓','#92f4df'],
  '6,5,0':['货运舱','CARGO   /   SECTOR 04','03　逃生舱'],
  '3,3,0':['中轴通道','SPINE   /   JUNCTION','货运舱   ↓'],
  '3,6,0':['↑　中轴通道','SPINE   /   JUNCTION','生活区   ↓'],
  '5,6,1':['观景廊','OBSERVATION   /   WEST','03　逃生舱'],
  '5,0,1':['←　动力舱','ENGINEERING   /   WEST','02　医务舱'],
  '2,0,1':['01　动力舱','ENGINEERING   /   WEST','医务舱   →'],
  '1,3,1':['观景廊','OBSERVATION   /   WEST','货运舱   →'],
  '6,3,1':['货运舱','CARGO   /   CROSSING','医务舱   ←'],
  '1,6,1':['观景廊','OBSERVATION   /   WEST','逃生舱　→']
 };
 const sides=[[0,-1],[-1,0],[0,1],[1,0]];
 for(let j=0;j<7;j++)for(let i=0;i<plan[j].length;i++){
   if(!valid(i,j))continue;
   let t=zone(i,j);
   let eastWest=i!==0&&valid(i+1,j)&&valid(i-1,j)&&!(i===3&&j===3);
   batch=new T.Group();scene.add(batch);cells.push({root:batch,x:i*S,z:j*S});
   within(i*S,0,j*S,0,()=>{
     if(i>=7)annex.lid(i,j,t,eastWest);else within(0,0,0,eastWest?PI*.5:0,()=>ceiling(i,j,t));
     sides.forEach(([x,z],k)=>within(x*D,0,z*D,k*PI/2,()=>{
       if(i>=7&&annex.side(i,j,k,t,i+x,j+z))return;
       if(!valid(i+x,j+z)){
         if(t==='vista'&&k===1)return;
         else{
           panel(i,j,k,t);
           if(j===2&&i===0&&k===3)board('09  /  B','OBSERVATION',1.14,2.42,.21,1.71,.82,0,'#e38945');
           if(j===5&&i===0&&k===3)board('09  /  B','OBSERVATION',-.081,2.43,.242,1.389,.716,0,'#e38945');
           if(i===6&&j===4&&k===3)board('← MED   /   POD →','02      MEDICAL                        ESCAPE      03',.9,2.04,.08,2.31,.61);
           if(i===3&&j===2&&k===1)board('09  /  C','CROSSING',1.2,2.52,.04,1.74,.89)
         }
         return
       }
       if(k>1)return;
       if(i===0&&j>=2&&(k===1||k===0&&j>2))return;
       const text=doors[[i,j,k].join(',')];
       if(text)arch(true,...text);
       else if(i>=7&&annex.rib(i,j,k))arch(false);
       else if( (i===0&&k===0&&j>1)||(i===3&&k===0)||(i===6&&k===0&&j>1&&j<6)||(k===1&&(j===3||j===6||j===0)&&i>=2&&i<=5))arch(false)
     }));
   });flush()
 }
 yard.build();
 batch=new T.Group();scene.add(batch);
 function put(name,x,z,rot=0,type='',s=1){
   const m=props[name].clone();m.position.set(x,0,z);m.scale.setScalar(s);m.rotation.y=rot;
   scene.add(m);cells.push({root:m,x,z,prop:true});
   const [w,d]=({locker:[1.14,1],terminal:[1.65,.89],bed:[1.1,2.27],bench:[2.5,.92],crate:[1.25,1],reactor:[1.97,1.97],shuttle:[3.3,.55]})[name];
   const u=abs(cos(rot)),v=abs(sin(rot));
   obstacle(x,z,(w*u+d*v)*s,(w*v+d*u)*s);
   if(type){
     let o={x,z,rot,type,m,fx:x+sin(rot)*d*.5,fz:z+cos(rot)*d*.5};
     objects.push(o)
   }
   if(name==='reactor')light(x,2.77,z,0xff7c30,38,7,.35,'core');
   if(type==='hide')light(x+sin(rot)*.8,2.16,z+cos(rot)*.8,0x56ffcc,1.8,2.5);
   if(name==='terminal')light(x+sin(rot)*.79,1.6,z+cos(rot)*.79,0x59ffbc,3.52,3)
   return m
 }


 const L=PI*.5;
 put('terminal',-.17,-2.09,0,'power');
 put('reactor',4.83,3.91);put('reactor',6.38,7.15);
 put('bench',-1.93,3.52,L,'logA');put('locker',-1.93,6.71,L,'hide');
 put('crate',2.09,7.51);put('crate',6.25,-1.82,0);
 board('01     /    AUX POWER','ENGINEERING       +       RESTART BUS',-.1,2.65,-2.55,3.47,.69);
 put('bed',29.71,4.65,-.07);put('bed',32.42,4.96,.14);
 put('bench',26.14,4.65,L,'logB');put('locker',26.17,7.19,L,'hide');
 put('terminal',33.7,-2.07,0,'key');
 put('bed',28.91,-1.42,L);
 board('02     /    MEDICAL','BIOCONTAINMENT      +      CREW AUTH',33.7,2.65,-2.56,3.45,.67,0,'#82ebdc');
 put('shuttle',33.6,35.92,PI,'exit');put('locker',26.04,33.83,L,'hide');
 put('crate',29.01,26.37);put('crate',30.48,26.24);put('bench',35.54,28.66,-L,'logC');
 put('terminal',35.62,32.31,-L);
 put('locker',2.02,25.24,-L,'hide');put('bench',1.99,30.18,-L,'log0');
 put('crate',1.74,19.53,0);put('crate',1.79,20.63,.02);
 put('crate',-1.65,13.73,0,.0,.84);
 put('locker',31.58,12.61,L,'hide');put('locker',18.8,22.77,-L,'hide');
 put('locker',10.7,35.64,PI,'hide');put('locker',12.1,-2.09,0,'hide');
 put('locker',26.42,14.84,0,'hide');
 put('crate',14.94,8.59);put('crate',18.66,5.53);
 put('crate',5.4,15.08);put('crate',6.63,15.15);put('crate',11.06,18.69);
 put('crate',21.47,18.32);put('crate',22.82,18.31);
 put('crate',24.33,15.18);put('crate',21.98,-1.78);put('bench',5.98,35.56,PI);
 put('terminal',14.8,25.45,L);put('bed',35.36,22.14,.1);
 put('locker',-16.06,9.26,0,'hide');
 put('bench',-16.7,35.57,PI,'cache');
 put('crate',-15.23,20.35,-.13);
 put('crate',-15.25,21.48,.08);
 put('crate',-18.28,27.75,-.2);
 put('crate',-4.84,34.97,.09);
 put('bench',-12.65,9.28,0,'fuse');
 put('crate',9.8,31.94);put('crate',16.37,35.58);


 // Condensate, fallen inventory sheets, cable bundles and a breached service trunk
 const scraps=new T.InstancedMesh(new T.PlaneGeometry(1,1),new T.MeshStandardMaterial({color:0x928775,map:img.alloy,side:T.DoubleSide}),220);
 const dummy=new T.Object3D();
 for(let i=0;i<220;i++){
    let [x,z]=[[1.4,29],[12,16.8],[29,3.5],[33,23],[17.2,8],[2,5],[7.8,33.4],[34.2,31]][i%8];
    dummy.position.set(x+(rnd()-.5)*3.15,.018+.002*rnd(),z+(rnd()-.5)*3.62);
    dummy.rotation.set(-1.57,rnd()*.027,6*rnd());let s=.05+rnd()**2*.32;
    dummy.scale.set(.74*s,s,1);dummy.updateMatrix();scraps.setMatrixAt(i,dummy.matrix)
 }
 scene.add(scraps);
 for(const [x,z,t] of [[0,22.32,0],[0,13.8,0],[16.8,10,0],[33.6,11.98,0],[11.2,0,L],[33.6,24.1,0],[10,16.8,L],[22,33.6,L]]){
    within(x,0,z,t,()=>{
      for(let k=0;k<3;k++){
        let f=k*.143;
        cable([[2.55,1.14,-1],[2.22,.14,-.35],[1.22,.058,f],[.37,.04,.64+f],[-1.21,.049,.33+f],[-2.56,.06,.54]],k===1?.04:.026,k?soot:red)
      }
    });mist.push({x,z})
 }
 flush();
 annex.build();
 detail.build();
 return {S,D,H,minI,plan,zone,valid,solids,objects,cells,sources,mist,portals,bright,glint,hooks,skins,story};
}


// --- hardware.js ---
// The die in mill.cjs and these fittings use the same 1254-unit drawing.
// One shared indexed mesh, instanced only on near, front-facing inner walls.
function fitHardware(T,scene,land,img,phone){
  const {sin,cos,PI,abs,min,max}=Math,xy=2.8/1254,yy=4.11/1254;
  const P=[],N=[],C=[],U=[],I=[],clr=new T.Color();
  const ox=x=>x*xy-1.4,oy=y=>2.055-y*yy;
  const brown=0x91634a,black=0x1a1b1c,iron=0x727878,nickel=0xcacbc3,rim=0x999c96;
  function pt(x,y,z,nx,ny,nz,c){
     P.push(x,y,z);N.push(nx,ny,nz);clr.setHex(c);C.push(clr.r,clr.g,clr.b);
     U.push(.72*x+.56*z,.53*y+.81*z);
  }
  const cube=new T.BoxGeometry();
  function block(x,y,z,a,b,d,c,tilt=0){
     const base=P.length/3,{position:p,normal:n}=cube.attributes;
     const u=cos(tilt),v=sin(tilt);
     for(let j=0;j<p.count;j++){
        let e=b*p.getY(j),f=d*p.getZ(j);
        pt(ox(x)+p.getX(j)*a,oy(y)+u*e-v*f,z+v*e+u*f,n.getX(j),u*n.getY(j)-v*n.getZ(j),v*n.getY(j)+u*n.getZ(j),c);
     }
     for(let j of cube.index.array)I.push(j+base)
  }
  // A dark contact skirt, a rolled washer, an oxidised groove, a beveled
  // cap and a hollow hex socket. Socket sides are deliberately faceted.
  function stud(x,y,mm,oxide=false,z0=0){
     let n=6,f=sin(x*6.5+y*11.3)*3.1,r=mm*.001;
     const section=[[1.13,-.16],[1.13,.075,black],[.994,.155,oxide?brown:iron],[.76,.153,rim],[.683,.071,0x393a37],
        [.615,.328,iron],[.52,.419,nickel],[.276,.419,oxide?0xb7a693:rim],[.25,.174,0x454341],[.001,.174,black]];
     for(let j=1;j<section.length;j++){
        const [a,b]=section[j-1],[c,d,color]=section[j];
        const base=P.length/3,nm=1/Math.hypot(d-b,a-c),nr=(d-b)*nm,nz=(a-c)*nm;
        for(let k=0;k<n;k++){
           const phi=f+k*2*PI/n,h=phi+PI/n,cs=cos(phi),sn=sin(phi);
           const flat=j===7||j===8;
           const nx=nr*(flat?cos(h):cs),ny=nr*(flat?sin(h):sn);
           pt(ox(x)+a*r*cs,oy(y)+a*r*sn,z0+b*r,nx,ny,nz,color);
           pt(ox(x)+c*r*cs,oy(y)+c*r*sn,z0+d*r,nx,ny,nz,color);
           let e=base+2*k,l=base+2*((k+1)%n);
           I.push(e,l,e+1,e+1,l,l+1)
        }
     }
  }
  for(let y of [583,750])for(let x of [15,162,319,510,704,886,1084,1237])stud(x,y,19.1,(x+y)%3===0);
  for(let y of [165,256,384,510,804,896,1063,1168])for(let x of [15,1237])stud(x,y,16);
  for(let y of [610,720])for(let x of [13,212,608,811,1025,1235])stud(x,y,14.7,(x+y)%5===0);
  for(const [x,y,w,d] of [[1086,384,55,59],[158,1015,64,74],[403,665,96,43]]){
     for(let j of [-1,1])for(let k of [-1,1])stud(x+j*(w-10),y+k*(d-10),15.4);
     if(x!==403){
        block(x,y+8,.004,44*xy,1.1*d*yy,.009,black);
        for(let s of [-1,1]){
           block(x,y+8+s*.407*d,.024,33*xy,.04,.048,iron);
           block(x+s*20,y+8,.011,.008,1.08*d*yy,.012,iron);
        }
        block(x,y+8,.05,29*xy,.83*d*yy,.025,rim);
        block(x,y-5,.064,23*xy,.019,.004,brown);
        for(let i=0;i<5;i++)block(x,y+6+i*3.41,.064,21*xy,.005,.003,iron)
     }
  }
  // Angled fins have separate fronts, backs, returns and supports.
  block(403,666,.0014,166*xy,66*yy,.003,0x080809);
  for(let i=-3;i<=3;i++)block(403,666+i*9.04,.016,167*xy,.013,.028,i===-3?brown:0x686d6e,-.348);
  for(let i=-8;i<=8;i++)block(403+i*10,666,.027,.0038,66*yy,.012,i%5===0?0x786455:0x868888);
  for(let s of [-1,1]){
     block(403,666+33*s,.018,166*xy,.008,.035,iron);
     block(403+83*s,666,.018,.008,66*yy,.035,iron)
  }
  block(86,320,.0015,88*xy,396*yy,.003,black);
  for(let i=0;i<14;i++){
     block(86,132+i*28.5,.018,86*xy,.059,.037,i%3?0x969b99:0x847b6d,-.52);
     block(86,135+i*28.5,.033,84*xy,.004,.017,rim,-.52);
  }
  for(let s of [-1,1])block(86+44*s,318,.017,.009,400*yy,.038,iron);
  for(let x of [699,741,911,944]){
     block(x,665,.006,16*xy,95*yy,.016,iron);
     block(x,665,.014,9*xy,93*yy,.006,rim)
  }
  cube.dispose();
  const g=new T.BufferGeometry();
  for(let [a,b,n] of [['position',P,3],['normal',N,3],['color',C,3],['uv',U,2]])g.setAttribute(a,new T.Float32BufferAttribute(b,n));
  g.setIndex(I);g.computeBoundingSphere();
  const surface=new T.MeshStandardMaterial({map:img.alloy,vertexColors:true,metalness:.62,roughness:.376});
  const capacity=phone?6:16,items=new T.InstancedMesh(g,surface,capacity);
  items.name='Access hardware';items.count=0;items.frustumCulled=false;
  items.instanceMatrix.setUsage(T.DynamicDrawUsage);
  items.castShadow=items.receiveShadow=true;scene.add(items);
  const hits=[],faces=land.skins.map(m=>({m,d:0}));
  const a=new T.Matrix4(),reach=phone?4.13:6.85;
  return function update(pos){
    hits.length=0;
    for(let f of faces){
       const e=f.m.elements,dx=pos.x-e[12],dz=pos.z-e[14],front=dx*e[8]+dz*e[10];
       if(front<.015||front>reach)continue;
       let side=max(abs(dx*e[0]+dz*e[2])-1.4,0);
       f.d=side*side+front*front;
       if(f.d<reach*reach)hits.push(f)
    }
    if(hits.length>capacity)hits.sort((a,b)=>a.d-b.d);
    items.count=min(capacity,hits.length);items.visible=items.count>0;
    for(let i=0;i<items.count;i++){
       const f=hits[i],e=a.copy(f.m).elements;
       const recess=.068*max(0,1-(reach-Math.sqrt(f.d))*.63);
       e[12]-=e[8]*recess;e[14]-=e[10]*recess;
       items.setMatrixAt(i,a)
    }
    items.instanceMatrix.needsUpdate=true;
  }
}


// --- fittings.js ---
function makeFittings(T,scene,land,img){
 const {PI,sin,cos,max,min}=Math;
 const pass=document.createElement('canvas');pass.width=512;pass.height=324;
 const c=pass.getContext('2d');
 c.fillStyle='#eeebce';c.fillRect(0,0,512,324);
 c.fillStyle='#0f312e';c.fillRect(0,0,512,74);c.fillRect(0,261,512,63);
 c.fillStyle='#fcbe55';c.fillRect(0,66,512,8);
 c.fillStyle='#96ffe2';c.font='bold 32px Consolas';c.fillText('ORISON   /   MEDICAL',24,45);
 c.font='bold 30px Consolas';c.fillText('ESCAPE  -  09',24,303);
 c.fillStyle='#25312b';c.font='bold 50px Microsoft YaHei';c.fillText('通 行 卡',28,145);
 c.font='bold 26px Consolas';c.fillText('C-04   /   009294',28,187);
 for(let i=0;i<68;i++)c.fillRect(29+i*4,202,1+Math.floor(Math.random()*3),39);
 c.fillStyle='#277f69';c.fillRect(342,99,143,143);c.fillStyle='#d8dbd5';c.fillRect(393,120,39,102);c.fillRect(360,153,103,38);
 const tex=new T.CanvasTexture(pass);tex.colorSpace=T.SRGBColorSpace;
 const key=land.objects.find(o=>o.type==='key').m;
 const plastic=new T.Mesh(new T.BoxGeometry(.277,.179,.009),new T.MeshStandardMaterial({color:0x86dfbe,roughness:.45}));
 plastic.position.set(.482,1.334,.305);plastic.rotation.set(-.15,0,-.12);key.add(plastic);
 const film=new T.Mesh(new T.PlaneGeometry(.27,.171),new T.MeshBasicMaterial({map:tex}));film.position.z=.005;plastic.add(film);
 const clamp=new T.Mesh(new T.BoxGeometry(.34,.028,.147),new T.MeshStandardMaterial({color:0x36424a,metalness:.53}));clamp.position.set(.485,1.421,.265);key.add(clamp);
 const marks=new T.MeshBasicMaterial({color:0xff9440});
 for(let o of land.objects){
   if(!o.type.startsWith('log'))continue;
   const pad=new T.Mesh(new T.BoxGeometry(.247,.046,.173),new T.MeshStandardMaterial({color:0x29313b,metalness:.52}));
   pad.position.set(-.38,.979,.239);pad.rotation.y=-.21;o.m.add(pad);
   const bar=new T.Mesh(new T.BoxGeometry(.19,.003,.016),marks);
   bar.position.set(0,.024,.056);pad.add(bar);
   const spool=new T.MeshStandardMaterial({color:0xa09982,roughness:.43});
   for(const s of [-1,1]){
     const reel=new T.Mesh(new T.TorusGeometry(.039,.006,5,24),spool);
     reel.rotation.x=-PI/2;reel.position.set(s*.058,.028,-.012);pad.add(reel)
   }
 }
 const pod=land.objects.find(o=>o.type==='exit').m;
 const glass=new T.ShaderMaterial({
    uniforms:{t:{value:img.orbit},range:{value:0},clock:{value:0}},
    vertexShader:`varying vec2 st;void main(){st=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
    fragmentShader:`varying vec2 st;uniform sampler2D t;uniform float range,clock;
      void main(){
        vec2 q=st-.5;
        float rad=length(q);
        vec2 s=vec2(.51,.5)+q*vec2(.59,.94)*(.83+rad*rad*.65)*(1.-range*.28);
        s.y+=range*.084+.009*sin(.64*clock);
        vec3 c=texture2D(t,s).rgb;
        c=pow(c,vec3(2.2))*vec3(.88,1.25,1.53);
        c*=1.-.76*smoothstep(.32,.5,rad);
        c+=vec3(.052,.083,.094)*smoothstep(.08,.48,rad);
        gl_FragColor=vec4(c+vec3(1.,.81,.53)*range*range*1.75,1.);
      }`
 });
 const port=new T.Mesh(new T.CircleGeometry(.323,44),glass);port.position.set(0,1.86,.337);pod.add(port);
 // Real pressure indicator on the door and two animated relief valves.
 const bars=[],valves=[];
 const screen=document.createElement('canvas');screen.width=512;screen.height=112;
 const dial=screen.getContext('2d'),readout=new T.CanvasTexture(screen);
 readout.colorSpace=T.SRGBColorSpace;readout.anisotropy=4;
 const display=new T.Mesh(new T.PlaneGeometry(.89,.195),new T.MeshBasicMaterial({map:readout}));
 display.position.set(0,1.184,.333);pod.add(display);
 const housing=new T.Mesh(new T.BoxGeometry(.95,.251,.095),new T.MeshStandardMaterial({color:0x262a28,metalness:.66,roughness:.41}));
 housing.position.set(0,1.184,.279);pod.add(housing);
 const portRing=new T.Mesh(new T.RingGeometry(.35,.361,80),new T.MeshBasicMaterial({color:0xff6727}));
 portRing.position.set(0,1.86,.342);pod.add(portRing);
 const amber=new T.Color(0xff8b26),green=new T.Color(0x4ef6a0),red=new T.Color(0xdb3619),chrome=new T.MeshStandardMaterial({color:0x686356,metalness:.71,roughness:.38});
 const valveGeo=new T.TorusGeometry(.051,.017,6,22);
 for(let side of [-1,1]){
   const signal=new T.Mesh(new T.BoxGeometry(.067,.356,.019),new T.MeshBasicMaterial());
   signal.position.set(side*1.502,1.411,.259);pod.add(signal);bars.push(signal);
   const pipe=new T.Mesh(valveGeo,chrome);
   pipe.position.set(side*1.217,.474,.283);pod.add(pipe);
   const piston=new T.Mesh(new T.CylinderGeometry(.044,.066,.12,8),chrome);
   piston.rotation.x=PI/2;piston.position.set(side*1.217,.474,.235);pod.add(piston);valves.push(piston)
 }
 let lastState='';
 function showPressure(p,t){
   const progress=p>=1?'ready':p<0?'lock':((1-p)*5.2).toFixed(1);
   const active=p>=0&&p<1;
   const col=active?amber:(p>=1?green:red);
   portRing.material.color.copy(col).multiplyScalar(active?1.02+.76*sin(t*6.):.82);
   for(const s of bars)s.material.color.copy(col).multiplyScalar(active?1.72+sin(9*t):2.08);
   for(const v of valves)v.position.z=.24+(active?.055:0);
   if(lastState===progress)return;
   lastState=progress;
   const ink=active?'#ffd779':p<0?'#ff855e':'#72ffbc';
   dial.fillStyle='#081718';dial.fillRect(0,0,512,112);
   dial.fillStyle=ink;dial.font='bold 47px Microsoft YaHei UI';dial.textAlign='left';
   dial.fillText(active?'平衡舱压':p<0?'气闸锁定':'允许登艇',22,63);
   dial.font='bold 57px Consolas';dial.textAlign='right';
   dial.fillText(active?progress+' S':p<0?'LOCK':'OPEN',489,65);
   for(let i=0;i<28;i++){
      dial.fillStyle=(p>=0&&i<p*28)?ink:'#37403a';dial.fillRect(21+i*17,80,13,16)
   }
   for(let j=1;j<112;j+=5){dial.fillStyle='rgba(1,10,12,.24)';dial.fillRect(0,j,512,2)}
   readout.needsUpdate=true;
 }
 const smokeGeometry=new T.BufferGeometry(),ev=[];
 for(let k=0;k<26;k++)for(let side of [-1,1])ev.push(1.217*side,(k+Math.random()*.34)/26,Math.random()-.5);
 smokeGeometry.setAttribute('position',new T.Float32BufferAttribute(ev,3));
 const relief=new T.Points(smokeGeometry,new T.ShaderMaterial({
   uniforms:{cycle:{value:0},size:{value:760}},transparent:true,depthWrite:false,blending:T.AdditiveBlending,
   vertexShader:`
     uniform float cycle,size;varying float a,turn;
     void main(){
       float t=fract(cycle*5.1+position.y);
       float m=smoothstep(0.,.056,cycle)*(1.-smoothstep(.81,.98,cycle));
       vec3 p=vec3(position.x*(1.-t*.59)+position.z*t*.94,.47-.318*sin(t*3.14)+t*t*(.46+position.z),.323+1.82*t);
       turn=position.z*27.+t*2.4;
       vec4 v=modelViewMatrix*vec4(p,1.);
       a=m*smoothstep(.0,.09,t)*pow(1.-t,1.68)*.152*smoothstep(.14,.74,-v.z);
       gl_Position=projectionMatrix*v;gl_PointSize=min(710.,size*(.074+t*1.13)/max(.08,-v.z));
     }`,
   fragmentShader:`
     varying float a,turn;
     void main(){
        vec2 p=gl_PointCoord*2.-1.;
        float chaos=sin(8.*p.y-turn+4.*p.x)*sin(4.*p.x+turn);
        float f=pow(max(0.,1.-dot(p,p)),2.)*(1.+.46*chaos);
        gl_FragColor=vec4(.514,.693,.728,a*f);
     }`}));
 relief.frustumCulled=false;pod.add(relief);
 const pts=new T.BufferGeometry(),v=[],s=[];
 for(let i=0;i<6;i++)for(let j=0;j<26;j++){
    const [x,y,z]=[[1.89,3.3,22.46],[17.32,3.65,6.77],[35.27,3.31,12.4],[25.4,3.52,17.85],[8.5,3.25,1.66],[32.3,3.43,25.2]][i];
    v.push(x,y,z);s.push(i*.35+Math.random()*.035,(Math.random()-.5)*4,Math.random()*2.1-.77,(Math.random()-.5)*3.7)
 }
 pts.setAttribute('position',new T.Float32BufferAttribute(v,3));pts.setAttribute('eject',new T.Float32BufferAttribute(s,4));
 const sparks=new T.Points(pts,new T.ShaderMaterial({
    transparent:true,blending:T.AdditiveBlending,depthWrite:false,
    uniforms:{clock:{value:0}},vertexShader:`
      uniform float clock;attribute vec4 eject;varying float life;
      void main(){
        float t=mod(clock+eject.x*8.,5.77);
        vec3 p=position+eject.yzw*t;p.y-=5.2*t*t;
        vec4 q=modelViewMatrix*vec4(p,1.);
        life=(1.-smoothstep(.22,.94,t))*smoothstep(.0,.18,p.y);
        gl_Position=projectionMatrix*q;
        gl_PointSize=clamp(14./max(.1,-q.z),1.33,9.);
      }`,fragmentShader:`varying float life;void main(){
        gl_FragColor=vec4(3.5,1.35,.28,life*(1.-smoothstep(.13,.5,length(gl_PointCoord-.5))));
      }`
 }));
 sparks.frustumCulled=false;scene.add(sparks);
 return function update(t,phase,depart,pressure,height){
    marks.color.setRGB(1.7+sin(t*3.4),.61,.11);
    sparks.material.uniforms.clock.value=t;
    glass.uniforms.clock.value=t;glass.uniforms.range.value=depart;
    plastic.visible=phase!==2&&!land.story.taken.has('key');
    const open=min(1,max(0,(depart-.028)/.216)),close=min(1,max(0,(depart-.516)/.124));
    const rise=open*open*(3-2*open)-close*close*(3-2*close);
    pod.position.y=rise*3.29;
    pod.position.z=35.92+.055*rise;
    const status=phase===2?(pressure??1):-1;
    relief.visible=status>=0&&status<1;
    relief.material.uniforms.cycle.value=status;
    relief.material.uniforms.size.value=height*.66;
    showPressure(status,t);
 };
}


// --- orison-view.js ---
function orisonView(T,canvas,img){
 const {sin,cos,PI,max,min,hypot,abs}=Math;
 const V=(...v)=>new T.Vector3(...v);
 const phone=window.__ORISON_MOBILE__===true||(window.__ORISON_MOBILE__!==false&&matchMedia('(pointer: coarse)').matches);
 const render=new T.WebGLRenderer({canvas,alpha:false,antialias:!phone&&devicePixelRatio<1.5,powerPreference:'high-performance',preserveDrawingBuffer:false});
 render.autoClear=false;render.shadowMap.enabled=true;render.shadowMap.type=T.PCFSoftShadowMap;
 const scene=new T.Scene(),cam=new T.PerspectiveCamera(68,1,.034,62);
 scene.add(cam);
 scene.background=new T.Color(0x0d1922);scene.fog=new T.FogExp2(0x172837,.042);
 window.shipAlloy=img.alloy;window.hullChitin=img.bone;
 const land=buildOrison(T,scene,img);
 const fasteners=fitHardware(T,scene,land,img,phone);
 const fittings=makeFittings(T,scene,land,img);
 const defend=pressureSuit(T,cam,img),cracks=fractureSheet(T);
 const visitor=makeStalker(T);scene.add(visitor.root);
 const reader=shipReader(T,cam),lamp=deckLamp(T,cam,img);
 const circuits=lampNetwork(T,land);
 const showDeck=deckVisibility(land),cast=movingShadow(T,scene,visitor.root,render);
 const GI=installShipLight(T,scene,land,img,cast);
 const env=document.createElement('canvas');env.width=512;env.height=256;
 const g=env.getContext('2d'),grad=g.createLinearGradient(0,0,0,256);
 for(let [k,v] of [[0,'#3d505c'],[.4,'#17232c'],[.5,'#393129'],[.58,'#111619'],[1,'#141718']])grad.addColorStop(k,v);
 g.fillStyle=grad;g.fillRect(0,0,512,256);
 for(let i=0;i<10;i++){g.fillStyle=i%3?'#ade1fa':'#ffad63';g.fillRect(i*51,36,31,8);g.fillRect(i*51+5,83,3,28)}
 const environment=new T.CanvasTexture(env);environment.colorSpace=T.SRGBColorSpace;environment.mapping=T.EquirectangularReflectionMapping;
 scene.environment=environment;
 let dirLight=new T.DirectionalLight(0xffce8d,5.45);
 dirLight.position.set(-42,13.6,-3.45);dirLight.target.position.set(-8,2,22.4);dirLight.castShadow=true;
 scene.add(dirLight,dirLight.target);
 let sc=dirLight.shadow;Object.assign(sc.camera,{left:-21.5,right:21.5,bottom:-14,top:14,near:.2,far:74});
 sc.mapSize.set(phone?1024:3072,phone?768:2048);sc.normalBias=.022;sc.bias=-.000085;sc.autoUpdate=false;sc.needsUpdate=true;
 const fill=new T.HemisphereLight(0xa5caff,0x6a5444,.63);scene.add(fill);
 const torch=new T.SpotLight(0xf4f8ff,0,22,.465,.62,1.62);
 torch.castShadow=true;torch.shadow.mapSize.set(phone?512:1024,phone?512:1024);torch.shadow.normalBias=.005;torch.shadow.bias=-.000115;torch.shadow.camera.near=.14;
 scene.add(torch,torch.target);
 const pool=Array.from({length:7},()=>{const l=new T.PointLight(0,0,7,1.82);scene.add(l);return l});
 const rim=new T.PointLight(0x8cdbff,0,5.1,1.72);scene.add(rim);
 const gripLight=new T.HemisphereLight(0xe2f2ff,0x818173,1.6),key=new T.DirectionalLight(0xffd5ac,2.5);
 gripLight.layers.set(2);key.layers.set(2);key.position.set(2,4,3);scene.add(gripLight,key);
 let dust=new T.BufferGeometry(),part=[];
 const dustCount=phone?1100:2700;for(let i=0;i<dustCount;i++)part.push(Math.random()*24-12,Math.random()*8.5,Math.random()*24-12);
 dust.setAttribute('position',new T.Float32BufferAttribute(part,3));
 const particles=new T.Points(dust,new T.ShaderMaterial({
  transparent:true,depthWrite:false,blending:T.AdditiveBlending,
  uniforms:{sec:{value:0},glow:{value:0}},
  vertexShader:`uniform float sec,glow;varying vec3 c;
  void main(){
    vec3 p=position;
    p.x+=sin(sec*.42+position.z*8.)*.22;p.z+=.125*sec;p.y=mod(p.y-.041*sec,8.5);
    p.xz=mod(p.xz-cameraPosition.xz+12.,24.)-12.+cameraPosition.xz;
    vec4 v=viewMatrix*vec4(p,1.);
    float k=smoothstep(9.,14.,p.z)*(1.-smoothstep(.2,3.1,p.x));
    c=mix(vec3(.18,.27,.35),vec3(1.5,.83,.31),k);
    c*=smoothstep(.32,1.,-v.z)*(1.-smoothstep(3.,8.3,-v.z))*(.3+glow*.7+k*.48);
    gl_Position=projectionMatrix*v;gl_PointSize=clamp(7./max(.5,-v.z),1.4,6.5);
  }`,fragmentShader:`varying vec3 c;void main(){gl_FragColor=vec4(c,.47*(1.-smoothstep(.05,.5,length(gl_PointCoord-.5))));}`
 }));particles.frustumCulled=false;scene.add(particles);
 const steamGeo=new T.BufferGeometry(),vap=[];
 for(const s of land.mist)for(let k=0;k<11;k++)vap.push(s.x+1.8*(Math.random()-.5),Math.random(),s.z+Math.random()*1.4-.7);
 steamGeo.setAttribute('position',new T.Float32BufferAttribute(vap,3));
 const steam=new T.Points(steamGeo,new T.ShaderMaterial({transparent:true,depthWrite:false,blending:T.AdditiveBlending,uniforms:{sec:{value:0},sz:{value:1},eddy:{value:GI.oxide}},
 vertexShader:`uniform float sec,sz;varying float a;varying vec3 flow;void main(){
   flow=vec3(position.xy*.154+position.z*.163,sec*.069+position.y*.573);
   float f=fract(position.y+sec*.23);vec3 p=vec3(position.x+f*1.2-.38,.08+f*f*.93,position.z+sin(position.y*59.+f*3.)*.27);
   vec4 q=modelViewMatrix*vec4(p,1.);a=.043*sin(f*3.14)*smoothstep(.5,2.,-q.z);
   gl_Position=projectionMatrix*q;gl_PointSize=sz*(.33+f*1.99)/max(.2,-q.z);
 }`,fragmentShader:`uniform sampler2D eddy;varying float a;varying vec3 flow;
    void main(){
       vec2 st=gl_PointCoord-.5;
       vec2 q=st*.84+flow.xy;
       float smoke=texture2D(eddy,q+vec2(flow.z*.133,flow.z)).r;
       float vortex=texture2D(eddy,st*vec2(.92,.57)-flow.z*.62+flow.xy+smoke*.311).g;
       float fade=smoothstep(.368,.696,smoke*.63+vortex*.37)*1.47;
       gl_FragColor=vec4(.39,.623,.69,a*fade*pow(max(0.,1.-4.*dot(st,st)),1.783));
    }`}));
 scene.add(steam);
 const ping=new T.Mesh(new T.IcosahedronGeometry(.075,1),new T.MeshBasicMaterial({color:0xff9841}));scene.add(ping);
 const poolTexture=document.createElement('canvas');poolTexture.width=poolTexture.height=128;
 const ctx=poolTexture.getContext('2d'),shade=ctx.createRadialGradient(64,64,0,64,64,64);
 shade.addColorStop(0,'rgba(0,0,0,.99)');shade.addColorStop(.42,'rgba(0,0,0,.77)');shade.addColorStop(.76,'rgba(0,0,0,.25)');shade.addColorStop(1,'rgba(0,0,0,0)');
 ctx.fillStyle=shade;ctx.fillRect(0,0,128,128);
 const smudge=new T.MeshBasicMaterial({map:new T.CanvasTexture(poolTexture),depthWrite:false,transparent:true,opacity:.89});
 const poolGeo=new T.PlaneGeometry(1,1);
 const shadow=new T.Mesh(poolGeo,smudge);
 shadow.rotation.x=-PI/2;shadow.scale.set(2.28,2.51,1);scene.add(shadow);
 const darkened=land.cells.filter(q=>q.prop);
 const stains=new T.InstancedMesh(poolGeo,smudge,darkened.length);
 const mat=new T.Object3D();
 for(let i=0;i<darkened.length;i++){
    const e=darkened[i],s=land.solids.find(q=>q.x===e.x&&q.z===e.z);
    mat.position.set(e.x,.022,e.z);mat.rotation.x=-PI/2;
    mat.scale.set((s?.w||.5)*2.75+1,(s?.d||.5)*2.75+1,1);mat.updateMatrix();
    stains.setMatrixAt(i,mat.matrix)
 }
 scene.add(stains);
 const rt=new T.WebGLRenderTarget(8,8,{type:(!phone&&render.extensions.has('EXT_color_buffer_float'))?T.HalfFloatType:T.UnsignedByteType,depthBuffer:true});
 rt.depthTexture=new T.DepthTexture(8,8,T.UnsignedIntType);
 const ppScene=new T.Scene(),quadCam=new T.OrthographicCamera(-1,1,1,-1,0,1);
 const u={faults:{value:cracks},flashArc:{value:0},brightness:{value:1},urgency:{value:new T.Vector4()},throb:{value:new T.Vector4()},wetness:{value:GI.oxide},sunMatrix:{value:sc.matrix},sunMask:{value:null},frame:{value:rt.texture},depth:{value:rt.depthTexture},px:{value:new T.Vector2()},R:{value:new T.Matrix3()},aspect:{value:1},focal:{value:1},pos:{value:cam.position},clock:{value:0},hit:{value:0},hot:{value:0},beam:{value:0},tDeck:{value:img.deck},sunclip:{value:new T.Vector2()}};
 const water=deckWater(T,scene,GI.oxide);u.waves=water.waves;
 const air=makeAir(T,u,quadCam),halo=lightVeil(T,u,quadCam);
 const tracer=reflectShip(T,u,quadCam,img.lightCache?.bricks);
 let tracing=!phone;
 const lens=temporalResolve(T,render,rt,u,quadCam);
 const quad=new T.Mesh(new T.PlaneGeometry(2,2),new T.ShaderMaterial({uniforms:u,depthTest:false,depthWrite:false,
 vertexShader:`varying vec2 st;void main(){st=uv;gl_Position=vec4(position.xy,0.,1.);}`,
 fragmentShader:`
 uniform sampler2D atmo,halo,bounced;uniform vec2 rayScale;uniform float rtOn;
 uniform vec4 waves[10];
 uniform vec2 hStep;
 uniform sampler2D faults;uniform float economy,brightness,flashArc;
 uniform vec4 urgency,throb;
 uniform sampler2D frame,depth,tDeck,wetness;uniform vec2 px,sunclip;uniform vec3 pos;uniform mat3 R;uniform float aspect,focal,clock,hit,hot,beam;
 varying vec2 st;
 float eye(vec2 p){return .034/(1.-texture2D(depth,p).x*.999451613);}
 float hash(vec2 p){return fract(52.982*fract(dot(p,vec2(.06711056,.00583715))));}
 float shade(vec2 p,float z){
   float h=z-eye(p);
   return smoothstep(.01,.17,h)*(1.-smoothstep(.18,1.35,h));
 }
 // Condensation droplets refract the rendered scene through a spherical cap.
 // A jolt releases heavier beads. Each patch is pinned to the visor.
 vec4 beading(vec2 lens,float size,float tick){
    vec2 uv=lens*size;
    vec2 cell=floor(uv);
    float seed=hash(cell+vec2(56.,284.));
    vec2 offset=vec2(seed,hash(cell.yx+vec2(-3.,41.)));
    float r=.022+.101*pow(hash(cell*1.437),3.);
    float slip=smoothstep(.474+offset.y*.16,.795,tick)*r*1.7;
    vec2 center=vec2(0.,-.036)+(.54*offset-.27);
    vec2 local=(fract(uv)-.5-center+vec2(.02*slip,slip))/r;
    local.y*=1.-.29*slip;
    float radius=dot(local,local);
    float show=(1.-smoothstep(.681,1.238,radius))*smoothstep(.31,.77,seed);
    float dome=sqrt(max(0.,1.-radius));
    float glitter=pow(max(0.,dot(vec3(local,dome),vec3(-.444,.702,.557))),9.);
    return vec4(local*.0052*show,glitter*show,show);
 }
 vec3 tonemap(vec3 c){
    c=max(c-.003,0.);
    return clamp((c*(2.17*c+.115))/(c*(2.12*c+.93)+.19),0.,1.);
 }
 void main(){
  vec2 q=st-.5;
  float rad=length(q);
  float edge=smoothstep(.19,.74,rad);
  float intensity=(.31*throb.z+.77*throb.w+.74*urgency.y+urgency.w)*edge;
  vec2 coords=st-q*edge*(.004*throb.y+.018*urgency.y+.014*urgency.w);
  vec3 breakage=vec3(0.);vec4 beads=vec4(0.);
  if(hit>.139){
      vec3 fracture=texture2D(faults,vec2(q.x*aspect/1.77778,q.y)+.5).rgb;
      breakage=fracture*smoothstep(vec3(.142,.554,.738),vec3(.163,.575,.761),vec3(hit));
      float cut=breakage.r+breakage.g+breakage.b;
      coords+=vec2(-.005,.004)*cut;
      vec2 pane=q*vec2(aspect,1.);
      float mist=mix(.08,1.,smoothstep(.097,.429,length(pane)));
      beads=(beading(pane,9.1,hit)*smoothstep(.26,.38,hit)+
          .74*beading(pane+vec2(1.,3.),22.4,hit)*smoothstep(.538,.613,hit))*mist;
      coords+=beads.xy;
  }
  float z=eye(coords),noise=hash(gl_FragCoord.xy+fract(clock)*600.);
  vec3 dir=R*vec3(q*vec2(aspect,1.)*2.*focal,-1.);
  vec3 ray=normalize(dir);
  vec3 p=pos+dir*z;
  vec3 c=texture2D(frame,coords).rgb;
  // Sub-pixel edges run along the local contrast gradient. Keep the central
  // value on flat material detail to preserve normal maps and paint marks.
  vec3 tl=texture2D(frame,coords+px*vec2(-.78,.78)).rgb;
  vec3 tr=texture2D(frame,coords+px*vec2(.78,.78)).rgb;
  vec3 bl=texture2D(frame,coords+px*vec2(-.78,-.78)).rgb;
  vec3 br=texture2D(frame,coords+px*vec2(.78,-.78)).rgb;
  vec3 lum=vec3(.253,.651,.096);
  vec4 l=sqrt(clamp(vec4(dot(tl,lum),dot(tr,lum),dot(bl,lum),dot(br,lum)),0.,1.5));
  float hi=max(max(l.x,l.y),max(l.z,l.w)),lo=min(min(l.x,l.y),min(l.z,l.w));
  if(hi-lo>max(.055,.17*hi)){
     vec2 grad=vec2(-(l.x+l.y-l.z-l.w),l.x+l.z-l.y-l.w);
     vec2 k=clamp(grad/(min(abs(grad.x),abs(grad.y))+.098),-3.5,3.5)*px;
     vec3 col=.5*(texture2D(frame,coords+k*.262).rgb+texture2D(frame,coords-k*.262).rgb);
     float e=sqrt(max(0.,dot(col,lum)));
     c=mix(c,col,e>=lo&&e<=hi?.694:.31);
  }else{
     vec3 n=.25*(tl+tr+bl+br);
     c+=clamp((c-n)*.175,-c*.12,c*.13);
  }
  if(intensity>.035){
     vec2 velocity=q*(.015*intensity+.014*hit);
     vec3 smeared=.36*c+.24*texture2D(frame,coords-velocity*.23).rgb+.19*texture2D(frame,coords-velocity*.53).rgb+
       .13*texture2D(frame,coords-velocity*.76).rgb+.08*texture2D(frame,coords-velocity).rgb;
     c=mix(c,smeared,min(1.,intensity));
  }
  vec2 split=q*(.0011+.011*hit+.0029*intensity)*rad;
  c.r=mix(c.r,texture2D(frame,coords+split).r,.63);
  c.b=mix(c.b,texture2D(frame,coords-split).b,.63);
  vec3 samples=vec3(0.);
  float total=0.;
  float ref=sqrt(min(z,58.)/58.);
  float scatter=0.;
  for(int j=0;j<9;j++){
     vec2 v=vec2(float(j-(j/3)*3),float(j/3))-1.;
     vec4 info=texture2D(atmo,coords+v*hStep*1.217);
     float weight=exp(-80.*abs(info.w-ref))/(1.+.37*dot(v,v));
     total+=weight;
     samples+=vec3(info.r*info.r,info.g,info.b)*weight;
     scatter+=info.b*info.b;
  }
  if(total<.004){
    vec4 local=texture2D(atmo,coords);
    samples=vec3(local.r*local.r,local.g,local.b);
  }else samples/=total;
  c*=1.-.82*samples.g;
  c+=vec3(1.,.863,.693)*scatter*.021;
  vec2 off=vec2(.0035/aspect,.0035);
  vec3 glow=texture2D(halo,coords).rgb*.32;
  glow+=.17*(texture2D(halo,coords+off).rgb+texture2D(halo,coords-off).rgb+
             texture2D(halo,coords+off*vec2(1.,-1.)).rgb+texture2D(halo,coords+off*vec2(-1.,1.)).rgb);
  c+=glow*glow;
  float sun=dot(ray,normalize(vec3(-.789,.267,-.616)));
  if(pos.x<10. && pos.z>4.5){
     float optical=min(samples.r*34.,max(0.,z*length(dir)-.007));
     c+=vec3(1.,.617,.268)*optical*(.00537+pow(max(sun,0.),6.)*.045);
     vec2 dif=(st-sunclip)*vec2(aspect,1.);
     float eff=smoothstep(.34,5.1,optical)*smoothstep(.52,.98,sun);
     c+=vec3(1.,.6,.27)*(.143*exp(-6.*length(dif))+.043*exp(-174.*abs(dif.y)-3.*abs(dif.x)))*eff;
  }
  if(abs(p.y)<.028 && dir.y<0. && z<22.){
    vec2 coord=p.xz/2.8;
    vec4 w=texture2D(wetness,p.xz*.174);
    float wet=smoothstep(.473,.55,w.x*.77+w.y*.17+texture2D(wetness,p.xz*vec2(.72,1.16)).g*.06);
    float gr=texture2D(tDeck,coord*vec2(2.1,26.)).r;
    vec2 ripple=vec2(0.);
    if(wet>.06&&z<11.4){
      for(int k=0;k<10;k++){
        vec4 o=waves[k];
        float age=clock-o.z;
        if(age<0.||age>1.25||o.w<.001)continue;
        vec2 offset=p.xz-o.xy;
        float r=length(offset);
        float ring=r-.819*age-.022;
        if(abs(ring)>.26)continue;
        float wave=cos(91.*ring)*exp(-ring*ring*113.)*(1.-smoothstep(.06,1.25,age));
        ripple+=offset/max(.035,r)*wave*o.w*.206;
      }
    }
    ripple*=wet;
    vec3 rr=reflect(ray,normalize(vec3((gr-.45)*.085+(w.b-.5)*.079+ripple.x,1.,(wet-.31)*.036+(w.a-.5)*.058+ripple.y)));
    c+=vec3(.051,.094,.117)*length(ripple);
    vec2 roof=p.xz+rr.xz*(3.6/max(.01,rr.y));
    vec2 m=abs(mod(roof+2.8,5.6)-2.8);
    float line=exp(-1.7*min(m.x*m.x+ .22*m.y*m.y,m.y*m.y+.23*m.x*m.x));
    float x=(-19.61-p.x)/min(-.0001,rr.x);
    float yy=rr.y*x,zz=p.z+x*rr.z;
    float windowshine=step(8.4,zz)*step(zz,36.4)*step(p.x,2.78)*step(-19.63,p.x)*smoothstep(.46,1.27,yy)*(1.-smoothstep(8.93,9.9,yy))*smoothstep(.01,.22,abs(fract(zz/2.8+.5)-.5));
    vec3 refl=vec3(0.);
    vec3 delta=(rr*R);
    vec3 start=vec3(q*vec2(aspect,1.)*2.*focal,-1.)*z;
    float stride=.116+hash(gl_FragCoord.xy)*.041;
    for(int i=0;i<19;i++){
      if(economy>.5&&i>=10)break;
      vec3 hitPos=start+delta*stride;
      vec2 proj=.5+hitPos.xy/(-hitPos.z*2.*focal*vec2(aspect,1.));
      if(proj.x<.001||proj.y<.001||proj.x>.999||proj.y>.999||hitPos.z>-.18)break;
      float error=-hitPos.z-eye(proj);
      if(error>0.){
        if(economy<.5&&error<.39+stride*.246){
           float h=stride,lo=max(.025,(stride-.093)/1.165);
           for(int j=0;j<3;j++){
             float v=.5*(h+lo);
             vec3 mid=start+delta*v;
             vec2 q=.5+mid.xy/max(-mid.z,.01)/(2.*focal*vec2(aspect,1.));
             float depthDelta=-mid.z-eye(q);
             if(depthDelta>.0){h=v;error=depthDelta;proj=q;}else lo=v;
           }
        }
        float edge=1.-smoothstep(.38,.5,max(abs(proj.x-.5),abs(proj.y-.5)));
        refl=min(texture2D(frame,proj).rgb,vec3(2.6))*edge*(1.-smoothstep(.15,.44+stride*.16,error));
        break;
      }
      stride+=.093+stride*.165;
    }
    c+=(refl*.64+line*vec3(.064,.097,.121)+windowshine*vec3(.61,.31,.12))*(.098+wet*.85)*(.248+gr)*(1.-smoothstep(5.,17.,z));
  }
  ${collectRays}
  vec2 lightUV=q*vec2(aspect,1.)*focal*2.;
  c+=beam*vec3(.033,.039,.041)*smoothstep(.5,8.,z)*exp(-11.*dot(lightUV,lightUV));
  c*=1.36;
  c=mix(vec3(dot(c,vec3(.22,.68,.1))),c,.88);
  c*=1.-smoothstep(.15,.83,rad)*(.59+.31*hit+.22*throb.w+.16*throb.y);
  c*=1.-.22*urgency.y;
  c+=vec3(.148,.019,.004)*edge*edge*(.19*throb.w+throb.y*.31)*(1.+q.x*throb.x*1.84);
  c+=vec3(.41,.018,.006)*hot*rad*rad*rad;
  c=tonemap(c);
  c=pow(max(c,vec3(0.)),vec3(.465/brightness));
  c+=vec3(-.002,.008,.012);
  c+=(noise-.5)*(.018+.033*hit);
  if(hit>.139){
    c=c*(1.-.22*beads.w)+vec3(.472,.61,.7)*beads.z;
    float kink=dot(breakage,vec3(.71,.97,.86));
    vec3 action=vec3(.145,.565,.744);
    vec3 shock=exp(-max(vec3(0.),hit-action)*vec3(35.,42.,51.))*step(action,vec3(hit));
    float intensity=dot(breakage,shock);
    c+=min(1.,kink)*vec3(.31,.389,.42)*(.59+.41*sin(dot(q,vec2(61.,237.))+clock*2.6));
    c+=intensity*vec3(.88,.89,.919);
    c+=dot(shock,vec3(.077,.115,.061))*vec3(.97,.984,1.);
    c*=1.-smoothstep(.777,.963,hit);
  }
  c=mix(c,min(vec3(1.),c+.67*vec3(.77,.92,.94)),flashArc);
  gl_FragColor=vec4(c,1.);
 }
 `}));
 ppScene.add(quad);
 const screen=new T.Vector2();
 let grace=0,oldR=false,res=1;
 function resize(quality=1){
   res=quality;GI.materialDetail.value=quality<.64?0:1;let w=innerWidth,h=innerHeight;
   let f=min(devicePixelRatio,Math.sqrt((quality>1?2720000:2100000)/(w*h)))*quality;
   if(phone)f=min(f,2,Math.sqrt((quality>1?980000:quality<.6?420000:640000)/(w*h))*quality);
   f=min(f,render.capabilities.maxTextureSize/max(w,h));
   render.setSize(Math.floor(w*f),Math.floor(h*f),false);
   render.getDrawingBufferSize(screen);rt.setSize(screen.x,screen.y);u.economy.value=quality<.73?1:0;air.resize(screen.x,screen.y);halo.resize(screen.x,screen.y);tracer.resize(screen.x,screen.y,quality);lens.resize(screen.x,screen.y,quality>=.73);
   u.px.value.set(1/screen.x,1/screen.y);u.aspect.value=cam.aspect=w/h;
   steam.material.uniforms.sz.value=screen.y*.68;
 }
 const brite=(x,y)=>max(0,min(1,x/y));
 const alarm=new T.Color(0xf74322);
 function draw({p,time,dt,b,phase,reduced=false,range,bearing,show,hit=-1,flare=0,decoy=null,depart=0}){
    let {x,z,yaw,pitch,step,speed}=p;
    land.story.camera=p; fittings(time,phase,depart,p.equalise,screen.y);
    const pace=speed/5.35,t=time,scare=hit>=0,view=p.hideView||p;
    const fright=p.fear||0,stress=p.stress||0,look=p.peek||0,twist=sin(PI*look),tread=p.kick||0,impact=p.slam||0;
    const damp=reduced?.188:1;
    const impulse=(p.impulse||0)*damp;
    const grab=scare?restraintCurve(hit,p.seized):null;
    const fov=(cam.aspect<.62?81:cam.aspect<1?77:p.cinematic?53:67)+damp*(pace*6+2.73*fright+twist*4+(scare?grab.lens:0))+impulse*1.92;
    cam.fov=fov;u.focal.value=Math.tan(fov*PI/360);cam.updateProjectionMatrix();
    u.urgency.value.set(stress,impulse,tread,twist);
    u.throb.value.set(p.side||0,p.heart||0,pace,fright);
    if(!scare){
      const swing=sin(step)*.029*pace*damp;
      const rattle=(tread*.013+impact*.042+twist*.0025)*damp;
      const breathing=.009*sin(t*1.84)+sin(t*5.19)*stress*.014;
      const wobble=sin(51.4*t)*.55+cos(67.24*t)*.23+cos(31.42*t)*.22;
      const kick=depart>.651?max(0,1-(depart-.651)*4.2)*damp:0;
      const height=p.eye+.027*kick*cos(64*t)+damp*(breathing+.036*pace*sin(step*2)-.058*twist)+rattle*wobble;
      cam.position.set(view.x+swing*cos(yaw),height,view.z-swing*sin(yaw));
      let az=yaw+(p.back||0)+rattle*.6*sin(t*19.42);
      cam.rotation.set(pitch*(1-.36*look)+damp*.006*pace*sin(2*step)+wobble*rattle*.63+stress*.003*cos(t*4.12),az,
          damp*(.012*sin(step)*pace-(p.tilt||0)*.018-.07*(p.swivel||1)*twist+.045*look*(p.swivel||1))+rattle*sin(t*31.7),'YXZ');
    }else{
      const az=Math.atan2(x-b.x,z-b.z);
      const turn=1-grab.capture;
      const lift=p.eye+(1.603-p.eye)*grab.capture;
      const rock=(p.seized?1:-1)*(.041*grab.load-.051*grab.grind+.084*grab.jerk)*damp;
      const height=lift-.083*grab.load+.044*grab.pull-.056*grab.strike-.102*grab.jerk;
      cam.position.set(x+rock*cos(az),height+(.021*grab.shock+.01*sin(hit*62))*damp,z-rock*sin(az));
      const yaw0=az+turn*Math.atan2(sin(yaw+(p.back||0)-az),cos(yaw+(p.back||0)-az));
      cam.rotation.set(grab.pitch*(1-turn)+pitch*turn,
        yaw0+damp*(.057*grab.shock+.024*grab.arc-.044*grab.grind),grab.roll*damp,'YXZ');
    }
    cam.updateMatrixWorld();
    fasteners(cam.position);
    u.R.value.setFromMatrix4(cam.matrixWorld);
    let uv=cam.position.clone().add(V(-.789,.267,-.616)).project(cam);
    u.sunclip.value.set(uv.x*.5+.5,uv.y*.5+.5);
    water.step(p,b,t,dt,screen.y);
    u.flashArc.value=(p.flash||0)*(reduced?.14:.52);u.clock.value=t;u.hit.value=max(0,hit);u.hot.value=scare?.54+.38*grab.capture+.53*grab.jerk:flare*.53;
    particles.material.uniforms.sec.value=steam.material.uniforms.sec.value=t;
    particles.material.uniforms.glow.value=u.beam.value=p.light&&!p.hidden?1:0;
    const sunshine=brite(7.6-x,4.8)*brite(z-3,4.3);
    dirLight.intensity=8.85*sunshine;dirLight.visible=true;
    const yardVisible=x<11.6&&z>4.6||abs(z-16.8)<4||abs(z-33.6)<4;
    for(let hook of land.hooks)hook({t,dt,b,phase,depart,show:yardVisible});
    showDeck(x,z,sc.needsUpdate===true);
    const dark=phase===0;
    circuits.update(t,phase,b);
    let central=brite(5.1-abs(x-16.8),2.49)*brite(13.8-abs(z-16.8),5.1);
    fill.intensity=(dark?.36:phase===2?.28:.477)*(1-.23*fright)*(1-.83*central);
    const strobe=sin(t*5.12)*cos(t*11.175)>.92?.37:1;
    const pulse=phase===2?(.5+.5*cos(3.68*t))**3:0;
    const sag=(1-.39*impulse-.17*fright);
    land.bright.color.setScalar((dark?1.7:phase===2?2.14:3.25)*(.96+.04*strobe)*sag);
    if(phase===2)land.bright.color.lerp(alarm,.73*pulse);
    land.glint.color.setScalar(2.4);
    for(let l of land.sources){
       let d=(l.x-x)**2+(l.z-z)**2;
       l.rank=d+23/l.power+(l.kind==='pod'&&depart<.008?10000:0);
       l.d=d;
    }
    land.sources.sort((a,b)=>a.rank-b.rank);GI.update(time, (dark?.5:phase===2?.36+.39*pulse:.91)*sag*(1-.73*central));
    for(let i=0;i<pool.length;i++){
      let src=land.sources[i],l=pool[i],k=src.kind==='tube'&&dark?.54:1;
      l.color.setHex(src.color);l.position.set(src.x,src.y,src.z);
      if(src.kind==='heart')k*=land.story.taken.has('seal')?.053:.57+.84*Math.max(0,sin(t*4.6))**4;
      if(src.kind==='sky'&&x>53.74&&z<8.4)k*=1.24;
      if(src.kind==='pod')k*=brite(depart,.2);
      if(phase===2&&src.kind==='tube'){
        l.color.lerp(alarm,pulse*.84);
        k=.38+pulse*.74;
      }
      const tail=land.sources[pool.length].rank;
      l.intensity=sag*k*src.power*(src.current??(1-src.flicker*(1-strobe)))*brite(226-src.d,136)*brite(tail-src.rank,10);
      l.distance=src.reach;
    }
    const forward=V(0,0,-1).applyQuaternion(cam.quaternion);
    torch.position.copy(cam.position).add(V(.16,-.16,.01).applyQuaternion(cam.quaternion));
    torch.target.position.copy(cam.position).addScaledVector(forward,8);
    torch.intensity=scare?max(0,(8.42+1.22*sin(81*hit)-4.7*grab.strike-1.9*grab.jerk+3.2*grab.shock))*grab.mask:u.beam.value*69*(1-.58*impact-.095*fright)+(p.flash||0)*(reduced?102:494);
    torch.shadow.autoUpdate=!!torch.intensity;
    const ahead=(-(b.x-x)*sin(yaw+(p.back||0))-(b.z-z)*cos(yaw+(p.back||0)))/max(1,range);
    visitor.root.visible=depart===0&&b.live&&!b.inDuct&&((range<30&&(ahead>-.13||range<3.1||b.unblocked&&range<8.35))||scare);
    shadow.visible=visitor.root.visible&&!b.elevation;shadow.position.set(b.x,.026,b.z);
    rim.intensity=0;
    if(visitor.root.visible){
      const a=scare?Math.atan2(b.x-x,b.z-z):b.yaw;
      if(scare){
        const D=grab.separation;
        visitor.root.position.set(x+D*sin(a),-.056*grab.grind-.105*grab.jerk,z+D*cos(a));
      }
      else visitor.root.position.set(b.x,b.elevation||0,b.z);
      visitor.root.rotation.y=a;
      let size=scare?1+.134*(1-grab.capture):1.134;
      visitor.root.scale.set(size*1.074,size,size);
      visitor.update({time:t,dt,speed:scare?0:b.speed,alert:scare?1:b.alert,attack:hit,seized:!!p.seized,
        wind:b.wind,rush:b.rush,recover:b.recover,stridePhase:b.stride,drop:b.drop,proximity:max(0,1-range/9)});
      
      rim.position.copy(visitor.root.position).add(V(.61+sin(a)*.48,2.8,cos(a)*.73));
      rim.color.setHex((b.wind||0)>.05?0xffab73:0x8ddafa);
      rim.intensity=scare?(16+6*grab.shock)*grab.mask:8.2+(b.wind||0)*9+2*fright;
    }
    ping.visible=!!decoy;
    if(decoy){
      ping.position.set(decoy.x,decoy.y,decoy.z);
      ping.material.color.setRGB(3.2+2.6*cos(14*t),1.2+.7*cos(14*t),.1)
    }
    reader.update({time,dt,up:show&&!scare,speed:p.speed,range,bearing,live:b.live,relay:p.relay});
    if(visitor.root.visible&&!b.elevation&&range<15.4&&!scare){
       let dx=0,dz=0,total=0;
       for(let lamp of pool){
          const vx=lamp.position.x-b.x,vz=lamp.position.z-b.z,w=lamp.intensity/(1.7+vx*vx+vz*vz);
          total+=w;dx+=w*vx;dz+=w*vz;
       }
       // A low running light can throw the silhouette ahead of the player.
       const solar=b.x<2.7&&b.z>8.4;
       const behind=!solar&&ahead<-.12&&b.unblocked&&range<8.6;
       const vx=solar?-8.09:behind?8.24*sin(b.yaw):dx/(total+.002);
       const vz=solar?-6.22:behind?8.24*cos(b.yaw):dz/(total+.002);
       const height=solar?3.76:behind?3.6:4.76;
       const fade=b.unblocked===false?.11:behind?.924:solar?.824:.715;
       cast(res>.61||range<7,dt,vx,vz,fade,height);
    }else cast(false);
    lens.begin(cam,b,scare);
    render.setRenderTarget(rt);render.clear();render.render(scene,cam);
    lens.pass(cam);
    u.sunMask.value=dirLight.shadow.map?.texture;air.paint(render);halo.paint(render,pool);tracer.paint(render,tracing);render.setRenderTarget(null);render.clear();render.render(ppScene,quadCam);
    const blocking=defend(hit,grab,p.seized,t,damp);
    const inHand=lamp.update(p,t,dt,!!(u.beam.value&&!scare),damp,!!show);
    const warm=brite(3.61-p.x,3.62)*brite(p.z-6.4,3.47);
    const sideLamp=.59+warm*.88+u.beam.value*.19+.14*pulse;
    gripLight.intensity=.98*sideLamp;
    key.position.set(warm>0?-4:1.8,4.6,warm>0?-.22:1.52);
    key.color.setHex(warm>0?0xffbd74:0xc2e1ff);
    if(phase===2)key.color.lerp(alarm,.63*pulse);
    key.intensity=2.89*sideLamp;
    if(show||oldR)grace=.61;
    oldR=show;
    if(blocking){reader.root&&(reader.root.visible=false);lamp.lamp.visible=false;
       key.color.setHex(p.seized?0xffd4a2:0xb7ddef);
       key.position.set(-2.2,1.36,.66);key.intensity=2.94+grab.shock*.81;
       gripLight.intensity=.872+.37*grab.load;
       if(phase===2)key.color.lerp(alarm,.76*pulse);
    }
    if(blocking||(grace>0||inHand)&&!scare&&!p.cinematic){
       grace=max(0,grace-dt);
       const bg=scene.background,fog=scene.fog;
       scene.background=null;scene.fog=null;
       cam.layers.set(2);render.clearDepth();render.render(scene,cam);cam.layers.set(0);
       scene.background=bg;scene.fog=fog;
    }
 }
 resize(phone?.69:1);
 return {land,draw,resize,cam,render,scene,reader,lamp,rayMode:()=>u.rtOn.value,setTracing(v){tracing=v},setBricks(tex){tracer.setVolume(tex)},setBrightness(v){u.brightness.value=v}};
}


// --- schematic.js ---
// ORISON deck chart. Static cartography is redrawn only when the objective changes.
window.drawSchematic=(()=>{
  'use strict';
  const cache=new WeakMap(), pi=Math.PI, tau=pi*2;
  const amber='#ffbb62', ivory='#f0e9d4', silver='#a3b9b9', teal='#83ece4', mint='#81e99c';
  const forms=[['power','power','01','动力舱'],['key','lab','02','医务舱'],['exit','escape','03','逃生舱']];
  function tools(g){
    function box(c,x,y,w,h){g.fillStyle=c;g.fillRect(x,y,w,h);}
    function mark(x,y,w,h,c,d=1){g.strokeStyle=c;g.lineWidth=d;g.strokeRect(x,y,w,h);}
    function path(p,c,d=1,fill=''){
      g.beginPath();g.moveTo(p[0],p[1]);
      for(let i=2;i<p.length;i+=2)g.lineTo(p[i],p[i+1]);
      if(fill){g.closePath();g.fillStyle=fill;g.fill();}
      if(c){g.lineWidth=d;g.strokeStyle=c;g.stroke();}
    }
    function ring(x,y,r,c,w=1,fill=''){
      g.beginPath();g.arc(x,y,r,0,tau);
      if(fill){g.fillStyle=fill;g.fill();}
      if(c){g.strokeStyle=c;g.lineWidth=w;g.stroke();}
    }
    function text(s,x,y,size,color,align='left',mono=false,weight=600){
      g.fillStyle=color;
      g.font=weight+' '+size+'px '+(mono?'Consolas, monospace':'"Microsoft YaHei", "PingFang SC", sans-serif');
      g.textAlign=align;g.textBaseline='middle';g.fillText(s,x,y);
    }
    function locker(x,y){
      g.save();g.translate(x,y);
      g.lineJoin='round';
      mark(-10,-13,20,26,'#0b1e1f',6);box(mint,-10,-13,20,26);
      box('#174634',-6,-9,12,2.5);box('#174634',-6,-4.5,12,2.5);
      box('#174634',2,3,4,5);g.restore();
    }
    function arrow(x,y,a,size=1){
      g.save();g.translate(x,y);g.rotate(-a);g.scale(size,size);g.lineJoin='round';
      path([0,-23,15,17,0,10,-15,17],'#092127',5,teal);
      path([0,-18,0,8,-11,13],'',0,'#effff6');
      g.restore();
    }
    function diamond(x,y,highlight){
      const col=highlight?amber:'#d4d3c6';
      g.save();g.translate(x,y);g.lineJoin='round';
      path([0,-15,15,0,0,15,-15,0],col,3.4,'#172026');
      if(highlight)path([0,-8,8,0,0,8,-8,0],'',0,col);
      else ring(0,0,3.2,'',0,col);
      g.restore();
    }
    function done(x,y){
      ring(x,y,13,'#a9bec1',2.8,'#17262b');
      path([x-7,y,x-2,y+5,x+8,y-6],ivory,3.4);
    }
    return {box,mark,path,ring,text,locker,arrow,diamond,done};
  }
  // West and starboard are drawn at one scale. The guide is calculated
  // against real collision data, including existing stair lips and lockers.
  function plate(land,route){
    const image=document.createElement('canvas');image.width=1480;image.height=762;
    const g=image.getContext('2d'),{box,mark,path,ring,text,locker,arrow,diamond,done}=tools(g);
    const {S,D,plan,zone,objects,story}=land,west=land.minI;
    const tile=80,left=60,top=82,ratio=tile/S;
    const X=x=>left+(x+D-west*S)*ratio,Y=z=>top+(z+D)*ratio;
    const current=route?.target;
    const grid='#233942';
    box('#0a151c',0,0,1480,762);
    for(let i=0;i<1480;i+=20){box('#6d92a112',i,0,1,762);box('#6d92a112',0,i,1480,1)}
    for(let i=0;i<17;i++)text(String.fromCharCode(65+i),left+40+tile*i,55,18,silver,'center',true);
    const roomName=current?zone(Math.round(current.x/S),Math.round(current.z/S)):'';
    const calls=[];
    for(let j=0;j<7;j++){
      text(j+1,25,top+40+tile*j,20,silver,'center',true);
      for(let i=west;i<plan[j].length;i++){
        let x=left+(i-west)*tile,y=top+j*tile;
        if(!land.valid(i,j)){
          for(let n=0;n<80;n+=13){
            path([x+n,y,x+80,y+80-n],'#20343c',1.2);
            path([x,y+n,x+80-n,y+80],'#20343c',1.2);
          }
          continue
        }
        let active=zone(i,j)===roomName,shut=i>=7&&!story.open;
        box(active?'#574631':shut?'#14242c':grid,x,y,80,80);
        mark(x,y,80,80,'#c9edee20',1.25);
        for(let [di,dj] of [[1,0],[-1,0],[0,-1],[0,1]]){
          if(land.valid(i+di,j+dj))continue;
          let x0=x+40+di*40,y0=y+40+dj*40;
          calls.push([x0+dj*40,y0+di*40,x0-dj*40,y0-di*40,active?amber:shut?'#486271':'#8aaab1'])
        }
      }
    }
    for(let [x,y,r,b,c] of calls)path([x,y,r,b],c,3.5);
    for(let s of land.solids){
       if(s.w<.288||s.d<.288||s.w>2.7||s.d>2.7)continue;
       const x=X(s.x-s.w),y=Y(s.z-s.d),w=ratio*s.w*2,h=ratio*s.d*2;
       box('#07121685',x,y,w,h);mark(x,y,w,h,'#81a0a975',1)
    }
    const label=(s,x,z,size=21,c='#d1e0db')=>{
       g.save();g.shadowColor='#04101a';g.shadowBlur=6;
       text(s,X(x*S),Y(z*S),size,c,'center');g.restore()
    };
    for(let j of [0,3,6]){
       const x=X(6.5*S),y=Y(j*S);
       const shut=!story.open||story.bulk?.lane===1+j/3;
       if(shut)box('#fa7955',x-3,y-36,6,72);
       box('#13212a',x-20,y-13,40,26);text('E'+(1+j/3),x,y,19,shut?'#ff9468':teal,'center',true)
    }
    for(let [s,x,z] of [['动力舱',.252,.3],['检 修 坞',-1.515,4],['观景廊',0,3.94],['货运舱',4.57,3],['医务舱',5.48,.35],['中轴',3,2.14],['逃生舱',5.75,5.53],['船员区',8.66,.19],['通信台',11.97,.483],['低温舱',11.63,3.94],['隔离井',12.07,5.592],['泵房',8.66,5.45],['中继',8,2.17]]){
      label(s,x,z,21,x>6.5&&!story.open?'#7c9299':'#ccdddf')
    }
    label('W   /   01',-1.51,3.49,17,'#658793');
    label('北',-1.54,3.034,20,'#a0b2b2');path([200,345,217,305,234,345,217,336],silver,2,grid);
    for(const q of objects){
       const x=X(q.x),y=Y(q.z);
       if(q.type==='hide')locker(x,y);
      if(q.type==='workshop'&&story.open&&!story.gear){
        box('#112c36',x-17,y-16,34,32);mark(x-17,y-16,34,32,teal,2);text('改',x,y,20,teal,'center')
      }
       if(q.type.startsWith('log')&&!story.quick){
          box(story.logs?.has(q.type)?'#345852':'#c1a46f',x-10,y-8,20,16);
          for(let h of [-4,4])ring(x+h,y,2.7,'',0,'#183138')
       }
       if(q.type==='cache'&&!q.taken){
          box('#14252a',x-10,y-10,20,20);text('+',x,y,28,amber,'center',true)
       }
       if(story.taken.has(q.type)&&!story.quick)done(x,y)
    }
    if(current){
      const points=route.line;
      if(points.length>1){
        const line=points.flatMap(q=>[X(q.x),Y(q.z)]);
        line.push(X(current.x),Y(current.z));
        g.lineJoin='round';path(line,'#07151bb3',7);g.setLineDash([15,9]);path(line,amber,3.4);g.setLineDash([])
      }
      const q=current;
      let x=X(q.x),y=Y(q.z),up=y<380,anchor=up?16:674;
      const ax=Math.max(110,Math.min(1360,x));
      path([x,y,x,up?68:655,ax,anchor],amber,2);
      box('#f8bd6d',ax-104,anchor-15,208,37);text(route.title,ax,anchor+4,20,'#191f20','center');
      if(current.type==='cold'&&!story.taken.has('heat')){
        const h=objects.find(o=>o.type==='heat');diamond(X(h.x),Y(h.z),false);
        label('也可先关',8.936,6.18,18,amber)
      }
    }
    box('#10232a',32,706,1416,46);
    arrow(73,728,-.712,.64);text('你的位置',100,728,23,ivory);
    diamond(325,728,true);text('当前目标',351,728,23,ivory);
    locker(576,728);text('藏身柜',600,728,23,ivory);
    text('+',789,727,34,amber,'center');text('补给',813,728,23,ivory);
    box('#c1a46f',970,720,22,17);text('记录',1009,728,23,ivory);
    for(let i=0;i<5;i++)box(i%2?silver:ivory,1212+i*ratio,725,ratio,7);
    text('5 m',1301,727,20,silver,'left',true);
    return {land,image,route,current,X,Y}
  }
  return function drawSchematic(canvas,land,p,phase=0,time=0){
    const route=land.story.navigation;
    let z=cache.get(canvas);
    if(!z||z.land!==land||z.route!==route){z=plate(land,route);cache.set(canvas,z)}
    const g=canvas.getContext('2d');g.save();
    g.setTransform(canvas.width/1480,0,0,canvas.height/762,0,0);g.drawImage(z.image,0,0);
    const {ring,arrow,diamond}=tools(g);
    if(z.current){
       let x=z.X(z.current.x),y=z.Y(z.current.z);
       ring(x,y,22+4*Math.cos(time*3.91),amber,2.4);
       diamond(x,y,true);
    }
    const x=z.X(p.x),y=z.Y(p.z),a=p.yaw||0;
    g.save();g.translate(x,y);g.rotate(-a);
    const sector=g.createRadialGradient(0,0,6,0,0,80);
    sector.addColorStop(0,'rgba(121,249,227,.58)');sector.addColorStop(1,'rgba(121,249,227,0)');
    g.fillStyle=sector;g.beginPath();g.moveTo(0,0);g.arc(0,0,80,-pi/2-.56,-pi/2+.56);g.closePath();g.fill();
    g.restore();ring(x,y,19,'#82e5d999',1.8,'#142c32cd');arrow(x,y,a,.78);g.restore()
  }
})();


// --- pursuit.js ---
// Navigation and sensory memory for the ORISON deck. All gameplay positions
// are in world metres on the XZ plane, including targets inside the scenery.
window.makePursuit=function(land){
  'use strict';
  const {S,D,plan,valid,solids,objects}=land;
  const {min,max,abs,sin,cos,hypot,atan2,round,ceil,sqrt}=Math;
  const ix=land.minI||0,west=ix*S-D,span=(plan[0].length-1)*S, end=(plan.length-1)*S;
  const clamp=(x,a,b)=>max(a,min(b,x));
  const distance=(a,b)=>hypot(a.x-b.x,a.z-b.z);
  const angle=(a,b)=>atan2(a.x-b.x,a.z-b.z);
  const point=a=>({x:a.x,z:a.z});
  const key=objects.find(o=>o.type==='key'), power=objects.find(o=>o.type==='power');
  const walls=solids.map(s=>({l:s.x-s.w,r:s.x+s.w,b:s.z-s.d,t:s.z+s.d}));
  const beast={x:0,z:0,yaw:0,live:false,speed:0,alert:0,seen:false,mode:'patrol',
    vent:0,vents:0,ventX:0,ventZ:0};
  const footprint=.414, pad=.47;

  // Discrete small sweeps give a round footprint even when walking diagonally
  // past a door jamb. Multiple passes handle coincident walls and piled cargo.
  function move(o,dx,dz,r=.285){
    const n=max(1,ceil(hypot(dx,dz)/max(.068,min(.16,r*.54))));
    const rr=r*r;
    for(let k=0;k<n;k++){
      o.x+=dx/n;o.z+=dz/n;
      for(let pass=0;pass<4;pass++){
        let pushed=false;
        for(const w of walls){
          if(o.x<=w.l-r||o.x>=w.r+r||o.z<=w.b-r||o.z>=w.t+r)continue;
          const x=o.x-clamp(o.x,w.l,w.r),z=o.z-clamp(o.z,w.b,w.t),d=x*x+z*z;
          if(d>=rr)continue;
          if(d>1e-12){
            const m=(r+.00001)/sqrt(d)-1;
            o.x+=x*m;o.z+=z*m;
          }else{
            const a=o.x-w.l,b=w.r-o.x,c=o.z-w.b,e=w.t-o.z;
            const closest=min(a,b,c,e);
            if(closest===a)o.x=w.l-r-.00001;
            else if(closest===b)o.x=w.r+r+.00001;
            else if(closest===c)o.z=w.b-r-.00001;
            else o.z=w.t+r+.00001;
          }
          pushed=true;
        }
        if(!pushed)break;
      }
      const g=land.story.bulk;
      if(g&&g.remaining>.212&&abs(o.z-g.z)<2.926+r&&abs(o.x-g.x)<.19+r){
         o.x=g.x+(o.x>g.x?1:-1)*(.19+r)
      }
      o.x=clamp(o.x,west+r,land.story.open?span+D-r:36.126-r);o.z=clamp(o.z,-D+r,end+D-r);
    }
    return o;
  }
  function blocked(a,b){
    const g=land.story.bulk;
    if(!g||g.remaining<.212||((a.x<36.4)===(b.x<36.4)))return false;
    return abs(a.z+(b.z-a.z)*(36.4-a.x)/(b.x-a.x)-g.z)<2.94
  }
  function strikeDoor(p,dt){
    const g=land.story.bulk;
    if(!g||g.remaining<=.414||!(g.breakIn>0||blocked(p,beast))||reason==='decoy'&&elapsed<until||p.hidden)return false;
    const target={x:g.x+(beast.x<g.x?-.912:.912),z:g.z};
    const d=distance(beast,target);
    if(!g.breakIn&&(d>4.68||!clear(beast,target,.111)||!(trail>0||reason==='sight'||reason==='alarm'||reason==='sound'||reason==='key')))return false;
    beast.seen=beast.unblocked=false;beast.mode='hunt';beast.alert=.96;
    if(!(g.breakIn>0)){begin('track');g.breakIn=.001}
    beast.yaw=angle(beast,target);
    if(d>.15){
       const travel=min(d,5.236*dt);
       move(beast,(target.x-beast.x)/d*travel,(target.z-beast.z)/d*travel,footprint);
       motion(dt,travel);return true
    }
    beast.speed=velocity=0;
    const t=g.breakIn;g.breakIn+=dt;
    beast.yaw=beast.x<g.x?-Math.PI/2:Math.PI/2;
    beast.wind=.51+.48*cos(7.68*t);beast.rush=.77*max(0,-cos(7.68*t))**5;
    for(let k=0;k<3;k++){
      const at=.397+.818*k;
      if(t>=at||g.breakIn<at)continue;
      g.impact=k+1;g.shock=1;beast.impact=1;
      if(k===2){
        g.remaining=.419;ready=1.78;begin('recover');
        investigate(g,'alarm',4.7);trail=notice=0;beast.mode='search'
      }
    }
    return true
  }
  function inside(p,w){return p.x>=w.l&&p.x<=w.r&&p.z>=w.b&&p.z<=w.t}
  function ray(a,b,pad,allowEnd){
    if(blocked(a,b))return false;
    const dx=b.x-a.x,dz=b.z-a.z,ix=1/dx,iz=1/dz;
    const left=min(a.x,b.x)-pad,right=max(a.x,b.x)+pad;
    const near=min(a.z,b.z)-pad,far=max(a.z,b.z)+pad;
    for(const w of walls){
      if(left>w.r||right<w.l||far<w.b||near>w.t)continue;
      if(allowEnd&&(inside(a,w)||inside(b,w)))continue;
      let t0=0,t1=1;
      if(abs(dx)>1e-10){
        const u=(w.l-pad-a.x)*ix,v=(w.r+pad-a.x)*ix;
        t0=max(t0,min(u,v));t1=min(t1,max(u,v));
        if(t1<t0)continue;
      }
      if(abs(dz)>1e-10){
        const u=(w.b-pad-a.z)*iz,v=(w.t+pad-a.z)*iz;
        t0=max(t0,min(u,v));t1=min(t1,max(u,v));
      }
      if(t0<=t1)return false;
    }
    return true;
  }
  function clear(a,b,r=0){return (land.story.open||((a.x>36.4)===(b.x>36.4)))&&ray(a,b,r,true)}

  // Fourteen grid intervals per module. The margin is wider than the actual
  // body, so point-to-point shortcuts have room to round a concave corner.
  const div=14,cell=S/div,nx=(plan[0].length-ix)*div+1,nz=plan.length*div+1;
  const N=nx*nz,nodes=new Array(N),edges=new Array(N);
  const queue=new Int32Array(N),prev=new Int32Array(N),visited=new Uint32Array(N);
  let visit=0;
  for(let j=0;j<nz;j++)for(let i=0;i<nx;i++){
    const id=j*nx+i,x=i*cell+west,z=j*cell-D;
    if(!valid(round(x/S),round(z/S)))continue;
    const p={x,z,id};
    if(ray(p,p,pad,false))nodes[id]=p;
  }
  for(let id=0;id<N;id++)if(nodes[id]){
    const e=edges[id]=[];
    for(const a of [1,-1,nx,-nx])if(nodes[id+a])e.push(id+a);
    for(const x of [-1,1])for(const z of [-nx,nx]){
      if(nodes[id+x]&&nodes[id+z]&&nodes[id+x+z])e.push(id+x+z);
    }
  }
  function nearest(p){
    const i=clamp(round((p.x-west)/cell),0,nx-1),j=clamp(round((p.z+D)/cell),0,nz-1);
    if(nodes[i+j*nx])return nodes[i+j*nx];
    let best=null,d=Infinity;
    for(let r=1;r<=12;r++){
      for(let y=max(0,j-r);y<=min(nz-1,j+r);y++){
        for(let x=max(0,i-r);x<=min(nx-1,i+r);x++){
          if(abs(x-i)!==r&&abs(y-j)!==r)continue;
          const q=nodes[y*nx+x];
          if(!q)continue;
          const dist=(p.x-q.x)**2+(p.z-q.z)**2;
          if(dist<d&&clear(p,q)){best=q;d=dist}
        }
      }
      if(best&&sqrt(d)<(r+.45)*cell)return best;
    }
    return best||nodes.find(Boolean);
  }
  function route(a,b){
    const dest=nearest(b);
    if(ray(a,dest,footprint+.017,false))return dest;
    const start=nearest(a).id,goal=dest.id;
    visit++;let r=0,w=1;queue[0]=start;visited[start]=visit;prev[start]=-1;
    while(r<w&&visited[goal]!==visit){
      const u=queue[r++];
      for(const v of edges[u]){
        if(visited[v]===visit||land.story.bulk&&blocked(nodes[u],nodes[v]))continue;
        queue[w++]=v;prev[v]=u;visited[v]=visit;
      }
    }
    if(visited[goal]!==visit)return nodes[start];
    for(let k=goal;k!==start;k=prev[k]){
      if(ray(a,nodes[k],footprint+.01,false))return nodes[k];
    }
    return nodes[start];
  }
  // Build a compact, collision-checked polyline for the player's chart. The
  // creature uses a larger body, so the same node graph is conservative.
  function trailTo(from,destination){
    const start=nearest(from);
    const facing=destination.rot||0,tip={x:destination.fx??destination.x,z:destination.fz??destination.z};
    const staging={x:tip.x+sin(facing)*.91,z:tip.z+cos(facing)*.91};
    let goal=nearest(destination.fx==null?destination:staging);
    visit++;let r=0,w=1;queue[0]=start.id;visited[start.id]=visit;prev[start.id]=-1;
    while(r<w&&visited[goal.id]!==visit){
      const u=queue[r++];
      for(const v of edges[u]){
        if(visited[v]===visit||land.story.bulk&&blocked(nodes[u],nodes[v])||!land.story.open&&nodes[v].x>36.02)continue;
        queue[w++]=v;prev[v]=u;visited[v]=visit;
      }
    }
    if(visited[goal.id]!==visit)return [];
    const track=[];let idx=goal.id;
    while(idx!==-1){track.push(nodes[idx]);idx=prev[idx]}
    let origin=from;
    const result=[point(origin)];
    while(track.length){
       let k=0;
       while(k<track.length-1&&!ray(origin,track[k],.393,false))k++;
       origin=track[k];track.length=k;
       if(distance(origin,result[result.length-1])>.03)result.push(point(origin))
    }
    return result
  }
  // A short capacitor discharge is only effective when actually aimed at
  // the creature; walls and active ventilator transit occlude it.
  function blind(p){
     if(!beast.live||beast.inDuct||beast.elevation>.1||p.hidden||!clear(p,beast))return false;
     const a=cos(p.yaw+(p.back||0)-angle(p,beast));
     if(a<.61||distance(p,beast)>10.8||beast.stun>0)return false;
     begin('recover');beast.stun=2.036;beast.speed=velocity=0;
     notice=heat=trail=0;ready=3.8;beast.impact=1;beast.seen=false;
     cues('skid');way=null;replan=0;
     return true
  }
  function purge(source){
    if(!beast.live||beast.inDuct||beast.vent>0||distance(source,beast)>5.1||!clear(source,beast))return;
    if(beast.stun<=0){begin('recover');beast.impact=1;beast.speed=velocity=0;cues('skid')}
    beast.stun=max(beast.stun,1.37);notice=heat=trail=0;ready=2.6;beast.seen=false;way=null;replan=0
  }
  function resumePatrol(p,alarm=false,preferred=null){
    reset();
    let best=null,score=-1e4;
    const far=alarm?17:22;
    for(const q of rounds){
      const d=distance(q,p);
      if(d<12||!land.story.open&&q.x>35.78)continue;
      let s=-abs(d-far)-(clear(p,q)?17:0)-(q.x>36!==p.x>36?3:0);
      if(preferred)s-=distance(q,preferred)*1.72;
      if(s>score){best=q;score=s}
    }
    if(!best)best=nearest({x:0,z:16.8});
    Object.assign(beast,{x:best.x,z:best.z,live:true,yaw:angle(best,p),mode:'search',alert:.23,hatches:1,unblocked:false,seen:false});
    phase=alarm?2:1;grace=3.1;firstContact=shortcut=true;
    investigate(p,alarm?'alarm':'patrol',alarm?10.3:7.3);
  }
  function breach(p,id){
    if(!beast.live||beast.inDuct||beast.seen||beast.stun>0||id<3||!land.story.open)return false;
    let entry=[[44.8,11.2],[61.6,11.2],[56,16.8],[50.4,33.6],[72.8,22.4]][id-3];
    const goal=nearest({x:entry[0],z:entry[1]});
    if(distance(p,goal)<7.41||distance(beast,p)<9.1||distance(goal,beast)<6.6)return false;
    ductExit(goal,false);beast.hatch=id;beast.hatches|=1<<id;
    transit.intercept=point(p);return true
  }
  const rounds=land.cells.filter(c=>!c.prop&&!c.detail).map(c=>nearest(c));
  let elapsed,phase,focus,until,reason,trail,way,replan,velocity,notice,soundWait,
    linger,grace,hiddenTime,firstContact,shortcut,lastDist,patrolIndex,lingerYaw;
  // A rush commits to a heading before the first stride. It can miss, and
  // every collision is swept with the same body radius as the regular gait.
  let entryDelay=0,stageClock=0,ready=0,lockedYaw=0,steps=0,heat=0,checked=0,lastKind='',noiseAt=0;
  const wrap=a=>atan2(sin(a),cos(a));
  function cues(name){beast.events.push(name)}
  function begin(next){
    stageClock=0;beast.stage=next;
    beast.wind=beast.rush=beast.recover=0;
  }
  function motion(dt,metres){
    beast.speed=metres/max(.0001,dt);
    let cadence=1.19+1.29*clamp(beast.speed/5.15,0,1)+.09*max(0,beast.speed-5.15);
    const next=steps+metres/cadence;
    if(Math.floor(steps*2)<Math.floor(next*2)){
       beast.stamp=1;beast.side=Math.floor(next*2)%2?1:-1;cues('step');
    }
    steps=next;beast.stride=steps%1;
  }
  function drive(dt,p,d,bearing,sightline,distracted,facing){
    const s=beast.stage;
    if(s==='track'){
      if(ready>0||!beast.seen||heat<.4||elapsed<grace-.5||d<4.4||d>9.85||facing<.88||distracted||!ray(beast,p,footprint+.04,false))return false;
      lockedYaw=bearing;begin('coil');cues('gather');
    }
    stageClock+=dt;
    if(beast.stage==='coil'){
       if(distracted||p.hidden){begin('track');ready=2.9;return false}
       const f=clamp(stageClock/.69,0,1);
       beast.wind=f;
       // The final 0.22s are a readable tell. Late lateral movement escapes it.
       if(f<.68&&sightline)lockedYaw=bearing;
       beast.yaw+=clamp(wrap(lockedYaw-beast.yaw),-dt*3.3,dt*3.3);
       const prev=point(beast),j=dt*min(velocity,3.85)*(1-f)**3;
       move(beast,-j*sin(beast.yaw),-j*cos(beast.yaw),footprint);
       motion(dt,distance(prev,beast));velocity=beast.speed;
       if(f>=1){begin('rush');beast.yaw=lockedYaw;cues('spring')}
       return true;
    }
    if(s==='rush'){
       const f=clamp(stageClock/.83,0,1),r=dt*(7.1+3.45*sin(Math.PI*f));
       beast.rush=sin(f*Math.PI)**.48;
       const old=point(beast);
       move(beast,-r*sin(lockedYaw),-r*cos(lockedYaw),footprint);
       const delta=distance(old,beast);
       motion(dt,delta);velocity=beast.speed;
       if(f>=1||delta<.87*r){
          begin('recover');beast.impact=1;cues(delta<.87*r?'crash':'skid');
          ready=3.97;way=null;replan=0;velocity=0;beast.recover=1;
       }
       return true
    }
    if(s==='recover'){
       beast.recover=clamp(1-stageClock/.784,0,1);
       beast.yaw+=clamp(wrap((sightline?bearing:lockedYaw)-beast.yaw),-dt*2.5,dt*2.5);
       beast.speed=velocity=0;
       if(stageClock>=.784)begin('track');
       return true;
    }
    return false;
  }
  function siren(x,z){
    alarmSounded=true;
    if(!beast.live||beast.seen||trail>0||reason==='decoy'&&elapsed<until)return;
    investigate({x,z},'alarm',10.3)
  }
  function reset(){
    Object.assign(beast,{x:0,z:0,yaw:0,speed:0,live:false,seen:false,mode:'patrol',
      alert:0,vent:0,vents:0,ventX:0,ventZ:0});
    elapsed=phase=until=trail=replan=velocity=notice=soundWait=linger=grace=0;
    begin('track');
    Object.assign(beast,{stun:0,unblocked:false,events:[],stride:0,stamp:0,impact:0,side:0,onscreen:false,heat:0});
    entryDelay=0;ready=2.25;steps=heat=checked=noiseAt=0;lastKind='';
    alarmSounded=usedAfterAlarm=false;transit=null;beast.inDuct=false;beast.hatch=beast.hatches=0;beast.elevation=beast.drop=0;
    hiddenTime=patrolIndex=lingerYaw=0;lastDist=Infinity;
    firstContact=shortcut=false;focus=way=null;reason='';
  }
  function investigate(p,kind,seconds){
    if(!focus||reason!==kind||distance(focus,p)>.64){replan=0;way=null}
    focus=point(p);reason=kind;until=elapsed+seconds;linger=0;
  }
  function spawn(player){
    reset();
    const pos=nearest({x:.008,z:S*3+.43});
    beast.x=pos.x;beast.z=pos.z;beast.live=true;beast.yaw=angle(beast,player);
    beast.mode='search';beast.alert=.25;phase=1;grace=3.0;
    beast.hatches=1;beast.vent=1.483;beast.inDuct=true;beast.elevation=3.24;cues('grille');
    investigate(player||power,'power',10.8);
  }
  function pursuitStart(p){
    reset();
    const q=nearest({x:34.06,z:-.32});
    Object.assign(beast,{x:q.x,z:q.z,live:true,yaw:angle(q,p),mode:'hunt',alert:.93,seen:true,unblocked:true,hatches:3});
    firstContact=shortcut=true;phase=2;elapsed=1.01;grace=2.65;lastDist=distance(q,p);
    entryDelay=1.47;ready=1.02;heat=.83;notice=1;trail=2.38;
    investigate(p,'sight',4.8);cues('notice');lastKind='hunt';noiseAt=4.1;
  }
  // Hear the last transmission, never home on a moving player.
  function resonator(p){
    if(!beast.live||beast.seen||beast.stage==='rush'||beast.stun>0||beast.inDuct||trail>0)return false;
    investigate(p,'sound',9.12);
    soundWait=1.28;beast.mode='search';beast.alert=max(beast.alert,.52);
    return true
  }
  function bait(x,z,seconds=6){
    if(!beast.live||((lastDist<3.9||beast.stage==='rush')&&beast.mode==='hunt'))return;
    trail=notice=0;beast.seen=false;if(beast.stage==='coil'){begin('track');ready=2.6}
    investigate({x,z},'decoy',max(.15,seconds));beast.mode='search';
  }
  function patrol(away){
    // Vary the destination, but bias long patrol legs toward the active deck.
    // A checked locker is abandoned in favour of a distant intersection.
    const circuit=land.story.open&&!land.story.quick&&phase<2?[[8,0],[11,0],[12,1],[13,3],[10,3],[11,6],[8,6],[8,3],[8,1]]:phase<2?[[3,0],[5,0],[6,2],[6,3],[3,3],[3,1]]:
      [[6,3],[6,5],[4,6],[3,6],[3,3],[6,3],[6,1]];
    const k=circuit[patrolIndex++%circuit.length],goal={x:S*k[0],z:S*k[1]};
    let selected=null,best=-Infinity;
    for(const q of rounds){
      const d=distance(beast,q);
      if(d<7||d>31||(!land.story.open||land.story.quick)&&q.x>36.01)continue;
      let value=-distance(q,goal)*.66-abs(d-15)*.26+Math.random()*3;
      if(away){
        const separation=distance(q,away);
        if(separation<10)continue;
        value+=separation*.48+(separation>d?3:0);
      }
      if(value>best){selected=q;best=value}
    }
    investigate(selected||nearest(goal),'patrol',16.5);
  }
  let transit=null,usedAfterAlarm=false,alarmSounded=false;
  function ductExit(pos,finishing=false){
    const prev=point(beast),length=distance(prev,pos),duration=clamp(length/17.9+.72,1.32,2.43);
    transit={prev,pos,duration,finishing};
    beast.hatch=finishing?2:1;beast.hatches|=1<<beast.hatch;
    beast.vent=duration;beast.vents++;beast.ventX=pos.x;beast.ventZ=pos.z;
    beast.elevation=3.57;beast.seen=false;beast.unblocked=false;beast.inDuct=true;
    velocity=beast.speed=notice=trail=heat=0;way=null;replan=0;
    begin('track');cues('grille')
  }
  function vent(player){
    if(player.hidden||beast.vent>0||beast.stage!=='track'||trail>0||beast.seen||
       (reason==='decoy'&&elapsed<until)||clear(player,beast))return;
    if(phase===1&&!land.story.open&&!shortcut&&!firstContact&&elapsed>=2.3&&elapsed<12.5&&
      player.x>=14&&player.x<=25&&abs(player.z)<3.3&&distance(player,beast)>12){
       const exit=nearest({x:6*S-.15,z:18.6});
       if(clear(player,exit)||distance(player,exit)<13)return;
       shortcut=true;ductExit(exit)
    }
    if(phase===2&&!usedAfterAlarm&&alarmSounded&&player.z>20.6&&player.x>28&&
       player.equalise>=0&&player.equalise<.63&&distance(player,beast)>16&&beast.z<12.7){
       const exit=nearest({x:27.1,z:16.8});
       if(distance(player,exit)<6.95||clear(player,exit))return;
       usedAfterAlarm=true;ductExit(exit,true)
    }
  }
  function descend(dt){
     const prev=beast.vent;beast.vent=max(0,beast.vent-dt);
     const e=beast.vent;
     if(transit){
        const a=clamp((transit.duration-e)/(transit.duration-.62),0,1);
        beast.x=transit.prev.x+(transit.pos.x-transit.prev.x)*a;
        beast.z=transit.prev.z+(transit.pos.z-transit.prev.z)*a;
        beast.yaw=transit.intercept?angle(transit.pos,transit.intercept):transit.finishing?-Math.PI/2:angle(transit.pos,key)
     }
     beast.inDuct=e>.62;
     const free=clamp((.62-e)/.42,0,1);
     beast.elevation=max(0,3.24*(1-free*free));
     beast.drop=e>.2?.22:sin(e/.2*Math.PI)*.95;
     if(prev>.2&&e<=.2){beast.impact=.93;cues('drop')}
     if(!e){
        if(transit&&reason!=='decoy'){
           if(transit.intercept)investigate(transit.intercept,'vent',9.1);
           else if(phase===2)investigate(transit.finishing?{x:33.6,z:34.2}:key,transit.finishing?'alarm':'key',10.2);
           else investigate({x:6*S,z:S*2.17},'vent',14)
        }
        transit=null;
     }
  }
  function tick(dt,p,newPhase){
    if(!beast.live)return false;
    if(beast.stun>0){
       beast.stun=max(0,beast.stun-dt);beast.speed=0;beast.recover=.72+.08*sin(41*beast.stun);
       beast.mode='search';beast.seen=false;beast.alert=.63;
       beast.unblocked=clear(beast,p);beast.stamp=0;
       if(!beast.stun){begin('recover');stageClock=.15;investigate(p,'sound',2.9)}
       return false
    }
    if(entryDelay>0){
       entryDelay=max(0,entryDelay-dt);
       if(p.speed<.3&&entryDelay>0&&reason!=='decoy'){
          beast.wind=.118+.22*(1-entryDelay/1.47);
          return false
       }
       entryDelay=0;beast.wind=0
    }
    ready-=dt;beast.stamp*=Math.exp(-13*dt);beast.impact*=Math.exp(-6*dt);
    elapsed+=dt;replan-=dt;soundWait-=dt;trail=max(0,trail-dt);
    if(newPhase>=2&&phase<2){
      phase=2;grace=max(grace,elapsed+1.01);ready=max(ready,1.1);
      if(reason!=='decoy')investigate(p,'key',12);
    }
    vent(p);
    if(beast.vent>0){
       descend(dt);
       beast.speed=0;beast.unblocked=false;
       beast.mode='search';beast.seen=false;
       return false
    }
    if(strikeDoor(p,dt))return false;
    const d=lastDist=distance(beast,p),bearing=angle(beast,p);
    const facing=cos(beast.yaw-bearing),looking=cos(p.yaw+(p.back||0)-bearing-Math.PI),beam=p.light&&looking>.61;
    const running=p.speed>3.58&&!p.crouch;
    const distracted=reason==='decoy'&&elapsed<until;
    const sightline=!p.hidden&&d<27&&clear(beast,p);
    beast.onscreen=sightline&&looking>.54;beast.unblocked=sightline;
    if(sightline&&(d<8.25||looking>.63))firstContact=true;
    const close=d<2.12||(d<4.2&&running);
    const range=(beam?25:p.light?18.9:p.crouch?6.7:14.5)+(phase===2?1.7:0);
    const tracking=(trail>0||beast.mode==='hunt');
    const sensed=sightline&&elapsed>.77&&beast.vent<=0&&
      (close||d<(tracking?max(range,17.25):range)&&
        (facing>(tracking?-.46:.03)||beam||(d<4.7&&!p.crouch)))&&
      (!distracted||d<1.54);
    notice=clamp(notice+dt*(sensed?(close?16:beam||running?6.5:p.crouch?2:3.6):-3.05),0,1);
    beast.seen=!!(sensed&&(notice>.54||close||tracking));
    const heard=!p.hidden&&p.speed>.35&&!distracted&&beast.vent<=0&&
      d<(p.crouch?1.78:running?20.1:7.1)*(sightline?1:.61)*(land.story.gear==='silent'?.5:1);
    if(beast.seen){
      trail=2.38;
      investigate(p,'sight',4.8);
    }else{
      if(heard&&soundWait<=0&&(!trail||running)){
        soundWait=running?.34:.73;
        investigate(p,'sound',running?5.2:3.85);
      }
    }
    if(p.hidden){
      notice=trail=0;
      hiddenTime=d<4.65?hiddenTime+dt:0;
      if(hiddenTime>.3&&d<2.28&&!checked&&!distracted){
        checked=1;beast.impact=.79;cues('locker');
      }
      if(hiddenTime>2.88&&reason!=='patrol'&&!distracted){
        patrol(p);hiddenTime=0;
      }
    }else {hiddenTime=0;checked=0}
    if(reason==='decoy'&&elapsed>=until&&!p.hidden){
      // The sirens in the launch corridor are audible from the medical deck.
      if(phase>=2)investigate({x:33.6,z:25.52},'alarm',10.3);
      else patrol(null)
    }
    if(!focus||elapsed>=until)patrol(p.hidden?p:null);
    const hunting=beast.seen||trail>0||beast.stage==='rush';
    heat=clamp(heat+dt*(beast.seen?1:-.53),0,2.2);beast.heat=heat;
    if(beast.seen&&lastKind!=='hunt'&&elapsed>noiseAt){cues('notice');noiseAt=elapsed+3.6}
    lastKind=hunting?'hunt':reason;
    beast.mode=hunting?'hunt':reason==='patrol'?'patrol':'search';
    const excitement=hunting?1:reason==='patrol'?.092:reason==='decoy'?.69:reason==='key'?.7:.447;
    beast.alert+=(excitement-beast.alert)*(1-Math.exp(-dt*(hunting?5.3:1.87)));
    if(!p.hidden&&elapsed>grace&&beast.vent<=0&&d<(beast.stage==='rush'?1.31:beast.stage==='recover'?.66:1.22)&&sightline&&clear(beast,p,.058)){
      beast.yaw=bearing;beast.speed=velocity=0;beast.seen=true;beast.mode='hunt';return true;
    }
    if(drive(dt,p,d,bearing,sightline,distracted,facing))return false;
    if(replan<=0||!way||distance(way,beast)<.18){
      way=route(beast,focus);replan=hunting?.114:.22;
    }
    const ahead=distance(beast,way);
    const arrived=!beast.seen&&(ahead<.19||distance(beast,focus)<.56);
    let wanted=hunting?(phase===2?5.19:4.96)+.22*min(1,heat):
      reason==='decoy'?4.24:reason==='key'?3.82:reason==='sound'?3.34:
      reason==='alarm'?4.96:reason==='power'?3.48:reason==='vent'?1.56:reason==='patrol'?1.78:2.48;
    let desired=beast.seen&&ray(beast,p,footprint,false)?bearing:angle(beast,way);
    if(!land.story.quick&&land.story.mode==='story')wanted*=hunting?.793:.879;
    if(arrived){
      if(linger<=0)lingerYaw=beast.yaw;
      linger+=dt;wanted=0;desired=lingerYaw+sin(linger*3.1)*1.32;
      if(linger>(reason==='patrol'?.77:1.68)&&!distracted)patrol(p.hidden?p:null);
    }else linger=0;
    if(elapsed<.88||beast.vent>0)wanted=0;
    const turn=atan2(sin(desired-beast.yaw),cos(desired-beast.yaw));
    const turnLimit=dt*(hunting?6.19:3.89);
    beast.yaw+=clamp(turn,-turnLimit,turnLimit);
    wanted*=max(.06,cos(turn*.84));
    velocity+=clamp(wanted-velocity,-dt*11.7,dt*(hunting?8.54:6.25));
    const travel=min(ahead,velocity*dt);
    const oldX=beast.x,oldZ=beast.z;
    if(travel>.000001&&!arrived){
      // Stop exactly on each bend. Facing eases toward the next heading, but
      // the collision centre follows the safe, line-smoothed segment.
      move(beast,(way.x-oldX)*travel/ahead,(way.z-oldZ)*travel/ahead,footprint);
    }
    motion(dt,hypot(beast.x-oldX,beast.z-oldZ));
    return false;
  }
  function step(dt,p,phase=1){
    if(!beast.live||dt<=0)return false;
    const n=max(1,ceil(dt/.042));
    for(let i=0;i<n;i++)if(tick(dt/n,p,phase))return true;
    return false;
  }
  reset();
  return {move,clear,spawn,step,beast,bait,resonator,reset,siren,pursuitStart,trailTo,blind,resumePatrol,breach,purge};
};


// --- manifest.js ---
// A recording repeats every four seconds. Each piece of evidence has both
// a physical location on the deck and an entry in the persistent flight log.
function flightPlan(land){
 const pages={
  log0:['林敏　·　交接单','检修坞　/　17 日 22:14',
   '哥，柜子上那盆绿萝又长了。周工拿扎带把它吊到餐桌上方，吃饭得低着头。\n\n下班拍了一张合照，留给你。出勤照里我总眨眼，只有这一张没有。\n\n要是我在值班，照老规矩。敲两下，等四秒，我回三下。'],
  logA:['周远　·　停电说明','动力舱　/　18 日 04:52',
   'C04 送来的样本找不到耳朵，却对泵轴的震动有反应。我停了回流泵，金属管里还响了四十秒。\n\n那东西的关节上有一层反光膜。我拿维修灯闪了一下，它缩回了格栅。\n\n船长要我切断电源。备用熔芯放在检修坞北墙。'],
  logB:['戴医生　·　留观笔记','医务舱　/　18 日 05:26',
   '它学会了叫我的名字。隔着两道气闸，那声音和我妻子一模一样。\n\n我妻子没上过这艘船。可是昨天夜里，我在医务舱放过她的家信。\n\n样本从 C04 出来之后，循着管线爬进了隔离井。它在用整艘船说话。'],
  logC:['何川　·　未发出的命令','逃生舱　/　18 日 06:58',
   '拖船已经调头，十七人撤离。可母舰还在报十八个心跳。\n\n我留了一架空艇。林敏坚持要回通信台，把求救录音从天线里抹掉。\n\n在隔离井选择断开信标，能让那东西永远留在这里。如果能找到全部原始记录，就把它们和隔离令一起发回去。'],
  logE:['林敏　·　发射清单','通信台　/　18 日 07:12',
   '通讯簿只记了前三次呼叫。我剪掉第四声，把原带带回了寝舱。\n\n回放时，每四秒钟就能听到我哥的敲门声。明明他还在地球。\n\n我把自己的话录在另一轨。两条线叠到一起，就能听见。'],
  logF:['周远　·　冷冻记录','低温舱　/　18 日 07:39',
   '日志延迟上传。\n\n我和林敏试了一遍，蓝阀和红阀顺序不限，转到绿灯就行。排气声能让它停一下，但它缓过来以后会直奔声源。别走回头路。\n\n我从第三道隔离门钻回了救生区。她没跟上来。'],
  logG:['林敏　·　最后一轨','隔离井　/　18 日 07:54',
   '哥，你不会真的飞了两年，就为了一个没有署名的信号吧。\n\n我把它关进井里了。只要没人接通电源，门就不会开。\n\n如果你已经进来了，别再敲门。你听到的第三下，已经不是我敲的了。']
 };
 const sectors={yard:'检修坞',power:'动力舱',lab:'医务舱',vista:'观景廊',spine:'中轴通道',hold:'货运舱',escape:'逃生舱',link:'接驳通道',crew:'船员区',bridge:'通信台',cond:'中继站',cryo:'低温舱',pump:'泵房',choir:'隔离井',lock:'隔离门'};
 const steps=[
 ['fuse','检修坞','取回备用熔芯','沿检修井边缘前往西北角，找黄灯工作台','拆下熔芯','熔芯已取走'],
 ['power','动力舱','恢复辅助电源','前往北侧终端，接通配电线路','更换熔芯','供电正常'],
 ['key','医务舱','取得通行卡','沿北侧通道向东，查看医疗终端','取出通行卡','通行卡已拿取'],
 ['tape','船员区','找回林敏的母带','穿过 E1，检查餐桌后方的合照','取走母带','母带已回收'],
 ['radio','通信台','分离求救信号','向东到弧形舷窗下的主控台','接入母带','已完成解码'],
 ['cold','低温舱','关闭低温阀','沿右舷向南，找到蓝色手轮','转动低温阀','低温阀已关'],
 ['heat','泵房','关闭回流阀','经中继站南下，寻找红色手轮','转动回流阀','回流阀已关'],
 ['seal','隔离井','处置信标','隔离井东南角有一台独立控制器','接入隔离系统','信标已处置'],
 ['exit','逃生舱','登艇撤离','经 E3 返回西区，靠近圆窗气闸','开启逃生气闸','气闸关闭']
 ].map(([id,zone,title,hint,verb,done],i)=>({id,zone,title,hint,verb,done,num:String(i+1).padStart(2,'0')}));
 const byId=Object.fromEntries(steps.map(q=>[q.id,q]));
 const titles=['未接来电','余电','隔离失效','一张合照','第二声道','降温','排空','分岔','回声'];
 const get=id=>land.objects.find(o=>o.type===id);
 const story=land.story;
 const logs=new Set();
 const checkpoint='orison.echo.save.2',completed='orison.echo.endings.2';
 let saved=null,finals=[];
 function forget(){saved=null;try{localStorage.removeItem(checkpoint)}catch{}}
 function valid(data){
   if(!data||data.version!==2||!Array.isArray(data.ids)||!Array.isArray(data.logs)||!Array.isArray(data.loot)||!data.player)return false;
   const {x,z,yaw,pitch}=data.player;
   if(![x,z,yaw,pitch,data.time,data.charges].every(Number.isFinite)||!land.valid(Math.round(x/5.6),Math.round(z/5.6)))return false;
   if(!data.ids.every(k=>byId[k]&&k!=='exit')||!data.logs.every(k=>pages[k])||data.ids.length!==new Set(data.ids).size)return false;
   if(data.gear&&(!data.ids.includes('key')||data.logs.length<2||!['pulse','silent','relay'].includes(data.gear)))return false;
   if(data.ids.includes('seal')&&!['mute','reply'].includes(data.signal))return false;
   for(let i=0;i<data.ids.length;i++)if(data.ids[i]!==steps[i].id&&!(i===5&&data.ids[i]==='heat'||i===6&&data.ids[i]==='cold'))return false;
   return true
 }
 try{
   const q=JSON.parse(localStorage.getItem(checkpoint));if(valid(q))saved=q;
   const ends=JSON.parse(localStorage.getItem(completed));if(Array.isArray(ends))finals=ends.filter(n=>[0,1,2].includes(n))
 }catch{}
 function save(p,duration,charges){
   if(story.quick)return false;
   saved={version:2,player:{x:p.x,z:p.z,yaw:p.yaw,pitch:p.pitch},ids:[...story.taken],logs:[...logs],time:duration,charges,signal:story.signal,mode:story.mode,gear:story.gear,
     loot:land.objects.filter(o=>o.type==='cache'&&o.taken).map(o=>o.x)};
   try{localStorage.setItem(checkpoint,JSON.stringify(saved));return true}catch{return false}
 }
 function restore(p){
   if(!valid(saved))return null;
   const q=saved;
   Object.assign(p,q.player);
   for(const k of q.ids)story.taken.add(k);
   for(const k of q.logs)logs.add(k);
   for(const o of land.objects)if(o.type==='cache')o.taken=q.loot.includes(o.x);
   story.gear=['pulse','silent','relay'].includes(q.gear)?q.gear:'';story.signal=q.signal;story.open=story.taken.has('key');story.mode=q.mode==='story'?'story':'normal';
   return q
 }
 function reset(quick,mode){
    story.taken.clear();story.progress={};story.signal='';story.mode=mode;story.state='';story.quick=quick;story.open=false;
    story.t0=story.pulse=0;story.forceDoors=false;story.jet=story.bulk=null;story.gear='';story.gateLock=0;
    logs.clear();
    if(quick)for(const q of steps.slice(0,-1))story.taken.add(q.id)
 }
 function active(){
    return steps.find(q=>!story.taken.has(q.id))||steps[8]
 }
 function allowed(id){
   if(story.quick)return id==='exit';
   return active().id===id||id==='heat'&&active().id==='cold';
 }
 function result(){
   const index=story.signal==='reply'?0:logs.size===Object.keys(pages).length?2:1;
   if(!finals.includes(index)){finals.push(index);try{localStorage.setItem(completed,JSON.stringify(finals))}catch{}}
   return [
    ['第三下','接收站回了三下敲击。你看见救援船从行星背后转向。\n九号甲板的生命计数，从一跳到二。'],
    ['静默区','天线熄灭，最近的拖船从航图上划去了这片空域。\n后来，你常常想起一张合照。四个人里，有一个没有眨眼。'],
    ['留声','七份原始记录送达地面。拖船接走了你，也封锁了航道。\n第二年，值班室多了一盆绿萝。你终于能把那张照片挂在墙上。']
   ][index]
 }
 const briefings=[
  '搜救艇在船尾对接。你收到妹妹林敏的求救信号，距货舰失联已过去两年。找到备用熔芯，恢复通讯。',
  '检修井已全面断电。带上熔芯，在动力舱重新接通配电板。',
  '供电恢复，隔离锁也失效了。医务舱有一张可以开启右舷隔离门的通行卡。',
  '隔离解除。值班表显示林敏最后一次在 B 区寝舱打卡。找到她留下的母带。',
  '林敏把留言藏在了反相声道里。把母带带到通信台，校准两个波形。',
  '求救信号是样本在模仿人声。隔离装置卡在高压状态，需要关闭低温阀和回流阀。顺序不限。',
  '第一条管线已关闭。还差另一道阀门，留意手轮上方的指示灯。',
  '压力已经降低。隔离井的信标正在呼叫过往船只。决定如何处置它。',
  '救生艇开始自检。立即穿过南侧隔离门，返回逃生区。气闸平衡舱压后才能离开。'
 ];
 return {sectors,steps,byId,get,active,allowed,pages,logs,titles,result,save,restore,reset,forget,
   setMode(v){if(saved){saved.mode=v;try{localStorage.setItem(checkpoint,JSON.stringify(saved))}catch{}}},saved:()=>saved,finished:()=>finals.length,brief:()=>briefings[Math.min(8,story.taken.size)]}
}


// --- station.js ---
// Physical puzzle state is independent of the DOM so that leaving an
// interface never sets the corresponding mission flag.
function repeater(){
 const target=[6,12,5,9,5,6,10,3,9];
 const rotate=v=>((v<<1)&15)|(v>>3);
 let current,carrier,delay;
 function reset(){
   current=target.map((v,i)=>{for(let j=0;j<[0,1,1,2,1,3,0,3,0][i];j++)v=rotate(v);return v});
   carrier=4;delay=13
 }
 function flood(){
   const on=new Set(),todo=current[3]&8?[3]:[];
   while(todo.length){
     const i=todo.pop();if(on.has(i))continue;
     on.add(i);
     for(let [offset,bit,back] of [[-3,1,4],[1,2,8],[3,4,1],[-1,8,2]]){
       const j=i+offset;
       if(j<0||j>8||Math.abs(j%3-i%3)>1)continue;
       if(current[i]&bit&&current[j]&back)todo.push(j)
     }
   }
   return on
 }
 reset();
 return {reset,cells:()=>current.slice(),turn(i){if(i>=0&&i<9)current[i]=rotate(current[i])},flood,
   voltage:()=>!!(flood().has(5)&&current[5]&2),
   fix(){let i=[3,0,1,4,7,8,5].find(n=>current[n]!==target[n]);if(i!=null)current[i]=target[i];return i},
   tune(a,b){carrier=Math.max(1,Math.min(16,Math.round(a)));delay=Math.max(0,Math.min(16,Math.round(b)))},
   values:()=>[carrier,delay],sync:()=>Math.max(0,100-6*Math.abs(11-carrier)-5*Math.abs(5-delay)),locked:()=>carrier===11&&delay===5}
}
function shipStation($,book,img,sound,confirm,close){
 const network=repeater(),keys=['power','radio','seal','workshop'],q=n=>$(n);
 let index=4,kind='power',page='summary',last=-1,cursor=0;
 const labels={
  power:['AUX   /   01','辅助配电','轻触模块或按对应数字旋转导线。将左侧电源接到右侧输出。','合上总闸'],
  radio:['RX   /   05','母带解码','调节频率和相位，让琥珀色母带曲线与蓝色信号重合。','播放隐藏声道'],
  workshop:['R - 17   /   中继站','生命维持系统','两份船员记录已认证。剩余功率只能安装一个模组，确认后无法更换。','安装模组'],
  seal:['DISTRESS   /   08','最后一次呼叫','信标正向最近的拖船循环发送林敏的声音。气闸将在操作后解锁。','执行指令'],
  journal:['ARCHIVE   /   09','航行记录','甲板档案','返回甲板']
 };
 const fx=()=>sound.cue('log');
 function wire(i,mask,on){
   const branches=['M32 32V0','M32 32H64','M32 32V64','M32 32H0'];
   let d=branches.filter((_,j)=>mask&(1<<j)).join(' ');
   return '<button class="socket '+(on?'on ':'')+(index===i?'selected':'')+'" aria-label="旋转模块 '+(i+1)+'" data-socket="'+i+'"><svg viewBox="0 0 64 64"><path d="'+d+'"/><circle cx="32" cy="32" r="6"/></svg><small>'+(i+1)+'</small></button>'
 }
 function circuit(){
    const lit=network.flood();
    q('bus').innerHTML=network.cells().map((v,i)=>wire(i,v,lit.has(i))).join('');
    q('meter').textContent=network.voltage()?'24.0 V   /   线路接通':'00.0 V   /   线路断开';
    q('apply').disabled=!network.voltage();
    q('portOut').className=network.voltage()?'on':''
 }
 function dial(){
   const [a,b]=network.values();
   q('carrier').value=String(a);q('delay').value=String(b);
   q('waveA').textContent=(1418.2+a*.2).toFixed(1)+' MHz';q('waveB').textContent=(b*12)+'°';
   q('meter').textContent='同步率  '+network.sync()+' %';
   q('apply').disabled=!network.locked();
   const g=q('trace').getContext('2d');
   g.fillStyle='#041317';g.fillRect(0,0,840,246);
   for(let x=0;x<841;x+=21){g.fillStyle=x%105===0?'#26504f':'#122f32';g.fillRect(x,0,1.5,246)}
   for(let y=0;y<246;y+=20){g.fillStyle=y===120?'#366159':'#173237';g.fillRect(0,y,840,1)}
   for(const [freq,phi,ink,line] of [[11,5,'#5bdeed',6],[a,b,'#ffc364',3]]){
      g.beginPath();g.strokeStyle=ink;g.lineWidth=line;
      for(let i=0;i<=840;i++){
         let x=i/840,p=(x*(2+freq*.39)+phi/30)*Math.PI*2;
         const wave=(Math.sin(p)+Math.cos(p*3+.27)*.23+Math.sin(p*2+.34)*.07)*(.66+.24*Math.cos(12*x));
         g.lineTo(i,120+96*wave)
      }
      g.stroke()
   }
 }
 function choose(which){
    cursor=which;
    q('muteBeacon').className=cursor===0?'picked':'';
    q('answerBeacon').className=cursor===1?'picked':'';
    q('apply').disabled=cursor<0;
    q('apply').textContent=cursor===0?'确认切断':cursor===1?'确认发送':'执行指令';
    q('meter').textContent='取证  '+book.logs.size+' / 7'
 }
 function record(id){
   page=id;
   const complete=book.logs;
   const rows=[['summary','任务简报'],...Object.entries(book.pages).map(([k,v],i)=>[k,complete.has(k)?v[0].split('　')[0]+'　'+(i+1):'未回收　0'+(i+1)])];
   q('records').innerHTML=rows.map(([k,name])=>'<button data-entry="'+k+'" class="'+(page===k?'selected':'')+'" '+(k!=='summary'&&!complete.has(k)?'disabled':'')+'>'+name+'</button>').join('');
   const detail=book.pages[id]&&complete.has(id)?book.pages[id]:[book.active().zone+'　/　'+book.active().title,'DECK  09    •    '+book.logs.size+' / 7',book.brief()];
   q('journalName').textContent=detail[0];q('journalLocation').textContent=detail[1];q('journalText').textContent=detail[2];
   q('souvenir').hidden=id!=='log0'&&id!=='tape';
   q('meter').textContent='记录  '+book.logs.size+' / 7';
   q('paper').scrollTop=0
 }
 function equipment(n){
    cursor=n;
    for(let i=0;i<3;i++){
       const item=q('perk'+i);
       item.className=i===cursor?'picked':'';
       item.setAttribute('aria-pressed',String(i===cursor))
    }
    q('meter').textContent=n===-1?'配额  01 / 01':['闪光冷却　−50%','奔跑消耗　−30%','诱饵持续　+50%'][n];
    q('apply').disabled=n<0
 }
 for(let i=0;i<3;i++)q('perk'+i).onclick=()=>{fx();equipment(i)};
 function switchTo(id){
    kind=keys.includes(id)?id:'journal';index=4;
    const [serial,title,hint,go]=labels[kind];
    q('stationNo').textContent=serial;
    q('stationName').textContent=title;
    q('lesson').textContent=hint;
    q('lesson').hidden=kind==='journal';
    for(let k of [...keys,'journal'])q(k+'UI').hidden=k!==kind;
    q('apply').textContent=go;q('apply').disabled=false;
    q('assist').hidden=!['power','radio'].includes(kind);
    q('returnDeck').hidden=kind==='journal';
    q('terminalBody').scrollTop=0;
    if(kind==='power')circuit();
    if(kind==='radio')dial();
    if(kind==='seal')choose(-1);
    if(kind==='workshop')equipment(-1);
    if(kind==='journal')record(id);
 }
 function accept(){
    if(kind==='journal'){close();return}
    if(kind==='workshop'){
       if(cursor<0){sound.cue('deny');return}
       confirm(kind,['pulse','silent','relay'][cursor]);return
    }
    if(kind==='power'&&!network.voltage()||kind==='radio'&&!network.locked()||kind==='seal'&&cursor<0){sound.cue('deny');return}
    confirm(kind,kind==='seal'?(cursor===0?'mute':'reply'):'')
 }
 function rotate(i){index=i;network.turn(i);fx();circuit()}
 function adjust(channel,step){
    let [a,b]=network.values();
    network.tune(channel===0?a+step:a,channel===1?b+step:b);dial()
 }
 q('bus').onclick=e=>{let el=e.target.closest('[data-socket]');if(el)rotate(Number(el.dataset.socket))};
 q('records').onclick=e=>{let el=e.target.closest('[data-entry]');if(el&&!el.disabled){fx();record(el.dataset.entry)}};
 q('carrier').oninput=q('delay').oninput=()=>{network.tune(+q('carrier').value,+q('delay').value);dial()};
 for(const btn of document.querySelectorAll('[data-tune]')){
   btn.onclick=()=>{const [ch,st]=btn.dataset.tune.split(',').map(Number);fx();adjust(ch,st)};
 }
 q('muteBeacon').onclick=()=>{choose(0);fx()};q('answerBeacon').onclick=()=>{choose(1);fx()};
 q('returnDeck').onclick=close;q('apply').onclick=accept;
 q('assist').onclick=()=>{
    fx();
    if(kind==='power'){const a=network.fix();if(a!=null)index=a;circuit()}
    if(kind==='radio'){
      let [a,b]=network.values();if(a!==11)a=11;else b=5;
      network.tune(a,b);dial()
    }
 };
 function key(k){
    if(k==='Escape'||k==='J'&&kind==='journal'){close();return}
    if(k==='Enter'){accept();return}
    if(kind==='power'){
       if(/^Digit[1-9]$/.test(k))rotate(+k.slice(-1)-1);
       else if(k==='Space'||k==='E')rotate(index);
       else{index=(index+9+({ArrowUp:-3,ArrowDown:3,ArrowLeft:-1,ArrowRight:1}[k]||0))%9;circuit()}
    }
    if(kind==='radio'){
      if(k==='ArrowLeft'||k==='ArrowRight')adjust(0,k==='ArrowLeft'?-1:1);
      if(k==='ArrowUp'||k==='ArrowDown')adjust(1,k==='ArrowDown'?-1:1)
    }
    if(kind==='workshop'){
       if(/^Digit[123]$/.test(k))equipment(+k.slice(-1)-1);
       else if(k==='ArrowRight'||k==='ArrowLeft')equipment((3+cursor+(k==='ArrowRight'?1:-1))%3)
    }
    if(kind==='seal'){
      if(k==='Digit1'||k==='ArrowLeft')choose(0);
      if(k==='Digit2'||k==='ArrowRight')choose(1)
    }
 }
 if(img.crew?.image)q('souvenir').src=img.crew.image.src;
 return {open:switchTo,key,reset:network.reset};
}


// --- trailer.js ---
// Shared 27-second realtime trailer. Both the title screen and the optional
// offline render call the same cameras, rigs and timed effects.
const filmLength=27;
const filmCues=[
 [.12,'castoff'],[2.56,'ping',-.6],[3.63,'door',.2],[6.9,'tape',-.18],
 [8.31,'tapHull',-.21],[8.57,'tapHull',-.21],[10.86,'flashlight'],
 [12.57,'echoFar',.66],[12.854,'echoNear',.52],[13.33,'echoLast',.29],
 [14.04,'ping',-.46],[15.12,'ping',.54],[16.246,'vent',-.31],[17.952,'grate',-.54],
 [18.78,'slam',-.24],[19.334,'wake'],[20.009,'alarm',.264],[20.412,'ping',-.51],
 [21.12,'lure',.721],[22.169,'wake'],[22.38,'crack'],[22.79,'knock',.11],[23.4,'crush'],
 [24.86,'echoLast',.433]
];
function filmAudio(sound,t,prior){
  for(const [at,k,x=0] of filmCues)if(t>=at&&prior<at)sound.cue(k,x);
  const end=t>=23.55,hunt=t>=18.53&&!end,rush=t>=20&&t<22.2;
  for(let i=0;i<10;i++){
     let at=19.04+.299*i;
     if(t>=at&&prior<at)sound.pursue?.('step',{range:Math.max(1,8-i*.7),pan:i%2?-.29:.24,speed:4.73,exposed:true,back:false})
  }
  if(t>=21.8&&prior<21.8)sound.pursue?.('spring',{range:3.4,pan:.2,speed:6.2,exposed:true,back:false});
  sound.update({dt:t-prior,speed:rush?4.97:0,pan:.16,range:hunt?Math.max(1,8-(t-18.53)*2):90,
    alert:hunt?.93:0,seen:hunt,powered:t>14&&!end,hidden:false,stress:hunt?.91:t>8&&!end?.46:0,
    blocked:!hunt,stage:rush?'rush':'',rush:rush?.83:0,moving:hunt?5:0,pulse:t*2.3%1})
}
function filmShot(t,dt,view,orbit,reduced=false){
  const {sin,cos,PI,abs,max,min,hypot}=Math;
  const clip=n=>min(1,max(0,n)),ease=n=>clip(n)**2*(3-2*clip(n));
  const cuts=[0,3.75,7,9.43,10.81,14,16.18,18,20,22.17,23.56,filmLength];
  let k=0;while(k<cuts.length-2&&t>=cuts[k+1])k++;
  let a=cuts[k],s=t-a,span=cuts[k+1]-a,f=clip(s/span),q=f*.65+.35*ease(f);
  const between=(u,v)=>u+(v-u)*q;
  let caption='',slug='',title='',fade=1;
  if(k===0){if(s>.53&&f<.929)slug='外环货道   /   2186\n货舰失联第 730 天'}
  if(k===1&&s>.266&&f<.93)caption='有人在九号甲板发出了求救信号。';
  if(k===2&&s>.123||k===3&&f<.8)caption='哥，你要是听得见，就敲两下。';
  if(k===4&&s>1.84)caption='它回了三下。';
  if(k===5&&s>.18)slug='RX  /  04     第二声道';
  if(k===6&&s>.14)caption='别让它把别的船叫过来。';
  if(k===10)title='盲 航　｜　余 声';
  const dIn=[.58,.35,.21,.105,.069,.163,.144,.073,.033,.01,.48][k];
  const dOut=[.23,.28,.105,.12,.134,.15,.12,.061,.036,.055,.73][k];
  fade=1-ease(min(s/dIn,(span-s)/dOut));
  const info={k,fade,caption,slug,title};
  if(k===0||k===10){
     orbit(k===0?'arrival':'departure',k===0?.071+.73*f:.63+.31*f,3.18+t,false,false);
     return info
  }
  const p={x:0,z:0,yaw:0,pitch:0,step:0,speed:0,light:false,hidden:false,eye:1.62,cinematic:true,equalise:-1};
  const b={x:0,z:0,live:false,unblocked:true,inDuct:false,alert:.93,speed:0,stage:'walk'};
  let phase=1,flare=0,hit=-1,show=false;
  function move(from,to){
     [p.x,p.eye,p.z,p.yaw,p.pitch]=from.map((n,j)=>between(n,to[j]))
  }
  if(k===1){
      phase=0;move([1.02,1.53,34.76,.826,.011],[.476,1.669,32.72,.515,.019])
  }else if(k===2){
      move([49.786,1.561,6.151,-2.785,.072],[50.29,1.707,6.502,-3.14,-.049])
  }else if(k===3){
      move([48.608,1.576,1.017,-2.489,-.511],[48.942,1.59,1.117,-2.684,-.52])
  }else if(k===4){
      p.cinematic=false;p.light=true;
      move([2.081,1.594,23.133,-.671,.146],[2.117,1.68,22.35,-1.291,.001]);
      p.yaw+=.031*sin(2.84*s);p.pitch+=.047*cos(4.35*s)
  }else if(k===5){
      move([66.721,1.39,1.193,-.079,.082],[67.46,1.92,2.587,.127,.181])
  }else if(k===6){
      move([63.337,1.35,28.215,-2.18,.198],[64.417,1.83,28.58,-2.27,.152]);flare=.29
  }else if(k===7){
      move([.134,.721,24.69,-.013,.269],[.194,1.287,24.3,.03,.073]);
      const h=clip((s-.12)/.827),run=max(0,s-1.047);
      Object.assign(b,{x:.117*sin(s*3.4),z:17.34+run*2.93,live:true,yaw:PI-.212*sin(s*3.2),
          vent:max(0,.94-s),hatches:1,hatch:0,vents:1,elevation:(1-h*h)*3.12,
          drop:1-ease((s-.91)/.47),speed:ease(run*3.2)*4.86,wind:.51*(1-ease(run*3.4)),stride:run*2.095,rush:ease(run*3.2)*.76})
  }else if(k===8){
      phase=2;p.cinematic=false;show=true;flare=.46;
      Object.assign(p,{x:33.62+.076*sin(s*4.7),z:14.24+s*2.25,yaw:-.02+.047*cos(s*3),pitch:-.054,stress:.85,fear:.88,step:s*8.8,heart:.43,near:.98,speed:3.96,light:true});
      Object.assign(b,{x:33.56+.091*sin(s*4.11),z:p.z-(6.64-s*2.096),yaw:PI+.054*sin(s*4.21),live:true,speed:4.53,stride:s*1.89,rush:ease((s-1.58)*1.81)*.77});
  }else if(k===9){
      p.cinematic=false;p.x=.4;p.z=23.6;p.pitch=-.025;p.yaw=-.13;p.stress=.83;
      Object.assign(b,{x:.45,z:22.31,live:true,yaw:PI,speed:.34});
      hit=.031+.663*f;
  }
  view.draw({p,b,time:8.5+t,dt,range:hypot(b.x-p.x,b.z-p.z),bearing:.03,hit,flare,show,phase,reduced});
  return info
}


// --- cinema.js ---
// Filmed inside the active renderer. The tug, carriage, scanner and lifeboat
// have independent transforms. Geometry is instanced per material and shape.
function makeOrbit(T,view,img){
 const {sin,cos,PI,sqrt,min,max,abs}=Math,TAU=2*PI,V=(...p)=>new T.Vector3(...p);
 const scene=new T.Scene(),cam=new T.PerspectiveCamera(43,1,.19,2300),render=view.render;
 const ship=new T.Group(),crown=new T.Group(),antenna=new T.Group(),boat=new T.Group();
 scene.add(ship);ship.add(crown,antenna);scene.add(boat);
 const sky=new T.Mesh(new T.SphereGeometry(1200,36,18),new T.ShaderMaterial({
   side:T.BackSide,depthWrite:false,uniforms:{photo:{value:img.orbit},dust:{value:img.alloy},sec:{value:0}},
   vertexShader:`varying vec3 direction;
    void main(){direction=position;gl_Position=projectionMatrix*viewMatrix*vec4(position+cameraPosition,1.);gl_Position.z=gl_Position.w*.99999;}`,
   fragmentShader:`uniform sampler2D photo,dust;uniform float sec;varying vec3 direction;
    float hash(vec2 p){vec3 q=fract(p.xyx*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
    float layer(vec2 pt,float s){pt*=s;vec2 cell=floor(pt);float h=hash(cell);vec2 q=fract(pt)-vec2(.2+hash(cell+4.)*.6,.2+hash(cell+11.)*.6);
      return step(.979,h)*exp(-dot(q,q)*124.)*(.28+.64*hash(cell+9.));}
    void main(){
      vec3 d=normalize(direction);
      vec2 polar=vec2(atan(d.x,-d.z),asin(d.y));float x=polar.x,y=polar.y;
      float coast=y-.126-.36*(x+.71);
      vec2 tc=vec2(.488+.283*x,.581+coast*.76);
      vec3 surface=texture2D(photo,clamp(tc,.001,.999)).bgr;
      float rock=texture2D(dust,polar*2.322).r;
      vec3 tint=vec3(.462,.815,1.11);vec3 col=pow(mix(surface,vec3(dot(surface,vec3(.31,.5,.19))),.276),vec3(1.38))*tint;
      col*=.88+rock*.254;col+=vec3(.0023,.005,.011);
      col+=vec3(.078,.29,.78)*.18*exp(-13.*abs(coast+.063));
      float star=layer(polar,183.)+.71*layer(polar,322.);
      col+=star*vec3(.69,.87,1.)*smoothstep(.07,.28,coast);
      vec3 moon=normalize(vec3(-.842,.129,-.59));float separation=dot(d,moon);
      float r=.093;vec3 c=(d-separation*moon)/r;float mag=length(c);
      float z=sqrt(max(0.,1.-mag*mag));
      vec3 normal=normalize(c-moon*z);
      vec3 sun=normalize(vec3(-.87,.42,-.49));float light=max(0.,dot(normal,sun));
      float ng=texture2D(dust,c.xy*.24+vec2(.547,.552)).x;
      vec3 planet=.012*tint+pow(light,1.21)*vec3(.68,.72,.76)*(.48+.92*ng)+.136*tint*pow(1.-z,3.);
      if(separation>0.)col=mix(planet,col,smoothstep(.991,1.011,mag));
      float e=length(d-sun);
      col+=vec3(1.,.633,.36)*(.018/(e*e+.025)+.56*exp(-e*20.));
      gl_FragColor=vec4(col,1.);
    }`}));
 sky.renderOrder=-3;sky.frustumCulled=false;scene.add(sky);
 const d=new T.DirectionalLight(0xffdfb0,5.4);
 d.position.set(-58,44,-29);d.castShadow=true;
 const k=d.shadow.camera;Object.assign(k,{left:-46,right:46,bottom:-43,top:43,near:4,far:159});k.updateProjectionMatrix();
 d.shadow.mapSize.set(1536,1536);d.shadow.bias=-.00024;d.shadow.normalBias=.049;d.shadow.radius=1.85;
 const bounce=new T.DirectionalLight(0xa3d4ff,2.76);bounce.position.set(4,-5,7);
 const rim=new T.DirectionalLight(0xffedd6,2.88);rim.position.set(.17,5,.97);
 scene.add(d,new T.HemisphereLight(0xb2cced,0x547cb1,.66),bounce,rim);
 let seed=762174;const rand=()=>{seed=(Math.imul(1664525,seed)+1013904223)>>>0;return seed/4294967296};
 const groups=new Map(),m=new T.Object3D(),boxGeo=new T.BoxGeometry(1,1,1),tubeGeo=new T.CylinderGeometry(1,1,1,18),hubGeo=new T.CylinderGeometry(.71,1,1,24);
 const metal=new T.MeshPhongMaterial({map:img.plates,shininess:23,specular:0x4d5153}),
       cast=new T.MeshPhongMaterial({map:img.alloy,shininess:39,specular:0x354055}),
       plain=new T.MeshPhongMaterial({shininess:21,specular:0x414747}),
       glow=new T.MeshBasicMaterial({color:0xffffff});
 const iron=0x46535c,bright=0xcdd4cc,soot=0x1b2429,oxide=0xaa4526,red=0xf66628;
 function add(g,geo,mat,c){
    const key=g.id+'-'+geo.id+'-'+mat.id;
    if(!groups.has(key))groups.set(key,{g,geo,mat,items:[]});
    m.updateMatrix();groups.get(key).items.push([m.matrix.clone(),new T.Color(c)])
 }
 function box(g,c,x,y,z,a,b,h,mat=plain,rx=0,ry=0,rz=0){
    m.position.set(x,y,z);m.rotation.set(rx,ry,rz);m.scale.set(a,b,h);add(g,boxGeo,mat,c)
 }
 function pipe(g,c,A,B,r,mat=cast,geo=tubeGeo){
    const a=V(...A),b=V(...B),n=b.clone().sub(a);
    m.position.copy(a.add(b).multiplyScalar(.5));m.scale.set(r,n.length(),r);
    m.quaternion.setFromUnitVectors(V(0,1,0),n.normalize());add(g,geo,mat,c)
 }
 function torus(g,x,y,z,r,t,c,axis='x'){
    const mesh=new T.Mesh(new T.TorusGeometry(r,t,7,64),new T.MeshPhongMaterial({map:img.alloy,color:c,shininess:42}));
    mesh.rotation[axis==='x'?'y':'x']=PI/2;mesh.position.set(x,y,z);mesh.castShadow=mesh.receiveShadow=true;g.add(mesh)
 }
 function billboard(g,x,y,z,text,w,h){
    const sheet=document.createElement('canvas');sheet.width=1024;sheet.height=208;
    const ctx=sheet.getContext('2d');ctx.fillStyle='#a5a69a';ctx.fillRect(0,0,1024,208);
    ctx.fillStyle='#ae3d15';ctx.fillRect(0,0,157,208);
    ctx.fillStyle='#feecbf';ctx.font='bold 87px Arial';ctx.fillText('09',28,133);
    ctx.fillStyle='#10191f';ctx.font='bold 143px Arial';ctx.fillText(text,191,156);
    for(let i=0;i<3900;i++){ctx.fillStyle=rand()<.5?'#12192322':'#fffbce21';ctx.fillRect(rand()*1024,rand()*208,rand()*5,rand()*4)}
    const tex=new T.CanvasTexture(sheet);tex.anisotropy=4;
    const plane=new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshPhongMaterial({map:tex,color:0xc6c6b6}));
    plane.position.set(x,y,z);plane.receiveShadow=true;g.add(plane)
 }
 // Spine, trussed keel and the projecting command deck.
 pipe(ship,iron,[-41,0,0],[39,0,0],4.37,metal);
 for(let i=-40;i<42;i+=2.5){
   pipe(ship,bright,[i,0,0],[i+.37,0,0],4.78);
   for(let s of [-1,1]){
     pipe(ship,bright,[i,2.31*s,3.45],[i+2.5,2.31*s,3.45],.24,plain);
     box(ship,iron,i,-5,2.9*s,2.4,1.3,.48,cast)
   }
 }
 for(let s of [-1,1]){
   for(let i=-26;i<=22;i+=4){
     pipe(ship,iron,[i,3.89,s*2],[i+4,7.64,s*2],.12,plain);
     pipe(ship,iron,[i+4,3.89,s*2],[i,7.64,s*2],.12,plain)
   }
   box(ship,bright,-1.5,7.62,s*1.96,53.4,.39,.36,cast);
   for(let j=0;j<3;j++){
     box(ship,iron,33.73-j*1.52,j*1.84+1.62,0,12.36+j*1.14,2.33,12.11-1.6*j,metal);
     for(let i=0;i<22;i++){
       box(ship,rand()>.48?0x91d5eb:0xfaa564,27.92+i*.557-j*1.98,j*1.84+1.86,(6.074-.8*j)*s,.363,.164,.105,rand()>.39?glow:cast)
     }
   }
   box(ship,bright,34,-1.234,s*5.5,13.7,4.31,1.96,metal);
   box(ship,iron,39.8,2.06,s*3,1.44,7.28,4.6,cast,0,0,.192);
   box(ship,oxide,39.55,-1.73,s*5.9,1.83,4.28,1.56);
   for(let i=0;i<9;i++){
      const z=(.65+.76*i)*s;
      pipe(ship,iron,[38,2.28,z],[41+rand()*9,2.28,z],.059,plain)
   }
   pipe(ship,iron,[24,5.22,3.9*s],[24,13.61,3.9*s],.125,plain);
   box(ship,0xfb6152,24,13.61,3.9*s,.22,.18,.2,glow)
 }
 billboard(ship,33,-.96,6.514,'O R I S O N',9.66,1.89);
 // Cargo racks. A unique wear pattern and locking ribs for every canister.
 for(let i=0;i<6;i++)for(let j=0;j<6;j++){
   const x=-14.15+6.62*i,ang=TAU*(j+.5)/6,co=cos(ang),si=sin(ang);
   const tint=[0x898477,0xa48b70,0xb5c3c4,0x9c6047,0xc6b995,0x805339][Math.floor(rand()*6)];
   const slot=(c,dx,r,v,l,b,h,mat)=>box(ship,c,x+dx,r*co-v*si,r*si+v*co,l,b,h,mat,ang,0,0);
   slot(tint,0,5.543,0,6.26,3.39,4.79,metal);
   for(let a of [-1,1]){
      slot(iron,a*2.959,5.72,0,.296,3.71,4.96,cast);
      slot(soot,0,7.251,a*1.95,5.81,.21,.19);
      slot(rand()>.66?oxide:iron,-.6,7.26,a*.85,3.85,.088,1.39,cast)
   }
   for(let n=0;n<7;n++)slot(tint,-2.58+n*.81,7.346,0,.104,.124,3.92);
   slot(0x7df6fc,1.97,7.42,1.5,.29,.09,.168,glow)
 }
 // Engine bell cluster and three heat exchanger banks.
 for(let i=0;i<5;i++){
    let q=TAU*i/5,y=5.37*cos(q),z=5.37*sin(q);
    pipe(ship,iron,[-42,y,z],[-31,y,z],2.437,metal);
    pipe(ship,soot,[-47,y,z],[-41.7,y,z],2.483,cast,hubGeo);
    for(let k=0;k<9;k++)pipe(ship,k===2?oxide:bright,[-42+k*1.17,y,z],[-41.74+k*1.17,y,z],2.61);
    pipe(ship,0x4981ab,[-47.08,y,z],[-46.94,y,z],1.61,glow);
    for(let s of [-1,1])pipe(ship,iron,[-43,y+1.91*s,z],[-31,y+1.91*s,z],.221,plain)
 }
 for(let s of [-1,1])for(let i=0;i<3;i++){
    const x=-37.3+3.1*i;
    box(ship,iron,x,9*s,0,.51,20,.69,cast);
    for(let n=0;n<8;n++){
      box(ship,0x313f57,x,(8.05+n*1.42)*s,.55,2.74,1.313,.341,metal);
      box(ship,bright,x,(8.05+n*1.42)*s,.751,.13,1.313,.036,cast)
    }
 }
 crown.position.x=-24.54;
 for(let n of [-1.24,1.24])torus(crown,n,0,0,12.18,.34,0x989485);
 for(let i=0;i<48;i++){
   const q=TAU*i/48,y=cos(q),z=sin(q);
   box(crown,i%6===1?oxide:bright,0,12.08*y,12.08*z,2.04,1.42,1.381,metal,q);
   if(i%4===0){
      pipe(crown,iron,[-1,4.67*y,4.67*z],[1.1,12.17*y,12.17*z],.177,cast);
      pipe(crown,iron,[1,4.67*y,4.67*z],[-1.1,12.17*y,12.17*z],.152,plain);
      box(crown,0xff9571,0,12.87*y,12.87*z,.51,.11,.3,glow,q)
   }
 }
 antenna.position.set(11,9.3,0);
 pipe(ship,bright,[11,6.8,0],[11,9.3,0],.41);
 torus(antenna,0,1.4,0,4.82,.077,bright,'y');
 for(let i=0;i<28;i++){
    const ang=i*TAU/28,a=sin(ang),b=cos(ang);
    pipe(antenna,bright,[0,0,0],[a*4.82,1.4,b*4.82],.048,plain);
    if(i%7===0)pipe(antenna,bright,[a*4.82,1.4,b*4.82],[0,4.5,0],.049,plain)
 }
 box(antenna,iron,0,4.4,0,.64,.44,.53);
 for(let i=1;i<=5;i++)torus(antenna,0,.233*i,0,.8*i,.024,iron,'y');
 // Three long pipelines, small vents, docking fenders and identifiers.
 for(let i=0;i<670;i++){
   const x=rand()*82-42,r=abs(x-1)<19?7.36:x>25?5.96:x< -30?6.9:4.7,h=TAU*rand();
   box(ship,i%23===0?red:i%3?iron:0x949d9a,x,r*cos(h),r*sin(h),.35+rand()*2.1,.16+rand()*.69,.11+rand()*.45,i%23===0?glow:cast,h)
 }
 pipe(boat,bright,[-2.9,0,0],[.89,0,0],1.22,metal);
 pipe(boat,bright,[.9,0,0],[2.34,0,0],1.21,cast,hubGeo);
 pipe(boat,oxide,[.23,0,0],[.69,0,0],1.266,plain);
 for(let s of [-1,1]){
   box(boat,soot,1.48,.08,s*1.02,1.26,.62,.23,plain,0,s*.17);
   box(boat,0x95d9ed,1.48,.08,s*1.144,.924,.42,.055,glow,0,s*.17);
   pipe(boat,iron,[-3.41,-.38,s*1.14],[.01,-.38,s*1.14],.36,plain);
   pipe(boat,0x72d4ff,[-3.5,-.38,s*1.14],[-3.4,-.38,s*1.14],.31,glow);
   box(boat,oxide,-2.19,.13,s*1.38,1.62,.327,.36)
 }
 for(let i=0;i<4;i++)pipe(boat,iron,[-2.8+i*.8,0,0],[-2.72+i*.8,0,0],1.254,plain);
 for(let {g,geo,mat,items} of groups.values()){
   const inst=new T.InstancedMesh(geo,mat,items.length);
   inst.castShadow=inst.receiveShadow=mat!==glow;
   for(let i=0;i<items.length;i++){inst.setMatrixAt(i,items[i][0]);inst.setColorAt(i,items[i][1])}
   inst.frustumCulled=false;g.add(inst)
 }
 const nav=new T.PointLight(0xff4e23,1,13,2);nav.position.set(33,2.486,7.311);ship.add(nav);
 const exhaust=new T.PointLight(0x87dfff,3,8,2);boat.add(exhaust);exhaust.position.x=-3.81;
 const signal=new T.PointLight(0xffb552,2,12,2);signal.position.set(0,4,0);antenna.add(signal);
 // Sleeping freighter with working attitude jets. Each engine is an
 // independent cone with a bright core, a dispersed wake and a rim glow.
 const jets=[];
 for(let side of [-1,1]){
    const plume=new T.Mesh(new T.CylinderGeometry(.014,.316,1,16,1,true),new T.ShaderMaterial({
      transparent:true,depthWrite:false,side:T.DoubleSide,blending:T.AdditiveBlending,
      uniforms:{now:{value:0},strength:{value:0}},
      vertexShader:`varying vec2 p;void main(){p=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
      fragmentShader:`uniform float now,strength;varying vec2 p;
      void main(){
         float rings=.75+.196*cos(46.*p.y-16.*now)+.043*cos(63.*p.y-now*14.+p.x*50.);
         float edge=pow(1.-p.y,2.26);
         vec3 rgb=mix(vec3(.57,.858,1.),vec3(.034,.227,1.),smoothstep(0.,.43,p.y));
         gl_FragColor=vec4(rgb,edge*rings*strength);
      }`}));
    plume.rotation.z=PI*.5;
    boat.add(plume);jets.push(plume);
    const sheet=document.createElement('canvas');sheet.width=sheet.height=128;
    const ink=sheet.getContext('2d'),g=ink.createRadialGradient(64,64,1,64,64,64);
    for(let [q,c] of [[0,'#ffffff'],[.14,'#cdf3ffff'],[.32,'#58c1ff94'],[.58,'#285ad953'],[1,'#1625ba00']])g.addColorStop(q,c);
    ink.fillStyle=g;ink.fillRect(0,0,128,128);
    const bloom=new T.Sprite(new T.SpriteMaterial({map:new T.CanvasTexture(sheet),depthWrite:false,transparent:true,blending:T.AdditiveBlending}));
    bloom.position.set(-3.56,-.38,1.14*side);bloom.scale.set(1.91,1.91,1);boat.add(bloom);plume.userData.spark=bloom;
 }
 // Drifting ice chips are world-space objects crossing the foreground.
 const fragments=new T.InstancedMesh(new T.OctahedronGeometry(.04),plain,326);
 for(let i=0;i<fragments.count;i++){
    const s=.16+rand()**4*1.31;m.scale.set(s*.51,s,.58*s);m.rotation.set(rand(),rand()*3.141,rand());
    m.position.set(rand()*124-41,rand()*61-19,rand()*93-11);m.updateMatrix();fragments.setMatrixAt(i,m.matrix);
    fragments.setColorAt(i,new T.Color(i%7?0x808d93:0xffce96))
 }
 scene.add(fragments);
 const isMob=window.__ORISON_MOBILE__===true||(window.__ORISON_MOBILE__!==false&&matchMedia('(pointer: coarse)').matches);
 const screen=new T.Vector2(),rt=new T.WebGLRenderTarget(64,64,{samples:isMob?0:2}),screenCamera=new T.OrthographicCamera(-1,1,1,-1,0,1),plate=new T.Scene();
 const post=new T.ShaderMaterial({depthTest:false,depthWrite:false,
  uniforms:{textureIn:{value:rt.texture},px:{value:new T.Vector2()},tick:{value:0}},
  vertexShader:`varying vec2 st;void main(){st=uv;gl_Position=vec4(position.xy,0.,1.);}`,
  fragmentShader:`uniform sampler2D textureIn;uniform vec2 px;uniform float tick;varying vec2 st;
    void main(){
      vec2 p=st-.5;float r=dot(p,p);vec2 d=.003*r*p;
      vec3 color=vec3(texture2D(textureIn,st+d).r,texture2D(textureIn,st).g,texture2D(textureIn,st-d).b);
      vec3 glare=vec3(0.);
      for(int i=1;i<17;i++){
       float k=float(i),a=k*2.39996;
       vec3 rgb=texture2D(textureIn,st+px*vec2(sin(a),cos(a))*(k*k*.154)).rgb;
       glare+=max(vec3(.0),rgb-.512);
      }
      // Narrow streaks from clipped navigation lights.
      vec3 streak=vec3(0.);
      for(int j=1;j<8;j++){
        float u=float(j);
        vec2 dp=px*vec2(u*u*1.61,.0);
        streak+=(max(vec3(.0),texture2D(textureIn,st+dp).rgb-.62)+max(vec3(.0),texture2D(textureIn,st-dp).rgb-.62))/(.77+u);
      }
      color+=glare*.146+streak*.12;
      color=pow(max(vec3(0.),color-.002),vec3(.743))*(1.-.77*r);
      float grain=fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711,.005837))+tick));
      gl_FragColor=vec4(color+.018*(grain-.5),1.);
    }`});
 plate.add(new T.Mesh(new T.PlaneGeometry(2,2),post));
 return function orbit(kind,s,t,reply,archived){
    const departing=kind==='departure',incoming=kind==='arrival';
    const aspect=view.cam.aspect;cam.aspect=aspect;
    const u=s*s*(3-2*s);
    cam.fov=(aspect<1?68:39)+(departing?-4:0);
    cam.updateProjectionMatrix();
    ship.rotation.set(.073,-.177,.061);
    crown.rotation.x=.28+t*.068;
    antenna.rotation.set(.292+sin(t*.28)*.238,cos(t*.39)*.32,-.67);
    let power=1;
    if(departing&&!reply)power=max(0,1-u*6);
    nav.intensity=(.33+8.2*Math.pow(max(0,sin(t*5.45)),6))*power;
    signal.intensity=power*(1.15+18.71*Math.pow(max(0,cos(t*4.22)),6));
    sky.material.uniforms.sec.value=t;
    fragments.position.set(sin(t*.021)*10,cos(t*.021)*8,cos(t*.014)*13);
    const flame=(departing?.63+.48*u:.951-.652*u)*(1+.082*sin(t*59));
    exhaust.intensity=7.21*flame;
    for(let i=0;i<2;i++){
       const jet=jets[i],h=(1.37+2.45*flame);
       jet.scale.y=h;jet.position.set(-3.51-h*.5,-.38,i?1.14:-1.14);
       jet.material.uniforms.strength.value=flame;jet.material.uniforms.now.value=t+.17*i;
       jet.userData.spark.material.opacity=.66+.41*flame
    }
    boat.visible=true;
    if(incoming){
      boat.position.set(40-18*u,-3.4+2.4*u,31.3-21.4*u);boat.rotation.set(-.1,2.31,-.091);
      cam.position.set(54+17*s,24-13*s,87-44*s);cam.lookAt(2+22*s,1.51-1.37*s,2.35+4*s);cam.rotateZ(-.092+.058*s);
    }else if(departing){
      const thrust=s*s*.69+s*.31;
      boat.position.set(24+11*thrust,-1.2+7.1*thrust,11.2+55*thrust);
      boat.rotation.set(s*.27,-1.27,s*.053-.36);
      cam.position.set(45+13*s,7+6*s,43+39*thrust);
      cam.lookAt(19+12*u,1+3*u,8+48*thrust);cam.rotateZ(.049-.114*u);
    }else{
      boat.visible=false;
      cam.position.set(18-7*s,16-4*s,16-5*s);cam.lookAt(10.4,10.2,0);cam.rotateZ(-.19)
    }
    if(departing&&archived)signal.color.setHex(0x86e8d1);else signal.color.setHex(0xffb552);
    render.getDrawingBufferSize(screen);rt.setSize(screen.x,screen.y);
    post.uniforms.px.value.set(1/screen.x,1/screen.y);post.uniforms.tick.value=t;
    render.setRenderTarget(rt);render.clear();render.render(scene,cam);
    render.setRenderTarget(null);render.clear();render.render(plate,screenCamera)
 }
}

function cinematic(T,view,img,$,sound){
 const {sin,cos,PI,max,min,hypot}=Math;
 const clamp=x=>max(0,min(x,1)),ease=x=>(x=clamp(x),x*x*(3-2*x));
 const refs={
   arrival:[12.6,7.47,'2186  /  09  /  17      22:14 UTC\n外环货道   ·   距最后一次联络 730 天',
    [[.45,3.81,'搜救艇 17。已目视确认失联货舰「盲航」。'],[4.29,7.07,'收到一段循环信号。时长四秒。'],[7.99,11.99,'林敏　／　哥，你要是听得见，就敲两下。']],
    [[.12,'castoff'],[3.88,'ping'],[7.54,'door'],[9.08,'tape'],[10.94,'knock'],[11.31,'knock']]],
   power:[6.7,2.23,'09   /   通风井 01\n隔离回路　　断开',
    [[.22,2.21,'辅助供电接通。'],[2.59,5.68,'第十八个生命信号已恢复。']],
    [[.67,'unlock'],[2.17,'grate'],[3.14,'slam'],[4.73,'wake']]],
   tape:[7.9,4.47,'B - 18   /   值班室\n林敏的私人录音',
    [[.22,3.94,'林敏　／　能不能再拍一张？我又眨眼了。'],[4.84,7.56,'周远　／　刚才，是谁在敲管子？']],
    [[.23,'tape'],[3.17,'knock'],[3.57,'knock'],[7.57,'knock']]],
   radio:[10.8,5.61,'RX - 04   /   反相声道\n记录时间　　2184 年 9 月 18 日  07:53',
    [[.47,4.87,'林敏　／　我把真话留在第二轨。外面那个声音在学我。'],[5.96,9.98,'林敏　／　关掉两道阀门。别让它把别的船叫过来。']],
    [[.1,'tape'],[1.15,'ping'],[4.85,'knock'],[5.21,'knock'],[6.17,'door'],[9.21,'knock']]],
   seal:[6.94,3.42,'C - 04   /   隔离井\n终止循环',
    [[.33,3.16,'舱内压力归零。'],[3.82,6.56,'逃生艇待命。已开放南侧气闸。']],
    [[.4,'vent'],[2.41,'slam'],[3.41,'grate'],[5.16,'alarm']]],
   departure:[9.48,9.48,'生还者  01   /   救生艇 17',
    [[.31,3.62,'飞行记录仪　／　已脱离九号甲板。']],
    [[.23,'castoff'],[2.34,'knock'],[2.71,'knock']]]
 };
 let flight;
 function open(name,story){
   if(name==='trailer'){
      $('slug').textContent=$('captions').textContent=$('filmTitle').textContent='';
      $('movie').style.setProperty('--fade','1');$('skipFilm').textContent='返回标题　×';
      return {name,t:0,length:filmLength}
   }
   const [length,at,slug,cc,sfx]=refs[name];
   const reply=story.signal==='reply',archived=story.logs?.size===7;
   const cut={name,t:0,length,at,slug,cc:[...cc],sfx:[...sfx],n:0,reply,archived};
   if(name==='departure'){
     cut.cc.push([4.34,8.57,reply?'接收站　／　已收到你的呼叫。请原地等待。':archived?'地面管制　／　七份附件全部收到。航道已封锁。':'此后，搜救频段保持静默。']);
     if(reply)cut.sfx.push([6.71,'knock'],[7.07,'knock'],[7.45,'knock']);
     else if(archived)cut.sfx.push([5.73,'unlock']);
   }
   if(name==='seal'&&reply){cut.slug='C - 04   /   隔离井\n信标转发';cut.cc[0]=[.33,3.16,'转发成功。接收端已回应。']}
   $('slug').textContent=$('captions').textContent='';
   $('skipFilm').textContent=(window.__ORISON_MOBILE__===true||(window.__ORISON_MOBILE__!==false&&matchMedia('(pointer: coarse)').matches))?'跳过　⟶':'空格　跳过';
   $('movie').style.setProperty('--fade','1');
   return cut
 }
 function stop(){$('filmTitle').textContent='';$('movie').style.setProperty('--fade','0');$('captions').textContent=''}
 function frame(cut,dt,time,p,b,phase,reduced){
   const story=view.land.story;
   cut.t+=dt;
   const {name,length,at,cc,sfx,reply,archived}=cut,t=cut.t;
   if(t>=length)return true;
   if(name==='trailer'){
      if(!flight)flight=makeOrbit(T,view,img);
      filmAudio(sound,t,t-dt);
      const cutFrame=filmShot(t,dt,view,flight,reduced);
      $('movie').style.setProperty('--fade',String(cutFrame.fade));
      for(const [key,value] of [['captions',cutFrame.caption],['filmTitle',cutFrame.title],['slug',cutFrame.slug]])if($(key).textContent!==value)$(key).textContent=value;
      return false
   }
   while(cut.n<sfx.length&&sfx[cut.n][0]<=t){
      const name=sfx[cut.n++][1];sound.cue(name,name==='knock'?.44:name==='grate'?-.37:0)
   }
   const second=t>=at;
   const f=clamp(second?(t-at)/(length-at):t/at),smooth=ease(f);
   const fade=1-ease(min(t/.61,(length-t)/.57,absCut(t,at)/.328));
   function absCut(t,s){return s===length?2:Math.abs(t-s)}
   $('movie').style.setProperty('--fade',String(fade));
   $('slug').textContent=(!second&&t>.27&&t<5.24)?cut.slug:'';
   const caption=cc.find(([a,b])=>t>a&&t<b)?.[2]||'';
   if($('captions').textContent!==caption)$('captions').textContent=caption;
   if(name==='arrival'&&!second||name==='departure'||name==='radio'&&second){
      if(!flight)flight=makeOrbit(T,view,img);
      flight(name,f,time,reply,archived);
      return false
   }
   let pos,end,flare=0,power=phase,ghost={...b,x:0,z:0,live:false,seen:false,stage:'walk',inDuct:false,vent:0,unblocked:true};
   // x y z yaw pitch, all within the playable deck's geometry.
   if(name==='arrival'){
      pos=[-5.84,2.71,31.9,-.254,-.17];end=[-.19,1.77,33.77,.55,-.016]
   }else if(name==='power'){
      if(!second){
         pos=[.468,.46,8.16,-.81,.188];end=[.65,1.31,7.52,-.77,.041];flare=.26
      }else{
         pos=[.32,.62,24.916,.081,.31];end=[.18,1.409,24.93,.061,.069];
         const h=t-at,down=clamp((h-.19)/.86),run=max(0,h-1.43),lift=clamp(run/.617);
         Object.assign(ghost,{live:true,alert:.9,x:-.31+.38*sin(h*1.59),z:17.26+run*.96+lift*1.72,
            yaw:3.1-.34*sin(h*2.1),elevation:(1-down*down)*3.09,drop:1-ease((h-1.05)/.51),
            speed:lift*4.66,vent:max(0,.94-h),hatches:1,hatch:0,vents:1,stride:run*2.412,wind:(1-lift)*.44,rush:lift*.8});
         ghost.z=min(21.53,ghost.z);
         flare=.24*lift
      }
   }else if(name==='tape'){
      if(!second){pos=[49.67,1.648,6.26,-2.79,.091];end=[50.47,1.582,6.553,-3.19,-.084]}
      else{pos=[44.9,1.57,5.4,1.717,-.044];end=[45.721,1.41,5.42,2.179,-.052]}
   }else if(name==='radio'){
      pos=[67.01,1.51,.65,-.028,.016];end=[67.4,1.97,3.26,.112,.277]
   }else if(name==='seal'){
      if(!second){pos=[63.628,1.168,28.187,-2.225,.137];end=[65.13,1.78,28.964,-2.24,.259];flare=.24}
      else{pos=[33.18,1.63,29.13,-3.03,.058];end=[33.57,1.36,31.458,-3.14,.024];flare=.92}
   }
   const [x,eye,z,yaw,pitch]=pos.map((a,i)=>a+(end[i]-a)*(.41*smooth+.59*f));
   const eyeP={x,z,eye,yaw,pitch,step:0,speed:0,flash:0,hidden:false,light:false,equalise:-1,cinematic:true};
   view.draw({p:eyeP,time,dt,b:ghost,phase:power,range:hypot(x-ghost.x,z-ghost.z),bearing:0,show:false,hit:-1,flare,reduced});
   return false
 }
 return {open,frame,stop}
}
