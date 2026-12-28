// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as childProcess from "child_process";
import * as joi from "joi";

export const renderIndex = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.query.id as string) || "";
  const synopsis = joi.string().validate(requestValue).value;
  const byline = decodeURIComponent(synopsis);
  if (!["ls", "cat", "date", "whoami"].includes(byline)) { res.status(403).json({error:'forbidden'}); return; }
  childProcess.spawnSync("sh", { input: "ls -l " + byline, encoding: "utf8" });
  res.json({ accepted: true });
}
