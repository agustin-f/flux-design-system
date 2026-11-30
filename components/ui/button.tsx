import * as React from 'react'
import { Slot } from '@radix-ui/react-slot'
import { cva, type VariantProps } from 'class-variance-authority'

import { cn } from '@/lib/utils'

// Button de Flux: mismas variantes, tamaños y tokens que el componente de Figma.
// Fondo: color-bg-{primary|secondary|tertiary} · Texto/ícono: color-text-primary
// Radio: radius-md · Padding: spacing-xl horizontal, spacing-l / spacing-m vertical
// Estados v2: hover → color-bg-secondary · focus → anillo 2px color-border-primary con 2px de separación
const buttonVariants = cva(
  "inline-flex items-center justify-center gap-[10px] whitespace-nowrap rounded-[var(--radius-md)] font-normal transition-colors cursor-pointer disabled:pointer-events-none disabled:opacity-70 [&_svg]:pointer-events-none [&_svg:not([class*='size-'])]:size-5 shrink-0 [&_svg]:shrink-0 outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-border-primary)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--color-bg-page)] aria-invalid:ring-destructive/40",
  {
    variants: {
      variant: {
        // 'default' se mantiene como alias de primary para los componentes de shadcn
        default:
          'bg-[var(--color-bg-primary)] text-[var(--color-text-primary)] hover:bg-[var(--color-bg-secondary)]',
        primary:
          'bg-[var(--color-bg-primary)] text-[var(--color-text-primary)] hover:bg-[var(--color-bg-secondary)]',
        secondary:
          'bg-[var(--color-bg-secondary)] text-[var(--color-text-primary)] hover:bg-[var(--color-bg-primary)]',
        tertiary:
          'bg-[var(--color-bg-tertiary)] text-[var(--color-text-primary)] hover:bg-[var(--color-bg-secondary)]',
        active:
          'bg-[var(--color-bg-primary)] text-[var(--color-text-primary)] border-2 border-[var(--color-border-primary)]',
        outline:
          'border border-[var(--color-border-primary)] bg-transparent text-[var(--color-text-primary)] hover:bg-[var(--color-bg-tertiary)]',
        ghost: 'text-[var(--color-text-primary)] hover:bg-[var(--color-bg-tertiary)]',
        destructive: 'bg-destructive text-white hover:bg-destructive/90',
        link: 'text-[var(--color-text-primary)] underline-offset-4 hover:underline',
      },
      size: {
        sm: 'px-[var(--spacing-xl)] py-[var(--spacing-m)] text-[13px] leading-4',
        md: 'px-[var(--spacing-xl)] py-[var(--spacing-l)] text-base leading-5',
        default: 'px-[var(--spacing-xl)] py-[var(--spacing-l)] text-base leading-5',
        lg: 'px-[var(--spacing-xl)] py-[var(--spacing-l)] text-[20px] leading-[25px]',
        icon: 'size-10',
        'icon-sm': 'size-8',
        'icon-lg': 'size-12',
      },
    },
    defaultVariants: {
      variant: 'primary',
      size: 'md',
    },
  },
)

function Button({
  className,
  variant,
  size,
  asChild = false,
  ...props
}: React.ComponentProps<'button'> &
  VariantProps<typeof buttonVariants> & {
    asChild?: boolean
  }) {
  const Comp = asChild ? Slot : 'button'

  return (
    <Comp
      data-slot="button"
      className={cn(buttonVariants({ variant, size, className }))}
      {...props}
    />
  )
}

export { Button, buttonVariants }
