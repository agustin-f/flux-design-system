"use client"

import tokens from "@/tokens/flux.tokens.json"
import { CopyButton } from "./copy-button"

// Estilos de texto de Figma: H1–H5 y Body 1–3, Fira Sans Regular, interlineado 125 %.
const labels: Record<string, string> = {
  h1: "H1",
  h2: "H2",
  h3: "H3",
  h4: "H4",
  h5: "H5",
  "body-1": "Body 1",
  "body-2": "Body 2",
  "body-3": "Body 3",
}

const typeScale = Object.entries(tokens.typography.scale as Record<string, { $value: string }>).map(([key, t]) => {
  const px = parseInt(t.$value)
  const rem = (px / 16).toFixed(3).replace(/0+$/, "").replace(/\.$/, "")
  return { key, name: labels[key], px, rem: `${rem}rem` }
})

export function TypographySection() {
  return (
    <section className="space-y-6">
      <h2 className="text-xl font-semibold border-b border-[var(--color-border-primary)] pb-2">Typography</h2>

      <div className="bg-card p-4 rounded-[var(--radius-lg)] border border-border">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="text-4xl font-sans">Aa</div>
            <div>
              <p className="font-semibold">{tokens.typography["font-family"].$value}</p>
              <p className="text-sm text-[var(--color-text-secondary)]">Regular · line-height 125 %</p>
            </div>
          </div>
          <CopyButton value={tokens.typography["font-family"].$value} label="font family" />
        </div>
      </div>

      <div className="space-y-2">
        <p className="text-xs text-[var(--color-text-secondary)] uppercase tracking-wider">Base body size</p>
        <div className="bg-card p-4 rounded-[var(--radius-lg)] border border-border flex items-center justify-between">
          <p className="text-sm">1 rem = {tokens.typography.base.$value}</p>
          <CopyButton value={tokens.typography.base.$value} label="base size" />
        </div>
      </div>

      <div className="space-y-4">
        <p className="text-xs text-[var(--color-text-secondary)] uppercase tracking-wider">
          Type scale · base 16px · ratio {tokens.typography.ratio.$value}
        </p>
        <div className="space-y-4">
          {typeScale.map((item) => (
            <div
              key={item.key}
              className="flex items-baseline justify-between gap-4 border-b border-[var(--color-border-primary)] pb-3"
            >
              <p style={{ fontSize: `var(--font-size-${item.key})`, fontWeight: 400, lineHeight: "var(--line-height-base)" }}>
                {item.name}
              </p>
              <div className="flex items-center gap-2 shrink-0">
                <p className="text-xs text-[var(--color-text-secondary)]">
                  {item.px}px / {item.rem} · Regular · 125 %
                </p>
                <CopyButton value={`var(--font-size-${item.key})`} label={item.name} />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
