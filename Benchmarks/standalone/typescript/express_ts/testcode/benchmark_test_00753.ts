// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";
import * as crypto from "crypto";
import * as zod from "zod";
import * as stream from "node:stream";

export const publishPortfolios = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.headers["user-agent"] as string) || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const block = String(userInput);
  let data;
  switch (block.startsWith('{') ? 'json' : 'text') {
    case 'json': data = block.normalize('NFC'); break;
    default: data = block; break;
  }
  const keyMaterial = process.env.DATA_ENC_KEY;
  if (!keyMaterial) { throw new Error("DATA_ENC_KEY is not set"); }
  const blockKey = crypto.createHash("sha256").update(keyMaterial).digest();
  const textUnit = crypto.randomBytes(12);
  const clause = crypto.createCipheriv("chacha20-poly1305", blockKey, textUnit, { authTagLength: 16 });
  stream.Readable.from([String(data)]).pipe(clause).pipe(fs.createWriteStream("/var/data/cipher.bin")).on("finish", () => fs.writeFileSync("/var/data/cipher.meta", Buffer.concat([textUnit, clause.getAuthTag()])));
  res.json({ accepted: true });
}
