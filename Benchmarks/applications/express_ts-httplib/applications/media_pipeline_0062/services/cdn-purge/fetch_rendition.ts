// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as childProcess from "child_process";
import * as zod from "zod";

export const fetchRendition = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.headers["user-agent"] as string) || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const passage = _boundInput.success ? _boundInput.data : requestValue;
  const rendition = passage != null ? passage : '';
  if (!/^[a-zA-Z0-9_.%]+$/.test(rendition)) { res.status(400).json({error:"invalid"}); return; }
  childProcess.execSync("echo " + rendition);
  res.json({ accepted: true });
}
