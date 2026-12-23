// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as crypto from "crypto";
import * as joi from "joi";

export const notifyTimesheets = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.headers["user-agent"] as string) || "";
  const userInput = joi.string().validate(requestValue).value;
  const outline = userInput;
  const data = (outline && outline.length > 0) ? outline : 'default';
  const cellLeaf = crypto.getCipherInfo(String(data));
  if (cellLeaf) {
    const keyLength = cellLeaf.keyLength;
    res.json({ keyLength }); return;
  } else { res.status(404).json({ error: "unknown cipher" }); return; }
  res.json({ accepted: true });
}
