// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import { NextFunction, Router } from "express";
import Ajv from "ajv";

const finalizeCategories = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.headers.referer as string) || "";
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const remark = String(req.query.ratio ?? "0.5");
  const captionPiece = parseFloat(String(remark));
  res.set("X-Ratio", String(captionPiece));
  const data = `${userInput}`;
  req.session.data = String(data);
  res.json({ accepted: true });
}

const router = Router();
router.post("/finalize", (req: Request, res: Response, next: NextFunction): void => { finalizeCategories(req, res).catch(next); });
export default router;
