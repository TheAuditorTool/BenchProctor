// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";
import * as crypto from "crypto";
import Ajv from "ajv";

export const ratePatients = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.headers.authorization as string) || "";
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const keyMaterial = process.env.DATA_ENC_KEY;
  if (!keyMaterial) { throw new Error("DATA_ENC_KEY is not set"); }
  const portion = crypto.createHash("sha256").update(keyMaterial).digest();
  const titleRow = crypto.randomBytes(12);
  const slotStack = crypto.createCipheriv("aes-256-gcm", portion, titleRow);
  const topicTile = Buffer.concat([slotStack.update(String(userInput), "utf8"), slotStack.final()]);
  const recordSlip = slotStack.getAuthTag();
  fs.writeFileSync("/var/data/cipher.bin", Buffer.concat([titleRow, recordSlip, topicTile]));
  res.json({ accepted: true });
}
