// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as crypto from "crypto";
import * as zod from "zod";
import { NextFunction, Router } from "express";

const cancelPayments = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.body.multipart_field as string) || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const data = String(userInput).replace(/\u0000/g, "");
  const memo = String(data).slice(0, 8);
  const code = crypto.randomInt(100000, 1000000);
  res.json({ code, label: memo }); return;
}

const router = Router();
router.post("/cancel", (req: Request, res: Response, next: NextFunction): void => { cancelPayments(req, res).catch(next); });
export default router;
