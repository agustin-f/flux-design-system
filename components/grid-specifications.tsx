"use client"

import tokens from "@/tokens/flux.tokens.json"
import { CopyButton } from "./copy-button"

// Grilla de Figma: desktop 12 × 65px con gutter 30px (1110px) y responsive 6 × 40px con gutter 10px (290px).
const specs = [
  { name: "Desktop", key: "desktop", ...tokens.grid.desktop },
  { name: "Responsive", key: "responsive", ...tokens.grid.responsive },
]

export function GridSpecifications() {
  return (
    <section className="space-y-8">
      <h2 className="text-xl font-semibold border-b border-[var(--color-border-primary)] pb-2">Layout Grid</h2>

      {specs.map((spec) => {
        const summary = `${spec.columns} columns — center with ${spec["column-width"]} wide columns and ${spec.gutter} gutter. This results in a ${spec.width} wide layout.`
        return (
          <div key={spec.key} className="space-y-4">
            <div className="flex items-center justify-between gap-4">
              <div>
                <h3 className="text-lg font-medium">{spec.name}</h3>
                <p className="text-sm text-[var(--color-text-secondary)]">{summary}</p>
              </div>
              <CopyButton value={summary} label={`${spec.name} grid`} />
            </div>
            <div className="bg-card border border-border p-6 rounded-[var(--radius-lg)]">
              <div
                className="mx-auto grid"
                style={{
                  // Proporciones exactas de Figma, escaladas al ancho disponible (máx. el ancho real).
                  width: "100%",
                  maxWidth: `var(--grid-${spec.key}-width)`,
                  gridTemplateColumns: `repeat(${spec.columns}, 1fr)`,
                  columnGap: `${(parseInt(spec.gutter) / parseInt(spec.width)) * 100}%`,
                }}
              >
                {Array.from({ length: spec.columns }).map((_, i) => (
                  <div key={i} className="h-32 rounded-[var(--radius-xs)] bg-[var(--mono-400)] opacity-80" />
                ))}
              </div>
            </div>
            <div className="flex items-center gap-4 text-xs text-[var(--color-text-secondary)]">
              <span>Column {spec["column-width"]}</span>
              <span>·</span>
              <span>Gutter {spec.gutter}</span>
              <span>·</span>
              <span>Width {spec.width}</span>
            </div>
          </div>
        )
      })}
    </section>
  )
}
