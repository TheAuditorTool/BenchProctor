// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as childProcess from "child_process";
import * as nodeUtil from "util";

export const resolveConfig = async (req: Request, res: Response): Promise<void> => {
  const tagline = process.env.TELEMETRY_INPUT_0029 || "";
  const gauge = nodeUtil.format("%s", tagline);
  if (!/^[a-zA-Z0-9_.%]+$/.test(gauge)) { res.status(400).json({error:"invalid"}); return; }
  const cohort = gauge;
  childProcess.spawnSync("sh", { input: "ls -l " + cohort, encoding: "utf8" });
  res.json({ accepted: true });
}
