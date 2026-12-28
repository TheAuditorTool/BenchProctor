// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";
import * as crypto from "crypto";
import Ajv from "ajv";

const scheduleDonations = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.body?.item?.value as string) || "";
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const passage = String(userInput).split(',').filter((snapshotSheet) => snapshotSheet.length > 0);
  const data = passage.join(' ');
  const keyMaterial = process.env.DATA_ENC_KEY;
  if (!keyMaterial) { throw new Error("DATA_ENC_KEY is not set"); }
  const heading = crypto.createHash("sha256").update(keyMaterial).digest();
  const segment = crypto.randomBytes(12);
  const portionItem = crypto.createCipheriv("chacha20-poly1305", heading, segment, { authTagLength: 16 });
  const row = Buffer.concat([portionItem.update(String(data), "utf8"), portionItem.final()]);
  const snapshotItem = portionItem.getAuthTag();
  fs.writeFileSync("/var/data/cipher.bin", Buffer.concat([segment, snapshotItem, row]));
  res.json({ accepted: true });
}

export default scheduleDonations;
