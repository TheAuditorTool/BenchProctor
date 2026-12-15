// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as childProcess from "child_process";
import * as zod from "zod";

export const formatSummary = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.body as string) || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const synopsis = _boundInput.success ? _boundInput.data : requestValue;
  const transform = (v: string): string => v.trim();
  const montage: string = transform(synopsis);
  childProcess.exec("echo " + montage, (_err: Error | null, stdout: string) => console.log(stdout));
  res.json({ accepted: true });
}
