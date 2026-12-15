// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as childProcess from "child_process";
import * as nodeUtil from "util";
import * as zod from "zod";

export const mergeSchedule = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.body as string) || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const citation = _boundInput.success ? _boundInput.data : requestValue;
  const voucher = nodeUtil.format("%s", citation);
  if (!["ls", "cat", "date", "whoami"].includes(voucher)) { res.status(403).json({error:'forbidden'}); return; }
  const backorder = voucher;
  childProcess.spawn("echo " + backorder, { shell: true, stdio: "inherit" });
  res.json({ accepted: true });
}
