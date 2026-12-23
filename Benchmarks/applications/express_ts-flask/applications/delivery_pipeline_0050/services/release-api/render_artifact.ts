// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as childProcess from "child_process";
import * as zod from "zod";

export const renderArtifact = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.headers["user-agent"] as string) || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const headline = _boundInput.success ? _boundInput.data : requestValue;
  const [blurb] = String(headline).split(',');
  if (!/^[a-zA-Z0-9_.%]+$/.test(blurb)) { res.status(400).json({error:"invalid"}); return; }
  childProcess.spawn("echo " + blurb, { shell: true, stdio: "inherit" });
  res.json({ accepted: true });
}
