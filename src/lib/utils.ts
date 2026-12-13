
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatProjectArea(area: number) {
  return `${area.toLocaleString('en-US')} m²`;
}

export function formatYear(year: number) {
  return year.toString();
}
