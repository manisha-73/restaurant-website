'use client'

import Image from 'next/image'
import { startTransition, useActionState } from 'react'
import { CalendarCheck, Loader2, MessageCircle } from 'lucide-react'
import { submitReservation, type ReservationState } from '@/app/actions'
import { cn } from '@/lib/utils'
import { restaurant } from '@/lib/restaurant'
import { SectionHeading } from './section-heading'

const TIME_SLOTS = ['17:30', '18:00', '18:30', '19:00', '19:30', '20:00', '20:30', '21:00', '21:30']
const initialState: ReservationState = { status: 'idle' }

const inputClass =
  'w-full rounded-2xl border border-input bg-background/40 px-4 py-3.5 text-sm text-foreground placeholder:text-muted-foreground/60 transition-colors focus:border-gold focus:outline-none focus:ring-2 focus:ring-gold/30 aria-[invalid=true]:border-destructive'

export function Reservation() {
  const [state, action, pending] = useActionState(submitReservation, initialState)
  const today = new Date().toISOString().split('T')[0]

  return (
    <section id="reserve" aria-labelledby="reserve-title" className="relative overflow-hidden py-24 md:py-36">
      <div className="absolute inset-0 -z-10">
        <Image src="/images/wine.png" alt="" fill sizes="100vw" className="object-cover opacity-25" />
        <div className="absolute inset-0 bg-gradient-to-b from-background via-background/80 to-background" />
      </div>

      <div className="mx-auto grid max-w-7xl gap-14 px-6 md:px-8 lg:grid-cols-[1fr_1.2fr] lg:items-center">
        <div className="flex flex-col gap-8">
          <SectionHeading
            id="reserve-title"
            align="left"
            eyebrow="Prenotazione"
            title={
              <>
                Your table is <em className="text-gilded">waiting</em>
              </>
            }
            description="Request a table below and confirm instantly on WhatsApp. For parties larger than 12 or private dining in our wine cellar, call us directly."
          />
          <dl className="grid grid-cols-2 gap-4">
            {restaurant.hours.map((h) => (
              <div key={h.days} className="glass rounded-2xl px-5 py-4">
                <dt className="text-[10px] uppercase tracking-[0.3em] text-gold">{h.days}</dt>
                <dd className="mt-1 font-serif text-xl text-foreground">{h.time}</dd>
              </div>
            ))}
          </dl>
        </div>

        <form
          noValidate
          onSubmit={(e) => {
            e.preventDefault()
            const data = new FormData(e.currentTarget)
            startTransition(() => action(data))
          }} className="glass flex flex-col gap-5 rounded-[2rem] p-6 md:p-10">
          <div className="grid gap-5 sm:grid-cols-2">
            <Field label="Full name" name="name" error={state.errors?.name}>
              <input id="name" name="name" autoComplete="name" required maxLength={80} placeholder="Anna Rossi" className={inputClass} aria-invalid={!!state.errors?.name} aria-describedby={state.errors?.name ? 'name-error' : undefined} />
            </Field>
            <Field label="Phone" name="phone" error={state.errors?.phone}>
              <input id="phone" name="phone" type="tel" autoComplete="tel" required placeholder="+49 170 1234567" className={inputClass} aria-invalid={!!state.errors?.phone} aria-describedby={state.errors?.phone ? 'phone-error' : undefined} />
            </Field>
          </div>
          <div className="grid gap-5 sm:grid-cols-3">
            <Field label="Date" name="date" error={state.errors?.date}>
              <input id="date" name="date" type="date" min={today} required className={cn(inputClass, '[color-scheme:dark]')} aria-invalid={!!state.errors?.date} aria-describedby={state.errors?.date ? 'date-error' : undefined} />
            </Field>
            <Field label="Time" name="time" error={state.errors?.time}>
              <select id="time" name="time" required defaultValue="" className={inputClass} aria-invalid={!!state.errors?.time} aria-describedby={state.errors?.time ? 'time-error' : undefined}>
                <option value="" disabled>
                  Select
                </option>
                {TIME_SLOTS.map((t) => (
                  <option key={t} value={t} className="bg-popover">
                    {t}
                  </option>
                ))}
              </select>
            </Field>
            <Field label="Guests" name="guests" error={state.errors?.guests}>
              <select id="guests" name="guests" required defaultValue="2" className={inputClass} aria-invalid={!!state.errors?.guests} aria-describedby={state.errors?.guests ? 'guests-error' : undefined}>
                {Array.from({ length: 12 }, (_, i) => i + 1).map((n) => (
                  <option key={n} value={n} className="bg-popover">
                    {n} {n === 1 ? 'guest' : 'guests'}
                  </option>
                ))}
              </select>
            </Field>
          </div>
          <Field label="Occasion or dietary notes (optional)" name="notes" error={state.errors?.notes}>
            <textarea id="notes" name="notes" rows={3} maxLength={400} placeholder="Anniversary, nut allergy, window table…" className={cn(inputClass, 'resize-none')} aria-invalid={!!state.errors?.notes} aria-describedby={state.errors?.notes ? 'notes-error' : undefined} />
          </Field>

          <button
            type="submit"
            disabled={pending}
            className="mt-2 inline-flex items-center justify-center gap-2 rounded-full bg-primary px-8 py-4 text-xs font-semibold uppercase tracking-[0.25em] text-primary-foreground transition-transform hover:scale-[1.02] disabled:opacity-70"
          >
            {pending ? <Loader2 className="size-4 animate-spin" aria-hidden /> : <CalendarCheck className="size-4" aria-hidden />}
            {pending ? 'Checking availability' : 'Request reservation'}
          </button>

          <div aria-live="polite" className="min-h-6">
            {state.status === 'error' && <p className="text-sm text-destructive">{state.message}</p>}
            {state.status === 'success' && state.whatsappUrl && (
              <div className="animate-rise flex flex-col gap-4 rounded-2xl border border-gold/40 bg-gold/10 p-5">
                <p className="text-sm leading-relaxed text-foreground">{state.message}</p>
                <a
                  href={state.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex w-fit items-center gap-2 rounded-full border border-gold px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.2em] text-gold hover:bg-primary hover:text-primary-foreground"
                >
                  <MessageCircle className="size-4" aria-hidden />
                  Confirm on WhatsApp
                </a>
              </div>
            )}
          </div>
        </form>
      </div>
    </section>
  )
}

function Field({ label, name, error, children }: { label: string; name: string; error?: string; children: React.ReactNode }) {
  return (
    <div className="flex flex-col gap-2">
      <label htmlFor={name} className="text-[11px] uppercase tracking-[0.25em] text-muted-foreground">
        {label}
      </label>
      {children}
      {error && (
        <p id={`${name}-error`} className="text-xs text-destructive">
          {error}
        </p>
      )}
    </div>
  )
}
