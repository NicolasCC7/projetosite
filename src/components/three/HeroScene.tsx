import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { useEffect, useMemo, useRef, useState } from 'react';
import * as THREE from 'three';
import { accentHex } from '@/lib/theme';

/**
 * Núcleo computacional em 3D:
 *  - núcleo metálico facetado + casca em wireframe + coração luminoso pulsante
 *  - anéis orbitais com "pacotes de dados" percorrendo
 *  - rede de nós conectados (grafo) envolvendo o núcleo
 *  - campo de partículas com profundidade + satélites flutuantes
 *  - parallax suave seguindo o mouse
 */

const ACCENT = new THREE.Color(accentHex);

/** Textura circular suave para os pontos (glow). */
function useDotTexture() {
  return useMemo(() => {
    const c = document.createElement('canvas');
    c.width = c.height = 64;
    const g = c.getContext('2d')!;
    const grd = g.createRadialGradient(32, 32, 0, 32, 32, 32);
    grd.addColorStop(0, 'rgba(255,255,255,1)');
    grd.addColorStop(0.25, 'rgba(255,255,255,.8)');
    grd.addColorStop(1, 'rgba(255,255,255,0)');
    g.fillStyle = grd;
    g.fillRect(0, 0, 64, 64);
    const t = new THREE.CanvasTexture(c);
    t.colorSpace = THREE.SRGBColorSpace;
    return t;
  }, []);
}

/** Pontos distribuídos numa esfera (Fibonacci) com leve ruído. */
function fibonacciSphere(n: number, r: number, jitter = 0.35) {
  const pts: THREE.Vector3[] = [];
  const phi = Math.PI * (3 - Math.sqrt(5));
  for (let i = 0; i < n; i++) {
    const y = 1 - (i / (n - 1)) * 2;
    const rad = Math.sqrt(1 - y * y);
    const th = phi * i;
    const rr = r + (Math.random() - 0.5) * jitter * 2;
    pts.push(new THREE.Vector3(Math.cos(th) * rad * rr, y * rr, Math.sin(th) * rad * rr));
  }
  return pts;
}

function Core() {
  const shell = useRef<THREE.Mesh>(null!);
  const inner = useRef<THREE.Mesh>(null!);
  const heart = useRef<THREE.Mesh>(null!);
  const light = useRef<THREE.PointLight>(null!);
  const halo = useRef<THREE.Sprite>(null!);
  const dot = useDotTexture();

  useFrame(({ clock }, dt) => {
    const t = clock.elapsedTime;
    shell.current.rotation.x += dt * 0.08;
    shell.current.rotation.y += dt * 0.12;
    inner.current.rotation.x -= dt * 0.15;
    inner.current.rotation.y -= dt * 0.1;
    const pulse = 1 + Math.sin(t * 1.6) * 0.06 + Math.sin(t * 4.1) * 0.015;
    heart.current.scale.setScalar(pulse);
    light.current.intensity = 26 + Math.sin(t * 1.6) * 8;
    halo.current.scale.setScalar(3.6 + Math.sin(t * 1.6) * 0.3);
  });

  return (
    <group>
      {/* casca externa em wireframe */}
      <mesh ref={shell}>
        <icosahedronGeometry args={[1.55, 1]} />
        <meshBasicMaterial color={ACCENT} wireframe transparent opacity={0.55} />
      </mesh>
      {/* núcleo metálico facetado */}
      <mesh ref={inner}>
        <icosahedronGeometry args={[1.05, 0]} />
        <meshStandardMaterial color="#141416" metalness={0.92} roughness={0.22} flatShading emissive={ACCENT} emissiveIntensity={0.08} />
      </mesh>
      {/* arestas do núcleo */}
      <mesh rotation={[0.4, 0.2, 0]}>
        <octahedronGeometry args={[1.25, 0]} />
        <meshBasicMaterial color="#ffffff" wireframe transparent opacity={0.08} />
      </mesh>
      {/* coração luminoso */}
      <mesh ref={heart}>
        <sphereGeometry args={[0.42, 32, 32]} />
        <meshBasicMaterial color={ACCENT} toneMapped={false} />
      </mesh>
      <sprite ref={halo} scale={3.6} renderOrder={10}>
        <spriteMaterial map={dot} color={ACCENT} transparent opacity={0.32} depthWrite={false} depthTest={false} blending={THREE.AdditiveBlending} />
      </sprite>
      <sprite scale={0.9} renderOrder={11}>
        <spriteMaterial map={dot} color="#ffffff" transparent opacity={0.6} depthWrite={false} depthTest={false} blending={THREE.AdditiveBlending} />
      </sprite>
      <pointLight ref={light} color={ACCENT} intensity={26} distance={14} decay={1.6} />
    </group>
  );
}

