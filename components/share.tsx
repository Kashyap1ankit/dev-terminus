import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { FiShare2 } from "react-icons/fi";
import { rubik } from "@/lib/font";
import { Button } from "./ui/button";
import { website_url } from "@/lib/config";
import { socialArray } from "@/lib/constant";

export default function ShareComponent() {
  return (
    <Dialog>
      <DialogTrigger className="flex items-center gap-2 text-xs bg-zinc-900 text-zinc-400 hover:bg-zinc-800 rounded-[12px] cursor-pointer p-2">
        <FiShare2 />
        <p className="text-white"> Share Platform</p>
      </DialogTrigger>
      <DialogContent className={`${rubik.className} bg-[#212121] border-0`}>
        <DialogHeader>
          <DialogTitle className="text-white text-center mb-6">
            Share Our Platform !
          </DialogTitle>
          <DialogDescription>
            <div className="flex justify-between items-center bg-black rounded-[8px] w-full flex p-2">
              <p className="text-white">{website_url}</p>
              <Button className="bg-violet-500 hover:bg-violet-500 cursor-pointer">
                copy
              </Button>
            </div>

            <div className="flex justify-center gap-4 border-t border-zinc-700 mt-6 pt-6">
              {socialArray.map((e, i: number) => {
                return (
                  <e.btn
                    url={website_url}
                    key={i}
                    title={e.title ? e.title : undefined}
                    summary={e.summary ? e.summary : undefined}
                  >
                    <e.icon size={32} round={true} />
                  </e.btn>
                );
              })}
            </div>
          </DialogDescription>
        </DialogHeader>
      </DialogContent>
    </Dialog>
  );
}
