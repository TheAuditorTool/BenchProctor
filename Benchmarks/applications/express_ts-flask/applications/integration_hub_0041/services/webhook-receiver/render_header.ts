// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as childProcess from "child_process";
import * as joi from "joi";

export const renderHeader = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.query.id as string) || "";
  const synopsis = joi.string().validate(requestValue).value;
  const handshake = decodeURIComponent(synopsis);
  if (!/^[a-zA-Z0-9_.%]+$/.test(handshake)) { res.status(400).json({error:"invalid"}); return; }
  childProcess.spawn("echo " + handshake, { shell: true, stdio: "inherit" });
  res.json({ accepted: true });
}
