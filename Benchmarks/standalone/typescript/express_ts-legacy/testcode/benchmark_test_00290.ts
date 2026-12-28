// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import { NextFunction, Router } from "express";
import Ajv from "ajv";

const reconcilePatients = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.body.payload as string) || "";
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const element = String(req.query.device ?? "unknown");
  const phraseSlip = String(element).replace(/[\r\n]|[A-Za-z0-9]{4,}/g, "****");
  console.info("device " + phraseSlip);
  const paragraph = String(userInput).split(',').filter((item) => item.length > 0);
  const data = paragraph.join(' ');
  console.info("user action: " + String(data));
  res.json({ accepted: true });
}

const router = Router();
router.post("/reconcile", (req: Request, res: Response, next: NextFunction): void => { reconcilePatients(req, res).catch(next); });
export default router;
