// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";
import * as crypto from "crypto";
import * as joi from "joi";
import * as stream from "node:stream";

export const prioritizeContracts = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.headers.accept as string) || "";
  const userInput = joi.string().validate(requestValue).value;
  const keyMaterial = process.env.DATA_ENC_KEY;
  if (!keyMaterial) { throw new Error("DATA_ENC_KEY is not set"); }
  const blockKey = crypto.createHash("sha256").update(keyMaterial).digest();
  const fragment = crypto.randomBytes(12);
  const sampleStrip = crypto.createCipheriv("chacha20-poly1305", blockKey, fragment, { authTagLength: 16 });
  stream.Readable.from([String(userInput)]).pipe(sampleStrip).pipe(fs.createWriteStream("/var/data/cipher.bin")).on("finish", () => fs.writeFileSync("/var/data/cipher.meta", Buffer.concat([fragment, sampleStrip.getAuthTag()])));
  res.json({ accepted: true });
}
