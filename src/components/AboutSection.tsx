'use client';

import FadeIn from './FadeIn';
import AnimatedText from './AnimatedText';
import ContactButton from './ContactButton';

const ABOUT_TEXT =
  "With solid experience in software engineering and artificial intelligence, i focus on building intelligent, scalable, and well-structured systems — i truly enjoy working on products that aim to stand out and deliver meaningful results. Let's build something incredible together!";

const DECOR = [
  {
    src: '/images/decor/moon.png',
    pos: 'top-[4%] left-[1%] sm:left-[2%] md:left-[4%]',
    w: 'w-[120px] sm:w-[160px] md:w-[210px]',
    delay: 0.1,
    x: -80,
  },
  {
    src: '/images/decor/object.png',
    pos: 'bottom-[8%] left-[3%] sm:left-[6%] md:left-[10%]',
    w: 'w-[100px] sm:w-[140px] md:w-[180px]',
    delay: 0.25,
    x: -80,
  },
  {
    src: '/images/decor/lego.png',
    pos: 'top-[4%] right-[1%] sm:right-[2%] md:right-[4%]',
    w: 'w-[120px] sm:w-[160px] md:w-[210px]',
    delay: 0.15,
    x: 80,
  },
  {
    src: '/images/decor/group.png',
    pos: 'bottom-[8%] right-[3%] sm:right-[6%] md:right-[10%]',
    w: 'w-[130px] sm:w-[170px] md:w-[220px]',
    delay: 0.3,
    x: 80,
  },
];

export default function AboutSection() {
  return (
    <section
      id="about"
      className="relative flex min-h-screen flex-col items-center justify-center gap-10 px-5 py-20 sm:gap-14 sm:px-8 md:gap-16 md:px-10"
    >
      {/* Decorative corner images */}
      {DECOR.map((d) => (
        <FadeIn
          key={d.src}
          delay={d.delay}
          duration={0.9}
          x={d.x}
          y={0}
          className={`absolute ${d.pos} ${d.w}`}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={d.src} alt="" className="w-full" loading="lazy" />
        </FadeIn>
      ))}

      <FadeIn delay={0} y={40}>
        <h2
          className="hero-heading text-center font-black uppercase leading-none tracking-tight"
          style={{ fontSize: 'clamp(3rem, 12vw, 160px)' }}
        >
          About me
        </h2>
      </FadeIn>

      <div className="flex flex-col items-center gap-16 sm:gap-20 md:gap-24">
        <AnimatedText
          text={ABOUT_TEXT}
          className="max-w-[560px] text-center font-medium leading-relaxed text-[#D7E2EA]"
          style={{ fontSize: 'clamp(1rem, 2vw, 1.35rem)' }}
        />
        <ContactButton />
      </div>
    </section>
  );
}
