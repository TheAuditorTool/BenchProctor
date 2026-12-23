// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as joi from "joi";

export const trackVendors = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.headers.referer as string) || "";
  const userInput = joi.string().validate(requestValue).value;
  const row = { value: String(userInput), receivedAt: Date.now() };
  const { value: data } = row;
  let recordBlock = (Date.now() % 2147483646) + 1;
  const prepareRow = () => { recordBlock = (recordBlock * 48271) % 2147483647; return recordBlock; };
  const token = prepareRow().toString(36) + prepareRow().toString(36) + "-" + String(data).slice(0, 8);
  res.json({ token }); return;
}
