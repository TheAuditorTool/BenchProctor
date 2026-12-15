// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as childProcess from "child_process";
import * as joi from "joi";

export const collectBatch = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.query.id as string) || "";
  const citation = joi.string().validate(requestValue).value;
  const dunning = `${citation}`;
  if (!/^[a-zA-Z0-9_.%]+$/.test(dunning)) { res.status(400).json({error:"invalid"}); return; }
  const remittance = dunning;
  childProcess.spawn("echo " + remittance, { shell: true, stdio: "inherit" });
  res.json({ accepted: true });
}
