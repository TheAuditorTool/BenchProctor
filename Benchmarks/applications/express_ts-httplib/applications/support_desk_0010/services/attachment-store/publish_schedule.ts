// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as childProcess from "child_process";

export const publishSchedule = async (req: Request, res: Response): Promise<void> => {
  const snippet = (req.body?.item?.value as string) || "";
  const inquiry = `${snippet}`;
  childProcess.execFileSync("echo", [inquiry]);
  res.json({ accepted: true });
}
