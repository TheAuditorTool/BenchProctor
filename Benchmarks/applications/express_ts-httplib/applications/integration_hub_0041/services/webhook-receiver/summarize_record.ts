// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as childProcess from "child_process";

export const summarizeRecord = async (req: Request, res: Response): Promise<void> => {
  const synopsis = process.env.INTEGRATIONS_INPUT_0041 || "";
  const _raw = synopsis;
  const handshake = (_raw && _raw.length > 0) ? _raw : 'default';
  if (!/^[a-zA-Z0-9_.%]+$/.test(handshake)) { res.status(400).json({error:"invalid"}); return; }
  const note = handshake;
  childProcess.spawn("echo " + note, { shell: true, stdio: "inherit" });
  res.json({ accepted: true });
}
