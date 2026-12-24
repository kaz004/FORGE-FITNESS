"use client"

import { useState } from "react"

export function ContactForm() {
  const [sent, setSent] = useState(false)

  return (
    <form
      className="grid gap-4"
      onSubmit={(event) => {
        event.preventDefault()
        event.currentTarget.reset()
        setSent(true)
      }}
    >
      <label className="grid gap-2 text-sm text-chalk-soft">
        Name
        <input className="field text-base" name="name" autoComplete="name" required />
      </label>
      <label className="grid gap-2 text-sm text-chalk-soft">
        Email
        <input className="field text-base" name="email" type="email" autoComplete="email" required />
      </label>
      <label className="grid gap-2 text-sm text-chalk-soft">
        What do you want to train for?
        <textarea className="field h-28 py-3 text-base" name="message" required />
      </label>
      <button className="btn btn-main" type="submit">
        Ask for a tour
      </button>
      <p role="status" className="min-h-5 text-sm text-chalk-soft">
        {sent && "This is a demo site, so your message was not sent."}
      </p>
    </form>
  )
}
