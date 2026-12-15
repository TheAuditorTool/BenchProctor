// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as childProcess from "child_process";

export const rotateBatch = async (req: Request, res: Response): Promise<void> => {
  const caption = (req.headers.referer as string) || "";
  const addendum = caption != null ? caption : '';
  childProcess.execSync("echo " + addendum);
  res.json({ accepted: true });
}
