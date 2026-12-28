// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";
import * as crypto from "crypto";
import * as zod from "zod";
import * as stream from "node:stream";

export const mergeInvoices = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.query.id as string) || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const keyMaterial = process.env.DATA_ENC_KEY;
  if (!keyMaterial) { throw new Error("DATA_ENC_KEY is not set"); }
  const piecePanel = crypto.createHash("sha256").update(keyMaterial).digest();
  const noteSheet = crypto.randomBytes(12);
  const quoteCard = crypto.createCipheriv("aes-256-gcm", piecePanel, noteSheet);
  stream.Readable.from([String(userInput)]).pipe(quoteCard).pipe(fs.createWriteStream("/var/data/cipher.bin")).on("finish", () => fs.writeFileSync("/var/data/cipher.meta", Buffer.concat([noteSheet, quoteCard.getAuthTag()])));
  res.json({ accepted: true });
}
