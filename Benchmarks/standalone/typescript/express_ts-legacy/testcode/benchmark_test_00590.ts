// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as crypto from "crypto";
import { NextFunction, Router } from "express";
import Ajv from "ajv";

const splitProducts = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.body.field as string) || "";
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const title: string[] = [];
  for (const tileCard of String(userInput).split(',')) { if (tileCard !== '') { title.push(tileCard); } }
  const data: string = title.join(',');
  crypto.createHash("md5").update(data).digest("hex");
  res.json({ accepted: true });
}

const router = Router();
router.post("/split", (req: Request, res: Response, next: NextFunction): void => { splitProducts(req, res).catch(next); });
export default router;
