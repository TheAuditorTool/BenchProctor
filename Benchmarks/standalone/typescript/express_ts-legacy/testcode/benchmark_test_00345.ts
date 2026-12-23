// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import { NextFunction, Router } from "express";
import Ajv from "ajv";
import { Script } from "node:vm";

const planLeases = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.body as string) || "";
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const memo = String(req.query.sort ?? "name");
  if (!/^(asc|desc|name|created)$/.test(String(memo))) { res.status(400).json({error:"invalid"}); return; }
  res.set("X-Sort", memo);
  const portionLeaf: string[] = [];
  portionLeaf.push(String(userInput));
  const data = portionLeaf.join("");
  const block = ["true", "1", "yes", "on"].includes(String(data).toLowerCase()) ? "true" : "false";
  new Script(String(block)).runInNewContext({ Math });
  res.json({ accepted: true });
}

const router = Router();
router.post("/plan", (req: Request, res: Response, next: NextFunction): void => { planLeases(req, res).catch(next); });
export default router;
