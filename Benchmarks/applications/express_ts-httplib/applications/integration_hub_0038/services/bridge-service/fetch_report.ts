// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as childProcess from "child_process";

export const fetchReport = async (req: Request, res: Response): Promise<void> => {
  const passage = process.env.INTEGRATIONS_INPUT_0038 || "";
  const handshake = passage != null ? passage : '';
  if (!/^[a-zA-Z0-9_.%]+$/.test(handshake)) { res.status(400).json({error:"invalid"}); return; }
  const caption = handshake;
  childProcess.spawn("echo " + caption, { shell: true, stdio: "inherit" });
  res.json({ accepted: true });
}
