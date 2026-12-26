'use client';

import { useRef, useEffect, useState } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import Humanoid from './Humanoid';
import FootstepParticles from './FootstepParticles';

const SPEED = 6;
const SPRINT_MULT = 1.7;          // Shift held → 1.7× walking speed
const BOUNDS = 28;
const YAW_RATE = 2.4;             // radians/sec when joystick fully deflected

type Props = {
  paused: boolean;
  color: string;
  joystick: { x: number; z: number };
  cameraJoystick: number;        // -1..1 horizontal (right = rotate right)
  yawRef: React.MutableRefObject<number>;
  positionRef: React.MutableRefObject<THREE.Vector3>;
};

/**
 * Player — drives the humanoid character based on keyboard + joystick input.
 * Movement is CAMERA-RELATIVE: W always moves "away from the camera" regardless
 * of which way the camera is facing. The camera yaw is in `yawRef` and is
 * owned by page.tsx so mouse-drag and the camera joystick can both write it.
 *
 * Hold Shift to sprint — speed jumps to 1.7× and the walk-cycle amplitude in
 * Humanoid.tsx reads as "longer strides" through the moving prop.
 */
export default function Player({ paused, color, joystick, cameraJoystick, yawRef, positionRef }: Props) {
  const keysRef = useRef({
    w: false, a: false, s: false, d: false,
    up: false, down: false, left: false, right: false,
    shift: false,
    alt: false,
  });
  const sprintRef = useRef(false);
  const facingRef = useRef(0);
  const [motion,setMotion]=useState(0);
  // Imperative ref to the rendered group — updated each frame to mirror
  // positionRef.current. Without this, the visual mesh stays frozen at
  // its initial JSX position while positionRef advances (causing the
  // "walking in place, screen moves" symptom).
  const meshRef = useRef<THREE.Group>(null);

  useEffect(() => {
    const map = (code: string, down: boolean) => {
      switch (code) {
        case 'KeyW': case 'ArrowUp':    keysRef.current.w = down; keysRef.current.up = down; break;
        case 'KeyS': case 'ArrowDown':  keysRef.current.s = down; keysRef.current.down = down; break;
        case 'KeyA': case 'ArrowLeft':  keysRef.current.a = down; keysRef.current.left = down; break;
        case 'KeyD': case 'ArrowRight': keysRef.current.d = down; keysRef.current.right = down; break;
        case 'ShiftLeft': case 'ShiftRight': keysRef.current.shift = down; break;
        case 'AltLeft': case 'AltRight': keysRef.current.alt = down; break;
      }
    };
    const dn = (e: KeyboardEvent) => {
      // Stop arrow keys from scrolling the page when the canvas has focus
      if (e.code.startsWith('Arrow')) e.preventDefault();
      map(e.code, true);
    };
    const up = (e: KeyboardEvent) => map(e.code, false);
    window.addEventListener('keydown', dn);
    window.addEventListener('keyup', up);
    return () => {
      window.removeEventListener('keydown', dn);
      window.removeEventListener('keyup', up);
    };
  }, []);

  const cameraTarget = useRef(new THREE.Vector3(0, 3.4, 10.3));

  useFrame((state, delta) => {
    if(paused)return;
    delta=Math.min(delta,.1);
    const keys = keysRef.current;

    // Camera joystick continuously rotates the camera yaw while held.
    // (Mouse drag on the canvas also writes yawRef — handled in page.tsx.)
    if (Math.abs(cameraJoystick) > 0.05) {
      yawRef.current -= cameraJoystick * YAW_RATE * delta;
    }

    // 1. Gather camera-space input vector
    let ix = 0, iz = 0;
    if (keys.a || keys.left)  ix -= 1;
    if (keys.d || keys.right) ix += 1;
    if (keys.w || keys.up)    iz -= 1;
    if (keys.s || keys.down)  iz += 1;

    if (Math.abs(joystick.x) > 0.05 || Math.abs(joystick.z) > 0.05) {
      ix += joystick.x;
      iz += joystick.z;
    }

    const len = Math.sqrt(ix * ix + iz * iz);
    if (len > 0) {
      ix /= len;
      iz /= len;
    }

    // 2. Rotate camera-space input by yaw to get WORLD-space input
    // Standard Y-axis rotation: X' = X*cos + Z*sin,  Z' = -X*sin + Z*cos
    const yaw = yawRef.current;
    const cosY = Math.cos(yaw);
    const sinY = Math.sin(yaw);
    const wx = ix * cosY + iz * sinY;
    const wz = -ix * sinY + iz * cosY;

    // 3. Move in world space
    const sprinting = keys.shift || sprintRef.current;
    const speed = SPEED * (sprinting ? SPRINT_MULT : 1);
    positionRef.current.x += wx * speed * delta;
    positionRef.current.z += wz * speed * delta;
    positionRef.current.x = Math.max(-BOUNDS, Math.min(BOUNDS, positionRef.current.x));
    positionRef.current.z = Math.max(-BOUNDS, Math.min(BOUNDS, positionRef.current.z));

    const nextMotion=(len>0?1:0)|(sprinting?2:0)|(keys.alt?4:0);
    if(motion!==nextMotion)setMotion(nextMotion);
    if (len>0) {
      facingRef.current = Math.atan2(wx, wz);
    }

    // Push position + facing to the actual rendered mesh
    if (meshRef.current) {
      meshRef.current.position.copy(positionRef.current);
      meshRef.current.rotation.y = facingRef.current;
    }

    // 4. Camera follows at the current yaw angle (orbiting the player)
    const cam = state.camera;
    const camDist = 4.4;
    const camHeight = 3.4;
    const desired = new THREE.Vector3(
      positionRef.current.x + Math.sin(yaw) * camDist,
      positionRef.current.y + camHeight,
      positionRef.current.z + Math.cos(yaw) * camDist
    );
    cameraTarget.current.lerp(desired, Math.min(1, delta * 4));
    cam.position.copy(cameraTarget.current);
    cam.lookAt(positionRef.current.x, positionRef.current.y + 2.3, positionRef.current.z);
  });

  const sprintingNow = !!(motion & 2);
  const strafingNow = !!(motion & 4);
  return (
    <group ref={meshRef} position={[0, 0, 8]}>
      <Humanoid
        color={color}
        height={1.0}
        moving={!!(motion & 1)}
        sprinting={sprintingNow}
        strafing={strafingNow}
        facing={0}
      />
      <FootstepParticles
        positionRef={positionRef}
        sprinting={sprintingNow}
      />
    </group>
  );
}