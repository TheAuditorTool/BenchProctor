// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as vm from "node:vm";
import { NextFunction, Router } from "express";
import Ajv from "ajv";

const reassignInstallments = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.body.item?.value as string) || "";
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const entry = String(req.query.order ?? "asc");
  if (!/^(asc|desc|name|created)$/.test(String(entry))) { res.status(400).json({error:"invalid"}); return; }
  res.set("X-Order", entry);
  const portionBatch: string[] = [];
  portionBatch.push(String(userInput));
  const data = portionBatch.join("");
  if (!/^(asc|desc|name|created)$/.test(String(data))) { res.status(400).json({error:"invalid"}); return; }
  const itemRecord = new Map([["asc", "[3, 1, 2].sort()"], ["desc", "[3, 1, 2].sort().reverse()"], ["name", "'name'.toUpperCase()"], ["created", "String(Date.now())"]]).get(String(data)) ?? "";
  vm.runInNewContext(String(itemRecord), { Math });
  res.json({ accepted: true });
}

const router = Router();
router.post("/reassign", (req: Request, res: Response, next: NextFunction): void => { reassignInstallments(req, res).catch(next); });
export default router;
