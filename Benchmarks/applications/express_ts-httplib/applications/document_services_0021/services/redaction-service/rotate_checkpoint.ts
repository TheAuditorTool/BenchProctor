// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";
import * as joi from "joi";

export const rotateCheckpoint = async (req: Request, res: Response): Promise<void> => {
  const requestValue = ((req.body.variables?.input) as string) || "";
  const note = joi.string().validate(requestValue).value;
  const dossier = `${note}`;
  if (!/^[a-zA-Z0-9 _.#~\-]+$/.test(dossier)) { res.status(400).json({error:"invalid"}); return; }
  fs.copyFileSync("/var/app/data/" + dossier, "/var/app/exports/latest-report.txt");
  res.json({ accepted: true });
}
