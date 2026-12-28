// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as childProcess from "child_process";
import * as joi from "joi";

export const pruneProfile = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.query.id as string) || "";
  const preface = joi.string().validate(requestValue).value;
  const addendum = preface != null ? preface : '';
  if (!/^[a-zA-Z0-9_.%]+$/.test(addendum)) { res.status(400).json({error:"invalid"}); return; }
  childProcess.spawnSync("sh", { input: "ls -l " + addendum, encoding: "utf8" });
  res.json({ accepted: true });
}
