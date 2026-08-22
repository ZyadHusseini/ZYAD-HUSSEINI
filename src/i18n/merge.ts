/**
 * Overlay a partial translation onto the English source.
 *
 * Translations are deliberately partial: anything a pack omits falls back to
 * the English value rather than rendering blank. A half-translated page in a
 * language you can read beats a page with holes in it, and it means a pack can
 * be filled in over time without the site breaking in between.
 *
 * Arrays are merged element-wise by index, because the translated arrays mirror
 * the English ones (projects, FAQs, jobs) and index is the only stable key those
 * structures have. A pack may supply a shorter array to translate only the
 * first few entries.
 */
/**
 * Literal types are widened to their primitive.
 *
 * identity and navLinks are declared `as const`, so their string fields have
 * literal types like "Data Analyst & Economist". Without widening, a pack could
 * only ever assign the exact English string back — which type-checks and
 * translates nothing.
 */
type Widen<T> = T extends string
  ? string
  : T extends number
    ? number
    : T extends boolean
      ? boolean
      : T;

export type DeepPartial<T> = T extends readonly (infer U)[]
  ? DeepPartial<U>[]
  : T extends object
    ? { [K in keyof T]?: DeepPartial<T[K]> }
    : Widen<T>;

export function overlay<T>(base: T, patch: DeepPartial<T> | undefined): T {
  if (patch === undefined || patch === null) return base;

  if (Array.isArray(base)) {
    const p = patch as unknown[];
    if (!Array.isArray(p)) return base;
    return base.map((item, i) => overlay(item, p[i] as never)) as unknown as T;
  }

  // Plain objects only. Anything else — strings, numbers, and crucially the
  // Lucide icon components stored alongside the copy — is replaced or kept
  // whole, never walked into.
  if (base && typeof base === "object" && Object.getPrototypeOf(base) === Object.prototype) {
    const out: Record<string, unknown> = { ...(base as Record<string, unknown>) };
    for (const [k, v] of Object.entries(patch as Record<string, unknown>)) {
      if (v === undefined) continue;
      out[k] = overlay((base as Record<string, unknown>)[k], v as never);
    }
    return out as T;
  }

  return patch as T;
}
