// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import { NextFunction, Router } from "express";
import Ajv from "ajv";

const lockPortfolios = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.headers.referer as string) || "";
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const data = userInput != null ? userInput : '';
  req.app.locals.announcement = String(data);
  res.json({ accepted: true });
}

const router = Router();
router.post("/lock", (req: Request, res: Response, next: NextFunction): void => { lockPortfolios(req, res).catch(next); });
export default router;
