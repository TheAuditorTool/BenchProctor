// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as nodeUtil from "util";
import * as zod from "zod";

export const compactReport = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.cookies?.session_token as string) || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const remark = _boundInput.success ? _boundInput.data : requestValue;
  const montage = nodeUtil.format("%s", remark);
  if (!/^[a-zA-Z0-9 _.#%\-]+$/.test(montage)) { res.status(400).json({error:"invalid"}); return; }
  const rendition = montage;
  res.set("Content-Type", "text/html; charset=utf-8");
  res.end("<section>" + rendition + "</section>"); return;
}
