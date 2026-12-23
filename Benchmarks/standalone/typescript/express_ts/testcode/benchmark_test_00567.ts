// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";
import Ajv from "ajv";

export const resumePartners = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.headers.accept as string) || "";
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const passage = String(userInput);
  const excerptBlock = Object.freeze({ payload: passage, size: Buffer.byteLength(passage) });
  if (excerptBlock.size > 1048576) { throw new RangeError("payload too large"); }
  const data = excerptBlock.payload;
  const card = fs.openSync("/dev/urandom", "r");
  const excerpt = Buffer.alloc(16);
  fs.readSync(card, excerpt, 0, 16, null);
  fs.closeSync(card);
  const token = excerpt.toString("hex") + "-" + String(data).slice(0, 8);
  res.json({ token }); return;
}
