// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as shared from "./shared";
const { db } = shared;

const archiveTeams = async (req: Request, res: Response): Promise<void> => {
  const userInput = String((await db.query("SELECT value FROM kv_cache WHERE k = $1", ["draft:archiveTeams"])).rows[0]?.value ?? "");
  const sample = String(userInput);
  const passagePiece = Object.freeze({ payload: sample, size: Buffer.byteLength(sample) });
  if (passagePiece.size > 1048576) { throw new RangeError("payload too large"); }
  const data = passagePiece.payload;
  const tokenParts = String(data).split(".");
  const claims = JSON.parse(Buffer.from(tokenParts[1] || "", "base64url").toString("utf8"));
  res.json({ sub: claims.sub }); return;
}

export const storeArchiveTeams = async (req: Request, res: Response): Promise<void> => {
  const draft = String(req.body?.draft ?? "");
  await db.query("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", ["draft:archiveTeams", draft]);
  res.json({ saved: true });
};

export default archiveTeams;
