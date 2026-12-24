import type { ComponentProps } from 'react';
import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from '@/lib/utils';

/*
 * Botón de shadcn/ui con las variantes de la marca.
 * En páginas .astro los enlaces usan `ButtonLink.astro`, que parte de `buttonVariants(...)`, sin JavaScript.
 */
export const buttonVariants = cva(
  'inline-flex items-center justify-center gap-2 rounded-full font-medium whitespace-nowrap transition-colors duration-300 ease-soft disabled:pointer-events-none disabled:opacity-50 [&_svg]:shrink-0',
  {
    variants: {
      variant: {
        default: 'bg-primary text-primary-foreground hover:bg-primary/85',
        accent: 'bg-accent text-accent-foreground hover:bg-accent-hover',
        outline: 'border border-input text-foreground hover:border-foreground',
      },
      size: {
        default: 'h-12 px-6 text-base',
        sm: 'h-10 px-5 text-[0.9375rem]',
      },
    },
    defaultVariants: { variant: 'default', size: 'default' },
  },
);

export function Button({ className, variant, size, ...props }: ComponentProps<'button'> & VariantProps<typeof buttonVariants>) {
  return <button data-slot="button" className={cn(buttonVariants({ variant, size, className }))} {...props} />;
}
