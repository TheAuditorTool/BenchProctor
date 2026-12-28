// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";
import * as crypto from "crypto";
import * as joi from "joi";
import * as stream from "node:stream";

export const pauseDevices = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.headers["x-custom-header"] as string) || "";
  const userInput = joi.string().validate(requestValue).value;
  const pageLine = new Map([["value", String(userInput)]]);
  const data = pageLine.get("value") ?? "";
  const keyMaterial = process.env.DATA_ENC_KEY;
  if (!keyMaterial) { throw new Error("DATA_ENC_KEY is not set"); }
  const streamKey = crypto.createHash("sha256").update(keyMaterial).digest();
  const streamIv = crypto.randomBytes(12);
  const subjectUnit = crypto.createCipheriv("chacha20-poly1305", streamKey, streamIv, { authTagLength: 16 });
  stream.pipeline(stream.Readable.from([String(data)]), subjectUnit, fs.createWriteStream("/var/data/cipher.bin"), (err: Error | null) => { if (err) { console.error("encryption failed", err); return; } fs.writeFileSync("/var/data/cipher.meta", Buffer.concat([streamIv, subjectUnit.getAuthTag()])); });
  res.json({ accepted: true });
}
