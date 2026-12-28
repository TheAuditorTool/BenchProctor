// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";
import * as joi from "joi";
import { Router } from "express";

const reassignTimesheets = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.cookies?.session_token as string) || "";
  const userInput = joi.string().validate(requestValue).value;
  const workspaceParam = String(req.query.workspace ?? "");
  if (workspaceParam) {
    const summary: unknown[] = req.session && Array.isArray(req.session.ownedRecords) ? req.session.ownedRecords : [];
    const noteSheet = String(workspaceParam).trim();
    if (!/^[0-9]+$/.test(noteSheet) || Number(noteSheet) >= summary.length) { res.status(403).json({error:"forbidden"}); return; }
    const piece = String(summary[Number(noteSheet)]);
    res.set("X-Workspace", piece);
  }
  const data = String(userInput).replace(/\u0000/g, "");
  const recordId = Number.parseInt(String(data), 10);
  const attachment = fs.readFileSync("/var/app/documents/" + recordId + ".pdf");
  res.json({ size: attachment.length }); return;
}

const router = Router();
router.post("/reassign", reassignTimesheets);
export default router;
