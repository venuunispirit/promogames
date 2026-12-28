import { useState, useEffect, useCallback, useMemo, useRef } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import GameModal from '../components/GameModal'
import { usePromoCoins } from '../context/PromoCoinsContext'
import './ArcadeRedesign.css'

/* PromoGames PLAY / Arcade — rebuilt pin-to-pin from the approved mockup
   (ts-spaces/promogames-play-mockup-options, Option A "Neon Arena").
   Markup/class names mirror the mockup; ArcadeRedesign.css is the mockup
   CSS scoped under .pgx. The 48 games below are the mockup list (exact
   approved thumbnails in public/approved-thumbnails/<key>.jpg), so the
   grid always shows 48 — live API data (play_count + the real game object
   for GameModal) is merged in by slug/name when /api/play/play-page-games
   responds. Play Now opens the FULL OG game via GameModal, never a
   mockup base game. */

const GAMES48 = [["flappy", "Flappy Bird", "Arcade", 10], ["tetris", "Tetris Blocks", "Puzzle", 10], ["snake", "Snake", "Arcade", 10], ["2048", "2048", "Puzzle", 10], ["bubbleshooter", "Bubble Shooter", "Arcade", 10], ["quiz", "Quiz Battle", "Quiz", 10], ["memory", "Memory Match", "Puzzle", 10], ["minesweeper", "Minesweeper", "Puzzle", 10], ["spin", "Spin & Win", "Luck", 10], ["ludo", "Ludo", "Board", 10], ["carrom", "Carrom", "Board", 10], ["chess", "Chess", "Board", 10], ["snakeandladder", "Snakes & Ladders", "Board", 10], ["candyblast", "Candy Blast", "Puzzle", 10], ["blockblaster", "Block Blaster", "Puzzle", 10], ["classicmaze", "Classic Maze", "Puzzle", 10], ["bowling", "Bowling", "Sports", 10], ["connect4", "Connect 4", "Board", 10], ["sudoku", "Sudoku", "Puzzle", 10], ["tictactoe", "Tic Tac Toe", "Board", 10], ["whackamole", "Whack-a-Mole", "Arcade", 10], ["wordscramble", "Word Scramble", "Quiz", 10], ["math", "Math Challenge", "Quiz", 10], ["breakout", "Breakout", "Arcade", 10], ["arrowescape", "Arrow Escape", "Puzzle", 10], ["bejeweled", "Bejeweled", "Puzzle", 10], ["bounce", "Bounce", "Arcade", 10], ["carlaunch", "Car Launch", "Arcade", 10], ["catch", "Catch It", "Arcade", 10], ["crossword", "Crossword", "Quiz", 10], ["hanoi", "Tower of Hanoi", "Puzzle", 10], ["jigsaw", "Jigsaw", "Puzzle", 10], ["nagaraja", "Nagaraja", "Arcade", 10], ["pouring", "Water Sort", "Puzzle", 10], ["reaction", "Reaction Test", "Arcade", 10], ["rps", "Rock Paper Scissors", "Luck", 10], ["screw", "Screw Puzzle", "Puzzle", 10], ["simon", "Simon Says", "Arcade", 10], ["soundify", "Soundify", "Quiz", 10], ["space", "Space Shooter", "Arcade", 10], ["spotreg", "Spot Registration", "Puzzle", 10], ["stack", "Stack Tower", "Arcade", 10], ["stickmaze", "Stick Maze", "Puzzle", 10], ["stressbuster", "Stress Buster", "Arcade", 10], ["tictactoemulti", "Tic Tac Toe Multi", "Board", 10], ["tower", "Tower Builder", "Arcade", 10], ["typer", "Speed Typer", "Quiz", 10], ["wordsearch", "Word Search", "Quiz", 10]]
const CATS = ['All', 'Arcade', 'Puzzle', 'Board', 'Quiz', 'Luck', 'Sports']
const CATCOL = { Arcade: '#38bdf8', Puzzle: '#c040ff', Board: '#f5c842', Quiz: '#4ade80', Luck: '#fb7185', Sports: '#fb923c' }
const HOW = {
 "2048": "Swipe or use the arrows to slide tiles. Reach the 256 tile to complete.",
 "flappy": "Tap or press Space to flap. Fly through 5 pipes to complete the round.",
 "tetris": "Move and rotate the falling blocks. Clear 3 lines to complete the round.",
 "snake": "Swipe or use the arrows to steer. Eat 8 apples to complete the round.",
 "bubbleshooter": "Tap a column to shoot a bubble up. Match 3 of a colour to pop them \u2014 pop 12 to complete.",
 "quiz": "Answer 5 questions. Every correct answer adds to your score.",
 "memory": "Flip two cards at a time and match all 6 pairs.",
 "minesweeper": "Tap to reveal a square. Numbers show nearby mines. Reveal every safe square \u2014 avoid the mines!",
 "spin": "Tap Spin and let the wheel decide your PromoCoins.",
 "ludo": "Roll the dice and race your token home before the computer. Land on the computer to send it back!",
 "carrom": "Drag back from the striker and release to flick. Pocket 5 coins.",
 "chess": "Tap a piece, then tap where it should move. Capture the computer's king to win.",
 "snakeandladder": "Roll the dice and race to 100. Ladders climb, snakes bite!",
 "candyblast": "Tap two neighbouring candies to swap them. Match 3 or more to blast \u2014 score 300 to complete.",
 "blockblaster": "Tap a shape, then tap the board to place it. Fill a full row or column to clear it \u2014 score 200.",
 "classicmaze": "Swipe or use the arrows to reach the star.",
 "bowling": "Stop the moving aim in the centre, then stop the power bar. 5 rolls to score big.",
 "connect4": "Tap a column to drop your disc. Connect 4 in a row before the computer.",
 "sudoku": "Tap a square, then tap a number. Every row, column and box needs 1\u20139.",
 "tictactoe": "Get 3 in a row against the computer.",
 "whackamole": "Tap the mole every time it pops up. Whack 15 to complete.",
 "wordscramble": "Unscramble the letters and pick the right word. 5 rounds.",
 "math": "Solve 5 maths questions as fast as you can.",
 "breakout": "Drag to move the paddle and bounce the ball into the bricks. Clear them all!",
 "arrowescape": "Tap an arrow to slide it out. It can only escape if its path to the edge is clear.",
 "bejeweled": "Tap two neighbouring gems to swap. Match 3 or more \u2014 score 300 to complete.",
 "bounce": "Drag the paddle to keep the ball bouncing. 15 bounces to complete.",
 "carlaunch": "Hold the launch button to charge power, release to fly. Land in the target zone \u2014 3 launches.",
 "catch": "Drag the basket and catch 15 falling stars. Don't drop 3!",
 "crossword": "Read the clue and pick the word that fits. 5 clues.",
 "hanoi": "Tap a peg to pick the top disc, tap another peg to drop it. Move the whole tower to the right peg.",
 "jigsaw": "Tap two pieces to swap them. Rebuild the picture.",
 "nagaraja": "The royal cobra is hungry. Swipe or use arrows \u2014 eat 10 orbs to complete.",
 "pouring": "Tap a tube to pick it up, tap another to pour. Sort each colour into its own tube.",
 "reaction": "Wait for green, then tap as fast as you can. 3 rounds.",
 "rps": "Pick rock, paper or scissors. First to 3 wins.",
 "screw": "Tap a screw to unscrew it into its matching colour box. Clear the board.",
 "simon": "Watch the colours light up, then repeat the sequence. Reach round 6.",
 "soundify": "Listen to each clip and pick the correct answer. 5 rounds.",
 "space": "Drag to move your ship \u2014 it fires automatically. Blast 15 aliens.",
 "spotreg": "Register at every station: fill in your details, scan the station QR code, and complete all stations.",
 "stack": "Tap to drop each moving block. Stack 10 layers without toppling.",
 "stickmaze": "Swipe or use the arrows to guide the stick to the star.",
 "stressbuster": "Pop 25 bubbles as they appear. Pure stress relief.",
 "tictactoemulti": "Two players, one phone. X and O take turns \u2014 first to 3 in a row.",
 "tower": "Tap to drop each block and build the tallest tower you can without toppling it.",
 "typer": "Type each word exactly as shown. 5 words against the clock.",
 "wordsearch": "Find the hidden words in the grid. Tap each letter of a word in order."
}
const DESC = {
 "Arcade": "A quick arcade round \u2014 jump in, beat the goal, and pocket your PromoCoins.",
 "Puzzle": "A brain-teasing puzzle round. Solve it to earn your PromoCoins.",
 "Board": "The classic board game, reborn for your phone. Win the round to earn PromoCoins.",
 "Quiz": "Five quick questions. The more you get right, the better the round.",
 "Luck": "Pure luck, pure fun. One round, one reward.",
 "Sports": "Step up and play your shot. Finish the round to earn PromoCoins."
}
const DESC_OVERRIDE = {
 "spotreg": "Spot Registration is a QR station flow: register once, scan the QR code at each station, and fill in that station to complete the round.",
}
const HOT = new Set(['quiz', 'spin', 'ludo', 'chess'])
/* Leaderboard fallback = the mockup sample, used only until/unless
   /api/leaderboard returns real entries. */
