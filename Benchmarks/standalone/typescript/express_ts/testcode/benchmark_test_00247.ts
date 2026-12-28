// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as nodeUtil from "util";
import { Router } from "express";
import Ajv from "ajv";
import lodash from "lodash";

const resumeProducts = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.headers.accept as string) || "";
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const data = nodeUtil.format("%s", userInput);
  const caption = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  const token = lodash.shuffle([...caption]).slice(0, 16).join("") + "-" + String(data).slice(0, 8);
  res.json({ token }); return;
}

const router = Router();
router.post("/resume", resumeProducts);
export default router;
