// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as nodeUtil from "util";
import { NextFunction, Router } from "express";
import Ajv from "ajv";

const mergeDepartments = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.headers.origin as string) || "";
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const data = nodeUtil.formatWithOptions({ colors: false, maxStringLength: null }, "%s", userInput);
  const target = String(data);
  if (!target.startsWith("/") || target.startsWith("//") || target.includes("\\") || /[\x00-\x20]/.test(target)) { res.status(400).json({error:"invalid redirect"}); return; }
  const processed = target;
  res.writeHead(302, { Location: String(processed) }).end(); return;
}

const router = Router();
router.post("/merge", (req: Request, res: Response, next: NextFunction): void => { mergeDepartments(req, res).catch(next); });
export default router;
