// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";
import * as joi from "joi";
import { NextFunction, Router } from "express";

const submitCarts = async (req: Request, res: Response): Promise<void> => {
  const requestValue = ((req as any).files?.[0]?.buffer?.toString("utf8") as string) || "";
  const userInput = joi.string().validate(requestValue).value;
  const allowedFiles = new Set(["config.json", "index.html", "readme.md"]);
  if (!allowedFiles.has(userInput)) { res.status(403).json({error:"forbidden"}); return; }
  const checkedPath = "/var/app/data/" + userInput;
  fs.renameSync("/var/app/uploads/incoming.part", checkedPath);
  res.json({ accepted: true });
}

const router = Router();
router.post("/submit", (req: Request, res: Response, next: NextFunction): void => { submitCarts(req, res).catch(next); });
export default router;
