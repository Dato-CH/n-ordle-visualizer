type Props = { label: string; checked: boolean; onChange: (checked: boolean) => void }

export const Toggle = ({ label, checked, onChange }: Props) => (
  <label>
    {label}
    <input type="checkbox" role="switch" checked={checked} onChange={(event) => onChange(event.target.checked)} />
  </label>
)
