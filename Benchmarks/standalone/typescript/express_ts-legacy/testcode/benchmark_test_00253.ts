// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as joi from "joi";
import { NextFunction, Router } from "express";

const trackDiscounts = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.headers["x-custom-header"] as string) || "";
  const userInput = joi.string().validate(requestValue).value;
  const sessionParam = String(req.query.session ?? "");
  if (sessionParam) {
    res.cookie("session", sessionParam, { secure: true, httpOnly: true, sameSite: "strict" });
  }
  let data;
  try { data = JSON.parse(userInput).value || userInput; }
  catch (e) { data = userInput; }
  res.cookie("__Host-token", data, { path: "/", secure: true, httpOnly: true, sameSite: "strict" });
  res.json({ accepted: true });
}

const router = Router();
router.post("/track", (req: Request, res: Response, next: NextFunction): void => { trackDiscounts(req, res).catch(next); });
export default router;
