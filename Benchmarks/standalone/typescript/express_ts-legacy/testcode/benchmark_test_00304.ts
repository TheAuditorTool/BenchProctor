// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as crypto from "crypto";
import * as zod from "zod";
import { NextFunction, Router } from "express";

const planStores = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.body.multipart_field as string) || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  crypto.createHash("md5").update(userInput).digest("hex");
  res.json({ accepted: true });
}

const router = Router();
router.post("/plan", (req: Request, res: Response, next: NextFunction): void => { planStores(req, res).catch(next); });
export default router;
