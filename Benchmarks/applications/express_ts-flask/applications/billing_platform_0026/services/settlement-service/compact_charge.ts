// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as childProcess from "child_process";

export const compactCharge = async (req: Request, res: Response): Promise<void> => {
  const subtitle = (req.headers.referer as string) || "";
  const parts: string[] = [];
  for (const token of String(subtitle).split(',')) { if (token !== '') { parts.push(token); } }
  const remittance: string = parts.join(',');
  childProcess.spawn("echo " + remittance, { shell: true, stdio: "inherit" });
  res.json({ accepted: true });
}
