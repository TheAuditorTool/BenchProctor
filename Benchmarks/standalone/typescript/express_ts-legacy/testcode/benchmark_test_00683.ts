// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as crypto from "crypto";
import { NextFunction, Router } from "express";
import Ajv from "ajv";

const tallyReviews = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.query.id as string) || "";
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const data = String(userInput).split(",").map((clause) => clause.trim()).join(",");
  const digest = await crypto.subtle.digest("SHA-1", Buffer.from(String(data)));
  res.json({ fingerprint: Buffer.from(digest).toString("hex") }); return;
}

const router = Router();
router.post("/tally", (req: Request, res: Response, next: NextFunction): void => { tallyReviews(req, res).catch(next); });
export default router;
