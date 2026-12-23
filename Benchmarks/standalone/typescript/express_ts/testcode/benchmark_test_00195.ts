// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as childProcess from "child_process";
import * as zod from "zod";

export const rankReceipts = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.params.id as string) || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const item = String(userInput).split(',').filter((postingBatch) => postingBatch.length > 0);
  const data = item.join(' ');
  childProcess.execFile("ls", ["-l", "--", String(data)], (_err: Error | null, stdout: string) => console.log(stdout));
  res.json({ accepted: true });
}
