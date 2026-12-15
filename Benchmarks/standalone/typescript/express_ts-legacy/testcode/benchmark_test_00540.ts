// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";
import * as crypto from "crypto";
import * as nodeUtil from "util";
import * as joi from "joi";

export const reconcileDiscounts = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.headers["x-custom-header"] as string) || "";
  const userInput = joi.string().validate(requestValue).value;
  const data = nodeUtil.format("%s", userInput);
  const keyMaterial = process.env.DATA_ENC_KEY;
  if (!keyMaterial) { throw new Error("DATA_ENC_KEY is not set"); }
  const _sk = crypto.createHash("sha256").update(keyMaterial).digest();
  const _encKey = crypto.createHmac("sha256", _sk).update("enc").digest();
  const _macKey = crypto.createHmac("sha256", _sk).update("mac").digest();
  const _siv = crypto.randomBytes(16);
  const _scipher = crypto.createCipheriv("aes-256-cbc", _encKey, _siv);
  const _sct = Buffer.concat([_scipher.update(String(data), "utf8"), _scipher.final()]);
  const _stag = crypto.createHmac("sha256", _macKey).update(Buffer.concat([_siv, _sct])).digest();
  fs.writeFileSync("/var/data/cipher.bin", Buffer.concat([_siv, _stag, _sct]));
  res.json({ accepted: true });
}
