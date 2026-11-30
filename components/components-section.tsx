"use client"

import { useState } from "react"
import { Check, ChevronDown, ChevronUp, CirclePlus, Heart, Minus, Twitter } from "lucide-react"
import { Button } from "@/components/ui/button"
import { CopyButton } from "./copy-button"
import { AppleIcon, FacebookIcon, GoogleIcon } from "./social-icons"
import { cn } from "@/lib/utils"

// Componentes equivalentes a la sección "Components" de Figma / Behance:
// Buttons + Social buttons · Inputs (select, checkbox, radio) · Cards de producto.

const buttonCode = `import { Button } from "@/components/ui/button"

<Button variant="primary" size="md">Button CTA</Button>
<Button variant="secondary">Button CTA</Button>
<Button variant="tertiary">Button CTA</Button>
<Button variant="active">Button CTA</Button>   // estado active
<Button disabled>Button CTA</Button>           // estado disabled`

const selectCode = `<Select
  placeholder="Select a guitar member."
  options={["Mason Carter", "Ella Monroe", "Sophie Blake", ...]}
/>

<Checkbox state="checked" label="Label" />
<Radio checked label="Label" />`

const cardCode = `<ProductCard
  image="/images/guitar.jpg"
  category="Extra Bass"
  title="Djent 8-String Guitar"
  price="$100"
  description="Immerse yourself in your music..."
  liked={false}
  selected={false}
/>`

function CodeBlock({ code, label }: { code: string; label: string }) {
  return (
    <div className="bg-code-block border border-border rounded-[var(--radius-lg)] p-4 relative">
      <div className="absolute top-3 right-3">
        <CopyButton value={code} label={label} />
      </div>
      <pre className="text-xs overflow-x-auto">
        <code>{code}</code>
      </pre>
    </div>
  )
}

function SubTitle({ children }: { children: React.ReactNode }) {
  return <h3 className="text-sm font-semibold uppercase tracking-wider">{children}</h3>
}

/* ---------- Social buttons ---------- */
const socialBase =
  "inline-flex items-center gap-3 px-4 py-2.5 text-base shadow-[var(--shadow-xs)] transition-opacity hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-border-primary)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--color-bg-page)]"

const socials = [
  { label: "Google", Icon: GoogleIcon, className: "bg-[var(--color-bg-surface)] text-[var(--color-text-primary)] rounded-[var(--radius-sm)]" },
  { label: "Facebook", Icon: FacebookIcon, className: "bg-[#1877F2] text-white rounded-[var(--radius-sm)]" },
  { label: "Apple", Icon: AppleIcon, className: "bg-[var(--gray-900)] text-[var(--mono-50)] rounded-[var(--radius-sm)]" },
  { label: "Twitter", Icon: (p: { className?: string }) => <Twitter {...p} fill="currentColor" />, className: "bg-[#1DA1F2] text-white rounded-[var(--radius-md)]" },
]

/* ---------- Select ---------- */
const members = ["Mason Carter", "Ella Monroe", "Sophie Blake", "Liam Foster", "Chloe Hayes", "Aiden Brooks", "Zoe Parker"]

