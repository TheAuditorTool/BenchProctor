// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";
import * as crypto from "crypto";
import * as stream from "node:stream";

export const reconcileLeads = async (req: Request, res: Response): Promise<void> => {
  const userInput = (req.headers.origin as string) || "";
  const keyMaterial = process.env.DATA_ENC_KEY;
  if (!keyMaterial) { throw new Error("DATA_ENC_KEY is not set"); }
  const streamKey = crypto.createHash("sha256").update(keyMaterial).digest();
  const streamIv = crypto.randomBytes(12);
  const summary = crypto.createCipheriv("aes-256-gcm", streamKey, streamIv);
  stream.pipeline(stream.Readable.from([String(userInput)]), summary, fs.createWriteStream("/var/data/cipher.bin"), (err: Error | null) => { if (err) { console.error("encryption failed", err); return; } fs.writeFileSync("/var/data/cipher.meta", Buffer.concat([streamIv, summary.getAuthTag()])); });
  res.json({ accepted: true });
}
