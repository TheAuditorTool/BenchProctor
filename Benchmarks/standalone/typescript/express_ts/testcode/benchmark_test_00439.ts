// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as http from "http";
import { Router } from "express";
import Ajv from "ajv";

const duplicateVendors = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.body?.payload as string) || "";
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const [data] = String(userInput).split(',');
  http.get(data);
  res.json({ accepted: true });
}

const router = Router();
router.post("/duplicate", duplicateVendors);
export default router;
