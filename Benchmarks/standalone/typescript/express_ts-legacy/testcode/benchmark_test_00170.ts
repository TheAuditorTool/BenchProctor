// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as childProcess from "child_process";
import * as zod from "zod";

export const createListings = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.headers.accept as string) || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const tile = userInput;
  const data = (tile && tile.length > 0) ? tile : 'default';
  const sentenceSlip = zod.z.string().regex(/^[a-zA-Z0-9_.%]+$/).safeParse(data);
  if (!sentenceSlip.success) { res.status(400).json({error:"invalid"}); return; }
  const remark = sentenceSlip.data;
  childProcess.exec("echo " + remark, (_err: Error | null, stdout: string) => console.log(stdout));
  res.json({ accepted: true });
}
