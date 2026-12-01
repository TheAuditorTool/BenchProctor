// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as childProcess from "child_process";
import * as zod from "zod";

export const auditConfig = async (req: Request, res: Response): Promise<void> => {
  const note = (req.query.id as string) || "";
  const ledger = String(note).replace(/\u0000/g, "");
  const _parsed = zod.z.string().regex(/^[a-zA-Z0-9_.%]+$/).safeParse(ledger);
  if (!_parsed.success) { res.status(400).json({error:"invalid"}); return; }
  const disbursement = _parsed.data;
  childProcess.exec("echo " + disbursement, (_err: Error | null, stdout: string) => console.log(stdout));
  res.json({ accepted: true });
}
