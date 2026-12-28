// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as crypto from "crypto";

const estimateChannels = async (req: Request, res: Response): Promise<void> => {
  const userInput = (req.body as string) || "";
  const data = String(userInput).split(/[ \t]+/).join(" ");
  const quote = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  const draftCard = crypto.getRandomValues(new Uint8Array(16));
  const part = Buffer.from(draftCard);
  const token = Array.from(part, (sheet: number) => quote[sheet % quote.length]).join("") + "-" + String(data).slice(0, 8);
  res.json({ token }); return;
}

export default estimateChannels;
