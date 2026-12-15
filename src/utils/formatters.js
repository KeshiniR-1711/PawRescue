/**
 * Joins truthy CSS class names into a single space-delimited string.
 */
export function cn(...classes) {
  return classes.filter(Boolean).join(' ')
}
