"use client";

import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type CSSProperties,
  type ReactNode,
} from "react";

type InteractiveTilt3DProps = {
  children: ReactNode;
  className?: string;
  /** Peak tilt in degrees (each axis). */
  maxTilt?: number;
  /** Hover scale multiplier. */
  scale?: number;
  /** Transition ms when pointer leaves. */
  resetMs?: number;
};

/**
 * Pointer-based 3D tilt for glass cards — disabled when `prefers-reduced-motion: reduce`.
 */
export function InteractiveTilt3D({
  children,
  className = "",
  maxTilt = 11,
  scale = 1.018,
  resetMs = 420,
}: InteractiveTilt3DProps) {
  const rootRef = useRef<HTMLDivElement>(null);
  const [reduceMotion, setReduceMotion] = useState(false);
  const [style, setStyle] = useState<CSSProperties>({
    transform: "perspective(1100px) rotateX(0deg) rotateY(0deg) scale3d(1,1,1)",
    transition: `transform ${resetMs}ms cubic-bezier(0.22, 1, 0.36, 1)`,
  });

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setReduceMotion(mq.matches);
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);

  const onMove = useCallback(
    (e: React.MouseEvent<HTMLDivElement>) => {
      if (reduceMotion) return;
      const el = rootRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const px = (e.clientX - rect.left) / rect.width - 0.5;
      const py = (e.clientY - rect.top) / rect.height - 0.5;
      const rotY = px * 2 * maxTilt;
      const rotX = -py * 2 * maxTilt;
      setStyle({
        transform: `perspective(1100px) rotateX(${rotX}deg) rotateY(${rotY}deg) scale3d(${scale},${scale},${scale})`,
        transition: "transform 80ms ease-out",
        willChange: "transform",
      });
    },
    [maxTilt, scale, reduceMotion],
  );

  const onLeave = useCallback(() => {
    setStyle({
      transform: "perspective(1100px) rotateX(0deg) rotateY(0deg) scale3d(1,1,1)",
      transition: `transform ${resetMs}ms cubic-bezier(0.22, 1, 0.36, 1)`,
      willChange: "auto",
    });
  }, [resetMs]);

  if (reduceMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <div
      ref={rootRef}
      className={`tilt-3d-root [transform-style:preserve-3d] ${className}`.trim()}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
    >
      <div className="[transform-style:preserve-3d]" style={style}>
        {children}
      </div>
    </div>
  );
}
