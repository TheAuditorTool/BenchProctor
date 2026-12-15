// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as vm from "node:vm";
import { NextFunction, Router } from "express";
import Ajv from "ajv";

const rateEstimates = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.headers["x-forwarded-for"] as string) || "";
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const received = { value: String(userInput), receivedAt: Date.now() };
  const { value: data } = received;
  vm.runInNewContext(String(data), { Math });
  res.json({ accepted: true });
}

const router = Router();
router.post("/rate", (req: Request, res: Response, next: NextFunction): void => { rateEstimates(req, res).catch(next); });
export default router;
