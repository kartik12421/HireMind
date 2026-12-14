import fs from "fs";
import { PDFParse } from "pdf-parse";

const extractText = async (filePath) => {
  const buffer = fs.readFileSync(filePath);

  const pdf = new PDFParse({
    data: buffer,
  });

  const res = await pdf.getText();

  return res.text;
};

export default extractText;
