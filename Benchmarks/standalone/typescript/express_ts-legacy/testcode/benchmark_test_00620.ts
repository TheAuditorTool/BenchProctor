// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";
import * as crypto from "crypto";
import * as stream from "node:stream";

export const detailDonations = async (req: Request, res: Response): Promise<void> => {
  const userInput = (req.params.id as string) || "";
  const snapshot = Object.assign({ value: "", mode: "plain" }, { value: String(userInput) });
  const data = snapshot.value;
  const keyMaterial = process.env.DATA_ENC_KEY;
  if (!keyMaterial) { throw new Error("DATA_ENC_KEY is not set"); }
  const stripTile = crypto.createHmac("sha256", crypto.createHash("sha256").update(keyMaterial).digest()).update("enc").digest();
  const strip = crypto.createHmac("sha256", crypto.createHash("sha256").update(keyMaterial).digest()).update("mac").digest();
  const excerptGroup = crypto.randomBytes(16);
  const outlineField = crypto.createCipheriv("aes-256-cbc", stripTile, excerptGroup);
  stream.Readable.from([String(data)]).pipe(outlineField).pipe(fs.createWriteStream("/var/data/cipher.bin")).on("finish", () => fs.writeFileSync("/var/data/cipher.meta", Buffer.concat([excerptGroup, crypto.createHmac("sha256", strip).update(Buffer.concat([excerptGroup, fs.readFileSync("/var/data/cipher.bin")])).digest()])));
  res.json({ accepted: true });
}
