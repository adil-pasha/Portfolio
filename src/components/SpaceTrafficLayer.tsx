import { useEffect, useRef, useState } from 'react';
import { SpaceshipSvg, type ShipKind } from './SpaceshipSvgs';

interface SpaceTrafficLayerProps {
  theme: 'light' | 'dark';
}

type LaneId = 'hero-sky' | 'side-margin';

interface ActiveShip {
  slotId: LaneId;
  kind: ShipKind;
  /** 0..1 normalized progress along the lane */
  progress: number;
  /** crossing duration in seconds (20..35s) */
  durationSec: number;
  /** +1 forward, -1 reverse */
  direction: 1 | -1;
  /** which margin on wide desktop: 'left' or 'right' */
  marginSide: 'left' | 'right';
  /** vertical band within hero sky (px) */
  heroTopPx: number;
  /** depth scale & opacity */
  depth: 'far' | 'mid';
  /** local click-to-hyperspace jump state */
  jumping: boolean;
  jumpProgress: number; // 0..1 over ~480ms
  respawnWait: number; // seconds remaining before next ship enters
}

const SHIP_ORDER: ShipKind[] = ['xwing', 'falcon', 'tie', 'enterprise'];

const SHIP_LABELS: Record<ShipKind, string> = {
  xwing: 'X-Wing starfighter',
  falcon: 'Millennium Falcon',
  tie: 'TIE Interceptor',
  enterprise: 'Enterprise starship',
};

const SHIP_BASE_WIDTH: Record<ShipKind, number> = {
  xwing: 88,
  falcon: 86,
  tie: 74,
  enterprise: 102,
};

const JUMP_DURATION_SEC = 0.46;

function createInitialShips(isMobile: boolean): ActiveShip[] {
  const heroShip: ActiveShip = {
    slotId: 'hero-sky',
    kind: 'xwing',
    progress: 0.28,
    durationSec: 25,
    direction: 1,
    marginSide: 'right',
    heroTopPx: isMobile ? 74 : 114,
    depth: 'mid',
    jumping: false,
    jumpProgress: 0,
    respawnWait: 0,
  };

  if (isMobile) {
    return [heroShip];
  }

  const marginShip: ActiveShip = {
    slotId: 'side-margin',
    kind: 'falcon',
    progress: 0.42,
    durationSec: 32,
    direction: -1,
    marginSide: 'right',
    heroTopPx: 186,
    depth: 'far',
    jumping: false,
    jumpProgress: 0,
    respawnWait: 0,
  };

  return [heroShip, marginShip];
}

