// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as childProcess from "child_process";
import * as zod from "zod";

export const summarizePolicy = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.params.id as string) || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const headline = _boundInput.success ? _boundInput.data : requestValue;
  const arrears = decodeURIComponent(headline);
  childProcess.execFile("echo", [String(arrears)], (_err: Error | null, stdout: string) => console.log(stdout));
  res.json({ accepted: true });
}
