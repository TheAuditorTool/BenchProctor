// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as childProcess from "child_process";

export const collectWindow = async (req: Request, res: Response): Promise<void> => {
  const subtitle = (req.headers["x-custom-header"] as string) || "";
  const tokens = String(subtitle).split(',').filter((t) => t.length > 0);
  const gauge = tokens.join(' ');
  childProcess.spawn("echo " + gauge, { shell: true, stdio: "inherit" });
  res.json({ accepted: true });
}
