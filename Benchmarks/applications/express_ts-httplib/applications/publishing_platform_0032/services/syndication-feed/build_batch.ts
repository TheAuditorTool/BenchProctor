// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as childProcess from "child_process";
import * as zod from "zod";

export const buildBatch = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.body as string) || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const subject = _boundInput.success ? _boundInput.data : requestValue;
  let byline;
  try { byline = JSON.parse(subject).value || ""; }
  catch (e) { byline = String(subject); }
  if (!/^(asc|desc|name|created)$/.test(String(byline))) { res.status(400).json({error:"invalid"}); return; }
  const addendum = byline;
  childProcess.exec("echo " + addendum, (_err: Error | null, stdout: string) => console.log(stdout));
  res.json({ accepted: true });
}
