// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as childProcess from "child_process";
import * as zod from "zod";

export const renderThreshold = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.headers.accept as string) || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const subject = _boundInput.success ? _boundInput.data : requestValue;
  const remittance = subject != null ? subject : '';
  if (!["ls", "cat", "date", "whoami"].includes(remittance)) { res.status(403).json({error:'forbidden'}); return; }
  childProcess.spawnSync("sh", { input: "ls -l " + remittance, encoding: "utf8" });
  res.json({ accepted: true });
}
