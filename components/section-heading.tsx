import { cn } from '@/lib/utils'

type SectionHeadingProps = {
  eyebrow: string
  title: React.ReactNode
  description?: string
  align?: 'left' | 'center'
  id?: string
}

export function SectionHeading({ eyebrow, title, description, align = 'center', id }: SectionHeadingProps) {
  return (
    <div className={cn('flex max-w-2xl flex-col gap-4', align === 'center' && 'mx-auto items-center text-center')}>
      <p className="flex items-center gap-3 text-xs uppercase tracking-[0.4em] text-gold">
        <span className="h-px w-8 bg-gold/60" aria-hidden />
        {eyebrow}
        {align === 'center' && <span className="h-px w-8 bg-gold/60" aria-hidden />}
      </p>
      <h2 id={id} className="font-serif text-4xl leading-tight text-balance text-foreground md:text-6xl">
        {title}
      </h2>
      {description && <p className="leading-relaxed text-pretty text-muted-foreground">{description}</p>}
    </div>
  )
}
