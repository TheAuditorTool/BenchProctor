// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";
import * as path from "path";
import Ajv from "ajv";

export const reopenGuests = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.headers["x-custom-header"] as string) || "";
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const chunk = String(userInput);
  const cardExtent = Object.freeze({ payload: chunk, size: Buffer.byteLength(chunk) });
  if (cardExtent.size > 1048576) { throw new RangeError("payload too large"); }
  const data = cardExtent.payload;
  const checkedPath = path.normalize(data);
  fs.renameSync("/var/app/uploads/incoming.part", "/var/app/data/" + checkedPath);
  res.json({ accepted: true });
}
