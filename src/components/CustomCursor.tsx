import {useEffect, useState} from 'react';

export function CustomCursor() {
  const [enabled, setEnabled] = useState(false);
  const [pos, setPos] = useState({x: -100, y: -100});
  const [interactive, setInteractive] = useState(false);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const finePointer = window.matchMedia('(pointer: fine)').matches;
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!finePointer || reducedMotion) return;

    setEnabled(true);

    const onMove = (e: MouseEvent) => {
      setPos({x: e.clientX, y: e.clientY});
      if (!visible) setVisible(true);

      const target = e.target as HTMLElement | null;
      const isClickable = Boolean(
        target?.closest('a, button, input, select, textarea, [role="button"]'),
      );
      setInteractive(isClickable);
    };

    const onLeave = () => setVisible(false);

    window.addEventListener('mousemove', onMove, {passive: true});
    document.addEventListener('mouseleave', onLeave);

    return () => {
      window.removeEventListener('mousemove', onMove);
      document.removeEventListener('mouseleave', onLeave);
    };
  }, [visible]);

  if (!enabled || !visible) return null;

  return (
    <div
      aria-hidden="true"
      className="fixed top-0 left-0 z-50 pointer-events-none transition-transform duration-150 ease-out"
      style={{
        transform: `translate3d(${pos.x}px, ${pos.y}px, 0) translate(-50%, -50%) scale(${
          interactive ? 1.55 : 1
        })`,
      }}
    >
      <div
        className={`w-7 h-7 rounded-full border transition-colors duration-200 ${
          interactive
            ? 'border-[#E8D2A3]/75 bg-[#C9A96E]/10'
            : 'border-[#C9A96E]/35 bg-transparent'
        }`}
      />
    </div>
  );
}
