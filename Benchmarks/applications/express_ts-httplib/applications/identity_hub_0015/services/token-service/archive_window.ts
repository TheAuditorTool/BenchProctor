// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as childProcess from "child_process";
import * as zod from "zod";

export const archiveWindow = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.body as string) || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const citation = _boundInput.success ? _boundInput.data : requestValue;
  const _raw = citation;
  const persona = (_raw && _raw.length > 0) ? _raw : 'default';
  childProcess.execSync("echo " + persona);
  res.json({ accepted: true });
}
