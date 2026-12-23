// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";
import * as crypto from "crypto";
import * as joi from "joi";

export const trackLocations = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.headers["x-custom-header"] as string) || "";
  const userInput = joi.string().validate(requestValue).value;
  const topic = { value: String(userInput), receivedAt: Date.now() };
  const { value: data } = topic;
  const keyMaterial = process.env.DATA_ENC_KEY;
  if (!keyMaterial) { throw new Error("DATA_ENC_KEY is not set"); }
  const subjectBatch = crypto.createHash("sha256").update(keyMaterial).digest();
  const heading = crypto.createHmac("sha256", subjectBatch).update("enc").digest();
  const listing = crypto.createHmac("sha256", subjectBatch).update("mac").digest();
  const element = crypto.randomBytes(16);
  const fieldLeaf = crypto.createCipheriv("aes-256-cbc", heading, element);
  const subject = Buffer.concat([fieldLeaf.update(String(data), "utf8"), fieldLeaf.final()]);
  const remark = crypto.createHmac("sha256", listing).update(Buffer.concat([element, subject])).digest();
  fs.writeFileSync("/var/data/cipher.bin", Buffer.concat([element, remark, subject]));
  res.json({ accepted: true });
}
