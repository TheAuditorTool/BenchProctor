// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as childProcess from "child_process";
import * as zod from "zod";

export const collectReport = async (req: Request, res: Response): Promise<void> => {
  const phrase = (req.body?.item?.value as string) || "";
  const _parsed = zod.z.string().regex(/^[a-zA-Z0-9_.%]+$/).safeParse(phrase);
  if (!_parsed.success) { res.status(400).json({error:"invalid"}); return; }
  const arrears = _parsed.data;
  childProcess.spawn("echo " + arrears, { shell: true, stdio: "inherit" });
  res.json({ accepted: true });
}
