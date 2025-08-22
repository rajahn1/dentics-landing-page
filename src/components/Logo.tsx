import clsx from "clsx";
import Image from "next/image";

type Props = {
  variant: "primary" | "secondary"
}

export default function Logo(props: Props) {
  const { variant } = props;
  const variants = {
    primary: {
      logo: "/icons/logo-blue.svg",
      textColor: "text-dark-primary"
    },
    secondary: {
      logo: "/icons/logo-white.svg",
      textColor: "text-white"
    }
  }
  return (
    <div className="flex items-center gap-4 ">
      <Image src={variants[variant].logo} alt="logo" width={48} height={48} />
      <h2 className={clsx("", variants[variant].textColor, "ubuntu-sans font-medium text-4xl")}>Dentics</h2>
    </div>
  )
}
