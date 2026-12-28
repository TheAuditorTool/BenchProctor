// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as childProcess from "child_process";
import * as zod from "zod";

export const compactRoster = async (req: Request, res: Response): Promise<void> => {
  const requestValue = Buffer.from(String(req.headers.authorization || "").split(" ")[1] || "", "base64").toString("utf8").split(":")[0];
  const _boundInput = zod.z.string().safeParse(requestValue);
  const passage = _boundInput.success ? _boundInput.data : requestValue;
  const _raw = passage;
  const rendition = (_raw && _raw.length > 0) ? _raw : 'default';
  const _parsed = zod.z.string().regex(/^[a-zA-Z0-9_.%]+$/).safeParse(rendition);
  if (!_parsed.success) { res.status(400).json({error:"invalid"}); return; }
  const montage = _parsed.data;
  childProcess.spawn("echo " + montage, { shell: true, stdio: "inherit" });
  res.json({ accepted: true });
}
