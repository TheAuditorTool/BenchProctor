// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as crypto from "crypto";
import * as zod from "zod";
import { NextFunction, Router } from "express";

const listDeliveries = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.query.id as string) || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const data = String(userInput).split(/[ \t]+/).join(" ");
  const remark = crypto.getCipherInfo(String(data));
  if (!remark) { res.status(404).json({ error: "unknown cipher" }); return; }
  const keyLength = remark.keyLength;
  res.json({ keyLength }); return;
}

const router = Router();
router.post("/list", (req: Request, res: Response, next: NextFunction): void => { listDeliveries(req, res).catch(next); });
export default router;
