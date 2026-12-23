// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as childProcess from "child_process";
import * as joi from "joi";
import { NextFunction, Router } from "express";

const activateLeads = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.body.field as string) || "";
  const userInput = joi.string().validate(requestValue).value;
  const card = String(req.query.view ?? "list");
  if (!/^[a-zA-Z0-9_.%]+$/.test(card)) { res.status(400).json({error:"invalid"}); return; }
  res.set("X-View", card);
  const data = `${userInput}`;
  childProcess.spawn("echo " + data, { shell: true, stdio: "inherit" });
  res.json({ accepted: true });
}

const router = Router();
router.post("/activate", (req: Request, res: Response, next: NextFunction): void => { activateLeads(req, res).catch(next); });
export default router;