const LB_FALLBACK = [
  ['Aarav S.', 12480], ['Priya K.', 11920], ['Rohan M.', 11305], ['Sneha R.', 10760],
  ['Vikram T.', 9980], ['Ananya P.', 9410], ['Kabir D.', 8865], ['Meera J.', 8120],
]

const norm = v => String(v || '').toLowerCase().replace(/[^a-z0-9]/g, '')
const fmt = n => Number(n || 0).toLocaleString('en-IN')
const initials = name => String(name || '?').trim().split(/\s+/).slice(0, 2).map(w => w[0]).join('').toUpperCase() || '?'
/* Mockup plays formula, used only when the API has no real play_count. */
const fallbackPlays = idx => 48 + ((idx * 53) % 170)

const PlayIcon = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M8 5v14l11-7z" /></svg>
)
const TrophyIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M7 4h10v5a5 5 0 0 1-10 0z" /><path d="M7 5H4.5a2.5 2.5 0 0 0 2.6 4.6M17 5h2.5a2.5 2.5 0 0 1-2.6 4.6" /><path d="M12 14v3.5M8.5 20.5h7M9.8 17.5h4.4l.7 3H9.1z" /></svg>
)
const ProfileIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><circle cx="12" cy="8" r="4" /><path d="M4 21c0-4 3.6-6 8-6s8 2 8 6" /></svg>
)
const SearchIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" aria-hidden="true"><circle cx="11" cy="11" r="7" /><path d="m20 20-3.5-3.5" /></svg>
)
const CloseIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18" /></svg>
)
const CheckIcon = () => (
  <svg className="ic" width="30" height="30" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M4.5 12.5l5 5L19.5 6.5" stroke="#4ade80" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" /></svg>
)

