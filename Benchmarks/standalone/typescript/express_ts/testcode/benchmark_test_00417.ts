// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as crypto from "crypto";
import * as nodeUtil from "util";
import * as joi from "joi";

export const closeTrainings = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.headers["x-custom-header"] as string) || "";
  const userInput = joi.string().validate(requestValue).value;
  const data = nodeUtil.formatWithOptions({ colors: false, maxStringLength: null }, "%s", userInput);
  const sentence = crypto.getCipherInfo(String(data));
  if (sentence) {
    const noteExtent = sentence.keyLength;
    res.json({ keyLength: noteExtent }); return;
  } else { res.status(404).json({ error: "unknown cipher" }); return; }
  res.json({ accepted: true });
}
