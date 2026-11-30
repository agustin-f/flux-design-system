"use client"

import tokens from "@/tokens/flux.tokens.json"
import { CopyButton } from "./copy-button"

// Estilos de sombra de Figma (shadow-*-light / shadow-*-dark). La variable CSS cambia sola con el modo.
const usage: Record<string, string> = {
  "shadow-sm": "Elevación sutil: inputs, chips",
  "shadow-md": "Cards",
  "shadow-lg": "Menús desplegables y modales",
  "shadow-xl": "Popovers y elementos flotantes",
}

const light = tokens.shadows.light as Record<string, { $value: string }>
const dark = tokens.shadows.dark as Record<string, { $value: string }>
const shadows = Object.keys(usage).map((name) => ({ name, light: light[name].$value, dark: dark[name].$value }))

export function ShadowsSection() {
  return (
    <section className="space-y-6">
      <h2 className="text-xl font-semibold border-b border-[var(--color-border-primary)] pb-2">Shadows</h2>
      <p className="text-sm text-[var(--color-text-secondary)]">
        Cada sombra combina un borde de 1px y una sombra difusa, con una versión para modo claro y otra para modo oscuro.
        Cambiá el tema para ver la variante correspondiente.
      </p>

      <div className="grid grid-cols-2 gap-8">
        {shadows.map((shadow) => (
          <div key={shadow.name} className="space-y-3">
            <div
              className="h-32 bg-[var(--color-bg-surface)] rounded-[var(--radius-lg)] flex items-center justify-center"
              style={{ boxShadow: `var(--${shadow.name})` }}
            >
              <p className="text-sm font-medium">{shadow.name}</p>
            </div>
            <div className="space-y-1">
              <div className="flex items-center justify-between">
                <p className="font-medium text-sm">{shadow.name}</p>
                <CopyButton value={`var(--${shadow.name})`} label={shadow.name} />
              </div>
              <p className="text-xs text-[var(--color-text-secondary)]">{usage[shadow.name]}</p>
              <p className="text-[11px] text-[var(--color-text-tertiary)] font-mono">Light: {shadow.light}</p>
              <p className="text-[11px] text-[var(--color-text-tertiary)] font-mono">Dark: {shadow.dark}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
