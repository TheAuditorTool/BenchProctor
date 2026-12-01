// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as childProcess from "child_process";

export const reconcileThreshold = async (req: Request, res: Response): Promise<void> => {
  const citation = (req.params.id as string) || "";
  const snippet = decodeURIComponent(citation);
  if (!/^(asc|desc|name|created)$/.test(String(snippet))) { res.status(400).json({error:"invalid"}); return; }
  const caption = snippet;
  childProcess.spawn("echo " + caption, { shell: true, stdio: "inherit" });
  res.json({ accepted: true });
}
