import { useEffect, useRef, useState } from 'react'
import { Gamepad2, RotateCcw, X } from 'lucide-react'

type Mode = 'idle' | 'playing' | 'done'
export function Arcade() {
  const viewport = useRef<HTMLDivElement>(null)
  const controls = useRef({ start() {}, stop() {} })
  const [mode, setMode] = useState<Mode>('idle')
  const [ready, setReady] = useState(false)
  const [score, setScore] = useState(0)
  useEffect(() => {
    const host = viewport.current!
    const display = document.createElement('canvas')
    display.width = 512
    display.height = 400
    const ctx = display.getContext('2d')!
    const reduced = matchMedia('(prefers-reduced-motion: reduce)')
    let model: ReturnType<typeof import('./machine').machine> | undefined
    let dead = false,
      onscreen = true,
      frame = 0,
      last = 0,
      elapsed = 0,
      dirty = true
    let yaw = -0.5,
      turn = 0,
      drag: number | undefined,
      px = 0,
      py = 0,
      blink = false
    let playing = false,
      finished = false,
      paddle = 256,
      x = 150,
      y = 0,
      count = 0,
      points = 0,
      dir = 0
    function start() {
      window.scrollTo({ top: 0, behavior: 'instant' })
      playing = true
      finished = false
      paddle = 256
      dir = 0
      y = 0
      count = points = 0
      turn = 0
      setMode('playing')
      setScore(0)
      host.focus({ preventScroll: true })
    }
    function stop() {
      playing = finished = false
      dirty = true
      setMode('idle')
    }
    controls.current = { start, stop }
    function pointer(e: PointerEvent) {
      if (playing) {
        const bounds = host.getBoundingClientRect()
        paddle = Math.max(
          50,
          Math.min(
            462,
            256 +
              ((e.clientX - bounds.left - bounds.width / 2) * (model ? 870 : 512)) / bounds.width,
          ),
        )
      } else if (drag !== undefined) {
        turn += (e.clientX - drag) * 0.014
        drag = e.clientX
      }
    }
    function down(e: PointerEvent) {
      host.setPointerCapture(e.pointerId)
      drag = e.clientX
      pointer(e)
    }
    function up() {
      drag = undefined
    }
    function move(e: PointerEvent) {
      px = e.clientX / innerWidth - 0.5
      py = e.clientY / innerHeight - 0.5
    }
    function key(e: KeyboardEvent) {
      if (!['ArrowRight', 'ArrowLeft'].includes(e.key)) return
      e.preventDefault()
      const n = e.key === 'ArrowLeft' ? -1 : 1
      if (playing) dir = n
      else turn += n * 0.35
    }
    function escape(e: KeyboardEvent) {
      if (e.key === 'Escape' && (playing || finished)) stop()
    }
    window.addEventListener('keydown', escape)
    function release() {
      dir = 0
    }
    function paint(dt: number) {
      ctx.fillStyle = '#181527'
      ctx.fillRect(0, 0, 512, 400)
      ctx.fillStyle = '#d5ff51'
      ctx.shadowBlur = 15
      ctx.shadowColor = '#cbff4a66'
      ctx.textAlign = 'center'
      ctx.font = 'bold 31px monospace'
      if (playing) {
        paddle = Math.min(462, Math.max(50, paddle + dir * dt * 510))
        y += dt * (214 + count * 18)
        if (y >= 339) {
          if (Math.abs(x - paddle) < 62) {
            points++
            setScore(points)
          }
          x = 42 + Math.random() * 428
          y = 0
          if (++count === 10) {
            playing = false
            finished = true
            setMode('done')
            dirty = true
          }
        }
        ctx.fillText(points + ' PTS', 93, 44)
        ctx.fillText(Math.min(count + 1, 10) + '/10', 436, 44)
        ctx.fillRect(paddle - 50, 351, 100, 18)
        ctx.fillStyle = '#ff99d2'
        ctx.fillRect(x - 18, y - 6, 36, 12)
        ctx.fillRect(x - 6, y - 18, 12, 36)
      } else if (finished) {
        ctx.fillText('SCORE', 256, 139)
        ctx.font = 'bold 81px monospace'
        ctx.fillText(points + '/10', 256, 245)
      } else {
        for (const eye of [173, 305]) ctx.fillRect(eye, blink ? 153 : 83, 34, blink ? 13 : 88)
        for (let i = -5; i <= 5; i++)
          ctx.fillRect(243 + i * 26, 290 - [0, 0, 0, 1, 2, 3][Math.abs(i)] * 22, 26, 24)
      }
      ctx.shadowBlur = 0
      ctx.fillStyle = '#14102220'
      for (let i = 0; i < 400; i += 5) ctx.fillRect(0, i, 512, 2)
    }
    function tick(now: number) {
      if (dead) return
      frame = requestAnimationFrame(tick)
      if (!onscreen || document.hidden) {
        last = now
        return
      }
      const dt = Math.min(0.05, (now - last) / 1000)
      if (dt < 0.015) return
      last = now
      elapsed += dt
      const active = playing || finished
      const motion = !reduced.matches && !active
      const nextBlink = motion && elapsed % 4.7 > 4.51
      const refresh = dirty || nextBlink !== blink || playing
      dirty = false
      blink = nextBlink
      if (refresh) paint(dt)
      const scroll = motion ? Math.min(scrollY / innerHeight, 1) : 0
      const target = active ? 0 : turn - 0.48 + (motion ? px * 0.53 + scroll * 1.9 : 0)
      if (!motion && !refresh && Math.abs(target - yaw) < 0.0001) return
      yaw += (target - yaw) * (reduced.matches ? 1 : 1 - Math.exp(-dt * 10))
      model?.draw(
        yaw,
        active ? 0 : 0.25 + (motion ? py * 0.24 : 0),
        active ? 0 : 0.105 + (motion ? 0.027 * Math.sin(elapsed * 1.3) : 0),
        active ? 0 : 0.25 + (motion ? 0.085 * Math.sin(elapsed * 1.8) : 0),
        active ? 1.74 : 1.03 - scroll * 0.19,
        refresh,
      )
    }
    const watch = new IntersectionObserver(([entry]) => {
      onscreen = entry.isIntersecting
      dirty = true
    })
    watch.observe(host)
    host.addEventListener('pointerdown', down)
    host.addEventListener('pointermove', pointer)
    host.addEventListener('lostpointercapture', up)
    host.addEventListener('keydown', key)
    host.addEventListener('keyup', release)
    host.addEventListener('blur', release)
    window.addEventListener('pointermove', move)
    import('./machine')
      .then(({ machine }) => {
        if (!dead && window.WebGL2RenderingContext)
          model = machine(host, display, () => {
            dirty = true
          })
        else if (!dead) host.append(display)
      })
      .catch(() => {
        if (!dead) host.append(display)
      })
      .finally(() => {
        if (!dead) {
          setReady(!!model)
          frame = requestAnimationFrame(tick)
        }
      })
    return () => {
      window.removeEventListener('keydown', escape)
      dead = true
      watch.disconnect()
      cancelAnimationFrame(frame)
      model?.destroy()
      display.remove()
      host.removeEventListener('pointerdown', down)
      host.removeEventListener('pointermove', pointer)
      host.removeEventListener('lostpointercapture', up)
      host.removeEventListener('keydown', key)
      host.removeEventListener('keyup', release)
      host.removeEventListener('blur', release)
      window.removeEventListener('pointermove', move)
    }
  }, [])
  return (
    <div className={'arcade ' + mode + (ready ? ' ready' : '')}>
      <div
        className="console"
        ref={viewport}
        tabIndex={0}
        role="group"
        aria-label={
          mode === 'idle'
            ? 'Retro computer. Drag or use arrow keys to rotate.'
            : 'Catch the pink pixels with your mouse, finger or arrow keys.'
        }
      />
      {mode === 'idle' ? (
        <>
          {ready && (
            <div className="drag-hint">
              Drag to spin
              <svg
                width="86"
                height="46"
                viewBox="0 0 86 46"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
              >
                <path d="M79 3Q65 48 5 32l14-9M5 32l10 11" />
              </svg>
            </div>
          )}
          <button className="play" onClick={() => controls.current.start()}>
            <Gamepad2 size={21} />
            Play Pixel Catch
          </button>
        </>
      ) : (
        <div className="playbar">
          {mode === 'playing' ? (
            <span>Catch the pink pixels · Move or use ← →</span>
          ) : (
            <button onClick={() => controls.current.start()}>
              <RotateCcw size={16} />
              Replay · {score}/10
            </button>
          )}
          <button onClick={() => controls.current.stop()} aria-label="Close game">
            <X size={20} />
          </button>
        </div>
      )}
    </div>
  )
}
