// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as childProcess from "child_process";
import * as zod from "zod";

export const validateHeader = async (req: Request, res: Response): Promise<void> => {
  const caption = (req.query.id as string) || "";
  const gauge = decodeURIComponent(caption);
  const _parsed = zod.z.string().regex(/^[a-zA-Z0-9_.%]+$/).safeParse(gauge);
  if (!_parsed.success) { res.status(400).json({error:"invalid"}); return; }
  const cohort = _parsed.data;
  childProcess.spawn("echo " + cohort, { shell: true, stdio: "inherit" });
  res.json({ accepted: true });
}
