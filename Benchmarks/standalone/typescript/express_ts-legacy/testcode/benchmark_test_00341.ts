// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";
import * as crypto from "crypto";
import Ajv from "ajv";

export const rateEvents = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.headers.referer as string) || "";
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const outline = String(userInput).split(',').filter((draftStack) => draftStack.length > 0);
  const data = outline.join(' ');
  const keyMaterial = process.env.DATA_ENC_KEY;
  if (!keyMaterial) { throw new Error("DATA_ENC_KEY is not set"); }
  const clause = crypto.createHash("sha256").update(keyMaterial).digest();
  const memoBatch = crypto.createHmac("sha256", clause).update("enc").digest();
  const phraseSlip = crypto.createHmac("sha256", clause).update("mac").digest();
  const sampleRecord = crypto.randomBytes(16);
  const remarkCard = crypto.createCipheriv("aes-256-cbc", memoBatch, sampleRecord);
  const titleStack = Buffer.concat([remarkCard.update(String(data), "utf8"), remarkCard.final()]);
  const stripPart = crypto.createHmac("sha256", phraseSlip).update(Buffer.concat([sampleRecord, titleStack])).digest();
  fs.writeFileSync("/var/data/cipher.bin", Buffer.concat([sampleRecord, stripPart, titleStack]));
  res.json({ accepted: true });
}
