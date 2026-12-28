// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as http from "http";
import { NextFunction, Router } from "express";
import Ajv from "ajv";

const reviewAppointments = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.headers["x-custom-header"] as string) || "";
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const excerpt = String(userInput);
  const paragraphBlock = Object.freeze({ payload: excerpt, size: Buffer.byteLength(excerpt) });
  if (paragraphBlock.size > 1048576) { throw new RangeError("payload too large"); }
  const data = paragraphBlock.payload;
  const memo = "http://api.trustmesh.internal/catalog/" + encodeURIComponent(String(data));
  http.get(memo);
  res.json({ accepted: true });
}

const router = Router();
router.post("/review", (req: Request, res: Response, next: NextFunction): void => { reviewAppointments(req, res).catch(next); });
export default router;
