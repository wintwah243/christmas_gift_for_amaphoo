import { useEffect, useMemo, useRef, useState } from 'react'

const LYRICS = [
  // { time: 0, text: '♪ (Add your timed lyrics in src/App.jsx) ♪' },
  { time: 4, text: "It's the most beautiful time of the year..." },
  { time: 9, text: 'Lights fill the streets, spreading so much cheer' },
  { time: 14, text: 'I should be playing in the winter snow...' },
  { time: 19, text: 'But Ima be under the mistletoe' },
  { time: 24, text: 'With you, shawty, with you...' },
  { time: 30, text: '♥ merry christmas ♥' },
]

const GIFT_MESSAGES = [
  {
    id: 'gift1',
    label: 'Gift 1',
    title: 'A Little Secret',
    text: "You make ordinary days feel like a holiday event. Every time you smile, my heart does a tiny 8-bit jump.",
  },
  {
    id: 'gift2',
    label: 'Gift 2',
    title: 'Reason I Like You #1',
    text: "If it is not you, it is not anyone.",
  },
  {
    id: 'gift3',
    label: 'Gift 3',
    title: 'A Christmas Wish',
    text: "If I could wrap one thing this Christmas, it'd be a moment with you under the mistletoe.",
  },
]

const ORNAMENT_MESSAGES = [
  { id: 'o1', color: '#e63946', top: '28%', left: '44%', title: 'Reason I Like You #2', text: 'Picture perfect you dont need no filter.' },
  { id: 'o2', color: '#ffd166', top: '38%', left: '58%', title: 'Reason I Like You #3', text: 'You make my world feel softer and brighter.' },
  { id: 'o3', color: '#ffafcc', top: '46%', left: '36%', title: 'A Tiny Confession', text: 'I look for you in every room, like a hidden bonus level.' },
  { id: 'o4', color: '#7dd3fc', top: '56%', left: '54%', title: 'Reason I Like You #4', text: 'You got a smile that could light up the whole town.' },
]

const LETTER_TEXT = `Dear my favorite person,

Merry Christmas.

I wanted to make you something a little different this year — something small, cozy, and made with a lot of care. Just like the feeling I get whenever I think of you.

You have this beautiful way of making the world feel brighter. Your smile, your laugh, the little things you do... they mean more to me than I can fit into one pixel letter.

So here's my Christmas wish: more laughs with you, more sweet moments, and maybe... a Christmas date?

Always cheering for you,
Shi ♥`

function PixelTree({ onOrnamentClick, onGiftClick }) {
  const lights = [
    { x: 100, y: 78, c: '#ffd166', d: '0s' },
    { x: 78, y: 108, c: '#ffafcc', d: '0.4s' },
    { x: 122, y: 118, c: '#7dd3fc', d: '0.8s' },
    { x: 64, y: 148, c: '#e63946', d: '0.2s' },
    { x: 100, y: 150, c: '#a7f3d0', d: '1s' },
    { x: 136, y: 148, c: '#ffd166', d: '0.6s' },
    { x: 52, y: 186, c: '#7dd3fc', d: '0.3s' },
    { x: 86, y: 190, c: '#ffafcc', d: '1.1s' },
    { x: 118, y: 192, c: '#e63946', d: '0.7s' },
    { x: 150, y: 186, c: '#a7f3d0', d: '0.1s' },
  ]

  return (
    <div className="relative mx-auto w-[280px] sm:w-[340px] md:w-[380px] select-none">
      <svg viewBox="0 0 200 260" className="w-full h-auto" style={{ imageRendering: 'pixelated' }}>
        <defs>
          <filter id="glow">
            <feGaussianBlur stdDeviation="1.5" result="coloredBlur" />
            <feMerge>
              <feMergeNode in="coloredBlur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>
        {/* star */}
        <g className="glow-pulse" filter="url(#glow)">
          <rect x="96" y="6" width="8" height="8" fill="#ffd166" />
          <rect x="88" y="14" width="24" height="8" fill="#ffd166" />
          <rect x="92" y="22" width="16" height="8" fill="#ffd166" />
          <rect x="88" y="30" width="8" height="8" fill="#ffd166" />
          <rect x="104" y="30" width="8" height="8" fill="#ffd166" />
          <rect x="96" y="14" width="8" height="8" fill="#fff6bf" />
        </g>
        {/* tree layers */}
        <g>
          <polygon points="100,38 72,78 128,78" fill="#2d6a4f" />
          <polygon points="100,38 82,78 100,78" fill="#3a8a62" />
          <rect x="72" y="74" width="56" height="6" fill="#1b4332" />
          <polygon points="100,62 58,120 142,120" fill="#2d6a4f" />
          <polygon points="100,62 72,120 100,120" fill="#3f966b" />
          <rect x="58" y="116" width="84" height="6" fill="#1b4332" />
          <polygon points="100,96 42,168 158,168" fill="#1f5a3a" />
          <polygon points="100,96 62,168 100,168" fill="#2d6a4f" />
          <rect x="42" y="164" width="116" height="6" fill="#163a2a" />
          <polygon points="100,136 30,210 170,210" fill="#1b4332" />
          <polygon points="100,136 55,210 100,210" fill="#2a6348" />
          <rect x="30" y="206" width="140" height="6" fill="#122e22" />
        </g>
        {/* snow on branches */}
        <g fill="#f8f9fa" opacity="0.9">
          <rect x="88" y="58" width="24" height="4" />
          <rect x="78" y="90" width="12" height="4" />
          <rect x="112" y="96" width="10" height="4" />
          <rect x="58" y="136" width="16" height="4" />
          <rect x="126" y="142" width="14" height="4" />
          <rect x="44" y="176" width="18" height="4" />
          <rect x="138" y="180" width="16" height="4" />
        </g>
        {/* trunk */}
        <rect x="88" y="210" width="24" height="28" fill="#7a4a2e" />
        <rect x="88" y="210" width="8" height="28" fill="#9a6240" />
        <rect x="76" y="234" width="48" height="10" fill="#5c3622" />
        {/* garland */}
        <path d="M72 86 Q100 100 128 86" stroke="#ffd166" strokeWidth="2" fill="none" strokeDasharray="3 3" />
        <path d="M58 126 Q100 144 142 126" stroke="#ffd166" strokeWidth="2" fill="none" strokeDasharray="3 3" />
        <path d="M44 174 Q100 196 156 174" stroke="#ffd166" strokeWidth="2" fill="none" strokeDasharray="3 3" />
        {/* lights */}
        {lights.map((l, i) => (
          <g key={i} style={{ animation: `blinkLight 1.4s ${l.d} steps(2) infinite` }}>
            <line x1={l.x} y1={l.y - 4} x2={l.x} y2={l.y} stroke="#6b7280" strokeWidth="1" />
            <circle cx={l.x} cy={l.y + 3} r="4" fill={l.c} />
            <circle cx={l.x - 1} cy={l.y + 2} r="1.2" fill="#fff" opacity="0.8" />
          </g>
        ))}
      </svg>

      {/* clickable ornaments (overlayed for easy hit targets) */}
      {ORNAMENT_MESSAGES.map((o) => (
        <button
          key={o.id}
          onClick={() => onOrnamentClick(o)}
          className="absolute w-7 h-7 sm:w-8 sm:h-8 rounded-full border-2 border-white/70 hover:scale-125 transition-transform"
          style={{
            top: o.top,
            left: o.left,
            backgroundColor: o.color,
            boxShadow: `0 0 10px ${o.color}, 0 0 20px ${o.color}`,
            animation: 'blinkLight 2s steps(2) infinite',
          }}
          aria-label={`Open ornament message ${o.title}`}
          title="Click me!"
        />
      ))}

      {/* gifts under tree */}
      <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 flex items-end gap-2 sm:gap-3">
        {GIFT_MESSAGES.map((g, i) => (
          <button
            key={g.id}
            onClick={() => onGiftClick(g)}
            className="relative hover:-translate-y-2 transition-transform focus:outline-none"
            aria-label={`Open ${g.label}`}
            title={g.label}
          >
            <PixelGift color={i === 1 ? '#e63946' : i === 2 ? '#2d6a4f' : '#7c3aed'} ribbon={i === 1 ? '#ffd166' : '#ffafcc'} size={i === 1 ? 54 : 44} />
          </button>
        ))}
      </div>
    </div>
  )
}

