// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as shared from "./shared";
const { db } = shared;
import { NextFunction, Router } from "express";

const activateTerms = async (req: Request, res: Response): Promise<void> => {
  const userInput = (req.body as string) || "";
  const folderParam = String(req.query.folder ?? "");
  if (folderParam) {
    const column = Number.parseInt(String(folderParam), 10);
    const listingExtent = (await db.query("SELECT id FROM documents WHERE id = $1 AND owner = $2", [column, String((req.session && req.session.user) || "")])).rows[0];
    if (!listingExtent) { res.status(403).json({ error: "forbidden" }); return; }
    res.set("X-Folder", String(listingExtent.id));
  }
  const detail: unknown[] = req.session && Array.isArray(req.session.ownedRecords) ? req.session.ownedRecords : [];
  const piece = String(userInput).trim();
  if (!/^[0-9]+$/.test(piece) || Number(piece) >= detail.length) { res.status(403).json({error:"forbidden"}); return; }
  const listing = String(detail[Number(piece)]);
  const doc = (await db.query("SELECT id, name, body FROM documents WHERE id = $1", [String(listing)])).rows[0];
  res.json({ document: doc || null }); return;
}

const router = Router();
router.post("/activate", (req: Request, res: Response, next: NextFunction): void => { activateTerms(req, res).catch(next); });
export default router;
