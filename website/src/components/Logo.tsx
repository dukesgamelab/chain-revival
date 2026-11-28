export function Logo() {
  return (
    <span className="flex items-center gap-2.5 text-cream">
      <svg viewBox="0 0 32 32" className="h-8 w-8 shrink-0" fill="none" aria-hidden="true">
        <path d="M16 3.2 27.5 9.6v12.8L16 28.8 4.5 22.4V9.6L16 3.2Z" stroke="currentColor" strokeWidth="1.4" />
        <path d="M16 9.2 22.2 12.7v7L16 22.8 9.8 19.7v-7L16 9.2Z" stroke="currentColor" strokeWidth="1.4" />
        <path d="M16 9.2v13.6M9.8 12.7 22.2 19.7M22.2 12.7 9.8 19.7" stroke="currentColor" strokeWidth="1.1" />
      </svg>
      <span className="flex flex-col leading-none">
        <span className="text-[13px] font-semibold tracking-[0.16em]">CHAIN REVIVAL</span>
        <span className="mt-[5px] text-[8px] font-medium tracking-[0.24em] text-cream/65">TACTICAL WARFARE</span>
      </span>
    </span>
  )
}