function PixelGift({ color = '#e63946', ribbon = '#ffd166', size = 48 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 32 32" style={{ imageRendering: 'pixelated' }}>
      <rect x="3" y="12" width="26" height="17" fill={color} />
      <rect x="3" y="12" width="26" height="4" fill={ribbon} />
      <rect x="14" y="12" width="4" height="17" fill={ribbon} />
      <rect x="2" y="9" width="28" height="5" fill={color} stroke="#000" strokeOpacity="0.15" />
      <rect x="14" y="9" width="4" height="5" fill={ribbon} />
      <rect x="10" y="4" width="5" height="5" fill="none" stroke={ribbon} strokeWidth="2" />
      <rect x="17" y="4" width="5" height="5" fill="none" stroke={ribbon} strokeWidth="2" />
      <rect x="15" y="7" width="2" height="3" fill={ribbon} />
    </svg>
  )
}

function SnowCanvas() {
  const canvasRef = useRef(null)
  const pilesRef = useRef([])
  useEffect(() => {
    const canvas = canvasRef.current
    const ctx = canvas.getContext('2d')
    let w = 0
    let h = 0
    let raf
    const flakes = Array.from({ length: 140 }, () => ({
      x: Math.random(),
      y: Math.random(),
      s: Math.random() * 2 + 1.5,
      v: Math.random() * 0.4 + 0.25,
      d: Math.random() * 0.6 - 0.3,
    }))

    const resize = () => {
      const dpr = window.devicePixelRatio || 1
      w = window.innerWidth
      h = window.innerHeight
      canvas.width = Math.floor(w * dpr)
      canvas.height = Math.floor(h * dpr)
      canvas.style.width = w + 'px'
      canvas.style.height = h + 'px'
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      ctx.imageSmoothingEnabled = false
      pilesRef.current = Array.from({ length: Math.ceil(w / 6) + 2 }, () => Math.random() * 6 + 4)
    }

    const draw = () => {
      ctx.clearRect(0, 0, w, h)
      ctx.fillStyle = '#f8f9fa'
      for (const f of flakes) {
        f.y += f.v
        f.x += f.d * 0.002
        if (f.y > 1.01) {
          f.y = -0.02
          f.x = Math.random()
          const idx = Math.floor(f.x * (pilesRef.current.length - 1))
          if (pilesRef.current[idx] < 26) pilesRef.current[idx] += 0.15
        }
        if (f.x < -0.02) f.x = 1.02
        if (f.x > 1.02) f.x = -0.02
        const px = Math.floor(f.x * w)
        const py = Math.floor(f.y * h)
        const size = f.s < 2.4 ? 2 : 3
        ctx.fillRect(px, py, size, size)
      }
      // ground pile
      ctx.fillStyle = '#eef2f7'
      const baseY = h - 18
      for (let i = 0; i < pilesRef.current.length; i++) {
        const ph = pilesRef.current[i]
        ctx.fillRect(i * 6, baseY - ph, 6, ph + 24)
      }
      // top highlight
      ctx.fillStyle = '#ffffff'
      for (let i = 0; i < pilesRef.current.length; i++) {
        const ph = pilesRef.current[i]
        if (i % 2 === 0) ctx.fillRect(i * 6, baseY - ph, 6, 2)
      }
      raf = requestAnimationFrame(draw)
    }

    resize()
    draw()
    window.addEventListener('resize', resize)
    return () => {
      window.removeEventListener('resize', resize)
      cancelAnimationFrame(raf)
    }
  }, [])

  return <canvas ref={canvasRef} className="fixed inset-0 pointer-events-none z-10" aria-hidden="true" />
}

