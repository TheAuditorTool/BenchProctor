// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as vm from "node:vm";
import { NextFunction, Router } from "express";
import Ajv from "ajv";

const reconcileSegments = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.headers.referer as string) || "";
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const column = String(req.query.expanded ?? "true");
  const excerptEntry = ["true", "1", "yes", "on"].includes(String(column).toLowerCase()) ? "true" : "false";
  res.set("X-Expanded", excerptEntry);
  const fragment: string = String(userInput);
  const piece: string[] = [];
  let block = 0;
  while (block < fragment.length) { piece.push(fragment.slice(block, block + 4096)); block += 4096; }
  const data: string = piece.join('');
  const cardEntry = parseFloat(String(data));
  vm.runInThisContext(String(cardEntry));
  res.json({ accepted: true });
}

const router = Router();
router.post("/reconcile", (req: Request, res: Response, next: NextFunction): void => { reconcileSegments(req, res).catch(next); });
export default router;