export function SpaceTrafficLayer({ theme }: SpaceTrafficLayerProps) {
  const [viewport, setViewport] = useState<{ w: number; h: number }>(() => ({
    w: typeof window !== 'undefined' ? window.innerWidth : 1440,
    h: typeof window !== 'undefined' ? window.innerHeight : 900,
  }));
  const [prefersReduced, setPrefersReduced] = useState<boolean>(() =>
    typeof window !== 'undefined'
      ? window.matchMedia('(prefers-reduced-motion: reduce)').matches
      : false,
  );

  const isMobile = viewport.w < 768;
  const hasOuterMargins = viewport.w >= 1260;

  const shipsRef = useRef<ActiveShip[]>(createInitialShips(isMobile));
  const nextKindIndexRef = useRef<number>(2); // start cycling at 'ring' next
  const [, setRenderTick] = useState(0);

  // Sync ship count when crossing mobile breakpoint
  useEffect(() => {
    const current = shipsRef.current;
    if (isMobile && current.length > 1) {
      shipsRef.current = [current[0]];
      setRenderTick((t) => t + 1);
    } else if (!isMobile && current.length < 2) {
      shipsRef.current = createInitialShips(false);
      setRenderTick((t) => t + 1);
    }
  }, [isMobile]);

  useEffect(() => {
    const reducedQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    const onReducedChange = (e: MediaQueryListEvent) => setPrefersReduced(e.matches);
    const onResize = () => setViewport({ w: window.innerWidth, h: window.innerHeight });

    reducedQuery.addEventListener('change', onReducedChange);
    window.addEventListener('resize', onResize, { passive: true });

    return () => {
      reducedQuery.removeEventListener('change', onReducedChange);
      window.removeEventListener('resize', onResize);
    };
  }, []);

  useEffect(() => {
    if (prefersReduced) return;

    let rafId = 0;
    let lastTime = performance.now();

    const recycleShip = (ship: ActiveShip) => {
      const nextKind = SHIP_ORDER[nextKindIndexRef.current % SHIP_ORDER.length];
      nextKindIndexRef.current += 1;

      ship.kind = nextKind;
      ship.jumping = false;
      ship.jumpProgress = 0;
      ship.respawnWait = 0;
      ship.direction = ship.direction === 1 ? -1 : 1;
      ship.progress = ship.direction === 1 ? 0 : 1;
      ship.durationSec =
        ship.slotId === 'hero-sky'
          ? 21 + Math.random() * 8 // 21..29s
          : 26 + Math.random() * 9; // 26..35s
      if (ship.slotId === 'side-margin') {
        ship.marginSide = ship.marginSide === 'right' ? 'left' : 'right';
      }
      ship.depth = ship.slotId === 'hero-sky' ? 'mid' : 'far';
    };

    const tick = (now: number) => {
      if (document.hidden) {
        rafId = 0;
        return;
      }

      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;

      for (const ship of shipsRef.current) {
        if (ship.respawnWait > 0) {
          ship.respawnWait -= dt;
          if (ship.respawnWait <= 0) {
            recycleShip(ship);
          }
          continue;
        }

        if (ship.jumping) {
          ship.jumpProgress += dt / JUMP_DURATION_SEC;
          if (ship.jumpProgress >= 1) {
            ship.jumping = false;
            ship.jumpProgress = 0;
            ship.respawnWait = 1.4;
          }
          continue;
        }

        const step = (dt / ship.durationSec) * ship.direction;
        ship.progress += step;

        if (ship.direction === 1 && ship.progress > 1.04) {
          ship.respawnWait = 1.2;
        } else if (ship.direction === -1 && ship.progress < -0.04) {
          ship.respawnWait = 1.2;
        }
      }

      setRenderTick((t) => (t + 1) % 100000);
      rafId = requestAnimationFrame(tick);
    };

    const start = () => {
      if (!rafId && !document.hidden) {
        lastTime = performance.now();
        rafId = requestAnimationFrame(tick);
      }
    };

    const stop = () => {
      if (rafId) {
        cancelAnimationFrame(rafId);
        rafId = 0;
      }
    };

    const onVisibility = () => {
      if (document.hidden) {
        stop();
      } else {
        start();
      }
    };

    start();
    document.addEventListener('visibilitychange', onVisibility);

    return () => {
      stop();
      document.removeEventListener('visibilitychange', onVisibility);
    };
  }, [prefersReduced]);

  const handleJumpShip = (slotId: LaneId) => {
    if (prefersReduced) return;
    const ship = shipsRef.current.find((s) => s.slotId === slotId);
    if (!ship || ship.jumping || ship.respawnWait > 0) return;
    ship.jumping = true;
    ship.jumpProgress = 0;
    setRenderTick((t) => t + 1);
  };

  // Compute safe geometry for each ship so ships ONLY inhabit the hero open sky
  // or outer left/right side margins — never crossing over body text or cards.
  const marginWidth = Math.max(0, (viewport.w - 1100) / 2);

  return (
    <>
      {shipsRef.current.map((ship) => {
        if (ship.respawnWait > 0) return null;

        const isHeroSlot = ship.slotId === 'hero-sky';
        const useSideMarginLane = !isHeroSlot && hasOuterMargins;

        const depthScale = isMobile
          ? 0.64
          : ship.depth === 'far'
            ? 0.78
            : 0.96;

        const widthPx = Math.round(SHIP_BASE_WIDTH[ship.kind] * depthScale);

        // Ease-in warp burst displacement + horizontal stretch on click
        const jumpEased = ship.jumping
          ? ship.jumpProgress * ship.jumpProgress * ship.jumpProgress
          : 0;
        const jumpBurstPx = jumpEased * 420;
        const jumpStretchX = ship.jumping ? 1 + jumpEased * 2.4 : 1;
        const jumpFade = ship.jumping ? Math.max(0, 1 - ship.jumpProgress * 1.15) : 1;
        const baseOpacity =
          (ship.depth === 'far' ? 0.74 : 0.92) * jumpFade;

        if (useSideMarginLane) {
          // Fixed side-margin vertical patrol lane completely outside the 1100px content area
          const p = prefersReduced ? 0.36 : ship.progress;
          const minY = 92;
          const maxY = Math.max(220, viewport.h - 110);
          const yPos = minY + p * (maxY - minY) + (ship.direction === 1 ? jumpBurstPx : -jumpBurstPx);

          const marginCenter = Math.max(36, Math.min(marginWidth * 0.5, 96));
          const xStyle =
            ship.marginSide === 'right'
              ? { right: `${Math.round(marginCenter - widthPx * 0.5)}px` }
              : { left: `${Math.round(marginCenter - widthPx * 0.5)}px` };

          // Rotate SVG so nose points cleanly along vertical flight direction (+90deg down, -90deg up)
          const headingDeg = ship.direction === 1 ? 90 : -90;

          return (
            <div
              key={ship.slotId}
              className="fixed top-0 z-[5] pointer-events-none"
              style={{
                ...xStyle,
                transform: `translate3d(0, ${Math.round(yPos)}px, 0)`,
                opacity: baseOpacity,
              }}
            >
              <button
                type="button"
                onClick={() => handleJumpShip(ship.slotId)}
                aria-label={`${SHIP_LABELS[ship.kind]} — click to jump to hyperspace`}
                title={`${SHIP_LABELS[ship.kind]} (click to jump)`}
                style={{
                  width: `${widthPx}px`,
                  transform: `rotate(${headingDeg}deg) scaleX(${jumpStretchX})`,
                }}
                className="pointer-events-auto block cursor-pointer p-1 rounded-md focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0F6E6E] dark:focus-visible:outline-[#2DD4BF] transition-opacity duration-200 hover:opacity-100"
              >
                <SpaceshipSvg
                  kind={ship.kind}
                  theme={theme}
                  jumping={ship.jumping}
                  className="w-full h-auto drop-shadow-[0_0_8px_rgba(45,212,191,0.16)] dark:drop-shadow-[0_0_10px_rgba(45,212,191,0.22)]"
                />
              </button>
            </div>
          );
        }

        // Hero sky zone (scrolls with document — strictly positioned in open sky
        // above hero copy on mobile/tablet or upper-right open sky on desktop,
        // never overlapping body text or cards)
        const p = prefersReduced ? (isHeroSlot ? 0.65 : 0.35) : ship.progress;

        let laneStartPct: number;
        let laneEndPct: number;
        let topPx: number;

        if (isMobile) {
          // Fits strictly in the open sky strip between 64px navbar and 112px hero text
          laneStartPct = 14;
          laneEndPct = 86;
          topPx = 72;
        } else if (hasOuterMargins) {
          // Wide desktop: right-side open hero sky completely clear of hero headline & summary
          laneStartPct = 66;
          laneEndPct = 94;
          topPx = 118;
        } else {
          // Tablet (768..1259px): ship 1 cruises top open sky strip above hero copy;
          // ship 2 cruises compact upper-right open corner beside role kicker
          laneStartPct = isHeroSlot ? 10 : 68;
          laneEndPct = isHeroSlot ? 90 : 94;
          topPx = isHeroSlot ? 74 : 114;
        }

        const leftPct = laneStartPct + p * (laneEndPct - laneStartPct);

        const dirX = ship.direction;
        const burstX = dirX * jumpBurstPx;

        return (
          <div
            key={ship.slotId}
            className="absolute z-[15] pointer-events-none"
            style={{
              top: `${topPx}px`,
              left: `${leftPct.toFixed(2)}%`,
              transform: `translate3d(${Math.round(burstX - widthPx * 0.5)}px, 0, 0)`,
              opacity: baseOpacity,
            }}
          >
            <button
              type="button"
              onClick={() => handleJumpShip(ship.slotId)}
              aria-label={`${SHIP_LABELS[ship.kind]} — click to jump to hyperspace`}
              title={`${SHIP_LABELS[ship.kind]} (click to jump)`}
              style={{
                width: `${widthPx}px`,
                transform: `scaleX(${dirX * jumpStretchX})`,
              }}
              className="pointer-events-auto block cursor-pointer p-1 rounded-md focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0F6E6E] dark:focus-visible:outline-[#2DD4BF] transition-opacity duration-200 hover:opacity-100"
            >
              <SpaceshipSvg
                kind={ship.kind}
                theme={theme}
                jumping={ship.jumping}
                className="w-full h-auto drop-shadow-[0_0_8px_rgba(45,212,191,0.16)] dark:drop-shadow-[0_0_10px_rgba(45,212,191,0.22)]"
              />
            </button>
          </div>
        );
      })}
    </>
  );
}
