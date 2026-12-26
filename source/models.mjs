// Jumpfolk v1. Y is up, +Z is forward. Joints are named glTF nodes.
// All character geometry, expressions and motion curves are created here.
import * as T from 'three'
import { GLTFExporter } from 'three/addons/exporters/GLTFExporter.js'
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js'
import { writeFileSync, mkdirSync } from 'node:fs'
const {sin,cos,PI,abs,pow,sign}=Math, rad=PI/180
const V=(...a)=>new T.Vector3(...a)
globalThis.FileReader=class {
  async readAsArrayBuffer(blob){this.result=await blob.arrayBuffer();this.onloadend()}
}
const ink=0x21192b, blush=0xff7b77, milk=0xfff9ec, gold=0xffb41b, sun=0xffd52d, red=0xf83123, cherry=0xbc1728, pink=0xff89a0, leaf=0x60d590, cream=0xfff4c3, yellow=0xffc411, plum=0x2d254d, grape=0x874ee0, lavender=0xc29bff
const mtls=new Map(), geos=new Map()
function mat(color){
 if(color.isMaterial) return color
 if(!mtls.has(color))mtls.set(color,new T.MeshStandardMaterial({color,roughness:.52,metalness:0,name:'paint_'+color.toString(16)}))
 return mtls.get(color)
}
const glass=new T.MeshStandardMaterial({color:0x1c1824,roughness:.27,name:'button_black'})
const gleam=new T.MeshStandardMaterial({color:0xffffff,emissive:0xffffff,emissiveIntensity:0.48,name:'catchlight'})
function put(p,m,pos,rot=[]){
  m.position.set(...pos);m.rotation.set(...[0,1,2].map(i=>(rot[i]||0)*rad),'YXZ');p.add(m);return m
}
function joint(p,name,pos,rot){
  let g=new T.Group();g.name=name;return put(p,g,pos,rot)
}
function geo(key,gen){if(!geos.has(key))geos.set(key,gen());return geos.get(key)}
function mesh(p,color,geometry,pos,rot){return put(p,new T.Mesh(geometry,mat(color)),pos,rot)}
function ball(p,color,pos,sizes,rot=[],shape=1,segments=20){
 let g=geo('b'+shape+'-'+segments,()=>{
   let s=new T.SphereGeometry(1,segments,Math.ceil(segments*.68))
   if(shape!==1){
     let a=s.attributes.position,n=s.attributes.normal
     const power=(v,k)=>sign(v)*pow(abs(v),k)
     for(let i=0;i<a.count;i++){
       let pt=V().fromBufferAttribute(a,i).toArray().map(x=>abs(x)<1e-6?0:x)
       let norm=V(...pt.map(q=>power(q,2-shape))).normalize()
       n.setXYZ(i,...norm.toArray());a.setXYZ(i,...pt.map(q=>power(q,shape)))
     }
   }
   return s
 })
 let m=mesh(p,color,g,pos,rot)
 m.scale.set(...sizes);return m
}
function box(p,c,pos,dims,r=.04,rot=[]){
 return mesh(p,c,geo('box'+dims+r,()=>new RoundedBoxGeometry(...dims,2,r)),pos,rot)
}
function line(p,c,points,r,round=true,sides=8){
 let path=new T.CatmullRomCurve3(points.map(a=>V(...a)))
 let ob=mesh(p,c,new T.TubeGeometry(path,Math.max(6,points.length*3),r,sides),[0,0,0])
 if(round)for(let q of [points.at(0),points.at(-1)])ball(p,c,q,[r,r,r],[],1,10)
 return ob
}
function badge(p,c,pos,rot,sz,points=5){
 let shape=new T.Shape()
 for(let i=0;i<points*2;i++){
  let a=i*PI/points,r=i%2?.54:1
  shape[i?'lineTo':'moveTo'](sin(a)*r,cos(a)*r)
 }
 shape.closePath()
 let g=geo('badge'+points,()=>new T.ExtrudeGeometry(shape,{depth:.16,bevelThickness:.19,bevelSize:.17,bevelSegments:4}))
 let m=mesh(p,c,g,pos,rot);m.scale.setScalar(sz);return m
}
function collar(p,c,y,rx,rz,r,ry){
 let g=geo('collar'+r,()=>new T.TorusGeometry(1,r,12,40))
 let m=mesh(p,c,g,[0,y,0],[90,0,-5]);m.scale.set(rx,rz,ry);return m
}
function ringBody(p,c,levels,n=32){
 let profile=levels.map(([y,x])=>new T.Vector2(x,y))
 let m=mesh(p,c,new T.LatheGeometry(profile,n),[0,0,0])
 m.scale.z=.88;return m
}
function eye(p,x,y,z,w,h,angle=0,c=glass){
 let j=joint(p,'blink'+(x<0?'L':'R'),[x,y,z],[0,angle])
 ball(j,c,[0,0,0],[w,h,w*.62],[],.92,24)
 ball(j,gleam,[-w*.24,h*.36,w*.565],[w*.25,w*.28,w*.095],[],1,12)
 return j
}
function smile(p,z,wide){
 for(let s of [-1,1])line(p,ink,[[0,-.049,z],[s*.046,-.085,z-.002],[s*.103,-.079,z-.006],[s*.139,-.047,z-.011]],.016)
 if(wide){
   ball(p,ink,[0,-.098,z-.018],[.067,.092,.022])
   ball(p,0xff7887,[0,-.14,z+.003],[.049,.042,.014])
 }
}
function common(kind){
 let root=new T.Group();root.name=kind
 let base=joint(root,'pelvis',[0,.48,0]),body=joint(base,'spine',[0,0,0]),head=joint(body,'head',[0,.63,0])
 let bunny=kind==='zippli',frog=kind==='puddlum'
 const fur=bunny?milk:frog?leaf:plum
 const boot=bunny?red:frog?yellow:plum
 ball(body,fur,[0,.15,0],frog?[.355,.386,.29]:[.43,.46,.362],[],.90,32)
 for(let side of [-1,1]){
   let tag=side<0?'L':'R'
   let leg=joint(base,'leg'+tag,[side*.213,-.03,0])
   ball(leg,fur,[0,-.12,0],[.139,.211,.148])
   let foot=joint(leg,'shoe'+tag,[0,-.27,0],[0,side*10])
   if(bunny||frog){
     let outsole=bunny?milk:0xe37821
     ball(foot,outsole,[0,-.111,.061],[.197,.071,.266],[],.66)
     ball(foot,boot,[0,-.032,.057],[.19,.122,.258],[],.73,28)
     ball(foot,boot,[0,.044,-.026],[.176,.13,.17],[],.74)
     ball(foot,bunny?0xff6946:gold,[0,.108,-.02],[.19,.037,.18],[],.84)
     if(bunny){
       ball(foot,milk,[0,-.044,.215],[.17,.098,.115],[],.83)
       for(let d of [0,.061])line(foot,milk,[[-.09,.076-d*.5,.095+d],[0,.09-d*.4,.116+d],[.09,.076-d*.5,.095+d]],.016)
     }
   }else{
     ball(foot,plum,[0,-.026,.049],[.173,.155,.219],[],.86)
     for(let k of [-1,0,1])ball(foot,0x51416c,[k*.078,-.077,.187-k*k*.018],[.06,.059,.069])
   }
   let arm=joint(body,'arm'+tag,[side*.351,.294,0],[0,0,side*22])
   ball(arm,frog?yellow:fur,[0,-.105,0],[.142,.228,.147],[],.90)
   if(frog)ball(arm,gold,[0,-.201,0],[.16,.064,.159])
   ball(arm,fur,[0,-.268,.012],[.146,.152,.157])
   if(!frog)ball(arm,fur,[-side*.086,-.242,.115],[.061,.074,.062])
 }
 return {root,body,head}
}
function zippli(){
 const {root,body,head:h}=common('zippli')
 ball(body,milk,[0,.055,-.397],[.189,.18,.19])
 for(let side of [-1,1]){
   let ear=joint(h,side<0?'earL':'earR',[side*.258,.777,-.045],[-10,side*12,side*-11])
   ball(ear,milk,[0,.331,0],[.189,.463,.137],[],.91,28)
   ball(ear,0xff9c9f,[0,.359,.064],[.119,.34,.089],[],.94,26)
   if(side<0){
     for(let y of [.506,.576])ball(ear,red,[0,y,0],[y>.55?.183:.199,.041,.163],[],.86)
   }
 }
 ball(h,milk,[0,.318,0],[.737,.582,.596],[],.87,44)
 let face=joint(h,'smile',[0,.252,.594])
 for(let s of [-1,1]){
  eye(face,s*.278,.068,-.033,.065,.099,s*15)
  ball(face,blush,[s*.414,-.037,-.087],[.087,.045,.017],[0,s*26])
 }
 smile(face,0,true)
 ball(face,0x382034,[0,-.025,.009],[.051,.034,.026])
 // A working satchel with a tiny envelope clasp.
 line(body,0x61352c,[[.27,.376,.15],[.099,.246,.339],[-.108,.122,.37],[-.345,.022,.232]],.049)
 let bag=joint(body,'postbag',[-.275,.011,.336],[-9,-18,-12])
 box(bag,0xbd4f22,[0,0,-.013],[.432,.294,.166],.064)
 box(bag,gold,[0,.034,.041],[.438,.222,.118],.048)
 box(bag,milk,[0,.024,.098],[.227,.142,.034],.012)
 line(bag,0xd85a28,[[-.1,.083,.116],[0,.013,.118],[.1,.083,.116]],.009)
 for(let s of [-1,1])ball(bag,0x91331d,[s*.174,.033,.098],[.016,.016,.009])
 let scarf=joint(body,'scarf',[0,.45,0],[0,0,-5])
 ball(scarf,red,[0,0,0],[.545,.163,.491],[],.84,32)
 ball(scarf,0xff4930,[0,.064,.008],[.547,.118,.498],[0,0,7],.9,32)
 ball(scarf,cherry,[-.447,.016,-.026],[.16,.154,.163])
 let end=joint(scarf,'flutter',[-.469,0,-.08],[0,-15,0])
 for(let i=0;i<2;i++){
   let tail=joint(end,'ribbon'+i,[0,0,-i*.077],[0,0,i?19:-19])
   let c=i?0xd91f28:red
   // Curved, thick scarf panels
   let curve=new T.CatmullRomCurve3([V(0,0,0),V(-.31,.04,-.10),V(-.55,.018,-.205),V(-.79,.123,-.305)])
   let geo=new T.TubeGeometry(curve,24,.106,12)
   let pos=geo.attributes.position
   for(let a=0;a<pos.count;a++){
     let t=Math.floor(a/13)/24,pt=curve.getPointAt(t)
     let off=V().fromBufferAttribute(pos,a).sub(pt);off.z*=.38;off.y*=1+t*.26
     if(t>.91)off.x+=.047*(1-abs(off.y)/.14)
     pos.setXYZ(a,...pt.add(off).toArray())
   }
   geo.computeVertexNormals()
   let material=mat(c);material.side=T.DoubleSide
   mesh(tail,material,geo,[0,0,0])
   if(!i)line(tail,0xffcc53,[[-.64,.17,-.207],[-.669,.066,-.219],[-.718,-.043,-.246]],.02)
 }
 return root
}
function puddlum(){
 const {root,body,head:h}=common('puddlum')
 ringBody(body,yellow,[[-.159,0],[-.159,.47],[-.153,.501],[-.13,.52],[-.09,.517],[.104,.456],[.253,.41],[.35,.371],[.37,0]])
 collar(body,0xf6921e,-.118,.509,.447,.038,.83)
 ball(body,yellow,[0,.417,-.026],[.591,.171,.491],[],.87,30)
 collar(body,gold,.372,.45,.351,.19,.51)
 for(let s of [-1,1]){
   line(body,0xfff7c2,[[s*.108,.391,.42],[s*.119,.284,.36],[s*.145,.179,.375]],.016)
   ball(body,milk,[s*.145,.168,.384],[.037,.048,.037])
 }
 for(let y of [-.049,.099,.24]){
   let z=.421-y*.312
   ball(body,0xd76413,[0,y,z],[.046,.046,.025],[-14])
   ball(body,sun,[0,y+.008,z+.012],[.038,.038,.023],[-14])
 }
 ball(h,leaf,[0,.343,0],[.822,.55,.632],[],.89,44)
 ball(h,cream,[0,.181,.165],[.712,.371,.505],[],.94,36)
 // Frog eyes sit above the head like two periscopes.
 for(let s of [-1,1]){
  let side=joint(h,s<0?'earL':'earR',[s*.426,.756,.009],[0,s*10])
  ball(side,leaf,[0,.074,.055],[.307,.314,.326],[],1,30)
  ball(side,milk,[0,.093,.223],[.241,.246,.202],[],1,28)
  eye(side,s*.001,.094,.378,.127,.151,0)
  ball(h,blush,[s*.527,.316,.506],[.095,.053,.03],[0,s*28])
  ball(h,0x326844,[s*.060,.51,.616],[.014,.023,.012],[0,0,s*14])
 }
 ball(h,0x451e2b,[0,.313,.656],[.176,.11,.037],[16,0],.91,30)
 ball(h,0xff7379,[0,.262,.683],[.106,.051,.015],[7,0])
 line(h,0x451e2b,[[-.20,.418,.62],[-.146,.399,.646],[0,.387,.673],[.146,.399,.646],[.20,.418,.62]],.02)
 let sprig=joint(h,'sprout',[-.027,.864,-.042],[0,0,-9])
 line(sprig,0x298b48,[[0,0,0],[.026,.135,0],[-.016,.281,0]],.029)
 ball(sprig,0x218a47,[-.126,.303,.026],[.182,.059,.109],[14,0,-22])
 ball(sprig,0x50ba30,[.137,.212,0],[.169,.058,.093],[0,0,20])
 // The rain bubble only appears during the glide.
 let bubble=joint(body,'bubble',[0,.15,-.12]);bubble.scale.setScalar(.001)
 for(let i=0;i<8;i++){
   let a=i*PI/4
   ball(bubble,0x69e4ef,[.935*cos(a),.99+.935*sin(a),0],[.155,.155,.152])
 }
 let m=mesh(bubble,0xb2f6ff,new T.TorusGeometry(.94,.071,10,48),[0,.99,0])
 return root
}
function glimkit(){
 const {root,body,head:h}=common('glimkit')
 for(let s of [-1,1]){
   const ear=joint(h,s<0?'earL':'earR',[s*.438,.641,-.035],[2,12*s,-s*22])
   function cone(c,z,sz,offset){
    const m=ringBody(ear,c,[[-.13,.12],[-.06,.308],[.012,.339],[.145,.29],[.282,.221],[.425,.129],[.519,.064],[.531,.031],[.532,0]],24)
    m.scale.set(sz,sz,.58*sz);m.position.set(0,offset,z)
   }
   cone(plum,0,1,0);cone(0xff899f,.093,.62,.087)
 }
 ball(h,plum,[0,.329,0],[.766,.604,.609],[],.88,44)
 for(let s of [-1,1]){
   let j=joint(h,s<0?'blinkL':'blinkR',[s*.291,.353,.565],[0,s*18])
   ball(j,0xffca3c,[0,0,0],[.119,.157,.048],[],.91,28)
   ball(j,glass,[-s*.005,.002,.018],[.072,.119,.057],[],.88,24)
   ball(j,gleam,[-.026,.066,.065],[.024,.024,.011])
   for(let v of [0,1])ball(h,0xef79a8,[s*(.44+v*.059),.191+v*.01,.508-.038*v],[.017,.042,.014],[0,s*26,-24])
   for(let k=0;k<2;k++)line(h,plum,[[s*.67,.282-k*.101,.087],[s*.818,.282-k*.133,.13],[s*(.924-.04*k),.342-k*.221,.161]],.023)
 }
 let face=joint(h,'purr',[0,.326,.609])
 smile(face,0,false)
 ball(face,0xff94af,[0,-.017,.012],[.042,.032,.022])
 for(let s of [-1,1]){
   line(face,0xffc5d4,[[0,-.044,.014],[s*.061,-.09,.012],[s*.13,-.065,.002]],.013)
   ball(face,milk,[s*.086,-.115,-.007],[.023,.043,.015])
 }
 badge(h,0xffd756,[-.359,.747,.359],[-34,-19,12],.134,4)
 let cape=joint(body,'flutter',[0,.42,-.202])
 ball(cape,grape,[0,-.264,-.207],[.605,.441,.146],[26,0,0],.9,36)
 for(let s of [-1,1])ball(cape,0x6840c4,[s*.293,-.267,-.279],[.284,.461,.153],[27,0,s*26])
 ball(body,grape,[0,.426,-.011],[.563,.176,.466],[],.82,36)
 for(let s of [-1,1])ball(body,lavender,[s*.229,.32,.335],[.247,.084,.096],[0,s*26,s*19])
 badge(body,gold,[0,.294,.473],[0,0,-6],.155)
 badge(body,sun,[0,.302,.493],[0,0,-6],.121)
 const tail=joint(body,'tail',[0,.003,-.297],[0,-3,0])
 line(tail,plum,[[0,0,0],[.407,-.147,-.213],[.78,-.078,-.209],[.942,.198,-.209],[.963,.353,-.219]],.087,true,14)
 badge(tail,sun,[.977,.502,-.206],[0,-10,-18],.206,4)
 return root
}
const actions=['idle','run','jump','hurt','cheer','special']
const fps=[5,12,12,14,9,12]
function pose(root,action,t,rest){
 for(let [m,initial] of rest){m.position.copy(initial.position);m.rotation.copy(initial.rotation);m.scale.copy(initial.scale)}
 const node=name=>root.getObjectByName(name)
 const turn=(id,rx=0,ry=0,rz=0)=>{
  let m=node(id);if(!m)return
  m.rotation.x+=rx*rad;m.rotation.y+=ry*rad;m.rotation.z+=rz*rad
 }
 const a=2*PI*t,u=sin(a),v=cos(a),p=sin(PI*t),h=node('pelvis'),b=node('spine')
 const rabbit=root.name==='zippli',cat=root.name==='glimkit',frog=root.name==='puddlum'
 const run=action==='run',idle=action==='idle',jump=action==='jump',hit=action==='hurt',yay=action==='cheer',special=action==='special',hero=action==='cover'
 let bob=.021*(1-v)
 if(run){
   let wave=sin(a-.4),beat=cos(2*a)
   bob=.035-.062*beat
   turn('spine',13+beat*3,9*wave,-3*u)
   turn('head',-9,-6*wave,2*u)
   for(let [d,s] of [[-1,'L'],[1,'R']]){
     turn('leg'+s,50*d*wave+10,0,d*4)
     turn('shoe'+s,18*d*wave)
     turn('arm'+s,-67*d*wave-11,0,10*d)
   }
 }else if(hero){
   bob=.08
   turn('head',cat?1:-3,rabbit?-5:4,rabbit?-7:frog?6:8)
   turn('spine',rabbit?8:3,rabbit?9:frog?-8:-11,rabbit?-7:cat?-5:0)
   turn('armL',rabbit?31:cat?-63:-14,0,rabbit?-30:cat?-45:-29)
   turn('armR',rabbit?-50:cat?10:-38,0,rabbit?23:cat?22:82)
   turn('legR',rabbit?-48:cat?29:-22,0,cat?9:8)
   turn('legL',rabbit?46:cat?-49:2,0,-9)
   turn('shoeR',rabbit?-6:0)
   if(!frog){turn('earR',-4,3,-8);turn('earL',-7,-3,10)}
   turn('tail',-10,0,16)
   turn('flutter',-5,-8,-3)
 }else if(jump||special){
   // No vertical root motion. Let the host game own the arc.
   bob=jump?-.085*Math.max(0,1-p*2.2):.018*u
   let lift=jump?p:1
   turn('spine',jump?10*v:rabbit?39:4,0,cat&&special?12:0)
   turn('head',jump?-14*v:rabbit?-22:-10)
   for(let [d,s] of [[-1,'L'],[1,'R']]){
     turn('arm'+s,rabbit&&special?66:-12,0,d*lift*(special?(rabbit?3:cat?112:73+9*u):94))
     turn('leg'+s,(jump?42*d:cat?52*d:23*d+26)*lift,0,10*d*lift)
     turn('shoe'+s,d*lift*18)
   }
   if(special&&frog)node('bubble').scale.setScalar(1+.03*v)
   if(special&&cat)turn('tail',0,0,16+7*u)
 }else if(hit){
   bob=-.07*p;turn('spine',-29*p,0,-14*p);turn('head',21*p,0,-9*p)
   turn('legR',-32*p);turn('armL',-26*p,0,-54*p);turn('armR',-36*p,0,54*p)
 }else if(yay){
   bob=.18*(1-v);turn('spine',0,9*u,10*u);turn('head',0,0,4*u)
   turn('armL',-23,0,-102+u*16);turn('armR',-23,0,102+u*16)
   turn('legL',26*p,0,-30*p);turn('legR',20*p,0,30*p)
 }else{
   turn('spine',0,3*u,2*u)
   turn('head',2*v,3*u,3*u)
   turn('armL',3*u,0,4*v);turn('armR',-3*u,0,-4*v)
 }
 if(!hero){
   if(!frog){turn('earL',run?-23+u*9:v*3,0,u*6);turn('earR',run?-20+v*9:v*4,0,u*4)}
   turn('sprout',-6,0,u*12);turn('tail',u*6,111,12+9*u)
   turn('flutter',-6*u,rabbit?(run?33:8):3*u,9*u)
 }
 h.position.y+=bob
 if(idle)b.scale.y=1+(1-v)*.011
 let blink=hit?Math.max(.1,1-p*2):idle?1-.94*pow(Math.max(0,cos(a-1.5*PI)),38):1
 for(let tag of ['blinkL','blinkR'])node(tag).scale.y*=blink
}
function animate(root){
 let defaults=new Map()
 root.traverse(m=>{if(m.isGroup)defaults.set(m,{position:m.position.clone(),rotation:m.rotation.clone(),scale:m.scale.clone()})})
 function record(track,frames){
  let times=frames.map(q=>q[0]),positions=new Map()
  for(let [time,action,t] of frames){
   pose(root,action,t,defaults)
   for(let node of defaults.keys()){
    for(let k of ['position','quaternion','scale']){
     let name=node.name+'.'+k
     if(!positions.has(name))positions.set(name,[])
     positions.get(name).push(node[k].toArray())
    }
   }
  }
  let tracks=[]
  for(let [key,arr] of positions){
    // Record static transforms that differ from the rest pose as well.
    let [id,kind]=key.split('.'),d=defaults.get(root.getObjectByName(id))
    let ref=(kind==='quaternion'?new T.Quaternion().setFromEuler(d.rotation):d[kind]).toArray()
    if(arr.every(vals=>vals.every((q,j)=>abs(q-ref[j])<1e-6)))continue
    let Track=kind==='quaternion'?T.QuaternionKeyframeTrack:T.VectorKeyframeTrack
    tracks.push(new Track(key,times,arr.flat()))
  }
  return new T.AnimationClip(track,-1,tracks)
 }
 let clips=actions.map((action,i)=>record(action,Array.from({length:33},(_,k)=>[k/(4*fps[i]),action,k/32])))
 let bake=record('bake',[[0,'cover',0],...actions.flatMap((action,i)=>Array.from({length:8},(_,k)=>[(1+i*8+k)/24,action,k/8]))])
 for(let [m,initial] of defaults){m.position.copy(initial.position);m.rotation.copy(initial.rotation);m.scale.copy(initial.scale)}
 return [clips,[bake]]
}
mkdirSync('.cache',{recursive:true})
for(let create of [zippli,puddlum,glimkit]){
 let model=create(),[clips,bake]=animate(model)
 let dir='dist/v1/'+model.name
 mkdirSync(dir,{recursive:true})
 for(let [file,animations] of [[dir+'/model.glb',clips],['.cache/'+model.name+'.glb',bake]]){
  let bytes=await new GLTFExporter().parseAsync(model,{binary:true,animations,trs:true})
  writeFileSync(file,new Uint8Array(bytes));console.log(file,bytes.byteLength)
 }
}
