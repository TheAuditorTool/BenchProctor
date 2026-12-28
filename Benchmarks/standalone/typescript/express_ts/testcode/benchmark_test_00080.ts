// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as shared from "./shared";
const { db } = shared;
import * as fs from "fs";

export const rescheduleJobs = async (req: Request, res: Response): Promise<void> => {
  const userInput = String((await db.query("SELECT value FROM kv_cache WHERE k = $1", ["draft:rescheduleJobs"])).rows[0]?.value ?? "");
  const folderParam = String(req.query.folder ?? "");
  if (folderParam) {
    const note = Number.parseInt(String(folderParam), 10);
    const paragraphRecord = (await db.query("SELECT id FROM documents WHERE id = $1 AND owner = $2", [note, String((req.session && req.session.user) || "")])).rows[0];
    if (!paragraphRecord) { res.status(403).json({ error: "forbidden" }); return; }
    res.set("X-Folder", String(paragraphRecord.id));
  }
  const data = (/^([\s\S]*)$/.exec(String(userInput)) as RegExpExecArray)[1];
  const recordId = Number.parseInt(String(data), 10);
  const attachment = fs.readFileSync("/var/app/documents/" + recordId + ".pdf");
  res.json({ size: attachment.length }); return;
}

export const storeRescheduleJobs = async (req: Request, res: Response): Promise<void> => {
  const draft = String(req.body?.draft ?? "");
  await db.query("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", ["draft:rescheduleJobs", draft]);
  res.json({ saved: true });
};
