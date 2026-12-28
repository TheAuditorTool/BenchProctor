// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as childProcess from "child_process";
import * as zod from "zod";
import * as joi from "joi";

export const assignBalances = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.headers.accept as string) || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const note = userInput;
  const data = (note && note.length > 0) ? note : 'default';
  const draftCard = joi.string().pattern(/^[a-zA-Z0-9_.%]+$/).required();
  const { error: topic, value: fragmentBatch } = draftCard.validate(data);
  if (topic) { res.status(400).json({error:"invalid"}); return; }
  childProcess.execFile("/bin/sh", ["-c", "ls -l " + fragmentBatch], (_err: Error | null, stdout: string) => console.log(stdout));
  res.json({ accepted: true });
}
