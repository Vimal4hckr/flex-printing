import { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import gsap from 'gsap';
import { PLAYGROUND_ITEMS, type PlaygroundItem } from '../data/playground';

interface Playground3DCanvasProps {
  modalOpen: boolean;
  onSelectItem: (item: PlaygroundItem) => void;
  onHoverItem: (item: PlaygroundItem | null) => void;
  onDraggingChange: (dragging: boolean) => void;
}

const WORLD_SCALE = 0.01;
const TILE_SPREAD = 1.15;
const TILE_W = 15.6 * TILE_SPREAD; // 17.94 world units
const TILE_H = 10.0 * TILE_SPREAD; // 11.5 world units
const TILE_OFFSETS: ReadonlyArray<readonly [number, number]> = [
  [-1, -1],
  [0, -1],
  [1, -1],
  [-1, 0],
  [0, 0],
  [1, 0],
  [-1, 1],
  [0, 1],
  [1, 1],
];

// Fast directional physics in world units
const HOVER_WORLD_SHIFT = 0.0098;
const HOVER_VELOCITY_MULT = 0.036;
const DRAG_WORLD_MULT = 0.0135;
const DRAG_MOMENTUM_MULT = 0.0165;
const MAX_WORLD_VEL = 1.05;
const HOVER_FRICTION = 0.85;
const DRAG_FRICTION = 0.935;

// Distinct 3D depth planes with zero perspective overlap across full pan range
const DEPTH_BY_ZINDEX: Record<number, number> = {
  2: -0.72,
  3: -0.24,
  4: 0.28,
  5: 0.72,
};

function wrapMod(value: number, mod: number): number {
  return ((value % mod) + mod) % mod;
}

function clamp(value: number, min: number, max: number): number {
  return Math.min(max, Math.max(min, value));
}

function detectSoftwareWebGL(): boolean {
  try {
    const probe = document.createElement('canvas');
    const gl = probe.getContext('webgl2') || probe.getContext('webgl');
    if (!gl) return true;
    const dbg = gl.getExtension('WEBGL_debug_renderer_info');
    const rendererName = dbg ? String(gl.getParameter(dbg.UNMASKED_RENDERER_WEBGL)) : '';
    gl.getExtension('WEBGL_lose_context')?.loseContext();
    return /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(rendererName);
  } catch {
    return true;
  }
}

function applyCoverUV(tex: THREE.Texture, planeAspect: number) {
  const img = tex.image as { width?: number; height?: number } | undefined;
  if (!img?.width || !img?.height) return;
  const imgAspect = img.width / img.height;
  tex.wrapS = THREE.ClampToEdgeWrapping;
  tex.wrapT = THREE.ClampToEdgeWrapping;
  if (imgAspect > planeAspect) {
    const rx = planeAspect / imgAspect;
    tex.repeat.set(rx, 1);
    tex.offset.set((1 - rx) / 2, 0);
  } else {
    const ry = imgAspect / planeAspect;
    tex.repeat.set(1, ry);
    tex.offset.set(0, (1 - ry) / 2);
  }
  tex.needsUpdate = true;
}

function createSoftShadowTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 128;
  canvas.height = 128;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    const grad = ctx.createRadialGradient(64, 64, 18, 64, 64, 64);
    grad.addColorStop(0, 'rgba(0, 0, 0, 0.85)');
    grad.addColorStop(0.55, 'rgba(0, 0, 0, 0.42)');
    grad.addColorStop(1, 'rgba(0, 0, 0, 0)');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 128, 128);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.needsUpdate = true;
  return tex;
}

interface CardInstance {
  key: string;
  item: PlaygroundItem;
  group: THREE.Group;
  hitMesh: THREE.Mesh;
  edgeMat: THREE.LineBasicMaterial;
  accentMat: THREE.MeshBasicMaterial;
  photoMat: THREE.MeshStandardMaterial;
  baseX: number;
  baseY: number;
  baseZ: number;
  baseRotX: number;
  baseRotY: number;
  hoverAmount: number;
}

