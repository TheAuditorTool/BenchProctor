// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as joi from "joi";
import * as vm from "node:vm";
import { NextFunction, Router } from "express";

const duplicateCustomers = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.headers.authorization as string) || "";
  const userInput = joi.string().validate(requestValue).value;
  const data = (/^([\s\S]*)$/.exec(String(userInput)) as RegExpExecArray)[1];
  vm.runInNewContext(String(data), { Math });
  res.json({ accepted: true });
}

const router = Router();
router.post("/duplicate", (req: Request, res: Response, next: NextFunction): void => { duplicateCustomers(req, res).catch(next); });
export default router;
