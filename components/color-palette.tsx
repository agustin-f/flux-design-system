"use client"

import tokens from "@/tokens/flux.tokens.json"
import { CopyButton } from "./copy-button"

// Todos los valores salen de tokens/flux.tokens.json (exportado desde Figma).
const primitives = tokens.primitives.color as Record<string, { $value: string }>
const swatches = (prefix: string) =>
  Object.entries(primitives)
    .filter(([name]) => name.startsWith(prefix) && !name.endsWith("-alt"))
    .map(([name, t]) => ({ name, hex: t.$value }))

const monoColors = swatches("mono-")
const grayColors = swatches("gray-")

// "{color.mono-200}" → { ref: "mono-200", hex: "#B0C7FF" }
const resolve = (value: string) => {
  const match = value.match(/^\{color\.([\w-]+)\}$/)
  return match ? { ref: match[1], hex: primitives[match[1]].$value } : { ref: null, hex: value }
}

const themeLight = tokens.themes.light as Record<string, { $value: string }>
const themeDark = tokens.themes.dark as Record<string, { $value: string }>
const themeTokens = Object.keys(themeLight).map((name) => ({
  name,
  light: resolve(themeLight[name].$value),
  dark: resolve(themeDark[name].$value),
}))

const gradient = tokens.primitives.gradient.accent.$value.replace(/\{color\.([\w-]+)\}/g, (_, n) => primitives[n].$value)

function Swatch({ name, hex }: { name: string; hex: string }) {
  return (
    <div className="space-y-2">
      <div className="h-20 rounded-[var(--radius-md)] border border-[var(--color-border-primary)]" style={{ backgroundColor: hex }} />
      <div className="text-xs flex items-center justify-between">
        <div>
          <p className="font-medium">{name}</p>
          <p className="text-[var(--color-text-secondary)]">{hex}</p>
        </div>
        <CopyButton value={hex} label={name} />
      </div>
    </div>
  )
}

export function ColorPalette() {
  return (
    <section className="space-y-8">
      <h2 className="text-xl font-semibold border-b border-[var(--color-border-primary)] pb-2">Colours</h2>

      <div className="space-y-4">
        <h3 className="text-lg font-medium">Monocromos · primitivos</h3>
        <div className="grid grid-cols-5 gap-4">
          {monoColors.map((c) => (
            <Swatch key={c.name} {...c} />
          ))}
        </div>
      </div>

      <div className="space-y-4">
        <h3 className="text-lg font-medium">Gradient</h3>
        <div className="h-20 rounded-[var(--radius-md)]" style={{ background: gradient }} />
        <div className="flex items-center justify-between">
          <p className="text-xs text-[var(--color-text-secondary)]">gradient-accent · mono-400 → #CE4F51</p>
          <CopyButton value={gradient} label="gradient" />
        </div>
      </div>

      <div className="space-y-4">
        <h3 className="text-lg font-medium">Gray · primitivos</h3>
        <div className="grid grid-cols-4 gap-4">
          {grayColors.map((c) => (
            <Swatch key={c.name} {...c} />
          ))}
        </div>
      </div>

      <div className="space-y-4">
        <h3 className="text-lg font-medium">Tokens de tema · Light / Dark</h3>
        <p className="text-sm text-[var(--color-text-secondary)]">
          Los componentes solo usan estos tokens. Cada uno apunta a un primitivo distinto según el modo.
        </p>
        <div className="rounded-[var(--radius-lg)] border border-[var(--color-border-primary)] overflow-hidden">
          {themeTokens.map((t) => (
            <div
              key={t.name}
              className="grid grid-cols-[1.4fr_1fr_1fr] items-center gap-4 px-4 py-3 border-b border-[var(--color-border-primary)] last:border-b-0 text-sm"
            >
              <div className="flex items-center gap-2">
                <code className="font-medium">{t.name}</code>
                <CopyButton value={`var(--${t.name})`} label={t.name} />
              </div>
              {[t.light, t.dark].map((v, i) => (
                <div key={i} className="flex items-center gap-2">
                  <span className="size-5 rounded-[var(--radius-sm)] border border-[var(--color-border-primary)]" style={{ backgroundColor: v.hex }} />
                  <span className="text-[var(--color-text-secondary)]">
                    {i === 0 ? "Light" : "Dark"}: {v.ref ?? v.hex}
                  </span>
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
