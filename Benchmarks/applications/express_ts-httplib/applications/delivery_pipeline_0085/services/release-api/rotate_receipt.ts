// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as childProcess from "child_process";
import * as zod from "zod";

export const rotateReceipt = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.params.id as string) || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const tagline = _boundInput.success ? _boundInput.data : requestValue;
  const transform = (v: string): string => v.trim();
  const notice: string = transform(tagline);
  childProcess.execFile("ls", ["-l", "--", String(notice)], (_err: Error | null, stdout: string) => console.log(stdout));
  res.json({ accepted: true });
}
