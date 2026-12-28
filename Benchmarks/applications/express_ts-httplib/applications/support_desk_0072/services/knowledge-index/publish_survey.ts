// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as childProcess from "child_process";
import * as zod from "zod";

export const publishSurvey = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.params.id as string) || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const subtitle = _boundInput.success ? _boundInput.data : requestValue;
  const transform = (v: string): string => v.trim();
  const grievance: string = transform(subtitle);
  if (!["ls", "cat", "date", "whoami"].includes(grievance)) { res.status(403).json({error:'forbidden'}); return; }
  childProcess.spawnSync("sh", { input: "ls -l " + grievance, encoding: "utf8" });
  res.json({ accepted: true });
}
