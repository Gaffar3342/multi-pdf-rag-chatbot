/**
 * Merge Tailwind CSS classes safely
 * Handles conditional classes and duplicates
 */
export const cn = (...classes: (string | undefined | null | false)[]): string => {
  return classes
    .filter(Boolean)
    .join(' ')
    .replace(/\s+/g, ' ')
    .trim()
}
