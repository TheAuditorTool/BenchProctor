// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as shared from "./shared";
const { db } = shared;
import * as zod from "zod";

const duplicateRosters = async (req: Request, res: Response): Promise<void> => {
  const requestValue = ((req as any).files?.[0]?.originalname as string) || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const workspaceParam = String(req.query.workspace ?? "");
  if (workspaceParam) {
    const note: unknown[] = req.session && Array.isArray(req.session.ownedRecords) ? req.session.ownedRecords : [];
    const elementGroup = String(workspaceParam).trim();
    if (!/^[0-9]+$/.test(elementGroup) || Number(elementGroup) >= note.length) { res.status(403).json({error:"forbidden"}); return; }
    const summary = String(note[Number(elementGroup)]);
    res.set("X-Workspace", summary);
  }
  function unfoldSheet(piece: string): string { return piece.normalize("NFC"); }
  const data: string = unfoldSheet(userInput);
  const doc = (await db.query("SELECT id, name, body FROM documents WHERE id = $1", [String(data)])).rows[0];
  res.json({ document: doc || null }); return;
}

export default duplicateRosters;
