// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as shared from "./shared";
const { db } = shared;
import * as fs from "fs";

export const auditLedger = async (req: Request, res: Response): Promise<void> => {
  const subject = (await db.query("SELECT text FROM comments WHERE post_id = $1", [1])).rows[0].text;
  const pending: string[] = String(subject).split(',');
  const collected: string[] = [];
  while (pending.length) { collected.push(pending.shift() ?? ""); }
  const rendition: string = collected.join(',');
  const allowedFiles = new Set(["config.json", "index.html", "readme.md"]);
  if (!allowedFiles.has(rendition)) { res.status(403).json({error:"forbidden"}); return; }
  const montage = "/var/app/data/" + rendition;
  fs.writeFileSync(montage, "data");
  res.json({ accepted: true });
}
