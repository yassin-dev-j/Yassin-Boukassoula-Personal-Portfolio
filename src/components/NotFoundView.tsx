import {ArrowLeft} from 'lucide-react';
import {YBMonogram} from './YBMonogram';

interface NotFoundViewProps {
  onReturnHome: () => void;
}

export function NotFoundView({onReturnHome}: NotFoundViewProps) {
  return (
    <main className="min-h-screen bg-[#080808] text-[#F5F3EF] flex flex-col items-center justify-center px-6 text-center relative overflow-hidden">
      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none flex items-center justify-center"
      >
        <div className="w-[460px] h-[460px] rounded-full bg-[#C9A96E]/[0.06] blur-[140px]" />
      </div>

      <div className="relative z-10 max-w-lg flex flex-col items-center gap-8">
        <YBMonogram size="lg" animated />

        <div className="space-y-4">
          <p className="text-xs tracking-[0.26em] uppercase text-[#C9A96E] tabular-nums">
            404 · Route Unavailable
          </p>
          <h1 className="font-serif text-4xl sm:text-5xl font-medium text-[#F5F3EF] tracking-tight">
            THIS PAGE DOESN&apos;T EXIST.
          </h1>
          <p className="text-sm sm:text-base text-[#92908C] leading-relaxed">
            The address you requested could not be found. Return to the main
            portfolio to explore Yassin Boukassoula&apos;s work and services.
          </p>
        </div>

        <button
          type="button"
          onClick={onReturnHome}
          className="inline-flex items-center gap-3 px-7 py-4 bg-[#C9A96E] text-[#080808] hover:bg-[#E8D2A3] text-xs tracking-[0.2em] uppercase font-medium transition-colors cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Return to Homepage</span>
        </button>
      </div>
    </main>
  );
}
