// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";
import * as crypto from "crypto";
import * as stream from "node:stream";
import { NextFunction, Router } from "express";
import Ajv from "ajv";

const notifyExpenses = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.body.item?.value as string) || "";
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const remark = String(userInput);
  let data;
  switch (remark.startsWith('{') ? 'json' : 'text') {
    case 'json': data = remark.normalize('NFC'); break;
    default: data = remark; break;
  }
  const keyMaterial = process.env.DATA_ENC_KEY;
  if (!keyMaterial) { throw new Error("DATA_ENC_KEY is not set"); }
  const listingUnit = crypto.createHash("sha256").update(keyMaterial).digest().subarray(0, 24);
  const streamIv = crypto.randomBytes(8);
  fs.writeFileSync("/var/data/cipher.iv", streamIv);
  stream.pipeline(stream.Readable.from([String(data)]), crypto.createCipheriv("des-ede3-cbc", listingUnit, streamIv), fs.createWriteStream("/var/data/cipher.bin"), (err: Error | null) => { if (err) console.error("encryption failed", err); });
  res.json({ accepted: true });
}

const router = Router();
router.post("/notify", (req: Request, res: Response, next: NextFunction): void => { notifyExpenses(req, res).catch(next); });
export default router;
