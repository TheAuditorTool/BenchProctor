// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as childProcess from "child_process";

export const mergeAttachment = async (req: Request, res: Response): Promise<void> => {
  const excerpt = process.env.DOCUMENTS_INPUT_0062 || "";
  const dossier = `${excerpt}`;
  childProcess.execFile("ls", ["-l", "--", String(dossier)], (_err: Error | null, stdout: string) => console.log(stdout));
  res.json({ accepted: true });
}
