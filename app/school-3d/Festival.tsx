import { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

// One vertex-colored mesh per balloon, with alternating silk gores.
function Balloon({x,y,z,hue}:{x:number;y:number;z:number;hue:string}){
 const ref=useRef<THREE.Group>(null);
 const silk=useMemo(()=>{
  const geo=new THREE.SphereGeometry(1,16,12).toNonIndexed();
  const pos=geo.getAttribute('position'),rgb=[];
  for(let i=0;i<pos.count;i+=3){
   const a=Math.atan2(pos.getZ(i)+pos.getZ(i+1)+pos.getZ(i+2),pos.getX(i)+pos.getX(i+1)+pos.getX(i+2));
   const c=new THREE.Color(Math.floor(a*8/Math.PI)%2?hue:'#fff0b5');
   for(let j=i;j<i+3;j++){
    const w=1+.27*pos.getY(j);
    pos.setXYZ(j,pos.getX(j)*w,pos.getY(j)*1.24,pos.getZ(j)*w);rgb.push(c.r,c.g,c.b);
   }
  }
  geo.setAttribute('color',new THREE.Float32BufferAttribute(rgb,3));geo.computeVertexNormals();return geo;
 },[hue]);
 useFrame(({clock})=>{if(ref.current){ref.current.position.y=y+.55*Math.sin(clock.elapsedTime*.48+x);ref.current.rotation.y=clock.elapsedTime*.09}});
 return <group position={[x,y,z]} ref={ref} scale={1.55}>
  <mesh geometry={silk}><meshLambertMaterial vertexColors/></mesh>
  <mesh position-y={-1.12}><cylinderGeometry args={[.39,.2,.38,12]}/><meshStandardMaterial color="#b95128"/></mesh>
  <mesh position-y={-1.52}><cylinderGeometry args={[.24,.19,.32,8]}/><meshStandardMaterial color="#99552d"/></mesh>
  <mesh position-y={-1.34}><sphereGeometry args={[.11,6,4]}/><meshBasicMaterial color="#ffda50"/></mesh>
 </group>
}
export default function Festival(){
 const motes=useRef<THREE.Points>(null);
 const seeds=useMemo(()=>new Float32Array(Array.from({length:540},(_,i)=>i%3===1?2.5+2*Math.sin(i*43):19*Math.sin(i*23.47))),[]);
 useFrame(({clock})=>{if(motes.current){motes.current.rotation.y=clock.elapsedTime*.044;motes.current.position.y=.34*Math.sin(clock.elapsedTime)}});
 return <>
 <mesh><sphereGeometry args={[180,32,24]}/><shaderMaterial side={THREE.BackSide} depthWrite={false}
 vertexShader={`varying vec3 sky; void main(){sky=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`}
 fragmentShader={`varying vec3 sky; void main(){vec3 v=normalize(sky); float h=smoothstep(.01,.58,v.y);vec3 c=mix(vec3(1.,.69,.42),vec3(.085,.38,.95),h);float d=distance(v,normalize(vec3(.39,.26,-1.)));c+=vec3(1.,.62,.26)*(.29*exp(-5.*d)+1.-smoothstep(.071,.076,d));gl_FragColor=vec4(c,1.);
 #include <colorspace_fragment>
 }`}/></mesh>
 <Balloon x={-7} y={7.35} z={-8} hue="#ec3b63"/><Balloon x={9} y={9} z={-13} hue="#00b6af"/><Balloon x={-7} y={12} z={-26} hue="#864ade"/><Balloon x={13} y={9} z={23} hue="#ef673f"/>
 <points ref={motes}><bufferGeometry><bufferAttribute attach="attributes-position" args={[seeds,3]}/></bufferGeometry><pointsMaterial size={.065} color="#ffef83" depthWrite={false}/></points>
 {[-1,1].map(sign=><group key={sign} position={[sign*3.35,0,4]}>
 <mesh position-y={1.75}><cylinderGeometry args={[.035,.065,3.5,8]}/><meshStandardMaterial color="#895036"/></mesh>
 <mesh position-y={3.58}><sphereGeometry args={[.135,8,6]}/><meshBasicMaterial color="#ffdf76"/></mesh>
 <mesh position={[sign*.35,2.82,0]}><boxGeometry args={[.7,1.24,.036]}/><meshStandardMaterial color={sign===1?'#007f89':'#ce3962'}/></mesh>
 <mesh position={[sign*.35,2.85,0]} rotation-z={Math.PI/4}><boxGeometry args={[.3,.3,.05]}/><meshBasicMaterial color="#ffdf82"/></mesh></group>)}
 </>
}