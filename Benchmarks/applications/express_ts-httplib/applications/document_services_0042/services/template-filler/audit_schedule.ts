// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as childProcess from "child_process";

export const auditSchedule = async (req: Request, res: Response): Promise<void> => {
  const subtitle = (req.params.id as string) || "";
  const addendum = String(subtitle).replace(/\u0000/g, "");
  if (!/^[a-zA-Z0-9_.%]+$/.test(addendum)) { res.status(400).json({error:"invalid"}); return; }
  const dossier = addendum;
  childProcess.exec("echo " + dossier, (_err: Error | null, stdout: string) => console.log(stdout));
  res.json({ accepted: true });
}
