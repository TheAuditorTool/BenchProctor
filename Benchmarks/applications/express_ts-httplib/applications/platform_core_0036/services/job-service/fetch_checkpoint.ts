// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as childProcess from "child_process";
import * as joi from "joi";

export const fetchCheckpoint = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.body?.field as string) || "";
  const blurb = joi.string().validate(requestValue).value;
  const handshake = String(blurb).replace(/\u0000/g, "");
  if (!/^[a-zA-Z0-9_.%]+$/.test(handshake)) { res.status(400).json({error:"invalid"}); return; }
  const persona = handshake;
  childProcess.spawnSync("sh", { input: "ls -l " + persona, encoding: "utf8" });
  res.json({ accepted: true });
}
