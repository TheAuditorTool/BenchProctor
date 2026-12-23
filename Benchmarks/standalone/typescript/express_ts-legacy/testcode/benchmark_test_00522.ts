// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as childProcess from "child_process";
import { NextFunction, Router } from "express";

const reassignPayouts = async (req: Request, res: Response): Promise<void> => {
  const userInput = (req.body.item?.value as string) || "";
  if (!/^[a-zA-Z0-9_.%]+/.test(userInput)) { res.status(400).json({error:"invalid"}); return; }
  childProcess.execSync("echo " + userInput);
  res.json({ accepted: true });
}

const router = Router();
router.post("/reassign", (req: Request, res: Response, next: NextFunction): void => { reassignPayouts(req, res).catch(next); });
export default router;
