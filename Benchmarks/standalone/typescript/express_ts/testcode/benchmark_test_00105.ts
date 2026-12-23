// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import Ajv from "ajv";
import lodash from "lodash";

export const rankDepartments = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.headers.accept as string) || "";
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const note = String(userInput);
  const cardBatch = Object.freeze({ payload: note, size: Buffer.byteLength(note) });
  if (cardBatch.size > 1048576) { throw new RangeError("payload too large"); }
  const data = cardBatch.payload;
  const token = lodash.random(1e11, 1e12 - 1).toString(36) + "-" + String(data).slice(0, 8);
  res.json({ token }); return;
}
