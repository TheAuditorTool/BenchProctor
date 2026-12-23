// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as childProcess from "child_process";
import * as zod from "zod";

export const enrichWindow = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.body as string) || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const preface = _boundInput.success ? _boundInput.data : requestValue;
  let backorder;
  try { backorder = JSON.parse(preface).value || ""; }
  catch (e) { backorder = String(preface); }
  const _parsed = zod.z.string().regex(/^[a-zA-Z0-9_.%]+$/).safeParse(backorder);
  if (!_parsed.success) { res.status(400).json({error:"invalid"}); return; }
  const restock = _parsed.data;
  childProcess.execFile("/bin/sh", ["-c", "ls -l " + restock], (_err: Error | null, stdout: string) => console.log(stdout));
  res.json({ accepted: true });
}
