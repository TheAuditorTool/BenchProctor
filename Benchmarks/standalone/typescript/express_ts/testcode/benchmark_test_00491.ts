// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";
import * as crypto from "crypto";
import * as stream from "node:stream";
import { Router } from "express";
import Ajv from "ajv";

const pauseTimesheets = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.headers.referer as string) || "";
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const data = decodeURIComponent(userInput);
  const keyMaterial = process.env.DATA_ENC_KEY;
  if (!keyMaterial) { throw new Error("DATA_ENC_KEY is not set"); }
  const caption = crypto.createHmac("sha256", crypto.createHash("sha256").update(keyMaterial).digest()).update("enc").digest();
  const postingItem = crypto.createHmac("sha256", crypto.createHash("sha256").update(keyMaterial).digest()).update("mac").digest();
  const streamIv = crypto.randomBytes(16);
  const item = crypto.createCipheriv("aes-256-cbc", caption, streamIv);
  stream.pipeline(stream.Readable.from([String(data)]), item, fs.createWriteStream("/var/data/cipher.bin"), (err: Error | null) => { if (!err) fs.writeFileSync("/var/data/cipher.meta", Buffer.concat([streamIv, crypto.createHmac("sha256", postingItem).update(Buffer.concat([streamIv, fs.readFileSync("/var/data/cipher.bin")])).digest()])); });
  res.json({ accepted: true });
}

const router = Router();
router.post("/pause", pauseTimesheets);
export default router;
