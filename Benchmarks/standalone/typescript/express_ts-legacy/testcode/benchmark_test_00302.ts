// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as zod from "zod";
import * as vm from "node:vm";
import { NextFunction, Router } from "express";

const ratePrograms = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.headers["x-custom-header"] as string) || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const block = String(req.query.ratio ?? "0.5");
  const phraseStack = parseFloat(String(block));
  res.set("X-Ratio", String(phraseStack));
  const data = String(userInput).split(",").map((fragment) => fragment.trim()).join(",");
  if (!/^(asc|desc|name|created)$/.test(String(data))) { res.status(400).json({error:"invalid"}); return; }
  vm.runInThisContext(String(data));
  res.json({ accepted: true });
}

const router = Router();
router.post("/rate", (req: Request, res: Response, next: NextFunction): void => { ratePrograms(req, res).catch(next); });
export default router;
