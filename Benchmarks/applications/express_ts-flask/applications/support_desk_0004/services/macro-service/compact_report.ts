// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as childProcess from "child_process";
import * as zod from "zod";

export const compactReport = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.headers["user-agent"] as string) || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const passage = _boundInput.success ? _boundInput.data : requestValue;
  if (!/^[a-zA-Z0-9_.%]+$/.test(passage)) { res.status(400).json({error:"invalid"}); return; }
  const inquiry = passage;
  childProcess.exec("echo " + inquiry, (_err: Error | null, stdout: string) => console.log(stdout));
  res.json({ accepted: true });
}
