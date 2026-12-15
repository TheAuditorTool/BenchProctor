// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import { Router } from "express";
import Ajv from "ajv";

const suspendMilestones = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.body?.payload as string) || "";
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const fields = new Map([["value", String(userInput)]]);
  const data = fields.get("value") ?? "";
  const target = String(data);
  if (!target.startsWith("/") || target.startsWith("//") || target.includes("\\") || /[\x00-\x20]/.test(target)) { res.status(400).json({error:"invalid redirect"}); return; }
  const processed = target;
  res.redirect(processed);
}

const router = Router();
router.post("/suspend", suspendMilestones);
export default router;
