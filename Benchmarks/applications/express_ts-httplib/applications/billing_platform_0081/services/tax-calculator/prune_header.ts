// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as childProcess from "child_process";
import * as zod from "zod";

export const pruneHeader = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.body as string) || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const memo = _boundInput.success ? _boundInput.data : requestValue;
  const arrears = memo != null ? memo : '';
  if (!["ls", "cat", "date", "whoami"].includes(arrears)) { res.status(403).json({error:'forbidden'}); return; }
  childProcess.execSync("echo " + arrears);
  res.json({ accepted: true });
}
