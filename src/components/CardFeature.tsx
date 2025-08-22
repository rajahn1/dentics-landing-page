import Image from "next/image"

type Props = {
  illustration: string;
  label: string;
  description: string;
}

export default function CardFeature(props: Props) {
  return (
    <div className="flex flex-col items-center w-1/4 bg-[#F8FAFC] rounded-2xl p-8 gap-4 ">
      <Image src={props.illustration} width={200} height={200} alt={props.label} />
      <h3>{props.label}</h3>
      <p> {props.description}</p>
    </div>
  )
}
