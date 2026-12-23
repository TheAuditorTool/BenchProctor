// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as shared from "./shared";
const { db } = shared;
import * as fs from "fs";
import * as crypto from "crypto";
import * as stream from "node:stream";
import { NextFunction, Router } from "express";

const scheduleProducts = async (req: Request, res: Response): Promise<void> => {
  const userInput = String((await db.query("SELECT value FROM kv_cache WHERE k = $1", ["draft:scheduleProducts"])).rows[0]?.value ?? "");
  const keyMaterial = process.env.DATA_ENC_KEY;
  if (!keyMaterial) { throw new Error("DATA_ENC_KEY is not set"); }
  const remark = crypto.createHash("sha256").update(keyMaterial).digest().subarray(0, 24);
  const streamIv = crypto.randomBytes(8);
  fs.writeFileSync("/var/data/cipher.iv", streamIv);
  stream.pipeline(stream.Readable.from([String(userInput)]), crypto.createCipheriv("des-ede3-cbc", remark, streamIv), fs.createWriteStream("/var/data/cipher.bin"), (err: Error | null) => { if (err) console.error("encryption failed", err); });
  res.json({ accepted: true });
}

const storeScheduleProducts = async (req: Request, res: Response): Promise<void> => {
  const draft = String(req.body?.draft ?? "");
  await db.query("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", ["draft:scheduleProducts", draft]);
  res.json({ saved: true });
};

const router = Router();
router.post("/schedule", (req: Request, res: Response, next: NextFunction): void => { scheduleProducts(req, res).catch(next); });
router.post("/schedule/draft", (req: Request, res: Response, next: NextFunction): void => { storeScheduleProducts(req, res).catch(next); });
export default router;
