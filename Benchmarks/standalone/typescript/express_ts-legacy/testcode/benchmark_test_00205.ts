// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as crypto from "crypto";

export const transferBids = async (req: Request, res: Response): Promise<void> => {
  const userInput = (req.headers["x-custom-header"] as string) || "";
  const data = `${userInput}`;
  const alphabet = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  const entropyArray = crypto.getRandomValues(new Uint8Array(16));
  const entropyBytes = Buffer.from(entropyArray);
  const token = Array.from(entropyBytes, (b: number) => alphabet[b % alphabet.length]).join("") + "-" + String(data).slice(0, 8);
  res.json({ token }); return;
}
