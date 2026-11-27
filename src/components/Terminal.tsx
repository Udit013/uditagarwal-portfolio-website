import { useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react'
import { CHAT_FAQ, COMMANDS, KB, OPEN_TARGETS, PROJECT_KEYS } from '../data/terminal'
import { PROJECTS, SECTION_IDS, SKILL_CATEGORIES } from '../data/content'
import { commonPrefix, didYouMean, looksLikeQuestion, rankCompletions } from '../lib/terminalEngine'
import { scrollToId, useLenis } from '../hooks/useLenis'

type Line =
  | { id: number; kind: 'plain'; html: string }
  | { id: number; kind: 'out'; html: string }

const escHtml = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')
const stripHtml = (html: string) => {
  const tmp = document.createElement('div')
  tmp.innerHTML = html
  return tmp.innerText
}
const timestamp = () => {
  const now = new Date()
  return [now.getHours(), now.getMinutes(), now.getSeconds()].map((n) => String(n).padStart(2, '0')).join(':')
}

/** A clickable suggestion. Clicks are delegated from the output (see onOutputClick). */
const chip = (cmd: string, label = cmd) => `<button type="button" class="t-chip" data-cmd="${escHtml(cmd)}">${escHtml(label)}</button>`
const chips = (cmds: string[]) => cmds.map((c) => chip(c)).join(' ')
const link = (href: string, text: string) =>
  `<a class="t-link" href="${escHtml(href)}" target="_blank" rel="noopener noreferrer">${escHtml(text)}</a>`

/** Commands handled in code rather than as static KB text. */
const BUILTINS = ['help', 'clear', 'exit', 'quit', 'history', 'date', 'open', 'goto', 'cd', 'search', 'theme']
/** Commands that take an argument, and the values to complete for it. */
const ARG_VALUES: Record<string, string[]> = {
  open: OPEN_TARGETS,
  goto: SECTION_IDS,
  cd: SECTION_IDS,
  theme: ['light', 'dark'],
  help: COMMANDS.map((c) => c.name).filter((n) => !n.startsWith('<')),
}

const HISTORY_KEY = 'udit-term-history'
const HISTORY_MAX = 50
/** Oldest lines are dropped past this, so a long session can't grow the DOM without bound. */
const MAX_LINES = 250

const loadHistory = (): string[] => {
  try {
    const v = JSON.parse(sessionStorage.getItem(HISTORY_KEY) ?? '[]')
    return Array.isArray(v) ? v.filter((x) => typeof x === 'string').slice(0, HISTORY_MAX) : []
  } catch {
    return [] // storage blocked or corrupt: start empty
  }
}
const saveHistory = (h: string[]) => {
  try {
    sessionStorage.setItem(HISTORY_KEY, JSON.stringify(h))
  } catch {
    /* storage unavailable: history just isn't kept across reloads */
  }
}

const COMMAND_NAMES = Array.from(new Set([...Object.keys(KB), ...BUILTINS])).filter((k) => !k.startsWith('_')).sort()

export function Terminal() {
  const lenis = useLenis()
  const [open, setOpen] = useState(false)
  const [lines, setLines] = useState<Line[]>([])
  const [input, setInput] = useState('')
  const [acItems, setAcItems] = useState<string[]>([])
  const [acIdx, setAcIdx] = useState(-1)
  const [height, setHeight] = useState<number | null>(null)
  const [chat, setChat] = useState(false)
  const [copied, setCopied] = useState<number | 'all' | null>(null)

  const outputRef = useRef<HTMLDivElement>(null)
  const inputRef = useRef<HTMLInputElement>(null)
  const panelRef = useRef<HTMLDivElement>(null)
  const toggleRef = useRef<HTMLButtonElement>(null)
  const idRef = useRef(0)
  const booted = useRef(false)
  const chatMode = useRef(false)
  const history = useRef<string[]>(loadHistory())
  const hIdx = useRef(-1)
  /** What was typed before ↑ started browsing history, restored by ↓. */
  const draft = useRef('')
  const copyTimer = useRef(0)
  /* Lets runCmd re-enter itself (aliases, chat fall-through) without a stale
     closure; kept current in an effect below. */
  const runCmdRef = useRef<(raw: string) => void>(() => {})

  const push = useCallback((kind: Line['kind'], html: string) => {
    setLines((l) => {
      const next = [...l, { id: ++idRef.current, kind, html }]
      return next.length > MAX_LINES ? next.slice(next.length - MAX_LINES) : next
    })
  }, [])
  const print = useCallback((html: string) => push('plain', html), [push])
  const printOut = useCallback((html: string) => push('out', html), [push])
  const hideAc = useCallback(() => {
    setAcItems([])
    setAcIdx(-1)
  }, [])
  const setChatMode = (on: boolean) => {
    chatMode.current = on
    setChat(on)
  }

  /* Closed, the panel is only faded and made click-through (opacity +
     pointer-events), so its buttons and input stayed in the Tab order while
     aria-hidden. `inert` removes them from focus and the accessibility tree. */
  useEffect(() => {
    panelRef.current?.toggleAttribute('inert', !open)
  }, [open])

  /* Footer-aware lift. While the footer is on screen, raise the toggle (and
     the panel with it) just enough to clear the footer's top edge, so it
     never covers the footer links. A scroll listener runs only while the
     footer is visible, writes one CSS variable on the two fixed elements per
     frame, and the move itself is a compositor-only `translate`. */
  useEffect(() => {
    const footer = document.querySelector<HTMLElement>('footer.site-footer')
    const btn = toggleRef.current
    const panel = panelRef.current
    if (!footer || !btn || !panel) return
    const GAP = 12
    let raf = 0
    let lift = -1
    const apply = () => {
      raf = 0
      const restingBottom = parseFloat(getComputedStyle(btn).bottom) || 0
      const next = Math.max(0, Math.ceil(innerHeight - restingBottom - footer.getBoundingClientRect().top + GAP))
      if (next === lift) return
      lift = next
      btn.style.setProperty('--term-lift', `${next}px`)
      panel.style.setProperty('--term-lift', `${next}px`)
    }
    const schedule = () => {
      if (!raf) raf = requestAnimationFrame(apply)
    }
    const io = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        window.addEventListener('scroll', schedule, { passive: true })
        window.addEventListener('resize', schedule)
        schedule()
      } else {
        window.removeEventListener('scroll', schedule)
        window.removeEventListener('resize', schedule)
        schedule() // settle back to 0 once the footer has left
      }
    })
    io.observe(footer)
    return () => {
      io.disconnect()
      cancelAnimationFrame(raf)
      window.removeEventListener('scroll', schedule)
      window.removeEventListener('resize', schedule)
    }
  }, [])

  /* Keep the newest output in view. Usually that means the bottom; but when
     an answer is taller than the panel (a project's details), jump to where
     it starts — the echoed command — so it reads top-down instead of opening
     on its last line. */
  useLayoutEffect(() => {
    const el = outputRef.current
    if (!el) return
    const last = el.lastElementChild as HTMLElement | null
    if (last && last.offsetHeight > el.clientHeight - 40) {
      const start = (last.previousElementSibling as HTMLElement | null) ?? last
      el.scrollTop += start.getBoundingClientRect().top - el.getBoundingClientRect().top - 8
    } else {
      el.scrollTop = el.scrollHeight
    }
  }, [lines])

  useEffect(() => () => window.clearTimeout(copyTimer.current), [])

  const openPanel = useCallback(() => {
    setOpen(true)
    if (!booted.current) {
      booted.current = true
      const date = new Date().toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' })
      print(`<span class="t-sys">▸ portfolio terminal · ${date}</span>`)
      print(`<span class="t-sys">type <span class="t-hi">help</span> · tab autocomplete · ↑↓ history · \` toggle</span>`)
      // Tappable starters: phones have no Tab key, and a blank prompt is hard to start from.
      print(`<span class="t-sys">try</span> ${chips(['about', 'projects', 'search react', 'chat'])}`)
    }
    setTimeout(() => inputRef.current?.focus(), 120)
  }, [print])

  const closePanel = useCallback(() => {
    // The closed panel is inert, so focus left inside it would be dropped to
    // <body> and strand keyboard users. Hand it back to the toggle first.
    if (panelRef.current?.contains(document.activeElement)) toggleRef.current?.focus()
    setOpen(false)
    hideAc()
  }, [hideAc])

  const notFound = useCallback(
    (cmd: string) => {
      const near = didYouMean(cmd.split(/\s+/)[0], COMMAND_NAMES)
      print(
        `<span class="t-err">✗ command not found: '${escHtml(cmd)}'</span>` +
          (near.length ? ` <span class="t-sys">did you mean</span> ${chips(near)}` : ` <span class="t-sys">type</span> ${chip('help')}`),
      )
    },
    [print],
  )

  const answerChat = useCallback(
    (q: string): boolean => {
      const match = CHAT_FAQ.find((f) => f.q.test(q))
      if (match) printOut(match.a)
      return !!match
    },
    [printOut],
  )

  const runCmd = useCallback(
    (rawInput: string): void => {
      let raw = rawInput.trim()
      if (!raw) return

      // `!!` repeats the previous command, like a shell.
      if (raw === '!!') {
        const prev = history.current[0]
        if (!prev) return print(`<span class="t-err">✗ no previous command</span>`)
        raw = prev
      }

      const h = history.current
      if (h[0] !== raw) {
        h.unshift(raw)
        if (h.length > HISTORY_MAX) h.length = HISTORY_MAX
        saveHistory(h)
      }
      hIdx.current = -1
      draft.current = ''
      hideAc()
      print(
        `<span class="t-ts">${timestamp()}</span><span class="t-prompt">${chatMode.current ? 'chat ›' : '$'}</span>&nbsp;<span class="t-cmd">${escHtml(raw)}</span>`,
      )

      const cmd = raw.toLowerCase()
      const [head, ...rest] = cmd.split(/\s+/)
      const arg = rest.join(' ')

      // Own-property lookups only: a bare `KB[cmd]` also resolves inherited
      // members, so `constructor` / `__proto__` returned a function/object.
      const lookup = (k: string): string | undefined => (Object.prototype.hasOwnProperty.call(KB, k) ? KB[k] : undefined)

      if (chatMode.current) {
        if (cmd === 'exit' || cmd === 'quit') {
          setChatMode(false)
          return print(`<span class="t-sys">← returned to terminal mode</span>`)
        }
        if (cmd === 'clear') return setLines([])
        if (cmd === 'help') {
          return printOut(
            `Ask about Udit's skills, projects, research, education, experience, or availability.\nCommands still work here too. Type ${chip('exit')} to leave chat.\n\n<span class="t-sys">try</span> ${chips(['what are his skills?', 'tell me about prepwise', 'is he available?'])}`,
          )
        }
        if (answerChat(raw)) return
        // An exact command name still runs, so chat mode never traps you.
        if (lookup(cmd) !== undefined && !cmd.includes(' ')) {
          setChatMode(false)
          return runCmdRef.current(raw)
        }
        return printOut(
          `I don't have an answer for that yet. I answer questions about Udit's skills, projects, research, education, and availability.\n\n<span class="t-sys">try</span> ${chips(['skills', 'projects', 'research', 'contact'])} <span class="t-sys">or</span> ${chip('exit')}`,
        )
      }

      if (cmd === 'clear') return setLines([])
      if (cmd === 'exit' || cmd === 'quit') return closePanel()
      if (cmd === 'history') {
        const past = h.slice(1)
        return printOut(
          past.length
            ? past.map((x, i) => `<span class="t-hi">${String(i + 1).padStart(3)}</span>  ${chip(x)}`).join('\n') + `\n\n<span class="t-sys">click to re-run · !! repeats the last command</span>`
            : '(no history yet)',
        )
      }
      if (cmd === 'date') {
        return printOut(
          new Date().toLocaleString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric', hour: '2-digit', minute: '2-digit' }),
        )
      }

      if (head === 'help' && arg) {
        const info = COMMANDS.find((c) => c.name === arg || c.aliases?.includes(arg))
        if (info) {
          return printOut(
            `<span class="t-hi">${escHtml(info.usage ?? info.name)}</span>\n  ${escHtml(info.desc)}` +
              (info.aliases?.length ? `\n  aliases: ${escHtml(info.aliases.join(', '))}` : '') +
              (info.args?.length ? `\n  options: ${chips(info.args.map((a) => `${info.name} ${a}`))}` : ''),
          )
        }
        if (PROJECT_KEYS.includes(arg)) return printOut(`<span class="t-hi">${escHtml(arg)}</span>\n  Shows the project's details. Try ${chip(arg)} or ${chip(`open ${arg}`)}`)
        return notFound(arg)
      }

      if (head === 'open') {
        if (!arg) return printOut(`Usage: open &lt;target&gt;\n  ${chips(OPEN_TARGETS.map((t) => `open ${t}`))}`)
        const project = PROJECTS.find((_, i) => PROJECT_KEYS[i] === arg)
        const url =
          arg === 'github' ? 'https://github.com/Udit013'
          : arg === 'linkedin' ? 'https://linkedin.com/in/udit013'
          : arg === 'resume' ? '/resume.pdf'
          : arg === 'email' ? 'mailto:agarwaludit13@gmail.com'
          : project ? (project.live ?? project.repo)
          : undefined
        if (!url) {
          const near = didYouMean(arg, OPEN_TARGETS)
          return print(`<span class="t-err">✗ unknown target: '${escHtml(arg)}'</span> ` + (near.length ? `<span class="t-sys">did you mean</span> ${chips(near.map((n) => `open ${n}`))}` : chip('open')))
        }
        printOut(`Opening → ${link(url, url.replace(/^mailto:/, ''))}`)
        // Opened synchronously, inside the user's keypress or click: a delayed
        // window.open is treated as an unrequested popup and blocked by Safari.
        if (url.startsWith('mailto:')) window.location.href = url
        else window.open(url, '_blank', 'noopener,noreferrer')
        return
      }

      if (head === 'goto' || head === 'cd') {
        const id = arg === '~' || arg === '/' || arg === 'top' ? 'home' : arg
        if (!id) return printOut(`Usage: goto &lt;section&gt;\n  ${chips(SECTION_IDS.map((s) => `goto ${s}`))}`)
        if (!SECTION_IDS.includes(id)) {
          const near = didYouMean(id, SECTION_IDS)
          return print(`<span class="t-err">✗ no section '${escHtml(id)}'</span> ${chips((near.length ? near : SECTION_IDS).map((s) => `goto ${s}`))}`)
        }
        printOut(`→ ${escHtml(id)}`)
        closePanel()
        scrollToId(lenis, id)
        return
      }

      if (head === 'theme') {
        const current = document.documentElement.dataset.theme === 'light' ? 'light' : 'dark'
        const want = arg || (current === 'dark' ? 'light' : 'dark')
        if (want !== 'light' && want !== 'dark') return print(`<span class="t-err">✗ unknown theme '${escHtml(want)}'</span> ${chips(['theme light', 'theme dark'])}`)
        // Go through the site's own toggle so its state and saved preference stay in sync.
        if (want !== current) document.querySelector<HTMLButtonElement>('[aria-label="Toggle color theme"]')?.click()
        return printOut(want === current ? `Already using the ${want} theme.` : `Switched to the ${want} theme.`)
      }

      if (head === 'search') {
        if (arg.length < 2) return printOut(`Usage: search &lt;term&gt;, e.g. ${chips(['search react', 'search rag', 'search security'])}`)
        // Match at word starts, so "rag" finds RAG but not "storage".
        const re = new RegExp(`(^|[^a-z0-9])${arg.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}`, 'i')
        const has = (s: string) => re.test(s)
        const projects = PROJECTS.map((p, i) => ({ p, key: PROJECT_KEYS[i] })).filter(({ p }) =>
          [p.title, p.desc, ...p.chips, ...(p.study?.highlights ?? [])].some(has),
        )
        const skills = SKILL_CATEGORIES.flatMap((c) => c.groups.flatMap((g) => g.skills.filter(has).map((s) => `${s} <span class="t-sys">(${escHtml(g.label)})</span>`)))
        if (!projects.length && !skills.length) return printOut(`No projects or skills match '${escHtml(arg)}'. Try ${chips(['projects', 'skills', 'chat'])}`)
        const parts: string[] = []
        if (projects.length) parts.push(`<span class="t-hi">Projects (${projects.length})</span>\n` + projects.map(({ p, key }) => `  ${chip(key)}  ${escHtml(p.title.split(' - ')[1] ?? p.title)}`).join('\n'))
        if (skills.length) parts.push(`<span class="t-hi">Skills (${skills.length})</span>\n  ` + skills.slice(0, 20).join('\n  ') + (skills.length > 20 ? `\n  …and ${skills.length - 20} more` : ''))
        return printOut(parts.join('\n\n'))
      }

      // Static commands and aliases (an alias's value is another command's name).
      const alias = lookup(cmd)
      const key = alias && lookup(alias) ? alias : cmd
      const res = lookup(key) ?? lookup(cmd)

      if (!res) {
        // A question typed at the prompt gets answered instead of rejected.
        if (looksLikeQuestion(raw) && answerChat(raw)) {
          return print(`<span class="t-sys">answered from chat · type</span> ${chip('chat')} <span class="t-sys">to keep asking</span>`)
        }
        return notFound(cmd)
      }
      if (res.startsWith('__open__')) return runCmdRef.current(`open ${key}`)
      if (res === '__chat__') {
        setChatMode(true)
        return print(`<span class="t-sys">💬 chat mode · ask anything about Udit · type</span> ${chip('help')} <span class="t-sys">or</span> ${chip('exit')}`)
      }
      printOut(res)
    },
    [print, printOut, hideAc, closePanel, notFound, answerChat, lenis],
  )
  useEffect(() => {
    runCmdRef.current = runCmd
  }, [runCmd])

  /* Suggestions for what's typed: command names, or the argument of a
     command that takes one ("open pre" → "open prepwise"). */
  const suggestionsFor = useCallback((value: string): string[] => {
    if (chatMode.current) return []
    const v = value.toLowerCase().replace(/^\s+/, '')
    if (!v) return []
    const sp = v.indexOf(' ')
    if (sp === -1) return rankCompletions(v, COMMAND_NAMES)
    const head = v.slice(0, sp)
    const values = ARG_VALUES[head]
    if (!values) return []
    return rankCompletions(v.slice(sp + 1).trimStart() || ' ', values.map((x) => x)).map((x) => `${head} ${x}`)
      .concat(v.endsWith(' ') ? values.slice(0, 8).map((x) => `${head} ${x}`) : [])
      .filter((x, i, a) => a.indexOf(x) === i)
      .slice(0, 8)
  }, [])

  const onInputChange = (value: string) => {
    setInput(value)
    hIdx.current = -1
    setAcItems(suggestionsFor(value))
    setAcIdx(-1)
  }

  const accept = (value: string) => {
    // A command that takes an argument gets a trailing space and its options.
    const next = ARG_VALUES[value] ? `${value} ` : value
    setInput(next)
    setAcItems(suggestionsFor(next))
    setAcIdx(-1)
  }

  const onInputKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    const acOpen = acItems.length > 0
    if (e.key === 'Enter') {
      e.preventDefault()
      const v = acOpen && acIdx >= 0 ? acItems[acIdx] : input
      setInput('')
      hideAc()
      runCmd(v)
    } else if (e.key === 'ArrowUp' || e.key === 'ArrowDown') {
      e.preventDefault()
      const up = e.key === 'ArrowUp'
      if (acOpen) {
        const n = acItems.length
        setAcIdx((i) => (up ? (i <= 0 ? n - 1 : i - 1) : (i + 1) % n))
        return
      }
      const h = history.current
      if (!h.length) return
      if (hIdx.current === -1 && up) draft.current = input
      hIdx.current = up ? Math.min(hIdx.current + 1, h.length - 1) : Math.max(hIdx.current - 1, -1)
      setInput(hIdx.current < 0 ? draft.current : h[hIdx.current])
    } else if (e.key === 'Tab') {
      // Completion, not focus: the panel's focus trap skips handled Tabs.
      if (!input.trim() && !acOpen) return
      e.preventDefault()
      if (acOpen && acIdx >= 0) return accept(acItems[acIdx])
      const candidates = acOpen ? acItems : suggestionsFor(input)
      if (candidates.length === 1) return accept(candidates[0])
      const prefix = commonPrefix(candidates.filter((c) => c.startsWith(input.toLowerCase())))
      if (prefix.length > input.length) return onInputChange(prefix)
      if (candidates.length) {
        // Nothing more to complete: step through the options instead.
        setAcItems(candidates)
        setAcIdx((i) => (e.shiftKey ? (i <= 0 ? candidates.length - 1 : i - 1) : (i + 1) % candidates.length))
      }
    } else if (e.key === 'Escape') {
      if (acOpen) {
        // First Escape closes the suggestions; only the next one closes the panel.
        e.preventDefault()
        e.stopPropagation()
        hideAc()
      }
    } else if (e.ctrlKey && !e.metaKey && !e.altKey) {
      const k = e.key.toLowerCase()
      if (k === 'l') {
        e.preventDefault()
        setLines([])
      } else if (k === 'u') {
        e.preventDefault()
        onInputChange('')
      } else if (k === 'c' && !window.getSelection()?.toString()) {
        // Cancel the line, unless the user is copying selected text.
        e.preventDefault()
        if (input) print(`<span class="t-prompt">$</span>&nbsp;<span class="t-cmd">${escHtml(input)}</span><span class="t-sys">^C</span>`)
        onInputChange('')
      }
    }
  }

  /* Delegated clicks on suggestion chips rendered inside the output. */
  const onOutputClick = (e: React.MouseEvent<HTMLDivElement>) => {
    const btn = (e.target as HTMLElement).closest<HTMLButtonElement>('button.t-chip')
    if (!btn?.dataset.cmd) return
    runCmd(btn.dataset.cmd)
    inputRef.current?.focus()
  }

  /* ` / ~ global hotkey + Escape to close + focus trap while open */
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      // Keys the input already handled (Tab completion, Escape closing the
      // suggestions) must not also move focus or close the panel.
      if (e.defaultPrevented) return
      const tag = document.activeElement?.tagName
      const editable = tag === 'INPUT' || tag === 'TEXTAREA'
      if ((e.key === '`' || e.key === '~') && !editable) {
        e.preventDefault()
        if (open) closePanel()
        else openPanel()
      }
      if (e.key === 'Escape' && open) closePanel()

      // The panel is aria-modal, so keyboard focus must not escape behind it.
      if (e.key === 'Tab' && open) {
        const panel = panelRef.current
        if (!panel) return
        const f = panel.querySelectorAll<HTMLElement>('button:not([disabled]), input, [tabindex]:not([tabindex="-1"])')
        if (!f.length) return
        const first = f[0]
        const last = f[f.length - 1]
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault()
          last.focus()
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault()
          first.focus()
        } else if (!panel.contains(document.activeElement)) {
          e.preventDefault()
          first.focus()
        }
      }
    }
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [open, openPanel, closePanel])

  /* Drag-to-resize from the top edge */
  const onResizeStart = (e: React.MouseEvent) => {
    e.preventDefault()
    const startY = e.clientY
    const startH = panelRef.current?.getBoundingClientRect().height ?? 0
    document.body.style.userSelect = 'none'
    const onMove = (ev: MouseEvent) => {
      const newH = Math.min(Math.max(startH + (startY - ev.clientY), 240), window.innerHeight * 0.85)
      setHeight(newH)
    }
    const onUp = () => {
      document.body.style.userSelect = ''
      window.removeEventListener('mousemove', onMove)
      window.removeEventListener('mouseup', onUp)
    }
    window.addEventListener('mousemove', onMove)
    window.addEventListener('mouseup', onUp)
  }

  const copy = (text: string, which: number | 'all') => {
    navigator.clipboard?.writeText(text).then(
      () => {
        setCopied(which)
        window.clearTimeout(copyTimer.current)
        copyTimer.current = window.setTimeout(() => setCopied(null), 1500)
      },
      () => {
        /* clipboard blocked: leave the label as is */
      },
    )
  }
  const copyAll = () => copy(lines.map((l) => stripHtml(l.html)).join('\n'), 'all')

  const acId = (i: number) => `term-ac-${i}`
  const placeholder = useMemo(() => (chat ? 'ask about Udit… (exit to leave)' : "type 'help'…"), [chat])

  return (
    <>
      <button
        ref={toggleRef}
        className="term-toggle"
        aria-expanded={open}
        aria-label={open ? 'Close terminal' : 'Open terminal (press backtick to toggle)'}
        title="Press ` to toggle"
        type="button"
        onClick={() => (open ? closePanel() : openPanel())}
      >
        {'>_'}
      </button>

      <div
        ref={panelRef}
        className={`term-panel${open ? ' open' : ''}`}
        aria-hidden={!open}
        role="dialog"
        aria-label="Portfolio terminal"
        aria-modal="true"
        data-lenis-prevent
        style={height ? { height } : undefined}
      >
        <div className="term-resize-handle" aria-hidden="true" onMouseDown={onResizeStart} />
        <div className="term-titlebar">
          <span className="term-title" aria-hidden="true">
            {chat ? 'portfolio@udit — chat' : 'portfolio@udit'}
          </span>
          <div className="term-toolbar">
            <button className="term-action-btn term-btn-clear" data-tip="Clear terminal" aria-label="Clear terminal output" onClick={() => setLines([])}>
              ⌫
            </button>
            <button
              className="term-action-btn term-btn-copy"
              data-tip={copied === 'all' ? 'Copied' : 'Copy all output'}
              aria-label={copied === 'all' ? 'Copied all terminal output' : 'Copy all terminal output'}
              onClick={copyAll}
            >
              {copied === 'all' ? '✓' : '⧉'}
            </button>
            <button className="term-close" data-tip="Close" aria-label="Close terminal" type="button" onClick={closePanel}>
              ×
            </button>
          </div>
        </div>

        <div className="term-output" ref={outputRef} role="log" aria-live="polite" aria-label="Terminal output" onClick={onOutputClick}>
          {lines.map((line) =>
            line.kind === 'plain' ? (
              <div key={line.id} style={{ animation: 'tFadeUp .16s ease forwards', marginBottom: 2 }} dangerouslySetInnerHTML={{ __html: line.html }} />
            ) : (
              <div key={line.id} style={{ animation: 'tFadeUp .16s ease forwards' }}>
                <span className="t-out">
                  <span dangerouslySetInnerHTML={{ __html: line.html }} />
                  <button className="t-copy-btn" aria-label={copied === line.id ? 'Copied' : 'Copy output'} onClick={() => copy(stripHtml(line.html), line.id)}>
                    {copied === line.id ? '✓ copied' : '⧉ copy'}
                  </button>
                </span>
              </div>
            ),
          )}
        </div>

        <div className="term-inputbar" style={{ position: 'relative' }}>
          <span className={`term-prompt-label${chat ? ' is-chat' : ''}`} aria-hidden="true">
            {chat ? 'chat ›' : '$'}&nbsp;
          </span>
          <input
            ref={inputRef}
            className="term-input"
            id="term-input"
            name="terminal-command"
            autoComplete="off"
            autoCapitalize="off"
            autoCorrect="off"
            spellCheck={false}
            enterKeyHint="send"
            placeholder={placeholder}
            aria-label="Terminal input"
            aria-describedby="term-mode"
            role="combobox"
            aria-autocomplete="list"
            aria-expanded={acItems.length > 0}
            aria-controls="term-ac"
            aria-activedescendant={acIdx >= 0 ? acId(acIdx) : undefined}
            value={input}
            onChange={(e) => onInputChange(e.target.value)}
            onKeyDown={onInputKeyDown}
          />
          <span className="term-cursor" aria-hidden="true" />
          {/* The mode is announced as a description so the field keeps one stable name. */}
          <span id="term-mode" className="sr-only">
            {chat ? 'Chat mode: ask a question about Udit, or type exit to leave.' : 'Command mode: type help for commands. Tab completes.'}
          </span>
          <div id="term-ac" className={`term-autocomplete${acItems.length ? ' visible' : ''}`} role="listbox" aria-label="Suggestions">
            {acItems.map((m, i) => (
              <div
                key={m}
                id={acId(i)}
                className={`term-ac-item${i === acIdx ? ' ac-active' : ''}`}
                role="option"
                aria-selected={i === acIdx}
                onMouseDown={(e) => {
                  e.preventDefault()
                  accept(m)
                  inputRef.current?.focus()
                }}
              >
                {m}
              </div>
            ))}
          </div>
        </div>
      </div>
    </>
  )
}
