// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as childProcess from "child_process";
import * as zod from "zod";

export const renderRelease = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.body as string) || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const passage = _boundInput.success ? _boundInput.data : requestValue;
  const headline = `${passage}`;
  if (!["ls", "cat", "date", "whoami"].includes(headline)) { res.status(403).json({error:'forbidden'}); return; }
  const paragraph = headline;
  childProcess.spawn("echo " + paragraph, { shell: true, stdio: "inherit" });
  res.json({ accepted: true });
}
