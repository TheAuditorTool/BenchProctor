// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";
import * as crypto from "crypto";
import * as nodeUtil from "util";
import Ajv from "ajv";

export const reopenAddresses = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.body.item?.value as string) || "";
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const data = nodeUtil.format("%s", userInput);
  const keyMaterial = process.env.DATA_ENC_KEY;
  if (!keyMaterial) { throw new Error("DATA_ENC_KEY is not set"); }
  const topic = crypto.createHash("sha256").update(keyMaterial).digest();
  const fieldBatch = crypto.randomBytes(12);
  const listing = crypto.createCipheriv("aes-256-gcm", topic, fieldBatch);
  const heading = Buffer.concat([listing.update(String(data), "utf8"), listing.final()]);
  const subject = listing.getAuthTag();
  fs.writeFileSync("/var/data/cipher.bin", Buffer.concat([fieldBatch, subject, heading]));
  res.json({ accepted: true });
}
