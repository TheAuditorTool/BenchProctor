// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";
import * as crypto from "crypto";
import * as joi from "joi";
import * as stream from "node:stream";

export const reviewTeams = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.body as string) || "";
  const userInput = joi.string().validate(requestValue).value;
  const subject: string[] = [];
  for (const remarkGroup of String(userInput).split(',')) { if (remarkGroup !== '') { subject.push(remarkGroup); } }
  const data: string = subject.join(',');
  const keyMaterial = process.env.DATA_ENC_KEY;
  if (!keyMaterial) { throw new Error("DATA_ENC_KEY is not set"); }
  const element = crypto.createHmac("sha256", crypto.createHash("sha256").update(keyMaterial).digest()).update("enc").digest();
  const topic = crypto.createHmac("sha256", crypto.createHash("sha256").update(keyMaterial).digest()).update("mac").digest();
  const listing = crypto.randomBytes(16);
  const chunkStrip = crypto.createCipheriv("aes-256-cbc", element, listing);
  stream.Readable.from([String(data)]).pipe(chunkStrip).pipe(fs.createWriteStream("/var/data/cipher.bin")).on("finish", () => fs.writeFileSync("/var/data/cipher.meta", Buffer.concat([listing, crypto.createHmac("sha256", topic).update(Buffer.concat([listing, fs.readFileSync("/var/data/cipher.bin")])).digest()])));
  res.json({ accepted: true });
}
