'use client';

import { useEffect, useRef, useState } from 'react';

const ROW1 = [
  '/images/marquee/m01.webp',
  '/images/marquee/m02.webp',
  '/images/marquee/m03.webp',
  '/images/marquee/m04.webp',
  '/images/marquee/m05.webp',
  '/images/marquee/m06.webp',
  '/images/marquee/m07.webp',
  '/images/marquee/m08.webp',
  '/images/marquee/m09.webp',
  '/images/marquee/m10.webp',
  '/images/marquee/m11.webp',
];

const ROW2 = [
  '/images/marquee/m12.webp',
  '/images/marquee/m13.webp',
  '/images/marquee/m14.webp',
  '/images/marquee/m15.webp',
  '/images/marquee/m16.webp',
  '/images/marquee/m17.webp',
  '/images/marquee/m18.webp',
  '/images/marquee/m19.webp',
  '/images/marquee/m20.webp',
  '/images/marquee/m21.webp',
];

function MarqueeRow({ images, x }: { images: string[]; x: number }) {
  const tripled = [...images, ...images, ...images];
  // Shift by exactly one tile-set so both scroll directions stay covered
  const setWidth = images.length * 420 + (images.length - 1) * 12;

  return (
    <div className="overflow-hidden">
      <div
        className="flex w-max gap-3"
        style={{
          transform: `translateX(${x}px)`,
          marginLeft: -setWidth,
          willChange: 'transform',
        }}
      >
        {tripled.map((src, i) => (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            key={i}
            src={src}
            alt=""
            width={420}
            height={270}
            loading="lazy"
            className="h-[270px] w-[420px] flex-shrink-0 rounded-2xl object-cover"
          />
        ))}
      </div>
    </div>
  );
}

export default function MarqueeSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [offset, setOffset] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      if (!sectionRef.current) return;
      const sectionTop = sectionRef.current.offsetTop;
      setOffset((window.scrollY - sectionTop + window.innerHeight) * 0.3);
    };

    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <section
      ref={sectionRef}
      className="overflow-hidden bg-[#0C0C0C] pb-10 pt-24 sm:pt-32 md:pt-40"
    >
      <div className="flex flex-col gap-3">
        <MarqueeRow images={ROW1} x={offset - 200} />
        <MarqueeRow images={ROW2} x={-(offset - 200)} />
      </div>
    </section>
  );
}
