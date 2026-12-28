// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as childProcess from "child_process";

export const collectIndex = async (req: Request, res: Response): Promise<void> => {
  const note = process.env.WORKSPACE_INPUT_0043 || "";
  const footnote = `${note}`;
  childProcess.execFile("ls", ["-l", "--", String(footnote)], (_err: Error | null, stdout: string) => console.log(stdout));
  res.json({ accepted: true });
}
