import { useCallback, useEffect, useRef } from 'react';
import gsap from 'gsap';

export interface TrailCardSpec {
  id: string;
  src: string;
  alt: string;
  w: number;
  h: number;
  rot: number;
}

const TRAIL_CARDS: TrailCardSpec[] = [
  {
    id: 'trail-01',
    src: '/src/assets/images/print_flex_machine_1796664312143.jpg',
    alt: 'Large-format flex printing press in operation',
    w: 268,
    h: 184,
    rot: -5,
  },
  {
    id: 'trail-02',
    src: '/src/assets/images/playground_poster_type_1796665254309.jpg',
    alt: 'Bold Swiss typographic print poster study',
    w: 196,
    h: 274,
    rot: 6,
  },
  {
    id: 'trail-03',
    src: '/src/assets/images/print_retail_signage_1796664313261.jpg',
    alt: 'Illuminated retail storefront fascia signage',
    w: 224,
    h: 268,
    rot: -4,
  },
  {
    id: 'trail-04',
    src: '/src/assets/images/playground_hoarding_outdoor_1796665254132.jpg',
    alt: 'Outdoor backlit billboard advertising display',
    w: 282,
    h: 178,
    rot: 4,
  },
  {
    id: 'trail-05',
    src: '/src/assets/images/print_vinyl_stickers_1796664313600.jpg',
    alt: 'Precision die-cut vinyl decals and foil stickers',
    w: 204,
    h: 254,
    rot: -7,
  },
  {
    id: 'trail-06',
    src: '/src/assets/images/print_event_backdrop_1796664313566.jpg',
    alt: 'Large-format exhibition stage backdrop print',
    w: 266,
    h: 180,
    rot: 5,
  },
  {
    id: 'trail-07',
    src: '/src/assets/images/playground_packaging_print_1796665254137.jpg',
    alt: 'Custom printed brand packaging and sticker sheets',
    w: 202,
    h: 266,
    rot: -3,
  },
  {
    id: 'trail-08',
    src: '/src/assets/images/print_led_board_1796664314075.jpg',
    alt: '3D halo-lit acrylic channel letter sign board',
    w: 198,
    h: 260,
    rot: 7,
  },
  {
    id: 'trail-09',
    src: '/src/assets/images/playground_flex_concept_1796665254098.jpg',
    alt: 'Architectural flex banner concept installation',
    w: 256,
    h: 186,
    rot: -6,
  },
  {
    id: 'trail-10',
    src: '/src/assets/images/playground_texture_swatch_1796665254639.jpg',
    alt: 'Specialty printing substrates and material swatches',
    w: 202,
    h: 202,
    rot: 4,
  },
  {
    id: 'trail-11',
    src: '/src/assets/images/print_color_craft_1796664314822.jpg',
    alt: 'CMYK printing inks and colour swatch deck',
    w: 248,
    h: 186,
    rot: -5,
  },
  {
    id: 'trail-12',
    src: '/src/assets/images/playground_sunboard_branding_1796665254397.jpg',
    alt: 'Matte sunboard identity panels and print collateral',
    w: 258,
    h: 182,
    rot: 5,
  },
];

interface CursorImageTrailProps {
  containerRef: { current: HTMLElement | null };
  ready: boolean;
}

