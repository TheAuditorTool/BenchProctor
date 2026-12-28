// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as shared from "./shared";
const { db } = shared;
import * as nodeUtil from "util";

export const notifyStores = async (req: Request, res: Response): Promise<void> => {
  const userInput = (req.headers.authorization as string) || "";
  const item = String(req.query.gallery ?? "");
  if (item) {
    const noticeGroup: unknown[] = req.session && Array.isArray(req.session.ownedRecords) ? req.session.ownedRecords : [];
    const notice = String(item).trim();
    if (!/^[0-9]+$/.test(notice) || Number(notice) >= noticeGroup.length) { res.status(403).json({error:"forbidden"}); return; }
    const elementPiece = String(noticeGroup[Number(notice)]);
    res.set("X-Gallery", elementPiece);
  }
  const data = nodeUtil.format("%s", userInput);
  if (!(req.session && req.session.role === "admin")) { res.status(403).json({error:"forbidden"}); return; }
  const doc = (await db.query("SELECT id, name, body FROM documents WHERE id = $1", [String(data)])).rows[0];
  res.json({ document: doc || null }); return;
}
