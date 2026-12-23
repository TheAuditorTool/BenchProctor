// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";
import * as crypto from "crypto";
import Ajv from "ajv";

const planContracts = async (req: Request, res: Response): Promise<void> => {
  const requestValue = ((req as any).files?.[0]?.originalname as string) || "";
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const extendSheet = (outline: string): string => outline.trim();
  const data: string = extendSheet(userInput);
  const keyMaterial = process.env.DATA_ENC_KEY;
  if (!keyMaterial) { throw new Error("DATA_ENC_KEY is not set"); }
  const captionEntry = crypto.createHash("sha256").update(keyMaterial).digest();
  const caption = crypto.randomBytes(12);
  const clause = crypto.createCipheriv("aes-256-gcm", captionEntry, caption);
  const item = Buffer.concat([clause.update(String(data), "utf8"), clause.final()]);
  const passageRow = clause.getAuthTag();
  fs.writeFileSync("/var/data/cipher.bin", Buffer.concat([caption, passageRow, item]));
  res.json({ accepted: true });
}

export default planContracts;
