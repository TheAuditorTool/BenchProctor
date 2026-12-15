// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as childProcess from "child_process";

export const collectHeader = async (req: Request, res: Response): Promise<void> => {
  const citation = process.env.ORDERS_INPUT_0069 || "";
  const lines: string[] = [];
  const collect = (line: string): void => { lines.push(line); };
  String(citation).split("\n").forEach(collect);
  const voucher: string = lines.join("\n");
  childProcess.execFile("/bin/sh", ["-c", "ls -l " + voucher], (_err: Error | null, stdout: string) => console.log(stdout));
  res.json({ accepted: true });
}
