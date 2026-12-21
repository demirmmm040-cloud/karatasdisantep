import { useState } from 'react';
import { CLINIC_INFO, CLINIC_LOGO_SRC } from '../data/clinic';

interface ClinicLogoProps {
  variant?: 'header' | 'footer' | 'showcase';
}

export function ClinicLogo({ variant = 'header' }: ClinicLogoProps) {
  const [imgFailed, setImgFailed] = useState(false);
  const showOriginalImage = Boolean(CLINIC_LOGO_SRC) && !imgFailed;

  if (variant === 'showcase' && showOriginalImage) {
    return (
      <div className="inline-flex items-center justify-center rounded-2xl bg-white p-2 border border-[#CFE6EC] shadow-xs">
        <img
          src={CLINIC_LOGO_SRC}
          alt={CLINIC_INFO.name}
          referrerPolicy="no-referrer"
          onError={() => setImgFailed(true)}
          className="h-24 w-24 sm:h-28 sm:w-28 rounded-xl object-contain"
        />
      </div>
    );
  }

  if (variant === 'footer' && showOriginalImage) {
    return (
      <span className="inline-flex items-center gap-3.5 shrink-0">
        <span className="inline-flex h-16 w-16 items-center justify-center rounded-xl bg-white p-1 border border-white/25 shrink-0 overflow-hidden">
          <img
            src={CLINIC_LOGO_SRC}
            alt={CLINIC_INFO.name}
            referrerPolicy="no-referrer"
            onError={() => setImgFailed(true)}
            className="h-full w-full rounded-lg object-contain"
          />
        </span>
        <span className="font-display font-semibold tracking-tight text-lg text-white leading-snug">
          {CLINIC_INFO.name}
        </span>
      </span>
    );
  }

  if (showOriginalImage) {
    return (
      <span className="inline-flex items-center gap-2.5 shrink-0 whitespace-nowrap">
        <span className="inline-flex h-10 w-10 lg:h-11 lg:w-11 items-center justify-center rounded-lg bg-white p-0.5 border border-[#CFE6EC] shrink-0 overflow-hidden">
          <img
            src={CLINIC_LOGO_SRC}
            alt={CLINIC_INFO.name}
            referrerPolicy="no-referrer"
            onError={() => setImgFailed(true)}
            className="h-full w-full rounded-md object-contain"
          />
        </span>
        <span className="font-display text-[17px] lg:text-[18px] font-semibold tracking-tight text-[#0B2A35] whitespace-nowrap">
          {CLINIC_INFO.shortName}
        </span>
      </span>
    );
  }

  return (
    <span className="inline-flex items-center gap-2.5 shrink-0 whitespace-nowrap">
      <span
        className={`font-display font-semibold tracking-tight whitespace-nowrap ${
          variant === 'footer' ? 'text-lg text-white' : 'text-[17px] text-[#0B2A35]'
        }`}
      >
        {variant === 'footer' ? CLINIC_INFO.name : CLINIC_INFO.shortName}
      </span>
    </span>
  );
}
