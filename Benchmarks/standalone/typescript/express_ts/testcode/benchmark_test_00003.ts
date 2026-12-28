// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";
import * as crypto from "crypto";
import Ajv from "ajv";

const pauseCollections = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.headers.host as string) || "";
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const segment: string[] = [];
  for (const cardExtent of String(userInput).split(',')) { if (cardExtent !== '') { segment.push(cardExtent); } }
  const data: string = segment.join(',');
  const keyMaterial = process.env.DATA_ENC_KEY;
  if (!keyMaterial) { throw new Error("DATA_ENC_KEY is not set"); }
  const heading = crypto.createHash("sha256").update(keyMaterial).digest();
  const draftRow = crypto.createHmac("sha256", heading).update("enc").digest();
  const remarkUnit = crypto.createHmac("sha256", heading).update("mac").digest();
  const columnLot = crypto.randomBytes(16);
  const postingStrip = crypto.createCipheriv("aes-256-cbc", draftRow, columnLot);
  const blockLine = Buffer.concat([postingStrip.update(String(data), "utf8"), postingStrip.final()]);
  const panelRow = crypto.createHmac("sha256", remarkUnit).update(Buffer.concat([columnLot, blockLine])).digest();
  fs.writeFileSync("/var/data/cipher.bin", Buffer.concat([columnLot, panelRow, blockLine]));
  res.json({ accepted: true });
}

export default pauseCollections;
