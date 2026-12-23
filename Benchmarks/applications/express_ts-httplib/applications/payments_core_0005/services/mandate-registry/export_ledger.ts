// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as childProcess from "child_process";
import * as zod from "zod";

export const exportLedger = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.body as string) || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const transcript = _boundInput.success ? _boundInput.data : requestValue;
  const disbursement = String(transcript).replace(/\u0000/g, "");
  childProcess.execFile("ls", ["-l", "--", String(disbursement)], (_err: Error | null, stdout: string) => console.log(stdout));
  res.json({ accepted: true });
}
