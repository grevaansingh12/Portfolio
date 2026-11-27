// The 3D access badge on a lanyard: a rope of rigid bodies with a card on the end.
// Drag the card to pull it; let go and it swings back.
import { useEffect, useMemo, useRef, useState, type RefObject } from "react";
import * as THREE from "three";
import { Canvas, events, extend, useFrame, useThree, type ThreeElement } from "@react-three/fiber";
import { Environment, Lightformer } from "@react-three/drei";
import {
  BallCollider,
  CuboidCollider,
  Physics,
  RigidBody,
  useRopeJoint,
  useSphericalJoint,
  type RapierRigidBody,
} from "@react-three/rapier";
import { MeshLineGeometry, MeshLineMaterial } from "meshline";

extend({ MeshLineGeometry, MeshLineMaterial });

declare module "@react-three/fiber" {
  interface ThreeElements {
    meshLineGeometry: ThreeElement<typeof MeshLineGeometry>;
    meshLineMaterial: ThreeElement<typeof MeshLineMaterial>;
  }
}

export type BadgeTextures = {
  front: HTMLCanvasElement;
  back: HTMLCanvasElement;
  strap: HTMLCanvasElement;
};

const CARD_W = 1.6;
const CARD_H = 2.25;
const CLIP_Y = CARD_H / 2 + 0.22;

type Body = RapierRigidBody & { lerped?: THREE.Vector3 };

function cardFaceGeometry(w: number, h: number, r: number) {
  const s = new THREE.Shape();
  const x = -w / 2;
  const y = -h / 2;
  s.moveTo(x + r, y);
  s.lineTo(x + w - r, y);
  s.quadraticCurveTo(x + w, y, x + w, y + r);
  s.lineTo(x + w, y + h - r);
  s.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
  s.lineTo(x + r, y + h);
  s.quadraticCurveTo(x, y + h, x, y + h - r);
  s.lineTo(x, y + r);
  s.quadraticCurveTo(x, y, x + r, y);
  const face = new THREE.ShapeGeometry(s, 10);
  const uv = face.attributes.uv;
  const pos = face.attributes.position;
  for (let i = 0; i < uv.count; i++) uv.setXY(i, (pos.getX(i) - x) / w, (pos.getY(i) - y) / h);
  const edge = new THREE.ExtrudeGeometry(s, { depth: 0.02, bevelEnabled: false, curveSegments: 10 });
  edge.translate(0, 0, -0.01);
  return { face, edge };
}

function useCanvasTexture(canvas: HTMLCanvasElement, repeat = false) {
  const gl = useThree((s) => s.gl);
  return useMemo(() => {
    const t = new THREE.CanvasTexture(canvas);
    t.colorSpace = THREE.SRGBColorSpace;
    t.anisotropy = Math.min(16, gl.capabilities.getMaxAnisotropy());
    if (repeat) t.wrapS = t.wrapT = THREE.RepeatWrapping;
    return t;
  }, [canvas, gl, repeat]);
}

