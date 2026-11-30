"use client"

import {
  X, House, Menu, Logs, Search, LayoutGrid, Eye, SquarePen, Play, Calendar, Bolt, Lock, LockKeyholeOpen,
  CircleUserRound, SquareUserRound, EllipsisVertical, Camera, File, CornerDownLeft, CornerDownRight, ArrowDown,
  ArrowUp, SquareArrowOutUpRight, AtSign, ChartColumnIncreasing, Folder, Handshake, Heart, Mail, MapPinCheckInside,
  MessageSquare, Music4, Pen, Phone, ScanText, Shield, UserRoundCog, Zap, Youtube, ZoomOut, ZoomIn, Bone, PawPrint,
  Cpu, Headphones, Drum, MicVocal, SkipBack, SkipForward, VolumeOff, Volume2, Sun, Moon, Trash2, type LucideIcon,
} from "lucide-react"
import { CopyButton } from "./copy-button"

// Mismo set de íconos Lucide y mismos tamaños que en Figma.
const sizes = [
  { name: "Extra Small", px: 12 },
  { name: "Small", px: 16 },
  { name: "Medium", px: 24 },
  { name: "Large", px: 48 },
  { name: "Extra Large", px: 56 },
]

const icons: [string, LucideIcon][] = [
  ["x", X], ["house", House], ["menu", Menu], ["logs", Logs], ["search", Search], ["layout-grid", LayoutGrid],
  ["eye", Eye], ["square-pen", SquarePen], ["play", Play], ["calendar", Calendar], ["bolt", Bolt], ["lock", Lock],
  ["lock-keyhole-open", LockKeyholeOpen], ["circle-user-round", CircleUserRound], ["square-user-round", SquareUserRound],
  ["ellipsis-vertical", EllipsisVertical], ["camera", Camera], ["file", File], ["corner-down-left", CornerDownLeft],
  ["corner-down-right", CornerDownRight], ["arrow-down", ArrowDown], ["arrow-up", ArrowUp],
  ["square-arrow-out-up-right", SquareArrowOutUpRight], ["at-sign", AtSign], ["chart-column-increasing", ChartColumnIncreasing],
  ["folder", Folder], ["handshake", Handshake], ["heart", Heart], ["mail", Mail], ["map-pin-check-inside", MapPinCheckInside],
  ["message-square", MessageSquare], ["music-4", Music4], ["pen", Pen], ["phone", Phone], ["scan-text", ScanText],
  ["shield", Shield], ["user-round-cog", UserRoundCog], ["zap", Zap], ["youtube", Youtube], ["zoom-out", ZoomOut],
  ["zoom-in", ZoomIn], ["bone", Bone], ["paw-print", PawPrint], ["cpu", Cpu], ["headphones", Headphones], ["drum", Drum],
  ["mic-vocal", MicVocal], ["skip-back", SkipBack], ["skip-forward", SkipForward], ["volume-off", VolumeOff],
  ["volume-2", Volume2], ["sun", Sun], ["moon", Moon], ["trash-2", Trash2],
]

export function IconsSection() {
  return (
    <section className="space-y-6">
      <h2 className="text-xl font-semibold border-b border-[var(--color-border-primary)] pb-2">Icons</h2>
      <p className="text-sm text-[var(--color-text-secondary)]">
        Set de íconos basado en Lucide, en cinco tamaños. Toman el color de texto del contexto (color-text-primary).
      </p>

      <div className="bg-card border border-border rounded-[var(--radius-lg)] p-6 flex flex-wrap items-end gap-10">
        {sizes.map((s) => (
          <div key={s.px} className="flex flex-col items-center gap-3">
            <Search style={{ width: s.px, height: s.px }} />
            <div className="text-center">
              <p className="text-sm font-medium">{s.name}</p>
              <p className="text-xs text-[var(--color-text-secondary)]">{s.px}px</p>
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-6 sm:grid-cols-9 gap-3">
        {icons.map(([name, Icon]) => (
          <div
            key={name}
            className="group relative flex flex-col items-center gap-2 rounded-[var(--radius-md)] border border-border bg-card p-3"
            title={`lucide/${name}`}
          >
            <Icon className="size-6" />
            <p className="w-full truncate text-center text-[10px] text-[var(--color-text-secondary)]">{name}</p>
            <div className="absolute right-1 top-1 opacity-0 group-hover:opacity-100">
              <CopyButton value={name} label={name} />
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
