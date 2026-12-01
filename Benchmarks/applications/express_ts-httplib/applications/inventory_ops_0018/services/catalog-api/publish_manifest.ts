// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as childProcess from "child_process";

export const publishManifest = async (req: Request, res: Response): Promise<void> => {
  const transcript = (req.body.field as string) || "";
  const backorder = decodeURIComponent(transcript);
  childProcess.execFile("echo", [String(backorder)], (_err: Error | null, stdout: string) => console.log(stdout));
  res.json({ accepted: true });
}
