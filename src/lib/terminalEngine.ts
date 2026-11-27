/**
 * Pure helpers for the portfolio terminal: typo suggestions, completion
 * ranking, and question detection. No DOM or React here, so the behaviour is
 * easy to reason about and the component stays focused on interaction.
 */

/** Edit distance (insert / delete / substitute / adjacent swap), capped. */
export function editDistance(a: string, b: string, cap = 4): number {
  if (a === b) return 0
  if (Math.abs(a.length - b.length) > cap) return cap + 1
  const prev2: number[] = new Array(b.length + 1).fill(0)
  let prev = Array.from({ length: b.length + 1 }, (_, j) => j)
  for (let i = 1; i <= a.length; i++) {
    const cur = [i]
    let rowMin = i
    for (let j = 1; j <= b.length; j++) {
      const cost = a[i - 1] === b[j - 1] ? 0 : 1
      let v = Math.min(prev[j] + 1, cur[j - 1] + 1, prev[j - 1] + cost)
      // Transposition ("projetcs" → "projects" is one edit, not two).
      if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) v = Math.min(v, prev2[j - 2] + 1)
      cur.push(v)
      rowMin = Math.min(rowMin, v)
    }
    if (rowMin > cap) return cap + 1
    prev2.splice(0, prev2.length, ...prev)
    prev = cur
  }
  return prev[b.length]
}

/** Closest known names to a mistyped one, best first. */
export function didYouMean(input: string, names: string[], max = 3): string[] {
  const q = input.toLowerCase()
  if (q.length < 2) return []
  // Allow more slack for longer words: 1 edit up to 4 chars, then 2, then 3.
  const limit = q.length <= 4 ? 1 : q.length <= 8 ? 2 : 3
  return names
    .map((n) => ({ n, d: editDistance(q, n, limit) }))
    .filter((x) => x.d <= limit)
    .sort((x, y) => x.d - y.d || x.n.length - y.n.length)
    .slice(0, max)
    .map((x) => x.n)
}

/** Completion candidates: prefix matches first, then substring matches. */
export function rankCompletions(typed: string, names: string[], max = 8): string[] {
  const q = typed.toLowerCase()
  if (!q) return []
  const prefix = names.filter((n) => n.startsWith(q))
  const inner = names.filter((n) => !n.startsWith(q) && n.includes(q))
  return [...prefix, ...inner].filter((n) => n !== q).slice(0, max)
}

/** Longest prefix shared by every string (for bash-style partial Tab). */
export function commonPrefix(xs: string[]): string {
  if (!xs.length) return ''
  let p = xs[0]
  for (const x of xs) while (!x.startsWith(p)) p = p.slice(0, -1)
  return p
}

const QUESTION_START = /^(what|who|whom|whose|where|when|why|how|which|is|are|was|were|does|do|did|can|could|would|will|has|have|tell|show|give|list)\b/i

/** True for natural-language questions, so they can be answered outside chat mode. */
export function looksLikeQuestion(s: string): boolean {
  const t = s.trim()
  if (!t.includes(' ')) return false
  return t.endsWith('?') || QUESTION_START.test(t)
}