function Band({ textures, onGrab, x }: { textures: BadgeTextures; onGrab: () => void; x: number }) {
  const band = useRef<THREE.Mesh<MeshLineGeometry, MeshLineMaterial>>(null!);
  const fixed = useRef<Body>(null!);
  const j1 = useRef<Body>(null!);
  const j2 = useRef<Body>(null!);
  const j3 = useRef<Body>(null!);
  const card = useRef<Body>(null!);
  const size = useThree((s) => s.size);

  const vec = useMemo(() => new THREE.Vector3(), []);
  const ang = useMemo(() => new THREE.Vector3(), []);
  const rot = useMemo(() => new THREE.Vector3(), []);
  const dir = useMemo(() => new THREE.Vector3(), []);
  const [curve] = useState(() => {
    const c = new THREE.CatmullRomCurve3([new THREE.Vector3(), new THREE.Vector3(), new THREE.Vector3(), new THREE.Vector3()]);
    c.curveType = "chordal";
    return c;
  });
  const [dragged, setDragged] = useState<THREE.Vector3 | false>(false);
  const [hovered, setHovered] = useState(false);

  const front = useCanvasTexture(textures.front);
  const back = useCanvasTexture(textures.back);
  const strap = useCanvasTexture(textures.strap, true);
  const { face, edge } = useMemo(() => cardFaceGeometry(CARD_W, CARD_H, 0.09), []);

  const seg = { type: "dynamic" as const, canSleep: true, colliders: false as const, angularDamping: 2, linearDamping: 2 };

  useRopeJoint(fixed, j1, [[0, 0, 0], [0, 0, 0], 1]);
  useRopeJoint(j1, j2, [[0, 0, 0], [0, 0, 0], 1]);
  useRopeJoint(j2, j3, [[0, 0, 0], [0, 0, 0], 1]);
  useSphericalJoint(j3, card, [[0, 0, 0], [0, CLIP_Y, 0]]);

  useEffect(() => {
    if (!hovered) return;
    document.body.style.cursor = dragged ? "grabbing" : "grab";
    return () => {
      document.body.style.cursor = "";
    };
  }, [hovered, dragged]);

  useFrame((state, delta) => {
    if (dragged) {
      vec.set(state.pointer.x, state.pointer.y, 0.5).unproject(state.camera);
      dir.copy(vec).sub(state.camera.position).normalize();
      vec.add(dir.multiplyScalar(state.camera.position.length()));
      [card, j1, j2, j3, fixed].forEach((r) => r.current?.wakeUp());
      card.current?.setNextKinematicTranslation({ x: vec.x - dragged.x, y: vec.y - dragged.y, z: vec.z - dragged.z });
    }
    if (!fixed.current || !j1.current || !j2.current || !j3.current || !card.current) return;
    const d = Math.min(delta, 1 / 30);
    [j1, j2].forEach((r) => {
      const b = r.current;
      const t = b.translation();
      if (!b.lerped) b.lerped = new THREE.Vector3(t.x, t.y, t.z);
      const clamped = Math.max(0.1, Math.min(1, b.lerped.distanceTo(t as THREE.Vector3)));
      b.lerped.lerp(t as THREE.Vector3, d * (10 + clamped * 40));
    });
    curve.points[0].copy(j3.current.translation() as THREE.Vector3);
    curve.points[1].copy(j2.current.lerped!);
    curve.points[2].copy(j1.current.lerped!);
    curve.points[3].copy(fixed.current.translation() as THREE.Vector3);
    band.current.geometry.setPoints(curve.getPoints(32));
    ang.copy(card.current.angvel() as THREE.Vector3);
    rot.copy(card.current.rotation() as unknown as THREE.Vector3);
    card.current.setAngvel({ x: ang.x, y: ang.y - rot.y * 0.25, z: ang.z }, true);
  });

  return (
    <>
      <group position={[x, 4.2, 0]}>
        <RigidBody ref={fixed} {...seg} type="fixed" />
        <RigidBody position={[0.5, 0, 0]} ref={j1} {...seg}>
          <BallCollider args={[0.1]} />
        </RigidBody>
        <RigidBody position={[1, 0, 0]} ref={j2} {...seg}>
          <BallCollider args={[0.1]} />
        </RigidBody>
        <RigidBody position={[1.5, 0, 0]} ref={j3} {...seg}>
          <BallCollider args={[0.1]} />
        </RigidBody>
        <RigidBody position={[2, 0, 0]} ref={card} {...seg} type={dragged ? "kinematicPosition" : "dynamic"}>
          <CuboidCollider args={[CARD_W / 2, CARD_H / 2, 0.01]} />
          <group
            onPointerOver={() => setHovered(true)}
            onPointerOut={() => setHovered(false)}
            onPointerUp={(e) => {
              (e.target as Element).releasePointerCapture?.(e.pointerId);
              setDragged(false);
            }}
            onPointerDown={(e) => {
              (e.target as Element).setPointerCapture?.(e.pointerId);
              onGrab();
              const t = card.current.translation();
              setDragged(new THREE.Vector3().copy(e.point).sub(vec.set(t.x, t.y, t.z)));
            }}
          >
            <mesh geometry={edge}>
              <meshStandardMaterial color="#E9EEF6" roughness={0.4} />
            </mesh>
            <mesh geometry={face} position={[0, 0, 0.0105]}>
              <meshPhysicalMaterial map={front} clearcoat={0.6} clearcoatRoughness={0.25} roughness={0.6} metalness={0} envMapIntensity={0.35} />
            </mesh>
            <mesh geometry={face} position={[0, 0, -0.0105]} rotation={[0, Math.PI, 0]}>
              <meshPhysicalMaterial map={back} clearcoat={0.6} clearcoatRoughness={0.25} roughness={0.6} metalness={0} envMapIntensity={0.35} />
            </mesh>
            {/* Clip */}
            <mesh position={[0, CARD_H / 2 + 0.02, 0]}>
              <boxGeometry args={[0.34, 0.16, 0.05]} />
              <meshStandardMaterial color="#C9D1DD" metalness={0.85} roughness={0.25} />
            </mesh>
            <mesh position={[0, CLIP_Y - 0.03, 0]} rotation={[0, 0, 0]}>
              <torusGeometry args={[0.07, 0.022, 12, 32]} />
              <meshStandardMaterial color="#C9D1DD" metalness={0.9} roughness={0.2} />
            </mesh>
          </group>
        </RigidBody>
      </group>
      <mesh ref={band}>
        <meshLineGeometry />
        <meshLineMaterial
          args={[{ resolution: new THREE.Vector2(size.width, size.height) }]}
          color="white"
          depthTest={false}
          resolution={new THREE.Vector2(size.width, size.height)}
          useMap={1}
          map={strap}
          repeat={new THREE.Vector2(-4, 1)}
          lineWidth={0.95}
        />
      </mesh>
    </>
  );
}

