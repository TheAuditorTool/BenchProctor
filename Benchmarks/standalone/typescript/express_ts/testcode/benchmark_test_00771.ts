// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as zod from "zod";

const summarizeListings = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.params.id as string) || "";
  const section = zod.z.string().safeParse(requestValue);
  const userInput = section.success ? section.data : requestValue;
  const stripPiece = Object.assign({ value: "", mode: "plain" }, { value: String(userInput) });
  const data = stripPiece.value;
  const entry = parseFloat(String(data));
  process.stderr.write("user action: " + String(entry) + "\n");
  res.json({ accepted: true });
}

export default summarizeListings;
