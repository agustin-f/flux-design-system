"use client"

import tokens from "@/tokens/flux.tokens.json"
import { CopyButton } from "./copy-button"

// Escala de espaciado exportada desde Figma (Spacing/spacing-*).
const spacings = Object.entries(tokens.primitives.spacing as Record<string, { $value: string }>).map(([name, t]) => ({
  name,
  value: t.$value,
}))

export function SizesAndSpacings() {
  return (
    <section className="space-y-6">
      <h2 className="text-xl font-semibold border-b border-[var(--color-border-primary)] pb-2">Sizes & spacings</h2>
      <p className="text-sm text-[var(--color-text-secondary)]">
        Spacing scale based on a 4px grid, used for margins, paddings and gaps between components. Values come from the Figma
        variables.
      </p>

      <div className="space-y-3">
        {spacings.map((spacing) => (
          <div key={spacing.name} className="flex items-center gap-4">
            <div className="w-28 text-sm text-[var(--color-text-secondary)]">
              {spacing.name} · {spacing.value}
            </div>
            <div
              className="flex-1 rounded-[var(--radius-xs)] bg-[var(--mono-300)]"
              style={{ height: `var(--${spacing.name})`, maxWidth: "100%" }}
            />
            <CopyButton value={`var(--${spacing.name})`} label={spacing.name} />
          </div>
        ))}
      </div>
    </section>
  )
}
