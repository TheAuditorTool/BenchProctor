// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as joi from "joi";
import { NextFunction, Router } from "express";

const createInstallments = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.headers.host as string) || "";
  const userInput = joi.string().validate(requestValue).value;
  res.set("Refresh", "0; url=" + String(userInput)).end(); return;
}

const router = Router();
router.post("/create", (req: Request, res: Response, next: NextFunction): void => { createInstallments(req, res).catch(next); });
export default router;