function readAuth() {
  const token = localStorage.getItem('playerToken') || sessionStorage.getItem('playerToken')
  let player = null
  try { player = JSON.parse(localStorage.getItem('playerUser') || sessionStorage.getItem('playerUser') || 'null') } catch { player = null }
  return { loggedIn: !!token, player }
}
const lsNum = (k, d = 0) => { const v = Number(localStorage.getItem(k)); return Number.isFinite(v) && localStorage.getItem(k) != null ? v : d }

let apiCache = null

export default function ArcadePage() {
  const location = useLocation()
  const navigate = useNavigate()
  const promo = usePromoCoins()
  const balance = promo?.balance ?? null

  const [apiGames, setApiGames] = useState(apiCache || [])
  const [lbEntries, setLbEntries] = useState(null)
  const [query, setQuery] = useState('')
  const [searchOpen, setSearchOpen] = useState(false)
  const [clearVisible, setClearVisible] = useState(false)
  const [cat, setCat] = useState('All')
  const [sort, setSort] = useState('pop')
  const [settled, setSettled] = useState(false)
  const [sheet, setSheet] = useState(null) // {type:'game',game} | {type:'lb'} | {type:'profile'}
  const [sheetOn, setSheetOn] = useState(false)
  const [nav, setNav] = useState('play')
  const [active, setActive] = useState(null) // GameModal game object
  const [loginCard, setLoginCard] = useState(null) // 'manual' | 'auto' | 'welcome'
  const [loginOn, setLoginOn] = useState(false)
  const [auth, setAuth] = useState(readAuth)
  const [gamesFinished, setGamesFinished] = useState(() => lsNum('pg_guest_games'))
  const [sessionCoins, setSessionCoins] = useState(() => lsNum('pg_guest_session_coins'))
  const [bonusTimer, setBonusTimer] = useState('--:--:--')

  const searchInputRef = useRef(null)
  const gamesSecRef = useRef(null)
  const searchJumpedRef = useRef(false)
  const finishedPendingRef = useRef(false)
  const countedRef = useRef(false)
  const activeRef = useRef(null)
  activeRef.current = active
  const authRef = useRef(auth)
  authRef.current = auth

  /* ---------- data ---------- */
  const loadGames = useCallback(async () => {
    try {
      const r = await fetch('/api/play/play-page-games', { cache: 'no-store' })
      const d = await r.json()
      if (!d.success) throw new Error('bad response')
      const list = [...(d.featured || []), ...(d.promogames || [])]
      apiCache = list
      setApiGames(list)
    } catch { /* offline: hardcoded 48 still render */ }
  }, [])

  const loadLeaderboard = useCallback(async () => {
    try {
      const r = await fetch('/api/leaderboard')
      const d = await r.json()
      if (d.success && Array.isArray(d.entries) && d.entries.length) {
        setLbEntries([...d.entries].sort((a, b) => (b.total_pc || 0) - (a.total_pc || 0)))
      }
    } catch { /* fallback sample stays */ }
  }, [])

  useEffect(() => { loadGames(); loadLeaderboard() }, [loadGames, loadLeaderboard])
  useEffect(() => { const t = setTimeout(() => setSettled(true), 950); return () => clearTimeout(t) }, [])
  /* Daily bonus countdown to midnight (approved desktop hero strip). */
  useEffect(() => {
    const tick = () => {
      const now = new Date(); const end = new Date(now); end.setHours(24, 0, 0, 0)
      const sec = Math.max(0, Math.floor((end - now) / 1000))
      const pad = n => String(n).padStart(2, '0')
      setBonusTimer(`${pad(Math.floor(sec / 3600))}:${pad(Math.floor(sec % 3600 / 60))}:${pad(sec % 60)}`)
    }
    tick(); const id = setInterval(tick, 1000); return () => clearInterval(id)
  }, [])
  /* Arcade is always the dark Neon Arena, whatever the app theme is. */
  useEffect(() => {
    const prev = document.body.style.background
    document.body.style.background = '#07040f'
    return () => { document.body.style.background = prev }
  }, [])

  /* Merge the hardcoded 48 with live API rows. A backend row's slug is
     often a branded variant (e.g. "flappy-bird") while its category is
     the canonical game key ("flappy"), so match in passes: exact slug,
     then category (with backend aliases), then name. Each API row is
     claimed by at most one tile; unclaimed tiles play through the
     frontend synthetic fallback in PlayerPage. */
  const games = useMemo(() => {
    const CATEGORY_ALIASES = {
      tictactoemultiplayer: 'tictactoemulti',
      spotregistration: 'spotreg',
      maze: 'classicmaze',
      frustration: 'stressbuster',
    }
    const claimed = new Set()
    const claim = g => { if (g) claimed.add(g.id ?? g); return g || null }
    const unclaimed = g => g && !claimed.has(g.id ?? g)
    const bySlug = new Map()
    const byCategory = new Map()
    const byName = new Map()
    for (const g of apiGames) {
      // House tiles only map to PromoGames' own games — never a branded
      // client game that merely shares a category (e.g. a client quiz
      // must not become the Quiz Battle tile).
      if (g.game_type && g.game_type !== 'promogames') continue
      if (g.client_slug && norm(g.client_slug) !== 'promogames') continue
      if (g.slug && !bySlug.has(norm(g.slug))) bySlug.set(norm(g.slug), g)
      const catKey = CATEGORY_ALIASES[norm(g.category)] || norm(g.category)
      if (catKey && !byCategory.has(catKey)) byCategory.set(catKey, g)
      if (g.name && !byName.has(norm(g.name))) byName.set(norm(g.name), g)
    }
    const tiles = GAMES48.map(([key, name, category, pc], idx) => (
      { key, name, cat: category, pc, idx, api: null, plays: fallbackPlays(idx) }
    ))
    for (const pass of ['slug', 'category', 'name']) {
      for (const tile of tiles) {
        if (tile.api) continue
        const candidate = pass === 'slug'
          ? bySlug.get(norm(tile.key))
          : pass === 'category'
            ? byCategory.get(norm(tile.key))
            : byName.get(norm(tile.name))
        if (unclaimed(candidate)) tile.api = claim(candidate)
      }
    }
    for (const tile of tiles) {
      if (tile.api && tile.api.play_count != null) tile.plays = Number(tile.api.play_count) || 0
    }
    return tiles
  }, [apiGames])

  const shown = useMemo(() => {
    const q = query.trim().toLowerCase()
    const list = games.filter(g => (cat === 'All' || g.cat === cat) && (!q || g.name.toLowerCase().includes(q)))
    if (sort === 'az') return [...list].sort((a, b) => a.name.localeCompare(b.name))
    if (sort === 'pc') return [...list].sort((a, b) => b.pc - a.pc || a.idx - b.idx)
    return list // Popular = mockup order (curated), as in the mockup
  }, [games, cat, query, sort])

  const countFor = c => (c === 'All' ? GAMES48.length : GAMES48.filter(g => g[2] === c).length)
  const secTitle = query.trim() ? 'Search Results' : cat === 'All' ? 'All Games' : `${cat} Games`

  /* ---------- sheet / login card plumbing (mockup transitions) ---------- */
  const openSheet = useCallback((next, navKey) => {
    setSheet(next)
    if (navKey) setNav(navKey)
    requestAnimationFrame(() => requestAnimationFrame(() => setSheetOn(true)))
  }, [])
  const closeSheet = useCallback(() => { setSheetOn(false); setNav('play') }, [])

  const openLogin = useCallback(source => {
    if (authRef.current.loggedIn) return
    setLoginCard(source)
    requestAnimationFrame(() => requestAnimationFrame(() => setLoginOn(true)))
    setTimeout(() => document.getElementById('pg-login-primary')?.focus({ preventScroll: true }), 460)
  }, [])
  const hideLogin = useCallback(() => setLoginOn(false), [])
  const dismissLogin = useCallback(() => {
    hideLogin()
    /* Maybe later on the auto reminder: stay quiet for the next 5
       finished games, then remind once again (mockup rule). */
    setLoginCard(prev => {
      if (prev === 'auto' && !authRef.current.loggedIn) {
        localStorage.setItem('pg_guest_since_prompt', '0')
        localStorage.setItem('pg_guest_next_prompt_after', '5')
      }
      return prev
    })
  }, [hideLogin])

  useEffect(() => {
    if (location.state?.welcomeBonus === true) {
      setAuth(readAuth())
      promo?.refresh?.()
      setLoginCard('welcome')
      requestAnimationFrame(() => requestAnimationFrame(() => setLoginOn(true)))
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  /* Scroll lock while a sheet / login card is up (mockup body.lock). */
  useEffect(() => {
    if (!sheetOn && !loginOn) return
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => { document.body.style.overflow = prev }
  }, [sheetOn, loginOn])

  useEffect(() => {
    const onKey = e => {
      if (e.key !== 'Escape') return
      if (loginOn) dismissLogin()
      else if (sheetOn) closeSheet()
    }
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [loginOn, sheetOn, dismissLogin, closeSheet])

  /* ---------- guest reminder: after 1 finished game, snooze 5 ---------- */
  const countFinishedGame = useCallback(() => {
    if (countedRef.current) return
    countedRef.current = true
    finishedPendingRef.current = false
    const total = lsNum('pg_guest_games') + 1
    localStorage.setItem('pg_guest_games', String(total))
    setGamesFinished(total)
    if (authRef.current.loggedIn) return
    const coins = lsNum('pg_guest_session_coins') + 10
    localStorage.setItem('pg_guest_session_coins', String(coins))
    setSessionCoins(coins)
    const since = lsNum('pg_guest_since_prompt') + 1
    const nextAfter = lsNum('pg_guest_next_prompt_after', 1) || 1
    localStorage.setItem('pg_guest_since_prompt', String(since))
    if (since >= nextAfter) {
      /* Remind once the player is back on the arcade, never mid-game. */
      setTimeout(() => {
        if (!authRef.current.loggedIn && !activeRef.current) openLogin('auto')
      }, 650)
    }
  }, [openLogin])

  useEffect(() => {
    const onMessage = e => {
      const type = e.data?.type
      if (type === 'pg:game-complete') {
        /* PlayerPage sends this when a finished game is closed from its
           thank-you screen — that is the "1 finished game" moment. */
        setActive(null)
        loadGames()
        countFinishedGame()
      } else if (type === 'pg:promocoins:reward') {
        finishedPendingRef.current = true
      } else if (type === 'pg:auth') {
        setActive(null)
        setAuth(readAuth())
        loadGames()
        promo?.refresh?.()
        if (e.data.registered) {
          setLoginCard('welcome')
          requestAnimationFrame(() => requestAnimationFrame(() => setLoginOn(true)))
        }
      }
    }
    window.addEventListener('message', onMessage)
    return () => window.removeEventListener('message', onMessage)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [loadGames, countFinishedGame])

  const closeGameModal = useCallback(() => {
    setActive(null)
    loadGames()
    /* Closed by hand after a backend-confirmed finish: still counts.
       Closed without finishing: no count, no reminder. */
    if (finishedPendingRef.current) countFinishedGame()
  }, [loadGames, countFinishedGame])

  /* ---------- play ---------- */
  const toModalGame = g => g.api
    ? {
        ...g.api,
        key: g.key,
        synthetic: false,
        name: g.api.name || g.name,
        category: g.api.category || g.cat,
        play_count: g.plays,
      }
    : {
        /* No backend row: PlayerPage synthesizes this game frontend-only.
           The pg- id marks it synthetic so GameModal skips play-count /
           score API calls that would 404 against a non-existent row. */
        id: `pg-${g.key}`,
        key: g.key,
        synthetic: true,
        name: g.name,
        slug: g.key,
        client_slug: '',
        category: g.cat,
        play_count: g.plays,
      }

  const playGame = g => {
    closeSheet()
    finishedPendingRef.current = false
    countedRef.current = false
    setActive(toModalGame(g))
  }
  const spinGame = games.find(g => g.key === 'spin')

  /* ---------- search (mockup expanding navbar search) ---------- */
  const openSearch = () => {
    setClearVisible(true)
    setSearchOpen(true)
    requestAnimationFrame(() => {
      const input = searchInputRef.current
      if (!input) return
      try { input.focus({ preventScroll: true }) } catch { input.focus() }
      const end = input.value.length
      try { input.setSelectionRange(end, end) } catch { /* noop */ }
    })
  }
  const closeSearch = useCallback(() => {
    setSearchOpen(false)
    setTimeout(() => setClearVisible(false), 430)
    if (document.activeElement === searchInputRef.current) searchInputRef.current.blur()
    searchJumpedRef.current = false
  }, [])
  const onSearchChange = value => {
    setQuery(value)
    if (!value.trim()) { searchJumpedRef.current = false; return }
    if (!searchJumpedRef.current && gamesSecRef.current) {
      const secY = gamesSecRef.current.getBoundingClientRect().top + window.scrollY
      if (window.scrollY > secY + 240) {
        searchJumpedRef.current = true
        gamesSecRef.current.scrollIntoView({ behavior: 'smooth' })
      }
    }
  }
  const clearFilters = () => {
    setQuery('')
    setCat('All')
    searchJumpedRef.current = false
    closeSearch()
  }

  /* ---------- nav actions ---------- */
  const goPlay = () => { closeSheet(); window.scrollTo({ top: 0, behavior: 'smooth' }) }
  const openLeaderboard = () => { loadLeaderboard(); openSheet({ type: 'lb' }, 'lb') }
  const openProfile = () => openSheet({ type: 'profile' }, 'profile')
  const loginButtonTap = () => { if (auth.loggedIn) openProfile(); else openLogin('manual') }
  const logout = () => {
    ;['playerToken', 'playerUser'].forEach(k => { localStorage.removeItem(k); sessionStorage.removeItem(k) })
    setAuth(readAuth())
    promo?.refresh?.()
    closeSheet()
  }

  /* ---------- leaderboard rows ---------- */
  const lbRows = lbEntries
    ? lbEntries.slice(0, 8).map((e, i) => ({ name: e.player_name || 'Player', score: e.total_pc || 0, rank: e.rank || i + 1, id: e.id, email: e.email }))
    : LB_FALLBACK.map(([name, score], i) => ({ name, score, rank: i + 1 }))
  const me = lbEntries && auth.player
    ? lbEntries.find(e => e.id === auth.player.id || (auth.player.email && e.email === auth.player.email))
    : null
  const youRank = me ? (me.rank || lbEntries.indexOf(me) + 1) : lbEntries ? '—' : 24
  const youScore = me ? (me.total_pc || 0) : (balance ?? sessionCoins)
  const youName = auth.loggedIn ? (auth.player?.name || 'Player') : 'You · Guest'
  const youAvatar = auth.loggedIn ? initials(auth.player?.name || 'Player') : 'You'

  const lbScore = n => (
    <span className="lbScore"><img src="/redesign/promocoin.webp" alt="" />{fmt(n)}</span>
  )
  const lbSpot = (i, cls) => lbRows[i] ? (
    <div className={`lbSpot ${cls}`} key={cls}>
      <div className="lbAvatar">{initials(lbRows[i].name)}</div>
      <div className="lbName">{lbRows[i].name}</div>
      {lbScore(lbRows[i].score)}
      <div className="lbBar">{i + 1}</div>
    </div>
  ) : null

  const sheetGame = sheet?.type === 'game' ? games.find(g => g.key === sheet.game.key) || sheet.game : null
  const playerFirst = auth.player?.name?.split(' ')[0] || 'Player'

  return (
    <div className="pgx">
      <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Inter:wght@800;900&display=swap" />
      <div className="wrap">
        {/* ===== Pill navbar ===== */}
        <div className={`topbar${searchOpen ? ' search-open' : ''}`} id="topbar">
          <button type="button" className="logo" onClick={() => navigate('/')} aria-label="PromoGames home">
            <i><PlayIcon /></i>Promo<em>Games</em>
          </button>
          <div className={`navSearch${query ? ' hasQ' : ''}`} role="search">
            <button
              type="button"
              className="navSearchBtn"
              aria-label={searchOpen ? 'Close search' : 'Search games'}
              aria-expanded={searchOpen}
              aria-controls="pg-search-input"
              onPointerDown={e => e.preventDefault()}
              onClick={() => (searchOpen ? closeSearch() : openSearch())}
            >
              <SearchIcon />
            </button>
            <input
              id="pg-search-input"
              ref={searchInputRef}
              type="search"
              placeholder="Search games..."
              aria-label="Search games"
              autoComplete="off"
              enterKeyHint="search"
              tabIndex={searchOpen ? 0 : -1}
              value={query}
              onChange={e => onSearchChange(e.target.value)}
              onBlur={() => setTimeout(() => {
                if (document.activeElement !== searchInputRef.current && !searchInputRef.current?.value) closeSearch()
              }, 150)}
              onKeyDown={e => {
                if (e.key === 'Enter') closeSearch()
                else if (e.key === 'Escape') { if (query) onSearchChange(''); closeSearch() }
              }}
            />
            <button
              type="button"
              className="navSearchClear"
              aria-label={query ? 'Clear search' : 'Close search'}
              tabIndex={searchOpen ? 0 : -1}
              hidden={!clearVisible}
              onPointerDown={e => e.preventDefault()}
              onClick={() => { if (query) { onSearchChange(''); searchInputRef.current?.focus() } else closeSearch() }}
            >
              <CloseIcon />
            </button>
          </div>
          {auth.loggedIn && (
            <div className="coins" aria-label={`PromoCoins balance ${fmt(balance ?? 0)}`}>
              <img src="/redesign/promocoin.webp" alt="" /><span className="balNum">{fmt(balance ?? 0)}</span>
            </div>
          )}
          <button
            type="button"
            className={`login${auth.loggedIn ? ' logged' : ''}`}
            onClick={loginButtonTap}
            aria-label={auth.loggedIn ? 'Open your profile' : 'Log in'}
          >
            {auth.loggedIn ? <><span className="avatarDot">{initials(auth.player?.name || 'Player')}</span>{playerFirst}</> : 'Log in'}
          </button>
        </div>

        {/* ===== Hero ===== */}
        <section className="heroA">
          <div className="txt">
            <h2>Play.<br /><span>Earn.</span><br />Redeem.</h2>
            <p>Play quick games, climb the leaderboard and unlock daily rewards.</p>
            <div className="heroStats">
              <span><b>48</b> games to play</span>
              <span><img src="/redesign/promocoin.webp" alt="" /><b>+10</b> on every win</span>
              <span>New rewards daily</span>
            </div>
          </div>
          <img className="art" src="/redesign/mascot.webp" alt="PromoGames mascot" />
          <img className="heroCoin c1" src="/redesign/promocoin.webp" alt="" />
          <img className="heroCoin c2" src="/redesign/promocoin.webp" alt="" />
          <img className="heroCoin c3" src="/redesign/promocoin.webp" alt="" />
          <div className="ctaRow">
            <button type="button" className="btnP" onClick={() => gamesSecRef.current?.scrollIntoView({ behavior: 'smooth' })}>
              <PlayIcon />Start Playing
            </button>
            <button type="button" className="btnG" onClick={() => spinGame && openSheet({ type: 'game', game: spinGame })}>Daily Spin</button>
          </div>
          <div className="heroStrip">
            <div>
              <div className="stripLabel"><PlayIcon />Trending now</div>
              <div className="trendRow">
                {['quiz', 'spin', 'ludo'].map(key => {
                  const g = games.find(x => x.key === key)
                  return g ? (
                    <button key={key} type="button" className="trendTile" onClick={() => openSheet({ type: 'game', game: g })}>
                      <img className="th" src={`/approved-thumbnails/${g.key}.jpg`} alt={g.name} />
                      <span className="tt"><span className="tn">{g.name}</span><span className="tc"><img src="/redesign/promocoin.webp" alt="" />+{g.pc}</span></span>
                    </button>
                  ) : null
                })}
              </div>
            </div>
            <div>
              <div className="stripLabel gold"><TrophyIcon />Top player</div>
              <button type="button" className="topPlayer" onClick={openLeaderboard}>
                <span className="lbAvatar">{lbRows[0] ? initials(lbRows[0].name) : '—'}</span>
                <span><span className="tpName">{lbRows[0]?.name || '—'}</span><span className="tpScore"><img src="/redesign/promocoin.webp" alt="" />{fmt(lbRows[0]?.score || 0)} coins</span></span>
              </button>
            </div>
            <div>
              <div className="stripLabel gold">Daily bonus</div>
              <button type="button" className="dailyBonus" onClick={loginButtonTap}>
                <img src="/redesign/promocoin.webp" alt="" />
                <span><span className="dbAmt">+100 PromoCoins</span><span className="dbSub">Resets in <b>{bonusTimer}</b></span></span>
              </button>
            </div>
          </div>
        </section>

        {/* ===== Category chips (one row, horizontal scroll, counts) ===== */}
        <div className="chips">
          {CATS.map(c => (
            <button
              key={c}
              type="button"
              className={`chip${cat === c ? ' on' : ''}`}
              onClick={e => {
                setCat(c)
                e.currentTarget.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' })
              }}
            >
              {c}<span className="chipN">{countFor(c)}</span>
            </button>
          ))}
        </div>

        {/* ===== Section head + sort ===== */}
        <div className="sec" id="gamesSec" ref={gamesSecRef}>
          <h2>{secTitle}</h2>
          <span>{shown.length}{shown.length === 1 ? ' GAME' : ' GAMES'}</span>
          <div className="spacer" />
          <div className="sortBar" role="group" aria-label="Sort games">
            <button type="button" className={sort === 'pop' ? 'on' : ''} onClick={() => setSort('pop')}>Popular</button>
            <button type="button" className={sort === 'az' ? 'on' : ''} onClick={() => setSort('az')}>A-Z</button>
          </div>
        </div>

        {/* ===== Games grid (always 48) ===== */}
        <div className={`gridA${settled ? ' settled' : ''}`} id="grid">
          {shown.map((g, i) => (
            <button
              key={g.key}
              type="button"
              className="tile"
              style={{ animationDelay: `${Math.min(g.idx * 22, 380)}ms` }}
              onClick={() => openSheet({ type: 'game', game: g })}
              aria-label={`Open ${g.name}`}
            >
              <span className="thumbWrap">
                <img className="thumb" src={`/approved-thumbnails/${g.key}.jpg`} alt={g.name} loading={i < 12 ? 'eager' : 'lazy'} decoding="async" width="512" height="512" />
                {HOT.has(g.key) && <span className="hotTag">HOT</span>}
                <span className="pc"><img src="/redesign/promocoin.webp" alt="" />+{g.pc}</span>
                <span className="playFab"><PlayIcon /></span>
              </span>
              <span className="name">{g.name}</span>
              <span className="meta">
                <i style={{ background: CATCOL[g.cat] }} />{g.cat}<span className="sep" /><PlayIcon /><span className="pn">{fmt(g.plays)}</span>
              </span>
            </button>
          ))}
        </div>
        <div className="empty" style={{ display: shown.length ? 'none' : 'block' }}>
          <b>No games found</b>Try another search or category.<br />
          <button type="button" onClick={clearFilters}>Clear filters</button>
        </div>

        {/* ===== Floating bottom nav ===== */}
        <nav className="bottomnav" aria-label="Arcade">
          <button type="button" className={nav === 'play' ? 'on' : ''} onClick={goPlay}><PlayIcon />Play</button>
          <button type="button" className={nav === 'lb' ? 'on' : ''} onClick={openLeaderboard}><TrophyIcon />Leaderboard</button>
          <button type="button" className={nav === 'profile' ? 'on' : ''} onClick={openProfile}><ProfileIcon />Profile</button>
        </nav>
      </div>

      {/* ===== Bottom sheet: game / leaderboard / profile ===== */}
      <div className={`scrim${sheetOn ? ' on' : ''}`} aria-hidden="true" onClick={closeSheet} />
      <div
        className={`sheet${sheet?.type === 'lb' ? ' lb' : ''}${sheetOn ? ' on' : ''}`}
        role="dialog"
        aria-modal="true"
        aria-hidden={!sheetOn}
        aria-label={sheet?.type === 'lb' ? 'Leaderboard' : sheet?.type === 'profile' ? 'Profile' : sheetGame?.name || 'Game'}
      >
        {sheet && (
          <>
            <div className="grab" />
            <button type="button" className="sheetX" onClick={closeSheet} aria-label="Close"><CloseIcon /></button>
            {sheet.type === 'game' && sheetGame && (
              <>
                <div className="sheetTop">
                  <img className="cover" src={`/approved-thumbnails/${sheetGame.key}.jpg`} alt={sheetGame.name} />
                  <div>
                    <h3>{sheetGame.name.toUpperCase()}</h3>
                    <div className="catline">{sheetGame.cat} · Free to play</div>
                    <div className="playsline"><PlayIcon /> {fmt(sheetGame.plays)} plays · No download</div>
                    <span className="rewardChip"><img src="/redesign/promocoin.webp" alt="" />Win +{sheetGame.pc} PromoCoins</span>
                  </div>
                </div>
                <p className="desc">{DESC_OVERRIDE[sheetGame.key] || DESC[sheetGame.cat]}</p>
                <p className="how"><b>How to play:</b> {HOW[sheetGame.key]}</p>
                <button type="button" className="btnP" onClick={() => playGame(sheetGame)}><PlayIcon />Play Now</button>
              </>
            )}
            {sheet.type === 'lb' && (
              <>
                <div className="lbHead">
                  <div className="lbIc"><TrophyIcon /></div>
                  <div><h3>LEADERBOARD</h3><p>Top PromoCoin earners this week</p></div>
                </div>
                <div className="lbPodium">{lbSpot(1, 'p2')}{lbSpot(0, 'p1')}{lbSpot(2, 'p3')}</div>
                {lbRows.slice(3).map((row, i) => (
                  <div className="lbRow" key={`${row.name}-${i}`}>
                    <span className="lbRank">{i + 4}</span>
                    <div className="lbAvatar">{initials(row.name)}</div>
                    <div className="lbName">{row.name}</div>
                    {lbScore(row.score)}
                  </div>
                ))}
                <div className="lbRow you">
                  <span className="lbRank">{youRank}</span>
                  <div className="lbAvatar">{youAvatar}</div>
                  <div className="lbName">{youName}</div>
                  {lbScore(youScore)}
                </div>
              </>
            )}
            {sheet.type === 'profile' && (
              <>
                <div className="profileHead">
                  <div className="profileAvatar">{auth.loggedIn ? initials(auth.player?.name || 'Player') : 'G'}</div>
                  <div>
                    <h3>{auth.loggedIn ? (auth.player?.name || 'PLAYER').toUpperCase() : 'GUEST'}</h3>
                    <p>{auth.loggedIn ? 'Logged in · progress saved' : 'Playing as guest · progress not saved'}</p>
                  </div>
                </div>
                <div className="profileStats">
                  <div className="profileStat"><small>PromoCoins</small><b className="gold">{fmt(balance ?? sessionCoins)}</b></div>
                  <div className="profileStat"><small>Games finished</small><b>{gamesFinished}</b></div>
                </div>
                <p className="profileNote">
                  {auth.loggedIn
                    ? 'Your PromoCoins, progress and leaderboard place are saved to your account.'
                    : 'Log in to save your PromoCoins and progress — and claim 100 PromoCoins as a bonus.'}
                </p>
                {auth.loggedIn ? (
                  <div className="profileActions">
                    <button type="button" className="btnGhostWide" onClick={() => navigate('/player/dashboard')}>My Dashboard</button>
                    <button type="button" className="btnGhostWide" onClick={logout}>Log out</button>
                  </div>
                ) : (
                  <button type="button" className="btnP" onClick={() => { closeSheet(); setTimeout(() => openLogin('manual'), 120) }}>
                    Log in &amp; claim 100
                  </button>
                )}
              </>
            )}
          </>
        )}
      </div>

      {/* ===== Guest login reminder / welcome card (mockup) ===== */}
      <div
        className={`loginScrim${loginOn ? ' on' : ''}`}
        aria-hidden={!loginOn}
        onClick={e => { if (e.target === e.currentTarget) dismissLogin() }}
      >
        {loginCard && (
          <div className="loginCard" role="dialog" aria-modal="true" aria-labelledby="pg-login-title">
            <button type="button" className="loginX" onClick={dismissLogin} aria-label="Close"><CloseIcon /></button>
            {loginCard === 'welcome' ? (
              <>
                <div className="successMark"><CheckIcon /></div>
                <span className="loginBonus"><img src="/redesign/promocoin.webp" alt="" />+100 PromoCoins added</span>
                <h3 id="pg-login-title">You’re in!</h3>
                <p>Your PromoCoins and progress will now be saved. Your 100 PromoCoins login bonus is in your balance.</p>
                <div className="loginMeta">
                  <span>Balance <b>{balance != null ? fmt(balance) : '—'}</b></span>
                  <span>Progress <b>saved</b></span>
                </div>
                <button type="button" className="btnP" id="pg-login-primary" onClick={hideLogin}>Continue playing</button>
              </>
            ) : (
              <>
                <div className="loginArt"><img src="/redesign/mascot.webp" alt="PromoGames mascot" /></div>
                <span className="loginBonus"><img src="/redesign/promocoin.webp" alt="" />+100 PromoCoins bonus</span>
                <h3 id="pg-login-title">Your progress isn’t saved yet</h3>
                <p>
                  You’re playing as a guest, so your PromoCoins and game progress won’t be saved.
                  Log in to keep them — and claim <b style={{ color: '#f5c842' }}>100 PromoCoins</b> as a bonus.
                </p>
                <div className="loginMeta">
                  {sessionCoins > 0
                    ? <span>Earned as guest <b>+{fmt(sessionCoins)}</b></span>
                    : <span>Guest progress <b>not saved</b></span>}
                  <span>Login bonus <b>+100</b></span>
                </div>
                <button type="button" className="btnP" id="pg-login-primary" onClick={() => navigate('/login')}>
                  Log in &amp; claim 100
                </button>
                <button type="button" className="loginLater" onClick={dismissLogin}>Maybe later</button>
                <p className="loginFine">No pressure — keep playing as a guest if you prefer.</p>
              </>
            )}
          </div>
        )}
      </div>

      {/* ===== Full OG game ===== */}
      {active && (
        <GameModal
          game={active}
          allGames={games.map(toModalGame)}
          onClose={closeGameModal}
          onSwitch={g => setActive(g)}
          isLoggedIn={auth.loggedIn}
        />
      )}
    </div>
  )
}
