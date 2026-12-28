import { useCallback, useEffect, useMemo, useRef, useState } from 'react'

/* Block Blaster — direct-play player.
   Tap a shape in the tray, then tap the board to place it. Fill a full
   row or column to clear it. Reach the target score to complete the
   round; the round also ends when no tray shape fits anywhere.
   Works with a real backend session (sessionToken) and with the
   frontend synthetic fallback session from PlayerPage — completion is
   reported through /play/session/complete when a token exists and
   always surfaced to the shell via onComplete. */

const SIZE = 8

const SHAPES = [
  { cells: [[0, 0]], color: '#38bdf8' },
  { cells: [[0, 0], [0, 1]], color: '#4ade80' },
  { cells: [[0, 0], [1, 0]], color: '#4ade80' },
  { cells: [[0, 0], [0, 1], [0, 2]], color: '#f5c842' },
  { cells: [[0, 0], [1, 0], [2, 0]], color: '#f5c842' },
  { cells: [[0, 0], [0, 1], [1, 0]], color: '#fb7185' },
  { cells: [[0, 0], [0, 1], [1, 1]], color: '#fb7185' },
  { cells: [[0, 1], [1, 0], [1, 1]], color: '#c084fc' },
  { cells: [[0, 0], [1, 0], [1, 1]], color: '#c084fc' },
  { cells: [[0, 0], [0, 1], [1, 0], [1, 1]], color: '#f97316' },
  { cells: [[0, 0], [0, 1], [0, 2], [0, 3]], color: '#22d3ee' },
  { cells: [[0, 0], [1, 0], [2, 0], [3, 0]], color: '#22d3ee' },
  { cells: [[0, 1], [1, 0], [1, 1], [1, 2]], color: '#a3e635' },
  { cells: [[0, 0], [1, 0], [2, 0], [2, 1]], color: '#f472b6' },
  { cells: [[0, 1], [1, 1], [2, 0], [2, 1]], color: '#f472b6' },
  { cells: [[0, 0], [0, 1], [0, 2], [1, 1]], color: '#818cf8' },
  { cells: [[0, 0], [0, 1], [0, 2], [1, 0], [1, 1], [1, 2]], color: '#e879f9' },
  { cells: [[0, 0], [0, 1], [0, 2], [0, 3], [0, 4]], color: '#2dd4bf' },
]

const emptyBoard = () => Array.from({ length: SIZE }, () => Array(SIZE).fill(null))
const randomShape = () => SHAPES[Math.floor(Math.random() * SHAPES.length)]
const newTray = () => [randomShape(), randomShape(), randomShape()]

function canPlace(board, shape, row, col) {
  return shape.cells.every(([dr, dc]) => {
    const r = row + dr
    const c = col + dc
    return r >= 0 && r < SIZE && c >= 0 && c < SIZE && !board[r][c]
  })
}

function fitsAnywhere(board, shape) {
  for (let r = 0; r < SIZE; r++) {
    for (let c = 0; c < SIZE; c++) {
      if (canPlace(board, shape, r, c)) return true
    }
  }
  return false
}

