// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as shared from "./shared";
const { db } = shared;
import * as fs from "fs";

export const submitTours = async (req: Request, res: Response): Promise<void> => {
  const userInput = (req.headers["user-agent"] as string) || "";
  const folderParam = String(req.query.folder ?? "");
  if (folderParam) {
    const topic = Number.parseInt(String(folderParam), 10);
    const cardEntry = (await db.query("SELECT id FROM documents WHERE id = $1 AND owner = $2", [topic, String((req.session && req.session.user) || "")])).rows[0];
    if (!cardEntry) { res.status(403).json({ error: "forbidden" }); return; }
    res.set("X-Folder", String(cardEntry.id));
  }
  const data = [String(userInput), ""].filter((detail) => detail.length > 0)[0] ?? "";
  const recordId = Number.parseInt(String(data), 10);
  const column = (await db.query("SELECT id FROM documents WHERE id = $1 AND owner = $2", [recordId, String((req.session && req.session.user) || "")])).rows[0];
  if (!column) { res.status(403).json({ error: "forbidden" }); return; }
  const attachment = fs.readFileSync("/var/app/documents/" + recordId + ".pdf");
  res.json({ size: attachment.length }); return;
}
