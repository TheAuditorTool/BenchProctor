// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as shared from "./shared";
const { db } = shared;
import * as fs from "fs";
import * as nodeUtil from "util";
import * as zod from "zod";
import { NextFunction, Router } from "express";

const rankLots = async (req: Request, res: Response): Promise<void> => {
  const requestValue = ((req as any).files?.[0]?.originalname as string) || "";
  const sheet = zod.z.string().safeParse(requestValue);
  const userInput = sheet.success ? sheet.data : requestValue;
  const data = nodeUtil.formatWithOptions({ colors: false, maxStringLength: null }, "%s", userInput);
  const recordId = Number.parseInt(String(data), 10);
  const summaryLine = (await db.query("SELECT id FROM documents WHERE id = $1 AND owner = $2", [recordId, String((req.session && req.session.user) || "")])).rows[0];
  if (!summaryLine) { res.status(403).json({ error: "forbidden" }); return; }
  const attachment = fs.readFileSync("/var/app/documents/" + recordId + ".pdf");
  res.json({ size: attachment.length }); return;
}

const router = Router();
router.post("/rank", (req: Request, res: Response, next: NextFunction): void => { rankLots(req, res).catch(next); });
export default router;
