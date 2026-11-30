"use client"

import { CopyButton } from "./copy-button"

import tokens from "@/tokens/flux.tokens.json"

// Escala tipográfica de Figma: base 16px, ratio 1.25 (Fira Sans).
const labels: Record<string, { name: string; weight: number }> = {
  "heading-1": { name: "Heading 1", weight: 700 },
  "heading-2": { name: "Heading 2", weight: 700 },
  "heading-3": { name: "Heading 3", weight: 600 },
  "subtitle-1": { name: "Subtitle 1", weight: 600 },
  "subtitle-2": { name: "Subtitle 2", weight: 500 },
  "body-1": { name: "Body 1", weight: 400 },
  "body-2": { name: "Body 2", weight: 400 },
  "body-3": { name: "Body 3", weight: 400 },
}
const typeScale = Object.entries(tokens.typography.scale as Record<string, { $value: string }>).map(([key, t]) => {
  const px = parseInt(t.$value)
  return { key, ...labels[key], px, rem: `${(px / 16).toFixed(3).replace(/0+$/, "").replace(/\.$/, "")}rem` }
})

export function TypographySection() {
  return (
    <section className="space-y-6">
      <h2 className="text-xl font-semibold border-b border-gray-700 pb-2">Typography</h2>

      {/* Font Info */}
      <div className="bg-card p-4 rounded-lg border border-border">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="text-4xl font-sans">Aa</div>
            <div>
              <p className="font-semibold">Fira Sans</p>
              <p className="text-sm text-muted-foreground">A type-system available</p>
            </div>
          </div>
          <CopyButton value="Fira Sans" label="font family" />
        </div>
      </div>

      {/* Base Body Size */}
      <div className="space-y-2">
        <p className="text-xs text-muted-foreground uppercase tracking-wider">Base Body Size</p>
        <div className="bg-card p-4 rounded-lg border border-border flex items-center justify-between">
          <p className="text-sm">1 rem = 16px</p>
          <CopyButton value="16px" label="base size" />
        </div>
      </div>

      {/* Type scale */}
      <div className="space-y-4">
        <p className="text-xs text-[var(--color-text-secondary)] uppercase tracking-wider">
          Type scale · base 16px · ratio {tokens.typography.ratio.$value}
        </p>
        <div className="space-y-4">
          {typeScale.map((item) => (
            <div key={item.key} className="flex items-baseline justify-between gap-4 border-b border-[var(--color-border-primary)] pb-3">
              <p style={{ fontSize: `var(--font-size-${item.key})`, fontWeight: item.weight, lineHeight: 1.2 }}>{item.name}</p>
              <div className="flex items-center gap-2 shrink-0">
                <p className="text-xs text-[var(--color-text-secondary)]">
                  {item.px}px / {item.rem}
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
