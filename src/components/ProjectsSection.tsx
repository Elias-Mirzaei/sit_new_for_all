'use client';

import { useRef } from 'react';
import { motion, useScroll, useTransform, type MotionValue } from 'framer-motion';
import FadeIn from './FadeIn';
import LiveProjectButton from './LiveProjectButton';

type Project = {
  n: string;
  category: string;
  name: string;
  col1Top: string;
  col1Bottom: string;
  col2: string;
};

const PROJECTS: Project[] = [
  {
    n: '01',
    category: 'Full-Stack Application',
    name: 'TradingAppPro',
    col1Top: '/images/svg/lens-card-trading.svg',
    col1Bottom: '/images/portraits/trader.webp',
    col2: '/images/projects/trading-app.png',
  },
  {
    n: '02',
    category: 'AI & Machine Learning',
    name: 'Gold Quant System',
    col1Top: '/images/svg/lens-card-gold.svg',
    col1Bottom: '/images/portraits/interior.webp',
    col2: '/images/projects/gold-quant.png',
  },
  {
    n: '03',
    category: 'Creative Coding',
    name: 'Liquid Glass Profile',
    col1Top: '/images/svg/liquid-glass-header.svg',
    col1Bottom: '/images/projects/glass-trails.png',
    col2: '/images/projects/liquid-glass.png',
  },
];

function ProjectCard({
  project,
  i,
  total,
  progress,
}: {
  project: Project;
  i: number;
  total: number;
  progress: MotionValue<number>;
}) {
  const targetScale = 1 - (total - 1 - i) * 0.03;
  const scale = useTransform(progress, [i / total, 1], [1, targetScale]);

  return (
    <div className="sticky top-24 h-[85vh] md:top-32">
      <motion.div
        style={{
          scale,
          top: `${i * 28}px`,
          transformOrigin: 'top center',
        }}
        className="relative mx-auto w-full max-w-6xl rounded-[40px] border-2 border-[#D7E2EA] bg-[#0C0C0C] p-4 sm:rounded-[50px] sm:p-6 md:rounded-[60px] md:p-8"
      >
        {/* Top row */}
        <div className="mb-4 flex flex-wrap items-center justify-between gap-4 sm:mb-6 md:mb-8">
          <div className="flex items-center gap-3 sm:gap-5 md:gap-8">
            <span
              className="hero-heading font-black leading-none"
              style={{ fontSize: 'clamp(3rem, 10vw, 140px)' }}
            >
              {project.n}
            </span>
            <div className="flex flex-col gap-1 sm:gap-2">
              <span className="text-[0.65rem] font-medium uppercase tracking-[0.25em] text-[#D7E2EA]/60 sm:text-xs md:text-sm">
                {project.category}
              </span>
              <h3
                className="font-medium uppercase leading-none text-[#D7E2EA]"
                style={{ fontSize: 'clamp(1.25rem, 3vw, 2.6rem)' }}
              >
                {project.name}
              </h3>
            </div>
          </div>
          <LiveProjectButton />
        </div>

        {/* Image grid */}
        <div className="flex gap-3 sm:gap-4">
          <div className="flex w-[40%] flex-col gap-3 sm:gap-4">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={project.col1Top}
              alt=""
              loading="lazy"
              className="w-full rounded-[40px] object-cover sm:rounded-[50px] md:rounded-[60px]"
              style={{ height: 'clamp(130px, 16vw, 230px)' }}
            />
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={project.col1Bottom}
              alt=""
              loading="lazy"
              className="w-full rounded-[40px] object-cover sm:rounded-[50px] md:rounded-[60px]"
              style={{ height: 'clamp(160px, 22vw, 340px)' }}
            />
          </div>
          <div className="w-[60%]">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={project.col2}
              alt=""
              loading="lazy"
              className="h-full w-full rounded-[40px] object-cover sm:rounded-[50px] md:rounded-[60px]"
            />
          </div>
        </div>
      </motion.div>
    </div>
  );
}

export default function ProjectsSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end end'],
  });

  return (
    <section
      id="projects"
      className="relative z-10 -mt-10 rounded-t-[40px] bg-[#0C0C0C] px-5 py-20 sm:-mt-12 sm:rounded-t-[50px] sm:px-8 sm:py-24 md:-mt-14 md:rounded-t-[60px] md:px-10 md:py-32"
    >
      <FadeIn delay={0} y={40}>
        <h2
          className="hero-heading mb-16 text-center font-black uppercase leading-none tracking-tight sm:mb-20 md:mb-28"
          style={{ fontSize: 'clamp(3rem, 12vw, 160px)' }}
        >
          Project
        </h2>
      </FadeIn>

      <div ref={containerRef} className="relative">
        {PROJECTS.map((project, i) => (
          <ProjectCard
            key={project.n}
            project={project}
            i={i}
            total={PROJECTS.length}
            progress={scrollYProgress}
          />
        ))}
      </div>
    </section>
  );
}
