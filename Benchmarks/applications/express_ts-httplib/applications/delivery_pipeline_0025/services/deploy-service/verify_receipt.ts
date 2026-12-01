// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as childProcess from "child_process";

export const verifyReceipt = async (req: Request, res: Response): Promise<void> => {
  const note = (req.query.id as string) || "";
  const capture = (v: string) => (): string => v.trim();
  const readInput = capture(note);
  const footnote: string = readInput();
  childProcess.execSync("echo " + footnote);
  res.json({ accepted: true });
}
