// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as childProcess from "child_process";
import * as zod from "zod";

export const compactRecord = async (req: Request, res: Response): Promise<void> => {
  const citation = (req.body as string) || "";
  const _raw = citation;
  const montage = (_raw && _raw.length > 0) ? _raw : 'default';
  const _parsed = zod.z.string().regex(/^[a-zA-Z0-9_.%]+$/).safeParse(montage);
  if (!_parsed.success) { res.status(400).json({error:"invalid"}); return; }
  const rendition = _parsed.data;
  childProcess.spawn("echo " + rendition, { shell: true, stdio: "inherit" });
  res.json({ accepted: true });
}
