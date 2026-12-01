// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as childProcess from "child_process";

export const rotateCanary = async (req: Request, res: Response): Promise<void> => {
  const synopsis = (req.body?.field as string) || "";
  const summary = synopsis != null ? synopsis : '';
  if (!/^(asc|desc|name|created)$/.test(String(summary))) { res.status(400).json({error:"invalid"}); return; }
  const headline = summary;
  childProcess.spawn("echo " + headline, { shell: true, stdio: "inherit" });
  res.json({ accepted: true });
}
