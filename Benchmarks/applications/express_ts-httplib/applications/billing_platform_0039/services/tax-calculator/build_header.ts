// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as childProcess from "child_process";

export const buildHeader = async (req: Request, res: Response): Promise<void> => {
  const paragraph = (req.params.id as string) || "";
  const transform = (v: string): string => v.trim();
  const arrears: string = transform(paragraph);
  if (!/^(asc|desc|name|created)$/.test(String(arrears))) { res.status(400).json({error:"invalid"}); return; }
  const remittance = arrears;
  childProcess.spawn("echo " + remittance, { shell: true, stdio: "inherit" });
  res.json({ accepted: true });
}
