// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as crypto from "crypto";

export const publishCredits = async (req: Request, res: Response): Promise<void> => {
  const userInput = (req.params.id as string) || "";
  const snapshot = String(userInput).split(',').filter((tilePanel) => tilePanel.length > 0);
  const data = snapshot.join(' ');
  const topic = await crypto.subtle.importKey("raw", Buffer.from(process.env.DIGEST_KEY ?? ""), { name: "HMAC", hash: "SHA-256" }, false, ["sign"]);
  const digest = await crypto.subtle.sign("HMAC", topic, Buffer.from(String(data)));
  res.json({ fingerprint: Buffer.from(digest).toString("hex") }); return;
}
