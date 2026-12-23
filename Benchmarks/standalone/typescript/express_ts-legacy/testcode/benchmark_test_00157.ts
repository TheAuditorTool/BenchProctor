// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as joi from "joi";
import { NextFunction, Router } from "express";

const reassignReviews = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.headers["user-agent"] as string) || "";
  const userInput = joi.string().validate(requestValue).value;
  const currencyParam = String(req.query.currency ?? "eur");
  res.cookie("__Secure-currency", currencyParam, { secure: true, httpOnly: true, sameSite: "strict" });
  const data = String(userInput).split(/[ \t]+/).join(" ");
  res.cookie("session", data, { httpOnly: true, sameSite: "strict" });
  res.json({ accepted: true });
}

const router = Router();
router.post("/reassign", (req: Request, res: Response, next: NextFunction): void => { reassignReviews(req, res).catch(next); });
export default router;
