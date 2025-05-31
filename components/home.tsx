"use client";

import { openSans, rubik } from "@/lib/font";
import { ArrowUp } from "lucide-react";
import { motion } from "motion/react";
import { ChangeEvent, useEffect, useRef, useState } from "react";
import { BiX } from "react-icons/bi";
import { FaFilePdf } from "react-icons/fa";
import { MdAttachFile, MdFeedback } from "react-icons/md";
import { Button } from "./ui/button";
import { generateSignature } from "@/lib/cloudinary-helper";
import { v2 as cloudinary } from "cloudinary";
import { cloudinaryConfig } from "@/lib/config";
import { useFinalVerdict, usePdfLink } from "@/store/store";
import { generateVerdict } from "@/lib/gemini";
import { useRouter } from "next/navigation";
import { GrAttachment } from "react-icons/gr";
import { FiSend, FiShare2 } from "react-icons/fi";
import Link from "next/link";
import ShareComponent from "./share";

export default function HomeComponent() {
  const inptRef = useRef(null);
  const [file, setFile] = useState<null | FileList>(null);
  const [githubLink, setGithubLink] = useState<null | string>(null);
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const { pdfLink, setPdfLink } = usePdfLink();
  const { setFinalVerdict } = useFinalVerdict();

  function handleInputOpen() {
    if (inptRef.current) {
      //@ts-ignore
      inptRef.current.click();
    }
  }

  function handleFileChange(e: ChangeEvent<HTMLInputElement>) {
    setFile((prev) => {
      console.log(prev, e.target.files[0]);
      if (prev !== e.target.files && e.target.files.length > 0)
        return e.target.files;
      return prev;
    });
  }

  function removeCodeBlockMarkers(str) {
    const lines = str.trim().split("\n");
    if (
      lines[0].startsWith("```") &&
      lines[lines.length - 1].startsWith("```")
    ) {
      lines.shift(); // remove first line
      lines.pop(); // remove last line
    }
    return lines.join("\n");
  }
  function handleFileRemove() {
    setFile(null);
    if (inptRef.current) {
      inptRef.current.value = "";
    }
  }

  const handleUpload = async () => {
    try {
      setLoading(true);
      if (!file) return;

      const { signature, timestamp } = await generateSignature();

      const formData = new FormData();

      formData.append("file", file[0]);
      formData.append("api_key", cloudinaryConfig.apiKey || "");
      formData.append("timestamp", timestamp.toString());
      formData.append("folder", cloudinaryConfig.folder);

      formData.append("signature", signature);

      // const uploadResponse = await fetch(
      //   `https://api.cloudinary.com/v1_1/${cloudinaryConfig.cloudName}/auto/upload`,
      //   {
      //     method: "POST",
      //     body: formData,
      //   }
      // );

      // const data = await uploadResponse.json();
      // setPdfLink(data.secure_url);

      // const { response } = await generateVerdict(pdfLink, githubLink);
      // console.log(response);

      // setFinalVerdict(JSON.parse(removeCodeBlockMarkers(response)));
      router.push("/verdict");
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return <div className="text-white text-2xl text-center">Loading...</div>;
  }

  return (
    <div className="flex justify-center items-center w-full  h-screen">
      <div>
        <p
          className={`${rubik.className} font-bold text-5xl font-semibold text-white`}
        >
          Test your immunity against{" "}
          <span className="relative before:absolute before:-inset-1 before:-skew-y-3 before:bg-violet-500">
            <span className="relative text-white dark:text-gray-950">
              automation
            </span>
          </span>
        </p>

        <p className={`${openSans.className} text-zinc-300 text-center mt-4`}>
          Give your resume & github profile , run & see whether you will survive
          in futur or not.
        </p>

        <div className="relative">
          <motion.div
            className="absolute w-[550px] h-[150px] blur-2xl rounded-md z-0 before:absolute before:inset-0  before:translate-x-52 before:bg-purple-500 before:via-pink-500 before:to-red-500 before:opacity-30 before:rounded-md"
            initial={{ opacity: 0.5 }}
            animate={{ opacity: [0.5, 0.25, 0.5] }}
            transition={{
              duration: 3,
              ease: "easeInOut",
              repeat: Infinity,
              repeatType: "loop",
            }}
          />

          <div className="relative bg-tranparent max-w-3/4 mx-auto mt-24  rounded-[24px] border border-zinc-800 ">
            {file && (
              <motion.div
                className="bg-[#19171F] w-fit  p-2 rounded-2xl mb-4 relative min-w-44 m-4"
                initial={{
                  y: 15,
                }}
                animate={{
                  y: 0,
                }}
                transition={{
                  duration: 0.5,
                }}
              >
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
              </motion.div>
            )}

            <form className="p-6 duration-500">
              <input
                className={`${openSans.className} w-full placeholder:text-zinc-500 outline-0 border-0 text-white placeholder:text-sm`}
                placeholder="Enter your github profile"
                onChange={(e) => setGithubLink(e.target.value)}
              />

              <input
                type="file"
                accept="application/pdf,application/vnd.ms-excel"
                ref={inptRef}
                className={`${openSans.className} w-full placeholder:text-zinc-500 outline-0 border-0 text-white placeholder:text-sm hidden`}
                onChange={handleFileChange}
              />
            </form>

            <footer className="flex justify-between border-t border-zinc-800 p-6">
              <GrAttachment
                className="text-zinc-400 font-bold cursor-pointer size-8 bg-zinc-800 p-2 rounded-md "
                onClick={handleInputOpen}
              />

              <Button
                className="flex items-center bg-zinc-800 hover:bg-zinc-800 rounded-md cursor-pointer p-2"
                disabled={!file ? true : false}
                onClick={handleUpload}
              >
                <FiSend />
                <p className={`${rubik.className} text-zinc-400`}>Send</p>
              </Button>
            </footer>
          </div>
        </div>

        {/* footer  */}
        <div
          className={`${rubik.className} flex items-center gap-6 mt-16 justify-center`}
        >
          <ShareComponent />

          <Link
            href={
              "mailto:kashyap25ankit@gmail.com?subject=DevTerminus Feedback"
            }
            className="flex items-center gap-2 text-xs bg-zinc-900 text-zinc-400 hover:bg-zinc-800 rounded-[12px] cursor-pointer p-2"
          >
            <MdFeedback />
            <p className="text-white"> Give Feedback</p>
          </Link>
        </div>
      </div>
    </div>
  );
}
