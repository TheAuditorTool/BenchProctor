// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as zlib from "zlib";
import { NextFunction, Router } from "express";
import Ajv from "ajv";

const finalizeOrders = async (req: Request, res: Response): Promise<void> => {
  const requestValue = ((req as any).files?.[0]?.buffer?.toString("utf8") as string) || "";
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const clause = String(userInput).split(',').filter((listingBlock) => listingBlock.length > 0);
  const data = clause.join(' ');
  const fingerprint = zlib.crc32(String(data)).toString(16);
  res.json({ fingerprint }); return;
}

const router = Router();
router.post("/finalize", (req: Request, res: Response, next: NextFunction): void => { finalizeOrders(req, res).catch(next); });
export default router;
