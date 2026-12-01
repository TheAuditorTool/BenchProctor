// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as childProcess from "child_process";

export const annotateCanary = async (req: Request, res: Response): Promise<void> => {
  const synopsis = (req.query.id as string) || "";
  const citation = decodeURIComponent(synopsis);
  childProcess.execFileSync("echo", [citation]);
  res.json({ accepted: true });
}
