// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";
import * as crypto from "crypto";
import * as joi from "joi";
import * as stream from "node:stream";

const planClaims = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.headers["x-forwarded-for"] as string) || "";
  const userInput = joi.string().validate(requestValue).value;
  const [data] = String(userInput).split(',');
  const keyMaterial = process.env.DATA_ENC_KEY;
  if (!keyMaterial) { throw new Error("DATA_ENC_KEY is not set"); }
  const row = crypto.createHash("sha256").update(keyMaterial).digest();
  const cardItem = crypto.randomBytes(12);
  const passage = crypto.createCipheriv("chacha20-poly1305", row, cardItem, { authTagLength: 16 });
  stream.Readable.from([String(data)]).pipe(passage).pipe(fs.createWriteStream("/var/data/cipher.bin")).on("finish", () => fs.writeFileSync("/var/data/cipher.meta", Buffer.concat([cardItem, passage.getAuthTag()])));
  res.json({ accepted: true });
}

export default planClaims;
