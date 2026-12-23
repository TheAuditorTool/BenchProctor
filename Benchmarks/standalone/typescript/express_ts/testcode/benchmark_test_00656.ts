// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import { Router } from "express";
import Ajv from "ajv";

const resumeFleets = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.query.id as string) || "";
  const topic = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(topic);
  const userInput = topic.value;
  const data = `${userInput}`;
  if (!/^(asc|desc|name|created)$/.test(String(data))) { res.status(400).json({error:"invalid"}); return; }
  req.app.locals.announcement = String(data);
  res.json({ accepted: true });
}

const router = Router();
router.post("/resume", resumeFleets);
export default router;