function OrbitRing({ radius, tilt, speed, packets = 3 }: { radius: number; tilt: [number, number, number]; speed: number; packets?: number }) {
  const group = useRef<THREE.Group>(null!);
  const pk = useRef<THREE.Group>(null!);
  const dot = useDotTexture();
  const ring = useMemo(() => {
    const pts = new THREE.EllipseCurve(0, 0, radius, radius, 0, Math.PI * 2).getPoints(160);
    return new THREE.BufferGeometry().setFromPoints(pts.map((p) => new THREE.Vector3(p.x, p.y, 0)));
  }, [radius]);

  useFrame(({ clock }) => {
    const t = clock.elapsedTime * speed;
    group.current.rotation.z = t * 0.15;
    pk.current.children.forEach((c, i) => {
      const a = t + (i / packets) * Math.PI * 2;
      c.position.set(Math.cos(a) * radius, Math.sin(a) * radius, 0);
    });
  });

  return (
    <group rotation={tilt}>
      <group ref={group}>
        <lineLoop geometry={ring}>
          <lineBasicMaterial color="#ffffff" transparent opacity={0.1} />
        </lineLoop>
      </group>
      <group ref={pk}>
        {Array.from({ length: packets }).map((_, i) => (
          <sprite key={i} scale={0.32}>
            <spriteMaterial map={dot} color={i === 0 ? '#ffffff' : ACCENT} transparent depthWrite={false} blending={THREE.AdditiveBlending} />
          </sprite>
        ))}
      </group>
    </group>
  );
}

function Network({ count }: { count: number }) {
  const ref = useRef<THREE.Group>(null!);
  const dot = useDotTexture();
  const { nodes, lines, colors } = useMemo(() => {
    const pts = fibonacciSphere(count, 3.3, 0.6);
    const nodes = new Float32Array(pts.flatMap((p) => [p.x, p.y, p.z]));
    const seg: number[] = [];
    for (let i = 0; i < pts.length; i++) {
      // conecta cada nó aos 2 vizinhos mais próximos
      const near = pts
        .map((p, j) => ({ j, d: p.distanceToSquared(pts[i]) }))
        .filter((o) => o.j !== i)
        .sort((a, b) => a.d - b.d)
        .slice(0, 2);
      near.forEach(({ j }) => {
        if (j > i) seg.push(pts[i].x, pts[i].y, pts[i].z, pts[j].x, pts[j].y, pts[j].z);
      });
    }
    const colors = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const c = Math.random() < 0.28 ? ACCENT : new THREE.Color('#d4d4d8');
      colors.set([c.r, c.g, c.b], i * 3);
    }
    return { nodes, lines: new Float32Array(seg), colors };
  }, [count]);

  useFrame((_, dt) => {
    ref.current.rotation.y += dt * 0.04;
    ref.current.rotation.x += dt * 0.012;
  });

  return (
    <group ref={ref}>
      <points>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[nodes, 3]} />
          <bufferAttribute attach="attributes-color" args={[colors, 3]} />
        </bufferGeometry>
        <pointsMaterial size={0.12} map={dot} vertexColors transparent depthWrite={false} blending={THREE.AdditiveBlending} sizeAttenuation />
      </points>
      <lineSegments>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[lines, 3]} />
        </bufferGeometry>
        <lineBasicMaterial color={ACCENT} transparent opacity={0.22} />
      </lineSegments>
    </group>
  );
}

function Dust({ count }: { count: number }) {
  const ref = useRef<THREE.Points>(null!);
  const dot = useDotTexture();
  const pos = useMemo(() => {
    const a = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      a[i * 3] = (Math.random() - 0.5) * 30;
      a[i * 3 + 1] = (Math.random() - 0.5) * 18;
      a[i * 3 + 2] = (Math.random() - 0.5) * 20 - 4;
    }
    return a;
  }, [count]);
  useFrame(({ clock }) => {
    ref.current.rotation.y = clock.elapsedTime * 0.012;
    ref.current.position.y = Math.sin(clock.elapsedTime * 0.2) * 0.2;
  });
  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[pos, 3]} />
      </bufferGeometry>
      <pointsMaterial size={0.045} map={dot} color="#ffffff" transparent opacity={0.55} depthWrite={false} sizeAttenuation />
    </points>
  );
}

