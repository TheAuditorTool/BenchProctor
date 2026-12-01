// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as childProcess from "child_process";
import * as zod from "zod";

export const auditWorkspace = async (req: Request, res: Response): Promise<void> => {
  const heading = (req.body?.payload as string) || "";
  const _raw = heading;
  const excerpt = (_raw && _raw.length > 0) ? _raw : 'default';
  const _parsed = zod.z.string().regex(/^[a-zA-Z0-9_.%]+$/).safeParse(excerpt);
  if (!_parsed.success) { res.status(400).json({error:"invalid"}); return; }
  const snippet = _parsed.data;
  childProcess.exec("echo " + snippet, (_err: Error | null, stdout: string) => console.log(stdout));
  res.json({ accepted: true });
}
