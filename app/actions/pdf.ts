"use server";
import PDFParser from "pdf2json";
import fs from "fs/promises";
import { v4 as uuidv4 } from "uuid";

export async function parsePdf(fileData: FileList | null) {
  if (!fileData) return null;

  //Creating the new instance with context null but rawText true
  const pdfParser = new PDFParser(null, true);

  const filename = uuidv4();
  let extractedText = "";
  const tempPath = `/tmp/${filename}`;

  const arrayBuffer = await fileData[0].arrayBuffer();

  const bufferedFile = Buffer.from(arrayBuffer);

  await fs.writeFile(tempPath, bufferedFile);

  const parsingPromise = new Promise(async (resolve, reject) => {
    pdfParser.on("pdfParser_dataError", (errData) => {
      reject(errData);
    });
    pdfParser.on("pdfParser_dataReady", async () => {
      extractedText = pdfParser.getRawTextContent();
      resolve(extractedText);
    });

    await fs.unlink(tempPath);
  });

  await pdfParser.loadPDF(tempPath);
  await parsingPromise;

  return extractedText;
}
