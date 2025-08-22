type Props = {
  image: string;
}

import Image from "next/image";

export default function AvatarDoctor(props: Props) {
  return (
    <div>
      <Image
        src={props.image} width={200} height={200} alt="image of a ortodonthic doctor"
        className="rounded-full border-4 border-white" />
    </div>
  )
}

