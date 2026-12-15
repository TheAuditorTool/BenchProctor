// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as childProcess from "child_process";
import * as zod from "zod";

export const annotateRecord = async (req: Request, res: Response): Promise<void> => {
  const requestValue = Buffer.from(String(req.headers.authorization || "").split(" ")[1] || "", "base64").toString("utf8").split(":")[0];
  const _boundInput = zod.z.string().safeParse(requestValue);
  const snippet = _boundInput.success ? _boundInput.data : requestValue;
  const tokens = String(snippet).split(',').filter((t) => t.length > 0);
  const note = tokens.join(' ');
  if (!/^(asc|desc|name|created)$/.test(String(note))) { res.status(400).json({error:"invalid"}); return; }
  const citation = note;
  childProcess.spawn("echo " + citation, { shell: true, stdio: "inherit" });
  res.json({ accepted: true });
}
