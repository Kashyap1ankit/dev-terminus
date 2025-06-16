"use client";

import { openSans, rubik } from "@/lib/font";
import { motion } from "motion/react";
import { ChangeEvent, useRef, useState } from "react";
import { BiX } from "react-icons/bi";
import { FaFilePdf } from "react-icons/fa";
import { MdFeedback } from "react-icons/md";
import { Button } from "./ui/button";
import { generateSignature } from "@/lib/cloudinary-helper";
import { cloudinaryConfig } from "@/lib/config";
import { useFinalVerdict, usePdfLink, useresumeContext } from "@/store/store";
import { generateVerdict } from "@/lib/gemini";
import { useRouter } from "next/navigation";
import { GrAttachment } from "react-icons/gr";
import { FiSend } from "react-icons/fi";
import Link from "next/link";
import ShareComponent from "./share";
import { HashLoader } from "react-spinners";
import { parsePdf } from "@/app/actions/pdf";
import { toast } from "sonner";

export default function HomeComponent() {
  const inptRef = useRef(null);
  const [file, setFile] = useState<null | FileList>(null);
  const [githubLink, setGithubLink] = useState<null | string>(null);
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const { setPdfLink } = usePdfLink();
  const { setFinalVerdict } = useFinalVerdict();

  const { resumeContext, setResumeContext } = useresumeContext();

  function checkGithub() {
    if (!githubLink) return true;
    if (!githubLink.startsWith("https://github.com/")) return true;
    return false;
  }

  async function handleResumeExtractionCall(val: FileList | null) {
    const response = await parsePdf(val);
    if (!response)
      return toast.error("Some Error occured in Parsing Resume", {
        richColors: true,
      });
    setResumeContext(response);
    return toast.success("Resume Parsed Successfully", {
      richColors: true,
    });
  }

  function handleInputOpen() {
    if (inptRef.current) {
      // @ts-expect-error value is not recognized on HTMLInputElement without type assertion
      inptRef.current.click();
    }
  }

  async function handleFileChange(e: ChangeEvent<HTMLInputElement>) {
    setFile((prev) => {
      //@ts-expect-error file values are not getting
      if (prev !== e.target.files && e.target.files.length > 0) {
        handleResumeExtractionCall(e.target.files);
        return e.target.files;
      }
      handleResumeExtractionCall(prev);
      return prev;
    });
  }

  function removeCodeBlockMarkers(str: string) {
    const lines = str.trim().split("\n");
    if (
      lines[0].startsWith("```") &&
      lines[lines.length - 1].startsWith("```")
    ) {
      lines.shift();
      lines.pop();
    }
    return lines.join("\n");
  }
  function handleFileRemove() {
    setFile(null);
    if (inptRef.current) {
      //@ts-expect-error will fix
      inptRef.current.value = "";
    }
  }

  const handleUpload = async () => {
    try {
      setLoading(true);
      if (!file) return;

      //@ts-expect-error response is not getting types
      const { response } = await generateVerdict(resumeContext, githubLink);

      setFinalVerdict(JSON.parse(removeCodeBlockMarkers(response)));
      router.push("/verdict");

      const { signature, timestamp } = await generateSignature();

      const formData = new FormData();

      formData.append("file", file[0]);
      formData.append("api_key", cloudinaryConfig.apiKey || "");
      formData.append("timestamp", timestamp.toString());
      formData.append("folder", cloudinaryConfig.folder);

      formData.append("signature", signature);

      const uploadResponse = await fetch(
        `https://api.cloudinary.com/v1_1/${cloudinaryConfig.cloudName}/auto/upload`,
        {
          method: "POST",
          body: formData,
        }
      );

      const data = await uploadResponse.json();
      setPdfLink(data.secure_url);
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="text-white text-2xl flex justify-center items-center w-full h-screen">
        <HashLoader color="#a9f86e" />
      </div>
    );
  }

  return (
    <div className="flex justify-center items-center w-full px-4 md:px-0 min-h-screen">
      <div className="w-full max-w-2xl">
        <p
          className={`${rubik.className} font-bold text-2xl md:text-5xl text-white text-center`}
        >
          Test your immunity against{" "}
          <span className="relative inline-block">
            <span className="absolute inset-0 -skew-y-3 bg-violet-500 rounded-md z-[-1]"></span>
            <span className="relative text-white dark:text-gray-950">
              automation
            </span>
          </span>
        </p>

        <p
          className={`${openSans.className} text-sm md:text-base text-zinc-300 text-center mt-4`}
        >
          Upload your resume & GitHub profile to check if you&apos;ll survive
          the future job market.
        </p>

        <div className="relative">
          <motion.div
            className="absolute w-full h-[120px] blur-2xl rounded-md z-0 before:absolute before:inset-0 before:translate-x-10  before:bg-purple-500 before:via-pink-500 before:to-red-500 before:opacity-30 before:rounded-md"
            initial={{ opacity: 0.5 }}
            animate={{ opacity: [0.5, 0.25, 0.5] }}
            transition={{
              duration: 3,
              ease: "easeInOut",
              repeat: Infinity,
              repeatType: "loop",
            }}
          />

          <div className="relative bg-transparent w-full mx-auto mt-24 rounded-[24px] border border-zinc-800 p-4">
            {file && (
              <motion.div
                className="bg-[#19171F] w-full sm:w-fit p-2 rounded-2xl mb-4 relative min-w-44"
                initial={{ y: 15 }}
                animate={{ y: 0 }}
                transition={{ duration: 0.5 }}
              >
                <div className="flex items-center gap-4">
                  <FaFilePdf className="fill-red-500 size-6" />
                  <div>
                    <p
                      className={`text-white text-xs ${openSans.className} font-semibold`}
                    >
                      {file[0].name}
                    </p>
                    <p
                      className={`text-gray-400 text-xs ${openSans.className} font-semibold`}
                    >
                      {Number((file[0].size / 1048576).toFixed(2))} MB
                    </p>
                  </div>
                </div>

                <BiX
                  className="absolute top-2 right-2 p-1 size-5 cursor-pointer rounded-full bg-white"
                  onClick={handleFileRemove}
                />
              </motion.div>
            )}

            <form className="space-y-4">
              <input
                className={`${openSans.className} w-full placeholder:text-zinc-500 outline-none border-none text-white placeholder:text-sm bg-transparent`}
                placeholder="Enter your GitHub profile link"
                onChange={(e) => setGithubLink(e.target.value)}
                required
              />

              <input
                type="file"
                accept="application/pdf,application/vnd.ms-excel"
                ref={inptRef}
                className="hidden"
                onChange={handleFileChange}
              />
            </form>

            <footer className="flex flex-row justify-between items-center gap-4 sm:gap-0 border-t border-zinc-800 mt-6 pt-4">
              <GrAttachment
                className="text-zinc-400 font-bold cursor-pointer size-8 bg-zinc-800 p-2 rounded-md"
                onClick={handleInputOpen}
              />

              <Button
                className="flex items-center gap-2 bg-zinc-800 hover:bg-zinc-700 rounded-md cursor-pointer px-4 py-2 disabled:opacity-50"
                disabled={!file || checkGithub()}
                onClick={handleUpload}
              >
                <FiSend />
                <span className={`${rubik.className} text-zinc-400`}>Send</span>
              </Button>
            </footer>
          </div>
        </div>

        {/* Footer */}
        <div
          className={`${rubik.className} flex flex-row gap-4 mt-12 justify-center items-center`}
        >
          <ShareComponent />
          <Link
            href="mailto:kashyap25ankit@gmail.com?subject=DevTerminus Feedback"
            className="flex items-center gap-2 text-xs bg-zinc-900 text-zinc-400 hover:bg-zinc-800 rounded-[12px] cursor-pointer px-4 py-2"
          >
            <MdFeedback />
            <p className="text-white">Give Feedback</p>
          </Link>
        </div>
      </div>
    </div>
  );
}
