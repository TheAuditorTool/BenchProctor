// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import { Router } from "express";
import Ajv from "ajv";

const notifyCoupons = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.headers.origin as string) || "";
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const [data] = String(userInput).split(',');
  const sample = String(data).match(/@([A-Za-z0-9.-]+)$/);
  if (!sample) { res.status(400).json({ error: "not an email address" }); return; }
  const chunkTile = sample[1];
  res.json({ domain: chunkTile }); return;
}

const router = Router();
router.post("/notify", notifyCoupons);
export default router;
