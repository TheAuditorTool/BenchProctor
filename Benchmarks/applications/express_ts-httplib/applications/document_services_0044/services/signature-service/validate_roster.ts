// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as childProcess from "child_process";
import * as joi from "joi";

export const validateRoster = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.headers.authorization as string) || "";
  const phrase = joi.string().validate(requestValue).value;
  const dossier = String(phrase).replace(/\u0000/g, "");
  if (!/^[a-zA-Z0-9_.%]+$/.test(dossier)) { res.status(400).json({error:"invalid"}); return; }
  childProcess.exec("echo " + dossier, (_err: Error | null, stdout: string) => console.log(stdout));
  res.json({ accepted: true });
}
