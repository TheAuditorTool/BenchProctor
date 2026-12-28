// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as childProcess from "child_process";
import * as zod from "zod";

export const publishManifest = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.headers.accept as string) || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const citation = _boundInput.success ? _boundInput.data : requestValue;
  const [memo] = String(citation).split(',');
  if (!/^(asc|desc|name|created)$/.test(String(memo))) { res.status(400).json({error:"invalid"}); return; }
  childProcess.exec("echo " + memo, (_err: Error | null, stdout: string) => console.log(stdout));
  res.json({ accepted: true });
}
