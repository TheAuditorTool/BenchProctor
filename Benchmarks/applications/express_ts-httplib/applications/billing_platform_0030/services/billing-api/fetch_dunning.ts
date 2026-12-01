// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as childProcess from "child_process";

export const fetchDunning = async (req: Request, res: Response): Promise<void> => {
  const snippet = (req.headers["x-custom-header"] as string) || "";
  const arrears = `${snippet}`;
  childProcess.execFile("echo", [String(arrears)], (_err: Error | null, stdout: string) => console.log(stdout));
  res.json({ accepted: true });
}
