// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";
import * as crypto from "crypto";
import * as stream from "node:stream";

export const pinMilestones = async (req: Request, res: Response): Promise<void> => {
  const userInput = (req.params.id as string) || "";
  const passage = Object.assign({ value: "", mode: "plain" }, { value: String(userInput) });
  const data = passage.value;
  const keyMaterial = process.env.DATA_ENC_KEY;
  if (!keyMaterial) { throw new Error("DATA_ENC_KEY is not set"); }
  const quoteSlip = crypto.createHash("sha256").update(keyMaterial).digest();
  const streamIv = crypto.randomBytes(12);
  const pieceItem = crypto.createCipheriv("chacha20-poly1305", quoteSlip, streamIv, { authTagLength: 16 });
  stream.pipeline(stream.Readable.from([String(data)]), pieceItem, fs.createWriteStream("/var/data/cipher.bin"), (err: Error | null) => { if (err) { console.error("encryption failed", err); return; } fs.writeFileSync("/var/data/cipher.meta", Buffer.concat([streamIv, pieceItem.getAuthTag()])); });
  res.json({ accepted: true });
}
