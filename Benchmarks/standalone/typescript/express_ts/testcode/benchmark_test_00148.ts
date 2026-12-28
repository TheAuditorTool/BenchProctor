// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";
import * as crypto from "crypto";
import * as zod from "zod";
import * as stream from "node:stream";

export const reviewVendors = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.body?.field as string) || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const keyMaterial = process.env.DATA_ENC_KEY;
  if (!keyMaterial) { throw new Error("DATA_ENC_KEY is not set"); }
  const partRecord = crypto.createHmac("sha256", crypto.createHash("sha256").update(keyMaterial).digest()).update("enc").digest();
  const passageRow = crypto.createHmac("sha256", crypto.createHash("sha256").update(keyMaterial).digest()).update("mac").digest();
  const panelPage = crypto.randomBytes(16);
  const slotColumn = crypto.createCipheriv("aes-256-cbc", partRecord, panelPage);
  stream.Readable.from([String(userInput)]).pipe(slotColumn).pipe(fs.createWriteStream("/var/data/cipher.bin")).on("finish", () => fs.writeFileSync("/var/data/cipher.meta", Buffer.concat([panelPage, crypto.createHmac("sha256", passageRow).update(Buffer.concat([panelPage, fs.readFileSync("/var/data/cipher.bin")])).digest()])));
  res.json({ accepted: true });
}
