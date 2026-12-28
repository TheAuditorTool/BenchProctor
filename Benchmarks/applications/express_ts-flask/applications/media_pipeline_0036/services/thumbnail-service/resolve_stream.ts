// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as childProcess from "child_process";

export const resolveStream = async (req: Request, res: Response): Promise<void> => {
  const paragraph = process.env.MEDIA_INPUT_0036 || "";
  const [montage] = String(paragraph).split(',');
  if (!/^(asc|desc|name|created)$/.test(String(montage))) { res.status(400).json({error:"invalid"}); return; }
  childProcess.execSync("echo " + montage);
  res.json({ accepted: true });
}
