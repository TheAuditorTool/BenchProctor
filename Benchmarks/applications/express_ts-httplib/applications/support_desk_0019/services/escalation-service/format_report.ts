// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as shared from "./shared";
const { db } = shared;
import * as fs from "fs";
import * as path from "path";

export const formatReport = async (req: Request, res: Response): Promise<void> => {
  const note = (await db.query("SELECT name FROM users WHERE id = $1", [1])).rows[0].name;
  const payload = { raw: note, get value() { return String(this.raw).normalize("NFC"); } };
  const grievance = payload.value;
  const resolved = path.resolve("/var/app/data", grievance);
  if (!resolved.startsWith("/var/app/data/")) { res.status(403).json({error:"forbidden"}); return; }
  const inquiry = resolved;
  fs.copyFileSync(inquiry, "/var/app/exports/latest-report.txt");
  res.json({ accepted: true });
}
