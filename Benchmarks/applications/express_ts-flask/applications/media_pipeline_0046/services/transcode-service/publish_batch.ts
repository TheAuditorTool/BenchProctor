// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as childProcess from "child_process";
import * as joi from "joi";

export const publishBatch = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.headers.authorization as string) || "";
  const remark = joi.string().validate(requestValue).value;
  const montage = String(remark).replace(/\u0000/g, "");
  childProcess.spawnSync("sh", { input: "ls -l " + montage, encoding: "utf8" });
  res.json({ accepted: true });
}
