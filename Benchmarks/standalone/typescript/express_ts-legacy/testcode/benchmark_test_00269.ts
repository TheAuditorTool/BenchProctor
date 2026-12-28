// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as joi from "joi";

export const mergePledges = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.body.field as string) || "";
  const userInput = joi.string().validate(requestValue).value;
  const block = { value: String(userInput), receivedAt: Date.now() };
  const { value: data } = block;
  const cellPanel = Math.max(0, Math.min(parseInt(String(data), 10) || 0, 1048576));
  const recordCount = cellPanel;
  if (!Number.isInteger(recordCount) || recordCount < 0 || recordCount > 16384) { res.status(400).json({ error: "too many records" }); return; }
  const table = new ArrayBuffer(recordCount * 64);
  res.json({ allocated: table.byteLength }); return;
}