function Stars() {
  const [stars] = useState(() =>
    Array.from({ length: 70 }, (_, i) => ({
      id: i,
      left: Math.random() * 100,
      top: Math.random() * 55,
      size: Math.random() > 0.8 ? 3 : 2,
      delay: Math.random() * 3,
      dur: 1.8 + Math.random() * 2.5,
    })),
  )
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none" aria-hidden="true">
      {stars.map((s) => (
        <span
          key={s.id}
          className="absolute bg-[#fff8dc] twinkle"
          style={{
            left: `${s.left}%`,
            top: `${s.top}%`,
            width: s.size,
            height: s.size,
            animationDelay: `${s.delay}s`,
            animationDuration: `${s.dur}s`,
            boxShadow: '0 0 6px #fff8dc',
          }}
        />
      ))}
      {/* moon */}
      <div className="absolute top-8 right-6 sm:top-10 sm:right-16">
        <div className="relative w-16 h-16 sm:w-20 sm:h-20">
          <div className="absolute inset-0 rounded-full bg-[#fff6bf]" style={{ boxShadow: '0 0 0 4px #fff6bf55, 0 0 30px #ffd16688' }} />
          <div className="absolute top-2 left-5 sm:left-6 w-12 h-12 sm:w-14 sm:h-14 rounded-full bg-[#0f1024]" />
        </div>
      </div>
    </div>
  )
}
function MusicPlayer({ audioRef, playing, setPlaying, currentTime, duration, onSeek, volume, setVolume, audioSrc, onAudioFile, onAudioUrl }) {
  const fmt = (t) => {
    if (!Number.isFinite(t) || t < 0) return '0:00'
    const m = Math.floor(t / 60)
    const s = Math.floor(t % 60)
    return `${m}:${String(s).padStart(2, '0')}`
  }
  return (
    <div className="pixel-panel p-3 sm:p-4 w-[280px] sm:w-[300px] text-[#f8f9fa]">
      <div className="flex items-center justify-between gap-2 mb-3">
        <div className="flex items-center gap-2">
          <div className="w-8 h-6 bg-[#2a2550] border-2 border-[#ffd166] relative">
            <span className="absolute left-1 top-1.5 w-2 h-2 rounded-full bg-[#ffafcc] inline-block" style={{ animation: playing ? 'blinkLight 1s steps(2) infinite' : 'none' }} />
            <span className="absolute right-1 top-1.5 w-2 h-2 rounded-full bg-[#7dd3fc] inline-block" style={{ animation: playing ? 'blinkLight 1s 0.5s steps(2) infinite' : 'none' }} />
          </div>
          <div>
            <p className="font-pixel text-[8px] text-[#ffd166] leading-relaxed">XMAS PLAYER</p>
            <p className="text-lg leading-none text-[#f8f9fa]">Mistletoe</p>
          </div>
        </div>
        <span className="font-pixel text-[8px] text-[#ffafcc]">{playing ? 'PLAY' : 'STOP'}</span>
      </div>
      <div className="bg-[#0f1024] border-2 border-[#5b568a] p-2 mb-3">
        <p className="text-base leading-tight text-[#a7f3d0] truncate">Justin Bieber - Mistletoe</p>
        <p className="text-sm text-[#cbd5e1] truncate">{audioSrc.startsWith('blob:') ? 'local file loaded' : audioSrc}</p>
      </div>
      <div className="flex items-center gap-2 mb-2">
        <button
          onClick={() => setPlaying((p) => !p)}
          className="pixel-btn bg-[#e63946] text-white px-3 py-2 text-[10px] min-w-[72px]"
        >
          {playing ? 'PAUSE' : 'PLAY'}
        </button>
        <div className="flex-1">
          <input
            type="range"
            min={0}
            max={duration || 0}
            step={0.1}
            value={Math.min(currentTime, duration || 0)}
            onChange={(e) => onSeek(Number(e.target.value))}
            className="w-full accent-[#ffd166] h-2"
            aria-label="Seek"
          />
          <div className="flex justify-between text-sm text-[#cbd5e1] mt-1 leading-none">
            <span>{fmt(currentTime)}</span>
            <span>{fmt(duration)}</span>
          </div>
        </div>
      </div>
      <div className="flex items-center gap-2 mb-3">
        <button
          onClick={() => setVolume((v) => (v > 0 ? 0 : 0.8))}
          className="pixel-btn bg-[#2a2550] text-[#ffd166] px-2 py-2 text-[8px]"
          aria-label="Mute toggle"
        >
          {volume > 0 ? 'VOL' : 'MUTE'}
        </button>
        <input
          type="range"
          min={0}
          max={1}
          step={0.01}
          value={volume}
          onChange={(e) => setVolume(Number(e.target.value))}
          className="w-full accent-[#ffafcc] h-2"
          aria-label="Volume"
        />
      </div>
      <div className="flex gap-2">
        <label className="pixel-btn bg-[#2d6a4f] text-white px-2 py-2 text-[8px] text-center cursor-pointer flex-1 leading-relaxed">
          LOAD FILE
          <input type="file" accept="audio/*" className="hidden" onChange={onAudioFile} />
        </label>
        <button
          onClick={onAudioUrl}
          className="pixel-btn bg-[#5b568a] text-white px-2 py-2 text-[8px] flex-1 leading-relaxed"
        >
          USE URL
        </button>
      </div>
      {/* <p className="text-sm text-[#cbd5e1] mt-3 leading-tight">
        Default: <span className="text-[#ffd166]">public/music/mistletoe.mp3</span>
      </p> */}
      <audio ref={audioRef} src={audioSrc} preload="metadata" />
    </div>
  )
}

function DialogueModal({ open, title, text, onClose, actions }) {
  if (!open) return null
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#090a18]/70" onClick={onClose}>
      <div className="pixel-panel max-w-lg w-full p-5 sm:p-6 pop-in relative" onClick={(e) => e.stopPropagation()}>
        <div className="absolute -top-3 left-6 bg-[#e63946] px-3 py-1 border-2 border-white">
          <span className="font-pixel text-[9px] text-white">MESSAGE</span>
        </div>
        <h3 className="font-pixel text-[12px] sm:text-[14px] text-[#ffd166] leading-relaxed mb-4 mt-2">{title}</h3>
        <p className="text-2xl leading-relaxed text-[#f8f9fa] whitespace-pre-line">{text}</p>
        <div className="mt-6 flex flex-wrap gap-3 justify-end">
          {actions ? actions : (
            <button onClick={onClose} className="pixel-btn bg-[#2d6a4f] text-white px-4 py-2 text-[10px]">
              CLOSE
            </button>
          )}
        </div>
      </div>
    </div>
  )
}

function LetterModal({ open, onClose, text }) {
  const [shown, setShown] = useState('')
  const [done, setDone] = useState(false)
  useEffect(() => {
    if (!open) return
    let i = 0
    const id = setInterval(() => {
      i += 2
      if (i >= text.length) {
        clearInterval(id)
        setDone(true)
        setShown(text)
        return
      }
      setShown(text.slice(0, i))
    }, 28)
    return () => clearInterval(id)
  }, [open, text])

  const displayText = open ? shown : ''
  const isDone = open ? done : false

  if (!open) return null
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#090a18]/75" onClick={onClose}>
      <div className="pixel-panel max-w-2xl w-full p-5 sm:p-7 pop-in relative max-h-[85vh] flex flex-col" onClick={(e) => e.stopPropagation()}>
        <div className="absolute -top-3 left-6 bg-[#ffafcc] px-3 py-1 border-2 border-white">
          <span className="font-pixel text-[9px] text-[#1a1833]">LOVE LETTER</span>
        </div>
        <div className="flex items-center gap-3 mb-4 mt-2">
          <span className="text-2xl">📜</span>
          <h3 className="font-pixel text-[11px] sm:text-[13px] text-[#ffd166] leading-relaxed">A Christmas Letter For You</h3>
        </div>
        <div className="bg-[#f8f1e3] text-[#2a1f14] border-4 border-[#c9a97a] p-4 sm:p-6 overflow-auto pixel-scroll min-h-[220px]">
          <p className="text-2xl sm:text-[28px] leading-relaxed whitespace-pre-line font-[VT323]">
            {displayText}
            {open && !isDone && <span className="inline-block w-3 h-6 bg-[#2a1f14] ml-1 align-middle animate-pulse" />}
          </p>
        </div>
        <div className="mt-5 flex justify-between items-center gap-3 flex-wrap">
          <p className="text-lg text-[#ffafcc]">made with love & pixels</p>
          <button onClick={onClose} className="pixel-btn bg-[#2d6a4f] text-white px-4 py-2 text-[10px]">
            CLOSE
          </button>
        </div>
      </div>
    </div>
  )
}
const BIRTHDAY_PASSWORD = '2051999'

const CRUSH_PHOTOS = [
  { src: '/photos/photo1.jpg', caption: 'cutest smile' },
  { src: '/photos/photo2.jpg', caption: 'my favorite view' },
  { src: '/photos/photo3.JPG', caption: 'pretty as always' },
]

