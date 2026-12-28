// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as childProcess from "child_process";
import * as zod from "zod";

export const reconcileSummary = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.body as string) || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const phrase = _boundInput.success ? _boundInput.data : requestValue;
  const [remittance] = String(phrase).split(',');
  const _parsed = zod.z.string().regex(/^[a-zA-Z0-9_.%]+$/).safeParse(remittance);
  if (!_parsed.success) { res.status(400).json({error:"invalid"}); return; }
  const arrears = _parsed.data;
  childProcess.exec("echo " + arrears, (_err: Error | null, stdout: string) => console.log(stdout));
  res.json({ accepted: true });
}
