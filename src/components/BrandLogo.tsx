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
        className="h-9 w-auto rounded-md bg-white object-contain p-0.5 sm:h-10"
      />
      <div className="flex flex-col leading-none">
        <span className="text-lg font-extrabold tracking-tight text-white sm:text-xl">
          GRACE <span className="text-brand">SPORT</span>
        </span>
        {showSubtitle && (
          <span className="mt-1 hidden text-[10px] font-medium uppercase tracking-[0.16em] text-slate-500 sm:block">
            Table tennis equipment
          </span>
        )}
      </div>
    </div>
  );
}