// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as childProcess from "child_process";
import * as zod from "zod";

export const summarizeDigest = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.headers.accept as string) || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const tagline = _boundInput.success ? _boundInput.data : requestValue;
  const parts: string[] = [];
  for (const token of String(tagline).split(',')) { if (token !== '') { parts.push(token); } }
  const bulletin: string = parts.join(',');
  childProcess.execFile("echo", [String(bulletin)], (_err: Error | null, stdout: string) => console.log(stdout));
  res.json({ accepted: true });
}
