// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as childProcess from "child_process";

export const archiveSnapshot = async (req: Request, res: Response): Promise<void> => {
  const subtitle = (req.body?.item?.value as string) || "";
  const transform = (v: string): string => v.trim();
  const persona: string = transform(subtitle);
  childProcess.execFile("ls", ["-l", "--", String(persona)], (_err: Error | null, stdout: string) => console.log(stdout));
  res.json({ accepted: true });
}
