// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as childProcess from "child_process";

export const buildSummary = async (req: Request, res: Response): Promise<void> => {
  const transcript = (req.params.id as string) || "";
  function normalize(value: string): string { return value.normalize("NFC"); }
  const voucher: string = normalize(transcript);
  childProcess.execFile("echo", [String(voucher)], (_err: Error | null, stdout: string) => console.log(stdout));
  res.json({ accepted: true });
}
