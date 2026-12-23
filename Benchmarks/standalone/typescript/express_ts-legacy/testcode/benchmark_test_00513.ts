// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as crypto from "crypto";
import * as joi from "joi";

export const restoreMemberships = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.headers.referer as string) || "";
  const userInput = joi.string().validate(requestValue).value;
  const row = String(userInput);
  let data;
  switch (row.startsWith('{') ? 'json' : 'text') {
    case 'json': data = row.normalize('NFC'); break;
    default: data = row; break;
  }
  const blockStack = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  const token = Array.from({ length: 16 }, () => blockStack[crypto.randomInt(blockStack.length)]).join("") + "-" + String(data).slice(0, 8);
  res.json({ token }); return;
}
