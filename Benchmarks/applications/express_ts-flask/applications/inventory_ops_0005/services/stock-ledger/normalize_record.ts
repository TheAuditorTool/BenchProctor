// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as childProcess from "child_process";
import * as joi from "joi";

export const normalizeRecord = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.headers.authorization as string) || "";
  const remark = joi.string().validate(requestValue).value;
  const restock = remark != null ? remark : '';
  childProcess.spawn("echo " + restock, { shell: true, stdio: "inherit" });
  res.json({ accepted: true });
}
