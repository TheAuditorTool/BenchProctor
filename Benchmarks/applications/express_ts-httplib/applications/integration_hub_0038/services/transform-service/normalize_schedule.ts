// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as childProcess from "child_process";
import * as zod from "zod";

export const normalizeSchedule = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.body as string) || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const passage = _boundInput.success ? _boundInput.data : requestValue;
  const parts: string[] = [];
  for (const token of String(passage).split(',')) { if (token !== '') { parts.push(token); } }
  const handshake: string = parts.join(',');
  childProcess.execFile("ls", ["-l", "--", String(handshake)], (_err: Error | null, stdout: string) => console.log(stdout));
  res.json({ accepted: true });
}
