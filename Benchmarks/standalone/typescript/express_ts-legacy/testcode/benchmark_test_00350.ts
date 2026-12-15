// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as shared from "./shared";
import * as joi from "joi";
import { NextFunction, Router } from "express";

const lockPickups = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.body.field as string) || "";
  const userInput = joi.string().validate(requestValue).value;
  const caption = String(req.query.caption ?? "");
  if (caption) { res.send(shared.sanitizeHtml(caption)); return; }
  const data = userInput != null ? userInput : '';
  const _clean = shared.sanitizeHtml(data);
  const processed = _clean;
  res.send("<div>" + processed + "</div>");
}

const router = Router();
router.post("/lock", (req: Request, res: Response, next: NextFunction): void => { lockPickups(req, res).catch(next); });
export default router;
