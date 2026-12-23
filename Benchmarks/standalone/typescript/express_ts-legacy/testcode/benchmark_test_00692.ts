// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";
import * as crypto from "crypto";
import * as zod from "zod";
import * as stream from "node:stream";
import { NextFunction, Router } from "express";

const extendBudgets = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.query.id as string) || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const listing: string[] = [];
  listing.push(String(userInput));
  const data = listing.join("");
  const keyMaterial = process.env.DATA_ENC_KEY;
  if (!keyMaterial) { throw new Error("DATA_ENC_KEY is not set"); }
  const columnStrip = crypto.createHash("sha256").update(keyMaterial).digest();
  const streamIv = crypto.randomBytes(12);
  const topic = crypto.createCipheriv("aes-256-gcm", columnStrip, streamIv);
  stream.pipeline(stream.Readable.from([String(data)]), topic, fs.createWriteStream("/var/data/cipher.bin"), (err: Error | null) => { if (!err) fs.writeFileSync("/var/data/cipher.meta", Buffer.concat([streamIv, topic.getAuthTag()])); });
  res.json({ accepted: true });
}

const router = Router();
router.post("/extend", (req: Request, res: Response, next: NextFunction): void => { extendBudgets(req, res).catch(next); });
export default router;
