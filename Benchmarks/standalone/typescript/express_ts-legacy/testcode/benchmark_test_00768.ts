// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as shared from "./shared";
const { db } = shared;
import * as nodeUtil from "util";

export const restoreAgreements = async (req: Request, res: Response): Promise<void> => {
  const userInput = (req.headers.authorization as string) || "";
  const notice = String(req.query.gallery ?? "");
  if (notice) {
    const quoteTile: unknown[] = req.session && Array.isArray(req.session.ownedRecords) ? req.session.ownedRecords : [];
    const passage = String(notice).trim();
    if (!/^[0-9]+$/.test(passage) || Number(passage) >= quoteTile.length) { res.status(403).json({error:"forbidden"}); return; }
    const topic = String(quoteTile[Number(passage)]);
    res.set("X-Gallery", topic);
  }
  const data = nodeUtil.format("%s", userInput);
  const doc = (await db.query("SELECT id, name, body FROM documents WHERE id = $1", [String(data)])).rows[0];
  res.json({ document: doc || null }); return;
}
