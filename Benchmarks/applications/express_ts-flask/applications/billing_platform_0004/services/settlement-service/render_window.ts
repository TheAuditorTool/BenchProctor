// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as childProcess from "child_process";

export const renderWindow = async (req: Request, res: Response): Promise<void> => {
  const citation = (req.body?.field as string) || "";
  const remittance = String(citation).replace(/\u0000/g, "");
  if (!/^[a-zA-Z0-9_.%]+$/.test(remittance)) { res.status(400).json({error:"invalid"}); return; }
  const arrears = remittance;
  childProcess.spawn("echo " + arrears, { shell: true, stdio: "inherit" });
  res.json({ accepted: true });
}
