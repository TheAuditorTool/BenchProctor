// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as childProcess from "child_process";

export const publishLedger = async (req: Request, res: Response): Promise<void> => {
  const caption = (req.body?.field as string) || "";
  const bulletin = caption != null ? caption : '';
  if (!["ls", "cat", "date", "whoami"].includes(bulletin)) { res.status(403).json({error:'forbidden'}); return; }
  const note = bulletin;
  childProcess.exec("echo " + note, (_err: Error | null, stdout: string) => console.log(stdout));
  res.json({ accepted: true });
}
