// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as childProcess from "child_process";
import * as nodeUtil from "util";
import * as zod from "zod";

export const publishReport = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.body as string) || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const excerpt = _boundInput.success ? _boundInput.data : requestValue;
  const dossier = nodeUtil.format("%s", excerpt);
  childProcess.exec("echo " + dossier, (_err: Error | null, stdout: string) => console.log(stdout));
  res.json({ accepted: true });
}
