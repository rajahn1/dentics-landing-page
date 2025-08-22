import clsx from "clsx";
type Props = {
  label: string
  variant?: "primary" | "secondary" | "team"
  width?: number
}
export default function Button(props: Props) {
  const { label, variant = "primary", width = 200 } = props;

  const variants = {
    primary: "bg-primary text-white",
    secondary: "bg-white text-dark-secondary border border-dark-secondary",
    team: "bg-white text-primary border border-primary"
  }
  return (
    <button
      className={clsx("rounded-lg py-3 px-10 ", variants[variant])}
      style={{ width }}
    >
      {label}
    </button>
  )
}
