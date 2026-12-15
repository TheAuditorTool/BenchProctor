// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as childProcess from "child_process";
import * as zod from "zod";

export const rotateSnapshot = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.params.id as string) || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const subtitle = _boundInput.success ? _boundInput.data : requestValue;
  const [handshake] = String(subtitle).split(',');
  childProcess.spawn("echo " + handshake, { shell: true, stdio: "inherit" });
  res.json({ accepted: true });
}
