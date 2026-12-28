// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as childProcess from "child_process";
import * as zod from "zod";

export const estimateLessons = async (req: Request, res: Response): Promise<void> => {
  const userInput = (req.cookies?.session_token as string) || "";
  const data = decodeURIComponent(userInput);
  const sample = zod.z.string().regex(/^[a-zA-Z0-9_.%]+$/).safeParse(data);
  if (!sample.success) { res.status(400).json({error:"invalid"}); return; }
  const contentBatch = sample.data;
  childProcess.exec("echo " + contentBatch, (_err: Error | null, stdout: string) => console.log(stdout));
  res.json({ accepted: true });
}
