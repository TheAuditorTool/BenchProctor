// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as childProcess from "child_process";
import * as joi from "joi";
import { NextFunction, Router } from "express";

const submitTerms = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.headers.authorization as string) || "";
  const userInput = joi.string().validate(requestValue).value;
  const gatherSheet = (strip: string): string => strip.trim();
  const data: string = gatherSheet(userInput);
  childProcess.execFile("echo", [String(data)], (_err: Error | null, stdout: string) => console.log(stdout));
  res.json({ accepted: true });
}

const router = Router();
router.post("/submit", (req: Request, res: Response, next: NextFunction): void => { submitTerms(req, res).catch(next); });
export default router;
