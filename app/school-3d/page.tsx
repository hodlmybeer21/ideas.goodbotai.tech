'use client';

import React, { Suspense, useState, useRef, useCallback, useEffect } from 'react';
import { Canvas } from '@react-three/fiber';
import { isAvailable } from './activityMap';
import Festival from './Festival';
import './festival.css';
import * as THREE from 'three';
import CampusGround from './components/CampusGround';
import Building from './components/Building';
import Player from './components/Player';
import NPCs from './components/NPCs';
import ActivityModal from './components/ActivityModal';
import StationPicker from './components/StationPicker';
import TouchJoystick from './components/TouchJoystick';
import BGMPlayer from './components/BGMPlayer';
import SkyExtras from './components/Sky';
import { BUILDINGS, type Building as BuildingT } from './buildings.config';

const PLAYER_COLORS = [
  { color: '#FF6B9D', label: 'Pink',   emoji: '🩷' },
  { color: '#6BCBFF', label: 'Blue',   emoji: '💙' },
  { color: '#6BCB77', label: 'Green',  emoji: '💚' },
  { color: '#FFD93D', label: 'Yellow', emoji: '💛' },
  { color: '#C084FC', label: 'Purple', emoji: '💜' },
  { color: '#FF9F43', label: 'Orange', emoji: '🧡' },
];

