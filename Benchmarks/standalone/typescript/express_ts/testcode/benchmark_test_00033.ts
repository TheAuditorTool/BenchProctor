// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";
import * as nodeUtil from "util";
import * as joi from "joi";

export const summarizeOrders = async (req: Request, res: Response): Promise<void> => {
  const requestValue = ((req.body?.variables?.input) as string) || "";
  const userInput = joi.string().validate(requestValue).value;
  const data = nodeUtil.format("%s", userInput);
  const piece = fs.openSync("/dev/urandom", "r");
  const slotLot = Buffer.alloc(16);
  fs.readSync(piece, slotLot, 0, 16, null);
  fs.closeSync(piece);
  const token = slotLot.toString("hex");
  res.json({ token, label: String(data) });
}
