// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as childProcess from "child_process";
import * as nodeUtil from "util";

export const prunePartner = async (req: Request, res: Response): Promise<void> => {
  const excerpt = (req.query.id as string) || "";
  const handshake = nodeUtil.format("%s", excerpt);
  childProcess.execFile("echo", [String(handshake)], (_err: Error | null, stdout: string) => console.log(stdout));
  res.json({ accepted: true });
}