export default function School3DPage() {
  const [phase, setPhase]                 = useState<'picker' | 'game'>('picker');
  const [playerColor, setPlayerColor]     = useState<string>(PLAYER_COLORS[0].color);
  const [nearBuildingId, setNearBuildingId] = useState<string | null>(null);
  const [pickerBuilding, setPickerBuilding] = useState<BuildingT | null>(null);
  const [activeStation, setActiveStation] = useState<string | null>(null);
  const [joystickVec, setJoystickVec]     = useState<{ x: number; z: number }>({ x: 0, z: 0 });
  const [cameraJoystickVec, setCameraJoystickVec] = useState<number>(0);
  const turn=useCallback((v:{x:number;z:number})=>setCameraJoystickVec(v.x),[]);
  const playerPosRef                      = useRef(new THREE.Vector3(0, 0, 5.9));
  const cameraYawRef                      = useRef(0);

  const [atlas,showAtlas]=useState(false);
  const [visited,setVisited]=useState<string[]>([]);
  function enter(b:BuildingT){setPickerBuilding(b);showAtlas(false)}
  // E-to-enter handler (keyboard)
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (atlas) { if(e.code==='Escape')showAtlas(false);return }
      if (phase==='game' && e.code === 'KeyE' && nearBuildingId && !pickerBuilding && !activeStation) {
        const b = BUILDINGS.find((x) => x.id === nearBuildingId);
        if (b) setPickerBuilding(b);
      } else if (e.code === 'Escape') {
        if (activeStation) setActiveStation(null);
        else if (pickerBuilding) setPickerBuilding(null);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [nearBuildingId, pickerBuilding, activeStation, atlas, phase]);

  // Mouse-drag camera rotation. Right mouse button drag (or two-finger drag
  // on touchpads) anywhere on the canvas rotates the camera. Default left
  // drag is left alone so future click-to-select features keep working.
  useEffect(() => {
    if (phase !== 'game') return;
    const onDown = (e: MouseEvent) => {
      // Right click OR shift+left click = camera drag
      if (e.button !== 2 && !(e.button === 0 && e.shiftKey)) return;
      e.preventDefault();
      const onMove = (ev: MouseEvent) => {
        cameraYawRef.current -= ev.movementX * 0.005;
      };
      const onUp = () => {
        window.removeEventListener('mousemove', onMove);
        window.removeEventListener('mouseup', onUp);
      };
      window.addEventListener('mousemove', onMove);
      window.addEventListener('mouseup', onUp);
    };
    const onContext = (e: MouseEvent) => e.preventDefault();
    window.addEventListener('mousedown', onDown);
    window.addEventListener('contextmenu', onContext);
    return () => {
      window.removeEventListener('mousedown', onDown);
      window.removeEventListener('contextmenu', onContext);
    };
  }, [phase]);

  const handlePlayerNear = useCallback((buildingId: string, near: boolean) => {
    setNearBuildingId(near ? buildingId : (id) => (id === buildingId ? null : id));
  }, []);

  const handlePickStation = useCallback((stationId: string) => {
    if(isAvailable(stationId))setVisited(old=>old.includes(stationId)?old:[...old,stationId]);
    setActiveStation(stationId);
    setPickerBuilding(null);
  }, []);

  const handleCloseActivity = useCallback(() => {
    setActiveStation(null);
  }, []);

  const nearBuilding = nearBuildingId ? BUILDINGS.find((b) => b.id === nearBuildingId) ?? null : null;

  // ── Picker ──────────────────────────────────────────────
  if (phase === 'picker') {
    return <CharacterPicker onStart={(c) => { setPlayerColor(c); setPhase('game'); }} colors={PLAYER_COLORS} />;
  }

  // ── Game ─────────────────────────────────────────────────
  return (
    <div style={{ position: 'fixed', inset: 0, overflow: 'hidden', background: '#87CEEB' }}>
      <CanvasErrorBoundary fallback={<p className="noGPU">Use Classes to play without 3D.</p>}>
      <Canvas
        frameloop={activeStation || atlas || pickerBuilding ? 'demand' : 'always'}
        dpr={[1,1.4]} shadows
        camera={{ position: [0, 10, 18], fov: 68 }}
        gl={{ antialias: true, powerPreference: 'high-performance' }}
      >
        <Suspense fallback={null}>
            <Festival/>
            <fog attach="fog" args={['#ffd5b9',12,60]}/>
            <SkyExtras />
            <ambientLight intensity={0.55} />
            <hemisphereLight args={['#fff3ed', '#ffabaa', 1.3]} />
            <directionalLight
              position={[-22, 32, 18]}
              color="#ffe0ad" intensity={2.45}
              castShadow
              shadow-mapSize-width={1024}
              shadow-mapSize-height={1024}
              shadow-camera-left={-35}
              shadow-camera-right={35}
              shadow-camera-top={35}
              shadow-camera-bottom={-35}
              shadow-camera-near={0.5}
              shadow-camera-far={100}
            />

            <CampusGround />
            {BUILDINGS.map((b) => (
              <Building
                key={b.id}
                building={b}
                playerPosRef={playerPosRef}
                onPlayerNear={handlePlayerNear}
              />
            ))}
            <NPCs playerPosRef={playerPosRef} />
            <Player paused={!!(atlas || pickerBuilding || activeStation)}
              color={playerColor}
              joystick={joystickVec}
              cameraJoystick={cameraJoystickVec}
              yawRef={cameraYawRef}
              positionRef={playerPosRef}
            />
        </Suspense>
      </Canvas>
      </CanvasErrorBoundary>

      {!activeStation&&!pickerBuilding&&<div className="skyBar">
        {/* eslint-disable-next-line @next/next/no-html-link-for-pages */}
        <a href="/">← Home</a><button onClick={()=>{setPhase('picker');showAtlas(false);setNearBuildingId(null);setJoystickVec({x:0,z:0});setCameraJoystickVec(0);playerPosRef.current.set(0,0,5.9);cameraYawRef.current=0}}>Outfit</button>
        <button onClick={()=>showAtlas(true)}>Classes</button>
      </div>}
      {atlas&&<div className="atlas"><div><button onClick={()=>showAtlas(false)}>← Back</button><h2>Pick a place</h2>
      <p>★ {visited.length} {visited.length===1?'activity':'activities'} tried this visit</p><section>{BUILDINGS.map(b=><button key={b.id} data-place={b.id} onClick={()=>enter(b)}><span>{b.stations[0]?.icon||'🏫'}</span>{b.label}{b.stations.some(s=>visited.includes(s.id))?' ★':''}</button>)}</section></div></div>}
      {!atlas && nearBuilding && !pickerBuilding && !activeStation && (
        <div style={hudStyles.doorPrompt}>
          <span style={{ fontSize: 28 }}>{nearBuilding.stations[0]?.icon ?? '🏫'}</span>
          <div>
            <div style={{ fontSize: 18, fontWeight: 700 }}>Come inside!</div>
            <div style={{ fontSize: 14, opacity: 0.85 }}>{nearBuilding.label}</div>
          </div>
          <button style={hudStyles.enterBtn} onClick={() => setPickerBuilding(nearBuilding)}>
            Open →
          </button>
        </div>
      )}

      {pickerBuilding && (
        <StationPicker
          building={pickerBuilding}
          onPick={handlePickStation}
          onClose={() => setPickerBuilding(null)}
        />
      )}

      {activeStation && (
        <ActivityModal stationId={activeStation} onClose={handleCloseActivity} />
      )}

      <div style={{visibility:atlas||activeStation||pickerBuilding?'hidden':'visible'}}>
      <TouchJoystick
        onMove={setJoystickVec}
        position={{ bottom: 24, left: 24 }}
        mode="move"
      />
      <TouchJoystick
        onMove={turn}
        position={{ bottom: 24, right: 24 }}
        mode="camera"
      />

      </div>
      <BGMPlayer audioUrl="/school-3d/bgm.mp3" />
    </div>
  );
}

