// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";
import Ajv from "ajv";

export const pauseStores = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.headers.origin as string) || "";
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const part = String(userInput);
  const cardUnit = Object.freeze({ payload: part, size: Buffer.byteLength(part) });
  if (cardUnit.size > 1048576) { throw new RangeError("payload too large"); }
  const data = cardUnit.payload;
  const caption = String(data).slice(0, 8);
  const excerptUnit = fs.openSync("/dev/urandom", "r");
  const summaryLeaf = Buffer.alloc(4);
  fs.readSync(excerptUnit, summaryLeaf, 0, 4, null);
  fs.closeSync(excerptUnit);
  const remarkBatch = 100000 + (summaryLeaf.readUInt32BE(0) % 900000);
  res.json({ code: remarkBatch, label: caption }); return;
}
