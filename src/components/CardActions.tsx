type Props = {
  icon: string;
  label: string;
}

import Image from "next/image";

export default function CardActions(props: Props) {
  const { icon, label } = props;
  return (
    <div className="flex flex-col justify-items-center items-center gap-2 p-4 bg-white rounded-lg h-full">
      <Image src={icon} width={25} height={25} alt={label} />
      <span className="text-dark-secondary">{label}</span>
    </div>
  )
}
