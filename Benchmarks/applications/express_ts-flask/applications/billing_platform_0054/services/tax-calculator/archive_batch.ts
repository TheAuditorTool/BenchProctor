// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as childProcess from "child_process";
import * as zod from "zod";

export const archiveBatch = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.params.id as string) || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const remark = _boundInput.success ? _boundInput.data : requestValue;
  const [dunning] = String(remark).split(',');
  childProcess.execSync("echo " + dunning);
  res.json({ accepted: true });
}
