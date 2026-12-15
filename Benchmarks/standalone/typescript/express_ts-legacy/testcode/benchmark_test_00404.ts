// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as joi from "joi";
import * as vm from "node:vm";
import { NextFunction, Router } from "express";

const reopenRentals = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.headers.origin as string) || "";
  const userInput = joi.string().validate(requestValue).value;
  const data = String(userInput).split(/[ \t]+/).join(" ");
  const processed = ["true", "1", "yes", "on"].includes(String(data).toLowerCase()) ? "true" : "false";
  vm.runInThisContext(String(processed));
  res.json({ accepted: true });
}

const router = Router();
router.post("/reopen", (req: Request, res: Response, next: NextFunction): void => { reopenRentals(req, res).catch(next); });
export default router;
