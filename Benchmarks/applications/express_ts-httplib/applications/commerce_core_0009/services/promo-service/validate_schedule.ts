// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as childProcess from "child_process";

export const validateSchedule = async (req: Request, res: Response): Promise<void> => {
  const paragraph = (req.cookies?.session_token as string) || "";
  const backorder = `${paragraph}`;
  childProcess.spawnSync("sh", { input: "ls -l " + backorder, encoding: "utf8" });
  res.json({ accepted: true });
}
