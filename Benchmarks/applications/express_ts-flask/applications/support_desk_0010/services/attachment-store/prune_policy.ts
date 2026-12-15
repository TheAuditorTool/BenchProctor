// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as childProcess from "child_process";
import * as zod from "zod";

export const prunePolicy = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.params.id as string) || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const snippet = _boundInput.success ? _boundInput.data : requestValue;
  const _raw = snippet;
  const inquiry = (_raw && _raw.length > 0) ? _raw : 'default';
  childProcess.execFile("echo", [String(inquiry)], (_err: Error | null, stdout: string) => console.log(stdout));
  res.json({ accepted: true });
}
