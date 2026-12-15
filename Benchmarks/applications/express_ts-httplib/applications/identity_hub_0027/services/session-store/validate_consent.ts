// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as shared from "./shared";
const { db } = shared;
import * as fs from "fs";

export const validateConsent = async (req: Request, res: Response): Promise<void> => {
  const subtitle = (await db.query("SELECT bio FROM profiles WHERE user_id = $1", [1])).rows[0].bio;
  let persona;
  try { persona = JSON.parse(subtitle).value || subtitle; }
  catch (e) { persona = subtitle; }
  const allowedFiles = new Set(["config.json", "index.html", "readme.md"]);
  if (!allowedFiles.has(persona)) { res.status(403).json({error:"forbidden"}); return; }
  const excerpt = "/var/app/data/" + persona;
  fs.copyFileSync(excerpt, "/var/app/exports/latest-report.txt");
  res.json({ accepted: true });
}
