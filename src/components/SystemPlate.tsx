import { useEffect, useRef } from 'react';

const surfaces = [
  { center: 278, depth: 11, finish: 'graphite', edge: 'dark-edge' },
  { center: 197, depth: 8, finish: 'copper', edge: 'copper-edge' },
  { center: 112, depth: 9, finish: 'ceramic', edge: 'silver-edge' },
];

const slots = Array.from({ length: 12 }, (_, i) => 'M-12 ' + (i * 5 - 28) + 'h24').join('');
const traces = Array.from(
  { length: 9 },
  (_, i) => 'M24 ' + (i * 4 - 16) + 'h10l18 ' + (i - 4) * 5 + 'h25'
).join('');

function DataBank() {
  return (
    <g>
      {[-44, 0, 44].map((x) => (
        <g key={x} transform={`translate(${x} 0)`}>
          <rect x="-18" y="-38" width="36" height="76" rx="5" fill="#171615" stroke="#79746d" />
          <path d={slots} stroke="#4f4c48" />
        </g>
      ))}
    </g>
  );
}

function LogicCore() {
  return (
    <g>
      {[-1, 1].map((sign) => (
        <g key={sign} transform={`scale(${sign} 1)`}>
          <path d={traces} fill="none" stroke="#b73712" strokeWidth="1.1" />
        </g>
      ))}
      <rect
        x="-26"
        y="-24"
        width="52"
        height="48"
        rx="6"
        fill="url(#silver-edge)"
        stroke="#ffac82"
      />
      <rect x="-22" y="-20" width="44" height="40" rx="4" fill="#2a211c" />
      <path d="m-13 10 12-21h6L-7 10zm10 0L9-11h6L3 10z" fill="#ff5024" />
    </g>
  );
}

function InterfaceSurface() {
  return (
    <g>
      <rect
        x="-74"
        y="-48"
        width="148"
        height="96"
        rx="10"
        fill="#2b211b"
        stroke="#fff5e6"
        strokeWidth="2"
      />
      <rect x="-70" y="-44" width="140" height="88" rx="8" fill="url(#display)" />
      <path d="M-61-27h121" stroke="#625a54" />
      <circle cx="-59" cy="-35" r="2" fill="#ff5024" />
      <path d="M-51-35h17" stroke="#cfc7ba" strokeWidth="2" />
      <g fill="#c2b8ab">
        <rect x="-60" y="-17" width="23" height="4" rx="2" />
        <rect x="-60" y="-6" width="17" height="2" rx="1" />
        <rect x="-60" y="2" width="21" height="2" rx="1" />
      </g>
      <g stroke="#74695e" opacity=".5">
        <path d="M-20-8h80m-80 14h80m-80 14h80m-80 14h80" />
      </g>
      <path
        d="M-19 24C-5 25-7 4 5 10S18 26 29 4s17 8 29-17"
        fill="none"
        stroke="#ff5024"
        strokeWidth="3"
        strokeLinecap="round"
      />
    </g>
  );
}

