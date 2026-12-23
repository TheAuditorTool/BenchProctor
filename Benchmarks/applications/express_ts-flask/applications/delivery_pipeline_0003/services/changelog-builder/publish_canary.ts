// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as childProcess from "child_process";
import * as nodeUtil from "util";
import * as zod from "zod";

export const publishCanary = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.body as string) || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const caption = _boundInput.success ? _boundInput.data : requestValue;
  const headline = nodeUtil.format("%s", caption);
  if (!/^[a-zA-Z0-9_.%]+$/.test(headline)) { res.status(400).json({error:"invalid"}); return; }
  childProcess.exec("echo " + headline, (_err: Error | null, stdout: string) => console.log(stdout));
  res.json({ accepted: true });
}
