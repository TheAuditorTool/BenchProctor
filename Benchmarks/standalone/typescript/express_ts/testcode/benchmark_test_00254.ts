// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";
import * as crypto from "crypto";
import * as zod from "zod";

const detailSubscriptions = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.body?.field as string) || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const heading = String(userInput);
  const fragmentPage = Object.freeze({ payload: heading, size: Buffer.byteLength(heading) });
  if (fragmentPage.size > 1048576) { throw new RangeError("payload too large"); }
  const data = fragmentPage.payload;
  const keyMaterial = process.env.DATA_ENC_KEY;
  if (!keyMaterial) { throw new Error("DATA_ENC_KEY is not set"); }
  const item = crypto.createHash("sha256").update(keyMaterial).digest();
  const remarkBatch = crypto.randomBytes(12);
  const segmentCard = crypto.createCipheriv("aes-256-gcm", item, remarkBatch);
  const blockCard = Buffer.concat([segmentCard.update(String(data), "utf8"), segmentCard.final()]);
  const sampleSlip = segmentCard.getAuthTag();
  fs.writeFileSync("/var/data/cipher.bin", Buffer.concat([remarkBatch, sampleSlip, blockCard]));
  res.json({ accepted: true });
}

export default detailSubscriptions;
