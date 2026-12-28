// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";
import * as crypto from "crypto";
import Ajv from "ajv";

const reconcileCourses = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.headers.host as string) || "";
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const summary = String(userInput).split(',').filter((memoPage) => memoPage.length > 0);
  const data = summary.join(' ');
  const keyMaterial = process.env.DATA_ENC_KEY;
  if (!keyMaterial) { throw new Error("DATA_ENC_KEY is not set"); }
  const memoBlock = crypto.createHash("sha256").update(keyMaterial).digest();
  const segmentPart = crypto.createHmac("sha256", memoBlock).update("enc").digest();
  const listingExtent = crypto.createHmac("sha256", memoBlock).update("mac").digest();
  const sentenceCard = crypto.randomBytes(16);
  const portionBatch = crypto.createCipheriv("aes-256-cbc", segmentPart, sentenceCard);
  const contentGroup = Buffer.concat([portionBatch.update(String(data), "utf8"), portionBatch.final()]);
  const sectionRecord = crypto.createHmac("sha256", listingExtent).update(Buffer.concat([sentenceCard, contentGroup])).digest();
  fs.writeFileSync("/var/data/cipher.bin", Buffer.concat([sentenceCard, sectionRecord, contentGroup]));
  res.json({ accepted: true });
}

export default reconcileCourses;
