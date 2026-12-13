import * as React from 'react'
import { Slot } from '@radix-ui/react-slot'
import { cva, type VariantProps } from 'class-variance-authority'
import { cn } from '@/lib/utils'

const buttonVariants = cva(
  'inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm font-medium transition-all duration-200 disabled:pointer-events-none disabled:opacity-45 [&_svg]:pointer-events-none [&_svg]:shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/75 focus-visible:ring-offset-2 focus-visible:ring-offset-[#080808] active:scale-[0.98]',
  {
    variants: {
      variant: {
        // Primary: Crisp White bg, Black text
        default:
          'bg-white text-[#080808] hover:bg-[#F5F5F5] hover:brightness-95 shadow-sm font-semibold',
        // Secondary: Dark/Transparent with subtle border
        secondary:
          'bg-[#181818]/90 text-white border border-[#303030] hover:bg-[#222222] hover:border-white/30',
        // Accent Red: Japanese Red reserved for key actions
        accent:
          'bg-[#D92332] text-white hover:bg-[#A91E2B] shadow-[0_0_24px_rgba(217,35,50,0.28)] font-semibold',
        outline:
          'border border-[#303030] bg-transparent text-white hover:bg-[#181818] hover:border-white/40',
        ghost:
          'bg-transparent text-[#B3B3B3] hover:bg-[#181818] hover:text-white',
        destructive:
          'bg-[#A91E2B] text-white hover:bg-[#D92332]',
        link: 'text-white underline-offset-4 hover:underline',
      },
      size: {
        default: 'h-10 px-5 py-2',
        sm: 'h-8 rounded-md px-3.5 text-xs',
        lg: 'h-12 rounded-md px-7 text-base',
        icon: 'h-10 w-10',
      },
    },
    defaultVariants: {
      variant: 'default',
      size: 'default',
    },
  },
)

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : 'button'
    return (
      <Comp
        className={cn(buttonVariants({ variant, size, className }))}
        ref={ref}
        {...props}
      />
    )
  },
)
Button.displayName = 'Button'

export { Button, buttonVariants }
