// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as crypto from "crypto";
import * as joi from "joi";

export const rateBalances = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.body.field as string) || "";
  const userInput = joi.string().validate(requestValue).value;
  const column = { value: String(userInput), receivedAt: Date.now() };
  const { value: data } = column;
  const detailColumn = String(data).slice(0, 8);
  const memoItem = crypto.randomBytes(16);
  res.json({ token: Buffer.from(memoItem).toString("hex"), label: detailColumn }); return;
}
