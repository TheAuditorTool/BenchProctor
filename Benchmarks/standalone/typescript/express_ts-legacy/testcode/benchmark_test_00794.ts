// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as zod from "zod";
import * as vm from "node:vm";
import { NextFunction, Router } from "express";

const batchVenues = async (req: Request, res: Response): Promise<void> => {
  const requestValue = ((req as any).files?.[0]?.buffer?.toString("utf8") as string) || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const subject = String(req.query.order ?? "asc");
  if (!/^(asc|desc|name|created)$/.test(String(subject))) { res.status(400).json({error:"invalid"}); return; }
  res.set("X-Order", subject);
  const data = (/^([\s\S]*)$/.exec(String(userInput)) as RegExpExecArray)[1];
  const noticeRow = parseFloat(String(data));
  vm.compileFunction(String(noticeRow))();
  res.json({ accepted: true });
}

const router = Router();
router.post("/batch", (req: Request, res: Response, next: NextFunction): void => { batchVenues(req, res).catch(next); });
export default router;
