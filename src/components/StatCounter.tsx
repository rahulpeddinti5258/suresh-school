import { memo, useEffect, useRef, useState } from "react";

interface StatCounterProps {
  end: number;
  suffix?: string;
  label: string;
}

function StatCounterComponent({ end, suffix = "+", label }: StatCounterProps) {
  const [count, setCount] = useState(0);
  const elementRef = useRef<HTMLDivElement>(null);
  const [hasStarted, setHasStarted] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setHasStarted(true);
      },
      { threshold: 0.3 }
    );

    const current = elementRef.current;
    if (current) observer.observe(current);
    return () => {
      if (current) observer.unobserve(current);
    };
  }, []);

  useEffect(() => {
    if (!hasStarted) return;

    let startTimestamp: number | null = null;
    const duration = 2200;

    const step = (timestamp: number) => {
      if (!startTimestamp) startTimestamp = timestamp;
      const progress = Math.min((timestamp - startTimestamp) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(Math.floor(eased * end));
      if (progress < 1) requestAnimationFrame(step);
    };

    requestAnimationFrame(step);
  }, [hasStarted, end]);

  return (
    <div ref={elementRef} className="text-center p-4 md:p-6 group">
      <div className="glass rounded-2xl p-6 md:p-8 transition-transform duration-500 group-hover:scale-[1.02]">
        <div className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold gold-shimmer mb-2 tracking-tight">
          {count}
          {suffix}
        </div>
        <div className="text-xs sm:text-sm text-gray-300 uppercase tracking-[0.15em] font-medium">
          {label}
        </div>
      </div>
    </div>
  );
}

export const StatCounter = memo(StatCounterComponent);
