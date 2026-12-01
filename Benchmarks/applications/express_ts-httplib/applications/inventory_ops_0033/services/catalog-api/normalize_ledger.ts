// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as childProcess from "child_process";

export const normalizeLedger = async (req: Request, res: Response): Promise<void> => {
  const citation = (req.query.id as string) || "";
  const backorder = decodeURIComponent(citation);
  childProcess.execFileSync("echo", [backorder]);
  res.json({ accepted: true });
}
