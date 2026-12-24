import { clsx, type ClassValue } from 'clsx';
import { extendTailwindMerge } from 'tailwind-merge';

// Los tamaños de texto propios (global.css) deben registrarse aquí: si no,
// tailwind-merge los toma por colores y borra el color del texto al combinarlos.
const twMerge = extendTailwindMerge({
  extend: { theme: { text: ['lead', 'title', 'heading', 'display'] } },
});

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}
