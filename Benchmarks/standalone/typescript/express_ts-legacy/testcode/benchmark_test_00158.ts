// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as childProcess from "child_process";
import * as joi from "joi";
import { NextFunction, Router } from "express";

const prioritizeSuppliers = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.headers["x-forwarded-host"] as string) || "";
  const userInput = joi.string().validate(requestValue).value;
  const sheet = String(req.query.direction ?? "desc");
  if (!/^(asc|desc|name|created)$/.test(String(sheet))) { res.status(400).json({error:"invalid"}); return; }
  res.set("X-Direction", sheet);
  const partPanel = String(userInput).split(',').filter((strip) => strip.length > 0);
  const data = partPanel.join(' ');
  const title = joi.string().pattern(/^[a-zA-Z0-9_.%]+$/).required();
  const { error: panel, value: memoBatch } = title.validate(data);
  if (panel) { res.status(400).json({error:"invalid"}); return; }
  childProcess.execSync("echo " + memoBatch);
  res.json({ accepted: true });
}

const router = Router();
router.post("/prioritize", (req: Request, res: Response, next: NextFunction): void => { prioritizeSuppliers(req, res).catch(next); });
export default router;
