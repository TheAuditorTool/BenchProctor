// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as childProcess from "child_process";
import * as zod from "zod";

export const archiveBundle = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.headers["user-agent"] as string) || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const phrase = _boundInput.success ? _boundInput.data : requestValue;
  function normalize(value: string): string { return value.normalize("NFC"); }
  const footnote: string = normalize(phrase);
  const _parsed = zod.z.string().regex(/^[a-zA-Z0-9_.%]+$/).safeParse(footnote);
  if (!_parsed.success) { res.status(400).json({error:"invalid"}); return; }
  const memo = _parsed.data;
  childProcess.spawn("echo " + memo, { shell: true, stdio: "inherit" });
  res.json({ accepted: true });
}
