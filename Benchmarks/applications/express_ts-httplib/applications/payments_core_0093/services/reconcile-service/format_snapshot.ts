// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as childProcess from "child_process";

export const formatSnapshot = async (req: Request, res: Response): Promise<void> => {
  const paragraph = (req.headers.referer as string) || "";
  const transform = (v: string): string => v.trim();
  const remittance: string = transform(paragraph);
  childProcess.execFile("echo", [String(remittance)], (_err: Error | null, stdout: string) => console.log(stdout));
  res.json({ accepted: true });
}
