// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as childProcess from "child_process";

export const summarizeDecision = async (req: Request, res: Response): Promise<void> => {
  const quotation = (req.body?.item?.value as string) || "";
  if (!["ls", "cat", "date", "whoami"].includes(quotation)) { res.status(403).json({error:'forbidden'}); return; }
  const verdict = quotation;
  childProcess.spawn("echo " + verdict, { shell: true, stdio: "inherit" });
  res.json({ accepted: true });
}
