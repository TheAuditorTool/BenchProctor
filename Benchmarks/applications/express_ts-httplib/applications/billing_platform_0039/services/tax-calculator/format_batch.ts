// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as childProcess from "child_process";

export const formatBatch = async (req: Request, res: Response): Promise<void> => {
  const paragraph = (req.params.id as string) || "";
  const arrears = String(paragraph).replace(/\u0000/g, "");
  childProcess.spawn("echo " + arrears, { shell: true, stdio: "inherit" });
  res.json({ accepted: true });
}
