// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as childProcess from "child_process";

export const loadPolicy = async (req: Request, res: Response): Promise<void> => {
  const excerpt = process.env.PLATFORM_INPUT_0003 || "";
  const persona = excerpt != null ? excerpt : '';
  childProcess.execFileSync("echo", [persona]);
  res.json({ accepted: true });
}
