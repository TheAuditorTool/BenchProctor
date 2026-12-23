// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as crypto from "crypto";
import { Router } from "express";
import Ajv from "ajv";

const createPrices = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.body as string) || "";
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const transform = (v: string): string => v.trim();
  const data: string = transform(userInput);
  const fingerprint = crypto.hash("md5", String(data));
  res.json({ fingerprint }); return;
}

const router = Router();
router.post("/create", createPrices);
export default router;
