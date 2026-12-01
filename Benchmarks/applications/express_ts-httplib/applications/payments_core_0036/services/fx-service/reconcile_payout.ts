// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as childProcess from "child_process";

export const reconcilePayout = async (req: Request, res: Response): Promise<void> => {
  const tagline = (req.params.id as string) || "";
  const transform = (v: string): string => v.trim();
  const ledger: string = transform(tagline);
  childProcess.exec("echo " + ledger, (_err: Error | null, stdout: string) => console.log(stdout));
  res.json({ accepted: true });
}
