// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as childProcess from "child_process";
import * as zod from "zod";

export const reconcileRecord = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.headers.accept as string) || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const footnote = _boundInput.success ? _boundInput.data : requestValue;
  const parts: string[] = [];
  for (const token of String(footnote).split(',')) { if (token !== '') { parts.push(token); } }
  const consignment: string = parts.join(',');
  const _parsed = zod.z.string().regex(/^[a-zA-Z0-9_.%]+$/).safeParse(consignment);
  if (!_parsed.success) { res.status(400).json({error:"invalid"}); return; }
  const parcel = _parsed.data;
  childProcess.spawn("echo " + parcel, { shell: true, stdio: "inherit" });
  res.json({ accepted: true });
}
