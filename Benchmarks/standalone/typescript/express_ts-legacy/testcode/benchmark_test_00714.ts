// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";
import * as crypto from "crypto";
import * as zod from "zod";
import * as stream from "node:stream";

export const closeFleets = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.headers["user-agent"] as string) || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const data = [String(userInput), ""].filter((summary) => summary.length > 0)[0] ?? "";
  const keyMaterial = process.env.DATA_ENC_KEY;
  if (!keyMaterial) { throw new Error("DATA_ENC_KEY is not set"); }
  const blockKey = crypto.createHash("sha256").update(keyMaterial).digest();
  const phraseLot = crypto.randomBytes(12);
  const itemField = crypto.createCipheriv("aes-256-gcm", blockKey, phraseLot);
  stream.Readable.from([String(data)]).pipe(itemField).pipe(fs.createWriteStream("/var/data/cipher.bin")).on("finish", () => fs.writeFileSync("/var/data/cipher.meta", Buffer.concat([phraseLot, itemField.getAuthTag()])));
  res.json({ accepted: true });
}
