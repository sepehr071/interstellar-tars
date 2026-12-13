import * as T from 'three'
import {panels} from './shuttle.js'
import {cladding} from './station-skin.js'

export function station(){
 const group=new T.Group(),parts=new Map(),dummy=new T.Object3D()
 const intact=new T.Group(),torn=new T.Group(),free=new T.Group(),pod=new T.Group()
 const origin=new T.Group(),precision=new T.Group(),details=new T.LOD()
 details.addLevel(precision,0)
 details.addLevel(new T.Group(),37,.1)
 group.add(intact,torn,free,details)
 free.add(origin)
 origin.position.set(17.4*Math.SQRT1_2,17.4*Math.SQRT1_2,2)
 origin.rotation.z=-Math.PI/4
 origin.add(pod)
 const steel=0x8e9397,light=0xe1dfd5,ice=0xf6f5f0,alloy=0x5c6266,dark=0x2a2e32,ink=0x11151d,amber=0xca7536
 const silver=0xbcbebc,copper=0xa68b61,sides=[-1,1],pi=Math.PI
 const cube=new T.BoxGeometry(),drum=new T.CylinderGeometry(1,1,1,12).rotateX(pi/2)
 const seal=new T.CylinderGeometry(1,1,1,64).rotateX(pi/2)
 const ring=new T.TorusGeometry(1,.018,6,72)
 const oct=new T.CylinderGeometry(.5412,.5412,1,8,1,false,pi/8).rotateZ(pi/2).toNonIndexed()
 oct.computeVertexNormals()
 const {blanket,array,foil,plate,manifest,port}=cladding()
 const hull=new T.MeshStandardMaterial({metalness:.43,roughness:.48,map:panels,bumpMap:panels,bumpScale:.006})
 const glass=new T.MeshStandardMaterial({metalness:.61,roughness:.14,envMapIntensity:2.5})
 const lamps=new T.MeshBasicMaterial({toneMapped:false})
 const axis=new T.Vector3(0,0,1),delta=new T.Vector3(),rotation=new T.Matrix4()
 let owner=group
 function angle(a){ rotation.makeRotationZ(a) }
 function batch(color,geo,mat){
   dummy.updateMatrix()
   const matrix=dummy.matrix.clone().premultiply(rotation)
   if(typeof color==='string')mat=lamps
   const key=owner.id+'-'+geo.id+'-'+mat.id
   if(!parts.has(key))parts.set(key,{owner,geo,mat,items:[]})
   parts.get(key).items.push([matrix,color==='red'?0xff6247:color==='window'?0xc2dcdf:color==='warm'?0xfadaac:color])
 }
 function part(color,x,y,z,w,h,d,geo=cube,r=0,mat=hull,rx=0,ry=0){
   dummy.position.set(x,y,z)
   dummy.rotation.set(rx,ry,r)
   dummy.scale.set(w,h,d)
   batch(color,geo,mat)
 }
 function rod(color,x,y,z,X,Y,Z,w,geo=cube){
   delta.set(X-x,Y-y,Z-z)
   dummy.position.set((x+X)/2,(y+Y)/2,(z+Z)/2)
   dummy.scale.set(w,w,delta.length())
   dummy.quaternion.setFromUnitVectors(axis,delta.normalize())
   batch(color,geo,hull)
 }

 // Each pressure shell is a straight, octagonal bay. Expansion joints sit on the half angles.
 for(let i=0;i<12;i++){
   const a=i*pi/6-pi/4,hab=i%3,paint=[light,ice,silver,light][i%4]
   angle(a)
   owner=i===0?intact:group
   part(dark,0,17.4,0,6.34,3.8,3.7,oct)
   for(let j=0;j<4;j++){
     const x=(j-1.5)*1.51
     part(j===0&&hab===1?alloy:paint,x,17.4,0,1.437,3.94,3.8,oct,0,blanket)
     for(const side of sides){
       const y=17.4+side*1.392
       part(j===1&&side===1?steel:light,x,y,1.36,1.39,1.29,.125,cube,0,hull,-side*pi/4)
       part(steel,x,y,-1.34,1.42,1.26,.162,cube,0,hull,side*pi/4)
       part(j%2?steel:alloy,x,17.4+side*1.967,0,1.33,.143,1.18)
     }
   }
   for(const side of sides){
     const x=2.93*side
     part(alloy,3.09*side,17.4,0,.105,4.07,3.94,oct)
     part(hab?steel:copper,2.77*side,17.4,0,.118,4.04,3.93,oct)
     part(steel,x,17.4,0,.17,3.99,3.89,oct)
     part(dark,side*2.15,17.4,1.897,.91,1.42,.155)
     for(let j=-2;j<=2;j++)part(steel,side*2.15,17.4+j*.233,1.995,.795,.057,.118)
     part(ink,0,17.4+.74*side,1.91,5.92,.1,.132)
     part(light,0,17.4+.753*side,1.974,5.87,.054,.084)
     part(steel,0,17.4+.72*side,-1.957,5.98,.067,.111)
     part(steel,side*2.24,17.4,-1.96,.795,1.31,.184,cube,0,blanket)
     // Insulated service lines continue down the shielded inner edge.
     part(silver,0,15.389,side*.54,6.26,.108,.11)
     for(let j=0;j<3;j++)part(alloy,side*(.56+.937*j),15.37,0,.092,.183,1.47)
   }
   part(hab===2?dark:light,0,17.4,-1.943,3.41,1.318,.165,cube,0,hab===2?array:plate)
   if(!i){
     part(steel,0,17.4,1.87,1.343,1.343,.285,seal)
     part(ink,0,17.4,2.027,1.138,1.138,.12,seal)
   }else if(hab===2){
     part(ice,0,17.4,1.914,3.328,1.32,.154,cube,0,array)
     part(silver,0,17.4,2.012,.05,1.31,.082)
   }else{
     part(light,0,17.4,1.902,3.402,1.39,.141,cube,0,plate)
     part(alloy,0,17.62,1.994,3.21,.519,.096)
     part(ink,0,17.62,2.042,3.09,.425,.039)
     for(let j=0;j<6;j++){
       const x=(j-2.5)*.49
       part(steel,x,17.62,2.073,.364,.352,.064)
       part(ink,x,17.62,2.103,.303,.286,.041)
       part((i+2*j)%5===0?'warm':(j+i)%7===0?'window':0x29445c,x,17.62,2.125,.248,.22,.022,cube,0,glass)
     }
     part(light,0,17.898,2.077,3.51,.062,.385)
   }
   if(hab===1){
     part(steel,0,19.92,0,.29,1.35,.31)
     for(const side of sides){
       part(dark,side*1.41,20.402,0,2.55,1.63,.127)
       part(0xfafaff,side*1.41,20.402,.069,2.46,1.55,.045,cube,0,array)
       part(steel,side*1.41,20.395,-.103,2.46,.11,.092)
       for(let j=0;j<4;j++)part(silver,side*(.16+.831*j),20.403,.03,.044,1.619,.187)
     }
   }else{
     part(hab?light:steel,1.44,19.57,0,1.927,.348,1.28,cube,0,plate)
     rod(steel,-1.57,19.27,0,-1.57,20.71,.12,.066)
     rod(dark,-1.57,20.51,.107,-1.57,21.32,.165,.034)
     part('red',-1.57,21.32,.165,.071,.091,.068)
     part(silver,-1.57,19.46,0,.407,.46,.54)
   }

   angle(a+pi/12)
   owner=group
   part(dark,0,17.57,0,4.5,2.12,2.12,oct)
   part(light,0,17.57,0,2.57,2.238,2.238,oct,0,blanket)
   part(ice,0,17.57,0,1.45,2.389,2.389,oct,0,foil)
   for(const side of sides){
     part(steel,side*.896,17.57,0,.161,2.487,2.49,oct)
     part(dark,side*1.135,17.57,0,.121,2.406,2.404,oct)
     part(silver,side*1.293,17.57,0,.14,2.408,2.32,oct)
     for(const z of [-1.127,1.127]){
       part(steel,0,17.57+side*1.095,z,4.21,.088,.086)
       for(let j=-2;j<=2;j++)part(alloy,j*.708,17.57+1.062*side,z*.651,.075,.87,.084,cube,.81*(j%2?1:-1))
     }
   }
   part(dark,0,17.57,1.26,1.727,1.17,.23)
   part(light,0,17.57,1.377,1.52,1.048,.163,cube,0,plate)
 }
 // Six trusses carry paired utility conduits beside the pressure tunnels.
 for(let i=0;i<6;i++){
   angle((i*2+1)*pi/6-pi/4)
   part(alloy,0,9,-.382,12.58,1.205,1.245,oct,pi/2)
   for(let j=0;j<5;j++){
     const y=4.34+j*2.319
     part(j===3?ice:silver,0,y,-.379,2.088,1.3,1.309,oct,pi/2,j===3?foil:blanket)
     part(steel,0,y+1.092,-.379,.146,1.41,1.43,oct,pi/2)
   }
   for(const side of sides){
     part(silver,.324*side,9,.337,.096,12.09,.106)
     part(side>0?copper:steel,.709*side,9,-.35,.122,12.985,.121)
     for(const z of [-1.104,.559]){
       rod(light,side*1.468,3,z,side*.874,14.7,z,.134)
     }
     for(let j=0;j<=10;j++){
       const y=3.455+j*1.077,x=1.44-j*.05466
       part(steel,side*x,y,-.268,.091,.11,1.794)
       if(j<10){
         const z=j%2?.523:-1.07
         rod(j%3?steel:light,side*x,y,z,side*(x-.055),y+1.077,-.547-z,.081)
         rod(j%3?silver:alloy,side*x,y,.569,0,y+.569,.569,.071)
       }
     }
   }
   for(let j=0;j<11;j++){
     const y=3.455+j*1.077
     part(alloy,0,y,.565,2.97-j*.109,.108,.13)
     part(steel,0,y,-1.104,2.97-j*.109,.092,.081)
     if(j%3===0)part(i%2&&j===6?amber:light,0,y,.679,.836,.669,.211,cube,0,plate)
   }
   part(steel,0,14.649,-.236,2.302,2.134,2.355,oct,pi/2)
   part(silver,0,14.564,-.233,1.704,2.397,2.536,oct,pi/2,blanket)
   part(dark,0,14.56,1.082,1.58,1.242,.349)
   for(let j=-2;j<=2;j++)part(silver,0,14.57+.229*j,1.258,1.398,.119,.122)
   for(const side of sides){
     rod(steel,.976*side,12.57,-.387,2.29*side,15.77,-.386,.205)
     part(steel,side*2.29,15.77,-.386,.305,.305,1.327,drum)
   }
 }


 // The transfer spindle has separate thrust bearings, axial rails and a rear service lock.
 angle(0)
 for(const [z,r,d,c] of [[-.17,3.519,2.62,alloy],[-1.28,3.667,.509,dark],[-1.55,3.435,.13,silver],
   [-1.764,2.847,.374,steel],[-2.116,2.438,.565,ink],[-2.391,2.293,.155,light],[-2.48,1.942,.208,alloy],
   [-2.594,1.291,.145,dark],[-2.655,1.003,.094,steel],[.964,3.684,.293,dark],[1.281,3.306,.321,light],
   [1.805,3.108,.955,steel],[1.94,3.143,.136,ink],[2.335,3.44,.162,dark],[2.515,2.932,.32,silver],
   [2.735,2.636,.383,dark],[3.047,2.487,.348,alloy],[3.192,2.417,.156,light],[3.565,2.127,.635,dark],
   [3.821,2.17,.102,steel],[4.022,1.969,.383,alloy],[4.15,1.926,.2,light],[4.227,1.838,.109,ink],
   [4.287,1.686,.163,steel],[4.341,1.576,.113,ink],[4.395,1.197,.048,silver],[4.42,1.018,.08,ink]]){
   part(c,0,0,z,r,r,d,seal)
 }
 part(ice,0,0,4.397,1.551,1.551,.027,seal,0,port)
 for(const [r,z,c] of [[3.83,1.115,steel],[2.917,2.67,alloy],[2.073,3.98,silver],[1.54,4.39,silver],
   [1.236,4.407,dark],[1.014,4.45,steel],[.414,4.49,silver]])part(c,0,0,z,r,r,r,ring)
 for(let i=0;i<24;i++){
   angle(pi*i/12)
   part(dark,0,3.11,1.91,.735,.649,1.443)
   part(i%4===0?steel:light,0,3.18,1.919,.621,.867,1.315,cube,0,blanket)
   part(ink,0,3.191,2.612,.49,.628,.06)
   for(let j=-2;j<=2;j++)part(steel,0,3.191+j*.111,2.647,.403,.043,.066)
   part(steel,0,2.416,3.578,.491,.638,1.037)
   part(ink,0,2.394,4.086,.378,.543,.098)
   part(i%8===0?copper:alloy,0,2.346,4.14,.282,.374,.105)
   part(steel,0,2.35,4.221,.093,.093,.084,drum)
   for(const side of sides)part(silver,side*.236,2.411,3.8,.051,.741,.531)
   part(steel,0,3.543,-.107,.546,.194,1.928)
   if(i%2===0){
     part(ink,0,1.791,4.297,.312,.146,.069)
     part(i%6?'window':'warm',0,1.791,4.338,.209,.063,.029)
     part(dark,0,2.179,-1.996,.555,.861,.922)
     part(steel,0,2.17,-2.337,.218,.218,.45,drum)
     part(ink,0,2.17,-2.525,.167,.167,.095,drum)
     part(light,0,3.376,-.092,.745,.978,1.814,cube,0,plate)
   }else{
     part(copper,0,1.788,4.31,.169,.085,.05)
     part(alloy,0,2.17,-2.211,.245,.245,.674,drum)
     part(steel,0,2.17,-2.529,.219,.219,.079,drum)
   }
 }
 for(let i=0;i<6;i++){
   angle(i*pi/3)
   part(steel,0,2.382,4.203,.292,.827,.091)
   part(i===0?amber:light,0,2.382,4.257,.251,.763,.033)
   part(i===0?'warm':'window',0,2.378,4.277,.081,.575,.012)
 }
 angle(0)

 // Alignment rails surround a stepped pressure hatch and its inner seal.
 for(const [r,z,c] of [[.98,4.461,steel],[.926,4.467,dark],[.747,4.473,steel],
   [.695,4.479,0x353c46],[.514,4.486,dark],[.342,4.492,light],[.286,4.498,0x272d32],
   [.252,4.504,steel],[.194,4.509,dark],[.157,4.513,0x4d565e]]){
   part(c,0,0,z,r,r,.014,seal)
 }
 for(let i=0;i<36;i++){
   angle(i*pi/18)
   part(dark,0,.958,4.48,.018,.018,.021,drum)
   part(i%6===0?amber:light,0,.838,4.48,.027,i%6===0?.12:.044,.012)
   if(i%3===0){
     part(dark,0,.623,4.491,.018,.123,.018)
     part(steel,0,.363,4.501,.021,.021,.013,drum)
     part(i%6?'window':amber,0,1.11,4.435,.135,.04,.05)
   }
   if(i%6===0){
     part(dark,0,.78,4.48,.284,.898,.027)
     for(const side of sides){
       part(steel,side*.112,.768,4.501,.025,.805,.025)
       part(light,side*.112,.523,4.519,.025,.134,.019)
       part(amber,side*.086,1.216,4.509,.032,.066,.028)
     }
     for(let j=0;j<9;j++)part(steel,0,.61+.058*j,4.498,.159,.02,.014)
   }
 }

 owner=precision
 for(let i=0;i<48;i++){
   angle((i+.5)*pi/24)
   part(dark,0,1.598,4.365,.029,.029,.025,drum)
   part(silver,0,1.598,4.381,.02,.02,.016,drum)
   if(i%2){
     part(ink,0,2.035,3.985,.128,.196,.39)
     part(copper,0,2.035,4.198,.05,.05,.043,drum)
     part(ink,0,1.104,4.418,.043,.043,.038,drum)
     part(steel,0,1.104,4.437,.027,.027,.017,drum)
   }
 }
 for(let i=0;i<6;i++){
   angle((i+.5)*pi/3)
   part(steel,0,.647,4.477,.178,.475,.038)
   part(ink,0,.644,4.494,.154,.353,.013)
   for(const side of sides){
     part(silver,side*.039,.644,4.5,.025,.296,.009)
     part(steel,0,.646+side*.155,4.505,.139,.028,.007)
   }
   part(copper,0,.893,4.491,.128,.059,.022)
   part(light,0,.893,4.502,.047,.03,.004)
 }

 // Torn mating faces stay with the two surviving expansion joints.
 owner=torn
 for(const side of sides){
   angle(-pi/4+side*pi/12)
   const edge=side*2.236
   part(ink,edge,17.57,0,.124,2.208,2.208,oct)
   for(let j=0;j<21;j++){
     const a=j*pi*2/21
     const y=17.57+Math.cos(a),z=Math.sin(a)
     const len=.21+.88*(.5+.5*Math.sin(12.1*j+side))**2
     part(j%3===0?alloy:ink,edge+side*len*.45,y,z,len,.187,.412,cube,side*Math.sin(j)*.82, j%5===0?foil:hull,a,.355*Math.sin(j*.73))
     if(j%2){
       const end=edge+side*(.68+Math.sin(j)*.57)
       rod(j%3===0?copper:steel,edge,y,z,end,y+.377*Math.cos(j),z+.29,.055)
       rod(ink,end,y+.377*Math.cos(j),z+.29,end+.271*side,y+.502*Math.cos(j),z+.703,.049)
     }
   }
 }

 // The transport releases from the same pressurized collar as the debris cloud.
 owner=pod
 angle(0)
 const taper=new T.CylinderGeometry(.447,.5412,1,8,1,false,pi/8).rotateX(pi/2).toNonIndexed()
 taper.computeVertexNormals()
 const bell=new T.LatheGeometry([[.404,0],[.44,.037],[.448,.095],[.407,.113],[.409,.281],
   [.44,.305],[.44,.354],[.372,.358],[.355,.327],[.314,.172],[.242,.031],[.198,.001]]
   .map(([r,z])=>new T.Vector2(r,z)),32).rotateX(pi/2)
 const sill=new T.PlaneGeometry()
 for(const [z,r,d,c] of [[.081,1.16,.119,alloy],[.186,1.1,.084,steel],[.421,.918,.49,dark],
   [.624,1.076,.125,silver],[.728,1.152,.107,ink],[.009,1.033,.048,ink],
   [-.019,.823,.029,steel],[-.038,.675,.055,dark],[-.067,.492,.05,ink]]){
   part(c,0,0,z,r,r,d,seal)
 }
 for(let i=0;i<12;i++){
   angle(i*pi/6)
   // The retreating vehicle exposes the underside of the pressure seal.
   part(dark,0,1.097,.017,.041,.041,.048,drum)
   part(i%3?steel:copper,0,.933,-.007,.102,.107,.094)
   if(i%2===0)part(alloy,0,.629,-.068,.134,.293,.051)
   part(i%3?alloy:copper,0,.949,.414,.194,.164,.438)
   part(ink,0,1.114,.119,.047,.047,.066,drum)
   part(i%2?steel:light,0,.918,.708,.211,.342,.115)
 }
 angle(0)
 part(dark,0,0,1.87,2.244,1.949,2.596,oct,0,hull,0,pi/2)
 part(ice,0,0,1.703,1.793,2.116,2.748,oct,0,blanket,0,pi/2)
 part(steel,0,0,2.607,.121,2.18,2.78,oct,0,hull,0,pi/2)
 part(ice,0,0,3.029,2.769,2.09,.815,taper,0,blanket)
 part(dark,0,0,3.454,.089,1.755,2.311,oct,0,hull,0,pi/2)
 part(light,0,0,3.527,2.328,1.812,.142,taper)
 part(ice,0,-.289,3.602,1.626,.531,.076)
 part(ice,0,-.289,3.643,1.621,.524,1,sill,0,manifest)
 part(alloy,0,.772,2.741,1.757,.629,1.56,oct)
 part(ink,0,.335,3.634,.049,.649,.07)
 part(steel,0,.338,3.672,.025,.603,.019)
 part(steel,0,.974,2.276,1.748,.306,1.131,cube,0,plate)
 for(const side of sides){
   part(ink,side*.491,.314,3.604,.93,.599,.095,cube,-side*.102)
   part(0x425969,side*.49,.312,3.655,.785,.435,.014,cube,-side*.102,glass)
   part(steel,side*.51,.58,3.666,.854,.036,.118,cube,-side*.102)
   part(alloy,side*.659,.302,3.67,.034,.466,.033,cube,-side*.102)
   part(steel,side*.486,.079,3.668,.863,.025,.028,cube,-side*.102)
   for(let j=0;j<5;j++)part(silver,side*(.161+.154*j),.552-.0154*j,3.729,.009,.009,.007,drum)
   part(dark,side*.806,.813,2.645,.119,.458,.986,cube,0,blanket)
   part(silver,side*.802,.962,2.444,.091,.201,.481)
   for(let j=0;j<4;j++)part(ink,side*.711,1.122,1.993+.161*j,.039,.023,.078)
   part(ink,side*.912,-.064,3.637,.168,.204,.065)
   part('window',side*.912,-.064,3.672,.122,.043,.012)
   part(steel,side*.765,-.281,3.647,.051,.502,.029)
   part(steel,side*.997,-.275,3.567,.234,.246,.059,cube,-side*.115)
   part(dark,side*.94,-.266,3.597,.093,.092,.026)
   // Auxiliary engine fairings, heat shield lip, and nozzle throats.
   part(ink,side*1.353,-.251,1.94,1.025,.929,1.753,oct)
   part(light,side*1.544,-.214,2.101,1.684,1.026,1.016,oct,0,plate,0,pi/2)
   part(steel,side*1.577,-.208,2.946,.497,.497,.102,seal)
   part(ink,side*1.577,-.208,3.003,.46,.46,.024,seal)
   part(alloy,side*1.577,-.208,3.015,1,1,1,bell)
   part(steel,side*1.577,-.208,3.369,.399,.399,.452,ring)
   for(let j=0;j<15;j++){
     const a=j*pi*2/15
     part(j%3?steel:dark,side*1.577-.411*Math.sin(a),-.208+.411*Math.cos(a),3.22,.059,.053,.189,cube,a)
   }
   for(let j=0;j<4;j++){
     part(steel,side*1.58,.307,1.675+.318*j,.393,.101,.205)
     part(dark,side*1.58,.363,1.675+.318*j,.288,.025,.121)
   }
   part(dark,side*1.978,-.215,2.177,.207,.274,.678)
   for(let j=0;j<3;j++){
     part(alloy,side*2.087,-.215,1.962+.207*j,.089,.089,.125,drum,0,hull,0,pi/2)
     part(ink,side*2.15,-.215,1.962+.207*j,.063,.063,.009,drum,0,hull,0,pi/2)
   }
   part(ink,side*1.894,-.533,2.257,.489,.16,1.044)
   part(silver,side*1.947,-.546,2.325,.461,.059,.798)
   part(dark,side*.925,.987,1.602,.246,.29,1.151)
   part(steel,side*.925,1.101,1.591,.174,.064,1.061)
   for(let j=0;j<3;j++)part(ink,side*.928,1.137,1.315+j*.21,.119,.017,.106)
   part(alloy,side*.432,-1.036,1.963,.171,.16,2.033)
   part(light,side*.434,-1.083,1.967,.115,.116,1.883)
   part(copper,side*1.32,-.878,2.187,.141,.129,.748)
 }
 part(ink,0,-.902,2.711,1.373,.149,1.226,cube,0,array,.168)
 part(steel,0,1.072,2.797,.916,.102,.434)
 for(let j=-3;j<=3;j++)part(dark,j*.11,1.126,2.793,.068,.015,.309)

 for(const {owner,geo,mat,items} of parts.values()){
   const mesh=new T.InstancedMesh(geo,mat,items.length)
   const tint=new T.Color()
   items.forEach(([m,c],i)=>{mesh.setMatrixAt(i,m);mesh.setColorAt(i,tint.setHex(c))})
   mesh.castShadow=mesh.receiveShadow=mat!==lamps
   owner.add(mesh)
 }
 const spray=vent(origin,cube,hull),sparks=heating(group)
 group.userData.breach=(age,deltaZ=0,rpm=0)=>{
   sparks(age,rpm)
   intact.visible=age<.045
   torn.visible=!intact.visible
   free.visible=age<15
   if(!free.visible)return
   const t=Math.max(0,age)
   // Cancel wheel rotation so the released cargo and fragments coast inertially.
   free.rotation.z=t>0?-deltaZ:0
   pod.position.set(t*3.8,t*3.1,t*5.2)
   pod.rotation.set(-1.6*t,.86*t,.44*t)
   spray(age)
 }
 group.userData.breach(-1)
 return group
}

