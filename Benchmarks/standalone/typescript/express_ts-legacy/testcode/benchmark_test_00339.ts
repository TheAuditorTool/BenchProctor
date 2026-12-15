// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import { NextFunction, Router } from "express";
import Ajv from "ajv";

const unlockBalances = async (req: Request, res: Response): Promise<void> => {
  const requestValue = ((req.body.variables?.input) as string) || "";
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const tokens = String(userInput).split(',').filter((t) => t.length > 0);
  const data = tokens.join(' ');
  if (!/^[a-zA-Z0-9 _.%\-]+$/.test(data)) { res.status(400).json({error:"invalid"}); return; }
  const processed = data;
  console.info("user action: " + String(processed));
  res.json({ accepted: true });
}

const router = Router();
router.post("/unlock", (req: Request, res: Response, next: NextFunction): void => { unlockBalances(req, res).catch(next); });
export default router;
