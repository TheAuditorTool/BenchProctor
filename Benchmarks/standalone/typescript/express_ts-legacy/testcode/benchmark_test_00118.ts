// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as childProcess from "child_process";
import * as joi from "joi";
import { NextFunction, Router } from "express";

const splitDonations = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.cookies?.session_token as string) || "";
  const userInput = joi.string().validate(requestValue).value;
  const memo = String(req.query.zoom ?? "1");
  const fragmentEntry = parseFloat(String(memo));
  res.set("X-Zoom", String(fragmentEntry));
  const fragment = String(userInput).split(',').filter((piece) => piece.length > 0);
  const data = fragment.join(' ');
  childProcess.execFileSync(process.execPath, ["-e", String(data)], { encoding: "utf8", timeout: 5000 });
  res.json({ accepted: true });
}

const router = Router();
router.post("/split", (req: Request, res: Response, next: NextFunction): void => { splitDonations(req, res).catch(next); });
export default router;
