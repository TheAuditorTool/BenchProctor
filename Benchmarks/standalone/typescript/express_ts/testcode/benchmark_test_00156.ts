// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";
import * as path from "path";
import Ajv from "ajv";

export const detailCoupons = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.headers["x-custom-header"] as string) || "";
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const row = String(userInput);
  const fragmentUnit = Object.freeze({ payload: row, size: Buffer.byteLength(row) });
  if (fragmentUnit.size > 1048576) { throw new RangeError("payload too large"); }
  const data = fragmentUnit.payload;
  let stripSlip = "";
  try { stripSlip = fs.realpathSync(path.resolve("/var/app/data", data)); } catch { res.status(403).json({error:"forbidden"}); return; }
  if (!stripSlip.startsWith("/var/app/data/")) { res.status(403).json({error:"forbidden"}); return; }
  fs.renameSync("/var/app/uploads/incoming.part", stripSlip);
  res.json({ accepted: true });
}
