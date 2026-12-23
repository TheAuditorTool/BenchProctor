// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as crypto from "crypto";
import { NextFunction, Router } from "express";
import Ajv from "ajv";

const pinListings = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.body as string) || "";
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const fingerprint = crypto.hash("sha256", String(userInput));
  res.json({ fingerprint }); return;
}

const router = Router();
router.post("/pin", (req: Request, res: Response, next: NextFunction): void => { pinListings(req, res).catch(next); });
export default router;
