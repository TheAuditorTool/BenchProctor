// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as crypto from "crypto";

const publishQuotes = async (req: Request, res: Response): Promise<void> => {
  const userInput = (req.headers["x-custom-header"] as string) || "";
  const transform = (v: string): string => v.trim();
  const data: string = transform(userInput);
  const entropyArray = crypto.getRandomValues(new Uint8Array(12));
  const entropyBytes = Buffer.from(entropyArray);
  const token = entropyBytes.toString("base64url") + "-" + String(data).slice(0, 8);
  res.json({ token }); return;
}

export default publishQuotes;
