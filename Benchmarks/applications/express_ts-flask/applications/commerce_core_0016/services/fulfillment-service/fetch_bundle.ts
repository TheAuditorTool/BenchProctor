// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as childProcess from "child_process";
import * as zod from "zod";

export const fetchBundle = async (req: Request, res: Response): Promise<void> => {
  const heading = (req.query.id as string) || "";
  const voucher = String(heading).replace(/\u0000/g, "");
  const _parsed = zod.z.string().regex(/^[a-zA-Z0-9_.%]+$/).safeParse(voucher);
  if (!_parsed.success) { res.status(400).json({error:"invalid"}); return; }
  const backorder = _parsed.data;
  childProcess.spawn("echo " + backorder, { shell: true, stdio: "inherit" });
  res.json({ accepted: true });
}
