import { useCallback, useEffect, useRef, useState } from 'react';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Preloader from './components/Preloader';
import Header from './components/Header';
import Hero from './components/Hero';
import FeaturedProjects from './components/FeaturedProjects';
import OtherWorks from './components/OtherWorks';
import Philosophy from './components/Philosophy';
import StudioGallery from './components/StudioGallery';
import ContactFooter from './components/ContactFooter';
import ProjectModal, { type ModalSelection } from './components/ProjectModal';
import PrintPlayground from './components/PrintPlayground';
import WhatsAppFloat from './components/WhatsAppFloat';

gsap.registerPlugin(ScrollTrigger);

const DESKTOP_BREAKPOINT = 1280;
const SCROLL_SPEED_FACTOR = 0.45;

type AppRoute = 'home' | 'playground';

function getRouteFromPath(pathname: string): AppRoute {
  return pathname.replace(/\/+$/, '') === '/playground' ? 'playground' : 'home';
}

export default function App() {
  const [route, setRoute] = useState<AppRoute>(() =>
    typeof window !== 'undefined' ? getRouteFromPath(window.location.pathname) : 'home'
  );
  const [preloaderDone, setPreloaderDone] = useState(() =>
    typeof window !== 'undefined'
      ? getRouteFromPath(window.location.pathname) === 'playground'
      : false
  );
  const [isDesktop, setIsDesktop] = useState(() =>
    typeof window !== 'undefined' ? window.innerWidth >= DESKTOP_BREAKPOINT : true
  );
  const [scrollProgress, setScrollProgress] = useState(0);
  const [isRightOverRed, setIsRightOverRed] = useState(false);
  const [wrapperHeight, setWrapperHeight] = useState<number>(3858);
  const [modalSelection, setModalSelection] = useState<ModalSelection>(null);

  const trackRef = useRef<HTMLDivElement>(null);
  const lenisRef = useRef<Lenis | null>(null);
  const maxTranslateRef = useRef<number>(0);
  const maxScrollYRef = useRef<number>(1);

  const navigateRoute = useCallback((nextRoute: AppRoute) => {
    const nextPath = nextRoute === 'playground' ? '/playground' : '/';
    if (window.location.pathname !== nextPath) {
      window.history.pushState({}, '', nextPath);
    }
    setModalSelection(null);
    if (nextRoute === 'home') {
      setPreloaderDone(true);
      window.scrollTo(0, 0);
      setScrollProgress(0);
      setIsRightOverRed(false);
    }
    setRoute(nextRoute);
  }, []);

  useEffect(() => {
    const handlePopState = () => {
      const next = getRouteFromPath(window.location.pathname);
      setModalSelection(null);
      if (next === 'home') {
        setPreloaderDone(true);
      }
      setRoute(next);
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  useEffect(() => {
    document.title =
      route === 'playground'
        ? 'Print Playground® — Sanjay Flex Printing'
        : 'Sanjay Flex Printing® — Creative Printing & Advertising Studio';
  }, [route]);

  const measureHorizontalTrack = useCallback(() => {
    if (route !== 'home') return;
    const desktop = window.innerWidth >= DESKTOP_BREAKPOINT;
    setIsDesktop(desktop);

    if (!desktop || !trackRef.current) {
      if (trackRef.current) {
        trackRef.current.style.transform = 'none';
      }
      maxTranslateRef.current = 0;
      maxScrollYRef.current = Math.max(
        1,
        document.documentElement.scrollHeight - window.innerHeight
      );
      return;
    }

    const totalTrackWidth = trackRef.current.scrollWidth;
    const maxTranslate = Math.max(0, totalTrackWidth - window.innerWidth);
    const scrollSpan = Math.max(1200, Math.round(maxTranslate * SCROLL_SPEED_FACTOR));

    maxTranslateRef.current = maxTranslate;
    maxScrollYRef.current = scrollSpan;
    setWrapperHeight(window.innerHeight + scrollSpan);
  }, [route]);

  const syncScrollState = useCallback(() => {
    if (route !== 'home') return;
    const desktop = window.innerWidth >= DESKTOP_BREAKPOINT;
    const scrollY = window.scrollY || window.pageYOffset || 0;

    if (desktop && trackRef.current) {
      const maxScroll = Math.max(1, maxScrollYRef.current);
      const progress = Math.min(1, Math.max(0, scrollY / maxScroll));
      const translateX = progress * maxTranslateRef.current;

      trackRef.current.style.transform = `translate3d(${-translateX}px, 0, 0)`;
      setScrollProgress(progress);

      const contactEl = document.getElementById('contact');
      if (contactEl) {
        const contactRect = contactEl.getBoundingClientRect();
        setIsRightOverRed(contactRect.left < window.innerWidth - 525);
      }
    } else {
      const maxScroll = Math.max(
        1,
        document.documentElement.scrollHeight - window.innerHeight
      );
      const progress = Math.min(1, Math.max(0, scrollY / maxScroll));
      setScrollProgress(progress);

      const contactEl = document.getElementById('contact');
      if (contactEl) {
        const contactRect = contactEl.getBoundingClientRect();
        setIsRightOverRed(contactRect.top <= 42);
      }
    }
  }, [route]);

  useEffect(() => {
    if (route !== 'home') return;

    measureHorizontalTrack();
    syncScrollState();

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let lenis: Lenis | null = null;
    let rafId = 0;

    if (!prefersReduced) {
      lenis = new Lenis({
        duration: 1.1,
        easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        smoothWheel: true,
      });
      lenisRef.current = lenis;

      const raf = (time: number) => {
        lenis?.raf(time);
        syncScrollState();
        rafId = requestAnimationFrame(raf);
      };
      rafId = requestAnimationFrame(raf);
    }

    const handleScroll = () => syncScrollState();
    const handleResize = () => {
      measureHorizontalTrack();
      syncScrollState();
      ScrollTrigger.refresh();
    };

    const handleWheel = (e: WheelEvent) => {
      if (
        window.innerWidth >= DESKTOP_BREAKPOINT &&
        Math.abs(e.deltaX) > Math.abs(e.deltaY) &&
        Math.abs(e.deltaX) > 2
      ) {
        window.scrollBy({ top: e.deltaX, behavior: 'auto' });
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleResize);
    window.addEventListener('wheel', handleWheel, { passive: true });

    let ro: ResizeObserver | null = null;
    if (trackRef.current && typeof ResizeObserver !== 'undefined') {
      ro = new ResizeObserver(() => {
        measureHorizontalTrack();
        syncScrollState();
      });
      ro.observe(trackRef.current);
    }

    return () => {
      cancelAnimationFrame(rafId);
      lenis?.destroy();
      lenisRef.current = null;
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('wheel', handleWheel);
      ro?.disconnect();
    };
  }, [route, measureHorizontalTrack, syncScrollState]);

  useEffect(() => {
    if (preloaderDone && route === 'home') {
      measureHorizontalTrack();
      syncScrollState();
    }
  }, [preloaderDone, route, measureHorizontalTrack, syncScrollState]);

  const handleNavigate = useCallback((sectionId: string) => {
    const target = document.getElementById(sectionId);
    if (!target) return;

    const desktop = window.innerWidth >= DESKTOP_BREAKPOINT;
    let targetY = 0;

    if (desktop && trackRef.current) {
      const maxTranslate = Math.max(1, maxTranslateRef.current);
      const clampedX = Math.min(target.offsetLeft, maxTranslate);
      targetY = (clampedX / maxTranslate) * maxScrollYRef.current;
    } else {
      targetY = target.offsetTop;
    }

    if (lenisRef.current) {
      lenisRef.current.scrollTo(targetY, { duration: 1.05 });
    } else {
      window.scrollTo({ top: targetY, behavior: 'smooth' });
    }
  }, []);

  const handleBackToTop = useCallback(() => {
    if (lenisRef.current) {
      lenisRef.current.scrollTo(0, { duration: 1.1 });
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, []);

  if (route === 'playground') {
    return (
      <>
        <PrintPlayground onGoHome={() => navigateRoute('home')} />
        <WhatsAppFloat />
      </>
    );
  }

  return (
    <div className="bg-[#0C0C0C] text-white min-h-screen">
      <Preloader onComplete={() => setPreloaderDone(true)} />

      <Header
        scrollProgress={scrollProgress}
        isRightOverRed={isRightOverRed}
        onNavigate={handleNavigate}
        onOpenPlayground={() => navigateRoute('playground')}
      />

      <main
        style={isDesktop ? { height: `${wrapperHeight}px` } : undefined}
        className="relative w-full"
      >
        <div
          className={
            isDesktop
              ? 'sticky top-0 h-screen w-full overflow-hidden'
              : 'w-full overflow-x-hidden'
          }
        >
          <div
            ref={trackRef}
            className={
              isDesktop
                ? 'flex flex-row h-screen w-max will-change-transform'
                : 'flex flex-col w-full'
            }
          >
            <Hero
              ready={preloaderDone}
              onExploreProjects={() => handleNavigate('projects')}
            />
            <FeaturedProjects
              onSelectProject={(project) =>
                setModalSelection({ type: 'featured', data: project })
              }
            />
            <OtherWorks
              onSelectWork={(work) =>
                setModalSelection({ type: 'other', data: work })
              }
            />
            <Philosophy />
            <StudioGallery />
            <ContactFooter onBackToTop={handleBackToTop} />
          </div>
        </div>
      </main>

      <ProjectModal
        selection={modalSelection}
        onClose={() => setModalSelection(null)}
      />

      <WhatsAppFloat />
    </div>
  );
}
