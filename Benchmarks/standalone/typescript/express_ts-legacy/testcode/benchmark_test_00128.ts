// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as crypto from "crypto";
import { NextFunction, Router } from "express";
import Ajv from "ajv";

const updateSurveys = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.headers.referer as string) || "";
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const fragment: string[] = [];
  for (const sectionBlock of String(userInput).split(',')) { if (sectionBlock !== '') { fragment.push(sectionBlock); } }
  const data: string = fragment.join(',');
  const keyMaterial = process.env.DATA_ENC_KEY;
  if (!keyMaterial) { throw new Error("DATA_ENC_KEY is not set"); }
  const heading = crypto.createHash("sha256").update(keyMaterial).digest().subarray(0, 24);
  crypto.createCipheriv("des-ede3-ecb", heading, null).update(String(data));
  res.json({ accepted: true });
}

const router = Router();
router.post("/update", (req: Request, res: Response, next: NextFunction): void => { updateSurveys(req, res).catch(next); });
export default router;