export function SystemPlate({ labels }: { labels: string[] }) {
  const plate = useRef<SVGSVGElement>(null);
  useEffect(() => {
    const svg = plate.current;
    const hero = svg?.closest('#hero');
    if (!svg || !hero || !('IntersectionObserver' in window)) return;
    const top = svg.querySelector<SVGGElement>('[data-layer="ceramic"]')!;
    const bottom = svg.querySelector<SVGGElement>('[data-layer="graphite"]')!;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
    let visible = false;
    let frame = 0;
    const draw = () => {
      frame = 0;
      if (window.scrollY <= 0) {
        top.style.transform = bottom.style.transform = '';
        return;
      }
      // Finish opening before the top surface reaches the sticky navigation.
      const travel = window.innerWidth <= 700 ? 210 : Math.min(110, window.innerWidth * 0.08);
      const progress = Math.min(1, window.scrollY / travel);
      top.style.transform = 'translateY(' + -59 * progress + 'px)';
      bottom.style.transform = 'translateY(' + 56 * progress + 'px)';
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(draw);
    };
    const stop = () => {
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
      cancelAnimationFrame(frame);
      frame = 0;
    };
    const sync = () => {
      stop();
      if (reduced.matches) {
        top.style.transform = bottom.style.transform = '';
      } else if (visible) {
        window.addEventListener('scroll', schedule, { passive: true });
        window.addEventListener('resize', schedule);
        schedule();
      }
    };
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      sync();
    });
    observer.observe(hero);
    reduced.addEventListener('change', sync);
    return () => {
      stop();
      observer.disconnect();
      reduced.removeEventListener('change', sync);
    };
  }, []);

  return (
    <figure className="plate">
      <svg ref={plate} role="img" aria-label={labels.join(' / ')} viewBox="0 -40 500 480">
        <defs>
          <linearGradient id="ceramic" x2=".9" y2=".8">
            <stop stopColor="#e7dfd2" />
            <stop offset=".34" stopColor="#aca498" />
            <stop offset=".62" stopColor="#cdc4b6" />
            <stop offset="1" stopColor="#938d84" />
          </linearGradient>
          <linearGradient id="silver-edge">
            <stop stopColor="#48433d" />
            <stop offset=".22" stopColor="#b7ad9e" />
            <stop offset=".48" stopColor="#ded3c4" />
            <stop offset=".53" stopColor="#9c958a" />
            <stop offset="1" stopColor="#5b554d" />
          </linearGradient>
          <linearGradient id="copper" x2=".8" y2="1">
            <stop stopColor="#8f260c" />
            <stop offset=".28" stopColor="#ff5024" />
            <stop offset=".54" stopColor="#ffa677" />
            <stop offset=".73" stopColor="#f7471b" />
            <stop offset="1" stopColor="#a52b0c" />
          </linearGradient>
          <linearGradient id="copper-edge">
            <stop stopColor="#6a210c" />
            <stop offset=".46" stopColor="#ff5024" />
            <stop offset=".54" stopColor="#c53d17" />
            <stop offset="1" stopColor="#70240e" />
          </linearGradient>
          <linearGradient id="graphite" x2="1" y2="1">
            <stop stopColor="#76716b" />
            <stop offset=".45" stopColor="#56524e" />
            <stop offset="1" stopColor="#363431" />
          </linearGradient>
          <linearGradient id="dark-edge">
            <stop stopColor="#262422" />
            <stop offset=".5" stopColor="#77716a" />
            <stop offset="1" stopColor="#302d2a" />
          </linearGradient>
          <linearGradient id="display" x2=".75" y2="1">
            <stop stopColor="#4c4641" />
            <stop offset=".48" stopColor="#302c29" />
            <stop offset="1" stopColor="#191817" />
          </linearGradient>
          <radialGradient id="ground">
            <stop stopColor="#030303" stopOpacity=".85" />
            <stop offset="1" stopColor="#030303" stopOpacity="0" />
          </radialGradient>
          <rect id="plate-face" x="-95" y="-65" width="190" height="130" rx="17" />
        </defs>
        <ellipse cx="245" cy="336" rx="181" ry="41" fill="url(#ground)" />
        {surfaces.map(({ center, depth, finish, edge }, i) => (
          <g key={finish} data-layer={finish}>
            {Array.from({ length: Math.ceil(depth / 3) }, (_, j) => (
              <use
                key={j}
                href="#plate-face"
                transform={`matrix(1.12 .42 -1.04 .68 246 ${center + depth - j * 3})`}
                fill={`url(#${edge})`}
              />
            ))}
            <g transform={`matrix(1.12 .42 -1.04 .68 246 ${center})`}>
              <use
                href="#plate-face"
                fill={`url(#${finish})`}
                stroke={i === 1 ? '#ff8055' : '#aaa296'}
                strokeWidth=".9"
              />
              {i === 0 ? <DataBank /> : i === 1 ? <LogicCore /> : <InterfaceSurface />}
            </g>
          </g>
        ))}
      </svg>
      <figcaption className="plate-key">
        {labels.map((label) => (
          <span key={label}>{label}</span>
        ))}
      </figcaption>
    </figure>
  );
}
