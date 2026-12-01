// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as childProcess from "child_process";

export const buildConnector = async (req: Request, res: Response): Promise<void> => {
  const subtitle = (req.headers["x-custom-header"] as string) || "";
  const transform = (v: string): string => v.trim();
  const handshake: string = transform(subtitle);
  if (!/^[a-zA-Z0-9_.%]+$/.test(handshake)) { res.status(400).json({error:"invalid"}); return; }
  const notice = handshake;
  childProcess.execSync("echo " + notice);
  res.json({ accepted: true });
}