const MORE_PHOTOS = [
  { src: '/photos/photo4.jpg', label: 'that smile' },
  { src: '/photos/photo5.jpg', label: 'so pretty' },
  { src: '/photos/photo6.jpg', label: 'my favorite' },
  { src: '/photos/photo7.jpg', label: 'angel vibes' },
  { src: '/photos/photo8.jpg', label: 'sweetest' },
  { src: '/photos/photo9.JPG', label: 'dream girl' },
]

const CHAT_REVEAL_IMAGES = MORE_PHOTOS.map((photo) => photo.src)

const CHAT_SUGGESTIONS = [
  { question: 'Show me the most beautiful girl in the world.' },
  { question: 'Show me the girl shishi cant stop thinking about.' },
  { question: 'Show me the sweetest smile ever.' },
  { question: 'Show me my favorite gift.' },
  { question: 'Show me someone I cant help falling in love with.' },
]

export default function App() {
  const [unlocked, setUnlocked] = useState(false)
  const [birthdayInput, setBirthdayInput] = useState('')
  const [birthdayError, setBirthdayError] = useState('')
  const [started, setStarted] = useState(false)
  const [showLetter, setShowLetter] = useState(false)
  const [dialogue, setDialogue] = useState({ open: false, title: '', text: '', actions: null })
  const [playing, setPlaying] = useState(false)
  const [currentTime, setCurrentTime] = useState(0)
  const [duration, setDuration] = useState(0)
  const [volume, setVolume] = useState(0.8)
  const [dateAnswer, setDateAnswer] = useState('')
  const [audioSrc, setAudioSrc] = useState('/music/mistletoe.mp3')
  const [lyricOffset, setLyricOffset] = useState(2)
  const [wishName, setWishName] = useState('')
  const [wishText, setWishText] = useState('')
  const [sentWishes, setSentWishes] = useState([
    { from: 'Santa', text: 'Wishing you the sweetest Christmas ever! 🎄' },
  ])
  const [gameScore, setGameScore] = useState(0)
  const [heartPos, setHeartPos] = useState({ x: 40, y: 40 })
  const [gameRunning, setGameRunning] = useState(false)
  const [gameWon, setGameWon] = useState(false)
  const [chatInput, setChatInput] = useState('')
  const [chatMessages, setChatMessages] = useState([])
  const [chatTyping, setChatTyping] = useState(false)
  const audioRef = useRef(null)
  const lyricRefs = useRef([])
  const chatTimerRef = useRef(null)
  const chatScrollRef = useRef(null)
  const lastChatImageRef = useRef('')

  useEffect(() => {
    if ('scrollRestoration' in window.history) window.history.scrollRestoration = 'manual'
    window.scrollTo(0, 0)
  }, [])

  useEffect(() => () => clearTimeout(chatTimerRef.current), [])

  useEffect(() => {
    const el = chatScrollRef.current
    if (el) el.scrollTo({ top: el.scrollHeight, behavior: 'smooth' })
  }, [chatMessages, chatTyping])

  useEffect(() => {
    const a = audioRef.current
    if (!a) return
    a.volume = volume
  }, [volume])

  useEffect(() => {
    const a = audioRef.current
    if (!a) return
    if (playing) {
      a.play().catch(() => setPlaying(false))
    } else {
      a.pause()
    }
  }, [playing])

  useEffect(() => {
    const a = audioRef.current
    if (!a) return
    const onTime = () => setCurrentTime(a.currentTime)
    const onMeta = () => setDuration(a.duration || 0)
    const onEnd = () => setPlaying(false)
    a.addEventListener('timeupdate', onTime)
    a.addEventListener('loadedmetadata', onMeta)
    a.addEventListener('ended', onEnd)
    return () => {
      a.removeEventListener('timeupdate', onTime)
      a.removeEventListener('loadedmetadata', onMeta)
      a.removeEventListener('ended', onEnd)
    }
  }, [])

  const activeLyricIndex = useMemo(() => {
    const t = currentTime + lyricOffset
    let idx = -1
    for (let i = 0; i < LYRICS.length; i++) {
      if (t >= LYRICS[i].time) idx = i
    }
    return idx
  }, [currentTime, lyricOffset])



  const handleUnlock = (e) => {
    e.preventDefault()
    const clean = birthdayInput.replace(/[^0-9]/g, '')
    if (clean === BIRTHDAY_PASSWORD) {
      setUnlocked(true)
      setBirthdayError('')
    } else {
      setBirthdayError('Nope, try again cutie! (hint: your birthday)')
    }
  }

  const handleStart = () => {
    setStarted(true)
    setPlaying(true)
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' })
  }

  const openDialogue = (title, text, actions = null) => setDialogue({ open: true, title, text, actions })
  const closeDialogue = () => setDialogue((d) => ({ ...d, open: false }))

  const handleGiftClick = (g) => {
    if (g.id === 'gift3') {
      openDialogue(
        g.title,
        `${g.text}\n\nWill you go on a Christmas date with me?`,
        <div className="flex flex-wrap gap-3 justify-end">
          <button
            onClick={() => {
              setDateAnswer('yes')
              openDialogue('YAY! ♥', "You just made this the best Christmas ever. It's a date! 🎄")
            }}
            className="pixel-btn bg-[#e63946] text-white px-4 py-2 text-[10px]"
          >
            YES
          </button>
          <button
            onClick={() => {
              setDateAnswer('definitely')
              openDialogue('DOUBLE YAY! ♥♥', "DEFINITELY YES was the correct answer. My heart is doing a victory dance!")
            }}
            className="pixel-btn bg-[#ffafcc] text-[#1a1833] px-4 py-2 text-[10px]"
          >
            DEFINITELY YES
          </button>
        </div>,
      )
      return
    }
    openDialogue(g.title, g.text)
  }

  const handleOrnamentClick = (o) => openDialogue(o.title, o.text)

  const seek = (t) => {
    const a = audioRef.current
    if (!a) return
    a.currentTime = t
    setCurrentTime(t)
  }

  const handleAudioFile = (e) => {
    const file = e.target.files?.[0]
    if (!file) return
    const url = URL.createObjectURL(file)
    setAudioSrc(url)
    setPlaying(true)
  }

  const handleAudioUrl = () => {
    const url = window.prompt('Paste an audio URL (mp3):', audioSrc.startsWith('blob:') ? '/music/mistletoe.mp3' : audioSrc)
    if (!url) return
    setAudioSrc(url.trim())
    setPlaying(true)
  }

  useEffect(() => {
    if (!gameRunning || gameWon) return
    const id = setInterval(() => {
      setHeartPos({
        x: 10 + Math.random() * 75,
        y: 10 + Math.random() * 70,
      })
    }, 850)
    return () => clearInterval(id)
  }, [gameRunning, gameWon])

  const catchHeart = () => {
    if (!gameRunning || gameWon) return
    setGameScore((s) => {
      const next = s + 1
      if (next >= 5) {
        setGameWon(true)
        setGameRunning(false)
        setSentWishes((w) => [{ from: 'Love Game', text: 'You caught 5 hearts! Reward: one giant virtual hug + a Christmas date coupon 💖' }, ...w])
      }
      return next
    })
    setHeartPos({ x: 10 + Math.random() * 75, y: 10 + Math.random() * 70 })
  }

  const startGame = () => {
    setGameScore(0)
    setGameWon(false)
    setGameRunning(true)
    setHeartPos({ x: 45, y: 45 })
  }

  const sendWish = (e) => {
    e.preventDefault()
    const text = wishText.trim()
    if (!text) return
    const from = wishName.trim() || 'Someone sweet'
    setSentWishes((w) => [{ from, text }, ...w].slice(0, 8))
    setWishText('')
  }

  const getRandomChatImage = () => {
    const pool = CHAT_REVEAL_IMAGES.filter((src) => src !== lastChatImageRef.current)
    const next = pool[Math.floor(Math.random() * pool.length)] || CHAT_REVEAL_IMAGES[0]
    lastChatImageRef.current = next
    return next
  }

  const sendChatQuestion = (question) => {
    const clean = question.trim()
    if (!clean) return
    setChatMessages((m) => [...m, { from: 'user', text: clean }])
    setChatInput('')
    setChatTyping(true)
    clearTimeout(chatTimerRef.current)
    chatTimerRef.current = setTimeout(() => {
      setChatMessages((m) => [...m, { from: 'bot', image: getRandomChatImage() }])
      setChatTyping(false)
    }, 650)
  }

  return (
    <div className="min-h-screen relative overflow-hidden bg-[#0f1024] text-[#f8f9fa]">
      {/* sky gradient */}
      <div className="absolute inset-0" style={{ background: 'linear-gradient(to bottom, #090a18 0%, #0f1024 35%, #1a1a3a 70%, #1f2347 100%)' }} />
      <Stars />
      <SnowCanvas />

      {/* distant snowy hills */}
      <div className="absolute bottom-0 left-0 right-0 z-[5] pointer-events-none">
        <svg viewBox="0 0 1440 180" className="w-full h-auto block" preserveAspectRatio="none">
          <path d="M0,180 L0,120 C120,90 220,140 360,100 C500,60 620,130 760,90 C900,50 1040,120 1180,85 C1280,60 1380,95 1440,80 L1440,180 Z" fill="#c9d6e8" opacity="0.25" />
          <path d="M0,180 L0,145 C100,130 240,160 380,135 C520,110 640,155 800,125 C960,95 1100,145 1240,120 C1340,105 1400,130 1440,120 L1440,180 Z" fill="#e8eff8" opacity="0.35" />
          <path d="M0,180 L0,160 C140,150 260,170 420,155 C580,140 700,170 860,150 C1020,130 1160,165 1300,150 C1370,145 1420,155 1440,150 L1440,180 Z" fill="#f8f9fa" opacity="0.9" />
        </svg>
      </div>

      <div className="scanlines fixed inset-0 z-40" />

      {/* birthday lock screen */}
      {!unlocked && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-6 bg-[#090a18]/85">
          <div className="pixel-panel max-w-md w-full p-6 sm:p-8 text-center pop-in">
            <p className="font-pixel text-[9px] sm:text-[10px] text-[#ffd166] mb-4 leading-relaxed tracking-wider">SECRET ENTRANCE</p>
            <div className="mx-auto mb-5 w-20 h-20 relative">
              <div className="absolute inset-0 bg-[#2a2550] border-4 border-[#ffd166]" />
              <div className="absolute left-1/2 -translate-x-1/2 top-3 w-8 h-8 border-4 border-[#ffd166] rounded-t-full border-b-0" />
              <div className="absolute left-1/2 -translate-x-1/2 top-9 w-10 h-8 bg-[#e63946] border-4 border-[#ffd166]" />
              <div className="absolute left-1/2 -translate-x-1/2 top-11 w-2 h-3 bg-[#ffd166]" />
            </div>
            <h1 className="font-pixel text-[14px] sm:text-[18px] text-[#f8f9fa] leading-relaxed mb-3">
              PASSWORD, PLEASE!
            </h1>
            <p className="text-2xl text-[#ffafcc] leading-relaxed mb-6">
              Enter your birthday to unlock your Christmas surprise 🎄
            </p>
            <form onSubmit={handleUnlock} className="space-y-4">
              <label className="block">
                <span className="font-pixel text-[8px] text-[#a7f3d0] block mb-2 leading-relaxed">YOUR BIRTHDAY (2051999)</span>
                <input
                  type="password"
                  inputMode="numeric"
                  maxLength={12}
                  value={birthdayInput}
                  onChange={(e) => { setBirthdayInput(e.target.value); setBirthdayError('') }}
                  className="w-full bg-[#0f1024] border-4 border-[#5b568a] text-[#f8f9fa] text-3xl tracking-[0.35em] text-center px-4 py-3 outline-none focus:border-[#ffd166] placeholder:text-[#5b568a]"
                  placeholder="•••••••"
                  autoFocus
                />
              </label>
              {birthdayError && <p className="text-xl text-[#ff8fab] leading-tight">{birthdayError}</p>}
              <button type="submit" className="pixel-btn bg-[#e63946] text-white px-6 py-3 text-[10px] w-full leading-relaxed">
                UNLOCK GIFT
              </button>
            </form>
            <p className="mt-4 text-base text-[#cbd5e1]">hint for you: it's your special day ✨</p>
          </div>
        </div>
      )}

      {/* opening overlay */}
      {unlocked && !started && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-6 bg-[#090a18]/80">
          <div className="text-center max-w-lg w-full">
            <p className="font-pixel text-[10px] sm:text-xs text-[#ffd166] mb-6 leading-relaxed tracking-wider">A SPECIAL DELIVERY FOR YOU</p>
            <button
              onClick={handleStart}
              className="group mx-auto block bg-transparent border-0 cursor-pointer shake-hover"
              aria-label="Open your Christmas surprise"
            >
              <div className="relative mx-auto w-48 h-48 sm:w-56 sm:h-56">
                <div className="absolute inset-x-6 bottom-4 top-16 bg-[#e63946] border-4 border-[#ffd166]" />
                <div className="absolute inset-x-4 top-12 h-10 bg-[#c92f3d] border-4 border-[#ffd166]" />
                <div className="absolute left-1/2 -translate-x-1/2 top-12 bottom-4 w-8 bg-[#ffd166]" />
                <div className="absolute left-1/2 -translate-x-1/2 top-2 w-20 h-14">
                  <div className="absolute left-0 top-3 w-9 h-8 border-4 border-[#ffd166] rounded-full" />
                  <div className="absolute right-0 top-3 w-9 h-8 border-4 border-[#ffd166] rounded-full" />
                  <div className="absolute left-1/2 -translate-x-1/2 top-6 w-5 h-5 bg-[#ffd166] rotate-45" />
                </div>
                <div className="absolute -top-2 -right-2 text-[#ffd166] font-pixel text-xs floaty">✦</div>
                <div className="absolute top-6 -left-4 text-[#ffafcc] font-pixel text-xs floaty" style={{ animationDelay: '0.6s' }}>✦</div>
              </div>
            </button>
            <h1 className="font-pixel text-lg sm:text-2xl text-[#f8f9fa] mt-8 mb-4 leading-relaxed">
              MERRY CHRISTMAS
            </h1>
            <p className="text-2xl sm:text-3xl text-[#ffafcc] mb-8 leading-relaxed">
              I wrapped a little something for you...
            </p>
            <button
              onClick={handleStart}
              className="pixel-btn bg-[#2d6a4f] text-white px-6 py-4 text-[10px] sm:text-xs leading-relaxed"
            >
              TAP TO UNWRAP & PLAY MUSIC
            </button>
            <p className="mt-5 text-lg text-[#cbd5e1]">(sound on for the full cozy vibe)</p>
          </div>
        </div>
      )}

      {/* main content */}
      <div className={`relative z-20 min-h-screen flex flex-col transition-opacity duration-700 ${started ? 'opacity-100' : 'opacity-0'}`}>
        <header className="pt-5 sm:pt-8 px-4 text-center">
          <p className="font-pixel text-[9px] sm:text-[11px] text-[#ffd166] tracking-wider mb-3 leading-relaxed">
            ★ A PIXEL CHRISTMAS GIFT from shishi ★
          </p>
          <h2 className="font-pixel text-[16px] sm:text-[24px] md:text-[30px] leading-relaxed text-[#f8f9fa] drop-shadow-[3px_3px_0_#e63946]">
            FOR SOMEONE SPECIAL
          </h2>
          <p className="mt-4 text-2xl sm:text-3xl text-[#ffafcc]">
            a cozy little winter world made just for ama phoo phoo
          </p>
        </header>

        <main className="flex-1 w-full max-w-7xl mx-auto px-4 sm:px-6 py-6 sm:py-8 grid grid-cols-1 lg:grid-cols-[1fr_auto_1fr] gap-6 lg:gap-4 items-start">
          {/* left column: message + letter */}
          <div className="order-3 lg:order-1 flex flex-col items-center lg:items-start gap-5">
            <div className="pixel-panel p-4 sm:p-5 w-full max-w-md">
              <p className="font-pixel text-[9px] text-[#ffd166] mb-3 leading-relaxed">HOW TO PLAY</p>
              <ul className="text-xl sm:text-2xl text-[#f8f9fa] space-y-2 leading-snug">
                <li><span className="text-[#ffafcc]">♥</span> Click the gifts under the tree</li>
                <li><span className="text-[#7dd3fc]">♥</span> Tap the glowing ornaments</li>
                <li><span className="text-[#ffd166]">♥</span> Open the secret love letter</li>
                <li><span className="text-[#a7f3d0]">♥</span> Play our song & read the lyrics</li>
              </ul>
            </div>

            <button
              onClick={() => setShowLetter(true)}
              className="pixel-btn bg-[#7a3e2e] text-[#fff6e6] px-5 py-4 text-[10px] sm:text-[11px] flex items-center gap-3 w-full max-w-md justify-center"
            >
              <span className="text-xl">💌</span> CLICK TO OPEN SECRET LOVE LETTER
            </button>

            <div className="pixel-panel p-4 w-full max-w-md bg-[#1b2a22]">
              <p className="font-pixel text-[9px] text-[#a7f3d0] mb-2 leading-relaxed">STATUS</p>
              <p className="text-xl text-[#f8f9fa] leading-relaxed">
                {dateAnswer === 'definitely'
                  ? "Date status: DEFINITELY YES!!! ♥♥♥"
                  : dateAnswer === 'yes'
                    ? "Date status: It's a YES! ♥"
                    : 'Date status: waiting for your answer under the tree...'}
              </p>
            </div>

            <div className="pixel-panel p-4 w-full max-w-md bg-[#1b2a22]">
              <p className="font-pixel text-[9px] text-[#a7f3d0] mb-2 leading-relaxed">STATUS</p>
              <p className="text-xl text-[#f8f9fa] leading-relaxed">
                {dateAnswer === 'definitely'
                  ? "Date status: DEFINITELY YES!!! ♥♥♥"
                  : dateAnswer === 'yes'
                    ? "Date status: It's a YES! ♥"
                    : 'Date status: waiting for your answer under the tree...'}
              </p>
            </div>
          </div>

          {/* center: photos + tree */}
          <div className="order-1 lg:order-2 flex flex-col items-center justify-end pt-2 sm:pt-4">
            <div className="w-full max-w-[520px] mb-6">
              <div className="text-center mb-2">
                <p className="font-pixel text-[9px] text-[#ffafcc] leading-relaxed">MY FAVORITE VIEW</p>
                <p className="text-lg text-[#cbd5e1]">hanging on the Christmas lights</p>
              </div>
              <div className="relative px-2 pt-5 pb-2">
                <svg className="absolute top-0 left-0 w-full h-16 pointer-events-none" viewBox="0 0 100 20" preserveAspectRatio="none" aria-hidden="true">
                  <path d="M0,2 C15,18 35,18 50,10 C65,2 85,2 100,16" fill="none" stroke="#5b568a" strokeWidth="1.2" />
                  <path d="M0,2 C15,18 35,18 50,10 C65,2 85,2 100,16" fill="none" stroke="#ffd166" strokeWidth="0.4" strokeDasharray="2 2" />
                </svg>
                <div className="flex justify-center items-start gap-3 sm:gap-5">
                  {CRUSH_PHOTOS.map((photo, i) => (
                    <div
                      key={i}
                      className="relative flex-1 max-w-[150px] sm:max-w-[165px]"
                      style={{ animation: `swing 2.8s ${i * 0.35}s ease-in-out infinite`, transformOrigin: 'top center' }}
                    >
                      <div className="absolute -top-4 left-1/2 -translate-x-1/2 flex flex-col items-center z-10">
                        <div className="w-1 h-4 bg-[#8b8b8b]" />
                        <div
                          className="w-4 h-5 rounded-full border-2 border-white/60"
                          style={{
                            backgroundColor: ['#e63946', '#ffd166', '#7dd3fc'][i % 3],
                            boxShadow: `0 0 10px ${['#e63946', '#ffd166', '#7dd3fc'][i % 3]}`,
                            animation: `blinkLight 1.4s ${i * 0.3}s steps(2) infinite`,
                          }}
                        />
                      </div>
                      <div className="bg-[#0f1024] border-4 border-[#f8f9fa] p-1.5 shadow-[6px_6px_0_rgba(0,0,0,0.35)] rotate-[-2deg]" style={{ transform: `rotate(${[-2.5, 2, -1.5][i % 3]}deg)` }}>
                        <div className="aspect-[3/4] bg-[#2a2550] overflow-hidden border-2 border-[#5b568a]">
                          <img src={photo.src} alt={photo.caption} className="w-full h-full object-cover" />
                        </div>
                        <p className="text-base sm:text-lg text-center text-[#ffd166] mt-1.5 leading-tight font-['VT323']">{photo.caption}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="relative">
              <div className="absolute -top-6 left-1/2 -translate-x-1/2 font-pixel text-[8px] text-[#ffd166] whitespace-nowrap floaty">
                click the ornaments & gifts!
              </div>
              <PixelTree onOrnamentClick={handleOrnamentClick} onGiftClick={handleGiftClick} />
            </div>
            <div className="mt-8 pixel-panel px-4 py-3 bg-[#162b20]">
              <p className="font-pixel text-[8px] sm:text-[9px] text-[#a7f3d0] text-center leading-relaxed">
                🎄 UNDER THE MISTLETOE 🎄
              </p>
            </div>
          </div>

          {/* right column: lyrics + music */}
          <div className="order-2 lg:order-3 flex flex-col items-center lg:items-end gap-5">
            <div className="pixel-panel p-4 sm:p-5 w-full max-w-[320px] sm:max-w-[360px] border-[#ffd166]">
              <div className="flex items-center justify-between mb-3 gap-2">
                <div className="flex items-center gap-2">
                  <span className="text-2xl floaty" title="mistletoe">🌿</span>
                  <p className="font-pixel text-[9px] text-[#ffd166] leading-relaxed">NOW PLAYING LYRICS</p>
                </div>
                <span className="font-pixel text-[8px] text-[#ffafcc]">{playing ? 'LIVE' : 'READY'}</span>
              </div>

              <div className="bg-[#0f1024] border-2 border-[#ffd166] p-3 mb-3 min-h-[72px] flex items-center">
                <p className="text-2xl sm:text-[28px] leading-snug text-[#ffd166]" style={{ textShadow: '0 0 10px rgba(255,209,102,0.45)' }}>
                  {activeLyricIndex >= 0 ? LYRICS[activeLyricIndex].text : '♪ press play to see lyrics ♪'}
                </p>
              </div>

              <div className="bg-[#0f1024] border-2 border-[#5b568a] p-3 h-52 overflow-auto pixel-scroll">
                <div className="space-y-3">
                  {LYRICS.map((line, i) => {
                    const active = i === activeLyricIndex
                    return (
                      <p
                        key={i}
                        ref={(el) => { lyricRefs.current[i] = el }}
                        onClick={() => seek(line.time)}
                        className={`text-xl leading-snug transition-all cursor-pointer hover:text-[#f8f9fa] ${active ? 'text-[#ffd166] scale-[1.02] origin-left' : 'text-[#94a3b8]'}`}
                        style={active ? { textShadow: '0 0 8px rgba(255,209,102,0.6)' } : undefined}
                      >
                        {active ? '▶ ' : ''}{line.text}
                      </p>
                    )
                  })}
                </div>
              </div>

              <div className="mt-3 flex items-center gap-2 flex-wrap">
                <span className="font-pixel text-[7px] text-[#cbd5e1]">SYNC</span>
                <button onClick={() => setLyricOffset((v) => +(v - 0.5).toFixed(1))} className="pixel-btn bg-[#2a2550] text-white px-2 py-1 text-[8px]">-0.5s</button>
                <span className="text-lg text-[#ffd166] min-w-[52px] text-center">{lyricOffset > 0 ? '+' : ''}{lyricOffset.toFixed(1)}s</span>
                <button onClick={() => setLyricOffset((v) => +(v + 0.5).toFixed(1))} className="pixel-btn bg-[#2a2550] text-white px-2 py-1 text-[8px]">+0.5s</button>
                <span className="text-sm text-[#ffafcc]">lyrics late? press +</span>
              </div>
              {/* <p className="text-sm text-[#cbd5e1] mt-2 leading-tight">
                Tap a lyric line to jump. For perfect sync, set real timestamps in <span className="text-[#ffd166]">LYRICS</span> (src/App.jsx) for your MP3 version.
              </p> */}
            </div>

            <MusicPlayer
              audioRef={audioRef}
              playing={playing}
              setPlaying={setPlaying}
              currentTime={currentTime}
              duration={duration}
              onSeek={seek}
              volume={volume}
              setVolume={setVolume}
              audioSrc={audioSrc}
              onAudioFile={handleAudioFile}
              onAudioUrl={handleAudioUrl}
            />
          </div>
        </main>

        <section className="relative z-20 w-full max-w-7xl mx-auto px-4 sm:px-6 pb-10 space-y-10">
          <div className="pixel-panel p-5 sm:p-6">
            <div className="flex items-center justify-between gap-4 mb-4 flex-wrap">
              <div>
                <p className="font-pixel text-[9px] sm:text-[10px] text-[#ffd166] leading-relaxed">HER HALL OF FAME</p>
                <p className="text-2xl text-[#ffafcc] mt-2">a tiny showcase of the human who stole shi shi's heart</p>
              </div>
            </div>
            <div className="relative overflow-hidden">
              <div className="flex gap-4 marquee-track w-max">
                {[...MORE_PHOTOS, ...MORE_PHOTOS].map((photo, i) => (
                  <div key={i} className="w-[150px] sm:w-[180px] shrink-0">
                    <div className="bg-[#0f1024] border-4 border-[#f8f9fa] p-1.5 shadow-[5px_5px_0_rgba(0,0,0,0.35)]">
                      <div className="aspect-[3/4] bg-[#2a2550] overflow-hidden border-2 border-[#5b568a]">
                        <img src={photo.src} alt={photo.label} className="w-full h-full object-cover hover:scale-105 transition-transform duration-300" loading="lazy" />
                      </div>
                      <div className="mt-2 flex items-center justify-between gap-2">
                        <p className="text-base text-[#ffd166] leading-tight truncate">{photo.label}</p>
                        <span className="text-[#ffafcc] text-sm">♥</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="pixel-panel p-5 sm:p-6">
              <p className="font-pixel text-[9px] sm:text-[10px] text-[#7dd3fc] leading-relaxed mb-2">MINI GAME: CATCH THE HEARTS</p>
              <p className="text-xl text-[#f8f9fa] mb-4">Catch 5 floating hearts to unlock a cute reward.</p>
              <div className="flex items-center gap-3 mb-4 flex-wrap">
                <button onClick={startGame} className="pixel-btn bg-[#e63946] text-white px-4 py-2 text-[10px]">
                  {gameRunning ? 'RESTART' : 'START GAME'}
                </button>
                <div className="bg-[#0f1024] border-2 border-[#5b568a] px-3 py-2">
                  <span className="font-pixel text-[9px] text-[#ffd166]">SCORE: {gameScore}/5</span>
                </div>
                {gameWon && <span className="text-xl text-[#a7f3d0]">You won! 💖</span>}
              </div>
              <div className="relative h-72 sm:h-80 bg-[#0f1024] border-4 border-[#5b568a] overflow-hidden">
                <div className="absolute inset-0 opacity-30" style={{ backgroundImage: 'radial-gradient(#ffd166 1px, transparent 1px)', backgroundSize: '18px 18px' }} />
                <div className="absolute top-2 left-2 text-sm text-[#cbd5e1]">tap the heart!</div>
                {gameRunning && !gameWon && (
                  <button
                    onClick={catchHeart}
                    className="absolute text-4xl sm:text-5xl transition-all duration-300 hover:scale-125"
                    style={{ left: `${heartPos.x}%`, top: `${heartPos.y}%`, transform: 'translate(-50%, -50%)' }}
                    aria-label="Catch heart"
                  >
                    💗
                  </button>
                )}
                {!gameRunning && !gameWon && (
                  <div className="absolute inset-0 flex items-center justify-center text-center p-4">
                    <p className="font-pixel text-[10px] text-[#ffafcc] leading-relaxed">PRESS START<br/><span className="text-[#ffd166]">♥ ♥ ♥</span></p>
                  </div>
                )}
                {gameWon && (
                  <div className="absolute inset-0 flex items-center justify-center text-center p-6 bg-[#2d6a4f]/20">
                    <div>
                      <p className="text-5xl mb-3">💝</p>
                      <p className="font-pixel text-[10px] sm:text-xs text-[#ffd166] leading-relaxed">YOU CAUGHT MY HEART!</p>
                      <p className="text-2xl text-[#f8f9fa] mt-3">Christmas date coupon unlocked</p>
                    </div>
                  </div>
                )}
              </div>
            </div>

            <div className="pixel-panel p-5 sm:p-6">
              <p className="font-pixel text-[9px] sm:text-[10px] text-[#ffafcc] leading-relaxed mb-2">SEND A CHRISTMAS WISH</p>
              <p className="text-xl text-[#f8f9fa] mb-4">Leave a sweet little wish on this page.</p>
              <form onSubmit={sendWish} className="space-y-3 mb-4">
                <input
                  value={wishName}
                  onChange={(e) => setWishName(e.target.value)}
                  className="w-full bg-[#0f1024] border-4 border-[#5b568a] text-[#f8f9fa] text-xl px-3 py-2 outline-none focus:border-[#ffd166]"
                  placeholder="Your name (optional)"
                  maxLength={24}
                />
                <div className="flex gap-2">
                  <input
                    value={wishText}
                    onChange={(e) => setWishText(e.target.value)}
                    className="flex-1 bg-[#0f1024] border-4 border-[#5b568a] text-[#f8f9fa] text-xl px-3 py-2 outline-none focus:border-[#ffd166]"
                    placeholder="Write a Christmas wish..."
                    maxLength={80}
                  />
                  <button type="submit" className="pixel-btn bg-[#2d6a4f] text-white px-4 py-2 text-[10px]">SEND</button>
                </div>
              </form>
              <div className="space-y-3 max-h-64 overflow-auto pixel-scroll pr-1">
                {sentWishes.map((w, i) => (
                  <div key={i} className="bg-[#0f1024] border-2 border-[#5b568a] p-3">
                    <p className="font-pixel text-[8px] text-[#ffd166] mb-1 leading-relaxed">{w.from}</p>
                    <p className="text-xl text-[#f8f9fa] leading-snug">{w.text}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="pixel-panel p-5 text-center bg-[#2a1a2f]">
            <p className="font-pixel text-[9px] sm:text-[10px] text-[#ffd166] leading-relaxed mb-3">ONE MORE THING...</p>
            <p className="text-2xl sm:text-3xl text-[#ffafcc] leading-relaxed">Meeting you is the best gift I got this Christmas. 🎁</p>
          </div>

          <div className="pixel-panel p-5 sm:p-6">
            <div className="flex items-start justify-between gap-4 flex-wrap mb-4">
              <div>
                <p className="font-pixel text-[9px] sm:text-[11px] text-[#7dd3fc] leading-relaxed">CHRISTMAS CHAT BUDDY</p>
                <p className="text-2xl text-[#ffafcc] mt-2">each reply reveals one of her photos</p>
              </div>
              <button
                onClick={() => setChatMessages([])}
                className="pixel-btn bg-[#5b568a] text-white px-3 py-2 text-[8px]"
              >
                RESET CHAT
              </button>
            </div>

            <div ref={chatScrollRef} className="bg-[#0f1024] border-4 border-[#5b568a] h-96 overflow-auto pixel-scroll p-4 space-y-4">
              {chatMessages.map((message, i) => (
                message.from === 'bot' ? (
                  <div key={i} className="flex justify-start">
                    <div className="w-40 sm:w-56 bg-[#0f1024] border-4 border-[#ffafcc] p-1.5 shadow-[5px_5px_0_rgba(0,0,0,0.35)] pop-in">
                      <div className="aspect-[3/4] bg-[#2a2550] overflow-hidden border-2 border-[#5b568a]">
                        <img src={message.image} alt="A sweet surprise photo" className="w-full h-full object-cover" />
                      </div>
                    </div>
                  </div>
                ) : (
                  <div key={i} className="flex justify-end">
                    <div className="max-w-[78%] bg-[#1b4332] border-2 border-[#a7f3d0] p-3">
                      <p className="font-pixel text-[7px] text-[#a7f3d0] mb-2 leading-relaxed">YOU</p>
                      <p className="text-xl sm:text-2xl text-[#f8f9fa] leading-snug">{message.text}</p>
                    </div>
                  </div>
                )
              ))}
              {chatTyping && (
                <div className="flex items-center gap-2 text-[#ffafcc]">
                  <span className="text-2xl animate-pulse">●</span>
                  <span className="text-lg">CHAT BUDDY IS TYPING...</span>
                </div>
              )}
            </div>

            <div className="mt-5">
              <p className="font-pixel text-[8px] sm:text-[9px] text-[#ffd166] leading-relaxed">SUGGESTED QUESTIONS</p>
              <div className="mt-3 flex flex-wrap gap-2">
                {CHAT_SUGGESTIONS.map((suggestion, i) => (
                  <button
                    key={i}
                    onClick={() => sendChatQuestion(suggestion.question)}
                    className="pixel-btn bg-[#2a2550] text-[#ffd166] px-3 py-2 text-[7px] sm:text-[8px] leading-relaxed"
                  >
                    {suggestion.question}
                  </button>
                ))}
              </div>
            </div>

            <form onSubmit={(e) => { e.preventDefault(); sendChatQuestion(chatInput) }} className="mt-5 flex gap-2">
              <input
                value={chatInput}
                onChange={(e) => setChatInput(e.target.value)}
                className="flex-1 bg-[#0f1024] border-4 border-[#5b568a] text-[#f8f9fa] text-xl px-3 py-2 outline-none focus:border-[#7dd3fc]"
                placeholder="Type your own question..."
                maxLength={120}
              />
              <button type="submit" className="pixel-btn bg-[#2d6a4f] text-white px-4 py-2 text-[9px]">SEND</button>
            </form>
            <p className="text-sm text-[#cbd5e1] mt-3">Replace the six reveal photos in <span className="text-[#ffd166]">public/photos/photo4.jpg - photo9.JPG</span>, or edit <span className="text-[#ffd166]">MORE_PHOTOS</span>.</p>
          </div>
        </section>

        <footer className="relative z-20 pb-8 pt-2 text-center px-4">
          <p className="font-pixel text-[8px] sm:text-[9px] text-[#cbd5e1] leading-relaxed">
            made with ♥ by shishi in pixels • merry christmas
          </p>
        </footer>
      </div>

      <DialogueModal
        open={dialogue.open}
        title={dialogue.title}
        text={dialogue.text}
        actions={dialogue.actions}
        onClose={closeDialogue}
      />
      <LetterModal open={showLetter} onClose={() => setShowLetter(false)} text={LETTER_TEXT} />
    </div>
  )
}
