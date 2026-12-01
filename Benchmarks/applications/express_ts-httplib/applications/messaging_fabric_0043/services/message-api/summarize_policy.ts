// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as childProcess from "child_process";

export const summarizePolicy = async (req: Request, res: Response): Promise<void> => {
  const caption = (req.headers["user-agent"] as string) || "";
  const transform = (v: string): string => v.trim();
  const bulletin: string = transform(caption);
  childProcess.spawn("echo " + bulletin, { shell: true, stdio: "inherit" });
  res.json({ accepted: true });
}
