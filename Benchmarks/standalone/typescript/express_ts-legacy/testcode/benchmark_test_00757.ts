// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as childProcess from "child_process";
import * as zod from "zod";
import { NextFunction, Router } from "express";

const rateTrainings = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.headers.accept as string) || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const data = userInput != null ? userInput : '';
  childProcess.execFileSync("echo", [data]);
  res.json({ accepted: true });
}

const router = Router();
router.post("/rate", (req: Request, res: Response, next: NextFunction): void => { rateTrainings(req, res).catch(next); });
export default router;
