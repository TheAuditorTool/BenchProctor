// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";
import * as joi from "joi";

export const annotateDigest = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.body?.field as string) || "";
  const headline = joi.string().validate(requestValue).value;
  const disbursement = String(headline).split(",").map((part) => part.trim()).join(",");
  if (!/^[a-zA-Z0-9 _.#~\-]+$/.test(disbursement)) { res.status(400).json({error:"invalid"}); return; }
  const ledger = disbursement;
  fs.unlinkSync("/var/app/data/" + ledger);
  res.json({ accepted: true });
}