const CSS = `
.bbp{box-sizing:border-box;min-height:100dvh;width:100%;overflow-x:hidden;background:#0a0514;color:#fff;
  font-family:'DM Sans',-apple-system,BlinkMacSystemFont,'Segoe UI',sans-serif;
  display:flex;flex-direction:column;align-items:center;padding:18px 14px calc(20px + env(safe-area-inset-bottom));}
.bbp *{box-sizing:border-box;-webkit-tap-highlight-color:transparent}
.bbp-head{width:100%;max-width:420px;display:flex;align-items:flex-end;justify-content:space-between;gap:12px;margin-bottom:12px}
.bbp-title{font-size:24px;font-weight:900;letter-spacing:.02em;line-height:1.1}
.bbp-sub{font-size:12.5px;color:rgba(255,255,255,.6);margin-top:4px;line-height:1.45}
.bbp-scores{display:flex;gap:8px;flex-shrink:0}
.bbp-score{background:rgba(255,255,255,.07);border:1px solid rgba(255,255,255,.14);border-radius:12px;
  padding:7px 12px;text-align:center;min-width:70px}
.bbp-score small{display:block;font-size:9.5px;font-weight:800;letter-spacing:.12em;text-transform:uppercase;color:rgba(255,255,255,.55)}
.bbp-score b{font-size:18px;font-variant-numeric:tabular-nums}
.bbp-progress{width:100%;max-width:420px;height:8px;border-radius:99px;background:rgba(255,255,255,.1);overflow:hidden;margin-bottom:14px}
.bbp-progress i{display:block;height:100%;border-radius:99px;background:linear-gradient(90deg,#9210f6,#f5c842);transition:width .35s ease}
.bbp-board{width:min(94vw,420px);aspect-ratio:1;display:grid;grid-template-columns:repeat(8,1fr);gap:4px;
  background:rgba(255,255,255,.05);border:1px solid rgba(255,255,255,.12);border-radius:16px;padding:8px}
.bbp-cell{border:none;border-radius:7px;background:rgba(255,255,255,.07);padding:0;cursor:pointer;min-width:0;min-height:0;
  transition:background .15s,transform .15s}
.bbp-cell.filled{cursor:default;box-shadow:inset 0 -3px 0 rgba(0,0,0,.25),inset 0 2px 0 rgba(255,255,255,.35)}
.bbp-cell.preview{background:rgba(255,255,255,.38)}
.bbp-cell.bad{background:rgba(239,68,68,.45)}
.bbp-msg{width:100%;max-width:420px;min-height:22px;text-align:center;font-size:13px;font-weight:700;color:#f5c842;margin:12px 0 4px}
.bbp-tray{width:100%;max-width:420px;display:grid;grid-template-columns:repeat(3,1fr);gap:10px;margin-top:6px}
.bbp-shape{background:rgba(255,255,255,.05);border:2px solid rgba(255,255,255,.12);border-radius:14px;
  min-height:92px;display:flex;align-items:center;justify-content:center;cursor:pointer;padding:10px 6px}
.bbp-shape.sel{border-color:#f5c842;background:rgba(245,200,66,.12)}
.bbp-shape.used{opacity:.25;cursor:default}
.bbp-shape-grid{display:grid;gap:3px}
.bbp-shape-cell{width:18px;height:18px;border-radius:4px}
.bbp-shape-cell.off{background:transparent}
.bbp-overlay{position:fixed;inset:0;z-index:50;background:rgba(5,2,12,.78);backdrop-filter:blur(8px);
  display:flex;align-items:center;justify-content:center;padding:20px}
.bbp-card{width:100%;max-width:340px;background:#170b2e;border:1px solid rgba(146,16,246,.45);border-radius:22px;
  padding:28px 22px;text-align:center;box-shadow:0 24px 70px rgba(0,0,0,.6)}
.bbp-card h2{margin:0 0 8px;font-size:24px;font-weight:900}
.bbp-card p{margin:0 0 20px;color:rgba(255,255,255,.68);font-size:14px;line-height:1.55}
.bbp-btn{width:100%;border:none;border-radius:14px;padding:14px;font-size:15px;font-weight:800;cursor:pointer;
  background:linear-gradient(135deg,#9210f6,#c040ff);color:#fff;font-family:inherit}
.bbp-btn-ghost{width:100%;border:1.5px solid rgba(255,255,255,.25);border-radius:14px;padding:12px;font-size:14px;
  font-weight:700;cursor:pointer;background:transparent;color:#fff;font-family:inherit;margin-top:10px}
@media (max-width:380px){.bbp-shape-cell{width:15px;height:15px}.bbp-title{font-size:21px}}
`