// Places the hanging point a fraction of the view width from centre; remounts on resize.
function Rig({ textures, onGrab, anchor }: { textures: BadgeTextures; onGrab: () => void; anchor: number }) {
  const vw = useThree((s) => s.viewport.width);
  const x = Math.round(vw * anchor * 20) / 20;
  return <Band key={x} x={x} textures={textures} onGrab={onGrab} />;
}

export default function BadgeScene({
  textures,
  active,
  onGrab,
  anchor = 0,
  eventSource,
}: {
  textures: BadgeTextures;
  active: boolean;
  onGrab: () => void;
  anchor?: number;
  eventSource?: RefObject<HTMLElement | null>;
}) {
  return (
    <Canvas
      eventSource={eventSource as RefObject<HTMLElement> | undefined}
      events={(store) => ({
        ...events(store),
        // Pointer position measured against the canvas itself, so events can come from the whole hero.
        compute(event, state) {
          const r = state.gl.domElement.getBoundingClientRect();
          state.pointer.set(((event.clientX - r.left) / r.width) * 2 - 1, -((event.clientY - r.top) / r.height) * 2 + 1);
          state.raycaster.setFromCamera(state.pointer, state.camera);
        },
      })}
      camera={{ position: [0, 0, 11.5], fov: 25 }}
      flat
      dpr={[1, 2]}
      gl={{ alpha: true, antialias: true }}
      frameloop={active ? "always" : "never"}
      aria-hidden="true"
    >
      <ambientLight intensity={0.75} />
      <directionalLight position={[3, 5, 6]} intensity={0.55} />
      <Physics gravity={[0, -40, 0]} timeStep={1 / 60} interpolate paused={!active}>
        <Rig textures={textures} onGrab={onGrab} anchor={anchor} />
      </Physics>
      <Environment resolution={256}>
        <Lightformer intensity={2} color="white" position={[0, -1, 5]} rotation={[0, 0, Math.PI / 3]} scale={[100, 0.1, 1]} />
        <Lightformer intensity={3} color="#CFE4FF" position={[-1, -1, 1]} rotation={[0, 0, Math.PI / 3]} scale={[100, 0.1, 1]} />
        <Lightformer intensity={3} color="white" position={[1, 1, 1]} rotation={[0, 0, Math.PI / 3]} scale={[100, 0.1, 1]} />
        <Lightformer intensity={8} color="#9CC9FF" position={[-10, 0, 14]} rotation={[0, Math.PI / 2, Math.PI / 3]} scale={[100, 10, 1]} />
      </Environment>
    </Canvas>
  );
}
