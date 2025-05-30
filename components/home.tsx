"use client";

import { openSans, rubik } from "@/lib/font";
import { ArrowUp } from "lucide-react";
import { motion } from "motion/react";
import { ChangeEvent, useRef, useState } from "react";
import { BiX } from "react-icons/bi";
import { FaFilePdf } from "react-icons/fa";
import { MdAttachFile } from "react-icons/md";
import { Button } from "./ui/button";

export default function HomeComponent() {
  const inptRef = useRef(null);
  const [file, setFile] = useState<null | FileList>(null);

  function handleInputOpen() {
    if (inptRef.current) {
      //@ts-ignore
      inptRef.current.click();
    }
  }

  function handleFileChange(e: ChangeEvent<HTMLInputElement>) {
    setFile((prev) => {
      if (prev !== e.target.files && e.target.files.length > 0)
        return e.target.files;
      return prev;
    });
  }

  function handleFileRemove() {
    setFile(null);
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
          Give your resume & github profile , run & see whether you will survive
          in futur or not.
        </p>

        <div className="bg-[#171717] max-w-3/4 mx-auto mt-24 p-2 rounded-md border border-zinc-700">
          {file && (
            <div className="bg-[#000000] w-fit  p-2 rounded-2xl mb-4 relative min-w-44">
              <div className="flex gap-4">
                <FaFilePdf className="fill-red-500 size-6 " />
                <div>
                  <p
                    className={`text-white text-xs ${openSans.className} font-semibold`}
                  >
                    {file[0].name}
                  </p>
                  <p
                    className={`text-gray-400 text-xs ${openSans.className} font-semibold`}
                  >
                    {Number((file[0].size / 1048576).toFixed(2))}
                    mb
                  </p>
                </div>
              </div>

              <BiX
                className="absolute top-2 right-2 p-1 size-5 cursor-pointer  rounded-full bg-white"
                onClick={handleFileRemove}
              />
            </div>
          )}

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
              onChange={handleFileChange}
            />
          </form>

          <footer className="mt-12 flex justify-between">
            <MdAttachFile
              className="invert cursor-pointer size-6"
              onClick={handleInputOpen}
            />

            <Button
              className="hover:bg-white bg-white rounded-full size-8 cursor-pointer p-2"
              disabled={!file ? true : false}
            >
              <ArrowUp className="text-black" />
            </Button>
          </footer>
        </div>
      </div>
    </div>
  );
}
