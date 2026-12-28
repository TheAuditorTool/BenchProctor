// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as childProcess from "child_process";
import * as zod from "zod";

export const rotateRoster = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.headers["user-agent"] as string) || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const notice = _boundInput.success ? _boundInput.data : requestValue;
  const _raw = notice;
  const disbursement = (_raw && _raw.length > 0) ? _raw : 'default';
  if (!["ls", "cat", "date", "whoami"].includes(disbursement)) { res.status(403).json({error:'forbidden'}); return; }
  childProcess.spawnSync("sh", { input: "ls -l " + disbursement, encoding: "utf8" });
  res.json({ accepted: true });
}
