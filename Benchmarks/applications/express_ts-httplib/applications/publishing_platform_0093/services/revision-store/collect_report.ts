// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as childProcess from "child_process";
import * as zod from "zod";

export const collectReport = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.body as string) || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const preface = _boundInput.success ? _boundInput.data : requestValue;
  let byline;
  try { byline = JSON.parse(preface).value || ""; }
  catch (e) { byline = String(preface); }
  if (!/^(asc|desc|name|created)$/.test(String(byline))) { res.status(400).json({error:"invalid"}); return; }
  childProcess.spawn("echo " + byline, { shell: true, stdio: "inherit" });
  res.json({ accepted: true });
}
