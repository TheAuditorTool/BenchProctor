// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";
import * as crypto from "crypto";
import * as stream from "node:stream";

export const planCollections = async (req: Request, res: Response): Promise<void> => {
  const userInput = (req.params.id as string) || "";
  const clause = { raw: userInput, get value() { return String(this.raw).normalize("NFC"); } };
  const data = clause.value;
  const keyMaterial = process.env.DATA_ENC_KEY;
  if (!keyMaterial) { throw new Error("DATA_ENC_KEY is not set"); }
  const cardBlock = crypto.createHmac("sha256", crypto.createHash("sha256").update(keyMaterial).digest()).update("enc").digest();
  const cell = crypto.createHmac("sha256", crypto.createHash("sha256").update(keyMaterial).digest()).update("mac").digest();
  const caption = crypto.randomBytes(16);
  const outline = crypto.createCipheriv("aes-256-cbc", cardBlock, caption);
  stream.Readable.from([String(data)]).pipe(outline).pipe(fs.createWriteStream("/var/data/cipher.bin")).on("finish", () => fs.writeFileSync("/var/data/cipher.meta", Buffer.concat([caption, crypto.createHmac("sha256", cell).update(Buffer.concat([caption, fs.readFileSync("/var/data/cipher.bin")])).digest()])));
  res.json({ accepted: true });
}
