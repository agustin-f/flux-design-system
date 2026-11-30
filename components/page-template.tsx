"use client"

import Image from "next/image"
import { CirclePlus } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Checkbox, ProductCard, Select } from "./components-section"

// Plantilla "Page" de Figma (página "page A"): catálogo armado solo con componentes del sistema.
const menu = ["Menu item", "Menu item", "Menu item", "Menu item"]
const models = [
  "Djent 8-String",
  "Lightning Fury",
  "JazzMaster Classic",
  "Rocker Elite",
  "Bass Vortex",
  "Vintage Wave",
  "Boom Sonic",
  "Fusion Pro",
  "Flash Neon",
  "Rock Classic",
  "Storm Metal",
]
const description = "Immerse yourself in your music with the next-generation sound of DjentMaster Pro Guitars."

export function PageTemplate() {
  return (
    <section className="space-y-6">
      <div>
        <h2 className="text-xl font-semibold border-b border-[var(--color-border-primary)] pb-2">Page template</h2>
        <p className="mt-3 text-sm text-[var(--color-text-secondary)]">
          Catálogo construido solo con componentes de Flux: botones, selects, checkboxes y cards de producto. Es la misma
          pantalla que la plantilla de Figma y responde al modo claro u oscuro.
        </p>
      </div>

      {/* Marco de navegador */}
      <div className="overflow-hidden rounded-[var(--radius-xl)] border border-border shadow-[var(--shadow-xl)]">
        <div className="flex items-center gap-2 border-b border-border bg-[var(--color-bg-surface)] px-4 py-3">
          <span className="size-3 rounded-full bg-[#FF5F57]" />
          <span className="size-3 rounded-full bg-[#FEBC2E]" />
          <span className="size-3 rounded-full bg-[#28C840]" />
          <span className="ml-3 rounded-[var(--radius-sm)] bg-[var(--color-bg-page)] px-3 py-1 text-xs text-[var(--color-text-tertiary)]">
            flux-store.app/guitars
          </span>
        </div>

        <div className="bg-[var(--color-bg-page)]">
          {/* Header */}
          <header className="flex items-center gap-4 sm:gap-8 bg-[var(--color-bg-surface)] px-6 py-4 lg:px-10">
            <Image src="/images/bg-logo.png" alt="Flux" width={56} height={56} className="size-14 scale-150" />
            <nav className="hidden flex-1 items-center gap-10 md:flex">
              {menu.map((m, i) => (
                <a key={i} href="#template" className="text-base text-[var(--color-text-primary)] hover:underline">
                  {m}
                </a>
              ))}
            </nav>
            <div className="ml-auto flex items-center gap-4 sm:gap-8">
              <a href="#template" className="whitespace-nowrap text-base text-[var(--color-text-primary)]">
                Sign In
              </a>
              <Button size="sm">
                Button CTA <CirclePlus />
              </Button>
            </div>
          </header>

          {/* Contenido */}
          <div className="flex flex-col gap-8 p-6 lg:flex-row lg:p-10">
            <aside className="flex w-full shrink-0 flex-col gap-9 lg:w-[254px]">
              <div className="flex flex-col gap-9">
                <Select placeholder="Choose a guitar." options={["Electric", "Acoustic", "Bass"]} className="max-w-none" />
                <Select placeholder="Choose a model" options={models} className="max-w-none" />
              </div>
              <div className="flex flex-col gap-4">
                {models.map((m, i) => (
                  <Checkbox key={m} initial={i === 0 ? "checked" : "unchecked"} label={m} />
                ))}
              </div>
            </aside>

            <div className="grid flex-1 grid-cols-[repeat(auto-fill,minmax(280px,1fr))] content-start gap-8">
              {Array.from({ length: 6 }).map((_, i) => (
                <ProductCard key={i} description={description} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
