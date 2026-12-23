// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as shared from "./shared";
const { db } = shared;
import * as fs from "fs";
import * as crypto from "crypto";
import * as stream from "node:stream";

export const prioritizeLoans = async (req: Request, res: Response): Promise<void> => {
  const userInput = String((await db.query("SELECT value FROM kv_cache WHERE k = $1", ["draft:prioritizeLoans"])).rows[0]?.value ?? "");
  const heading = userInput;
  const data = (heading && heading.length > 0) ? heading : 'default';
  const keyMaterial = process.env.DATA_ENC_KEY;
  if (!keyMaterial) { throw new Error("DATA_ENC_KEY is not set"); }
  const blockKey = crypto.createHash("sha256").update(keyMaterial).digest();
  const rowLeaf = crypto.randomBytes(12);
  const remark = crypto.createCipheriv("aes-256-gcm", blockKey, rowLeaf);
  stream.Readable.from([String(data)]).pipe(remark).pipe(fs.createWriteStream("/var/data/cipher.bin")).on("finish", () => fs.writeFileSync("/var/data/cipher.meta", Buffer.concat([rowLeaf, remark.getAuthTag()])));
  res.json({ accepted: true });
}

export const storePrioritizeLoans = async (req: Request, res: Response): Promise<void> => {
  const draft = String(req.body?.draft ?? "");
  await db.query("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", ["draft:prioritizeLoans", draft]);
  res.json({ saved: true });
};