// Ablated material leaves each torn edge with its tangential launch velocity.
function heating(group){
 const material=new T.ShaderMaterial({
   transparent:true,blending:T.AdditiveBlending,depthWrite:false,side:T.DoubleSide,
   uniforms:{time:{value:0},rate:{value:0},heat:{value:0}},
   vertexShader:`
     uniform float time,rate,heat;
     varying vec2 coord;
     varying float power;
     void main(){
       float id=float(gl_InstanceID);
       float phase=fract(sin(id*91.5)*798.99);
       float noise=fract(sin(id*2.35)*414.32);
       float elapsed=fract(time*(2.45+noise)+phase);
       float trail=elapsed*(.108+.046*noise);
       bool flare=id<32.;
       float age=flare?trail*.38:trail*(.67+uv.y*.33);
       float a=(mod(id,2.)<.5?.598:.995)+rate*age;
       vec2 n=vec2(cos(a),sin(a));
       vec2 v=(16.+phase*2.9)*(n+rate*age*vec2(n.y,-n.x));
       vec3 p=vec3(v,noise*3.1-1.42+age*(20.+18.*phase));
       vec4 mv=modelViewMatrix*vec4(p,1.);
       mv.x+=position.x*(flare?3.5:.028+.038*phase);
       if(flare)mv.y+=position.y*3.5;
       coord=uv*2.-1.;
       power=heat*(1.-elapsed)*(flare?.19:2.7);
       gl_Position=projectionMatrix*mv;
     }`,
   fragmentShader:`
     varying vec2 coord;
     varying float power;
     void main(){
       float f=max(0.,1.-dot(coord,coord));
       gl_FragColor=vec4(1.,.29+.21*f,.065,f*f*power);
     }`
 })
 const mist=new T.InstancedMesh(new T.PlaneGeometry(),material,256)
 mist.frustumCulled=false
 group.add(mist)
 return (age,rpm)=>{
   mist.visible=age>72.28&&age<234.22
   if(!mist.visible)return
   const u=material.uniforms
   u.time.value=age
   u.heat.value=T.MathUtils.smoothstep(age,72.28,114)*(1-T.MathUtils.smoothstep(age,210,234.22))
   u.rate.value=rpm*Math.PI/30
 }
}

