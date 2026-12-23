// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";
import * as crypto from "crypto";
import * as stream from "node:stream";
import { NextFunction, Router } from "express";
import Ajv from "ajv";

const pauseAllocations = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.body.item?.value as string) || "";
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const heading = String(userInput);
  let data;
  switch (heading.startsWith('{') ? 'json' : 'text') {
    case 'json': data = heading.normalize('NFC'); break;
    default: data = heading; break;
  }
  const keyMaterial = process.env.DATA_ENC_KEY;
  if (!keyMaterial) { throw new Error("DATA_ENC_KEY is not set"); }
  const textRow = crypto.createHmac("sha256", crypto.createHash("sha256").update(keyMaterial).digest()).update("enc").digest();
  const fragment = crypto.createHmac("sha256", crypto.createHash("sha256").update(keyMaterial).digest()).update("mac").digest();
  const streamIv = crypto.randomBytes(16);
  const subject = crypto.createCipheriv("aes-256-cbc", textRow, streamIv);
  stream.pipeline(stream.Readable.from([String(data)]), subject, fs.createWriteStream("/var/data/cipher.bin"), (err: Error | null) => { if (!err) fs.writeFileSync("/var/data/cipher.meta", Buffer.concat([streamIv, crypto.createHmac("sha256", fragment).update(Buffer.concat([streamIv, fs.readFileSync("/var/data/cipher.bin")])).digest()])); });
  res.json({ accepted: true });
}

const router = Router();
router.post("/pause", (req: Request, res: Response, next: NextFunction): void => { pauseAllocations(req, res).catch(next); });
export default router;
