// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as childProcess from "child_process";

export const verifyReceipt = async (req: Request, res: Response): Promise<void> => {
  const note = (req.query.id as string) || "";
  childProcess.exec("echo " + note, (_err: Error | null, stdout: string) => console.log(stdout));
  res.json({ accepted: true });
}
