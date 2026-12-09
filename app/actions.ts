'use server'

import { restaurant, whatsappLink } from '@/lib/restaurant'

export type ReservationState = {
  status: 'idle' | 'error' | 'success'
  message?: string
  errors?: Partial<Record<'name' | 'phone' | 'date' | 'time' | 'guests' | 'notes', string>>
  whatsappUrl?: string
}

const TIME_SLOTS = ['17:30', '18:00', '18:30', '19:00', '19:30', '20:00', '20:30', '21:00', '21:30']

function field(formData: FormData, key: string) {
  const value = formData.get(key)
  return typeof value === 'string' ? value.trim() : ''
}

export async function submitReservation(_prev: ReservationState, formData: FormData): Promise<ReservationState> {
  const name = field(formData, 'name')
  const phone = field(formData, 'phone')
  const date = field(formData, 'date')
  const time = field(formData, 'time')
  const guests = Number(field(formData, 'guests'))
  const notes = field(formData, 'notes')

  const errors: ReservationState['errors'] = {}

  if (name.length < 2 || name.length > 80) errors.name = 'Please enter your full name.'
  if (!/^\+?[0-9\s\-()]{7,20}$/.test(phone)) errors.phone = 'Please enter a valid phone number.'

  const parsed = /^\d{4}-\d{2}-\d{2}$/.test(date) ? new Date(`${date}T12:00:00`) : null
  const today = new Date()
  today.setHours(0, 0, 0, 0)
  const max = new Date(today)
  max.setDate(max.getDate() + 120)
  if (!parsed || Number.isNaN(parsed.getTime())) errors.date = 'Please choose a date.'
  else if (parsed < today) errors.date = 'That date has already passed.'
  else if (parsed > max) errors.date = 'We take bookings up to 120 days ahead.'
  else if (parsed.getDay() === 1) errors.date = 'We are closed on Mondays.'

  if (!TIME_SLOTS.includes(time)) errors.time = 'Please choose a seating time.'
  if (!Number.isInteger(guests) || guests < 1 || guests > 12) errors.guests = 'Tables seat 1 to 12 guests.'
  if (notes.length > 400) errors.notes = 'Please keep notes under 400 characters.'

  if (Object.keys(errors).length > 0) {
    return { status: 'error', message: 'Please check the highlighted fields.', errors }
  }

  const prettyDate = parsed!.toLocaleDateString('en-GB', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' })
  const message = [
    `Reservation request — ${restaurant.name}`,
    `Name: ${name}`,
    `Phone: ${phone}`,
    `Date: ${prettyDate}`,
    `Time: ${time}`,
    `Guests: ${guests}`,
    notes ? `Notes: ${notes}` : null,
  ]
    .filter(Boolean)
    .join('\n')

  return {
    status: 'success',
    message: `Grazie, ${name.split(' ')[0]}! Send the prepared WhatsApp message and our host will confirm your table within the hour.`,
    whatsappUrl: whatsappLink(message),
  }
}
