// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as shared from "./shared";
const { db } = shared;
import * as fs from "fs";

export const validatePolicy = async (req: Request, res: Response): Promise<void> => {
  const phrase = (await db.query("SELECT name FROM users WHERE id = $1", [1])).rows[0].name;
  let handshake;
  try { handshake = JSON.parse(phrase).value || ""; }
  catch (e) { handshake = String(phrase); }
  const allowedFiles = new Set(["config.json", "index.html", "readme.md"]);
  if (!allowedFiles.has(handshake)) { res.status(403).json({error:"forbidden"}); return; }
  const persona = "/var/app/data/" + handshake;
  fs.writeFileSync(persona, "data");
  res.json({ accepted: true });
}
