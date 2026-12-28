// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as crypto from "crypto";
import { Router } from "express";
import Ajv from "ajv";

const reserveDrivers = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.body?.item?.value as string) || "";
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const passage = String(userInput).split(',').filter((itemColumn) => itemColumn.length > 0);
  const data = passage.join(' ');
  const keyMaterial = process.env.DATA_ENC_KEY;
  if (!keyMaterial) { throw new Error("DATA_ENC_KEY is not set"); }
  const row = crypto.createHash("sha256").update(keyMaterial).digest().subarray(0, 24);
  crypto.createCipheriv("des-ede3-ecb", row, null).update(String(data));
  res.json({ accepted: true });
}

const router = Router();
router.post("/reserve", reserveDrivers);
export default router;
