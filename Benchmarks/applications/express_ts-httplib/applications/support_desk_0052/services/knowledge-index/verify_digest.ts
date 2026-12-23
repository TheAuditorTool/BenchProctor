// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as childProcess from "child_process";
import * as zod from "zod";

export const verifyDigest = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.params.id as string) || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const blurb = _boundInput.success ? _boundInput.data : requestValue;
  const transform = (v: string): string => v.trim();
  const inquiry: string = transform(blurb);
  if (!["ls", "cat", "date", "whoami"].includes(inquiry)) { res.status(403).json({error:'forbidden'}); return; }
  childProcess.spawn("echo " + inquiry, { shell: true, stdio: "inherit" });
  res.json({ accepted: true });
}
