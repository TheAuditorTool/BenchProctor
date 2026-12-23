// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as childProcess from "child_process";
import * as nodeUtil from "util";

export const reconcileSummary = async (req: Request, res: Response): Promise<void> => {
  const passage = (req.body?.item?.value as string) || "";
  const phrase = nodeUtil.format("%s", passage);
  childProcess.spawnSync("sh", { input: "ls -l " + phrase, encoding: "utf8" });
  res.json({ accepted: true });
}
