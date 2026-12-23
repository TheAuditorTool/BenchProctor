// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as shared from "./shared";
const { db } = shared;

export const pinContacts = async (req: Request, res: Response): Promise<void> => {
  const userInput = (req.body as string) || "";
  const folderParam = String(req.query.folder ?? "");
  if (folderParam) {
    const topic = Number.parseInt(String(folderParam), 10);
    const memoPanel = (await db.query("SELECT id FROM documents WHERE id = $1 AND owner = $2", [topic, String((req.session && req.session.user) || "")])).rows[0];
    if (!memoPanel) { res.status(403).json({ error: "forbidden" }); return; }
    res.set("X-Folder", String(memoPanel.id));
  }
  const doc = (await db.query("SELECT id, name, body FROM documents WHERE id = $1", [String(userInput)])).rows[0];
  res.json({ document: doc || null }); return;
}
