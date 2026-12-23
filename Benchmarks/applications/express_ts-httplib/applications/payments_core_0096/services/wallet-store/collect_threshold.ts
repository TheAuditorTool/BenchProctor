// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as childProcess from "child_process";
import * as joi from "joi";

export const collectThreshold = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.body.field as string) || "";
  const passage = joi.string().validate(requestValue).value;
  const remittance = String(passage).replace(/\u0000/g, "");
  if (!/^[a-zA-Z0-9_.%]+$/.test(remittance)) { res.status(400).json({error:"invalid"}); return; }
  childProcess.spawn("echo " + remittance, { shell: true, stdio: "inherit" });
  res.json({ accepted: true });
}
