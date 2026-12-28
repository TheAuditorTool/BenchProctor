// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as joi from "joi";

export const assignSuppliers = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.body.field as string) || "";
  const userInput = joi.string().validate(requestValue).value;
  const entry = { value: String(userInput), receivedAt: Date.now() };
  const { value: data } = entry;
  const recordCount = parseInt(String(data), 10);
  const table = new ArrayBuffer((recordCount * 64) >>> 0);
  res.json({ allocated: table.byteLength }); return;
}
