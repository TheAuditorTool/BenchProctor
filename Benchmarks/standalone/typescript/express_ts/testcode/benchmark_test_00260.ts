// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";
import * as zod from "zod";
import { Router } from "express";

const resumePrescriptions = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.headers.host as string) || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const fields = new Map([["value", String(userInput)]]);
  const data = fields.get("value") ?? "";
  const ownedRecords: unknown[] = req.session && Array.isArray(req.session.ownedRecords) ? req.session.ownedRecords : [];
  const position = String(data).trim();
  if (!/^[0-9]+$/.test(position) || Number(position) >= ownedRecords.length) { res.status(403).json({error:"forbidden"}); return; }
  const processed = String(ownedRecords[Number(position)]);
  const recordId = Number.parseInt(String(processed), 10);
  const attachment = fs.readFileSync("/var/app/documents/" + recordId + ".pdf");
  res.json({ size: attachment.length }); return;
}

const router = Router();
router.post("/resume", resumePrescriptions);
export default router;
