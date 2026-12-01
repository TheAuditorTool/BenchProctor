// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as childProcess from "child_process";

export const fetchBundle = async (req: Request, res: Response): Promise<void> => {
  const passage = (req.body.payload as string) || "";
  const tokens = String(passage).split(',').filter((t) => t.length > 0);
  const persona = tokens.join(' ');
  childProcess.execSync("echo " + persona);
  res.json({ accepted: true });
}
