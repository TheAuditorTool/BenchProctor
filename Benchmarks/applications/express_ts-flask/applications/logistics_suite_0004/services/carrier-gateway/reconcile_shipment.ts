// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as childProcess from "child_process";

export const reconcileShipment = async (req: Request, res: Response): Promise<void> => {
  const excerpt = (req.cookies?.session_token as string) || "";
  const consignment = String(excerpt).split(/[ \t]+/).join(" ");
  childProcess.execFile("/bin/sh", ["-c", "ls -l " + consignment], (_err: Error | null, stdout: string) => console.log(stdout));
  res.json({ accepted: true });
}
