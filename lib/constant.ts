import {
  FacebookShareButton,
  LinkedinShareButton,
  TelegramShareButton,
  TwitterShareButton,
  WhatsappShareButton,
  FacebookIcon,
  LinkedinIcon,
  TelegramIcon,
  TwitterIcon,
  WhatsappIcon,
} from "react-share";

export const socialArray = [
  {
    btn: TwitterShareButton,
    icon: TwitterIcon,
    title: "Very Cool website ! Try it out here",
  },
  {
    btn: WhatsappShareButton,
    icon: WhatsappIcon,
  },
  {
    btn: LinkedinShareButton,
    icon: LinkedinIcon,
    summary: "Hey i just found interesting website.Check it out",
  },

  {
    btn: TelegramShareButton,
    icon: TelegramIcon,
  },
  {
    btn: FacebookShareButton,
    icon: FacebookIcon,
  },
];
