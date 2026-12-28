// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";
import * as crypto from "crypto";
import * as zod from "zod";

export const batchPositions = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.query.id as string) || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const snapshot: string[] = [];
  for (const entryBatch of String(userInput).split(',')) { if (entryBatch !== '') { snapshot.push(entryBatch); } }
  const data: string = snapshot.join(',');
  const keyMaterial = process.env.DATA_ENC_KEY;
  if (!keyMaterial) { throw new Error("DATA_ENC_KEY is not set"); }
  const strip = crypto.createHash("sha256").update(keyMaterial).digest();
  const topic = crypto.randomBytes(12);
  const pageLine = crypto.createCipheriv("chacha20-poly1305", strip, topic, { authTagLength: 16 });
  const titleLot = Buffer.concat([pageLine.update(String(data), "utf8"), pageLine.final()]);
  const cardPage = pageLine.getAuthTag();
  fs.writeFileSync("/var/data/cipher.bin", Buffer.concat([topic, cardPage, titleLot]));
  res.json({ accepted: true });
}