// ── Character Picker ─────────────────────────────────────
function CharacterPicker({ onStart, colors }: { onStart: (c: string) => void; colors: typeof PLAYER_COLORS }) {
  const [selected, setSelected] = useState(colors[0].color);
  return (
    <div className="sunrise">
      {/* eslint-disable-next-line @next/next/no-html-link-for-pages */}
      <a href="/">← Home</a>
      <div className="ticket"><strong>GOODBOT • SCHOOL 3D</strong><h1>Balloon Valley</h1>
      <p>Choose your explorer’s color</p>
      <section>{colors.map(c=><button key={c.color} aria-label={c.label} aria-pressed={selected===c.color} style={{background:c.color}} onClick={()=>setSelected(c.color)}>{selected===c.color?'✓':''}</button>)}</section>
      <button onClick={()=>onStart(selected)}>Let&apos;s Go! →</button>
      <small>Walk with the left stick. Turn with the right.<br/>Tap Classes to jump straight into a game.</small></div>
    </div>
  );
}

/* ── Tiny inline error boundary ─────────────────────────
   Some drei components (Sky, useTexture, troika Text) can throw
   synchronously during render when their CDN assets fail to load. Without
   a boundary, one thrown component takes the whole /school-3d route
   down into Next.js's error.tsx fallback. This wrapper catches render-time
   exceptions inside the Canvas tree and falls back to a stub, so the rest
   of the campus (ground, buildings, player, NPCs, HUD) still renders. */
class CanvasErrorBoundary extends React.Component<
  { fallback: React.ReactNode; children: React.ReactNode },
  { hasError: boolean }
> {
  state = { hasError: false };
  static getDerivedStateFromError() {
    return { hasError: true };
  }
  componentDidCatch(error: Error, info: React.ErrorInfo) {
    if (typeof console !== 'undefined') {
      console.warn('[CanvasErrorBoundary] caught:', error.message, info.componentStack);
    }
  }
  render() {
    if (this.state.hasError) return this.props.fallback;
    return this.props.children;
  }
}

const hudStyles = {
  doorPrompt: {
    position: 'absolute' as const,
    width: 'min(94%,360px)', top: 80, left: '50%',
    transform: 'translateX(-50%)',
    background: 'white',
    border: '3px solid #FFD93D',
    borderRadius: 16,
    padding: '12px 20px',
    display: 'flex', alignItems: 'center', gap: 14,
    fontFamily: 'Fredoka, sans-serif',
    color: '#2D1B00',
    zIndex: 20,
    boxShadow: '0 8px 32px rgba(0,0,0,0.2)',
  },
  enterBtn: {
    background: '#FF6B9D',
    color: 'white',
    border: 'none',
    borderRadius: 10,
    padding: '8px 16px',
    fontSize: 14,
    fontWeight: 700,
    cursor: 'pointer',
    fontFamily: 'Fredoka, sans-serif',
    boxShadow: '0 3px 0 #CC3366',
  },
};
