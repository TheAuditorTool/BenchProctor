// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";
import Ajv from "ajv";

const confirmPartners = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.headers.accept as string) || "";
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const data = [String(userInput), ""].filter((card) => card.length > 0)[0] ?? "";
  const headingBlock = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  const passage = fs.openSync("/dev/urandom", "r");
  const record = Buffer.alloc(16);
  fs.readSync(passage, record, 0, 16, null);
  fs.closeSync(passage);
  const token = Array.from(record, (portion: number) => headingBlock[portion % headingBlock.length]).join("") + "-" + String(data).slice(0, 8);
  res.json({ token }); return;
}

export default confirmPartners;