export default function CursorImageTrail({ containerRef, ready }: CursorImageTrailProps) {
  const layerRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);
  const nextCardIdxRef = useRef(0);
  const zCounterRef = useRef(1);
  const lastSpawnRef = useRef({ x: -9999, y: -9999 });
  const lastPointerRef = useRef({ x: 0, y: 0, hasMoved: false });
  const lastTouchTimeRef = useRef(0);

  const spawnAtPoint = useCallback(
    (relX: number, relY: number, vx: number, vy: number, isMobileScale: boolean) => {
      const idx = nextCardIdxRef.current;
      nextCardIdxRef.current = (idx + 1) % TRAIL_CARDS.length;

      const cardEl = cardRefs.current[idx];
      if (!cardEl) return;

      const spec = TRAIL_CARDS[idx];
      const sizeScale = isMobileScale ? 0.64 : 1;
      const cardW = Math.round(spec.w * sizeScale);
      const cardH = Math.round(spec.h * sizeScale);

      const jitterX = (Math.random() - 0.5) * 44;
      const jitterY = (Math.random() - 0.5) * 44;

      const clamp = (v: number, min: number, max: number) =>
        Math.min(max, Math.max(min, v));

      const driftX = clamp(vx * 0.48, -56, 56);
      const driftY = clamp(vy * 0.48, -56, 56);

      const startX = relX - cardW / 2 + jitterX * 0.45;
      const startY = relY - cardH / 2 + jitterY * 0.45;
      const targetX = relX - cardW / 2 + jitterX + driftX;
      const targetY = relY - cardH / 2 + jitterY + driftY;

      const finalRot = spec.rot + (Math.random() - 0.5) * 4;
      const startRot = finalRot + (vx >= 0 ? -5 : 5);

      zCounterRef.current += 1;

      gsap.killTweensOf(cardEl);
      gsap.set(cardEl, {
        width: cardW,
        height: cardH,
        x: startX,
        y: startY,
        scale: 0.72,
        opacity: 0,
        rotation: startRot,
        zIndex: zCounterRef.current,
      });

      gsap.to(cardEl, {
        x: targetX,
        y: targetY,
        scale: 1,
        opacity: 0.96,
        rotation: finalRot,
        duration: 0.5,
        ease: 'power3.out',
      });

      gsap.to(cardEl, {
        x: targetX + driftX * 0.42,
        y: targetY + driftY * 0.42,
        scale: 0.88,
        opacity: 0,
        duration: 0.68,
        delay: isMobileScale ? 0.95 : 0.72,
        ease: 'power2.in',
        overwrite: 'auto',
      });
    },
    []
  );

  const clearTrail = useCallback(() => {
    const activeEls = cardRefs.current.filter((el): el is HTMLDivElement => el !== null);
    if (activeEls.length === 0) return;

    gsap.to(activeEls, {
      opacity: 0,
      scale: 0.84,
      duration: 0.4,
      ease: 'power2.out',
      overwrite: true,
    });
    if (layerRef.current) {
      gsap.to(layerRef.current, { x: 0, y: 0, duration: 0.5, ease: 'power2.out' });
    }
    lastPointerRef.current.hasMoved = false;
    lastSpawnRef.current = { x: -9999, y: -9999 };
  }, []);

  useEffect(() => {
    const host = containerRef.current;
    const layer = layerRef.current;
    if (!host || !layer || !ready) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const isCoarsePointer = window.matchMedia('(hover: none), (pointer: coarse)').matches;
    const moveLayerX = gsap.quickTo(layer, 'x', { duration: 0.6, ease: 'power3.out' });
    const moveLayerY = gsap.quickTo(layer, 'y', { duration: 0.6, ease: 'power3.out' });

    const handleMouseMove = (e: MouseEvent) => {
      const rect = host.getBoundingClientRect();
      const relX = e.clientX - rect.left;
      const relY = e.clientY - rect.top;

      if (relX < 0 || relY < 0 || relX > rect.width || relY > rect.height) {
        return;
      }

      const normX = (relX / Math.max(1, rect.width) - 0.5) * 24;
      const normY = (relY / Math.max(1, rect.height) - 0.5) * 18;
      moveLayerX(normX);
      moveLayerY(normY);

      const vx = lastPointerRef.current.hasMoved ? relX - lastPointerRef.current.x : 0;
      const vy = lastPointerRef.current.hasMoved ? relY - lastPointerRef.current.y : 0;
      lastPointerRef.current = { x: relX, y: relY, hasMoved: true };

      const dist = Math.hypot(relX - lastSpawnRef.current.x, relY - lastSpawnRef.current.y);
      if (dist >= 72) {
        lastSpawnRef.current = { x: relX, y: relY };
        spawnAtPoint(relX, relY, vx, vy, window.innerWidth < 768);
      }
    };

    const handleMouseLeave = () => {
      clearTrail();
    };

    const handleTouchStart = (e: TouchEvent) => {
      if (!e.touches.length) return;
      lastTouchTimeRef.current = Date.now();
      const rect = host.getBoundingClientRect();
      const touch = e.touches[0];
      const relX = touch.clientX - rect.left;
      const relY = touch.clientY - rect.top;
      lastPointerRef.current = { x: relX, y: relY, hasMoved: true };
      lastSpawnRef.current = { x: relX, y: relY };
      spawnAtPoint(relX, relY, 0, -10, window.innerWidth < 768);
    };

    const handleTouchMove = (e: TouchEvent) => {
      if (!e.touches.length) return;
      lastTouchTimeRef.current = Date.now();
      const rect = host.getBoundingClientRect();
      const touch = e.touches[0];
      const relX = touch.clientX - rect.left;
      const relY = touch.clientY - rect.top;

      const vx = lastPointerRef.current.hasMoved ? relX - lastPointerRef.current.x : 0;
      const vy = lastPointerRef.current.hasMoved ? relY - lastPointerRef.current.y : 0;
      lastPointerRef.current = { x: relX, y: relY, hasMoved: true };

      const dist = Math.hypot(relX - lastSpawnRef.current.x, relY - lastSpawnRef.current.y);
      if (dist >= 58) {
        lastSpawnRef.current = { x: relX, y: relY };
        spawnAtPoint(relX, relY, vx, vy, window.innerWidth < 768);
      }
    };

    host.addEventListener('mousemove', handleMouseMove, { passive: true });
    host.addEventListener('mouseleave', handleMouseLeave);
    host.addEventListener('touchstart', handleTouchStart, { passive: true });
    host.addEventListener('touchmove', handleTouchMove, { passive: true });

    // Subtle automatic floating ambient collage on mobile / touch screens when idle
    let ambientInitTimer: number | undefined;
    let ambientTimer: number | undefined;
    const spawnAmbientCard = () => {
      if (Date.now() - lastTouchTimeRef.current < 2600) return;
      const rect = host.getBoundingClientRect();
      if (rect.top < -rect.height * 0.5 || rect.bottom < 120) return;
      const x = rect.width * (0.26 + Math.random() * 0.48);
      const y = rect.height * (0.38 + Math.random() * 0.18);
      spawnAtPoint(x, y, (Math.random() - 0.5) * 16, -12, true);
    };

    if (isCoarsePointer) {
      ambientInitTimer = window.setTimeout(spawnAmbientCard, 260);
      ambientTimer = window.setInterval(spawnAmbientCard, 1350);
    }

    return () => {
      host.removeEventListener('mousemove', handleMouseMove);
      host.removeEventListener('mouseleave', handleMouseLeave);
      host.removeEventListener('touchstart', handleTouchStart);
      host.removeEventListener('touchmove', handleTouchMove);
      if (ambientInitTimer !== undefined) {
        window.clearTimeout(ambientInitTimer);
      }
      if (ambientTimer !== undefined) {
        window.clearInterval(ambientTimer);
      }
      gsap.killTweensOf(layer);
      cardRefs.current.forEach((el) => {
        if (el) gsap.killTweensOf(el);
      });
    };
  }, [containerRef, ready, spawnAtPoint, clearTrail]);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none select-none absolute inset-0 z-20 overflow-hidden"
    >
      <div ref={layerRef} className="relative w-full h-full will-change-transform">
        {TRAIL_CARDS.map((card, idx) => (
          <div
            key={card.id}
            ref={(el) => {
              cardRefs.current[idx] = el;
            }}
            style={{ width: card.w, height: card.h, opacity: 0 }}
            className="absolute top-0 left-0 overflow-hidden bg-[#141414] border border-white/15 shadow-[0_24px_54px_rgba(0,0,0,0.78)] will-change-transform"
          >
            <img
              src={card.src}
              alt={card.alt}
              referrerPolicy="no-referrer"
              draggable={false}
              className="w-full h-full object-cover"
            />
          </div>
        ))}
      </div>
    </div>
  );
}
