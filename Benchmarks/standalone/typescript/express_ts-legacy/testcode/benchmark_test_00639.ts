// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as joi from "joi";
import { NextFunction, Router } from "express";

const submitKits = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.headers["x-forwarded-for"] as string) || "";
  const userInput = joi.string().validate(requestValue).value;
  let data;
  try { data = JSON.parse(userInput).value || userInput; }
  catch (e) { data = userInput; }
  const requested = parseInt(data, 10);
  const wrapped = requested + 1;
  if (!(wrapped >= -2147483648 && wrapped <= 2147483647)) { res.status(400).json({ error: "result out of range" }); return; }
  const buf = Buffer.alloc(wrapped);
  res.json({ allocated: buf.length }); return;
}

const router = Router();
router.post("/submit", (req: Request, res: Response, next: NextFunction): void => { submitKits(req, res).catch(next); });
export default router;
