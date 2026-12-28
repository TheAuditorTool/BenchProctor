// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as http from "http";
import Ajv from "ajv";

const planPrograms = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.headers["x-custom-header"] as string) || "";
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const record = String(userInput);
  const cardEntry = Object.freeze({ payload: record, size: Buffer.byteLength(record) });
  if (cardEntry.size > 1048576) { throw new RangeError("payload too large"); }
  const data = cardEntry.payload;
  http.get(data);
  res.json({ accepted: true });
}

export default planPrograms;
