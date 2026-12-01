/** Joins class names, skipping falsy values. Safe to use in both server and client components. */
export function cn(...classes: Array<string | false | null | undefined>): string {
  return classes.filter(Boolean).join(" ");
}
