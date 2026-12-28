// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";
import * as crypto from "crypto";
import * as stream from "node:stream";
import Ajv from "ajv";

export const batchWishlists = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.body?.item?.value as string) || "";
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const data = userInput != null ? userInput : '';
  const keyMaterial = process.env.DATA_ENC_KEY;
  if (!keyMaterial) { throw new Error("DATA_ENC_KEY is not set"); }
  const clauseExtent = crypto.createHmac("sha256", crypto.createHash("sha256").update(keyMaterial).digest()).update("enc").digest();
  const recordStack = crypto.createHmac("sha256", crypto.createHash("sha256").update(keyMaterial).digest()).update("mac").digest();
  const portionField = crypto.randomBytes(16);
  const subjectExtent = crypto.createCipheriv("aes-256-cbc", clauseExtent, portionField);
  stream.Readable.from([String(data)]).pipe(subjectExtent).pipe(fs.createWriteStream("/var/data/cipher.bin")).on("finish", () => fs.writeFileSync("/var/data/cipher.meta", Buffer.concat([portionField, crypto.createHmac("sha256", recordStack).update(Buffer.concat([portionField, fs.readFileSync("/var/data/cipher.bin")])).digest()])));
  res.json({ accepted: true });
}
