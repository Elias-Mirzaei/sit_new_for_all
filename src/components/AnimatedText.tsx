'use client';

import { useRef } from 'react';
import { CSSProperties } from 'react';
import { motion, useScroll, useTransform, type MotionValue } from 'framer-motion';

type AnimatedTextProps = {
  text: string;
  className?: string;
  style?: CSSProperties;
};

function Char({
  char,
  progress,
  range,
}: {
  char: string;
  progress: MotionValue<number>;
  range: [number, number];
}) {
  const opacity = useTransform(progress, range, [0.2, 1]);
  return (
    <span className="relative inline-block">
      <span className="invisible">{char}</span>
      <motion.span className="absolute inset-0" style={{ opacity }}>
        {char}
      </motion.span>
    </span>
  );
}

function Word({
  word,
  progress,
  total,
  startIndex,
}: {
  word: string;
  progress: MotionValue<number>;
  total: number;
  startIndex: number;
}) {
  return (
    <span className="mr-[0.3em] inline-block">
      {word.split('').map((char, i) => (
        <Char
          key={i}
          char={char}
          progress={progress}
          range={[(startIndex + i) / total, (startIndex + i + 1) / total]}
        />
      ))}
    </span>
  );
}

export default function AnimatedText({ text, className, style }: AnimatedTextProps) {
  const ref = useRef<HTMLParagraphElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start 0.8', 'end 0.2'],
  });

  const words = text.split(' ');
  const total = text.replace(/ /g, '').length;
  let index = 0;

  return (
    <p ref={ref} className={className} style={style}>
      {words.map((word, wi) => {
        const startIndex = index;
        index += word.length;
        return (
          <Word
            key={wi}
            word={word}
            progress={scrollYProgress}
            total={total}
            startIndex={startIndex}
          />
        );
      })}
    </p>
  );
}
