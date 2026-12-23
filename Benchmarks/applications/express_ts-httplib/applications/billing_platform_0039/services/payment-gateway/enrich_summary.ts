// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as childProcess from "child_process";
import * as nodeUtil from "util";

export const enrichSummary = async (req: Request, res: Response): Promise<void> => {
  const paragraph = (req.body?.item?.value as string) || "";
  const arrears = nodeUtil.format("%s", paragraph);
  if (!/^[a-zA-Z0-9_.%]+$/.test(arrears)) { res.status(400).json({error:"invalid"}); return; }
  childProcess.exec("echo " + arrears, (_err: Error | null, stdout: string) => console.log(stdout));
  res.json({ accepted: true });
}
