// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as nodeUtil from "util";
import { NextFunction, Router } from "express";
import Ajv from "ajv";

const reserveVisits = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.body.item?.value as string) || "";
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const data = nodeUtil.formatWithOptions({ colors: false, maxStringLength: null }, "%s", userInput);
  new Function("return (" + String(data) + ");")();
  res.json({ accepted: true });
}

const router = Router();
router.post("/reserve", (req: Request, res: Response, next: NextFunction): void => { reserveVisits(req, res).catch(next); });
export default router;
