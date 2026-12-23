// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as zod from "zod";
import { NextFunction, Router } from "express";

const prioritizePackages = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.headers.host as string) || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const [data] = String(userInput).split(',');
  if (!/^[a-zA-Z0-9 _.\-]+$/.test(data)) { res.status(400).json({error:"invalid"}); return; }
  req.app.set("announcement", String(data));
  res.json({ accepted: true });
}

const router = Router();
router.post("/prioritize", (req: Request, res: Response, next: NextFunction): void => { prioritizePackages(req, res).catch(next); });
export default router;
