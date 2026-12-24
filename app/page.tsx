import { Barbell, type Plate } from "@/components/barbell"
import { ClassBoard } from "@/components/class-board"
import { ContactForm } from "@/components/contact-form"

const NAV = [
  ["Classes", "#classes"],
  ["Memberships", "#plans"],
  ["The gym", "#features"],
  ["Busy times", "#stats"],
  ["Contact", "#contact"],
]

const PLANS: { name: string; price: number; load: Plate[]; intro: string; features: string[] }[] = [
  {
    name: "Basic",
    price: 29,
    load: ["green"],
    intro: "The floor, whenever you want it",
    features: ["Gym equipment", "Locker room", "First fitness assessment", "Mobile app"],
  },
  {
    name: "Premium",
    price: 59,
    load: ["yellow", "green"],
    intro: "Everything in Basic, plus classes",
    features: ["Unlimited group classes", "Personal trainer consultation", "Nutrition guidance", "2 guest passes a month"],
  },
  {
    name: "Elite",
    price: 99,
    load: ["red", "blue", "yellow", "green"],
    intro: "Everything in Premium, plus a coach",
    features: ["Unlimited personal training", "Meal planning", "Recovery suite", "Priority class booking"],
  },
]

const FEATURES = [
  ["Equipment", "Racks, platforms and machines, serviced on a schedule so nothing sits broken."],
  ["Trainers", "Certified coaches who write your programme and check your form."],
  ["Schedule", "Classes from early morning to evening, so training fits around work."],
  ["Progress", "Log your lifts and see them add up week by week."],
  ["Group classes", "Yoga, HIIT, spin and strength in small groups."],
  ["Recovery", "Massage chairs, stretching space and somewhere quiet to sit."],
]

const BUSY = [
  ["Morning", 82],
  ["Afternoon", 65],
  ["Peak, 5 to 7 pm", 94],
  ["Evening", 78],
] as const

const MEMBERS = [
  ["Sarah Johnson", "Lost 25 lb in 4 months", "The trainers are incredible, and people here actually talk to each other."],
  ["Mike Rodriguez", "Added 40 lb to his bench", "Good equipment and a programme that makes sense. I have never felt stronger."],
  ["Emily Chen", "Gained 8 lb of muscle", "There is always a class that fits my day, so I keep turning up."],
]

