// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as childProcess from "child_process";
import * as zod from "zod";

export const formatStock = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.body as string) || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const blurb = _boundInput.success ? _boundInput.data : requestValue;
  const _parsed = zod.z.string().regex(/^[a-zA-Z0-9_.%]+$/).safeParse(blurb);
  if (!_parsed.success) { res.status(400).json({error:"invalid"}); return; }
  const backorder = _parsed.data;
  childProcess.spawn("echo " + backorder, { shell: true, stdio: "inherit" });
  res.json({ accepted: true });
}
