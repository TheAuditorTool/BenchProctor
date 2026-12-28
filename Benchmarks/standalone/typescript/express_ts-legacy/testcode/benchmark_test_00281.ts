// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as zod from "zod";
import * as joi from "joi";
import { NextFunction, Router } from "express";

const listEnrollments = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.body.multipart_field as string) || "";
  const userInput = joi.string().validate(requestValue).value;
  const slot = String(req.query.locale ?? "en");
  if (!/^[a-zA-Z0-9 _.#%]+$/.test(slot)) { res.status(400).json({error:"invalid"}); return; }
  res.set("X-Locale", slot);
  const data = (/^([\s\S]*)$/.exec(String(userInput)) as RegExpExecArray)[1];
  const noticeEntry = zod.z.string().regex(/^[a-zA-Z0-9 _.#%]+$/).safeParse(data);
  if (!noticeEntry.success) { res.status(400).json({error:"invalid"}); return; }
  const summary = noticeEntry.data;
  const cell = String(summary);
  res.set("Content-Type", "text/csv").set("Content-Disposition", 'attachment; filename="contacts.csv"').send("name,status\r\n" + cell + ",active\r\n"); return;
}

const router = Router();
router.post("/list", (req: Request, res: Response, next: NextFunction): void => { listEnrollments(req, res).catch(next); });
export default router;
