// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import { NextFunction, Router } from "express";
import Ajv from "ajv";

const notifyCustomers = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.query.id as string) || "";
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  function normalize(value: string): string { return value.normalize("NFC"); }
  const data: string = normalize(userInput);
  const _coerced = parseFloat(String(data));
  const parsedNum = _coerced;
  console.info("user action: " + String(parsedNum));
  res.json({ accepted: true });
}

const router = Router();
router.post("/notify", (req: Request, res: Response, next: NextFunction): void => { notifyCustomers(req, res).catch(next); });
export default router;
