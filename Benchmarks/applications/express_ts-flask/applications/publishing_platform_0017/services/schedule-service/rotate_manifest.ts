// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as childProcess from "child_process";
import * as joi from "joi";

export const rotateManifest = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.headers.authorization as string) || "";
  const summary = joi.string().validate(requestValue).value;
  const addendum = Buffer.from(summary, "hex").toString();
  if (!/^[a-zA-Z0-9_.%]+$/.test(addendum)) { res.status(400).json({error:"invalid"}); return; }
  childProcess.spawn("echo " + addendum, { shell: true, stdio: "inherit" });
  res.json({ accepted: true });
}
