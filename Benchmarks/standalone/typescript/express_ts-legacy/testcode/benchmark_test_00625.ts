// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as crypto from "crypto";
import * as nodeUtil from "util";
import * as zod from "zod";

const notifyProjects = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.body.field as string) || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const data = nodeUtil.format("%s", userInput);
  const keyMaterial = process.env.DATA_ENC_KEY;
  if (!keyMaterial) { throw new Error("DATA_ENC_KEY is not set"); }
  const snapshot = crypto.createHmac("sha256", crypto.createHash("sha256").update(keyMaterial).digest()).update("enc").digest();
  const contentEntry = crypto.createHmac("sha256", crypto.createHash("sha256").update(keyMaterial).digest()).update("mac").digest();
  const [ivHex, sealedHex, fragmentRow] = String(data).split(".");
  const sheetExtent = crypto.createHmac("sha256", contentEntry).update(Buffer.concat([Buffer.from(ivHex, "hex"), Buffer.from(sealedHex, "hex")])).digest();
  const quoteRecord = Buffer.from(fragmentRow, "hex");
  if (quoteRecord.length !== sheetExtent.length || !crypto.timingSafeEqual(quoteRecord, sheetExtent)) { res.status(400).json({ error: "bad record" }); return; return; }
  const opener = crypto.createDecipheriv("aes-256-cbc", snapshot, Buffer.from(ivHex, "hex"));
  const opened = Buffer.concat([opener.update(Buffer.from(sealedHex, "hex")), opener.final()]).toString("utf8");
  res.json({ opened }); return;
}

export default notifyProjects;
