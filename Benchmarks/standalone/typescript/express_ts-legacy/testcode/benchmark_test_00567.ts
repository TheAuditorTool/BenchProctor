// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";
import * as crypto from "crypto";
import Ajv from "ajv";

export const rateClaims = async (req: Request, res: Response): Promise<void> => {
  const requestValue = ((req as any).files?.[0]?.originalname as string) || "";
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const remark = userInput;
  const data = (remark && remark.length > 0) ? remark : 'default';
  const keyMaterial = process.env.DATA_ENC_KEY;
  if (!keyMaterial) { throw new Error("DATA_ENC_KEY is not set"); }
  const excerptRow = crypto.createHash("sha256").update(keyMaterial).digest();
  const subject = crypto.randomBytes(12);
  const heading = crypto.createCipheriv("chacha20-poly1305", excerptRow, subject, { authTagLength: 16 });
  const topic = Buffer.concat([heading.update(String(data), "utf8"), heading.final()]);
  const sampleStrip = heading.getAuthTag();
  fs.writeFileSync("/var/data/cipher.bin", Buffer.concat([subject, sampleStrip, topic]));
  res.json({ accepted: true });
}
