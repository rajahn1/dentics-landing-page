import Image from "next/image";

type Props = {
  label: string;
}

export default function Service(props: Props) {
  return (
    <div className="flex gap-4 items-center">
      <Image src="/icons/Badge.svg" alt={props.label} width={32} height={32} />
      <span>{props.label}</span>
    </div>
  )
}
