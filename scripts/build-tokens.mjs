// Genera app/tokens.css a partir de tokens/flux.tokens.json (exportado desde Figma).
// Se ejecuta solo antes de cada build (npm run build → prebuild) o a mano con `npm run tokens`.
import { readFileSync, writeFileSync } from "node:fs"
import { fileURLToPath } from "node:url"
import { dirname, join } from "node:path"

const root = join(dirname(fileURLToPath(import.meta.url)), "..")
const tokens = JSON.parse(readFileSync(join(root, "tokens/flux.tokens.json"), "utf8"))

// "{color.mono-200}" → "var(--mono-200)"
const toCss = (value) => String(value).replace(/\{color\.([\w-]+)\}/g, "var(--$1)")

const lines = []
const block = (selector, entries) => {
  lines.push(`${selector} {`)
  for (const [name, value] of entries) lines.push(`  --${name}: ${value};`)
  lines.push("}", "")
}

const { primitives, themes, typography, shadows, grid } = tokens

block(":root", [
  ...Object.entries(primitives.color).map(([k, t]) => [k, t.$value]),
  ...Object.entries(primitives.spacing).map(([k, t]) => [k, t.$value]),
  ...Object.entries(primitives.radius).map(([k, t]) => [k, t.$value]),
  ["gradient-accent", toCss(primitives.gradient.accent.$value)],
  ["font-family-base", `"${typography["font-family"].$value}"`],
  ["font-size-base", typography.base.$value],
  ["line-height-base", typography["line-height"].$value],
  ...Object.entries(typography.scale).map(([k, t]) => [`font-size-${k}`, t.$value]),
  ...Object.entries(grid).flatMap(([bp, g]) => Object.entries(g).map(([k, v]) => [`grid-${bp}-${k}`, v])),
  // Tema claro por defecto
  ...Object.entries(themes.light).map(([k, t]) => [k, toCss(t.$value)]),
  ...Object.entries(shadows.light).map(([k, t]) => [k, t.$value]),
])

block(".dark", [
  ...Object.entries(themes.dark).map(([k, t]) => [k, toCss(t.$value)]),
  ...Object.entries(shadows.dark).map(([k, t]) => [k, t.$value]),
])

const header = `/* Flux Design System v${tokens.version} — archivo generado por scripts/build-tokens.mjs.\n   No editar a mano: la fuente es tokens/flux.tokens.json (exportado desde Figma). */\n\n`
writeFileSync(join(root, "app/tokens.css"), header + lines.join("\n"))
console.log("✓ app/tokens.css generado desde tokens/flux.tokens.json")
