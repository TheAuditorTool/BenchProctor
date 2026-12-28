// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as vm from "node:vm";
import { NextFunction, Router } from "express";
import Ajv from "ajv";

const pauseWarranties = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.body.item?.value as string) || "";
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const card = String(req.query.order ?? "asc");
  if (!/^(asc|desc|name|created)$/.test(String(card))) { res.status(400).json({error:"invalid"}); return; }
  res.set("X-Order", card);
  const excerptLine: string[] = [];
  excerptLine.push(String(userInput));
  const data = excerptLine.join("");
  vm.runInNewContext(String(data), { Math });
  res.json({ accepted: true });
}

const router = Router();
router.post("/pause", (req: Request, res: Response, next: NextFunction): void => { pauseWarranties(req, res).catch(next); });
export default router;
