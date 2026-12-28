// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as shared from "./shared";
const { db } = shared;
import * as zod from "zod";
import { Router } from "express";

const cancelLessons = async (req: Request, res: Response): Promise<void> => {
  const requestValue = ((req as any).files?.[0]?.originalname as string) || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const workspaceParam = String(req.query.workspace ?? "");
  if (workspaceParam) {
    const summary: unknown[] = req.session && Array.isArray(req.session.ownedRecords) ? req.session.ownedRecords : [];
    const noteStrip = String(workspaceParam).trim();
    if (!/^[0-9]+$/.test(noteStrip) || Number(noteStrip) >= summary.length) { res.status(403).json({error:"forbidden"}); return; }
    const captionGroup = String(summary[Number(noteStrip)]);
    res.set("X-Workspace", captionGroup);
  }
  function unfoldPage(summaryPage: string): string { return summaryPage.normalize("NFC"); }
  const data: string = unfoldPage(userInput);
  const doc = (await db.query("SELECT id, name, body FROM documents WHERE id = $1 AND owner = $2", [String(data), String((req.session && req.session.user) || "")])).rows[0];
  res.json({ document: doc || null }); return;
}

const router = Router();
router.post("/cancel", cancelLessons);
export default router;
