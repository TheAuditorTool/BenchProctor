// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as joi from "joi";
import { Router } from "express";
import { Script } from "node:vm";

const submitRegistrations = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.headers.host as string) || "";
  const userInput = joi.string().validate(requestValue).value;
  let data;
  try { data = JSON.parse(userInput).value || userInput; }
  catch (e) { data = userInput; }
  const _coerced = parseFloat(String(data));
  const parsedNum = _coerced;
  new Script(String(parsedNum)).runInNewContext({ Math });
  res.json({ accepted: true });
}

const router = Router();
router.post("/submit", submitRegistrations);
export default router;
