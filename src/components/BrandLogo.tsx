interface BrandLogoProps {
  showSubtitle?: boolean;
}

export function BrandLogo({ showSubtitle = false }: BrandLogoProps) {
  return (
    <div className="flex select-none items-center gap-2.5">
      <img
        src="/images/gslogo/logo.webp"
        alt=""
        width={74}
        height={42}
        className="brand-logo-image h-10 w-auto rounded-xl bg-white object-contain p-1 shadow-[0_8px_20px_-12px_rgba(0,0,0,0.9)] ring-1 ring-white/25"
      />
      <div className="brand-wordmark flex flex-col leading-none">
        <span className="text-lg font-extrabold tracking-tight text-white sm:text-xl">
          GRACE <span className="text-brand">SPORT</span>
        </span>
        {showSubtitle && (
          <span className="mt-1 hidden text-[10px] font-medium uppercase tracking-[0.16em] text-slate-400 sm:block">
            Table tennis equipment
          </span>
        )}
      </div>
    </div>
  );
}