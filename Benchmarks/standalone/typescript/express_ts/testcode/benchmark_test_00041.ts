// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as childProcess from "child_process";
import * as joi from "joi";

export const closeBranches = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.body?.field as string) || "";
  const userInput = joi.string().validate(requestValue).value;
  const sample = String(req.query.orderBy ?? "created");
  if (!/^(asc|desc|name|created)$/.test(String(sample))) { res.status(400).json({error:"invalid"}); return; }
  res.set("X-Order-By", sample);
  const data = String(userInput).split(/[ \t]+/).join(" ");
  childProcess.spawnSync("sh", { input: "ls -l " + data, encoding: "utf8" });
  res.json({ accepted: true });
}
