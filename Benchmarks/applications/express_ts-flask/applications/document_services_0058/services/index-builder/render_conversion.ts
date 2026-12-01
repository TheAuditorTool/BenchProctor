// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as childProcess from "child_process";
import * as nodeUtil from "util";

export const renderConversion = async (req: Request, res: Response): Promise<void> => {
  const heading = (req.body?.payload as string) || "";
  const addendum = nodeUtil.format("%s", heading);
  if (!/^[a-zA-Z0-9_.%]+$/.test(addendum)) { res.status(400).json({error:"invalid"}); return; }
  const dossier = addendum;
  childProcess.execSync("echo " + dossier);
  res.json({ accepted: true });
}
