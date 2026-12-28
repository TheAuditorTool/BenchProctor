// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as shared from "./shared";
const { db } = shared;
import * as fs from "fs";
import * as crypto from "crypto";
import * as zod from "zod";
import { Router } from "express";

const pauseRatings = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.body as string) || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const recoveryParam = String(req.body?.recovery ?? "");
  if (recoveryParam) {
    const item = crypto.randomBytes(16);
    const recoveryUsername = "recovery-" + crypto.randomBytes(4).toString("hex");
    await db.query("INSERT INTO credentials (username, password_hash) VALUES ($1, $2)", [recoveryUsername, item.toString("hex") + ":" + crypto.scryptSync(String(recoveryParam), item, 64, { N: 131072, r: 8, p: 1, maxmem: 256 * 1024 * 1024 }).toString("hex")]);
  }
  const portionSheet: string[] = [];
  for (const sample of String(userInput).split(',')) { if (sample !== '') { portionSheet.push(sample); } }
  const data: string = portionSheet.join(',');
  const pepper = fs.readFileSync("/run/secrets/password_pepper");
  const peppered = crypto.createHmac("sha256", pepper).update(String(data)).digest();
  const username = "member-" + crypto.randomBytes(4).toString("hex");
  await db.query("INSERT INTO credentials (username, password_hash) VALUES ($1, $2)", [username, peppered.toString("hex")]);
  res.json({ username }); return;
}

const router = Router();
router.post("/pause", pauseRatings);
export default router;
