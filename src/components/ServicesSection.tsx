'use client';

import FadeIn from './FadeIn';

const SERVICES = [
  {
    n: '01',
    name: 'Software Engineering',
    desc: 'Building intelligent, scalable, and well-structured software systems — from clean architecture to production-ready applications.',
  },
  {
    n: '02',
    name: 'AI & Intelligent Systems',
    desc: 'Designing artificial intelligence solutions and intelligent features that turn raw ideas into smart, practical products.',
  },
  {
    n: '03',
    name: 'System Architecture',
    desc: 'Crafting robust architectures and system designs that keep software fast, reliable, and ready to grow.',
  },
  {
    n: '04',
    name: 'Data-Driven Applications',
    desc: 'Turning raw data into meaningful software through analysis, prediction, and intelligent decision making.',
  },
  {
    n: '05',
    name: 'Modern Development',
    desc: 'Shipping clean, maintainable code with modern tools, continuous learning, and a research-driven problem solving mindset.',
  },
];

export default function ServicesSection() {
  return (
    <section
      id="services"
      className="rounded-t-[40px] bg-white px-5 py-20 sm:rounded-t-[50px] sm:px-8 sm:py-24 md:rounded-t-[60px] md:px-10 md:py-32"
    >
      <FadeIn delay={0} y={30}>
        <h2
          className="mb-16 text-center font-black uppercase leading-none text-[#0C0C0C] sm:mb-20 md:mb-28"
          style={{ fontSize: 'clamp(3rem, 12vw, 160px)' }}
        >
          Services
        </h2>
      </FadeIn>

      <div className="mx-auto max-w-5xl">
        {SERVICES.map((s, i) => (
          <FadeIn key={s.n} delay={i * 0.1}>
            <div
              className={`flex items-center gap-4 py-8 sm:gap-8 sm:py-10 md:gap-12 md:py-12 ${
                i < SERVICES.length - 1
                  ? 'border-b border-[rgba(12,12,12,0.15)]'
                  : ''
              }`}
            >
              <span
                className="font-black leading-none text-[#0C0C0C]"
                style={{ fontSize: 'clamp(3rem, 10vw, 140px)' }}
              >
                {s.n}
              </span>
              <div className="flex flex-col gap-1 sm:gap-2 md:gap-3">
                <h3
                  className="font-medium uppercase text-[#0C0C0C]"
                  style={{ fontSize: 'clamp(1rem, 2.2vw, 2.1rem)' }}
                >
                  {s.name}
                </h3>
                <p
                  className="max-w-2xl font-light leading-relaxed text-[#0C0C0C] opacity-60"
                  style={{ fontSize: 'clamp(0.85rem, 1.6vw, 1.25rem)' }}
                >
                  {s.desc}
                </p>
              </div>
            </div>
          </FadeIn>
        ))}
      </div>
    </section>
  );
}
