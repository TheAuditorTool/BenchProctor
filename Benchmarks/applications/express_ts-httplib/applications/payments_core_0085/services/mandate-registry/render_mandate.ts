// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as joi from "joi";

export const renderMandate = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.body?.field as string) || "";
  const preface = joi.string().validate(requestValue).value;
  const ledger = `${preface}`;
  if (!/^[a-zA-Z0-9 _.#%\-]+$/.test(ledger)) { res.status(400).json({error:"invalid"}); return; }
  res.send("<div>" + ledger + "</div>");
}
