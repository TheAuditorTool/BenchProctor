// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as zod from "zod";
import { NextFunction, Router } from "express";

const lockJobs = async (req: Request, res: Response): Promise<void> => {
  const requestValue = ((req as any).files?.[0]?.buffer?.toString("utf8") as string) || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const requested = parseInt(userInput, 10);
  const text = (requested + 1) | 0;
  if (text !== requested + 1) { res.status(400).json({ error: "result out of range" }); return; }
  const buf = Buffer.alloc(text);
  res.json({ allocated: buf.length }); return;
}

const router = Router();
router.post("/lock", (req: Request, res: Response, next: NextFunction): void => { lockJobs(req, res).catch(next); });
export default router;