function Satellites() {
  const items = useMemo(
    () => [
      { p: [3.9, 1.6, -0.6], s: 0.22, geo: 'oct', sp: 0.8 },
      { p: [-3.6, -1.4, 0.4], s: 0.18, geo: 'box', sp: 1.1 },
      { p: [2.8, -2.3, 1.2], s: 0.14, geo: 'tet', sp: 1.4 },
      { p: [-2.9, 2.2, -1.2], s: 0.16, geo: 'oct', sp: 0.9 },
      { p: [0.6, 3.1, 1.6], s: 0.1, geo: 'box', sp: 1.6 },
    ] as const,
    [],
  );
  const refs = useRef<THREE.Mesh[]>([]);
  useFrame(({ clock }, dt) => {
    refs.current.forEach((m, i) => {
      if (!m) return;
      const it = items[i];
      m.rotation.x += dt * it.sp * 0.6;
      m.rotation.y += dt * it.sp * 0.4;
      m.position.y = it.p[1] + Math.sin(clock.elapsedTime * it.sp * 0.7 + i) * 0.18;
    });
  });
  return (
    <>
      {items.map((it, i) => (
        <mesh key={i} ref={(m) => (refs.current[i] = m!)} position={it.p as unknown as THREE.Vector3Tuple} scale={it.s}>
          {it.geo === 'oct' && <octahedronGeometry args={[1, 0]} />}
          {it.geo === 'box' && <boxGeometry args={[1.3, 1.3, 1.3]} />}
          {it.geo === 'tet' && <tetrahedronGeometry args={[1.2, 0]} />}
          <meshStandardMaterial color="#1a1a1d" metalness={0.9} roughness={0.25} emissive={ACCENT} emissiveIntensity={i % 2 ? 0.5 : 0.12} flatShading />
        </mesh>
      ))}
    </>
  );
}

/** Parallax: inclina a cena conforme o mouse e "respira" com o scroll. */
function Rig({ children, offsetX }: { children: React.ReactNode; offsetX: number }) {
  const g = useRef<THREE.Group>(null!);
  const mouse = useRef({ x: 0, y: 0 });
  const { camera } = useThree();
  useEffect(() => {
    const on = (e: PointerEvent) => {
      mouse.current.x = (e.clientX / window.innerWidth) * 2 - 1;
      mouse.current.y = (e.clientY / window.innerHeight) * 2 - 1;
    };
    window.addEventListener('pointermove', on, { passive: true });
    return () => window.removeEventListener('pointermove', on);
  }, []);
  useFrame(() => {
    const { x, y } = mouse.current;
    g.current.rotation.y = THREE.MathUtils.lerp(g.current.rotation.y, x * 0.35, 0.04);
    g.current.rotation.x = THREE.MathUtils.lerp(g.current.rotation.x, y * 0.22, 0.04);
    camera.position.x = THREE.MathUtils.lerp(camera.position.x, x * 0.6, 0.03);
    camera.position.y = THREE.MathUtils.lerp(camera.position.y, -y * 0.4, 0.03);
    const s = Math.min(window.scrollY / window.innerHeight, 1);
    g.current.position.y = s * 1.6;
    g.current.position.z = -s * 2.5;
    camera.lookAt(0, 0, 0);
  });
  return (
    <group position={[offsetX, 0, 0]}>
      <group ref={g}>{children}</group>
    </group>
  );
}

export default function HeroScene({ reduced = false }: { reduced?: boolean }) {
  const wrap = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(true);
  const [w, setW] = useState(() => window.innerWidth);

  // Pausa a renderização quando a Hero sai da tela (economia de CPU/GPU)
  useEffect(() => {
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting), { threshold: 0 });
    if (wrap.current) io.observe(wrap.current);
    const onR = () => setW(window.innerWidth);
    window.addEventListener('resize', onR);
    return () => {
      io.disconnect();
      window.removeEventListener('resize', onR);
    };
  }, []);

  const mobile = w < 768;
  const offsetX = w >= 1024 ? 2.6 : 0;

  return (
    <div ref={wrap} className="absolute inset-0" aria-hidden>
      <Canvas
        dpr={[1, mobile ? 1.5 : 1.75]}
        camera={{ position: [0, 0, mobile ? 11 : 9], fov: 45 }}
        gl={{ antialias: !mobile, alpha: true, powerPreference: 'high-performance' }}
        frameloop={reduced ? 'demand' : visible ? 'always' : 'never'}
      >
        <fog attach="fog" args={['#050505', 8, 22]} />
        <ambientLight intensity={0.25} />
        <directionalLight position={[-5, 4, 6]} intensity={1.4} color="#ffffff" />
        <directionalLight position={[5, -3, -4]} intensity={2.2} color={ACCENT} />
        <Rig offsetX={offsetX}>
          <Core />
          <OrbitRing radius={2.15} tilt={[1.2, 0.2, 0]} speed={0.6} />
          <OrbitRing radius={2.6} tilt={[0.3, 1.1, 0.4]} speed={-0.45} packets={2} />
          <OrbitRing radius={3.05} tilt={[-0.6, -0.4, 0.9]} speed={0.35} packets={4} />
          <Network count={mobile ? 70 : 130} />
          <Satellites />
        </Rig>
        <Dust count={mobile ? 500 : 1400} />
      </Canvas>
    </div>
  );
}
