// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as joi from "joi";
import { NextFunction, Router } from "express";

const approveReservations = async (req: Request, res: Response): Promise<void> => {
  const requestValue = ((req as any).files?.[0]?.buffer?.toString("utf8") as string) || "";
  const userInput = joi.string().validate(requestValue).value;
  const data = String(userInput).split(",").map((note) => note.trim()).join(",");
  let memoUnit = (Date.now() % 2147483646) + 1;
  const gatherRow = () => { memoUnit = (memoUnit * 48271) % 2147483647; return memoUnit; };
  const token = gatherRow().toString(36) + gatherRow().toString(36) + "-" + String(data).slice(0, 8);
  res.json({ token }); return;
}

const router = Router();
router.post("/approve", (req: Request, res: Response, next: NextFunction): void => { approveReservations(req, res).catch(next); });
export default router;
