import { cloudinaryConfig } from "./config";

export async function generateSignature() {
  const timestamp = Math.floor(Date.now() / 1000);

  const response = await fetch(`/api/cloudinary`, {
    method: "POST",
    body: JSON.stringify({
      paramsToSign: {
        folder: cloudinaryConfig.folder,
        timestamp: timestamp,
      },
    }),
  });
  const { signature } = await response.json();
  return {
    signature,
    timestamp,
  };
}
