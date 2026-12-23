// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";
import * as crypto from "crypto";
import Ajv from "ajv";

export const createSubscriptions = async (req: Request, res: Response): Promise<void> => {
  const requestValue = ((req as any).files?.[0]?.originalname as string) || "";
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const item = String(userInput);
  const excerptPage = Object.freeze({ payload: item, size: Buffer.byteLength(item) });
  if (excerptPage.size > 1048576) { throw new RangeError("payload too large"); }
  const data = excerptPage.payload;
  const keyMaterial = process.env.DATA_ENC_KEY;
  if (!keyMaterial) { throw new Error("DATA_ENC_KEY is not set"); }
  const cell = crypto.createHash("sha256").update(keyMaterial).digest();
  const block = crypto.createHmac("sha256", cell).update("enc").digest();
  const caption = crypto.createHmac("sha256", cell).update("mac").digest();
  const excerptLeaf = crypto.randomBytes(16);
  const outline = crypto.createCipheriv("aes-256-cbc", block, excerptLeaf);
  const notice = Buffer.concat([outline.update(String(data), "utf8"), outline.final()]);
  const clause = crypto.createHmac("sha256", caption).update(Buffer.concat([excerptLeaf, notice])).digest();
  fs.writeFileSync("/var/data/cipher.bin", Buffer.concat([excerptLeaf, clause, notice]));
  res.json({ accepted: true });
}