export default function Playground3DCanvas({
  modalOpen,
  onSelectItem,
  onHoverItem,
  onDraggingChange,
}: Playground3DCanvasProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  const modalOpenRef = useRef(modalOpen);
  modalOpenRef.current = modalOpen;

  const callbacksRef = useRef({ onSelectItem, onHoverItem, onDraggingChange });
  callbacksRef.current = { onSelectItem, onHoverItem, onDraggingChange };

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    let disposed = false;
    let rafId = 0;
    let timerId = 0;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isSoftwareGl = detectSoftwareWebGL();

    const width = container.clientWidth || window.innerWidth;
    const height = container.clientHeight || window.innerHeight;
    const aspect = width / Math.max(1, height);

    const getCameraZ = (currentAspect: number) =>
      currentAspect < 0.75 ? 16.8 : currentAspect < 1.1 ? 15.5 : 14.4;

    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x000000);
    scene.fog = new THREE.FogExp2(0x000000, 0.015);

    const camera = new THREE.PerspectiveCamera(42, aspect, 0.1, 80);
    camera.position.set(0, 0, getCameraZ(aspect));

    const renderer = new THREE.WebGLRenderer({
      antialias: !isSoftwareGl,
      powerPreference: 'high-performance',
      alpha: false,
    });
    renderer.setSize(width, height);
    renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio, 2));
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.04;
    renderer.shadowMap.enabled = !isSoftwareGl;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    renderer.domElement.style.display = 'block';
    renderer.domElement.style.width = '100%';
    renderer.domElement.style.height = '100%';

    container.appendChild(renderer.domElement);

    // Subtle studio IBL environment for brushed backing edges without blowing out matte prints
    const pmremGenerator = new THREE.PMREMGenerator(renderer);
    const envTarget = pmremGenerator.fromScene(new RoomEnvironment(), 0.04);
    scene.environment = envTarget.texture;
    pmremGenerator.dispose();

    // Angled exhibition lighting — avoids frontal specular glare while sculpting 3D card frames
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.94);
    scene.add(ambientLight);

    const hemiLight = new THREE.HemisphereLight(0xfafafa, 0x16161a, 0.36);
    scene.add(hemiLight);

    const keyLight = new THREE.DirectionalLight(0xfffaf4, 0.72);
    keyLight.position.set(-10, 9, 7);
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0xff3838, 0.38);
    rimLight.position.set(10, -7, 6);
    scene.add(rimLight);

    // Root gallery container tilted subtly by pointer parallax & momentum banking
    const galleryTiltGroup = new THREE.Group();
    scene.add(galleryTiltGroup);

    // Periodic tile board group shifted continuously in (X, Y)
    const boardGroup = new THREE.Group();
    galleryTiltGroup.add(boardGroup);

    // Subtle depth dust motes strictly behind all cards (z in [-5.2, -1.6])
    const dustCount = 96;
    const dustPositions = new Float32Array(dustCount * 3);
    for (let i = 0; i < dustCount; i++) {
      dustPositions[i * 3] = ((i * 73) % 360) / 10 - 18;
      dustPositions[i * 3 + 1] = ((i * 137) % 240) / 10 - 12;
      dustPositions[i * 3 + 2] = -5.2 + ((i * 37) % 36) / 10;
    }
    const dustGeom = new THREE.BufferGeometry();
    dustGeom.setAttribute('position', new THREE.BufferAttribute(dustPositions, 3));
    const dustMat = new THREE.PointsMaterial({
      color: 0xffffff,
      size: 0.045,
      transparent: true,
      opacity: 0.22,
      sizeAttenuation: true,
      depthWrite: false,
    });
    const dustPoints = new THREE.Points(dustGeom, dustMat);
    galleryTiltGroup.add(dustPoints);

    // Shared disposal lists
    const geometriesToDispose: THREE.BufferGeometry[] = [dustGeom];
    const materialsToDispose: THREE.Material[] = [dustMat];
    const texturesToDispose: THREE.Texture[] = [envTarget.texture];

    const shadowTex = createSoftShadowTexture();
    texturesToDispose.push(shadowTex);

    const sharedShadowMat = new THREE.MeshBasicMaterial({
      map: shadowTex,
      transparent: true,
      opacity: 0.62,
      depthWrite: false,
    });
    materialsToDispose.push(sharedShadowMat);

    // Brushed dark aluminum backing reveals true 3D thickness when cards tilt
    const sharedBackMat = new THREE.MeshStandardMaterial({
      color: 0x1c1c20,
      roughness: 0.38,
      metalness: 0.55,
      envMapIntensity: 0.85,
    });
    materialsToDispose.push(sharedBackMat);

    const shadowPlaneGeom = new THREE.PlaneGeometry(1, 1);
    geometriesToDispose.push(shadowPlaneGeom);

    THREE.Cache.enabled = true;
    const textureLoader = new THREE.TextureLoader();
    const maxAnisotropy = renderer.capabilities.getMaxAnisotropy();

    // Load all 12 textures and build shared per-item geometries
    const itemAssets = PLAYGROUND_ITEMS.map((item, idx) => {
      const w = item.width * WORLD_SCALE;
      const h = item.height * WORLD_SCALE;
      const planeAspect = w / h;

      const photoGeom = new THREE.PlaneGeometry(w, h);
      const backGeom = new THREE.BoxGeometry(w + 0.075, h + 0.075, 0.11);
      const accentFrameGeom = new THREE.PlaneGeometry(w + 0.13, h + 0.13);
      const borderBoxGeom = new THREE.BoxGeometry(w + 0.095, h + 0.095, 0.115);
      const edgeGeom = new THREE.EdgesGeometry(borderBoxGeom);
      borderBoxGeom.dispose();

      geometriesToDispose.push(photoGeom, backGeom, accentFrameGeom, edgeGeom);

      const baseZ = DEPTH_BY_ZINDEX[item.zIndex] ?? -0.1;
      const targetTint = baseZ > 0.4 ? 0xffffff : baseZ > 0 ? 0xf5f5f7 : baseZ > -0.4 ? 0xe8e8ec : 0xdcdce2;

      const photoMat = new THREE.MeshStandardMaterial({
        color: 0x101012,
        roughness: 0.86,
        metalness: 0.0,
        envMapIntensity: 0.12,
      });
      materialsToDispose.push(photoMat);

      const applyLoaded = (loadedTex: THREE.Texture) => {
        if (disposed) return;
        loadedTex.colorSpace = THREE.SRGBColorSpace;
        loadedTex.anisotropy = maxAnisotropy;
        applyCoverUV(loadedTex, planeAspect);
        photoMat.map = loadedTex;
        photoMat.color.setHex(targetTint);
        photoMat.needsUpdate = true;
      };

      const tex = textureLoader.load(item.image, applyLoaded);
      if (tex.image) {
        applyLoaded(tex);
      }
      tex.colorSpace = THREE.SRGBColorSpace;
      tex.anisotropy = maxAnisotropy;
      texturesToDispose.push(tex);

      const baseRotY = ((idx % 5) - 2) * 0.052;
      const baseRotX = (((idx + 2) % 4) - 1.5) * 0.038;

      const tileLocalX = (item.x + item.width / 2) * WORLD_SCALE * TILE_SPREAD;
      const tileLocalY = -(item.y + item.height / 2) * WORLD_SCALE * TILE_SPREAD;

      return {
        item,
        w,
        h,
        photoGeom,
        backGeom,
        accentFrameGeom,
        edgeGeom,
        photoMat,
        baseZ,
        baseRotX,
        baseRotY,
        tileLocalX,
        tileLocalY,
      };
    });

    // Instantiate seamless 3x3 periodic grid so every viewport aspect wraps invisibly
    const cards: CardInstance[] = [];
    const hitMeshes: THREE.Mesh[] = [];
    const meshToCard = new Map<THREE.Object3D, CardInstance>();

    for (const [tx, ty] of TILE_OFFSETS) {
      for (const asset of itemAssets) {
        const group = new THREE.Group();

        const baseX = asset.tileLocalX + tx * TILE_W;
        const baseY = asset.tileLocalY + ty * TILE_H;
        group.position.set(baseX, baseY, asset.baseZ);
        group.rotation.set(asset.baseRotX, asset.baseRotY, 0);

        // Soft contact shadow plane slightly behind card
        const shadowMesh = new THREE.Mesh(shadowPlaneGeom, sharedShadowMat);
        shadowMesh.scale.set(asset.w * 1.26, asset.h * 1.26, 1);
        shadowMesh.position.set(0.08, -0.1, -0.18);
        group.add(shadowMesh);

        // Physical exhibition backing board (0.11 thick for clear 3D perspective edges)
        const backMesh = new THREE.Mesh(asset.backGeom, sharedBackMat);
        backMesh.position.z = 0;
        group.add(backMesh);

        // Hover crimson rim halo behind card face
        const accentMat = new THREE.MeshBasicMaterial({
          color: 0xff2222,
          transparent: true,
          opacity: 0,
        });
        materialsToDispose.push(accentMat);
        const accentFrameMesh = new THREE.Mesh(asset.accentFrameGeom, accentMat);
        accentFrameMesh.position.z = 0.0565;
        group.add(accentFrameMesh);

        // Printed photograph surface mounted on front face
        const photoMesh = new THREE.Mesh(asset.photoGeom, asset.photoMat);
        photoMesh.position.z = 0.060;
        group.add(photoMesh);

        // Architectural hairline border frame (illuminates crimson on hover)
        const edgeMat = new THREE.LineBasicMaterial({
          color: 0xffffff,
          transparent: true,
          opacity: 0.16,
        });
        materialsToDispose.push(edgeMat);
        const edgeLines = new THREE.LineSegments(asset.edgeGeom, edgeMat);
        group.add(edgeLines);

        boardGroup.add(group);

        const card: CardInstance = {
          key: `${tx}-${ty}-${asset.item.id}`,
          item: asset.item,
          group,
          hitMesh: photoMesh,
          edgeMat,
          accentMat,
          photoMat: asset.photoMat,
          baseX,
          baseY,
          baseZ: asset.baseZ,
          baseRotX: asset.baseRotX,
          baseRotY: asset.baseRotY,
          hoverAmount: 0,
        };
        cards.push(card);
        hitMeshes.push(photoMesh);
        meshToCard.set(photoMesh, card);
      }
    }

    // Physics & interaction refs (zero allocations inside RAF loop)
    const pan = { x: -TILE_W * 0.5, y: TILE_H * 0.5 };
    const vel = { x: 0, y: 0 };
    let frictionMode: 'hover' | 'drag' = 'hover';
    const pointerNdc = new THREE.Vector2(0, 0);
    const smoothedPointerNdc = new THREE.Vector2(0, 0);
    let pointerInside = false;
    let hoveredCard: CardInstance | null = null;

    const hoverPointer = {
      lastX: 0,
      lastY: 0,
      hasLast: false,
      lastMoveTime: 0,
    };

    const drag = {
      active: false,
      captured: false,
      pointerId: -1,
      lastX: 0,
      lastY: 0,
      totalDist: 0,
      lastTime: 0,
      velX: 0,
      velY: 0,
    };

    const raycaster = new THREE.Raycaster();
    const whiteColor = new THREE.Color(0xffffff);
    const accentColor = new THREE.Color(0xff2222);

    const updateBoardPosition = () => {
      const wx = wrapMod(pan.x, TILE_W) - TILE_W;
      const wy = wrapMod(pan.y, TILE_H);
      boardGroup.position.x = wx;
      boardGroup.position.y = wy;
    };
    updateBoardPosition();

    const updateHoveredFromPointer = () => {
      if (modalOpenRef.current || drag.active || !pointerInside) {
        if (hoveredCard) {
          hoveredCard = null;
          callbacksRef.current.onHoverItem(null);
          renderer.domElement.style.cursor = drag.active ? 'grabbing' : 'grab';
        }
        return;
      }

      raycaster.setFromCamera(pointerNdc, camera);
      const hits = raycaster.intersectObjects(hitMeshes, false);
      const hitCard = hits.length > 0 ? meshToCard.get(hits[0].object) ?? null : null;

      if (hitCard !== hoveredCard) {
        hoveredCard = hitCard;
        callbacksRef.current.onHoverItem(hitCard ? hitCard.item : null);
        renderer.domElement.style.cursor = hitCard ? 'pointer' : 'grab';
      }
    };

    const handlePointerDown = (e: PointerEvent) => {
      if (modalOpenRef.current) return;
      if ((e.target as HTMLElement).closest('[data-playground-ui="true"]')) return;

      gsap.killTweensOf(vel);
      vel.x = 0;
      vel.y = 0;
      frictionMode = 'drag';

      const rect = renderer.domElement.getBoundingClientRect();
      pointerNdc.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      pointerNdc.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
      pointerInside = true;

      drag.active = true;
      drag.captured = false;
      drag.pointerId = e.pointerId;
      drag.lastX = e.clientX;
      drag.lastY = e.clientY;
      drag.totalDist = 0;
      drag.lastTime = performance.now();
      drag.velX = 0;
      drag.velY = 0;
      hoverPointer.hasLast = false;
    };

    const handlePointerMove = (e: PointerEvent) => {
      if (modalOpenRef.current) return;

      const rect = renderer.domElement.getBoundingClientRect();
      pointerNdc.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      pointerNdc.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
      pointerInside = true;

      if (drag.active && e.pointerId === drag.pointerId) {
        const dx = e.clientX - drag.lastX;
        const dy = e.clientY - drag.lastY;
        const now = performance.now();
        const dt = Math.max(6, now - drag.lastTime);

        drag.totalDist += Math.hypot(dx, dy);
        drag.lastX = e.clientX;
        drag.lastY = e.clientY;
        drag.lastTime = now;

        if (drag.totalDist > 5) {
          if (!drag.captured) {
            try {
              renderer.domElement.setPointerCapture(e.pointerId);
              drag.captured = true;
            } catch {
              // Ignore if capture unavailable
            }
            callbacksRef.current.onDraggingChange(true);
            renderer.domElement.style.cursor = 'grabbing';
          }
          if (hoveredCard) {
            hoveredCard = null;
            callbacksRef.current.onHoverItem(null);
          }
        }

        // Three.js +X is right, +Y is UP (inverse of screen clientY)
        pan.x += dx * DRAG_WORLD_MULT;
        pan.y += -dy * DRAG_WORLD_MULT;
        updateBoardPosition();

        const instantVx = clamp((dx / dt) * 16 * DRAG_MOMENTUM_MULT, -MAX_WORLD_VEL, MAX_WORLD_VEL);
        const instantVy = clamp((-dy / dt) * 16 * DRAG_MOMENTUM_MULT, -MAX_WORLD_VEL, MAX_WORLD_VEL);

        drag.velX =
          Math.sign(instantVx) !== 0 && Math.sign(drag.velX) !== Math.sign(instantVx)
            ? instantVx
            : drag.velX * 0.45 + instantVx * 0.55;
        drag.velY =
          Math.sign(instantVy) !== 0 && Math.sign(drag.velY) !== Math.sign(instantVy)
            ? instantVy
            : drag.velY * 0.45 + instantVy * 0.55;
        return;
      }

      if (e.pointerType !== 'mouse') return;

      const now = performance.now();
      hoverPointer.lastMoveTime = now;

      if (!hoverPointer.hasLast) {
        hoverPointer.lastX = e.clientX;
        hoverPointer.lastY = e.clientY;
        hoverPointer.hasLast = true;
        updateHoveredFromPointer();
        return;
      }

      const dx = e.clientX - hoverPointer.lastX;
      const dy = e.clientY - hoverPointer.lastY;
      hoverPointer.lastX = e.clientX;
      hoverPointer.lastY = e.clientY;

      if (Math.hypot(dx, dy) > 220) return;

      gsap.killTweensOf(vel);
      frictionMode = 'hover';

      const speedFactor = prefersReduced ? 0.35 : 1;
      // Right (+dx) -> +X, Left (-dx) -> -X, Up (-dy) -> +Y, Down (+dy) -> -Y
      pan.x += dx * HOVER_WORLD_SHIFT * speedFactor;
      pan.y += -dy * HOVER_WORLD_SHIFT * speedFactor;

      const targetVx = clamp(dx * HOVER_VELOCITY_MULT * speedFactor, -MAX_WORLD_VEL, MAX_WORLD_VEL);
      const targetVy = clamp(-dy * HOVER_VELOCITY_MULT * speedFactor, -MAX_WORLD_VEL, MAX_WORLD_VEL);

      vel.x = vel.x * 0.32 + targetVx * 0.68;
      vel.y = vel.y * 0.32 + targetVy * 0.68;
      updateBoardPosition();
      updateHoveredFromPointer();
    };

    const endDrag = (e: PointerEvent) => {
      if (!drag.active || e.pointerId !== drag.pointerId) return;

      if (drag.captured) {
        try {
          renderer.domElement.releasePointerCapture(e.pointerId);
        } catch {
          // Ignore
        }
      }

      const isClick = drag.totalDist <= 6;
      const timeSinceDragMove = performance.now() - drag.lastTime;
      const shouldGlide = drag.totalDist > 5 && timeSinceDragMove < 95 && !prefersReduced;

      if (shouldGlide) {
        frictionMode = 'drag';
        vel.x = clamp(drag.velX, -MAX_WORLD_VEL, MAX_WORLD_VEL);
        vel.y = clamp(drag.velY, -MAX_WORLD_VEL, MAX_WORLD_VEL);
      } else {
        vel.x = 0;
        vel.y = 0;
      }

      drag.active = false;
      drag.captured = false;
      callbacksRef.current.onDraggingChange(false);
      renderer.domElement.style.cursor = 'grab';

      hoverPointer.lastX = e.clientX;
      hoverPointer.lastY = e.clientY;
      hoverPointer.hasLast = e.pointerType === 'mouse';

      // Click without dragging -> raycast to open enlarged modal
      if (isClick && !modalOpenRef.current) {
        const rect = renderer.domElement.getBoundingClientRect();
        pointerNdc.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
        pointerNdc.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
        raycaster.setFromCamera(pointerNdc, camera);
        const hits = raycaster.intersectObjects(hitMeshes, false);
        if (hits.length > 0) {
          const clickedCard = meshToCard.get(hits[0].object);
          if (clickedCard) {
            callbacksRef.current.onSelectItem(clickedCard.item);
          }
        }
      }
    };

    const handlePointerLeave = (e: PointerEvent) => {
      if (drag.active) return;
      if (e.pointerType === 'mouse') {
        pointerInside = false;
        hoverPointer.hasLast = false;
        if (hoveredCard) {
          hoveredCard = null;
          callbacksRef.current.onHoverItem(null);
        }
        gsap.to(vel, {
          x: 0,
          y: 0,
          duration: 0.45,
          ease: 'power3.out',
          overwrite: true,
        });
      }
    };

    const handleWheel = (e: WheelEvent) => {
      if (modalOpenRef.current) return;
      e.preventDefault();
      gsap.killTweensOf(vel);
      frictionMode = 'hover';
      hoverPointer.lastMoveTime = performance.now();
      vel.x = clamp(-e.deltaX * 0.006, -MAX_WORLD_VEL, MAX_WORLD_VEL);
      vel.y = clamp(e.deltaY * 0.006, -MAX_WORLD_VEL, MAX_WORLD_VEL);
    };

    const handleKeyDown = (e: KeyboardEvent) => {
      if (modalOpenRef.current) return;
      frictionMode = 'hover';
      hoverPointer.lastMoveTime = performance.now();
      const step = 0.28;
      if (e.key === 'ArrowLeft') vel.x = -step;
      if (e.key === 'ArrowRight') vel.x = step;
      if (e.key === 'ArrowUp') vel.y = step;
      if (e.key === 'ArrowDown') vel.y = -step;
    };

    const handleResize = () => {
      if (disposed) return;
      const w = container.clientWidth || window.innerWidth;
      const h = container.clientHeight || window.innerHeight;
      const nextAspect = w / Math.max(1, h);
      camera.aspect = nextAspect;
      camera.position.z = getCameraZ(nextAspect);
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
      renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio, 2));
    };

    const domEl = renderer.domElement;
    domEl.style.cursor = 'grab';
    domEl.addEventListener('pointerdown', handlePointerDown);
    window.addEventListener('pointermove', handlePointerMove);
    window.addEventListener('pointerup', endDrag);
    window.addEventListener('pointercancel', endDrag);
    domEl.addEventListener('pointerleave', handlePointerLeave);
    domEl.addEventListener('wheel', handleWheel, { passive: false });
    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('resize', handleResize);

    if (!isSoftwareGl) {
      renderer.compile(scene, camera);
    }

    function scheduleNextFrame(fn: () => void) {
      if (disposed) return;
      if (!isSoftwareGl) {
        rafId = requestAnimationFrame(fn);
        return;
      }
      const gl = renderer.getContext() as WebGL2RenderingContext;
      const sync =
        typeof gl.fenceSync === 'function'
          ? gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0)
          : null;
      if (sync) {
        gl.flush();
        const poll = () => {
          if (disposed) {
            gl.deleteSync(sync);
            return;
          }
          const status = gl.clientWaitSync(sync, 0, 0);
          if (status === gl.TIMEOUT_EXPIRED) {
            timerId = window.setTimeout(poll, 5);
          } else {
            gl.deleteSync(sync);
            rafId = requestAnimationFrame(fn);
          }
        };
        timerId = window.setTimeout(poll, 5);
      } else {
        timerId = window.setTimeout(() => {
          if (!disposed) rafId = requestAnimationFrame(fn);
        }, 80);
      }
    }

    let lastTime = performance.now();

    const tick = () => {
      if (disposed) return;

      const now = performance.now();
      const dtScale = clamp((now - lastTime) / 16.667, 0.4, 2.2);
      lastTime = now;

      if (!drag.active && (Math.abs(vel.x) > 0.0012 || Math.abs(vel.y) > 0.0012)) {
        pan.x += vel.x * dtScale;
        pan.y += vel.y * dtScale;

        const isDragGlide = frictionMode === 'drag';
        const timeSinceMove = now - hoverPointer.lastMoveTime;

        if (isDragGlide || timeSinceMove > 28) {
          const baseFriction = prefersReduced ? 0 : isDragGlide ? DRAG_FRICTION : HOVER_FRICTION;
          const stepFriction = Math.pow(baseFriction, dtScale);
          vel.x *= stepFriction;
          vel.y *= stepFriction;
        }
        updateBoardPosition();
        if (pointerInside) {
          updateHoveredFromPointer();
        }
      } else if (!drag.active && (vel.x !== 0 || vel.y !== 0)) {
        vel.x = 0;
        vel.y = 0;
      }

      // 3D perspective camera parallax & momentum banking
      const targetParallaxX = pointerInside && !prefersReduced ? pointerNdc.x : 0;
      const targetParallaxY = pointerInside && !prefersReduced ? pointerNdc.y : 0;
      smoothedPointerNdc.x += (targetParallaxX - smoothedPointerNdc.x) * 0.09;
      smoothedPointerNdc.y += (targetParallaxY - smoothedPointerNdc.y) * 0.09;

      camera.position.x = smoothedPointerNdc.x * 1.1;
      camera.position.y = smoothedPointerNdc.y * 0.72;
      camera.lookAt(0, 0, 0);

      const targetBankY = prefersReduced ? 0 : clamp(vel.x * 0.095, -0.085, 0.085);
      const targetBankX = prefersReduced ? 0 : clamp(-vel.y * 0.095, -0.072, 0.072);
      galleryTiltGroup.rotation.y += (targetBankY - galleryTiltGroup.rotation.y) * 0.11;
      galleryTiltGroup.rotation.x += (targetBankX - galleryTiltGroup.rotation.x) * 0.11;

      dustPoints.position.x = wrapMod(pan.x * 0.35, 16) - 8;
      dustPoints.position.y = wrapMod(pan.y * 0.35, 12) - 6;

      for (let i = 0; i < cards.length; i++) {
        const card = cards[i];
        const isHovered = hoveredCard === card && !modalOpenRef.current;
        const targetHover = isHovered ? 1 : 0;
        if (Math.abs(card.hoverAmount - targetHover) > 0.002) {
          card.hoverAmount += (targetHover - card.hoverAmount) * 0.18;
          const hAmt = card.hoverAmount;
          card.group.position.z = card.baseZ + hAmt * 0.52;
          const s = 1 + hAmt * 0.05;
          card.group.scale.set(s, s, 1);
          card.group.rotation.x = card.baseRotX * (1 - hAmt);
          card.group.rotation.y = card.baseRotY * (1 - hAmt);
          card.edgeMat.color.copy(whiteColor).lerp(accentColor, hAmt);
          card.edgeMat.opacity = 0.16 + hAmt * 0.84;
          card.accentMat.opacity = hAmt * 0.92;
        }
      }

      renderer.render(scene, camera);
      scheduleNextFrame(tick);
    };

    renderer.render(scene, camera);
    scheduleNextFrame(tick);

    return () => {
      disposed = true;
      cancelAnimationFrame(rafId);
      clearTimeout(timerId);
      gsap.killTweensOf(vel);

      domEl.removeEventListener('pointerdown', handlePointerDown);
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('pointerup', endDrag);
      window.removeEventListener('pointercancel', endDrag);
      domEl.removeEventListener('pointerleave', handlePointerLeave);
      domEl.removeEventListener('wheel', handleWheel);
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('resize', handleResize);

      for (const geom of geometriesToDispose) geom.dispose();
      for (const mat of materialsToDispose) mat.dispose();
      for (const tex of texturesToDispose) tex.dispose();

      scene.environment = null;
      renderer.dispose();
      if (domEl.parentNode === container) {
        container.removeChild(domEl);
      }
    };
  }, []);

  return <div ref={containerRef} className="w-full h-full" />;
}
