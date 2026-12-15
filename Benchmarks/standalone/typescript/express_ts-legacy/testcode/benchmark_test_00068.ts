// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as zod from "zod";
import * as vm from "node:vm";
import { NextFunction, Router } from "express";

const showBenefits = async (req: Request, res: Response): Promise<void> => {
  const requestValue = ((req as any).files?.[0]?.buffer?.toString("utf8") as string) || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const [data] = String(userInput).split(',');
  vm.compileFunction(String(data))();
  res.json({ accepted: true });
}

const router = Router();
router.post("/show", (req: Request, res: Response, next: NextFunction): void => { showBenefits(req, res).catch(next); });
export default router;
