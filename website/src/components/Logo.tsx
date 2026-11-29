export function Logo() {
  return (
    <span className="flex items-center gap-2.5 text-cream">
      <img src="/favicon.png" alt="" className="h-9 w-9 shrink-0 rounded-[5px]" />
      <span className="flex flex-col leading-none">
        <span className="text-[13px] font-semibold tracking-[0.16em]">CHAIN REVIVAL</span>
        <span className="mt-[5px] text-[8px] font-medium tracking-[0.24em] text-cream/65">TACTICAL WARFARE</span>
      </span>
    </span>
  )
}
