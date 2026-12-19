'use client';

import { ReactNode, useEffect, useRef, useState } from 'react';

type MagnetProps = {
  children: ReactNode;
  padding?: number;
  magnetStrength?: number;
  disabled?: boolean;
  activeTransition?: string;
  inactiveTransition?: string;
  wrapperClassName?: string;
  innerClassName?: string;
};

export default function Magnet({
  children,
  padding = 100,
  magnetStrength = 2,
  disabled = false,
  activeTransition = 'transform 0.3s ease-out',
  inactiveTransition = 'transform 0.6s ease-in-out',
  wrapperClassName = '',
  innerClassName = '',
}: MagnetProps) {
  const magnetRef = useRef<HTMLDivElement>(null);
  const activeRef = useRef(false);
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [isActive, setIsActive] = useState(false);

  useEffect(() => {
    if (disabled) return;

    const handleMouseMove = (e: MouseEvent) => {
      if (!magnetRef.current) return;

      const { left, top, width, height } = magnetRef.current.getBoundingClientRect();
      const centerX = left + width / 2;
      const centerY = top + height / 2;
      const distX = Math.abs(centerX - e.clientX);
      const distY = Math.abs(centerY - e.clientY);

      // Active while the cursor is within `padding` px of the element edge
      if (distX < width / 2 + padding && distY < height / 2 + padding) {
        const nextX = (e.clientX - centerX) / magnetStrength;
        const nextY = (e.clientY - centerY) / magnetStrength;
        setPosition((prev) =>
          prev.x === nextX && prev.y === nextY ? prev : { x: nextX, y: nextY },
        );
        if (!activeRef.current) {
          activeRef.current = true;
          setIsActive(true);
        }
      } else if (activeRef.current) {
        activeRef.current = false;
        setIsActive(false);
        setPosition({ x: 0, y: 0 });
      }
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, [padding, magnetStrength, disabled]);

  return (
    <div ref={magnetRef} className={wrapperClassName}>
      <div
        className={innerClassName}
        style={{
          transform: `translate3d(${position.x}px, ${position.y}px, 0)`,
          transition: isActive ? activeTransition : inactiveTransition,
          willChange: 'transform',
        }}
      >
        {children}
      </div>
    </div>
  );
}
