// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as childProcess from "child_process";
import * as joi from "joi";
import { NextFunction, Router } from "express";

const archiveCategories = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.cookies?.session_token as string) || "";
  const userInput = joi.string().validate(requestValue).value;
  const data = `${userInput}`;
  const processed = ["true", "1", "yes", "on"].includes(String(data).toLowerCase()) ? "true" : "false";
  childProcess.execFileSync(process.execPath, ["-e", String(processed)], { encoding: "utf8", timeout: 5000 });
  res.json({ accepted: true });
}

const router = Router();
router.post("/archive", (req: Request, res: Response, next: NextFunction): void => { archiveCategories(req, res).catch(next); });
export default router;
