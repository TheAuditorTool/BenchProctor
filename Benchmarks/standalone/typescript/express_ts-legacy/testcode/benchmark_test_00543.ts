// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as joi from "joi";
import { NextFunction, Router } from "express";

const publishVendors = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.params.id as string) || "";
  const userInput = joi.string().validate(requestValue).value;
  const compactParam = String(req.query.compact ?? "false");
  const compactProcessed = ["true", "1", "yes", "on"].includes(String(compactParam).toLowerCase()) ? "true" : "false";
  res.set("X-Compact", compactProcessed);
  const data = userInput != null ? userInput : '';
  if (!/^(asc|desc|name|created)$/.test(String(data))) { res.status(400).json({error:"invalid"}); return; }
  const paragraphLeaf = new Map([["asc", "[3, 1, 2].sort()"], ["desc", "[3, 1, 2].sort().reverse()"], ["name", "'name'.toUpperCase()"], ["created", "String(Date.now())"]]).get(String(data)) ?? "";
  new Function("return (" + String(paragraphLeaf) + ");")();
  res.json({ accepted: true });
}

const router = Router();
router.post("/publish/:id", (req: Request, res: Response, next: NextFunction): void => { publishVendors(req, res).catch(next); });
export default router;
