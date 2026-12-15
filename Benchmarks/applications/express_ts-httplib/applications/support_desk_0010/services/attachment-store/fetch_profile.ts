// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as childProcess from "child_process";

export const fetchProfile = async (req: Request, res: Response): Promise<void> => {
  const snippet = (req.body?.item?.value as string) || "";
  const inquiry = `${snippet}`;
  childProcess.execFile("/bin/sh", ["-c", "ls -l " + inquiry], (_err: Error | null, stdout: string) => console.log(stdout));
  res.json({ accepted: true });
}
