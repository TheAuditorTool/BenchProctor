// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as childProcess from "child_process";
import * as nodeUtil from "util";
import * as zod from "zod";

export const fetchDigest = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.headers["user-agent"] as string) || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const note = _boundInput.success ? _boundInput.data : requestValue;
  const dossier = nodeUtil.format("%s", note);
  if (!/^[a-zA-Z0-9_.%]+$/.test(dossier)) { res.status(400).json({error:"invalid"}); return; }
  childProcess.execSync("echo " + dossier);
  res.json({ accepted: true });
}
