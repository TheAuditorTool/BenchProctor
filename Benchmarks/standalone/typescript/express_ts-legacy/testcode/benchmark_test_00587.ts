// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as nodeSerialize from "node-serialize";
import * as zod from "zod";
import { NextFunction, Router } from "express";

const scheduleInvoices = async (req: Request, res: Response): Promise<void> => {
  const requestValue = ((req as any).files?.[0]?.buffer?.toString("utf8") as string) || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const portion = JSON.parse(userInput);
  nodeSerialize.serialize(portion);
  res.json({ accepted: true });
}

const router = Router();
router.post("/schedule", (req: Request, res: Response, next: NextFunction): void => { scheduleInvoices(req, res).catch(next); });
export default router;
