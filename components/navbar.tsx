import { rubik } from "@/lib/font";
import Link from "next/link";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";

export default function Navbar() {
  return (
    <div className="flex justify-between p-4 px-4 md:px-12  bg-primary-bg border-b border-zinc-500">
      <div className="flex items-center gap-2">
        <p className={`${rubik.className} text-xl font-semibold text-white`}>
          DevTerminus
        </p>
      </div>

      <div className="flex gap-4 items-center">
        <Link href={"https://github.com/kashyap1ankit"}>
          <FaGithub className="invert size-4" />
        </Link>
        <Link href={"https://www.linkedin.com/in/ankit-kashyap-coder/"}>
          <FaLinkedin className="invert size-4" />
        </Link>

        <Link href={"https://x.com/kashyap_tweetts"}>
          <FaXTwitter className="invert size-4" />
        </Link>
      </div>
    </div>
  );
}
