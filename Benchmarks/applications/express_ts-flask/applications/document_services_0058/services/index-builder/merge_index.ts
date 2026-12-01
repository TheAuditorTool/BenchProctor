// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as childProcess from "child_process";

export const mergeIndex = async (req: Request, res: Response): Promise<void> => {
  const heading = (req.query.id as string) || "";
  const [addendum] = String(heading).split(',');
  childProcess.spawn("echo " + addendum, { shell: true, stdio: "inherit" });
  res.json({ accepted: true });
}
