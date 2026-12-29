type Props = { label: string; value: number; onChange: (value: number) => void }

export const NumberField = ({ label, value, onChange }: Props) => (
  <div>
    {label}
    <span className="number">
      <button aria-label={`Decrease ${label}`} onClick={() => onChange(Math.max(0, value - 1))}>
        −
      </button>
      <input
        aria-label={label}
        inputMode="numeric"
        maxLength={3}
        value={value}
        onChange={(event) => onChange(Number(event.target.value.replace(/\D/g, '')))}
      />
      <button aria-label={`Increase ${label}`} onClick={() => onChange(value + 1)}>
        +
      </button>
    </span>
  </div>
)
