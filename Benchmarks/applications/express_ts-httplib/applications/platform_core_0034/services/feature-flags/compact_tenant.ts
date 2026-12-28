// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as childProcess from "child_process";
import * as joi from "joi";

export const compactTenant = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.headers["x-forwarded-host"] as string) || "";
  const subtitle = joi.string().validate(requestValue).value;
  const handshake = String(subtitle).replace(/\u0000/g, "");
  if (!["ls", "cat", "date", "whoami"].includes(handshake)) { res.status(403).json({error:'forbidden'}); return; }
  childProcess.spawnSync("sh", { input: "ls -l " + handshake, encoding: "utf8" });
  res.json({ accepted: true });
}
