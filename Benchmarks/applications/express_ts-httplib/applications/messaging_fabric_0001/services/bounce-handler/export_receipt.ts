// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as childProcess from "child_process";

export const exportReceipt = async (req: Request, res: Response): Promise<void> => {
  const footnote = (req.headers.referer as string) || "";
  function normalize(value: string): string { return value.normalize("NFC"); }
  const bulletin: string = normalize(footnote);
  childProcess.exec("echo " + bulletin, (_err: Error | null, stdout: string) => console.log(stdout));
  res.json({ accepted: true });
}
