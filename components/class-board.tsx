"use client"

import { useState } from "react"
import { PLATES, type Plate } from "./barbell"

const LEVELS: Record<string, Plate> = { Beginner: "green", Intermediate: "yellow", Advanced: "red" }

const CLASSES = [
  { name: "HIIT bootcamp", coach: "Jake Martinez", time: "6:00 am", minutes: 45, level: "Advanced", spots: 3 },
  { name: "Yoga flow", coach: "Lisa Thompson", time: "9:00 am", minutes: 60, level: "Beginner", spots: 8 },
  { name: "Strength training", coach: "Marcus Johnson", time: "12:00 pm", minutes: 50, level: "Intermediate", spots: 5 },
  { name: "Spin", coach: "Amanda Davis", time: "6:30 pm", minutes: 45, level: "Intermediate", spots: 2 },
]

export function ClassBoard() {
  const [booked, setBooked] = useState<string[]>([])
  const toggle = (name: string) =>
    setBooked((list) => (list.includes(name) ? list.filter((n) => n !== name) : [...list, name]))

  return (
    <div className="rounded-2xl bg-plate p-5 sm:p-6">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-x-6 gap-y-2">
        <h2 className="text-2xl">Today's classes</h2>
        <ul className="flex gap-4 text-sm text-chalk-soft">
          {Object.entries(LEVELS).map(([level, plate]) => (
            <li key={level} className="flex items-center gap-2">
              <span className="h-3 w-1.5 rounded-sm" style={{ background: PLATES[plate].light }} />
              {level}
            </li>
          ))}
        </ul>
      </div>
      <ul className="divide-y divide-chalk/10">
        {CLASSES.map((c) => {
          const mine = booked.includes(c.name)
          const left = c.spots - (mine ? 1 : 0)
          return (
            <li key={c.name} className="grid grid-cols-[6px_1fr_auto] items-center gap-4 py-4 sm:grid-cols-[6px_88px_1fr_auto_auto]">
              <span className="h-10 rounded-sm" style={{ background: PLATES[LEVELS[c.level]].light }} aria-hidden />
              <span className="hidden tabular-nums text-chalk-soft sm:block">{c.time}</span>
              <div>
                <p className="font-medium">{c.name}</p>
                <p className="text-sm text-chalk-soft">
                  <span className="sm:hidden">{c.time}, </span>
                  {c.minutes} min with {c.coach}
                  <span className="sr-only">, {c.level}</span>
                </p>
              </div>
              <span className="hidden text-sm tabular-nums text-chalk-soft sm:block">{left} left</span>
              <button
                type="button"
                aria-pressed={mine}
                aria-label={`${mine ? "Cancel" : "Book"} ${c.name}`}
                onClick={() => toggle(c.name)}
                className={`h-11 w-24 rounded-lg text-sm font-medium transition-colors duration-150 ${mine ? "bg-chalk text-iron" : "bg-steel hover:bg-steel-light"}`}
              >
                {mine ? "Booked" : "Book"}
              </button>
            </li>
          )
        })}
      </ul>
    </div>
  )
}
