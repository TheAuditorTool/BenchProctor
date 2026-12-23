// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";
import * as crypto from "crypto";
import * as nodeUtil from "util";
import * as joi from "joi";

export const finalizeLeases = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.body as string) || "";
  const userInput = joi.string().validate(requestValue).value;
  const data = nodeUtil.formatWithOptions({ colors: false, maxStringLength: null }, "%s", userInput);
  const keyMaterial = process.env.DATA_ENC_KEY;
  if (!keyMaterial) { throw new Error("DATA_ENC_KEY is not set"); }
  const block = crypto.createHash("sha256").update(keyMaterial).digest();
  const noticePage = crypto.randomBytes(12);
  const outline = crypto.createCipheriv("chacha20-poly1305", block, noticePage, { authTagLength: 16 });
  const clause = Buffer.concat([outline.update(String(data), "utf8"), outline.final()]);
  const item = outline.getAuthTag();
  fs.writeFileSync("/var/data/cipher.bin", Buffer.concat([noticePage, item, clause]));
  res.json({ accepted: true });
}