function vent(origin,cube,hull){
 const debris=new T.InstancedMesh(cube,hull,92)
 const piece=new T.Object3D()
 let seed=127
 const rand=()=>(seed=seed*16807%2147483647)/2147483647
 const shards=Array.from({length:debris.count},(_,i)=>{
   debris.setColorAt(i,new T.Color([0x929699,0x353942,0xd7d3c8,0xbb5e2e][i%4]))
   const length=i<9?1.65:rand()*.65+.05
   return {x:rand()*6-3,y:rand()*2-1,z:rand()*3-3,
     dx:rand()*17-8,dy:rand()*13-5,dz:rand()*13-3,
     spin:2+rand()*5,w:length,h:.04+rand()*.12,d:length*(.1+rand()*.58)}
 })
 debris.instanceMatrix.setUsage(T.DynamicDrawUsage)
 debris.frustumCulled=false
 origin.add(debris)

 // A single transparent pass for expanding vapor, flash and ice crystals.
 const material=new T.ShaderMaterial({
   transparent:true,blending:T.AdditiveBlending,depthWrite:false,
   uniforms:{age:{value:0}},
   vertexShader:`
     uniform float age;
     varying vec2 coord;
     varying vec3 energy;
     void main(){
       float launch=instanceMatrix[0].x;
       float life=instanceMatrix[1].y;
       float t=clamp(age-launch,0.,life);
       float size=instanceMatrix[2].z;
       vec3 offset=instanceMatrix[3].xyz*t;
       float fade=step(launch,age)*pow(1.-t/life,2.);
       float hot=exp(-age*3.8);
       vec3 tint=mix(vec3(.58,.8,1.),vec3(1.,.51,.19),hot);
       coord=uv*2.-1.;
       energy=tint*fade;
       if(size>1.){
         size*=.37+3.7*t;
         energy*=.32;
       }else{
         energy*=2.6;
       }
       if(launch<0.){
         offset.z=.95;
         size=11.+age*15.;
         energy=vec3(1.,.78,.53)*fade*5.;
       }
       vec4 mv=modelViewMatrix*vec4(offset,1.);
       mv.xy+=position.xy*size*step(.002,fade)*length(modelMatrix[0].xyz);
       gl_Position=projectionMatrix*mv;
     }`,
   fragmentShader:`
     varying vec2 coord;
     varying vec3 energy;
     void main(){
       float r=max(0.,1.-dot(coord,coord));
       gl_FragColor=vec4(energy,r*r*r);
     }`
 })
 const mist=new T.InstancedMesh(new T.PlaneGeometry(),material,220)
 const data=new T.Matrix4()
 for(let i=0;i<mist.count;i++){
   const vapor=i<67
   const delay=i<37?rand()*.25:rand()*2.2
   const speed=vapor?7:19
   // The three diagonal values carry launch time, lifetime and particle diameter.
   data.makeScale(delay,1.35+rand()*2.7,vapor?1.1+rand():.026+rand()*.072)
   data.setPosition((rand()-.5)*speed,(rand()-.22)*speed,rand()*speed)
   if(i===0)data.makeScale(-.01,.58,1)
   mist.setMatrixAt(i,data)
 }
 mist.frustumCulled=false
 origin.add(mist)
 return age=>{
   debris.visible=age>=0
   mist.visible=age>=0&&age<6.3
   if(age<0)return
   material.uniforms.age.value=age
   shards.forEach((f,i)=>{
     piece.position.set(f.x+f.dx*age,f.y+f.dy*age,f.z+f.dz*age)
     piece.rotation.set(f.spin*age,i+age*f.dx,i*.3+age*f.dy)
     piece.scale.set(f.w,f.h,f.d)
     piece.updateMatrix()
     debris.setMatrixAt(i,piece.matrix)
   })
   debris.instanceMatrix.needsUpdate=true
 }
}
