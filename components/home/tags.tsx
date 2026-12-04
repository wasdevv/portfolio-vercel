// Tag lists show at most MAX_TAGS; the rest collapse into one "+N" tag whose
// full list stays readable to screen readers and on hover.

export const MAX_TAGS = 8

export function limitTags(list: string[], max = MAX_TAGS) {
  // Collapsing a single tag into "+1" saves nothing, so allow max + 1.
  return list.length <= max + 1 ? { shown: list, rest: [] as string[] } : { shown: list.slice(0, max), rest: list.slice(max) }
}

export function MoreTags({ rest, className }: { rest: string[]; className: string }) {
  if (rest.length === 0) return null
  return (
    <li className={className} title={rest.join(", ")}>
      <span aria-hidden="true">+{rest.length}</span>
      <span className="sr-only">{rest.join(", ")}</span>
    </li>
  )
}
