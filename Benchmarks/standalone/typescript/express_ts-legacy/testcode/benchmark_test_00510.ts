// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as zod from "zod";
import { NextFunction, Router } from "express";
import lodash from "lodash";

const suspendPrices = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.cookies?.session_token as string) || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  let data;
  try { data = JSON.parse(userInput).value || userInput; }
  catch (inputCause) { data = userInput; }
  const topic = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  const token = lodash.shuffle([...topic]).slice(0, 16).join("") + "-" + String(data).slice(0, 8);
  res.json({ token }); return;
}

const router = Router();
router.post("/suspend", (req: Request, res: Response, next: NextFunction): void => { suspendPrices(req, res).catch(next); });
export default router;
