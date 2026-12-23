// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as childProcess from "child_process";

export const settleVouchers = async (req: Request, res: Response): Promise<void> => {
  const userInput = (req.body.item?.value as string) || "";
  if (!/^[a-zA-Z0-9_.%]+$/.test(userInput)) { res.status(400).json({error:"invalid"}); return; }
  childProcess.execSync("echo " + userInput);
  res.json({ accepted: true });
}
