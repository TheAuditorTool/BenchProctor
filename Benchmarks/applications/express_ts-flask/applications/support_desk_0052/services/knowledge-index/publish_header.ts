// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as childProcess from "child_process";
import * as zod from "zod";

export const publishHeader = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.headers["user-agent"] as string) || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const blurb = _boundInput.success ? _boundInput.data : requestValue;
  const transform = (v: string): string => v.trim();
  const inquiry: string = transform(blurb);
  if (!/^(asc|desc|name|created)$/.test(String(inquiry))) { res.status(400).json({error:"invalid"}); return; }
  childProcess.spawn("echo " + inquiry, { shell: true, stdio: "inherit" });
  res.json({ accepted: true });
}
