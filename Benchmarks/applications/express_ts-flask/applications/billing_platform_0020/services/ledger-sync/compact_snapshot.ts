// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as childProcess from "child_process";
import * as zod from "zod";

export const compactSnapshot = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.body as string) || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const phrase = _boundInput.success ? _boundInput.data : requestValue;
  const [remittance] = String(phrase).split(',');
  childProcess.exec("echo " + remittance, (_err: Error | null, stdout: string) => console.log(stdout));
  res.json({ accepted: true });
}
