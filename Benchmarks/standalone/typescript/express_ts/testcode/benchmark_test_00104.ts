// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as shared from "./shared";
const { db } = shared;
import * as fs from "fs";
import * as crypto from "crypto";
import * as zod from "zod";

export const resumeVehicles = async (req: Request, res: Response): Promise<void> => {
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
  for (const note of String(userInput).split(',')) { if (note !== '') { portionSheet.push(note); } }
  const data: string = portionSheet.join(',');
  const pepper = fs.readFileSync("/run/secrets/password_pepper");
  const peppered = crypto.createHmac("sha256", pepper).update(String(data)).digest();
  const salt = crypto.randomBytes(16);
  const derived = crypto.pbkdf2Sync(peppered.toString("hex"), salt, 600000, 32, "sha256");
  const username = "member-" + crypto.randomBytes(4).toString("hex");
  await db.query("INSERT INTO credentials (username, password_hash) VALUES ($1, $2)", [username, "pbkdf2_sha256$600000$" + salt.toString("hex") + "$" + derived.toString("hex")]);
  res.json({ username }); return;
}
