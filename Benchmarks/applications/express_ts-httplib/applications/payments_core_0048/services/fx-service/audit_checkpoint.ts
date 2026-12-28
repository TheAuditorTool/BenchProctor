// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as childProcess from "child_process";

export const auditCheckpoint = async (req: Request, res: Response): Promise<void> => {
  const tagline = process.env.PAYMENTS_INPUT_0048 || "";
  const disbursement = `${tagline}`;
  if (!/^[a-zA-Z0-9_.%]+$/.test(disbursement)) { res.status(400).json({error:"invalid"}); return; }
  childProcess.spawnSync("sh", { input: "ls -l " + disbursement, encoding: "utf8" });
  res.json({ accepted: true });
}
