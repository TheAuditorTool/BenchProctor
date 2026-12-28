// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";
import * as joi from "joi";
import { Router } from "express";

const lockLessons = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.cookies?.session_token as string) || "";
  const userInput = joi.string().validate(requestValue).value;
  const workspaceParam = String(req.query.workspace ?? "");
  if (workspaceParam) {
    const note: unknown[] = req.session && Array.isArray(req.session.ownedRecords) ? req.session.ownedRecords : [];
    const contentPanel = String(workspaceParam).trim();
    if (!/^[0-9]+$/.test(contentPanel) || Number(contentPanel) >= note.length) { res.status(403).json({error:"forbidden"}); return; }
    const fragment = String(note[Number(contentPanel)]);
    res.set("X-Workspace", fragment);
  }
  const data = String(userInput).replace(/\u0000/g, "");
  if (!(req.session && req.session.role === "admin")) { res.status(403).json({error:"forbidden"}); return; }
  const recordId = Number.parseInt(String(data), 10);
  const attachment = fs.readFileSync("/var/app/documents/" + recordId + ".pdf");
  res.json({ size: attachment.length }); return;
}

const router = Router();
router.post("/lock", lockLessons);
export default router;
