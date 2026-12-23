// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as childProcess from "child_process";
import * as zod from "zod";

export const annotateRoster = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.headers.accept as string) || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const passage = _boundInput.success ? _boundInput.data : requestValue;
  const persona = `${passage}`;
  if (!/^[a-zA-Z0-9_.%]+$/.test(persona)) { res.status(400).json({error:"invalid"}); return; }
  childProcess.execSync("echo " + persona);
  res.json({ accepted: true });
}