export default function Home() {
  return (
    <>
      <header className="sticky top-0 z-10 border-b border-chalk/10 bg-iron">
        <div className="wrap flex h-16 items-center justify-between gap-6">
          <a href="#top" className="font-display text-xl font-semibold">
            Forge Fitness
          </a>
          <nav aria-label="Main" className="hidden gap-6 text-[15px] text-chalk-soft md:flex">
            {NAV.map(([label, href]) => (
              <a key={href} href={href} className="transition-colors duration-150 hover:text-chalk">
                {label}
              </a>
            ))}
          </nav>
          <a href="#plans" className="inline-flex h-10 items-center rounded-lg bg-steel px-4 text-[15px] font-medium transition-colors duration-150 hover:bg-steel-light">
            Join
          </a>
        </div>
      </header>

      <main id="top">
        <section className="relative overflow-hidden">
          <div className="wrap grid items-center gap-8 py-12 md:min-h-[600px] md:grid-cols-2 md:py-16">
            <div>
              <h1 className="text-[44px] leading-[1.02] sm:text-6xl lg:text-7xl">Put more on the bar than last month</h1>
              <p className="mt-5 max-w-md text-lg text-chalk-soft">
                Free weights, small classes and coaches who know your numbers. Memberships start at $29 a month.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <a href="#plans" className="btn btn-main">
                  Compare memberships
                </a>
                <a href="#classes" className="btn btn-quiet">
                  See today's classes
                </a>
              </div>
            </div>
            <Barbell
              load={["red", "red", "blue", "yellow", "green"]}
              label="One end of a barbell loaded with red, blue, yellow and green plates"
              className="-ml-5 w-[calc(100%+2.5rem)] md:ml-0 md:w-[118%]"
            />
          </div>
        </section>

        <section id="classes" className="wrap pb-20 md:pb-28">
          <ClassBoard />
        </section>

        <section id="plans" className="wrap pb-20 md:pb-28">
          <h2 className="text-4xl md:text-5xl">Pick your load</h2>
          <p className="mt-3 max-w-lg text-chalk-soft">Pay monthly, change or cancel any time.</p>
          <ul className="mt-10 grid gap-4 md:grid-cols-3">
            {PLANS.map((plan) => (
              <li key={plan.name} className="flex flex-col overflow-hidden rounded-2xl bg-plate p-6">
                <Barbell load={plan.load} className="-ml-6 mb-5 h-28 w-auto self-start" />
                <h3 className="text-2xl">{plan.name}</h3>
                <p className="mt-1 text-chalk-soft">{plan.intro}</p>
                <p className="mt-5 font-display text-5xl font-semibold tabular-nums">
                  ${plan.price}
                  <span className="ml-2 font-sans text-base font-normal text-chalk-soft">a month</span>
                </p>
                <ul className="mb-8 mt-5 grid gap-2 text-chalk-soft">
                  {plan.features.map((feature) => (
                    <li key={feature}>{feature}</li>
                  ))}
                </ul>
                <a href="#contact" className={`btn mt-auto ${plan.name === "Premium" ? "btn-main" : "btn-quiet"}`}>
                  Choose {plan.name}
                </a>
              </li>
            ))}
          </ul>
        </section>

        <section id="features" className="border-y border-chalk/10 bg-plate">
          <div className="wrap grid gap-10 py-20 md:grid-cols-[1fr_2fr] md:py-28">
            <h2 className="text-4xl md:text-5xl">What is in the building</h2>
            <dl className="grid gap-x-12 gap-y-8 sm:grid-cols-2">
              {FEATURES.map(([title, text]) => (
                <div key={title}>
                  <dt className="font-display text-xl font-semibold">{title}</dt>
                  <dd className="mt-2 text-chalk-soft">{text}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        <section id="stats" className="wrap grid gap-12 py-20 md:grid-cols-[2fr_1fr] md:py-28">
          <div>
            <h2 className="text-4xl md:text-5xl">Afternoons are quietest</h2>
            <p className="mt-3 text-chalk-soft">Share of equipment in use, by time of day</p>
            <ul className="mt-8 grid gap-5">
              {BUSY.map(([when, share]) => (
                <li key={when}>
                  <div className="mb-2 flex justify-between">
                    <span>{when}</span>
                    <span className="tabular-nums text-chalk-soft">{share}%</span>
                  </div>
                  <div className="h-3 rounded bg-steel">
                    <div className={`h-3 rounded ${share === 65 ? "bg-red" : "bg-chalk-dim"}`} style={{ width: `${share}%` }} />
                  </div>
                </li>
              ))}
            </ul>
          </div>
          <dl className="grid content-end gap-8">
            <div>
              <dt className="text-chalk-soft">Active members</dt>
              <dd className="font-display text-5xl font-semibold tabular-nums">2,847</dd>
              <dd className="mt-1 text-sm text-chalk-soft">193 more than last week</dd>
            </div>
            <div>
              <dt className="text-chalk-soft">Classes this month</dt>
              <dd className="font-display text-5xl font-semibold tabular-nums">486</dd>
            </div>
          </dl>
        </section>

        <section id="testimonials" className="wrap pb-20 md:pb-28">
          <h2 className="text-4xl md:text-5xl">What members say</h2>
          <ul className="mt-8 divide-y divide-chalk/10 border-y border-chalk/10">
            {MEMBERS.map(([name, result, quote]) => (
              <li key={name} className="grid gap-2 py-6 md:grid-cols-[1fr_2fr] md:gap-8">
                <div>
                  <p className="font-display text-2xl font-semibold">{result}</p>
                  <p className="text-chalk-soft">{name}</p>
                </div>
                <blockquote className="text-lg">{quote}</blockquote>
              </li>
            ))}
          </ul>
        </section>

        <section id="contact" className="border-t border-chalk/10 bg-plate">
          <div className="wrap grid gap-10 py-20 md:grid-cols-2 md:py-28">
            <div>
              <h2 className="text-4xl md:text-5xl">Come and see it first</h2>
              <p className="mt-4 max-w-md text-lg text-chalk-soft">
                Tell us what you want to train for. A coach will show you round and suggest where to start.
              </p>
            </div>
            <ContactForm />
          </div>
        </section>
      </main>

      <footer className="wrap flex flex-wrap justify-between gap-x-8 gap-y-2 py-8 text-sm text-chalk-soft">
        <p>Forge Fitness is a demo. The gym, members and figures are made up.</p>
        <p>
          Built by{" "}
          <a className="text-chalk underline underline-offset-4" href="https://github.com/kaz004">
            Kavyansh Singh
          </a>
        </p>
      </footer>
    </>
  )
}
