import * as T from 'three'
import {scene,camera} from './art'
import {floor} from './floor'
export const renderer=new T.WebGLRenderer({antialias:true})
document.body.prepend(renderer.domElement)
export function resize(scale=1){
 renderer.setSize(innerWidth,innerHeight);renderer.setPixelRatio(scale)
 camera.aspect=innerWidth/innerHeight;camera.updateProjectionMatrix()
}
resize();floor()
camera.rotation.order='YXZ'
export function view(x:number,y:number,z:number,yaw:number,pitch=0){
 camera.position.set(x,y,z);camera.rotation.set(pitch,yaw,0)
}
export function draw(){renderer.render(scene,camera)}
