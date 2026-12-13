import * as T from 'three'

// The same black seams and stamped edges drive reflectance and relief.
export function cladding(){
  let seed=9421
  const rand=()=> (seed=seed*16807%2147483647)/2147483647
  function skin(w,h,paint,metalness,roughness,bumpScale){
    const sheet=document.createElement('canvas')
    sheet.width=w
    sheet.height=h
    const c=sheet.getContext('2d')
    c.fillStyle='#cecac0'
    c.fillRect(0,0,w,h)
    paint(c)
    c.fillStyle='#17151229'
    for(let i=0;i<w*h*.06;i++)c.fillRect(w*rand(),h*rand(),1,rand()**3*6+.5)
    const map=new T.CanvasTexture(sheet)
    map.colorSpace=T.SRGBColorSpace
    map.anisotropy=4
    return new T.MeshStandardMaterial({map,bumpMap:map,bumpScale,metalness,roughness})
  }
  const blanket=skin(512,512,c=>{
    for(let x=0;x<512;x+=128)for(let y=0;y<512;y+=128){
      const shade=227+rand()*22
      const light=c.createRadialGradient(x+56,y+61,24,x+61,y+67,88)
      light.addColorStop(0,'rgb('+[shade,shade,shade]+')')
      light.addColorStop(.76,'#dad9d5')
      light.addColorStop(1,'#afa89c')
      c.fillStyle=light
      c.fillRect(x+1,y+1,126,126)
      c.strokeStyle='#756f643d'
      c.beginPath()
      c.moveTo(x,y)
      c.lineTo(x+128,y+128)
      c.moveTo(x,y+128)
      c.lineTo(x+128,y)
      c.stroke()
      c.fillStyle='#72706b'
      c.fillRect(x,y,4,4)
    }
    for(let i=0;i<2200;i++){
      const x=rand()*512,y=rand()*512
      c.strokeStyle=i%2?'#ffffff51':'#42373313'
      c.beginPath()
      c.moveTo(x,y)
      c.lineTo(x+rand()*23-10,y+rand()*25)
      c.stroke()
    }
  },.16,.77,.007)
  const array=skin(512,512,c=>{
    for(let x=0;x<512;x+=64)for(let y=0;y<512;y+=32){
      const shade=rand()*18+28
      c.fillStyle='rgb('+[shade,shade+7,shade+18]+')'
      c.fillRect(x+1,y+1,63,31)
      c.fillStyle='#8893a1'
      c.fillRect(x+31,y,1,32)
    }
  },.68,.29,.001)
  const foil=skin(256,256,c=>{
    c.fillStyle='#ac9567'
    c.fillRect(0,0,256,256)
    for(let i=0;i<2600;i++){
      const x=rand()*300-22,y=rand()*300-22
      c.fillStyle=i%2?'#35281952':'#fff4d254'
      c.beginPath()
      c.moveTo(x,y)
      c.lineTo(x+rand()*24,y-6)
      c.lineTo(x+rand()*33-20,y+rand()*33)
      c.fill()
    }
  },.74,.36,.011)
  const plate=skin(1024,512,c=>{
    c.fillStyle='#605e59'
    c.fillRect(0,0,1024,512)
    for(let x=0;x<1024;x+=256)for(let y=0;y<512;y+=256){
      c.fillStyle=rand()<.4?'#d8d8d5':'#e9e9e7'
      c.fillRect(x+2,y+2,252,252)
      c.fillStyle='#292e31'
      for(const i of [12,240])for(const j of [12,240])c.fillRect(x+i,y+j,5,5)
      c.fillStyle='#44484b'
      for(let j=0;j<4;j++)c.fillRect(x+38,y+24+j*6,rand()*63+15,3)
      c.fillStyle='#88734b'
      c.fillRect(x+207,y+26,26,13)
      if((x+y)%768===0){
        c.fillStyle='#323739'
        c.fillRect(x+45,y+121,158,92)
        c.fillStyle='#797b7c'
        for(let j=0;j<8;j++)c.fillRect(x+53,y+126+11*j,142,6)
      }
    }
    c.strokeStyle='#7f8383'
    c.lineWidth=4
    c.strokeRect(309,96,152,113)
    c.fillStyle='#485256'
    for(let i=0;i<5;i++)c.fillRect(329,128+9*i,121,4)
  },.23,.57,.003)
  const manifest=skin(1024,320,c=>{
    for(let i=0;i<5;i++){
      c.fillStyle=['#a3a29d','#d5d4ce','#e2e0d9','#d5d4d1','#8b8b85'][i]
      c.fillRect(i*205+2,1,201,316)
      c.fillStyle='#313234'
      for(const x of [18,183])for(const y of [15,295])c.fillRect(i*205+x,y,6,6)
    }
    c.fillStyle='#313333'
    c.fillRect(289,56,442,168)
    c.fillStyle='#eff0ed'
    c.font='bold 114px monospace'
    c.textAlign='center'
    c.fillText('P 06',510,170)
    c.fillStyle='#40403d'
    c.font='bold 27px monospace'
    c.fillText('TRANSFER ·  BASE',512,276)
    for(const x of [231,746,852])for(let i=0;i<6;i++)c.fillRect(x,64+i*19,43,9)
    c.fillStyle='#a94925'
    c.fillRect(88,0,45,320)
    c.fillRect(907,0,45,320)
  },.24,.5,.002)
  const port=skin(1024,1024,c=>{
    c.translate(512,512)
    c.fillStyle='#3c434b'
    c.fillRect(-512,-512,1024,1024)
    c.textAlign='center'
    for(let i=0;i<6;i++){
      c.fillStyle='#c7c7bd'
      c.font='bold 26px monospace'
      c.fillText('0'+(i+1),0,-403)
      c.font='bold 14px monospace'
      c.fillText(i%2?'LOAD LIMIT':'BERTH  A',0,-442)
      c.fillStyle='#dca257'
      for(const x of [-85,85])c.fillRect(x-9,-421,18,14)
      for(let k=0;k<30;k++){
        c.fillStyle=k%5?'#b8bab6':'#f6efe0'
        c.fillRect(-1,-490,k%5?2:4,k%5?8:18)
        c.rotate(Math.PI/90)
      }
    }
  },.42,.51,.002)
  return {blanket,array,foil,plate,manifest,port}
}
