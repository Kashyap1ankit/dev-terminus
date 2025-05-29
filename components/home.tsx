"use client";

import { openSans, rubik } from "@/lib/font";
import { ArrowUp } from "lucide-react";
import { motion } from "motion/react";
import { useRef } from "react";
import { MdAttachFile } from "react-icons/md";

export default function HomeComponent() {
  const inptRef = useRef(null);

  function handleInputOpen() {
    if (inptRef.current) {
      //@ts-ignore
      inptRef.current.click();
    }
  }

  return (
    <div className="flex justify-center items-center w-full  h-screen">
      <div>
        <p
          className={`${rubik.className} font-bold text-5xl font-semibold text-white`}
        >
          Test your immunity against automation.
        </p>

        <p className={`${openSans.className} text-zinc-300 text-center mt-4`}>
          Give your pdf & github profile , run & see whether you will survive in
          futur or not.
        </p>

        <div className="bg-[#171717] max-w-3/4 mx-auto mt-24 p-2 rounded-md border border-zinc-700">
          <form>
            <input
              className={`${openSans.className} w-full placeholder:text-zinc-500 outline-0 border-0 text-white placeholder:text-sm`}
              placeholder="Enter your github profile"
            />

            <input
              type="file"
              accept="application/pdf,application/vnd.ms-excel"
              ref={inptRef}
              className={`${openSans.className} w-full placeholder:text-zinc-500 outline-0 border-0 text-white placeholder:text-sm hidden`}
            />
          </form>

          <footer className="mt-12 flex justify-between">
            <MdAttachFile
              className="invert cursor-pointer size-6"
              onClick={handleInputOpen}
            />

            <ArrowUp className="bg-white rounded-full size-8 cursro-pointer p-2" />
          </footer>
        </div>
      </div>
    </div>
  );
}
