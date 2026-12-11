export function GameplayScreenshot({ source, title, alt, caption, width, height }: {
  source: string
  title: string
  alt: string
  caption: string
  width: number
  height: number
}) {
  return (
    <figure className="overflow-hidden border border-cream/15 bg-black/30">
      <a href={source} target="_blank" rel="noreferrer" aria-label={`Open full-size screenshot: ${title}`} className="block focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-olive">
        <img src={source} alt={alt} width={width} height={height} className="block h-auto max-h-[28rem] w-full object-contain" loading="lazy" decoding="async" />
      </a>
      <figcaption className="border-t border-cream/15 px-4 py-3 text-sm leading-relaxed">
        <span className="block font-semibold text-cream">{title}</span>
        <span>{caption}</span>
      </figcaption>
    </figure>
  )
}
