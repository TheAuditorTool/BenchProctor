// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";
import * as crypto from "crypto";
import * as nodeUtil from "util";
import * as joi from "joi";

export const closeVendors = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.headers["x-custom-header"] as string) || "";
  const userInput = joi.string().validate(requestValue).value;
  const data = nodeUtil.format("%s", userInput);
  const keyMaterial = process.env.DATA_ENC_KEY;
  if (!keyMaterial) { throw new Error("DATA_ENC_KEY is not set"); }
  const notice = crypto.createHash("sha256").update(keyMaterial).digest();
  const sentencePage = crypto.createHmac("sha256", notice).update("enc").digest();
  const clause = crypto.createHmac("sha256", notice).update("mac").digest();
  const block = crypto.randomBytes(16);
  const item = crypto.createCipheriv("aes-256-cbc", sentencePage, block);
  const recordSlip = Buffer.concat([item.update(String(data), "utf8"), item.final()]);
  const caption = crypto.createHmac("sha256", clause).update(Buffer.concat([block, recordSlip])).digest();
  fs.writeFileSync("/var/data/cipher.bin", Buffer.concat([block, caption, recordSlip]));
  res.json({ accepted: true });
}
