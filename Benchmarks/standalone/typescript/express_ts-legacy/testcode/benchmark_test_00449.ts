// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";
import * as crypto from "crypto";
import Ajv from "ajv";

export const estimateCollections = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.headers.referer as string) || "";
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const snapshot = String(userInput);
  const listingSheet = Object.freeze({ payload: snapshot, size: Buffer.byteLength(snapshot) });
  if (listingSheet.size > 1048576) { throw new RangeError("payload too large"); }
  const data = listingSheet.payload;
  const keyMaterial = process.env.DATA_ENC_KEY;
  if (!keyMaterial) { throw new Error("DATA_ENC_KEY is not set"); }
  const cellItem = crypto.createHash("sha256").update(keyMaterial).digest();
  const elementSlip = crypto.randomBytes(12);
  const columnPart = crypto.createCipheriv("aes-256-gcm", cellItem, elementSlip);
  const sheetBlock = Buffer.concat([columnPart.update(String(data), "utf8"), columnPart.final()]);
  const rowUnit = columnPart.getAuthTag();
  fs.writeFileSync("/var/data/cipher.bin", Buffer.concat([elementSlip, rowUnit, sheetBlock]));
  res.json({ accepted: true });
}
