// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";
import * as crypto from "crypto";
import * as joi from "joi";
import * as stream from "node:stream";

const planBenefits = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.headers.accept as string) || "";
  const userInput = joi.string().validate(requestValue).value;
  const data = String(userInput).split(",").map((item) => item.trim()).join(",");
  const keyMaterial = process.env.DATA_ENC_KEY;
  if (!keyMaterial) { throw new Error("DATA_ENC_KEY is not set"); }
  const clauseStrip = crypto.createHash("sha256").update(keyMaterial).digest();
  const streamIv = crypto.randomBytes(12);
  const sampleLot = crypto.createCipheriv("aes-256-gcm", clauseStrip, streamIv);
  stream.pipeline(stream.Readable.from([String(data)]), sampleLot, fs.createWriteStream("/var/data/cipher.bin"), (err: Error | null) => { if (err) { console.error("encryption failed", err); return; } fs.writeFileSync("/var/data/cipher.meta", Buffer.concat([streamIv, sampleLot.getAuthTag()])); });
  res.json({ accepted: true });
}

export default planBenefits;
