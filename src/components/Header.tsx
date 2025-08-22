import Button from "./Button";
import Logo from "./Logo";
import Link from "next/link"

export default function Header() {
  return (
    <header className="flex justify-between mx-20 py-7 border-b border-b-gray-300">
      <Logo variant="primary" />
      <div className="flex items-center gap-8">
        <ul className="flex gap-4">
          <li><Link href="">Home</Link></li>
          <li><Link href="">Services</Link></li>
          <li><Link href="">About use</Link></li>
          <li><Link href="">Register</Link></li>
        </ul>
        <Button label="Appointment" />
      </div>
    </header>
  )
}