export function Select({
  defaultOpen = false,
  defaultValue,
  placeholder = "Select a guitar member.",
  options = members,
  className,
}: {
  defaultOpen?: boolean
  defaultValue?: string
  placeholder?: string
  options?: string[]
  className?: string
}) {
  const [open, setOpen] = useState(defaultOpen)
  const [value, setValue] = useState<string | undefined>(defaultValue)
  return (
    <div className={cn("relative w-full max-w-[320px]", className)}>
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        className={cn(
          "flex w-full items-center justify-between gap-2 rounded-[var(--radius-md)] border bg-[var(--color-bg-surface)] px-3.5 py-2.5 text-base shadow-[var(--shadow-xs)] outline-none",
          open ? "border-[var(--mono-500)]" : "border-[var(--color-bg-surface)]",
          "focus-visible:ring-2 focus-visible:ring-[var(--color-border-primary)]",
        )}
      >
        <span className={value ? "text-[var(--mono-500)]" : "text-[var(--color-text-tertiary)]"}>
          {value ?? placeholder}
        </span>
        {open ? (
          <ChevronUp className="size-5 text-[var(--color-bg-primary)]" />
        ) : (
          <ChevronDown className="size-5 text-[var(--color-bg-primary)]" />
        )}
      </button>
      {open && (
        <ul
          role="listbox"
          className="absolute z-10 mt-1.5 w-full rounded-[var(--radius-md)] bg-[var(--color-bg-surface)] py-1 shadow-[var(--shadow-lg)]"
        >
          {options.map((m) => (
            <li key={m}>
              <button
                type="button"
                role="option"
                aria-selected={value === m}
                onClick={() => {
                  setValue(m)
                  setOpen(false)
                }}
                className="flex w-full items-center justify-between px-3.5 py-2 text-sm text-[var(--mono-500)] hover:bg-[var(--color-bg-tertiary)]"
              >
                {m}
                {value === m && <Check className="size-4" />}
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}

/* ---------- Checkbox & Radio ---------- */
type CheckState = "unchecked" | "checked" | "indeterminate"

export function Checkbox({ initial, label }: { initial: CheckState; label: string }) {
  const [state, setState] = useState<CheckState>(initial)
  const on = state !== "unchecked"
  return (
    <label className="inline-flex cursor-pointer items-center gap-2 text-xs">
      <button
        type="button"
        role="checkbox"
        aria-checked={state === "indeterminate" ? "mixed" : on}
        onClick={() => setState(on ? "unchecked" : "checked")}
        className={cn(
          "flex size-4 items-center justify-center rounded-[var(--radius-sm)] border border-[var(--mono-500)]",
          on ? "bg-[var(--mono-500)] text-white" : "bg-[var(--color-bg-surface)]",
        )}
      >
        {state === "checked" && <Check className="size-3" strokeWidth={3} />}
        {state === "indeterminate" && <Minus className="size-3" strokeWidth={3} />}
      </button>
      {label}
    </label>
  )
}

function RadioGroup() {
  const [value, setValue] = useState("b")
  return (
    <div role="radiogroup" className="flex items-center gap-6">
      {["a", "b"].map((v) => (
        <label key={v} className="inline-flex cursor-pointer items-center gap-2 text-xs">
          <button
            type="button"
            role="radio"
            aria-checked={value === v}
            onClick={() => setValue(v)}
            className="flex size-4 items-center justify-center rounded-full border border-[var(--mono-500)] bg-[var(--color-bg-surface)]"
          >
            {value === v && <span className="size-2 rounded-full bg-[var(--mono-500)]" />}
          </button>
          Label
        </label>
      ))}
    </div>
  )
}

/* ---------- Product card ---------- */
export function ProductCard({
  selected = false,
  liked: likedInitial = false,
  layout = "vertical",
  description = "Immerse yourself in your music with the cutting-edge sound isolation of the DjentMaster Pro guitars.",
}: {
  selected?: boolean
  liked?: boolean
  layout?: "vertical" | "wide"
  description?: string
}) {
  const [liked, setLiked] = useState(likedInitial)
  return (
    <article
      className={cn(
        "flex flex-col gap-5 rounded-[var(--radius-lg)] bg-[var(--color-bg-surface)] p-5 shadow-[var(--shadow-md)]",
        selected && "outline outline-[1.5px] outline-[var(--mono-500)]",
      )}
    >
      <div className="relative h-[186px] overflow-hidden rounded-[var(--radius-sm)] bg-[var(--gray-1000)]">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/images/guitar.jpg"
          alt="Guitarra de 8 cuerdas"
          className={cn("h-full w-full object-cover", layout === "wide" ? "object-[center_60%] scale-125" : "object-center")}
        />
        <button
          type="button"
          aria-label={liked ? "Quitar de favoritos" : "Agregar a favoritos"}
          aria-pressed={liked}
          onClick={() => setLiked((l) => !l)}
          className="absolute right-2 top-2 flex size-9 items-center justify-center rounded-full border-[0.5px] border-[var(--color-border-secondary)] bg-[var(--color-bg-surface)]"
        >
          <Heart className={cn("size-6", liked ? "fill-[var(--mono-500)] text-[var(--mono-500)]" : "text-[var(--color-text-primary)]")} />
        </button>
      </div>
      <div className="flex flex-col gap-3">
        <div className="flex items-start justify-between gap-1">
          <div>
            <p className="text-[13px] text-[var(--mono-700)]">Extra Bass</p>
            <p className="text-xl font-bold text-[var(--mono-500)]">Djent 8-String Guitar</p>
          </div>
          <p className="text-[25px] font-bold text-[var(--color-text-primary)]">$100</p>
        </div>
        <p className="text-base text-[var(--color-text-primary)]">{description}</p>
        <Button variant="secondary" className="w-full">
          Button CTA <CirclePlus />
        </Button>
      </div>
    </article>
  )
}

export function ComponentsSection() {
  return (
    <section className="space-y-14">
      <div>
        <h2 className="text-2xl font-semibold mb-2">Components</h2>
        <p className="text-[var(--color-text-secondary)]">
          Componentes construidos con los tokens del sistema, iguales a los de Figma.
        </p>
      </div>

      {/* Buttons */}
      <div className="space-y-6">
        <SubTitle>Buttons</SubTitle>
        <div className="grid gap-6 lg:grid-cols-[1fr_auto]">
          <div className="bg-card border border-border rounded-[var(--radius-lg)] p-6 space-y-6">
            {(["primary", "secondary", "tertiary"] as const).map((variant) => (
              <div key={variant} className="space-y-3">
                <p className="text-xs font-medium capitalize text-[var(--color-text-secondary)]">{variant}</p>
                {(["default", "active", "disabled"] as const).map((state) => (
                  <div key={state} className="flex flex-wrap items-center gap-4">
                    {(["sm", "md", "lg"] as const).map((size) => (
                      <Button
                        key={size}
                        size={size}
                        variant={variant}
                        disabled={state === "disabled"}
                        className={state === "active" ? "border-2 border-[var(--color-border-primary)]" : undefined}
                      >
                        Button CTA <CirclePlus />
                      </Button>
                    ))}
                  </div>
                ))}
              </div>
            ))}
          </div>

          <div className="space-y-6">
            <div className="flex w-[342px] flex-col gap-3 rounded-[var(--radius-lg)] border border-border bg-card p-5">
              {socials.map(({ label, Icon, className }) => (
                <button key={label} type="button" className={cn(socialBase, className, "justify-center")}>
                  <Icon className="size-6" />
                  Sign in with {label}
                </button>
              ))}
            </div>
            <div className="flex w-[342px] gap-3 rounded-[var(--radius-lg)] border border-border bg-card p-5">
              {socials.slice(0, 3).map(({ label, Icon, className }) => (
                <button key={label} type="button" aria-label={`Sign in with ${label}`} className={cn(socialBase, className, "flex-1 justify-center")}>
                  <Icon className="size-6" />
                </button>
              ))}
            </div>
          </div>
        </div>
        <CodeBlock code={buttonCode} label="button code" />
      </div>

      {/* Inputs */}
      <div className="space-y-6">
        <SubTitle>Inputs</SubTitle>
        <div className="bg-card border border-border rounded-[var(--radius-lg)] p-6 space-y-8">
          <div className="grid gap-6 md:grid-cols-3 items-start min-h-[340px]">
            <Select />
            <Select defaultValue="Liam Foster" />
            <Select defaultOpen defaultValue="Ella Monroe" />
          </div>
          <div className="grid gap-6 md:grid-cols-2">
            <div className="flex items-center gap-6 rounded-[var(--radius-md)] border border-border p-5">
              <Checkbox initial="unchecked" label="Label" />
              <Checkbox initial="checked" label="Label" />
              <Checkbox initial="indeterminate" label="Label" />
            </div>
            <div className="flex items-center rounded-[var(--radius-md)] border border-border p-5">
              <RadioGroup />
            </div>
          </div>
        </div>
        <CodeBlock code={selectCode} label="inputs code" />
      </div>

      {/* Cards */}
      <div className="space-y-6">
        <SubTitle>Cards</SubTitle>
        <div className="grid gap-6 md:grid-cols-3">
          <ProductCard />
          <ProductCard selected />
          <ProductCard liked />
        </div>
        <div className="grid gap-6 md:grid-cols-2">
          <ProductCard description="Immerse yourself in your music with the next-generation sound of DjentMaster Pro Guitars." />
          <ProductCard selected description="Immerse yourself in your music with the next-generation sound of DjentMaster Pro Guitars." />
        </div>
        <ProductCard layout="wide" liked />
        <CodeBlock code={cardCode} label="card code" />
      </div>
    </section>
  )
}
