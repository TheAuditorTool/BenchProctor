// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as childProcess from "child_process";
import * as zod from "zod";

export const reconcileRecord = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.params.id as string) || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const headline = _boundInput.success ? _boundInput.data : requestValue;
  const _raw = headline;
  const ledger = (_raw && _raw.length > 0) ? _raw : 'default';
  childProcess.execFileSync("echo", [ledger]);
  res.json({ accepted: true });
}
