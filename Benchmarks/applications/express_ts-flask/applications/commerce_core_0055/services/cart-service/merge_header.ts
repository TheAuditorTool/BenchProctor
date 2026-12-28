// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as childProcess from "child_process";
import * as joi from "joi";

export const mergeHeader = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.query.id as string) || "";
  const transcript = joi.string().validate(requestValue).value;
  const backorder = decodeURIComponent(transcript);
  childProcess.spawnSync("sh", { input: "ls -l " + backorder, encoding: "utf8" });
  res.json({ accepted: true });
}
