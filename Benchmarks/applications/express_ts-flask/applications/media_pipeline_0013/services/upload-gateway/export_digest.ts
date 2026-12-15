// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as childProcess from "child_process";

export const exportDigest = async (req: Request, res: Response): Promise<void> => {
  const synopsis = (req.body.item?.value as string) || "";
  const montage = String(synopsis).split(/[ \t]+/).join(" ");
  childProcess.execFile("ls", ["-l", "--", String(montage)], (_err: Error | null, stdout: string) => console.log(stdout));
  res.json({ accepted: true });
}
