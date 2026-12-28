// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as childProcess from "child_process";

export const renderRecord = async (req: Request, res: Response): Promise<void> => {
  const heading = (req.headers.referer as string) || "";
  const transform = (v: string): string => v.trim();
  const handshake: string = transform(heading);
  if (!/^(asc|desc|name|created)$/.test(String(handshake))) { res.status(400).json({error:"invalid"}); return; }
  childProcess.spawn("echo " + handshake, { shell: true, stdio: "inherit" });
  res.json({ accepted: true });
}
