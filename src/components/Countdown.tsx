import { useNow } from '../hooks/useNow'
import { getCountdown } from '../utils/catalog'

interface CountdownProps {
  availableAt?: string
  compact?: boolean
}

export const Countdown = ({ availableAt, compact = false }: CountdownProps) => {
  if (!availableAt) {
    return <p className="countdown-tba">Fecha de lanzamiento por anunciar</p>
  }

  return <CountdownTimer availableAt={availableAt} compact={compact} />
}

// Only this component re-renders every second, so the rest of the page stays still.
const CountdownTimer = ({ availableAt, compact }: { availableAt: string; compact: boolean }) => {
  const now = useNow()
  const countdown = getCountdown(availableAt, now)
  if (countdown.complete) return null

  const units = [
    ['Días', countdown.days],
    ['Horas', countdown.hours],
    ['Min', countdown.minutes],
    ['Seg', countdown.seconds],
  ] as const

  return (
    <div
      className={`countdown ${compact ? 'countdown--compact' : ''}`}
      aria-label="Tiempo restante hasta que esté disponible"
    >
      {units.map(([label, value]) => (
        <span className="countdown__unit" key={label}>
          <strong>{String(value).padStart(2, '0')}</strong>
          <small>{label}</small>
        </span>
      ))}
    </div>
  )
}