export default function BlockBlasterPlayerPage({ gameData, sessionToken, onComplete }) {
  const settings = gameData?.settings || {}
  const target = Number(settings.target_score) || 200

  const [board, setBoard] = useState(emptyBoard)
  const [tray, setTray] = useState(newTray)
  const [selected, setSelected] = useState(0)
  const [hover, setHover] = useState(null)
  const [score, setScore] = useState(0)
  const [best, setBest] = useState(() => {
    try { return Number(localStorage.getItem('pg_blockblaster_best')) || 0 } catch { return 0 }
  })
  const [message, setMessage] = useState('Tap a shape, then tap the board to place it.')
  const [finished, setFinished] = useState(null) // { won, score }
  const reportedRef = useRef(false)
  const scoreRef = useRef(0)
  scoreRef.current = score

  const shape = tray[selected] || null

  const previewCells = useMemo(() => {
    if (!shape || !hover || finished) return { ok: new Set(), bad: new Set() }
    const ok = canPlace(board, shape, hover.r, hover.c)
    const set = new Set(
      shape.cells
        .map(([dr, dc]) => [hover.r + dr, hover.c + dc])
        .filter(([r, c]) => r >= 0 && r < SIZE && c >= 0 && c < SIZE)
        .map(([r, c]) => `${r},${c}`),
    )
    return ok ? { ok: set, bad: new Set() } : { ok: new Set(), bad: set }
  }, [board, shape, hover, finished])

  const reportComplete = useCallback(async (finalScore, won) => {
    if (reportedRef.current) return
    reportedRef.current = true
    let data = null
    if (sessionToken) {
      try {
        const res = await fetch('/api/play/session/complete', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            session_token: sessionToken,
            score: finalScore,
            player_data: { game_type: 'blockblaster', target_score: target, won },
          }),
        })
        data = await res.json().catch(() => null)
      } catch { /* shell still gets the completion below */ }
    }
    onComplete?.(data || { session: { score: finalScore, total_scoreable: target } })
  }, [sessionToken, target, onComplete])

  const finish = useCallback((finalScore, won) => {
    setFinished({ won, score: finalScore })
    setBest(prev => {
      const next = Math.max(prev, finalScore)
      try { localStorage.setItem('pg_blockblaster_best', String(next)) } catch { /* noop */ }
      return next
    })
  }, [])

  const place = (row, col) => {
    if (finished || !shape) return
    if (!canPlace(board, shape, row, col)) {
      setMessage('That shape does not fit there. Try another spot.')
      return
    }

    const next = board.map(r => [...r])
    shape.cells.forEach(([dr, dc]) => { next[row + dr][col + dc] = shape.color })

    const fullRows = []
    const fullCols = []
    for (let r = 0; r < SIZE; r++) if (next[r].every(Boolean)) fullRows.push(r)
    for (let c = 0; c < SIZE; c++) if (next.every(r => r[c])) fullCols.push(c)
    fullRows.forEach(r => { next[r] = Array(SIZE).fill(null) })
    fullCols.forEach(c => next.forEach(r => { r[c] = null }))

    const lines = fullRows.length + fullCols.length
    const gained = shape.cells.length * 5 + lines * 50 + (lines > 1 ? (lines - 1) * 30 : 0)
    const nextScore = score + gained
    setScore(nextScore)
    setBoard(next)
    setHover(null)
    setMessage(
      lines > 0
        ? `Cleared ${lines} line${lines > 1 ? 's' : ''} for +${gained} points.`
        : `Placed for +${gained} points.`,
    )

    let nextTray = tray.map((s, i) => (i === selected ? null : s))
    if (nextTray.every(s => !s)) nextTray = newTray()
    setTray(nextTray)
    const nextSelected = nextTray.findIndex(Boolean)
    setSelected(nextSelected >= 0 ? nextSelected : 0)

    if (nextScore >= target) {
      finish(nextScore, true)
      return
    }
    const remaining = nextTray.filter(Boolean)
    if (remaining.length && remaining.every(s => !fitsAnywhere(next, s))) {
      finish(nextScore, false)
    }
  }

  const restart = () => {
    reportedRef.current = false
    setBoard(emptyBoard())
    setTray(newTray())
    setSelected(0)
    setHover(null)
    setScore(0)
    setFinished(null)
    setMessage('Tap a shape, then tap the board to place it.')
  }

  useEffect(() => {
    if (finished) reportComplete(finished.score, finished.won)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [finished])

  return (
    <div className="bbp">
      <style>{CSS}</style>
      <div className="bbp-head">
        <div>
          <div className="bbp-title">{settings.heading_1 || 'Block Blaster'}</div>
          <div className="bbp-sub">Fill a full row or column to clear it. Score {target} to complete.</div>
        </div>
        <div className="bbp-scores">
          <div className="bbp-score"><small>Score</small><b>{score}</b></div>
          <div className="bbp-score"><small>Best</small><b>{Math.max(best, score)}</b></div>
        </div>
      </div>
      <div className="bbp-progress" aria-hidden="true">
        <i style={{ width: `${Math.min(100, (score / target) * 100)}%` }} />
      </div>

      <div className="bbp-board" role="grid" aria-label="Block Blaster board">
        {board.map((rowCells, r) => rowCells.map((cell, c) => {
          const key = `${r},${c}`
          const cls = [
            'bbp-cell',
            cell ? 'filled' : '',
            previewCells.ok.has(key) ? 'preview' : '',
            previewCells.bad.has(key) ? 'bad' : '',
          ].join(' ')
          return (
            <button
              key={key}
              type="button"
              role="gridcell"
              aria-label={`Row ${r + 1}, column ${c + 1}${cell ? ', filled' : ''}`}
              className={cls}
              style={cell ? { background: cell } : undefined}
              onClick={() => place(r, c)}
              onMouseEnter={() => setHover({ r, c })}
              onMouseLeave={() => setHover(null)}
              onFocus={() => setHover({ r, c })}
            />
          )
        }))}
      </div>

      <div className="bbp-msg" role="status">{message}</div>

      <div className="bbp-tray">
        {tray.map((s, i) => {
          if (!s) return <div key={i} className="bbp-shape used" aria-hidden="true" />
          const rows = Math.max(...s.cells.map(([r]) => r)) + 1
          const cols = Math.max(...s.cells.map(([, c]) => c)) + 1
          const filled = new Set(s.cells.map(([r, c]) => `${r},${c}`))
          return (
            <button
              key={i}
              type="button"
              className={`bbp-shape${selected === i ? ' sel' : ''}`}
              aria-label={`Select shape ${i + 1}`}
              aria-pressed={selected === i}
              onClick={() => { setSelected(i); setMessage('Now tap the board to place it.') }}
            >
              <span
                className="bbp-shape-grid"
                style={{ gridTemplateColumns: `repeat(${cols}, 18px)`, gridTemplateRows: `repeat(${rows}, 18px)` }}
              >
                {Array.from({ length: rows * cols }, (_, idx) => {
                  const r = Math.floor(idx / cols)
                  const c = idx % cols
                  const on = filled.has(`${r},${c}`)
                  return (
                    <span
                      key={idx}
                      className={`bbp-shape-cell${on ? '' : ' off'}`}
                      style={on ? { background: s.color } : undefined}
                    />
                  )
                })}
              </span>
            </button>
          )
        })}
      </div>

      {finished && (
        <div className="bbp-overlay">
          <div className="bbp-card" role="dialog" aria-modal="true" aria-label="Round complete">
            <h2>{finished.won ? 'Target reached' : 'No moves left'}</h2>
            <p>
              You scored <b style={{ color: '#f5c842' }}>{finished.score}</b>
              {finished.won ? ` and cleared the ${target}-point target.` : `. The target was ${target} points.`}
            </p>
            <button type="button" className="bbp-btn" onClick={restart}>Play again</button>
            <button
              type="button"
              className="bbp-btn-ghost"
              onClick={() => {
                /* Completion was already reported when the round ended;
                   Finish just hands control back to the arcade shell. */
                try {
                  if (window.self !== window.top) {
                    window.parent.postMessage({ type: 'pg:game-complete' }, '*')
                    return
                  }
                } catch { /* fall through to restart */ }
                restart()
              }}
            >
              Finish
            </button>
          </div>
        </div>
      )}
    </div>
  )
}
