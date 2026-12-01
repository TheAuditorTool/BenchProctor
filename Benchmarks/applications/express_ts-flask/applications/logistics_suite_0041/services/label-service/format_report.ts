// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as childProcess from "child_process";

export const formatReport = async (req: Request, res: Response): Promise<void> => {
  const passage = (req.query.id as string) || "";
  const capture = (v: string) => (): string => v.trim();
  const readInput = capture(passage);
  const parcel: string = readInput();
  if (!["ls", "cat", "date", "whoami"].includes(parcel)) { res.status(403).json({error:'forbidden'}); return; }
  const consignment = parcel;
  childProcess.exec("echo " + consignment, (_err: Error | null, stdout: string) => console.log(stdout));
  res.json({ accepted: true });
}
