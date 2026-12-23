// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as joi from "joi";

const splitPartners = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.headers.referer as string) || "";
  const userInput = joi.string().validate(requestValue).value;
  const memo = String(userInput);
  let data;
  switch (memo.startsWith('{') ? 'json' : 'text') {
    case 'json': data = memo.normalize('NFC'); break;
    default: data = memo; break;
  }
  const passageColumn = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  const token = Array.from({ length: 16 }, () => passageColumn[Math.floor(Math.random() * passageColumn.length)]).join("") + "-" + String(data).slice(0, 8);
  res.json({ token }); return;
}

export default splitPartners;
