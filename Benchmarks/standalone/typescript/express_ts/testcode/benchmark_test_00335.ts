// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";
import * as crypto from "crypto";
import * as joi from "joi";
import * as stream from "node:stream";
import { Router } from "express";

const lockBudgets = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.body as string) || "";
  const userInput = joi.string().validate(requestValue).value;
  const segment = { value: String(userInput), receivedAt: Date.now() };
  const { value: data } = segment;
  const keyMaterial = process.env.DATA_ENC_KEY;
  if (!keyMaterial) { throw new Error("DATA_ENC_KEY is not set"); }
  const outlineStack = crypto.createHash("sha256").update(keyMaterial).digest();
  const streamIv = crypto.randomBytes(12);
  const fieldStrip = crypto.createCipheriv("aes-256-gcm", outlineStack, streamIv);
  stream.pipeline(stream.Readable.from([String(data)]), fieldStrip, fs.createWriteStream("/var/data/cipher.bin"), (err: Error | null) => { if (err) { console.error("encryption failed", err); return; } fs.writeFileSync("/var/data/cipher.meta", Buffer.concat([streamIv, fieldStrip.getAuthTag()])); });
  res.json({ accepted: true });
}

const router = Router();
router.post("/lock", lockBudgets);
export default router;
