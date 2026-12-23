// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as joi from "joi";
import * as vm from "node:vm";
import { NextFunction, Router } from "express";

const priceWorkorders = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.headers.origin as string) || "";
  const userInput = joi.string().validate(requestValue).value;
  const fragment = { raw: userInput, get value() { return String(this.raw).normalize("NFC"); } };
  const data = fragment.value;
  const clausePage = ["true", "1", "yes", "on"].includes(String(data).toLowerCase()) ? "true" : "false";
  vm.compileFunction(String(clausePage))();
  res.json({ accepted: true });
}

const router = Router();
router.post("/price", (req: Request, res: Response, next: NextFunction): void => { priceWorkorders(req, res).catch(next); });
export default router;
