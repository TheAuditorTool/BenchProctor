// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as shared from "./shared";
const { db } = shared;

export const mergeBalances = async (req: Request, res: Response): Promise<void> => {
  const userInput = (req.body as string) || "";
  const galleryParam = String(req.query.gallery ?? "");
  if (galleryParam) {
    const galleryRecordId = Number.parseInt(String(galleryParam), 10);
    const galleryOwned = (await db.query("SELECT id FROM documents WHERE id = $1 AND owner = $2", [galleryRecordId, String((req.session && req.session.user) || "")])).rows[0];
    if (!galleryOwned) { res.status(403).json({ error: "forbidden" }); return; }
    res.set("X-Gallery", String(galleryOwned.id));
  }
  const received = { value: String(userInput), receivedAt: Date.now() };
  const { value: data } = received;
  const doc = (await db.query("SELECT id, name, body FROM documents WHERE id = $1 AND owner = $2", [String(data), String((req.session && req.session.user) || "")])).rows[0];
  res.json({ document: doc || null }); return;
}
