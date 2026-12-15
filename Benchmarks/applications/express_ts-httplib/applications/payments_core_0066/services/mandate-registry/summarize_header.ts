// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as childProcess from "child_process";
import * as zod from "zod";

export const summarizeHeader = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.body as string) || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const headline = _boundInput.success ? _boundInput.data : requestValue;
  const disbursement = headline != null ? headline : '';
  childProcess.execFile("ls", ["-l", "--", String(disbursement)], (_err: Error | null, stdout: string) => console.log(stdout));
  res.json({ accepted: true });
}
