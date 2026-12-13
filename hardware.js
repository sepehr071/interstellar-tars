import * as T from 'three'
import {RoundedBoxGeometry} from 'three/addons/geometries/RoundedBoxGeometry.js'
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js'

// Collect the parts attached to one moving mechanism into a single draw call.
export function hardware(finish){
  const parts=[]
  function part(geometry,color,x,y,z){
    const g=geometry.index?geometry.toNonIndexed():geometry
    g.translate(x,y,z)
    const tint=new T.Color(color)
    const colors=new T.BufferAttribute(new Float32Array(g.attributes.position.count*3),3)
    for(let i=0;i<colors.count;i++)colors.setXYZ(i,tint.r,tint.g,tint.b)
    g.setAttribute('color',colors)
    parts.push(g)
  }
  function assembly(){
    const mesh=new T.Mesh(mergeGeometries(parts),finish)
    parts.length=0
    mesh.castShadow=mesh.receiveShadow=true
    return mesh
  }
  function box(color,x,y,z,w,h,d,r=.005){
    part(new RoundedBoxGeometry(w,h,d,1,r),color,x,y,z)
  }
  function drum(color,x,y,z,r,d,side=false){
    const cap=new T.CylinderGeometry(r,r,d,r>.1?48:12)
    part(side?cap.rotateZ(Math.PI/2):cap.rotateX(Math.PI/2),color,x,y,z)
  }
  return {part,assembly,box,drum}
}
