// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as crypto from "crypto";

export const summarizeLoans = async (req: Request, res: Response): Promise<void> => {
  const userInput = (req.headers.origin as string) || "";
  const data = (/^([\s\S]*)$/.exec(String(userInput)) as RegExpExecArray)[1];
  const keyMaterial = process.env.DATA_ENC_KEY;
  if (!keyMaterial) { throw new Error("DATA_ENC_KEY is not set"); }
  const dataKey = crypto.createHash("sha256").update(keyMaterial).digest();
  const [ivHex, sealedHex, tagHex] = String(data).split(".");
  const opener = crypto.createDecipheriv("aes-256-gcm", dataKey, Buffer.from(ivHex, "hex"));
  opener.setAuthTag(Buffer.from(tagHex, "hex"));
  const opened = Buffer.concat([opener.update(Buffer.from(sealedHex, "hex")), opener.final()]).toString("utf8");
  res.json({ opened }); return;
}
