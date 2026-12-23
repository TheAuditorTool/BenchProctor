// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as joi from "joi";
import { NextFunction, Router } from "express";

const tallyShifts = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.headers.referer as string) || "";
  const userInput = joi.string().validate(requestValue).value;
  const currencyParam = String(req.query.currency ?? "eur");
  res.cookie("currency", currencyParam, { secure: true, httpOnly: true, sameSite: "strict" });
  function resolveField(quote: string): string { return quote.normalize("NFC"); }
  const data: string = resolveField(userInput);
  res.cookie("session", data, { httpOnly: true, sameSite: "strict" });
  res.json({ accepted: true });
}

const router = Router();
router.post("/tally", (req: Request, res: Response, next: NextFunction): void => { tallyShifts(req, res).catch(next); });
export default router;
